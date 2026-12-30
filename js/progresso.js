// O estado da partida nunca contém a senha ou a rotina dos responsáveis.
const Progresso=(()=>{
 const key='mundoLorena_v36',reserve=key+'.anterior',limit=512*1024;
 const record=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
 const nat=(v,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(v)&&v>=0&&v<=max;
 const has=(table,id)=>typeof id==='string'&&Object.hasOwn(table,id);
 const check=ok=>{if(!ok)throw Error('Cópia inválida ou incompatível.')};
 // A partida de teste compacta fica separada da edição com duas alas.
 function create(storage){
   let previous=null,failed=false,recovered=false,restoring=false;
   function load(defaults){
     for(const slot of [key,reserve])try{
       const raw=storage().getItem(slot);
       if(!raw)continue;
       const v=JSON.parse(raw);
       if(!record(v)||!nat(v.stars)||!record(v.looks)||!record(v.rooms))continue;
       const s={...defaults(),...v};
       for(const [id,look] of Object.entries(defaults().looks))s.looks[id]??=look;
       for(const b of s.boxes)delete b.opening;
       previous=raw;recovered=slot===reserve;
       return s;
     }catch{}
     return defaults();
   }
   function save(state){
     if(restoring)return false;
     try{
       const text=JSON.stringify(state);
       const db=storage();
       if(text!==previous||recovered||failed){
         // Uma falha na cópia secundária não deve impedir a gravação principal.
         if(previous&&text!==previous)try{db.setItem(reserve,previous)}catch{}
         db.setItem(key,text);
         previous=text;recovered=false;
       }
       failed=false;
       return true;
     }catch{failed=true;return false}
   }
   function restore(next){
     if(!save(next))return false;
     // O evento pagehide da partida antiga não pode desfazer a restauração.
     restoring=true;return true;
   }
   return {load,save,restore,get failed(){return failed}};
 }
 function pack(s){
   const data=JSON.stringify({game:'mundo-da-lorena',format:1,saved:Date.now(),state:s});
   check(new TextEncoder().encode(data).length<=limit);
   return data;
 }
 // Arquivos externos passam por validação antes da confirmação. Não importar
 // configurações do celular, períodos de sono ou campos desconhecidos.
 function unpack(raw,local,{items,goods,crops,sweets,rooms,looks,colors,w,h}){
   check(typeof raw==='string'&&raw.length<=limit);
   const file=JSON.parse(raw);
   check(file?.game==='mundo-da-lorena'&&file.format===1&&nat(file.saved,8640000000000000));
   const v=file.state;
   check(record(v)&&v.planta26===true&&nat(v.stars)&&nat(v.fish)&&has(looks,v.char));
   const out={...local};
   for(const k of ['stars','char','fish','lastEgg','seed','houseColor','visitedCastle','tidy','tut'])out[k]=v[k];
   check(nat(v.tut,2)&&nat(v.lastEgg)&&has(crops,v.seed)&&(v.houseColor===null||has(colors,v.houseColor)));
   check(typeof v.tidy==='boolean'&&typeof v.visitedCastle==='boolean');
   if(Number.isFinite(v.day34)&&v.day34>=0&&v.day34<3600)out.day34=v.day34;
   out.room='trono';out.fishTold=!!v.fishTold;
   const token=k=>typeof k==='string'&&/^[a-zA-Z0-9_:#,.-]{1,64}$/.test(k)&&!(k in Object.prototype)&&k!=='prototype';
   function dict(obj,valid,validKey=token){
     check(record(obj));
     for(const [k,val] of Object.entries(obj))check(validKey(k)&&valid(k,val));
     return obj;
   }
   out.looks={};
   for(const id of Object.keys(looks)){
     out.looks[id]=dict(v.looks[id],(k,x)=>k==='skin'?nat(x,4):token(x));
   }
   out.owned=dict(v.owned,(_,v)=>typeof v==='boolean');
   out.inv=dict(v.inv,(k,n)=>has(items,k)&&nat(n,1000000));
   out.bag=dict(v.bag,(k,n)=>(has(goods,k)||k.startsWith('s:')&&has(crops,k.slice(2))||k.startsWith('d:')&&has(sweets,k.slice(2)))&&nat(n,1000000));
   out.done=dict(v.done,(_,v)=>token(v));
   out.levels=dict(v.levels===undefined?{}:v.levels,(_,level)=>nat(level,5));
   out.presentes25=dict(v.presentes25||{},(k,b)=>has(items,k)&&b===true);
   out.treeT=dict(v.treeT,(_,v)=>nat(v));out.forage=dict(v.forage,(_,v)=>nat(v));
   const inBounds=(x,y,castle)=>nat(x,castle?63:w-1)&&nat(y,castle?20:h-1);
   function list(arr,n,valid){check(Array.isArray(arr)&&arr.length<=n&&arr.every(valid));return arr}
   out.eggs=list(v.eggs,3,q=>inBounds(q.x,q.y,false));
   out.field=dict(v.field,(key,a)=>{
     const [x,y]=key.split(',').map(Number);
     return key===x+','+y&&inBounds(x,y,false)&&has(crops,a.c)&&nat(a.st,3)&&typeof a.w==='boolean'&&nat(a.t);
   });
   out.rooms={};
   for(const r of rooms){
     // Cópias antigas não têm os cômodos construídos depois.
     const {wall,floor}=v.rooms[r.id]??r;check(nat(wall,5)&&nat(floor,5));
     out.rooms[r.id]={wall,floor};
   }
   const piece=(o,castle)=>has(items,o.id)&&inBounds(o.gx,o.gy,castle)&&nat(o.rot??0,3)&&
     (o.plates42===undefined||castle&&Mesa42.valid(o));
   out.castleItems=list(v.castleItems,2142,o=>piece(o,true));
   // Uma cópia antiga pode trazer móveis da ala desativada.
   const fundo=v.planta50===true?3:13;
   out.castleItems=out.castleItems.filter(it=>{
     if(it.gy>=fundo)return true;
     out.inv[it.id]=(out.inv[it.id]||0)+1;return false;
   });
   out.garden=list(v.garden,w*h,o=>piece(o,false));
   out.boxes=list(v.boxes,4096,b=>has(items,b.id)&&['casa','jardim'].includes(b.scope)&&
     (b.gx==null||inBounds(b.gx,b.gy,b.scope==='casa')));
   for(const b of out.boxes){
     delete b.opening;if(b.scope==='casa'&&b.gy<fundo)b.gx=b.gy=null;
   }
   delete out.inHand;
   if(typeof v.inHand==='string'&&has(goods,v.inHand)&&goods[v.inHand][2]>0&&out.bag[v.inHand])out.inHand=v.inHand;
   delete out.held20;
   if(v.held20){check(has(items,v.held20));out.held20=v.held20}
   out.entregas40=v.entregas40??0;check(nat(out.entregas40,3));
   out.tinta46=v.tinta46??null;
   check(out.tinta46===null||nat(out.tinta46,5));
   if(typeof Diario47!=='undefined')Object.assign(out,Diario47.validar(v.figuras47,v.hoje47,v.arte47,Object.keys(out.levels).concat(Object.keys(out.done),v.hoje47?.m?.map?.(m=>typeof m?.[1]==='string'&&token(m[1])?m[1]:'')||[])));
   if(typeof Partida48!=='undefined')out.estrelas48=Partida48.validar(v.estrelas48);
   out.curta48=v.curta48===true;out.vibra52=v.vibra52!==false;out.empe48=v.empe48===true;out.suite49=v.suite49===true;out.planta50=v.planta50===true;
   // Cópia de antes da planta nova: os enfeites do jardim mudam de lugar ao abrir.
   out.planta51=v.planta51===true;out.vez48=nat(v.vez48,600)?v.vez48:0;
   out.lastGame40=v.lastGame40??null;
   check(out.lastGame40===null||token(out.lastGame40));
   out.wings38=list(v.wings38??[],6,i=>nat(i,5));
   check(new Set(out.wings38).size===out.wings38.length);
   out.friend38=v.friend38??-1;
   check(out.friend38===-1||out.wings38.includes(out.friend38));
   // Amigo que passeia, tesouros, pote e fonte. Um valor estranho volta ao começo.
   out.amigo50=['una','joe','otto','aila','teslinha'].includes(v.amigo50)?v.amigo50:null;
   out.tesouros50=Array.isArray(v.tesouros50)?[...new Set(v.tesouros50.filter(k=>nat(k,7)))]:[];
   out.vagalumes50=nat(v.vagalumes50,5)?v.vagalumes50:0;out.noites50=nat(v.noites50)?v.noites50:0;
   // Pedidos da família, aquário e prêmios das coleções.
   if(typeof Pedidos51!=='undefined')Object.assign(out,Pedidos51.validar(v.pedidos51,v.carinho51));
   if(typeof Aquario51!=='undefined')out.peixes51=Aquario51.validar(v.peixes51,v);
   if(typeof Colecoes51!=='undefined')out.premios51=Colecoes51.lista(v.premios51);
   out.skyStamps=list(v.skyStamps||[],5,k=>['sol','neve','chuva','brisa','petalas'].includes(k));
   const valley=v.vale||{ready:{},order:0,baked:null};
   const {ready,order,baked}=valley;
   check(nat(order)&&(!baked||(['pao','torta'].includes(baked.kind)&&nat(baked.at))));
   // Colheitas reais usam tipo@x,y. Cópias antigas também podem ter só o nome.
   const placeKey=k=>{
     if(token(k))return true;
     const m=/^([a-z0-9_]{1,30})@(\d{1,2}),(\d{1,2})$/.exec(k);
     return !!m&&inBounds(+m[2],+m[3],false);
   };
   out.vale={ready:dict(ready,(_,v)=>nat(v),placeKey),order,baked};
   return {saved:file.saved,state:out};
 }
 return {create,pack,unpack,limit};
})();
if(typeof module!=='undefined')module.exports=Progresso;
