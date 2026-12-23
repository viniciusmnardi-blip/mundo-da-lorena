// Trajetos curtos com intervalos de descanso. Os pedestres cedem a passagem
// e não entram na malha de colisão nem na lista de missões.
const Passeios=(()=>{
 const boxes=[60.56,66.56,72.56];
 const stop=(x,y,time=0,job='',dir='up')=>({x,y,time,job,dir});
 const windowAt=(x,time,job='olhar',y=11.86)=>stop(x,y,time,job);
 const delivery=x=>stop(x+.88,12.1,3.4,'jornal','left');
 const costumes={
  clara:[1,'mel','lilas','laco'],nilo:[3,'preto','verde','nada'],teo:[1,'ruivo','vermelho','chapeu'],
  bia:[4,'castanho','rosa','flores'],lino:[0,'castanho','azul','nada'],vera:[2,'preto','amarelo','nada']
 };
 const scripts=[
  ['clara','A Pipoca adora passear comigo!',1.22,[
    stop(24.5,16.67),stop(34.25,16.67,4,'cheirar','left'),stop(32,16.67),
    stop(26,16.67,2.3,'cheirar','left'),stop(20.2,16.67,4.5,'cheirar','right')]],
  ['nilo','Limpo a janela de cima para baixo!',1.08,[
    windowAt(43.19,5.8,'lavar'),stop(43.19,12.42),stop(46.69,12.42),windowAt(46.69,6.3,'lavar'),
    stop(46.69,12.42),stop(49.10,12.42),windowAt(49.10,5,'lavar'),stop(49.10,12.42,2,'','left'),stop(43.19,12.42)]],
  ['teo','Tem notícia nova no jornal!',1.42,[
    delivery(66.56),stop(70,12.3),delivery(72.56),stop(76,12.3,3.8,'','left'),
    stop(61.44,12.3),delivery(60.56),stop(64,12.32)]],
  ['bia','Eu gosto de dividir o lanche com o Lino.',1.05,[
    stop(53.14,13.52,0,'conversa','right'),stop(53.14,12.64),windowAt(53.28,5),
    stop(51.14,12.75,3,'','down'),stop(51.14,13.52)]],
  ['lino','A Bia me ensinou a fazer suco!',1.2,[
    stop(54.86,13.52,0,'conversa','left'),stop(55.24,12.98),windowAt(55.68,4),
    stop(55.27,13.22),stop(55.27,15.7,4,'','left')]],
  ['vera','Olha quanta fruta! Que cor bonita!',.98,[
    windowAt(63.7,6,'olhar',25.79),windowAt(67.28,5,'olhar',25.79),
    windowAt(73.22,6,'olhar',25.79),stop(69.61,25.79,4,'','left')]]
 ];
 function face(n,d){
   n.dir=d==='right'||d==='left'?'side':d;n.flip=d==='left';
 }
 function rest(n,s){
   n.fx=s.x;n.fy=s.y;n.job=s.job;n.duration=s.time;n.elapsed=0;n.walk=false;face(n,s.dir);
 }
 function create(){
   const actors=scripts.map(([id,line,speed,route])=>{
     const [skin,hairColor,dressColor,crown]=costumes[id];
     const n={id,line,speed,route,idx:0,talk:0,alpha:1,kid:id==='bia'||id==='lino',look:{skin,hairColor,dressColor,crown}};
     rest(n,route[0]);return n;
   });
   const [clara,,teo,bia,lino]=actors;
   const dog=clara.dog={fx:clara.fx+.92,fy:17.39,flip:false,walk:false};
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
   const mail=boxes.map(x=>({x,y:11.65,paper:0}));
   function update(dt,player){
     const meeting=bia.job==='conversa'&&lino.job==='conversa'&&!(bia.talk>0||lino.talk>0);
     for(const n of actors){
       const near=player&&Math.hypot(n.fx-player.fx,n.fy-player.fy)<.79;
       n.alpha+=((near?.32:1)-n.alpha)*Math.min(dt*10,1);
       if(n.talk>0){n.talk-=dt;n.walk=false;continue}
       if(n.job==='conversa'){
         if(!meeting)continue;
         n.elapsed+=dt;
         if(n.elapsed<6.6)continue;
       }else if(n.elapsed<n.duration){
         n.elapsed+=dt;
         if(n.job==='jornal'&&n.elapsed>=1.38&&n.elapsed-dt<1.38)
           mail.find(b=>Math.abs(b.x+.88-n.fx)<.05).paper=18;
         continue;
       }
       n.job='';n.duration=0;n.elapsed=0;
       const next=(n.idx+1)%n.route.length,p=n.route[next];
       const dx=p.x-n.fx,dy=p.y-n.fy,d=Math.hypot(dx,dy),step=dt*n.speed;
       if(d<=step){n.idx=next;rest(n,p);continue}
       n.walk=true;
       face(n,Math.abs(dx)>Math.abs(dy)?dx<0?'left':'right':dy<0?'up':'down');
       n.fx+=dx*step/d;n.fy+=dy*step/d;
     }
     for(const b of mail)if(b.paper>0)b.paper-=dt;
     const offset=(clara.flip?-1:1)*(clara.walk?1.02:.74);
     const diff=clara.fx+offset-dog.fx;
     dog.walk=Math.abs(diff)>.04&&clara.talk<=0;
     if(dog.walk){
       dog.flip=diff<0;dog.fx+=Math.sign(diff)*Math.min(Math.abs(diff),dt*2.08);
     }
   }
   function draw(c,n,t,drawNpc){
     const x=n.fx*16,y=n.fy*16,e=n.elapsed;
     c.save();c.globalAlpha*=n.alpha;drawNpc(c,n,t);
     if(n.dog){
       const rel=Vista.point(dog.fx*16-x,dog.fy*16-y),dx=x+rel.x,dy=y+rel.y+1,face=dog.flip?1.38:-1.38;
       Volume.shadow(c,dx,dy,5,1.9);
       c.strokeStyle='#914239';c.lineWidth=.73;c.beginPath();c.moveTo(x+(dx>x?4:-4),y-7);
       c.quadraticCurveTo((x+dx)/2,y+4,dx,dy-6);c.stroke();
       const sniff=n.job==='cheirar'&&!dog.walk&&e<3;
       Volume.put(c,Bonecos.pet('cachorro',face,dog.walk?Math.floor(t*6)%2:0),dx,dy+(sniff?Math.sin(t*6)*.6:0),.96);
     }else if(n.id==='nilo'){
       const wash=n.job==='lavar'&&e>.3&&e<n.duration-.45&&!n.talk;
       if(wash)washGlass(c,x,y,e);
       else stroke(c,x+4,y-6,x+7,y-15,1.25,'#965037');
       bucket(c,x-6,y-(n.walk?3:0));
     }else if(n===teo){
       const side=n.flip?1:-1;
       stroke(c,x-3*side,y-10,x+5*side,y-3,1.43,'#995230');
       box(c,x+4*side-4,y-7,8,5,'#b66332');box(c,x+4*side-3,y-8,6,2,'#fffbe4');
       box(c,x+4*side-4,y-6,8,1.7,'#ffbd5c');
       if(n.job==='jornal'&&e<1.38){
         const u=Math.max(0,(e-.48)/.9);paper(c,x-5-9*u,y-9-u*9-Math.sin(u*Math.PI)*10,-u*6.28);
       }
     }
     if(n.job==='conversa'&&bia.job===lino.job&&e<6&&Math.floor(e/1.5)%2===(n===bia?0:1)&&e%1.5<1.16&&!n.talk)
       bubble(c,x,y-29,t,e>4.5);
     if(n.job==='olhar'&&e>1.6&&e<3.1&&!n.talk)bubble(c,x+9,y-26,t,true);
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
 function bucket(c,x,y){
   stroke(c,x-2,y-1,x+2,y-1,3,'#28999d');
   stroke(c,x-3,y-4,x+3,y-4,2.1,'#68c4c6');
   stroke(c,x-2.2,y-4.3,x+2.2,y-4.3,1.2,'#d7fbff');
 }
 function washGlass(c,x,y,e){
   const u=10+Math.sin(e*3)*1.76,v=-18+Math.sin(e*4.3)*4;
   stroke(c,x+4,y-8,x+u,y+v,1.28,'#985439');
   stroke(c,x+u-3.5,y+v,x+u+3.5,y+v,1.94,'#278083');
   stroke(c,x+u-3,y+v-.65,x+u+3,y+v-.65,.94,'#eaffff');
   for(let j=0;j<3;j++){
     const t=(e*.95+j*.33)%1,bx=x+7+j*3,by=y-14-t*10,r=1.68*Math.sin(t*Math.PI);
     stroke(c,bx-r,by,bx+r,by,.74,'white');stroke(c,bx,by-r,bx,by+r,.74,'white');
   }
 }
 function bubble(c,x,y,t,heart){
   stroke(c,x-2,y,x+2,y,8,'#fffcf5');stroke(c,x-1,y+4,x-2,y+5,1.67,'#fffcf5');
   if(heart)for(const k of [-1,1])stroke(c,x+1.63*k,y-1,x,y+1.1,2.4,'#ee6981');
   else for(let i=-1;i<=1;i++)stroke(c,x+2.6*i,y,x+2.6*i,y+Math.sin(t*7+i)*.72,1.25,'#886083');
 }
 return {create,mailbox};
})();
