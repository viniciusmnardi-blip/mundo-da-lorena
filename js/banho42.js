// Banho da Lolo. O desenho e os gestos usam o mesmo espaço de 720 × 480.
// Só o estado desta rodada guarda a roupa de banho e os brinquedos.
const Banho42=(()=>{
 const tau=Math.PI*2,dist=(x,y,a,b)=>Math.hypot(x-a,y-b);
 const toys=['o patinho','o barco','a estrela','a bola'];
 const sequences=[[0],[1,0],[3,2],[2,0,1],[1,3,0,2]];
 const docks=[[171,273],[570,273],[248,274],[493,274]];
 const steps=['Água','Brincar','Espuma','Enxaguar','Secar','Pentear'];
 function create(level){
   const needs=sequences[level-1].slice();
   return {level,step:0,water:0,running:false,needs,toys:[],time:0,done:new Set(),scrub:[],touch:null,flashes:[],hint:0,finished:false};
 }
 function slots(g){
   const list=g.needs.slice().sort((a,b)=>a-b);
   return list.map((id,i)=>[360+(i-(list.length-1)/2)*122,410,id]);
 }
 function spots(g){
   const n=g.level+1,out=[];
   for(let i=0;i<n;i++){
     const t=2*i/(n-1)-1;
     out.push([360+t*80,79+34*t*t+([4,5].includes(g.level)&&i%2?9:0)]);
   }
   if(g.level>=2)out.push([303,196]);
   if(g.level>=3)out.push([417,196]);
   // Só os brinquedos que já flutuam na banheira podem ter tinta.
   return out.concat(docks.slice(0,Math.min(g.toys.length,Math.max(0,g.level-3))));
 }
 // Os brinquedos podem entrar na ordem que a criança quiser. A dica aponta um que falta.
 const proximo=g=>g.needs.find(k=>!g.toys.includes(k));
 function prompt(g){
   return ['Toque na torneira para encher a banheira.', 'Leve '+toys[proximo(g)]+' até a água.',
     'Passe a esponja nas estrelinhas de tinta.', 'Deslize a ducha sobre a espuma.',
     'Seque as gotinhas com a toalha.', 'Deslize o pente de uma ponta à outra.', 'Tudo pronto!'][g.step];
 }
 function advance(g){
   g.touch=null;g.step++;g.done.clear();g.scrub.length=0;g.hint=g.time;
   if(g.step===6){g.finished=true;for(let j=0;j<16;j++)flash(g,250+j*15,105+20*Math.cos(j));}
 }
 function tick(g,dt){
   g.time+=dt;
   if(g.running){
     g.water=Math.min(1,g.water+dt*.85);
     if(g.water>=1){g.running=false;advance(g)}
   }
   g.flashes=g.flashes.filter(a=>g.time-a.t<.59);
 }
 function flash(g,x,y){g.flashes.push({x,y,t:g.time})}
 function down(g,x,y,id){
   if(g.touch||g.running||g.finished)return;
   if(!g.step){
     if(dist(x,y,120,182)<69||dist(x,y,175,209)<36)g.running=true;
     else g.chama=g.time;
     return;
   }
   if(g.step===1){
     const target=slots(g).find(([a,b,k])=>dist(x,y,a,b)<56&&!g.toys.includes(k));
     if(target)g.touch={x,y,id,toy:target[2]};
     else g.hint=g.time-2;
     return;
   }
   g.touch={x,y,id};
   stroke(g,x,y,id);
 }
 function stroke(g,x,y,id){
   const p=g.touch;
   if(!p||p.id!==id)return;
   const {x:ox,y:oy}=p;p.x=x;p.y=y;
   if(g.step===1)return;
   const dx=x-ox,dy=y-oy,ds=dx*dx+dy*dy;
   // Com um evento por quadro a ponta ainda percorre o segmento inteiro.
   if(g.step===5){
     if(!p.start){
       if(Math.abs(oy-110)<65&&Math.abs(ox-360)>=47&&Math.abs(ox-360)<140)p.start=Math.sign(ox-360);
       else if(Math.abs(y-110)<65&&Math.abs(x-360)>=47&&Math.abs(x-360)<140)p.start=Math.sign(x-360);
     }
     if(y<15||y>190){p.start=0;return}
     if(p.start&&p.start*(x-360)<=-52)advance(g);
     return;
   }
   const list=spots(g),len=Math.sqrt(ds),radius=g.level<=2?45:34;
   list.forEach(([a,b],i)=>{
     if(g.done.has(i))return;
     if(g.step===2){
       // Conta só a extensão da passada dentro da mancha. O resultado independe
       // da frequência dos eventos de toque e um toque parado não esfrega.
       if(!len)return;
       const along=((a-ox)*dx+(b-oy)*dy)/len,across=((a-ox)*dy-(b-oy)*dx)/len;
       if(Math.abs(across)>=radius)return;
       const half=Math.sqrt(radius*radius-across*across);
       const rubbed=Math.min(len,along+half)-Math.max(0,along-half);
       if(rubbed<=0)return;
       g.scrub[i]=Math.min(1,(g.scrub[i]||0)+rubbed/(g.level===1?26:32));
       if(g.scrub[i]<1)return;
     }else{
       const t=ds?Math.max(0,Math.min(1,((a-ox)*dx+(b-oy)*dy)/ds)):0;
       if(dist(a,b,ox+t*dx,oy+t*dy)>=radius)return;
     }
     g.done.add(i);flash(g,a,b);g.hint=g.time;
   });
   if(g.done.size===list.length)advance(g);
 }
 function release(g,x,y,id,cancel=false){
   const p=g.touch;
   if(!p||p.id!==id)return;
   if(!cancel){
     if(g.step===1){
       if(x>=97&&x<=623&&y>=200&&y<=346){
         flash(g,...docks[g.toys.length]);g.toys.push(p.toy);
         if(g.toys.length===g.needs.length)advance(g);
       }
     }else stroke(g,x,y,id);
   }
   g.touch=null;
 }
 // Arte do banheiro e dos instrumentos. O personagem usa o mesmo modelo da vila.
 function pens(c){
   const fill=k=>{c.fillStyle=k;c.fill()};
   function box(x,y,w,h,r,k){c.beginPath();c.roundRect(x,y,w,h,r);fill(k)}
   function oval(x,y,r,h,k){c.beginPath();c.ellipse(x,y,r,h,0,0,tau);fill(k)}
   function line(k,w,...p){c.strokeStyle=k;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(...p[0]);for(const pair of p.slice(1))c.lineTo(...pair);c.stroke()}
   function poly(k,...p){c.beginPath();for(const pair of p)c.lineTo(...pair);c.closePath();fill(k)}
   function star(x,y,r,k,n=5){
     const v=[];for(let i=0;i<n*2;i++){const a=i*Math.PI/n,r1=r*(i%2?.51:1);v.push([x+Math.sin(a)*r1,y-Math.cos(a)*r1])}poly(k,...v);
   }
   function grad(y,h,...colors){
     const g=c.createLinearGradient(0,y,0,y+h);colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g;
   }
   function ring(x,y,r,k,w=4){c.beginPath();c.arc(x,y,r,0,tau);c.strokeStyle=k;c.lineWidth=w;c.stroke()}
   return {box,oval,line,poly,star,grad,ring};
 }
 function room(c,g){
   const {box,oval,line,poly,star,grad,ring}=pens(c);
   const colors=[['#b6eee9','#76cbd0'],['#dad5fc','#a996df'],['#ffd9df','#f4a8b0'],['#b0e7fd','#73b9e9'],['#bbdfef','#7d92cf']][g.level-1];
   box(0,0,720,480,0,grad(0,350,...colors));
   for(let i=0;i<11;i++)line('#ffffff63',3,[i*72,0],[i*72,390]);
   for(let i=0;i<6;i++)line('#ffffff63',3,[0,i*72],[720,i*72]);
   for(let i=1;i<10;i+=2)for(let j=1;j<6;j+=2)star(i*72,j*72,10,'#fff7df99',4);
   box(0,333,720,147,0,grad(333,147,'#edbdac','#ffe9ce'));
   for(let i=-3;i<8;i++)line('#fff1da66',4,[360+i*105,333],[360+i*158,480]);
   box(0,326,720,13,3,'#fff6df');
   // Janela redonda, céu, nuvem e cortina.
   oval(123,92,79,79,'#77545e38');oval(123,86,78,78,'#daa262');oval(123,86,73,73,'#fff4dc');
   oval(123,86,63,63,g.level===5?'#5969aa':grad(25,115,'#69c6fa','#d1f6ff'));
   c.save();c.beginPath();c.arc(123,86,63,0,tau);c.clip();
   oval(140,64,23,23,'#fff2a0');if(g.level===5)oval(149,56,22,22,'#5969aa');
   for(const [x,y,r] of [[72,110,24],[97,107,31],[120,118,19],[164,133,34]])oval(x,y,r,r*.7,'#fff9f3');
   box(116,17,12,140,3,'#fff8dc');box(54,82,138,10,4,'#fff8dc');
   c.restore();
   box(480,71,157,13,5,'#91596550');box(475,59,165,17,6,'#b57b66');box(475,56,165,10,5,'#ffeaca');
   for(const [x,y,k] of [[486,6,'#f88399'],[530,16,'#8f80d3']]){
     box(x+9,y-9,19,16,3,'#8c587b');box(x+9,y-14,29,7,3,'#fff5df');
     box(x,y,34,58-y,9,k);box(x+5,y+6,5,58-y-13,3,'#ffffff66');star(x+20,y+24,8,'#fff4bb');
   }
   for(let j=-2;j<=2;j++){
     c.save();c.translate(608,34);c.scale(.62,.62);c.rotate(j*.57);
     oval(0,-25,11,33,j%2?'#4cbe91':'#279883');line('#93e1af',2,[0,-2],[0,-42]);c.restore();
   }
   poly('#ee7e5b',[591,30],[625,30],[620,57],[596,57]);box(588,27,40,8,4,'#ffb27b');
   oval(360,416,288,51,'#b97d874d');oval(360,412,277,48,'#74bdbe');oval(360,412,254,41,'#ffefdc');oval(360,412,241,35,'#93d9d2');
 }
 function toy(c,k,x,y,time,r=1){
   const {box,oval,line,poly,star,grad}=pens(c);
   c.save();c.translate(x,y);c.rotate(.07*Math.sin(time*3+k));c.scale(r,r);
   if(k===0){
     oval(1,7,32,19,'#ec9431');oval(-2,3,32,19,'#ffce38');oval(12,2,16,9,'#ffea75');
     oval(-14,-13,19,19,'#ffdc42');oval(-30,-8,11,6,'#ee7641');
     oval(-20,-16,3.6,4.4,'#472c46');oval(-21,-17,1.3,1.6,'white');oval(-9,-9,4,2.6,'#ff9e67');
   }else if(k===1){
     line('#85465f',5,[0,-31],[0,14]);poly('#ff637a',[-4,-29],[-4,4],[-30,4]);poly('white',[5,-23],[5,4],[29,4]);
     poly('#447ecd',[-37,7],[37,7],[22,26],[-22,26]);box(-36,4,72,7,3,'#ffb249');
     for(const j of [-14,0,14])oval(j,17,3,3,'white');
   }else if(k===2){
     star(0,4,36,'#d95174');star(0,0,36,'#ff8492');
     for(const j of [-7,7])oval(j,-3,2.5,4,'#502753');
     line('white',3,[-4,4],[0,7],[4,4]);
   }else{
     oval(0,0,30,30,grad(-30,60,'#ff9bc4','#eb4276'));c.save();c.rotate(.7);
     oval(0,0,16,30,'#fff7de');oval(0,0,7,30,'#6ccfc9');c.restore();oval(-12,-13,6,5,'#ffffffa0');
   }
   c.restore();
 }
 function tool(c,step,x,y,scale){
   const {box,oval,line,poly,star,grad}=pens(c);c.save();c.translate(x,y);c.scale(scale,scale);
   if(step===2){
     c.rotate(-.28);box(-37,-17,74,47,15,'#e69831');box(-38,-27,76,46,14,'#ffdb55');
     for(const [a,b] of [[-21,-11],[-4,5],[17,-14],[23,5]])oval(a,b,5,5,'#eda745');
     for(let i=0;i<4;i++)oval(-22+i*13,-27-i%2*5,11,11,'#fffbff');
   }else if(step===3){
     line('#345e9b',15,[0,-50],[22,-73],[59,-73]);line('#83d7ef',8,[0,-51],[22,-74],[59,-74]);
     oval(0,-46,30,22,'#5a88cc');box(-35,-46,70,12,6,'#d7faff');
     for(let i=-2;i<=2;i++)line('#43b6f6',6,[i*12,-27],[i*17,-1+5*(i%2)]);
   }else if(step===4){
     c.rotate(.15);box(-42,-22,84,58,10,'#cf628c');box(-42,-32,84,56,10,'#ff9db6');
     for(const i of [-1,1])box(i*29-3,-32,6,56,2,'#ffefd5');star(0,-4,15,'#fff3ce');
   }else{
     c.rotate(.09);for(let j=-4;j<=4;j++)box(j*9-3,-14,6,39,3,'#8b56ac');
     box(-43,-25,86,17,8,'#ad6bca');box(-40,-24,80,6,3,'#e7b5f6');star(26,-16,10,'#ffe648');
   }
   c.restore();
 }
 // Respingos de tinta lavável. A estrela indica onde esfregar, e a espuma
 // cresce à medida que a tinta encolhe sob a esponja.
 function marks(c,g,list,bubble,lift){
   const {oval,poly,star,grad}=pens(c);
   const dyes=[['#82ebce','#119294'],['#ffabbd','#dc3d75'],['#a99aff','#6546bc']];
   const n=g.step,t=g.time;
   for(const [i,[x,y]] of list.entries()){
     const dock=docks.indexOf(list[i]),hit=g.done.has(i);
     c.save();
     if(dock!==-1)c.translate(x+3*Math.sin(t*3),y+3*Math.sin(t*4+dock));
     else c.translate(x,y-lift);
     const r=y>150?.74:.91;
     c.scale(r,r);
     const part=n<2?0:n===2?g.scrub[i]||0:1;
     if(n<3&&part<1){
       const [light,dark]=dyes[i%3];
       c.save();c.scale(1-.62*part,1-.62*part);
       c.rotate(.22*Math.sin(i*7+t*2));
       for(let k=0;k<5;k++){
         const a=tau*k/5+.2,r=13+2*Math.sin(k*i);
         oval(Math.cos(a)*r,Math.sin(a)*r,6,6,dark);
       }
       oval(0,0,16,16,grad(-14,28,light,dark));
       oval(-15,-16,3,3,light);oval(19,9,3.4,3.4,dark);
       oval(-6,-10,4,1.8,'#ffffffa8');
       c.restore();
     }
     if((n===2&&part>0)||(n===3&&!hit)){
       for(let j=-1;j<2;j++){
         const rr=(j?12:15)*part,b=9*j*j+7*(1-part);
         oval(j*11,b,rr,rr,'#b9dff7');oval(j*11,b-4,rr,rr,'white');
       }
       bubble(6,-13+3*Math.sin(t*3),8*part);
     }
     // Mesmo com bastante espuma, só uma marca concluída perde a estrela.
     if(n===2&&!hit){
       const size=12+Math.cos(t*4)-2*part;
       if(part)star(0,0,size+3,'#d4882f');
       star(0,0,size,'#fff39a');
     }
     if((n===3&&hit)||(n===4&&!hit)){
       poly('#b8fcff',[0,-18],[-12,2],[12,2]);oval(0,5,12,12,'#b8fcff');
       oval(0,4,9,10,'#54c6fb');oval(-4,1,3,4,'white');
     }
     c.restore();
   }
 }
 function paint(c,g,look,base){
   const {box,oval,line,poly,star,grad,ring}=pens(c);
   const {time:t,step:n,touch:p}=g,s=Math.sin(t*3),pulse=Math.cos(t*4),w=g.water;
   const shine=(x,y,r)=>{ring(x,y,r+2*pulse,'#aa6328',6);ring(x,y,r+2*pulse,'#ffed70',4);star(x+r*.72,y-r*.76,11+s*2,'white',4)};
   if(base)c.drawImage(base,0,0,720,480);else room(c,g);
   const bubble=(x,y,r)=>{
     oval(x,y,r,r,'#f5ffff59');ring(x,y,r,'#fffafaac',2);
     oval(x-r*.35,y-r*.4,r*.24,r*.2,'white');
   };
   for(let j=0;j<9;j++){
     const x=(j%2?537:15)+(j*71)%161,y=335-((t*24+j*98)%380);
     bubble(x+Math.sin(t+j)*8,y,6+(j*17)%13);
   }
   // A Mamãe Ro cuida do banho: fica atrás da banheira e entrega a ferramenta da vez.
   if(typeof Cenas52!=='undefined')Cenas52.gente(c,'ro',588,322,232,{yaw:-.4,t,act:n>1&&n<6?'carry':'',alegre:n===6||g.flashes.length>0,sombra:false});
   for(let a of [191,529]){oval(a,405,22,21,'#af6851');oval(a,399,21,21,'#ffbb55')}
   // Borda traseira e superfície com ondas.
   box(67,237,586,119,54,'#fff9ee');box(83,249,554,105,45,'#c4d9de');
   if(w){
     const h=314-w*53;
     box(91,h,538,335-h,24,grad(h,59,'#73ebec','#28afd8'));
     for(let j=0;j<9;j++)line('#ddffffa0',3,[115+57*j,h+14+(j%3)*13],[137+57*j,h+14+(j%3)*13+3*s]);
   }
   // Torneira de latão com registro em forma de flor.
   for(const [a,b,k] of [[0,29,'#a56849'],[-3,24,'#e6a643'],[-6,8,'#ffe399']]){
     line(k,b,[120+a,253],[120+a,213+a],[133+a,203+a],[172+a,203+a],[179+a,212+a]);
   }
   box(163,207,32,14,6,'#a9694e');box(163,205,32,11,6,'#ffce66');
   if(n===0&&!g.running)shine(120,182,43+Math.max(0,1-(t-(g.chama??-9))/.6)*20);
   for(let j=0;j<5;j++){const a=tau*j/5+(g.running?w*4:0);oval(120+Math.cos(a)*18,182+Math.sin(a)*18,14,14,'#db5076')}
   oval(120,182,18,18,'#ff8a90');oval(120,182,11,11,'#ffe899');
   if(g.running){
     line('#65e7fe',18,[179,222],[179,315-w*53]);
     for(let j=0;j<3;j++)oval(176,224+(j*19+t*150)%(86-w*52),3,6,'white');
     for(let j=0;j<6;j++)bubble(177+Math.sin(t*7+j)*28,310-w*53-10*Math.cos(t*7+j),6);
   }
   const costume={skin:look.skin,hair:look.hair,hairColor:look.hairColor,eyes:look.eyes,traje:'banho42',crown:n===6?'laco':'nada',dressColor:['rosa','azul','lilas','verde','vermelho'][g.level-1]};
   const lift=n===6?Math.abs(s)*10:1.6*s;
   const hero=Bonecos.person('lorena',costume,0,1,'swim',{turn:0,lift:.60}).large(480);
   c.save();c.beginPath();c.rect(0,0,720,324);c.clip();
   Volume.put(c,hero,360,385-lift,14);c.restore();
   if(w){
     box(241,321-w*38,240,11+w*36,5,'#77ecedc9');
     for(let j=0;j<19;j++){
       const x=228+j*14,y=324-w*37+Math.sin(t*3+j)*4+(j%3)*5,r=8+(j*7)%9;
       oval(x,y+5,r,r,'#c5eef9');oval(x,y,r,r,'#f5ffff');
     }
   }
   for(const [j,k]of g.toys.entries()){
     const [x,y]=docks[j];toy(c,k,x+3*s,y+Math.sin(t*4+j)*3,t,.86);
   }
   const list=spots(g);
   if(n<=4)marks(c,g,list,bubble,lift);
   // Pés, corpo e detalhe em porcelana.
   box(76,310,568,92,45,grad(311,95,'#d2e4ea','#fff7ea','#96c5d7'));
   box(62,309,596,30,15,'#aacada');box(61,306,598,24,12,'#fffdfa');
   line('#ffcf82',5,[108,348],[612,348]);
   if(n===1){
     box(94,354,532,114,37,'#9b685f45');box(94,349,532,111,37,'#fff4d6');
     for(const [x,y,k]of slots(g)){
       if(g.toys.includes(k)){oval(x,y,31,31,'#a4dcca');line('#fff9eb',7,[x-12,y],[x-2,y+11],[x+15,y-10]);continue}
       const current=k===proximo(g);
       oval(x,y,43,43,'#fff8b6');if(current)shine(x,y,45);
       if(k!==p?.toy)toy(c,k,x,y+(current?4*s:0),t);
     }
     const x=p?Math.max(134,Math.min(586,p.x)):docks[g.toys.length][0];
     if(!p||p.y>346){
       line('#277795',13,[x,311+s*4],[x,269+s*4],[x-14,284+s*4]);line('#277795',13,[x,269+s*4],[x+14,284+s*4]);
       line('#fff7c4',7,[x,311+s*4],[x,269+s*4],[x-14,284+s*4]);line('#fff7c4',7,[x,269+s*4],[x+14,284+s*4]);
     }
     if(p)toy(c,p.toy,p.x,p.y-13,t,1.1);
   }else{
     for(let j=0;j<6;j++){
       const x=172+j*58,y=367;
       oval(x,y,18,18,j<n?'#24ad95':j===n?'#e58933':'#bcd4db');
       if(j<n)line('white',5,[x-8,y],[x-2,y+6],[x+8,y-5]);
       else if(j===n)star(x,y,12,'#fff3ad');else oval(x,y,8,8,'#edf9f8');
     }
     if(n>1&&n<6){
       if(n===5){
         line('#784574',9,[281,99],[439,99],[424,84]);line('#784574',9,[439,99],[424,114]);
         line('#ffeda8',5,[281,99],[439,99],[424,84]);line('#ffeda8',5,[439,99],[424,114]);
       }else{
         // Mostra também uma passada curta que ainda não completou uma marca.
         const amount=n===2?g.scrub.reduce((a,v)=>a+v,0):g.done.size;
         box(523,373,84,10,5,'#abcdd4');
         if(amount)box(523,373,84*amount/list.length,10,5,'#179b88');
         c.save();c.font='bold 21px sans-serif';c.fillStyle='#285267';c.textAlign='center';
         c.fillText(g.done.size+'/'+list.length,565,369);c.restore();
       }
       // O desenho dá uma pista de movimento se a criança estiver esperando.
       const idle=(t-g.hint)%5,demo=!p&&idle>2.8;
       const point=list.find((a,i)=>!g.done.has(i))||list[0];
       const u=Math.min(1,(idle-2.8)/1.8);
       const x=demo?(n===5?278+164*u:point[0]-26+52*u):660;
       const y=demo?(n===5?86:point[1]-13):216;
       if(!p&&!demo){oval(x,y,46,46,'#fff8db');shine(x,y,44)}
       c.save();if(demo)c.globalAlpha=.68;
       tool(c,n,p?.x??x,(p?.y??y)+(n===3?15:p?-14:0),p?1:.8);c.restore();
     }else if(n===6)for(let j=0;j<9;j++)star(250+j*28,34+9*Math.sin(j+t*6),8+4*Math.cos(j+t*4),'#fff3a9',4);
   }
   for(const {x,y,t:when} of g.flashes){
     const a=(t-when)*1.66;
     star(x+Math.sin(x)*20*a,y-50*a,(1-a)*14,'#fffab8',4);
   }
 }
 function install({GAMES,G15,current,body,setLine,success,paused,look}){
   const name='Banho da Lolo',desc='Encha a banheira, leve os brinquedos à água e limpe as estrelas de tinta. Depois, penteie a Lolo.';
   G15.banho42=[name.toUpperCase(),desc,2];
   GAMES.banho42={name,icon:'🫧',rounds:1,thanks:'A Lolo ficou cheirosa!',next(){
     const turn=current(),area=body(),g=create(turn.level),appearance=look();
     area.innerHTML='<button class="say" id="sayLine"></button><canvas class="bath42" aria-label="'+desc+'"></canvas><div class="bathStep42" role="status"></div>';
     const board=area.querySelector('.bath42'),label=area.querySelector('.bathStep42');
     const bg=document.createElement('canvas');bg.width=board.width=1080;bg.height=board.height=720;
     const b=bg.getContext('2d'),c=board.getContext('2d');b.scale(1.5,1.5);c.scale(1.5,1.5);room(b,g);
     turn.gesto=()=>({el:board,p:gesto(g)});
     turn.tabuleiro=g;
     let was='',last=null,stopped=false,dirty=true;
     const live=()=>current()===turn&&!stopped&&area.isConnected;
     function redraw(){
       const tip=prompt(g);
       const count=g.step===1?(g.toys.length+1)+'/'+g.needs.length:
         g.step>=2&&g.step<=4?g.done.size+'/'+spots(g).length:'';
       const status=g.finished?'Banho completo!':(g.step+1)+' de 6  ·  '+steps[g.step]+(count?'  '+count:'');
       if(label.textContent!==status)label.textContent=status;
       if(tip!==was){was=tip;setLine(tip,tip,g.finished?false:tip)}
       Ritmo47.medir(()=>paint(c,g,appearance,bg));dirty=false;
       if(g.finished){stopped=true;success('Tudo pronto!')}
     }
     function loop(now){
       if(!live())return;
       if(paused()||document.hidden){last=null;g.touch=null}
       else if(dirty||last===null||now-last>=Ritmo47.intervalo(!!g.touch||g.running||g.flashes.length>0)){
         tick(g,last===null?0:Math.min(.1,(now-last)/1000));last=now;redraw();
       }
       if(live())requestAnimationFrame(loop);
     }
     function input(e,fn,cancel=false){
       if(!live()||turn.lock||paused()||e.button>0)return;
       e.preventDefault();
       const r=board.getBoundingClientRect();
       if(!r.width||!r.height)return;
       fn(g,(e.clientX-r.left)*720/r.width,(e.clientY-r.top)*480/r.height,e.pointerId,cancel);
       if(fn===down&&g.touch?.id===e.pointerId)board.setPointerCapture?.(e.pointerId);
       dirty=true;
     }
     board.onpointerdown=e=>input(e,down);
     board.onpointermove=e=>{if(g.touch)input(e,stroke)};
     board.onpointerup=e=>input(e,release);
     board.onpointercancel=board.onlostpointercapture=e=>input(e,release,true);
     turn.stopWait=()=>{stopped=true;g.touch=null};
     redraw();requestAnimationFrame(loop);
   }};
 }
 const cards=new Map();
 function cover(level,look){
   const key=JSON.stringify([level,look.skin,look.hair,look.hairColor]);
   if(!cards.has(key)){
     const g=create(level);g.step=3;g.water=1;g.toys=g.needs.slice();g.time=1.48;
     const cv=document.createElement('canvas');cv.width=720;cv.height=480;
     paint(cv.getContext('2d'),g,look);
     if(cards.size>=3)cards.delete(cards.keys().next().value);
     cards.set(key,'<img class="cena18 capa21 banhoCover42" alt="Banho da Lolo" src="'+(cv.toDataURL?.('image/webp',.86)||'')+'">');
   }
   return cards.get(key);
 }
 function gesto(g){
   if(g.finished||g.running)return null;
   if(!g.step)return [[120,182]];
   if(g.step===1){const [x,y]=slots(g).find(p=>p[2]===proximo(g));return [[x,y],[360,276]]}
   if(g.step===5)return [[438,110],[286,110]];
   const falta=spots(g).filter((_,i)=>!g.done.has(i));
   return g.step===2?Guia47.esfregar(falta[0],40,3):Guia47.passar(falta,40);
 }
 return {gesto,create,slots,spots,tick,down,stroke,release,prompt,paint,cover,install};
})();
if(typeof module!=='undefined')module.exports=Banho42;
