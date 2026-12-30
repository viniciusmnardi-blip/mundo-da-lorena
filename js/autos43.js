// Oficina da Tia Debs. O pátio e o elevador compartilham a câmera de 720 × 480,
// sem alterar os carros comprados para o jardim nem as moedas fora da rodada.
const Autos43=(()=>{
 const catalog={
   patio43:['Saída do pátio','Deslize os carros pela vaga. Abra caminho para o hatch laranja chegar à bandeira.','O hatch já pode sair!'],
   pneus43:['Pneus em dia','Encaixe o pneu certo, aperte os parafusos e leve o ar até a estrela.','O sedã está pronto para rodar!']
 };
 const keys=Object.keys(catalog);
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),tau=Math.PI*2;
 const near=(x,y,a,b,r)=>Math.hypot(x-a,y-b)<=r;
 const showroom={w:192,h:144,x:96};
 const props=[['sedan',1,6,3,2,'pneus43'],['hatch',8,6,3,2,'patio43'],['planta',0,2],['planta',11,2]];
 const inProp=(p,x,y)=>x>=p[1]&&x<p[1]+(p[3]||1)&&y<=p[2]&&y>p[2]-(p[4]||1);
 // A mesma malha aparece na vitrine, no comprovante e no jardim.
 function model(id,angle){
   return Volume.get('autos43/'+id+'/'+angle,()=>{
     const m=Volume.mesh(angle),{box,rod,ball,loft,face}=m;
     const hatch=id==='hatch',half=hatch?19:23,wheel=hatch?11.6:14.3;
     const paint=hatch?0xff7431:0x278cdf,rim=0xd8e8ef,dark=0x293555,glass=0x395f86,light=0xfff5d7;
     const mid=hatch?-3:-1,far=hatch?-17:-15,top=hatch?-15:-9,high=hatch?19:17;
     m.pick=m.sun=true;
     box(0,0,3,half*2,18.7,7.6,paint,2.35);
     box(0,0,2.5,half*2-.5,18.5,1.48,dark,.54);
     box(half-5.4,0,9,9.5,17.3,2,paint,.85);
     // Perfil inclinado do para-brisa, teto alto do hatch e porta-malas do sedã.
     const ring=(a,b,w,z)=>[[a,-w,z],[b,-w,z],[b,w,z],[a,w,z]];
     loft([ring(far,half-9,8.7,10),ring(top,5,7.3,high)],[glass,0x699cc0,glass,0x507fa9]);
     box((5+top)/2,0,high-.03,6.3-top,15.4,1.14,hatch?light:paint,.54);
     if(hatch)box(-15.8,0,high,3.1,16,1.43,light,.43);
     else box(-18.1,0,9.92,8,17.5,1.48,paint,.6);
     for(const s of [-1,1]){
       for(const [a,b]of [[far,top],[mid,mid],[half-9,5]])
         rod([a,s*8.8,10],[b,s*7.4,high],.69,a===mid?dark:paint);
       face([[mid+.49,s*8.78,10.45],[mid+2,s*8.78,10.45],[mid+4.4,s*7.42,high-.22],[mid+2.6,s*7.42,high-.22]],0x98c6d7);
       box(half-10,10*s,10.75,2.82,2.23,1.7,paint,.49);
       box(0,s*9.32,4.03,15,.42,.62,rim,.21);
       for(const x of [mid+2.72,mid-7])box(x,s*9.4,8.71,2.7,.49,.7,light,.3);
       for(const x of [-wheel,wheel]){
         rod([x,7*s,4.42],[x,10.3*s,4.42],4.4,dark,16);
         rod([x,10.28*s,4.42],[x,10.6*s,4.42],2.75,rim,12);
         rod([x,10.6*s,4.42],[x,10.7*s,4.42],1.94,dark,12);
         for(let j=0;j<5;j++)rod([x,10.8*s,4.42],[x+2*Math.cos(j*tau/5),s*10.8,4.42+2*Math.sin(j*tau/5)],.38,light,5);
         ball(x,10.88*s,4.42,.83,.21,.83,paint);
       }
       box(half-.11,5.74*s,7.55,1.25,5,2.56,light,.37);
       box(half+.54,7.3*s,7.58,.3,1.1,1.89,0xffb124);
       box(-half+.13,6*s,6.8,1.4,4.3,hatch?4:2.6,0xe23250,.51);
       box(s*half,0,3.96,1.18,15.5,1.13,rim,.49);
       box(s*(half+.53),0,5.03,.36,4.35,1.49,light,.16);
     }
     box(half-.04,0,6.33,1.12,6.73,2.73,dark,.47);
     ball(half+.58,0,7.71,.43,1,.92,light);
     return m;
   },6);
 }
 function floor(c){
   const {rect,border,poly}=Arquitetura.kit(c);
   for(const [id,x,y,w,h] of props){
     if(!w)continue;
     const u=(x+w/2)*16,v=(y+1-h/2)*16,k=id==='hatch'?'#b84826':'#176d94';
     rect(u-28,v-17,56,39,5,k);border(u-27,v-16,54,37,4,'#fff9e9',1.4);
     rect(u-25,v-14,50,28,2,id==='hatch'?'#ffcf97':'#ace6f1');
     c.fillStyle='#fffbea';c.textAlign='center';c.textBaseline='middle';c.font='900 5px sans-serif';
     c.fillText(id==='hatch'?'HATCH':'SEDÃ',u,v+17.35);
   }
   for(const x of [72,119])for(let y=68;y<121;y+=11)rect(x,y,1.64,6,.68,'#3c789a');
   for(const y of [74,84])poly('#56aaa7',88,y,96,y-4,104,y,104,y+2.3,96,y-1.7,88,y+2.3);
   for(const x of [6,166])for(let i=0;i<5;i++)for(let j=0;j<2;j++)rect(x+i*4,3+j*4,4,4,0,(i+j)%2?'#fff5d8':'#24577d');
 }
 // Os carros têm o comprimento anotado em vagas. Só o eixo longitudinal
 // pode mudar. O limite é calculado célula a célula, inclusive no arrasto rápido.
 const layouts=[
   ['.....','..AA.','HH...','...B.','...B.'],
   ['.....','..A..','HHA..','.....','.BB..'],
   ['.....','....B','HH.CB','...C.','..AA.'],
   ['..B..','..B.C','HHA.C','..A..','..DD.'],
   ['.....','..BCC','HHB.A','..D.A','..DEE']
 ];
 // Mais plantas por nível, geradas e resolvidas por busca com o mesmo número de
 // movimentos da primeira. Cada partida sorteia uma e pode espelhar a fila.
 const outras=[
   ['....A|....A|HH...|...BB|.....','.A...|.A...|HH...|...B.|...B.','.....|.....|HH...|...B.|AA.B.'],
   ['.....|...C.|HH.C.|.BA..|.BA..','.CA..|.CAB.|HH.B.|.....|.....','.....|.....|HH.B.|.C.B.|.CAA.','AA...|....C|HH..C|.....|..BB.'],
   ['B....|B....|HH.AC|...AC|.....','.....|...B.|HHCB.|..CAA|.....','.....|.....|HHAC.|.BAC.|.B...','...CC|...B.|HHAB.|..A..|.....'],
   ['.....|....C|HHDAC|..DAB|....B','.....|..CDD|HHC.A|....A|...BB','..B..|..B.D|HHACD|..AC.|.....','.....|..C..|HHCDA|..BDA|..B..'],
   ['....C|..B.C|HHB.E|..A.E|..ADD','..CEE|..CD.|HHBD.|..BAA|.....','..CAA|..C.E|HHD.E|..DBB|.....','....D|..A.D|HHA.E|..B.E|..BCC']
 ];
 function planta(level,random){
   if(!random)return layouts[level-1];
   const todas=[layouts[level-1],...outras[level-1].map(s=>s.split('|'))],p=todas[Math.floor(random()*todas.length)];
   return random()<.5?p.slice().reverse():p;
 }
 const step=81,left=147,top=38;
 const palette=['#fc7b32','#3dbae0','#b886e9','#58c496','#ee6984','#f3c447','#6584cb'];
 function parse(rows){
   const cars=[];
   for(const k of 'HABCDEF'){
     const y=rows.findIndex(s=>s.includes(k));if(y<0)continue;
     const x=rows[y].indexOf(k),vertical=rows[y+1]?.[x]===k;
     let len=1;while(rows[y+len*Number(vertical)]?.[x+len*Number(!vertical)]===k)len++;
     cars.push({x,y,vertical,len,color:palette[cars.length]});
   }
   return cars;
 }
 function bounds(cars,i){
   const {x,y,len,vertical:v}=cars[i],a=v?y:x,b=v?x:y;
   let lo=0,hi=5-len;
   cars.forEach((p,j)=>{
     if(i===j)return;
     const u=v?p.y:p.x,w=v?p.x:p.y;
     const parallel=v===p.vertical;
     if(b<w||b>=w+(parallel?1:p.len))return;
     if(u<a)lo=Math.max(lo,u+(parallel?p.len:1));else hi=Math.min(hi,u-len);
   });
   return [lo-a,hi-a];
 }
 // Quem segura o carro i naquele sentido. -1 é a borda do pátio.
 function barreira(cars,i,s){
   const p=cars[i],[lo,hi]=bounds(cars,i),d=s<0?lo-1:hi+1,v=p.vertical,frente=s<0?0:p.len-1;
   const x=p.x+(v?0:d+frente),y=p.y+(v?d+frente:0);
   return cars.findIndex((c,j)=>j!==i&&x>=c.x&&x<c.x+(c.vertical?1:c.len)&&y>=c.y&&y<c.y+(c.vertical?c.len:1));
 }
 function shift(cars,i,d){
   const out=cars.slice(),p=cars[i];out[i]={...p,[p.vertical?'y':'x']:(p.vertical?p.y:p.x)+d};return out;
 }
 // Busca em largura na planta pequena. Após cada jogada a próxima dica
 // continua válida, mesmo que a criança tenha movido outro carro antes.
 function solve(cars){
   const key=list=>list.map(p=>p.vertical?p.y:p.x).join('');
   const seen=new Set([key(cars)]),queue=[{cars,path:[]}];
   for(let n=0;n<queue.length;n++){
     const {cars:list,path}=queue[n];
     for(let i=0;i<list.length;i++){
       const [lo,hi]=bounds(list,i);
       for(let d=hi;d>=lo;d--){
         if(!d)continue;
         const next=shift(list,i,d),id=key(next);
         if(seen.has(id))continue;
         const moves=path.concat([[i,d]]);
         if(next[0].x===3)return moves;
         queue.push({cars:next,path:moves});seen.add(id);
       }
     }
   }
   return [];
 }
 function center(p){
   return [left+step*(p.x+(p.vertical?1:p.len)/2),top+step*(p.y+(p.vertical?p.len:1)/2)];
 }
 function create(id,level,random=null){
   const g={id,level,random,t:0,last:0,hold:null,moves:0,reject:0,done:false,trail:[],stars:[],bate:null,erros:0};
   if(id==='patio43'){
     g.cars=parse(planta(level,random));g.solution=solve(g.cars);g.best=g.solution.length;
   }else{
     g.wheel=0;g.total=wheels[level-1].length;prepare(g);
   }
   return g;
 }
 const hub=[200,281],capColors=['#ea6166','#1bb498','#598ad8'],press=[610,170],valve=[605,392];
 // Com duas rodas, cada uma ganha uma combinação própria de encaixe e pressão.
 // Cada linha descreve as rodas de um nível: calota, posição na bandeja, ar inicial e meta.
 const wheels=[
   [[0,0,0,2]],
   [[1,2,0,3]],
   [[2,1,5,2]],
   [[1,0,1,4],[0,2,6,3]],
   [[2,2,6,2],[1,1,1,5]]
 ];
 function prepare(g){
   g.phase=0;g.tight=0;g.last=g.t;g.reject=0;
   let [cap,slot,air,goal]=wheels[g.level-1][g.wheel];
   if(g.random){
     // Calota, bandeja e pressão mudam a cada partida, sem mudar o esforço do nível.
     const r=n=>Math.floor(g.random()*n);
     cap=r(g.level>1?3:2);slot=r(g.level>1?3:2);if(g.level>1&&r(2)){air=Math.min(5,air+1);goal=Math.min(6,goal+1)}
   }
   Object.assign(g,{cap,air,goal,bolts:[2,3,3,4,5][g.level-1]});
   const count=g.level>1?3:2,dir=(g.level+g.wheel)%2?1:-1;
   g.choices=Array.from({length:count},(_,i)=>({x:544,y:238+(i-(count-1)/2)*148,cap:(cap+dir*(i-slot)+count)%count}));
 }
 function bolt(g,k){
   // Ordem cruzada nas rodas de quatro ou cinco parafusos.
   const index=g.bolts===4?[0,2,1,3][k]:g.bolts===5?(2*k)%5:k;
   const angle=-tau/4+tau*index/g.bolts;
   return [hub[0]+72*Math.cos(angle),hub[1]+72*Math.sin(angle)];
 }
 // A mão pode pegar até a chave que se move ao demonstrar a jogada.
 function toolPose(g,demo=false){
   if(!demo&&g.t-g.last<=3.8)return [477,157,.84+.05*Math.sin(g.t*4)];
   const [bx,by]=bolt(g,g.tight),d=(Math.sin(g.t*2)+1)*.48;
   return [477+(bx-477)*d,157+(by-157)*d,.84-d*1.54];
 }
 function touchesTool(g,x,y){
   const [cx,cy,a]=toolPose(g),dx=x-cx,dy=y-cy;
   const along=clamp(dx*Math.cos(a)+dy*Math.sin(a),0,160);
   return near(dx,dy,along*Math.cos(a),along*Math.sin(a),58);
 }
 function prompt(g){
   if(g.done)return 'Muito bem!';
   if(g.id==='patio43'){
     if(g.exiting)return 'Caminho livre!';
     if(g.solution[0]?.[0]===0)return 'Leve o hatch laranja até a bandeira.';
     return g.show?'Mova o carro da seta.':'Deslize os carros para abrir caminho.';
   }
   if(g.phase===0)return 'Leve o pneu com o mesmo desenho até a roda.';
   if(g.phase===1)return 'Leve a chave até o parafuso aceso.';
   if(g.phase===2)return g.air>g.goal?'Toque no botão vermelho para tirar ar.':'Abaixe a bomba até o marcador chegar à estrela.';
   return g.wheel+1<g.total?'Agora, a outra roda!':'Muito bem!';
 }
 function stepInfo(g){
   if(g.id==='patio43')return 'Movimentos · '+g.moves;
   return 'Roda '+(g.wheel+1)+' de '+g.total+' · '+['Encaixar','Apertar','Calibrar','Pronto'][g.phase];
 }
 function sparkle(g,x,y){
   for(let i=0;i<8;i++)g.stars.push({x,y,angle:i*tau/8,t:g.t});
   g.reject=0;g.last=g.t;
 }
 function tick(g,dt){
   if(g.done)return;
   g.t+=dt;g.stars=g.stars.filter(s=>g.t-s.t<.64);
   if(g.exiting&&g.t-g.last>.76)g.done=true;
   if(g.phase===3&&g.t-g.last>.92){
     if(g.wheel+1===g.total)g.done=true;
     else {g.wheel++;prepare(g)}
   }
 }
 function hint(g){
   const [i,d]=g.solution[0]||[];
   if(i===undefined)return;
   const car=g.cars[i],v=car.vertical;
   const [x,y]=center(car);return {x,y,i,d,dx:v?0:d,dy:v?d:0};
 }
 function down(g,x,y,id=1){
   if(g.hold||g.exiting||g.done||g.phase===3)return;
   g.volta=null;
   const p={x,y,ox:x,oy:y,id};
   if(g.id==='patio43'){
     if(near(x,y,66,98,58))p.action='hint';
     else if(near(x,y,66,365,58))p.action='undo';
     else{
       const i=g.cars.findIndex(car=>{
         const [u,v]=center(car);
         return Math.abs(u-x)<step*(car.vertical?1:car.len)/2&&Math.abs(v-y)<step*(car.vertical?car.len:1)/2;
       });
       if(i===-1)return;
       p.i=i;p.vertical=g.cars[i].vertical;p.range=bounds(g.cars,i);p.delta=0;
     }
   }else if(g.phase===0){
     p.choice=g.choices.find(a=>Math.abs(x-a.x)<149&&Math.abs(y-a.y+4)<70);
     if(!p.choice)return;
   }else if(g.phase===1){
     if(!near(x,y,...bolt(g,g.tight),49)&&!touchesTool(g,x,y)&&!near(x,y,524,220,111))return;
   }else if(near(x,y,...valve,62))p.action='deflate';
   else if(near(x,y,...press,83))p.action='inflate';
   else return;
   g.hold=p;
 }
 function move(g,x,y,id=1){
   const p=g.hold;if(!p||p.id!==id)return;
   p.x=x;p.y=y;
   if(p.i!=null){
     const d=(p.vertical?y-p.oy:x-p.ox)/step;
     p.delta=clamp(d,...p.range);
     // Empurrou além do espaço: o carro que está no caminho balança e mostra o porquê.
     if(Math.abs(d-p.delta)>.3){if(!p.forcou){p.forcou=true;const j=barreira(g.cars,p.i,Math.sign(d));if(j>=0)g.bate={i:j,t:g.t}}}
     else p.forcou=false;
   }
 }
 function release(g,x,y,id=1,cancel=false){
   const p=g.hold;if(!p||p.id!==id)return;
   move(g,x,y,id);g.hold=null;
   if(cancel)return;
   const tap=near(x,y,p.ox,p.oy,22);
   if(g.id==='patio43'){
     if(p.action==='hint'){if(tap)g.show=true;return}
     if(p.action==='undo'){
       if(tap&&g.trail.length){
         g.cars=g.trail.pop();g.moves--;g.show=false;g.solution=solve(g.cars);g.last=g.t;
       }
       return;
     }
     const d=Math.sign(p.delta)*Math.floor(Math.abs(p.delta)+.64);
     if(!d){g.show=true;return}
     g.moves++;g.show=false;g.last=g.t;
     if(g.trail.length>49)g.trail.shift();
     g.trail.push(g.cars);g.cars=shift(g.cars,p.i,d);
     if(g.cars[0].x===3){g.exiting=true;sparkle(g,560,241)}
     else g.solution=solve(g.cars);
   }else if(g.phase===0){
     if(!near(x,y,...hub,155))return;
     if(p.choice.cap!==g.cap){g.reject=g.t+1.1;g.volta={cap:p.choice.cap,x,y,ax:p.choice.x,ay:p.choice.y-5,t:g.t};g.erros++;return}
     g.phase=1;sparkle(g,...hub);
   }else if(g.phase===1){
     const target=bolt(g,g.tight);
     if(!near(x,y,...target,58))return;
     sparkle(g,...target);g.giro={x:target[0],y:target[1],t:g.t};
     if(++g.tight===g.bolts)g.phase=2;
   }else{
     if(p.action==='deflate'&&tap)g.air=Math.max(0,g.air-1);
     else if(p.action==='inflate'&&Math.abs(x-p.ox)<133&&(tap||y-p.oy>54)){
       g.air=Math.min(6,g.air+1);g.pump=g.t;
     }else return;
     g.last=g.t;
     if(g.air===g.goal){g.phase=3;sparkle(g,...hub)}
   }
 }
 const ink='#233f53',white='#fffdf1',sun='#ffd457',teal='#19796f',slate='#52748b';
 function box(c,x,y,w,h,r,fill){
   c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
 }
 function dot(c,x,y,r,fill,ry=r){
   c.beginPath();c.ellipse(x,y,r,ry,0,0,tau);c.fillStyle=fill;c.fill();
 }
 function line(c,col,width,...pts){
   c.beginPath();c.moveTo(pts[0],pts[1]);
   for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
   c.lineJoin='round';c.lineCap='round';c.strokeStyle=col;c.lineWidth=width;c.stroke();
 }
 function poly(c,col,...pts){
   c.beginPath();c.moveTo(pts[0],pts[1]);
   for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
   c.closePath();c.fillStyle=col;c.fill();
 }
 function star(c,x,y,r,col,n=5){
   const pts=[];
   for(let i=0;i<2*n;i++){
     const a=i*tau/(2*n)-tau/4,s=i%2?.53*r:r;
     pts.push(x+s*Math.cos(a),y+s*Math.sin(a));
   }
   poly(c,col,...pts);
 }
 function cap(c,x,y,id,r){
   dot(c,x,y,r,capColors[id]);
   if(id===0)star(c,x,y,r*.79,white);
   if(id===1)poly(c,white,x-r*.66,y,x,y-r*.75,x+r*.66,y,x,y+r*.75);
   if(id===2){dot(c,x,y,.59*r,white);dot(c,x,y,.31*r,capColors[id])}
 }
 function check(c,x,y,r){
   dot(c,x,y,r+3,white);dot(c,x,y,r,'#169779');
   line(c,white,.21*r,x-.52*r,y,x-.13*r,y+.34*r,x+.48*r,y-.4*r);
 }
 function arrow(c,x,y,a,s=1){
   c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
   for(const [k,w]of [[ink,17],[sun,10]]){
     line(c,k,w,-25,0,22,0);line(c,k,w,7,-16,23,0,7,16);
   }
   c.restore();
 }
 function overhead(c,p,i){
   const k=p.color,a=i===0;
   if(p.vertical)c.rotate(tau/4);
   for(const s of [-1,1])for(const t of [-1,1])box(c,s*43-15,t*30-4,30,8,4,ink);
   box(c,-73,-31,146,65,20,'#263445');
   box(c,-72,-31,145,61,18,k);
   box(c,-64,-27,130,4,2,'#ffffff60');
   box(c,-55,-23,91,46,14,'#294c66');
   box(c,-35,-24,46,48,8,a?white:k);
   poly(c,'#79b6ce',14,-18,27,16,20,16,10,-10);
   for(const s of [-1,1]){
     box(c,58,s*17-7,11,14,5,white);box(c,-69,s*15-8,8,16,3,'#e04a59');
     box(c,15,s*30-5,8,10,4,k);
   }
   if(a)star(c,-12,0,18,'#ed7f28');
   else for(const d of [-1,1])line(c,white,3.5,-11+d*6,-6,-11+d*13,0,-11+d*6,6);
 }
 function patio(c,g,demo){
   const p=g.hold;
   box(c,0,0,720,480,0,'#9dd8ab');
   for(const y of [9,460])for(let i=0;i<16;i++){
     dot(c,19+i*47,y,14+i%3*5,'#6fbe88');
     dot(c,19+i*47,y-3,11+i%3*5,'#82d292');
     if(i%3===0)star(c,19+i*47,y,9,white);
   }
   box(c,126,17,447,450,24,'#49877d');box(c,126,13,447,450,24,'#efe7cc');
   box(c,139,30,421,421,16,slate);box(c,536,196,186,89,0,slate);
   for(let i=0;i<5;i++)for(let j=0;j<5;j++)
     box(c,left+i*step+1,top+j*step+1,79,79,9,j===2?'#9dbba5':'#7291a1');
   for(const s of [-1,1]){
     box(c,557,235+s*47,164,11,0,white);
     for(let j=0;j<4;j++)box(c,559+44*j,235+s*47,22,11,0,'#e56051');
   }
   line(c,ink,8,609,183,609,96);
   for(let i=0;i<4;i++)for(let j=0;j<3;j++)box(c,613+i*17,96+j*17,17,17,0,(i+j)%2?white:ink);
   for(let i=0;i<3;i++){
     const x=580+i*46+(g.exiting?0:Math.sin(g.t*3)*4);
     line(c,white,8,x,224,x+13,240,x,256);
   }
   dot(c,66,104,46,'#497960');dot(c,66,98,46,white);dot(c,66,98,40,teal);
   dot(c,66,90,19,sun);box(c,56,99,20,17,3,sun);line(c,white,5,61,122,71,122);
   line(c,white,4,57,90,62,84);
   dot(c,66,371,46,'#497960');dot(c,66,365,46,white);dot(c,66,365,40,g.trail.length?'#327eab':'#92afbc');
   line(c,white,8,46,355,74,355,83,361,83,375,77,381,58,381);line(c,white,8,56,343,44,355,56,366);
   for(const [i,car]of g.cars.entries()){
     let [x,y]=center(car);
     if(i===p?.i){if(car.vertical)y+=p.delta*step;else x+=p.delta*step}
     if(i===0&&g.exiting)x+=370*Math.pow(Math.min(1,(g.t-g.last)/.75),1.5);
     const q=g.bate&&g.bate.i===i?g.t-g.bate.t:9,treme=q<.4?Math.sin(q*48)*7*(1-q/.4):0;
     c.save();c.translate(x+(car.vertical?treme:0),y+(car.vertical?0:treme));
     if(i===p?.i)c.scale(1.04,1.04);
     overhead(c,car,i);
     if(q<.5)for(const s of [-1,1])star(c,s*30,-34-20*q,9*(1-q*2),sun);
     c.restore();
   }
   const h=hint(g);
   if(!p&&!g.exiting&&h&&(demo||g.show||g.level===1||g.t-g.last>[0,5,9,12,14][g.level-1])){
     const a=Math.atan2(h.dy,h.dx),d=44+Math.sin(g.t*4)*4;
     const x=h.x+d*Math.cos(a),y=h.y+d*Math.sin(a);
     for(let dist=step;dist<=(Math.abs(h.d)+.45)*step;dist+=step/3)
       dot(c,h.x+dist*Math.cos(a),h.y+dist*Math.sin(a),5,white);
     dot(c,x,y,32,white);arrow(c,x,y,a,.93);
   }
   // A Tia Debs acompanha da saída e comemora quando o hatch passa.
   if(typeof Cenas52!=='undefined'){Cenas52.gente(c,'debs',650,452,150,{yaw:-.4,t:g.t,alegre:!!g.exiting,erro:g.bate&&g.t-g.bate.t<.5});Objetos.fit(c,Cenas52.modelo('cone'),592,436,38,42)}
   else if(g.exiting)check(c,628,345,37);
 }
 function tire(c,x,y,r,id,done=true){
   c.save();c.translate(x,y);c.scale(r/120,r/120);
   dot(c,0,6,120,'#192f46');dot(c,0,0,120,'#30445d');dot(c,0,0,108,'#3b5570');
   for(let i=0;i<32;i++){
     c.rotate(tau/32);line(c,'#243854',4,-3,-118,2,-106);
   }
   dot(c,0,0,96,'#20394f');dot(c,0,0,91,'#e6f1f6');dot(c,0,0,82,'#9eb7cc');
   for(let i=0;i<8;i++){
     c.rotate(tau/8);box(c,-14,27,28,48,12,ink);box(c,-13,29,26,40,11,slate);
     line(c,white,5,16,34,30,71);
   }
   dot(c,0,0,48,'#f3f4ef');cap(c,0,0,id,40);
   if(!done)box(c,-6,-116,12,17,4,sun);
   c.restore();
 }
 function wrench(c,x,y,theta,scale=1){
   c.save();c.translate(x,y);c.rotate(theta);c.scale(scale,scale);
   box(c,-22,-18,196,36,18,'#486786');box(c,-22,-20,196,33,16,'#d1e5e9');
   box(c,58,-25,117,45,19,'#d24e37');box(c,66,-20,103,25,12,'#ff8b40');
   for(let j=0;j<4;j++)box(c,75+j*12,-16,5,29,2,'#b74931');
   dot(c,0,0,37,slate);dot(c,0,-2,35,white);
   star(c,0,-2,24,ink,6);dot(c,0,-2,16,ink);
   c.restore();
 }
 function garage(c,g,demo){
   const p=g.hold,s=Math.sin(g.t*4),[u,v]=hub;
   box(c,0,0,720,480,0,'#cbebef');
   for(let i=0;i<12;i++)box(c,i*60,0,2,354,0,'#b1d5df');
   box(c,0,322,720,38,0,slate);box(c,0,334,720,6,0,white);
   box(c,0,357,720,123,0,'#a1c4d6');
   for(let j=0;j<2;j++)for(let i=0;i<8;i++)if((i+j)%2)box(c,i*90,357+j*61.5,90,61.5,0,'#bcd7e0');
   // A marca laranja no elevador indica qual roda ainda falta.
   box(c,42,102,316,44,10,'#2e526b');box(c,52,111,296,17,5,'#ffd76e');
   for(let j=0;j<12;j++)poly(c,ink,57+j*24,128,63+j*24,111,76+j*24,111,70+j*24,128);
   if(typeof Volume!=='undefined'){
     const im=model('sedan',0).large(320);
     Volume.put(c,im,200,107,4.25);
   }
   dot(c,g.wheel===0?139:261,117,21,'#ffffffaf');
   dot(c,g.wheel===0?139:261,117,16,'#f98939');
   if(g.wheel===1)check(c,139,117,15);
   if(typeof Cenas52!=='undefined')Cenas52.gente(c,'debs',318,104,102,{yaw:-.35,t:g.t,alegre:g.phase===3||g.done,erro:g.reject>g.t,sombra:false});
   dot(c,u,433,137,'#34567644',19);
   dot(c,u,v,144,'#397b91');dot(c,u,v,137,'#f9f7dc');
   if(g.phase===0){
     dot(c,u,v,114,'#a4c1cb');dot(c,u,v,90,'#46778c');cap(c,u,v,g.cap,56);
     c.save();c.translate(u,v);c.rotate(g.t*.3);
     for(let i=0;i<12;i++){line(c,white,5,-12,-100,12,-100);c.rotate(tau/12)}
     c.restore();
     for(const a of g.choices){
       box(c,394,a.y-68,293,136,28,'#6798ad');box(c,394,a.y-72,293,136,28,white);
       if(g.reject>g.t&&g.cap===a.cap)box(c,398,a.y-68,285,128,23,'#c5f4d0');
       if(p?.choice!==a&&!(g.volta&&g.volta.cap===a.cap))tire(c,a.x,a.y-5,61,a.cap);
     }
     if(g.volta){
       // O pneu errado bate na roda e volta rolando para a prateleira.
       const v=g.volta,q=clamp((g.t-v.t)/.45,0,1),e=q*(2-q);
       c.save();c.translate(v.x+(v.ax-v.x)*e,v.y+(v.ay-v.y)*e-40*Math.sin(q*Math.PI));c.rotate(q*5);tire(c,0,0,82-21*e,v.cap);c.restore();
       if(q===1)g.volta=null;
     }
     if(p)tire(c,p.x,p.y,82,p.choice.cap);
     else if(demo||g.t-g.last>3.6){
       const a=g.choices.find(o=>o.cap===g.cap);
       arrow(c,430+s*6,a.y,Math.PI,.75);
     }
   }else{
     const radius=g.phase===1?122:111+g.air*2;
     tire(c,u,v,radius,g.cap);
     if(g.phase===1){
       box(c,385,43,295,392,35,slate);box(c,389,43,287,381,31,'#fff5df');
       for(let i=0;i<g.bolts;i++){
         const [x,y]=bolt(g,i),a=533+(i-(g.bolts-1)/2)*54;
         dot(c,a,360,23,'#ced8d9');if(i<g.tight)check(c,a,360,22);
         else if(i===g.tight)star(c,a,360,22,'#f6a721');
         const pts=[];for(let j=0;j<6;j++)pts.push(x+17*Math.cos(j*tau/6),y+17*Math.sin(j*tau/6));
         if(i===g.tight){dot(c,x,y,31+3*s,white);dot(c,x,y,26,sun)}
         poly(c,ink,...pts);dot(c,x,y,11,'#c0d1d9');dot(c,x-2,y-2,7,white);
         if(i<g.tight)check(c,x,y,17);
       }
       const q=g.giro?(g.t-g.giro.t)/.42:1;
       if(p)wrench(c,p.x,p.y,-.65);
       else if(q<1)wrench(c,g.giro.x,g.giro.y,.5+q*(2-q)*4.2); // a chave gira e aperta
       else wrench(c,...toolPose(g,demo));
     }else{
       // Tubo, marcador de pressão com estrela e bomba de pistão.
       line(c,ink,14,291,356,368,429,430,429,448,387,450,311,581,311);
       line(c,'#40637d',5,291,353,368,426,430,426,448,384,450,308,581,308);
       box(c,385,25,122,361,22,slate);box(c,389,25,114,354,21,white);
       for(let i=1;i<=6;i++){
         const y=343-(i-1)*55;
         box(c,404,y-25,84,46,12,i>g.air?'#d4e1e8':i<=g.goal?'#2cb895':'#f27b55');
         if(i===g.goal){star(c,446,y-4,22,'#b47031');star(c,446,y-6,21,sun)}
       }
       if(g.air){const y=343-(g.air-1)*55;poly(c,ink,378,y-17,378,y+11,402,y-3)}
       const push=p?.action==='inflate'?clamp((p.y-p.oy)/80,0,1):clamp(1-(g.t-(g.pump??-1))/.23,0,1);
       box(c,544,308,132,23,9,ink);box(c,581,222,58,95,11,'#e89729');box(c,587,226,33,84,8,sun);
       box(c,602,press[1]+push*60,16,75,6,slate);box(c,606,press[1]+push*60,5,75,2,'#d2e5ee');
       box(c,549,press[1]-20+push*60,122,40,18,ink);box(c,557,press[1]-15+push*60,106,21,10,'#417184');
       dot(c,...valve,48,ink);dot(c,valve[0],valve[1]-4,44,white);dot(c,valve[0],valve[1]-4,39,'#e65750');
       line(c,white,9,587,388,623,388);
       if(g.phase===3)check(c,u,v,56);
       else if(g.air<g.goal)arrow(c,610,89+9*s,Math.PI/2);
       else arrow(c,521,389+s*4,0,.72);
     }
   }
   for(let i=0;i<3;i++){
     const x=101+i*98;dot(c,x,449,22,white);
     if(i<g.phase)check(c,x,449,19);else dot(c,x,449,15,i===g.phase?'#fd9e26':'#a2becd');
   }
 }
 function draw(c,g,demo=false){
   c.save();
   if(g.id==='patio43')patio(c,g,demo);else garage(c,g,demo);
   for(const s of g.stars){
     const f=Math.min(1,(g.t-s.t)/.64),d=36+84*f;
     star(c,s.x+d*Math.cos(s.angle),s.y+d*Math.sin(s.angle),16*(1-f),sun);
   }
   c.restore();
 }
 const covers=new Map();
 function cover(id,level=1){
   const name=id+'/'+level;
   if(!covers.has(name)){
     const cv=document.createElement('canvas');cv.width=720;cv.height=480;
     const g=create(id,level);g.t=1.5;
     if(id==='pneus43')g.phase=level<3?0:level===3?1:2;
     draw(cv.getContext('2d'),g,true);
     if(covers.size>5)covers.delete(covers.keys().next().value);
     covers.set(name,'<img class="cena18 capa21 banhoCover42" alt="'+catalog[id][0]+'" src="'+(cv.toDataURL?.('image/webp',.86)||'')+'">');
   }
   return covers.get(name);
 }
 function install({GAMES,G15,current,body,setLine,success,paused}){
   for(const id of keys){
     const [name,desc,thanks]=catalog[id];
     G15[id]=[name.toUpperCase(),desc,4];
     GAMES[id]={name,thanks,icon:id==='patio43'?'🚗':'🛞',rounds:1,next(){
       const turn=current(),area=body(),g=create(id,turn.level,Math.random);
       area.innerHTML='<button class="say" id="sayLine"></button><canvas class="bath42 auto43" aria-label="'+desc+'"></canvas><div class="bathStep42" role="status"></div>';
       const board=area.querySelector('.auto43'),label=area.querySelector('.bathStep42');
       turn.gesto=()=>({el:board,p:gesto(g)});
       turn.tabuleiro=g;
       board.width=1080;board.height=720;
       const c=board.getContext('2d');c.scale(1.5,1.5);
       let last=null,was='',stopped=false,dirty=true;
       const live=()=>!stopped&&turn===current()&&area.isConnected;
       function redraw(){
         const tip=prompt(g),state=stepInfo(g);
         if(label.textContent!==state)label.textContent=state;
         if(!g.done&&was!==tip){setLine(tip,tip);was=tip}
         Ritmo47.medir(()=>draw(c,g));dirty=false;
         if(g.erros){turn.erros=(turn.erros||0)+g.erros;g.erros=0}
         if(g.done){stopped=true;success(thanks)}
       }
       function frame(now){
         if(!live())return;
         if(paused()||document.hidden){last=null;g.hold=null}
         else if(dirty||last===null||now-last>=Ritmo47.intervalo(!!g.hold||g.exiting||g.stars.length>0)){
           tick(g,last===null?0:Math.min(.1,(now-last)/1000));last=now;redraw();
         }
         if(live())requestAnimationFrame(frame);
       }
       function input(e,fn,cancel=false){
         if(!live()||turn.lock||paused()||e.button>0&&!cancel)return;
         e.preventDefault();
         const r=board.getBoundingClientRect();
         if(!r.width||!r.height){g.hold=null;return}
         fn(g,(e.clientX-r.left)*720/r.width,(e.clientY-r.top)*480/r.height,e.pointerId,cancel);
         if(fn===down&&g.hold?.id===e.pointerId)board.setPointerCapture?.(e.pointerId);
         dirty=true;
       }
       board.onpointerdown=e=>input(e,down);
       board.onpointermove=e=>{if(g.hold)input(e,move)};
       board.onpointerup=e=>input(e,release);
       board.onlostpointercapture=board.onpointercancel=e=>input(e,release,true);
       turn.stopWait=()=>{g.hold=null;stopped=true};
       redraw();requestAnimationFrame(frame);
     }};
   }
 }
 function gesto(g){
   if(g.done||g.exiting||g.phase===3)return null;
   if(g.id==='patio43'){const h=hint(g);return h?[[h.x,h.y],[h.x+h.dx*step,h.y+h.dy*step]]:null}
   if(g.phase===0){const c=g.choices.find(p=>p.cap===g.cap);return [[c.x,c.y],hub]}
   if(g.phase===1)return [[524,220],bolt(g,g.tight)];
   return g.air>g.goal?[valve]:[press,[press[0],press[1]+90]];
 }
 return {gesto,keys,create,model,showroom,props,inProp,floor,prompt,draw,tick,down,move,release,cover,install,
   hint,center,bounds,barreira,step,bolt,hub,press,valve};
})();
if(typeof module!=='undefined')module.exports=Autos43;
