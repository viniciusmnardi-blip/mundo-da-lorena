/* Fachadas com volumes reais, soleira no eixo do mapa e folhas articuladas. */
const VilaPoly=(()=>{
 const {mesh,get,put,shade,shadow,pi,tau}=Volume;
 const ivory=0xffeed1,gold=0xffb840,wood=0x9b5140,dark=0x57354b,glass=0x65c3d7,berry=0xab3158;
 const styles={
  castelo:[0xd84178,0xffcbac,0x99315d],boutique:[0xe05a93,0xffe1d7,0x864578],
  moveis:[0x37869c,0xffd18f,0x924c34],doceria:[0xcb566f,0xffddb0,0xbe3955],
  floricultura:[0x659b73,0xffedce,0xe47c96],escola:[0x3b779c,0xffce74,0xae4538],
  casinha:[0x9366bf,0xffdfa2,0x357d8e],galinheiro:[0xb74641,0xf2b067,0x814141],
  pomar:[0xe55a4b,0xffda9e,0x779541],bombons:[0x8a4b43,0xffcfb9,0xcd507d],
  estufa:[0x459e8d,0xc4eed9,0x377d72],sucos:[0xf88339,0xffe98b,0x33988b],
  gelato:[0x6899d2,0xffc4cf,0xad528d],venda:[0x9472b6,0xffdd9e,0x578399],
  cogumelo:[0xcc4156,0xffe8c8,0x78994e],arvore:[0x568441,0xe7a566,0x477c58],
  conservatorio:[0x7353a0,0xfac8e1,0xc84c81]
 };
 function blossoms(m,x,y,z,w,seed=0){
   m.box(x,y,z,w,3.5,2.7,0xb45d47,.5);m.box(x,y,z+2.1,w+.8,4,1,ivory,.25);
   for(let i=0;i<w/2;i++){
     const a=x-w/2+1+2*i,b=z+3.3+.55*Math.sin(i*4+seed);
     m.ball(a,y,b,2,1.9,1.6,i%2?0x429058:0x77af51,6,3);
     m.ball(a,y+1,b+1.3,1.15,1.2,1.1,[0xff7c9e,0xffcc51,0xfff2dd,0xe84275][(i+seed)%4],6,3);
   }
 }
 function roof(m,w,d,z,h,col,y){
   const ring=(u,zz)=>{
     const a=w*.5-u*Math.min(w*.44,d*.44),b=d*.5*(1-u*.97);
     return [[a,-b],[a,b],[-a,b],[-a,-b]].map(([x,t])=>[x,y+t,zz]);
   };
   m.box(0,y,z-2,w,d,2.4,shade(col,-.48),.65);
   m.box(0,y,z-1,w+.35,d+.35,1.8,ivory,.4);
   for(let i=0;i<5;i++){
     const f=i/5,end=(i+1)/5;
     m.loft([ring(f-.015,z+h*f),ring(f-.015,z+h*f+1.45),ring(end,z+h*end+.7)],shade(col,.03*i));
   }
   // Telhas em fiadas desencontradas. As cumeeiras seguem o eixo da rua.
   if(w>=38)for(let i=0;i<5;i++){
     const f=i/5-.015,end=(i+1)/5;
     const [a,b]=ring(f,0)[0],[u,v]=ring(end,0)[0];
     const pitch=w>85?7.6:6.1;
     const yy=step=>2*y-b+(b-v)*step+.13,zz=step=>z+h*i/5+1.44+(h/5-.75)*step+.13;
     for(let j=-Math.ceil(a/pitch);j<=Math.ceil(a/pitch);j++){
       const x=(j+(i%2)*.5)*pitch;
       if(Math.abs(x)>u-.3)continue;
       m.face([[x-.15,yy(.04),zz(.04)],[x+.13,yy(.04),zz(.04)],[x+.13,yy(.97),zz(.97)],[x-.15,yy(.97),zz(.97)]],shade(col,-.16));
       if(x+pitch<a-.8)m.face([[x+.25,yy(.02),zz(.02)],[x+pitch-.2,yy(.02),zz(.02)],[x+pitch-.75,yy(.15),zz(.15)],[x+.54,yy(.15),zz(.15)]],shade(col,.27+i*.04));
     }
   }
   const r=ring(1,z+h+1);m.rod(r[0],r[3],1.6,shade(col,-.13),8);
   for(const i of [1,2])m.rod(ring(0,z+1.45)[i],r[i],.94,shade(col,.25));
 }
 function pane(m,x,y,z,w,h,night,flowers){
   const glow=night?0xffc25c:glass;
   m.arch(x,y,z,w+2.5,h+1.8,1.4,shade(wood,-.24));
   m.arch(x,y+.45,z+.3,w+1.55,h+1.1,1,ivory);
   m.arch(x,y+.61,z+1,w-1,h-1.3,.4,glow);
   m.box(x,y+.9,z+1,.7,.7,h-1.25,ivory);
   m.box(x,y+.9,z+h*.58,w-.6,.7,.85,ivory);
   m.box(x,y+.4,z,w+3.1,3,1.3,ivory,.4);
   if(flowers)blossoms(m,x,y+1.4,z-2,w+1);
 }
 function tower(m,x,y,z,r,h,roofColor,night,flag){
   const cyl=(a,b,k,c)=>m.post(x,y,z+a,b,k,c,12);
   cyl(0,r,h,0xffcfb4);cyl(0,r+1,6,0xd88a7b);cyl(5,r+.9,1.8,ivory);
   for(const a of [h*.41,h-7,h-2])cyl(a,r+1,1.7,ivory);
   for(const side of [-1,0,1])m.group(x,y,z,side*pi/3,()=>pane(m,0,r*.98,h*.51,r*.51,h*.29,night));
   m.cone(x,y,z+h-2,r+1,r+3,4,ivory,12);
   cyl(h+1,r+3,1.4,gold);
   for(let i=0;i<4;i++)m.cone(x,y,z+h+2+i*r*.6,(r+4)*(1-i/4),(r+3)*(1-(i+1)/4),r*.65,shade(roofColor,i*.045),12);
   const tip=z+h+2+r*2.46;
   m.ball(x,y,tip,1.85,1.85,2.4,gold);
   if(flag){
     m.post(x,y,tip,.55,12,gold);
     m.face([[x,y,tip+11],[x+11,y-2,tip+9],[x,y,tip+4]],berry);
     m.face([[x+11,y-2,tip+9],[x+8,y+1,tip+5],[x,y,tip+4]],0xff7092);
   }
 }
 function entry(m,castle,col){
   const w=castle?24:15,h=castle?32:23;
   m.arch(0,1,1,w+7,h+5,4,shade(col,-.43));
   m.arch(0,1.7,1,w+5,h+4,3,ivory);
   m.arch(0,2,1,w+2,h+2,2,gold);
   m.arch(0,2.15,1,w,h+1,1,0x512d46);
   for(let i=0;i<3;i++){
     const d=castle?6:3;
     m.box(0,d+3-i*1.4,i*.62,w+10-2*i,8-1.2*i,.85,i%2?0xe0a57d:ivory,.22);
   }
   for(const a of [-1,1]){
     const x=a*(w*.5+3);
     m.post(x,2,1,1.5,h*.68,ivory);
     m.post(x,2,h*.68,2,1.5,gold);
     m.box(x,2,1,4,4,3,0xd79771,.4);
   }
   m.ball(0,3,h+3,2.4,1.6,2.8,gold);
 }
 function crest(m,id,y,z,col){
   const sign=0xffefcb;
   m.rod([0,y-3,z],[0,y+1,z],8.5,shade(col,-.3),14);
   m.rod([0,y+1,z],[0,y+1.8,z],7.2,sign,14);
   y+=2.15;
   if(id==='escola'){
     for(let i=0;i<12;i++)m.ball(5.5*Math.cos(i*pi/6),y,z+5.5*Math.sin(i*pi/6),.46,.46,.46,wood,5,3);
     m.rod([0,y,z],[0,y,z+4],.55,dark);m.rod([0,y,z],[3,y,z-1],.55,dark);
   }else if(['pomar','sucos','floricultura','estufa','doceria','bombons'].includes(id)){
     const fruit=['pomar','sucos'].includes(id),cake=['doceria','bombons'].includes(id);
     if(fruit){m.ball(0,y,z-1,4,2.5,4,id==='sucos'?0xff8531:0xd93646);m.rod([0,y,z+2],[1,y,z+5],.6,wood);m.ball(2.9,y,z+4,2.4,1,1.4,0x4e9f61)}
     else if(cake){m.cone(0,y,z-4,2.7,4.1,4,col);m.ball(0,y,z,4,2.4,3,0xff8caf);m.ball(0,y,z+3,1.45,1.45,1.45,0xca204e)}
     else{for(let i=0;i<5;i++)m.ball(3.1*Math.cos(i*tau/5),y,z+3.1*Math.sin(i*tau/5),2,1.4,2,0xfc679b);m.ball(0,y+.6,z,2,1.7,2,gold)}
   }else if(id==='boutique'){
     m.cone(0,y,z-5,5,2,7,0xe95185,10,.41);m.box(0,y,z,5,2,5,0xe95185);m.box(0,y+1,z,5,.7,1.4,gold);
   }else if(id==='moveis'){
     m.box(0,y,z,9,3,5,0x578799,.6);m.box(0,y+1,z-2,10,4,3,0x699db2,.6);
     for(const a of [-1,1])m.box(a*4,y,z-5,1.5,2,6,wood);
   }else if(id==='galinheiro'){
     m.ball(0,y,z,3.9,2.4,5,ivory);m.cone(0,y+.43,z-3,.4,2,3,gold);
     for(const a of [-1,1])m.ball(a*1.6,y+2,z+1,.64,.63,.72,dark);
   }else if(id==='casinha'){
     for(let i=0;i<4;i++)m.ball(Math.cos(i*pi/2)*3,y,Math.sin(i*pi/2)*3+z,2.25,2,2.25,[0xe4515c,gold,glass,0x8e5ed2][i]);
   }else if(id==='conservatorio'){
     for(const x of [-2.5,2.5]){m.ball(x-1,y,z-3,1.8,1,1.5,dark);m.box(x,y,z-3,.9,1,7,dark)}
     m.box(0,y,z+2,6,1,1.7,dark);
   }else if(id==='gelato'){
     m.cone(0,y,z-6,.2,3,6,0xd78536);m.ball(0,y,z+2,3.7,2.5,3.7,0xed6296);
   }else{
     for(let a=-1;a<=1;a++)m.cone(a*3,y,z-2,2,.3,a?5:7,gold,6);
     m.box(0,y,z-3.6,9,2,2.6,gold,.5);
   }
 }
 function palace(m,night){
   const roofCol=0xcc3668;
   m.box(0,-32,0,133,61,46,0xffc5af,3);
   roof(m,139,66,46,23,roofCol,-32);
   for(const a of [-1,1]){
     tower(m,a*48,-48,0,13,65,0x98508b,night,true);
     tower(m,a*65,-13,0,15,51,roofCol,night,false);
     for(let i=0;i<2;i++)pane(m,a*(27+i*15),-.2,11,9,23,night,true);
     for(const h of [3,37,43])m.box(a*34,-.1,h,42,4.2,2.4,ivory,.66);
     for(let i=0;i<5;i++)m.box(a*(18+i*7),-.1,44,4,5,4,ivory,.45);
     m.box(a*18,.85,18,5,2,16,berry,.4);
     m.box(a*18,2,32,5.1,.6,1,gold);
     m.ball(a*18,2,26,1.26,.7,1.7,gold);
     m.post(a*43,-19,55,2.8,4.8,ivory);
     m.cone(a*43,-19,59,4,.3,5,0x924181,8);
   }
   tower(m,0,-39,0,17,78,roofCol,night,true);
   m.box(0,-8,0,42,23,49,0xffd8b5,1.5);
   roof(m,47,28,49,21,0xc6385a,-8);
   for(const a of [-1,1])tower(m,a*19,-4,0,5,45,0x944489,night);
   m.group(0,3,0,0,()=>entry(m,true,berry));
   crest(m,'castelo',5,46,berry);
 }
 function cottage(m,id,night,tint){
   const [roofCol,paint,trim]=styles[id],wall=tint||paint;
   const barn=id==='galinheiro',mush=id==='cogumelo',tree=id==='arvore',small=barn||id==='casinha';
   const w=small?49:62,d=small?36:51,h=small?29:34;
   const box=m.box;
   box(0,-d/2,0,w,d,h,wall,1.9);
   for(const z of [0,4,h-3])box(0,-d/2,z,w+1.8,d+1.8,z===0?4:1.6,z===0?0xcb8874:ivory,.55);
   for(const a of [-1,1]){
     box(a*(w/2-1),-.2,2,3.5,3,h-2,ivory,.35);
     pane(m,a*w*.311,.78,11,small?8:10,15,night,true);
     if(!small)m.group(a*w/2,-d/2,0,-a*pi/2,()=>{
       for(const j of [-11,11])pane(m,j,1,10,8,15,night);
     });
   }
   if(mush){
     m.cone(0,-23,32,41,34,14,roofCol,14,.91);
     m.cone(0,-23,46,34,24,10,0xe5455b,14,.91);
     m.cone(0,-23,56,24,10,6,0xf55964,14,.91);
     for(let i=0;i<8;i++){const a=i*tau/8;m.ball(25*Math.cos(a),-23+23*Math.sin(a),55,4.5,4.4,2.4,ivory)}
   }else{
     roof(m,w+6,d+6,h,small?16:22,roofCol,-d/2);
     if(!barn){
       box(-w*.29,-d*.65,h+8,7,8,16,0xb96856,.6);
       box(-w*.29,-d*.65,h+23,9,10,3,ivory,.5);
     }
     if(tree)for(const [x,y,z] of [[-17,-28,54],[11,-23,59],[19,-14,48]])m.ball(x,y,z,20,16,15,0x79ab4d,9,5);
     box(0,-7,h-2,17,14,10,paint,.55);
     roof(m,20,17,h+8,7,trim,-7);
   }
   if(!small&&!mush)for(const a of [-1,1])for(let j=-2;j<=2;j++){
     const x=a*19+j*3.8;
     m.group(x,0,29,0,()=>box(0,3.1,-1,3.84,8,1.35,j%2?ivory:trim,.3),1,-.35);
     box(x,6.8,24.5,3.84,1.6,2.8,j%2?ivory:trim,.65);
   }
   if(barn)for(const a of [-1,1])m.rod([a*13,1,3],[a*22,1,27],1,wood);
   entry(m,false,trim);
   // Placa em relevo à frente do beiral, com dois lampiões de cobre.
   crest(m,id,5,h+5,trim);
   for(const a of [-1,1]){
     const u=a*(small?10.6:12.3);
     m.box(u,2.9,16,1,3,3.6,wood,.2);
     m.post(u,4,12,1.55,4.6,night?0xffcb59:0xffedac,6);
     m.cone(u,4,16.5,2,.31,1.8,shade(trim,-.28),6);
     m.post(u,4,11.65,1.8,.68,shade(trim,-.22),6);
   }
 }
 function parts(id,step){
   const palace=id==='castelo',m=mesh(),col=styles[id][2];
   const w=palace?24:15,h=palace?32:23,y=palace?5.35:2.35;
   const k=step/10,angle=(k*k*(3-2*k))*1.4;
   for(const a of [-1,1]){
     const W=w/2;
     m.group(a*W,y,0,-a*angle,()=>{
       const x=-a*W/2;
       m.box(x,0,1.6,W,.95,h-W,wood,.4);
       m.box(x,.52,2.5,W-1.1,.65,h-W-1.6,shade(col,.08),.25);
       for(const z of [4,h-W-1])m.box(x,.96,z,W-.8,.45,1,gold,.16);
       m.ball(-a*(W-1.6),1.45,h*.31,.91,.8,.91,gold);
     });
     if(palace){
       for(const off of [27,42]){
         const x=a*off;
         m.group(x+a*4.9,.63,0,-a*(angle*.68),()=>{
           m.box(a*1.6,0,14,3.3,.81,15,berry,.39);
           for(const z of [16,20,24])m.box(a*1.6,.56,z,3.2,.39,.7,gold);
         });
       }
       continue;
     }
     const small=id==='galinheiro'||id==='casinha',rx=(small?49:62)*.311;
     for(const side of [-1,1]){
       const X=a*rx+side*(small?4.3:5.5);
       m.group(X,2.5,0,-side*(angle*.72),()=>{
         m.box(side*1.9,0,13,3.8,1,11,col,.32);
         for(const z of [14,17,20,23])m.box(side*1.9,.55,z,3.55,.65,.58,shade(col,.27));
       });
     }
   }
   return m;
 }
 function frame(id,night=false,tint){
   return get('casa'+id+night+tint,()=>{
     const m=mesh();
     if(id==='castelo')palace(m,night);else cottage(m,id,night,tint);
     return m;
   },id==='castelo'?4:4.5);
 }
 function draw(c,b,t,p,night,tint){
   const [x,y]=b.door,cx=x*16+8,base=y*16,castle=b.id==='castelo';
   const d=Math.hypot(p.fx-x-.5,p.fy-y-.5);
   const dt=Math.max(0,Math.min(.16,t-(b.polyTime??t-.05)));b.polyTime=t;
   const to=d<1.5?1:0;
   b.swing=to?Math.min(1,(b.swing||0)+dt*2.9):Math.max(0,(b.swing||0)-dt*2.2);
   const step=Math.round(b.swing*10);
   const im=frame(b.id,night,b.id==='casinha'?tint:null);
   c.save();
   if(p.fy<y&&p.fy>y-im.h/16-1&&Math.abs(p.fx-x-.5)<im.w/32+.15)c.globalAlpha=.36;
   shadow(c,cx+3,base-4,im.w*.50,9,.24);
   put(c,im,cx,base);
   put(c,get('eixo'+b.id+step,()=>parts(b.id,step),4),cx,base);
   const s=castle?12:7.5;
   // Luz de dentro da casa sobre a soleira.
   if(step&&night){c.fillStyle='rgba(255,218,112,'+step*.027+')';c.beginPath();c.ellipse(cx,base+3,s*1.2,4,0,0,tau);c.fill()}
   c.restore();
 }
 return {styles,blossoms,frame,draw,parts};
})();
