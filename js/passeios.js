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
 return {create,mailbox};
})();
