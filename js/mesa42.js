// Cada mesa leva seus dois pratos consigo. O estoque só muda ao servir,
// retirar ou terminar a caminhada até o lugar escolhido para comer.
const Mesa42=(()=>{
 'use strict';
 const food=new Set([
   'g:maca','g:pera','g:laranja','g:amora','g:cereja','g:mel','g:leite','g:suco',
   'g:pao','g:bolo','g:torta','g:pizza','c:morango','c:cenoura','c:tomate','c:milho',
   'd:rosquinha','d:rosquinhaMorango','d:rosquinhaCacau','d:rosquinhaLimao',
   'd:pirulito','d:sorvete','d:cupcake','d:biscoito','d:algodao'
 ]);
 const wash='lavar',empty=[null,null];
 const edible=k=>food.has(k);
 const dishes=it=>it?.plates42||empty;
 const valid=it=>it.plates42===undefined||it.id==='mesa'&&it.gy>=13&&
   Array.isArray(it.plates42)&&it.plates42.length===2&&it.plates42.every(k=>k===null||k===wash||edible(k));
 const add=(s,k)=>s.bag[k]=(s.bag[k]||0)+1;
 function spend(s,k){
   if(!--s.bag[k])delete s.bag[k];
   if(s.inHand===k)delete s.inHand;
 }
 function serve(s,it,k,i){
   if(it?.id!=='mesa'||!edible(k)||!s.bag[k]||dishes(it)[i]!==null)return false;
   spend(s,k);(it.plates42??=[null,null])[i]=k;return true;
 }
 function remove(s,it,i,eat=false){
   const k=dishes(it)[i];
   if(!edible(k))return false;
   if(!eat)add(s,k);
   it.plates42[i]=eat?wash:null;return true;
 }
 function store(s,it){
   if(!it.plates42)return;
   for(let i=0;i<2;i++)remove(s,it,i);
   delete it.plates42;
 }
 // O preço vem da ficha de venda do próprio item. Não há revenda com lucro.
 function buy(s,k,price){
   if(!Number.isSafeInteger(price)||price<=0||s.stars<price)return false;
   s.stars-=price;add(s,k);return true;
 }
 function cook(s,recipe){
   const keys=recipe[2],out=recipe[3],cost=new Map();
   if(!edible(out))return false;
   for(const k of keys)cost.set(k,(cost.get(k)||0)+1);
   for(const [k,n] of cost)if(!(s.bag[k]>=n))return false;
   for(const k of keys)spend(s,k);
   add(s,out);return true;
 }
 // Rotação da cadeira voltada para o tampo. Abrange ambas as metades
 // de uma mesa horizontal ou vertical e ignora os cantos diagonais.
 function facing(it,seat){
   if(it?.id!=='mesa'||seat?.id!=='cadeira')return -1;
   const dx=seat.gx-it.gx,dy=it.gy-seat.gy,v=it.rot%2?1:0;
   if(dx>=0&&dx<=1-v)return dy===v+1?0:dy===-1?2:-1;
   if(dy>=0&&dy<=v)return dx===-1?1:dx===2-v?3:-1;
   return -1;
 }
 const distance=(a,b,p)=>Math.hypot(a.gx+.5-p.fx,a.gy+.5-p.fy)-Math.hypot(b.gx+.5-p.fx,b.gy+.5-p.fy);
 function chair(items,it,p){
   const seat=p.pose?.it;
   if(facing(it,seat)>=0&&items.includes(seat))return seat;
   // Entre lugares igualmente próximos, prefira o que deixa o rosto visível.
   return items.filter(a=>facing(it,a)>=0).sort((a,b)=>distance(a,b,p)+
     (Number(facing(it,a)>=2)-Number(facing(it,b)>=2))*.85)[0];
 }
 // Compartilha os mesmos modelos com as cartas e a mesa no mundo.
 const key=k=>k==='g:suco'?'copo':k.slice(2);
 function draw(c,a){
   const plates=dishes(a.source);
   if(!plates[0]&&!plates[1])return;
   const co=Math.cos(a.angle),si=Math.sin(a.angle);
   for(let i=0;i<2;i++){
     const k=plates[i];if(!k)continue;
     const x=(i?7.7:-7.7);
     const u=a.u+(co*x-si)*a.size,v=a.v+(.60*(si*x+co)-.80*12.86)*a.size;
     if(k===wash){
       c.fillStyle='#b8784f';
       for(const [dx,dy] of [[-.9,.4],[1,-.42],[1.5,.61]]){
         c.beginPath();c.ellipse(u+dx*a.size,v+dy*a.size,.58*a.size,.33*a.size,0,0,7);c.fill();
       }
     }else if(edible(k)){
       const im=Vale.image(key(k)),size=a.size*Math.min(6.4/im.w,7.3/im.h);
       Volume.put(c,im,u,v,size);
     }
   }
 }
 const tabs={mesa:0,geladeira:2,bancada:1,fogao:1,pia:0,louceiro:0};
 const labels={mesa:'MESA',geladeira:'COMPRAR',bancada:'FAZER',fogao:'COZINHAR',pia:'LAVAR',louceiro:'PRATOS'};
 function create({S,P,GOODS,SWEETS,recipes,inCastle,showModal,closeModal,save,say,updateHUD,
     sit,stand,goNear,dropCarry,effect,explain,SFX}){
   const stock=['g:maca','g:pao','g:suco','g:pizza','c:morango','d:cupcake','g:leite','g:torta','g:bolo','d:biscoito','g:pera','d:rosquinhaMorango'];
   const cookbook=recipes.filter(r=>edible(r[3]));
   const info=k=>k.startsWith('d:')?SWEETS[k.slice(2)]:GOODS[k];
   const pic=k=>'<img alt="" src="'+Vale.url(k==='ovo'?'ovo':key(k))+'">';
   function nearest(origin){
     if(!inCastle())return;
     const room=origin?Palacio.room(origin.gx,origin.gy):Palacio.room(P.fx-.5,P.fy);
     const items=S.castleItems.filter(a=>a.id==='mesa'&&Palacio.room(a.gx,a.gy)===room);
     return items.find(a=>facing(a,P.pose?.it)>=0)||items.sort((a,b)=>distance(a,b,P))[0];
   }
   function eat(k,it=nearest(),slot=null){
     if(!edible(k))return;
     closeModal();
     const seat=it&&chair(S.castleItems,it,P);
     function finish(){
       if(it&&(!inCastle()||!S.castleItems.includes(it)))return;
       if(slot===null){
         if(!S.bag[k])return;
         spend(S,k);
       }else if(dishes(it)[slot]!==k||!remove(S,it,slot,true))return;
       dropCarry();
       if(seat&&S.castleItems.includes(seat)&&facing(it,seat)>=0){
         if(P.pose?.it!==seat)sit(seat,seat.gx);
         P.pose.dining42=facing(it,seat);
       }else if(P.pose?.k==='lie')stand();
       save();effect(k,info(k));
     }
     // Uma ação cancelada no caminho não consome nada. Sem cadeira, pode
     // comer em pé. Se já estiver sentada, o próximo prato vem até a Lolo.
     if(!seat||P.pose?.it===seat||Math.hypot(P.fx-seat.gx-.5,P.fy-seat.gy-.5)<1.65)return finish();
     say('Vamos sentar pra comer?',true,'sentar42');
     stand();goNear(seat.gx,seat.gy,finish,seat);
   }
   function target(origin){
     const lbl=labels[origin.id];if(!lbl)return;
     return {furniture:origin,tx:origin.gx,ty:origin.gy,lbl,
       self:origin.id==='mesa'&&facing(origin,P.pose?.it)>=0,run:()=>open(origin)};
   }
   function open(origin,selected){
     if(!inCastle()||!S.castleItems.includes(origin))return;
     const it=origin.id==='mesa'?origin:nearest(origin);
     const game=Palacio.actions[origin.id]||'cozinhar';
     const play={cozinhar:'COZINHAR',lavar:'LAVAR',guardar:'GUARDAR',cha:'HORA DO CHÁ'}[game];
     let tab=tabs[origin.id],slot=dishes(it).indexOf(null);
     const rootTitle=origin.id==='mesa'?'Hora do lanche':({bancada:'Bancada',pia:'Pia',geladeira:'Geladeira',fogao:'Fogão',louceiro:'Louceiro'})[origin.id];
     showModal('<div class="mtitle">'+rootTitle+'</div><div id="meal42"></div>','meal42');
     const root=document.querySelector('#meal42');
     function tell(msg){const el=root.querySelector('.mealTip');if(el)el.textContent=msg;say(msg,true)}
     const card=(k,action,detail,cls='')=>'<button class="food42 '+cls+'" '+action+'>'+pic(k)+'<b>'+info(k)[1]+'</b><small>'+detail+'</small></button>';
     function ingredientsFor(i){
       const recipe=cookbook[i],missing=recipe[2].filter(k=>!S.bag[k]);
       if(!missing.length){
         refresh('Já temos tudo para fazer '+recipe[0]+'!');
         const choice=root.querySelector('[data-cook="'+i+'"]');
         choice?.scrollIntoView?.({block:'nearest'});choice?.classList.add('picked42');
         return;
       }
       const pane=root.querySelector('.pantry42');
       pane.classList.remove('recipes42');
       pane.innerHTML=missing.map(k=>card(k,'data-buy="'+k+'" data-ingredient="'+i+'"',info(k)[2]+' 🪙')).join('')+'<button data-view="1" class="back42">← Voltar</button>';
       tell(recipe[0]+' • Compre o que falta. Você tem '+S.stars+' moedas.');
     }
     function refresh(msg){
       if(slot<0||dishes(it)[slot]!==null)slot=dishes(it).indexOf(null);
       const plates=it?dishes(it).map((k,i)=>{
         if(!k)return '<button data-slot="'+i+'" class="empty42" aria-pressed="'+(slot===i)+'" aria-label="Escolher prato '+(i+1)+'"><span>+</span>Prato '+(i+1)+'</button>';
         if(k===wash)return '<button data-wash="'+i+'" class="wash42">'+pic('g:prato')+'LAVAR</button>';
         const name=info(k)[1];
         return '<div class="plate42">'+pic(k)+'<b>'+name+'</b><div><button data-eat="'+i+'" aria-label="Comer '+name+'">COMER</button><button data-remove="'+i+'" aria-label="Tirar '+name+' e guardar na mochila">TIRAR</button></div></div>';
       }).join(''):'<div class="noTable42">Coloque uma mesa neste cômodo pelo botão Decorar.</div>';
       const keys=Object.keys(S.bag).filter(k=>S.bag[k]&&edible(k)).sort((a,b)=>Number(b===selected)-Number(a===selected));
       const words=[pic('g:prato')+'Servir',pic('g:fogao')+'Fazer',pic('g:cesta')+'Comprar'];
       const pane=words.map((w,i)=>'<button data-view="'+i+'" aria-pressed="'+(tab===i)+'">'+w+'</button>').join('');
       const menu=tab===0?keys.map(k=>card(k,'data-serve="'+k+'"','× '+S.bag[k],k===selected?'picked42':'')).join(''):
         tab===1?cookbook.map((r,i)=>{
           const have=r[2].every(k=>S.bag[k]);
           const list=r[2].map(k=>'<span class="'+(S.bag[k]?'yes42':'need42')+'">'+(S.bag[k]?'✓ ':'+ ')+info(k)[1]+'</span>').join('');
           return '<button data-cook="'+i+'" class="recipe42">'+pic(r[3])+'<span><b>'+r[0]+'</b><small>'+list+'</small></span><strong>'+(have?'FAZER':'VER')+'</strong></button>';
         }).join(''):
         stock.map(k=>card(k,'data-buy="'+k+'"',info(k)[2]+' 🪙',S.stars<info(k)[2]?'short42':'')).join('');
       const tip=tab===2?'Escolha o que comprar. Você tem '+S.stars+' moedas.':tab===1?'Escolha uma receita.':!it?'Os alimentos ficam na mochila.':
         slot<0?(dishes(it).includes(wash)?'Toque em Lavar para usar o prato.':'Coma ou tire um alimento da mesa.'):
         !keys.length?'Vamos fazer ou comprar um lanche?':'Toque na comida ou arraste até o prato.';
       root.innerHTML='<div class="table42">'+plates+'</div><div class="kitchen42"><div class="mealTabs">'+pane+'</div><div role="status" class="mealTip">'+(msg||tip)+'</div><div class="pantry42 '+(tab===1?'recipes42':'')+'">'+(menu||'<button class="new42" data-game>'+pic('g:pao')+'COZINHAR BRINCANDO</button>')+'</div>'+
       (menu||game!=='cozinhar'?'<button class="play42" data-game>▶ JOGAR • '+play+'</button>':'')+'</div>';
       if(msg)say(msg,true);
     }
     function ready(k){
       const served=it&&serve(S,it,k,slot);
       selected=k;tab=0;save();updateHUD();
       refresh(info(k)[1]+(served?' na mesa!':' na mochila!'));
     }
     function plateFood(k,index){
       if(!it||index<0)return tell(!it?'Coloque uma mesa neste cômodo.':'Libere um prato primeiro.');
       if(serve(S,it,k,index)){save();SFX.pop();refresh(info(k)[1]+' na mesa!')}
     }
     // Arrastar pela ilustração não bloqueia a rolagem pelo nome ou
     // pelas margens da prateleira. O mesmo prato aceita também um toque.
     let grip=null,ignore=null;
     root.ondragstart=e=>e.preventDefault();
     root.onpointerdown=e=>{
       if(grip||e.isPrimary===false||e.button!==0)return;
       ignore=null;
       const b=e.target.closest('[data-serve]');
       if(!b||!it||slot<0)return;
       grip={id:e.pointerId,b,x:e.clientX,y:e.clientY};
       try{b.setPointerCapture(grip.id)}catch{}
     };
     function overSlot(e){
       let at=-1,best=Infinity;
       for(const el of root.querySelectorAll('[data-slot]')){
         const r=el.getBoundingClientRect();
         const dx=Math.abs(e.clientX-r.left-r.width/2),dy=Math.abs(e.clientY-r.top-r.height/2);
         if(dx<r.width/2+10&&dy<r.height/2+12&&dx+dy<best){at=+el.dataset.slot;best=dx+dy}
       }
       return at;
     }
     root.onpointermove=e=>{
       if(grip?.id!==e.pointerId)return;
       if(!grip.ghost){
         if(Math.hypot(grip.x-e.clientX,grip.y-e.clientY)<8)return;
         const im=grip.ghost=document.createElement('img');
         im.className='movingFood42';im.alt='';im.src=grip.b.querySelector('img').src;
         root.appendChild(im);
       }
       const at=overSlot(e);
       grip.ghost.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';
       for(const el of root.querySelectorAll('[data-slot]'))el.classList.toggle('ready42',at===+el.dataset.slot);
     };
     root.onpointerup=root.onpointercancel=root.onlostpointercapture=e=>{
       if(grip?.id!==e.pointerId)return;
       const {ghost,b}=grip;grip=null;
       if(!ghost)return;
       ignore=b;ghost.remove();
       for(const el of root.querySelectorAll('[data-slot]'))el.classList.remove('ready42');
       if(e.type!=='pointerup')return;
       const at=overSlot(e);
       if(at>=0)plateFood(b.dataset.serve,at);
       else tell('Leve até o prato vazio.');
     };
     root.onclick=e=>{
       const b=e.target.closest('button');if(grip||!b||!root.contains(b)||!root.isConnected)return;
       if(b===ignore&&e.detail){ignore=null;return}
       const d=b.dataset;
       if('view' in d){tab=+d.view;SFX.pop();refresh();return}
       if('slot' in d){slot=+d.slot;tab=0;SFX.pop();refresh();return}
       if('game' in d)return explain(b.classList.contains('new42')?'cozinhar':game);
       if('eat' in d)return eat(dishes(it)[d.eat],it,+d.eat);
       if('remove' in d){
         selected=dishes(it)[d.remove];
         if(remove(S,it,+d.remove)){slot=+d.remove;tab=0;save();SFX.pop();refresh('Voltou para a mochila!')}
         return;
       }
       if('wash' in d&&dishes(it)[d.wash]===wash){
         it.plates42[d.wash]=null;slot=+d.wash;save();SFX.water();refresh('Pratinho limpo!');return;
       }
       if('serve' in d)return plateFood(d.serve,slot);
       if('buy' in d){
         const k=d.buy;
         if(!buy(S,k,info(k)[2]))return tell('Faltam moedas. Vamos brincar para ganhar mais!');
         SFX.coin();
         if('ingredient' in d){save();updateHUD();ingredientsFor(+d.ingredient)}
         else ready(k);
         return;
       }
       if('cook' in d){
         const recipe=cookbook[+d.cook];
         if(!cook(S,recipe))return ingredientsFor(+d.cook);
         SFX.magic();ready(recipe[3]);
       }
     };
     refresh();
     say(origin.id==='mesa'?'Vamos pôr a mesa? Escolha um lanche.':rootTitle+'. '+wordsFor(tab));
   }
   function wordsFor(tab){return ['Escolha um prato.','Escolha uma receita.','Escolha o que comprar.'][tab]}
   return {target,open,nearest,eat};
 }
 return {create,valid,edible,serve,remove,store,cook,buy,chair,facing,draw,labels};
})();
if(typeof module!=='undefined')module.exports=Mesa42;
