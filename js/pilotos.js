// O percurso e o controle usam as mesmas coordenadas lógicas, seja qual for o tablet.
const Pilotos=(()=>{
 const pi=Math.PI,tau=pi*2,ink='#393553',iv='#fff9e2',gold='#ffbf34',red='#f45157',mint='#30bd93',sky='#39bde6';
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 const dist=(x,y,p)=>Math.hypot(x-p[0],y-p[1]);
 // Cada volta tem uma largada compartilhada com a chegada. Os dois
 // pontos de controle vizinhos da emenda deixam a curva contínua.
 const routes={
   pista:[
    [[177,160],[341,83],[529,160],[341,234]],
    [[160,216],[200,89],[413,68],[568,162],[418,239]],
    [[116,153],[226,67],[495,67],[606,153],[490,236],[222,236]],
    [[97,153],[190,65],[359,97],[542,65],[627,162],[482,239],[225,239]],
    [[78,154],[160,68],[328,66],[557,71],[642,162],[532,244],[360,210],[171,244]]
   ],
   voo:[
    [[165,151],[297,65],[527,150],[306,242]],
    [[150,149],[290,70],[541,81],[551,215],[272,239]],
    [[108,177],[235,64],[438,83],[599,142],[491,232],[222,247]],
    [[91,162],[176,76],[434,64],[628,94],[610,230],[362,216],[202,245]],
    [[75,209],[141,70],[352,95],[566,65],[646,155],[582,243],[375,219],[213,248]]
   ]
 };
 const stick=[103,393],turbo=[625,393];
 function create(id,random=Math.random,level=1){
   const car=id==='pista';
   const pts=routes[id][level-1].map(p=>p.slice());
   if(random()<.5)pts.reverse();
   if(random()<.5)pts.forEach(p=>p[0]=720-p[0]);
   pts.push(pts[0].slice());
   const [x,y]=pts[0];
   return {id,level,car,x,y,pts,n:0,t:0,speed:0,angle:Math.atan2(pts[1][1]-y,pts[1][0]-x),won:false,
    steer:null,power:null,aim:null,dx:0,dy:0,stars:[],trail:[],pulse:0,dirty:true};
 }
 function stop(g){
   g.aim=null;g.steer=g.power=null;g.dx=g.dy=g.speed=0;g.dirty=true;
 }
 function input(g,x,y,kind,finger=1){
   if(g.won)return;
   if(kind==='end'||kind==='cancel'){
     if(finger===g.steer){g.steer=null;g.dx=g.dy=0}
     if(finger===g.power)g.power=null;
     if(kind==='cancel')g.aim=null;
     g.dirty=true;return;
   }
   if(kind==='start'){
     if(dist(x,y,turbo)<=81&&g.power==null){g.aim=null;g.power=finger;return}
     if(g.steer!=null)return;
     if(y<315){g.aim=[clamp(x,36,684),clamp(y,64,279)];return}
     if(dist(x,y,stick)>98)return;
     g.steer=finger;g.aim=null;
   }
   if(g.steer!==finger)return;
   const a=x-stick[0],b=y-stick[1],m=Math.hypot(a,b);
   const s=m<8?0:Math.min(1,m/54)/m;
   g.dx=a*s;g.dy=b*s;g.dirty=true;
 }
 // O dedo direciona o veículo. Soltar freia. Um toque curto dá um destino,
 // mas sempre percorremos a distância, inclusive no modo assistido.
 function step(g,dt){
   if(g.won)return;
   dt=clamp(dt,0,.05);g.t+=dt;
   let x=g.dx,y=g.dy,assist=Infinity;
   if(g.aim){
     assist=dist(g.x,g.y,g.aim);
     if(assist<4)g.aim=null;
     else {x=(g.aim[0]-g.x)/assist;y=(g.aim[1]-g.y)/assist}
   }
   const fast=g.power!==null,force=Math.hypot(x,y);
   const desired=force?Math.atan2(y,x):g.angle;
   const turn=Math.atan2(Math.sin(desired-g.angle),Math.cos(desired-g.angle));
   const rate=g.car?6:10;
   g.angle+=clamp(turn,-dt*rate,dt*rate);
   const speed=(fast?228:141)*(fast?1:force)*(g.car?Math.max(0,Math.cos(turn)):1);
   g.speed+=(speed-g.speed)*(1-Math.exp(-dt*(speed===0?22:10)));
   let d=Math.min(assist,g.speed*dt);
   if(g.car&&Math.abs(turn)>1)d=0;
   if(g.aim&&assist<=d+1)g.aim=null;
   const angle=g.car?g.angle:desired;
   g.x=clamp(g.x+Math.cos(angle)*d,34,686);g.y=clamp(g.y+Math.sin(angle)*d,60,280);
   if(d>.5&&(!g.trail.length||dist(g.x,g.y,g.trail.at(-1))>11)){
     g.trail.push([g.x,g.y,g.angle]);if(g.trail.length>9)g.trail.shift();
   }
   g.pulse=Math.max(0,g.pulse-dt);
   if(dist(g.x,g.y,g.pts[g.n+1])<(g.car?42:46)){
     g.n++;g.pulse=.6;
     if(g.n===g.pts.length-1){stop(g);g.won=true;return 'win'}
     return 'ok';
   }
 }
 function paint(c){
  function dot(x,y,r,col,h=r){c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,h,0,0,tau);c.fill()}
  function box(x,y,w,h,r,col){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
  function path(pts,col,w,close=false){
    c.beginPath();c.moveTo(...pts[0]);for(const v of pts.slice(1))c.lineTo(...v);
    if(close)c.closePath();
    if(w){c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';c.lineWidth=w;c.stroke()}
    else{c.fillStyle=col;c.fill()}
  }
  function text(t,x,y,s,col=ink){c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.font='900 '+s+'px system-ui,sans-serif';c.fillText(t,x,y)}
  function line(x,y,u,v,w,col){path([[x,y],[u,v]],col,w)}
  function star(x,y,r,col){path(Array.from({length:10},(_,j)=>[x+Math.sin(j*pi/5)*r*(j%2?.54:1),y-Math.cos(j*pi/5)*r*(j%2?.54:1)]),col)}
  return {dot,box,line,path,text,star};
 }
 function terrain(c,g){
   const {dot,line,box,path}=paint(c);
    const points=g.pts;
    function track(w,col,dash=[]){
      c.setLineDash(dash);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';
      c.beginPath();c.moveTo(...points[0]);
      for(let i=1;i<points.length;i++){
       const [x,y]=points[i-1],[u,v]=points[i],prev=points[i-2]||points.at(-2),next=points[i+1]||points[1];
       c.bezierCurveTo(x+(u-prev[0])/6,y+(v-prev[1])/6,u-(next[0]-x)/6,v-(next[1]-y)/6,u,v);
      }
      c.stroke();c.setLineDash([]);
    }
   const skyfill=c.createLinearGradient(0,0,0,340);
   skyfill.addColorStop(0,g.car?'#77c99b':'#68c8fa');skyfill.addColorStop(1,g.car?'#c8e484':'#c7f2fd');
   c.fillStyle=skyfill;c.fillRect(0,0,720,480);
   for(let j=0;j<23;j++){
     const x=(j*181+30)%721,y=(j*79+21)%294;
     if(g.car){
      dot(x,y,22,'#61b77960',11);for(let u=0;u<3;u++)dot(x+u*7,y-u%2*6,2.9,u===2?gold:iv);
     }else if(j<7){
      const a=x-33;
      dot(a,y,54,'#f1ffff88',12);dot(a+5,y-10,24,'#f1ffffaa',17);dot(a-19,y-6,17,'#f1ffffaa',12);
     }
   }
   if(!g.car){
     for(const [y,col] of [[240,'#84ccba'],[265,'#60b7ac'],[302,'#428f93']]){
       for(let j=0;j<6;j++){
         const x=j*164+(y%40)*3-120;
         path([[x-122,327],[x,y-(j%3)*21],[x+135,327]],col);
         path([[x-122,327],[x,y-(j%3)*21],[x+8,327]],'#ffffff1d');
       }
     }
     track(9,'#327ea736');track(5,'#fffde7',[5,12]);
   }else{
    const road=Math.min(99,462/(points.length-1));
    track(road+7,'#538e7544');track(road,iv);track(road-2,red,[7,47]);
    track(road-12,'#514c69');track(road-18,'#706c89');track(4,'#fdf1c6',[14,14]);
    for(const [x,y] of [[13,21],[216,16],[471,302],[702,284],[707,18],[42,300]]){
      dot(x+5,y+8,26,'#366f5f66',14);dot(x,y,21,'#28775c');dot(x-6,y-6,16,'#55a75c');dot(x-11,y-13,10,'#99d556');
    }
    const [x,y]=points.at(-1);
    for(let i=0;i<3;i++)for(let j=-3;j<=3;j++)box(x+i*10-15,y+j*10-5,10.4,10.4,0,(i+j)%2?ink:iv);
   }
   box(-1,309,722,181,24,'#373457');box(-2,315,724,176,22,'#615887');box(190,327,340,148,29,'#4a446c');
   box(197,334,326,134,26,'#383454');
   for(let k=0;k<4;k++)for(const x of [213,476])line(x,361+17*k,x+30,361+17*k,6,'#292844');
 }
 function draw(c,g,cover=false){
   const {box,dot,line,path,text,star}=paint(c);
   // O fundo estático é desenhado só uma vez por partida.
   if(!cover&&!g.base){
     const layer=document.createElement('canvas');layer.width=c.canvas.width;layer.height=c.canvas.height;
     const a=layer.getContext('2d');a.scale(layer.width/720,layer.height/480);terrain(a,g);g.base=layer;
   }
   if(g.base)c.drawImage(g.base,0,0,720,480);else terrain(c,g);
   if(!g.won){
     // Luzes móveis levam do último ponto confirmado até o próximo.
     const a=g.pts[g.n],b=g.pts[g.n+1],p=g.pts[g.n-1]||g.pts.at(-2),q=g.pts[g.n+2]||g.pts[1];
     for(let i=0;i<3;i++){
       const u=(g.t*.73+.12*i)%1;
       const at=k=>a[k]+.5*u*((b[k]-p[k])+u*(2*p[k]-5*a[k]+4*b[k]-q[k]+u*(3*(a[k]-b[k])+q[k]-p[k])));
       dot(at(0),at(1),4+i,iv);
     }
   }
   for(const [i,[x,y]] of g.pts.entries()){
     if(!i)continue;
     const done=i<=g.n,active=i===g.n+1,col=done?mint:active?gold:iv;
     if(g.car){
       line(x,y,x,y-40,5,ink);path([[x-1,y-46],[x+34,y-46],[x+26,y-35],[x+34,y-24],[x-1,y-24]],col);
     }else{
       dot(x+4,y+46,29,'#32537e44',6);
       for(const [r,k] of [[43,'#306795'],[40,col],[32,'#5daed6']]){
         c.strokeStyle=k;c.lineWidth=r===43?7:6;c.beginPath();c.arc(x,y,r,0,tau);c.stroke();
       }
       if(active)star(x+33,y-31,10,iv);
     }
     if(active){c.strokeStyle='#fff9';c.lineWidth=4;c.beginPath();c.arc(x,y,47+4*Math.sin(g.t*5),0,tau);c.stroke()}
     dot(x,y,22,done?mint:active?'#ffad39':'#49476b');
     if(done)path([[x-9,y],[x-1,y+7],[x+11,y-8]],iv,5);
     else text(i,x,y,27,iv);
   }
   if(g.pulse>0){
     const [x,y]=g.pts[g.n],u=1-g.pulse/.6;
     for(let j=0;j<8;j++)star(x+Math.cos(j*pi/4)*(27+u*38),y+Math.sin(j*pi/4)*(27+u*35),11*(1-u),iv);
   }
   if(g.aim)dot(...g.aim,9,'#fff9');
   g.trail.forEach(([x,y,a],i)=>{c.globalAlpha=.035*i;
     if(g.car){c.save();c.translate(x,y);c.rotate(a);for(const s of [-1,1])box(-10,s*13,13,5,2,ink);c.restore()}
     else dot(x,y,4,iv);c.globalAlpha=1;
   });
   const X=g.x,Y=g.y;
   c.save();c.translate(X,Y);dot(4,g.car?5:31,31,'#39446d4f',g.car?19:10);
   if(g.car){
     c.rotate(g.angle);
     for(const x of [-19,13])for(const y of [-19,13])box(x,y,13,7,2,ink);
     box(-28,-16,57,33,9,'#9e3248');box(-28,-17,57,31,8,red);
     box(-13,-15,28,27,7,ink);box(-8,-12,22,21,5,'#74cae6');box(-10,-13,13,24,3,'#ff7252');
     box(15,-5,14,7,2,iv);box(-29,-19,5,35,2,ink);star(-4,-2,6,iv);
     for(const y of [-12,5])box(23,y,7,6,2,'#fff6a5');
   }else{
     c.translate(0,Math.sin(g.t*5)*2.2);
     for(const a of [-1,1])for(const b of [-1,1]){
       const x=a*26,y=b*16;line(0,0,x,y,7,ink);dot(x,y,14,'#fff9',8);
       const phase=g.t*21*a*b;line(x+13*Math.sin(phase),y+7*Math.cos(phase),x-13*Math.sin(phase),y-7*Math.cos(phase),4,ink);dot(x,y,4,red);
     }
     box(-19,-10,38,25,11,'#5787ad');box(-19,-14,38,22,9,iv);dot(0,6,9,ink);dot(-1,5,5,sky);dot(-2,3,2,iv);
     line(-7,-12,6,-12,3,red);
   }
   c.restore();
   const [x,y]=stick;
   dot(x,y+5,76,ink);dot(x,y,72,'#a9a2cd');dot(x,y,65,'#352f57');
   for(let a=0;a<tau;a+=pi/2){c.save();c.translate(x,y);c.rotate(a);path([[49,-7],[57,0],[49,7]],iv,4);c.restore()}
   const cx=x+g.dx*44,cy=y+g.dy*44;
   dot(cx,cy+5,35,'#235474');dot(cx,cy,35,'#45c8db');dot(cx-1,cy-3,30,'#96f6ed');
   if(g.car){dot(cx,cy,23,ink);dot(cx,cy,18,iv);line(cx-20,cy,cx+20,cy,5,ink);line(cx,cy,cx,cy+18,6,ink);dot(cx,cy,8,red)}
   else dot(cx,cy,19,'#55b7cc');
   const down=g.power!==null;
   dot(625,402,67,ink);dot(625,396,65,'#fa9894');dot(625,down?402:390,60,down?'#bb4c69':red);
   for(const w of [-12,12])path([[608+w,370],[630+w,391],[608+w,412]],iv,11);
   const total=g.pts.length-1,spacing=184/total;
   for(let j=0;j<total;j++)star(360+(j-(total-1)/2)*spacing,366,spacing*.44,j<g.n?gold:'#6b648c');
   if(!g.won){
     const [a,b]=g.pts[g.n+1];c.save();c.translate(360,422);c.rotate(Math.atan2(b-g.y,a-g.x));
     path([[-31,-9],[6,-9],[6,-22],[34,0],[6,22],[6,9],[-31,9]],iv);c.restore();
   }else text(total+' / '+total,360,422,29,iv);
 }
 return {create,step,input,stop,draw,paint};
})();
