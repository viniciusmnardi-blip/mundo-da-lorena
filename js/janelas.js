/* O mesmo enquadramento é usado pelo desenho, pelas pistas e pelo toque. */
const Janelas=(()=>{
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 // Medidas da planta já projetada, incluindo o alto da parede e o degrau.
 function scale(w,h,shop,zoom,top,bottom,id){
   const showroom=shop&&id==='autos';
   const k=Math.min((w-12)/(showroom?239:shop?202:246),Math.max(96,h-top-bottom)/(showroom?176:shop?158:181),5.6);
   return k*[.84,1,1.19,1.42,1.68][zoom];
 }
 function camera(x,y,w,h,shop,top,bottom,zoom,id){
   // Deslizar até a sala vizinha sem trocar o referencial no meio da porta.
   function center(u,n,size){
     let p=size/2;
     for(let i=1;i<n;i++){
       const f=clamp(.5+(u-i*(size+16)+8)/(size*.82),0,1);
       p+=(size+16)*f*f*(3-2*f);
     }
     return p;
   }
   const showroom=shop&&id==='autos';
   const tx=showroom?96:shop?80:center(x,3,192);
   // No salão, a vista mostra a porta e o trono. Nos cômodos, centraliza a sala inteira.
   const f=clamp((y-150)/110,0,1),q=f*f*(3-2*f),lado=Math.min(1,Math.abs(tx-304)/208);
   const ty=showroom?88:shop?80:(172+44*q)*(1-lado)+(126+146*q)*lado;
   const follow=[.04,0,.36,.64,.86][zoom]||0;
   const v=Vista.point(tx-x,ty-y);
   return [x+v.x*(1-follow)-w/2,y+v.y*(1-follow)-18-(h+top-bottom)/2];
 }
 const colors=['#c65b7c','#7362be','#409290','#c85892','#5081b0','#b5604d'];
 function windows(id,x,y,w){
   const seed=Array.from(id).reduce((n,v)=>n+v.charCodeAt(0),0);
   const inset=id==='trono'?61:w===160?38:46;
   // Os dois vãos do salão deixam o centro livre para o trono e as janelas.
   const centers=id==='trono'?[62,130]:[inset,w-inset];
   return centers.map((u,i)=>({id,x:x+u,y:y+32,lift:26,side:i?1:-1,seed:seed+19*i,color:colors[seed%colors.length]}));
 }
 function box(c,x,y,w,h,r,col){
   c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
 }
 function dot(c,x,y,r,col,ry=r){
   c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,ry,0,0,Math.PI*2);c.fill();
 }
 function poly(c,col,...v){
   c.fillStyle=col;c.beginPath();c.moveTo(v[0],v[1]);
   for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);
   c.closePath();c.fill();
 }
 const mix=(a,b,k)=>Volume.css(Volume.mix(a,b,clamp(k,0,1)));
 function flight(c,x,y,t,k){
   c.save();c.translate(x,y);c.scale(k,k);
   const f=Math.sin(11*t);
   poly(c,'#3c4776',-4,2,-9,-9*f,0,1,4,3);
   poly(c,'#f4a361',4,-2,10,0,4,1);
   dot(c,0,0,5,'#415981',3.5);dot(c,3,-1,3.4,'#455885');
   dot(c,1,1,3.8,'#fff5d6',2.4);dot(c,4,-2,1,'#30243d');
   poly(c,'#577dc1',1,0,-4,2,-12,9*f,-4,7*f);
   poly(c,'#a6deef',1,0,-3,1,-8,8*f);
   c.restore();
 }
 // Vista na altura dos olhos, com modelos das casas vizinhas.
 function view(c,p,t,state,dark,glass=true,still=false){
   const {seed,side}=p;
   const {event,mix:intensity}=state;
   const rain=event==='chuva'?intensity:0,snow=event==='neve'?intensity:0;
   const evening=clamp(dark/.45,0,1),night=clamp((dark-.45)/.43,0,1);
   const sky=c.createLinearGradient(0,0,0,107);
   sky.addColorStop(0,mix(mix(mix('#66c9fb','#ad8add',evening),'#7d91bc',rain+snow),'#25234f',night));
   sky.addColorStop(1,mix(mix(mix('#fcf8d3','#ffb685',evening),'#ece9ff',rain+snow),'#786ea5',night));
   c.fillStyle=sky;c.fillRect(0,0,320,168);
   const sx=side<0?242:70,sy=30+evening*21-night*22;
   if(night>.35){
     for(let i=0;i<31;i++)dot(c,(seed+73*i)%320,(i*43%75)+5,.6+.45*Math.sin(t*2+i),'#ffefbc');
   }
   if(rain+snow<.85){
     dot(c,sx,sy,26,'#fffad334');dot(c,sx,sy,19,'#fff2a755');
     dot(c,sx,sy,14,night>.4?'#fffbe6':'#fff296');
     if(night>.4){dot(c,sx-5,sy-4,3,'#e8e0ee');dot(c,sx+6,sy+3,2,'#e8e0ee')}
   }
   for(let j=0;j<6;j++){
     const x=(seed*6+j*143+t*(2+j%3+intensity*3))%440-60,y=17+j*39%43;
     const top=mix(mix('#ffffff','#99a7c8',rain+snow*.4),'#636096',night);
     dot(c,x,y,36,top,7);dot(c,x-11,y-4,16,top,10);dot(c,x+8,y-6,13,top,12);
     dot(c,x+4,y+4,31,mix(top,'#927bab',.18),4);
   }
   for(let j=0;j<2;j++)for(let i=-1;i<=4;i++){
     const x=i*89+seed%32+38*j,y=54+((seed+31*i+80)%23)+23*j;
     poly(c,j?'#80b8a5':'#8ab5cc',x-68,120,x,y,x+78,120);
     poly(c,j?'#74a6a0':'#82a4c4',x-9,y+23,x,y,x+78,120,x+18,120);
     if(!j)poly(c,'#faebeb',x-16,y+16,x,y,x+19,y+16,x+2,y+10,x-4,y+15);
   }
   c.fillStyle=mix('#97cf77','#e3f5ff',snow*.8);c.fillRect(0,107,320,61);
   for(let i=0;i<12;i++)dot(c,i*32,107,25,i%2?'#79b484':'#5c9e80',11+i*17%13);
   poly(c,'#e2b78b',0,143,320,123,320,145,0,164);
   poly(c,'#fcd6a5',0,143,320,123,320,141,0,160);
   c.save();c.beginPath();c.rect(0,114,320,54);c.clip();
   Ceu.ground(c,0,114,320,54,t,state);c.restore();
   const houseX=side<0?95:225;
   const tree=(x,y,h,i)=>Objetos.fit(c,Objetos.model('tree'+i),x+Math.sin(t*2+x)*(1+intensity),y-h/2,h*.9,h);
   tree(163,115,49,3);tree(307,117,73,2);tree(18,128,74,3);
   // A janela se abre para o vale. O rio reflete a noite e o tempo atual.
   dot(c,houseX,126,66,snow>.5?'#d5e9fe':rain>.35?'#78abbe':'#76cee1',9);
   for(let i=0;i<7;i++)dot(c,houseX+(i*27)%82-42,122+(i*17)%10,4+i%5,night>.5?'#82a9d6':'#fffbea',.86);
   tree(houseX-28,114,39,4);tree(houseX+18,112,32,7);
   tree(side<0?278:42,150,107,seed%4);
   for(let i=0;i<21;i++){
     const x=(i*113+seed)%322,y=156+(i*7)%15;
     dot(c,x,y,13,'#65a464',6);
     dot(c,x+2,y-4,4,i%2?'#ffb0c3':'#fff6b8');dot(c,x+2,y-5,1.7,'#ffa151');
   }
   if(dark>.15){
     c.fillStyle='rgba(43,36,90,'+dark*.47+')';c.fillRect(0,63,320,105);
     const glow=c.createRadialGradient(houseX,107,2,houseX,107,47);
     glow.addColorStop(0,'#ffc35751');glow.addColorStop(1,'#ffc35700');
     c.fillStyle=glow;c.fillRect(houseX-47,60,94,94);
     if(night>.45)for(let i=0;i<13;i++)dot(c,(seed*6+i*79)%320,133+Math.cos(i+t)*17,1.3+Math.sin(i+t)*.6,'#fff388');
   }
   if(intensity<.26&&night<.5){
     const f=((t+seed)%17)/10;
     for(let i=0;i<3;i++)flight(c,f*462-i*23-30,43+Math.sin(t*2+i)*5+10*i,t+i,1-i*.1);
   }
   if(!still&&intensity>0)Ceu.draw(c,0,0,320,168,t,state,false);
   if(glass&&rain>0){
     c.save();c.globalAlpha=rain;
     for(let i=0;i<26;i++){
       const x=(i*129+seed)%320,y=((t*(8+i%5*6)+i*79)%210)-20;
       dot(c,x,y,1.7,'#41578a73',2.5);dot(c,x-.6,y-.8,.92,'#ffffffcc',1.25);
       box(c,x-.48,y-14,.96,13,.48,'#f3fbff59');
     }
     c.restore();
   }
 }
 const glassViews=new Map();
 function thumbnail(c,p,t,state,dark){
   const key=p.id+p.side+(p.open?'aberta':'');
   let prev=glassViews.get(key);
   const event=state.mix>.24?state.event:'sol';
   if(!prev||prev.event!==event||Math.abs(prev.dark-dark)>.08){
     const image=prev?.image||document.createElement('canvas');
     if(!prev){image.width=96;image.height=51}
     const g=image.getContext('2d');
     g.save();g.scale(.3,51/168);view(g,p,0,{event,mix:event==='sol'?0:1},dark,false,true);g.restore();
     glassViews.set(key,prev={image,event,dark});
   }
   c.drawImage(prev.image,0,0,320,168);
   if(event==='neve'||event==='chuva'){
     c.fillStyle='#f5fcffbc';
     const rain=event==='chuva';
     for(let i=0;i<5+16*(state.power??1);i++){
       const y=(i*79+t*(rain?172:37))%174;
       c.fillRect(7+(i*59)%296+Math.sin(t+i)*6,y,rain?2:5,rain?14:5);
     }
   }
 }
 function draw(c,p,t,state,dark,beam=true){
   c.save();c.translate(p.x,p.y);
   const rim=[9,9,1,1];
   box(c,-20,-13,40,26,rim,'#8b5154');box(c,-19,-12.5,38,25,rim,'#ffe6a0');
   box(c,-18,-11.5,36,23,rim,'#995d5b');
   c.save();c.beginPath();c.roundRect(-17,-11,34,22,[7,7,0,0]);c.clip();
   c.scale(34/320,22/168);c.translate(-160,-84);thumbnail(c,p,t,state,dark);
   if(!p.open)poly(c,'#ffffff27',82,0,110,0,58,168,30,168);
   c.restore();
   const slide=13*(p.slide||0);
   for(const dir of [-1,1]){
     c.save();c.scale(dir,1);
     box(c,slide-.52,-11.5,1.04,23,.25,'#fff3cb');box(c,slide,-3,17-slide,.82,.25,'#ffedca');
     c.restore();
   }
   for(const a of [-1,1]){
     c.save();c.scale(a,1);
     poly(c,p.color,11,-10,20,-11,20,11,15,11,18,4);
     poly(c,'#fffffe4f',12,-9,15,-10,18,3);
     box(c,16.5,2,4.5,1.7,.7,'#ffce5a');
     c.restore();
   }
   box(c,-21,11,42,3.2,1,'#a76559');box(c,-21,10.6,42,1.65,.65,'#fff0cf');
   const g=c.createLinearGradient(0,14,0,76);
   const a=(1-dark*.86)*(state.event==='chuva'?1-.8*state.mix:1);
   g.addColorStop(0,'rgba(255,252,194,'+a*.31+')');g.addColorStop(1,'#fff4c600');
   if(beam)poly(c,g,-14,14,15,14,31,76,-4,76);
   c.restore();
 }
 return {scale,camera,windows,view,draw};
})();
