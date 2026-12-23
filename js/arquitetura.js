// A unidade de desenho mede 1/16 de casa do mapa. Uma única camada de pedra
// une rua, canteiro, soleira e degraus, inclusive na miniatura da cidade.
const Arquitetura=(()=>{
 const cream='#fff2d5',gold='#d89a4e',rose='#ad5465',ink='#844557',light='#fffaf0',berry='#ab3257';
 function kit(c){
   function rect(x,y,w,h,r,k){
     c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=k;c.fill();
   }
   function oval(x,y,w,h,k){
     c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=k;c.fill();
   }
   function poly(k,...p){
     c.fillStyle=k;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill();
   }
   function gem(x,y,a,b,k){poly(k,x,y-b,x+a,y,x,y+b,x-a,y)}
   function border(x,y,w,h,r,k,width=.7){
     c.beginPath();c.roundRect(x,y,w,h,r);c.strokeStyle=k;c.lineWidth=width;c.stroke();
   }
   function flower(x,y,r,k){
     for(let j=0;j<5;j++)oval(x+Math.cos(j*1.257)*r,y+Math.sin(j*1.257)*r*.8,r*.82,r*.79,k);
     oval(x,y,.7*r,.6*r,'#ffbd4d');
   }
   function compass(x,y,r,scale=.8){
     c.save();c.translate(x,y);c.scale(r,r*scale);
     for(const [q,k]of [[1,'#ce8371'],[.956,cream],[.867,'#e6a967'],[.81,'#ffe6cb'],[.57,'#e2a187'],[.52,light]])oval(0,0,q,q,k);
     for(let i=0;i<16;i++){
       c.rotate(Math.PI/8);gem(0,.91,.045,.044,i%2?cream:gold);
       if(i%2)continue;
       const a=i%4?.62:.79;
       poly(i%4?'#d37779':'#b84c68',0,0,0,a,-.155,.28);
       poly(i%4?'#f1b086':'#e9767a',0,0,.155,.28,0,a);
     }
     oval(0,0,.2,.2,gold);oval(0,0,.135,.135,cream);c.restore();
   }
   return {rect,border,oval,poly,gem,flower,compass};
 }
 const streets=[
   [40,10.9,79,19,[[40,16,2,2],[44,17.6,2,1.5],[57,17.9,2,1.2],[78,16,1.3,2]]],
   [39.97,23.92,55.17,27,[[44,23.85,2,3.27],[51,26,2,1.15]]],
   [59.4,24.93,79.1,28,[[59.2,25,1.48,3],[78,25,1.48,3]]],
   [59.5,36.9,79.1,40,[[59.2,38,1.5,2],[78,37,1.4,2.8],[67,39,2,1.15],[64,36.76,3,1.32]]],
   [37.2,56.98,48.4,60.86,[[37,58,1.3,2],[47,58,1.5,2],[42,60,1,1]]]
 ];
 function streetscape(c){
   c.save();c.scale(1/16,1/16);
   const {rect,border,oval,gem,compass,poly,flower}=kit(c);
   const paving=(x,y,w,h,rad,royal)=>{
     c.save();
     rect(x-1,y+1.6,w+2,h+1,rad+1,'#91604966');
     rect(x-1,y-.55,w+2,h+1.55,rad+1,'#b77568');
     rect(x,y,w,h,rad,royal?'#e5b49e':'#daa892');
     c.clip();
     const colors=royal?['#f8d6c1','#ffdec5','#fee1cf','#fdd4c2']:['#efc3a6','#f5c6a6','#f3c9ab','#f8d2b5'];
     for(let j=0;j<h/10;j++)for(let i=-1;i<w/15;i++){
       const u=x+i*15+j%2*7.5,v=y+j*10;
       rect(u+.16,v+.07,14.56,9.4,1.07,colors[(i+3*j+71+(i*j%5))&3]);
       rect(u+1,v+.16,12.5,.53,.22,'#fffce770');
       if((i+3*j)%11===4)poly('#fff5df4c',u+1,v+1,u+6,v+1,u+.8,v+6);
     }
     border(x+1.15,y+1.15,w-2.3,h-2.3,rad-1,'#fff0c9',2.7);
     border(x+3.63,y+3.63,w-7.26,h-7.26,rad-3,'#cc8d7e',1);
     c.restore();
   };
   for(const [l,t,r,b,open]of streets){
     const x=l*16,y=t*16,w=(r-l)*16,h=(b-t)*16;
     paving(x,y,w,h,10,false);
     for(const [i,j,W,H] of open){
       const a=i*16,d=j*16,u=W*16,v=H*16;
       rect(a,d,u,v,2,'#daab89');
       const side=u<v;
       for(let k=0;k<3;k++){
         const dx=side?0:k*u/3,dy=side?k*v/3:0;
         const wide=side?u:u/3,high=side?v/3:v;
         rect(a+dx+.4,d+dy+.36,wide-.8,high-.72,1.6,k===1?'#ffe1bf':'#ffdab1');
         rect(a+dx+1,d+dy+.45,wide-2,.73,.3,cream);
         if(k===1&&wide>8&&high>6)gem(a+u/2,d+v/2,2.57,2.02,'#ce8d71');
       }
     }
   }
   compass(49*16,15*16,36);
   // Jardim de entrada. O eixo do mosaico coincide com a maçaneta dupla.
   c.save();c.translate(28.5*16,12*16);
   paving(-105,-2,210,64,17,true);
   rect(-25,1,50,63,2,'#be706c');
   rect(-24.3,1,48.6,63,1,cream);
   rect(-21.8,0,43.6,64,1,'#d39273');
   for(let j=0;j<6;j++)for(let i=0;i<3;i++)rect(-20.77+i*14,j*10.76,13.65,10.41,.38,(i+j)%2?'#ffead3':'#fff0da');
   for(const s of [-1,1]){
     for(let j=0;j<7;j++)gem(s*23,5+j*9,.87,1.52,rose);
     for(let i=0;i<5;i++){
       const x=s*(31+i*14);gem(x,55.5,1.68,1.32,'#c87e72');gem(x,55,1,.87,cream);
     }
     {
       const x=s*68-30,v=5;
       rect(x,v+2,60,12,6,'#ba8160');rect(x,v,60,12,6,cream);rect(x+1,v+1,58,9,5,'#588b57');
       for(let j=0;j<14;j++){
         const xx=x+4+4*j;
         oval(xx,v+4,3.6,3.8,j%2?'#6da94e':'#88c45c');
         oval(xx-.44,v+3,2.46,2.07,'#a7d770');
         flower(xx,v+3+(j%3),1.43,['#fff8d9','#ed567e','#ffadc7'][j%3]);
       }
     }
   }
   compass(0,37,21.3,.87);
   // Três degraus baixos e uma esplanada contínua até a rua.
   for(let i=0;i<3;i++){
     const w=30-i*2.35,y=11-i*4.1;
     rect(-w,y,2*w,5.7,2.62,'#b66655');rect(-w,y-1.8,2*w,5.66,2.36,'#ffce98');
     rect(-w,y-2.2,2*w,4.69,2.33,'#fff0ca');
     rect(-12+i*.52,y-2.24,24-i*1.04,5.48,.5,berry);
     rect(-10+i*.52,y-2.24,20-i*1.04,4.52,.2,'#e45e76');
   }
   c.restore();c.restore();
 }
 function stoops(c,build){
   const {rect,gem,border}=kit(c);
   for(const b of build){
     if(b.id==='castelo')continue;
     const {door:[x,y]}=b;
     c.save();c.translate(x*16+8,y*16);
     const walk={floricultura:64,galinheiro:112,casinha:29,escola:32}[b.id]||0;
     if(walk){
       rect(-9.25,-1,18.5,walk+1,2,'#d7a679');
       for(let n=0;n<walk;n+=8)for(const k of [-1,1])
         rect(k*4.4-4.2,n,8.4,Math.min(7.57,walk-n),.75,(k<0)===(n%16===0)?'#f9d8af':'#ffe2be');
     }
     const col=Volume.css(Volume.shade(VilaPoly.styles[b.id][2],.02));
     rect(-15,-1.2,30,12,4,'#995b5140');
     rect(-14.2,-2,28.4,11.56,3,'#bd8167');rect(-14.2,-3,28.4,11.27,3,cream);
     rect(-9,-1,18,10.48,1.32,col);border(-8,-.55,16,8.75,1,'#ffe5a7');
     gem(0,5.85,2.7,1.8,cream);
     c.restore();
   }
 }

 // Uma textura por cômodo, inclusive quando a criança troca piso ou papel.
 // As janelas, a água e os objetos móveis ficam em camadas separadas.
 const surfaces=new Map();
 function cached(id,key,w,h,fn){
   const hit=surfaces.get(id);
   if(hit?.key===key)return hit.cv;
   const cv=document.createElement('canvas');cv.width=w*3;cv.height=h*3;
   const c=cv.getContext('2d');c.scale(3,3);fn(c);surfaces.set(id,{key,cv});
   return cv;
 }
 function crown(c,x,y,s){
   c.save();c.translate(x,y);c.scale(s,s);
   const {poly,rect,gem,oval}=kit(c);
   poly('#ffdc79',-6,-4,-2.5,-1,0,-6,2.5,-1,6,-4,4.5,2,-4.5,2);
   for(const i of [-1,0,1])oval(i*6,i?-4:-6,.85,.85,light);
   gem(0,-.6,1.25,1.66,berry);rect(-5,2,10,1.2,.6,gold);c.restore();
 }
 function room(id,wi,fi,walls,floors){
   return cached(id,wi+'_'+fi,192,160,c=>{
     const {rect,border,poly,gem,oval,flower,compass}=kit(c);
     const [type,a,b]=floors[fi],[base,stripe]=walls[wi],royal=id==='trono';
     const accent=({quarto:'#cc5782',trono:berry,cozinha:'#d78258',banho:'#429a9c',brinquedos:'#9b67bb',biblioteca:'#5378ae'})[id];
     rect(0,0,192,160,0,b);
     c.save();c.beginPath();c.rect(0,31,192,129);c.clip();
     if(type==='wood'){
       for(let y=30;y<160;y+=10)for(let x=-((y/10)%3)*16;x<192;x+=48){
         rect(x+.21,y+.28,47.56,9.45,.72,a);
         rect(x+.4,y+.55,47,.8,.35,'#fff4cf55');
         if((x+y)%3)rect(x+9,y+6,24,.45,.2,'#93442119');
       }
     }else if(fi===5){
       rect(0,30,192,130,0,'#ecd2c7');
       for(let x=-12;x<192;x+=24)for(let y=21;y<168;y+=18){
         poly(((x+12)/24+(y-21)/18)%2?'#fff7ea':'#ffeddf',x+5,y+.32,x+19,y+.32,x+23.7,y+4,x+23.7,y+14,x+19,y+17.7,x+5,y+17.7,x+.3,y+14,x+.3,y+4);
         gem(x,y,4.6,3.6,'#d4a698');gem(x,y,3.8,2.92,'#f7d0be');gem(x,y,1,1,cream);
       }
     }else for(let x=0;x<12;x++)for(let y=0;y<10;y++){
       rect(x*16+.18,y*16+.18,15.64,15.64,.85,(x+y)%2?a:b);
       rect(x*16,y*16,16,16,0,'#fffbf151');
     }
     // Leve reflexo do sol das janelas sobre o piso.
     for(const x of royal?[61,131]:[46,146]){
       poly('#ffffff43',x-13,30,x+16,30,x-20,143,x-64,143);
       poly('#ffffff4d',x-8,30,x-3,30,x-48,137,x-55,137);
     }
     border(5,35,182,119,15,'#bd857458',1.85);
     border(7,37,178,115,13,'#fff5d2',1.35);
     if(royal){
       compass(96,94,34,.89);
       for(const x of [14,178])for(const y of [46,144]){gem(x,y,4,4,gold);gem(x,y,2,2,light)}
     }
     c.restore();
     rect(0,30,192,5,0,'#6c314b21');
     rect(0,0,192,30,0,base);
     for(let x=0;x<192;x+=12){
       rect(x,0,5,30,0,stripe);
       for(let y=6;y<29;y+=10){
         gem(x+2.5,y,1.8,3,'#fff9df94');
         oval(x+8,y+4,.85,.85,'#fff8dc');
       }
     }
     for(const [y,h,color]of [[25,6,'#bd826b'],[26,3,cream],[26,1,light],[30,.83,gold],[0,4,'#ae6b69'],[0,3,cream],[2,.63,gold]])rect(0,y,192,h,0,color);
     for(const x of [9,183,...(royal?[34,158]:id==='brinquedos'?[67,169]:[73,119])]){
       rect(x-3.7,3,7.4,27,1,'#cc8b7b');rect(x-3,3,5.65,27,1,cream);rect(x-2,3,1,27,0,light);
       for(const y of [3,24,28]){rect(x-5,y,10,3,1,gold);rect(x-5,y,10,2,1,light)}
     }
     if(royal){
       for(const x of [21,171]){
         poly(accent,x-7,3,x+7,3,x+7,24,x,29,x-7,24);
         rect(x-8,3,16,1.55,.72,gold);crown(c,x,16,.76);
         gem(x,23,1.6,1.6,cream);
       }
       for(const i of [-1,1]){
         c.save();c.translate(96,0);c.scale(i,1);
         poly('#802247',0,2,16,2,16,32,9,29,13,16,0,7);
         poly('#da4768',0,3,15,3,14,19,7,14,-1,9);
         poly('#ef6582',2,3,7,3,14,17,9,13);
         poly('#ffcc6a',0,8,14,17,16,16,15,19,0,9);
         rect(11,17,5,1.8,1,gold);c.restore();
       }
     }else if(id!=='brinquedos'&&id!=='biblioteca'){
       rect(84,4,24,19,7,rose);rect(84.5,4,23,18,7,gold);rect(86,5,20,16,6,cream);
       rect(87.5,6.5,17,13,5,accent);
       if(id==='quarto')crown(c,96,14,.87);else flower(96,12.8,2.96,light);
     }
   });
 }
 function mat(c,x,y){
   const {rect,border,poly,gem}=kit(c);
   c.save();c.translate(x+16,y);
   rect(-17,1,34,15,[7,7,2,2],ink);rect(-16,1.5,32,14,[6,6,1,1],berry);
   border(-15,2.3,30,12,[5,5,1,1],'#ffd083',.82);
   poly(cream,-2,4,2,4,2,8,6,8,0,13,-6,8,-2,8);
   for(const s of [-1,1])gem(s*10,8,1.6,1.9,'#ffdf91');
   c.restore();
 }
 function rug(c,id,x,y,items,angle){
   const {rect,gem,border,oval}=kit(c);
   if(id==='tapetereal'&&!angle){
     const joins=d=>items.some(it=>it.id===id&&!it.rot&&it.gx===x&&it.gy===y+d);
     c.save();c.translate(x*16,y*16);
     rect(0,0,32,16.22,0,ink);rect(1,0,30,16.22,0,'#b4254c');
     rect(4,0,24,16.22,0,'#d64660');
     for(const i of [2,30]){
       rect(i-1,0,2,16.22,0,'#f5af4a');rect(i-.8,0,.6,16.22,0,cream);
       for(const dy of [4,12])gem(i,dy,1,1.3,ink);
     }
     gem(16,8,10,8,'#ea6b79');gem(16,8,9,7,'#cf3857');gem(16,8,1.7,1.9,'#ffbc75');
     if(!joins(-1))rect(0,0,32,1.6,0,gold);
     if(!joins(1)){
       rect(0,14,32,2,0,gold);for(let j=1;j<32;j+=2)rect(j,15,1,3,.4,'#e7a753');
     }
     c.restore();return true;
   }
   const color={coroaReal:'#cb7482',paleta:'#f1cc96',madreperola:'#eeacaa',folhinha:'#589c78',lunar:'#7561ab'}[id];
   if(!color)return false;
   const half=id==='madreperola'||id==='folhinha'?16:24;
   c.save();c.translate(x*16+half,(y+1)*16-half);c.scale(half/24,half/24);c.rotate(angle);
   oval(0,1,22,16.7,'#63345248');oval(0,0,22,16.7,color);oval(0,0,21,15.7,cream);oval(0,0,19.7,14.4,color);
   const {poly,flower}=kit(c);
   if(id==='coroaReal'){
     for(const d of [-1,1]){gem(d*14,0,2.7,1.9,light);gem(0,d*10,2,1.3,light)}
     crown(c,0,1.9,1.55);
   }else if(id==='lunar'){
     oval(-3,0,10,9,'#ffde87');oval(1,-3,10,9,color);
     for(const [x,y]of [[6,4],[12,-5],[-9,-9]])gem(x,y,1.68,2.4,cream);
   }else if(id==='folhinha'){
     oval(0,0,9,11,'#a7d576');poly(cream,0,-10,1.2,12,-1.2,12);
     for(const s of [-1,1])for(const y of [-3,2,7])poly(cream,0,y,s*7,y-4,0,y+1.5);
   }else if(id==='madreperola'){
     for(let i=-2;i<=2;i++)oval(i*5,-3+Math.abs(i)*2,4,7.65,i%2?'#ffdac8':cream);
     oval(0,4,6,5,'#df8589');oval(0,4,5,4.5,'#fffaed');oval(-1,2,1.7,1,'white');
   }else for(let i=0;i<5;i++)flower(Math.cos(i*1.257)*12,Math.sin(i*1.257)*8,2.24,['#e35178','#6483bf','#9667c6','#65ae97','#fa8e51'][i]);
   c.restore();return true;
 }

 function terrace(c){
   const {rect,border,gem,flower,oval}=kit(c);
   rect(0,0,400,160,14,'#a3cf7f');
   for(let i=0;i<64;i++){
     const x=8+(i*137)%380,y=10+(i*79)%137;
     oval(x,y,2.53,1.04,'#8ec476');
     if(i%5===0)flower(x,y,1.33,i%3?cream:'#ff90aa');
   }
   for(let i=0;i<3;i++){
     const x=[0,118,326][i],w=[73,163,74][i];
     rect(x,0,w,31,6,'#78af65');rect(x,0,w,23,6,'#609b62');
     rect(x,3,w,3,1,cream);rect(x,12,w,3,1,cream);
     for(let j=x+4;j<x+w-1;j+=8)rect(j,0,3,18,1,light);
     for(let j=x+6;j<x+w-4;j+=7){
       oval(j,21,6,6,j%3?'#83bf5d':'#a0d257');
       if((j-x)%3)flower(j,20,1.8,j%3?'#ff8497':cream);
     }
   }
   for(let j=0;j<7;j++)for(const x of [82,96])rect(x,30+j*10,13.6,9.5,2,cream);
   for(let i=0;i<9;i++)for(const y of [93,103])rect(82+i*14,y,13.6,9.5,2,i%2?'#ffdeb4':cream);
   const cx=296,cy=87.2;
   c.save();c.beginPath();c.ellipse(cx,cy,100,65,0,0,Math.PI*2);c.clip();
   rect(192,19,210,145,0,'#ca9072');
   for(let j=0;j<14;j++)for(let i=0;i<7;i++)rect(174+34*i+j%2*17,20+j*10,33.7,9.54,.7,(i+j)%2?'#efc795':'#ffdbab');
   c.restore();
   for(const [d,col]of [[9,'#b67763'],[8,light],[3,'#f7dfc3'],[1,'#449bac'],[0,'#9df4ed'],[-4,'#66dbe5'],[-9,'#47bcd6']])oval(cx,cy,70.4+d,40.8+d,col);
   for(let i=0;i<40;i++){
     const a=i*Math.PI/20;
     gem(cx+75*Math.cos(a),cy+45.5*Math.sin(a),1,1,'#d89c7b');
   }
 }
 function palace(c,rooms,getRoom,stamp,t,view,water,passages){
   const {rect,border,poly,gem,oval}=kit(c);
   const visible=(x,y,w,h)=>!view||x+w>=view.x-8&&x<=view.x+view.w+8&&y+h>=view.y-8&&y<=view.y+view.h+8;
   function frame(x,y,w,h,img){
     rect(x-4,y-3,w+8,h+10,16,'#61364dc9');
     rect(x-3,y-3,w+6,h+7,15,'#b57560');rect(x-2,y-2,w+4,h+4,14,'#ffd893');
     c.save();c.beginPath();c.roundRect(x,y,w,h,13);c.clip();c.drawImage(img,x,y,w,h);c.restore();
     border(x,y,w,h,13,'#ac6260',1);
   }
   for(const r of rooms.slice(0,6)){
     const x=r.x*16,y=r.y*16;
     if(visible(x,y,192,160))frame(x,y,192,160,getRoom(r.id));
   }
   if(visible(416,176,400,160)){
     frame(416,176,400,160,cached('patio','stone',400,160,terrace));
     for(let i=0;i<32;i++){
       const u=Math.sin(i*51)*52,v=Math.cos(i*31)*31;
       if((u/63)**2+(v/36)**2<1){
         const x=712+u+Math.sin(t+i)*2,y=263+v;
         oval(x,y,2+i%4,.53,i%2?'#baffff':'#77e6f3');oval(x-1,y-.56,1.82,.35,light);
       }
     }
     water(c,t);
     stamp(c,'moveis',23,735+Math.sin(t)*3,270+Math.sin(t*2)*1.3,19,19);
   }
   // O espaço livre tem exatamente a mesma largura da abertura na colisão.
   function base(x,y){
     rect(x-10,y-2,20,7,2.6,ink);rect(x-9,y-2,18,5,1.8,gold);rect(x-9,y-2,18,3,1,cream);
     gem(x,y+1,2.5,1.8,rose);
   }
   for(const [x,y] of [[200,0],[408,0],[616,0],[200,176],[408,176]]){
     if(!visible(x-10,y,20,160))continue;
     for(const [a,b]of [[0,94],[130,158]]){
       rect(x-9,y+a,18,b-a,3,ink);rect(x-7.5,y+a,15,b-a,2,'#e5ae86');
       rect(x-6,y+a,9,b-a,2,cream);rect(x-5,y+a,3,b-a,.5,light);
       base(x,y+a);base(x,y+b-1);
     }
     rect(x-11,y+96,22,32,0,'#d9967f');rect(x-11,y+97,22,30,0,cream);
     for(let i=-1;i<=1;i++)gem(x+i*6.6,y+112,2.86,3.6,i?gold:rose);
     for(const v of [100,123])rect(x-11,y+v,22,1,0,gold);
   }
   for(const gx of passages){
     const x=gx*16;
     if(!visible(x,154,32,58))continue;
     rect(x-4,156,40,54,2,ink);rect(x,155,32,56,1,cream);
     for(let i=0;i<5;i++)rect(x,159+11*i,32,.71,0,'#e3b993');
     rect(x+5,154,22,58,1,gold);rect(x+6,154,20,58,1,gx<26?'#bc486a':'#429e97');
     for(let i=0;i<5;i++){
       gem(x+16,159+i*12,5,3,cream);gem(x+16,159+i*12,3,2,gold);
     }
     for(const u of [x-3,x+35]){
       rect(u-2,156,4,54,1,gold);rect(u-1,156,2,54,1,light);
       for(const v of [157,207]){
         rect(u-4,v-4,8,8,2,ink);rect(u-3,v-4,6,6,2,gold);oval(u,v-2,2.63,2.6,light);
       }
     }
   }
 }
 return {streetscape,stoops,room,palace,mat,rug};
})();
