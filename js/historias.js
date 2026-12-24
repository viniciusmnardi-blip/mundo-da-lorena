// Palcos desenhados nas coordenadas do toque. O mesmo estado alimenta a capa,
// o jogo e o áudio. Nenhuma fotografia ou textura de tela inteira é necessária.
const Historias=(()=>{
const ING={farinha:'FARINHA',ovo:'OVO',leite:'LEITE',acucar:'AÇÚCAR',agua:'ÁGUA',sal:'SAL',manteiga:'MANTEIGA',tomate:'TOMATE',queijo:'QUEIJO',chocolate:'CHOCOLATE'};
const RECIPES=[
  {id:'pao',n:'PÃO',ing:[['farinha',2],['agua',1],['sal',1]],steps:['mexer','forno'],out:'g:pao'},
  {id:'biscoito',n:'BISCOITO',ing:[['farinha',1],['manteiga',1],['acucar',1]],steps:['mexer','forma','forno'],out:'d:biscoito'},
  {id:'bolo',n:'BOLO',ing:[['farinha',1],['ovo',2],['leite',1],['acucar',1]],steps:['mexer','forno','enfeite'],out:'g:bolo'},
  {id:'cupcake',n:'CUPCAKE',ing:[['farinha',1],['ovo',1],['chocolate',1]],steps:['mexer','forno','enfeite'],out:'d:cupcake'},
  {id:'pizza',n:'PIZZA',ing:[['farinha',2],['agua',1],['tomate',1],['queijo',1]],steps:['mexer','forno'],out:'g:pizza'}];
 const keys='frutas estrelas correio palavras pintar formas memoria bichos mover arrumar cha cozinhar silabas contas guardar cultivar musica lavar sequencia tempo bolhas'.split(' ');
 const pink='#f15c7c',blue='#3688df',sun='#ffc144',aqua='#3abda8',grape='#845fc5',iv='#fffae6',ink='#473758';
 const colors=[pink,blue,sun,aqua,grape],names=['rosa','azul','amarelo','verde','roxo'];
 const words=[['BO','LA','bola'],['CA','MA','cama'],['BO','LO','bolo'],['PA','TO','convidado_pato'],['LU','A','lua'],['GA','TO','convidado_gato'],['VA','SO','vaso'],['PE','RA','pera'],['MA','ÇÃ','maca'],['SO','L','sol'],['O','VO','ovo'],['TRE','M','trem']];
 const friends=['convidado_coelho','convidado_gato','convidado_galinha','convidado_unicornio'];
 const meals=['cenoura','peixe','milho','capim'];
 const places=['cesta','bau','bandeja'],things=[['maca','pera','laranja'],['bola','trem','robo'],['bule','xicara','colher']];
 const side=(i,k=3)=>360+(i-(k-1)/2)*Math.min(218,655/k);
 const pos=(i,k=3)=>[side(i,k),399];
 const distance=(x,y,[u,v])=>Math.hypot(u-x,v-y);
 const near=(x,y,p,r=74)=>distance(x,y,p)<r;
 const range=n=>Array.from({length:n},(_,i)=>i);
 const orch=[[113,155],[224,92],[343,162],[467,90],[583,166]];
 const constellation=[[193,128],[492,93],[600,290],[354,372],[114,320]];
 const bubbles=[[119,229],[307,110],[414,321],[594,169]];
 const petals=[[360,71],[445,137],[412,231],[303,231],[274,137]];
 const beads=[[72,134],[182,196],[300,225],[420,225],[538,196],[648,134]];
 const spacing=q=>Math.min(108,550/q);
 function memoryGrid(count){
   const rows=count>8?3:2,cols=Math.ceil(count/rows);
   const step=Math.min(218,655/cols),dy=452/rows;
   const points=range(count).map(i=>{
     const row=Math.floor(i/cols),len=Math.min(cols,count-row*cols);
     return [360+(i%cols-(len-1)/2)*step,124+row*dy-(rows===3?36:0)];
   });
   return {points,scale:Math.min(1,step/201,dy/211)};
 }
 const longWords=[
   ['biscoito','BIS','COI','TO'],['vestido','VES','TI','DO'],['cenoura','CE','NOU','RA'],
   ['tomate','TO','MA','TE'],['morango','MO','RAN','GO'],['banana','BA','NA','NA'],
   ['abobora','A','BÓ','BO','RA'],['chocolate','CHO','CO','LA','TE'],['sabonete','SA','BO','NE','TE']
 ];
 const cookPos=i=>[360+(i%3-1)*211+(i>2?105:0),132+222*Math.floor(i/3)];
 function create(id,random=Math.random,level=1){
   const pick=n=>Math.floor(random()*n);
   const mix=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=pick(i+1);[b[i],b[j]]=[b[j],b[i]]}return b};
   const v=pick(3),a=mix(range(3)),b=mix(range(3));
   const g={id,level,v,a,b,n:0,won:false,drag:null,marked:new Set(),selected:-1,wait:false,lit:-1,angle:0};
   if(id==='frutas'){
     g.total=Math.min(5,level+1);
     g.orchard=level===5?orch.concat([[169,230],[541,230]]):orch;
     g.other=level===5?mix(range(7)).slice(0,2):[];
   }
   if(id==='estrelas'||id==='bolhas'){
     const stars=id==='estrelas',count=level+(stars?4:3);
     g.seq=mix(range(count));
     g.points=level===1?(stars?constellation:bubbles):range(count).map(i=>{
       const cols=count>8?3:Math.ceil(count/2),row=Math.floor(i/cols);
       return [side(i%cols,Math.min(count-row*cols,cols)),count>8?86+row*155:116+row*207+(i%2)*32];
     });
   }
   if(id==='mover')g.points=level===1?trail:
     [[87,375],[260,375],[440,375],[619,375],[525,232],[338,231],[154,228],[345,89],[606,112]]
       .filter((_,i)=>![5,2,6].slice(0,5-level).includes(i));
   if(id==='palavras'||id==='silabas'){
     const w=words[pick(id==='silabas'?9:words.length)];
     g.word=w[0]+w[1];g.icon=w[2];g.parts=id==='palavras'?[...g.word]:w.slice(0,2);
     if(level>1){
       const chunks=id==='silabas';
       if(level===2||level===3&&!chunks){
         const opts=words.slice(0,9).filter(([p,q])=>(p+q).length===4);
         const [x,y,key]=opts[pick(opts.length)];g.parts=chunks?[x,y]:[...x,...y];g.icon=key;
       }else{
         const pool=longWords.filter(w=>chunks?w.length===(level===5?5:4):w.slice(1).join('').length===6);
         const [key,...syll]=pool[pick(pool.length)];g.icon=key;g.parts=chunks?syll:[...syll.join('')];
       }
       g.word=g.parts.join('');
       g.hide=level===5||level===3&&!chunks||level%2===0&&chunks;
     }
     g.tiles=mix(g.parts);if(g.tiles.join('')===g.word)g.tiles.push(g.tiles.shift());
   }
   if(id==='correio'){
     const pool=mix(words.concat([['FL','OR','flor'],['RO','BÔ','robo'],['UR','SO','ursinho'],['XI','CARA','xicara'],['ES','TRELA','estrela'],['A','VIÃO','aviao'],['CA','SA','casinha'],['VE','LA','vela'],['U','VA','uva']]));
     g.mail=pool.filter(([p],i)=>pool.findIndex(([q])=>p[0]===q[0])===i).slice(0,3);g.word=g.mail[v][0][0];
     g.letters=[v];while(g.letters.length<level)g.letters.push((g.letters.at(-1)+1+pick(2))%3);
   }
   if(id==='formas'||id==='bichos'){
     const shapes=id==='formas',max=shapes?5:4;
     const len=shapes?Math.min(5,3+Math.floor(level/2)):level>=3?4:3;
     g.list=mix(range(max)).slice(0,len);g.a=mix(range(len));
     g.ordered=shapes?level===3||level===5:level===2||level>=4;
     if(id==='bichos'&&level===5)g.lineup=mix(range(len));
   }
   if(id==='pintar'){
     g.list=mix(range(5)).slice(0,3);g.inks=range(5).map((_,i)=>(v+Math.min(level-1,Math.floor(i*level/5)))%3);
     g.painted=[];
   }
   if(id==='memoria'){
     const set=mix(['trem','aviao','bola','robo','ursinho','carrinho','flor','morango']).slice(0,level+2);
     g.cards=mix(set.concat(set));g.grid=memoryGrid(g.cards.length);
   }
   if(id==='guardar'||id==='arrumar'){
     const room=id==='arrumar';
     const base=room?['vestido','bola','trem','livros']:things.map(row=>row[pick(3)]);
     const extra=room?['robo','ursinho']:mix(things.flat().filter(t=>!base.includes(t)));
     g.list=mix(base.concat(extra.slice(0,Math.min(extra.length,level-1))));
     g.ordered=room?level>=4:level===5;
     if(g.ordered)g.lineup=level===4?range(g.list.length):mix(range(g.list.length));
   }
   if(id==='cha')g.total=level+1;
   if(id==='contas'){
     g.minus=level>1?pick(2):0;
     const target=level+1+pick(2);
     g.two=1+pick(Math.min(4,target-1));g.one=target-(g.minus?0:g.two);
     g.total=g.one+(g.minus?-1:1)*g.two;
   }
   if(id==='cha'||id==='contas')g.opts=mix([g.total,...mix(range(Math.max(6,level+3)).filter(k=>k!==g.total)).slice(0,2)]);
   if(id==='cozinhar'){g.phase='escolha';g.spin=6.2+(level-1)*1.5}
   if(id==='tempo'){
     g.weather=[v];
     while(g.weather.length<level)g.weather.push((g.weather.at(-1)+1+pick(2))%3);
   }
   if(id==='cultivar')g.flowers=[[360,133],[206,282],[547,127],[204,76],[450,280]].slice(0,level);
   if(id==='lavar')g.dirt=[[257,230],[463,230],[257,168],[463,168],[261,289],[460,289]].slice(0,level+1);
   if(id==='sequencia'){
     const pattern=[[0,1],[0,1,2],[0,0,1],[0,1,2,1],[0,1,1,2]][level-1];
     g.neck=level===1?beads:range(7).map(i=>[69+97*i,104+108*Math.sin(Math.PI*i/6)]);
     g.seq=g.neck.map((_,i)=>pattern[i%pattern.length]);
   }
   if(id==='musica')g.seq=[a[0],a[1],v,...range(level-1).map(()=>pick(3))];
   return g;
 }
 function prompt(g){
   const {id,n,v}=g;
   switch(id){
    case 'frutas':return g.other.length&&n<g.total?'Colha cinco '+['maçãs','laranjas','peras'][v]+'. Já pegou '+n+'.':n===g.total?'Toque na cesta para levar.':'Colha '+g.total+' frutas. Você já pegou '+n+'.';
    case 'estrelas':return 'Ligue as estrelas. Procure o '+(n+1)+'.';
    case 'bolhas':return 'Estoure a bolha '+(n+1)+'.';
    case 'palavras':case 'silabas':return 'Monte '+g.word+'. Procure '+g.parts.find((_,j)=>!g.done?.has(j))+'.';
    case 'correio':return 'Entregue a carta na caixa da letra '+g.word+'.';
    case 'formas':return g.ordered?'Encaixe a forma no círculo dourado.':'Encaixe as peças no submarino.';
    case 'pintar':return g.selected<0?'Pegue a tinta '+({amarelo:'amarela',roxo:'roxa'}[names[g.list[v]]]||names[g.list[v]])+'.':'Passe o pincel nas pétalas claras.';
    case 'memoria':return g.selected<0?'Vire uma carta.':'Ache o par dela.';
    case 'bichos':return g.ordered?'Sirva quem tem o prato dourado.':'Leve cada comida até seu bichinho.';
    case 'guardar':if(g.ordered)return 'Guarde primeiro o item dourado.';return 'Guarde cada coisa com as suas amigas.';
    case 'arrumar':if(g.ordered)return 'Guarde primeiro o item dourado.';return 'Guarde a roupa, o livro e os brinquedos.';
    case 'mover':return n?'Leve o ursinho até o '+n+'.':'Toque no urso e siga os números até a cama.';
    case 'cha':return n<g.total?'Sirva uma xícara para cada amigo.':'Quantas xícaras você serviu?';
    case 'contas':return n<g.two?(g.minus?'Leve '+g.two+' para a cesta.':'Junte as frutas na bandeja.'):'Quanto é '+g.one+(g.minus?' menos ':' mais ')+g.two+'?';
    case 'cultivar':if(n===3&&g.level>1)return 'Visite as flores na ordem dos números.';return ['Coloque a muda no vaso.','Regue a flor.','Espere abrir…','Leve a abelha até a flor.'][n];
    case 'tempo':return ['Que chuva! O que vamos abrir?','Vamos proteger a cabeça do sol?','Está nevando. Que tal aquecer o pescoço?'][v];
    case 'sequencia':return 'Complete o colar. Que cor vem agora?';
    case 'musica':return g.playing?'Escute e veja quais teclas acendem.':'Repita as notas ou toque no triângulo para ouvir.';
    case 'lavar':return ['Abra a torneira.','Pegue o sabão.','Esfregue as duas mãos.','Enxágue na torneira.','Seque com a toalha.'][n];
    case 'cozinhar':return ({escolha:'Escolha uma receita.',ingredientes:'Coloque na tigela o que falta na receita.',mexer:'Mexa a massa em círculos.',forma:'Use o cortador para fazer biscoitos.',forno:'Leve a massa ao forno de brinquedo.',assando:'Espere o relógio tocar…',enfeite:'Coloque os morangos por cima.',servir:'Toque no lanche para levar.'})[g.phase];
   }
 }
 const trail=[[100,354],[223,236],[357,316],[478,196],[606,127]];
 const stamp=[[235,250],[360,191],[485,250]];
 const berries=[[264,174],[360,139],[456,174]];
 function act(g,x,y,kind){
   if(g.wait||g.won||g.playing)return;
   const {id,n,v,marked}=g,start=kind==='start',up=kind==='end';
   if(start)g.drag={ox:x,oy:y,x,y,last:null};
   const d=g.drag;if(!d)return;
   const {ox,oy}=d,dx=x-d.x,dy=y-d.y;
   const swept=(p,r)=>{
     const f=Math.max(0,Math.min(1,((p[0]-d.x)*dx+(p[1]-d.y)*dy)/(dx*dx+dy*dy||1)));
     return near(d.x+dx*f,d.y+dy*f,p,r);
   };
   const tap=near(x,y,[ox,oy],36),pick=(points,r=79,X=x,Y=y)=>points.findIndex(p=>near(X,Y,p,r));
   const ended=code=>{g.drag=null;return code};
   const miss=()=>ended('miss'),win=()=>{g.won=true;return ended('win')};
   const next=limit=>++g.n===limit?win():'ok';
   const hit=(p,r)=>near(x,y,p,r);
   const src=(p,r)=>near(ox,oy,p,r);
   const bottom=(count=3)=>range(count).map(i=>pos(i,count));
   if(id==='pintar'&&g.selected>=0||id==='lavar'&&n===2){
     const list=id==='lavar'?g.dirt:petals,old=marked.size;
     list.forEach((p,i)=>{
       if(marked.has(i)||!swept(p,id==='lavar'?(g.level===1?96:49):57))return;
       if(id==='pintar'){
         if(g.selected!==g.inks[marked.size])return;
         g.painted[i]=g.selected;
       }
       marked.add(i);
     });
     Object.assign(d,{x,y});if(up)g.drag=null;
     if(marked.size===list.length)return id==='lavar'?(g.n++,ended('ok')):win();
     if(id==='pintar'&&g.inks[marked.size]!==g.selected){
       g.v=g.inks[marked.size];g.selected=-1;return ended('ok');
     }
     return marked.size>old?'mark':undefined;
   }
   Object.assign(d,{x,y});if(up)g.drag=null;
   if(id==='estrelas'||id==='mover'){
     const list=g.points;
     const i=pick(list,id==='mover'?79:72);
     if(i<0)return;
     const k=id==='mover'?i:g.seq[i];
     if(k===n){marked.add(i);return next(list.length)}
     if(start&&k>n)return miss();
     return;
   }
   if(id==='cozinhar'&&g.phase==='mexer'){
     if(hit([360,246],177)){
       const a=Math.atan2(y-246,x-360);
       if(d.last!=null&&Math.hypot(x-360,y-246)>30)g.angle+=Math.abs(Math.sin(a-d.last));
       d.last=a;if(up&&tap)g.angle+=2.2;
       if(g.angle>=g.spin){g.phase=g.rec.steps[1];return ended('ok')}
     }
     return;
   }
   if(id==='pintar'){
     const i=pick(bottom());
     if(start&&i>=0){
       if(i!==v)return miss();
       g.selected=i;return 'ok';
     }
     return;
   }
   // Tanto o arrasto quanto dois toques podem ligar a peça ao seu destino.
   if(['bichos','guardar','arrumar','palavras','silabas','formas','tempo'].includes(id)){
     const count=g.tiles?.length||g.list?.length||3;
     const i=pick(bottom(count),Math.min(88,322/count));
     if(start&&i>=0&&!marked.has(i)){
       if(g.ordered&&['arrumar','guardar'].includes(id)&&i!==g.lineup[n])return miss();
       g.selected=i;d.picked=true;return 'pick'}
     if(!up)return;
     const k=g.selected;if(k<0)return y<300?miss():undefined;
     if(tap&&d.picked&&id!=='tempo')return 'chosen';
     const j=g.a[k],used=g.done??=new Set();
     let target;
     if(g.tiles){
       const t=g.parts.findIndex((s,i)=>s===g.tiles[k]&&!used.has(i)&&hit([side(i,count),238],Math.min(92,326/count)));
       if(t<0)return miss();used.add(t);
     }else if(id==='tempo'){
       if(k!==v||!tap&&!hit([360,190],145))return miss();
       if(++g.n===g.level)return win();
       g.v=g.weather[g.n];g.selected=-1;return ended('ok');
     }else{
       if(id==='arrumar')target=({vestido:0,livros:1,trem:2,bola:2,robo:2,ursinho:2})[g.list[k]];
       if(id==='guardar')target=things.findIndex(row=>row.includes(g.list[k]));
       const match=id==='bichos'||id==='formas';
       if(match){
         target=j;
         if(g.ordered&&target!==(g.lineup?.[n]??n))return miss();
       }
       const cols=match?count:3;
       if(!hit([side(target,cols),id==='bichos'?189:165],Math.min(107,350/cols)))return miss();
       used.add(target);
     }
     marked.add(k);g.selected=-1;return next(count);
   }
   if(!up)return;
   const i=pick(bottom(),94);
   switch(id){
     case 'frutas':{
       const j=pick(g.orchard,64,ox,oy);
       if(hit([360,386],110)&&j<0)return n===g.total?win():miss();
       if(j<0||marked.has(j))return;
       if(g.other.includes(j)||n===g.total||!tap&&!hit([360,386],130))return miss();
       marked.add(j);g.n++;return 'ok';
     }
     case 'bolhas':{const j=pick(g.points,86);if(j<0||marked.has(j))return;
      if(g.seq[j]!==n)return miss();marked.add(j);return next(g.points.length)}
     case 'correio':if(tap&&hit([360,391],103)){g.selected=0;return 'ok'}
       if(!hit([side(v),194],110)||!tap&&!src([360,391],117))return miss();
       if(++g.n===g.level)return win();
       g.v=g.letters[g.n];g.word=g.mail[g.v][0][0];g.selected=-1;return 'ok';
     case 'memoria':{
       const j=pick(g.grid.points,103*g.grid.scale);if(j<0||j===g.selected||marked.has(j))return;
       if(g.selected<0){g.selected=j;return 'ok'}
       if(g.cards[j]!==g.cards[g.selected]){g.wrong=j;return miss()}
       marked.add(j);marked.add(g.selected);g.selected=-1;return next(g.cards.length/2);
     }
     case 'cha':{
       if(n===g.total)return g.opts[i]===n?win():miss();
       const j=pick(range(g.total).map(k=>[side(k,g.total),226]),Math.min(94,325/g.total));
       if(j<0||marked.has(j)||!tap&&!src([360,394],108))return miss();
       marked.add(j);g.n++;return 'ok';
     }
     case 'contas':{
       if(n===g.two)return g.opts[i]===g.total?win():miss();
       if(g.minus){
         const taken=range(g.one-n).some(k=>src([360+spacing(g.one-n)*(k-(g.one-n-1)/2),207],56));
         if(!taken||!tap&&!hit([360,397],128))return miss();
         g.n++;return 'ok';
       }
       const j=pick(range(g.two).map(k=>[side(k,g.two),394]),89,ox,oy);
       if(j<0||marked.has(j)||!tap&&!hit([360,201],175))return miss();
       marked.add(j);g.n++;return 'ok';
     }
     case 'cultivar':{
       if(n===3){
         const index=marked.size;
         const bee=index?g.flowers[index-1]:[99,161],goal=g.flowers[index];
         if(!(tap&&hit(goal,86)||src(bee,90)&&(tap&&g.level===1||hit(goal,86))))return miss();
         marked.add(index);return marked.size===g.flowers.length?win():'ok';
       }
       if(!src(n===0?[134,332]:[585,289],112)||!tap&&!hit([360,261],132))return miss();
       g.n++;return n?'wait':'ok';
     }
     case 'sequencia':return (tap?i:pick(bottom(),93,ox,oy))===g.a[g.seq[4+n]]&&(tap||hit(g.neck[4+n],85))?next(g.neck.length-4):miss();
     case 'musica':if(hit([360,91],74)){g.n=0;return 'listen'}
       {const k=pick([[156,293],[360,293],[564,293]],104);if(k<0)return;
       g.lit=k;return g.seq[n]===k?next(g.seq.length):miss()}
     case 'lavar':{
       if(!src([[360,69],[105,382],null,[360,69],[608,382]][n],96))return miss();
       return next(5);
     }
     case 'cozinhar':{
       if(g.phase==='escolha'){
         const j=pick(range(5).map(cookPos),102);if(j<0)return;
         const base=RECIPES[j];
         g.rec={...base,ing:base.ing.map(([key,q],i)=>[key,q+(i<g.level-1?1:0)])};
         g.phase='ingredientes';g.amount=g.rec.ing.map(()=>0);return 'ok';
       }
       if(g.phase==='ingredientes'){
         const j=pick(bottom(g.amount.length),81,ox,oy);
         if(j<0||g.amount[j]>=g.rec.ing[j][1]||!tap&&!hit([360,222],141))return miss();
         g.amount[j]++;if(g.amount.every((q,i)=>q===g.rec.ing[i][1]))g.phase='mexer';
         return 'ok';
       }
       if(g.phase==='forma'||g.phase==='enfeite'){
         const j=pick(g.phase==='forma'?stamp:berries,61);
         if(j<0)return miss();marked.add(j);
         if(marked.size===3){marked.clear();g.phase=g.phase==='forma'?'forno':'servir'}
         return 'ok';
       }
       if(g.phase==='forno'){
         if(!hit([490,229],150)||!tap&&!src([145,262],122))return miss();g.phase='assando';return 'wait';
       }
       if(g.phase==='servir')return hit([360,242],182)?win():miss();
     }
   }
 }
 function draw(c,g,cover){
   const {dot,box,line,path,text,star}=Pilotos.paint(c),{id,n,v,marked,drag:d,selected:s}=g;
   const fx=g.fx,t=fx?.u??1,jump=Math.sin(Math.PI*t),u=1-(1-t)**2;
   const last=fx?.add?fx.index:-1,slot=fx?.add?fx.slot:-1;
   const fly=(from,to)=>from+(to-from)*u;
   const toy=(key,x,y,w,h=w)=>Objetos.fit(c,Objetos.model(key,.13),x,y,w,h);
   const shadow=(x,y,w)=>dot(x,y,w,'#51284938',w*.18);
   function back(a,b){
     const grad=c.createLinearGradient(0,0,0,480);
     grad.addColorStop(0,a);grad.addColorStop(1,b);box(0,0,720,480,0,grad);
   }
   function outside(cold=false,rain=false){
     back(cold?'#88b9ee':rain?'#7296bc':'#80d7fe',iv);
     for(let x of [20,536]){box(x,56,154,37,22,iv);dot(x+60,53,43,iv);dot(x+106,57,29,iv)}
     for(let j=0;j<3;j++)dot(j*372,480,477,cold?'#e8f9ff':['#69c495','#48aa8c','#a7d969'][j],210-j*28);
     for(let j=0;j<26;j++)dot((j*149)%720,346+j*37%134,4,j%2?iv:sun);
   }
   function room(wall,wood='#e9aa77'){
     back(wall,iv);
     for(let j=0;j<12;j++)box(j*62,0,27,320,3,'#ffffff2a');
     box(0,305,720,180,0,wood);
     for(let i=0;i<4;i++)line(0,311+i*46,720,311+i*46,5,'#ffffff48');
   }
   function night(){
     back('#292658','#7854b1');
     for(let j=0;j<58;j++)star(j*179%720,j*113%480,j%3+2,'#fffaddaa');
     dot(60,64,37,'#ffe68b');dot(74,50,34,'#342e66');
   }
   function token(x,y,w,h,col=iv){
     box(x-w/2,y-h/2+8,w,h,Math.min(22,h*.33),'#5a315e58');
     box(x-w/2,y-h/2,w,h,Math.min(22,h*.33),col);
   }
   function flag(x,y,t,col=ink){
     const w=String(t).length*17+39;
     token(x,y,w,45,col);text(t,x,y+1,26,iv);
   }
   function mark(x,y){dot(x,y,22,'#1ca082');text('✓',x,y,31,iv)}
   function glowing(x,y,r){dot(x,y,r+7,'#ffdc56');dot(x,y,r,iv)}
   function choices(len,drawItem){
     for(let i=0;i<len;i++){
       const [x,y]=pos(i,len);
       if(marked.has(i))continue;
       token(x,y,Math.min(174,614/len),123,i===s||g.ordered&&['arrumar','guardar'].includes(id)&&i===g.lineup[n]?'#ffcf56':iv);
       drawItem(i,x,y);
     }
     if(d&&s>=0&&!marked.has(s))drawItem(s,d.x,d.y-34);
   }
   function flower(x,y,r,col){
     for(let i=0;i<6;i++)dot(x+Math.sin(i*1.047)*r*.65,y+Math.cos(i*1.047)*r*.65,r*.48,col);
     dot(x,y,r*.39,sun);
   }
   function bead(x,y,k,r=47){
     dot(x,y+7,r,'#55385663');dot(x,y,r,colors[k]);dot(x-9,y-11,r*.73,'#ffffff21');
     dot(x-17,y-21,11,'#ffffffbb',7);dot(x+3,y,12,'#693b6655');
     if(k===0)star(x+3,y,19,iv);if(k===1)box(x-10,y-13,26,26,4,iv);if(k===2)dot(x,y,15,iv);
   }
   const numChoices=()=>g.opts.forEach((t,i)=>{token(...pos(i),155,111,colors[i===2?3:i]);text(t,side(i),386,57,iv);
     for(let k=0;k<t;k++)dot(side(i)+19*(k-(t-1)/2),425,7,iv)});
   function form(k,x,y,col){
     if(k===0)dot(x,y,44,col);
     if(k===1)box(x-40,y-40,80,80,8,col);
     if(k===2)path([[x,y-49],[x+49,y+38],[x-49,y+38]],col);
     if(k===3)star(x,y,54,col);
     if(k===4){for(const z of [-22,22])dot(x+z,y-14,26,col);path([[x-43,y+1],[x,y+46],[x+43,y+1],[x,y-21]],col)}
   }
   switch(id){
    case 'frutas':{
      outside();for(const x of [177,525]){box(x-28,54,56,244,20,'#995634');line(x,175,x+65,110,23,'#995634')}
      for(let j=0;j<9;j++){dot(j*92,110,124,'#27755d');dot(j*92,76-j%2*29,125,j%2?'#42a96a':'#6bb953')}
      for(let j=0;j<26;j++)dot(j*71%720,j*107%199,12,'#d6ed7188',6);
      const fruit=['maca','laranja','pera'][v];let got=0;
      shadow(360,446,155);toy('cesta',360,363,287,206);
      g.orchard.forEach(([x,y],j)=>{
       if(marked.has(j)){
         const X=360+48*(got++-(n-1)/2);
         if(j===last)toy(fruit,fly(x,X),fly(y,362)-50*jump,67+21*jump);
         else toy(fruit,X,362,67);
       }
       else {dot(x,y+19,46,'#204e404d');toy(g.other.includes(j)?'uva':fruit,x,y,106)}
      });
      if(d&&g.orchard.some(p=>near(d.ox,d.oy,p)))toy(fruit,d.x,d.y-17,98);
      if(g.other.length)toy(fruit,588,299,79);
      flag(588,372,n+' / '+g.total);if(n===g.total)mark(462,341);break;
    }
    case 'estrelas':{
      night();const points=g.seq.map((_,i)=>g.points[g.seq.indexOf(i)]);
      for(let j=1;j<points.length;j++)if(j<n||cover){
       const [a,b]=points[j-1],[x,y]=points[j];
       if(!cover&&j===n-1)line(a,b,fly(a,x),fly(b,y),8,iv);else line(a,b,x,y,8,iv);
      }
      if(d&&n)line(...points[n-1],d.x,d.y,4,'#ffffff99');
      points.forEach(([x,y],j)=>{
        dot(x,y,71,j<=n?'#ffcf4a47':'#d4cdf123');star(x,y,69,j<=n||cover?sun:'#ae9fe0');star(x,y,53,j<=n?iv:'#d7cfff');text(j+1,x,y+4,37);
      });break;
    }
    case 'bolhas':{
      back('#46d9ec','#2757ab');
      for(let i=0;i<30;i++)dot((i*237)%719,i*103%480,5+i%6,'#ffffff5e');
      for(let i=0;i<8;i++)dot(i*110,490,85,'#308b99',57);
      for(const x of [50,620])for(let k=-1;k<=1;k++)line(x,480,x+34*k,351+63*Math.abs(k),21,'#5ac5a7');
      for(let j=0;j<3;j++){
       const x=168+j*75,y=402-j%2*26;path([[x-20,y],[x-46,y-16],[x-46,y+16]],sun);dot(x,y,31,sun,19);dot(x+15,y-2,4,ink);
      }
      g.points.forEach(([x,y],i)=>{
       if(marked.has(i)){star(x,y,34,iv);return}
       dot(x,y,83,'#dbf8ff');dot(x,y,77,'#75dcfa');dot(x,y-6,69,'#a3eeff');dot(x-29,y-48,20,'#fff',10);dot(x+47,y+25,9,iv);text(g.seq[i]+1,x,y+4,69,'#21498f');
      });break;
    }
    case 'correio':{
      outside();line(0,385,720,385,147,'#d49a6c');line(0,379,720,379,139,'#ffe2a0');
      g.mail.forEach(([a,b,key],i)=>{
       const x=side(i);
       line(x,151,x,291,28,'#955d47');shadow(x,299,84);
       token(x,192,180,145,colors[i]);box(x-62,144,124,19,8,ink);
       box(x-83,189,166,61,15,iv);text(a+b,x,221,Math.min(29,147/(a+b).length*1.38));
       toy(key,x,70,120);
      });
      const [x,y]=g.won?[side(v),143]:d&&near(d.ox,d.oy,[360,391],117)?[d.x,d.y-23]:[360,391];
      if(fx?.add){
        const X=fly(360,side(fx.v)),Y=fly(391,173)-79*jump;
        token(X,Y,107,75,iv);text(g.mail[fx.v][0][0],X,Y,39,pink);
      }
      if(g.level>1)flag(583,398,Math.min(g.n+1,g.level)+' / '+g.level);
      token(x,y,164,114,s===0?'#ffed8b':iv);path([[x-72,y-48],[x,y+14],[x+72,y-48]],'#dca674',6);
      dot(x,y,40,pink);text(g.word,x,y,52,iv);break;
    }
    case 'palavras':case 'silabas':{
      const syll=id==='silabas',l=g.parts.length;
      if(!syll){outside();for(const x of [86,634])toy('tree2',x,130,166,235);box(0,180,720,122,17,'#965239');box(0,176,720,112,17,'#edb073')}
      else{
       room('#93dccf');token(360,228,659,146,'#237973');
       for(const x of [102,618]){token(x,90,82,94,pink);text('♪',x,88,61,iv)}
      }
      toy(g.icon,360,87,164);
      g.parts.forEach((k,i)=>{const x=side(i,l),ok=g.done?.has(i);
       c.save();
       if(slot===i)c.translate((side(fx.sel,l)-x)*(1-u),158*(1-u)-48*jump);
       token(x,234,Math.min(175,600/l),100,ok?aqua:iv);
       text(!ok&&g.hide&&i%2?'?':k,x,237,k.length>2?41:56,ok?iv:'#9e888c');c.restore()});
      choices(l,(i,x,y)=>{token(x,y-3,Math.min(syll?151:113,591/l),88,syll?grape:blue);text(g.tiles[i],x,y,g.tiles[i].length>2?40:55,iv)});break;
    }
    case 'formas':{
      back('#67ddf2','#216fbe');for(let i=1;i<26;i++)dot(i*143%720,i*97%400,7+i%6,'#dcffff78');
      box(321,28,40,101,11,'#e68b29');box(312,20,102,35,16,sun);box(390,13,31,50,7,ink);
      box(12,76,694,201,98,'#ee8743');box(12,64,694,188,94,sun);line(99,90,621,90,8,'#ffeda3');
      g.list.forEach((k,j)=>{const x=side(j,g.list.length);
       const r=g.list.length===5?62:73;
       dot(x,166,r,ink);dot(x,162,r-7,g.ordered&&j===n?'#ffc440':iv);
       if(g.ordered&&j===n)path([[x-26,48],[x+26,48],[x,89]],pink);
       if(j===slot)form(k,fly(side(fx.sel,g.list.length),x),fly(393,162),colors[k]);
       else form(k,x,162,g.done?.has(j)?colors[k]:'#48446c')});
      choices(g.list.length,(i,x,y)=>{const k=g.list[g.a[i]];form(k,x,y,colors[k])});break;
    }
    case 'pintar':{
      room('#ffd1cb');token(360,152,479,282,'#a36249');token(360,150,455,265,iv);
      line(360,280,360,153,15,aqua);dot(428,259,38,aqua,13);
      petals.forEach(([x,y],i)=>{dot(x,y,46,'#deb684');dot(x,y,41,marked.has(i)||cover&&i<3?colors[g.list[g.painted[i]??v]]:'#fff')});
      dot(360,151,42,sun);for(const x of [344,376])dot(x,145,5,ink);path([[351,164],[360,170],[369,164]],ink,5);
      token(62,128,84,88,iv);dot(62,128,34,colors[g.list[v]]);
      g.list.forEach((k,i)=>{const x=side(i);box(x-61,364,122,87,21,colors[k]);dot(x,369,64,iv,27);dot(x,368,55,colors[k],21);if(i===s)mark(x,415)});
      toy('pincel',d?d.x+15:658,d?d.y-28:160,106);break;
    }
    case 'memoria':{
      room('#8bb9ee','#80a6e2');g.cards.forEach((k,i)=>{
        c.save();const [u,w]=g.grid.points[i],x=0,y=0;
        c.translate(u,w);c.scale(g.grid.scale*(fx&&(s===i||last===i)?.08+.92*t:1),g.grid.scale);const face=marked.has(i)||s===i||g.wrong===i||cover&&i%3===0;
        token(x,y,186,194,face?iv:'#6952ac');
        if(face){toy(k,x,y,147);if(marked.has(i))mark(x+63,y+67)}
        else {box(x-81,y-86,162,169,18,'#9b78dc');star(x,y,76,sun);text('?',x,y+4,60,ink);for(const l of [-1,1])for(const h of [-1,1])dot(x+68*l,y+h*70,5,iv)}
        c.restore();
      });break;
    }
    case 'bichos':case 'guardar':case 'arrumar':{
      const food=id==='bichos',roomGame=id==='arrumar';
      if(food){
       outside();for(let i=0;i<12;i++)box(i*65,65,34,170,17,iv);for(let y of [110,204])box(0,y,720,21,5,'#fddc9a');
      }else room(roomGame?'#ab9bdf':'#ffd59d');
      const cols=food?g.list.length:3;
      for(let j=0;j<cols;j++){
        const x=side(j,cols);shadow(x,284,96);
        if(food){toy(friends[g.list[j]],x,139,Math.min(185,620/cols));
          if(g.ordered&&j===(g.lineup?.[n]??n)){
            dot(x,246,81,sun,50);path([[x-24,12],[x+24,12],[x,43]],pink);
          }
          toy('prato',x,247,149,72);if(g.done?.has(j))toy(meals[g.list[j]],j===slot?fly(side(fx.sel,cols),x):x,j===slot?fly(394,219)-57*jump:219,88)}
        else if(roomGame){
          if(j<2){token(x,154,186,243,j?'#ac6742':'#d47087');box(x-78,50,156,194,13,'#824459');
           if(j){for(const y of [143,236]){toy('livros',x,y-41,91);line(x-75,y,x+75,y,12,'#ffb979')}}
           else{line(x-71,73,x+71,73,12,iv);toy('vestido',x,143,147)}
          }else{toy('bola',x,102,88);toy('bau',x,203,186)}
        }else{
          token(x,152,190,235,iv);toy(things[j][0],x-36,88,77);toy(things[j][2],x+41,91,76);
          if(j===2){box(x-80,186,160,49,17,'#9bd3e9');toy('prato',x,188,155,87)}else toy(places[j],x,197,153,126);
        }
        if(g.done?.has(j))mark(x+71,243);
      }
      if(!food&&fx?.add&&fx.sel>=0)toy(g.list[fx.sel],fly(side(fx.sel,g.list.length),fx.x),fly(394,fx.y)-48*jump,105-38*t);
      const item=i=>food?meals[g.list[g.a[i]]]:g.list[i];
      choices(g.list.length,(i,x,y)=>toy(item(i),x,y,Math.min(110,545/g.list.length)));break;
    }
    case 'mover':{
      night();box(0,148,720,338,0,'#b27964');for(let j=0;j<9;j++)line(0,150+j*43,720,150+j*43,4,'#97596a');
      dot(331,304,294,'#89548b',142);dot(331,297,279,'#bc76ab',128);
      toy('cama',599,125,230,238);
      for(let j=1;j<g.points.length;j++){
        const [x,y]=g.points[j];dot(x,y,49,j===n?sun:'#fffcddaa');text(j,x,y,46,ink);
        if(j>1){const [u,w]=g.points[j-1];for(let q=1;q<4;q++)dot(x+(u-x)*q/4,y+(w-y)*q/4,6,iv)}
      }
      const [bx,by]=g.points[Math.max(0,n-1)],[px,py]=g.points[Math.max(0,n-2)];
      toy('ursinho',fly(px,bx),fly(py,by)-38*jump,143);if(g.won)text('Z z',625,57,41,iv);break;
    }
    case 'cha':{
      room('#fbd6ac','#dd83a2');dot(360,284,454,'#f38da6',114);
      for(let j=0;j<g.total;j++){
        const x=side(j,g.total),r=Math.min(74,304/g.total);
        toy(j<4?friends[g.a[j]??3]:j===4?'convidado_pato':'ursinho',x,104,r*2);
        dot(x,247,r,j===n?sun:iv,37);dot(x,245,r*.85,'#ffcdda',26);if(marked.has(j)){
          toy('xicara',x,212,Math.min(104,r*1.8));
          if(last===j){
            const sign=x>360?-1:1;
            line(x+sign*24,124,x,124+82*Math.min(1,t*2),7,'#c37942');
            toy('bule',x+sign*70,102-16*jump,115);
          }
        }
      }
      if(n===g.total)numChoices();
      else {toy('bule',144,370,165);toy('xicara',d?d.x:360,d?d.y-10:394,142);flag(586,385,n+' / '+g.total)}
      break;
    }
    case 'contas':{
      room('#93d4c4');token(360,59,303,77,'#245e61');text(g.one+(g.minus?' − ':' + ')+g.two+' = '+(g.won?g.total:'?'),360,61,46,iv);
      const item=['maca','pera','laranja'][v],q=g.one+(g.minus?-n:n);
      dot(360,238,302,'#618f9c',74);dot(360,228,303,iv,73);dot(360,224,278,'#c3edf4',61);
      for(let j=0;j<q;j++){
        const x=360+spacing(q)*(j-(q-1)/2);
        if(!g.minus&&fx?.add&&j===q-1)toy(item,fly(fx.ox,x),fly(392,207)-55*jump,spacing(q)*.93);
        else toy(item,x,207,spacing(q)*.93);
      }
      if(g.minus&&fx?.add)toy(item,fly(fx.ox,360),fly(207,388)-51*jump,67);
      if(n===g.two)numChoices();
      else {
        if(g.minus){toy('cesta',360,388,219,164);
          for(let j=0;j<n;j++)toy(item,360+51*(j-(n-1)/2),390,68);
          flag(555,384,n+' / '+g.two);
        }else
        for(let j=0;j<g.two;j++)if(!marked.has(j)){
          const x=side(j,g.two);token(x,396,140,118);toy(item,x,390,92);
        }
      }
      if(d&&n<g.two)toy(item,d.x,d.y-19,90);break;
    }
    case 'cultivar':{
      outside();shadow(360,423,146);box(253,299,214,126,39,'#c86048');box(237,286,246,44,14,'#fb9161');dot(360,289,119,'#944a35',26);
      if(n||cover){
        const t=cover?1:n===2?g.grow||0:n>=3?1:0;
        line(360,291,360,249-t*115,14,'#2c9067');
        for(const j of [-1,1])dot(360+40*j,263-52*t,45,'#46b963',18);
        flower(360,243-t*110,12+t*78,colors[v]);
        if(n===2)for(let i=0;i<12;i++)dot(283+(71*i)%151,17+(i*39+t*512)%210,5,blue,11);
      }else{glowing(134,332,75);toy('broto1',134,332,118)}
      if(n===1)glowing(585,289,75);
      toy('regador',585,289,152);
      const bee=(x,y)=>{for(let k of [-1,1])dot(x+12*k,y-20,15,iv,26);dot(x,y,37,sun,28);
        for(const k of [-18,0])line(x+k,y-20,x+k,y+20,10,ink);dot(x+22,y-5,5,ink)};
      if(n===3||cover){
        if(!cover&&g.level>1)g.flowers.forEach(([x,y],i)=>{
          if(i)flower(x,y,59,colors[i]);
          if(marked.has(i))mark(x,y);else {dot(x,y,23,i===marked.size?sun:iv);text(i+1,x,y,32)}
        });
        if(!marked.size&&!cover)glowing(99,161,55);
        bee(...(marked.size?g.flowers[marked.size-1]:[99,161]));
      }
      if(d){if(n===3)bee(d.x,d.y);else toy(n?'regador':'broto1',d.x,d.y-34,129)}
      break;
    }
    case 'tempo':{
      outside(v===2,!v);toy('tree2',89,184,149,209);
      if(v===1)toy('sol',575,85,151);
      else for(let j=0;j<68;j++){
       const x=27+j*181%714,y=(j*67+153*t)%327;if(v===2)star(x,y,7,iv);else line(x,y,x-7,y+13,5,'#baf6ff');
      }
      shadow(360,308,109);Objetos.fit(c,Bonecos.person('lorena',{traje:'lorena'},0),360,177,218,268);
      if(g.level>1)flag(105,293,Math.min(n+1,g.level)+' / '+g.level);
      const item=['guarda-chuva','chapéu','cachecol'];
      if(g.won)toy(item[v],v?360:431,v===2?168:64,v===0?191:128);else choices(3,(i,x,y)=>toy(item[i],x,y,122));break;
    }
    case 'sequencia':{
      room('#9c9cde','#ab77bc');path([[0,50],...g.neck,[720,50]],iv,9);
      for(const [i,[x,y]] of g.neck.entries()){
       if(i>=n+4){dot(x,y,50,iv);text('?',x,y,47,grape)}
       else bead(x,y+(i===n+3?119*(1-u):0),g.a[g.seq[i]]);
      }
      star(360,48,39,sun);for(const i of [0,1,2]){bead(...pos(i),i,54)}
      if(d){const k=range(3).find(j=>near(d.ox,d.oy,pos(j),78));if(k!=null)bead(d.x,d.y,k)}
      break;
    }
    case 'musica':{
      back('#482552','#a35290');for(let j=0;j<5;j++)line(0,37+24*j,720,37+24*j,3,'#ffffff57');
      for(let j=0;j<3;j++){const x=105+75*j;dot(x,111-j%2*25,24,j<n?sun:iv,16);line(x+20,110-j%2*25,x+20,48-j%2*22,7,iv)}
      dot(360,90,57,iv);path([[343,58],[389,90],[343,122]],aqua);
      const gap=260/g.seq.length;
      for(let j=0;j<g.seq.length;j++)star(433+gap*(j+.5),89,Math.min(31,gap*.48),j<n?sun:'#c895ca');
      box(24,154,672,295,42,ink);for(let i=0;i<3;i++){
       const x=156+204*i;token(x,296,184,245,g.lit===i?sun:iv);dot(x,330,57,colors[i]);text(['DÓ','MI','SOL'][i],x,332,38,i===2?ink:iv)
      }
      for(let x of [258,462])box(x-34,160,68,104,19,ink);break;
    }
    case 'lavar':{
      back('#8fd3ed','#cfe9ea');for(let j=0;j<35;j++)box(104*(j%7),Math.floor(j/7)*99,98,93,7,'#ffffff42');
      dot(360,286,275,iv,182);dot(360,282,246,'#94dceb',152);dot(360,288,216,'#6fc0df',127);
      if(n===0||n===3)glowing(360,68,61);
      toy('torneira',360,71,134);if(n>0&&n<=4)for(let i=0;i<5;i++)line(330+i*15,115,307+i*26,306,12,'#d7fbffaa');
      for(let k of [-1,1]){
       const x=360+k*103,skin='#f6ae7e';line(x,306,x+28*k,388,62,skin);
       for(let i=0;i<4;i++)line(x-44+i*29,232,x-44+i*29,156+Math.abs(i-1)*14,28,skin);
       line(x,282,x-k*73,221,34,skin);box(x-59,201,117,119,44,skin);

       if(n>=2&&n<4)for(let i=0;i<(n===3||marked.has(k===1?1:0)?17:5);i++)dot(x+46*Math.cos(i*2),219+59*Math.sin(i*4),12+i%5,'#ffffffcb');
       if(n>=4)star(x,237,32,iv);
      }
      if(n<3)g.dirt.forEach(([x,y],j)=>{
        if(!marked.has(j))for(let i=0;i<4;i++)dot(x+19*Math.cos(i*1.6),y+17*Math.sin(i*1.6),10,'#996041');
      });
      if(n===1||n===4)glowing(n===1?105:608,382,66);toy('sabonete',105,382,115);toy('toalhas',608,382,125);break;
    }
    case 'cozinhar':{
      room('#fdaca1');const {rec,phase}=g;
      const ingredient=(key,x,y,size)=>{toy(key,x,y,size);if(['farinha','sal','acucar','leite'].includes(key))flag(x,y+30,ING[key])};
      if(!rec){RECIPES.forEach(({id,n},j)=>{const [x,y]=cookPos(j);token(x,y,187,203);toy(id,x,y-18,147);text(n,x,y+72,25)});break}
      if(phase==='ingredientes'||phase==='mexer'){
       const mix=phase==='mexer';if(!mix)rec.ing.forEach(([k,m],i)=>{
        const x=side(i,g.amount.length);token(x,58,145,89,g.amount[i]===m?'#9af2d4':iv);
        toy(k,x-32,55,66);text(g.amount[i]+'/'+m,x+33,58,29);
        token(x,395,148,129);ingredient(k,x,384,91);
       });
       else {box(194,411,332,29,15,ink);box(199,416,322*Math.min(1,g.angle/g.spin),19,10,aqua)}
       const y=mix?217:188;
       if(fx?.phase==='ingredientes'){
         const i=range(g.amount.length).find(j=>Math.abs(side(j,g.amount.length)-fx.ox)<82);
         if(i!=null)toy(rec.ing[i][0],fly(fx.ox,360),fly(395,y)-102*jump,88);
       }
       shadow(360,y+113,161);box(215,y,290,112,61,'#b04754');dot(360,y,145,'#ff8383',70);dot(360,y,129,'#f7cf83',56);
       if(mix)for(let i=0;i<8;i++)dot(360+91*Math.sin(g.angle+4*i),y+41*Math.cos(g.angle+4*i),8,iv);
       else{
         dot(360,y,129,'#ad4146',56);
         const contents=rec.ing.flatMap(([key],j)=>Array(g.amount[j]).fill(key));
         contents.forEach((k,j)=>toy(k,360+(j-(contents.length-1)/2)*42,y+(j%2?10:-8),62));
       }
       if(mix)toy('colher',360+70*Math.cos(g.angle),y-42+48*Math.sin(g.angle),152);
       else if(d){const j=g.amount.findIndex((_,i)=>near(d.ox,d.oy,pos(i,g.amount.length),81));if(j>=0)toy(rec.ing[j][0],d.x,d.y-34,105)}
      }else if(phase==='forma'){
       dot(360,223,264,'#e49c50',143);dot(360,214,264,'#fcca89',141);
       stamp.forEach(([x,y],i)=>{dot(x,y,58,iv);if(marked.has(i))toy('biscoito',x,y,99);else dot(x,y,51,'#f5b462')});
       toy('biscoito',360,404,108);
      }else if(phase==='forno'||phase==='assando'){
       const wait=phase==='assando';
       token(489,224,349,352,'#497998');box(344,136,291,222,34,ink);box(361,152,257,184,21,wait?'#d47143':'#322945');
       for(const x of [371,425,601])dot(x,91,17,iv);
       if(wait){toy(rec.id,489,247,88+69*(g.grow||0));dot(155,212,87,iv);const a=6.28*(g.grow||0);line(155,212,155+62*Math.sin(a),212-62*Math.cos(a),12,pink)}
       else{const x=d?.x??145,y=d?.y??277;dot(x,y,108,ink,34);dot(x,y-17,94,'#f3ca7f',37);text('→',220,164,79)}
      }else{
       dot(360,332,238,iv,72);toy(rec.id,360,236,301);
       if(phase==='enfeite'||rec.steps.includes('enfeite'))berries.forEach(([x,y],j)=>{
        if(phase==='servir'||marked.has(j))toy('morango',x,y-(j===fx?.index?79*(1-u):0),84);else{glowing(x,y,37);text('+',x,y,49,pink)}
       });
       if(phase==='enfeite')toy('morango',d?.x??360,d?.y??421,96);
      }break;
    }
   }
 }
 function resume(g){
   if(g.id==='cozinhar')g.phase=g.rec.steps.includes('enfeite')?'enfeite':'servir';
   else g.n++;
 }
 return {create,draw,keys,act,prompt,resume};
})();
