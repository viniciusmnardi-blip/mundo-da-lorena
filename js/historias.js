// Palcos desenhados nas coordenadas do toque. O mesmo estado alimenta a capa,
// o jogo e o áudio. Nenhuma fotografia ou textura de tela inteira é necessária.
const Historias=(()=>{
const ING={farinha:'FARINHA',ovo:'OVO',leite:'LEITE',acucar:'AÇÚCAR',agua:'ÁGUA',sal:'SAL',manteiga:'MANTEIGA',tomate:'TOMATE',queijo:'QUEIJO',chocolate:'CHOCOLATE'};
const RECIPES=[
  {id:'pao',n:'PÃO',ing:[['farinha',2],['agua',1],['sal',1]],steps:['mexer','forno'],out:'g:pao'},
  {id:'biscoito',n:'BISCOITO',ing:[['farinha',1],['manteiga',1],['acucar',1]],steps:['mexer','forma','forno'],out:'d:biscoito'},
  {id:'bolo',n:'BOLO',ing:[['farinha',1],['ovo',2],['leite',1],['acucar',1]],steps:['mexer','forno','enfeite'],out:'g:bolo'},
  {id:'cupcake',n:'CUPCAKE',ing:[['farinha',1],['ovo',1],['chocolate',1]],steps:['mexer','forno','enfeite'],out:'d:cupcake'},
  {id:'pizza',n:'PIZZA',ing:[['farinha',2],['agua',1]],steps:['mexer','pizza','forno'],out:'g:pizza'}];
 const keys='frutas estrelas correio palavras pintar formas memoria bichos mover arrumar cha cozinhar silabas contas guardar cultivar musica lavar sequencia tempo bolhas'.split(' ');
 const pink='#f15c7c',blue='#3688df',sun='#ffc144',aqua='#3abda8',grape='#845fc5',iv='#fffae6',ink='#473758';
 const colors=[pink,blue,sun,aqua,grape],names=['rosa','azul','amarelo','verde','roxo'];
 const FAMILIA52=typeof Roupas52==='undefined'?[['VINI','vini'],['RO','ro'],['LORENA','lorena'],['MAX','max']]:Roupas52.FAMILIA;
 const words=[['BO','LA','bola'],['CA','MA','cama'],['BO','LO','bolo'],['PA','TO','convidado_pato'],['LU','A','lua'],['GA','TO','convidado_gato'],['VA','SO','vaso'],['PE','RA','pera'],['MA','ÇÃ','maca'],['BU','LE','bule'],['RO','BÔ','robo'],['CA','SA','casinha'],['VE','LA','vela'],['U','VA','uva'],['O','VO','ovo'],
   ['PI','ÃO','piao'],['SO','FÁ','sofa'],['PEI','XE','peixe'],['PRA','TO','prato'],
   ['ME','SA','mesa'],['MI','LHO','milho'],['BAN','CO','banco'],['NI','NHO','ninho'],['QUEI','JO','queijo'],
   ['GO','TA','agua'],['GLO','BO','globo'],['BOI','A','boia'],['OS','SO','osso'],
   ['SOL','','sol'],['TREM','','trem'],['FLOR','','flor'],['MEL','','mel'],['SAL','','sal']];
 // Bichos do celeiro da Fazendeira e os bonecos da Lolo que vão ao chá da Mamãe Ro.
 const friends=['convidado_coelho','convidado_pato','convidado_galinha','convidado_vaca'],bonecos=['ursinho','brinquedo_boneca','convidado_coelho','convidado_gato','convidado_unicornio'];
 const meals=['cenoura','peixe','milho','capim'];
 // O closet da Boutique: roupas na arara, chapéus na caixa e sapatos na sapateira.
 const places=['arara','caixaChapeu','sapateira'],things=[['vestido','blusa','saia'],['chapéu','gorro','bone'],['sapato','bota','tenis']];
 const side=(i,k=3)=>360+(i-(k-1)/2)*Math.min(218,655/k);
 const pos=(i,k=3)=>[side(i,k),399];
 const distance=(x,y,[u,v])=>Math.hypot(u-x,v-y);
 const near=(x,y,p,r=74)=>distance(x,y,p)<r;
 // A área de toque tem o formato do cartão, inclusive nos cantos.
 const dentro=(x,y,[u,v],a,b)=>Math.abs(x-u)<=a&&Math.abs(y-v)<=b;
 const range=n=>Array.from({length:n},(_,i)=>i);
 const orch=[[113,155],[224,92],[343,162],[467,90],[583,166]],orch52=[[343,54],[597,60]];
 // A numeração revela um desenho diferente em cada nível, sem cruzar as linhas.
 const skyPictures=[
   ['BRILHANTE',[[232,92],[488,92],[610,214],[360,372],[110,214]]],
   ['LAÇO',[[110,100],[360,172],[610,100],[610,362],[360,290],[110,362]]],
   ['COROA',[[160,369],[107,117],[246,214],[360,75],[474,214],[613,117],[560,369]]],
   ['CORAÇÃO',[[360,376],[103,230],[135,85],[275,79],[360,180],[445,79],[585,85],[617,230]]],
   ['BOLO',[[110,368],[110,246],[232,246],[232,126],[360,80],[488,126],[488,246],[610,246],[610,368]]]
 ];
 // Uma tarefa por gesto, da cama ao abajur. A mesma tabela orienta o desenho e a criança.
 const tidy=[
   ['toy',2,[360,240],[613,354],'Leve o brinquedo da cama para o baú.'],
   ['pillow',1,[99,249],[360,104],'Leve o travesseiro até a cabeceira.'],
   ['quilt',1,[360,335],[360,169],'Puxe a colcha para cima.'],
   ['left',3,[159,200],[251,275],'Dobre a ponta esquerda para dentro.'],
   ['right',3,[561,200],[469,275],'Dobre a ponta direita para dentro.'],
   ['drapeL',5,[148,212],[348,212],'Puxe a cortina da esquerda até o meio.'],
   ['drapeR',5,[572,212],[372,212],'Feche o outro lado da cortina.'],
   ['light',4,[608,107],null,'Toque no abajur para apagar a luz.']
 ];
 const ribbon=[
   [[211,241],[509,241],'Puxe a fita para a direita.'],
   [[509,241],[211,241],'Puxe a fita para a esquerda.'],
   [[360,120],[360,370],'Solte a fita de cima para baixo.']
 ];
 const cup=(j,count)=>[506+(j-(count-1)/2)*128,345];
 const jug=[177,344],lever=[264,87],hive=[96,342];
 // As cartas são da perfumaria da Tia Du. Cada objeto começa com uma letra diferente.
 const alphabet=[['P','perfume'],['S','sabonete'],['T','toalha'],['F','flor'],['E','esponja'],['L','laco'],['C','creme'],['X','shampoo'],['V','vela']];
 // Peças do Papai Vini para contar.
 const pecas52=[['robo','os robôs'],['blocos','os blocos'],['controle','os controles']];
 const cardHints=['Ache dois desenhos iguais.','Qual sombra combina com a figura?','Junte o número e as bolinhas.','Encontre o desenho e sua letra inicial.','Junte o número e a quantidade de frascos.'];
 const bubbles=[[119,229],[307,110],[414,321],[594,169]];
 // Ateliê • quatro tintas puras, combinações e suas versões com branco.
 // A paleta usa a mistura tradicional de pigmentos, não a soma de luzes RGB.
 const pigments=['#e9464a','#2a78d7','#ffd339','#fffefa','#30b16a','#ff8d29','#8e58cb','#f7a167','#77d9ac','#c8a8f1'];
 const hues=['vermelha','azul','amarela','branca','verde','laranja','roxa','pêssego','verde-água','lilás'];
 const blends=[[0],[1],[2],[3],[1,2],[0,2],[0,1]];
 const petals=[[202,68],[291,134],[257,237],[147,237],[113,134]];
 const basin=[542,214];
 function arrangePaint(g,v,mix){
   const plans=[
     [[v,5]],
     [[4,5]],
     [[5,3],[6,2]],
     [[6,2],[9,3]],
     [[8,2],[7,2],[9,1]]
   ];
   g.list=mix(range(g.level>3?4:3));
   g.inks=plans[g.level-1].flatMap(([k,n])=>Array(n).fill(k));
   g.painted=[];g.pours=[];g.v=g.inks[0];g.spin=0;g.clock=0;
   g.phase='color';
 }
 // O tom claro vem depois de a criança ter produzido e visto a cor de base.
 const undercoat={7:5,8:4,9:6};
 const currentInk=g=>g.base==null?(undercoat[g.v]??g.v):g.v;
 const currentRecipe=g=>g.base==null?blends[currentInk(g)]:[g.base,3];
 function missing(g){return currentRecipe(g).filter(k=>k!==g.base&&!g.pours.includes(k))}
 function paintGuide(g){
   if(g.won)return 'Olha só a sua flor!';
   if(g.phase==='petals')return 'Passe o pincel nas pétalas marcadas.';
   if(g.phase==='stir')return 'Gire o pincel na tigela até misturar.';
   const left=missing(g);
   if(g.level===1)return 'Pegue a tinta '+hues[g.v]+'.';
   if(left.length===1&&left[0]===3)return 'Agora, um pouquinho de branco para clarear!';
   return (g.tryAgain?'Tente a tinta ':'Toque na tinta ')+hues[left[0]]+' para fazer '+hues[currentInk(g)]+'.';
 }
 function paintMove(g,x,y,kind){
   const start=kind==='start',end=kind==='end';
   g.touchTime=g.clock;
   if(start){
     g.guide=null;g.tryAgain=false;
     g.drag={ox:x,oy:y,x,y};
   }
   const d=g.drag;if(!d)return;
   const {ox,oy}=d,px=d.x,py=d.y,dx=x-px,dy=y-py;
   Object.assign(d,{x,y});if(end)g.drag=null;
   const done=r=>{g.drag=null;return r};
   const len=g.list.length,recipe=currentRecipe(g);
   if(g.phase==='color'){
     if(start){
       d.pot=g.list.findIndex((_,i)=>near(x,y,pos(i,len),Math.min(80,326/len)));
       if(d.pot<0){
         const i=g.list.indexOf(missing(g)[0]);
         g.guide=[pos(i,len),basin];return done('chosen');
       }
       return 'pick';
     }
     if(!end)return;
     const chosen=g.list[d.pot];
     if(!near(x,y,[ox,oy],48)&&!near(x,y,basin,124)){
       g.guide=[pos(g.list.indexOf(missing(g)[0]),len),basin];return 'chosen';
     }
     const left=missing(g);
     // No último passo de um tom pastel, o branco clareia a mistura.
     if(!left.includes(chosen)){
       const i=g.list.indexOf(left[0]);
       g.guide=[pos(i,len),basin];g.tryAgain=true;return 'chosen';
     }
     g.pours.push(chosen);
     if(recipe.length===1){g.phase='petals';g.selected=g.v}
     else if(!missing(g).length)g.phase='stir';
     return 'ok';
   }
   if(g.phase==='stir'){
     const r=distance(x,y,basin);
     if(r<16||r>125){d.angle=null;return}
     const a=Math.atan2(y-basin[1],x-basin[0]);
     if(d.angle!=null){
       const delta=Math.atan2(Math.sin(a-d.angle),Math.cos(a-d.angle));
       // A criança pode retomar o mesmo giro depois de levantar o dedo.
       // Um risco reto sobre a tigela não pode substituir a volta do pincel.
       if(Math.abs(delta)<2){
         d.turn=(d.turn||0)+delta;
         const peak=Math.max(d.peak||0,Math.abs(d.turn));
         g.spin+=peak-(d.peak||0);d.peak=peak;
       }
     }
     g.handle=a;d.angle=a;
     if(g.spin>=Math.PI*1.57){
       if(currentInk(g)!==g.v){
         g.base=currentInk(g);g.phase='color';g.spin=0;g.handle=null;
       }else{g.phase='petals';g.selected=g.v}
       return done('ok');
     }
     return;
   }
   const showStroke=()=>{
     const [a,b]=petals.find((p,i)=>!g.marked.has(i)&&g.inks[i]===g.v);
     g.guide=[[a-42,b+12],[a+40,b-12]];return 'chosen';
   };
   if(!d.moving&&Math.hypot(x-ox,y-oy)<19){
     if(end)return showStroke();
     // Não perca a primeira ponta do traço quando há muitas amostras curtas.
     d.x=ox;d.y=oy;return;
   }
   d.moving=true;
   const was=g.marked.size;
   for(const [i,[X,Y]] of petals.entries()){
     if(g.marked.has(i)||g.inks[i]!==g.v)continue;
     const f=Math.max(0,Math.min(1,((X-px)*dx+(Y-py)*dy)/(dx*dx+dy*dy||1)));
     if(Math.hypot(px+dx*f-X,py+dy*f-Y)>52)continue;
     g.painted[i]=g.v;g.marked.add(i);
   }
   if(g.marked.size===was)return end&&!d.painted?showStroke():undefined;
   d.painted=true;g.n=g.marked.size;
   if(g.marked.size===petals.length){g.won=true;return done('win')}
   if(g.inks[g.marked.size]!==g.v){
     g.v=g.inks[g.marked.size];g.selected=-1;g.pours=[];g.phase='color';g.handle=null;g.spin=0;g.base=null;
     return done('ok');
   }
   return 'mark';
 }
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
   ['brinquedo_boneca','BO','NE','CA'],['convidado_coelho','CO','E','LHO'],['tomate','TO','MA','TE'],['morango','MO','RAN','GO'],['banana','BA','NA','NA'],
   ['convidado_galinha','GA','LI','NHA'],['estrela','ES','TRE','LA'],['aviao','A','VI','ÃO'],['xicara','XÍ','CA','RA'],
   ['regador','RE','GA','DOR'],['tigela','TI','GE','LA'],['cadeira','CA','DEI','RA'],
   ['carrinho','CAR','RI','NHO'],['convidado_unicornio','U','NI','CÓR','NIO'],['cavalinho','CA','VA','LI','NHO'],
   ['abobora','A','BÓ','BO','RA'],['chocolate','CHO','CO','LA','TE'],['sabonete','SA','BO','NE','TE']
 ];
 const cookPos=i=>[360+(i%3-1)*211+(i>2?105:0),132+222*Math.floor(i/3)];
 // No chá, o pires, o convidado e a sua encomenda pertencem à mesma coluna.
 const teaFruit=['morango','laranja','pera'],teaSnacks=['biscoito','cupcake','pao'];
 const teaSeat=(g,k)=>[side(k,g.total),222];
 const requestBubble=(g,k)=>[side(k,g.total)+36,139];
 function teaTarget(g,x,y){
   const guests=range(g.total);
   const closest=(where,r)=>{
     let j=-1;
     for(const i of guests){
       const delta=distance(x,y,where(g,i));
       if(delta<r){j=i;r=delta}
     }
     return j;
   };
   if(g.phase==='pour'||g.phase==='snack'){
     const bubble=closest(requestBubble,52);
     if(bubble>=0)return bubble;
   }
   return closest(teaSeat,94);
 }
 const teaPot=(g,k)=>[side(k,g.flavors.length),173];
 const teaHome=(g,j=0)=>g.phase==='cups'?[360,395]:pos(j,g.phase==='pour'?g.flavors.length:3);
 const nextSeat=g=>range(g.total).find(i=>!g.marked.has(i));
 function teaSetup(g,mix){
   g.total=[2,3,3,4,5][g.level-1];g.phase='cups';g.clock=0;
   g.guests=mix(bonecos).slice(0,g.total);
   g.flavors=mix(range(3)).slice(0,g.level>=4?2:1);
   g.orders=mix(range(g.total).map(i=>i%g.flavors.length));
   g.steeped=new Set();g.filled=new Set();g.served=new Set();
   g.snacks=mix(range(g.total).map(i=>i<g.level-2?g.b[i]:-1));
 }
 function teaLine(g){
   if(g.won)return 'Chá da tarde pronto!';
   return ({cups:'Arraste a xícara até cada pratinho.',fruit:'Leve a fruta até o bule com o mesmo desenho.',
     pour:'Incline o bule sobre cada xícara.',snack:'Sirva o lanche que cada amigo pediu.',
     count:'Quantas xícaras você serviu?'})[g.phase];
 }
 function teaHint(g){
   if(g.phase==='fruit'){
     const k=g.flavors.findIndex((v,j)=>!g.steeped.has(j));
     return [teaHome(g,g.flavors[k]),teaPot(g,k)];
   }
   const j=g.phase==='snack'?g.snacks.findIndex((k,j)=>k!==-1&&!g.served.has(j)):
     g.phase==='cups'?nextSeat(g):g.orders.findIndex((k,j)=>!g.filled.has(j));
   const tool=g.phase==='cups'?0:g.phase==='snack'?g.snacks[j]:g.orders[j];
   return [teaHome(g,tool),teaSeat(g,j)];
 }
 function serveTea(g,tap,pick,guide,win,miss,d){
   if(g.phase==='count'){
     const k=pick(range(3).map(i=>pos(i)),88);
     return tap&&k>=0?g.opts[k]===g.total?win():miss():undefined;
   }
   const {phase}=g,fruit=phase==='fruit';
   const count=phase==='cups'?1:phase==='pour'?g.flavors.length:3;
   const tool=pick(range(count).map(k=>teaHome(g,k)),91,d.ox,d.oy);
   const j=fruit?pick(g.flavors.map((_,i)=>teaPot(g,i)),121):teaTarget(g,d.x,d.y);
   const hint=()=>guide(...teaHint(g));
   if(tap||tool<0||j<0)return hint();
   if(phase==='cups'){
     if(g.marked.has(j))return hint();
     g.marked.add(j);
     if(g.marked.size===g.total)g.phase=g.level===1?'pour':'fruit';
   }else if(fruit){
     if(g.steeped.has(j)||tool!==g.flavors[j])return hint();
     g.steeped.add(j);
     if(g.steeped.size===g.flavors.length)g.phase='pour';
   }else if(phase==='pour'){
     if(g.filled.has(j)||tool!==g.orders[j])return hint();
     g.filled.add(j);
     if(g.filled.size===g.total)g.phase=g.level<3?'count':'snack';
   }else{
     if(g.served.has(j)||tool!==g.snacks[j])return hint();
     g.served.add(j);
     if(g.served.size===g.level-2)g.phase='count';
   }
   g.lastSeat=j;g.n++;g.change=g.clock;
   return 'ok';
 }
 // Doses e ingredientes ficam preservados para a receita que vai para a mochila.
 // As marcas de cobertura, a posição do botão e a seta usam as mesmas coordenadas
 // para pintura e reconhecimento do gesto.
 const clockHub=[166,232],dialPoint=a=>[clockHub[0]+91*Math.sin(a),clockHub[1]-91*Math.cos(a)];
 const postBake=g=>g.rec.steps.includes('enfeite')?(g.level>=2?'cream':'enfeite'):'servir';
 function kitchenSetup(g){
   const len=g.level+2;
   g.dial=0;g.goal=[1.5,1.55,2.4,3.4,4.6][g.level-1];
   g.flourishes=new Set();
   g.cream=range(len).map(i=>[360+152*Math.cos(i*Math.PI/(len-1)),185+68*Math.sin(i*Math.PI/(len-1))]);
   g.toppings=range(len).map(i=>{
     const a=i*2*Math.PI/len-.5*Math.PI;
     return [360+160*Math.cos(a),173+93*Math.sin(a),i%2];
   });
 }
 // É possível largar o seletor a meio caminho. O trajeto nunca salta pela
 // emenda do mostrador nem se completa só com um toque no destino.
 function setTimer(g,d,x,y,start,up,guide,ended){
   const a=Math.atan2(x-clockHub[0],clockHub[1]-y);
   const here=dialPoint(g.dial),target=dialPoint(g.goal);
   if(start){
     d.caught=near(x,y,here,72);d.last=a;
     return;
   }
   if(d.caught&&distance(x,y,clockHub)>34&&distance(x,y,clockHub)<168){
     const shift=Math.atan2(Math.sin(a-d.last),Math.cos(a-d.last));
     d.last=a;
     if(Math.abs(shift)<1.68)g.dial=Math.max(0,Math.min(g.goal,g.dial+shift));
     if(g.dial>g.goal-.20){
       g.dial=g.goal;g.phase='assando';g.change=g.clock;
       return ended('wait');
     }
   }
   if(up)return guide(dialPoint(g.dial),target);
 }
 // Modelos específicos da bancada. As malhas são finitas e usam o mesmo
 // cache, luz e oclusão da vila. A inclinação gira o bule em profundidade.
 function kitchenModel(kind,key=0,tilt=0){
   return Volume.get('atelier44/'+kind+'/'+key+'/'+tilt,()=>{
     const m=Volume.mesh(0),{post,cone,rod,ball,box,group}=m;
     const white=0xfff8e0,pink=0xf56887,sun=0xffc045,blue=0x3bb3ae;
     const color=[0xe65678,0xed9235,0x4bad74][key];
     const curve=(x,r,z,thick,c)=>{
       for(let i=0;i<9;i++){
         const p=j=>[x+r*Math.cos((j/9-.5)*Math.PI),0,z+r*Math.sin((j/9-.5)*Math.PI)];
         rod(p(i),p(i+1),thick,c,7);
       }
     };
     if(kind==='pot'){
       group(0,0,7,0,()=>{
         post(0,0,-6.2,5,1.3,blue,16);
         ball(0,0,.3,8,7.4,6.3,color,16,8);
         post(0,0,5.1,5,.64,white,16);cone(0,0,5.7,5.56,2.84,1.36,color,16);
         ball(0,0,7.86,1.62,1.57,1.2,sun);
         curve(5.6,5.4,.72,1.18,white);
         rod([-5,0,-1.5],[-9.9,0,1],2.6,color,8,1.46);
         rod([-9.9,0,1],[-11.3,0,5.6],1.46,color,8,1.16);
         post(-11.3,0,5.45,1.44,.76,sun,10);post(-11.3,0,6.21,1,.2,0x603346);
         for(let i=-2;i<=2;i++)ball(i*2,5.4-.17*i*i,4,.47,.47,.47,white);
       },1,0,tilt*.21);
     }else if(kind==='cup'){
       post(0,0,0,4,1.12,sun,14);cone(0,0,1,4,6.6,6.5,white,14);
       post(0,0,7.5,6.8,.86,blue,14);post(0,0,8.31,6,.22,key<0?0xe9bfaa:color,14);
       curve(5.24,2.97,4.8,.8,blue);
       for(let i=-1;i<=1;i++)ball(i*1.6,5.56,4.83+Math.abs(i)*.45,.68,.53,.68,pink);
     }else if(kind==='saucer'){
       cone(0,0,0,6,10,1.46,0xee925d,18);post(0,0,1.46,10,.58,white,18);
       post(0,0,2.04,8.84,.2,key?blue:sun,18);post(0,0,2.24,8.32,.2,white,18);
     }else if(kind==='pizza'){
       post(0,0,0,11.4,1.7,0xe68832,20);post(0,0,1.62,10.6,.69,0xe94832,20);
       post(0,0,2.25,9.7,.35,0xffca5a,20);
       for(let i=0;i<14;i++){
         const a=i*Math.PI/7;
         ball(8*Math.cos(a),8*Math.sin(a),2.46,1.11,.8,.45,0xffea8b);
       }
     }else if(kind==='bowl'){
       post(0,0,0,6.7,.8,0xffc048,18);
       cone(0,0,.7,7,11.6,7.2,0xdd4c67,18);
       cone(0,0,5.4,10.17,10.64,.66,white,18);
       post(0,0,7.85,12.1,1.16,pink,18);
       post(0,0,9.02,10.77,.23,key?0xffd57f:0xb8484f,18);
       for(let j=-3;j<=3;j++){
         const a=j*.35;
         ball(9.04*Math.sin(a),9.04*Math.cos(a),3.61,.53,.53,.61,sun);
       }
     }else if(kind==='pao'){
       ball(0,0,5,11,7.1,5.8,0xdf8432,16,9);
       for(const j of [-1,0,1]){
         group(j*4.56,0,10.63-Math.abs(j)*.59,-.42,()=>ball(0,0,0,.94,3.32,.41,0xffdb8b));
       }
     }else if(kind==='bolo'||kind==='cupcake'){
       if(kind==='bolo'){
         for(let i=0;i<3;i++){
           post(0,0,i*2.54,11.63,1.92,i===1?0xcb455d:0xa73455,20);
           post(0,0,i*2.54+1.85,11.72,.71,0xffceb0,20);
         }
       }else{
         cone(0,0,.2,7.7,11.5,7.66,0x7991eb,18);
         for(let j=0;j<18;j++){
           const a=j*Math.PI/9,x=Math.cos(a),y=Math.sin(a);
           rod([7.7*x,7.7*y,.28],[11.52*x,11.52*y,7.8],.44,0x9bb2ff,5);
         }
       }
       post(0,0,7.52,11.97,1.6,0xffcaab,20);
       post(0,0,9,12,.78,white,20);
       for(let j=0;j<20;j++){
         const a=j*Math.PI/10,x=Math.cos(a),y=Math.sin(a);
         ball(11.55*x,11.55*y,8.65,1.13,1.13,j%2?1.3:2.11,white);
       }
     }else if(kind==='cream'){
       for(let i=0;i<4;i++){
         const x=.55*Math.sin(i*2),r=3.6-i*.67;
         ball(x,0,i*1.18,r,r,1.58,i%2?0xffcee1:0xff87aa,10);
       }
       cone(0,0,4.3,1.35,.17,1.7,0xffceda);
     }else if(kind==='oven'){
       for(const x of [-9,9])for(const y of [-5,5])box(x,y,0,4,3,2,0x4d5866,.5);
       box(0,0,1,27,16,26,0x278d92,1.7,0x5cd1c3);
       box(0,7.95,2.2,25.3,1.6,22,0x36516a,.8);
       box(0,8.87,3.24,22,.45,15.33,key?0xd36037:0x493954,.2);
       box(0,9.25,3.7,22,.55,1,0x9faac1,.22);
       box(0,8.85,19,24.5,.9,5.7,white,.34);
       for(const i of [-1,1]){
          rod([i*7,9,17],[i*7,11,17],.65,white);
          rod([i*8,9.2,21.9],[i*8,10,21.9],1.53,pink,10);
       }
       rod([-9,11,17],[9,11,17],.87,sun,9);
       for(const i of [-1,1])post(i*6,0,27,3.91,.35,0x20575d,12);
     }
     return m;
   });
 }
 // Os controles físicos usam sempre as posições da cena, inclusive nas dicas.
 const actions45=[
   [[489,335],[489,168],'Puxe o botão para cima e abra o guarda-chuva.'],
   [[496,133],[496,301],'Puxe o toldo para baixo para fazer sombra.'],
   [[155,377],[541,162],'Leve a bola de neve até o boneco.']
 ];
 const water45=[360,398],flag45=i=>[[side(i)+66,250],[side(i)+66,114]];
 const tray45=(j,len)=>[side(j,len),246];
 const fruit45=(k,count)=>360+spacing(count)*(k-(count-1)/2);
 const unit45=v=>Math.min(1,Math.max(0,v));
 function gear45(d,[a,b],r=84){
   if(!d||!near(d.ox,d.oy,a,r))return 0;
   const x=b[0]-a[0],y=b[1]-a[1];
   return unit45(((d.x-d.ox)*x+(d.y-d.oy)*y)/(x*x+y*y));
 }
 // Duas argolas de tecido por gomo. Os raios se afastam da haste
 // conforme a criança puxa o botão, sem esticar a textura pronta.
 function shelter45(kind,step=0){
   return Volume.get('abrigo45/'+kind+'/'+step,()=>{
     const m=Volume.mesh(0),{rod,box,face,ball,post,cone}=m;
     const cream=0xfff5cf,scarlet=0xf65674,gold=0xffcb48,indigo=0x39385c,sea=0x369db7;
     const q=step/8;
     if(kind==='umbrella'){
       const point=(k,w,z)=>[Math.sin(Math.PI*k/5)*w,Math.cos(Math.PI*k/5)*w,z];
       const rim=i=>point(i,4.2+14.6*q,2+10*q);
       const bend=i=>point(i,3.8+8.7*q,11+7.5*q);
       for(let i=0;i<10;i++){
         const col=i%2?gold:scarlet;
         face([[0,0,21],bend(i),bend(i+1)],col);
         face([bend(i),rim(i),rim(i+1),bend(i+1)],col);
         rod(rim(i),bend(i),.19,cream,5);rod(bend(i),[0,0,21],.19,cream,5);
         ball(...rim(i),.54,.54,.54,cream);
       }
       post(0,0,20,.66,3.5,indigo,9);
     }else if(kind==='awning'){
       // O eixo traseiro permanece preso às duas colunas em qualquer abertura.
       const low=-5+10*q;
       m.group(0,8,-17,0,()=>{
         for(let i=0;i<7;i++){
           const x=(i-3)*5.5,col=i%2?cream:sea;
           face([[x-2.75,-8,17],[x+2.75,-8,17],[x+2.75,low,15-3*q],[x-2.75,low,15-3*q]],col);
           box(x,low,13-3*q,5.48,.87,2.35,col,.21);
           ball(x,low,13-3*q,2.7,.43,1.67,col,10,5);
         }
         rod([-20,-8,17],[20,-8,17],.84,indigo,9);
       });
     }else if(kind==='water'){
       cone(0,0,0,8,11.6,6,sea,16);post(0,0,5.9,11.9,1.2,cream,16);
       post(0,0,7.16,10.9,.22,0x63d9f2,16);
       for(let i=-1;i<2;i++)ball(i*3,10.27,3.6,1,.6,1,cream);
       ball(-3.6,1,7.35,4.7,1.02,.22,0xc7fffa);
     }else{
       for(const [x,y,z,r]of (kind==='head'?[[0,0,8,8]]:[[0,0,10,11.5],[0,0,22,9]])){
         ball(x,y,z,r,r,r,0xeefbff,13,8);
       }
       if(kind==='head'){
         for(const k of [-1,1])ball(k*3,7.25,9,1,.96,1.23,indigo);
         for(let i=-2;i<=2;i++)ball(i*1.5,6.74,5.5+i*i*.43,.47,.47,.47,indigo);
         rod([0,7,7.6],[-1.7,13,9.8],1.45,0xff7921,8,.22);
         post(0,0,14,8,.98,indigo,14);post(0,0,14.5,5.7,5.8,indigo,14);
         post(0,0,15.35,5.83,1.45,scarlet,14);
       }else{
         for(const k of [-1,1]){
           rod([k*7,1,21],[k*16,2,26],.66,0x955351);
           rod([k*14,2,25],[k*14,2,28],.59,0x955351);
         }
         for(const i of [0,1,2])ball(0,[11,11,8.9][i],9+i*6,1.2,.84,1.22,indigo);
         post(0,0,26,8.4,2.9,scarlet,14);
         rod([4,5,27],[6.3,8,18],1.73,scarlet);
       }
     }
     return m;
   },4);
 }
 function create(id,random=Math.random,level=1){
   if(id==='lavar')return Cuidados.create(level);
   const pick=n=>Math.floor(random()*n);
   const mix=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=pick(i+1);[b[i],b[j]]=[b[j],b[i]]}return b};
   const v=pick(3),a=mix(range(3)),b=mix(range(3));
   const g={id,level,v,a,b,n:0,won:false,drag:null,marked:new Set(),selected:-1,wait:false,lit:-1,angle:0};
   if(['tempo','bichos','correio','sequencia','bolhas','contas'].includes(id)){
     g.clock=0;g.touchTime=0;
   }
   if(id==='frutas'){
     g.total=Math.min(5,level+1);
     g.phase='harvest';g.cups=Math.max(0,level-2);g.served=0;
     g.order=level===5?mix(range(g.cups)):range(g.cups);
     g.orchard=level===5?orch.concat(orch52):orch;
     g.other=level===5?mix(range(7)).slice(0,2):[];
   }
   if(id==='estrelas'||id==='bolhas'){
     const stars=id==='estrelas',count=level+(stars?4:3);
     g.seq=mix(range(count));
     if(stars){
       const [name,path]=skyPictures[level-1];
       const first=pick(count),step=pick(2)?1:-1;
       g.figure=name;g.points=g.seq.map(i=>path[(first+i*step+count)%count].slice());
     }else g.points=level===1?bubbles:range(count).map(i=>{
       const cols=count>8?3:Math.ceil(count/2),row=Math.floor(i/cols);
       return [side(i%cols,Math.min(count-row*cols,cols)),count>8?86+row*155:116+row*207+(i%2)*32];
     });
   }
   if(id==='mover')g.points=level===1?trail:
     [[87,375],[260,375],[440,375],[619,375],[525,232],[338,231],[154,228],[345,89],[606,112]]
       .filter((_,i)=>![5,2,6].slice(0,5-level).includes(i));
   if(id==='palavras'||id==='silabas'){
     const available=id==='silabas'?words.filter(([,q])=>q):words;
     const w=available[pick(available.length)];
     g.word=w[0]+w[1];g.icon=w[2];g.parts=id==='palavras'?[...g.word]:w.slice(0,2);
     if(level>1){
       const chunks=id==='silabas';
       if(level===2||level===3&&!chunks){
         const opts=available.filter(([p,q])=>(p+q).length===4);
         const [x,y,key]=opts[pick(opts.length)];g.parts=chunks?[x,y]:[...x,...y];g.icon=key;
       }else{
         const pool=longWords.filter(w=>chunks?w.length===(level===5?5:4):w.slice(1).join('').length===6);
         const [key,...syll]=pool[pick(pool.length)];g.icon=key;g.parts=chunks?syll:[...syll.join('')];
       }
       g.word=g.parts.join('');
       g.hide=level===5||level===3&&!chunks||level%2===0&&chunks;
     }
     if(id==='silabas'&&level>=2){
       g.phase='word';g.claps=0;
       g.choices=mix([g.parts.length,...mix([1,2,3,4,5].filter(n=>n!==g.parts.length)).slice(0,2)]);
     }
     g.tiles=mix(g.parts);if(g.tiles.join('')===g.word)g.tiles.push(g.tiles.shift());
   }
   if(id==='correio'){
     g.raise=false;g.phase='letter';
     // O Vovô Vitório entrega as cartas para a família: o nome e o rosto de cada um.
     const pool=mix(FAMILIA52.map(([nome,quem])=>[nome[0],nome.slice(1),'rosto:'+quem]));
     g.mail=pool.filter(([p],i)=>pool.findIndex(([q])=>p[0]===q[0])===i).slice(0,3);g.word=g.mail[v][0][0];
     g.letters=[v];while(g.letters.length<level)g.letters.push((g.letters.at(-1)+1+pick(2))%3);
   }
   if(id==='formas'||id==='bichos'){
     const shapes=id==='formas',max=shapes?5:4;
     const len=shapes?Math.min(5,3+Math.floor(level/2)):level>=3?4:3;
     g.list=mix(range(max)).slice(0,len);g.a=mix(range(len));
     g.ordered=shapes?level===3||level===5:level===2||level>=4;
     if(id==='bichos'){
       g.phase='meal';g.watered=new Set();
       if(level===5)g.lineup=mix(range(len));
     }
     if(shapes){
       // Quadrado e círculo são simétricos. Só giram figuras que mudam de orientação.
       if(level>=2&&!g.list.includes(2))g.list[0]=2;
       let left=Math.max(0,level-1);
       g.turns=g.a.map(j=>{
         if(!left||g.list[j]<2)return 0;
         left--;return level<=3?3:1+pick(3);
       });
     }
   }
   if(id==='pintar')arrangePaint(g,v,mix);
   if(id==='memoria'){
     // Na carta de sombra só entram figuras de contorno bem diferente.
     const set=mix(level===2?alphabet.filter(([l])=>!'STC'.includes(l)):alphabet).slice(0,level+2);
     // A pista e a resposta têm a mesma chave, mas são embaralhadas separadamente.
     g.faces=mix(set.flatMap(([letter,key],k)=>[false,true].map(other=>({key,other,letter,amount:k+1}))));
     g.cards=g.faces.map(face=>face.key);
     g.grid=memoryGrid(g.cards.length);
   }
   if(id==='arrumar'){
     g.tasks=tidy.filter(([,min])=>level>=min);
     g.toy=['brinquedo_boneca','bola','convidado_coelho','ursinho'][pick(4)];
   }
   if(id==='guardar'){
     const base=things.map(row=>row[pick(3)]);
     const extra=mix(things.flat().filter(t=>!base.includes(t)));
     g.list=mix(base.concat(extra.slice(0,level-1)));
     g.ordered=level===5;
     if(g.ordered)g.lineup=mix(range(g.list.length));
     g.ribbons=level===1?[]:level===5?[pick(2),2]:[level-2];
   }
   if(id==='cha')teaSetup(g,mix);
   if(id==='contas'){
     g.minus=level>1?pick(2):0;
     const target=level+1+pick(2);
     g.two=1+pick(Math.min(4,target-1));g.one=target-(g.minus?0:g.two);
     g.total=g.one+(g.minus?-1:1)*g.two;
   }
   if(id==='cha'||id==='contas'){
     // Do nível 3 em diante as respostas ficam vizinhas: só acerta quem conta de verdade.
     const perto=range(Math.max(6,level+3)).filter(k=>k&&k!==g.total&&(level<3||Math.abs(k-g.total)<3));
     g.opts=mix([g.total,...mix(perto).slice(0,2)]);
   }
   if(id==='cultivar')g.grow=0;
   if(id==='cozinhar'){g.clock=0;kitchenSetup(g);g.phase='escolha';g.spin=6.2+(level-1)*1.5}
   if(id==='tempo'){
     g.weather=[v];g.phase='gear';
     g.kit=level<3?range(3):mix(range(3));
     while(g.weather.length<level)g.weather.push((g.weather.at(-1)+1+pick(2))%3);
   }
   if(id==='cultivar')g.flowers=[[360,133],[206,282],[547,127],[204,76],[450,280]].slice(0,level);
   if(id==='sequencia'){
     const pattern=[[0,1],[0,1,2],[0,0,1],[0,1,2,1],[0,1,1,2]][level-1];
     g.neck=level===1?beads:range(7).map(i=>[69+97*i,104+108*Math.sin(Math.PI*i/6)]);
     // Nos níveis 4 e 5 a repetição inteira serve de pista e as lacunas
     // podem aparecer no meio e nos dois lados do fio.
     if(level>=4)g.neck=range(9).map(i=>[65+i*73.75,83+144*Math.sin(Math.PI*i/8)]);
     g.seq=g.neck.map((_,i)=>pattern[i%pattern.length]);
     g.gaps=level===4?[2,5,8]:level===5?[0,2,5,7]:range(g.neck.length-4).map(i=>4+i);
     g.placed=new Set();
   }
   if(id==='musica')g.seq=[a[0],a[1],v,...range(level-1).map(()=>pick(3))];
   return g;
 }
 function prompt(g){
   if(g.care)return Cuidados.prompt(g);
   const {id,n,v}=g;
   switch(id){
    case 'frutas':
      if(g.won)return 'Prontinho!';
      if(g.phase==='press')return 'Puxe a alavanca para baixo para fazer suco.';
      if(g.phase==='serve')return g.cups===1?'Leve a jarra até o copo.':'Leve a jarra até o copo '+(g.served+1)+'.';
      return g.other.length&&n<g.total?'Colha cinco '+['maçãs','laranjas','peras'][v]+'. Já pegou '+n+'.':n===g.total?'Toque na cesta para levar.':'Colha '+g.total+' frutas. Você já pegou '+n+'.';
    case 'estrelas':return g.won?'Você desenhou '+g.figure+'!':n?'Deslize do '+n+' até o '+(n+1)+'.':'Deslize da estrela 1 até a 2.';
    case 'bolhas':return g.won?'Todas as bolhas!':'Estoure a bolha '+(n+1)+'.';
    case 'palavras':case 'silabas':
      if(!g.won&&g.phase==='clap')return 'Toque nas sílabas, uma de cada vez.';
      if(!g.won&&g.phase==='count')return 'Quantas sílabas tem '+g.word+'?';
      return g.won?g.word+'!':g.selected>=0?'Onde vai '+g.tiles[g.selected]+'?':'Monte '+g.word+'. Procure '+g.parts.find((_,j)=>!g.done?.has(j))+'.';
    case 'correio':return g.raise?'Levante a bandeirinha da caixa de correio.':'Arraste a carta até a letra '+g.word+'.';
    case 'formas':
      if(g.turns.some((t,k)=>t&&(!g.ordered||g.a[k]===g.n)))return 'Toque para girar. Depois, arraste a peça.';
      return g.ordered?'Encaixe a forma no círculo dourado.':'Encaixe as peças no caminhão.';
    case 'pintar':return paintGuide(g);
    case 'memoria':return g.won?'Você encontrou todos os pares!':g.level>1?cardHints[g.level-1]:g.selected<0?'Vire uma carta.':'Ache o par dela.';
    case 'bichos':return g.phase==='water'?'Leve o pote de água até cada bichinho.':g.ordered?'Sirva quem tem o prato dourado.':'Leve cada comida até seu bichinho.';
    case 'guardar':if(g.ribbons.length)return ribbon[g.ribbons[0]][2];if(g.ordered)return 'Guarde primeiro o item dourado.';return 'Guarde cada coisa com as suas amigas.';
    case 'arrumar':return g.won?'O quarto está arrumado!':g.tasks[n][4];
    case 'mover':return n?'Arraste o ursinho até o '+n+'.':'Arraste o ursinho pelos números até a cama.';
    case 'cha':return teaLine(g);
    case 'contas':return n<g.two?(g.minus?'Guarde '+g.two+' na caixa.':'Junte '+pecas52[v][1]+' na mesa.'):'Quanto é '+g.one+(g.minus?' menos ':' mais ')+g.two+'?';
    case 'cultivar':if(g.home)return g.won?'Mel na colmeia!':'Leve a abelha com o néctar até a colmeia.';if(n===3&&g.level>1)return 'Visite as flores na ordem dos números.';return ['Coloque a muda no vaso.','Regue a flor.','Espere abrir…','Leve a abelha até a flor.'][n];
    case 'tempo':return g.phase==='weather'?actions45[v][2]:['Que chuva! O que vamos abrir?','Vamos proteger a cabeça do sol?','Está nevando. Que tal aquecer o pescoço?'][v];
    case 'sequencia':return 'Arraste a próxima cor até o colar.';
    case 'musica':return g.playing?'Escute e veja quais teclas acendem.':'Repita as notas ou toque no triângulo para ouvir.';
    case 'cozinhar':return ({
      tempo:'Gire o botão do forno até a estrela.',pizza:'Coloque o recheio nas marcas da pizza.',
      cream:'Passe o creme sobre as estrelinhas.',escolha:'Escolha uma receita.',ingredientes:'Coloque na tigela o que falta na receita.',mexer:'Mexa a massa em círculos.',forma:'Arraste o cortador até os círculos.',forno:'Leve a massa ao forno de brinquedo.',assando:'Espere o relógio tocar…',enfeite:'Arraste os morangos até os sinais de mais.',servir:'Toque no lanche para levar.'})[g.phase];
   }
 }
 const trail=[[100,354],[223,236],[357,316],[478,196],[606,127]];
 const stamp=[[235,250],[360,191],[485,250]];
 const berries=[[264,174],[360,139],[456,174]];
 // Sinal e encaixe consultam a mesma região, inclusive se a palavra tem
 // duas letras iguais. Um arrasto só consome a peça ao soltar.
 function destination(g,k,x,y){
   if(k<0||g.marked.has(k))return null;
   const id=g.id,count=g.tiles?.length||g.list?.length||3;
   if(g.tiles){
     const i=g.parts.findIndex((part,j)=>part===g.tiles[k]&&!g.done?.has(j)&&
       dentro(x,y,[side(j,count),240],Math.min(94,327/count),92));
     return i<0?null:[i,side(i,count),238];
   }
   if(id==='tempo'){
     // Soltar o chapéu na cabeça também conta. A zona de encaixe cobre a figura.
     return g.kit[k]===g.v&&x>=234&&x<=486&&y>=13&&y<=311?[0,360,g.v===2?188:87]:null;
   }
   const match=id==='formas'||id==='bichos';
   let i;
   if(match){
     if(g.turns?.[k])return null;
     i=g.a[k];
     if(g.ordered&&i!==(g.lineup?.[g.n]??g.n))return null;
   }else if(id==='guardar')i=things.findIndex(row=>row.includes(g.list[k]));
   else return null;
   const cols=match?count:3,u=side(i,cols),r=Math.min(107,327/cols);
   if(id==='bichos'&&dentro(x,y,[u,256],r,65))return [i,u,242];
   return dentro(x,y,[u,164],r,id==='formas'?112:134)?[i,u,165]:null;
 }
 // Soltar no meio do caminho não é erro. Só conta o que caiu em cima de um lugar errado.
 function sobreAlvo(g,x,y){
   if(g.tiles)return y>=140&&y<=332;
   if(g.id==='tempo')return x>=234&&x<=486&&y<=311;
   return y>=24&&y<=(g.id==='formas'?276:g.id==='bichos'?320:298);
 }
 function act(g,x,y,kind){
   if(g.care)return Cuidados.act(g,x,y,kind);
   if(g.wait||g.won||g.playing||g.wrong>=0)return;
   if(kind==='cancel'){g.drag=null;if(!['pintar','memoria'].includes(g.id))g.selected=-1;return}
   if(g.id==='pintar')return paintMove(g,x,y,kind);
   const {id,n,v,marked}=g,start=kind==='start',up=kind==='end';
   if(start){
     if(g.clock!=null)g.touchTime=g.clock;
     g.guide=null;g.drag={ox:x,oy:y,x,y,last:null};
   }
   const d=g.drag;if(!d)return;
   const {ox,oy}=d,dx=x-d.x,dy=y-d.y;
   const swept=(p,r)=>{
     const f=Math.max(0,Math.min(1,((p[0]-d.x)*dx+(p[1]-d.y)*dy)/(dx*dx+dy*dy||1)));
     return near(d.x+dx*f,d.y+dy*f,p,r);
   };
   const tap=near(x,y,[ox,oy],36),pick=(points,r=79,X=x,Y=y)=>{
     let best=-1;
     for(let j=0;j<points.length;j++){
       const delta=distance(X,Y,points[j]);
       if(delta<r){r=delta;best=j}
     }
     return best;
   };
   const ended=code=>{g.drag=null;return code};
   const miss=()=>{g.errors=(g.errors||0)+1;return ended('miss')};
   // Se a criança só tocou, mostramos a direção e devolvemos a peça.
   // Não consome a tentativa nem liga dois toques independentes.
   const guide=(from,to)=>{
     g.guide=[from,to];
     return ended('chosen');
   };
   const win=()=>{g.won=true;return ended('win')};
   const next=limit=>++g.n===limit?win():'ok';
   const hit=(p,r)=>near(x,y,p,r);
   const src=(p,r)=>near(ox,oy,p,r);
   const bottom=(count=3)=>range(count).map(i=>pos(i,count));
   if(id==='estrelas'||id==='mover'||id==='bolhas'){
     // Um arrasto rápido pode cruzar vários alvos entre dois eventos de toque.
     const list=g.points,r=id==='mover'?79:id==='bolhas'?(list.length>6?74:82):70-Math.max(0,g.level-2)*4;
     const i=pick(list,r);
     const index=j=>id==='mover'?j:g.seq.indexOf(j);
     if(start&&id!=='bolhas'){
       const anchor=Math.max(0,n-1),first=list[index(anchor)];
       if(!hit(first,r+10)){
         g.guide=[first,list[index(anchor+1)]];
         // Quem toca na próxima já sabe a ordem: a seta mostra que é para deslizar.
         const ordem=id==='mover'?i:g.seq[i];
         return i>=0&&ordem>n-(n?0:1)?miss():ended('chosen');
       }
       if(!n){marked.add(index(0));g.n=1;return 'ok'}
       return;
     }
     if(start&&i>=0&&g.seq[i]>n)return miss();
     if(id!=='bolhas'&&tap&&!d.tracing){
       if(up)return guide(list[index(n-1)],list[index(n)]);
       return;
     }
     d.tracing=true;
     let previous=-Infinity;
     while(g.n<list.length){
       const index=id==='mover'?g.n:g.seq.indexOf(g.n),p=list[index];
       const along=(p[0]-d.x)*dx+(p[1]-d.y)*dy;
       if(start?i!==index:along<previous||!swept(p,r))break;
       marked.add(index);g.n++;previous=along;
       if(start)break;
     }
     Object.assign(d,{x,y});if(up)g.drag=null;
     if(g.n===list.length)return win();
     if(g.n>n){g.errors=0;if(g.clock!=null)g.touchTime=g.clock;return 'ok'}
     return;
   }
   if(id==='bichos'&&g.phase==='water'){
     const j=range(g.list.length).find(i=>!g.watered.has(i)),goal=tray45(j,g.list.length);
     if(!src(water45,105))return up?guide(water45,goal):undefined;
     const count=g.watered.size;
     const nearBowls=range(g.list.length).filter(i=>{
       if(g.watered.has(i))return false;
       const bowl=tray45(i,g.list.length);
       return swept(bowl,67)||hit([bowl[0],142],77);
     });
     for(const i of nearBowls)g.watered.add(i);
     Object.assign(d,{x,y});if(up)g.drag=null;
     if(g.watered.size===g.list.length)return win();
     if(g.watered.size>count){d.poured=true;g.change=g.clock;g.poured=nearBowls.at(-1);return 'ok'}
     if(up&&!d.poured)return guide(water45,goal);
     return;
   }
   if(id==='cultivar'&&n===1){
     const can=[585,289],vaso=[360,215];
     if(start){
       d.agua=near(x,y,can,100);
       return d.agua?'pick':dentro(x,y,vaso,125,215)?guide(can,vaso):undefined;
     }
     if(d.agua&&regando(g,x,y)){
       // A água conta pelo tempo e também pelo balanço do regador.
       g.grow=Math.min(1,g.grow+Math.min(110,Math.hypot(dx,dy))/640);d.regou=true;
     }
     Object.assign(d,{x,y});if(up)g.drag=null;
     if(g.grow>=1){g.n=3;return ended('ok')}
     return up&&!d.regou?guide(can,vaso):undefined;
   }
   if(id==='cha'&&g.phase==='pour'&&!up){
     const lugar=teaTarget(g,x,y),bule=pick(range(g.flavors.length).map(k=>teaHome(g,k)),91,ox,oy);
     const certo=lugar>=0&&bule>=0&&!g.filled.has(lugar)&&g.orders[lugar]===bule?lugar:-1;
     if(d.sobre!==certo){d.sobre=certo;d.desde=g.clock}
   }
   if(id==='musica'){
     // A tecla responde no toque, como num piano. Não espera o dedo levantar.
     if(!start)return;
     if(hit([360,91],74)){g.n=0;return ended('listen')}
     const k=range(3).find(i=>dentro(x,y,[156+204*i,296],101,140));if(k==null)return ended();
     g.lit=k;
     if(g.seq[n]!==k)return miss();
     g.drag=null;return next(g.seq.length);
   }
   if(id==='memoria'){
     if(!start)return;
     const j=g.grid.points.findIndex(p=>dentro(x,y,p,97*g.grid.scale,101*g.grid.scale));
     g.drag=null;if(j<0||j===g.selected||marked.has(j))return;
     g.flip=j;
     if(g.selected<0){g.selected=j;return 'ok'}
     if(g.cards[j]!==g.cards[g.selected]){g.wrong=j;return miss()}
     marked.add(j);marked.add(g.selected);g.selected=-1;return next(g.cards.length/2);
   }
   if(id==='cozinhar'&&g.phase==='tempo'){
     const code=setTimer(g,d,x,y,start,up,guide,ended);
     Object.assign(d,{x,y});if(up)g.drag=null;
     return code;
   }
   if(id==='cozinhar'&&g.phase==='cream'){
     // Mesmo se o aparelho entregar poucos eventos por segundo, o creme
     // cobre cada estrela por onde a ponta da bisnaga passou.
     const count=g.flourishes.size;
     if(src([360,401],95)&&!start)g.cream.forEach((p,i)=>{
       if(swept(p,42))g.flourishes.add(i);
     });
     Object.assign(d,{x,y});
     if(g.flourishes.size===g.cream.length){g.phase='enfeite';return ended('ok')}
     if(up){
       if(tap||!d.applied&&g.flourishes.size===count)
         return guide([360,401],g.cream.find((_,i)=>!g.flourishes.has(i)));
       g.drag=null;
     }
     if(g.flourishes.size>count){d.applied=true;return 'ok'}
     return;
   }
   Object.assign(d,{x,y});if(up)g.drag=null;
   if(id==='cozinhar'&&g.phase==='mexer'){
     // Aceita giros curtos em várias passadas. Cruzar em linha reta o
     // centro da tigela ou bater repetidamente na colher não mexe a massa.
     const radius=Math.hypot(x-360,y-228);
     if(radius<22||radius>182){d.last=null;return}
     const a=Math.atan2(y-228,x-360);
     if(d.last!=null){
       const delta=Math.atan2(Math.sin(a-d.last),Math.cos(a-d.last));
       if(Math.abs(delta)<2.3){
         d.turn=(d.turn||0)+delta;
         const span=Math.max(d.span||0,Math.abs(d.turn));
         g.angle+=span-(d.span||0);d.span=span;
       }
     }
     g.spoon=a;d.last=a;
     if(g.angle>=g.spin){g.phase=g.rec.steps[1];return ended('ok')}
     return;
   }
   if(id==='tempo'&&g.phase==='weather'){
     if(!up)return;
     const [from,to]=actions45[v];
     if(!src(from,84)||!hit(to,90)||tap||!v&&oy-y<95||v===1&&y-oy<95)return guide(from,to);
     if(++g.n===g.level)return win();
     g.phase='gear';g.v=g.weather[g.n];g.change=g.clock;g.touchTime=g.clock;
     if(g.level>=4)g.kit.push(g.kit.shift());
     return 'ok';
   }
   if(id==='arrumar'){
     if(!up)return;
     const [job,,from,to]=g.tasks[n];
     if(!to){
       if(!tap||!src(from,84))return guide([from[0],from[1]+100],from);
     }else{
       const tuck=job==='left'||job==='right';
       const short=Math.hypot(x-ox,y-oy)<(tuck?55:78);
       if(short||!src(from,tuck?70:88)||!hit(to,tuck?79:101))return guide(from,to);
     }
     g.marked.add(job);return next(g.tasks.length);
   }
   if(id==='guardar'&&g.ribbons.length){
     if(!up)return;
     const [from,to]=ribbon[g.ribbons[0]];
     if(!src(from,84)||!hit(to,88))return guide(from,to);
     g.ribbons.shift();return 'ok';
   }
   if(id==='silabas'&&(g.phase==='clap'||g.phase==='count')){
     if(!up)return;
     const l=g.parts.length;
     if(g.phase==='clap'){
       const k=pick(range(l).map(i=>[side(i,l),236]),Math.min(91,322/l));
       if(k!==g.claps||!tap)return guide([side(g.claps,l),337],[side(g.claps,l),284]);
       if(++g.claps===l)g.phase='count';
       return 'ok';
     }
     const opt=pick(bottom(),87);
     if(opt<0||!tap)return;
     if(g.choices[opt]===l)return win();
     // Conta outra vez batendo nas sílabas, agora sabendo que o número não era aquele.
     g.claps=0;g.phase='clap';return miss();
   }
   // A origem precisa ser uma peça livre, no início do mesmo gesto.
   if(['bichos','guardar','palavras','silabas','formas','tempo'].includes(id)){
     const count=g.tiles?.length||g.list?.length||3;
     let i=range(count).findIndex(j=>dentro(x,y,pos(j,count),Math.min(94,327/count),76));
     if(start&&id==='formas'){
       const badge=g.turns.findIndex((t,j)=>t&&near(x,y,[side(j,count)+Math.min(55,230/count),354],27));
       if(badge>=0)i=badge;
     }
     if(start){
       g.selected=-1;if(i<0||marked.has(i))return ended();
       if(g.ordered&&id==='guardar'&&i!==g.lineup[n])return miss();
       g.selected=i;return 'pick'}
     if(!up)return;
     const k=g.selected;if(k<0)return;
     if(id==='formas'&&g.turns[k]){
       g.selected=-1;
       if(tap){
         g.turns[k]=(g.turns[k]+1)%4;g.rotated=k;
         return 'ok';
       }
       // Soltar uma peça deitada apenas convida a girá-la. Não perde um acerto.
       const [a,b]=pos(k,count);return guide([a-35,b-92],[a+35,b-92]);
     }
     if(tap){g.selected=-1;return guide([ox,oy],[ox,oy-111])}
     const goal=destination(g,k,x,y);
     if(!goal){
       if(sobreAlvo(g,x,y))return miss();
       g.selected=-1;const [a,b]=pos(k,count);return guide([a,b],[a,b-111]);
     }
     if(id==='tempo'){
       g.selected=-1;
       if(g.level===1){g.n++;return win()}
       g.phase='weather';g.change=g.clock;return ended('ok');
     }
     g.landing=goal[0];(g.done??=new Set()).add(g.landing);
     g.errors=0;
     marked.add(k);g.selected=-1;
     if(id==='bichos'&&g.level>=3&&marked.size===count){
       g.n++;g.phase='water';g.change=g.clock;return 'ok';
     }
     if(g.phase==='word'&&marked.size===count){g.n++;g.phase='clap';return 'ok'}
     return next(count);
   }
   if(!up)return;
   const i=pick(bottom(),94);
   switch(id){
     case 'frutas':{
       if(g.phase==='press'){
         if(!src(lever,92)||y-oy<100||Math.abs(x-ox)>121)return guide(lever,[264,240]);
         if(!g.cups)return win();
         g.phase='serve';return 'ok';
       }
       if(g.phase==='serve'){
         const target=cup(g.order[g.served],g.cups);
         if(tap||!src(jug,105)||!hit(target,g.cups===1?114:79))return guide(jug,target);
         if(++g.served===g.cups)return win();
         return 'ok';
       }
       const j=pick(g.orchard,64,ox,oy);
       if(tap&&hit([360,386],110)&&j<0){
         if(n!==g.total)return miss();
         if(g.level===1)return win();
         g.phase='press';return 'ok';
       }
       if(j<0||marked.has(j))return;
       if(n===g.total)return guide([360,247],[360,353]);
       if(tap)return guide(g.orchard[j],[360,360]);
       if(!hit([360,366],125)){const b=g.other.includes(j)?g.orchard.findIndex((_,i)=>!marked.has(i)&&!g.other.includes(i)):j;return guide(g.orchard[b],[360,360])}
       if(g.other.includes(j))return miss();
       marked.add(j);g.n++;return 'ok';
     }
     case 'correio':
       if(g.raise){
         const [from,to]=flag45(v);
         if(!src(from,77)||!hit(to,85)||oy-y<80)return guide(from,to);
         g.raise=false;g.phase='letter';
       }else{
         if(tap||!src([360,391],104))return guide([360,391],[360,278]);
         if(!dentro(x,y,[side(v),160],105,150))return y>310?guide([360,391],[360,278]):miss();
         if(g.level>=2){g.raise=true;g.phase='raise';g.change=g.clock;return 'ok'}
       }
       g.errors=0;
       if(++g.n===g.level)return win();
       g.v=g.letters[g.n];g.word=g.mail[g.v][0][0];g.selected=-1;return 'ok';
     case 'cha':return serveTea(g,tap,pick,guide,win,miss,d);
     case 'contas':{
       if(n===g.two)return !tap||i<0||!src(pos(i),94)?undefined:g.opts[i]===g.total?win():miss();
       if(g.minus){
         const taken=pick(range(g.one-n).map(k=>[fruit45(k,g.one-n),207]),65,ox,oy);
         if(tap&&taken>=0)return guide([ox,oy],[360,380]);
         if(taken<0)return;
         if(!hit([360,397],119))return guide([fruit45(taken,g.one-n),207],[360,380]);
         g.taken=taken;
         g.n++;return 'ok';
       }
       const j=pick(range(g.two).map(k=>[side(k,g.two),394]),89,ox,oy);
       if(tap&&j>=0)return guide([ox,oy],[360,217]);
       if(j<0||marked.has(j))return;
       if(x<50||x>670||y<110||y>318)return guide([side(j,g.two),394],[360,217]);
       marked.add(j);g.n++;return 'ok';
     }
     case 'cultivar':{
       if(n===3){
         const index=marked.size;
         const bee=index?g.flowers[index-1]:[99,161],goal=g.flowers[index];
         if(g.home){
           if(tap||!src(bee,90)||!hit(hive,92))return guide(bee,hive);
           return win();
         }
         if(tap)return guide(bee,goal);
         if(!src(bee,90)||!hit(goal,86))
           return g.flowers.some((p,i)=>i>index&&hit(p,62))?miss():guide(bee,goal);
         marked.add(index);
         if(marked.size<g.flowers.length)return 'ok';
         if(g.level>=3){g.home=true;return 'ok'}
         return win();
       }
       const source=[134,332];
       if(tap||!src(source,100)||!hit([360,261],132))return guide(source,[360,261]);
       g.n++;return 'ok';
     }
     case 'sequencia':
       {
         const k=pick(bottom(),93,ox,oy),hole=g.gaps[n],goal=g.neck[hole];
         if(k<0)return;
         if(tap||!hit(goal,g.level>=4?65:81))return guide(pos(k),goal);
         if(k!==g.a[g.seq[hole]])return miss();
         g.placed.add(hole);return next(g.gaps.length);
       }
     case 'cozinhar':{
       if(g.phase==='escolha'){
         const j=range(5).findIndex(k=>dentro(x,y,cookPos(k),102,108));if(j<0)return;
         const base=RECIPES[j];
         g.rec={...base,ing:base.ing.map(([key,q],i)=>[key,q+(i<g.level-1?1:0)])};
         g.phase='ingredientes';g.amount=g.rec.ing.map(()=>0);return 'ok';
       }
       if(g.phase==='ingredientes'){
         const j=pick(bottom(g.amount.length),81,ox,oy);
         if(tap&&j>=0)return guide([ox,oy],[360,206]);
         if(j<0||g.amount[j]>=g.rec.ing[j][1]||!hit([360,207],139)){
           const next=g.amount.findIndex((q,k)=>q<g.rec.ing[k][1]);
           return guide(pos(next,g.amount.length),[360,206]);
         }
         g.amount[j]++;if(g.amount.every((q,i)=>q===g.rec.ing[i][1]))g.phase='mexer';
         return 'ok';
       }
       if(g.phase==='pizza'){
         const j=pick(g.toppings,66),tool=pick(bottom(2),91,ox,oy);
         if(tap||j<0||marked.has(j)||tool!==g.toppings[j][2]){
           const p=g.toppings.find(([,,k],i)=>!marked.has(i)&&k===tool)||
             g.toppings.find((_,i)=>!marked.has(i));
           return guide(pos(p[2],2),p);
         }
         marked.add(j);
         if(marked.size===g.toppings.length){marked.clear();g.phase='forno'}
         return 'ok';
       }
       if(g.phase==='forma'||g.phase==='enfeite'){
         const row=g.phase==='forma'?stamp:berries,j=pick(row,66);
         if(tap)return guide([360,411],row.find((_,i)=>!marked.has(i)));
         if(j<0||marked.has(j)||!src([360,411],87))return guide([360,411],row.find((_,i)=>!marked.has(i)));marked.add(j);
         if(marked.size===3){marked.clear();g.phase=g.phase==='forma'?'forno':'servir'}
         return 'ok';
       }
       if(g.phase==='forno'){
         if(tap)return guide([145,262],[504,343]);
         if(!hit([504,298],154)||!src([145,262],122))return guide([145,262],[504,343]);
         if(g.level>=2){g.phase='tempo';return 'ok'}
         g.phase='assando';return 'wait';
       }
       if(g.phase==='servir')return hit([360,225],218)||hit([360,419],77)?win():miss();
     }
   }
 }
 // O jato do regador cai onde está o dedo.
 const regando=(g,x,y)=>x>=225&&x<=505&&y>=70&&y<=335;
 // O que acontece enquanto a criança segura: a planta bebe água e a xícara enche.
 // Devolve true quando a etapa termina sem ela precisar tirar o dedo.
 function passo(g,dt){
   const d=g.drag;if(!d||g.won||g.wait)return false;
   if(g.id==='cultivar'&&g.n===1&&d.agua&&regando(g,d.x,d.y)){
     g.grow=Math.min(1,g.grow+dt*.62);d.regou=true;
     if(g.grow<1)return false;
     g.n=3;g.drag=null;return true;
   }
   if(g.id==='cha'&&g.phase==='pour'&&d.sobre>=0&&g.clock-d.desde>.8){
     g.filled.add(d.sobre);g.lastSeat=d.sobre;g.n++;g.change=g.clock;d.sobre=-1;
     if(g.filled.size===g.total){g.phase=g.level<3?'count':'snack';g.drag=null}
     return true;
   }
   return false;
 }
 // Depois do erro: onde está a peça pedida e onde é o lugar dela.
 function certo(g,sel){
   const {id}=g,len=g.tiles?.length||g.list?.length||3;
   if(id==='memoria'||g.care||g.won)return null;
   if(sel>=0&&!g.ordered){
     if(g.tiles&&!['clap','count'].includes(g.phase))return g.parts.flatMap((p,j)=>p===g.tiles[sel]&&!g.done?.has(j)?[[side(j,len),236]]:[]);
     if(id==='formas')return [[side(g.a[sel],len),162]];
     if(id==='bichos')return [[side(g.a[sel],len),226]];
     if(id==='guardar')return [[side(things.findIndex(l=>l.includes(g.list[sel]))),160]];
   }
   if(id==='frutas'&&g.phase==='harvest')return g.n===g.total?[[360,372]]:g.orchard.filter((_,j)=>!g.marked.has(j)&&!g.other.includes(j));
   if(id==='correio'&&!g.raise)return [[360,391],[side(g.v),69]];
   if(id==='musica')return [[156+204*g.seq[g.n],332]];
   const p=gesto(g);
   return p?.length&&p.length<6?(p.length>1?[p[0],p.at(-1)]:[p[0]]):null;
 }
 // A peça solta fora do lugar volta deslizando para casa, sem sumir da mão.
 function devolve(g,d,sel){
   if(!d||g.won||Math.hypot(d.x-d.ox,d.y-d.oy)<26)return false;
   switch(g.id){
     case 'estrelas':case 'mover':case 'bolhas':case 'musica':case 'memoria':case 'lavar':return false;
     case 'pintar':return g.phase==='color'&&d.pot>=0;
     case 'cozinhar':return ['ingredientes','pizza','forma','forno','enfeite'].includes(g.phase);
     case 'cha':return g.phase!=='count';
     case 'contas':return g.n<g.two;
     case 'palavras':case 'silabas':case 'formas':return sel>=0;
     case 'bichos':return g.phase==='water'||sel>=0;
     case 'guardar':return !!g.ribbons.length||sel>=0;
     case 'tempo':return g.phase==='weather'||sel>=0;
   }
   return true;
 }
 // O que dizer em voz alta a cada acerto: a letra, a sílaba, a palavra ou a contagem.
 function voz(g,antes,fase){
   const {id,n}=g;
   if(id==='palavras'||id==='silabas'){
     if(fase==='clap')return g.parts[(g.phase==='count'?g.parts.length:g.claps)-1];
     return g.won?g.word:n>antes?g.parts[g.landing]:null;
   }
   if(n<=antes)return null;
   if(id==='bolhas'||id==='estrelas')return String(n);
   if(id==='mover')return n>1?String(n-1):null;
   if(id==='contas')return antes<g.two?String(g.minus?n:g.one+n):null;
   if(id==='frutas'&&fase==='harvest')return String(n);
   return null;
 }
 function anima(ms,fn,pinta){
   let t0;
   requestAnimationFrame(function um(t){
     t0??=t;const u=Math.min(1,(t-t0)/ms);
     if(fn(u)===false)return;
     pinta();if(u<1)requestAnimationFrame(um);
   });
 }
 // Reações em volta de cada gesto: a peça volta, o certo aparece e quem convida responde.
 function reacao(g,{result,mode,origin,sel,before,phase,paint,hint}){
   if(mode==='start'){g.volta52=null;g.certo52=null}
   const bom=result==='ok'||result==='win'||result==='wait';
   if(mode==='end'&&!bom&&devolve(g,origin,sel)){
     const {x,y}=origin,d={...origin};
     // Os cartões voltam para o meio da própria moldura.
     const len=g.tiles?.length||g.list?.length||3,casa=sel>=0&&['palavras','silabas','formas','bichos','guardar','tempo'].includes(g.id)?[pos(sel,len)[0],433]:[d.ox,d.oy+18];
     const v=g.volta52={d,sel};
     anima(280,u=>{
       if(g.volta52!==v||g.drag)return false;
       const k=(1-u)**3;d.x=casa[0]+(x-casa[0])*k;d.y=casa[1]+(y-casa[1])*k;
       if(u===1)g.volta52=null;
     },paint);
   }
   if(bom){
     g.tropecos=0;
     const texto=voz(g,before,phase);
     if(texto&&typeof say==='function')say(texto,true,null,true);
   }
   if(result==='win'){
     // Festa curta: cada personagem ou peça dá um pulinho, um depois do outro.
     g.festa=0;anima(1150,u=>{g.festa=u},paint);
   }
   if(result==='miss'){
     g.tropecos=(g.tropecos||0)+1;
     // Nos dois últimos níveis, a primeira tentativa errada ainda deixa pensar sozinha.
     const pts=g.level<4||g.tropecos>1?certo(g,sel):null;
     if(pts?.length){
       const v=g.certo52={pts,u:0};
       anima(1700,u=>{if(g.certo52!==v)return false;v.u=u;if(u===1)g.certo52=null},paint);
     }
     if(g.phase==='clap')hint?.();
   }
   if(bom||result==='miss'){
     const q=typeof document==='undefined'?null:document.querySelector?.('#quem48');
     q?.animate?.(bom?[{transform:'none'},{transform:'translateY(-11px) scale(1.09)'},{transform:'none'}]:
       [{transform:'none'},{transform:'rotate(-9deg)'},{transform:'rotate(8deg)'},{transform:'rotate(-4deg)'},{transform:'none'}],
       {duration:bom?360:520,easing:'ease-in-out'});
   }
 }
 function draw(c,g,cover){
   if(g.care)return Cuidados.draw(c,g,cover);
   if(cover&&g.id==='cozinhar'&&g.level>1&&!g.rec){
     const phase=['','','tempo','pizza','forma','cream'][g.level];
     g={...g,phase,rec:RECIPES[[0,0,0,4,1,2][g.level]]};
   }
   if(cover&&g.id==='cha'&&g.level>1){
     const phase=['','','fruit','pour','snack','pour'][g.level];
     g={...g,phase,marked:new Set(range(g.total)),filled:new Set(range(phase==='snack'?g.total:1))};
   }
   const {dot,box,line,path,text,star}=Pilotos.paint(c),{id,n,v,marked}=g;
   // Durante a volta, a peça é desenhada como se ainda estivesse na mão.
   const viva=!!g.drag,d=g.drag||g.volta52?.d,s=viva||!g.volta52?g.selected:g.volta52.sel;
   const fx=g.fx,t=fx?.u??1,jump=Math.sin(Math.PI*t),u=1-(1-t)**2;
   const last=fx?.add?fx.index:-1,slot=fx?.add?fx.slot:-1;
   const fly=(from,to)=>from+(to-from)*u;
   const toy=(key,x,y,w,h=w)=>Objetos.fit(c,Roupas52.modelo(key)||Objetos.model(key,.13),x,y,w,h);
   const shadow=(x,y,w)=>dot(x,y,w,'#51284938',w*.18);
   // Mudinha com torrão, tufo de capim e cachecol: silhuetas que se reconhecem na hora.
   function muda52(x,y,w){
     c.save();c.translate(x,y);c.scale(w/100,w/100);
     dot(0,33,26,'#6f3d2a',17);dot(0,30,25,'#99593a',15);dot(-9,25,7,'#b57250',4);
     line(0,30,0,-16,9,'#2c9067');
     for(const k of [-1,1]){c.save();c.translate(k*21,-15);c.rotate(k*-.5);dot(0,2,26,'#2f9d58',14);dot(0,0,25,'#5fcb73',12);line(-14,0,14,0,3,'#2f9d58');c.restore()}
     dot(0,-29,11,sun,13);dot(-3,-33,4,'#fff0a5');c.restore();
   }
   function capim52(x,y,w){
     c.save();c.translate(x,y);c.scale(w/100,w/100);
     for(const [a,b,h,col] of [[-20,-43,-22,'#2f9d58'],[20,43,-22,'#2f9d58'],[-11,-22,-40,'#46b963'],[11,24,-38,'#46b963'],[0,1,-50,'#73d169']])
       path([[a*.55-8,42],[b,h],[a*.55+8,42]],col);
     box(-19,16,38,14,6,pink);dot(0,23,8,sun);c.restore();
   }
   function cachecol52(x,y,w){
     c.save();c.translate(x,y);c.scale(w/100,w/100);c.lineCap='round';
     for(const [X,Y] of [[29,40],[5,45]]){
       line(13,-3,X,Y,22,'#c43f6d');line(13,-5,X,Y-3,18,'#f7618e');
       for(const q of [.45,.75])line(13+(X-13)*q-8,-5+(Y+3)*q+1,13+(X-13)*q+8,-5+(Y+3)*q-1,5,iv);
       for(const j of [-6,0,6])line(X+j,Y+8,X+j,Y+14,3,'#c43f6d');
     }
     c.beginPath();c.ellipse(0,-19,33,16,0,0,Math.PI*2);c.lineWidth=23;c.strokeStyle='#c43f6d';c.stroke();
     c.beginPath();c.ellipse(0,-21,33,16,0,0,Math.PI*2);c.lineWidth=18;c.strokeStyle='#f7618e';c.stroke();
     for(const a of [.12,2.35,3.02])line(27*Math.cos(a),-21+11*Math.sin(a),39*Math.cos(a),-21+21*Math.sin(a),5,iv);
     dot(14,-3,13,'#e04b7c');c.restore();
   }
   const pulo=(i=0,h=17)=>{
     if(!g.festa||g.festa>=1)return 0;
     const q=g.festa*3-i*.17;return q<=0||q>=2?0:-h*Math.abs(Math.sin(q*Math.PI))*(q>1?.5:1);
   };
   function girassol52(x,y,r){
     for(const [k,q,col] of [[0,.86,'#f2a02c'],[.26,.72,sun]])for(let i=0;i<12;i++){
       const a=k+i*Math.PI/6;c.save();c.translate(x+Math.cos(a)*r*q*.8,y+Math.sin(a)*r*q*.8);c.rotate(a);dot(0,0,r*.36,col,r*.17);c.restore();
     }
     dot(x,y,r*.44,'#8a5030');dot(x,y,r*.35,'#a8683c');
     for(let i=0;i<9;i++)dot(x+r*.24*Math.cos(i*.7),y+r*.24*Math.sin(i*.7),r*.035,'#6d3b20');
   }
   const comida=(key,x,y,w)=>key==='capim'?capim52(x,y,w):toy(key,x,y,w);
   function obj(kind,key,x,y,w,h=w,tilt=0){
     Objetos.fit(c,kitchenModel(kind,key,tilt),x,y,w,h);
   }
   // Seta animada entre origem e alvo. Some assim que começa o gesto.
   function gesture([x,y],[X,Y]){
     if(d||g.guide||g.won)return;
     const a=Math.atan2(Y-y,X-x),len=Math.hypot(X-x,Y-y);
     const delta=Math.min(len*.35,74),p=(g.clock*.76)%1;
     const tip=delta+(len-2*delta)*(.16+.74*p);
     c.save();c.translate(x,y);c.rotate(a);
     for(let k=delta;k<tip-15;k+=17){dot(k,0,6,ink);dot(k,0,3,iv)}
     const arrow=[[tip-11,-11],[tip,0],[tip-11,11]];
     path(arrow,ink,13);path(arrow,sun,7);
     c.restore();
   }
   function target45(x,y,r,done=false){
     const pulse=1+Math.sin((g.clock||0)*4.3)*.055;
     c.save();c.strokeStyle=done?'#1ab58b':'#ffcb36';c.lineWidth=7;
     c.setLineDash([9,10]);c.beginPath();c.arc(x,y,r*pulse,0,Math.PI*2);c.stroke();c.restore();
   }
   function slide45(points,moved,handled=false){
     const [from,to]=points,[x,y]=from,[X,Y]=to;
     const a=x+(X-x)*moved,b=y+(Y-y)*moved;
     line(x,y,X,Y,21,'#423753');
     line(x,y,X,Y,13,'#fffbeb');
     if(moved)line(x,y,a,b,12,aqua);
     dot(X,Y,34,ink);dot(X,Y,29,iv);star(X,Y,24,sun);
     if(!handled)gesture(from,to);
     dot(a,b+5,44,'#69385188');dot(a,b,44,ink);dot(a,b,39,iv);dot(a,b,32,moved>.64?aqua:pink);
     c.save();c.translate(a,b);c.rotate(Math.atan2(Y-y,X-x));line(-15,0,14,0,7,iv);path([[3,-14],[16,0],[3,14]],iv,7);c.restore();
   }
   function prop45(kind,x,y,w,h,step=0){
     Objetos.fit(c,shelter45(kind,Math.round(step*8)),x,y,w,h);
   }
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
   function reef(){
     back('#54d9eb','#1857a0');
     for(let i=0;i<4;i++)path([[i*221,0],[i*221+75,0],[i*221,430],[i*221-194,430]],'#f6ffff22');
     for(let i=0;i<29;i++)dot(i*237%719,i*103%480,4+i%6,'#ffffff5e');
     for(let i=0;i<8;i++)dot(i*110,478,85,'#247c92',57+i%3*15);
     for(const x of [41,666])for(let k=-1;k<=1;k++){
       const y=355+48*Math.abs(k);
       line(x,476,x+29*k,y,17,'#49bbac');
       for(const a of [-1,1])dot(x+20*k+a*14,y+31,16,'#66dbb7',9);
     }
     dot(348,512,556,'#ffc16b',69);dot(356,503,574,'#ffda8c',53);
     for(let j=0;j<23;j++)dot(j*117%719,461+j*37%20,4,'#eab072',2);
   }
   function fish(x,y,i){
     const col=[sun,'#f77e62','#ffa145'][i];
     path([[x-16,y],[x-43,y-15],[x-43,y+15]],col);
     dot(x,y,29,col,18);dot(x-9,y+5,11,'#ffce8c',6);
     dot(x+12,y-3,7,iv);dot(x+14,y-3,4,ink);
     dot(x+36,y-10,4,'#ffffff99');
   }
   function sparkle(x,y,r){
     if(jump<.05)return;
     for(let i=0;i<8;i++){
       const a=i*Math.PI/4+t*.36;
       star(x+r*u*Math.sin(a),y+r*u*Math.cos(a),jump*(i%2?8:12),i%2?iv:sun);
     }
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
     if(id==='estrelas'){
       dot(33,37,23,'#ffe68b');dot(43,27,22,'#322c62');
     }else{dot(60,64,37,'#ffe68b');dot(74,50,34,'#342e66')}
   }
   function token(x,y,w,h,col=iv){
     box(x-w/2,y-h/2+8,w,h,Math.min(22,h*.33),'#5a315e58');
     box(x-w/2,y-h/2,w,h,Math.min(22,h*.33),col);
   }
   function flag(x,y,t,col=ink){
     const w=String(t).length*17+39;
     token(x,y,w,45,col);text(t,x,y+1,26,iv);
   }
   function mark(x,y){
     dot(x,y,22,'#1ca082');
     line(x-11,y,x-3,y+8,5,iv);line(x-3,y+8,x+11,y-8,5,iv);
   }
   function glowing(x,y,r){dot(x,y,r+7,'#ffdc56');dot(x,y,r,iv)}
   function choices(len,drawItem){
     for(let i=0;i<len;i++){
       const [x,y]=pos(i,len);
       if(marked.has(i))continue;
       token(x,y,Math.min(174,614/len),123,i===s||g.ordered&&id==='guardar'&&i===g.lineup[n]?'#ffcf56':iv);
       if(!d||i!==s)drawItem(i,x,y);
     }
     if(d&&s>=0&&!marked.has(s)){
       const goal=viva&&destination(g,s,d.x,d.y);
       if(goal){
         const [,x,y]=goal;
         // Alinhe a peça aos poucos e mostre o visto acima da ponta do dedo.
         const a=d.x+(x-d.x)*.68,b=d.y-34+(y-d.y+34)*.68;
         dot(x,y,Math.min(71,315/len),'#40c69599');
         drawItem(s,a,b);
         const mx=Math.min(690,x+Math.min(60,272/len)),my=y-59;
         dot(mx,my,27,iv);mark(mx,my);
       }else drawItem(s,d.x,d.y-34);
     }
   }
   function flower(x,y,r,col){
     for(let i=0;i<6;i++)dot(x+Math.sin(i*1.047)*r*.65,y+Math.cos(i*1.047)*r*.65,r*.48,col);
     dot(x,y,r*.39,col===sun?'#ee7f3c':sun);
   }
   function bead(x,y,k,r=47){
     dot(x,y+7,r,'#55385663');dot(x,y,r,colors[k]);dot(x-9,y-11,r*.73,'#ffffff21');
     // Botão de roupa: borda, quatro furinhos e a figura que ajuda quem confunde as cores.
     const f=r/47;c.beginPath();c.arc(x,y,r*.8,0,Math.PI*2);c.lineWidth=4*f;c.strokeStyle='#ffffff88';c.stroke();
     for(const a of [-1,1])for(const b of [-1,1])dot(x+a*r*.43,y+b*r*.43,5*f,'#4a2b4d');
     dot(x-17*f,y-32*f,9*f,'#ffffffbb',5*f);
     if(k===0)star(x,y,17*f,iv);if(k===1)box(x-11*f,y-11*f,22*f,22*f,4,iv);if(k===2)dot(x,y,12*f,iv);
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
      if(g.phase!=='harvest'){
        room('#b3e1d4','#e9a371');
        const fruit=['maca','laranja','pera'][v],juice=['#ee5f53','#ffa829','#b0d747'][v];
        const pull=g.phase==='press'&&!g.won;
        const sliding=pull&&d&&near(d.ox,d.oy,lever,92);
        const h=pull?(sliding?Math.min(136,Math.max(0,d.y-d.oy)):0):136;
        const pouring=fx?.phase==='serve',pushed=!pull&&fx?.phase==='press';
        const height=pushed?h*(.73+.27*u):h;
        box(0,397,720,107,0,'#ba6c4b');box(0,384,720,29,9,'#ffc06b');
        for(let j=0;j<8;j++)box(j*92,427,65,17,7,'#e78557');
        // Prensa de brinquedo com alavanca, câmara transparente e bica.
        shadow(178,417,146);box(32,378,298,38,16,'#1c776f');box(47,101,88,291,19,'#1f877c');
        box(56,104,26,240,13,'#3eb9a4');box(78,77,158,160,14,'#e4f7ff');
        box(84,86,146,141,10,'#aedfe8');
        for(let j=0;j<g.total;j++){
          const X=112+j%3*46,Y=205-39*Math.floor(j/3);
          c.save();c.translate(X,Y+(223-Y)*height/136);c.scale(1,1-height/173);toy(fruit,0,0,58);c.restore();
        }
        box(83,231-height*.38,148,6+height*.38,6,juice);
        box(94,111,10,100,6,'#fff8');
        box(89,56+height*.87,135,28,9,'#216972');box(138,41,35,35+height*.87,5,'#7395a4');
        box(37,36,228,39,13,'#269987');box(45,33,213,16,8,'#69dfc1');
        box(65,226,189,26,12,'#2c9584');box(159,247,35,26,5,'#294b64');
        box(248,69,24,179,10,'#1b7371');line(260,84+height,281,84+height,19,'#315666');
        if(pull){
          dot(274,85+height,42,iv);dot(274,85+height,36,sun);
          if(height<84){line(302,151,302,242,12,iv);path([[282,233],[323,233],[302,259]],iv)}
        }
        dot(274,85+height,26,pink);dot(266,77+height,9,'#fff6');
        if(height>35&&pull||pushed)line(176,266,176,329,11,juice);
        if(pull){
          token(510,191,224,246,iv);toy(fruit,510,143,135);
          flag(510,254,n+' / '+g.total);
        }
        if(!pull)for(let k=0;k<g.cups;k++){
          const [x,y]=cup(k,g.cups),number=g.order.indexOf(k);
          const done=number<g.served,focus=number===g.served;
          if(focus){dot(x,380,63,sun,19);path([[x-16,184],[x+16,184],[x,207]],ink)}
          if(done)mark(x,230);else{dot(x,230,27,focus?sun:iv);text(number+1,x,231,31)}
          dot(x,392,46,'#70314e51',10);
          path([[x-49,276],[x+49,276],[x+35,389],[x-35,389]],iv);
          path([[x-42,284],[x+42,284],[x+30,382],[x-30,382]],'#c7e6f2');
          if(done){
            const y0=382-82*(pouring&&number===g.served-1?u:1),w=30+(.12*(382-y0));
            path([[x-w,y0],[x+w,y0],[x+30,382],[x-30,382]],juice);
            dot(x,y0,w,iv+'a0',4);
            if(number===g.served-1)sparkle(x,324,52);
          }
          box(x-26,304,9,50,5,'#fff9');box(x-52,273,104,12,6,iv);
        }
        const moved=d&&!pull&&near(d.ox,d.oy,jug,105),goal=pouring?cup(g.order[g.served-1],g.cups):null;
        const X=moved?d.x:pouring?fly(goal[0]-51,177):177,Y=moved?d.y-67:pouring?fly(goal[1]-125,344):344;
        c.save();c.translate(X,Y);c.rotate(moved?.35:pouring?.8*(1-u):0);
        box(-96,-36,70,75,21,iv);box(-86,-24,47,53,13,'#2d8f89');
        box(-61,-55,124,107,18,iv);path([[51,-55],[88,-55],[52,-24]],iv);
        const content=height/136*(1-(g.served-(pouring?1-u:0))/(g.cups||1));
        box(-54,-47,110,93,12,'#b3d4e2');if(content>0)box(-54,44-85*content,110,85*content,9,juice);
        for(let j=0;j<3;j++)line(27+j%2*7,21-j*22,50,21-j*22,4,iv);
        box(-44,-32,13,60,7,'#fff8');c.restore();
        if(pouring&&t<.6)line(goal[0],206,goal[0],324,11,juice);
        break;
      }
      outside();Roupas52.cenario(c,'horta');for(const x of [177,525]){box(x-28,54,56,244,20,'#995634');line(x,175,x+65,110,23,'#995634')}
      for(let j=0;j<9;j++){dot(j*92,110,124,'#27755d');dot(j*92,76-j%2*29,125,j%2?'#42a96a':'#6bb953')}
      for(let j=0;j<26;j++)dot(j*71%720,j*107%199,12,'#d6ed7188',6);
      const fruit=['maca','laranja','pera'][v];let got=0;
      let held=-1,r=64;
      if(d&&n<g.total)g.orchard.forEach((p,i)=>{
        const m=distance(d.ox,d.oy,p);
        if(m<r){held=i;r=m}
      });
      if(marked.has(held))held=-1;
      shadow(360,446,155);const alegre=pulo(0,26);toy('cesta',360,363+alegre,287,206);
      g.orchard.forEach(([x,y],j)=>{
       if(marked.has(j)){
         const X=360+Math.min(48,150/Math.max(1,n-1))*(got++-(n-1)/2);
         if(j===last)toy(fruit,fly(fx.x,X),fly(fx.y-17,362)-27*jump,67+21*jump);
         else toy(fruit,X,362+alegre*1.35,67);
       }
       else if(j!==held){dot(x,y+19,46,'#204e404d');toy(g.other.includes(j)?'uva':fruit,x,y+(g.clock?2*Math.sin(g.clock*2+j*1.7):0),106)}
      });
      if(held!==-1)toy(g.other.includes(held)?'uva':fruit,d.x,d.y-17,98);
      // A placa mostra qual fruta e quantas faltam, sem parecer mais uma fruta solta.
      token(594,372,164,66,ink);toy(fruit,549,370,58);text(n+' / '+g.total,625,373,27,iv);
      if(n===g.total&&!g.won){
        mark(462,341);
        const y=214+9*Math.sin((g.clock||0)*5);
        line(360,y-46,360,y-4,22,ink);path([[326,y-8],[394,y-8],[360,y+34]],ink);
        line(360,y-46,360,y-4,13,sun);path([[336,y-3],[384,y-3],[360,y+26]],sun);
      }
      break;
    }
    case 'estrelas':{
      night();Roupas52.cenario(c,'festa');const points=g.seq.map((_,i)=>g.points[g.seq.indexOf(i)]);
      const solved=g.won||cover,r=solved?29:70-Math.max(0,g.level-2)*5;
      if(solved){
        path(points,['#ff938e77','#79cfff77','#ffbd4877','#ff679077','#43cbaa77'][g.level-1]);
        line(...points.at(-1),...points[0],7,iv);
        flag(360,440,g.figure);
      }
      for(let j=1;j<points.length;j++)if(j<n||cover){
       const [a,b]=points[j-1],[x,y]=points[j];
       if(!solved&&j===n-1)line(a,b,fly(a,x),fly(b,y),7,iv);else line(a,b,x,y,7,iv);
      }
      if(d&&n)line(...points[n-1],d.x,d.y,4,'#ffffff99');
      points.forEach(([x,y],j)=>{
        const active=j===n&&!solved,done=j<n||solved,radius=done?29:r;
        dot(x,y,radius+3,active?'#ffcf4a77':'#d4cdf123');
        star(x,y,radius,done||active?sun:'#ae9fe0');
        star(x,y,radius*.77,done||active?iv:'#d7cfff');
        if(!done)text(j+1,x,y+3,Math.round(r*.6));
        if(j===n-1||g.won)sparkle(x,y,69);
      });break;
    }
    case 'bolhas':{
      Roupas52.cenario(c,'espuma');
      const time=g.clock,active=g.seq.indexOf(n);
      // Os sabonetes escorregam na espuma a cada acerto. O centro de cada bolha permanece
      // fixo para que a criança consiga traçar a sequência sem correr atrás.
      for(let j=0;j<3;j++){
        const x=104+j*86+(n-.8*(1-u))*31;
        toy(['sabonete','esponja','perfumeL'][j],x,434-j%2*8-11*jump+4*Math.sin(time*2.8+j),62);
        dot(x+44,421-time*21%59,4+(j+1)%3,'#ffffffb0');
      }
      g.points.forEach(([x,y],i)=>{
       if(marked.has(i)){
         if(i===last){
           for(let j=0;j<9;j++){
             const a=2*j*Math.PI/9,r=49+51*t;
             dot(x+r*Math.sin(a),y+r*Math.cos(a)+27*t*t,11*(1-t)+1,'#dcffff');
           }
           sparkle(x,y,78);
         }
         star(x,y,25+(i===last?jump*16:0),sun);return;
       }
       const r=(g.points.length>6?69:77)+2*Math.sin(2.8*time+i);
       const highlighted=i===active&&(g.level<=2||time-g.touchTime>3.4||g.errors>0);
       if(highlighted){
          dot(x,y,r+9,'#2e5275');dot(x,y,r+6,sun);
          if(time-g.touchTime>3.2)target45(x,y,r+14);
       }
       dot(x,y,r,highlighted?sun:'#dbf8ff');
       const tint=c.createRadialGradient(x-r*.44,y-r*.43,7,x,y,r);
       tint.addColorStop(0,'#edfcff');tint.addColorStop(.56,'#a5efff');tint.addColorStop(1,'#49c1e8');
       dot(x,y,r-4,tint);dot(x-23,y-r*.65,15,'#fff',8);const count=g.seq[i]+1;
       // As bolhas passam a alternar algarismos e quantidades. Depois de
       // alguns segundos, a pista mostra o algarismo que corresponde aos pontos.
       const dots=g.level>=3&&count<=g.level+1&&(g.level===5||count%2===0);
       // O brilho pequeno só entra nos algarismos, para não ser contado como bolinha.
       if(!dots||highlighted||cover)dot(x+r*.57,y+26,7,iv);
       if(dots&&!highlighted&&!cover){
         const rows=count>3?2:1,top=Math.ceil(count/rows);
         for(let j=0;j<count;j++){
           const row=j>=top?1:0,cols=row?count-top:top;
           dot(x+30*(j%top-(cols-1)/2),y+3+(rows===1?0:16*(row*2-1)),11,'#21498f');
         }
       }else text(count,x,y+4,62,'#21498f');
      });break;
    }
    case 'correio':{
      outside();line(0,385,720,385,147,'#d49a6c');line(0,379,720,379,139,'#ffe2a0');
      const selected=g.raise||cover&&g.level>=2,stamp=selected?v:-1;
      const previous=fx?.phase==='letter'?fx.v:-1,justRaised=fx?.phase==='raise'?fx.v:-1;
      const dragging=!g.raise&&d&&near(d.ox,d.oy,[360,391],104);
      g.mail.forEach(([a,b,key],i)=>{
       const x=side(i),received=g.letters.slice(0,n).includes(i)&&stamp!==i;
       const right=dragging&&i===v&&near(d.x,d.y,[x,194],110);
       line(x,151,x,291,28,'#955d47');shadow(x,299,84);
       if(right||stamp===i)token(x,193,195,160,sun);
       token(x,192,180,145,colors[i]);box(x-62,144,124,19,8,ink);
       box(x-83,189,166,61,15,iv);
       const size=Math.min(30,191/(a+b).length);
       // A inicial se alinha com a carta, uma ajuda para os primeiros leitores.
       const initials=g.level<3||g.errors>0;
       if(stamp===i)text(a[0],x-26,221,44,'#c62562');
       else if(initials){
         c.font='900 '+size+'px system-ui,sans-serif';
         const len=c.measureText(a+b).width,first=c.measureText(a[0]).width;
         text(a[0],x-len/2+first/2,221,size,'#c62562');
         text((a+b).slice(1),x+first/2,221,size);
       }else text(a+b,x,221,size);
       Roupas52.rosto(c,key.slice(6),x,72+pulo(i,18),47);
       if(received){
         const raised=i===justRaised?u:1;
         line(x+69,151,x+69+19*(1-raised),149-56*raised,5,ink);
         box(x+57,136-56*raised,26,18,5,'#309c87');
         line(x+62,145-56*raised,x+68,149-56*raised,3,iv);
         line(x+68,149-56*raised,x+78,140-56*raised,3,iv);
       }
      });
      function letter(x,y,initial,size,selected){
        c.save();c.translate(x,y);c.scale(size,size);
        token(0,0,164,114,selected?'#ffed8b':iv);
        path([[-72,-48],[0,14],[72,-48]],'#dca674',6);
        dot(0,0,40,pink);text(initial,0,0,52,iv);
        box(48,-48,25,25,4,'#7ececf');star(60,-36,9,iv);
        c.restore();
      }
      if(previous>=0){
        const X=fly(fx.x,side(previous)),Y=fly(fx.y-23,151)-23*jump;
        letter(X,Y,g.mail[previous][0][0],1-u,false);
        sparkle(side(previous),154,61);
      }
      for(let j=0;j<g.level;j++){
        // As cartas que faltam esperam na caçamba. Cada entrega esvazia um lugar.
        if(j<=n)continue;
        const x=38+31*j;
        token(x,352,28,40,iv);path([[x-12,338],[x,350],[x+12,338]],'#dca674',4);dot(x,356,6,pink);
      }
      Roupas52.cenario(c,'caminhonete');
      if(g.level>1)flag(583,398,Math.min(n+1,g.level)+' / '+g.level);
      if(g.won){mark(360,391);break}
      if(selected){
        const [a,b]=flag45(v),q=cover?.44:gear45(d,[a,b],77);
        const [x,y]=a,Y=y+(b[1]-y)*q;
        line(...a,...b,18,ink);line(...a,...b,8,iv);
        dot(...b,27,iv);star(...b,22,sun);
        line(x-8,Y-32,x-8,Y+31,9,ink);
        path([[x-5,Y-31],[x+41,Y-10],[x-5,Y+12]],ink);
        path([[x-5,Y-26],[x+32,Y-10],[x-5,Y+6]],q>.62?aqua:pink);
        target45(x+3,Y-4,42);
        // A seta fica na própria bandeira e não parece um botão extra.
        if(!d){
          const tip=y-58+6*Math.sin(5*g.clock);
          path([[x-13,tip+8],[x,tip-6],[x+13,tip+8]],ink,13);
          path([[x-13,tip+8],[x,tip-6],[x+13,tip+8]],iv,6);
        }
        letter(360,395,g.word,.62,false);mark(401,414);
      }else{
        letter(dragging?d.x:360,dragging?d.y-23:391,g.level>=4?g.word.toLocaleLowerCase('pt-BR'):g.word,dragging||justRaised<0?1:.55+.45*u,dragging);
        if(g.clock-g.touchTime>4.2||g.errors>=2)gesture([360,391],[side(v),154]);
      }
      break;
    }
    case 'palavras':case 'silabas':{
      const syll=id==='silabas',l=g.parts.length;
      Roupas52.cenario(c,'sala');token(360,92+pulo(0,14),152,118);
      toy(g.icon,360,92+pulo(0,14),112);
      g.parts.forEach((k,i)=>{const x=side(i,l),ok=g.done?.has(i);
       c.save();c.translate(0,pulo(i+1,15));
       const help=!ok&&g.errors>0&&k===g.tiles[s];
       const land=slot===i&&fx?.add;
       if(land)c.translate((fx.x-x)*(1-u),(fx.y-260)*(1-u)-16*jump);
       const clap=g.phase==='clap',active=clap&&i===g.claps;
       if(help||active)token(x,234,Math.min(185,610/l),112,sun);
       token(x,234,Math.min(175,600/l),100,active?'#ffcb4b':ok?aqua:iv);
       text(!ok&&!help&&g.hide&&i%2?'?':k,x,237,k.length>2?41:56,active?ink:ok?iv:help?ink:'#826d7c');c.restore();
       if(clap){
         if(i<g.claps){dot(x,392,37,grape);text(i+1,x,393,42,iv);if(i===g.claps-1)sparkle(x,392,52)}
         else if(active){path([[x-23,345],[x+23,345],[x,317]],iv);line(x,346,x,382,12,iv)}
         else dot(x,389,16,iv);
       }
       if(land)sparkle(x,234,61);
      });
      if(g.won)flag(360,390,g.word);
      else if(g.phase==='count')g.choices.forEach((m,i)=>{
        const x=side(i);
        token(x,391,165,109,grape);text(m,x,383,52,iv);
        for(let k=0;k<m;k++)dot(x+21*(k-(m-1)/2),421,7,sun);
      });
      choices(l,(i,x,y)=>{token(x,y-3,Math.min(syll?151:113,591/l),88,syll?grape:blue);text(g.tiles[i],x,y,g.tiles[i].length>2?40:55,iv)});break;
    }
    case 'formas':{
      Roupas52.cenario(c,'pista');
      // O caminhão de encaixe do Max: cabine, caçamba com os buracos e rodas que giram na festa.
      const quica=pulo(0,9),gira=(g.festa||0)*9;
      shadow(360,322,330);
      const len=g.list.length,B=(side(len-2,len)+side(len-1,len))/2;
      box(18,262+quica,684,22,9,'#4a4a5e');
      box(12,76+quica,B-16,194,18,'#e8892f');box(12,64+quica,B-16,190,18,sun);box(12,64+quica,B-16,14,8,'#ffe58c');
      for(let i=0,k=Math.floor((B-40)/58);i<=k;i++){dot(34+i*(B-60)/k,243+quica,5,'#bd6738');dot(33+i*(B-60)/k,241+quica,3,iv)}
      box(B+3,14+quica,703-B,256,30,'#a92f33');box(B+3,14+quica,703-B,242,30,'#e2504b');box(B+3,240+quica,703-B,14,6,'#a92f33');
      box(B+19,26+quica,671-B,56,14,'#8a2a30');box(B+22,29+quica,665-B,50,12,'#bfe9fb');line(B+40,70+quica,B+66,36+quica,8,'#ffffffa0');
      box(692,196+quica,20,24,7,'#fff3a8');box(690,232+quica,26,12,5,'#dfe4ee');
      for(const x of [112,250,590]){dot(x,284,38,'#33303f');dot(x,284,20,'#dfe4ee');for(let j=0;j<4;j++){const a=gira+j*Math.PI/2;dot(x+11*Math.cos(a),284+11*Math.sin(a),4,'#8d93a6')}dot(x,284,5,pink)}
      g.list.forEach((k,j)=>{const x=side(j,g.list.length);
       const r=g.list.length===5?62:73;
       dot(x,166+quica,r,ink);dot(x,162+quica,r-7,g.ordered&&j===n?'#ffc440':iv);
       if(g.ordered&&j===n)path([[x-26,48],[x+26,48],[x,89]],pink);
       if(j===slot)form(k,fly(fx.x,x),fly(fx.y-25,162)-16*jump,colors[k]);
       else form(k,x,162+quica,g.done?.has(j)?colors[k]:'#48446c')});
      choices(g.list.length,(i,x,y)=>{
        const k=g.list[g.a[i]],turn=g.turns[i];
        const rotating=fx?.sel===i&&!fx?.add&&g.rotated===i;
        c.save();c.translate(x,y);c.rotate((turn-(rotating?1-u:0))*Math.PI/2);
        form(k,0,0,colors[k]);c.restore();
        if(turn){
          const a=x+Math.min(55,230/g.list.length),b=y-45;
          dot(a,b,25,'#154c7d');
          c.beginPath();c.arc(a,b,13,.12,1.77*Math.PI);c.lineWidth=5;c.strokeStyle=iv;c.stroke();
          path([[a+4,b-6],[a+17,b-17],[a+18,b]],iv);
        }
      });break;
    }
    case 'pintar':{
      room('#ffdcce','#e7a86c');
      const stirring=g.phase==='stir',painting=g.phase==='petals',pulse=.5+.5*Math.sin(g.clock*4);
      const pot=(k,x,y,r)=>{
        dot(x,y,r+2,'#7c5d6488');dot(x,y-2,r,pigments[k]);
        const col=k<2?iv:'#684959';
        if(!k)star(x,y-2,r*.65,col);
        if(k===1)dot(x,y-2,r*.44,col);
        if(k===2)path([[x,y-r*.62],[x+r*.57,y+r*.25],[x-r*.57,y+r*.25]],col);
        if(k===3)box(x-r*.39,y-2-r*.39,r*.78,r*.78,4,col);
      };
      const brush=(x,y,a,pigment)=>{
        c.save();c.translate(x,y);c.rotate(a);
        line(0,-27,0,-119,18,'#73363e');line(0,-31,0,-118,13,'#e17537');
        line(-3,-63,-3,-110,5,'#ffc67d');
        box(-15,-58,30,28,5,'#819fae');box(-11,-56,8,24,3,iv);box(-17,-36,34,6,2,'#647f92');
        path([[-15,-30],[15,-30],[10,-6],[0,7],[-11,-3]],'#8a4a32');
        if(pigment!=null){
          path([[-14,-21],[12,-14],[10,-5],[0,8],[-11,-3]],pigments[pigment]);
          line(-8,-15,-6,-7,3,'#ffffffa6');
        }
        c.restore();
      };
      // As pétalas que recebem a mesma mistura podem ser coloridas em qualquer ordem.
      token(198,153,360,284,'#a36249');token(198,152,337,264,iv);
      for(const x of [43,352])for(const y of [34,269])dot(x,y,5,'#bc8b68');
      line(202,281,202,153,13,aqua);dot(267,265,38,aqua,10);
      petals.forEach(([x,y],i)=>{
        const on=marked.has(i)||cover&&i<3,col=pigments[g.inks[i]];
        const target=!on&&g.inks[i]===g.v;
        if(target&&painting)dot(x,y,49+pulse*4,col+'66');
        dot(x,y,47,on||target?col:'#ddbf9d');dot(x,y-2,41,'#fff');
        if(on){
          const r=fx?.index===i&&fx.phase==='petals'?13+28*u:41;
          dot(x,y-2,r,col);dot(x-r*.36,y-r*.26,r*.32,'#ffffff3d',r*.58);
          dot(x-r*.4,y-r*.42,r*.13,'#fff8');
          if(i===fx?.index&&fx.phase==='petals')sparkle(x,y,48);
        }else if(target)star(x,y,painting?16+5*pulse:13,col);
      });
      dot(202,154,46,'#ed9129');dot(202,150,45,sun);dot(183,126,9,'#ffe985',6);
      for(const x of [186,218]){
        if(g.won)path([[x-6,146],[x,141],[x+6,146]],ink,4);
        else dot(x,145,5,ink,7);
      }
      path([[192,161],[202,167],[212,161]],ink,5);
      const recipe=currentRecipe(g),needs=missing(g),color=currentInk(g);
      token(543,60,307,87,'#fff8eb');
      const step=77,first=543-step*recipe.length/2;
      recipe.forEach((k,i)=>{
        const x=first+step*i;
        if(k===needs[0])dot(x,60,31,'#ffc649');
        pot(k,x,60,23);
        if(k===g.base||g.pours.includes(k)){dot(x+13,79,12,'#18836a');path([[x+7,79],[x+11,84],[x+20,74]],iv,3)}
        text(i===recipe.length-1?'=':'+',x+step/2,60,23,ink);
      });
      const goal=first+step*recipe.length;
      dot(goal,59,29,'#70445e');dot(goal,58,25,pigments[color]);dot(goal-9,48,6,'#ffffff9e');
      const [X,Y]=basin;
      dot(X,Y+78,131,'#8c4f4940',21);dot(X,Y+18,104,'#337693',80);dot(X,Y+6,105,'#52b3c3',82);
      dot(X,Y,107,iv,84);dot(X,Y,93,'#bedcda',72);dot(X,Y+3,85,'#e1f6f2',64);
      if(stirring||painting||g.base!=null){
        dot(X,Y,88,pigments[stirring||painting?color:g.base],67);
        if(stirring){
          const amount=Math.min(1,g.spin/(1.57*Math.PI));
          c.save();c.translate(X,Y);c.scale(1,.76);c.rotate(g.handle||0);
          for(let i=0;i<recipe.length;i++){
            c.rotate(2*Math.PI/recipe.length);
            c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-8,-73,65,-82,79,-20);c.bezierCurveTo(52,-45,35,-28,0,0);
            c.globalAlpha=1-amount*.84;c.fillStyle=pigments[recipe[i]];c.fill();
          }
          c.restore();
          c.beginPath();c.ellipse(X,Y,101,79,0,-Math.PI/2,-Math.PI/2+amount*Math.PI*2);
          c.strokeStyle='#047c68';c.lineWidth=10;c.stroke();
          c.beginPath();c.ellipse(X,Y,57,43,0,.1,5.42);
          c.strokeStyle=iv;c.lineWidth=6;c.stroke();
          path([[X+44,Y-18],[X+20,Y-25],[X+42,Y-44]],iv);
        }else {
          dot(X-33,Y-32,22,'#ffffff79',7);dot(X-59,Y-16,6,'#ffffff90');
          if(fx?.phase==='stir')sparkle(X,Y,95);
        }
      }else if(!g.pours.length){
        if(g.level>1){line(X,Y-15,X,Y+13,8,'#7eb7b7');line(X-14,Y,X+14,Y,8,'#7eb7b7')}
      }else g.pours.forEach((k,i)=>{
        const landed=fx?.phase!=='color'||i!==g.pours.length-1;
        const [a,b]=pos(g.list.indexOf(k),g.list.length);
        const x=X+(i-(g.pours.length-1)/2)*67;
        dot(landed?x:fly(a,x),landed?Y:fly(b,Y)-65*jump,landed?34:18+16*u,pigments[k],27);
      });
      const count=g.list.length;
      g.list.forEach((k,i)=>{
        // Do nível 3 em diante a receita vem primeiro: o potinho só se acende se ela demorar ou errar.
        const x=side(i,count),focus=k===needs[0]&&(g.level<3||g.tryAgain||!!g.guide||g.clock-(g.touchTime||0)>4);
        if(focus)box(x-70,326,140,145,24,g.tryAgain?'#ffac4d':'#fff2be');
        dot(x,451,64,'#8b503b50',15);box(x-53,359,106,91,20,'#805359');
        box(x-49,359,98,86,18,pigments[k]);box(x-42,379,10,48,5,'#ffffff6b');
        dot(x,365,62,'#805359',24);dot(x,362,61,iv,24);dot(x,362,52,pigments[k],17);
        if(g.pours.includes(k))mark(x,410);
        else pot(k,x,411,22);
        if(focus){const y=322-pulse*9;path([[x-17,y-13],[x+17,y-13],[x,y+7]],'#177764')}
        if(d?.pot===i)pot(k,d.x,d.y-23,26);
      });
      if(painting){
        if(!g.won){const target=d||{x:529,y:236};brush(target.x,target.y,.73,v)}
        else mark(542,209);
      }else if(stirring){
        const a=g.handle??g.clock*.9;
        brush(X+Math.cos(a)*54,Y+Math.sin(a)*40,.62+.18*Math.sin(a),color);
      }else brush(675,298,-.17);
      if(cover&&g.level>1){dot(X,Y,61,pigments[color],46);brush(X-21,Y+23,.7,color)}
      break;
    }
    case 'memoria':{
      Roupas52.cenario(c,'perfumaria');g.cards.forEach((k,i)=>{
        c.save();const [u,w]=g.grid.points[i],x=0,y=0;
        // Vira apenas a segunda peça tocada. A primeira fica visível durante a comparação.
        const phase=fx&&i===g.flip&&i!==g.wrong?t:1;
        const face=phase>=.5&&(marked.has(i)||s===i||g.wrong===i||cover&&i%3===0);
        c.translate(u,w+pulo(i*.5,14));c.scale(g.grid.scale*(.12+.88*Math.abs(Math.cos(phase*Math.PI))),g.grid.scale);
        token(x,y,186,194,face?iv:'#6952ac');
        if(face){
          const bounce=fx?.add&&g.cards[g.flip]===k&&t>.45?Math.sin((t-.45)*Math.PI/.55):0;
          const {other,letter,amount}=g.faces[i];
          if(g.level===2&&other){
            const im=Roupas52.modelo(k)||Objetos.model(k,.13);
            // Um recorte por figura na rodada. A sombra não altera o modelo compartilhado.
            if(!g.masks)g.masks={};
            if(!g.masks[k]){
              const layer=document.createElement('canvas');layer.width=layer.height=200;
              const ctx=layer.getContext('2d');
              Objetos.fit(ctx,im,100,100,200,200);
              ctx.globalCompositeOperation='source-in';ctx.fillStyle=ink;ctx.fillRect(0,0,200,200);g.masks[k]=layer;
            }
            c.drawImage(g.masks[k],-73,-73,146,146);
          }else if(g.level===3||g.level===5){
            if(other)text(amount,0,-3,114+6*bounce,ink);
            else{
              const cols=amount>4?3:2,rows=Math.ceil(amount/cols),step=rows===3?48:64;
              for(let j=0;j<amount;j++){
                const row=Math.floor(j/cols),len=Math.min(cols,amount-row*cols);
                const a=(j%cols-(len-1)/2)*step,b=(row-(rows-1)/2)*step;
                if(g.level===3){dot(a,b,21,'#4fb3d9');dot(a,b,18,'#c9f1ff');dot(a-6,b-7,5,'#fff')}
                else toy('perfume',a,b,step*.97);
              }
            }
          }else if(g.level===4){
            if(other)text(letter,0,-2,106,grape);
            else{toy(k,0,-18,122);text(letter,0,61,37,ink)}
          }else toy(k,x,y-7*bounce,147+8*bounce);
          if(marked.has(i))mark(x+63,y+67);
        }
        else {box(x-81,y-86,162,169,18,'#9b78dc');box(x-14,y-62,28,26,8,'#ffcf5c');box(x-46,y-38,92,96,26,'#f3e8ff');box(x-46,y+30,92,28,18,'#d8c2f6');text('?',x,y+10,66,grape);for(const l of [-1,1])for(const h of [-1,1])dot(x+68*l,y+h*70,5,iv)}
        c.restore();
      });break;
    }
    case 'arrumar':{
      room('#b0bddf','#bd8067');
      const [job,,from,to]=g.tasks[n]||[];
      const moving=d&&from&&near(d.ox,d.oy,from,88);
      const slide=(a,b)=>Math.min(1,Math.max(0,a/b));
      const arrow=(x,y,X,Y)=>{
        c.save();c.translate(x,y);c.rotate(Math.atan2(Y-y,X-x));
        const L=Math.hypot(X-x,Y-y);
        line(0,0,L-10,0,14,ink);line(0,0,L-10,0,7,sun);
        path([[L-22,-19],[L+6,0],[L-22,19]],ink);
        path([[L-18,-11],[L-1,0],[L-18,11]],sun);c.restore();
      };
      const curtains=(x,y,k)=>{
        c.save();c.translate(x,y);c.scale(k,k);
        box(-291,-182,582,363,22,'#a55b50');box(-280,-172,560,343,15,'#fff2bc');
        box(-264,-155,528,307,10,'#38366f');
        for(let j=0;j<34;j++)star(-250+(j*79)%487,-141+(j*113)%264,3+j%5,'#fcebb0');
        dot(113,-63,53,iv);dot(137,-78,48,'#38366f');
        line(0,-155,0,148,15,'#f1c98d');line(-258,34,258,34,15,'#f1c98d');
        for(const dir of [-1,1]){
          const key=dir<0?'drapeL':'drapeR';
          const close=marked.has(key)?1:job===key&&moving?slide((d.ox-d.x)*dir,209):0;
          const w=118+174*close;
          c.save();c.scale(-dir,1);
          box(-291,-179,w,356,12,'#9b4377');
          for(let j=0;j<5;j++){
            box(-291+w*j/5,-179,w/5,348-j%2*6,13,j%2?'#cf5383':'#f17796');
            for(let i=0;i<4;i++)dot(-291+w*(j+.5)/5,-113+72*i,5,'#ffffff52');
          }
          box(-291,-176,w,29,8,'#f9b556');box(-291,130,w,13,4,'#ffcf6d');c.restore();
        }
        c.restore();
      };
      if(job==='drapeL'||job==='drapeR'){
        curtains(360,237,1);
        if(!moving&&!g.guide)arrow(...from,...to);
        break;
      }
      curtains(95,97,.27);
      dot(359,387,269,'#94567e',86);dot(359,381,248,'#e790ac',74);
      for(const sign of [-1,1])box(349+sign*133,53,24,404,12,'#84435b');
      box(192,15,336,156,39,'#9f425f');box(202,22,316,145,38,'#dd6b89');
      for(const k of [-1,0,1])star(360+62*k,43,15,sun);
      box(205,65,310,366,31,'#a680bb');box(205,60,310,353,31,'#fff9dc');
      for(let i=0;i<7;i++)for(let j=0;j<8;j++)dot(233+42*i,88+42*j,4,'#edc7c9');
      // Banqueta e travesseiro.
      for(const x of [58,130])line(x,278,x,333,14,'#84435b');
      box(25,254,144,41,17,'#359891');box(25,238,144,40,17,'#74d5bf');
      const feito=fx?.add&&!cover?g.tasks[fx.n]?.[0]:null;
      const pillow=(x,y,w)=>{
        box(x-w/2,y-36,w,84,23,'#70b6c5');box(x-w/2,y-41,w,81,23,'#c3f7f2');
        box(x-w/2+11,y-32,w-22,62,19,'#fffefd');
        for(const i of [-1,1])path([[x+i*(w/2-12),y-9],[x+i*(w/2-24),y],[x+i*(w/2-12),y+9]],'#b8dee8',4);
      };
      if(marked.has('pillow')||cover)feito==='pillow'?pillow(fly(fx.x,360),fly(fx.y-20,104)-17*jump,182+55*u):pillow(360,104,237);
      else if(job!=='pillow'||!moving)pillow(99,249,151);
      if(job==='pillow'&&!cover){
        box(240,70,240,77,25,'#fee290');star(360,109,23,iv);
        if(moving)pillow(d.x,d.y-20,182);
      }
      const top=feito==='quilt'?fly(Math.max(156,322+fx.y-fx.oy),156)-10*jump:marked.has('quilt')||cover?156:job==='quilt'&&moving?Math.max(156,322+d.y-d.oy):322;
      const fabric=[pink,blue,grape,aqua,pink][g.level-1];
      box(196,top,328,430-top,21,fabric);
      for(let j=0;j<4;j++)for(let i=0;i<5;i++){
        const y=top+65+j*49;
        if(y<417)star(236+i*62,y,15,(i+j)%2?'#ffffffb5':'#ffd269');
      }
      box(193,top,334,39,14,'#ffd1bf');line(207,top+30,512,top+30,5,iv);
      for(const dir of [-1,1]){
        const key=dir<0?'left':'right';
        if(g.level<3||!marked.has('quilt')||marked.has(key))continue;
        const x=360+dir*151,stretch=job===key&&moving?1-slide((d.ox-d.x)*dir,88):1;
        path([[x-dir*27,top],[x+dir*82*stretch,top+17],[x+dir*40*stretch,top+102],[x-dir*10,top+100]],fabric);
        dot(x+dir*54*stretch,top+44,13,sun);
      }
      box(187,404,346,34,14,'#a24659');box(187,400,346,26,11,'#ef8a87');
      // A luz se apaga depois do último toque.
      const dark=marked.has('light');
      box(555,185,113,51,11,'#a45a5a');box(548,171,128,24,11,'#f8b374');dot(612,214,8,sun);
      if(!dark)dot(608,108,90,'#ffec9388');
      line(608,103,608,169,17,'#975b72');dot(608,170,35,'#764563',10);
      path([[573,60],[643,60],[667,130],[549,130]],dark?'#936589':'#ffcf57');
      line(552,130,664,130,11,dark?'#89517b':iv);star(608,95,21,dark?'#b9b1ee':iv);
      if(job==='toy')glowing(613,352,78);
      toy('bau',613,354-(feito==='toy'&&t>.55?22*Math.sin((t-.55)/.45*Math.PI):0),167);
      if(feito==='toy'&&u<.97)toy(g.toy,fly(fx.x,613),fly(fx.y-20,322)-34*jump,124-104*u);
      if(g.level>=2&&!marked.has('toy')&&!cover){
        if(job==='toy'&&moving)toy(g.toy,d.x,d.y-20,124);else toy(g.toy,360,238,139);
      }
      if(dark){box(0,0,720,480,0,'#332e7166');dot(607,94,8,iv);star(607,94,18,sun)}
      if(cover)toy('ursinho',352,225,156);
      else if(g.won){sparkle(360,202,117);mark(360,235)}
      else if(!moving&&!g.guide){
        if(job==='light')arrow(608,255,608,151);
        else if(job==='quilt')arrow(360,343,360,182);
        else if(job==='left'||job==='right')arrow(...from,...to);
        else if(job==='toy')arrow(440,251,531,310);
        else arrow(152,208,240,145);
      }
      break;
    }
    case 'bichos':case 'guardar':{
      const food=id==='bichos';
      if(!food&&g.ribbons.length&&!cover){
        Roupas52.cenario(c,'boutique');
        shadow(363,405,204);box(190,108,340,290,23,'#c03d76');box(190,108,319,277,23,pink);
        for(let i=0;i<4;i++)for(let j=0;j<4;j++)star(230+i*74,150+j*67,15,'#ffd0d2');
        box(169,96,382,68,15,'#b83f65');box(169,87,382,67,15,'#ff958a');
        for(const i of [...g.ribbons].reverse()){
          const [a,b]=ribbon[i],vertical=i===2;
          const active=i===g.ribbons[0],held=active&&d&&near(d.ox,d.oy,a,84);
          const q=held?Math.min(1,Math.max(0,vertical?(d.y-a[1])/250:(d.x-a[0])/(b[0]-a[0]))):0;
          const x=a[0]+(b[0]-a[0])*q,y=a[1]+(b[1]-a[1])*q;
          const col=active?sun:'#6ad6d1';
          line(x,y,...b,46,col);line(x,y,...b,32,'#ffffff48');
          if(active){
            dot(...b,37,iv);dot(...b,30,grape);star(...b,19,iv);
            const angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
            c.save();c.translate(x,y);c.rotate(angle);
            dot(0,0,45,ink);dot(0,0,39,sun);line(-22,0,18,0,10,ink);
            path([[5,-21],[31,0],[5,21]],ink);c.restore();
          }
        }
        break;
      }
      if(food){
       Roupas52.cenario(c,'celeiro');
      }else Roupas52.cenario(c,'boutique');
      const cols=food?g.list.length:3;
      const water=food&&g.phase==='water',sip=water&&d&&near(d.ox,d.oy,water45,105);
      for(let j=0;j<cols;j++){
        const x=side(j,cols);shadow(x,284,96);
        if(food){
          const visited=g.done?.has(j),fed=water?g.watered.has(j):visited;
          const wave=Math.sin(g.clock*2.6+j)*3.5;
          const active=!water&&g.ordered&&j===(g.lineup?.[n]??n);
          const cheer=water&&g.poured===j?Math.sin(unit45((g.clock-g.change)/.55)*Math.PI):j===slot?jump:0;
          toy(friends[g.list[j]],x,130+wave-13*cheer+pulo(j,24),Math.min(144,556/cols));
          if(active){
            dot(x,246,81,sun,48);path([[x-22,6],[x+22,6],[x,35]],pink);
          }
          if(water){
            if(!fed){toy('gamela',x,247,149,72);toy('agua',x,230,43)}
            else prop45('water',x,246,125,89);
          }else{
            toy('gamela',x,247,149,72);
            if(visited)comida(meals[g.list[j]],j===slot?fly(fx.x,x):x,j===slot?fly(fx.y-34,219)-25*jump:219,88);
            else if(g.level<=2||g.errors>0||g.clock-g.touchTime>4){
              dot(x,226,34,iv);comida(meals[g.list[j]],x,225,54);
              target45(x,226,34);
            }
          }
          if(fed)mark(x+57,249);
          if(cheer>0)sparkle(x,147,56);
        }else{
          token(x,152,190,235,iv);toy(things[j][0],x-38,88,82);toy(things[j][1],x+42,88,82);
          toy(places[j],x,197+pulo(j,15),153,126);
          if(g.done?.has(j))mark(x+71,243);
        }
      }
      if(water){
        const j=range(cols).find(i=>!g.watered.has(i));
        if(g.won){flag(360,390,'MUITO BEM!',aqua);break}
        token(360,395,207,125,iv);
        if(sip){toy('agua',360,399,58);prop45('water',d.x,d.y-16,164,113)}
        else{prop45('water',...water45,159,112);gesture(water45,tray45(j,cols))}
        flag(590,394,g.watered.size+' / '+cols);break;
      }
      if(!food&&fx?.add&&fx.sel>=0){
        // O brinquedo cai no recipiente a partir da posição em que foi solto.
        const X=side(g.landing),Y=194;
        toy(g.list[fx.sel],fly(fx.x,X),fly(fx.y-34,Y)-25*jump,104-78*u);
        sparkle(X,Y,72);
      }
      const item=i=>food?meals[g.list[g.a[i]]]:g.list[i];
      choices(g.list.length,(i,x,y)=>comida(item(i),x,y,Math.min(110,545/g.list.length)));break;
    }
    case 'mover':{
      night();box(0,148,720,338,0,'#b27964');
      for(let j=0;j<9;j++)line(0,150+j*43,720,150+j*43,4,'#97596a');
      // A lua fica na janela, longe dos números da trilha.
      box(7,4,207,133,16,'#f5c9a5');box(16,13,189,111,12,'#343166');
      dot(87,58,29,'#ffe89b');dot(98,48,29,'#343166');
      for(let i=0;i<11;i++)star(123+i*31%68,28+i*53%68,3+i%3,'#fffbee');
      for(const x of [21,174]){
        box(x,1,32,136,12,'#cc5c90');box(x+6,1,12,125,6,'#ef8db0');box(x-2,76,36,11,5,sun);
      }
      box(0,132,222,19,7,'#e7a37b');
      toy('livros',142,107,69,53);toy('vaso',68,113,47);
      dot(331,304,294,'#89548b',142);dot(331,297,279,'#bc76ab',128);
      for(let i=0;i<44;i++)dot(331+262*Math.cos(i*.143),297+115*Math.sin(i*.143),4,'#e7a6c9');
      toy('cama',599,125,230,238);
      const count=g.points.length;
      for(let j=1;j<count;j++){
        const [x,y]=g.points[j],[a,b]=g.points[j-1];
        for(let q=1;q<6;q++){
          const X=a+(x-a)*q/6,Y=b+(y-b)*q/6;
          if(Math.hypot(X-a,Y-b)>53&&Math.hypot(X-x,Y-y)>53)
            dot(X,Y,6,j<n?'#8ce4c4':iv);
        }
      }
      for(let j=1;j<count;j++){
        const [x,y]=g.points[j];
        if(j<n){
          if(j!==n-1)mark(x,y);
          continue;
        }
        dot(x,y+6,46,'#67395e77');dot(x,y,46,j===n?sun:iv);
        text(j,x,y+2,46,ink);
      }
      const start=Math.max(0,(fx?.n??n)-1),last=Math.max(0,n-1);
      const f=start+(last-start)*u,k=Math.floor(f),part=f-k;
      const [a,b]=g.points[k],[endX,endY]=g.points[Math.min(last,k+1)];
      // Ao puxar, o urso acompanha o dedo sem pular para outro segmento.
      const ox=a+(endX-a)*part,oy=b+(endY-b)*part,hold=d&&n&&!g.won;
      const [nx,ny]=g.points[Math.min(n,count-1)],rx=nx-ox,ry=ny-oy;
      const follow=hold?Math.max(0,Math.min(.9,((d.x-ox)*rx+(d.y-oy)*ry)/(rx*rx+ry*ry||1))):0;
      const x=ox+rx*follow,y=oy+ry*follow;
      if(hold&&follow>.15)line(ox,oy,x,y,6,'#7fefcd');
      shadow(x,y+42,44);
      toy('ursinho',x,y-30*Math.sin(Math.PI*part),133);
      if(g.won){
        const rise=Math.min(1,(u-.32)*1.7);
        if(rise>0){
          box(x-66,y+6,132,51,14,'#b1467b');box(x-67,y+4,134,13,6,iv);
          for(let j=-1;j<=1;j++)star(x+j*37,y+35,10,sun);
          c.save();c.globalAlpha*=rise;
          text('Z',x+57,y-53-rise*16,37,iv);text('z',x+81,y-60-rise*25,26,iv);
          c.restore();
        }
      }
      break;
    }
    case 'cha':{
      const {phase,flavors,total}=g;
      const fruit=phase==='fruit',cups=phase==='cups',pour=phase==='pour',snack=phase==='snack';
      const sauce=['#f15e83','#ed8b29','#42ab77'];
      const pot=(k,x,y,w,tilt=0)=>{
        obj('pot',k,x,y,w,w,tilt);
        if(!tilt){
          dot(x,y+w*.067,w*.139,iv);
          toy(teaFruit[k],x,y+w*.06,w*.22);
        }
      };
      // Salão da Boutique, toalha e beirada da mesa em planos distintos.
      Roupas52.cenario(c,'cha');
      if(!fruit)g.guests.forEach((k,i)=>{
        const x=side(i,total);
        box(x-47,78,94,126,40,'#a96452');box(x-40,84,80,113,35,'#ffbf78');
        const bob=g.lastSeat===i&&fx?.phase==='snack'?-19*jump:g.filled.has(i)?4*Math.sin(g.clock*2+i):0;
        toy(k,x,109+bob+pulo(i,22),Math.min(156,606/total));
      });
      box(0,167,720,321,15,'#b8674b');box(0,173,720,146,12,'#ffacb6');
      for(let x=-40;x<760;x+=73)path([[x,173],[x+37,173],[x+37+(x-360)*.16,319],[x+(x-360)*.16,319]],'#fff0cf5c');
      for(let i=0;i<3;i++)box(0,177+i*49,720,24,0,'#fff0cf5c');
      for(let i=0;i<18;i++)box(i*40,310,40,24,12,iv);
      box(0,334,720,146,0,'#ec9d69');
      for(let y=340;y<480;y+=48)line(0,y,720,y,4,'#ffd49b');
      const [from,to]=phase==='count'?[[],[]]:teaHint(g);
      const tools=cups?[0]:pour?range(flavors.length):range(3);
      const drag=d&&tools.find(j=>near(d.ox,d.oy,teaHome(g,j),91));
      const holding=drag!=null;
      const over=viva&&holding&&!fruit?teaTarget(g,d.x,d.y):-1;
      const aim=over>=0&&(
        cups&&!marked.has(over)||pour&&!g.filled.has(over)&&g.orders[over]===drag||
        snack&&!g.served.has(over)&&g.snacks[over]===drag
      );
      if(fruit){
        flavors.forEach((k,i)=>{
          const [x,y]=teaPot(g,i);
          shadow(x,252,97);pot(k,x,y,213);
          if(g.steeped.has(i))mark(x+53,y+54);
          else{
            glowing(x,y+11,44);
            toy(teaFruit[k],x,y+11,74);
          }
        });
      }else for(let i=0;i<total;i++){
        const [x,y]=teaSeat(g,i),k=flavors[g.orders[i]],r=Math.min(81,301/total);
        const done=g.filled.has(i),set=marked.has(i),served=g.served.has(i);
        shadow(x,264,r*.89);
        if(aim&&over===i)dot(x,y+18,r+9,'#43b89f',r*.62+9);
        obj('saucer',+set,x,y+18,r*2.02);
        if(set){
          const lift=fx?.phase==='cups'&&g.lastSeat===i?24*jump:0;
          const enche=aim&&pour&&over===i&&g.clock-d.desde>.38;
          obj('cup',done||enche?k:-1,x,y-9-lift,r*1.54);
          if(done)for(let l=-1;l<=1;l++){
            const a=(g.clock*.62+.33*l+1)%1;
            const b=x-8+l*12;
            c.save();c.globalAlpha=.72*(1-a);
            c.beginPath();c.moveTo(b,y-32);c.bezierCurveTo(b+9,y-40,b-9,y-46,b+5*Math.sin(a*7),y-62);
            c.strokeStyle=iv;c.lineWidth=3;c.stroke();c.restore();
          }
        }else{
          dot(x,y+9,26,iv);text('+',x,y+10,43,'#bd564f');
        }
        if(pour&&!done&&!(aim&&i===over)||snack&&g.snacks[i]!==-1&&!served){
          const [a,b]=requestBubble(g,i);
          path([[a-18,b+15],[a-23,b+47],[a+11,b+25]],iv);
          dot(a,b,37,pour?sauce[k]:pink);dot(a,b,32,iv);
          toy(pour?teaFruit[k]:teaSnacks[g.snacks[i]],a,b,52);
        }
        if(served){
          obj('saucer',0,x,283,90);
          toy(teaSnacks[g.snacks[i]],x,271,71);
        }
      }
      if(phase==='count')numChoices();
      else{
        const piece=(j,x,y)=>{
          if(cups)obj('cup',-1,x,y,126);
          else if(pour)pot(flavors[j],x,y,163);
          else toy((fruit?teaFruit:teaSnacks)[j],x,y,99);
        };
        for(const j of tools){
          const [x,y]=teaHome(g,j),matched=fruit&&g.steeped.has(flavors.indexOf(j))||snack&&g.served.has(g.snacks.indexOf(j));
          token(x,y,pour?184:148,118,matched?'#b6e5ce':iv);
          if(j!==drag)piece(j,x,y);
          if(matched)mark(x+54,y+34);
        }
        if(cups){
          pot(flavors[0],154,393,172);
          flag(568,399,marked.size+' / '+total);
        }
        if(holding&&!(aim&&pour))piece(drag,d.x,d.y-38);
        else if(!fx)gesture(from,to);
      }
      if(fx?.phase==='pour'&&!holding||aim&&pour){
        const seat=aim?over:g.lastSeat;
        const [x,y]=teaSeat(g,seat),k=flavors[g.orders[seat]],dir=x>360?-1:1;
        const tilt=aim?4:Math.round(4*Math.min(1,jump*1.75));
        c.save();c.translate(x,y-21);c.scale(dir,1);
        if(tilt>=3){
          line(6,-59,0,-7,9,sauce[k]);
          dot(0,-7,19,sauce[k],6);
        }
        pot(k,64,-83,138,tilt);c.restore();
      }
      break;
    }
    case 'contas':{
      Roupas52.cenario(c,'jogos');box(196,8,328,102,18,'#1f1a3d');box(203,15,314,88,12,'#5fd6ff');token(360,59,303,77,'#221d45');text(g.one+(g.minus?' − ':' + ')+g.two+' = '+(g.won?g.total:'?'),360,61,46,iv);
      const item=pecas52[v][0],q=g.one+(g.minus?-n:n);
      dot(360,240,302,'#2f2858',74);dot(360,228,303,'#ffcf5c',73);dot(360,225,288,'#efe6ff',65);dot(360,226,262,'#d9ccf6',55);
      const oldCount=fx?.add?q+(g.minus?1:-1):q;
      const held=d&&n<g.two?range(g.minus?q:g.two).map(i=>({
         i,r:distance(d.ox,d.oy,g.minus?[fruit45(i,q),207]:[side(i,g.two),394])
       })).sort((a,b)=>a.r-b.r).find(({i,r})=>r<(g.minus?65:89)&&!marked.has(i))?.i:null;
      const dropped=viva&&held!=null&&(g.minus?near(d.x,d.y,[360,397],119):d.y>=110&&d.y<=318&&d.x>=50&&d.x<=670);
      for(let j=0;j<q;j++){
        const x=fruit45(j,q),size=spacing(q)*.92;
        const before=fruit45(fx?.add&&g.minus&&j>=g.taken?j+1:j,oldCount);
        const arriving=!g.minus&&fx?.add&&j===q-1;
        const X=fly(arriving?fx.x:before,x);
        if(g.minus&&held===j)target45(x,207,42);
        else toy(item,X,(arriving?fly(fx.y-19,207)-24*jump:207)+pulo(j*.6,20),size);
        if(!arriving||t>.46){
          dot(X,278,18,arriving?'#227e74':ink);
          text(j+1,X,279,24,iv);
        }
      }
      if(n===g.two){
        numChoices();
        if(g.errors>0)target45(...pos(g.opts.indexOf(g.total)),74);
      }else{
        if(g.minus){
          toy('caixaBlocos',360,392,219,150);
          for(let j=0;j<n-(fx?.add?1:0);j++)toy(item,360+51*(j-(n-1)/2),390,68);
          if(g.clock-g.touchTime>2.1&&!d){
            target45(fruit45(0,q),207,50);gesture([fruit45(0,q),293],[360,383]);
          }
        }else{
          for(let j=0;j<g.two;j++)if(!marked.has(j)){
            const x=side(j,g.two);token(x,396,140,118);if(held!==j)toy(item,x,390,92);
          }
          const first=range(g.two).find(k=>!marked.has(k));
          if(g.clock-g.touchTime>2.1)gesture([side(first,g.two),394],[360,209]);
        }
        flag(616,59,n+' / '+g.two,'#b8478f');
        if(g.minus&&fx?.add)toy(item,fly(fx.x,360),fly(fx.y-19,388)-24*jump,67);
        if(held!=null){
          toy(item,d.x,d.y-19,90);if(dropped)mark(d.x+39,d.y-48);
        }
      }
      break;
    }
    case 'cultivar':{
      outside();Roupas52.cenario(c,'horta');shadow(360,423,146);box(253,299,214,126,39,'#c86048');box(237,286,246,44,14,'#fb9161');dot(360,289,119,'#944a35',26);
      if(n||cover){
        const t=cover||n>=3?1:n===1?g.grow||0:0;
        line(360,291,360,249-t*115,14,'#2c9067');
        for(const j of [-1,1])dot(360+40*j,263-52*t,45,'#46b963',18);
        girassol52(360,243-t*110,12+t*78);
      }
      const leva=d&&n<2&&near(d.ox,d.oy,n?[585,289]:[134,332],100);
      if(!n&&!cover){glowing(134,332,75);if(!leva)muda52(134,332,112)}
      if(n===1&&!leva)glowing(585,289,75);
      if(n<3&&!(leva&&n))toy('regador',585,289,152);
      if(n===1&&!leva&&g.clock-g.touchTime>3)gesture([585,289],[380,220]);
      if(!n&&!leva&&g.clock-g.touchTime>3)gesture([134,332],[360,270]);
      if(n===3&&!cover&&g.level>1)flag(601,388,marked.size+' / '+g.flowers.length);
      const bee=(x,y)=>{
        shadow(x,y+39,32);
        for(let k of [-1,1])dot(x+12*k,y-20,15,iv,22+8*Math.cos(t*23));
        dot(x,y,37,sun,28);
        for(const k of [-18,0])line(x+k,y-20,x+k,y+20,10,ink);dot(x+22,y-5,5,ink)};
      if(n===3||cover){
        if(!cover&&g.level>1)g.flowers.forEach(([x,y],i)=>{
          if(i)flower(x,y,59,colors[(v+i)%5]);
          if(marked.has(i))mark(x,y);else {dot(x,y,23,i===marked.size?sun:iv);text(i+1,x,y,32)}
        });
        if(!marked.size&&!cover&&!(d&&near(d.ox,d.oy,[99,161],90)))glowing(99,161,55);
        const pos=j=>j<0?[99,161]:g.flowers[j];
        if(g.home){
          const [X,Y]=hive;
          line(X,Y-130,X,Y-44,7,'#74523b');
          line(0,Y-126,X+43,Y-126,17,'#85583b');
          dot(X-33,Y-144,25,'#519b46',11);
          for(let i=0;i<5;i++){
            const w=42+24*Math.sin(i*.72),y=Y-55+i*24;
            dot(X,y+5,w,'#ba6127',24);dot(X,y,w,sun,22);
          }
          dot(X,Y+20,22,'#7d442a');
          if(g.won){sparkle(X,Y+23,79);mark(X,Y-47)}
          else path([[X-21,Y-109],[X+21,Y-109],[X,Y-80]],iv);
        }
        const [x,y]=pos(marked.size-1),moving=fx?.n===3&&marked.size;
        if(g.won&&g.home){bee(fly(x,hive[0]),fly(y,hive[1])-56*jump);break}
        if(d&&near(d.ox,d.oy,[x,y],90))bee(d.x,d.y-26);
        else if(moving){
          const [a,b]=pos(marked.size-2);
          for(let j=1;j<=6;j++){
            const v=Math.max(0,u-j*.06);
            dot(a+(x-a)*v,b+(y-b)*v-54*Math.sin(v*Math.PI),7-j,sun);
          }
          bee(fly(a,x),fly(b,y)-54*Math.sin(u*Math.PI));sparkle(x,y,74);
        }else bee(x,y);
      }
      if(leva){
        const pour=n&&viva&&regando(g,d.x,d.y);
        if(pour){
          // A água sai do bico, cai no vaso e respinga.
          const X=d.x-11,Y=d.y-40,chao=Math.max(Y+30,286);
          for(let i=0;i<14;i++){
            const q=(g.clock*2.1+i/14)%1,a=(i%5-2)*9;
            dot(X+a*(.5+q),Y+(chao-Y)*q*q,4,i%3?'#4cc5f4':'#d6f6ff',8);
          }
          for(let i=0;i<4;i++){const q=(g.clock*3+i/4)%1;dot(X+(i-1.5)*17*(1+q),chao-13*Math.sin(q*Math.PI),4*(1-q)+1,'#a5e9ff')}
        }
        if(n){
          c.save();c.translate(d.x+(pour?62:0),d.y-(pour?74:34));c.rotate(pour?-.42+.05*Math.sin(g.clock*9):0);
          toy('regador',0,0,137);c.restore();
        }else muda52(d.x,d.y-34,122);
      }
      break;
    }
    case 'tempo':{
      const preview=cover&&g.level>1;
      const showPrevious=!d&&fx?.phase==='weather'&&fx.add&&t<.68&&!g.won;
      const w=preview?(g.level-2)%3:showPrevious?fx.v:v;
      const action=preview||g.phase==='weather'||showPrevious;
      const complete=g.won||showPrevious;
      const points=actions45[w];
      const grip=action&&d&&near(d.ox,d.oy,points[0],84);
      const q=complete?1:preview?.5:grip?gear45(d,points):0;
      const time=g.clock;
      outside(w===2,!w);Roupas52.cenario(c,'bosque');
      if(w===1)toy('sol',588,88+5*Math.sin(time*2),138);
      else for(let j=0;j<58;j++){
        const x=19+j*181%708+Math.sin(time+j)*9,y=(j*67+time*(w?34:185))%334;
        if(w===2)star(x,y,6,iv);
        else if(!action||x<170||x>450||q<.6||y<82)line(x,y,x-7,y+13,5,'#baf6ff');
      }
      if(w===0){
        dot(569,287,105,'#4ba4c1',19);dot(572,284,91,'#91daf4',12);
        for(let j=0;j<3;j++)dot(511+j*59,282+j%2*7,9+5*Math.sin(time*5+j),iv,2);
      }else if(w===2){
        for(let j=0;j<5;j++)dot(433+j*70,315,56,iv,21+j%2*12);
        shadow(541,310,89);prop45('snow',541,254,170,148);
        // O boneco já começa sem cabeça: colocar a cabeça é a brincadeira da segunda parte.
        if(g.level===1||complete||cover)prop45('head',541,162,109,126);
        else if(!action){shadow(646,312,40);prop45('head',648,277,74,86)}
      }
      if(g.level>1)flag(84,34,Math.min(n+(complete?0:1),g.level)+' / '+g.level);
      const item=['guarda-chuva','chapéu','cachecol'];
      if(!action&&!complete){
        shadow(360,309,109);Objetos.fit(c,Bonecos.person('lorena',{traje:'lorena'},0),360,177,218,268);
        choices(3,(i,x,y)=>g.kit[i]===2?cachecol52(x,y-6,100):toy(item[g.kit[i]],x,y,120));
        if(!d&&time-g.touchTime>3.5)gesture(pos(g.kit.indexOf(w)),[360,182]);
        break;
      }
      const x=w===2?277:297,y=w===2?219:279;
      if(w===1){
        for(const a of [110,476]){
          line(a,26,a,380,19,'#644965');line(a-2,26,a-2,377,9,'#d9a66c');
        }
        const awning=shelter45('awning',Math.round(q*8));
        Objetos.fit(c,awning,295,12+197*awning.h/awning.w,394,235);
        dot(293,385,74+114*q,'#33436359',17+25*q);
      }
      shadow(x,y+107,99);Objetos.fit(c,Bonecos.person('lorena',{traje:'lorena'},0),x,y+(w?0:pulo(0,12)),186,214);
      if(!w){
        const X=384-76*q,width=96+176*q;
        line(373,284,X,89,15,ink);line(373,284,X,89,6,iv);
        path([[373,277],[373,296],[362,304],[352,292]],pink,11);
        prop45('umbrella',X,88,width,159,q);
      }else if(w===1)toy('chapéu',x,y-82,125);
      else{
        const Y=y+19;
        line(x+16,Y,x+28,Y+40,18,'#be3e68');line(x+19,Y+32,x+35,Y+29,5,iv);
        path([[x-32,Y-4],[x-24,Y],[x,Y+4],[x+24,Y],[x+32,Y-4]],'#f7618e',15);
      }
      if(complete){
        sparkle(...points[1],112);if(w===2)mark(628,96);else mark(...points[1]);
      }else if(w!==2){
        slide45(points,q,grip);
      }else{
        const [from,to]=points;
        target45(...to,54,grip&&near(d.x,d.y,to,90));
        const X=grip?d.x:from[0],Y=grip?d.y-15:from[1];
        if(!grip){shadow(X,Y+56,55);gesture(from,to)}
        prop45('head',X,Y,112,127);
      }
      break;
    }
    case 'sequencia':{
      Roupas52.cenario(c,'atelie');
      const high=g.level>=4,r=high?34:44,active=g.gaps[n];
      box(32,310,656,163,41,'#6c4387');box(32,301,656,163,41,'#ebc1db');
      path([[0,36],...g.neck,[720,36]],'#784280',15);
      path([[0,33],...g.neck,[720,33]],iv,7);
      const k=d?range(3).find(i=>near(d.ox,d.oy,pos(i),93)):null;
      for(const [i,[x,y]] of g.neck.entries()){
       if(g.gaps.includes(i)&&!g.placed.has(i)){
         dot(x,y+6,r,'#5c427c55');dot(x,y,r,i===active?sun:iv);
         text('?',x,y+2,r,grape);
         if(i===active)target45(x,y,r+7,k===g.a[g.seq[i]]);
       }else{
         const arrived=fx?.add&&g.gaps[n-1]===i;
         bead(arrived?fly(fx.x,x):x,(arrived?fly(fx.y,y)-27*jump:y)+pulo(i*.7,15),g.a[g.seq[i]],r);
         if(arrived)sparkle(x,y,48);
       }
      }
      if(high){
        const pattern=g.seq.slice(0,4);
        token(360,48,255,72,'#76589f');
        for(let j=0;j<4;j++)bead(270+j*60,47,g.a[pattern[j]],26);
      }else star(360,48,37,sun);
      for(let i=0;i<3;i++){
        const [x,y]=pos(i);dot(x,y,62,'#8a4d80');
        bead(x,y,i,54)
      }
      if(k!=null)bead(d.x,d.y-21,k);
      if(!g.won&&!d&&g.clock-g.touchTime>4)gesture(pos(g.a[g.seq[active]]),g.neck[active]);
      break;
    }
    case 'musica':{
      Roupas52.cenario(c,'cabine');for(let j=0;j<5;j++)line(0,37+24*j,720,37+24*j,3,'#ffffff2e');
      // As barrinhas do som pulam junto com a nota.
      for(let j=0;j<24;j++){const h=8+(g.lit>=0?26:9)*Math.abs(Math.sin(j*1.7+(g.clock||0)*7));box(j*30+4,150-h,20,h,4,['#ff7fa655','#5fd6ff55','#ffe06b55'][j%3])}
      // A placa diz de quem é a vez: alto-falante para escutar, mãozinha para tocar.
      const ouve=!!g.playing,bate=ouve||g.won?0:4*Math.sin((g.clock||0)*4);
      token(158,84,236,86+bate,ouve?'#7a5aa8':aqua);
      if(ouve){
        path([[66,74],[78,74],[94,58],[94,110],[78,94],[66,94]],iv);
        for(let j=0;j<2;j++){c.beginPath();c.arc(98,84,14+13*j,-.75,.75);c.lineWidth=6;c.strokeStyle=(g.lit>=0||j===0)?sun:'#ffffff55';c.stroke()}
        text('ESCUTE',194,86,27,iv);
      }else{
        box(72,62,14,44,7,iv);box(72,82,46,28,12,iv);for(let j=0;j<3;j++)box(85+j*11,78,12,22,6,iv);
        text('SUA VEZ',194,86,26,iv);
      }
      dot(360,90,57,iv);path([[343,58],[389,90],[343,122]],ouve?'#c9bfd6':aqua);
      const gap=260/g.seq.length;
      for(let j=0;j<g.seq.length;j++){
        // Cada nota tocada vira uma estrela da cor da tecla.
        const x=433+gap*(j+.5),rr=Math.min(31,gap*.48),toca=ouve&&g.ouve===j&&g.lit>=0||!ouve&&j===n&&!g.won;
        if(toca)dot(x,89,rr+4,'#ffffff55');
        star(x,89+pulo(j*.5,15),rr+(toca?3:0),j<n&&!ouve?colors[g.seq[j]]:toca?iv:'#c895ca');
      }
      box(24,154,672,295,42,ink);for(let i=0;i<3;i++){
       const x=156+204*i;token(x,296+(g.lit===i?6:0),184,245,g.lit===i?sun:g.playing?'#e2d5e6':iv);
       // Cada tecla é um disco do DJ, que gira enquanto a nota toca.
       dot(x,318,78,'#1c1733');for(const q of [70,62,54]){c.beginPath();c.arc(x,318,q,0,Math.PI*2);c.lineWidth=2;c.strokeStyle='#4b4168';c.stroke()}
       const roda=(g.lit===i?6:.4)*(g.clock||0);for(const a of [0,Math.PI]){c.beginPath();c.arc(x,318,66,roda+a,roda+a+.6);c.lineWidth=8;c.strokeStyle='#ffffff40';c.stroke()}
       dot(x,318,46,colors[i]);text(['DÓ','MI','SOL'][i],x,320,33,i===2?ink:iv)
      }
      for(const x of [258,462]){box(x-14,176,28,112,10,'#1c1733');line(x,190,x,274,5,'#6b5c98');box(x-16,204+(x>360?26:0),32,15,5,'#5fd6ff')}break;
    }
    case 'cozinhar':{
      room('#fdaca1');const {rec,phase}=g;
      // Toldo da padaria da Vovó Jô.
      box(0,0,720,12,0,'#c4544c');for(let j=0;j<18;j++){c.beginPath();c.ellipse(j*41+20,12,20.5,15,0,0,Math.PI);c.fillStyle=j%2?iv:'#e2675c';c.fill()}
      if(phase!=='escolha'){
        for(let k=0;k<10;k++){
          box(k*74-2,230,71,70,6,'#ffe8cf');
          path([[k*74+34,248],[k*74+51,265],[k*74+34,282],[k*74+17,265]],'#f8b691');
        }
        box(0,300,720,14,4,'#bd6948');
        if(['ingredientes','mexer','pizza','forma'].includes(phase)){
          for(const x of [64,656]){
            box(x-42,184,84,15,6,'#ab5944');
            toy(x<360?'pao':'farinha',x,154,66);
          }
        }
      }
      function pizzaDish(x,y,w){
        obj('pizza',0,x,y,w,w);
        for(const [X,Y,k] of g.toppings)
          toy(k?'queijo':'tomate',x+(X-360)*w/490,y+(Y-179)*w/490,w*.153);
      }
      function cooked(x,y,w,recipe=rec){
        if(recipe.id==='pizza')pizzaDish(x,y,w);
        else if(recipe.id==='biscoito'){
          for(const i of [-1,0,1])toy(recipe.id,x+i*w*.276,y+(i===0?.13:-.04)*w,w*.43);
        }else obj(recipe.id,0,x,y,w,w);
      }
      const ingredient=(key,x,y,size)=>{toy(key,x,y-10,size*.92);text(ING[key],x,y+53,18,ink)};
      if(!rec){
        RECIPES.forEach((recipe,j)=>{
          const [x,y]=cookPos(j);token(x,y,187,203);
          cooked(x,y-15,148,recipe);
          if(recipe.steps.includes('enfeite'))toy('morango',x,y-47,49);
          text(recipe.n,x,y+72,25);
        });
        break;
      }
      if(phase==='ingredientes'||phase==='mexer'){
       const mix=phase==='mexer';if(!mix)rec.ing.forEach(([k,m],i)=>{
        const x=side(i,g.amount.length);token(x,58,145,89,g.amount[i]===m?'#9af2d4':iv);
        toy(k,x-32,55,66);text(g.amount[i]+'/'+m,x+33,58,29);
        token(x,395,148,129);ingredient(k,x,384,91);
        if(g.amount[i]===m)mark(x+51,353);
       });
       else {box(194,411,332,29,15,ink);box(199,416,322*Math.min(1,g.angle/g.spin),19,10,aqua)}
       const y=mix?217:188;
       shadow(360,y+122,141);obj('bowl',+mix,360,y+29,282);
       const a=(g.spoon||0)-(fx?.phase==='mexer'?2.2*(1-u):0);
       if(mix){
         for(let i=0;i<5;i++){
           c.beginPath();c.ellipse(360,y,42+17*i,18+8*i,0,a+i*.9,a+i*.9+4.6);
           c.lineWidth=5;c.strokeStyle=i%2?'#fff0bf':'#d89b52';c.stroke();
         }
         for(let i=0;i<8;i++)dot(360+91*Math.sin(a+4*i),y+41*Math.cos(a+4*i),8,iv);
       }
       else{
         const contents=rec.ing.flatMap(([key],j)=>Array(g.amount[j]).fill(key));
         const gap=Math.min(45,189/Math.max(1,contents.length-1));
         contents.forEach((k,j)=>toy(k,360+(j-(contents.length-1)/2)*gap,y+(j%2?13:-12),57));
       }
       if(fx?.phase==='ingredientes'){
         const i=range(g.amount.length).find(j=>Math.abs(side(j,g.amount.length)-fx.ox)<82);
         if(i!=null)toy(rec.ing[i][0],fly(fx.x,360),fly(fx.y-34,y)-39*jump,88*(1-u));
       }
       if(mix){
         // Uma seta na borda mostra o giro, em torno do centro da tigela.
         c.beginPath();c.ellipse(360,228,173,132,0,-2.8,-.32);
         c.lineWidth=10;c.strokeStyle=iv;c.stroke();
         path([[503,156],[526,189],[535,151]],iv);
         c.save();c.translate(360+74*Math.cos(a),y+41*Math.sin(a));c.rotate(.53+.18*Math.cos(a));
         line(0,0,0,-109,17,'#924d31');line(-3,-20,-3,-109,7,'#e6984e');
         dot(0,-5,23,'#ae693c',29);dot(0,3,23,'#ffda8d',14);c.restore();
       }
       else if(!d){
         const j=g.amount.findIndex((q,i)=>q<rec.ing[i][1]);
         gesture(pos(j,g.amount.length),[360,y]);
       }
       else if(d){const j=g.amount.findIndex((_,i)=>near(d.ox,d.oy,pos(i,g.amount.length),81));if(j>=0)toy(rec.ing[j][0],d.x,d.y-34,105)}
      }else if(phase==='forma'){
       dot(360,223,264,'#e49c50',143);dot(360,214,264,'#fcca89',141);
       stamp.forEach(([x,y],i)=>{dot(x,y,58,iv);if(marked.has(i))toy('biscoito',x,y,99);else dot(x,y,51,'#f5b462')});
       const X=d?d.x:fx?.phase==='forma'?fly(fx.x,360):360,Y=d?d.y:fx?.phase==='forma'?fly(fx.y,404):404;
       dot(X,Y,54,'#5698aa',39);dot(X,Y-11,53,'#a9eff1',39);
       dot(X,Y-12,44,'#39728d',32);dot(X,Y-8,40,iv,27);
       gesture([360,404],stamp.find((_,i)=>!marked.has(i)));
      }else if(phase==='pizza'){
       const toppings=['tomate','queijo'];
       const topping=(k,x,y,size)=>toy(toppings[k],x,y,size);
       const held=d&&[0,1].find(k=>near(d.ox,d.oy,pos(k,2),91));
       shadow(360,289,220);
       obj('pizza',0,360,179,490,330);
       g.toppings.forEach(([x,y,k],j)=>{
         if(marked.has(j)){
           shadow(x,y+19,28);
           topping(k,x,y,74);
           if(fx?.phase==='pizza'&&fx.index===j)sparkle(x,y,44);
         }else{
           dot(x,y,37,iv);dot(x,y,33,'#fbd8ab');
           topping(k,x,y,47);
           dot(x+24,y+15,14,ink);text('+',x+24,y+16,24,iv);
         }
       });
       for(let k=0;k<2;k++){
         const [x,y]=pos(k,2);token(x,y,160,115);
         if(k!==held)topping(k,x,y,104);
       }
       const first=g.toppings.find((_,j)=>!marked.has(j));
       if(held!=null)topping(held,d.x,d.y-32,103);
       else gesture(pos(first[2],2),first);
      }else if(['forno','tempo','assando'].includes(phase)){
       const wait=phase==='assando',timer=phase==='tempo';
       const raw=(x,y,size)=>{
         dot(x,y+12,size*.5,ink,size*.16);
         dot(x,y+6,size*.5,'#a4bbc1',size*.16);
         if(rec.id==='pizza')pizzaDish(x,y-8,size*.83);
         else if(rec.id==='biscoito'){
           for(const a of [-1,0,1])toy('biscoito',x+a*size*.27,y-6+8*(a===0),size*.29);
         }else dot(x,y-6,size*.41,'#fac981',size*.18);
       };
       shadow(502,426,185);obj('oven',+wait,504,231,379,414);
       if(wait||timer){
         // A massa fica no lugar, cresce e doura.
         const w=g.grow||0;
         if(wait&&w>.5){dot(504,366,88,ink,22);dot(504,361,88,'#a4bbc1',22);cooked(504,336,118+26*Math.min(1,(w-.5)*3))}
         else raw(504,342-4*Math.sin(w*12),181+18*w);
         // O mesmo relógio mostra a distância já girada e a espera pelo lanche.
         const [x,y]=clockHub,a=wait?Math.PI*2*(g.grow||0):g.dial;
         const goal=wait?Math.PI*2:g.goal;
         dot(x,y+10,135,'#924f61');dot(x,y,136,'#ffb74b');dot(x,y,125,iv);
         dot(x,y,102,'#f7e2bd');dot(x,y,80,iv);
         for(let i=0;i<30;i++)dot(...dialPoint(i*Math.PI/15),3,'#b97a63');
         const arc=(from,to,col)=>{
           c.beginPath();c.arc(x,y,91,from-Math.PI/2,to-Math.PI/2);
           c.lineWidth=14;c.strokeStyle=col;c.stroke();
         };
         arc(0,goal,'#9ddcd1');arc(0,a,'#1a9e8a');
         if(timer){
           if(g.guide)for(let b=a+.1;b<goal;b+=.21)dot(...dialPoint(b),4,ink);
           const [X,Y]=dialPoint(goal);
           dot(X,Y,32,ink);star(X,Y,29,sun);
           if(goal-a>.62){
             const at=a+.34+.13*Math.sin(g.clock*5);
             const [p,q]=dialPoint(at);
             c.save();c.translate(p,q);c.rotate(at);
             path([[-5,-9],[5,0],[-5,9]],ink,6);c.restore();
           }
         }
         const [X,Y]=dialPoint(a);
         line(x,y,X,Y,20,ink);line(x,y,X,Y,11,pink);
         dot(x,y,36,ink);dot(x,y,29,aqua);dot(x-8,y-8,11,'#88e5c4');
         if(timer){dot(X,Y,27,ink);dot(X,Y,21,pink);dot(X-5,Y-5,8,'#ffa59b')}
       }else{
         const held=d&&near(d.ox,d.oy,[145,262],122);
         shadow(145,311,106);
         raw(held?d.x:145,held?d.y-22:262,214);
         if(!held){
           glowing(504,343,38);text('+',504,344,58,ink);
           gesture([217,262],[454,319]);
         }
       }
      }else{
       const piping=phase==='cream';
       obj('saucer',1,360,278,536,329);
       const flat=rec.id==='biscoito'||rec.id==='pizza';
       shadow(360,flat?284:318,174);
       cooked(360,flat?259:219,409);
       if(rec.steps.includes('enfeite')){
         g.cream.forEach(([x,y],i)=>{
           if(g.flourishes.has(i)){
             shadow(x,y+16,29);
             obj('cream',0,x,y,62,62);
           }else if(piping){
             dot(x,y,26,ink);star(x,y,24,sun);
           }
         });
         if(piping){
           const held=d&&near(d.ox,d.oy,[360,401],95);
           if(!held){
             token(360,403,167,113);
             gesture([360,401],g.cream.find((_,j)=>!g.flourishes.has(j)));
           }
           c.save();c.translate(held?d.x+32:360,held?d.y-44:404);c.rotate(.64);
           path([[-13,21],[13,21],[6,59],[-6,59]],ink);
           path([[-42,-32],[42,-32],[12,35],[-12,35]],'#c34374');
           path([[-42,-32],[29,-32],[6,35],[-12,35]],'#ff85af');
           path([[-41,-31],[40,-31],[30,-11],[-30,-11]],'#ffdddc');
           path([[-39,-34],[0,-67],[39,-34]],'#f06197');
           line(-32,-34,32,-34,10,sun);
           c.restore();
         }else{
           berries.forEach(([x,y],j)=>{
             if(phase==='servir'||marked.has(j))toy('morango',x,y-18-(j===fx?.index?79*(1-u):0),75);
             else{glowing(x,y,37);text('+',x,y,49,pink)}
           });
           if(phase==='enfeite'){
             toy('morango',d?.x??360,d?.y??421,96);
             gesture([360,421],berries.find((_,i)=>!marked.has(i)));
           }
         }
       }
       if(phase==='servir')flag(360,419,'LEVAR',aqua);
      }break;
    }
   }
   if(g.guide&&!g.won&&!(id==='cozinhar'&&g.phase==='tempo')){
     const [[a,b],[x,y]]=g.guide;
     const length=Math.hypot(x-a,y-b),angle=Math.atan2(y-b,x-a);
     c.save();c.translate(a,b);c.rotate(angle);
     const tip=length-(id==='estrelas'||id==='mover'?38:13);
     for(let j=id==='estrelas'||id==='mover'?47:19;j<tip-20;j+=17){dot(j,0,7,ink);dot(j,0,4,sun)}
     path([[tip-15,-13],[tip,0],[tip-15,13]],ink,14);
     path([[tip-15,-13],[tip,0],[tip-15,13]],sun,8);c.restore();
   }
   if(g.certo52&&!g.won){
     const {pts,u:q}=g.certo52,len=g.tiles?.length||g.list?.length||3,rr=id==='musica'?68:id==='sequencia'&&g.level>3?46:Math.min(64,300/len);
     c.save();c.globalAlpha=Math.min(1,7*q,4*(1-q));
     for(const [x,y] of pts){
       const w=rr+6*Math.sin(q*22);
       for(const [k,col] of [[15,iv],[8,'#1ab58b']]){c.lineWidth=k;c.strokeStyle=col;c.beginPath();c.arc(x,y,w,0,Math.PI*2);c.stroke()}
     }
     c.restore();
   }
 }
 function resume(g){
   if(g.id==='cozinhar')g.phase=postBake(g);
   else g.n++;
 }

 // Próximo gesto, no espaço 720 × 480. Um ponto só é um toque.
 function gesto(g){
   if(g.won||g.wait||g.playing||g.wrong>=0)return null;
   if(g.care)return Cuidados.gesto(g);
   const {id,n,v,marked}=g,len=g.tiles?.length||g.list?.length||3,livre=k=>!marked.has(k);
   const ordem=j=>g.points[g.seq.indexOf(j)];
   switch(id){
    case 'frutas':
      if(g.phase==='press')return [lever,[lever[0],lever[1]+146]];
      if(g.phase==='serve')return [jug,cup(g.order[g.served],g.cups)];
      if(n===g.total)return [[360,386]];
      return [g.orchard.find((_,j)=>livre(j)&&!g.other.includes(j)),[360,372]];
    case 'estrelas':return [ordem(Math.max(0,n-1)),ordem(Math.max(1,n))];
    case 'mover':return [g.points[Math.max(0,n-1)],g.points[Math.max(1,n)]];
    case 'bolhas':return [ordem(n)];
    case 'correio':return g.raise?flag45(v):[[360,391],[side(v),190]];
    case 'palavras':case 'silabas':{
      const l=g.parts.length;
      if(g.phase==='clap')return [[side(g.claps,l),236]];
      if(g.phase==='count')return [pos(g.choices.indexOf(l))];
      const j=g.parts.findIndex((_,i)=>!g.done?.has(i));
      return [pos(g.tiles.findIndex((t,k)=>t===g.parts[j]&&livre(k)),len),[side(j,l),238]];
    }
    case 'pintar':
      if(g.phase==='color')return [pos(g.list.indexOf(missing(g)[0]),g.list.length),basin];
      if(g.phase==='stir')return Guia47.arco(basin[0],basin[1],62,48,1.15);
      {const [a,b]=petals.find((_,i)=>livre(i)&&g.inks[i]===g.v);return [[a-40,b+10],[a+38,b-10]]}
    case 'memoria':{
      const alvo=g.selected>=0?g.cards.findIndex((k,j)=>k===g.cards[g.selected]&&j!==g.selected):g.cards.findIndex((_,j)=>livre(j));
      return [g.grid.points[alvo]];
    }
    case 'bichos':case 'formas':{
      if(g.phase==='water')return [water45,tray45(range(len).find(i=>!g.watered.has(i)),len)];
      const m=g.ordered?g.a.indexOf(g.lineup?.[n]??n):range(len).find(livre);
      return g.turns?.[m]?[pos(m,len)]:[pos(m,len),[side(g.a[m],len),164]];
    }
    case 'guardar':{
      if(g.ribbons.length)return ribbon[g.ribbons[0]].slice(0,2);
      const k=g.ordered?g.lineup[n]:range(len).find(livre);
      return [pos(k,len),[side(things.findIndex(r=>r.includes(g.list[k]))),164]];
    }
    case 'arrumar':{const [,,from,to]=g.tasks[n];return to?[from,to]:[from]}
    case 'cha':return g.phase==='count'?[pos(g.opts.indexOf(g.total))]:teaHint(g);
    case 'contas':
      if(n===g.two)return [pos(g.opts.indexOf(g.total))];
      if(g.minus)return [[fruit45(0,g.one-n),207],[360,392]];
      return [[side(range(g.two).find(livre),g.two),394],[360,214]];
    case 'cultivar':{
      if(!n)return [[134,332],[360,261]];
      // Leva o regador e balança em cima do vaso até a flor abrir.
      if(n===1)return [[585,289],[400,215],...range(7).map(i=>[i%2?430:300,215])];
      const i=marked.size,de=i?g.flowers[i-1]:[99,161];
      return [de,g.home?hive:g.flowers[i]];
    }
    case 'tempo':return g.phase==='weather'?actions45[v].slice(0,2):[pos(g.kit.indexOf(v)),[360,v===2?188:112]];
    case 'sequencia':{const i=g.gaps[n];return [pos(g.a[g.seq[i]]),g.neck[i]]}
    case 'musica':return [[156+204*g.seq[n],293]];
    case 'cozinhar':switch(g.phase){
      case 'escolha':return [cookPos(g.level-1)];
      case 'ingredientes':return [pos(g.amount.findIndex((q,k)=>q<g.rec.ing[k][1]),g.amount.length),[360,206]];
      case 'mexer':return Guia47.arco(360,228,100,88,1.2);
      case 'forma':return [[360,411],stamp.find((_,i)=>livre(i))];
      case 'enfeite':return [[360,411],berries.find((_,i)=>livre(i))];
      case 'pizza':{const p=g.toppings.find((_,i)=>livre(i));return [pos(p[2],2),[p[0],p[1]]]}
      case 'forno':return [[145,262],[504,298]];
      case 'tempo':{const fim=g.goal+.12,q=8;return range(q+1).map(i=>dialPoint(g.dial+(fim-g.dial)*i/q))}
      case 'cream':return [[360,401],...g.cream.filter((_,i)=>!g.flourishes.has(i))];
      case 'servir':return [[360,225]];
    }
   }
   return null;
 }
 return {create,draw,keys,act,prompt,resume,gesto,passo,reacao,certo};
})();
