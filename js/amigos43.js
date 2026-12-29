// Cada amigo tem uma brincadeira própria. A mesma geometria serve à capa,
// à animação e ao toque. As medidas independem do tamanho da tela.
const Amigos43=(()=>{
 const catalog={
  tear43:['TEAR DA MARIANA','Veja a cor na borda. Arraste o fio até a seta e puxe o pente para baixo.','mariana'],
  vias43:['ESTRADA DO VOVÔ','Toque nos trechos para girar a estrada. Quando o caminho chegar à casa, toque na caminhonete.','vitorio'],
  busca43:['BUSCA, KURT!','Arraste a bola até a estrela dentro do aro. Solte e veja o Kurt buscar.','kurt'],
  gol43:['OTTO NO GOL','Arraste o Otto para a esquerda ou direita. Defenda as bolas antes que entrem no gol.','otto'],
  agil43:['PISTA DA AILA','Escolha como passar por cada obstáculo. Pule a barra, abaixe no túnel e contorne os cones.','aila'],
  tesouro43:['TESOURO DO TESLINHA','Explore a areia com a lupa. Siga as patinhas até a estrela e escave o tesouro.','teslinha'],
  lacos43:['LENÇO DO JOE','Veja o modelo. Enfeite o lenço com a cor e os desenhos certos. Por fim, entregue ao Joe.','joe']
 };
 const keys=Object.keys(catalog),tau=Math.PI*2,clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
 const palette=['#f26085','#309acf','#ffb132','#6b58b8','#22b396'],colors=['rosa','azul','amarelo','roxo','verde'];
 const shapes=['coração','estrela','lua','flor','patinha'];
 const dist=(x,y,u,v)=>Math.hypot(x-u,y-v);
 const lane=x=>clamp(x,132,588);
 const cell=(g,i)=>[360+(i%g.cols-(g.cols-1)*.5)*g.size,234+(Math.floor(i/g.cols)-(g.rows-1)*.5)*g.size];
 const directions=[[1,0],[0,1],[-1,0],[0,-1]];
 function buildRoad(g){
   // Siga a estrada a partir do caminhão, sem usar informação oculta da solução.
   const paths=[
    [3,2,[0,1,4,5]],[3,3,[0,3,4,7,8]],[4,3,[0,1,5,6,10,11]],
    [4,3,[0,4,5,1,2,6,10,11]],[5,3,[0,5,10,11,6,1,2,3,8,7,12,13,14]]
   ];
   const [w,h,path]=paths[g.level-1];
   Object.assign(g,{cols:w,rows:h,size:Math.min(118,Math.floor(526/w)),road:[],route:[],exit:w*h-1});
   const dir=(i,j)=>j===i+w?1:j===i-w?3:j===i-1?2:0;
   let turns=0;
   for(let i=0;i<w*h;i++){
     const a=path.indexOf(i);
     if(a<0){g.road.push(null);continue}
     const back=a===0?2:dir(i,path[a-1]),out=a===path.length-1?0:dir(i,path[a+1]);
     const wrong=a>0&&a<path.length-1&&(g.level>=3||a%2===1);
     const offset=wrong?(++turns%2?1:3):0;
     g.road.push({from:(back+offset)%4,to:(out+offset)%4,locked:a===0||a===path.length-1});
   }
   connect(g);
 }
 function connect(g){
   let i=0,enter=2;g.route=[];g.ready=false;
   while(g.road[i]&&!g.route.includes(i)){
     const {from,to}=g.road[i];
     if(enter!==from&&enter!==to)break;
     const leave=enter===from?to:from;
     g.route.push(i);
     if(i===g.exit&&leave===0){g.ready=true;break}
     const [dx,dy]=directions[leave],nx=i%g.cols+dx;
     if(nx<0||nx>=g.cols){i=-1;break}
     i+=dx+dy*g.cols;enter=(leave+2)%4;
   }
   // Identifica a peça da ligação interrompida, mesmo se apontou para
   // fora do tabuleiro, para uma árvore ou para uma ponta fixa.
   g.gap=g.ready?-1:(!g.road[i]||g.road[i].locked||g.route.includes(i))?g.route[g.route.length-1]:i;
 }
 function setShot(g){
   const slot=(g.n*3+g.level+g.seed)%5;
   g.aim=152+slot*104;g.start=360+(((slot+2)%5)-2)*100;
   g.delay=0;g.fly=0;g.play=false;
 }
 const ballAt=(g,t=g.fly)=>[g.start*(1-t)+g.aim*t+(g.level>=3?Math.sin(t*Math.PI)*(g.n%2?-1:1)*16*g.level:0),405-227*t];
 const jumps=[0,1,2,0,2,1,0,1];
 const hurdle=g=>g.level===1?g.n%2:jumps[(g.n+g.level+g.seed)%jumps.length];
 const spots=[[301,158],[585,309],[413,394],[609,127],[228,341],[458,227],[280,252],[541,417]];
 const goal=g=>spots[g.holes[g.n]];
 const mark=(g,i)=>[355+(i%3-1)*90,199+Math.floor(i/3)*72];
 const rack=(g,i)=>[360+(i-(g.options-1)*.5)*118,405];
 const thread=(g,k)=>[g.side?597:123,240+(k-(g.options-1)/2)*91];
 const goalX=g=>g.side?82:638;
 // Reserve espaço para o pente percorrer a última fileira do nível 5.
 const rowY=g=>342-g.n*29;
 // A partir do nível 3 o aro passeia. Ele para no instante em que a bola sai.
 const vaivem=g=>g.level<3?0:g.passeio??Math.sin(g.time*(.7+g.level*.12))*(g.level*13);
 const hoop=g=>[clamp(425+((g.seed+g.n*3+g.level)%5)*52+vaivem(g),395,650),326+((g.n+g.level)%3)*27];
 // Nos dois últimos níveis a marca do gol some: é preciso olhar a bola.
 const surpresa=g=>g.level>=4&&!g.play;
 const launch=(g,x,y)=>[clamp(x,223,681),clamp(y,255,410)];
 function create(id,level=1,random=Math.random){
   const seed=Math.floor(random()*7),g={id,level,seed,n:0,time:0,since:0,total:level+1,win:false,touch:null,at:0,wrong:0,flash:null,mode:'move',side:0};
   if(id==='tear43'){
     g.options=Math.min(4,level+1);g.total=2+level;
     g.order=Array.from({length:g.total},(_,i)=>(i%2+Math.floor(i/2)*3+seed)%g.options);
   }else if(id==='vias43')buildRoad(g);
   else if(id==='gol43'){g.player=360;g.total=level+1;setShot(g)}
   else if(id==='agil43'){g.total=level+2;g.scroll=0}
   else if(id==='tesouro43'){
     g.total=1+Math.floor(level/2);
     g.holes=Array.from({length:g.total},(_,i)=>(seed+i*3)%spots.length);
     g.radius=75-level*7;g.probe=[204,153];g.digs=0;g.distance=Infinity;
   }else if(id==='lacos43'){
     g.total=level+1;g.options=Math.min(5,2+level);g.tint=seed%g.options;
     g.pattern=Array.from({length:g.total},(_,i)=>(seed+i+Math.floor(i/3))%g.options);
     g.mode='color';g.placed=new Set();
   }else if(id==='busca43'){g.total=Math.min(4,1+Math.floor(level*.7));g.radius=78-level*7}
   else throw Error('Brincadeira desconhecida');
   return g;
 }
 function hint(g){
   if(g.win)return 'Muito bem!';
   const {id,n,mode}=g;
   if(g.wrong>g.time)return g.notice;
   if(id==='vias43')return mode==='drive'?'O Vovô está a caminho!':g.ready?'Toque na caminhonete para partir.':'Gire as peças até ligar a estrada.';
   if(id==='tear43')return mode==='beat'?'Puxe o pente para baixo.':'Passe o fio '+colors[g.order[n]]+' até a seta.';
   if(id==='busca43')return mode==='fly'?'Vai, Kurt!':'Arraste a bola até o aro e solte.';
   if(id==='agil43')return mode==='run'?'Muito bem, Aila!':['Pule a barra.','Passe por baixo.','Contorne os cones.'][hurdle(g)];
   if(id==='gol43'&&surpresa(g))return 'Siga a bola com o Otto!';
   if(id==='gol43')return !g.play&&Math.abs(g.player-g.aim)<62?'Já está na marca! Toque no Otto.':!g.play?'Leve o Otto até a marca no gol.':'Defenda a bola com o Otto!';
   if(id==='lacos43')return mode==='color'?'Escolha a cor do lenço do modelo.':mode==='gift'?'Leve o lenço até o Joe.':'Copie os desenhos nos mesmos lugares.';
   return mode==='dig'?'Esfregue a areia na estrela.':g.distance<130?'Está perto! Continue procurando.':'Deslize a lupa seguindo as patinhas.';
 }
 function fail(g,why){g.wrong=g.time+1.45;g.notice=why;g.since=g.time-2}
 function flash(g,x,y){g.since=g.time;g.flash=[x,y,g.time];g.wrong=0}
 function advance(g,x,y){
   flash(g,x,y);g.n++;g.mode='move';g.touch=null;
   if(g.n===g.total)g.win=true;
 }
 function down(g,x,y,id){
   if(g.win||g.touch||['drive','fly','run'].includes(g.mode))return;
   const p={x,y,ox:x,oy:y,id,k:-1};g.touch=p;g.wrong=0;
   if(g.id==='tear43'&&g.mode==='move'){
     for(let j=0;j<g.options;j++)if(dist(x,y,...thread(g,j))<54)p.k=j;
   }
   if(g.id==='lacos43')for(let j=0;j<g.options;j++)if(dist(x,y,...rack(g,j))<56)p.k=j;
   if(g.id==='busca43'&&dist(x,y,157,346)>85)p.bad=true;
   if(g.id==='gol43'&&Math.abs(y-160)<116&&Math.abs(x-g.player)<108){p.go=true;g.play=true}
   if(g.id==='tesouro43'&&g.mode==='dig')p.go=dist(x,y,...goal(g))<94;
   move(g,x,y,id);
 }
 function move(g,x,y,id){
   const p=g.touch;if(!p||p.id!==id||g.win)return;
   const delta=dist(p.x,p.y,x,y);p.x=x;p.y=y;
   if(g.id==='gol43'&&p.go)g.player=lane(x);
   if(g.id==='tesouro43'){
     const [a,b]=goal(g);
     if(g.mode==='dig'){
       if(p.go&&dist(x,y,a,b)<94){
         g.digs+=Math.min(delta,64);
         if(g.digs>=65+g.level*29){advance(g,a,b);g.digs=0;g.distance=Infinity}
       }
     }else{
       g.probe=[clamp(x,185,661),clamp(y,81,426)];
       g.distance=dist(...g.probe,a,b);
       if(g.distance<=g.radius){g.mode='dig';flash(g,a,b);p.go=true;g.probe=[a,b]}
     }
   }
 }
 function cancelTouch(g){
   if(g.id==='gol43'&&g.touch?.go)setShot(g);
   g.touch=null;
 }
 function up(g,x,y,id,cancel=false){
   const p=g.touch;if(!p||p.id!==id||g.win)return;
   if(cancel){cancelTouch(g);return}
   move(g,x,y,id);
   if(!g.touch)return;
   g.touch=null;
   const tap=dist(p.ox,p.oy,x,y)<34;
   if(g.id==='tear43'){
     if(g.mode==='beat'){
       if(Math.abs(p.ox-360)<190&&Math.abs(p.oy-104)<66&&y-p.oy>=44){
         advance(g,360,rowY(g));g.side=1-g.side;
       }else fail(g,'Puxe a barra de madeira para baixo.');
     }else if(p.k!==g.order[g.n])fail(g,'Comece pelo novelo que está brilhando.');
     else if(Math.abs(x-goalX(g))>100||Math.abs(y-rowY(g))>86)fail(g,'Leve o fio até o outro lado.');
     else{g.mode='beat';flash(g,goalX(g),rowY(g))}
   }else if(g.id==='vias43'&&tap){
     if(x<115&&dist(x,y,68,cell(g,0)[1])<80){
       if(g.ready){g.mode='drive';g.at=g.time}
       else fail(g,'Ainda falta ligar a estrada.');
       return;
     }
     const i=g.road.findIndex((r,j)=>{const [u,v]=cell(g,j);return r&&Math.max(Math.abs(u-x),Math.abs(v-y))<g.size*.48});
     if(i<0||g.road[i].locked)return;
     const r=g.road[i];r.from=(r.from+1)%4;r.to=(r.to+1)%4;connect(g);flash(g,...cell(g,i));
   }else if(g.id==='busca43'){
     if(p.bad||tap)return fail(g,'Comece na bola listrada.');
     const arrival=launch(g,x,y);
     g.passeio=vaivem(g);
     g.hit=dist(...arrival,...hoop(g))<=g.radius;
     g.end=g.hit?hoop(g):arrival;g.mode='fly';g.at=g.time;
   }else if(g.id==='agil43'&&tap){
     const i=[0,1,2].find(j=>dist(x,y,180+j*180,392)<79);
     if(i===undefined)return;
     if(i===hurdle(g)){g.mode='run';g.at=g.time;g.motion=i}
     else fail(g,'Veja o desenho sobre o obstáculo.');
   }else if(g.id==='lacos43'){
     if(g.mode==='color'){
       if(p.k===g.tint&&dist(x,y,...rack(g,p.k))<64){g.mode='stamp';flash(g,358,127)}
       else fail(g,'Procure a cor que o Joe está pedindo.');
     }else if(g.mode==='stamp'){
       const i=g.pattern.findIndex((k,j)=>dist(x,y,...mark(g,j))<48&&!g.placed.has(j));
       if(i<0||p.k!==g.pattern[i])return fail(g,'Arraste a figura até a marca igual.');
       g.placed.add(i);flash(g,...mark(g,i));
       if(g.placed.size===g.total)g.mode='gift';
     }else if(g.mode==='gift'&&dist(p.ox,p.oy,355,222)<163&&dist(x,y,587,242)<114){g.win=true;flash(g,360,333)}
   }
 }
 function tick(g,dt){
   if(g.win)return;
   g.time+=dt;const t=g.time-g.at;
   if(g.mode==='drive'&&t>(g.route.length+1)*.24){g.win=true;flash(g,631,332)}
   if(g.mode==='fly'&&t>=1.45){
     g.mode='move';g.passeio=undefined;if(g.hit)advance(g,...g.end);else fail(g,'Mire no centro do aro.');
   }
   if(g.mode==='run'&&t>=1.1){advance(g,280,187)}
   if(g.id==='gol43'&&g.play){
     g.delay+=dt;
     if(g.delay>.44)g.fly=Math.min(1,g.fly+dt/(2.4-g.level*.19));
     if(g.fly>=1){
       if(Math.abs(g.player-g.aim)<=84)advance(g,g.aim,159);
       else fail(g,'Siga a linha da bola até o gol.');
       if(!g.win)setShot(g);
     }
   }
 }
 const cream='#fffbef',ink='#523a59',jade='#168b7d',sun='#ffbf34';
 function draw(c,g){
   const {id,level,n,mode,time:t,touch:p,win}=g;
   const pulse=1+.05*Math.cos(t*5),idle=!p&&t-g.since>2.3;
   const local=(x,y,fn,a=0,z=1)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(z,z);fn();c.restore()};
   function fill(col){c.fillStyle=col;c.fill()}
   function box(x,y,w,h,r,col){c.beginPath();c.roundRect(x,y,w,h,r);fill(col)}
   function dot(x,y,r,col,h=r){c.beginPath();c.ellipse(x,y,r,h,0,0,tau);fill(col)}
   function line(x,y,u,v,w,col){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
   function ring(x,y,r,col,w=5){c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.stroke()}
   function txt(s,x,y,sz,col=ink){c.fillStyle=col;c.font='900 '+sz+'px "Baloo 2",sans-serif';c.fillText(s,x,y)}
   const item=(name,x,y,w,h=w)=>Objetos.fit(c,Objetos.model(name),x,y,w,h);
   const dog=(x,y,w,angle=0,f=0)=>Objetos.fit(c,Bonecos.pet(catalog[id][2],angle,f),x,y,w,w);
   function arrow(x,y,a=0,z=1,col=jade){
     local(x,y,()=>{for(const [w,k]of [[17,cream],[9,col]]){
       line(-24,0,19,0,w,k);line(4,-15,20,0,w,k);line(4,15,20,0,w,k)
     }},a,z*pulse);
   }
   function trail(x,y,u,v){
     c.setLineDash([2,14]);line(x,y,u,v,7,cream);c.setLineDash([]);
     const q=t%1;dot(x+q*(u-x),y+q*(v-y),9,sun);
   }
   function halo(x,y,r){
     ring(x,y,r*pulse,cream,10);ring(x,y,r*pulse,sun,5);
   }
   function star(x,y,r,color){
     c.beginPath();for(let k=0;k<10;k++){
       const a=k*tau/10-Math.PI*.5,R=k%2?.48*r:r;c.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R)
     }c.closePath();fill(color);
   }
   function badge(x,y,k,size,ghost=false){
     local(x,y,()=>{
       const col=ghost?'#966381':palette[k];
       dot(0,0,34,ghost?'#f7dfd6':cream);
       if(k===0){c.beginPath();c.moveTo(0,24);c.bezierCurveTo(-58,-17,-10,-35,0,-12);c.bezierCurveTo(12,-35,58,-17,0,24);fill(col)}
       if(k===1)star(0,0,29,col);
       if(k===2){dot(0,0,23,col);dot(11,-9,20,ghost?'#f7dfd6':cream)}
       if(k===3){for(let i=0;i<5;i++)dot(15*Math.cos(tau*i/5),15*Math.sin(tau*i/5),11,col);dot(0,0,8,sun)}
       if(k===4){dot(0,9,17,col,13);for(let j=-1;j<=1;j++)dot(j*16,-15+Math.abs(j)*5,7,col,9)}
     },0,size);
   }
   function ball(x,y,r,rotation=0){
     local(x,y,()=>{dot(0,3,r+2,'#973555');dot(0,0,r,'#f05a64');c.save();c.beginPath();c.arc(0,0,r,0,tau);c.clip();
       for(let j of [-.65,.35])line(j*r,-r,(j+.32)*r,r,r*.32,cream);
       c.restore();dot(-r*.4,-r*.5,r*.19,'#ffffffbe')},rotation)
   }
   function lawn(){
     box(0,0,720,480,0,'#a7e4f4');
     for(let i=0;i<7;i++){
       dot(i*125,164,95,i%2?'#75c997':'#5bb692',91);
       for(let j=0;j<4;j++)dot(i*125-45+j*34,118+Math.sin(i+j*4)*24,6,'#abdf7d');
     }
     box(0,168,720,315,0,'#a9dc7e');
     for(let i=0;i<52;i++){
       const x=i*87%720,y=200+i*61%270;line(x,y,x-6,y-5,4,'#8cca6d');line(x,y,x+5,y-7,4,'#8cca6d');
       if(i%7===0)dot(x,y-8,5,cream);
     }
   }
   c.save();c.scale(c.canvas.width/720,c.canvas.height/480);c.textAlign='center';c.textBaseline='middle';c.lineCap='round';c.lineJoin='round';
   if(id==='tear43'){
     box(0,0,720,480,0,'#f8d6c8');
     for(let i=0;i<20;i++)line(38*i,0,38*i,480,5,'#f4bfb9');
     box(160,57,400,372,28,'#a85a4e');box(160,48,400,369,28,'#e79858');box(188,75,344,304,15,'#593d5e');
     for(let i=0;i<18;i++)line(205+i*18.3,73,205+i*18.3,393,6,'#ebcfb5');
     for(let i=0;i<n+(mode==='beat');i++){
       const y=rowY({...g,n:i});
       box(190,y-14,340,28,7,palette[g.order[i]]);
       for(let j=i%2;j<18;j+=2)line(205+j*18.3,y-14,205+j*18.3,y+13,7,'#fff6dabe');
     }
     const by=mode==='beat'&&p?clamp(104+p.y-p.oy,104,rowY(g)-15):104;
     for(let i=0;i<18;i++)line(205+i*18.3,by,205+i*18.3,by+37,8,'#ffd691');
     box(176,by-16,368,40,12,'#ae5847');box(176,by-22,368,37,12,'#ffcf7a');
     for(const i of [197,523])dot(i,by-3,7,'#9c5242');
     if(!win&&mode==='beat'){
       if(!p){trail(360,146,360,rowY(g));for(const x of [235,485])halo(x,100,23)}
       arrow(360,by+38,Math.PI/2,.93);
     }
     if(!win&&mode==='move'){
       const q=g.order[n],dir=g.side?-1:1,end=goalX(g),y=rowY(g);
       for(let k=0;k<g.options;k++){
         const [x,u]=thread(g,k);
         dot(x,u+5,35,'#94476482');dot(x,u,35,palette[k]);
         for(let j=-1;j<=1;j++)line(x-19+j*6,u+15+j*7,x+14+j*6,u-18+j*7,4,'#ffffff80');
         if(k===q)halo(x,u,39);
       }
       trail(g.side?533:187,y,end,y);arrow(end,y,g.side?Math.PI:0,1.03,palette[q]);
       if(p&&p.k>=0){line(...thread(g,p.k),p.x,p.y,13,palette[p.k]);dot(p.x,p.y,29,palette[p.k])}
       else dot(360,y,15,palette[q]);
     }
   }else if(id==='vias43'){
     lawn();box(0,0,720,480,0,'#8ccf88');
     const r=g.size*.5;
     for(let i=0;i<g.road.length;i++){
       const [x,y]=cell(g,i),road=g.road[i],clear=g.route.includes(i)&&i!==g.gap;
       box(x-r+1,y-r+4,2*r-3,2*r-4,13,'#62ab79');
       box(x-r+1,y-r,2*r-3,2*r-5,13,road?(clear?'#c7eb87':'#b6db89'):'#93ca7d');
       if(!road){item(i%2?'tree2':'arvore',x,y,1.4*r);continue}
       for(const [w,col]of [[.97*r,'#fbeaaa'],[.76*r,clear?'#269483':'#67798b'],[4,cream]]){
         if(w===4)c.setLineDash([8,9]);
         for(const d of [road.from,road.to]){const [u,v]=directions[d];line(x,y,x+u*r,y+v*r,w,col)}
         c.setLineDash([]);
       }
       if(!road.locked&&!clear){
         const u=x+r*.57,v=y-r*.55;
         dot(u,v,17,cream);c.beginPath();c.arc(u,v,9,.5,5.58);c.strokeStyle=jade;c.lineWidth=3.6;c.stroke();
         line(u+6,v-7,u+6,v-12,3.6,jade);line(u+6,v-7,u,v-6,3.6,jade);
       }
     }
     const start=[65,cell(g,0)[1]],end=[652,cell(g,g.exit)[1]];
     line(63,start[1],cell(g,0)[0]-r,start[1],35,'#717688');line(655,end[1],cell(g,g.exit)[0]+r,end[1],35,'#717688');
     item('casinha',end[0],end[1]-27,124);
     const stops=[start,...g.route.map(i=>cell(g,i)),end],v=mode==='drive'?Math.min(stops.length-1.001,(t-g.at)/.24):0;
     const a=Math.floor(v),b=v-a,[x,y]=stops[a],[u,h]=stops[a+1];
     if(g.ready&&mode!=='drive')halo(...start,47);
     if(!g.ready&&idle&&g.road[g.gap]&&!g.road[g.gap].locked)halo(...cell(g,g.gap),r*.76);
     Objetos.fit(c,Interiores.model('pickup',0),x+(u-x)*b,y+(h-y)*b-8,98,84);
   }else if(id==='gol43'){
     lawn();box(0,186,720,299,0,'#51b980');
     for(let j=0;j<8;j++)box(91*j,186,45,295,0,'#5fc58c');
     line(0,219,720,219,5,'#e8fadd');
     box(85,49,550,156,14,'#337b83');
     for(let i=0;i<23;i++)line(87+i*24,53,87+i*24,204,2,'#ffffff55');
     for(let i=0;i<6;i++)line(88,56+25*i,635,56+25*i,2,'#ffffff55');
     for(let x of [84,636])line(x,53,x,209,16,cream);line(84,48,636,48,16,cream);
     if(!win){
       if(surpresa(g))halo(g.player,145,74);
       else if(level<4){
         for(let i=0;i<15;i++)dot(...ballAt(g,i/14),5,cream);
         halo(g.aim,166,31);star(g.aim,166,22,sun);
       }
     }
     dot(g.player,201,70,'#304f6277',15);dog(g.player,145,150,0,g.play?1:0);
     if(!g.play&&!win){
       if(surpresa(g)||Math.abs(g.player-g.aim)<62){
         halo(g.player,145,70);arrow(g.player,247,-Math.PI/2);
       }else arrow(g.player,231,g.player>g.aim?Math.PI:0);
     }
     if(win){
       ball(g.player+53,203,32,t);
       for(const s of [-1,1])star(g.player+s*91,106,22,sun);
     }else ball(...ballAt(g),32,t);
   }else if(id==='agil43'){
     lawn();box(0,165,720,158,0,'#e9bf79');line(0,173,720,173,6,cream);line(0,314,720,314,6,cream);
     const frac=mode==='run'?clamp((t-g.at)/1.1,0,1):0;
     function obstacle(k,x,y,scale){
       local(x,y,()=>{
         if(k===0){
           for(let a of [-49,49]){box(a-8,-55,16,94,4,cream);box(a-18,32,36,13,6,'#ad533d')}
           for(let j=0;j<6;j++)box(-57+j*19,-25,20,18,2,j%2?'#ed5747':cream);
         }else if(k===1){
           box(-70,-75,140,117,52,'#3869a7');box(-57,-65,114,108,49,'#6dbce0');box(-45,-43,90,88,36,'#284364');
         }else for(let j=-1;j<=1;j++)local(j*42,j===0?-20:0,()=>{
           box(-23,22,46,11,5,'#b4503d');c.beginPath();c.moveTo(-18,23);c.lineTo(0,-26);c.lineTo(18,23);fill('#f8782f');line(-8,8,8,8,7,cream)
         });
       },0,scale);
     }
     function finish(x){
       for(let i=0;i<3;i++)for(let j=0;j<8;j++)box(x+i*17,176+j*17,18,18,0,(i+j)%2?ink:cream);
     }
     if(win){
       finish(209);
       box(214,35,292,64,25,cream);txt('CHEGADA!',360,70,38);
       for(let j=-1;j<=1;j++)star(360+84*j,386+Math.abs(j)*22,35,sun);
       dot(360,308,113,'#80524155',21);dog(360,219,217,0,1);
     }else{
       const k=hurdle(g),z=Math.sin(Math.PI*frac);
       // Os cones passam na frente da Aila quando ela faz a curva pelo fundo.
       if(k!==2)obstacle(k,390-388*frac,240,1.18);
       if(n+1<g.total)obstacle(hurdle({...g,n:n+1}),778-388*frac,240,1.18);
       else finish(630-385*frac);
       if(!frac)arrow(390,112,[-1.57,1.57,0][k],.85);
       dot(197,274-(k===2?86*z:0),87-30*z,'#80524155',17-6*z);
       local(197,225-(k===0?137:k===2?91:0)*z,()=>{
         c.scale(1,k===1?1-z*.55:1);dog(0,0,165,-1.28,Math.floor(t*5)%2)
       },0,k===2?1-.26*z:1);
       if(k===2)obstacle(k,390-388*frac,240,1.18);
       for(let j=0;j<3;j++){
         const x=180+j*180;
         box(x-72,345,144,117,24,'#956849');box(x-72,338,144,117,24,cream);
         // A barra é creme: sem o gramado atrás ela sumia no cartão.
         box(x-62,348,124,64,16,'#8fcf9b');
         obstacle(j,x,381,.55);txt(['PULAR','ABAIXAR','DESVIAR'][j],x,430,21);
         if((idle||frac)&&j===k)halo(x,376,37);
       }
     }
   }else if(id==='busca43'){
     lawn();dot(361,358,398,'#eace8b',101);
     const [x,y]=win?g.end:hoop(g),age=mode==='fly'?t-g.at:0,f=clamp(age/.77,0,1);
     dot(x,y,g.radius+10,cream,g.radius*.63);dot(x,y,g.radius+4,jade,g.radius*.56);dot(x,y,g.radius-6,'#82dc99',g.radius*.45);star(x,y,20,cream);
     const [a,b]=p&&!p.bad?launch(g,p.x,p.y):g.end||[x,y];
     const target=mode==='fly'?g.end:p?[a,b]:[x,y];
     const arc=u=>[157+u*(target[0]-157),346+u*(target[1]-346)-680*u*(1-u)];
     if(!win&&mode!=='fly'){
       for(let i=0;i<20;i++)dot(...arc(i/19),6,cream);
       if(p)ring(a,b,22,dist(a,b,x,y)<=g.radius?jade:'#bc5260');
       halo(157,346,50);arrow(250,370,0,.83);
     }
     // A bola alcança o aro em 0,77 s. Na volta ela acompanha o focinho
     // e termina exatamente na marca de onde parte o próximo lançamento.
     const back=clamp((age-.77)/.68,0,1);
     const run=g.hit?Math.sin(Math.PI*.5*(back?1-back:f)):0;
     const dx=127+(x-127)*run,dy=211+run*(y-271);
     dog(dx,dy,154,run?(back?1.32:-1.32):0,Math.floor(t*5)%2);
     if(g.hit&&back)ball(dx+30*back-65*Math.sin(Math.PI*back),dy+60+75*back,33,8+back*4);
     else ball(...arc(f),33,f*8);
     if(win)for(let j=0;j<3;j++)star(65+60*j,j===1?59:82,22,sun);
   }else if(id==='tesouro43'){
     box(0,0,720,480,0,'#80d5dc');dot(487,235,450,'#fff9d5',358);dot(512,233,464,'#f7d487',355);
     for(let j=1;j<132;j++)dot(169+j*137%552,61+j*65%413,2+j%4,j%2?'#eebb65':'#ffedbb',2);
     dog(94,237,167,-.38,Math.floor(t*2)%2);
     if(!win){
       const [x,y]=goal(g),[a,b]=g.probe,angle=Math.atan2(y-b,x-a);
       if(mode==='dig'){
         const k=clamp(g.digs/(65+level*29),0,1);
         dot(x,y,69,'#e1a96c',52);dot(x,y,56,'#b4835b',43);
         badge(x,y,4,.3+k*1.2);star(x,y,55*(1-k),sun);
         halo(x,y,66);arrow(x+40*Math.sin(t*5),y-68,0,.62);
       }else{
         local(a,b,()=>{
           for(let j=0;j<3;j++){c.globalAlpha=.6+.28*Math.sin(t*5-j);badge(76+j*41,0,4,.4+j*.08,false)}
         },angle);
         line(a-55,b+52,a-18,b+18,20,'#b55d39');dot(a,b,43,'#cbf8fdcd');ring(a,b,46,ink,9);ring(a,b,40,cream,4);
         dot(a-10,b-16,9,cream);
         local(a,b,()=>{arrow(12,0,0,.69,g.distance<130?'#f35f41':jade)},angle);
       }
     }else{dot(400,243,99,cream);badge(400,243,4,2.65)}
   }else if(id==='lacos43'){
     box(0,0,720,480,0,'#fad6e0');for(let j=0;j<112;j++)dot(j*97%720,j*71%480,4,'#ffffff68');
     if(win){
       dot(360,226,209,cream);dot(360,226,195,'#ffe4c9');
       for(const s of [-1,1])for(let i=0;i<3;i++)star(360+s*(207+i%2*49),103+104*i,24,sun);
     }
     dog(win?360:603,win?174:209,win?249:189,0,Math.floor(t*2)%2);
     function scarf(x,y,z,model){
       local(x,y,()=>{
         box(-147,-84,294,187,26,'#c47084');box(-147,-92,294,187,26,mode==='color'&&!model?cream:palette[g.tint]);
         c.strokeStyle=cream;c.lineWidth=3;c.setLineDash([7,6]);c.beginPath();c.roundRect(-137,-82,274,168,16);c.stroke();c.setLineDash([]);
         if(model||mode!=='color')for(let i=0;i<g.total;i++){
           const [a,b]=mark(g,i);badge(a-355,b-225,g.pattern[i],1,!model&&!g.placed.has(i))
         }
       },0,z)
     }
     if(win)scarf(360,327,.61,false);
     else{
       box(15,94,175,192,19,cream);scarf(102,171,.54,true);txt('MODELO',102,253,24);
       if(mode!=='gift'||!p)scarf(355,225,1,false);
     }
     if(!win&&mode==='gift'){arrow(481,106,0);if(p)scarf(p.x,p.y,.69,false)}
     if(mode!=='gift'){
       for(let i=0;i<g.options;i++){
         const [x,y]=rack(g,i);
         dot(x,y+5,46,'#bc7789');dot(x,y,46,cream);
         if(mode==='color')dot(x,y,38,palette[i]);else badge(x,y,i,1.12);
       }
       if(p&&p.k>=0&&mode==='stamp')badge(p.x,p.y,p.k,1.2);
       else if(idle){const i=g.pattern.findIndex((_,j)=>!g.placed.has(j));halo(...rack(g,mode==='color'?g.tint:g.pattern[i]),49);if(mode==='stamp')halo(...mark(g,i),35)}
     }
   }
   const done=id==='vias43'?g.route.length:id==='lacos43'?g.placed.size:n;
   const count=id==='vias43'?g.road.filter(Boolean).length:g.total;
   box(12,10,111,39,18,'#ffffffed');star(35,29,14,sun);txt(done+' / '+count,82,31,22);
   if(g.flash&&t-g.flash[2]<.68){
     const [x,y,v]=g.flash,d=(t-v)/.68;c.globalAlpha=1-d;
     for(let j=0;j<9;j++)star(x+Math.sin(tau*j/9)*(1+d)*51,y+Math.cos(tau*j/9)*(1+d)*51,12,j%2?cream:sun)
   }
   c.restore();
 }
 const cards=new Map();
 function cover(id,level=1){
   const key=id+'-'+level;
   if(!cards.has(key)){
     const cv=document.createElement('canvas');cv.width=540;cv.height=360;
     const g=create(id,level,()=>.46);g.time=3;
     if(id==='tear43'){g.n=2;g.side=0}
     if(id==='lacos43'){g.mode='stamp';g.placed.add(0)}
     if(id==='gol43'){g.fly=.3;g.play=true}
     draw(cv.getContext('2d'),g);
     if(cards.size>22)cards.delete(cards.keys().next().value);
     cards.set(key,'<img class="cena18 capa21 friendCover43" alt="" src="'+(cv.toDataURL?.('image/webp',.85)||'')+'">');
   }
   return cards.get(key);
 }
 function install({GAMES,G15,body,current,setLine,success,paused}){
   for(const id of keys){
     const [name,desc]=catalog[id];
     G15[id]=[name,desc,5];
     GAMES[id]={name,rounds:1,icon:'estrela',next(){
       const turn=current(),g=create(id,turn.level),area=body();
       area.innerHTML='<button class="say" id="sayLine"></button><canvas class="bath42 friend43" aria-label="'+desc+'"></canvas><div class="bathStep42" role="status"></div>';
       const board=area.querySelector('.friend43'),label=area.querySelector('.bathStep42');
       turn.gesto=()=>({el:board,p:gesto(g)});
       board.width=1080;board.height=720;
       const ctx=board.getContext('2d');
       let done=false,prev='',last=null,dirty=true;
       const live=()=>!done&&current()===turn&&area.isConnected;
       function refresh(){
         let line=hint(g);
         if(prev!==line&&!g.win){prev=line;setLine(line,line,line)}
         const status=g.win?'Muito bem!':id==='vias43'?(g.ready?'Estrada ligada!':'Siga o caminho verde'):
           id==='lacos43'?['Cor','Estampas','Entregar'][['color','stamp','gift'].indexOf(g.mode)]:
           ({agil43:'Obstáculos',gol43:'Defesas',tesouro43:'Tesouros',busca43:'Bolas',tear43:'Fios'})[id]+'  '+g.n+' / '+g.total;
         if(label.textContent!==status)label.textContent=status;
         Ritmo47.medir(()=>draw(ctx,g));dirty=false;
         if(g.win){done=true;success('Conseguiu!')}
       }
       function input(e,fn,cancel=false){
         if(!live()||turn.lock||paused()||(!cancel&&e.button>0))return;
         const r=board.getBoundingClientRect();
         if(!r.width||!r.height){cancelTouch(g);return}
         e.preventDefault();
         fn(g,(e.clientX-r.left)*720/r.width,(e.clientY-r.top)*480/r.height,e.pointerId,cancel);
         if(fn===down&&g.touch?.id===e.pointerId)board.setPointerCapture?.(e.pointerId);
         dirty=true;
       }
       board.onpointerdown=e=>input(e,down);
       board.onpointermove=e=>{if(g.touch)input(e,move)};
       board.onpointerup=e=>input(e,up);
       board.onlostpointercapture=board.onpointercancel=e=>input(e,up,true);
       turn.stopWait=()=>{g.touch=null;done=true};
       function frame(now){
         if(!live())return;
         if(paused()||document.hidden){last=null;cancelTouch(g)}
         else if(last===null||dirty||now-last>=Ritmo47.intervalo(!!g.touch||g.mode!=='move'||g.play)){
           tick(g,last===null?0:Math.min(.1,(now-last)/1000));last=now;refresh()
         }
         if(live())requestAnimationFrame(frame)
       }
       refresh();requestAnimationFrame(frame);
     }};
   }
 }
 function gesto(g){
   const {id,n,mode}=g;
   if(g.win||['drive','fly','run'].includes(mode))return null;
   if(id==='tear43')return mode==='beat'?[[360,104],[360,202]]:[thread(g,g.order[n]),[goalX(g),rowY(g)]];
   if(id==='vias43'){
     if(g.ready)return [[68,cell(g,0)[1]]];
     // Se a ligação parou numa ponta fixa, gire a vizinha que ainda está solta.
     const solta=i=>g.road[i]&&!g.road[i].locked;
     const i=solta(g.gap)?g.gap:g.road.findIndex((_,j)=>solta(j)&&!g.route.includes(j));
     return [cell(g,i)];
   }
   if(id==='busca43')return [[157,346],hoop(g)];
   if(id==='gol43')return g.play?null:!surpresa(g)&&Math.abs(g.player-g.aim)<62?[[g.player,145]]:[[g.player,150],[g.aim,150]];
   if(id==='agil43')return [[180+hurdle(g)*180,392]];
   if(id==='tesouro43')return mode==='dig'?Guia47.esfregar(goal(g),42,8):[g.probe,goal(g)];
   if(mode==='color')return [rack(g,g.tint)];
   if(mode==='gift')return [[355,222],[587,242]];
   const i=g.pattern.findIndex((_,j)=>!g.placed.has(j));
   return [rack(g,g.pattern[i]),mark(g,i)];
 }
 return {gesto,keys,catalog,create,hint,draw,cover,install,down,move,up,tick,cell,hoop,thread,goal,rack,mark,hurdle,goalX};
})();
if(typeof module!=='undefined')module.exports=Amigos43;
