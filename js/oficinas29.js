// Cada desafio cabe em uma cena. O mesmo desenho serve de capa e de pista.
const Oficinas29=(()=>{
 const catalog={
  tijolos:['Tijolo por tijolo','Monte o muro de baixo para cima.','Obra'],
  encaixe:['Porta e janelas','Encaixe cada peça na abertura igual.','Obra'],
  parede:['Pintor da vila','Passe o rolo em toda a parede.','Obra'],
  hortinha:['Minha cenoura','Semeie, regue e espere até poder colher.','Horta'],
  pao:['Pão da Vovó','Amasse o pão de um lado para o outro.','Padaria'],
  batedeira:['Batedeira','Leve os ingredientes à tigela. Depois misture.','Padaria'],
  camadas:['Bolo de festa','Monte o bolo do maior para o menor.','Padaria'],
  acucar:['Chuva de açúcar','Deslize a peneira e cubra o bolo de açúcar.','Padaria'],
  rosquinhas:['Rosquinhas','Copie a cobertura e os confeitos do modelo.','Padaria'],
  costura:['Ponto a ponto','Costure o vestido seguindo os números.','Ateliê'],
  vestir:['Look em dupla','Escolha a saia com a mesma estampa da blusa.','Ateliê'],
  perfumaria:['Cada frasco','Guarde os frascos na ordem de altura.','Perfumaria'],
  banhoPet:['Banho dos cães','Esfregue as manchinhas. Depois enxágue.','Casa'],
  luz:['Lanterna','Só adultos mexem na rede elétrica. Brinque com a lanterna de faz de conta.','Praça'],
  discos:['Na festa','Siga as setas no disco do Tio Japa.','Festa'],
  voo:['Entrega pelo ar','Pilote o drone pelos arcos na ordem dos números.','Parque'],
  pista:['Pista do Max','Leve o carrinho pelas bandeiras até a chegada.','Parque'],
  carga:['Na caminhonete','Coloque a quantidade de caixas pedida e confirme.','Parque'],
  circuito:['Controle do Papai','Toque nos botões na ordem do desenho.','Casa']
 };
 const keys=Object.keys(catalog),pink='#ee678c',mint='#32b9a1',aqua='#40a8ec',gold='#ffbd43',ink='#523954',cream='#fff9e6',peach='#ffaa76';
 const pal=[pink,aqua,gold],turn=Math.PI*2;
 const sweet=['pao','batedeira','camadas','acucar','rosquinhas'];
 const trails={
   voo:[[94,235],[245,111],[453,248],[618,107]],
   pista:[[94,340],[253,154],[452,326],[619,148]],
   costura:[[164,341],[302,254],[415,339],[554,253]]
 };
 function create(id,random=Math.random){
  const value=Math.floor(random()*3),next=(value+1+Math.floor(random()*2))%3;
  const order=[0,1,2];
  for(let i=2;i>0;i--){const j=Math.floor(random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
  const g={id,value,next,order,n:0,selected:-1,marked:new Set(),wait:false,won:false,drag:null,pet:Familia.dogs[value],angle:0};
  if(trails[id])g.points=trails[id].map(([x,y],i)=>[x,y+(id==='costura'?0:((i+value)%3-1)*22)]);
  return g;
 }
 function prompt(g){
   const {id,value:v,n}=g;
   const text={
    tijolos:n<3?'Complete a fileira de baixo.':'Agora a fileira de cima!',
    encaixe:g.selected<0?'Escolha uma peça.':'Toque na abertura igual.',
    parede:'Passe o rolo nas partes claras.',
    hortinha:['Ponha a semente na terra.','Agora regue a semente.','Espere brotar…','Puxe a cenoura!'][n],
    pao:n<3?(n%2?'Dobre para a esquerda.':'Dobre para a direita.'):n===3?'Espere a massa crescer…':'Toque no pão para servir.',
    batedeira:['Coloque a farinha.','Acrescente o ovo.','Agora o leite.','Faça círculos na tigela.'][Math.min(3,n)],
    camadas:n===0?'Comece pela camada maior.':'Qual é a maior que sobrou?',
    acucar:'Espalhe o açúcar por cima do bolo.',
    rosquinhas:n?'Qual é a cor dos confeitos?':'Qual é a cor da cobertura?',
    perfumaria:n===0?'Comece pelo frasco mais baixo.':'Guarde o menor que sobrou.',
    banhoPet:n?'Toque na gota de água.':'Limpe as manchinhas de '+({una:'Una',joe:'Joe',kurt:'Kurt'})[g.pet]+'.',
    luz:['Qual destas peças é a pilha?','Deslize o botão até a estrela.','Ache o ursinho na luz!'][n],
    discos:n%2?'Gire para a esquerda.':'Gire para a direita.',
    carga:'Coloque '+(v+2)+' caixas e toque no certo.',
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
  if(g.id==='banhoPet')return dirt;
  if(g.id==='acucar')return [[186,237],[277,218],[360,241],[443,218],[531,237]];
  return Array.from({length:8},(_,i)=>[182+i%4*119,167+Math.floor(i/4)*111]);
 }
 function finish(g){g.won=true;return 'win'}
 // Um dedo por vez. O segundo toque não repete a ação.
 function act(g,x,y,kind){
   if(g.wait||g.won)return;
   const {id,n,value:v,order}=g;
   const start=kind==='start',up=kind==='end',moving=kind==='move';
   if(start)g.drag={x,y,ox:x,oy:y,last:null,dist:0,picked:false};
   const d=g.drag;if(!d)return;
   d.x=x;d.y=y;const dist=Math.hypot(x-d.ox,y-d.oy);
   if(up)g.drag=null;
   function advance(max){g.n++;return g.n>=max?finish(g):'ok'}
   const miss=()=>{g.drag=null;return 'miss'};
   if(g.points){
     if(hit(x,y,g.points[n],76))return advance(g.points.length);
     if((start||up)&&g.points.slice(n+1).some(p=>hit(x,y,p,61)))return miss();
     return;
   }
   if(swipe.includes(id)){
     if(id==='banhoPet'&&n)return up?(hit(x,y,[587,175],99)?finish(g):miss()):null;
     const points=spots(g),was=g.marked.size;
     points.forEach((p,i)=>{if(hit(x,y,p,id==='parede'?85:70))g.marked.add(i)});
     if(g.marked.size===points.length){
       if(id==='banhoPet'){g.n=1;g.drag=null;return 'ok'}
       return finish(g);
     }
     if(g.marked.size>was)return 'mark';
     if(up&&dist<10&&!points.some(p=>hit(x,y,p,95)))return miss();
     return;
   }
   if(id==='tijolos'&&up){
     const i=bricks.findIndex(([u,w])=>Math.abs(x-u)<79&&Math.abs(y-w)<52);
     if(i<0)return dist>40?miss():null;
     if(g.marked.has(i))return;
     if(i>=3&&n<3)return miss();
     g.marked.add(i);return advance(5);
   }
   if(id==='hortinha'&&up){
     if(n===3)return hit(x,y,[358,225],135)||hit(d.ox,d.oy,[358,225],126)&&y<165?finish(g):miss();
     if(n>=2)return;
     const from=hit(d.ox,d.oy,n?[571,278]:[141,278],108);
     if(from&&(dist<35||hit(x,y,[360,296],130))){
       g.selected=-1;g.n++;return g.n===2?'wait':'ok';
     }
     return miss();
   }
   if(id==='carga'&&up){
     if(hit(x,y,[586,386],88))return n===v+2?finish(g):miss();
     if(hit(x,y,[360,386],87)||dist<35&&hit(x,y,[437,209],75)){if(n>0)g.n--;return 'mark'}
     if(hit(d.ox,d.oy,[133,386],100)){if(dist>48&&!hit(x,y,[457,170],137))return miss();if(n>=5)return miss();g.n++;return 'mark'}
     return miss();
   }
   if(id==='discos'||id==='pao'){
     if(!up)return;
     if(id==='pao'&&n===4)return hit(x,y,[358,231],190)?finish(g):miss();
     const dir=n%2?-1:1;
     if(dist>36?(x-d.ox)*dir<52:!hit(x,y,[360+dir*213,241],97))return miss();
     g.n++;if(n===2)return id==='discos'?finish(g):'wait';return 'ok';
   }
   if(id==='luz'&&up){
     if(n===0)return hit(x,y,supply(order.indexOf(1)),93)?advance(3):miss();
     if(n===1)return hit(x,y,[495,316],90)?advance(3):miss();
     return hit(x,y,supply(v),94)?finish(g):miss();
   }
   if((id==='rosquinhas'||id==='vestir'||id==='circuito')&&up){
     const k=[0,1,2].find(i=>hit(x,y,supply(i),99));
     if(k==null)return;
     const want=id==='circuito'?order[n]:id==='rosquinhas'&&n?g.next:v;
     return k===want?advance(id==='circuito'?3:id==='vestir'?1:2):miss();
   }
   if(id==='batedeira'&&n>=3){
     const angle=Math.atan2(y-238,x-359);
     if(hit(x,y,[359,238],163)){
       if(d.last!==null&&Math.hypot(y-238,x-359)>27)g.angle+=Math.abs(Math.sin(angle-d.last));
       d.last=angle;
       if(up&&dist<23)g.angle+=2.12;
       if(g.angle>=6.22)return finish(g);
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
 function resume(g){if(!g.wait||g.won)return;g.wait=false;g.n++}
 const skins=new Map();
 function draw(c,g,cover=false){
   c.save();c.scale((c.canvas?.width||720)/720,(c.canvas?.height||480)/480);
   const {id,n,marked,value:v,next,order,drag:d}=g;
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
    if(id!=='voo'&&id!=='pista')for(const x of [44,683])toy('tree1',x,192,112,201);
   }else for(let j=0;j<12;j++)box(64*j,-8,28,348,6,'#ffffff17');
   if(!g.points||id==='costura'){
     box(0,314,720,194,0,dark?'#44365b':outdoor?'#f2c383':'#d78e66');
     for(let j=0;j<4;j++)box(0,317+48*j,720,44,2,dark?'#5f4272':j%2?'#ffdb98':'#f9c98b');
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
     box(x-22*r,y-h*.78,44*r,h*.6,9,cream);shape(j,x,y-h*.49,11*r);
     box(x-26*r,y-h*.87,6*r,h*.65,4,'#fff9');
   };
   function cake(x,y,r,k){
    const h=39;
    box(x-r,y-h,r*2,h,16,'#bf724d');dot(x,y-8,r,'#bf724d',14);
    box(x-r,y-h,r*2,16,8,pal[k]);dot(x,y-h,r,pal[k],15);
    dot(x-3,y-h-2,r-6,'#fff6',12);
    for(let j=0;j<6;j++)dot(x-r*.81+j*r*.32,y-h+11+Math.sin(j*.68)*5,5,cream);
   }
   function brick(x,y,done){
    box(x-73,y-42,146,84,12,done?'#974131':'#bb976e');
    box(x-73,y-46,146,76,12,done?'#e66c41':'#ffe8bd');
    if(done){box(x-72,y-46,144,20,8,'#ff9a5a');for(let j=-1;j<=1;j++)dot(x+j*41,y-36,10,'#8d392b',6)}
    else text('+',x,y-6,40,'#ab7138');
   }
   function entry(x,y,k,done){
     const h=k?128:96,w=k?79:102;
     box(x-w/2-6,y-h/2-6,w+12,h+12,9,done?cream:'#96654a');
     box(x-w/2,y-h/2,w,h,6,done?k?'#e66172':'#6fcceb':'#6d4a49');
     if(!done){text('?',x,y,35,'#ffdeba');return}
     if(k){box(x-29,y-49,58,49,6,'#f58d8f');dot(x+23,y+13,7,gold)}
     else{line(x-47,y,x+47,y,7,cream);line(x,y-44,x,y+44,7,cream)}
   }
   function bread(x,y,r){
     dot(x,y,r,'#b86435',r*.56);dot(x,y-11,r,'#efa34c',r*.55);dot(x-12,y-r*.22,r*.84,'#ffc775',r*.38);
     for(let i=-1;i<=1;i++)line(x+r*.46*i-r*.09,y+r*.06,x+r*.46*i+r*.12,y-r*.43,r*.1,cream);
   }
   const top=id==='tijolos';
   if(['encaixe','parede'].includes(id)){
     box(108,90,505,231,7,'#996753');box(119,85,482,231,7,peach);
     if(id==='parede')spots(g).forEach(([x,y],i)=>box(x-60,y-56,120,113,5,marked.has(i)?pal[v]:'#ffefd4'));
     c.fillStyle='#a74051';c.beginPath();c.moveTo(68,111);c.lineTo(358,8);c.lineTo(652,111);c.fill();
     line(69,105,358,10,14,pink);line(358,10,653,105,14,pink);
     dot(358,68,27,cream);dot(358,68,20,aqua);
     if(id==='encaixe')slots.forEach(([x,y],j)=>entry(x,y,Number(j===1),g.placed?.has(j)));
     if(id==='parede'){
       const x=d?.x||354,y=d?.y||383;
       line(x,y,x+57,y,9,ink);line(x+57,y,x+57,y+37,9,ink);line(x+57,y+37,x,y+37,8,ink);line(x,y+37,x,y+73,15,ink);
       box(x-48,y-17,96,37,12,pal[v]);box(x-45,y-14,90,10,5,'#fff6');
     }
   }else if(top){
     box(98,302,524,30,12,'#856359');box(96,299,525,15,7,'#eac6a1');
     bricks.forEach(([x,y],i)=>brick(x,y,marked.has(i)||cover&&i<3));
     brick(d?.x||360,d?.y||405,true);
   }else if(id==='hortinha'){
     dot(358,355,181,'#8c5642',44);dot(358,344,165,'#b9754a',36);
     if(n===0)dot(360,333,39,'#5f3a3b',21);
     if(n>0&&n<=2)dot(360,322,15,'#ffd186',11);
     if(n===2||n===3||cover)image(Objetos.plant('cenoura',n===2?1:3),360,232,242,221);
     toy('regador',571,277,154);button(141,274,cream,119,127);toy('cenoura',141,258,63);
     for(const j of [-1,0,1])dot(141+j*24,309,7,'#a35d3d',11);
     if(d)toy(d.ox<290?'cenoura':'agua',d.x,d.y,80);
   }else if(id==='carga'){
     image(Familia.prop('pickup',.09),362,189,480,255);
     for(let j=0;j<n;j++)toy('presente',458+(j%3)*45,162-41*Math.floor(j/3),51);
     for(const [i,s] of ['+','−','✓'].entries()){button(...supply(i),i===2?mint:cream);if(i===2){line(543,392,565,415,15,cream);line(565,415,610,368,15,cream)}else text(s,141+219*i,395,73,ink)}
     toy('presente',94,364,61);button(114,80,cream,157,84);text(n+' / '+(v+2),114,80,42);
     if(d&&d.ox<230)toy('presente',d.x,d.y,69);
   }else if(g.points){
     if(id==='costura'){
       c.fillStyle=pal[v];c.beginPath();c.moveTo(282,40);for(const p of [[435,40],[454,174],[626,405],[94,405],[265,174]])c.lineTo(...p);c.fill();
       dot(360,42,63,'#fff2d6',35);box(251,160,220,28,11,cream);toy('flor',361,174,82);
       line(103,400,614,400,15,cream);
     }
     for(let j=1;j<4;j++){
       const p=g.points[j-1],q=g.points[j];
       if(id==='pista'){line(...p,...q,103,cream);line(...p,...q,90,'#64627a')}
       c.save();c.setLineDash?.([15,19]);line(...p,...q,id==='costura'?7:9,j<n?mint:cream);c.restore()
     }
     g.points.forEach(([x,y],i)=>{
       if(id==='pista'){line(x,y,x,y-74,6,ink);box(x,y-82,41,24,3,i<n?mint:pink)}
       dot(x,y,47,i<n?mint:i===n?gold:ink);dot(x,y,37,cream);text(i<n?'✓':i+1,x,y,41);
     });
     const [x,y]=n?g.points[n-1]:[95,id==='costura'?221:id==='voo'?116:446];
     const p=d?[d.x,d.y-35]:[x,y-(n?66:0)];
     if(id==='costura'){line(p[0],p[1],p[0]+45,p[1]-52,12,ink);dot(p[0]+45,p[1]-52,6,cream)}
     else image(Familia.prop(id==='voo'?'drone':'carro',id==='voo'?.18:2.87),...p,135,90);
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
   }else if(id==='pao'||id==='discos'){
     if(id==='pao'){
       dot(360,251,201,ink,138);dot(360,239,200,cream,136);bread(d?Math.max(285,Math.min(430,d.x)):360,240,96+n*13);
       if(n===4)text('✓',360,101,51,mint);
     }else{
       dot(360,241,186,ink);for(let i=0;i<6;i++)dot(360,241,169-i*11,i%2?'#423856':'#39334b');
       dot(360,241,82,pink);dot(360,241,17,cream);
       for(const i of [1,2,3]){const a=(d?.x||n*57)/76+i*1.64;dot(360+131*Math.cos(a),241+131*Math.sin(a),8,gold)}
       for(let j=0;j<9;j++){const h=33+26*Math.sin(j*3+n*2);box(209+j*35,448-h,23,h,7,pal[j%3])}
     }
     if(n<3)for(const i of [-1,1]){const on=i===(n%2?-1:1);dot(360+i*213,241,58,on?mint:'#ffffffac');text(i<0?'←':'→',360+i*213,239,74,on?cream:ink)}
   }else if(id==='banhoPet'){
     image(Bonecos.pet(g.pet,0),352,219,390,331);
     box(116,336,494,98,44,'#669dd2');box(92,319,537,46,23,'#c4f6fe');
     for(let j=0;j<9;j++)dot(145+j*55,321+13*Math.sin(j*8),17+j%3*7,cream);
     dirt.forEach(([x,y],i)=>{const clean=marked.has(i);for(let j=0;j<5;j++)dot(x+20*Math.sin(j*4),y+17*Math.cos(j*4),20,clean?'#eafcffee':'#926344')});
     toy('agua',587,176,109);if(d)toy('sabonete',d.x,d.y,82);
     if(g.won)for(let j=0;j<16;j++)dot(202+22*j,143+(j%4)*31,6,aqua,16);
   }else if(id==='luz'){
     box(224,105,264,103,31,gold);box(430,88,70,137,18,peach);
     if(n===0){box(277,119,144,77,22,ink);text('?',348,161,48,cream)}
     if(n===1){line(222,315,493,315,51,ink);dot(220,315,52,cream);text('★',494,315,88,gold)}
     if(n===2||g.won){dot(141+219*v,360,105,'#ffe99199');dot(490,157,38,cream)}
   }else if(id==='batedeira'){
     box(422,41,88,224,27,pink);box(208,28,318,88,32,'#db4969');
     box(212,25,306,58,27,pink);dot(468,70,24,cream);
     for(const i of [-1,1])line(340+i*31,118,340+i*31+Math.sin(g.angle)*21,218,11,ink);
     box(210,187,279,121,56,'#82b6d9');dot(350,189,139,'#416895',37);
     dot(350,189,124,n?'#ffdf9d':'#dbefff',30);
     for(let j=0;j<Math.min(3,n);j++)dot(287+j*56+Math.sin(g.angle+j)*15,183,11,cream);
     if(n>=3){text('↻',356,245,112,cream);box(191,350,340,30,15,ink);box(196,355,330*Math.min(1,g.angle/6.2),20,10,mint)}
   }else if(id==='camadas'){
     dot(360,288,200,ink,34);dot(360,276,200,cream,34);
     for(let j=0;j<(cover?3:n);j++)cake(360,268-j*56,157-j*36,2-j);
     if(!n&&!cover)text('1',360,208,60,ink);
   }else if(id==='perfumaria'){
     for(let j=0;j<3;j++){button(141+219*j,176,'#fff6',144,228);
       if(j<n)bottle(j,141+219*j,242,1.4);else text(j+1,141+219*j,172,55,ink)}
   }else if(id==='circuito'){
     box(129,79,462,172,56,'#595782');box(139,67,442,164,54,cream);
     order.forEach((j,i)=>{shape(j,222+i*139,146,38);if(i<n)text('✓',222+i*139,145,53,cream)});
   }else if(id==='vestir'){
     const shirt=(x,y,k)=>{box(x-73,y-34,146,126,27,cream);for(const i of [-1,1])dot(x+i*82,y,39,cream);dot(x,y-35,41,'#ab80d3',17);shape(k,x,y+29,32)};
     shirt(360,96,v);dot(359,251,134,'#67528344',23);
     if(g.won){box(260,197,200,79,11,pal[v]);shape(v,360,237,28)}
   }else if(id==='rosquinhas'){
     const ring=(x,a,b)=>{
       dot(x,173,117,'#b46238',97);dot(x,149,117,'#f7a55a',92);dot(x,140,110,a==null?'#ffce89':pal[a],84);
       dot(x,151,40,'#925c49',34);dot(x,156,35,'#ffded6',27);
       if(b!=null)for(let j=0;j<20;j++){
         const u=x+77*Math.sin(j*.315),z=144+57*Math.cos(j*.315);
         line(u,z,u+11,z+9,16,cream);line(u,z,u+11,z+9,11,pal[b]);
       }
     };
     ring(192,v,next);ring(528,n?v:null,n>1?next:null);text('→',360,159,68,ink);
   }
   const choice=(i,x,y)=>{
     const k=piece(g,i);
     if(id==='encaixe')entry(x,y,k,true);
     if(id==='batedeira'){
       if(k===1)toy('ovo',x,y,86);
       else if(k===0){box(x-38,y-42,76,92,9,'#e8bc82');box(x-28,y-22,56,54,13,cream);text('F',x,y+7,37)}
       else{box(x-29,y-44,58,94,14,'#91d8ff');box(x-23,y-49,46,19,5,aqua);text('L',x,y+9,40)}
     }
     if(id==='camadas')cake(x,y+27,43+17*k,k);
     if(id==='perfumaria')bottle(k,x,y+53);
     if(id==='luz'){
       if(n===0&&k===1){box(x-49,y-29,92,58,8,ink);box(x+19,y-29,28,58,6,gold);text('+',x+32,y,26);box(x+47,y-12,8,24,4,ink)}
       else toy(n===0?k===0?'bola':'livros':i===v?'ursinho':i===0?'carrinho':'robo',x,y,102);
     }
     if(id==='rosquinhas'){if(!n)dot(x,y,46,pal[i]);else for(let j=0;j<7;j++){const px=x+32*Math.cos(j),py=y+35*Math.sin(j);line(px,py,px+12,py+10,11,pal[i])}}
     if(id==='vestir'){box(x-60,y-46,120,93,21,'#e6dcff');shape(i,x,y,27)}
     if(id==='circuito')shape(i,x,y,39);
   };
   if(['encaixe','batedeira','camadas','perfumaria','luz','rosquinhas','vestir','circuito'].includes(id)&&!(id==='luz'&&n===1)&&!(id==='batedeira'&&n>=3)){
     for(let i=0;i<3;i++){
       if(marked.has(i))continue;
       const [x,y]=supply(i);button(x,y,g.selected===i?'#96eedb':cream);
       choice(i,x,y);
     }
     if(d&&g.selected>=0)choice(g.selected,d.x,d.y-33);
   }
   if(g.wait){button(360,83,cream,224,54);text('Aguarde…',360,84,30)}
   c.restore();
 }
 function cover(id){
   if(!skins.has(id)){
     const cv=document.createElement('canvas');cv.width=360;cv.height=240;
     draw(cv.getContext('2d'),create(id,()=>.51),true);
     skins.set(id,'<img class="cena18 capa21" alt="" src="'+(cv.toDataURL?.()||'')+'">');
   }
   return skins.get(id);
 }
 function install({GAMES,G15,current,body,setLine,success,retry,SFX,paused,tone}){
   for(const id of keys){
     const [name,desc]=catalog[id];G15[id]=[name.toUpperCase(),desc,5];
     GAMES[id]={name,icon:'estrela_1_acesa',rounds:1,thanks:'Que capricho!',next(){
       const turn=current(),area=body(),g=create(id);
       area.innerHTML='<button class="say" type="button" id="sayLine"></button><canvas class="touch29" width="1008" height="672"></canvas>';
       const cv=area.querySelector('.touch29'),c=cv.getContext('2d');
       cv.setAttribute('aria-label',desc);let pointer=null,frame=false;
       const active=()=>turn===current()&&cv.isConnected&&!turn.lock&&!paused();
       const hint=()=>{const msg=prompt(g);setLine(msg,msg)};
       const paint=()=>{frame=false;if(cv.isConnected&&turn===current())draw(c,g)};
       const refresh=()=>{if(!frame){frame=true;requestAnimationFrame(paint)}};
       function process(e,mode){
         if(!active()||g.wait||g.won||g.drag==null&&mode!=='start')return;
         const r=cv.getBoundingClientRect();
         const x=(e.clientX-r.left)*720/r.width,y=(e.clientY-r.top)*480/r.height;
         const result=act(g,x,y,mode);refresh();
         if(result==='chosen')return hint();
         if(result==='miss')return retry(null,prompt(g));
         if(result==='win'){g.drag=null;paint();success('Conseguiu!',cv);return}
         if(result==='wait'){
           g.wait=true;g.drag=null;hint();
           setTimeout(()=>{if(turn!==current()||!cv.isConnected)return;resume(g);paint();if(active())hint()},id==='hortinha'?4300:2600);
         }else if(result==='ok'){
           if(id==='discos'||id==='circuito')tone(330+110*g.n,.19,'triangle',.08);
           else SFX.pop();
           hint();
         }else if(result==='mark'||result==='pick')SFX.pop();
       }
       cv.onpointerdown=e=>{
         if(pointer!==null||!active()||g.wait||g.won||e.button>0)return;
         e.preventDefault();pointer=e.pointerId;cv.setPointerCapture?.(pointer);process(e,'start');
       };
       cv.onpointermove=e=>{if(e.pointerId===pointer)process(e,'move')};
       cv.onpointerup=e=>{if(e.pointerId===pointer){pointer=null;process(e,'end')}};
       cv.onlostpointercapture=cv.onpointercancel=e=>{
         if(e.pointerId!==pointer)return;
         pointer=null;g.drag=null;g.selected=-1;refresh();
       };
       paint();hint();
     }};
   }
 }
 return {create,act,draw,install,keys,cover,prompt,resume,catalog};
})();
