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
       c.quadraticCurveTo((x+dx)/2,y+4,dx,dy-6);c.stroke();
       const sniff=n.job==='cheirar'&&!dog.walk&&e<3;
       Volume.put(c,Bonecos.pet('kurt',face,dog.walk?Math.floor(t*6)%2:0),dx,dy+(sniff?Math.sin(t*6)*.6:0),.96);
     }
     c.restore();
   }
   return {actors,mail,lanes,update,draw};
 }
 function box(c,x,y,w,h,k){c.fillStyle=k;c.fillRect(x,y,w,h)}
 function stroke(c,x,y,u,v,w,k){
   c.strokeStyle=k;c.lineCap='round';c.lineWidth=w;
   c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
 }
 function paper(c,x,y,angle){
   c.save();c.translate(x,y);c.rotate(angle);
   stroke(c,-3.6,0,3.6,0,3.6,'#a58783');stroke(c,-3.55,-.33,3.45,-.33,3,'#fffaf0');
   box(c,-.74,-2,1.5,3.4,'#ed5956');box(c,2,-1.4,.46,2,'#bdabaa');c.restore();
 }
 function mailbox(c,b){
   const x=b.x*16,y=b.y*16;
   Volume.shadow(c,x,y,5,1.45);
   box(c,x-1,y-9,2,9,'#995734');box(c,x-1,y-9,.62,9,'#eeb473');
   stroke(c,x-2.9,y-10,x+2.9,y-10,6.9,'#924155');
   stroke(c,x-2.9,y-11,x+2.9,y-11,6.4,'#ed655f');
   box(c,x-3.7,y-11,7.4,1.4,'#713549');box(c,x+4.4,y-16,1,6,'#813448');
   box(c,x+4.4,y-16,3,2,'#ffd157');
   if(b.paper>0)paper(c,x,y-11,-.19);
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
   const empty=[],pickup={};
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
     a.truck=null;a.travel=t>=65&&t<138;
     if(a.travel){
       const back=t>=102,sec=back?138-t:t-65;
       // Desce a alameda até a rua larga da fazenda, faz uma entrega e retorna.
       // Curva arredondada, com a carroceria dentro da rua entre os canteiros.
       const bend=clamp((sec-2.6)/1.6),brake=clamp((sec-15)/3);
       const y=20.5+Math.min(2.6,sec)*1.17+1.4*(bend-.5*bend*bend);
       const x=34.5-1.32*bend*bend-1.29*clamp((sec-4.2)/10.8)*10.8-3.87*(brake-.5*brake*brake);
       const turn=Math.round((1-bend)*4)*Math.PI/8;
       a.truck=pickup;pickup.x=x;pickup.y=y;
       pickup.angle=Vista.angle+(back?Math.PI:0)-turn;
       pickup.moving=sec<18;
     }
     a.closed=t>=200&&t<276;
     a.pair=null;a.atShop=t<158||t>=318;a.group=a.path?.length?empty:street.actors;
     if(t>=158&&t<318){
       if(!active)start=street.actors[0].fx;
       active=true;
       const back=t>=238,sec=back?318-t:t-158,leave=sec-42;
       const together=leave>=4;
       const end=a.path?.at(-1)?.[0]??69.16;
       const dx=lerp(start,end,sec/42)-26*clamp((leave-4)/29);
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
         dog.fx=deb.fx+greet*(1.05+(rest?.29*Math.sin((leave-33)*1.4):0));
         dog.fy=deb.fy+.97-.36*greet;dog.walk=!rest&&(leave<2||together);
         dog.flip=deb.flip;
       }
       // Enquanto a Lê se aproxima, a Debs espera olhando para a porta.
       const dy=together?16.5:lerp(11.5,16.5,leave/4);
       le.fx=together?dx-1.37:lerp(68.5,end-1.37,leave/4);le.fy=dy;
       le.walk=!rest;le.dir=together?deb.dir:back?'up':'down';le.flip=deb.flip;
       le.alpha=clamp(leave*2.2);
       deb.job=rest?'cheirar':'';deb.elapsed=leave-33;
       if(deb.talk>0||le.talk>0)deb.walk=le.walk=dog.walk=false;
       a.group=a.closed?group:solo;a.pair=together?le:null;
     }else active=false;
   };
   a.draw=(c,t,add,drawNpc)=>{
     if(a.truck){
       const {x,y,angle,moving}=a.truck;
       add(x*16,y*16,()=>{
         Volume.shadow(c,x*16,y*16,23,7);
         Volume.put(c,Familia.prop('pickup',angle),x*16,y*16+(moving?.29*Math.sin(t*17):0));
         if(moving){
           for(let i=0;i<3;i++){
             const k=(t*1.6+i/3)%1;c.globalAlpha=.28*(1-k);c.fillStyle='#fff2c2';
             c.beginPath();c.arc(x*16+Math.cos(angle)*(17+k*14),y*16-2+Math.sin(angle)*(10+k*7),1+k*2,0,7);c.fill();
           }
         }
       },0,46,44);
     }
     if(a.travel)add(34.5*16,20.5*16,()=>note(c,34.5*16,20.5*16,true),1);
     if(a.closed)add(68.5*16,11.67*16,()=>note(c,68.5*16,11.67*16-12,false),26);
     if(!active)return;
     add(deb.fx*16,deb.fy*16,()=>{
       street.draw(c,deb,t,drawNpc);
       if(a.pair){
         const v=Vista.point((le.fx-deb.fx)*16,(le.fy-deb.fy)*16);
         const x=deb.fx*16,y=deb.fy*16;
         c.save();c.translate(x+v.x-le.fx*16,y+v.y-le.fy*16);
         drawNpc(c,le,t);c.restore();
         const h=10+Math.sin(t*6)*.65;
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
   c.save();c.translate(x,y);
   if(post){Volume.shadow(c,0,0,9,2);box(c,-1,-16,2,16,'#864b43')}
   c.rotate(-.09);
   box(c,-8,-14,17,13,'#78434b');box(c,-7.5,-14.5,15.7,12,'#fff4ca');
   for(let j=0;j<3;j++)box(c,-5.6,-11+2.6*j,j===2?6:10,.93,'#995446');
   box(c,-1.5,-16,3,3,'#ea4779');c.restore();
 }
 return {create,mailbox,outings};
})();
