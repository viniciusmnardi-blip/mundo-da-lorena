// Acampamento do Vovô Airton. O facho ilumina uma posição no chão,
// não uma direção infinita. Cada obstáculo usa o mesmo espaço da busca.
const Bosque44=(()=>{
 const tau=Math.PI*2,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
 const pets=['raposa','coelho','gatinhoBosque','coruja','teslinha'];
 const names=['a raposinha','o coelhinho','o gatinho','a corujinha','o cachorrinho'];
 const acts=['','leaves','tent','bridge','chest'];
 const locations=[
  [[352,166],[133,293],[575,283]],
  [[195,169],[492,146],[572,302],[176,312]],
  [[130,180],[358,132],[594,176],[248,310],[480,295]],
  [[124,303],[200,139],[381,240],[543,142],[594,306]],
  [[105,177],[273,151],[572,158],[214,313],[511,312]]
 ];
 const trails=[
   [[603,211]], [[94,353],[251,302],[447,253],[603,211]],
   [[94,353],[228,222],[381,259],[508,171],[603,211]],
   [[94,353],[175,226],[321,170],[433,275],[603,211]],
   [[94,353],[186,230],[317,290],[433,159],[603,211]]
 ];
 const dist=(x,y,p)=>Math.hypot(x-p[0],y-p[1]),pos=i=>[145+i*215,394];
 const slot=[350,161],knob=[230,322],finish=[492,322],wheel=[368,324],key=[162,335],lock=[460,294],hintButton=[672,47];
 const spot=g=>g.queue[g.n-2];
 const theta=(x,y)=>Math.atan2(y-wheel[1],x-wheel[0]);
 const stage=g=>g.won?'won':!g.n?'battery':g.n===1?'switch':g.task||'seek';
 function make(rand,level){
   const offset=Math.floor(rand()*3),color=Math.floor(rand()*5);
   const targets=locations[level-1].map(([x,y],i)=>({x,y,type:(color+i)%5}));
   const queue=targets.slice();
   for(let i=queue.length-1;i;i--){const j=Math.floor(rand()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}
   queue.length=level;
   return {id:'luz',mission:true,n:0,journey:trails[level-1],order:[offset,(1+offset)%3,(2+offset)%3],level,targets,queue,
     clock:0,change:0,touchTime:-3,won:false,drag:null,progress:0,found:new Set(),light:[360,260],
     task:'',turn:0,index:0,help:-20,blip:-20,off:-20};
 }
 function prompt(g){
   switch(stage(g)){
    case 'battery':return 'Arraste a pilha para a lanterna.';
    case 'switch':return 'Deslize o botão até a estrela.';
    case 'leaves':return 'Afaste as folhas para o lado.';
    case 'tent':return 'Puxe o zíper da barraca para baixo.';
    case 'bridge':return 'Gire a roda para baixar a ponte.';
    case 'chest':return 'Leve a chave até o cadeado.';
    case 'walk':return 'Leve a estrela pelo caminho até o acampamento.';
    case 'won':return 'Todos juntos no acampamento!';
    default:return 'Ilumine '+names[spot(g).type]+' até completar o círculo.';
   }
 }
 function change(g){g.drag=null;g.change=g.clock;g.progress=0;g.help=-20;g.off=-20}
 function win(g){change(g);g.won=true;return 'win'}
 function rescue(g){
   change(g);g.last=spot(g);g.found.add(g.last.type);g.blip=g.clock;g.n++;g.task='';
   if(!spot(g)){
     if(g.level===1)return win(g);
     g.task='walk';
   }
   return 'ok';
 }
 function step(g,dt){
   g.clock+=dt;
   if(!g.drag||stage(g)!=='seek')return;
   const p=spot(g);
   if(dist(...g.light,[p.x,p.y])>65){g.progress=0;return}
   g.progress+=Math.min(.1,dt);
   if(g.progress<.4-1e-6)return;
   g.task=acts[g.n-2];change(g);
   return g.task?'ok':rescue(g);
 }
 // Um arrasto contínuo pode passar por várias pegadas no mesmo quadro.
 function advanceTrail(g,d,x,y){
   const {journey}=g;
   let u0=0;
   const dx=x-d.x,dy=y-d.y;
   while(g.index<journey.length-1){
     const [a,b]=journey[g.index+1];
     const u=clamp(((a-d.x)*dx+(b-d.y)*dy)/(dx*dx+dy*dy||1),u0,1);
     if(dist(d.x+dx*u,d.y+dy*u,[a,b])>57)break;
     u0=u;g.index++;g.hop=g.clock;
   }
 }
 function act(g,x,y,kind){
   if(g.won)return;
   if(kind==='cancel'){g.drag=null;g.progress=0;return}
   const k=stage(g),journey=g.journey;
   if(kind==='start'){
     if(g.drag)return;
     const help=dist(x,y,hintButton)<43;
     if(help){g.help=g.clock;return}
     const d={ox:x,oy:y,x,y,pick:-1};g.touchTime=g.clock;
     if(k==='battery'){
       d.pick=g.order.findIndex((v,i)=>dist(x,y,pos(i))<88);
       if(d.pick<0)return;
     }
     if(k==='switch'&&dist(x,y,knob)>92||k==='leaves'&&dist(x,y,[360,237])>153||
       k==='tent'&&dist(x,y,[360,160])>85||k==='bridge'&&dist(x,y,wheel)>130||
       k==='chest'&&dist(x,y,key)>84||k==='walk'&&dist(x,y,journey[g.index])>81){
       g.help=g.clock;return;
     }
     if(k==='bridge'){
       d.base=g.turn;d.arc=0;
       if(dist(x,y,wheel)>24)d.angle=theta(x,y);
     }
     g.help=-20;g.drag=d;
   }
   const d=g.drag;if(!d)return;
   if(k==='seek'){
     g.light=[clamp(x,6,714),clamp(y,6,474)];
     if(dist(x,y,[spot(g).x,spot(g).y])>65)g.progress=0;
   }
   if(k==='bridge'){
     if(dist(x,y,wheel)>24&&dist(x,y,wheel)<179){
       const a=theta(x,y);
       if(d.angle!=null){
         const diff=Math.atan2(Math.sin(a-d.angle),Math.cos(a-d.angle));
         if(Math.abs(diff)<1.8){
           // Some primeiro os pequenos movimentos de uma tela de alta frequência.
           // Tremores de ida e volta não somam voltas, e soltar preserva o avanço.
           d.arc+=diff;
           if(Math.abs(d.arc)>.04)g.turn=clamp(d.base+Math.abs(d.arc),g.turn,Math.PI*1.52);
         }
       }
       d.angle=a;
     }else d.angle=null;
   }
   if(k==='walk')advanceTrail(g,d,x,y);
   d.x=x;d.y=y;g.touchTime=g.clock;
   if(kind!=='end')return;
   g.drag=null;
   if(k==='seek'){g.progress=0;return}
   if(k==='walk'){
     if(g.index===journey.length-1)return win(g);
     if(dist(x,y,journey[g.index])>90)g.help=g.clock;
     return;
   }
   if(k==='bridge')return g.turn>=Math.PI*1.49?rescue(g):undefined;
   if(k==='battery'&&g.order[d.pick]===1&&dist(x,y,slot)<127||
      k==='switch'&&dist(x,y,finish)<89){
     g.n++;change(g);return 'ok';
   }
   if(k==='leaves'&&Math.abs(x-d.ox)>110||
      k==='tent'&&y-d.oy>124&&Math.abs(x-360)<155||
      k==='chest'&&dist(x,y,lock)<94)return rescue(g);
   g.off=g.clock;g.help=g.clock;return 'miss';
 }
 const sand=0xffb73e,amber=0xd77831,brass=0xffde78,cream=0xfff2ce,mint=0x2cb9ab,navy=0x313252,red=0xf34d69,wood=0x99502f;
 // Modelos rígidos projetados com a câmera e a luz da vila. Apenas as
 // peças articuladas mudam de pose. O cenário fica numa camada por fase.
 function object(id,a=0){
   return Volume.get('bosque44/'+id+'/'+a,()=>{
     const m=Volume.mesh(0),{box,ball,post,rod,group,cone,face}=m;
     const bar=(x1,x2,r,col,R=r)=>rod([x1,0,0],[x2,0,0],r,col,16,R);
     const planks=(x,y,z,w,d,col)=>box(x,y,z,w,d,1.4,col,.3);
     const sides=[-1,1];
     if(id==='lamp'){
       group(0,0,0,0,()=>{
         bar(-23,-20,6.4,navy,7);bar(-20,10,6.8,mint);
         bar(-20,-18.5,7.05,brass);bar(7,9,6.92,navy);
         bar(9,17,7,sand,12);bar(16,20,12,amber);
         bar(19,22,12.4,brass);bar(22,22.5,11.2,navy);
         bar(22.5,23,9.7,a?0xffffe2:0x9cd8ea);
         for(let i=0;i<3;i++)bar(-17+i*2,-16.4+i*2,6.93,0x158687);
         group(-2,0,0,0,()=>{
           box(0,0,5.1,17,10,1.85,navy,.8);
           box(0,0,6.92,14.6,7.7,.2,0x163559,.38);
           for(const j of sides)box(j*6.7,0,7.2,.75,4,.52,cream,.2);
         },1,-.58);
       },1);
     }else if(id==='battery'){
       bar(-9,9,4.4,navy);bar(4,9,4.49,sand);bar(9,10.4,2.12,0xdce4dc);
       bar(-9.6,-9,4.06,0xc0dae7);
       group(0,0,0,0,()=>{
         box(0,0,4.4,3.9,.7,.16,cream);box(0,0,4.4,.8,3.9,.16,cream);
         box(-6,0,4.4,2.4,.7,.16,cream);
       },1,-.62);
     }else if(id==='pine'){
       post(0,0,0,2.5,19,wood,7);
       for(let i=0;i<3;i++)cone(0,0,6+i*8,13-i*2.2,.42,18,a===4?[0x22628d,0x4a95ad,0x99d5de][i]:[0x135f6e,0x22887a,0x5eb994][i],8);
     }else if(id==='bush'){
       const c=a===3?0xea6951:a===4?0x81c7d5:a===5?0xcd87d0:0x51bb85;
       for(let i=0;i<7;i++){
         const ang=i*2.4;
         ball(7*Math.sin(ang),4*Math.cos(ang),4+i%3*2,5.4+i%2,4.9,5.1,Volume.shade(c,(i-3)*.038),7,4);
       }
       for(let i=0;i<5;i++)ball(-7+3*i,5,7+i%3*2,1.13,1.1,1.3,i%2?red:brass,6,4);
     }else if(id==='leaf'){
       for(let j=-2;j<=2;j++){
         const x=j*5,y=1+Math.abs(j);
         rod([0,0,0],[x,y,11-Math.abs(j)*2],1,0x13776d);
         group(x,y,10-Math.abs(j)*2,.2*j,()=>{
           ball(0,0,0,3.6,2,6.69,j%2?0x9cd643:0x24ae77,7,4);
           rod([0,2,-5],[0,2,3],.28,0xc3e675);
         },1,-.23,-j*.38);
       }
     }else if(id==='tent'){
       for(const j of sides){
         const x=13*j;
         face([[x,11,0],[x,-10,0],[0,-10,20],[0,11,20]],j===1?sand:0xf7823c);
         face([[0,11,19.9],[x,11,0],[0,11,0]],j===1?0xe97235:0xffb13e);
         rod([x,11,0],[0,11,20],.51,brass);
         rod([x,-10,0],[0,-10,20],.61,brass);
       }
       face([[-7,11.2,0],[0,11.2,13],[7,11.2,0]],0x633948);
       rod([0,11,20],[0,-10,20],.6,cream);
       post(0,1,19, .51,8,wood);
       face([[0,1,27],[8,1,25],[0,1,22.8]],red);
     }else if(id==='chest'){
       box(0,0,0,26,15,12,wood,1.4);
       for(let j=0;j<7;j++)box(0,(j-3)*2.05,11.4,26,2.6,5.5-Math.abs(3-j)*1.3,j%2?amber:0xe68941,.32);
       for(const j of sides){
         box(j*10,0,0,2.2,15.5,15,brass,.48);
         for(let k=0;k<7;k++)box(j*10,2.05*(k-3),14,2.4,2.65,3.5-Math.abs(3-k)*1.08,brass,.53);
       }
       box(0,0,8.8,26.5,15.8,1.4,navy,.25);
     }else if(id==='key'){
       for(let j=0;j<12;j++){
         const a=j*tau/12,b=a+tau/12;
         rod([-6+4*Math.cos(a),4*Math.sin(a),0],[-6+4*Math.cos(b),4*Math.sin(b),0],1.35,brass,8);
       }
       bar(-2,11,1.15,sand);for(const x of [6,10])rod([x,0,0],[x,5,0],1.32,sand,7);
     }else if(id==='pier'){
       for(let i=0;i<10;i++)planks(i*3.4-15.3,0,0,3.15,16,i%2?0xe19c63:0xd5874a);
       for(const j of sides)for(const i of sides)post(i*15,j*7.2,-2,1.26,8,wood,7);
     }else if(id==='log'){
       bar(-12,12,3.6,0x703d34);bar(-12.3,12.3,3.12,0xd2935b);
       for(const s of sides)rod([10*s,0,0],[13*s,0,3],1.35,wood);
     }else if(id==='fire'){
       for(let i=0;i<9;i++)ball(6*Math.sin(i*.7),6*Math.cos(i*.7),.8,2.2,1.94,1.6,0x767496);
       for(const j of sides)rod([-5,4*j,2],[5,-4*j,2],1.25,wood);
       for(let j=0;j<4;j++)cone((j-1.5)*2,j%2,3,2.7,.26,4+j%3*2.7,j%2?sand:0xff6930,7);
     }
     return m;
   },4);
 }
 const pearl='#fff8df',cyan='#51e5cf',gold='#ffca50',ink='#20204a';
 function tools(c){
   const dot=(x,y,r,col,h=r)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,h,0,0,tau);c.fill()};
   const box=(x,y,w,h,r,col)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
   const line=(x,y,u,v,r,col)=>{c.strokeStyle=col;c.lineWidth=r;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()};
   const ring=(x,y,r,col,w=5,a=1,rot=-Math.PI/2)=>{c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.arc(x,y,r,rot,rot+tau*a);c.stroke()};
   const img=(id,x,y,w,h=w,a=0)=>Objetos.fit(c,object(id,a),x,y,w,h);
   const pet=(type,x,y,w,frame=0,rot=0)=>Objetos.fit(c,Bonecos.pet(pets[type],rot,frame),x,y,w,w);
   const star=(x,y,r,color)=>{c.beginPath();for(let k=0;k<10;k++){const a=k*tau/10-Math.PI/2,R=k%2?.51*r:r;c.lineTo(x+R*Math.cos(a),y+R*Math.sin(a))}c.closePath();c.fillStyle=color;c.fill()};
   const glow=(x,y,r,col)=>{const z=c.createRadialGradient(x,y,0,x,y,r);z.addColorStop(0,col);z.addColorStop(1,col.slice(0,7)+'00');dot(x,y,r,z)};
   const grad=(y,v,from,to)=>{const z=c.createLinearGradient(0,y,0,v);z.addColorStop(0,from);z.addColorStop(1,to);return z};
   const label=(s,x,y,size,color=pearl)=>{c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.font='900 '+size+'px "Baloo 2",sans-serif';c.fillText(s,x,y)};
   return {dot,box,line,ring,img,pet,star,glow,grad,label};
 }
 function landscape(c,level){
   const {dot,box,line,img,star,glow,grad}=tools(c);
   const top=['#454795','#2a3678','#482671','#173779','#312052'][level-1];
   const sky=['#fab2a5','#64b9ec','#f49893','#98dee4','#ad8dd7'][level-1];
   box(0,0,720,480,0,grad(0,190,top,sky));
   for(let j=0;j<63;j++)dot((j*71)%720,(j*109)%122,1+j%3*.65,'#fff8de94');
   glow(544,52,78,'#ffde9f92');dot(544,52,31,'#fff0b9');dot(555,42,5,'#ffde99');
   for(let j=0;j<6;j++){
     const x=560-j*138,y=62+Math.sin(j*2.2)*33;
     c.beginPath();c.moveTo(x-158,190);c.lineTo(x+8,y);c.lineTo(x+154,190);c.closePath();c.fillStyle=j%2?'#474277':'#505191';c.fill();
     c.beginPath();c.moveTo(x-156,190);c.lineTo(x+8,y);c.lineTo(x+33,190);c.fillStyle='#30376b88';c.fill();
   }
   for(let j=-1;j<28;j++)img('pine',j*30,118+19*Math.sin(j),56,112,level);
   dot(350,334,788,grad(95,440,level===4?'#9cd7df':'#539a8f',level===3?'#9a7463':'#32637b'),228);
   box(0,305,720,182,0,grad(305,462,level===4?'#7eb8ca':level===3?'#9a7463':'#408288','#13395e'));
   for(let x=0;x<720;x+=2){
     const y=390+29*Math.sin(1.5+x*.012)+13*Math.sin(x*.016);
     dot(x,y,20,'#1d456c',45);dot(x,y+5,15,'#2398bb',42);
   }
   for(let j=0;j<65;j++){
     const x=j*79%720,y=395+29*Math.sin(1.5+x*.012)+13*Math.sin(x*.016)+Math.sin(j*4.1)*30;
     line(x,y,x+4+j%10,y,2+j%3,'#89d8f066');
   }
   img('pier',level%2?158:550,370,182,112);
   img('log',level%2?573:138,364,105,56);
   for(let i=0;i<180;i++){
     const x=i*127%719,y=116+(i*191)%217;
     dot(x,y,2+i%6,i%2?'#173d6835':'#c4f69840',1+i%3);
     if(i%5===0)for(let k=-1;k<=1;k++)line(x,y,x+4*k,y-3-3*(1-Math.abs(k)),2.3,'#c1edb778');
   }
   for(let j=0;j<8;j++){
     const x=[0,72,292,434,651,714,8,711][j],y=[128,100,90,94,112,122,227,253][j];
     img('pine',x,y,130,171,level);
   }
   for(const [x,y] of [[6,270],[42,365],[666,365],[715,303],[340,356],[443,100],[21,142],[693,164]])img('bush',x,y,106,78,level);
   for(let j=0;j<18;j++){
     const x=(j*143)%687+12,y=192+(j*51)%161;
     for(let k=0;k<3;k++){dot(x+5*k,y-k%2*5,3.7,['#fdcb39','#ff8a88','#fbffe4'][j%3])}
   }
   for(let j=0;j<4;j++)img('leaf',j<2?j*56:720-(j-2)*56,460+12*(j%2),94,91);
 }
 function draw(c,g,cover=false){
   const {box,dot,star,glow,img,pet,ring,line,grad,label}=tools(c);
   const t=g.clock,d=cover?null:g.drag,k=cover?'seek':stage(g),level=g.level,goal=cover?g.queue[0]:spot(g);
   const idle=t-Math.max(g.change,g.touchTime),demo=!cover&&!d&&!g.won&&(t-g.help<3.4||idle>4.6);
   const u=((t-(t-g.help<3.4?g.help:g.change))%1.75)/1.75;
   const ease=clamp((u-.12)*(k==='seek'?1.8:1.44)),pulse=1+.05*Math.cos(5*t);
   function halo(x,y,r,col=gold){
     ring(x,y,r*pulse,'#24234799',10);ring(x,y,r*pulse,pearl,7);ring(x,y,r*pulse,col,4);
   }
   function arrow(x,y,X,Y,col=gold){
     const a=Math.atan2(Y-y,X-x);
     for(const [w,z] of [[15,ink],[8,col]]){
       line(x,y,X,Y,w,z);
       for(const s of [-1,1])line(X,Y,X-17*Math.cos(a+s*.78),Y-17*Math.sin(a+s*.78),w,z);
     }
   }
   function finger(x,y){
     c.save();c.translate(x,y);c.rotate(-.27);
     ring(0,0,20+7*Math.cos(9*t),'#fffcee9f',4);
     for(const [v,col]of [[4,ink],[0,pearl]]){
       box(-8-v,-6-v,16+2*v,48+v,8+v,col);
       box(-10-v,17-v,44+2*v,38+2*v,11+v,col);
       line(-21,25,-2,47,13+v*2,col);
       for(let j=1;j<3;j++)box(j*11-7-v,9+j*3-v,14+2*v,30,7+v,col)
     }
     line(11,22,11,29,2,'#c79e88');line(23,26,23,32,2,'#c79e88');
     c.restore();
   }
   function guide(a,b){
     if(!demo)return;
     c.save();c.setLineDash([2,14]);line(...a,...b,6,pearl);c.restore();
     finger(a[0]+(b[0]-a[0])*ease,a[1]+(b[1]-a[1])*ease);
   }
   function help(){
     if(cover||g.won)return;
     dot(...hintButton,32,ink);ring(...hintButton,30,'#b0cdf7',3);
     label('?',672,50,39);
   }
   function lantern(x,y,width,lit,rot=0){
     c.save();c.translate(x,y);c.rotate(rot);
     img('lamp',0,0,width,width,lit?1:0);c.restore()
   }
   function scene(){
     if(!g.backdrop){
       const layer=document.createElement('canvas');layer.width=1080;layer.height=720;
       const b=layer.getContext('2d');b.scale(1.5,1.5);landscape(b,g.level);g.backdrop=layer;
     }
     c.drawImage(g.backdrop,0,0,720,480);
   }
   function bugs(){
     if(level===4)for(let i=0;i<40;i++)dot(i*241%720+Math.sin(t+i)*11,(i*113+t*26)%465,2+i%3,'#d3fcff8f');
     for(let j=0;j<22;j++){
       const x=(j*191)%707+10*Math.sin(.61*t+j),y=128+(j*83)%255+7*Math.cos(t+j);
       c.globalAlpha=.54+.42*Math.sin(t*2+j);glow(x,y,13,'#fff87eae');dot(x,y,2.4,'#fffdae');
     }
     c.globalAlpha=1;
   }
   function cards(){
     const total=g.queue.length;
     const left=355-24*(total-1);
     box(left-32,11,total*48+16,57,27,'#1e1745bf');
     const fly=clamp((t-g.blip)/.58);
     for(let i=0;i<total;i++){
       const x=left+i*48;
       const arriving=g.last&&i===g.found.size-1&&fly<1&&!cover;
       star(x,40,20,i<g.found.size&&!arriving?gold:'#847da3');
       if(i===g.found.size)star(x,40,12,'#fff2bb');
       if(arriving){
         // Ligue o amigo resgatado à sua estrela no alto do quadro.
         const u=1-(1-fly)**2,px=g.last.x+(x-g.last.x)*u;
         const py=g.last.y+(40-g.last.y)*u-38*Math.sin(Math.PI*u);
         glow(px,py,44,'#ffda7ac5');
         star(px,py,25,pearl);star(px,py,21,gold);
       }
     }
   }
   if(k==='battery'||k==='switch'){
     box(0,0,720,480,0,grad(0,470,'#262051','#284566'));
     for(let i=0;i<9;i++){
       const y=-8+59*i;box(0,y,720,56,2,i%2?'#724b61':'#604260');
       for(let j=0;j<6;j++){const x=(i*202+103*j)%730;line(x,y+12+j*6,x+j*16,y+12+j*6,3,'#2f1b4c42')}
     }
     box(0,0,720,480,0,'#21144255');
     glow(380,115,396,'#f89c595f');
     const on=k==='switch'&&d&&d.x>380;
     if(on){glow(660,161,136,'#ffeb93fa');dot(641,163,25,'#fff9c489',85)}
     for(let j=0;j<2;j++){
       dot(40+j*634,263,15,'#412443');ring(40+j*634,263,12,'#ad7977',3);line(34+j*634,268,46+j*634,258,4,'#e6b49c')
     }
     dot(358,215,264,'#20132d77',46);
     lantern(369+(g.off+0.4>t?Math.sin(t*57)*4:0),158,538,on);
     const src=pos(g.order.indexOf(1));
     if(k==='battery'){
       c.save();c.setLineDash([11,8]);c.lineWidth=4;c.strokeStyle=gold;c.beginPath();c.roundRect(263,121,167,78,20);c.stroke();c.restore();
       label('−     +',347,164,39,'#ffe790');
       for(let i=0;i<3;i++){
         const [x,y]=pos(i),type=g.order[i];
         dot(x,y-1,78,'#271a40');dot(x,y-7,73,'#826480');dot(x,y-5,67,'#493554');
         if(d?.pick===i)continue;
         if(type===1){
           if(idle>1.55)halo(x,y-5,69);
           img('battery',x,y-5,118);
         }else if(type===0)Objetos.fit(c,Objetos.model('bola'),x,y-5,93,93);
         else img('key',x,y-5,97)
       }
       if(d){
         if(g.order[d.pick]===1)img('battery',d.x,d.y,151);
         else if(g.order[d.pick]===2)img('key',d.x,d.y,106);
         else Objetos.fit(c,Objetos.model('bola'),d.x,d.y,105,105);
       }
       if(demo)guide(src,slot);
       else if(!d)arrow(349,292+6*Math.cos(t*4),349,238);
     }else{
       img('battery',347,158,142,85);
       line(...knob,...finish,84,ink);line(...knob,...finish,60,'#af91ac');
       star(...finish,44,pearl);star(...finish,35,gold);
       const x=clamp(d?.x||230,230,492);
       if(d)line(230,322,x,322,49,cyan);
       dot(x,325,48,'#086f6d');dot(x,318,47,pearl);dot(x,317,38,'#15b8a3');ring(x,317,19,pearl,6,.77,-.85);
       line(x,294,x,315,7,pearl);
       if(!d){halo(230,321,52);arrow(313,322,397,322);guide(knob,finish)}
     }
     help();return
   }
   scene();
   if(k==='walk'||k==='won'){
     const {journey}=g;
     const happy=k==='won',at=happy?journey.length-1:g.index;
     const dest=journey.at(-1);
     box(0,0,720,480,0,happy?'#ff9a5320':'#1711487a');
     for(let j=1;j<journey.length;j++){
       line(...journey[j-1],...journey[j],43,'#34214a85');
       line(...journey[j-1],...journey[j],32,j<=at?'#f4bf64':'#c79880');
       c.save();c.setLineDash([2,14]);line(...journey[j-1],...journey[j],6,pearl);c.restore()
     }
     img('tent',...dest,180,162);glow(604,238,85,'#ffca5ab5');
     img('fire',572,280,74,74);
     if(!happy){
       // Cada novo trecho traz a fila de amigos para perto da estrela.
       const hop=clamp((t-(g.hop??-2))/.38),arrive=at===0?0:at-1+hop;
       g.queue.forEach((p,i)=>{
         const u=arrive-(i+1)*.49;
         const j=Math.max(0,Math.floor(u)),f=clamp(u-j),a=journey[j],b=journey[j+1]||a;
         const x=u<0?94-u*109:a[0]+(b[0]-a[0])*f;
         const y=u<0?353+Math.min(73,-u*136):a[1]+(b[1]-a[1])*f;
         dot(x,y+25,30,'#200f4759',8);
         pet(p.type,x,y-10*Math.abs(Math.sin(t*5+i)),65,Math.floor(4*t+i)%2);
       });
       const a=journey[at],b=journey[at+1];
       if(b){halo(...b,30,cyan);guide(a,b)}
       const [x,y]=d?[d.x,d.y]:a;
       if(d){star(...a,26,gold);line(...a,x,y,5,'#ffe999ca')}
       glow(x,y,79,'#ffe892bf');star(x,y,49,ink);star(x,y,43,pearl);star(x,y,36,gold);
     }else{
       glow(360,298,296,'#ffe696dd');
       g.queue.forEach((p,i)=>{
         const x=360+(i-(g.queue.length-1)/2)*108;
         dot(x,339,50,'#17375259',12);pet(p.type,x,282-16*Math.abs(Math.sin(t*5+i)),110,Math.floor(t*4)%2);
         star(x,194+9*Math.sin(t*3+i),22,gold)
       });
     }
     cards();bugs();help();return
   }
   if(k==='seek'){
     const ghost=demo?[357+(goal.x-357)*ease,405+(goal.y-405)*ease]:null;
     const [x,y]=cover?[goal.x,goal.y]:ghost||g.light,on=!!d||cover||demo;
     const origins=[360,440],dir=Math.atan2(y-440,x-360);
     const active=on&&dist(x,y,[goal.x,goal.y])<=65;
     const mismatch=d&&!active&&g.targets.some(p=>p!==goal&&dist(x,y,[p.x,p.y])<=65);
     for(const p of g.targets){
       const found=g.found.has(p.type),near=on&&dist(x,y,[p.x,p.y])<98;
       dot(p.x,p.y+42,52,'#15214466',17);
       img('bush',p.x,p.y+38,116,59,level);
       if(!found)pet(p.type,p.x,p.y+6-(near?16:0)+Math.sin(t*2.6+p.type)*2,near?98:83,Number(near),p.x>370?.19:-.19);
       if(!found)img('bush',p.x,p.y+40+(near?11:0),119,40,level);
     }
     if(on){
       // Um gradiente desloca a fronteira da luz sem repintar as malhas do terreno.
       const z=c.createRadialGradient(x,y,41,x,y,150);
       z.addColorStop(0,'#ffda6812');z.addColorStop(.25,'#ffe67611');z.addColorStop(.61,'#100f444d');z.addColorStop(1,'#0b103daf');
       box(0,0,720,480,0,z);
       const a=dir+Math.PI/2;
       c.beginPath();c.moveTo(...origins);c.lineTo(x+82*Math.cos(a),y+82*Math.sin(a));
       c.lineTo(x-82*Math.cos(a),y-82*Math.sin(a));c.closePath();
       const beam=c.createLinearGradient(...origins,x+1,y-1);beam.addColorStop(0,'#fffbd6ab');beam.addColorStop(.86,'#ffe68130');beam.addColorStop(1,'#fffbed00');
       c.fillStyle=beam;c.fill();
       ring(x,y,80,'#fffdb867',2.4);
     }else box(0,0,720,480,0,'#0a103ba0');
     for(const p of g.targets){
       if(g.found.has(p.type)){
         const hop=p===g.last?34*Math.sin(Math.PI*clamp((t-g.blip)*1.6)):0;
         glow(p.x,p.y-8,94,'#fff18473');pet(p.type,p.x,p.y-19-hop+Math.sin(t*2.6+p.type)*2,96,1,p.x>370?.19:-.19);
         star(p.x,p.y+42,20,gold);
       }else if(p===goal){
         if(active||mismatch||idle>2.6||cover||demo)ring(p.x,p.y,59*pulse,active?pearl:'#ffdd947b',4);
         if(active){
           const hold=demo?clamp((u-.68)*1.75/.4):clamp(g.progress/.4);
           ring(p.x,p.y,61,cyan,9,cover?.65:hold);
         }
         if(demo)guide([357,405],[p.x,p.y]);
       }
     }
     bugs();cards();
     box(10,9,116,103,24,'#35244e');box(14,9,108,98,22,pearl);pet(goal.type,68,58,92);
     // Mesmo quando o dedo cobre o animal, o retrato mostra quanto falta.
     if(d&&active){
       ring(68,58,48,ink,8);ring(68,58,48,cyan,6,clamp(g.progress/.4));
     }else if(mismatch){
       ring(68,58,46*pulse,gold,5);
     }
     const a=on?dir:-Math.PI*.53+Math.sin(t*1.8)*.26;
     const cx=360+22*Math.cos(a),cy=442+22*Math.sin(a);
     lantern(cx,cy,143,on,a);
     if(!on)arrow(352,363,352,326+6*Math.sin(t*3),pearl);
     help();return;
   }
   // Primeiro plano das quatro ações de resgate.
   box(0,0,720,480,0,'#180e44a5');glow(360,234,275,'#ffd294c2');
   cards();help();
   const tick=level>=4?1:0;
   if(k==='leaves'){
     const slide=clamp(Math.abs((d?.x||0)-(d?.ox||0))/139);
     dot(360,332,162,'#16134b65',42);pet(goal.type,360,230,223,tick);
     for(const j of [-1,1])img('leaf',360+j*(52+slide*121),266,243,205);
     if(!d){arrow(342,291,226,291);arrow(378,291,494,291);guide([344,229],[563,229])}
   }else if(k==='tent'){
     img('tent',360,213,361,306);
     const v=clamp(((d?.y||0)-(d?.oy||0))/155),y=160+v*160;
     if(v>.05){
       c.save();c.beginPath();c.moveTo(360,142);c.lineTo(360-109*v,338);c.lineTo(360+109*v,338);c.closePath();
       c.fillStyle='#45335a';c.fill();c.clip();pet(goal.type,360,254,144,1);c.restore();
       for(const j of [-1,1])line(360,142,360+j*109*v,338,7,'#ffd264');
     }
     c.save();c.setLineDash([4,10]);line(360,y,360,338,13,pearl);c.restore();
     box(344,y-18,32,37,7,ink);ring(360,y+23,20,ink,16);ring(360,y+23,20,'#ffe383',9);
     if(!d){halo(360,167,53);arrow(438,217,438,317);guide([360,170],[360,358])}
   }else if(k==='bridge'){
     const v=clamp(g.turn/(Math.PI*1.49));
     box(0,136,720,95,0,grad(136,231,'#2367a7','#40c4c4'));
     for(let i=0;i<18;i++)line((i*41)%720,153+i*41%68,(i*41)%720+18,153+i*41%68,3,'#a2f8f496');
     pet(goal.type,117,157,118,1,-.65);
     img('tent',628,139,130);
     for(const j of [-1,1]){
       c.save();c.translate(360+j*179,193);c.rotate(j*(1-v)*.52);
       img('pier',-88*j,0,204,89);c.restore();
     }
     c.save();c.translate(...wheel);c.rotate(g.turn);
     dot(0,0,98,ink);
     for(let i=0;i<8;i++){c.rotate(tau/8);line(0,0,0,93,13,'#ffad54');dot(0,93,10,'#ffdd91')}
     ring(0,0,69,'#c97536',17);ring(0,0,68,'#ffbd62',9);dot(0,0,26,gold);star(0,0,20,pearl);c.restore();
     ring(...wheel,106,cyan,8,Math.max(v,.02));arrow(459,258,480,304);arrow(272,391,252,347);
     if(demo)finger(wheel[0]+70*Math.cos(tau*u),wheel[1]+70*Math.sin(tau*u));
   }else if(k==='chest'){
     const unlock=d?clamp((145-dist(d.x,d.y,lock))/92):0;
     glow(461,208,126+unlock*48,'#ffde608a');
     pet(goal.type,461,156-unlock*22,141,tick);img('chest',464,265,287,219);
     if(unlock>0){
       for(let i=0;i<7;i++)star(458+Math.cos(i)*165,213+Math.sin(i)*102,19*unlock,gold);
     }
     box(430,265,60,63,14,gold);dot(460,287,12,ink);line(460,287,460,308,10,ink);halo(...lock,46);
     if(!d){dot(...key,74,'#fff7df');img('key',...key,117);arrow(246,326,344,310);guide(key,lock)}
     else img('key',d.x,d.y,128);
   }
 }

 function gesto(g){
   switch(stage(g)){
     case 'battery':return [pos(g.order.indexOf(1)),slot];
     case 'switch':return [knob,finish];
     case 'leaves':return [[360,237],[525,237]];
     case 'tent':return [[360,160],[360,306]];
     case 'bridge':return Guia47.arco(wheel[0],wheel[1],92,92,1);
     case 'chest':return [key,lock];
     case 'walk':return g.journey.slice(g.index);
     case 'seek':return Guia47.segurar([spot(g).x,spot(g).y],1100);
   }
   return null;
 }
 return {make,stage,step,act,prompt,draw,trails,pets,gesto};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Bosque44;
