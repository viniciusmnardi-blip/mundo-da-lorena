// Cada desafio cabe em uma cena. O mesmo desenho serve de capa e de pista.
const Oficinas29=(()=>{
 const catalog={
  tijolos:['Tijolo por tijolo','Monte o muro de baixo para cima.','Obra'],
  encaixe:['Porta e janelas','Encaixe cada peça na abertura igual.','Obra'],
  parede:['Pintor da vila','Passe o rolo em toda a parede.','Obra'],
  hortinha:['Minha cenoura','Semeie, regue e espere até poder colher.','Horta'],
  pao:['Pão da Vovó','Prepare a massa e asse o pão com a Vovó.','Padaria'],
  batedeira:['Batedeira','Leve os ingredientes à tigela. Depois misture.','Padaria'],
  camadas:['Bolo de festa','Monte o bolo do maior para o menor.','Padaria'],
  acucar:['Chuva de açúcar','Deslize a peneira e cubra o bolo de açúcar.','Padaria'],
  rosquinhas:['Rosquinhas','Corte a rosquinha e decore com cobertura e granulado.','Padaria'],
  costura:['Ponto a ponto','Costure o vestido seguindo os números.','Ateliê'],
  vestir:['Look em dupla','Escolha a saia com a mesma estampa da blusa.','Ateliê'],
  perfumaria:['Cada frasco','Guarde os frascos na ordem de altura.','Perfumaria'],
  banhoPet:['Banho dos cães','Esfregue as manchinhas. Depois enxágue.','Casa'],
  luz:['Lanterna','Só adultos mexem na rede elétrica. Brinque com a lanterna de faz de conta.','Praça'],
  discos:['Na festa','Siga as setas no disco do Tio Japa.','Festa'],
  voo:['Entrega pelo ar','Mova o controle azul até passar pelos arcos de 1 a 4.','Parque'],
  pista:['Pista do Max','Guie o carrinho com o volante azul. Passe pelas bandeiras de 1 a 4.','Parque'],
  carga:['Na caminhonete','Arraste as caixas para a caçamba. Confira a quantidade e confirme.','Parque'],
  circuito:['Controle do Papai','Toque nos botões na ordem do desenho.','Casa']
 };
 const special=id=>typeof Historias!=='undefined'&&Historias.keys.includes(id);
 const keys=Object.keys(catalog),pink='#ee678c',mint='#32b9a1',aqua='#40a8ec',gold='#ffbd43',ink='#523954',cream='#fff9e6',peach='#ffaa76';
 const pal=[pink,aqua,gold],turn=Math.PI*2;
 const sweet=['pao','batedeira','camadas','acucar','rosquinhas'];
 const trails={
   costura:[[164,341],[302,254],[415,339],[554,253]]
 };
 function create(id,random=Math.random,level=1){
  if(Padaria.has(id))return Padaria.create(id,random,level);
  if(special(id))return Historias.create(id,random,level);
   if(id==='voo'||id==='pista')return Pilotos.create(id,random,level);
  const value=Math.floor(random()*3),next=(value+1+Math.floor(random()*2))%3;
  const order=[0,1,2];
  for(let i=2;i>0;i--){const j=Math.floor(random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
  const g={id,level,value,next,order,n:0,boxes:[],selected:-1,marked:new Set(),wait:false,won:false,drag:null,pet:Familia.dogs[value],angle:0};
  if(trails[id])g.points=level===1?trails[id].map(([x,y])=>[x,value===0?592-y:y]):
    Array.from({length:3+level},(_,j)=>[141+438*j/(level+2),(value+j)%2?230:352]);
  if(id==='circuito')while(order.length<2+level)order.push((order.at(-1)+1+Math.floor(random()*2))%3);
  if(id==='carga'){
    g.value=Math.min(3,level-1);
    if(level===5)g.manifest=[...order,order[1],order[0]];
  }
  if(id==='tijolos'){
    g.wall=bricks.concat([[204,68],[360,68],[516,68]].slice(0,Math.min(3,level-1)));
  }
  if(id==='hortinha')g.water=0;
  // Toques finais sobre a própria obra. Cada símbolo pede uma peça da bandeja.
  const finishers={
    encaixe:['Decore a fachada.',[[198,287],[519,287],[356,122],[357,58]]],
    camadas:['Enfeite as camadas.',[[360,87],[297,161],[423,161],[360,241]]],
    vestir:['Combine os acessórios.',[[359,186],[270,92],[450,92],[359,263]]],
    perfumaria:['Cole os selos.',[[142,201],[360,193],[579,174],[360,277]]],
    luz:['Acenda as luzes na ordem.',[[114,88],[635,148],[116,245],[593,246]]]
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
   if(Padaria.has(g.id))return Padaria.prompt(g);
   if(special(g.id))return Historias.prompt(g);
   const {id,value:v,n}=g;
   if(g.decorate){
     const {title,pattern,at}=g.details;
     return title+' '+(['Coração','Flor','Estrela'][pattern[at]]||'')+'!';
   }
   if(id==='voo'||id==='pista')return g.n===g.pts.length-1?'Chegou!':(id==='pista'?'Leve o carro até a bandeira ':'Voe até o arco ')+(g.n+1)+'.';
   const text={
    tijolos:n<3?'Complete a fileira de baixo.':n<5?(g.level===1?'Agora a fileira de cima!':'Agora a fileira do meio.'): 'Complete o alto do muro.',
    encaixe:g.selected<0?'Escolha uma peça.':'Toque na abertura igual.',
    parede:'Passe o rolo nas partes claras.',
    hortinha:['Ponha a semente na terra.',g.level===1?'Agora regue a semente.':'Regue a semente. '+g.water+' de '+g.level+' gotas.','Espere brotar…','Puxe a cenoura!'][n],
    batedeira:['Coloque a farinha.','Acrescente o ovo.','Agora o leite.','Faça círculos na tigela.'][Math.min(3,n)],
    camadas:n===0?'Comece pela camada maior.':'Qual é a maior que sobrou?',
    acucar:'Espalhe o açúcar por cima do bolo.',
    perfumaria:n===0?'Comece pelo frasco mais baixo.':'Guarde o menor que sobrou.',
    banhoPet:n?'Toque na gota de água.':'Limpe as manchinhas de '+({una:'Una',joe:'Joe',kurt:'Kurt'})[g.pet]+'.',
    luz:['Qual destas peças é a pilha?','Deslize o botão até a estrela.','Ache o ursinho na luz!'][n],
    discos:g.direction(n)<0?'Gire para a esquerda.':'Gire para a direita.',
    carga:n===v+2?'Pronto! Toque no botão verde.':n>v+2?'Tire uma caixa da caçamba.':g.manifest?'Leve as caixas na ordem das cores.':g.selected>=0?'Toque na caçamba.':'Leve '+(v+2)+' caixas para a caçamba.',
    circuito:'Toque na sequência de formas.'
   };
   return g.points?'Passe pelo ponto '+(n+1)+'.':text[id]||catalog[id][1];
 }
 const slots=[[196,202],[357,245],[518,202]];
 const bricks=[[204,268],[360,268],[516,268],[280,168],[436,168]];
 const dirt=[[280,181],[425,182],[351,301]];
 const swipe=['parede','acucar','banhoPet'];
 const supply=i=>[141+219*i,394];
 const slot=(id,i)=>id==='encaixe'?slots[i]:id==='perfumaria'?[141+219*i,188]:[360,190];
 function piece(g,i){
   return g.id==='encaixe'?Number(g.order[i]===1):g.order[i];
 }
 function hit(x,y,[u,v],r=73){return Math.hypot(x-u,y-v)<r}
 function spots(g){
  if(g.id==='banhoPet')return dirt.concat([[348,101],[268,256],[439,257],[352,220]].slice(0,g.level-1));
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
   if(Padaria.has(g.id))return Padaria.act(g,x,y,kind,finger);
   if(special(g.id))return Historias.act(g,x,y,kind);
   if(g.pts)return Pilotos.input(g,x,y,kind,finger);
   if(g.id==='carga'&&!g.won)return Bancada.cargo(g,x,y,kind);
   if(g.wait||g.won)return;
   const {id,n,value:v,order}=g;
   const start=kind==='start',up=kind==='end',moving=kind==='move';
   if(start)g.drag={x,y,ox:x,oy:y,last:null,dist:0,picked:false};
   const d=g.drag;if(!d)return;
   const px=d.x,py=d.y;d.x=x;d.y=y;const dist=Math.hypot(x-d.ox,y-d.oy);
   if(up)g.drag=null;
   function advance(max){g.n++;return g.n>=max?finish(g):'ok'}
   const miss=()=>{g.drag=null;return 'miss'};
   if(g.decorate){
     if(!up)return;
     const {points,pattern,at}=g.details;
     const tool=supply(pattern[at]),goal=points[at];
     if(!hit(d.ox,d.oy,tool,94)||dist>35&&!hit(x,y,goal,81))return miss();
     return ++g.details.at===points.length?finish(g):'ok';
   }
   if(g.points){
     if(hit(x,y,g.points[n],76))return advance(g.points.length);
     if((start||up)&&g.points.slice(n+1).some(p=>hit(x,y,p,61)))return miss();
     return;
   }
   if(swipe.includes(id)){
     if(id==='banhoPet'&&n)return up?(hit(x,y,[587,175],99)?finish(g):miss()):null;
     const points=spots(g),was=g.marked.size;
     points.forEach((p,i)=>{
       const dx=x-px,dy=y-py;
       const t=Math.max(0,Math.min(1,((p[0]-px)*dx+(p[1]-py)*dy)/(dx*dx+dy*dy||1)));
       if(hit(px+t*dx,py+t*dy,p,id==='parede'?80-5*g.level:68-4*g.level))g.marked.add(i);
     });
     if(g.marked.size===points.length){
       if(id==='banhoPet'){g.n=1;g.drag=null;return 'ok'}
       return finish(g);
     }
     if(g.marked.size>was)return 'mark';
     if(up&&dist<10&&!points.some(p=>hit(x,y,p,95)))return miss();
     return;
   }
   if(id==='tijolos'&&up){
     if(dist>40&&!hit(d.ox,d.oy,[360,405],103))return miss();
     const i=g.wall.findIndex(([u,w])=>Math.abs(x-u)<79&&Math.abs(y-w)<52);
     if(i<0)return dist>40?miss():null;
     if(g.marked.has(i))return;
     if(i>=3&&n<3||i>=5&&n<5||g.level===5&&i!==n)return miss();
     g.marked.add(i);return advance(g.wall.length);
   }
   if(id==='hortinha'&&up){
     if(n===3)return hit(x,y,[358,225],135)||hit(d.ox,d.oy,[358,225],126)&&y<165?finish(g):miss();
     if(n>=2)return;
     const from=hit(d.ox,d.oy,n?[571,278]:[141,278],108);
     if(from&&(dist<35||hit(x,y,[360,296],130))){
       if(n===1&&++g.water<g.level)return 'ok';
       g.selected=-1;g.n++;return g.n===2?'wait':'ok';
     }
     return miss();
   }
   if(id==='discos'){
     if(!up)return;
     const dir=g.direction(n);
     if(dist>36?(!hit(d.ox,d.oy,[360,241],210)||(x-d.ox)*dir<52):!hit(x,y,[360+dir*213,241],97))return miss();
     g.n++;if(g.n===g.beats)return finish(g);return 'ok';
   }
   if(id==='luz'&&up){
     if(n===0)return hit(x,y,supply(order.indexOf(1)),93)?advance(3):miss();
     if(n===1)return hit(x,y,[495,316],90)?advance(3):miss();
     return hit(x,y,supply(v),94)?finish(g):miss();
   }
   if((id==='vestir'||id==='circuito')&&up){
     const k=[0,1,2].find(i=>hit(x,y,supply(i),99));
     if(k==null)return;
     const want=id==='circuito'?order[n]:v;
     return k===want?advance(id==='circuito'?order.length:id==='vestir'?1:2):miss();
   }
   if(id==='batedeira'&&n>=3){
     const angle=Math.atan2(y-238,x-359);
     if(hit(x,y,[359,238],163)){
       if(d.last!==null&&Math.hypot(y-238,x-359)>27)g.angle+=Math.abs(Math.sin(angle-d.last));
       d.last=angle;
       if(up&&dist<23)g.angle+=2.12;
       if(g.angle>=g.spin)return finish(g);
     }
     return;
   }
   if(!['batedeira','encaixe','camadas','perfumaria'].includes(id))return;
   const src=[0,1,2].find(i=>hit(x,y,supply(i),96)&&!g.marked.has(i));
   if(start&&src!=null){g.selected=src;d.picked=true;return 'pick'}
   if(!up)return;
   const i=g.selected;
   if(i===-1)return y<292?miss():null;
   const k=piece(g,i);
   if(d.picked&&dist<30&&id==='encaixe')return 'chosen';
   let j=0;
   if(id==='encaixe'){
     j=slots.findIndex((p,index)=>!g.placed?.has(index)&&hit(x,y,p,85));
     if(j<0||k!==Number(j===1))return miss();
     (g.placed??=new Set()).add(j);
   }else{
     if(k!==(id==='camadas'?2-n:n))return miss();
     if(!(d.picked&&dist<30)&&!hit(x,y,slot(id,k),id==='perfumaria'?91:150))return miss();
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
   const foam=['lavar','banhoPet','bolhas'].includes(id);
   c.save();c.globalAlpha=1-u*u;
   if(id==='musica'||id==='discos'){
     for(let j=0;j<3;j++)text(j%2?'♪':'♫',x+Math.sin(5*u+j)*41,y-u*126-j*34,46,['#ffd660','#ff97a4','#acffff'][j]);
   }else if(id==='hortinha'||id==='cultivar'){
     if(f.n===1)for(let i=0;i<14;i++){
       const t=(2*u+i*.17)%1;
       dot(545-186*t+19*Math.sin(i*2),207+102*t*t,6,'#4cc5f4',8);
     }
     else if(!f.n)dot(138+224*u,294-94*Math.sin(u*Math.PI),11,'#714331',7);
     else for(let i=0;i<10;i++)dot(x+93*u*Math.sin(6*i),y-81*u+i*9,7,'#85c75a',4);
   }else if(['acucar','batedeira','cozinhar'].includes(id)){
     const X=id==='acucar'?x:360,Y=id==='acucar'?y:190;
     for(let j=0;j<25;j++){
       const t=Math.min(1,u*1.45-(j%5)*.1);
       if(t>=0)dot(X+53*Math.cos(j*17),Y-(1-t*t)*(119+21*Math.cos(j)),3+j%4,j%3||id==='acucar'?cream:'#ffc757');
     }
   }else if(id==='parede'||id==='pintar'){
     const col=id==='parede'?pal[g.value]:['#ff666a','#ffbd39','#71cabe'][f.v%3];
     for(let j=0;j<11;j++)dot(x+(17+u*47)*Math.cos(j*1.8),y+(17+u*47)*Math.sin(j*1.8),11*(1-u)+2,col);
   }else if(foam){
     for(let i=0;i<12;i++){
       const X=x+Math.cos(i*71)*(22+u*65),Y=y+37*Math.sin(i*71)-u*84,r=7+i%6*1.7;
       dot(X,Y,r,'#edffff');dot(X,Y,r-2,'#7ad8ec');dot(X-r*.3,Y-r*.33,3,'#ffffff');
     }
   }else if(id==='luz'){
     for(let j=0;j<9;j++)line(485+55*Math.sin(j),151+55*Math.cos(j),485+(56+62*u)*Math.sin(j),151+(56+62*u)*Math.cos(j),9,'#ffdd65');
   }else if(id==='tijolos'||id==='carga'){
     for(let i=0;i<9;i++)dot(x+(i-4)*23*u,y+30-39*Math.sin(Math.PI*u+i*.22),4+i%4,cream);
   }else{
     for(let j=0;j<6;j++)star(x+(30+51*u)*Math.cos(j*1.05),y+(25+48*u)*Math.sin(j*1.05)-18*u,12*(1-u)+3,j%2?'#fffdf3':'#ffc63c');
   }
   c.restore();
 }
 function draw(c,g,cover=false){
   c.save();c.scale((c.canvas?.width||720)/720,(c.canvas?.height||480)/480);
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
   const outdoor=['tijolos','encaixe','parede','hortinha','pista','voo','carga'].includes(id);
   const dark=id==='luz'||id==='discos';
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
   if(id==='banhoPet')for(let j=0;j<32;j++)box(j%8*90,Math.floor(j/8)*80,86,76,6,j%3?'#b2e3ee':'#a4d6ef');
   if(id==='costura'||id==='vestir'){
     line(0,49,720,49,12,'#90576a');
     for(const x of [58,658]){
       const t=x===58?pink:mint;box(x-24,105,48,70,9,t);
       for(let j=0;j<7;j++)line(x-23,115+j*8,x+22,110+j*8,3,'#fff7');
       for(const y of [104,177])line(x-30,y,x+30,y,12,'#965746');
     }
   }
   if(id==='tijolos'){
     for(let x of [78,642]){
       line(x,45,x,318,19,'#865046');for(let j=0;j<6;j++)line(x-9,80+39*j,x+8,80+39*j,6,cream);
     }
     for(let j=0;j<5;j++){dot(252+j*54,78,21,j<n?gold:cream);star(252+j*54,78,15,j<n?'#bd7332':'#d8bc9c')}
     for(let x of [90,630]){path([[x,343],[x-34,437],[x+34,437]],'#ff7434');line(x-15,401,x+15,401,12,cream);line(x-43,438,x+43,438,13,ink)}
   }
   if(id==='luz')for(let j=0;j<35;j++)star(j*163%719,j*101%310,4+j%6,'#ffe4ab87');
   if(id==='discos'){
     box(12,26,696,429,50,'#312747');
     for(const x of [63,657]){
       for(const y of [99,382]){dot(x,y,48,ink);dot(x,y,42,'#191a36');dot(x,y,25,'#77558d');dot(x,y,16,ink)}
       for(let j=0;j<6;j++)box(x-23,161+j*29,46,17,8,pal[(j+n)%3]);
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
   function brick(x,y,done){
    box(x-73,y-42,146,84,12,done?'#974131':'#bb976e');
    box(x-73,y-46,146,76,12,done?'#e66c41':'#ffe8bd');
    if(done){box(x-72,y-46,144,20,8,'#ff9a5a');for(let j=-1;j<=1;j++)dot(x+j*41,y-36,10,'#8d392b',6)}
    else if(g.level<5)text('+',x,y-6,40,'#ab7138');
   }
   function entry(x,y,k,done){
     const h=k?128:96,w=k?79:102;
     box(x-w/2-6,y-h/2-6,w+12,h+12,9,done?cream:'#96654a');
     box(x-w/2,y-h/2,w,h,6,done?k?'#e66172':'#6fcceb':'#6d4a49');
     if(!done){text('?',x,y,35,'#ffdeba');return}
     if(k){box(x-29,y-49,58,49,6,'#f58d8f');dot(x+23,y+13,7,gold)}
     else{line(x-47,y,x+47,y,7,cream);line(x,y-44,x,y+44,7,cream)}
   }
   const top=id==='tijolos';
   if(['encaixe','parede'].includes(id)){
     box(108,90,505,231,7,'#996753');box(119,85,482,231,7,peach);
     if(id==='parede')spots(g).forEach(([x,y],i)=>{
       const done=marked.has(i)||cover&&i%4<2;
       c.save();c.translate(x,y);
       if(g.level>1)c.scale(4/(4+Math.floor(g.level/2)),g.level>=3?.62:.93);
       c.translate(-x,-y);
       box(x-60,y-56,120,113,5,done?pal[v]:'#ffefd4');
       if(!done){line(x-21,y-9,x+21,y-9,7,'#eecfa2');line(x-21,y+9,x+21,y+9,7,'#eecfa2')}
       else for(let j=0;j<3;j++)line(x-54,y-51+j*37,x+54,y-51+j*37,3,'#fff3');
       c.restore();
     });
     c.fillStyle='#a74051';c.beginPath();c.moveTo(68,111);c.lineTo(358,8);c.lineTo(652,111);c.fill();
     line(69,105,358,10,14,pink);line(358,10,653,105,14,pink);
     for(let i=1;i<9;i++){const x=68+58*i;line(x,103-Math.min(i,10-i)*18,x,103,5,'#8e3a4744')}
     for(const x of [70,648]){box(x-27,241,54,74,15,'#cf6646');toy('flor',x,232,87)}
     dot(358,68,27,cream);dot(358,68,20,aqua);
     if(id==='encaixe')slots.forEach(([x,y],j)=>entry(x,y-(fx?.slot===j?91*fall:0),Number(j===1),g.placed?.has(j)));
     if(id==='parede'){
       for(const x of [157,563]){box(x-43,376,86,68,14,'#546282');dot(x,376,45,cream,15);dot(x,375,39,pal[v],11);line(x-25,398,x-25,416,8,pal[v])}
       const x=d?.x||354,y=d?.y||383;
       line(x,y,x+57,y,9,ink);line(x+57,y,x+57,y+37,9,ink);line(x+57,y+37,x,y+37,8,ink);line(x,y+37,x,y+73,15,ink);
       box(x-48,y-17,96,37,12,pal[v]);box(x-45,y-14,90,10,5,'#fff6');
     }
   }else if(top){
     box(98,302,524,30,12,'#856359');box(96,299,525,15,7,'#eac6a1');
     g.wall.forEach(([x,y],i)=>{
       brick(x,y-(i===fx?.index?112*fall:0),marked.has(i)||cover&&i<3);
       if(g.level===5&&!marked.has(i))text(i+1,x,y-5,47,i===n?ink:'#a77856');
     });
     brick(d?.x||360,d?.y||405,true);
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
     const p=d?[d.x,d.y-35]:[x,y-(n?66:0)];if(d&&n)line(x,y,...p,7,'#893261');
     if(id==='costura'){line(p[0],p[1],p[0]+45,p[1]-52,12,ink);dot(p[0]+45,p[1]-52,6,cream)}

   }else if(id==='acucar'){
     dot(360,377,247,'#b46662',52);dot(360,365,247,cream,53);
     for(let j=0;j<3;j++)cake(360,360-j*54,203,j);
     dot(360,223,204,'#8f4942',64);
     spots(g).forEach(([x,y],i)=>{
       if(marked.has(i))for(let j=0;j<63;j++)dot(x+35*Math.sin(j*97),y+33*Math.cos(j*4.6),2+j%3,cream);
       else dot(x,y,15,'#fff3d388');
     });
     const x=d?.x||340,y=d?d.y-85:83;
     line(x,y,x+133,y-12,20,ink);dot(x,y+9,72,'#aebdc4',36);dot(x,y,73,ink,26);dot(x,y-4,66,cream,22);
     for(let j=0;j<18;j++)dot(x+45*Math.sin(j*27),y+36+j*2.45,2.8,cream);
   }else if(id==='discos'){
       dot(360,241,186,ink);for(let i=0;i<6;i++)dot(360,241,169-i*11,i%2?'#423856':'#39334b');
       line(499,63,567,63,10,cream);line(566,63,490,148,9,cream);dot(566,63,16,gold);box(474,130,31,37,6,aqua);
       dot(360,241,82,pink);dot(360,241,17,cream);
       for(const i of [1,2,3]){const a=(d?.x||(n-fall)*57)/76+i*1.64;dot(360+131*Math.cos(a),241+131*Math.sin(a),8,gold)}
       for(let j=0;j<9;j++){const h=33+26*Math.sin(j*3+(n-fall)*2);box(209+j*35,448-h,23,h,7,pal[j%3])}
     for(let j=0;j<g.beats;j++)dot(360+(j-(g.beats-1)/2)*32,29,11,j<n?mint:j===n?gold:cream);
     if(n<g.beats)for(const i of [-1,1]){const on=i===g.direction(n);dot(360+i*213,241,58,on?mint:'#ffffffac');text(i<0?'←':'→',360+i*213,239,74,on?cream:ink)}
   }else if(id==='banhoPet'){
     image(Bonecos.pet(g.pet,0),352,219,390,331);
     box(116,336,494,98,44,'#669dd2');box(92,319,537,46,23,'#c4f6fe');
     for(let j=0;j<9;j++)dot(145+j*55,321+13*Math.sin(j*8),17+j%3*7,cream);
     spots(g).forEach(([x,y],i)=>{const clean=marked.has(i);for(let j=0;j<5;j++)dot(x+20*Math.sin(j*4),y+17*Math.cos(j*4),20,clean?'#eafcffee':'#926344')});
     toy('agua',587,176,109);if(d)toy('sabonete',d.x,d.y,82);
     if(g.won)for(let j=0;j<16;j++)dot(202+22*j,143+(j%4)*31,6,aqua,16);
   }else if(id==='luz'){
     if(n===2||g.won)path([[482,121],[177+219*v,306],[78+219*v,347],[474,183]],'#fff4ad77');
     box(224,105,264,103,31,gold);box(430,88,70,137,18,peach);
     if(n===0){box(277,119,144,77,22,ink);text('?',348,161,48,cream)}
     if(n===1){line(222,315,493,315,51,ink);dot(d?Math.max(220,Math.min(493,d.x)):220,315,52,cream);text('★',494,315,88,gold)}
     if(n>=2||g.won){dot(141+219*v,360,105,'#ffe99199');dot(490,157,38,cream)}
   }else if(id==='batedeira'){
     box(422,41,88,224,27,pink);box(208,28,318,88,32,'#db4969');
     box(212,25,306,58,27,pink);dot(468,70,24,cream);
     for(const i of [-1,1])line(340+i*31,118,340+i*31+Math.sin(g.angle)*21,218,11,ink);
     box(210,187,279,121,56,'#82b6d9');dot(350,189,139,'#416895',37);
     dot(350,189,124,n?'#ffdf9d':'#dbefff',30);
     for(let j=0;j<Math.min(3,n);j++)dot(287+j*56+Math.sin(g.angle+j)*15,183,11,cream);
     if(n>=3){text('↻',356,245,112,cream);box(191,350,340,30,15,ink);box(196,355,330*Math.min(1,g.angle/g.spin),20,10,mint)}
   }else if(id==='camadas'){
     dot(360,288,200,ink,34);dot(360,276,200,cream,34);
     for(let j=0;j<(cover?3:n);j++)cake(360,268-j*56-(j===n-1?100*fall:0),157-j*36,2-j);
     if(!n&&!cover)text('1',360,208,60,ink);
   }else if(id==='perfumaria'){
     box(30,258,660,25,12,'#9d5743');for(let j=0;j<3;j++){button(141+219*j,176,'#fff6',144,228);
       if(j<n)bottle(j,141+219*j,242+(j===n-1?127*fall:0),1.4);else text(j+1,141+219*j,172,55,ink)}
   }else if(id==='circuito'){
     for(const x of [121,599]){
       dot(x,171,93,ink,119);dot(x,153,83,'#655b96',106);
     }
     box(129,79,462,172,56,'#595782');box(139,67,442,164,54,cream);
     line(65,153,121,153,19,cream);line(93,125,93,181,19,cream);
     for(let j=0;j<3;j++)dot(626+j%2*27,120+j*32,13,pal[j]);
     const gap=413/order.length;
     order.forEach((j,i)=>{
       const x=360+gap*(i-(order.length-1)/2);
       shape(j,x,146,Math.min(38,gap*.4)*(1+(i===n-1?.31*bounce:0)));if(i<n)text('✓',x,145,43,cream);
       if(i===n)dot(x,203,9,mint);
     });
   }else if(id==='vestir'){
     line(360,48,360,74,9,ink);path([[229,114],[360,69],[491,114],[229,114]],'#ad6547',14);
     const shirt=(x,y,k)=>{box(x-73,y-34,146,126,27,cream);for(const i of [-1,1])dot(x+i*82,y,39,cream);dot(x,y-35,41,'#ab80d3',17);shape(k,x,y+29,32)};
     shirt(360,96,v);line(301,171,420,171,10,pal[v]);dot(359,289,134,'#67528344',23);
     if(g.won||cover||g.decorate)skirt(v,360,236+137*fall);
   }
   function skirt(i,x,y){
     path([[x-39,y-40],[x+39,y-40],[x+71,y+39],[x,y+51],[x-71,y+39]],'#604575');
     path([[x-39,y-41],[x+39,y-41],[x+71,y+33],[x,y+43],[x-71,y+33]],'#bca2e3');
     for(let j of [-2,-1,1,2])line(x+16*j,y-30,x+26*j,y+32,5,'#ddc3ff');
     line(x-36,y-39,x+36,y-39,14,pal[i]);shape(i,x,y+4,23);
   }
   const choice=(i,x,y)=>{
     const k=piece(g,i);
     if(id==='encaixe')entry(x,y,k,true);
     if(id==='batedeira'){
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
     if(id==='camadas')cake(x,y+27,43+17*k,k);
     if(id==='perfumaria')bottle(k,x,y+53);
     if(id==='luz'){
       if(n===0&&k===1){box(x-49,y-29,92,58,8,ink);box(x+19,y-29,28,58,6,gold);text('+',x+32,y,26);box(x+47,y-12,8,24,4,ink)}
       else toy(n===0?k===0?'bola':'livros':i===v?'ursinho':i===0?'carrinho':'robo',x,y,102);
     }
     if(id==='vestir')skirt(i,x,y);
     if(id==='circuito')shape(i,x,y,39);
   };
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
   }else if(['encaixe','batedeira','camadas','perfumaria','luz','vestir','circuito'].includes(id)&&!(id==='luz'&&n===1)&&!(id==='batedeira'&&n>=3)){
     for(let i=0;i<3;i++){
       if(marked.has(i))continue;
       const [x,y]=supply(i);button(x,y,g.selected===i?'#96eedb':cream);
       choice(i,x,y);
     }
     if(d&&g.selected>=0)choice(g.selected,d.x,d.y-33);
   }
   effects(c,g);
   if(g.wait&&id!=='hortinha'){button(360,83,cream,224,54);text('Aguarde…',360,84,30)}
   c.restore();
 }
 function cover(id,level=1){
   const key=id+':'+level;
   if(!skins.has(key)){
     const cv=document.createElement('canvas');cv.width=810;cv.height=540;
     draw(cv.getContext('2d'),create(id,()=>.51,level),true);
     if(skins.size>=4)skins.delete(skins.keys().next().value);
     skins.set(key,'<img class="cena18 capa21" alt="" src="'+(cv.toDataURL?.()||'')+'">');
   }
   return skins.get(key);
 }
 function install({GAMES,G15,current,body,setLine,success,retry,SFX,paused,tone}){
   for(const id of keys.concat(typeof Historias==='undefined'?[]:Historias.keys)){
     const [name,desc]=catalog[id]||G15[id];
     if(catalog[id])G15[id]=[name.toUpperCase(),desc,5];
     GAMES[id]={name,icon:'estrela_1_acesa',thanks:'Que capricho!',...GAMES[id],rounds:1,next(){
       const turn=current(),area=body(),g=create(id,Math.random,turn.level);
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
         if(id==='palavras'||id==='silabas')key='montar'+g.word;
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
           act(g,(e.clientX-r.left)*720/r.width,(e.clientY-r.top)*480/r.height,kind,e.pointerId);
         }
         cv.onpointerdown=e=>control(e,'start');
         cv.onpointermove=e=>control(e,'move');
         cv.onpointerup=e=>control(e,'end');
         cv.onlostpointercapture=cv.onpointercancel=e=>{
           if(e.pointerId===g.steer||e.pointerId===g.power)Pilotos.input(g,0,0,'cancel',e.pointerId);
         };
         let last=0;
         function tick(now){
           if(current()!==turn||!cv.isConnected||turn.finished||g.won){g.base=null;return}
           if(!active()||document.hidden){Pilotos.stop(g);last=0}
           else if(!last||now-last>=(g.steer!==null||g.power!==null||g.aim||g.speed>1?1000/60-1:50)){
             // Subpassos mantêm o volante estável em telas lentas.
             const dt=last?Math.min(200,now-last)/1000:0,steps=Math.max(1,Math.ceil(dt/.05));
             let r;
             for(let j=0;j<steps&&!g.won;j++)r=Pilotos.step(g,dt/steps)||r;
             last=now;
             if(!g.car||g.dirty||g.speed>.2||g.pulse>0||r){paint();g.dirty=false}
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
       function process(e,mode){
         if(!active()||g.wait||g.won||g.playing||g.drag==null&&mode!=='start')return;
         const r=cv.getBoundingClientRect();
         const x=(e.clientX-r.left)*720/r.width,y=(e.clientY-r.top)*480/r.height;
         const before=g.n,sel=g.selected,v=g.v,phase=g.phase,origin=g.drag;
         const result=act(g,x,y,mode);refresh();
         if(!Padaria.has(id)&&['ok','mark','win','wait'].includes(result)){
           const last=set=>set?.size?[...set].at(-1):-1;
           const fx=g.fx={x,y,ox:origin?.ox??x,oy:origin?.oy??y,u:0,n:before,sel,v,phase,
             index:last(g.marked),slot:last(g.placed||g.done),add:g.n>before};
           let start,lastTime;
           function animate32(t){
             if(turn!==current()||!cv.isConnected||g.fx!==fx)return;
             start??=t;
             fx.u=Math.min(1,(t-start)/(id==='cha'||id==='carga'?550:410));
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
         if(pointer!==null||!active()||g.wait||g.won||e.button>0)return;
         e.preventDefault();pointer=e.pointerId;cv.setPointerCapture?.(pointer);process(e,'start');
       };
       cv.onpointermove=e=>{if(e.pointerId===pointer)process(e,'move')};
       cv.onpointerup=e=>{if(e.pointerId===pointer){pointer=null;process(e,'end')}};
       cv.onlostpointercapture=cv.onpointercancel=e=>{
         if(e.pointerId!==pointer)return;
         pointer=null;g.drag=null;if(id!=='memoria')g.selected=-1;refresh();
       };
       paint();if(id==='musica')listen();else hint();
     }};
   }
 }
 return {create,act,draw,spots,install,keys,cover,prompt,resume,catalog};
})();
