// A estrada, o portão, a caminhonete e a câmera do passeio usam as mesmas coordenadas.
const Estrada41=(()=>{
 const gate={x:1.74,y:3.92},pi=Math.PI;
 const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
 const depot=[34.5,20.5],join=[30.6,25];
 const exit=[[33.41,20.5,33.23,21.62,33.08,22.48],[32.87,23.88,32.18,25,...join]];
 const common=[[27,25,22,25,19.1,25],[16.72,25,16.39,26.95,13.45,27],
   [11,27,7,27,5,27],[2.83,27,gate.x,25.62,gate.x,23.7],
   [gate.x,17,gate.x,10.4,gate.x,2],[gate.x,-2,gate.x,-4,gate.x,-8.8]];
 const home=[[33.61,25,35.81,25.04,35.81,22.72],[35.81,21.22,35.53,20.5,...depot]];
 function sample(start,curves){
   let [x,y]=start,d=0;
   const result=[{x,y,d}];
   for(const [u,v,a,b,endX,endY] of curves){
     const ox=x,oy=y;
     for(let i=1;i<=48;i++){
       const t=i/48,w=1-t,p=w*w*w*ox+3*w*w*t*u+3*w*t*t*a+t*t*t*endX;
       const q=w*w*w*oy+3*w*w*t*v+3*w*t*t*b+t*t*t*endY;
       d+=Math.hypot(p-x,q-y);x=p;y=q;result.push({x,y,d});
     }
   }
   return result;
 }
 const outgoing=sample(depot,exit.concat(common)),incoming=sample(join,home);
 const first=outgoing[96].d,extent=outgoing.at(-1).d;
 // Comprimento de arco evita arrancadas quando a curva muda de raio.
 function along(path,at,reverse=false){
   let lo=0,hi=path.length-1;
   while(hi-lo>1){const mid=(lo+hi)>>1;if(path[mid].d<at)lo=mid;else hi=mid}
   const a=path[lo],b=path[hi],t=clamp((at-a.d)/(b.d-a.d));
   const angle=Math.atan2(a.y-b.y,a.x-b.x)+(reverse?pi:0);
   // Há no máximo 48 vistas da carroceria na memória para a volta inteira.
   const view=(Math.round(angle*24/pi)+48)%48;
   return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,angle:Vista.angle+view*pi/24,moving:true};
 }
 const lanes=new Set();
 for(const path of [outgoing,incoming])for(const p of path){
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
     const x=Math.floor(p.x)+i,y=Math.floor(p.y)+j;
     if(x>=0&&y>=0&&Math.hypot(x+.5-p.x,y+.5-p.y)<1.3)lanes.add(x+','+y);
   }
 }
 // 34 s por perna. Os cinco segundos entre elas são a entrega além das árvores.
 function frame(time){
   if(time<0||time>=73)return null;
   const back=time>36.5,s=back?73-time:time;
   if(s>=34)return null;
   const distance=extent+(back?incoming.at(-1).d-first:0);
   const d=distance*(s<2?s*s*.25:s-1)/33;
   const p=back&&d<incoming.at(-1).d?along(incoming,incoming.at(-1).d-d):
     along(outgoing,back?d-incoming.at(-1).d+first:d,back);
   p.back=back;p.alpha=ease((p.y+8.7)/6.3);p.moving=s>.15;
   return p;
 }
 function aperture(p){
   if(!p||p.x>2.7)return 0;
   const y=p.y-gate.y;
   return p.back?ease((y+8)/3.6)*ease((6-y)/3):ease((8-y)/3.6)*ease((y+6)/3);
 }
 function road(c){
   c.save();c.scale(16,16);c.lineCap='round';c.lineJoin='round';
   // A rua existente recebe uma baia de manobra e um acesso que contorna a horta.
   const trace=(start,path)=>{
     c.beginPath();c.moveTo(...start);
     for(const arg of path)c.bezierCurveTo(...arg);
     c.stroke();
   };
   for(const [w,k] of [[2.14,'#d2a365'],[1.98,'#f6cd8a']]){
     c.strokeStyle=k;c.lineWidth=w;
     trace(depot,exit);trace(join,home);
     trace([5,27],[...common.slice(3),[gate.x,-16,gate.x,-21,gate.x,-48]]);
   }
   c.strokeStyle='#f6cd8a';c.lineWidth=1.98;
   trace(depot,exit);trace([30.78,25],[[29,25,26,25,23,25]]);
   trace([4.98,27],[[7,27,11,27,13.45,27]]);
   // Sulcos de rodagem contínuos entre a horta e a porteira.
   c.save();
   for(const [w,k] of [[1.07,'#ddab69'],[.99,'#f8d89f'],[.77,'#f6cd8a']]){
     c.lineWidth=w;c.strokeStyle=k;c.globalAlpha=.79;
     trace(depot,exit.concat(common));trace(join,home);
   }
   c.restore();
   c.fillStyle='#eac183';c.beginPath();c.roundRect(32.42,19.5,4.23,2.3,.79);c.fill();
   for(const sy of [19.68,21.43]){
     c.fillStyle='#ffefc1';c.beginPath();c.roundRect(33,sy,3.12,.105,.05);c.fill();
   }
   c.fillStyle='#edb97d';
   for(let i=0;i<48;i++){const z=.6+i*.51;c.beginPath();c.ellipse(gate.x+.72*Math.sin(i*13.18),z,.044+(i%4)*.018,.044,.09*i,0,pi*2);c.fill()}
   c.restore();
 }
 function addGate(c,add,open){
   // Duas folhas articuladas. Cada uma gira no pilar, com profundidade própria.
   const step=Math.round(open*20);
   for(const side of [-1,1]){
     const x=gate.x*16+side*26,y=gate.y*16;
     add(x,y,()=>{
       const gatePost=Volume.get('porteira41:pilar',()=>{
         const m=Volume.mesh(Vista.angle);
         m.box(0,0,0,6,6,4,0xb97d59,.58);m.box(0,0,3,4.4,4.4,18,0xffedc6,.38);
         m.box(0,0,21,6,6,1.8,0x337c76,.38);
         m.cone(0,0,22.7,3.7,.9,3.6,0x47ab98,4);
         m.ball(0,0,27,1.46,1.46,1.52,0xffbd51,7,4);
         return m;
       });
       // A pequena cerca acompanha os pinheiros e deixa o vão da estrada livre.
       const wing=Volume.get('porteira41:canto'+side,()=>{
         const m=Volume.mesh(Vista.angle);
         const end=side<0?[0,29]:[0,-28];
         for(const z of [4,10])m.rod([0,0,z],[...end,z],1.26,0xffe9be,6);
         for(const t of [.5,1]){
           const dy=end[1]*t;
           m.box(0,dy,0,3,3,13.2,0x429c88,.36);
           m.box(0,dy,13,3.4,3.4,1.5,0xffedc6,.38);
         }
         return m;
       });
       Volume.put(c,wing,x,y);
       Volume.shadow(c,x,y,5,2.1);Volume.put(c,gatePost,x,y);
     },1,26,42);
     const angle=side*step*pi/40;
     const dx=-side*13*Math.cos(angle),dy=-side*13*Math.sin(angle);
     add(x+dx,y+dy,()=>{
       const leaf=Volume.get('porteira41:'+side+':'+step,()=>{
         const m=Volume.mesh(Vista.angle+angle);
         for(const z of [4,14])m.box(0,0,z,23.6,1.83,2.46,0xffefca,.27);
         for(const a of [-10.72,10.72])m.box(a,0,3.12,2.26,2.07,14.5,0x3b998c,.28);
         m.rod([side*10,0,5],[-side*10,0,15],1.12,0x48a792,6);
         for(const z of [5,15])m.box(side*10.6,1.09,z,3.75,.48,1.35,0xa56842,.15);
         m.ball(-side*10,1.24,12.3,1.25,1.16,1.19,0xffbc4c,6,4);
         return m;
       },3);
       Volume.shadow(c,x+dx,y+dy,10,1.54,.11);
       Volume.put(c,leaf,x+dx,y+dy);
     },0,30,34);
   }
 }
 return {gate,lanes,road,frame,aperture,addGate};
})();
// Trajetos curtos com intervalos de descanso. Os pedestres cedem a passagem
// e não entram na malha de colisão nem na lista de missões.
const Passeios=(()=>{
 const boxes=[60.56,66.56,72.56];
 const stop=(x,y,time=0,job='',dir='up')=>({x,y,time,job,dir});
 const route=[
   stop(24.5,16.67),stop(34.25,16.67,4,'cheirar','left'),stop(32,16.67),
   stop(26,16.67,2.3,'cheirar','left'),stop(20.2,16.67,4.5,'cheirar','right')
 ];
 function face(n,d){
   n.dir=d==='right'||d==='left'?'side':d;n.flip=d==='left';
 }
 function rest(n,s){
   n.fx=s.x;n.fy=s.y;n.job=s.job;n.duration=s.time;n.elapsed=0;n.walk=false;face(n,s.dir);
 }
 function create(){
   const debs={...Familia.profiles.debs,route,speed:1.22,idx:0,talk:0,alpha:1};
   rest(debs,route[0]);
   const actors=[debs],dog=debs.dog={fx:debs.fx+.92,fy:17.39,flip:false,walk:false};
   // Os moradores que andam livremente têm onde esperar fora do passeio.
   const lanes=new Set();
   for(const {route} of actors)for(let i=0;i<route.length;i++){
     const {x,y}=route[i],end=route[(i+1)%route.length];
     const steps=Math.ceil(Math.hypot(end.x-x,end.y-y)*4);
     for(let j=0;j<steps;j++){
       const a=Math.floor(x+(end.x-x)*j/steps),b=Math.floor(y+(end.y-y)*j/steps);
       lanes.add(a+','+b);
     }
   }
   const mail=boxes.map(x=>({x,y:11.65,paper:1}));
   function update(dt,player){
     for(const n of actors){
       const near=player&&Math.hypot(n.fx-player.fx,n.fy-player.fy)<.79;
       n.alpha+=((near?.32:1)-n.alpha)*Math.min(dt*10,1);
       if(n.talk>0){n.talk-=dt;n.walk=false;continue}
       if(n.elapsed<n.duration){n.elapsed+=dt;continue}
       n.job='';n.duration=0;n.elapsed=0;
       const next=(n.idx+1)%n.route.length,p=n.route[next];
       const dx=p.x-n.fx,dy=p.y-n.fy,d=Math.hypot(dx,dy),step=dt*n.speed;
       if(d<=step){n.idx=next;rest(n,p);continue}
       n.walk=true;
       face(n,Math.abs(dx)>Math.abs(dy)?dx<0?'left':'right':dy<0?'up':'down');
       n.fx+=dx*step/d;n.fy+=dy*step/d;
     }

     const offset=(debs.flip?-1:1)*(debs.walk?1.02:.74);
     const diff=debs.fx+offset-dog.fx;
     dog.walk=Math.abs(diff)>.04&&debs.talk<=0;
     if(dog.walk){
       dog.flip=diff<0;dog.fx+=Math.sign(diff)*Math.min(Math.abs(diff),dt*2.08);
     }
   }
   function draw(c,n,t,drawNpc){
     const x=n.fx*16,y=n.fy*16,e=n.elapsed;
     c.save();c.globalAlpha*=n.alpha;drawNpc(c,n,t);
     if(n.dog){
       const dog=n.dog;
       const rel=Vista.point(dog.fx*16-x,dog.fy*16-y),dx=x+rel.x,dy=y+rel.y+1,face=dog.flip?1.38:-1.38;
       Volume.shadow(c,dx,dy,5,1.9);
       c.strokeStyle='#914239';c.lineWidth=.73;c.beginPath();c.moveTo(x+(dx>x?4:-4),y-7);
       const slack=Math.max(0,1-Math.hypot(dx-x,dy-y)/21);
       c.quadraticCurveTo((x+dx)/2,(y+dy)/2-5+slack*7,dx,dy-5.7);c.stroke();
       const sniff=n.job==='cheirar'&&!dog.walk&&e<3&&!n.talk;
       Volume.put(c,Bonecos.pet('kurt',face,dog.walk?Math.floor(t*6)%2:0),dx,dy+(sniff?Math.sin(t*6)*.6:0),.96);
     }
     c.restore();
   }
   return {actors,mail,lanes,update,draw};
 }
 // A mesma câmera dos prédios projeta a frente, a espessura e o topo.
 // Duas malhas bastam para todos os dias de entrega de jornal.
 function mailbox(c,b){
   const full=b.paper>0,x=b.x*16,y=b.y*16;
   const model=Volume.get('correio41/'+full,()=>{
     const m=Volume.mesh(Vista.angle),{box,rod}=m;
     box(0,0,0,2.2,2.2,10,0xa66641,.29);
     box(0,0,0,3.25,3.25,1.2,0x824644,.26);
     box(0,0,8,7.8,5.7,6.3,0xbe445e,.92);
     box(0,0,13.4,8.5,6.2,1.23,0xff8785,.42);
     box(0,2.87,10.6,6.48,.35,1.48,0x602f45,.12);
     if(full){
       rod([-3.35,3.91,11.9],[3.35,3.91,11.9],1.21,0xfff7df,8);
       rod([-.72,3.91,11.9],[.72,3.91,11.9],1.26,0xe87855,8);
       box(3.8,0,10,1,1,7,0x7f4b4a,.23);
       box(5.35,0,15.6,3.8,.88,2.5,0xffc74f,.26);
     }else box(4,0,10,.91,4.2,.94,0xffc74f,.18);
     return m;
   });
   Volume.shadow(c,x,y,4.5,1.55);
   Volume.put(c,model,x,y);
 }
 // Relógio da vila em segundos. A posição é reconstituída ao entrar no mapa
 // e ao recarregar a partida, inclusive no meio do passeio.
 function outings(street){
   const a={truck:null,pair:null,closed:false,travel:false,group:street.actors};
   const le={...Familia.profiles.le,line:'Estamos passeando com o Kurt! Quer brincar?',alpha:1};
   const deb={...Familia.profiles.debs,dog:{},alpha:1};
   const group=[deb,le],solo=[deb];
   const clamp=u=>Math.max(0,Math.min(1,u)),lerp=(x,y,t)=>x+(y-x)*clamp(t);
   let start=24.5,active=false,last=-1,delay=0;
   const empty=[];a.dispatch=null;
   function pairClock(now){
     const dt=now-last;last=now;
     if(!active||now<0||dt>1||dt<0){delay=0;deb.talk=le.talk=0}
     else if(deb.talk>0||le.talk>0){
       delay+=dt;
       deb.talk=Math.max(0,(deb.talk||0)-dt);
       le.talk=Math.max(0,(le.talk||0)-dt);
     }else delay=Math.max(0,delay-.28*dt);
     return now-delay;
   }
   a.sync=(s,day,elapsed)=>{
     const t=pairClock(day?((s.light&&s.light!=='auto'?elapsed:s.day34-1200)+525)%525:-1);
     a.time=t;
     // A conversa da Lê e da Debs não deve atrasar o carro do Vovô.
     const clock=s.light&&s.light!=='auto'?elapsed:s.day34-1200;
     const natural=((clock%525)+525)%525-65;
     if(!day||a.dispatch!=null&&(elapsed<a.dispatch||elapsed>=a.dispatch+147))a.dispatch=null;
     const ride=a.dispatch!=null?elapsed-a.dispatch:natural;
     a.travel=day&&ride>=0&&ride<73;
     a.truck=a.travel?Estrada41.frame(ride):null;
     a.gate=Estrada41.aperture(a.truck);
     a.hasNote=a.travel&&(!a.truck||Math.hypot(a.truck.x-34.5,a.truck.y-20.5)>2.25);
     a.returning=a.travel&&ride>36.5;
     a.closed=t>=200&&t<276;
     a.pair=null;a.atShop=t<158||t>=318;a.group=a.path?.length?empty:street.actors;
     if(t>=158&&t<318){
       if(!active)start=street.actors[0].fx;
       active=true;
       const back=t>=238,sec=back?318-t:t-158,leave=sec-42;
       const together=leave>=4;
       const end=a.path?.at(-1)?.[0]??69.16;
       // Desaceleram antes de observar a vitrine e retomam o passo juntas.
       const u=clamp((leave-4)/29),edge=.075;
       const ramp=v=>v<edge?v*v/(2*edge):v-edge/2;
       const progress=u>.5?1-ramp(1-u)/(1-edge):ramp(u)/(1-edge);
       const dx=lerp(start,end,sec/42)-23*progress;
       const ahead=back===together,rest=leave>=33,wait=leave>=0&&!together;
       deb.fx=dx;deb.fy=16.5;deb.walk=!rest&&!wait;
       deb.dir=rest?'down':wait?'up':'side';deb.flip=!ahead;
       deb.alpha=clamp(sec*1.75);
       const dog=deb.dog;
       if(leave<0&&a.path?.length){
         // Kurt segue o mesmo trajeto, sem cortar uma esquina pela parede.
         const distance=(a.path.length-1)*sec/42;
         Vida36.along(deb,a.path,distance,back);
         Vida36.along(dog,a.path,Math.max(0,distance-.97),back);
         dog.walk=distance>.97;
       }else{
         const greet=clamp(leave/2);
         dog.fx=deb.fx+greet*(1.15+(rest?.18*Math.sin((leave-33)*1.4):0));
         dog.fy=deb.fy+.97-.36*greet;dog.walk=!rest&&(leave<2||together);
         dog.flip=rest?true:deb.flip;
       }
       // Enquanto a Lê se aproxima, a Debs espera olhando para a porta.
       const dy=together?16.5:lerp(11.5,16.5,leave/4);
       // Afastam-se um pouco ao parar. Durante a caminhada mantêm as mãos dadas.
       const spread=clamp((leave-32.8)/1.4);
       le.fx=together?dx-1.46-.56*spread:lerp(68.5,end-1.46,leave/4);le.fy=dy+.33*spread;
       deb.chat=le.chat=rest&&!deb.talk&&!le.talk;
       le.walk=!rest;le.dir=together?deb.dir:back?'up':'down';le.flip=deb.flip;
       if(rest){deb.dir=le.dir='side';deb.flip=true;le.flip=false}
       le.alpha=clamp(leave*2.2);
       deb.job=rest?'cheirar':'';deb.elapsed=leave-33;
       if(deb.talk>0||le.talk>0)deb.walk=le.walk=dog.walk=false;
       a.group=a.closed?group:solo;a.pair=together?le:null;
     }else active=false;
   };
   a.draw=(c,t,add,drawNpc)=>{
     Estrada41.addGate(c,add,a.gate||0);
     if(a.truck){
       const {x,y,angle,moving,alpha}=a.truck;
       add(x*16,y*16,()=>{
         c.globalAlpha*=alpha;Volume.shadow(c,x*16,y*16,23,7);
         Volume.put(c,Familia.prop('pickup',angle),x*16,y*16+(moving?.29*Math.sin(t*17):0));
         if(moving&&alpha>.95){
           for(let i=0;i<2;i++){
             const k=(t*1.6+i/3)%1;c.globalAlpha=.28*(1-k);c.fillStyle='#fff2c2';
             c.beginPath();c.arc(x*16+Math.cos(angle)*(17+k*14),y*16-2+Math.sin(angle)*(10+k*7),1+k*2,0,7);c.fill();
           }
         }
       },0,46,44);
     }
     if(a.hasNote)add(34.5*16,20.5*16,()=>note(c,34.5*16,20.5*16,true),1);
     if(a.closed)add(68.5*16,11.67*16,()=>note(c,68.5*16,11.67*16-12,false),26);
     if(!active)return;
     add(deb.fx*16,deb.fy*16,()=>{
       street.draw(c,deb,t,drawNpc);
       if(a.pair){
         const v=Vista.point((le.fx-deb.fx)*16,(le.fy-deb.fy)*16);
         const x=deb.fx*16,y=deb.fy*16;
         c.save();c.translate(x+v.x-le.fx*16,y+v.y-le.fy*16);
         drawNpc(c,le,t);c.restore();
         if(deb.job==='cheirar')return;
         const h=10+(deb.walk?Math.sin(t*6)*.58:0);
         c.lineWidth=2.55;c.strokeStyle='#f6b58f';c.lineCap='round';
         c.beginPath();c.moveTo(x-4,y-12);c.lineTo(x+v.x/2,y+v.y/2-h);c.lineTo(x+v.x+4,y+v.y-12);c.stroke();
         c.fillStyle='#ffcfac';c.beginPath();c.arc(x+v.x/2,y+v.y/2-h,1.76,0,7);c.fill();
       }
     },1,58,68);
     if(a.closed&&!a.pair)add(le.fx*16,le.fy*16,()=>{c.globalAlpha=le.alpha;drawNpc(c,le,t)},16);
   };
   return a;
 }
 function note(c,x,y,post){
   const model=Volume.get('bilhete41/'+post,()=>{
     const m=Volume.mesh(Vista.angle),{box,rod,ball,face}=m;
     const wood=0x8a4b3e,cream=0xffedb8,pin=0xd63864;
     const base=post?5:0;
     if(post){
       box(0,0,0,2.25,2.3,19,wood,.28);
       box(0,0,0,4.4,3.8,1.32,0xb97346,.34);
     }else{
       // Duas tiras de couro presas ao mesmo gancho na porta.
       for(const side of [-1,1])rod([0,0,18],[side*6,0,12],.48,wood);
       ball(0,0,18,.98,.94,.93,0xf4b653);
     }
     box(0,0,base,17.5,2.3,13.6,wood,1.1);
     box(0,1.3,base+.75,16,.55,12.12,cream,.61);
     box(0,1.65,base+1.91,13,.35,10.98,0xfff9e1,.35);
     face([[3,2,base+2],[6.52,2,base+2],[6.52,2,base+5.4]],0xf4cc85);
     for(let j=0;j<3;j++)box(j===0?-1.6:0,1.97,base+4.05+2.4*j,j===0?6.1:9.25,.39,.91,0x874240,.12);
     ball(0,2.05,base+11.88,1.5,1.1,1.5,pin);
     return m;
   });
   if(post)Volume.shadow(c,x,y,6.2,1.94);
   Volume.put(c,model,x,y);
 }
 return {create,mailbox,outings};
})();
