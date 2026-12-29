// O mesmo cupê da garagem é visto nos boxes e, em escala menor, no circuito.
// Eixo X para o capô. As medidas da carroceria são em pixels do mundo.
const Drift46=(()=>{
 const pi=Math.PI,tau=pi*2,cos=Math.cos,sin=Math.sin;
 const green=0x8fed42,violet=0x8241ca,dark=0x242138,glass=0x304266,ivory=0xfffbe6,silver=0xc1d2e2;
 function model(angle=.36,paint=green,accent=violet,options={}){
   const {fast=false,livery=true,hood=paint,door=paint,roof=paint,wing=accent,rim=ivory}=options;
   const turn=fast?Math.round(angle/tau*64)&63:angle;
   return Volume.get(['drift46',turn,fast,livery,paint,accent,hood,door,roof,wing,rim].join('/'),()=>{
     const m=Volume.mesh(fast?turn*tau/64:angle),{box,rod,face,loft}=m;
     const deep=Volume.shade(accent,-.32);
     m.sun=!fast;
     // Quina do para-choque, arcos largos e um capô curto descendente.
     const sections=[[-22,8.5,8.3],[-19,10,9.9],[-14,10.4,10.7],[-8,9.9,10.42],
       [8.4,9.9,9.95],[14,10.42,9.37],[19,9.8,8.6],[22,8.3,7.7],[23,5.6,7.25]];
     loft(sections.map(([x,w,z])=>[[x,-w+.8,2],[x,-w,3.7],[x,-w,z-1.55],[x,-w+1,z-.28],
       [x,-w+3,z],[x,w-3,z],[x,w-1,z-.28],[x,w,z-1.55],[x,w,3.7],[x,w-.8,2]]),paint);
     box(.2,0,1.44,44.7,19.2,1.16,dark,.4);
     box(19.9,0,1.24,6.8,19.2,.94,accent,.45);
     box(-20,0,1.42,5.3,19.5,.9,deep,.3);
     for(let j=4;j<8;j++){
       const [a,,h]=sections[j],[b,,k]=sections[j+1];
       const panel=(y,v,col,l)=>face([[a,y,h+l],[a,v,h+l],[b,v,k+l],[b,y,k+l]],col);
       panel(-5.36,5.36,hood,.035);
       if(livery){panel(-3.94,-1.41,accent,.086);panel(-1.04,-.48,ivory,.084)}
     }
     if(!fast&&livery){
       for(let i=0;i<3;i++){
         const x=10.85+.97*i,z=9.95-(x-8.4)*.58/5.6;
         face([[x,2.16,z+.14],[x+.67,2.62,z+.08],[x+.67,4.67,z+.08],[x,4.67,z+.14]],dark);
       }
     }
     // Vidros envolventes e traseira fastback. Faixa deslocada para a lateral.
     const top=(a,b,w,h,k)=>[[a,-w,h],[b,-w,k],[b,w,k],[a,w,h]];
     loft([top(-17,10.4,8.45,10,9.65),top(-10,5.65,7.65,14.4,14.2),top(-6.25,2,6.98,16.24,16.24)],
        [glass,0x5279a1,glass,0x435882],roof);
     if(!fast){
       for(const [x,a,h,z] of [[2,5.65,16.24,14.2],[5.65,10.4,14.2,9.65],[-6.25,-10,16.24,14.4],[-10,-17,14.4,10]]){
         const i=Math.abs(x)<7&&x!==5.65,front=x>0;
         const shine=(u,v,col)=>{
           const y=front?i?-4.4:-1.91:i?4.35:1.86;
           const yy=front?i?-1.91:1.68:i?1.86:-1.73;
           face([[x,y+u,h+.04],[x,y+v,h+.04],[a,yy+v,z+.04],[a,yy+u,z+.04]],col,.035);
         };
         shine(0,1.24,front?0x76a7c3:0x6187ad);
         shine(1.8,2.15,front?0x87b7cf:0x6e92b9);
       }
     }
     box(-2.04,0,16.16,9,14.7,.62,roof,.28);
     if(livery){
       box(-2.04,-2.68,16.79,8.72,2.53,.08,accent);
       box(-2.04,-.74,16.79,8.72,.55,.08,ivory);
     }
     for(const s of [-1,1]){
       const f=(a,col)=>face(a.map(([x,y,z])=>[x,s*y,z]),col);
       f([[-17.9,8.5,9.9],[-10,7.82,14.39],[-6.26,7.1,16.29],[-5.6,7.1,16],[-9.9,8.63,10.3]],paint);
       f([[-9.98,8.61,10.32],[-6.2,7.14,15.65],[-4.95,7.2,15.65],[-7.82,8.6,10.36]],dark);
       f([[-5.8,7.17,15.7],[-3.8,7.17,15.7],[-.3,8.62,10.5],[-2.41,8.62,10.5]],0x6f95b9);
       rod([10.3,8.45*s,9.67],[2,7.02*s,16.15],.48,paint,5);
       rod([2,7.12*s,16.15],[-6.15,7.12*s,16.15],.39,paint,5);
       rod([-6.15,7.12*s,16.15],[-16.61,8.1*s,10.37],.62,paint,5);
       rod([-12,8.69*s,10.56],[10.4,8.7*s,9.98],.31,dark,5);
       box(7.92,10.39*s,9.84,2.61,2.4,1.65,accent,.56);
       box(0,s*10,2.37,23.4,1.22,1.11,accent,.25);
       f([[-8.58,9.99,3.35],[-7.71,9.96,9.04],[7.57,9.96,8.55],[8.6,9.99,3.35]],door);
       if(livery){
         f([[-10,10.16,8.5],[-.4,10.16,3.16],[7.25,10.16,3.16],[-5,10.16,8.5]],accent);
         f([[-7,10.18,3.16],[1.5,10.18,3.16],[10,10.18,7.63],[3.2,10.18,6.78]],accent);
         f([[-9,10.23,8.5],[-1.15,10.23,4.09],[2.7,10.23,4.74],[.1,10.23,5.16]],ivory);
         f([[-1,10.25,4.25],[1.66,10.25,4.56],[7.63,10.25,6.52]],0xffdf51);
       }
       if(!fast)box(-6.72,s*10.1,7.56,1.12,.44,2.03,silver,.22);
       // Faróis em cunha e lanternas triangulares.
       f([[19.12,9.74,7.2],[22.88,8.16,6.58],[23.1,5.32,7.14],[22.91,5.32,2.83],[22.05,8.55,2.83],[19,9.82,4.58]],paint);
       f([[15.4,7.7,9.37],[18.1,5.38,9.05],[22.6,5.32,7.85],[22.74,8.06,6.13],[19.82,9.56,7.2]],dark);
       f([[15.8,7.6,9.42],[18.79,5.65,9.08],[22.62,5.64,7.89],[22.72,7.83,6.43],[19.84,9.58,7.32]],0xc9f9ff);
       box(22.57,s*6.68,6.19,.77,3.18,1.43,ivory,.22);
       if(!fast){
         box(22.88,s*7.7,5.98,.3,.77,1.15,0xff9d28,.11);
         box(22.31,s*7.28,3.15,.78,2.21,1.25,deep,.21);
         box(22.7,s*7.28,3.49,.27,1.56,.43,ivory,.09);
       }
       f([[-16.53,9.51,9.6],[-22.38,8.55,8.87],[-22.37,8.6,5.77],[-20.34,9.85,6.95]],0xf4335e);
       box(-22.2,6.8*s,6.33,.76,4.1,2.5,0xe83356,.31);
       rod([-22.82,6.2*s,2.29],[-21.7,6.2*s,2.29],1.03,silver,9);
       box(-19.9,s*6.3,9.4,1.7,.89,5.6,dark,.2);
       box(-21,s*11.07,13.74,4.7,.7,2.91,deep,.29);
       for(const x of [-14,14]){
         const h=4.48,wheel=(y,z,r,col,n=14)=>rod([x,y*s,h],[x,z*s,h],r,col,n);
         wheel(7.62,10.91,h,dark);
         wheel(10.91,11.03,3.04,rim);
         wheel(11.03,11.16,2.54,0x3b3c57);
         for(let i=0;i<5;i++){
           const a=i*tau/5+.21;
           rod([x,s*11.23,h],[x+2.47*cos(a),s*11.22,h+2.47*sin(a)],.44,rim,fast?3:6,.31);
         }
         if(!fast){
           wheel(11.21,11.64,.85,silver,8);
           for(let j=0;j<10;j++){
             const p=k=>[x+4.83*cos(k*pi/10),10.56*s,h+4.8*sin(k*pi/10)];
             rod(p(j),p(j+1),.44,paint,5);
           }
         }
       }
     }
     box(-20.94,0,14.57,4,22.6,1.09,wing,.32);
     if(!fast&&livery){
       for(const s of [-1,1])for(let i=0;i<2;i++)for(let j=0;j<4;j++)
         box(-21.65+i*1.4,(5.25+1.4*j)*s,15.69,1.4,1.4,.09,(i+j)%2?deep:ivory);
     }
     box(22.89,0,2.33,1.06,11.74,3.99,dark,.51);
     box(23.39,0,2.74,.21,8.15,1.09,0x64718f);
     box(23.44,0,4.31,.24,3.29,1.38,ivory,.14);
     box(-22.29,0,5.02,.68,5.93,2.56,dark,.21);
     box(-22.71,0,5.21,.46,4.88,1.94,ivory,.18);
     return m;
   },fast?2.5:6);
 }
 // Faixas de borracha e zebras no asfalto só precisam de uma geração.
 let texture;
 function surface(){
   if(texture)return texture;
   const cv=document.createElement('canvas');cv.width=cv.height=684;
   const c=cv.getContext('2d');c.translate(342,342);c.scale(4.5,4.5);
   const disc=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()};
   const arc=(r,w,col,a=0,b=tau)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(0,0,r,a,b);c.stroke()};
   const sand='#fff5d6',red='#ff5b62',gold='#ffd166';
   disc(0,0,75.65,'#796f58');
   disc(0,0,74,'#bac6df');
   disc(0,0,70,'#68708a');
   disc(0,0,65,'#545870');
   disc(0,0,31,'#4b5875');
   disc(0,0,25,'#5ab883');
   disc(0,0,23,'#a4d96c');
   arc(52,6,'#4f516a');
   arc(43,4,'#5c5e78');
   for(let i=0;i<2;i++){
     const n=i?60:30,r=i?66.4:29;
     for(let j=0;j<n;j++)
       arc(r,4.25,j%2?red:sand,j*tau/n,(j+1.02)*tau/n);
     arc(r+2.26,.52,sand);arc(r-2.26,.52,sand);
   }
   for(let i=0;i<3;i++){
     c.save();c.rotate(-.43+tau*i/3);
     for(let j=0;j<3;j++){
       c.save();c.translate(34.15,j*5.2-5.2);
       c.fillStyle=gold;c.beginPath();c.moveTo(-3,-2);c.lineTo(0,.3);c.lineTo(3,-2);c.lineTo(3,.5);
       c.lineTo(0,2.8);c.lineTo(-3,.5);c.fill();c.restore();
     }
     c.restore();
   }
   c.save();c.rotate(-2.36);
   for(let i=0;i<11;i++)for(let j=0;j<3;j++){
     c.fillStyle=(i+j)%2?sand:'#27273e';c.fillRect(31.3+3*i,j*3-4.5,3.06,3.06);
   }
   c.restore();
   for(let k=0;k<8;k++){
     c.save();c.rotate(k*2.7);c.translate(2.8*cos(k),2.1*sin(k));
     for(const w of [0,8.4]){
       const r=44+k%4*2.75+w;
       arc(r,1.28,'rgba(18,21,44,.21)',0,2.1+k*.52);
       arc(r+.25,.28,'rgba(26,30,51,.26)',0,2+k*.32);
     }
     c.restore();
   }
   for(let j=0;j<230;j++){
     const a=j*2.4,r=33+(j*31.73)%30;
     disc(r*cos(a),r*sin(a),.12+.13*(j%3),j%2?'#ffffff1f':'#00000023');
   }
   for(let j=0;j<16;j++){
     const a=j*tau/16,r=19+2*sin(j*7);
     disc(r*cos(a),r*sin(a),2,'#85c667');
     disc(r*cos(a)-.1,r*sin(a)-1,1.22,j%2?sand:gold);
   }
   arc(70,1.86,'#36334d');
   texture=cv;return cv;
 }
 // Baia plana, sem colisão. O acesso contorna a base da placa na borda
 // da estrada. A marca quadriculada é a linha de entrada dos boxes.
 let bay;
 function pit(){
   if(bay)return bay;
   const cv=document.createElement('canvas');cv.width=592;cv.height=308;
   const c=cv.getContext('2d');c.scale(5,5);c.translate(43,26);
   const shape=()=>{
     c.beginPath();c.moveTo(-28,-21);c.lineTo(22,-21);
     c.bezierCurveTo(44,-21,35,15,72,15);
     c.lineTo(72,34);c.bezierCurveTo(52,34,42,26,29,26);
     c.lineTo(-26,26);c.quadraticCurveTo(-39,26,-39,13);
     c.lineTo(-39,-10);c.quadraticCurveTo(-39,-21,-28,-21);c.closePath();
   };
   c.save();c.translate(0,1.36);shape();c.strokeStyle='#7c805a';c.lineWidth=4;c.stroke();c.restore();
   shape();c.strokeStyle='#ece0c5';c.lineWidth=3.65;c.stroke();c.fillStyle='#676a82';c.fill();
   c.save();c.clip();
   for(let k=0;k<170;k++){
     c.fillStyle=k%2?'#3234532f':'#ddcef524';
     c.fillRect(-39+(k*18.43)%111,-21+(k*17.63)%47,.58+.4*(k%3),.56);
   }
   for(const offs of [0,6]){
     c.beginPath();c.moveTo(74,21+offs);c.bezierCurveTo(43,21+offs,44,9+offs,9,1+offs);
     c.lineWidth=1.42;c.strokeStyle='#30364b4a';c.stroke();
   }
   c.restore();
   c.beginPath();c.moveTo(26,22.5);c.bezierCurveTo(42,22.5,51,30.5,71.4,30.5);
   c.moveTo(32,-9);c.bezierCurveTo(39,2,44,18.4,71.4,18.4);
   c.strokeStyle='#ffda72';c.lineWidth=1.19;c.stroke();
   c.save();c.translate(54,20);c.rotate(.25);
   for(let j=0;j<5;j++)for(let k=0;k<2;k++){
     c.fillStyle=(j+k)%2?'#29283e':'#fff5dc';c.fillRect(k*2.55-2.55,(j-2)*2.55,2.62,2.62);
   }
   c.restore();
   c.save();c.rotate(.34-Vista.angle);
   c.fillStyle='#515b73';c.fillRect(-28,-13.5,56,27);
   c.beginPath();c.moveTo(27,13.5);c.lineTo(-28,13.5);c.lineTo(-28,-13.5);c.lineTo(27,-13.5);
   c.strokeStyle='#fff1cc';c.lineWidth=1.36;c.lineJoin='round';c.stroke();
   c.fillStyle='#bff951';c.fillRect(-27,14.9,52,1.45);
   c.fillStyle='#b285ff';c.fillRect(-27,16.35,52,1.65);
   for(let j=0;j<7;j++)for(let k=0;k<2;k++){
     c.fillStyle=(j+k)%2?'#29283e':'#fff5dc';c.fillRect(-36+k*3.1,j*3.1-11,3.16,3.16);
   }
   c.restore();
   bay=cv;return cv;
 }
 function ground(c,x,y,r){
   c.drawImage(pit(),x-43,y+r+24-26,118.4,61.6);
   const w=r*76/74;
   c.drawImage(surface(),x-w,y-w,2*w,2*w);
 }
 // As duas órbitas têm o mesmo período. A pequena abertura entre uma
 // passagem e outra faz com que as duplas não colidam ao escorregar.
 function pose(t,r,i){
   const clock=t*1.24,theta=clock+(i?pi*.72:0)+.11*sin(2*clock+i);
   const radius=r*(.657+(i ? .04 : -.04)+.027*sin(3*theta+i));
   const heading=theta+pi/2+.415+.09*sin(3*theta-i);
   return {x:radius*cos(theta),y:radius*sin(theta),heading};
 }
 const steel=0x5e5773,amber=0xffba29;
 function cup(){
   return Volume.get('drift46/gold',()=>{
     const m=Volume.mesh(),{post,box,rod,cone,ball,face}=m;
     post(0,0,0,13,2.4,steel,12);post(0,0,2.4,12.5,1.4,ivory,12);
     post(0,0,3.8,9.5,3,violet,12);
     post(0,0,6.8,8.2,1.25,amber,12);
     post(0,0,8,3.37,5,amber);
     cone(0,0,12,3,7,4,amber,12);
     cone(0,0,16,7,8.3,7,0xffcd46,12);
     post(0,0,22.65,8.99,1.59,0xffe575,12);
     post(0,0,24.27,7.85,.09,0xd17c25,12);
     for(const s of [-1,1]){
       const path=[[6.7,16],[10.6,17.24],[11.66,21.1],[11,22.8],[8.3,22]];
       for(let i=1;i<path.length;i++){
         const p=j=>[s*path[j][0],0,path[j][1]];
         rod(p(i-1),p(i),1.15,amber);
       }
       // Flâmulas quadriculadas nas laterais do pódio.
       rod([6*s,-3,2],[12*s,-3,26],.7,steel);
       ball(12*s,-3,26,.97,.97,.97,amber);
       const p=(u,v)=>[(12+u*2.22-v*.52)*s,-3+sin(u),25-v*2.21+.66*sin(u)];
       for(let y=0;y<3;y++)for(let x=0;x<5;x++)
         face([p(x,y),p(x+1,y),p(x+1,y+1),p(x,y+1)],(x+y)%2?dark:ivory);
     }
     const tip=j=>{const a=j*pi/5,r=j%2?1.95:4.05;return [sin(a)*r,8.35,18.84+cos(a)*r]};
     for(let j=0;j<10;j++)face([[0,8.35,18.84],tip(j),tip(j+1)],violet);
     m.sun=true;return m;
   });
 }
 const count=40;
 function rail(i){
   return Volume.get('drift46/rail'+i,()=>{
     const m=Volume.mesh(i*tau/count+Vista.angle+pi*.5);
     const tint=i%4<2?0x32cdaf:ivory;
     m.box(0,0,0,11.59,4.2,4.34,steel,.36);
     m.box(0,0,.81,11.45,4.51,3.99,tint,.42);
     m.box(0,0,4.65,11.45,3.74,.7,ivory,.15);
     if(i%5===0){
       m.box(0,0,4.97,4.45,3.74,.89,dark,.2);
       m.box(0,0,5.8,3.03,2.86,1.22,amber,.47);
     }
     return m;
   });
 }
 const teams=[[0xff6746,0xffd447],[0x32d3ef,0x4455bc]];
 function smoke(c,x,y,t,r,i,now){
   const size=r/74;
   for(let j=0;j<12;j++){
     const u=(t*1.69+j/12)%1;
     const p=pose(t-u*.59,r,i),a=p.heading,s=j%2?1:-1;
     const dx=-8*cos(a)-3.47*s*sin(a),dy=-8*sin(a)+3.47*s*cos(a);
     const v=Vista.point(p.x-now.x+dx*size,p.y-now.y+dy*size);
     const R=(1.59+u*(4.75+sin(j*2)))*size;
     const X=x+v.x+sin(j*7+u*4)*u*2,Y=y+v.y-(2+8*u)*size;
     c.globalAlpha=.72*(1-u)*(1-u);
     c.fillStyle=j%2?'#fff5ec':'#d8e5f5';
     c.beginPath();c.ellipse(X,Y,R*1.27,R,.2*s,0,tau);c.fill();
   }
 }
 function layers(add,t,x,y,r,carX,carY,tint=null){
   const scale=r/74;
   for(let j=0;j<count;j++){
     const a=j*tau/count,u=x+.97*r*cos(a),v=y+.97*r*sin(a);
     add(u,v,c=>Volume.put(c,rail(j),u,v,scale),0,11,11);
   }
   add(x,y,c=>{
     Volume.shadow(c,x,y,13*scale,7*scale);
     Volume.put(c,cup(),x,y,scale);
   },0,27,33,{model:cup,scale});
   for(let i=0;i<2;i++){
     const p=pose(t,r,i),u=x+p.x,v=y+p.y;
     const angle=p.heading+Vista.angle;
     add(u,v,c=>{
       c.save();c.translate(u,v);c.scale(scale,scale*.6);c.rotate(angle);
       Volume.shadow(c,0,0,12,5.5,.39);c.restore();
       c.save();smoke(c,u,v,t,r,i,p);c.restore();
       Volume.put(c,model(angle,...teams[i],{fast:true}),u,v,scale*.52);
     },0,43,41);
   }
   // A pintura da equipe permanece. Os aros guardam a escolha da oficina.
   const rim=[green,0x24c0fb,0xff7348,0xffc733,0x994de5,0xf8509d][tint]??ivory;
   const coupe=()=>model(.34,green,violet,{rim});
   add(carX,carY,c=>{
     Volume.shadow(c,carX,carY,22,7.8,.35);
     Volume.put(c,coupe(),carX,carY);
   },0,32,32,{model:coupe});
 }
 return {model,pose,ground,layers};
})();
