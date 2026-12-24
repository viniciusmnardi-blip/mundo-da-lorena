/* Fachadas com volumes reais, soleira no eixo do mapa e folhas articuladas. */
const VilaPoly=(()=>{
 const {mesh,get,put,shade,shadow,pi,tau}=Volume;
 const ivory=0xffeed1,gold=0xffb840,wood=0x9b5140,dark=0x57354b,glass=0x65c3d7,berry=0xab3158;
 const styles={
  hortela:[0x228f81,0xffe9ab,0xcf6455],canela:[0xc5563a,0xffdda7,0x348c99],
  melodia:[0x6659bd,0xffd4e0,0x445e90],cometa:[0x2986c0,0xc2ebea,0xe2693e],
  cedro:[0x4b8451,0xffca88,0x7a4a41],amora:[0xbb4073,0xffd7bc,0x725892],
  castelo:[0xdd3164,0xffcbac,0x99315d],boutique:[0xe04778,0xffe1d7,0x864578],
  moveis:[0x2375a7,0xffd18f,0x924c34],doceria:[0xd44345,0xffddb0,0xbe3955],
  autos:[0x227c95,0xfff1d7,0xde5868],floricultura:[0x189c84,0xffedce,0xe47c96],escola:[0x3b779c,0xffce74,0xae4538],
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
   if(m.snow)col=0xe4f7ff;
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
 function entry(m,castle,col){
   const w=castle?24:15,h=castle?32:23;
   m.arch(0,1,1,w+7,h+5,4,shade(col,-.43));
   m.arch(0,1.7,1,w+5,h+4,3,ivory);
   m.arch(0,2,1,w+2,h+2,2,gold);
   m.arch(0,2.15,1,w,h+1,1,0x512d46);
   // A pedra da entrada é desenhada na própria calçada.
   m.box(0,1.95,0,w+3,3,1.55,ivory,.37);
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
   if(id==='autos'){
     m.box(0,y,z-2,10,2,3,col,.6);m.box(0,y,z+.6,6.5,2,3,0x4484a9,.6);
     for(const x of [-3,3])m.rod([x,y,z-2.3],[x,y+2,z-2.3],1.6,wood,9);
   }else if(id==='torre'){
     for(let i=0;i<12;i++)m.ball(5.5*Math.cos(i*pi/6),y,z+5.5*Math.sin(i*pi/6),.46,.46,.46,wood,5,3);
   }else if(id==='bombons'){
     for(let i=0;i<14;i++){
       const x=3.55*Math.cos(i*pi/7),h=3.55*Math.sin(i*pi/7);
       m.ball(x,y,z+h,2,1.7,2,0xd88c44);m.ball(x,y+1.1,z+h+.4,1.9,.96,1.9,0xfc6baa);
       if(i%2)m.ball(x,y+2,z+h,.46,.4,.4,ivory);
     }
   }else if(['pomar','sucos','floricultura','estufa','doceria'].includes(id)){
     const fruit=['pomar','sucos'].includes(id),cake=['doceria','bombons'].includes(id);
     if(fruit){m.ball(0,y,z-1,4,2.5,4,id==='sucos'?0xff8531:0xd93646);m.rod([0,y,z+2],[1,y,z+5],.6,wood);m.ball(2.9,y,z+4,2.4,1,1.4,0x4e9f61)}
     else if(cake){m.cone(0,y,z-4,2.7,4.1,4,col);m.ball(0,y,z,4,2.4,3,0xff8caf);m.ball(0,y,z+3,1.45,1.45,1.45,0xca204e)}
     else{for(let i=0;i<5;i++)m.ball(3.1*Math.cos(i*tau/5),y,z+3.1*Math.sin(i*tau/5),2,1.4,2,0xfc679b);m.ball(0,y+.6,z,2,1.7,2,gold)}
   }else if(id==='cogumelo'){
     m.post(0,y,z-4,2.5,5,0xd39769,9);m.ball(0,y,z+1,5.26,2.3,3.21,0xe14862);
     for(const a of [-1,1])m.ball(a*2,y+2,z+2,.91,.76,.89,ivory);
   }else if(id==='boutique'){
     m.cone(0,y,z-5,5,2,7,0xe95185,10,.41);m.box(0,y,z,5,2,5,0xe95185);m.box(0,y+1,z,5,.7,1.4,gold);
   }else if(id==='moveis'){
     m.box(0,y,z,9,3,5,0x578799,.6);m.box(0,y+1,z-2,10,4,3,0x699db2,.6);
     for(const a of [-1,1])m.box(a*4,y,z-5,1.5,2,6,wood);
   }else if(id==='galinheiro'){
     m.ball(0,y,z,3.9,2.4,5,ivory);m.cone(0,y+.43,z-3,.4,2,3,gold);
     for(const a of [-1,1])m.ball(a*1.6,y+2,z+1,.64,.63,.72,dark);
   }else if(id==='casinha'){
     m.post(0,y,z-4,3,8,0xdd4781,12);
     for(let a of [-4,4])m.post(0,y,z+a,4,.94,wood);
     m.rod([2,y+2,z-4],[5,y+2,z+4],.45,dark);
   }else if(id==='conservatorio'){
     for(const x of [-2.5,2.5]){m.ball(x-1,y,z-3,1.8,1,1.5,dark);m.box(x,y,z-3,.9,1,7,dark)}
     m.box(0,y,z+2,6,1,1.7,dark);
   }else if(id==='gelato'){
     m.box(0,y,z-5,6,3,8,0x77cce4,.9);m.box(0,y,z+3,3.4,2,2,0xec6399,.32);m.ball(0,y+1.44,z-1,1.9,.54,1.87,ivory);
   }else{
     for(let a=-1;a<=1;a++)m.cone(a*3,y,z-2,2,.3,a?5:7,gold,6);
     m.box(0,y,z-3.6,9,2,2.6,gold,.5);
   }
 }
 // Torres facetadas, telhas sobrepostas e cornijas em relevo.
 function spire(m,x,y,r,h,k,lit,flag,clock=false){
   if(m.snow)k=0xe4f7ff;
   const post=(z,w,d,col)=>m.post(x,y,z,w,d,col,16);
   post(0,r,h,0xffdeb7);
   for(const a of [-1,1])m.group(x,y,0,a*pi*.5,()=>{
     for(const f of [14,24,...(h>56?[48]:[])])pane(m,0,r-.35,f,r*.37,8,lit);
   });
   for(let i=0;i<12;i++){
     const a=tau*i/12;
     m.group(x+r*Math.sin(a),y+r*Math.cos(a),h-4,-a,()=>{
       m.box(0,0,0,2.7,2.7,3.65,ivory,.42);
     });
   }
   post(.2,r+.9,5,0xd58877);post(4.8,r+1,1.52,ivory);
   for(const z of [9,h-6,h-3])post(z,r+.79,1.24,z===h-6?gold:ivory);
   if(!clock)for(const a of [-1,0,1])m.group(x,y,0,a*pi*.263,()=>{
     pane(m,0,r-.26,12,r*.48,Math.min(18,h*.42),lit);
     if(h>55)pane(m,0,r-.26,h-23,r*.44,12,lit);
   });
   post(h-1,r+1.67,2.2,ivory);
   post(h+1,r+1.79,1.4,shade(k,-.43));
   const R=r+3.23,levels=[1,.76,.53,.34,.2,.045];
   for(let i=0;i<5;i++){
     const a=levels[i],b=levels[i+1],z=h+2+i*r*.46;
     m.cone(x,y,z,R*a+.42,R*b,r*.47,shade(k,i*.035),16);
     post(z,R*a+.54,.63,i===2?gold:shade(k,-.1));
   }
   const z=h+2.31*r+1.65;
   post(z-2,.7,5.2,gold);m.ball(x,y,z+.6,2.1,2.1,2.1,gold);
   if(flag){
     post(z+2,.58,13,gold);
     if(clock)return; // Bandeira do mastro central desenhada ao vento.
     m.face([[x,y,z+14],[x+9,y-1,z+13],[x+9,y-1,z+6],[x,y,z+7]],berry);
     m.face([[x+9,y-1,z+13],[x+16,y+1,z+14],[x+12,y,z+9],[x+16,y,z+6],[x+9,y-1,z+6]],0xf05381);
     m.ball(x+4,y+.12,z+10.25,1.62,.44,1.62,ivory);
   }
 }
 function palace(m,night){
   const pink=0xd52052,slate=0x504691;
   // Bloco recuado, duas alas e um vestíbulo à frente.
   m.box(0,-39,0,132,49,53,0xffc2ab,2.4);
   roof(m,138,51,53,19,slate,-39);
   for(const a of [-1,1]){
     spire(m,a*48,-48,12,72,slate,night,true);
     m.group(a*40,-2,0,0,()=>{
       m.box(0,-18,0,48,36,41,0xffc3a9,1.4);
       roof(m,50,41,41,15,pink,-18);
       m.box(0,0,.4,49,3.5,6,0xd17a71,.6);
       for(const z of [6,34,39])m.box(0,0,z,48,4,2,ivory,.6);
       for(const j of [-12,2,14]){
         m.post(j,1,7,1.13,27,ivory);m.post(j,1,31,1.62,2.34,gold);
       }
     });
     for(const dx of [27,42])pane(m,a*dx,-.21,12,9.2,19,night,true);
     spire(m,a*66,-14,14.35,48,pink,night,false);
     m.group(a*17,2,0,0,()=>{
       m.box(0,0,0,5,5,45,ivory,1);
       for(const h of [2,8,33,42])m.box(0,0,h,6.8,6.8,2,gold,.53);
       m.cone(0,0,44,4.7,.46,11,slate,8);m.ball(0,0,55,1.63,1.63,1.63,gold);
     });
     m.box(a*51,1,16,5.5,2,19,berry,.4);
     m.cone(a*51,1,12,.3,4.13,5,gold,4,.39);
     m.ball(a*51,2.14,27,1.5,.64,2.07,gold);
   }
   spire(m,0,-29,19,84,pink,night,true,true);
   for(const side of [-1,1])pane(m,side*11,-12.3,58,5.4,15,night);
   crest(m,'torre',-8.7,68,0x8e394f);
   m.box(0,-9,0,32,24,43,0xffdebc,1.75);
   m.box(0,2,39,35,5,4,ivory,.76);
   roof(m,37,28,43,15,0x9a375d,-9);
   m.group(0,3,0,0,()=>entry(m,true,berry));
   crest(m,'castelo',6,43,berry);
 }
 function dormer(m,x,y,z,col,w,night){
   m.group(x,y,z,0,()=>{
     m.box(0,0,0,w,10,9,ivory,1);
     m.face([[-w/2,5,9],[w/2,5,9],[0,5,15]],ivory);
     for(const s of [-1,1]){
       m.face([[0,-6,16],[s*(w/2+1),-6,8],[s*(w/2+1),6,8],[0,6,16]],col);
       m.rod([0,6,16],[s*(w/2+1),6,8],1,shade(col,-.24));
     }
     pane(m,0,5.5,1.6,w*.44,7.4,night,false);
   });
 }
 // Oitão, testeira e telhado em duas águas. No celeiro, a quebra na
 // inclinação dá espaço para o mezanino de feno e para o alçapão alto.
 function gable(m,w,d,h,paint,top,barn){
   if(m.snow)top=0xe4f7ff;
   const r=w*.5,peak=h+(barn?28:22);
   for(const s of [-1,1]){
     const path=[[0,peak],...(barn?[[s*r*.7,h+18]]:[]),[s*(r+3),h]];
     for(let i=1;i<path.length;i++){
       const [x,z]=path[i-1],[u,v]=path[i];
       m.face([[x,0,z],[u,0,v],[u,0,h],[x,0,h]],paint);
       m.face([[x,-d-3,z],[x,4,z],[u,4,v],[u,-d-3,v]],i===1?top:shade(top,-.135));
       for(const j of [4,-d-3])m.rod([x,j,z],[u,j,v],1.26,ivory,7);
       for(let y=1;y>-d;y-=8)m.rod([x,y,z],[u,y,v],.36,shade(top,.12),6);
     }
     m.box(s*(r+2),-d/2,h-1.5,2.33,d+7,2.3,ivory,.32);
   }
   m.rod([0,4,peak],[0,-d-3,peak],1.42,shade(top,.25),7);
   m.box(0,1,h-1.6,w+3,2,2,ivory);
 }
 function granary(m,night){
   const red=0xd63b30,navy=0x156cce,steel=0x567694;
   m.box(0,-26,0,62,52,35,red,.7);
   for(let i=-30;i<=30;i+=3)m.box(i,.14,1,.52,.58,34,0xb22326);
   for(const s of [-1,1]){
     m.box(s*30.6,-26,0,2,53,3,ivory);
     m.box(s*30,.4,0,2.6,2,35,ivory);
     m.box(s*12,.8,1,2,2,27,ivory);
     pane(m,s*21,.8,11,9,12,night);
     m.group(31*s,-26,0,-s*pi*.5,()=>{
       for(let j=-24;j<=24;j+=4)m.box(j,0,2,.58,.74,33,0xaf2626);
       for(const j of [-16,0,16])pane(m,j,1,13,9,10,night);
     });
   }
   m.box(0,1.2,26,28,2,2,ivory);m.box(0,1,0,21.8,1.85,26,0x522939);
   m.box(0,1,39,14,1,13,ivory);m.box(0,1.6,40,12,1,11,0x932b28);
   for(const a of [-1,1])m.rod([-a*6,2.5,40],[a*6,2.5,51],.8,ivory);
   gable(m,62,52,35,red,navy,true);
   m.box(0,-33,59,12,12,12,ivory,.5);
   for(let i=0;i<3;i++){
     m.box(0,-27,64+i*2,9,1,1,steel);m.box(6,-33,64+i*2,1,9,1,steel);
   }
   m.cone(0,-33,71,11,1,7,navy,4,1,pi/4);
   m.post(0,-33,77,.61,8,steel);m.rod([-5,-33,83],[5,-33,83],.62,steel);m.ball(4,-33,83,2,1,1.6,gold);
   // Silo canelado e escada de acesso.
   const x=46,y=-39;
   m.post(x,y,0,13,49,0xb82e26,16);
   for(const z of [0,12,24,36,48])m.post(x,y,z,13.64,1.65,ivory,16);
   m.cone(x,y,49,14.34,11,7,steel,16);
   m.cone(x,y,56,11,5,4,0x96b4ce,16);m.post(x,y,60,5,.98,steel);
   for(const a of [-2,2])m.post(x+a,y+13.65,1,.47,50,steel,6);
   for(let h=3;h<50;h+=4)m.box(x,y+14,h,4.7,1,.57,ivory);
   for(let i=0;i<3;i++){
     const u=(i===2?25:20+10*i);
     m.box(u,5,i===2?6:0,10,8,6,0xecad24,1.04);
     for(const a of [-2,2])m.box(u+a,5,i===2?6:0,.72,8.5,6.26,0xa96523);
   }
 }

 function cottage(m,id,night,tint){
   const [tile,paint,trim]=styles[id],wall=tint||paint;
   const house=Bairro.homes.find(h=>h.id===id);
   const barn=id==='galinheiro',mush=id==='cogumelo',tree=id==='arvore',small=barn||id==='casinha';
   const school=id==='escola',glasshouse=id==='estufa',music=id==='conservatorio';
   const sweet=['doceria','gelato','bombons'].includes(id);
   const w=small?49:62,d=small?39:51,h=small?30:35;
   const roofCol=m.snow?0xe4f7ff:glasshouse?0x489c94:shade(tile,-.085);
   const {box,rod,ball}=m;
   box(0,-d/2,0,w,d,h,wall,1.7);
   for(const z of [0,4.15,h-3])box(0,-d/2,z,w+1.4,d+1.45,z===0?4:1.6,z===0?0xb67765:ivory,.4);
   for(const a of [-1,1]){
     const edge=a*(w/2-1.33);
     box(edge,.35,2,3.25,3,h-2,ivory,.48);
     for(const z of [3,9,h-7])box(edge,.96,z,4.18,3.8,1.55,shade(trim,.34),.35);
     pane(m,a*w*.311,.78,10,small?8:10,16,night,!barn);
     if(!small)m.group(a*w/2,-d/2,0,-a*pi/2,()=>{
       for(const j of [-11,11])pane(m,j,.95,10,8,15,night);
     });
     if(!barn&&!mush)for(let j=0;j<3;j++)
       box(a*(w/2-4.6-j*.39),1,6+j*3,3.42,1.95,1.27,shade(wall,-.19),.16);
   }
   if(mush){
     m.cone(0,-23,32,39,34,14,roofCol,16,.94);
     m.cone(0,-23,46,34,25,11,0xd73451,16,.94);
     m.cone(0,-23,57,25,10,7,0xf85567,16,.94);
     for(let i=0;i<9;i++){const a=i*tau/9;ball(25*Math.cos(a),-23+23*Math.sin(a),56,4.5,4.4,2.4,ivory)}
    }else if(house&&['hortela','cometa','amora'].includes(id)||['pomar','casinha','moveis','doceria','floricultura','bombons'].includes(id)){
     gable(m,w,d,h,wall,tile,false);
     for(const s of [-1,1]){
       pane(m,s*12,1,h+2,5.7,8.5,night);
       if(id==='moveis'||id==='casinha'){
         m.box(s*(w*.5-2),7,0,2.2,2.2,28,ivory);
         m.rod([s*(w*.5-2),7,20],[s*(w*.5-8),7,26],.89,ivory);
       }
     }
     if(id==='moveis'||id==='casinha'){
       m.box(0,4.7,26,w,10,2.4,tile,.65);
       m.box(0,9.62,25.6,w,1.2,1.24,ivory);
     }
     if(id!=='floricultura'){
       m.box(11,-d+9,h+6,6,7,19,0xac4d34,.52);
       m.box(11,-d+9,h+24,8,9,2.6,ivory,.39);
     }
   }else if(glasshouse){
     for(const s of [-1,1])for(let i=0;i<6;i++){
       const a=-33+11*i;
       m.face([[a,-25,56],[a+11,-25,56],[a+11,-25+28*s,35],[a,-25+28*s,35]],i%2?0x80d5c5:0x62bfae);
       rod([a,-25,56],[a,-25+28*s,35],.97,ivory);
     }
     rod([-33,-25,56],[33,-25,56],1.65,trim);rod([-33,3,35],[33,3,35],1.65,ivory);
     rod([33,-25,56],[33,3,35],.97,ivory);
     for(const side of [-1,1])for(let i=0;i<3;i++){
       const x=side*(21+i*4);
       ball(x,-25,56,3.51,3,4+i,0x549958);
       ball(x,-24,60+i,2.44,2.51,2.56,i%2?0xf17395:gold);
     }
     m.group(0,-23,55,0,()=>{
       box(0,0,0,15,13,7,ivory,1.3);m.cone(0,0,7,13,.2,10,0x3c8983,8);
       ball(0,0,17,1.43,1.46,1.94,gold);
       for(const x of [-4,0,4])box(x,6.5,1,3,1,5,night?gold:glass,.38);
     });
     for(const j of [0,1,2])rod([-33,-18+j*7,50.9-j*5.25],[33,-18+j*7,50.9-j*5.25],.61,ivory);
   }else{
     roof(m,w+6,d+6,h,small?24:school?26:32,roofCol,-d/2);
     if(!barn&&!tree&&!school&&!music){
       box(-w*.311,-d*.72,h+8,6.5,8,20,shade(wall,-.35),.6);
       box(-w*.311,-d*.72,h+27,8,9.4,3,ivory,.4,wood);
     }
     if(tree)for(const [x,y,z] of [[-17,-28,54],[11,-23,59],[19,-14,48]])ball(x,y,z,20,16,15,0x79ab4d,9,5);
     if(school||music){
       box(0,-14,h,18,19,25,wall,1.5);
       box(0,-14,h+24,21,21,2,ivory,.5);
       m.cone(0,-14,h+26,14.15,.25,music?19:12,roofCol,8);
       ball(0,-14,h+(music?45:38),1.84,1.84,2.36,gold);
       for(const a of [-1,1])dormer(m,a*19,-10,h+5,trim,11,night);
     }else if(!barn){
       if(sweet||id==='boutique'||id==='floricultura'){
         for(const a of [-1,1])dormer(m,a*17,-12,h+12,roofCol,11,night);
       }else dormer(m,0,-15,h+14,trim,15,night);
     }
   }
   if(house){
     const porch=['canela','cedro','cometa'].includes(id);
     const len=porch?51:24;
     box(0,3.6,26,len,10,2.3,trim,.68);
     box(0,8.6,25.7,len,1.2,1.3,ivory,.2);
     if(porch)box(0,3.1,0,54,9,1.13,0xd59665,.22);
     for(const a of [-1,1]){
       const u=a*(len*.5-2);
       m.post(u,6.85,0,1.16,26,ivory,8);
       rod([u,6.85,19],[u-a*5,6.85,25],.9,ivory);
       if(!porch)blossoms(m,a*19,3,5,14,a+3);
       else for(let j=0;j<4;j++)box(a*(13+j*3.1),7.7,1,1,1,5.7,ivory,.1);
       if(porch)box(a*17.7,7.7,6,13,1.5,1.1,ivory,.12);
     }
     if(!['hortela','cometa','amora'].includes(id)){
       box(-16,-d+10,h+3,6,6,21,0xb15b42,.5);
       box(-16,-d+10,h+22,8,8,3,ivory,.4);
     }
   }else if(!small&&!mush&&!school&&!music&&!tree&&!glasshouse){
     const color=['pomar','sucos','moveis'].includes(id)?trim:tile;
     for(const a of [-1,1])for(let j=-2;j<=2;j++){
       const x=a*19.5+j*3.65,k=j%2?ivory:color;
       rod([x,1,29.3],[x,7.8,25.3],1.89,k,8);
       box(x,7.84,22.6,3.7,1.66,3.4,k,.57);
       if(sweet)ball(x,7.9,22.64,1.8,1.09,1.6,k);
     }
   }
   if(barn)for(const a of [-1,1])rod([a*13,1,3],[a*22,1,27],1,wood);
   entry(m,false,trim);
   if(house){
     for(const k of [-1,1])ball(k*1.4,2.7,31.3,2,1.07,2,trim);
     m.cone(0,2.7,27.32,.34,3,4,trim,6);
   }else if(school||music)crest(m,school?'torre':id,-3.5,h+14,trim);
   else if(mush)crest(m,id,17,52,trim);else crest(m,id,6,45,trim);
   for(const a of [-1,1]){
     const u=a*(small?10.6:12.3);
     box(u,2.9,16,1,3,3.6,wood,.2);
     m.post(u,4,12,1.55,4.6,night?0xffcb59:0xffedac,6);
     m.cone(u,4,16.5,2,.31,1.8,shade(trim,-.28),6);
     m.post(u,4,11.65,1.8,.68,shade(trim,-.22),6);
   }
 }

 function parts(id,step){
   const palace=id==='castelo',m=mesh(Vista.angle),col=styles[id][2];
   const w=palace?24:15,h=palace?32:23,y=palace?5.35:2.35;
   const k=step/10,angle=(k*k*(3-2*k))*1.4;
   for(const a of [-1,1]){
     if(id==='galinheiro'){
       m.group(a*11,2.6,0,-a*angle,()=>{
         const x=-a*5.5;
         m.box(x,0,0,11,1,26,0xdf4634);
         for(const u of [x-5,x+5])m.box(u,1,0,1.22,1,26,ivory);
         for(const z of [0,24.7])m.box(x,1,z,11,1,1.3,ivory);
         for(const s of [-1,1])m.rod([x-5*s,1,1],[x+5*s,1,25],.81,ivory);
       });
       continue;
     }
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
 // Metade da largura e profundidade projetada da base em casas do mapa.
 function lot(id){
   if(id==='castelo')return [5,3];
   if(id==='galinheiro')return [2,3];
   if(id==='casinha')return [1,2];
   return [2,2];
 }
 function hit(b,wx,wy,P){
   const [x,y]=b.door,delta=Vista.point(wx-x*16-8,wy-y*16);
   const w=b.id==='castelo'?78:lot(b.id)[0]===1?24:31;
   const height=-delta.y+delta.x*Math.tan(Vista.angle)*.6;
   return P.fy>=y-.15&&delta.x>-w&&delta.x<w+10&&height>=0&&height<(w>40?82:w<30?43:55);
 }
 // A ordem entre a fachada e o jardim não depende de onde a câmera está.
 // Em vez de deslizar o prédio inteiro na fila, situamos cada objeto próximo
 // em relação ao trecho da fachada em frente a ele. Uma pessoa que passa
 // perto de uma torre continua na frente dela mesmo longe do eixo da porta.
 function layers(queue){
   for(const front of queue){
     const b=front.object?.building;
     if(!b)continue;
     const reach=b.w*.5+6;
     for(const q of queue){
       if(q===front||q.object?.building||Math.abs(q.x-front.x)>reach)continue;
       const dy=q.y-front.y;
       if(Math.abs(dy)>reach*.58+8)continue;
       const depth=front.z+1+Vista.point(0,dy).y+q.pad;
       // Acima da soleira, o telhado deve passar à frente. No passeio
       // mantemos o personagem e as floreiras por cima da base.
       q.z=depth>=front.z?Math.max(q.z,depth):Math.min(q.z,depth);
     }
   }
   queue.sort((a,b)=>a.z-b.z);
 }
 function frame(id,night=false,tint,snow=false){
   return get('casa'+id+night+tint+snow,()=>{
     const m=mesh(Vista.angle);
     m.sun=true;m.snow=snow;m.pick=true;
     if(id==='castelo')palace(m,night);else if(id==='galinheiro')granary(m,night);else cottage(m,id,night,tint);
     return m;
   },id==='castelo'?4:4.5);
 }
 // O retângulo de um telhado inclui bastante céu. Usamos a máscara de um
 // bit por pixel já calculada pela malha, sem ler a superfície da tela.
 function covers(im,u,v){
   if(u < -24||u>im.w+24||v < -24||v>im.h+24)return false;
   if(!im.hit)return true;
   for(let y=-20;y<=20;y+=5){
     const py=y+v;
     if(py<0||py>=im.h)continue;
     for(let x=-20;x<=20;x+=5){
       if(x*x+y*y>500)continue;
       const px=x+u;
       if(px>=0&&px<im.w&&im.hit(px,py))return true;
     }
   }
   return false;
 }
 // Mostrador fixo na malha. Os dois ponteiros acompanham o relógio da vila.
 function hands(c,x,y,hour,school){
   const centre=Vista.point(0,school?-1.35:-6.55),axis=Vista.point(1,0);
   c.save();c.translate(x+centre.x,y+centre.y-(school?49:68)*.8);
   c.transform(axis.x,axis.y,0,.8,0,0);c.lineCap='round';
   for(const [angle,len,thick,ink] of [[pi*hour/6,3.2,1.12,'#452544'],[tau*hour,4.6,.75,'#9f2c4c']]){
     c.beginPath();c.moveTo(0,0);c.lineTo(Math.sin(angle)*len,-Math.cos(angle)*len);
     c.strokeStyle=ink;c.lineWidth=thick;c.stroke();
   }
   c.fillStyle='#e6a842';c.beginPath();c.arc(0,0,.79,0,tau);c.fill();c.restore();
 }
 // O mastro fica na malha, só o tecido ondula no cume.
 function flag(c,t,cx,base){
   const mast=Vista.point(0,-29),axis=Vista.point(1,0);
   const wave=Math.sin(t*1.74)*1.3,tail=Math.sin(t*1.74-1.56)*1.44;
   c.save();c.translate(cx+mast.x,base+mast.y-(84+2.31*19+1.65+14)*.8);
   c.transform(axis.x,axis.y,0,.8,0,0);
   c.beginPath();c.moveTo(.4,0);c.quadraticCurveTo(7,wave*1.7,16,tail);
   c.lineTo(12,tail+3.9);c.lineTo(16,tail+8);c.quadraticCurveTo(7,8+wave*1.7,.4,8);
   c.closePath();c.fillStyle='#e5436a';c.fill();
   c.beginPath();c.arc(4,4+.68*wave+.08*tail,1.62,0,tau);c.fillStyle='#fff2da';c.fill();
   c.restore();
 }
 // Uma placa por estabelecimento. A textura com o nome é reaproveitada
 // na parede de dentro e na fachada, mesmo com o relógio e as portas animados.
 const signs=new Map();
 function nameplate(c,id,label,x,y,maxWidth=54){
   let box=signs.get(id);
   if(!box){
     const cv=document.createElement('canvas'),g=cv.getContext('2d');
     const font='bold 43px Arial, sans-serif';g.font=font;
     const width=Math.min(532,Math.max(253,Math.ceil(g.measureText(label).width)+68));
     cv.width=width;cv.height=84;
     const panel=(pad,top,h,ink)=>{
       g.fillStyle=ink;g.beginPath();
       if(g.roundRect)g.roundRect(pad,top,width-pad*2,h,15);
       else g.rect(pad,top,width-pad*2,h);
       g.fill();
     };
     panel(0,3,81,'#663747');panel(1,0,76,'#a8663c');
     panel(5,3,69,'#ffe09b');panel(8,6,63,'#fff6d8');
     const key=Volume.css(shade(styles[id][2],-.52));
     for(const px of [18,width-18]){
       g.fillStyle=key;g.beginPath();g.arc(px,38,5,0,tau);g.fill();
       g.fillStyle='#ffa942';g.beginPath();g.arc(px,36,4,0,tau);g.fill();
     }
     g.font=font;g.textAlign='center';g.textBaseline='middle';
     g.fillStyle='#562c3f';g.fillText(label,width/2,39,width-55);
     cv.addEventListener?.('contextrestored',()=>{if(signs.get(id)===cv)signs.delete(id)});
     box=cv;signs.set(id,box);
   }
   const w=Math.min(maxWidth,box.width*.1),h=8.4;
   c.drawImage(box,x-w*.5,y-h*.5,w,h);
 }
 function draw(c,b,t,p,night,tint,snow=false,visitor=false,hour=10.15){
   const [x,y]=b.door,cx=x*16+8,base=y*16,castle=b.id==='castelo';
   const d=Math.hypot(p.fx-x-.5,p.fy-y-.5);
   const dt=Math.max(0,Math.min(.16,t-(b.polyTime??t-.05)));b.polyTime=t;
   // A saída tem uma pequena folga para a porta não oscilar no limiar.
   const to=!b.closed&&(visitor||d<(b.swing>0?1.81:1.5));
   b.swing=to?Math.min(1,(b.swing||0)+dt*2.9):Math.max(0,(b.swing||0)-dt*2.2);
   const step=Math.round(b.swing*10);
   const im=frame(b.id,night,b.id==='casinha'?tint:null,snow);
   c.save();
   // A fachada continua opaca. O cenário preserva apenas o trecho em volta da Lolo.
   shadow(c,cx,base-2,im.w*.36,3.2,.16);
   put(c,im,cx,base);
   if(b.sign){
     const depth=b.id==='cogumelo'?17:b.id==='galinheiro'?3.4:8;
     const pos=Vista.point(0,depth),axis=Vista.point(1,0);
     const z=b.id==='cogumelo'?39.4:b.id==='galinheiro'?33.1:33;
     c.save();c.transform(axis.x,axis.y,0,.88,cx+pos.x,base+pos.y-z*.8);
     nameplate(c,b.id,b.sign,0,0,b.id==='casinha'?46:54);
     c.restore();
   }
   if(castle)flag(c,t,cx,base);
   if(castle||b.id==='escola')hands(c,cx,base,hour,!castle);
   put(c,get('eixo'+b.id+step,()=>parts(b.id,step),4),cx,base);
   const s=castle?12:7.5;
   // No escuro a luz segue a direção da soleira, abrindo com as folhas.
   if(step&&night){
     Vista.ground(c,cx,base);
     c.fillStyle='rgba(255,226,151,'+b.swing*.26+')';
     c.beginPath();c.ellipse(cx,base+4,1.18*s*b.swing,3+5*b.swing,0,0,tau);c.fill();
   }
   c.restore();
 }
 // Passarinhos da praça. As asas têm três poses compartilhadas pelo bando.
 function passerine(frame){
   return get('andorinha37/'+frame,()=>{
     const m=mesh(-.93),blue=0x36507a,teal=0x479cb6;
     const eating=frame===1,fly=frame>=2;
     m.ball(0,0,2,1.68,2.29,1.56,0xffe6b0);
     m.ball(0,-.55,2.66,1.68,2.04,1.28,teal);
     const headY=eating?2.46:1.39,headZ=eating?1.42:3.53;
     m.ball(0,headY,headZ,1.68,1.69,1.72,blue);
     for(const side of [-1,1]){
       m.ball(side*1.07,headY+1.04,headZ-.19,.58,.48,.68,ivory);
       m.ball(side*1.13,headY+1.27,headZ+.14,.35,.32,.38,dark);
       m.rod([side*.42,-1.3,2],[side*1.12,-3.86,2.69],.49,blue);
       if(fly){
         const rise=[-1.1,1.9,5][frame-2];
         m.group(side*1.29,0,2.65,0,()=>{
           for(let i=0;i<3;i++)m.rod([0,.48-i*.51,0],[side*(4.7-i*.72),-i-1,rise-.35*i],.61,i===2?ivory:teal);
         });
       }else{
         m.ball(side*1.35,-.36,2.49,.68,1.66,.99,blue);
         m.ball(side*.67,.44,.27,.39,.68,.28,gold);
       }
     }
     m.rod([0,headY+1.26,headZ-.35],[0,headY+2.55,headZ-(eating?1.28:.49)],.56,gold,6,.06);
     return m;
   },4);
 }
 // A entrada do castelo fica livre. Os pássaros descansam próximos de
 // áreas abertas e alternam passeios mesmo se a Lolo ficar parada.
 const perches=[[19.74,15.03,1],[32.51,26.89,-1],[44.42,14.78,1],
                [52.75,29.4,-1],[66.72,28.11,1],[54.5,16.85,-1],[14.43,33.65,1]];
 function flock(c,t,p,add,night,storm){
   for(const bird of perches){
     const [a,b,dir]=bird,dist=(a-p.fx)**2+(b-p.fy)**2;
     if(dist>450)continue;
     const phase=(t+a*7.2+b*3.2)%57;
     if(dist<2.12)bird.until=t+4.5+(a%1)*3;
     const flight=night||storm||phase>39||t<(bird.until||0);
     const delta=Math.min(.09,Math.max(0,t-(bird.time??t)));bird.time=t;
     bird.away=Math.max(0,Math.min(1,(bird.away??(flight?1:0))+(flight ? .86 : -.65)*delta));
     const r=bird.away;
     if(r===1)continue;
     const beat=t*1.12+a,hop=Math.max(0,Math.sin(beat*5.2))*Math.max(0,Math.cos(beat));
     const spread=r*r*(3-2*r);
     const x=a*16+Math.cos(beat)*2+dir*39*spread,y=b*16-19*spread;
     add(x,y,()=>{
       const frame=r>0?2+[0,1,2,1][Math.floor(beat*15)%4]:Math.sin(beat*2.64)<-.62?1:0;
       c.save();c.translate(x,y);c.globalAlpha*=Math.min(1,3*(1-r));
       if(r<.45)shadow(c,0,0,2.94,1.26,.23*(1-r*2));
       c.scale((r&&!flight?-1:1)*dir,1);
       put(c,passerine(frame),0,-hop*1.55*(1-r)-r*(49+6*Math.sin(beat)),1.13);
       c.restore();
     },r>0?105:0,12,72);
   }
 }
 return {styles,blossoms,frame,draw,parts,lot,hit,flock,layers,covers,nameplate};
})();
