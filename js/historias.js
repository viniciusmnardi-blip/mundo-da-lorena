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
 const words=[['BO','LA','bola'],['CA','MA','cama'],['BO','LO','bolo'],['PA','TO','convidado_pato'],['LU','A','lua'],['GA','TO','convidado_gato'],['VA','SO','vaso'],['PE','RA','pera'],['MA','ÇÃ','maca'],['BU','LE','bule'],['RO','BÔ','robo'],['CA','SA','casinha'],['VE','LA','vela'],['U','VA','uva'],['O','VO','ovo'],
   ['PI','ÃO','piao'],['SO','FÁ','sofa'],['PEI','XE','peixe'],['PRA','TO','prato'],
   ['ME','SA','mesa'],['MI','LHO','milho'],['BAN','CO','banco'],['NI','NHO','ninho'],['QUEI','JO','queijo'],
   ['GO','TA','agua'],['GLO','BO','globo'],['BOI','A','boia'],['OS','SO','osso'],
   ['SOL','','sol'],['TREM','','trem'],['FLOR','','flor'],['MEL','','mel'],['SAL','','sal']];
 const friends=['convidado_coelho','convidado_gato','convidado_galinha','convidado_unicornio'];
 const meals=['cenoura','peixe','milho','capim'];
 const places=['cesta','bau','bandeja'],things=[['maca','pera','laranja'],['bola','trem','robo'],['bule','xicara','colher']];
 const side=(i,k=3)=>360+(i-(k-1)/2)*Math.min(218,655/k);
 const pos=(i,k=3)=>[side(i,k),399];
 const distance=(x,y,[u,v])=>Math.hypot(u-x,v-y);
 const near=(x,y,p,r=74)=>distance(x,y,p)<r;
 const range=n=>Array.from({length:n},(_,i)=>i);
 const orch=[[113,155],[224,92],[343,162],[467,90],[583,166]];
 // A numeração revela um desenho diferente em cada nível, sem cruzar as linhas.
 const skyPictures=[
   ['CASA',[[166,369],[166,214],[360,78],[554,214],[554,369]]],
   ['BARCO',[[108,242],[302,242],[302,71],[604,242],[509,369],[205,369]]],
   ['COROA',[[160,369],[107,117],[246,214],[360,75],[474,214],[613,117],[560,369]]],
   ['CORAÇÃO',[[360,376],[103,230],[135,85],[275,79],[360,180],[445,79],[585,85],[617,230]]],
   ['PEIXE',[[96,214],[217,91],[362,82],[482,163],[611,86],[611,367],[482,289],[362,369],[215,359]]]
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
 const alphabet=[['A','aviao'],['B','bola'],['C','carrinho'],['F','flor'],['M','morango'],['P','pera'],['R','robo'],['T','trem'],['U','ursinho']];
 const cardHints=['Ache dois desenhos iguais.','Qual sombra combina com o brinquedo?','Junte o número e as bolinhas.','Encontre o desenho e sua letra inicial.','Junte o número e a quantidade de frutas.'];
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
 function create(id,random=Math.random,level=1){
   if(id==='lavar')return Cuidados.create(level);
   const pick=n=>Math.floor(random()*n);
   const mix=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=pick(i+1);[b[i],b[j]]=[b[j],b[i]]}return b};
   const v=pick(3),a=mix(range(3)),b=mix(range(3));
   const g={id,level,v,a,b,n:0,won:false,drag:null,marked:new Set(),selected:-1,wait:false,lit:-1,angle:0};
   if(id==='frutas'){
     g.total=Math.min(5,level+1);
     g.phase='harvest';g.cups=Math.max(0,level-2);g.served=0;
     g.order=level===5?mix(range(g.cups)):range(g.cups);
     g.orchard=level===5?orch.concat([[169,230],[541,230]]):orch;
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
     const pool=mix(words.concat(longWords.map(([k,p,...rest])=>[p,rest.join(''),k])));
     g.mail=pool.filter(([p],i)=>pool.findIndex(([q])=>p[0]===q[0])===i).slice(0,3);g.word=g.mail[v][0][0];
     g.letters=[v];while(g.letters.length<level)g.letters.push((g.letters.at(-1)+1+pick(2))%3);
   }
   if(id==='formas'||id==='bichos'){
     const shapes=id==='formas',max=shapes?5:4;
     const len=shapes?Math.min(5,3+Math.floor(level/2)):level>=3?4:3;
     g.list=mix(range(max)).slice(0,len);g.a=mix(range(len));
     g.ordered=shapes?level===3||level===5:level===2||level>=4;
     if(id==='bichos'&&level===5)g.lineup=mix(range(len));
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
     const set=mix(alphabet).slice(0,level+2);
     // A pista e a resposta têm a mesma chave, mas são embaralhadas separadamente.
     g.faces=mix(set.flatMap(([letter,key],k)=>[false,true].map(other=>({key,other,letter,amount:k+1}))));
     g.cards=g.faces.map(face=>face.key);
     g.grid=memoryGrid(g.cards.length);
   }
   if(id==='arrumar'){
     g.tasks=tidy.filter(([,min])=>level>=min);
     g.toy=['trem','bola','robo','ursinho'][pick(4)];
   }
   if(id==='guardar'){
     const base=things.map(row=>row[pick(3)]);
     const extra=mix(things.flat().filter(t=>!base.includes(t)));
     g.list=mix(base.concat(extra.slice(0,level-1)));
     g.ordered=level===5;
     if(g.ordered)g.lineup=mix(range(g.list.length));
     g.ribbons=level===1?[]:level===5?[pick(2),2]:[level-2];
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
   if(id==='sequencia'){
     const pattern=[[0,1],[0,1,2],[0,0,1],[0,1,2,1],[0,1,1,2]][level-1];
     g.neck=level===1?beads:range(7).map(i=>[69+97*i,104+108*Math.sin(Math.PI*i/6)]);
     g.seq=g.neck.map((_,i)=>pattern[i%pattern.length]);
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
    case 'correio':return 'Arraste a carta até a letra '+g.word+'.';
    case 'formas':
      if(g.turns.some((t,k)=>t&&(!g.ordered||g.a[k]===g.n)))return 'Toque para girar. Depois, arraste a peça.';
      return g.ordered?'Encaixe a forma no círculo dourado.':'Encaixe as peças no submarino.';
    case 'pintar':return paintGuide(g);
    case 'memoria':return g.won?'Você encontrou todos os pares!':g.level>1?cardHints[g.level-1]:g.selected<0?'Vire uma carta.':'Ache o par dela.';
    case 'bichos':return g.ordered?'Sirva quem tem o prato dourado.':'Leve cada comida até seu bichinho.';
    case 'guardar':if(g.ribbons.length)return ribbon[g.ribbons[0]][2];if(g.ordered)return 'Guarde primeiro o item dourado.';return 'Guarde cada coisa com as suas amigas.';
    case 'arrumar':return g.won?'O quarto está arrumado!':g.tasks[n][4];
    case 'mover':return n?'Arraste o ursinho até o '+n+'.':'Arraste o ursinho pelos números até a cama.';
    case 'cha':return n<g.total?'Arraste a xícara até cada pratinho.':'Quantas xícaras você serviu?';
    case 'contas':return n<g.two?(g.minus?'Leve '+g.two+' para a cesta.':'Junte as frutas na bandeja.'):'Quanto é '+g.one+(g.minus?' menos ':' mais ')+g.two+'?';
    case 'cultivar':if(g.home)return g.won?'Mel na colmeia!':'Leve a abelha com o néctar até a colmeia.';if(n===3&&g.level>1)return 'Visite as flores na ordem dos números.';return ['Coloque a muda no vaso.','Regue a flor.','Espere abrir…','Leve a abelha até a flor.'][n];
    case 'tempo':return ['Que chuva! O que vamos abrir?','Vamos proteger a cabeça do sol?','Está nevando. Que tal aquecer o pescoço?'][v];
    case 'sequencia':return 'Arraste a próxima cor até o colar.';
    case 'musica':return g.playing?'Escute e veja quais teclas acendem.':'Repita as notas ou toque no triângulo para ouvir.';
    case 'cozinhar':return ({escolha:'Escolha uma receita.',ingredientes:'Coloque na tigela o que falta na receita.',mexer:'Mexa a massa em círculos.',forma:'Arraste o cortador até os círculos.',forno:'Leve a massa ao forno de brinquedo.',assando:'Espere o relógio tocar…',enfeite:'Arraste os morangos até os sinais de mais.',servir:'Toque no lanche para levar.'})[g.phase];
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
       near(x,y,[side(j,count),238],Math.min(92,326/count)));
     return i<0?null:[i,side(i,count),238];
   }
   if(id==='tempo')return k===g.v&&near(x,y,[360,190],145)?[0,360,190]:null;
   const match=id==='formas'||id==='bichos';
   let i;
   if(match){
     if(g.turns?.[k])return null;
     i=g.a[k];
     if(g.ordered&&i!==(g.lineup?.[g.n]??g.n))return null;
   }else if(id==='guardar')i=things.findIndex(row=>row.includes(g.list[k]));
   else return null;
   const cols=match?count:3,u=side(i,cols),r=Math.min(107,350/cols);
   if(id==='bichos'&&near(x,y,[u,242],r))return [i,u,242];
   return near(x,y,[u,id==='bichos'?157:165],r)?[i,u,165]:null;
 }
 function act(g,x,y,kind){
   if(g.care)return Cuidados.act(g,x,y,kind);
   if(g.wait||g.won||g.playing||g.wrong>=0)return;
   if(kind==='cancel'){g.drag=null;if(!['pintar','memoria'].includes(g.id))g.selected=-1;return}
   if(g.id==='pintar')return paintMove(g,x,y,kind);
   const {id,n,v,marked}=g,start=kind==='start',up=kind==='end';
   if(start){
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
         return i>=0?miss():ended();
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
     if(g.n>n)return 'ok';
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
     g.claps=0;g.phase='clap';return 'ok';
   }
   // A origem precisa ser uma peça livre, no início do mesmo gesto.
   if(['bichos','guardar','palavras','silabas','formas','tempo'].includes(id)){
     const count=g.tiles?.length||g.list?.length||3;
     let i=pick(bottom(count),Math.min(88,322/count));
     if(start&&id==='formas'){
       const badge=g.turns.findIndex((t,j)=>t&&near(x,y,[side(j,count)+Math.min(55,230/count),354],31));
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
     if(!goal)return miss();
     if(id==='tempo'){
       if(++g.n===g.level)return win();
       g.v=g.weather[g.n];g.selected=-1;return ended('ok');
     }
     g.landing=goal[0];(g.done??=new Set()).add(g.landing);
     g.errors=0;
     marked.add(k);g.selected=-1;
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
       if(g.other.includes(j)||!hit([360,366],125))return miss();
       marked.add(j);g.n++;return 'ok';
     }
     case 'correio':
       if(tap||!src([360,391],104))return guide([360,391],[360,278]);
       if(!hit([side(v),194],110))return miss();
       if(++g.n===g.level)return win();
       g.v=g.letters[g.n];g.word=g.mail[g.v][0][0];g.selected=-1;return 'ok';
     case 'memoria':{
       const j=pick(g.grid.points,103*g.grid.scale);if(j<0||j===g.selected||marked.has(j))return;
       g.flip=j;
       if(g.selected<0){g.selected=j;return 'ok'}
       if(g.cards[j]!==g.cards[g.selected]){g.wrong=j;return miss()}
       marked.add(j);marked.add(g.selected);g.selected=-1;return next(g.cards.length/2);
     }
     case 'cha':{
       if(n===g.total)return g.opts[i]===n?win():miss();
       const j=pick(range(g.total).map(k=>[side(k,g.total),226]),Math.min(94,325/g.total));
       if(tap||!src([360,394],91))return guide([360,394],[360,285]);
       if(j<0||marked.has(j))return miss();
       marked.add(j);g.n++;return 'ok';
     }
     case 'contas':{
       if(n===g.two)return g.opts[i]===g.total?win():miss();
       if(g.minus){
         const taken=range(g.one-n).findIndex(k=>src([360+spacing(g.one-n)*(k-(g.one-n-1)/2),207],56));
         if(tap&&taken>=0)return guide([ox,oy],[360,380]);
         if(taken<0||!hit([360,397],119))return miss();
         g.taken=taken;
         g.n++;return 'ok';
       }
       const j=pick(range(g.two).map(k=>[side(k,g.two),394]),89,ox,oy);
       if(tap&&j>=0)return guide([ox,oy],[360,217]);
       if(j<0||marked.has(j)||x<50||x>670||y<127||y>303)return miss();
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
         if(!src(bee,90)||!hit(goal,86))return miss();
         marked.add(index);
         if(marked.size<g.flowers.length)return 'ok';
         if(g.level>=3){g.home=true;return 'ok'}
         return win();
       }
       const source=n===0?[134,332]:[585,289];
       if(tap)return guide(source,[360,261]);
       if(!src(source,100)||!hit([360,261],132))return miss();
       g.n++;return n?'wait':'ok';
     }
     case 'sequencia':
       if(tap&&i>=0)return guide(pos(i),g.neck[4+n]);
       return pick(bottom(),93,ox,oy)===g.a[g.seq[4+n]]&&hit(g.neck[4+n],85)?next(g.neck.length-4):miss();
     case 'musica':if(hit([360,91],74)){g.n=0;return 'listen'}
       {const k=pick([[156,293],[360,293],[564,293]],104);if(k<0)return;
       g.lit=k;return g.seq[n]===k?next(g.seq.length):miss()}
     case 'cozinhar':{
       if(g.phase==='escolha'){
         const j=pick(range(5).map(cookPos),102);if(j<0)return;
         const base=RECIPES[j];
         g.rec={...base,ing:base.ing.map(([key,q],i)=>[key,q+(i<g.level-1?1:0)])};
         g.phase='ingredientes';g.amount=g.rec.ing.map(()=>0);return 'ok';
       }
       if(g.phase==='ingredientes'){
         const j=pick(bottom(g.amount.length),81,ox,oy);
         if(tap&&j>=0)return guide([ox,oy],[360,206]);
         if(j<0||g.amount[j]>=g.rec.ing[j][1]||!hit([360,207],139))return miss();
         g.amount[j]++;if(g.amount.every((q,i)=>q===g.rec.ing[i][1]))g.phase='mexer';
         return 'ok';
       }
       if(g.phase==='forma'||g.phase==='enfeite'){
         const row=g.phase==='forma'?stamp:berries,j=pick(row,66);
         if(tap)return guide([360,411],row.find((_,i)=>!marked.has(i)));
         if(j<0||marked.has(j)||!src([360,411],87))return miss();marked.add(j);
         if(marked.size===3){marked.clear();g.phase=g.phase==='forma'?'forno':'servir'}
         return 'ok';
       }
       if(g.phase==='forno'){
         if(tap)return guide([145,262],[490,229]);
         if(!hit([490,229],150)||!src([145,262],122))return miss();g.phase='assando';return 'wait';
       }
       if(g.phase==='servir')return hit([360,242],182)?win():miss();
     }
   }
 }
 function draw(c,g,cover){
   if(g.care)return Cuidados.draw(c,g,cover);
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
       const goal=destination(g,s,d.x,d.y);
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
      outside();for(const x of [177,525]){box(x-28,54,56,244,20,'#995634');line(x,175,x+65,110,23,'#995634')}
      for(let j=0;j<9;j++){dot(j*92,110,124,'#27755d');dot(j*92,76-j%2*29,125,j%2?'#42a96a':'#6bb953')}
      for(let j=0;j<26;j++)dot(j*71%720,j*107%199,12,'#d6ed7188',6);
      const fruit=['maca','laranja','pera'][v];let got=0;
      let held=-1,r=64;
      if(d&&n<g.total)g.orchard.forEach((p,i)=>{
        const m=distance(d.ox,d.oy,p);
        if(m<r){held=i;r=m}
      });
      if(marked.has(held))held=-1;
      shadow(360,446,155);toy('cesta',360,363,287,206);
      g.orchard.forEach(([x,y],j)=>{
       if(marked.has(j)){
         const X=360+48*(got++-(n-1)/2);
         if(j===last)toy(fruit,fly(fx.x,X),fly(fx.y-17,362)-27*jump,67+21*jump);
         else toy(fruit,X,362,67);
       }
       else if(j!==held){dot(x,y+19,46,'#204e404d');toy(g.other.includes(j)?'uva':fruit,x,y,106)}
      });
      if(held!==-1)toy(g.other.includes(held)?'uva':fruit,d.x,d.y-17,98);
      if(g.other.length)toy(fruit,588,299,79);
      flag(588,372,n+' / '+g.total);if(n===g.total)mark(462,341);break;
    }
    case 'estrelas':{
      night();const points=g.seq.map((_,i)=>g.points[g.seq.indexOf(i)]);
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
      reef();
      for(let j=0;j<3;j++)fish(122+j*86+(n-.8*(1-u))*30,432-j%2*9-9*jump,j);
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
       const r=g.points.length>6?72:81;
       dot(x,y,r+3,g.seq[i]===n?sun:'#dbf8ff');dot(x,y,r-3,'#75dcfa');
       dot(x,y-6,r-11,'#a3eeff');dot(x-25,y-r*.62,17,'#fff',9);dot(x+41,y+23,8,iv);
       text(g.seq[i]+1,x,y+4,65,'#21498f');
      });break;
    }
    case 'correio':{
      outside();line(0,385,720,385,147,'#d49a6c');line(0,379,720,379,139,'#ffe2a0');
      const previous=fx?.add?fx.v:-1;
      g.mail.forEach(([a,b,key],i)=>{
       const x=side(i),received=g.letters.slice(0,n).includes(i);
       line(x,151,x,291,28,'#955d47');shadow(x,299,84);
       token(x,192,180,145,colors[i]);box(x-62,144,124,19,8,ink);
       box(x-83,189,166,61,15,iv);
       const size=Math.min(29,221/(a+b).length);
       text(a+b,x,221,size);
       toy(key,x,69,114);
       if(received){
         const raised=i===previous?u:1;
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
        const dragged=Math.hypot(fx.x-fx.ox,fx.y-fx.oy)>36;
        const X=fly(dragged?fx.x:360,side(previous)),Y=fly(dragged?fx.y-23:391,151)-(dragged?21:57)*jump;
        letter(X,Y,g.mail[previous][0][0],1-u,false);
        sparkle(side(previous),154,61);
      }
      // Uma miniatura de cada selo marca as entregas sem cobrir a próxima carta.
      for(let j=0;j<g.level;j++){
        const x=69+34*j;
        token(x,391,30,39,j<n?'#249f84':'#c7956c');
        if(j<n)text(g.mail[g.letters[j]][0][0],x,393,21,iv);
        else dot(x,391,4,iv);
      }
      if(g.level>1)flag(583,398,Math.min(g.n+1,g.level)+' / '+g.level);
      if(!g.won){
        const dragging=d&&near(d.ox,d.oy,[360,391],117);
        letter(dragging?d.x:360,dragging?d.y-23:391,g.word,dragging||previous<0?1:.55+.45*u,s===0);
      }else mark(360,391);
      break;
    }
    case 'palavras':case 'silabas':{
      const syll=id==='silabas',l=g.parts.length;
      if(!syll){outside();for(const x of [86,634])toy('tree2',x,130,166,235);box(0,180,720,122,17,'#965239');box(0,176,720,112,17,'#edb073')}
      else{
       room('#93dccf');token(360,228,659,146,'#237973');
       for(const x of [102,618]){
         token(x,90,82,94,pink);
         if(g.phase==='clap'||g.phase==='count')star(x,90,31,sun);
         else text('♪',x,88,61,iv);
       }
      }
      toy(g.icon,360,87,164);
      g.parts.forEach((k,i)=>{const x=side(i,l),ok=g.done?.has(i);
       c.save();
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
      reef();
      box(321,28,40,101,11,'#e68b29');box(312,20,102,35,16,sun);box(390,13,31,50,7,ink);
      box(12,76,694,201,98,'#ee8743');box(12,64,694,188,94,sun);line(99,90,621,90,8,'#ffeda3');
      for(let i=0;i<12;i++){dot(94+i*48,241,5,'#bd6738');dot(93+i*48,239,3,iv)}
      fish(81+106*(n-(fx?.add?1-u:0)),302-9*jump,1);
      g.list.forEach((k,j)=>{const x=side(j,g.list.length);
       const r=g.list.length===5?62:73;
       dot(x,166,r,ink);dot(x,162,r-7,g.ordered&&j===n?'#ffc440':iv);
       if(g.ordered&&j===n)path([[x-26,48],[x+26,48],[x,89]],pink);
       if(j===slot)form(k,fly(fx.x,x),fly(fx.y-25,162)-16*jump,colors[k]);
       else form(k,x,162,g.done?.has(j)?colors[k]:'#48446c')});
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
        const x=side(i,count),focus=k===needs[0];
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
      room('#8bb9ee','#80a6e2');g.cards.forEach((k,i)=>{
        c.save();const [u,w]=g.grid.points[i],x=0,y=0;
        // Vira apenas a segunda peça tocada. A primeira fica visível durante a comparação.
        const phase=fx&&i===g.flip&&i!==g.wrong?t:1;
        const face=phase>=.5&&(marked.has(i)||s===i||g.wrong===i||cover&&i%3===0);
        c.translate(u,w);c.scale(g.grid.scale*(.12+.88*Math.abs(Math.cos(phase*Math.PI))),g.grid.scale);
        token(x,y,186,194,face?iv:'#6952ac');
        if(face){
          const bounce=fx?.add&&g.cards[g.flip]===k&&t>.45?Math.sin((t-.45)*Math.PI/.55):0;
          const {other,letter,amount}=g.faces[i];
          if(g.level===2&&other){
            const im=Objetos.model(k,.13);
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
                if(g.level===3)dot(a,b,20,blue);
                else toy('maca',a,b,step*.97);
              }
            }
          }else if(g.level===4){
            if(other)text(letter,0,-2,106,grape);
            else{toy(k,0,-18,122);text(letter,0,61,37,ink)}
          }else toy(k,x,y-7*bounce,147+8*bounce);
          if(marked.has(i))mark(x+63,y+67);
        }
        else {box(x-81,y-86,162,169,18,'#9b78dc');star(x,y,76,sun);text('?',x,y+4,60,ink);for(const l of [-1,1])for(const h of [-1,1])dot(x+68*l,y+h*70,5,iv)}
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
      const pillow=(x,y,w)=>{
        box(x-w/2,y-36,w,84,23,'#70b6c5');box(x-w/2,y-41,w,81,23,'#c3f7f2');
        box(x-w/2+11,y-32,w-22,62,19,'#fffefd');
        for(const i of [-1,1])path([[x+i*(w/2-12),y-9],[x+i*(w/2-24),y],[x+i*(w/2-12),y+9]],'#b8dee8',4);
      };
      if(marked.has('pillow')||cover)pillow(360,104,237);
      else if(job!=='pillow'||!moving)pillow(99,249,151);
      if(job==='pillow'&&!cover){
        box(240,70,240,77,25,'#fee290');star(360,109,23,iv);
        if(moving)pillow(d.x,d.y-20,182);
      }
      const top=marked.has('quilt')||cover?156:job==='quilt'&&moving?Math.max(156,322+d.y-d.oy):322;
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
      toy('bau',613,354,167);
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
        room('#a89dd6','#e3a774');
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
       outside();for(let i=0;i<12;i++)box(i*65,65,34,170,17,iv);for(let y of [110,204])box(0,y,720,21,5,'#fddc9a');
      }else room('#ffd59d');
      const cols=food?g.list.length:3;
      for(let j=0;j<cols;j++){
        const x=side(j,cols);shadow(x,284,96);
        if(food){toy(friends[g.list[j]],x,139,Math.min(185,620/cols));
          if(g.ordered&&j===(g.lineup?.[n]??n)){
            dot(x,246,81,sun,50);path([[x-24,12],[x+24,12],[x,43]],pink);
          }
          toy('prato',x,247,149,72);if(g.done?.has(j))toy(meals[g.list[j]],j===slot?fly(fx.x,x):x,j===slot?fly(fx.y-34,219)-25*jump:219,88)}
        else{
          token(x,152,190,235,iv);toy(things[j][0],x-36,88,77);toy(things[j][2],x+41,91,76);
          if(j===2){box(x-80,186,160,49,17,'#9bd3e9');toy('prato',x,188,155,87)}else toy(places[j],x,197,153,126);
        }
        if(g.done?.has(j))mark(x+71,243);
      }
      if(!food&&fx?.add&&fx.sel>=0){
        // O brinquedo cai no recipiente a partir da posição em que foi solto.
        const X=side(g.landing),Y=194;
        toy(g.list[fx.sel],fly(fx.x,X),fly(fx.y-34,Y)-25*jump,104-78*u);
        sparkle(X,Y,72);
      }
      const item=i=>food?meals[g.list[g.a[i]]]:g.list[i];
      choices(g.list.length,(i,x,y)=>toy(item(i),x,y,Math.min(110,545/g.list.length)));break;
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
      room('#fbd6ac','#dd83a2');dot(360,284,454,'#f38da6',114);
      const nextGuest=range(g.total).find(j=>!marked.has(j));
      for(let j=0;j<g.total;j++){
        const x=side(j,g.total),r=Math.min(74,304/g.total);
        toy(j<4?friends[g.a[j]??3]:j===4?'convidado_pato':'ursinho',x,104,r*2);
        dot(x,247,r,j===nextGuest?sun:iv,37);dot(x,245,r*.85,'#ffcdda',26);if(marked.has(j)){
          toy('xicara',x,212,Math.min(104,r*1.8));
          if(last===j){
            const sign=x>360?-1:1;
            line(x+sign*24,124,x,124+82*Math.min(1,t*2),7,'#c37942');
            toy('bule',x+sign*70,102-16*jump,115);
          }
        }
      }
      if(n===g.total)numChoices();
      else {
        const pouring=d&&near(d.ox,d.oy,[360,394],91);
        toy('bule',144,370,165);toy('xicara',pouring?d.x:360,pouring?d.y-10:394,142);flag(586,385,n+' / '+g.total);
      }
      break;
    }
    case 'contas':{
      room('#93d4c4');token(360,59,303,77,'#245e61');text(g.one+(g.minus?' − ':' + ')+g.two+' = '+(g.won?g.total:'?'),360,61,46,iv);
      const item=['maca','pera','laranja'][v],q=g.one+(g.minus?-n:n);
      dot(360,238,302,'#618f9c',74);dot(360,228,303,iv,73);dot(360,224,278,'#c3edf4',61);
      const fruitX=(k,count)=>360+spacing(count)*(k-(count-1)/2);
      const oldCount=fx?.add?q+(g.minus?1:-1):q;
      for(let j=0;j<q;j++){
        const x=fruitX(j,q),size=spacing(q)*.92;
        const before=fruitX(fx?.add&&g.minus&&j>=g.taken?j+1:j,oldCount);
        const arriving=!g.minus&&fx?.add&&j===q-1;
        const X=fly(arriving?fx.x:before,x);
        toy(item,X,arriving?fly(fx.y-19,207)-24*jump:207,size);
        if(!arriving||t>.46){
          dot(X,278,18,arriving?'#227e74':ink);
          text(j+1,X,279,24,iv);
        }
      }
      if(g.minus&&fx?.add)toy(item,fly(fx.x,360),fly(fx.y-19,388)-24*jump,67);
      if(n===g.two)numChoices();
      else {
        if(g.minus){toy('cesta',360,388,219,164);
          for(let j=0;j<n-(fx?.add?1:0);j++)toy(item,360+51*(j-(n-1)/2),390,68);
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
      if(n<3)toy('regador',585,289,152);
      else if(!cover&&g.level>1)flag(601,388,marked.size+' / '+g.flowers.length);
      const bee=(x,y)=>{
        shadow(x,y+39,32);
        for(let k of [-1,1])dot(x+12*k,y-20,15,iv,22+8*Math.cos(t*23));
        dot(x,y,37,sun,28);
        for(const k of [-18,0])line(x+k,y-20,x+k,y+20,10,ink);dot(x+22,y-5,5,ink)};
      if(n===3||cover){
        if(!cover&&g.level>1)g.flowers.forEach(([x,y],i)=>{
          if(i)flower(x,y,59,colors[i]);
          if(marked.has(i))mark(x,y);else {dot(x,y,23,i===marked.size?sun:iv);text(i+1,x,y,32)}
        });
        if(!marked.size&&!cover)glowing(99,161,55);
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
      if(d&&n<2&&near(d.ox,d.oy,n?[585,289]:[134,332],100)){
        const pour=n&&near(d.x,d.y,[360,261],132);
        if(pour)for(let i=0;i<5;i++)dot(d.x+(i-2)*12,d.y-8+(i*19)%31,4,blue,6);
        toy(n?'regador':'broto1',d.x+(pour?55:0),d.y-(pour?47:34),129);
      }
      break;
    }
    case 'tempo':{
      // Mostra o acessório no corpo antes da próxima mudança do tempo.
      const show=g.won||fx?.add&&t<.86,w=show&&fx?fx.v:v;
      outside(w===2,!w);toy('tree2',89,184,149,209);
      if(w===1)toy('sol',575,85,151);
      else for(let j=0;j<68;j++){
       const x=27+j*181%714,y=(j*67+153*t)%327;
       if(w===2)star(x,y,7,iv);else line(x,y,x-7,y+13,5,'#baf6ff');
      }
      if(w===0){
        dot(543,282,91,'#4ba4c1',17);dot(533,277,75,'#91daf4',11);
        for(let j=0;j<3;j++)dot(507+j*34,275+j%2*7,8+5*jump,'#ddffff',2);
      }else if(w===2){
        for(let j=0;j<4;j++)dot(485+j*58,317,53,iv,21+j%2*12);
        dot(582,255,53,iv);dot(582,185,37,iv);
        for(const k of [-1,1])dot(582+k*12,181,4,ink);
        path([[581,190],[581,198],[547,196]],'#ec9141');
        box(544,212,78,14,7,pink);box(594,213,16,34,6,pink);
        box(560,135,43,24,5,ink);box(548,150,68,9,4,ink);
      }
      shadow(360,308,109);Objetos.fit(c,Bonecos.person('lorena',{traje:'lorena'},0),360,177,218,268);
      if(g.level>1)flag(105,293,Math.min(n+(show?0:1),g.level)+' / '+g.level);
      const item=['guarda-chuva','chapéu','cachecol'];
      if(!g.won)choices(3,(i,x,y)=>{if(!show||i!==w)toy(item[i],x,y,122)});
      if(show){
        const progress=Math.min(1,u*1.37),x=w?360:447,y=w===2?195:72;
        const startX=fx?.x??x,startY=(fx?.y??y+34)-34;
        const X=startX+(x-startX)*progress,Y=startY+(y-startY)*progress-26*Math.sin(progress*Math.PI);
        if(w===2){
          // O cachecol acompanha a gola, sem esconder o sorriso.
          line(X+19,Y,X+29,Y+42,18,'#be3e68');
          line(X+20,Y+32,X+36,Y+29,5,iv);
          const collar=[[X-39,Y-5],[X-26,Y],[X,Y+4],[X+26,Y],[X+39,Y-5]];
          path(collar,'#ac375f',22);path(collar,'#f7618e',17);
          line(X-30,Y-6,X-21,Y-4,4,'#ffb3c0');
        }else toy(item[w],X,Y,w===0?185:134);
        sparkle(x,y,99);
      }
      break;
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
         if(i!=null)toy(rec.ing[i][0],fly(fx.x,360),fly(fx.y-34,y)-39*jump,88);
       }
       shadow(360,y+113,161);box(215,y,290,112,61,'#b04754');dot(360,y,145,'#ff8383',70);dot(360,y,129,'#f7cf83',56);
       const a=(g.spoon||0)-(fx?.phase==='mexer'?2.2*(1-u):0);
       if(mix){
         for(let i=0;i<5;i++){
           c.beginPath();c.ellipse(360,y,42+17*i,18+8*i,0,a+i*.9,a+i*.9+4.6);
           c.lineWidth=5;c.strokeStyle=i%2?'#fff0bf':'#d89b52';c.stroke();
         }
         for(let i=0;i<8;i++)dot(360+91*Math.sin(a+4*i),y+41*Math.cos(a+4*i),8,iv);
       }
       else{
         dot(360,y,129,'#ad4146',56);
         const contents=rec.ing.flatMap(([key],j)=>Array(g.amount[j]).fill(key));
         contents.forEach((k,j)=>toy(k,360+(j-(contents.length-1)/2)*42,y+(j%2?10:-8),62));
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
       else if(d){const j=g.amount.findIndex((_,i)=>near(d.ox,d.oy,pos(i,g.amount.length),81));if(j>=0)toy(rec.ing[j][0],d.x,d.y-34,105)}
      }else if(phase==='forma'){
       dot(360,223,264,'#e49c50',143);dot(360,214,264,'#fcca89',141);
       stamp.forEach(([x,y],i)=>{dot(x,y,58,iv);if(marked.has(i))toy('biscoito',x,y,99);else dot(x,y,51,'#f5b462')});
       const X=d?d.x:fx?.phase==='forma'?fly(fx.x,360):360,Y=d?d.y:fx?.phase==='forma'?fly(fx.y,404):404;
       dot(X,Y,54,'#5698aa',39);dot(X,Y-11,53,'#a9eff1',39);
       dot(X,Y-12,44,'#39728d',32);dot(X,Y-8,40,iv,27);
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
   if(g.guide&&!g.won){
     const [[a,b],[x,y]]=g.guide;
     const length=Math.hypot(x-a,y-b),angle=Math.atan2(y-b,x-a);
     c.save();c.translate(a,b);c.rotate(angle);
     const tip=length-(id==='estrelas'||id==='mover'?38:13);
     for(let j=19;j<tip-20;j+=17){dot(j,0,7,ink);dot(j,0,4,sun)}
     path([[tip-15,-13],[tip,0],[tip-15,13]],ink,14);
     path([[tip-15,-13],[tip,0],[tip-15,13]],sun,8);c.restore();
   }
 }
 function resume(g){
   if(g.id==='cozinhar')g.phase=g.rec.steps.includes('enfeite')?'enfeite':'servir';
   else g.n++;
 }
 return {create,draw,keys,act,prompt,resume};
})();
