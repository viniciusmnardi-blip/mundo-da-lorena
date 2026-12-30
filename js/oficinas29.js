// Cada desafio cabe em uma cena. O mesmo desenho serve de capa e de pista.
const Oficinas29=(()=>{
 const catalog={
  banhoPet:['Banho dos cães','Passe a esponja, tire a espuma com água e seque com a toalha.','Casa'],
  tijolos:['Tijolo por tijolo','Ajude o Tio Vitorinho na obra. Monte o muro de baixo para cima. Depois passe cimento, reboque e pinte.','Obra'],
  encaixe:['Porta e janelas','A casa da obra está quase pronta. Encaixe cada peça na abertura igual.','Obra'],
  parede:['Pintura da obra','Pinte a casa com o Tio Vitorinho. Arraste o rolo sobre a parte clara da parede até cobrir tudo.','Obra'],
  hortinha:['Minha cenoura','Plante na horta da Tia Juh. Semeie, regue e espere até poder colher.','Horta'],
  pao:['Pão da Vovó','Prepare, dobre e corte a massa. Acerte o forno de brinquedo e sirva os pães.','Padaria'],
  batedeira:['Batedeira da Vovó','Leve os ingredientes da Vovó Jô à tigela. Depois misture.','Padaria'],
  camadas:['Bolo da Vovó','Monte o bolo da Vovó Jô, do maior para o menor.','Padaria'],
  acucar:['Chuva de açúcar','Enfeite o bolo da Vovó Jô. Deslize a peneira e cubra o bolo de açúcar.','Padaria'],
  rosquinhas:['Rosquinhas','Atenda o balcão da Tia Lê. Leve o molde até a massa. Cubra a rosquinha e decore como no pedido.','Padaria'],
  costura:['Ponto a ponto','No ateliê da Tia Mariana, costure o vestido seguindo os números.','Ateliê'],
  vestir:['Look em dupla','Na Boutique da Mamãe Ro, arraste a peça com a mesma estampa da blusa.','Ateliê'],
  perfumaria:['Cada frasco','Arrume a perfumaria da Tia Du. Guarde os frascos na ordem de altura.','Perfumaria'],
  fios:['Oficina de luz','Ajude o Vovô Airton a consertar o poste. Ligue as peças iguais, acenda a luz e encontre sua cor.','Praça'],
  garagem:['Carros da Debs','Lave a lataria, encaixe as rodas e teste os faróis.','Garagem'],
  luz:['Lanterna do Vovô','Arraste a pilha até a lanterna do Vovô Airton e deslize o botão. Segure a luz sobre o bichinho da figura.','Praça'],
  pulseira:['Pulseira da Lolo','Complete a pulseira na ordem do modelo. Toque no coração para fechar.','Ateliê'],
  entregas:['Entrega do Vovô','Leve cada caixa à porta com o mesmo desenho. No final, toque no carimbo ao lado da carta.','Vila'],
  discos:['Cabine do DJ','Toque com o Tio Matheus. Gire o disco no sentido da seta verde.','Festa'],
  voo:['Entrega pelo ar','Prenda o presente no drone. Voe com a alavanca pelos arcos e solte o presente na casa certa.','Parque'],
  pista:['Pista do Max','Carregue o carrinho. Vire com a alavanca, segure ACELERA e siga até a bandeira. A RÉ anda para trás.','Parque'],
  carga:['Na caminhonete','Carregue a caminhonete do Vovô Vitório. Arraste as caixas para a caçamba. Confira a quantidade e confirme.','Parque'],
  circuito:['Controle do Papai','Jogue o videogame do Papai Vini. Leve o robô até a base, na ordem das formas.','Casa']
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
  const pecas=id==='encaixe'?(level>=3?4:3):['camadas','perfumaria'].includes(id)?[3,3,4,4,5][level-1]:id==='circuito'&&level>3?level:
   // Na bandeja da batedeira aparecem utensílios da cozinha, que não vão na massa.
   id==='batedeira'&&level>2?(level===5?5:4):3;
  const order=Array.from({length:pecas},(_,i)=>i);
  for(let i=pecas-1;i>0;i--){const j=Math.floor(random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
  const g={id,level,value,next,order,n:0,boxes:[],selected:-1,marked:new Set(),wait:false,won:false,drag:null,angle:0};
  if(pecas>3)g.pecas=pecas;
  if(trails[id])g.points=level===1?trails[id].map(([x,y])=>[x,value===0?592-y:y]):
    Array.from({length:3+level},(_,j)=>[141+438*j/(level+2),(value+j)%2?230:352]);
  if(id==='circuito')while(order.length<2+level)order.push((order.at(-1)+1+Math.floor(random()*2))%pecas);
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
  if(id==='parede'){g.patches=[];g.base48=g.value}
  if(id==='discos')g.turn=0;
  if(id==='batedeira')g.rotation=0;
  // Só o provador tem uma bandeja de acessórios. As demais oficinas
  // usam as ferramentas que correspondem ao próprio objeto.
  if(['camadas','perfumaria','encaixe','vestir'].includes(id))g.clock=0;
  if(level>1&&id==='vestir'){
    const points=[[359,186],[270,92],[450,92],[359,263]];
    g.details={title:'Combine os acessórios.',points:points.slice(0,level-1),
      pattern:Array.from({length:level-1},(_,i)=>(order[i%3]+(i===3?1:0))%3),at:0};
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
   if(g.won)return 'Muito bem!';
   if(g.final45)return g.final45.title;
   if(g.decorate){
     const {title,pattern,at}=g.details;
     return title+' Arraste '+(['o coração','a flor','a estrela'][pattern[at]]||'')+'.';
   }
   if(id==='hortinha'&&n===3){
     if(g.bugs.length)return 'Leve as joaninhas até a folha verde.';
     if(g.leaves.length)return 'Ponha as folhas secas na caixa de adubo.';
   }
   if(g.pts)return Pilotos.prompt(g);
   const text={
    encaixe:g.selected<0?'Arraste a porta ou janela até o lugar dela.':'Solte na abertura igual.',
    parede:g.level===1?'Passe o rolo nas partes claras.':spots(g).some((p,i)=>!g.marked.has(i)&&corParede48(g,p)===v)?'Pinte só as bolinhas da cor do rolo.':'Agora troque a tinta. Toque em outra lata.',
    hortinha:['Arraste a semente até a terra.',g.level===1?'Leve o regador até a semente.':'Passe o regador sobre a terra. '+g.water+' de '+g.level+' gotas.','Espere brotar. Toque na terra!','Puxe a cenoura para cima!'][n],
    batedeira:['Arraste a farinha até a tigela.','Leve o ovo até a tigela.','Arraste o leite até a tigela.','Faça círculos na tigela.'][Math.min(3,n)],
    camadas:n===0?'Arraste a maior camada para o prato.':'Leve a maior camada que sobrou.',
    acucar:g.level>1?'Passe a peneira por todas as estrelas.':'Espalhe o açúcar por cima do bolo.',
    perfumaria:n===0?'Arraste o frasco mais baixo até o um.':'Leve o menor frasco para o próximo lugar.',

    discos:g.direction(n)<0?'Gire para a esquerda.':'Gire para a direita.',
    carga:n===v+2?'Pronto! Toque no botão verde.':n>v+2?'Tire uma caixa da caçamba.':g.manifest?'Leve as caixas na ordem das cores.':g.selected>=0?'Arraste até a caçamba.':'Leve '+(v+2)+' caixas para a caçamba.',
    vestir:'Arraste a peça que combina com a blusa.',
    circuito:'Arraste a forma para o círculo do controle.'
   };
   return g.points?(n?'Puxe a linha até o '+(n+1)+'.':'Ligue os pontos. Comece no um.'):text[id]||catalog[id][1];
 }
 const slots=[[196,202],[357,245],[518,202],[358,66]];
 const swipe=['parede','acucar'];
 // Três peças no começo. A partir do nível 3 a bandeja ganha uma ou duas.
 const total=g=>g.pecas||3,passo=k=>k<4?219:654/k;
 const supply=(i,k=3)=>[360+(i-(k-1)/2)*passo(k),394];
 const slot=(id,i,k=3)=>id==='encaixe'?slots[i]:id==='perfumaria'?[360+(i-(k-1)/2)*passo(k),188]:[360,190];
 // 0 é janela, 1 é porta, 2 é a janelinha redonda do telhado e 3 a janela em arco.
 // Nos últimos níveis cada abertura tem uma forma só: é preciso olhar bem.
 const tipo=(j,level=1)=>[0,1,level>=4?3:0,2][j];
 function piece(g,i){
   return g.id==='encaixe'?tipo(g.order[i],g.level):g.order[i];
 }
 function hit(x,y,[u,v],r=73){return Math.hypot(x-u,y-v)<r}
 function spots(g){
  if(g.care)return g.spots;
  if(g.id==='acucar'&&g.level>1){
    if(g.level===3)return [[360,162],[281,126],[209,182],[245,260],[360,346],[475,260],[511,182],[439,126]];
    const count=[0,0,6,8,10,14][g.level];
    return Array.from({length:count},(_,i)=>{
      const a=i*turn/count,r=i%2&&g.level>3?(g.level===4?.49:.62):1;
      return [360+r*159*Math.sin(a),227-r*115*Math.cos(a)];
    });
  }
  if(g.id==='parede'&&g.level>1){
    const cols=4+Math.floor(g.level/2),rows=g.level>=3?3:2;
    return Array.from({length:cols*rows},(_,i)=>[120+(i%cols+.5)*480/cols,110+(Math.floor(i/cols)+.5)*206/rows]);
  }
  if(g.id==='acucar')return [[186,237],[277,218],[360,241],[443,218],[531,237]];
  return Array.from({length:8},(_,i)=>[182+i%4*119,167+Math.floor(i/4)*111]);
 }
 // Cor pedida em cada ponto da parede. No nível 1 qualquer tinta serve, depois vêm
 // as faixas e, nos últimos níveis, a parede vira uma colcha de retalhos.
 const corParede48=(g,[x,y])=>g.level>1?(g.base48+Math.floor((y-110)/(206/(g.level>=3?3:2)))+
   (g.level<4?0:Math.floor((x-120)/(g.level===4?240:160))))%3:null;
 function finish(g){
   if(g.details&&!g.decorate){g.decorate=true;g.drag=null;g.selected=-1;return 'ok'}
   if(Bancada.begin(g))return 'ok';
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
   if(g.final45)return Bancada.finalAction(g,d,start,up);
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
       if(id==='parede'&&(g.marked.has(i)||(corParede48(g,p)??v)!==v))return;
       if(hit(px+t*dx,py+t*dy,p,id==='parede'?(g.level>1?58-3*g.level:75):68-4*g.level)){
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
       if(d.last!==null){
         const delta=Math.atan2(Math.sin(a-d.last),Math.cos(a-d.last));
         if(Math.abs(delta)<2.35)g.turn+=delta;
       }
       d.last=a;
     }else d.last=null;
     const spun=(g.turn-d.prevTurn)*dir;
     // A batida vale assim que o giro completa, sem precisar tirar o dedo do disco.
     if(!up){
       if(spun<.95)return;
       d.prevTurn=g.turn;d.bateu=true;g.glide=0;return advance(g.beats);
     }
     if(d.bateu)return;
     const swipe=dist>36&&hit(d.ox,d.oy,[360,241],197)&&(x-d.ox)*dir>=65&&(d.oy<198||hit(d.ox,d.oy,[360,241],45))&&Math.abs(d.oy-y)<75;
     if(spun<.62&&!swipe){g.turn=d.prevTurn;return miss()}
     g.glide=dir*(spun>.62?.42:1.02);g.turn+=g.glide;
     return advance(g.beats);
   }
   if(id==='vestir'||id==='circuito'){
     const want=id==='circuito'?order[n]:v;
     if(start){
       const k=total(g);
       g.selected=Array.from({length:k},(_,i)=>i).find(i=>hit(x,y,supply(i,k),k<4?95:passo(k)/2+4))??-1;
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
     if(start)d.baseTurn=g.angle;
     if(radius>=28&&radius<172){
       const angle=Math.atan2(y-226,x-352);
       if(d.last!==null){
         // Ignorar cortes retos através do centro. O desenho dos batedores
         // acompanha o ângulo real, mesmo ao cruzar a emenda de ±π.
         const arc=Math.atan2(Math.sin(angle-d.last),Math.cos(angle-d.last));
         if(Math.abs(arc)<2.35){
           // Não conte o vaivém do mesmo trecho como várias voltas.
           g.rotation+=arc;d.dist+=arc;
           if(Math.abs(d.dist)>.08)g.angle=Math.max(g.angle,d.baseTurn+Math.abs(d.dist));
         }
       }
       d.last=angle;
       if(g.angle>=g.spin)return finish(g);
     }else d.last=null;
     if(up&&Math.abs(d.dist)<.14)return miss();
     return;
   }
   if(!['batedeira','encaixe','camadas','perfumaria'].includes(id))return;
   const count=total(g),raio=count<4?96:Math.min(84,passo(count)*.52);
   const src=order.findIndex((_,i)=>hit(x,y,supply(i,count),raio)&&!g.marked.has(i));
   if(start){g.selected=src;if(src>=0){d.picked=true;return 'pick'}}
   if(!up)return;
   const i=g.selected;
   if(i===-1)return y<292?miss():null;
   const k=piece(g,i);
   if(!d.picked||dist<65||y>=327)return miss();
   let j=0;
   if(id==='encaixe'){
     j=slots.findIndex((p,index)=>!g.placed?.has(index)&&index<count&&hit(x,y,p,index===3?74:85));
     if(j<0||k!==tipo(j,g.level))return miss();
     (g.placed??=new Set()).add(j);
   }else{
     if(k!==(id==='camadas'?count-1-n:n))return miss();
     if(!hit(x,y,slot(id,k,count),id==='perfumaria'?91:150))return miss();
   }
   g.marked.add(i);g.selected=-1;g.n++;
   return g.n===count&&id!=='batedeira'?finish(g):'ok';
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
     // A flor acabou de abrir: pétalas e brilhos saem do miolo.
     if(f.n===1)for(let i=0;i<12;i++)star(360+(70+90*u)*Math.cos(i*.524),133+(60+70*u)*Math.sin(i*.524),(i%2?13:9)*(1-u*.6),i%2?'#ffc63c':'#fffdf3');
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
   const {pessoa}=Gente52,K=Gente52.coisas(c),gente=(quem,x,y,h,o={})=>pessoa(c,g,quem,x,y,h,{...o,capa:cover});
   const outdoor=['encaixe','parede','hortinha','pista','voo','carga'].includes(id);
   const dark=id==='discos';
   const bg=c.createLinearGradient(0,0,0,420);
   bg.addColorStop(0,dark?'#483965':outdoor?'#92d8ff':sweet.includes(id)?'#ffb1bb':{vestir:'#f7b7cf',perfumaria:'#a5ded6'}[id]||'#baa9fb');
   bg.addColorStop(1,dark?'#935695':cream);
   c.fillStyle=bg;c.fillRect(0,0,720,480);
   if(outdoor){
    for(const u of [25,535]){box(u,68,146,34,17,cream);dot(u+58,62,37,cream);dot(u+96,67,25,cream)}
    for(const x of [0,535])dot(x,439,510,'#83c980',170);
    // Na horta da Tia Juh o fundo é a plantação dela, não um parque.
    if(id!=='hortinha')for(const x of [44,683])toy('tree1',x,192,112,201);
   }else for(let j=0;j<12;j++)box(64*j,-8,28,348,6,'#ffffff17');
   {
     box(0,314,720,194,0,dark?'#44365b':outdoor?'#f2c383':'#d78e66');
     for(let j=0;j<4;j++)box(0,317+48*j,720,44,2,dark?'#5f4272':j%2?'#ffdb98':'#f9c98b');
   }
   const {star,path}=Pilotos.paint(c);
   // Os adereços ficam nas margens para não cobrir os alvos.
   if(sweet.includes(id)){
     for(let i=0;i<12;i++){box(i*60,0,60,39,0,i%2?'#fff1d2':'#ed778f');dot(i*60+30,35,30,i%2?'#fff1d2':'#ed778f',24)}
     // A Vovó Jô fica atrás do balcão dela, de avental e chapéu.
     gente('jo',660,352,168,{corte:314,yaw:-.45,acao:'dj'});
     for(const x of [51]){
       line(x-50,212,x+50,212,14,'#a06051');
       box(x-31,138,62,66,13,'#ffffffbb');box(x-26,155,52,46,11,x===51?'#e75672':'#ed954b');
       box(x-34,131,68,15,4,ink);dot(x,177,14,cream);star(x,177,10,pink);
     }
   }
   if(id==='vestir'){
     // Cabine da Boutique: cortinas, espelho, chapeleiras e a Mamãe Ro ajudando.
     for(const lado of [0,1])for(let j=0;j<4;j++){const x=lado?626+j*25:-6+j*25;box(x,44,27,274,9,j%2?'#d2577f':'#e4759a');box(x+4,48,5,266,3,'#ffffff30')}
     line(0,43,720,43,12,'#c78a3c');for(let j=0;j<4;j++)for(const x of [6+j*25,638+j*25])dot(x,43,5,'#ffe3a1');
     box(20,110,76,146,36,'#c78a3c');box(27,117,62,132,30,'#dff4f8');path([[34,200],[70,130],[82,130],[36,226]],'#ffffffa0');
     K.chapeleira(58,316,1.02,'#8f7ad6');K.chapeleira(58,273,.72,'#f3a35c');
     gente('ro',664,346,176,{corte:314,yaw:-.45,acao:'carry'});
   }
   if(id==='perfumaria'&&!g.final45){
     // Prateleira de cima da Tia Du: flores, sabonetes e ela atrás do balcão.
     gente('eduarda',360,172,148,{corte:122,yaw:.15,acao:'dj'});
     for(const [x,cor] of [[96,'#ff8fb1'],[156,'#ffc05a'],[566,'#b79af0'],[626,'#ff8fb1']])K.flor(x,60,14,cor);
     for(const x of [126,596]){box(x-44,82,88,34,10,'#7fc4e0');box(x-48,78,96,11,5,'#dff6fb')}
     for(const [x,cor] of [[222,'#ffb3cf'],[272,'#c5e9a8'],[452,'#ffd98c'],[504,'#c9b8f5']])K.sabonete(x,115,.86,cor);
     box(24,115,672,13,6,'#c06e55');box(24,113,672,6,3,'#e79a7c');
   }
   if(id==='costura'){
     line(0,49,720,49,12,'#90576a');
     gente('mariana',674,346,150,{corte:314,yaw:-.45,acao:'dj'});
     for(const [x,y,cor] of [[34,303,'#40a8ec'],[74,303,'#ffbd43'],[53,274,'#8f6fd6']])K.novelo(x,y,.95,cor);
     for(const x of [58]){
       const t=x===58?pink:mint;box(x-24,105,48,70,9,t);
       for(let j=0;j<7;j++)line(x-23,115+j*8,x+22,110+j*8,3,'#fff7');
       for(const y of [104,177])line(x-30,y,x+30,y,12,'#965746');
     }
   }

   if(g.final45){
     Bancada.showFinal(c,g);effects(c,g);c.restore();return;
   }
   if(id==='discos'){
     box(12,26,696,429,50,'#312747');
     for(const x of [63,657]){
       for(const y of [99,382]){const b=1+.13*bounce;dot(x,y,48,ink);dot(x,y,42,'#191a36');dot(x,y,25*b,'#77558d');dot(x,y,16*b,ink)}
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
    if(k===3)star(x,y,r*1.2,tons[3]);
    if(k===4){box(x-r,y-r*.36,r*2,r*.72,3,tons[4]);box(x-r*.36,y-r,r*.72,r*2,3,tons[4])}
   }
   const muitas=total(g)>3,tons=[...pal,'#8f6fd6',mint];
   const bottle=(j,x,y,r=1)=>{
     const h=(muitas?44+j*56/(total(g)-1):[60,80,99][j])*r;
     box(x-30*r,y-h,60*r,h,14*r,tons[j]);box(x-18*r,y-h-13*r,36*r,16*r,4,ink);
     if(j===1){line(x,y-h-8*r,x,y-h-25*r,9*r,ink);line(x-4*r,y-h-25*r,x+22*r,y-h-25*r,9*r,ink)}
     if(j===2)for(let z=-1;z<=1;z++)line(x+8*z*r,y-h-11*r,x+8*z*r,y-h-3*r,3*r,gold);
     box(x-22*r,y-h*.78,44*r,h*.6,9,cream);shape(j,x,y-h*.49,11*r);
     box(x-26*r,y-h*.87,6*r,h*.65,4,'#fff9');
   };
   function cake(x,y,r,k){
    const h=39;
    box(x-r,y-h,r*2,h,16,'#bf724d');dot(x,y-8,r,'#bf724d',14);
    box(x-r,y-h,r*2,16,8,tons[k]);dot(x,y-h,r,tons[k],15);
    dot(x-3,y-h-2,r-6,'#fff6',12);
    line(x-r+9,y-5,x+r-9,y-5,6,'#fff4c9');
    for(let j=0;j<5;j++){const u=x+r*(j-2)*.35;dot(u,y-h+12,7,tons[k],j%2?14:19);dot(u,y-h-9,6,cream);dot(u,y-h-14,5,pink)}
    for(let j=0;j<6;j++)dot(x-r*.81+j*r*.32,y-h+11+Math.sin(j*.68)*5,5,cream);
   }
   function entry(x,y,k,done){
     if(k===2){
       // Janelinha redonda do sótão.
       dot(x,y,34,done?cream:'#96654a');dot(x,y,28,done?'#6fcceb':'#6d4a49');
       if(!done){text('?',x,y+1,31,'#ffdeba');return}
       dot(x-9,y-9,9,'#ffffff77');line(x-27,y,x+27,y,5,cream);line(x,y-27,x,y+27,5,cream);return;
     }
     if(k===3){
       // O topo redondo combina só com a abertura de topo redondo.
       const arco=(f,col)=>{c.fillStyle=col;c.beginPath();c.roundRect(x-51-f,y-50-f,102+2*f,98+2*f,[51+f,51+f,9,9]);c.fill()};
       arco(6,done?cream:'#96654a');arco(0,done?'#6fcceb':'#6d4a49');
       if(!done){text('?',x,y+4,35,'#ffdeba');return}
       path([[x-41,y-4],[x-17,y-41],[x-2,y-44],[x-42,y+30]],'#ffffff66');
       line(x-47,y+3,x+47,y+3,7,cream);line(x,y-47,x,y+44,7,cream);
       box(x-58,y+42,116,10,4,'#a25346');box(x-57,y+41,114,5,2,cream);return;
     }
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
           const quer=corParede48(g,[x,y]),vez=quer===null||quer===v;
           dot(x,y,vez?21:17,vez?'#fff':'#e7c99c');dot(x,y,vez?17:13,pal[quer??v]);dot(x-4,y-4,4,'#ffffffb0');
         }
       });
       for(let j=0;j<7;j++)line(118,115+j*32,605,115+j*32,3,'#fff4');
       c.restore();
     }
     c.fillStyle='#a74051';c.beginPath();c.moveTo(68,111);c.lineTo(358,8);c.lineTo(652,111);c.fill();
     line(69,105,358,10,14,pink);line(358,10,653,105,14,pink);
     for(let i=1;i<9;i++){const x=68+58*i;line(x,103-Math.min(i,10-i)*18,x,103,5,'#8e3a4744')}
     // Ainda é uma obra: cone, tijolos e o Tio Vitorinho de capacete.
     K.tijolos(58,306,.8);K.cone(86,330,.95);
     if(!g.final45){gente('vi',668,332,164,{yaw:-.45,acao:'dj'});if(id==='parede'&&!g.won){K.lata(46,356,.95,pal[v]);}}
     dot(358,68,27,cream);dot(358,68,20,aqua);
     if(id==='encaixe')slots.slice(0,total(g)).forEach(([x,y],j)=>{
       const placed=g.placed?.has(j),u=placed&&fx?.slot===j&&fx?.add?fall:0;
       const forma=tipo(j,g.level);if(!placed||u)entry(x,y,forma,false);
       if(placed){
         entry(x+(fx?.x-x||0)*u,y+(fx?.y-y-31||0)*u-13*Math.sin(u*Math.PI),forma,true);
         if(!forma||forma===3)for(let i=-1;i<=1;i++){
           const X=x+i*25,Y=y+41;
           line(X,Y,X+i*3,Y-16,5,'#54945d');dot(X+i*3,Y-16,9,i?pink:gold);dot(X+i*3,Y-16,4,cream);
         }
       }else if(g.selected>=0&&piece(g,g.selected)===forma){
         dot(x,y,24,mint);path([[x-11,y-4],[x,y+6],[x+11,y-4]],cream,6);
       }
     });
     if(id==='parede'){
       for(const x of [157,563]){box(x-43,376,86,68,14,'#546282');dot(x,376,45,cream,15);dot(x,375,39,pal[(v+(x<360?2:1))%3],11);dot(x,412,20,pal[(v+(x<360?2:1))%3]);text('↻',x,412,30,cream)}
       if(g.won){
         const t=fx?Math.min(1,fx.u*1.8):1;
         c.save();c.translate(360,316);c.scale(t,t);c.translate(-360,-316);
         for(const [x,y] of slots.slice(0,3))entry(x,y,Number(x===357),true);
         for(const x of [196,518]){box(x-66,254,132,18,5,cream);for(let j=-1;j<=1;j++)toy('flor',x+34*j,237,48)}
         c.restore();
       }
       const solto=fx&&!g.won?fx:null,x=d?.x??(cover?442:solto?.x??354),y=d?.y??(cover?174:solto?.y??383);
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

       if(i===n){dot(x,y,56,cream);dot(x,y,52,ink)}
       dot(x,y,i===n?48:47,i<n?mint:i===n?gold:ink);dot(x,y,37,cream);text(i<n?'✓':i+1,x,y,41);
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
     const t=fx?.u??1;
     if(g.level>1){
       // Vista superior. O próprio molde serve de trilha para a peneira.
       const pts=spots(g),outer=['#8e5140','#dc6d89','#649ec6','#9871c3'][g.level-2],
         icing=['#985448','#a53e65','#465d99','#774593'][g.level-2];
       dot(360,298,249,'#9c56594d',171);
       dot(360,288,246,'#d29b91',173);dot(360,281,246,cream,173);
       for(let j=0;j<4;j++)dot(360,278-j*13,216,j%2?outer:'#fdd18b',161);
       dot(360,227,216,icing,161);
       for(let j=0;j<30;j++){
         const a=j*turn/30,x=360+204*Math.cos(a),y=227+149*Math.sin(a);
         dot(x,y+4,13,'#57224666',12);dot(x,y,13,cream,12);
         dot(x,y,7,j%2?pink:gold);dot(x-2,y-2,3,'#fff9');
       }
       const trace=()=>{
         c.beginPath();for(const [i,[x,y]]of pts.entries())i?c.lineTo(x,y):c.moveTo(x,y);
         c.closePath();
       };
       c.save();c.lineJoin='round';c.lineCap='round';
       trace();c.fillStyle='#fff5d51e';c.fill();
       c.lineWidth=40;c.strokeStyle='#fff5d520';c.stroke();
       c.setLineDash?.([4,12]);c.lineWidth=5;c.strokeStyle='#ffd49eb5';c.stroke();c.restore();
       // O percurso ganha glacê só onde a criança já espalhou o açúcar.
       pts.forEach(([x,y],i)=>{
         const done=j=>marked.has(j)||cover&&j<3,k=(i+1)%pts.length;
         if(!done(i))return;
         if(done(k))line(x,y,...pts[k],28,'#fff3d9');
         dot(x,y,16,cream);
         for(let j=0;j<49;j++)dot(x+24*Math.sin(j*97+i),y+22*Math.cos(j*4.6),1+j%3,cream);
       });
       pts.forEach(([x,y],i)=>{
         if(marked.has(i)||cover&&i<3){
           if(g.won)star(x,y,10,i%2?pink:gold);
         }else{dot(x,y,21,'#68364f90');dot(x,y-2,18,'#ffdf93');star(x,y-2,14,cream)}
       });
       if(g.won){
         c.save();c.globalAlpha=fx?.u??1;
         toy('morango',360,222,76);c.restore();
       }
     }else{
       dot(360,377,247,'#b46662',52);dot(360,365,247,cream,53);
       for(let j=0;j<3;j++)cake(360,360-j*54,203,j);
       dot(360,223,204,'#8f4942',64);
       c.save();c.beginPath();c.ellipse(360,223,203,63,0,0,turn);c.clip();
       // A cobertura permanece exatamente no caminho da peneira.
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
     }
     if(!g.won){
       const x=d?.x??fx?.x??(g.level>1?81:340),y=d?d.y-83:fx?fx.y-89:g.level>1?340:83;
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
     }else if(g.level===1)for(const k of [-1,1])toy('morango',360+k*139,193-65*(1-t),66);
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
      // A turma dança: cada giro certo dá um pulo e chama mais um amigo para a pista.
       if(typeof Bonecos!=='undefined')['matheus','una','barbara'].slice(0,cover?3:Math.min(3,1+n)).forEach((quem,j)=>{
         const X=[166,554,166][j],Y=j<2?395:104,chega=j===n&&fx?.add?fx.u:1,lado=(n+j)%2?1:-1;
         c.save();c.translate(X,Y-30*bounce);c.rotate(lado*(.1+.16*bounce));c.scale(chega,chega);
         // O Tio Matheus já está na cabine. A Una e a Tia Bárbara chegam para dançar.
         if(j===1)image(Bonecos.pet(quem,-.35,Number(bounce>.2||g.won)),0,0,84);else gente(quem,0,48,102,{yaw:.3,acao:'dj'});c.restore();
       });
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
     const topo=total(g)-1,alto=topo>2?46:56,estreita=[0,0,36,27,22][topo];
     // A camada cresce no caminho da mão até o prato e assenta com um pulinho.
     for(let j=0;j<(cover?topo+1:n);j++){
       const q=j===n-1&&fx?.add?fall**2:0;
       cake(360+(fx?.x-360||0)*q,268-j*alto+(fx?.y-268+j*alto||0)*q-(j===n-1?20*bounce:0),(157-j*estreita)*(1-.45*q),topo-j);
     }
     // O contorno mostra o tamanho e o lugar da próxima camada.
     if(!cover&&!g.won&&n<=topo&&!(fall>.05)){
       const r=157-n*estreita,y=268-n*alto;
       c.save();c.setLineDash?.([13,10]);c.lineWidth=5;c.strokeStyle='#a4446a';
       c.beginPath();c.roundRect(360-r,y-39,r*2,39,16);c.stroke();
       c.fillStyle='#fff5';c.fill();c.restore();
       text(n+1,360,y-20,31,'#a4446a');
     }
   }else if(id==='perfumaria'){
     box(30,258,660,25,12,'#9d5743');for(let j=0;j<total(g);j++){const [x]=slot(id,j,total(g));button(x,207,'#fff8',Math.min(144,passo(total(g))-14),160);
       const q=j===n-1&&fx?.add?fall**2:0;
       if(j<n)bottle(j,x+(fx?.x-x||0)*q,242+(fx?.y-222||0)*q-(j===n-1?18*bounce:0),(muitas?1.36:1.4)*(1-.28*q));else text(j+1,x,204,55,ink)}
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
     // Telão do jogo: o Papai Vini joga junto e comemora cada forma certa.
     box(305,26,110,82,14,'#393458');box(311,32,98,70,10,'#8fe3ff');
     c.save();c.beginPath();c.roundRect(311,32,98,70,10);c.clip();gente('vini',360,134,98,{yaw:.12,corte:104});c.restore();
     line(360,108,360,122,9,'#393458');
     // A base do robô, com antena e porta que acende na chegada.
     const X=557;
     box(X-24,84,48,37,10,'#e8eef7');box(X-10,96,20,25,6,g.won?gold:ink);dot(X,84,24,'#8fa4c9',13);
     line(X,72,X,58,4,ink);dot(X,56,5,pink);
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
     // O robozinho do jogo: antena, visor e rodinhas.
     line(0,-20,0,-30,3,ink);dot(0,-32,4.5,gold);
     box(-20,-6,6,14,3,'#6f86b8');box(14,-6,6,14,3,'#6f86b8');
     box(-16,-21,32,33,10,ink);box(-14,-19,28,29,8,'#e8eef7');box(-10,-14,22,14,6,'#2d3a66');
     dot(-3,-7,2.8,'#7ff5d2');dot(6,-7,2.8,'#7ff5d2');line(-3,4,5,4,3,pink);
     for(const k of [-8,8]){dot(k,12,5,ink);dot(k,12,2,cream)}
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
     c.translate(360,235+(done?19*bounce:0));c.scale(1.21,1.05);
     // A partir do nível 3 a sombra não conta qual é a peça: a pista fica só na blusa.
     if(done||g.level<3)outfit(v,0,0);
     else{c.globalAlpha=1;path([[-44,-41],[44,-41],[62,38],[0,48],[-62,38]],'#7d64a059');text('?',0,4,44,cream)}
     c.restore();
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
     if(id==='camadas')cake(x,y+27,muitas?28+k*36/(total(g)-1):43+17*k,k);
     if(id==='perfumaria')bottle(k,x,y+53);
     if(id==='vestir')outfit(i,x,y);
     if(id==='circuito')shape(i,x,y,39);
   };
   function choiceMixer(k,x,y){
       if(k===1)toy('ovo',x,y,86);
       else if(k===3){
         // Rolo de abrir massa.
         line(x-34,y+22,x+34,y-22,9,'#7d4330');line(x-19,y+12,x+19,y-12,25,'#b26a3c');line(x-19,y+10,x+19,y-14,17,'#e0a05f');
       }else if(k===4){
         // Batedor de arame.
         line(x+4,y+12,x+20,y+42,11,'#d8436f');c.strokeStyle='#7d8aa8';c.lineWidth=4;
         for(const w of [6,14,21]){c.beginPath();c.ellipse(x-8,y-13,w,29,-.45,0,turn);c.stroke()}
       }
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
     for(let i=0;i<total(g);i++){
       if(marked.has(i))continue;
       const [x,y]=supply(i,total(g));button(x,y,g.selected===i?'#96eedb':cream,Math.min(162,passo(total(g))-12));
       c.save();if(id!=='circuito'&&g.selected===i&&d&&Math.hypot(d.x-d.ox,d.y-d.oy)>8)c.globalAlpha=.2;
       choice(i,x,y);c.restore();
     }
     if(id==='batedeira'&&n<3&&!d&&g.level<3){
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
   }
   if(level>1&&(id!=='vestir'||level>=4)&&Bancada.begin(g)){
     const q=g.final45;
     if(['camadas','perfumaria'].includes(id)||q.points.length>1){
       q.at=Math.max(0,q.points.length-1);
       for(let i=0;i<q.at;i++)q.filled.add(i);
       if(q.at>0){q.flash=0;q.last=q.at-1;g.clock=.29}
     }
     if(id==='vestir')g.drag={item:0,pull:level===4?.25:.69};
   }
   if(id==='luz'&&level>1){
     cover=false;g.n=level+1;g.task=['','','leaves','tent','bridge','chest'][level];
     g.found=new Set(g.queue.slice(0,-1).map(p=>p.type));
   }
   if(g.wall&&level>1){
     g.n=g.wall.length;g.phase=Math.min(3,level-1);g.value=level%4;
     g.wall.forEach((_,i)=>g.marked.add(i));
     g.spots.slice(0,level*2).forEach((_,i)=>g.covered.add(i));
   }
   if(Padaria.has(id)){
     const k=(g.ring?['servir','furar','fios','fruta','enfeites']:['servir','dobrar','painel','recheio','manteiga'])[level-1];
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
 // Uma ajuda visual depois do erro: anéis na peça certa e no lugar dela.
 function mostrarCerto(c,g){
   const {pts,u}=g.certo,k=(c.canvas?.width||720)/720;
   c.save();c.scale(k,k);c.globalAlpha=Math.min(1,6*u,4*(1-u));
   for(const [x,y] of pts){
     const r=54+7*Math.sin(u*18);
     for(const [w,cor] of [[13,'#fffbe9'],[7,mint]]){c.lineWidth=w;c.strokeStyle=cor;c.beginPath();c.arc(x,y,r,0,turn);c.stroke()}
   }
   c.restore();
 }
 // Peças que a mão segura e que devem voltar para casa quando são soltas fora do lugar.
 function devolve(g,d,sel,pin){
   if(!d||Math.hypot(d.x-d.ox,d.y-d.oy)<26||g.won||!catalog[g.id])return false;
   if(g.final45)return ['vestir','encaixe'].includes(g.id)&&d.item>=0;
   if(g.decorate)return [0,1,2].some(i=>hit(d.ox,d.oy,supply(i),94));
   if(g.points)return !!d.attached;
   if(g.wall)return !g.phase;
   if(g.care)return false;
   if(g.id==='luz')return ['battery','switch','leaves','tent','chest'].includes(Bosque44.stage(g));
   if(g.id==='fios')return pin>=0&&g.n<g.count-2;
   if(g.id==='garagem')return g.n>=g.dirt.length&&g.n<g.count-1;
   if(g.id==='entregas'||g.id==='pulseira')return true;
   if(Padaria.has(g.id))return Padaria.leva(g)&&d.pick>=0;
   if(g.id==='carga')return d.src>=0;
   if(g.id==='hortinha')return true;
   return sel>=0;
 }
 function install({GAMES,G15,portrait,current,body,setLine,success,retry,SFX,paused,tone,falar,ajuda,motor52={tocar:g=>g.sons.splice(0),quadro(){},calar(){}}}){
   const help={
     cha:'Ponha as xícaras na mesa. Leve o bule até cada uma e conte quantas serviu.',
     cozinhar:'Escolha a receita, misture os ingredientes e prepare seu lanche no forno de brinquedo.',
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
   if(typeof Roupas52!=='undefined')for(const [id,[nome,texto]] of Object.entries(Roupas52.TITULOS))if(G15[id]){G15[id][0]=nome;G15[id][1]=texto}
   for(const id of keys.concat(typeof Historias==='undefined'?[]:Historias.keys)){
     const [name,desc]=catalog[id]||G15[id];
     if(catalog[id])G15[id]=[name.toUpperCase(),desc,5];
     GAMES[id]={name,icon:'estrela_1_acesa',thanks:'Que capricho!',...GAMES[id],rounds:1,next(){
       const turn=current(),area=body(),g=create(id,Math.random,turn.level,turn.pet);
       // A lanterna se monta uma vez, antes da aventura. Nas rodadas seguintes já vem acesa.
       if(id==='luz'&&turn.round>0)g.n=2;
       const host=portrait&&Object.values(Familia.profiles).find(p=>p.games.includes(id));
       const say='<button class="say" type="button" id="sayLine"></button>';
       const helper=id==='luz'?'<button type="button" id="see44"><b aria-hidden="true">?</b> Ver gesto</button>':'';
       area.innerHTML=(host?'<div class="mentor44"><div class="who44"><b>'+host.name+'</b></div>'+say+helper+'</div>':say)+
         '<canvas class="touch29" width="1296" height="864"></canvas>';
       if(host)area.querySelector('.who44').prepend(portrait(host));
       const cv=area.querySelector('.touch29'),c=cv.getContext('2d');
       const factor=Math.min(g.pts?1.5:2,Math.max(1.5,(cv.getBoundingClientRect().width||720)*Math.min(2,window.devicePixelRatio||1)/720));
       cv.width=3*Math.ceil(240*factor);cv.height=cv.width*2/3;
       turn.gesto=()=>({el:cv,p:gesto(g)});
       turn.tabuleiro=g;
       cv.setAttribute('role','img');
       cv.setAttribute('aria-label',desc.replace('de 1 a 4','de 1 a '+(3+turn.level)));let pointer=null,frame=false,mexeu=false,desde=0,inicio=[0,0];
       const active=()=>turn===current()&&cv.isConnected&&!turn.lock&&!paused();
       if(host&&id==='luz')area.querySelector('#see44').onclick=()=>{
         if(active()&&!g.won&&!g.drag)g.help=g.clock;
       };
       let previous='';
       function hint(){
         const msg=prompt(g);
         if(!msg||msg===previous)return;
         previous=msg;
         // A instrução mostra o passo atual e sempre permite ouvir por toque.
         // A narração acompanha mudanças de tarefa, não o contador ou a seleção.
         let key=msg;
         if(g.decorate)key=g.final45?'final45':'acabamento';
         else if(id==='correio')key=g.raise?'bandeira45':id;
         else if(id==='hortinha'&&g.n===1)key='regar'+g.level;
         else if(['mover','estrelas','bolhas','costura','discos','memoria','encaixe','camadas','perfumaria'].includes(id))key=id;
         if(id==='frutas'&&g.n<g.total)key='colher'+g.total;
         if(id==='palavras'||id==='silabas'&&(!g.phase||g.phase==='word'))key='montar'+g.word;
         if(id==='carga'&&g.n<g.value+2)key=g.manifest?'carga por cor':'caçamba'+g.value;
         if(special(id)&&Roupas52.semVoz(msg))key='ler:'+key;
         setLine(msg,msg,key);
       }
       function quadro(){
         const v=g.volta;
         if(v&&!g.drag){
           const sel=g.selected,pin=g.pin;
           g.drag=v.d;g.selected=v.sel;if(v.pin!=null)g.pin=v.pin;
           try{draw(c,g)}finally{g.drag=null;g.selected=sel;if(v.pin!=null)g.pin=pin}
         }else draw(c,g);
         if(g.certo&&!g.drag)mostrarCerto(c,g);
       }
       // O cenário borrado em volta do tabuleiro é um espelho dele. Uma cópia pequena, sem as
       // pessoas, serve de modelo: assim ninguém aparece repetido na lateral.
       let vazio=null,vez=-1e9;
       function semGente(agora){
         if(!catalog[id]||agora-vez<480||!cv.parentNode?.prepend)return;
         vez=agora;
         if(!vazio){vazio=document.createElement('canvas');vazio.width=360;vazio.height=240;vazio.className='vazio52';vazio.style.display='none';
           // Mede o mesmo lugar do tabuleiro de verdade, sem ocupar espaço na tela.
           vazio.getBoundingClientRect=()=>cv.getBoundingClientRect();cv.parentNode.prepend(vazio)}
         const z=vazio.getContext('2d');
         g.vazio=true;try{draw(z,g)}finally{g.vazio=false}
       }
       const paint=()=>{frame=false;if(cv.isConnected&&turn===current()){Ritmo47.medir(quadro);semGente(performance.now())}};
       function animar(ms,passo){
         let ini;
         requestAnimationFrame(function um(t){
           if(turn!==current()||!cv.isConnected)return;
           ini??=t;const u=Math.min(1,(t-ini)/ms);
           if(passo(u)===false)return;
           paint();if(u<1)requestAnimationFrame(um);
         });
       }
       // A peça solta fora do lugar volta deslizando, em vez de sumir da mão.
       function voltar(d,sel,pin){
         const {x,y,pull,progress}=d,v=g.volta={d:{...d},sel,pin};
         animar(300,u=>{
           if(g.volta!==v)return false;
           const k=(1-u)**3;
           v.d.x=d.ox+(x-d.ox)*k;v.d.y=d.oy+(y-d.oy)*k;
           if(pull)v.d.pull=pull*k;if(progress)v.d.progress=progress*k;
           if(u===1)g.volta=null;
         });
       }
       let tropecos=0;
       // Quem convida para o jogo também reage: balança no erro e pula no acerto.
       function reagir(bom){
         const q=typeof document==='undefined'?null:document.querySelector?.('#quem48');
         q?.animate?.(bom?[{transform:'none'},{transform:'translateY(-11px) scale(1.09)'},{transform:'none'}]:
           [{transform:'none'},{transform:'rotate(-9deg)'},{transform:'rotate(8deg)'},{transform:'rotate(-4deg)'},{transform:'none'}],
           {duration:bom?360:520,easing:'ease-in-out'});
       }
       function corrigir(){
         if(!catalog[id]||g.won)return;
         reagir(false);Gente52.sentir(g,false);tropecos++;
         // Nos dois últimos níveis a primeira tentativa errada ainda deixa pensar sozinha.
         if(turn.level<4||tropecos>1){
           const p=gesto(g);
           if(p?.length&&p.length<9){
             const v=g.certo={pts:p.length>1&&(!Padaria.has(id)||Padaria.leva(g))?[p[0],p.at(-1)]:[p[0]],u:0};
             animar(1500,u=>{if(g.certo!==v)return false;v.u=u;if(u===1)g.certo=null});
           }
         }
         if(tropecos%2===0&&ajuda)setTimeout(()=>{if(active()&&!g.drag&&!g.won)ajuda()},1900);
       }
       const refresh=()=>{if(!frame){frame=true;requestAnimationFrame(paint)}};
       if(g.pts){
         const cabine=document.createElement('div');cabine.className='cabine52';cabine.innerHTML=Cabine52.html(g.car);area.appendChild(cabine);
         Cabine52.ligar({g,cv,c,cabine,turn,ativo:active,atual:current,frase:setLine,vencer:success,motor:motor52,
           // Uma fala por assunto. As frases novas usam a voz do aparelho.
           falar(texto,chave){if(!turn.heard.has(chave)){turn.heard.add(chave);falar?.(texto)}}});
         return;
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
             if(k!==g.lit){g.lit=k;g.ouve=i;if(k>=0)ring(k);refresh()}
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
         if(mode==='start'){g.volta=null;g.certo=null}
         const before=g.n,sel=g.selected,v=g.v,phase=g.phase,origin=g.drag,pin=g.pin;
         const result=act(g,x,y,mode);refresh();
         if(mode==='end'&&(result==null||result==='miss')&&devolve(g,origin,sel,pin))voltar(origin,sel,pin);
         if(result==='ok'||result==='win'||result==='wait'||result==='mark'){tropecos=0;if(result!=='mark'&&catalog[id]){reagir(true);Gente52.sentir(g,true)}}
         if(!g.care&&!g.wall&&!g.mission&&!Padaria.has(id)&&['ok','mark','win','wait'].includes(result)){
           const last=set=>set?.size?[...set].at(-1):-1;
           const fx=g.fx={x,y,ox:origin?.ox??x,oy:origin?.oy??y,u:0,n:before,sel,v,phase,
             index:last(g.marked),slot:last(g.placed||g.done),add:g.n>before};
           let start,lastTime;
           function animate32(t){
             if(turn!==current()||!cv.isConnected||g.fx!==fx)return;
             start??=t;
             const duration=id==='carga'&&g.won?1150:({cha:550,carga:550,parede:630,batedeira:790,hortinha:880,acucar:580})[id]||410;
             fx.u=Math.min(1,(t-start)/duration);
             if(document.hidden||paused())fx.u=1;
             if(fx.u===1)g.fx=null;
             if(lastTime===undefined||t-lastTime>=Ritmo47.intervalo(true)||fx.u===1){lastTime=t;paint()}
             if(fx.u<1)requestAnimationFrame(animate32);
           }
           requestAnimationFrame(animate32);
         }
         if(id==='cozinhar')turn.rec=g.rec;
         if(special(id))Historias.reacao(g,{result,mode,origin,sel,before,phase,paint,hint});
         if(id==='frutas'&&g.won)turn.harvest={kind:g.v,qty:g.total};
         if(result==='listen'){listen();return}
         if(id==='musica'&&mode==='start'&&g.lit>=0){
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
           corrigir();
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
             else if(t-last>=Ritmo47.intervalo(true)){
               const dt=t-last;
               elapsed+=dt+(g.rega||0);g.rega=0;g.mola=Math.max(0,(g.mola||0)-dt/420);last=t;g.grow=Math.min(1,elapsed/duration);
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
           SFX.pop();if((id==='carga'&&result==='mark')||Padaria.has(id)||g.final45||['tempo','bichos','correio','cha','cozinhar'].includes(id))hint();
         }
       }
       cv.onpointerdown=e=>{
         if(!active()||g.won||g.playing||e.button>0)return;
         if(g.wait){
           // Enquanto brota, cada toque na terra rega mais um pouco.
           if(id==='hortinha'&&catalog[id]){e.preventDefault();g.rega=(g.rega||0)+420;g.mola=1;SFX.pop()}
           return;
         }
         if(pointer!==null){
           // Um dedo esquecido na tela não trava a brincadeira: depois de parado, o outro assume.
           if(e.pointerId===pointer||mexeu||!(performance.now()-desde>260)||id==='luz')return;
           cancel({pointerId:pointer});
         }
         e.preventDefault();pointer=e.pointerId;mexeu=false;desde=performance.now();inicio=[e.clientX,e.clientY];
         cv.setPointerCapture?.(pointer);process(e,'start');
       };
       // Alguns tablets agrupam vários pontos de uma curva num único evento.
       // Preserve o caminho da mão sem desenhar o quadro mais de uma vez.
       cv.onpointermove=e=>{
         if(e.pointerId!==pointer||!active()||!g.drag)return;
         if(Math.hypot(e.clientX-inicio[0],e.clientY-inicio[1])>14)mexeu=true;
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
       // A animação desacelera em repouso. A espera do forno tem seu próprio relógio.
       const interactive=Padaria.has(id)||['frutas','cultivar','musica','pintar','cha','cozinhar','tempo','bichos','correio','sequencia','bolhas','contas','encaixe','perfumaria','vestir','camadas'].includes(id)||!!catalog[id];
       if(interactive){g.clock??=0;g.touchTime??=0}
       if(g.care||g.wall||g.mission||interactive){
         let last;
         function animateBoard(now){
           if(turn!==current()||!cv.isConnected){if(g.care)g.base=null;if(id==='luz')g.backdrop=null;return}
           if(paused()||document.hidden){last=null;g.volta=null;if(g.drag)act(g,0,0,'cancel',pointer);g.drag=null;pointer=null;if(g.mission)g.progress=0}
           else{
             const busy=g.drag||g.won||g.clock-(g.wall?g.touch:g.touchTime)<.7;
             if(last==null)last=now;
             if(now-last>=Ritmo47.intervalo(!!busy)){
               const dt=Math.min(.13,(now-last)/1000);last=now;
               if(g.mission){
                 const result=Missoes.step(g,dt);
                 if(result)Gente52.sentir(g,true);
                 if(result==='win'){pointer=null;paint();success('A turma toda apareceu!',cv);return}
                 if(result==='ok'){SFX.pop();hint()}
               }else{g.clock+=dt;if(special(id)&&Historias.passo(g,dt)){SFX.pop();hint()}}
               if(!frame&&!g.wait)paint();
             }
             // A festa de quem convida dura um instante depois da vitória.
             if(g.won&&(interactive&&!(catalog[id]&&g.clock-(g.animo?.em??-9)<1.7)||!interactive&&g.clock-(g.wall?g.touch:g.change)>1.25)){if(g.care)g.base=null;if(id==='luz')g.backdrop=null;return}
           }
           requestAnimationFrame(animateBoard);
         }
         requestAnimationFrame(animateBoard);
       }
       paint();if(id==='musica')listen();else hint();
     }};
   }
 }

 function gesto(g){
   if(g.won||g.wait)return null;
   if(g.mission)return Missoes.gesto(g);
   if(g.wall)return Obra.gesto(g);
   if(g.care)return Cuidados.gesto(g);
   if(Padaria.has(g.id))return Padaria.gesto(g);
   if(special(g.id))return Historias.gesto(g);
   if(g.pts)return Pilotos.gesto(g);
   const {id,n,value:v,order}=g;
   if(g.final45)return Bancada.gesto(g);
   if(g.decorate){const {points,pattern,at}=g.details;return [supply(pattern[at]),points[at]]}
   if(g.points)return [g.points[Math.max(0,n-1)],g.points[Math.max(1,n)]];
   if(swipe.includes(id)){
     const falta=spots(g).filter((_,i)=>!g.marked.has(i));
     if(id!=='parede')return Guia47.passar(falta.slice(0,6));
     const jaDa=falta.filter(p=>(corParede48(g,p)??v)===v);
     return jaDa.length?Guia47.passar(jaDa.slice(0,6)):falta.length?[[corParede48(g,falta[0])===(v+1)%3?563:157,409]]:null;
   }
   switch(id){
     case 'carga':
       if(n===v+2)return [[641,395]];
       if(n>v+2)return [[524,395]];
       return [[100+147*(g.manifest?g.manifest[n]:n%3),391],[360,178]];
     case 'hortinha':
       if(n===0)return [[119,278],[360,274]];
       if(n===1){
         const x=[...Array(g.level).keys()].filter(i=>!g.wet.has(i)).map(i=>360+(i-(g.level-1)/2)*53).reverse();
         return [[605,278],[x[0]+20,264],[x.at(-1)-10,264]];
       }
       if(g.bugs.length)return [g.bugs[0],g.refuge];
       if(g.leaves.length)return [g.leaves[0],g.compost];
       return [[358,206],[358,104]];
     case 'discos':{const d=g.direction(n);return Guia47.arco(360,241,128,128,d*.24,-Math.PI/2-d*.75)}
     case 'vestir':return [supply(v),[360,236]];
     case 'circuito':return [supply(order[n],total(g)),[360+422*((n+.5)/order.length-.5),171]];
     case 'batedeira':if(n>=3)return Guia47.arco(352,226,92,92,Math.max(.4,(g.spin-g.angle)/turn+.2));
   }
   const i=order.findIndex((_,i)=>!g.marked.has(i)&&(id==='encaixe'||piece(g,i)===(id==='camadas'?total(g)-1-n:n)));
   if(i<0)return null;
   if(id==='encaixe')return [supply(i,total(g)),slots[slots.findIndex((_,j)=>j<total(g)&&!g.placed?.has(j)&&tipo(j,g.level)===piece(g,i))]];
   return [supply(i,total(g)),slot(id,piece(g,i),total(g))];
 }
 return {create,act,draw,preview,spots,gesto,step:(g,dt)=>Missoes.step(g,dt),install,keys,cover,prompt,resume,catalog};
})();
