// Cada desafio cabe em uma cena. O mesmo desenho serve de capa e de pista.
const Oficinas29=(()=>{
 const catalog={
  banhoPet:['Banho dos cães','Passe a esponja, tire a espuma com água e seque com a toalha.','Casa'],
  tijolos:['Tijolo por tijolo','Monte o muro de baixo para cima. Depois passe cimento, reboque e pinte.','Obra'],
  encaixe:['Porta e janelas','Encaixe cada peça na abertura igual.','Obra'],
  parede:['Pintor da vila','Arraste o rolo sobre a parte clara da parede até cobrir tudo.','Obra'],
  hortinha:['Minha cenoura','Semeie, regue e espere até poder colher.','Horta'],
  pao:['Pão da Vovó','Prepare a massa e asse o pão com a Vovó.','Padaria'],
  batedeira:['Batedeira','Leve os ingredientes à tigela. Depois misture.','Padaria'],
  camadas:['Bolo de festa','Monte o bolo do maior para o menor.','Padaria'],
  acucar:['Chuva de açúcar','Deslize a peneira e cubra o bolo de açúcar.','Padaria'],
  rosquinhas:['Rosquinhas','Corte a rosquinha e decore com cobertura e granulado.','Padaria'],
  costura:['Ponto a ponto','Costure o vestido seguindo os números.','Ateliê'],
  vestir:['Look em dupla','Arraste a peça com a mesma estampa da blusa.','Ateliê'],
  perfumaria:['Cada frasco','Guarde os frascos na ordem de altura.','Perfumaria'],
  fios:['Oficina de luz','Ligue as peças iguais no painel de brinquedo. Acenda a luz e encontre sua cor.','Praça'],
  garagem:['Carros da Debs','Lave a lataria, encaixe as rodas e teste os faróis.','Garagem'],
  luz:['Lanterna','Monte a lanterna de brinquedo e segure o facho sobre os bichinhos.','Praça'],
  pulseira:['Pulseira da Lolo','Complete a pulseira na ordem do modelo. Toque no coração para fechar.','Ateliê'],
  entregas:['Entrega do Vovô','Leve cada caixa à porta com o mesmo desenho. No final, toque no carimbo ao lado da carta.','Vila'],
  discos:['Na festa','Gire o disco no sentido da seta verde.','Festa'],
  voo:['Entrega pelo ar','Segure o botão vermelho até o arco. Solte e aperte para ir ao próximo.','Parque'],
  pista:['Pista do Max','Segure o botão vermelho até a bandeira. Solte e aperte para continuar.','Parque'],
  carga:['Na caminhonete','Arraste as caixas para a caçamba. Confira a quantidade e confirme.','Parque'],
  circuito:['Controle do Papai','Ajude o coelho a chegar em casa. Siga as formas em ordem.','Casa']
 };
 const special=id=>typeof Historias!=='undefined'&&Historias.keys.includes(id);
 const keys=Object.keys(catalog),pink='#ee678c',mint='#32b9a1',aqua='#40a8ec',gold='#ffbd43',ink='#523954',cream='#fff9e6',peach='#ffaa76';
 const pal=[pink,aqua,gold],turn=Math.PI*2;
 const sweet=['pao','batedeira','camadas','acucar','rosquinhas'];
 const trails={
   costura:[[164,341],[302,254],[415,339],[554,253]]
 };
 function create(id,random=Math.random,level=1,pet=null){
  if(['garagem','fios','luz','pulseira','entregas'].includes(id))return Missoes.make(id,random,level);
  if(id==='tijolos')return Obra.create(level,Math.floor(random()*3));
  if(id==='banhoPet')return Cuidados.create(level,pet||Familia.dogs[Math.floor(random()*Familia.dogs.length)]);
  if(Padaria.has(id))return Padaria.create(id,random,level);
  if(special(id))return Historias.create(id,random,level);
   if(id==='voo'||id==='pista')return Pilotos.create(id,random,level);
  const value=Math.floor(random()*3),next=(value+1+Math.floor(random()*2))%3;
  const order=[0,1,2];
  for(let i=2;i>0;i--){const j=Math.floor(random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
  const g={id,level,value,next,order,n:0,boxes:[],selected:-1,marked:new Set(),wait:false,won:false,drag:null,angle:0};
  if(trails[id])g.points=level===1?trails[id].map(([x,y])=>[x,value===0?592-y:y]):
    Array.from({length:3+level},(_,j)=>[141+438*j/(level+2),(value+j)%2?230:352]);
  if(id==='circuito')while(order.length<2+level)order.push((order.at(-1)+1+Math.floor(random()*2))%3);
  if(id==='carga'){
    g.value=Math.min(3,level-1);
    if(level===5)g.manifest=[...order,order[1],order[0]];
  }
  if(id==='hortinha'){
    g.water=0;g.wet=new Set();
    g.leaves=level<3?[]:level===3?[[245,233]]:[[245,233],[474,233]];
    g.bugs=level===5?[[307,143],[420,133]]:[];
    g.compost=[110,359];g.refuge=[602,190];
  }
  if(swipe.includes(id))g.strokes=[];
  if(id==='parede')g.patches=[];
  if(id==='discos')g.turn=0;
  if(id==='batedeira')g.rotation=0;
  // Toques finais sobre a própria obra. Cada símbolo pede uma peça da bandeja.
  const finishers={
    encaixe:['Decore a fachada.',[[198,287],[519,287],[356,122],[357,58]]],
    camadas:['Enfeite as camadas.',[[360,87],[297,161],[423,161],[360,241]]],
    vestir:['Combine os acessórios.',[[359,186],[270,92],[450,92],[359,263]]],
    perfumaria:['Cole os selos.',[[142,201],[360,193],[579,174],[360,277]]],
  };
  if(level>1&&finishers[id]){
    const [title,points]=finishers[id];
    g.details={title,points:points.slice(0,level-1),pattern:Array.from({length:level-1},(_,i)=>(order[i%3]+(i===3?1:0))%3),at:0};
  }
  g.beats=level+2;
  g.spin=6.22+(level-1)*1.55;
  g.direction=i=>level<3?(i%2?-1:1):[1,-1,-1,1,1,-1,1][i]*(value===0?-1:1);
  return g;
 }
 function prompt(g){
   if(g.mission)return Missoes.prompt(g);
   if(g.wall)return Obra.prompt(g);
   if(g.care)return Cuidados.prompt(g);
   if(Padaria.has(g.id))return Padaria.prompt(g);
   if(special(g.id))return Historias.prompt(g);
   const {id,value:v,n}=g;
   if(g.decorate){
     const {title,pattern,at}=g.details;
     return title+' Arraste '+(['o coração','a flor','a estrela'][pattern[at]]||'')+'.';
   }
   if(id==='hortinha'&&n===3){
     if(g.bugs.length)return 'Leve as joaninhas até a folha verde.';
     if(g.leaves.length)return 'Ponha as folhas secas na caixa de adubo.';
   }
   if(g.pts&&g.release!=null)return 'Solte o dedo para continuar.';
   if(id==='voo'||id==='pista')return g.n===g.pts.length-1?'Chegou!':(id==='pista'?'Segure o botão vermelho até a bandeira ':'Segure o botão vermelho até o arco ')+(g.n+1)+'.';
   const text={
    encaixe:g.selected<0?'Arraste a porta ou janela até o lugar dela.':'Solte na abertura igual.',
    parede:'Passe o rolo nas partes claras.',
    hortinha:['Arraste a semente até a terra.',g.level===1?'Leve o regador até a semente.':'Passe o regador sobre a terra. '+g.water+' de '+g.level+' gotas.','Espere brotar…','Puxe a cenoura para cima!'][n],
    batedeira:['Arraste a farinha até a tigela.','Leve o ovo até a tigela.','Arraste o leite até a tigela.','Faça círculos na tigela.'][Math.min(3,n)],
    camadas:n===0?'Arraste a maior camada para o prato.':'Leve a maior camada que sobrou.',
    acucar:'Espalhe o açúcar por cima do bolo.',
    perfumaria:n===0?'Arraste o frasco mais baixo até o um.':'Leve o menor frasco para o próximo lugar.',

    discos:g.direction(n)<0?'Gire para a esquerda.':'Gire para a direita.',
    carga:n===v+2?'Pronto! Toque no botão verde.':n>v+2?'Tire uma caixa da caçamba.':g.manifest?'Leve as caixas na ordem das cores.':g.selected>=0?'Arraste até a caçamba.':'Leve '+(v+2)+' caixas para a caçamba.',
    vestir:'Arraste a peça que combina com a blusa.',
    circuito:'Arraste a forma para o círculo do controle.'
   };
   return g.points?(n?'Puxe a linha até o '+(n+1)+'.':'Ligue os pontos. Comece no um.'):text[id]||catalog[id][1];
 }
 const slots=[[196,202],[357,245],[518,202]];
 const swipe=['parede','acucar'];
 const supply=i=>[141+219*i,394];
 const slot=(id,i)=>id==='encaixe'?slots[i]:id==='perfumaria'?[141+219*i,188]:[360,190];
 function piece(g,i){
   return g.id==='encaixe'?Number(g.order[i]===1):g.order[i];
 }
 function hit(x,y,[u,v],r=73){return Math.hypot(x-u,y-v)<r}
 function spots(g){
  if(g.care)return g.spots;
  if(g.id==='acucar'&&g.level>1)return Array.from({length:g.level+4},(_,i)=>[184+i*350/(g.level+3),i%2?192:240]);
  if(g.id==='parede'&&g.level>1){
    const cols=4+Math.floor(g.level/2),rows=g.level>=3?3:2;
    return Array.from({length:cols*rows},(_,i)=>[120+(i%cols+.5)*480/cols,110+(Math.floor(i/cols)+.5)*206/rows]);
  }
  if(g.id==='acucar')return [[186,237],[277,218],[360,241],[443,218],[531,237]];
  return Array.from({length:8},(_,i)=>[182+i%4*119,167+Math.floor(i/4)*111]);
 }
 function finish(g){
   if(g.details&&!g.decorate){g.decorate=true;g.drag=null;g.selected=-1;return 'ok'}
   g.won=true;return 'win';
 }
 // Um dedo por vez. O segundo toque não repete a ação.
 function act(g,x,y,kind,finger){
   if(g.mission)return Missoes.act(g,x,y,kind);
   if(g.wall)return Obra.act(g,x,y,kind);
   if(g.care)return Cuidados.act(g,x,y,kind);
   if(Padaria.has(g.id))return Padaria.act(g,x,y,kind,finger);
   if(special(g.id))return Historias.act(g,x,y,kind);
   if(g.pts)return Pilotos.input(g,x,y,kind,finger);
   if(kind==='cancel'){g.drag=null;g.selected=-1;return}
   if(g.id==='carga'&&!g.won)return Bancada.cargo(g,x,y,kind);
   if(g.wait||g.won)return;
   const {id,n,value:v,order}=g;
   const start=kind==='start',up=kind==='end';
   if(start)g.drag={x,y,ox:x,oy:y,last:null,dist:0,picked:false};
   const d=g.drag;if(!d)return;
   const px=d.x,py=d.y;d.x=x;d.y=y;const dist=Math.hypot(x-d.ox,y-d.oy);
   if(up)g.drag=null;
   function advance(max){g.n++;return g.n>=max?finish(g):'ok'}
   const miss=()=>{g.drag=null;g.selected=-1;return 'miss'};
   if(g.decorate){
     if(!up)return;
     const {points,pattern,at}=g.details;
     const tool=supply(pattern[at]),goal=points[at];
     if(!hit(d.ox,d.oy,tool,94)||dist<49||!hit(x,y,goal,77))return miss();
     return ++g.details.at===points.length?finish(g):'ok';
   }
   if(g.points){
     // A linha precisa partir do último ponto. Levantar o dedo não desfaz
     // o que já foi costurado e tocar em cada número não cria pontos.
     if(start){
       d.attached=hit(x,y,g.points[Math.max(0,n-1)],74);
       return;
     }
     if(!d.attached)return up?miss():undefined;
     if(!d.moving){
       if(dist<26){d.x=d.ox;d.y=d.oy;return up?miss():undefined}
       d.moving=true;
     }
     // Um risco rápido pode atravessar mais de um ponto entre eventos.
     let count=n,progress=0;
     const vx=x-px,vy=y-py;
     while(count<g.points.length){
       const pt=g.points[count];
       const f=Math.max(0,Math.min(1,((pt[0]-px)*vx+(pt[1]-py)*vy)/(vx*vx+vy*vy||1)));
       if(f<progress||!hit(px+vx*f,py+vy*f,pt,Math.min(68,190/g.level+19)))break;
       progress=f;count++;
     }
     if(count>n){g.n=count;return count===g.points.length?finish(g):'ok'}
     if(up&&g.points.slice(n+1).some(p=>hit(x,y,p,61))&&(!n||!hit(x,y,g.points[n-1],59)))return miss();
     return;
   }
   if(id==='parede'&&Math.abs(y-409)<55&&(Math.abs(x-157)<58||Math.abs(x-563)<58)){
     if(start){g.value=x<360?(g.value+2)%3:(g.value+1)%3;d.paintCan=true;return 'pick'}
     if(up&&d.paintCan&&!d.moving)return;
   }
   if(swipe.includes(id)){
     const points=spots(g),was=g.marked.size;
     if(!d.moving){
       if(dist<24){d.x=d.ox;d.y=d.oy;return up&&!d.paintCan?miss():undefined}
       d.moving=true;
     }
     // Uma passada realmente cobre o que ficou entre os dois eventos de toque.
     // Amostras subpixel são descartadas e o histórico tem tamanho limitado.
     if(Math.hypot(x-px,y-py)>2){
       const X=Math.max(-160,Math.min(880,x)),Y=Math.max(-120,Math.min(600,y));
       if(g.strokes.length===270)g.strokes.shift();
       g.strokes.push([px,py,X,Y,v]);g.handle={x:X,y:Y};
     }
     points.forEach((p,i)=>{
       const dx=x-px,dy=y-py;
       const t=Math.max(0,Math.min(1,((p[0]-px)*dx+(p[1]-py)*dy)/(dx*dx+dy*dy||1)));
       if(hit(px+t*dx,py+t*dy,p,id==='parede'?80-5*g.level:68-4*g.level)){
         g.marked.add(i);if(g.patches)g.patches[i]=v;
       }
     });
     if(g.marked.size===points.length){
       return finish(g);
     }
     if(g.marked.size>was)return 'mark';
     if(up&&dist<10&&!points.some(p=>hit(x,y,p,95)))return miss();
     return;
   }
   if(id==='hortinha'){
     if(n===3&&(g.bugs.length||g.leaves.length)){
       const bugs=g.bugs.length>0,items=bugs?g.bugs:g.leaves;
       if(start)d.pick=items.findIndex(pt=>hit(x,y,pt,bugs?54:64));
       if(!up)return;
       if(d.pick<0||!hit(x,y,bugs?g.refuge:g.compost,103))return miss();
       items.splice(d.pick,1);return 'ok';
     }
     if(start||n===2)return;
     if(n===0&&up){
       if(!hit(d.ox,d.oy,[119,278],98)||!hit(x,y,[360,274],119)||x-d.ox<94)return miss();
       g.n=1;return 'ok';
     }
     if(n===1){
       if(!hit(d.ox,d.oy,[605,278],100))return up?miss():undefined;
       const dx=x-px,dy=y-py;
       // A água só cai nos pontos sobre os quais o bico passou.
       if(d.ox-x>=75||d.poured)for(let i=0;i<g.level;i++){
         const X=360+(i-(g.level-1)/2)*53;
         const f=Math.max(0,Math.min(1,((X-px)*dx+(264-py)*dy)/(dx*dx+dy*dy||1)));
         if(Math.hypot(px+dx*f-X,py+dy*f-264)<(g.level===1?78:49))g.wet.add(i);
       }
       if(g.wet.size>g.water){
         d.poured=true;g.water=g.wet.size;
         if(g.water===g.level){g.n=2;g.drag=null;return 'wait'}
         return 'ok';
       }
       if(up&&!d.poured)return miss();
     }
     if(n===3&&up)return hit(d.ox,d.oy,[358,206],122)&&d.oy-y>58&&Math.abs(x-d.ox)<128?finish(g):miss();
     return;
   }
   if(id==='discos'){
     const radius=Math.hypot(x-360,y-241),dir=g.direction(n);
     // O disco acompanha o contato real, inclusive ao atravessar a emenda de ±π.
     if(start)d.prevTurn=g.turn;
     if(radius>43&&radius<213){
       const a=Math.atan2(y-241,x-360);
       if(d.last!==null)g.turn+=Math.atan2(Math.sin(a-d.last),Math.cos(a-d.last));
       d.last=a;
     }else d.last=null;
     if(!up)return;
     const spun=(g.turn-d.prevTurn)*dir;
     const swipe=dist>36&&hit(d.ox,d.oy,[360,241],197)&&(x-d.ox)*dir>=65&&d.oy<=251&&Math.abs(d.oy-y)<75;
     if(spun<.62&&!swipe){g.turn=d.prevTurn;return miss()}
     g.glide=dir*(spun>.62?.42:1.02);g.turn+=g.glide;
     return advance(g.beats);
   }
   if(id==='vestir'||id==='circuito'){
     const want=id==='circuito'?order[n]:v;
     if(start){
       g.selected=[0,1,2].find(i=>hit(x,y,supply(i),95))??-1;
       return;
     }
     if(!up)return;
     const k=g.selected;g.selected=-1;
     if(k<0)return;
     const target=id==='vestir'?[360,236]:[360+422*((n+.5)/order.length-.5),171];
     if(dist<62||!hit(x,y,target,id==='vestir'?107:73))return miss();
     return k===want?advance(id==='circuito'?order.length:1):miss();
   }
   if(id==='batedeira'&&n>=3){
     const radius=Math.hypot(y-226,x-352);
     if(radius>=28&&radius<172){
       const angle=Math.atan2(y-226,x-352);
       if(d.last!==null){
         // Ignorar cortes retos através do centro. O desenho dos batedores
         // acompanha o ângulo real, mesmo ao cruzar a emenda de ±π.
         const arc=Math.atan2(Math.sin(angle-d.last),Math.cos(angle-d.last));
         if(Math.abs(arc)<2.35){
           g.rotation+=arc;g.angle+=Math.abs(arc);d.dist+=Math.abs(arc);
         }
       }
       d.last=angle;
       if(g.angle>=g.spin)return finish(g);
     }else d.last=null;
     if(up&&d.dist<.14)return miss();
     return;
   }
   if(!['batedeira','encaixe','camadas','perfumaria'].includes(id))return;
   const src=[0,1,2].find(i=>hit(x,y,supply(i),96)&&!g.marked.has(i));
   if(start){g.selected=src??-1;if(src!=null){d.picked=true;return 'pick'}}
   if(!up)return;
   const i=g.selected;
   if(i===-1)return y<292?miss():null;
   const k=piece(g,i);
   if(!d.picked||dist<65||y>=327)return miss();
   let j=0;
   if(id==='encaixe'){
     j=slots.findIndex((p,index)=>!g.placed?.has(index)&&hit(x,y,p,85));
     if(j<0||k!==Number(j===1))return miss();
     (g.placed??=new Set()).add(j);
   }else{
     if(k!==(id==='camadas'?2-n:n))return miss();
     if(!hit(x,y,slot(id,k),id==='perfumaria'?91:150))return miss();
   }
   g.marked.add(i);g.selected=-1;g.n++;
   return g.n===3&&id!=='batedeira'?finish(g):'ok';
 }
 function resume(g){if(!g.wait||g.won)return;g.wait=false;if(Padaria.has(g.id))return Padaria.resume(g);if(special(g.id))return Historias.resume(g);g.n++}
 const skins=new Map();
 // Transições curtas só em resposta a uma ação. A simulação não depende dos quadros.
 function effects(c,g){
   const f=g.fx;if(!f||f.u>=1)return;
   const {dot,line,star,text}=Pilotos.paint(c),{x,y,u}=f,id=g.id;
   const foam=id==='bolhas';
   c.save();c.globalAlpha=1-u*u;
   if(id==='musica'||id==='discos'){
     for(let j=0;j<3;j++)text(j%2?'♪':'♫',x+Math.sin(5*u+j)*41,y-u*126-j*34,46,['#ffd660','#ff97a4','#acffff'][j]);
   }else if(id==='cultivar'){
     if(f.n===1)for(let i=0;i<14;i++){
       const t=(2*u+i*.17)%1;
       dot(545-186*t+19*Math.sin(i*2),207+102*t*t,6,'#4cc5f4',8);
     }
     else if(!f.n)dot(138+224*u,294-94*Math.sin(u*Math.PI),11,'#714331',7);
     else for(let i=0;i<10;i++)dot(x+93*u*Math.sin(6*i),y-81*u+i*9,7,'#85c75a',4);
   }else if(id==='cozinhar'&&f.phase==='ingredientes'){
     const X=360,Y=190;
     for(let j=0;j<25;j++){
       const t=Math.min(1,u*1.45-(j%5)*.1);
       if(t>=0)dot(X+53*Math.cos(j*17),Y-(1-t*t)*(119+21*Math.cos(j)),3+j%4,j%3?cream:'#ffc757');
     }
   }else if(['pintar','parede','acucar','hortinha','batedeira'].includes(id)){
     // Cada ferramenta desenha o próprio efeito.
   }else if(foam){
     for(let i=0;i<12;i++){
       const X=x+Math.cos(i*71)*(22+u*65),Y=y+37*Math.sin(i*71)-u*84,r=7+i%6*1.7;
       dot(X,Y,r,'#edffff');dot(X,Y,r-2,'#7ad8ec');dot(X-r*.3,Y-r*.33,3,'#ffffff');
     }
   }else if(id==='carga'){
     for(let i=0;i<9;i++)dot(x+(i-4)*23*u,y+30-39*Math.sin(Math.PI*u+i*.22),4+i%4,cream);
   }else{
     for(let j=0;j<6;j++)star(x+(30+51*u)*Math.cos(j*1.05),y+(25+48*u)*Math.sin(j*1.05)-18*u,12*(1-u)+3,j%2?'#fffdf3':'#ffc63c');
   }
   c.restore();
 }
 function draw(c,g,cover=false){
   c.save();c.scale((c.canvas?.width||720)/720,(c.canvas?.height||480)/480);
   if(g.mission){Missoes.draw(c,g,cover);c.restore();return}
   if(g.wall){Obra.draw(c,g,cover);c.restore();return}
   if(g.care){Cuidados.draw(c,g,cover);c.restore();return}
   if(Padaria.has(g.id)){Padaria.draw(c,g,cover);c.restore();return}
   if(special(g.id)){Historias.draw(c,g,cover);effects(c,g);c.restore();return}
   if(g.pts){Pilotos.draw(c,g,cover);c.restore();return}
   const {id,n,marked,value:v,next,order,drag:d}=g;
   const fx=g.fx,fall=fx?.add?1-fx.u:0,bounce=Math.sin(fall*Math.PI);

   const box=(x,y,w,h,r,col)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
   const dot=(x,y,r,col,h=r)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,h,0,0,turn);c.fill()};
   const line=(x,y,u,z,w,col)=>{c.lineCap='round';c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,z);c.stroke()};
   const text=(s,x,y,f,col=ink)=>{c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.font='900 '+f+'px sans-serif';c.fillText(s,x,y)};
   const image=(im,x,y,w,h=w)=>Objetos.fit(c,im,x,y,w,h);
   const toy=(id,x,y,w,h=w)=>image(Objetos.model(id,.15),x,y,w,h);
   const outdoor=['encaixe','parede','hortinha','pista','voo','carga'].includes(id);
   const dark=id==='discos';
   const bg=c.createLinearGradient(0,0,0,420);
   bg.addColorStop(0,dark?'#483965':outdoor?'#92d8ff':sweet.includes(id)?'#ffb1bb':'#baa9fb');
   bg.addColorStop(1,dark?'#935695':cream);
   c.fillStyle=bg;c.fillRect(0,0,720,480);
   if(outdoor){
    for(const u of [25,535]){box(u,68,146,34,17,cream);dot(u+58,62,37,cream);dot(u+96,67,25,cream)}
    for(const x of [0,535])dot(x,439,510,'#83c980',170);
    for(const x of [44,683])toy('tree1',x,192,112,201);
   }else for(let j=0;j<12;j++)box(64*j,-8,28,348,6,'#ffffff17');
   {
     box(0,314,720,194,0,dark?'#44365b':outdoor?'#f2c383':'#d78e66');
     for(let j=0;j<4;j++)box(0,317+48*j,720,44,2,dark?'#5f4272':j%2?'#ffdb98':'#f9c98b');
   }
   const {star,path}=Pilotos.paint(c);
   // Os adereços ficam nas margens para não cobrir os alvos.
   if(sweet.includes(id)){
     for(let i=0;i<12;i++){box(i*60,0,60,39,0,i%2?'#fff1d2':'#ed778f');dot(i*60+30,35,30,i%2?'#fff1d2':'#ed778f',24)}
     for(const x of [51,669]){
       line(x-50,212,x+50,212,14,'#a06051');
       box(x-31,138,62,66,13,'#ffffffbb');box(x-26,155,52,46,11,x===51?'#e75672':'#ed954b');
       box(x-34,131,68,15,4,ink);dot(x,177,14,cream);star(x,177,10,pink);
     }
   }
   if(id==='costura'||id==='vestir'){
     line(0,49,720,49,12,'#90576a');
     for(const x of [58,658]){
       const t=x===58?pink:mint;box(x-24,105,48,70,9,t);
       for(let j=0;j<7;j++)line(x-23,115+j*8,x+22,110+j*8,3,'#fff7');
       for(const y of [104,177])line(x-30,y,x+30,y,12,'#965746');
     }
   }

   if(id==='discos'){
     box(12,26,696,429,50,'#312747');
     for(const x of [63,657]){
       for(const y of [99,382]){dot(x,y,48,ink);dot(x,y,42,'#191a36');dot(x,y,25,'#77558d');dot(x,y,16,ink)}
       for(let j=0;j<6;j++){
         const r=14+10*Math.sin(j*1.52+g.turn);
         box(x-24,161+j*29,48,17,8,'#211b37');box(x-r,161+j*29,r*2,17,8,pal[j%3]);
       }
     }
   }
   function button(x,y,col=cream,w=162,h=128){
     box(x-w/2,y-h/2+8,w,h,25,'#67425e50');box(x-w/2,y-h/2,w,h,25,col);
   }
   function shape(k,x,y,r){
    if(k===0)dot(x,y,r,pink);
    if(k===1)box(x-r,y-r,r*2,r*2,7,aqua);
    if(k===2){c.fillStyle=gold;c.beginPath();c.moveTo(x,y-r-4);c.lineTo(x+r,y+r);c.lineTo(x-r,y+r);c.fill()}
   }
   const bottle=(j,x,y,r=1)=>{
     const h=[60,80,99][j]*r;
     box(x-30*r,y-h,60*r,h,14*r,pal[j]);box(x-18*r,y-h-13*r,36*r,16*r,4,ink);
     if(j===1){line(x,y-h-8*r,x,y-h-25*r,9*r,ink);line(x-4*r,y-h-25*r,x+22*r,y-h-25*r,9*r,ink)}
     if(j===2)for(let z=-1;z<=1;z++)line(x+8*z*r,y-h-11*r,x+8*z*r,y-h-3*r,3*r,gold);
     box(x-22*r,y-h*.78,44*r,h*.6,9,cream);shape(j,x,y-h*.49,11*r);
     box(x-26*r,y-h*.87,6*r,h*.65,4,'#fff9');
   };
   function cake(x,y,r,k){
    const h=39;
    box(x-r,y-h,r*2,h,16,'#bf724d');dot(x,y-8,r,'#bf724d',14);
    box(x-r,y-h,r*2,16,8,pal[k]);dot(x,y-h,r,pal[k],15);
    dot(x-3,y-h-2,r-6,'#fff6',12);
    line(x-r+9,y-5,x+r-9,y-5,6,'#fff4c9');
    for(let j=0;j<5;j++){const u=x+r*(j-2)*.35;dot(u,y-h+12,7,pal[k],j%2?14:19);dot(u,y-h-9,6,cream);dot(u,y-h-14,5,pink)}
    for(let j=0;j<6;j++)dot(x-r*.81+j*r*.32,y-h+11+Math.sin(j*.68)*5,5,cream);
   }
   function entry(x,y,k,done){
     const h=k?128:96,w=k?79:102;
     box(x-w/2-6,y-h/2-6,w+12,h+12,9,done?cream:'#96654a');
     box(x-w/2,y-h/2,w,h,6,done?k?'#e66172':'#6fcceb':'#6d4a49');
     if(!done){text('?',x,y,35,'#ffdeba');return}
     if(k){
       box(x-29,y-49,58,49,6,'#9e4161');box(x-25,y-45,50,41,5,'#a9e6ef');
       line(x,y-45,x,y-4,5,cream);line(x-25,y-24,x+25,y-24,5,cream);
       for(const s of [-1,1])box(x+14*s-10,y+15,20,37,4,'#c9495c');
       dot(x+23,y+10,8,ink);dot(x+24,y+8,7,gold);dot(x+21,y+6,2,cream);
     }else{
       path([[x-45,y+7],[x-14,y-45],[x+3,y-45],[x-42,y+34]],'#ffffff66');
       line(x-47,y,x+47,y,7,cream);line(x,y-44,x,y+44,7,cream);
       box(x-58,y+42,116,10,4,'#a25346');box(x-57,y+41,114,5,2,cream);
     }
   }
   if(['encaixe','parede'].includes(id)){
     box(108,90,505,231,7,'#996753');box(119,85,482,231,7,peach);
     if(id==='parede'){
       const cols=4+Math.floor(g.level/2),rows=g.level>=3?3:2;
       const w=480/cols,h=206/rows;
       box(120,105,480,211,1,'#ffefd4');
       c.save();c.beginPath();c.rect(120,105,480,211);c.clip();
       const drawn=cover?[[188,146,476,160],[183,248,261,224]]:g.strokes;
       // Pintar uma região nunca muda a cor das passadas anteriores.
       c.lineCap='round';c.lineWidth=w*.86;
       let batch=-1;
       for(const [a,b,x,y,color=v] of drawn){
         if(batch!==color){
           if(batch!==-1)c.stroke();
           c.beginPath();batch=color;c.strokeStyle=pal[color];
         }
         c.moveTo(a,b);c.lineTo(x,y+.01);
       }
       if(batch!==-1)c.stroke();
       spots(g).forEach(([x,y],i)=>{
         if(marked.has(i)){
           const r=i===fx?.index?Math.min(1,.47+1.9*fx.u):1;
           box(x-w*r*.51,y-h*r*.52,w*r*1.02,h*r*1.04,3,pal[g.patches[i]??v]);
         }else if(!cover){
           dot(x,y,17,'#e7c99c');dot(x,y,13,cream);dot(x,y,7,pal[v]);
         }
       });
       for(let j=0;j<7;j++)line(118,115+j*32,605,115+j*32,3,'#fff4');
       c.restore();
     }
     c.fillStyle='#a74051';c.beginPath();c.moveTo(68,111);c.lineTo(358,8);c.lineTo(652,111);c.fill();
     line(69,105,358,10,14,pink);line(358,10,653,105,14,pink);
     for(let i=1;i<9;i++){const x=68+58*i;line(x,103-Math.min(i,10-i)*18,x,103,5,'#8e3a4744')}
     for(const x of [70,648]){box(x-27,241,54,74,15,'#cf6646');toy('flor',x,232,87)}
     dot(358,68,27,cream);dot(358,68,20,aqua);
     if(id==='encaixe')slots.forEach(([x,y],j)=>{
       const placed=g.placed?.has(j),u=placed&&fx?.slot===j&&fx?.add?fall:0;
       if(!placed||u)entry(x,y,Number(j===1),false);
       if(placed){
         entry(x+(fx?.x-x||0)*u,y+(fx?.y-y-31||0)*u-13*Math.sin(u*Math.PI),Number(j===1),true);
         if(j!==1)for(let i=-1;i<=1;i++){
           const X=x+i*25,Y=y+41;
           line(X,Y,X+i*3,Y-16,5,'#54945d');dot(X+i*3,Y-16,9,i?pink:gold);dot(X+i*3,Y-16,4,cream);
         }
       }else if(g.selected>=0&&piece(g,g.selected)===Number(j===1)){
         dot(x,y,24,mint);path([[x-11,y-4],[x,y+6],[x+11,y-4]],cream,6);
       }
     });
     if(id==='parede'){
       for(const x of [157,563]){box(x-43,376,86,68,14,'#546282');dot(x,376,45,cream,15);dot(x,375,39,pal[(v+(x<360?2:1))%3],11);dot(x,412,20,pal[(v+(x<360?2:1))%3]);text('↻',x,412,30,cream)}
       if(g.won){
         const t=fx?Math.min(1,fx.u*1.8):1;
         c.save();c.translate(360,316);c.scale(t,t);c.translate(-360,-316);
         for(const [x,y] of slots)entry(x,y,Number(x===357),true);
         for(const x of [196,518]){box(x-66,254,132,18,5,cream);for(let j=-1;j<=1;j++)toy('flor',x+34*j,237,48)}
         c.restore();
       }
       const x=d?.x??(cover?442:fx?.x??354),y=d?.y??(cover?174:fx?.y??383);
       c.save();c.translate(x,y);c.rotate(d?Math.sin(y*.04)*.13:0);
       path([[0,0],[60,0],[60,39],[0,39],[0,84]],ink,10);
       line(0,54,0,88,20,ink);line(0,54,0,82,12,peach);
       box(-51,-24,104,47,14,ink);box(-48,-21,98,41,12,pal[v]);box(-41,-18+(Math.abs(y)%19),83,8,4,'#fff8');
       for(let j=-1;j<=1;j++)dot(j*32,17,5,pal[v],8+4*Math.sin(y/12+j));
       c.restore();
     }
   }else if(id==='hortinha'){
     Bancada.garden(c,g,cover);
   }else if(id==='carga'){
     Bancada.truck(c,g,cover);
   }else if(g.points){
     if(id==='costura'){
       c.fillStyle=pal[v];c.beginPath();c.moveTo(282,40);for(const p of [[435,40],[454,174],[626,405],[94,405],[265,174]])c.lineTo(...p);c.fill();
       dot(360,42,63,'#fff2d6',35);box(251,160,220,28,11,cream);toy('flor',361,174,82);
       for(let j=-2;j<=2;j++)line(360+32*j,194,360+91*j,394,10,'#ffffff3b');
       for(const x of [250,467])dot(x,82,42,pal[v]);line(103,400,614,400,15,cream);
       for(let j=0;j<14;j++)dot(126+j*36,383,5,cream);
     }
     for(let j=1;j<g.points.length;j++){
       const p=g.points[j-1],q=g.points[j];

       c.save();c.setLineDash?.([15,19]);line(...p,...q,7,cream);
       if(j<n){const t=j===n-1?1-fall:1;line(...p,p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,11,'#863260')}
       c.restore()
     }
     g.points.forEach(([x,y],i)=>{

       dot(x,y,47,i<n?mint:i===n?gold:ink);dot(x,y,37,cream);text(i<n?'✓':i+1,x,y,41);
     });
     const [x,y]=n?g.points[n-1]:[95,260];
     const p=d?.attached?[d.x,d.y-22]:[x,y-(n?25:0)-33*bounce];
     if(n){
       c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+65,y+38*bounce,p[0]+41,p[1]-48);
       c.lineWidth=5;c.strokeStyle='#bd4780';c.stroke();
     }
     if(id==='costura'){
       const [X,Y]=p;
       line(X,Y,X+45,Y-52,13,ink);line(X+2,Y-1,X+44,Y-51,7,'#cce0f2');
       dot(X+45,Y-52,10,ink);dot(X+45,Y-52,5,cream);
       for(let j=0;j<n;j++){
         const [a,b]=g.points[j];
         if(j!==n-1||g.won){
           dot(a,b,28,pal[(j+1)%3]);dot(a,b,22,'#fff4');
           for(const u of [-7,7])for(const v of [-7,7])dot(a+u,b+v,4,ink);
           line(a-6,b-6,a+6,b+6,4,cream);line(a-6,b+6,a+6,b-6,4,cream);
         }
       }
     }

   }else if(id==='acucar'){
     dot(360,377,247,'#b46662',52);dot(360,365,247,cream,53);
     for(let j=0;j<3;j++)cake(360,360-j*54,203,j);
     dot(360,223,204,'#8f4942',64);
     c.save();c.beginPath();c.ellipse(360,223,203,63,0,0,turn);c.clip();
     // A cobertura permanece exatamente no caminho da peneira.
     const t=fx?.u??1;
     c.beginPath();
     for(const [a,b,x,y] of g.strokes){c.moveTo(a,b);c.lineTo(x,y+.01)}
     c.strokeStyle='#ffebc8a8';c.lineCap='round';c.lineWidth=54;c.stroke();
     spots(g).forEach(([x,y],i)=>{
       if(marked.has(i)||cover&&i<3){
         const r=fx?.index===i?.46+.54*t:1;
         for(let j=0;j<77;j++)dot(x+48*r*Math.sin(j*97+i),y+39*r*Math.cos(j*4.6),2+j%3,cream);
       }else{dot(x,y,17,'#f4c897');dot(x,y,11,'#ac654e');star(x,y,9,cream)}
     });
     if(g.won){c.globalAlpha=t;dot(360,223,203,'#fff3d8',63);
       for(let i=0;i<7;i++)star(360+(i-3)*51,224+22*Math.sin(i*1.04),i===3?24:13,i%2?pink:'#bc6d3d')}
     c.restore();
     if(!g.won){
       const x=d?.x??fx?.x??340,y=d?d.y-83:fx?fx.y-89:83;
       c.save();c.translate(x+Math.sin(y*.19)*7,y);c.rotate(.09*Math.cos(x*.11));
       line(29,-2,133,-12,20,ink);line(88,-8,135,-13,19,pink);
       dot(0,9,72,'#7893ab',36);
       for(let i=-4;i<=4;i++)line(i*13,1,i*11,34-Math.abs(i)*2,3,'#dfe9e8');
       dot(0,0,73,ink,26);dot(0,-4,66,cream,22);
       dot(-6,-12,36,'#fffdf8',19);
       for(let j=0;j<23;j++){
         const u=(j*.618+2*t+Math.abs(x+y)/83)%1;
         dot(52*Math.sin(j*2.4),34+u*64,1.5+j%3,cream);
       }
       c.restore();
     }else for(const k of [-1,1])toy('morango',360+k*139,193-65*(1-t),66);
   }else if(id==='discos'){
       dot(360,241,186,ink);for(let i=0;i<6;i++)dot(360,241,169-i*11,i%2?'#423856':'#39334b');
       line(499,63,567,63,10,cream);line(566,63,490,148,9,cream);dot(566,63,16,gold);box(474,130,31,37,6,aqua);
       dot(360,241,82,pink);dot(360,241,17,cream);
       const spin=g.turn-(d?0:(g.glide||0)*fall**2);
       c.save();c.translate(360,241);c.rotate(spin);
       for(const i of [-1,1]){
         for(let j=0;j<3;j++){
           c.beginPath();c.arc(0,0,105+23*j,i>0?.4:3.54,i>0?.98:4.12);
           c.lineWidth=9;c.strokeStyle='#b0d4ee55';c.stroke();
         }
         star(0,57*i,16,cream);dot(0,129*i,7,gold);
       }
       c.restore();
       // O aro acompanha o dedo. A ponta fica no sentido pedido até a próxima batida.
       if(!g.won){
         const sign=g.direction(n);
         c.save();c.translate(360,241);c.scale(sign,1);
         c.strokeStyle='#97f8d0';c.lineWidth=8;c.beginPath();c.arc(0,0,100,-2.29,-.92);c.stroke();
         path([[44,-66],[81,-65],[69,-100]],'#97f8d0');c.restore();
       }
       for(let j=0;j<9;j++){const h=33+26*Math.sin(j*3+(n-fall)*2);box(209+j*35,448-h,23,h,7,pal[j%3])}
     for(let j=0;j<g.beats;j++)dot(360+(j-(g.beats-1)/2)*32,29,11,j<n?mint:j===n?gold:cream);
     if(n<g.beats){
       // As antigas setas pareciam botões. As marcas agora ficam no vinil.
       const sign=g.direction(n);
       for(let k=0;k<5;k++){
         const a=-2.35+k*.38;
         dot(360+sign*133*Math.cos(a),241+133*Math.sin(a),k+4,cream);
       }
     }
   }else if(id==='batedeira'){
     const t=fx?.u??1,adding=fx?.add&&fx.n<3,k=adding?fx.n:-1;
     const ready=n===3,spin=g.rotation;
     const a=ready?spin*2.4:0;
     // Base com botão, alavanca e dois batedores independentes.
     box(186,274,368,53,25,'#9d385a');box(184,268,365,43,21,pink);
     box(437,50,89,232,27,'#b23861');box(434,50,77,229,26,pink);
     box(184,28,349,94,36,'#a63859');box(181,21,344,87,36,pink);
     box(204,31,205,11,6,'#ffabb9');dot(465,70,29,'#923950');dot(464,66,25,cream);
     line(464,66,464+15*Math.sin(a*.35),66-15*Math.cos(a*.35),7,ink);
     for(let j=0;j<3;j++)line(210,65+j*10,255,65+j*10,4,'#c63d6b');
     for(const X of [312,376]){box(X-14,108,28,27,6,ink);line(X,119,X,194,10,'#71859a')}
     box(203,188,290,117,53,'#477399');box(204,186,277,108,50,'#84bfde');
     line(225,234,239,260,9,'#d6f5ff');dot(350,189,148,'#c2ebf5',53);dot(350,189,138,'#416895',46);
     dot(350,190,130,n||cover?'#f9cd87':'#dbefff',40);
     if(n||cover)for(let j=0;j<4;j++){
       c.beginPath();c.ellipse(350,189,32+j*24,11+7*j,0,a+j,a+j+4.5);
       c.strokeStyle=j%2?'#fff4ca':'#e6a559';c.lineWidth=5;c.stroke();
     }
     if(n>0&&!ready)dot(276,185,42,cream,20);
     if(n>=2&&(!adding||t>.55)&&!ready)dot(401,187,24,'#ff9227',15);
     for(const X of [312,376]){
       const dir=X===312?1:-1;
       for(let j=0;j<3;j++){
         const z=25*Math.cos(a*dir+j*turn/3);
         c.beginPath();c.moveTo(X,137);c.bezierCurveTo(X+z,147,X+z,209,X,206);
         c.lineWidth=5;c.strokeStyle=j?'#e7f4f4':'#627c98';c.stroke();
       }
     }
     if(adding){
       const progress=Math.min(1,t*3),x=fx.x+(288-fx.x)*progress,y=fx.y-31+(126-fx.y)*progress;
       c.save();c.globalAlpha=Math.min(1,(1-t)*6);c.translate(x,y);
       if(k===1&&progress===1){
         for(const side of [-1,1]){
           const X=side*(t-.33)*109+41;
           path([[X-24,-19],[X-7,-8],[X,-15],[X+9,-5],[X+24,-20],[X+22,20],[X-20,20]],cream);
         }
         dot(52,28+105*(t-.33),17,gold,19);
       }else{
         c.rotate(-1.9*progress);choiceMixer(k,0,0);
         if(progress===1){
           c.rotate(1.9);
           if(k===2)line(40,14,79,95,13,cream);
           else for(let j=0;j<31;j++){
             const u=(j*.618+t*3)%1;dot(42+u*21+Math.cos(j)*11,9+88*u,3+j%4,cream);
           }
         }
       }
       c.restore();
     }
     if(ready){
       if(d||fx)for(let j=0;j<8;j++)dot(350+127*Math.sin(j*3+a),181+38*Math.cos(j*3+a),3+j%3,cream);
       box(188,359,344,35,17,ink);box(194,365,332*Math.min(1,g.angle/g.spin),23,12,mint);
       // Uma seta desenhada em vez de um glifo ausente em alguns tablets.
       if(!g.won){
         const guide=(ink,w)=>{
           c.beginPath();c.ellipse(352,219,94,57,0,-2.15,3.08);
           c.strokeStyle=ink;c.lineCap='round';c.lineWidth=w;c.stroke();
         };
         guide(cream,11);guide('#267574',5);
         path([[240,234],[258,200],[279,232]],'#267574');
       }else path([[311,234],[343,261],[399,207]],cream,11);
     }
   }else if(id==='camadas'){
     dot(360,288,200,ink,34);dot(360,276,200,cream,34);
     for(let j=0;j<(cover?3:n);j++)cake(360,268-j*56-(j===n-1?34*bounce:0),157-j*36,2-j);
     if(!n&&!cover)text('1',360,208,60,ink);
   }else if(id==='perfumaria'){
     box(30,258,660,25,12,'#9d5743');for(let j=0;j<3;j++){button(141+219*j,176,'#fff6',144,228);
       if(j<n)bottle(j,141+219*j,242+(j===n-1?25*bounce:0),1.4);else text(j+1,141+219*j,172,55,ink)}
   }else if(id==='circuito'){
     // O controle vira uma pequena paisagem. Uma forma correta vale um salto.
     const count=order.length,gap=422/count;
     const at=i=>360+gap*(i-(count-1)*.5);
     const step=cover?Math.min(2,count-1):n,pos=at(0)-gap*(1-step+fall);
     const hill=['#75b891','#3f9b8c','#d3a34f','#8f96cc','#6f60af'][g.level-1];
     const sky=['#90daee','#a6e4de','#ffc491','#bdc7ee','#5e639a'][g.level-1];
     for(const x of [84,636]){
       dot(x,180,77,ink,128);dot(x,169,70,'#665897',118);
     }
     box(61,22,598,245,66,ink);box(61,16,598,237,65,'#665897');
     box(117,19,486,225,37,'#393458');box(123,24,474,212,33,sky);
     c.save();c.beginPath();c.roundRect(123,24,474,212,33);c.clip();
     dot(523,62,22,'#ffea97');
     if(g.level===5){dot(531,54,20,sky);for(let j=0;j<8;j++)star(151+j*45,44+j%3*15,5,cream)}
     for(let j=0;j<5;j++)dot(124+j*140,140,118,hill,50+j%2*31);
     for(let j=0;j<4;j++){
       const x=156+j*102+Math.sin(j)*18;
       dot(x,59+j%2*18,27,'#ffffff8c',8);dot(x,52+j%2*18,14,'#ffffff8c',10);
     }
     box(116,122,500,120,0,'#fff2d9');
     line(125,123,590,123,7,'#64b880');
     const X=557;
     box(X-18,91,36,30,3,cream);box(X-5,103,10,18,2,ink);
     path([[X-26,94],[X,71],[X+26,94]],pink);
     for(let j=0;j<count;j++){
       const x=at(j);
       dot(x,228,8,j<step?'#1da185':'#dbc3b4',4);
       if(j===step){dot(x,171,Math.min(42,gap*.48),ink);dot(x,171,Math.min(38,gap*.43),cream)}
       shape(order[j],x,171,Math.min(28,gap*.32));
       if(j<step)text('✓',x,172,34,ink);
     }
     const xx=g.won?543-(543-at(count-2))*fall:Math.max(152,Math.min(554,pos)),yy=105-32*bounce;
     dot(xx,118,17,'#41255244',5);
     c.translate(xx,yy);
     for(const k of [-1,1]){
       dot(7*k,-18,6,cream,13);dot(7*k,-19,2.7,pink,8);
     }
     dot(-15,5,6,cream);dot(0,0,16,cream,15);dot(7,-3,3,ink);dot(-2,4,4,'#ff9eb6');dot(15,2,2,ink);
     c.restore();
     line(24,158,99,158,20,ink);line(61,120,61,196,19,ink);
     for(let j=0;j<3;j++)dot(642+j%2*25,120+j*35,12,pal[j]);
   }else if(id==='vestir'){
     // No provador a transparência indica onde soltar a peça.
     line(360,48,360,74,9,ink);path([[229,114],[360,69],[491,114],[229,114]],'#ad6547',14);
     const base=['#ffbacb','#a7e6f9','#ffedb1'][v];
     const shirt=(x,y,k)=>{
       for(const side of [-1,1]){
         dot(x+side*77,y,32,base,34);
         line(x+85*side,y+31,x+107*side,y+12,8,cream);
       }
       box(x-65,y-34,130,126,18,base);dot(x,y-35,34,cream,21);
       dot(x,y-39,28,'#ab80d3',18);shape(k,x,y+29,26);
       for(const side of [-1,1])for(let j=0;j<3;j++)dot(x+45*side,y+j*23,4,cream);
     };
     shirt(360,96,v);line(301,175,420,175,10,pal[v]);dot(359,293,118,'#67528344',21);
     const done=g.won||cover||g.decorate;
     c.save();if(!done)c.globalAlpha=.28;
     c.translate(360,235+(done?19*bounce:0));c.scale(1.21,1.05);outfit(v,0,0);c.restore();
     if(!done)for(const direction of [-1,1]){
       const x=360+direction*122;
       path([[x+17*direction,232],[x-7*direction,232],[x-7*direction,222],[x-27*direction,236],[x-7*direction,250],[x-7*direction,240],[x+17*direction,240]],ink);
     }
   }
   function outfit(i,x,y){
     const k=g.level,base=['#ee8bad','#72c5ed','#ffce54'][i],edge=['#ad486c','#2b84b3','#d88233'][i];
     c.save();c.translate(x,y);
     if(k===2||k===4){
       const h=k===2?17:43;
       for(const side of [-1,1]){
         const q=side*25;
         box(q-24,-32,48,h+34,7,edge);box(q-22,-34,44,h+32,6,base);
         line(q-19,h-4,q+19,h-4,7,cream);
         line(q-13,-21,q+10,-12,5,cream);
       }
       dot(0,-24,16,cream);shape(i,0,-24,10);
     }else{
       const w=k===3?54:69;
       path([[-42,-39],[42,-39],[w+2,34],[0,49],[-w-2,34]],edge);
       path([[-41,-40],[41,-40],[w,29],[0,42],[-w,29]],base);
       for(const j of [-2,-1,1,2])line(15*j,-32,w*j*.43,31,6,'#fff7');
       for(let j=-3;j<=3;j++)dot(j*w*.28,38-Math.abs(j)*3.4,k===5?10:5,cream);
       dot(0,1,23,cream);shape(i,0,1,15);
     }
     line(-42,-38,42,-38,11,edge);
     c.restore();
   }
   const choice=(i,x,y)=>{
     const k=piece(g,i);
     if(id==='encaixe')entry(x,y,k,true);
     if(id==='batedeira')choiceMixer(k,x,y);
     if(id==='camadas')cake(x,y+27,43+17*k,k);
     if(id==='perfumaria')bottle(k,x,y+53);
     if(id==='vestir')outfit(i,x,y);
     if(id==='circuito')shape(i,x,y,39);
   };
   function choiceMixer(k,x,y){
       if(k===1)toy('ovo',x,y,86);
       else if(k===0){
         box(x-40,y-45,80,95,10,'#dd9e60');line(x-36,y-44,x+36,y-44,12,'#b57248');
         box(x-32,y-31,64,70,12,cream);line(x,y-14,x,y+28,4,'#bd8238');
         for(let j=0;j<3;j++)for(let k of [-1,1])line(x,y+13-j*12,x+k*14,y+3-j*12,9,gold);
       }else{
         box(x-19,y-46,38,38,6,'#78bfe3');box(x-32,y-35,64,87,19,'#76c4eb');
         box(x-26,y-28,52,73,14,'#f9f7e8');line(x-18,y-48,x+18,y-48,13,'#4f78cc');
         box(x-28,y-10,56,40,7,aqua);dot(x,y+13,11,cream);path([[x,y-7],[x-10,y+11],[x+10,y+11]],cream);
       }
     }
   if(g.decorate){
     const {points,pattern,at}=g.details;
     function decal(k,x,y,r){
       if(k===0){
         dot(x-r*.38,y-r*.3,r*.55,pink);dot(x+r*.38,y-r*.3,r*.55,pink);
         path([[x-r*.88,y],[x,y+r*.95],[x+r*.88,y]],pink);
       }else if(k===1){
         for(let j=0;j<5;j++)dot(x+r*.53*Math.sin(j*turn/5),y-r*.53*Math.cos(j*turn/5),r*.43,aqua);
         dot(x,y,r*.37,cream);
       }else path(Array.from({length:10},(_,j)=>[x+Math.sin(j*turn/10)*r*(j%2?.5:1),y-Math.cos(j*turn/10)*r*(j%2?.5:1)]),gold);
     }
     for(let i=0;i<3;i++){
       const [x,y]=supply(i);button(x,y);decal(i,x,y,46);
       if(d&&hit(d.ox,d.oy,[x,y],94))decal(i,d.x,d.y-28,32);
     }
     points.forEach(([x,y],i)=>{
       if(i>at)return;
       if(i===at){dot(x,y,36,ink);dot(x,y,31,cream)}
       decal(pattern[i],x,y,i===at?24:21);
     });
   }else if(['encaixe','batedeira','camadas','perfumaria','vestir','circuito'].includes(id)&&!(id==='batedeira'&&n>=3)){
     for(let i=0;i<3;i++){
       if(marked.has(i))continue;
       const [x,y]=supply(i);button(x,y,g.selected===i?'#96eedb':cream);
       choice(i,x,y);
     }
     if(id==='batedeira'&&n<3&&!d){
       const [x,y]=supply(order.indexOf(n));
       path([[x-18,y-85],[x+18,y-85],[x,y-62]],mint);
     }
     if(d&&g.selected>=0&&Math.hypot(d.x-d.ox,d.y-d.oy)>8)choice(g.selected,d.x,d.y-33);
   }
   effects(c,g);
   if(g.wait&&id!=='hortinha'){button(360,83,cream,224,54);text('Aguarde…',360,84,30)}
   c.restore();
 }
 // Cada prévia usa o desenho e os objetos do nível em questão, sem abrir uma partida.
 function preview(c,id,level,pet){
   const g=create(id,()=>((level*37+14)%99)/100,level,pet||(
     id==='banhoPet'?['una','joe','kurt','otto','aila'][level-1]:null));
   let cover=true;
   if(g.details){
     g.decorate=true;g.details.at=level-2;
     if(id==='encaixe')g.placed=new Set([0,1,2]);
     if(id==='perfumaria')g.n=3;
   }
   if(g.wall&&level>1){
     g.n=g.wall.length;g.phase=Math.min(3,level-1);g.value=level%4;
     g.wall.forEach((_,i)=>g.marked.add(i));
     g.spots.slice(0,level*2).forEach((_,i)=>g.covered.add(i));
   }
   if(Padaria.has(id)){
     const k=(g.ring?['servir','furar','fios','fruta','calda']:['servir','abrir','graos','recheio','manteiga'])[level-1];
     cover=false;g.n=g.steps.indexOf(k);g.flavor=(level-1)%3;
   }
   if(id==='hortinha'&&level>1){
     if(level>=3)g.n=3;
     else{g.n=1;g.wet.add(0);g.drag={x:386,y:246}}
     cover=false;
   }
   if(id==='frutas'&&level>1){g.n=g.total;g.phase=level===2?'press':'serve';cover=false}
   if(id==='guardar'&&level>1)cover=false;
   if(id==='batedeira'){g.n=level-1;g.rotation=level;g.n=Math.min(3,g.n);cover=false}
   if(id==='parede'||id==='acucar'){
     cover=false;spots(g).slice(0,level+1).forEach((_,i)=>g.marked.add(i));
     if(id==='acucar')g.drag={x:179+level*56,y:204};
   }
   draw(c,g,cover);
 }
 function cover(id,level=1,pet=null){
   const key=id+':'+level+':'+(pet||'');
   if(!skins.has(key)){
     const cv=document.createElement('canvas');cv.width=810;cv.height=540;
     preview(cv.getContext('2d'),id,level,pet);
     if(skins.size>=4)skins.delete(skins.keys().next().value);
     skins.set(key,'<img class="cena18 capa21" alt="" src="'+(cv.toDataURL?.()||'')+'">');
   }
   return skins.get(key);
 }
 function install({GAMES,G15,current,body,setLine,success,retry,SFX,paused,tone}){
   const help={
     arrumar:'Arrume a cama com a Mamãe Ro. A cada nível, descubra um cuidado novo para o quarto.',
     guardar:'Separe frutas, brinquedos e louças. Nos níveis seguintes, puxe a fita do presente.',
     pintar:'Toque nos potinhos da receita. Misture as tintas na tigela e pinte as pétalas com estrela.',
     frutas:'Colha as frutas e toque na cesta. Nos próximos níveis, prepare e sirva o suco.',
     formas:'Encaixe as formas no submarino. Toque nas peças deitadas para girar.',
     silabas:'Junte os pedacinhos da palavra. Depois, conte as sílabas.',
     memoria:'Vire as cartas e procure os pares. A cada nível muda a pista.',
     cultivar:'Plante, regue e leve a abelha de flor em flor até a colmeia.'
   };
   for(const [id,line] of Object.entries(help))if(G15[id])G15[id][1]=line;
   for(const id of keys.concat(typeof Historias==='undefined'?[]:Historias.keys)){
     const [name,desc]=catalog[id]||G15[id];
     if(catalog[id])G15[id]=[name.toUpperCase(),desc,5];
     GAMES[id]={name,icon:'estrela_1_acesa',thanks:'Que capricho!',...GAMES[id],rounds:1,next(){
       const turn=current(),area=body(),g=create(id,Math.random,turn.level,turn.pet);
       area.innerHTML='<button class="say" type="button" id="sayLine"></button><canvas class="touch29" width="1296" height="864"></canvas>';
       const cv=area.querySelector('.touch29'),c=cv.getContext('2d');
       const factor=Math.min(g.pts?1.5:2,Math.max(1.5,(cv.getBoundingClientRect().width||720)*Math.min(2,window.devicePixelRatio||1)/720));
       cv.width=3*Math.ceil(240*factor);cv.height=cv.width*2/3;
       cv.setAttribute('role','img');
       cv.setAttribute('aria-label',desc.replace('de 1 a 4','de 1 a '+(3+turn.level)));let pointer=null,frame=false;
       const active=()=>turn===current()&&cv.isConnected&&!turn.lock&&!paused();
       let previous='';
       function hint(){
         const msg=prompt(g);
         if(!msg||msg===previous)return;
         previous=msg;
         // A instrução mostra o passo atual e sempre permite ouvir por toque.
         // A narração acompanha mudanças de tarefa, não o contador ou a seleção.
         let key=msg;
         if(g.decorate)key='acabamento';
         else if(id==='hortinha'&&g.n===1)key='regar'+g.level;
         else if(g.pts||['mover','estrelas','bolhas','correio','costura','discos','memoria','encaixe','camadas','perfumaria'].includes(id))key=id;
         if(id==='frutas'&&g.n<g.total)key='colher'+g.total;
         if(id==='palavras'||id==='silabas'&&(!g.phase||g.phase==='word'))key='montar'+g.word;
         if(id==='carga'&&g.n<g.value+2)key=g.manifest?'carga por cor':'caçamba'+g.value;
         setLine(msg,msg,key);
       }
       const paint=()=>{frame=false;if(cv.isConnected&&turn===current())draw(c,g)};
       const refresh=()=>{if(!frame){frame=true;requestAnimationFrame(paint)}};
       if(g.pts){
         function control(e,kind){
           if(!active()||g.won)return;
           e.preventDefault();
           if(kind==='start')cv.setPointerCapture?.(e.pointerId);
           const r=cv.getBoundingClientRect();
           const releasing=g.release===e.pointerId;
           act(g,(e.clientX-r.left)*720/r.width,(e.clientY-r.top)*480/r.height,kind,e.pointerId);
           if(releasing&&g.release===null)hint();
         }
         cv.onpointerdown=e=>control(e,'start');
         cv.onpointermove=e=>control(e,'move');
         cv.onpointerup=e=>control(e,'end');
         cv.onlostpointercapture=cv.onpointercancel=e=>{
           if(e.pointerId===g.steer||e.pointerId===g.field||e.pointerId===g.power){
             Pilotos.input(g,0,0,'cancel',e.pointerId);
             if(active()&&!g.won)hint();
           }
         };
         let last=0;
         function tick(now){
           if(current()!==turn||!cv.isConnected||turn.finished||g.won){g.base=null;return}
           if(!active()||document.hidden){Pilotos.stop(g);last=0}
           else if(!last||now-last>=(g.steer!==null||g.power!==null||g.aim||g.speed>1?1000/60-1:g.pulse>0?32:83)){
             // Subpassos mantêm o volante estável em telas lentas.
             const dt=last?Math.min(200,now-last)/1000:0,steps=Math.max(1,Math.ceil(dt/.05));
             let r;
             for(let j=0;j<steps&&!g.won;j++)r=Pilotos.step(g,dt/steps)||r;
             if(!last)hint();
             last=now;
             paint();
             if(r==='win'){g.base=null;success('Chegou!',cv);return}
             if(r==='ok'){tone(390+70*g.n,.2,'triangle',.09);hint()}
           }
           requestAnimationFrame(tick);
         }
         paint();hint();requestAnimationFrame(tick);return;
       }
       function ring(k){tone([523.25,659.25,784][k],.35,'triangle',.12)}
       function listen(){
         g.lit=-1;g.playing=true;g.n=0;hint();
         let elapsed=0,last=0;
         function beat(t){
           if(current()!==turn||!cv.isConnected||g.won)return;
           if(!active()||document.hidden)last=0;
           else{
             if(last)elapsed+=Math.min(120,t-last);
             last=t;
             if(elapsed>270+750*g.seq.length){g.lit=-1;g.playing=false;hint();refresh();return}
             const i=Math.floor((elapsed-200)/750);
             const k=i>=0&&(elapsed-200)%750<480?g.seq[i]??-1:-1;
             if(k!==g.lit){g.lit=k;if(k>=0)ring(k);refresh()}
           }
           requestAnimationFrame(beat);
         }
         requestAnimationFrame(beat);
       }
       function process(e,mode,r){
         if(!active()||g.wait||g.won||g.playing||g.drag==null&&mode!=='start')return;
         r??=cv.getBoundingClientRect();
         if(!r.width||!r.height)return;
         const x=(e.clientX-r.left)*720/r.width,y=(e.clientY-r.top)*480/r.height;
         const before=g.n,sel=g.selected,v=g.v,phase=g.phase,origin=g.drag;
         const result=act(g,x,y,mode);refresh();
         if(!g.care&&!g.wall&&!g.mission&&!Padaria.has(id)&&['ok','mark','win','wait'].includes(result)){
           const last=set=>set?.size?[...set].at(-1):-1;
           const fx=g.fx={x,y,ox:origin?.ox??x,oy:origin?.oy??y,u:0,n:before,sel,v,phase,
             index:last(g.marked),slot:last(g.placed||g.done),add:g.n>before};
           let start,lastTime;
           function animate32(t){
             if(turn!==current()||!cv.isConnected||g.fx!==fx)return;
             start??=t;
             const duration=({cha:550,carga:550,parede:630,batedeira:790,hortinha:880,acucar:580})[id]||410;
             fx.u=Math.min(1,(t-start)/duration);
             if(document.hidden||paused())fx.u=1;
             if(fx.u===1)g.fx=null;
             if(lastTime===undefined||t-lastTime>=32||fx.u===1){lastTime=t;paint()}
             if(fx.u<1)requestAnimationFrame(animate32);
           }
           requestAnimationFrame(animate32);
         }
         if(id==='cozinhar')turn.rec=g.rec;
         if(id==='frutas'&&g.won)turn.harvest={kind:g.v,qty:g.total};
         if(result==='listen'){listen();return}
         if(id==='musica'&&mode==='end'&&g.lit>=0){
           ring(g.lit);const chord=g.beat=(g.beat||0)+1;
           setTimeout(()=>{if(turn===current()&&chord===g.beat&&!g.playing){g.lit=-1;refresh()}},320);
         }
         if(result==='chosen')return hint();
         if(result==='miss'&&(id==='memoria'||id==='musica')){
           setTimeout(()=>{if(turn!==current()||!cv.isConnected)return;
             if(id==='memoria'){g.selected=-1;g.wrong=-1}
             g.lit=-1;refresh();
           },1020);
         }
         if(result==='miss'){
           const msg=id==='memoria'?'Essas cartas são diferentes. Tente outro par.':prompt(g);
           return retry(null,msg);
         }
         if(result==='win'){g.drag=null;paint();success('Conseguiu!',cv);return}
         if(result==='wait'){
           g.wait=true;g.drag=null;hint();
           const duration=g.duration||(id==='hortinha'?4300:2600);
           // O tempo da horta e do forno é o tempo visível, mesmo a poucos FPS.
           // A animação pode pular quadros, a espera não fica mais longa por isso.
           let last=performance.now(),elapsed=0;
           const visibility=()=>{last=document.hidden?null:performance.now()};
           function clean(){
             document.removeEventListener?.('visibilitychange',visibility);
             turn.stopWait=null;
           }
           function waitStep(t){
             if(turn!==current()||!cv.isConnected||!g.wait){clean();return}
             if(!active()||document.hidden)last=null;
             else if(last==null)last=t;
             else if(t-last>=(g.duration?32:50)){
               elapsed+=t-last;last=t;g.grow=Math.min(1,elapsed/duration);
               if(g.grow===1){
                 clean();resume(g);paint();
                 if(id==='cozinhar')tone(784,.34,'triangle',.08);
                 hint();return;
               }
               paint();
             }
             requestAnimationFrame(waitStep);
           }
           turn.stopWait=clean;
           document.addEventListener('visibilitychange',visibility);
           requestAnimationFrame(waitStep);
         }else if(result==='ok'){
           if(id==='musica')return;
           if(id==='discos'||id==='circuito')tone(330+110*g.n,.19,'triangle',.08);
           else SFX.pop();
           hint();
         }else if(result==='mark'||result==='pick'){
           SFX.pop();if(id==='carga'&&result==='mark')hint();
         }
       }
       cv.onpointerdown=e=>{
         if(pointer!==null||!active()||g.wait||g.won||g.playing||e.button>0||e.isPrimary===false)return;
         e.preventDefault();pointer=e.pointerId;cv.setPointerCapture?.(pointer);process(e,'start');
       };
       // Alguns tablets agrupam vários pontos de uma curva num único evento.
       // Preserve o caminho da mão sem desenhar o quadro mais de uma vez.
       cv.onpointermove=e=>{
         if(e.pointerId!==pointer||!active()||!g.drag)return;
         const r=cv.getBoundingClientRect(),samples=e.getCoalescedEvents?.()||[];
         let last;
         for(let i=0;i<samples.length&&g.drag;i+=Math.max(1,Math.ceil(samples.length/12))){
           const sample=samples[i];
           if(sample.pointerId!=null&&sample.pointerId!==pointer)continue;
           last=sample;process(sample,'move',r);
         }
         if(!last||last.clientX!==e.clientX||last.clientY!==e.clientY)process(e,'move',r);
       };
       function cancel(e){
         if(e.pointerId!==pointer)return;
         pointer=null;
         if(g.drag)act(g,0,0,'cancel',e.pointerId);
         g.drag=null;refresh();
       }
       cv.onpointerup=e=>{
         if(e.pointerId!==pointer)return;
         if(!active())return cancel(e);
         pointer=null;process(e,'end');
       };
       cv.onlostpointercapture=cv.onpointercancel=cancel;
       // O tabuleiro de banho já recebe uma pintura por gesto. Entre gestos, limite
       // a animação à dica, à reação do animal e ao fluxo de água.
       if(g.care||g.wall||g.mission||id==='pintar'){
         let last;
         function bathtime(now){
           if(turn!==current()||!cv.isConnected){if(g.care)g.base=null;return}
           if(paused()||document.hidden){last=null;g.drag=null;pointer=null;if(g.mission)g.progress=0}
           else{
             const busy=g.drag||g.won||g.clock-(g.wall?g.touch:g.touchTime)<.7;
             if(last==null)last=now;
             if(now-last>=(busy?33:78)){
               const dt=Math.min(.13,(now-last)/1000);last=now;
               if(g.mission){
                 const result=Missoes.step(g,dt);
                 if(result==='win'){pointer=null;paint();success('A turma toda apareceu!',cv);return}
                 if(result==='ok'){SFX.pop();hint()}
               }else g.clock+=dt;
               if(!frame)paint();
             }
             if(g.won&&(id==='pintar'||g.clock-(g.wall?g.touch:g.change)>1.25)){if(g.care)g.base=null;return}
           }
           requestAnimationFrame(bathtime);
         }
         requestAnimationFrame(bathtime);
       }
       paint();if(id==='musica')listen();else hint();
     }};
   }
 }
 return {create,act,draw,preview,spots,step:(g,dt)=>Missoes.step(g,dt),install,keys,cover,prompt,resume,catalog};
})();
