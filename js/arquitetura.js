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
 const fountain=Object.freeze({x:Planta51.largo.x*16,y:Planta51.largo.y*16});
 const streets=Planta51.calcadas;
 function streetscape(c){
   c.save();c.scale(1/16,1/16);
   const {rect,border,oval,gem,compass,poly,flower}=kit(c);
   const paving=(x,y,w,h,rad,royal)=>{
     c.save();
     rect(x-1,y+1.6,w+2,h+1,rad+1,'#91604966');
     rect(x-1,y-.55,w+2,h+1.55,rad+1,'#b77568');
     rect(x,y,w,h,rad,royal?'#e5b49e':'#daa892');
     c.clip();
     // As juntas seguem o mapa, então praça, ruas e soleiras se alinham.
     c.beginPath();c.rect(x,y,w,h);c.fillStyle=Ruas.piso(c,'laje',16);c.fill();
     Ruas.manchas(c,x,y,w,h,Math.ceil(w*h/820),Math.round(x+y*3),16);
     border(x+1.15,y+1.15,w-2.3,h-2.3,rad-1,'#fff0c9',2.7);
     border(x+3.63,y+3.63,w-7.26,h-7.26,rad-3,'#cc8d7e',1);
     c.restore();
   };
   for(const [l,t,r,b,open,frieze]of streets){
     const x=l*16,y=t*16,w=(r-l)*16,h=(b-t)*16;
     paving(x,y,w,h,10,false);
     // Calçadas de cantaria. As bordas mais largas da praça delimitam
     // as vitrines. O friso de ladrilhos muda de cor em cada rua.
     const market=t<12;
     const band=market?14:6.35,n=Math.round((w-12)/(market?13:9)),step=(w-12)/n;
     for(const side of [-1,1]){
       c.save();c.translate(x,side<0?y:y+h);if(side>0)c.scale(1,-1);
       rect(5,2,w-10,band+1,1.75,'#ca8f75');
       for(let i=0;i<n;i++){
         const u=6+i*step;
         rect(u+.15,2.23,step-.32,band-.27,.64,i%4===2?'#ffe0b6':i%3===1?'#fbd1ab':'#ffe9c9');
         rect(u+.58,2.31,step-1.17,.75,.28,'#fff6db');
         if(i%4===1){
           const a=u+step/2,b=2+band*.5,d=market?3.65:1.7;
           gem(a,b,d,d,frieze);gem(a,b,d*.54,d*.54,'#ffe2ad');
         }
       }
       rect(6,band+2.51,w-12,.75,.3,'#fff1d1');
       if(market){
         rect(8,band+4.04,w-16,.84,.35,frieze);
         for(let i=0;i<n;i++)gem(6+step*(i+.5),band+4.42,1.59,1.49,i%2?gold:cream);
       }
       c.restore();
     }
     if(market){
       // Alameda central rebaixada: paralelepípedos rosados entre duas guias.
       const ax=(l+1.5)*16,ay=12.85*16,aw=(r-l-3)*16,ah=3.25*16;
       rect(ax-3.4,ay-2.2,aw+7.4,ah+6,15,'#8f554b4d');
       rect(ax-3.2,ay-3.2,aw+6.4,ah+6.4,15,'#c48d79');
       rect(ax-3.2,ay-3.6,aw+6.4,ah+6.1,15,'#fff3dc');
       rect(ax-.6,ay-.9,aw+1.2,ah+1.5,12.6,'#a9695f');
       c.save();c.beginPath();c.roundRect(ax,ay,aw,ah,12);c.clip();
       rect(ax,ay,aw,ah,0,Ruas.piso(c,'rosa',16));
       Ruas.manchas(c,ax,ay,aw,ah,62,417,16);
       // A guia do fundo e a da esquerda fazem sombra no calçamento.
       rect(ax,ay,aw,1.9,0,'#7a3f4a2e');rect(ax,ay,1.9,ah,0,'#7a3f4a2e');
       c.restore();
       for(let i=1;i<r-l-3;i++)for(const y of [ay-3.4,ay+ah+.6])rect(ax+i*16-.3,y,.6,2,.2,'#dcae95');
       // Pequenos mosaicos entre as vitrines repetem o motivo da rosa dos ventos da fonte.
       for(let center=l+4.5;center<r-3;center+=6.5){
         const a=center*16,b=14.47*16;
         for(const [r,color] of [[14,'#d4957b'],[13.2,cream],[11.7,'#ebb58d'],[10.7,'#ffdfb8']])oval(a,b,r,r,color);
         c.save();c.translate(a,b);
         for(let i=0;i<8;i++){
           c.rotate(Math.PI/4);gem(0,6,1.62,i%2?3:4.38,i%2?'#fff5d9':'#c67569');
         }
         oval(0,0,3,3,cream);oval(0,0,1.83,1.83,gold);c.restore();
       }
     }
     for(const [i,j,W,H] of open){
       const a=i*16,d=j*16,u=W*16,v=H*16;
       // A rua entra na calçada com as mesmas pedras e termina numa soleira.
       const deitada=i-l<1.5||i+W>r-.5,tiras=deitada?[[a,d-1.3,u,2.2],[a,d+v-.9,u,2.2]]:[[a-1.3,d,2.2,v],[a+u-.9,d,2.2,v]];
       rect(a,d,u,v,1,Ruas.piso(c,'mel',16));
       for(const [q,z,g,k] of tiras){rect(q+.5,z+.7,g,k,.8,'#9a62554d');rect(q,z,g,k,.8,'#fff3dc')}
     }
   }
   // Rotatória da fonte: disco de pedra que recebe a alameda e a Rua de Baixo.
   {
     const {x:fx,y:fy}=fountain,R=Planta51.largo.r*16;
     oval(fx+.6,fy+1.8,R+2.6,R+2.6,'#8f554b55');oval(fx,fy,R+2.2,R+2.2,'#c48d79');oval(fx,fy-.6,R+1.8,R+1.8,'#fff3dc');
     c.beginPath();c.arc(fx,fy,R-1.4,0,Math.PI*2);c.fillStyle=Ruas.piso(c,'rosa',16);c.fill();
     Ruas.manchas(c,fx-R*.7,fy-R*.7,R*1.4,R*1.4,9,733,16);
     // Anéis de pedra em leque ao redor da fonte.
     oval(fx+1.2,fy+1.8,47.2,47.2,'#8f554b55');oval(fx,fy,46.8,46.8,'#c48d79');oval(fx,fy-.5,46.2,46.2,'#fff3dc');
     for(const [de,ate,n,tons] of [[38.6,44,44,['#f1b8a4','#f7cfb8','#eaa99a','#f4c3b0']],[32.4,37.8,36,['#fff0d6','#fbdcc0','#ffe9cd']]]){
       oval(fx,fy,ate+.7,ate+.7,'#b97f70');
       for(let i=0;i<n;i++){
         const a=i*Math.PI*2/n,b=a+Math.PI*2/n-.75/de,meio=(a+b)/2;
         const arco=(r0,r1,k)=>{c.beginPath();c.arc(fx,fy,r1,a,b);c.arc(fx,fy,r0,b,a,true);c.closePath();c.fillStyle=k;c.fill()};
         arco(de,ate,tons[(i*5+(i%3))%tons.length]);
         // Quina clara nas pedras viradas para a luz, escura nas opostas.
         const l=-Math.cos(meio)*.55-Math.sin(meio)*.83;
         arco(l>0?ate-.9:de,l>0?ate:de+.9,l>0?'#fffaf0b0':'#fffaf070');
       }
       oval(fx,fy,de,de,'#fff3dc');
     }
     for(let i=0;i<8;i++){
       const a=i*Math.PI/4+Math.PI/8,x=fx+Math.cos(a)*41.3,y=fy+Math.sin(a)*41.3;
       oval(x,y,3.5,3.5,'#b9685f');oval(x,y,3,3,cream);flower(x,y,1.25,'#e2637f');
     }
   }
   // O chão já recebe a inclinação da câmera. O círculo precisa nascer redondo.
   compass(fountain.x,fountain.y,32,1);
   // Jardim de entrada. O eixo do mosaico coincide com a maçaneta dupla.
   c.save();c.translate(Planta51.MEIO*16,12*16);
   paving(-120,-2,240,97,17,true);
   rect(-25,1,50,95,2,'#be706c');
   rect(-24.3,1,48.6,95,1,cream);
   rect(-21.8,0,43.6,96,1,'#d39273');
   for(let j=0;j<9;j++)for(let i=0;i<3;i++)rect(-20.77+i*14,j*10.76,13.65,10.41,.38,(i+j)%2?'#ffead3':'#fff0da');
   for(const s of [-1,1]){
     for(let j=0;j<5;j++)gem(s*23,13+j*18.6,1,1.52,rose);
     {
       const x=s*68-30,v=5;
       rect(x,v+2,60,12,6,'#ba8160');rect(x,v,60,12,6,cream);rect(x+1,v+1,58,9,5,'#588b57');
       // A sebe em relevo vem de Quintais. Evita duas fileiras coincidentes.
       rect(x+1,v+1,58,5.4,3,'#739f59');
     }
   }
   compass(0,54,21.3,1);
   // Dois canteiros-mosaico nas alas da praça, um espelho do outro.
   for(const s of [-1,1]){compass(s*74,58,17,1);for(const v of [32,84])gem(s*74,v,3.4,3.4,'#d97a80')}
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
     const walk={galinheiro:80}[b.id]||0;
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
 // H inclui os 32 da parede. Os quartos do fundo e o salão têm o piso mais comprido.
 function room(id,wi,fi,walls,floors,H=160){
   return cached(id,wi+'_'+fi+'_'+H,192,H,c=>{
     const {rect,border,poly,gem,oval,flower,compass}=kit(c);
     const [type,a,b]=floors[fi],[base,stripe]=walls[wi],royal=id==='trono';
     const accent=({quarto:'#cc5782',trono:berry,cozinha:'#d78258',banho:'#429a9c',brinquedos:'#9b67bb',biblioteca:'#5378ae',casal:'#5a6bc4'})[id];
     rect(0,0,192,H,0,b);
     c.save();c.beginPath();c.rect(0,31,192,H-31);c.clip();
     if(type==='wood'){
       for(let y=30;y<H;y+=10)for(let x=-((y/10)%3)*16;x<192;x+=48){
         rect(x+.21,y+.28,47.56,9.45,.72,a);
         rect(x+.4,y+.55,47,.8,.35,'#fff4cf55');
         if((x+y)%3)rect(x+9,y+6,24,.45,.2,'#93442119');
       }
     }else if(fi===5){
       rect(0,30,192,H-30,0,'#ecd2c7');
       for(let x=-12;x<192;x+=24)for(let y=21;y<H+8;y+=18){
         poly(((x+12)/24+(y-21)/18)%2?'#fff7ea':'#ffeddf',x+5,y+.32,x+19,y+.32,x+23.7,y+4,x+23.7,y+14,x+19,y+17.7,x+5,y+17.7,x+.3,y+14,x+.3,y+4);
         gem(x,y,4.6,3.6,'#d4a698');gem(x,y,3.8,2.92,'#f7d0be');gem(x,y,1,1,cream);
       }
     }else for(let x=0;x<12;x++)for(let y=0;y<H/16;y++){
       rect(x*16+.18,y*16+.18,15.64,15.64,.85,(x+y)%2?a:b);
       rect(x*16,y*16,16,16,0,'#fffbf151');
     }
     // Leve reflexo do sol das janelas sobre o piso.
     for(const x of royal?[61,131]:[46,146]){
       poly('#ffffff43',x-13,30,x+16,30,x-20,143,x-64,143);
       poly('#ffffff4d',x-8,30,x-3,30,x-48,137,x-55,137);
     }
     border(5,35,182,H-41,15,'#bd857458',1.85);
     border(7,37,178,H-45,13,'#fff5d2',1.35);
     if(royal){
       // Medalhões nas duas pontas do salão e uma passadeira real da porta até o trono.
       for(const y of [118,214])for(const x of [40,152])compass(x,y,19,.6);
       for(const x of [14,178])for(const y of [46,H/2+16,H-16]){gem(x,y,4,4,gold);gem(x,y,2,2,light)}
       oval(96,71,47,29,'#8a40523a');oval(96,69,46,28,'#d79d62');oval(96,68,44.6,26.8,cream);oval(96,67.4,39,22.6,'#f3cfa6');oval(96,67,37.6,21.6,light);
       rect(73,62,46,H-62,3,'#7d2540');rect(74,62,44,H-62,2.6,'#ffcb72');rect(76,62,40,H-62,1.6,berry);
       rect(79,62,34,H-62,0,'#d13f64');rect(80.2,62,31.6,H-62,0,'#c23259');
       for(let y=74;y<H-6;y+=17){gem(96,y,3.3,4.8,'#ffcf7d');gem(96,y,1.7,2.6,'#fff0c4');for(const i of [-1,1])gem(96+i*11,y+8.5,1.5,2.1,'#f0899b')}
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
 // Tapetes com figura. A forma comprada na loja é a mesma que fica no chão.
 const formas51={
   tapeteredondo(c){
     const {oval,flower,gem}=kit(c);
     oval(0,1,23.4,17.6,'#63345240');oval(0,0,23.4,17.4,'#fff1dc');
     for(let i=0;i<20;i++)oval(Math.cos(i*.3142)*22.3,Math.sin(i*.3142)*16.4,2.1,1.8,i%2?'#f58bb0':'#ffc3d6');
     oval(0,0,20.8,15.2,'#ee7ba3');oval(0,0,18.6,13.4,'#ffd6e2');oval(0,0,13.4,9.6,'#f59cbb');oval(0,0,12,8.5,'#fff3e6');
     for(let i=0;i<8;i++)gem(Math.cos(i*.7854)*16,Math.sin(i*.7854)*11.5,1.4,1.5,'#e2567f');
     flower(0,0,4.2,'#ee6a94');
   },
   tapetecoracao(c){
     const traco=(k,q)=>{
       c.save();c.scale(q,q*.94);c.beginPath();c.moveTo(0,15.5);
       c.bezierCurveTo(-23,1,-17,-15.5,-7.5,-13.5);c.bezierCurveTo(-3.4,-12.8,-1,-10.5,0,-7.4);
       c.bezierCurveTo(1,-10.5,3.4,-12.8,7.5,-13.5);c.bezierCurveTo(17,-15.5,23,1,0,15.5);
       c.closePath();c.fillStyle=k;c.fill();c.restore();
     };
     c.translate(0,1);traco('#63345240',1.02);c.translate(0,-1);
     traco('#fff1dc',1);traco('#e4487a',.9);traco('#ffc9d8',.8);traco('#f2739a',.73);
     c.fillStyle='#ffffff8c';c.beginPath();c.ellipse(-6.4,-6.6,3.1,1.7,-.6,0,7);c.fill();
   },
   tapetenuvem(c){
     const {oval}=kit(c),bolhas=[[-14,3,8.4,7.4],[-6,-4.6,9.4,8.4],[6,-5.6,9.6,8.6],[14.4,2,8.4,7.6],[4.5,5,10.4,8.2],[-5,5.4,10,8]];
     for(const [q,k,dy] of [[1.3,'#63345233',1],[1.3,'#7fb9e6',0],[.55,'#e8f6ff',0],[-.5,'#ffffff',-.5]])for(const [x,y,a,b] of bolhas)oval(x,y+dy,a+q,b+q,k);
     for(const [x,y,k] of [[-11,3,'#ff9fbd'],[11,3,'#ff9fbd']])oval(x,y,2.3,1.5,k);
     c.strokeStyle='#5b6d9b';c.lineWidth=1.05;c.lineCap='round';
     for(const x of [-5.6,5.6]){c.beginPath();c.arc(x,0,2.3,.3,Math.PI-.3);c.stroke()}
     c.beginPath();c.arc(0,2.4,2.3,.35,Math.PI-.35);c.stroke();
   },
   tapeteurso(c){
     const {oval}=kit(c),pelo='#c78854',claro='#f6d9ae',escuro='#6a3b2e';
     oval(0,1.2,19.6,14.6,'#63345240');
     for(const d of [-1,1]){oval(d*13.6,-11,6.4,5.4,escuro);oval(d*13.6,-11,5.6,4.6,pelo);oval(d*13.6,-10.6,3.2,2.6,'#f4a9a0')}
     oval(0,0,19.6,14.4,escuro);oval(0,0,18.7,13.5,pelo);oval(0,-1.5,17,11,'#d59a63');
     oval(0,4.6,8.6,6,claro);oval(0,2,3.1,2.1,escuro);oval(-.9,1.4,.9,.5,'#fff');
     for(const d of [-1,1]){oval(d*7.6,-2.6,1.9,2.3,escuro);oval(d*7.6-.6,-3.4,.65,.7,'#fff');oval(d*12,3.6,2.8,1.8,'#f09a8c')}
     c.strokeStyle=escuro;c.lineWidth=1;c.lineCap='round';
     for(const d of [-1,1]){c.beginPath();c.arc(d*2,5.2,2,.3,Math.PI-.3);c.stroke()}
   }
 };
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
   if(formas51[id]){
     c.save();c.translate(x*16+(id==='tapetecoracao'?16:24),(y+1)*16-(id==='tapetecoracao'?15:18));c.rotate(angle);formas51[id](c);c.restore();return true;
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
   for(let j=0;j<13;j++)for(const x of [82,96])rect(x,30+j*10,13.6,9.5,2,cream);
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
   const visible=(x,y,w,h)=>!view||x+w>=view.x-10&&x<=view.x+view.w+10&&y+h>=view.y-10&&y<=view.y+view.h+10;
   // Uma fundação para toda a casa. As paredes cortadas deixam ver os dois
   // lados da soleira, inclusive quando a câmera acompanha uma travessia.
   rect(-4,-4,824,349,10,'#54384478');
   rect(-4,-5,824,345,9,'#ac6861');rect(-3,-5,822,343,9,cream);
   rect(0,0,816,336,3,'#e6bf95');
   for(const r of rooms.slice(0,6)){
     const x=r.x*16,y=r.y*16;
     if(visible(x,y,192,160))c.drawImage(getRoom(r.id),x,y,192,160);
   }
   if(visible(416,0,400,160)){
     if(!anim)c.drawImage(cached('patio','stone',400,160,terrace),416,0,400,160);
     for(let i=0;i<32;i++){
       const u=Math.sin(i*51)*52,v=Math.cos(i*31)*31;
       if((u/63)**2+(v/36)**2<1){
         const x=712+u+Math.sin(t+i)*2,y=87+v;
         oval(x,y,2+i%4,.53,i%2?'#baffff':'#77e6f3');oval(x-1,y-.56,1.82,.35,light);
       }
     }
     c.save();c.translate(0,-176);water(c,t);c.restore();
     stamp(c,'moveis',23,735+Math.sin(t)*3,94+Math.sin(t*2)*1.3,19,19);
   }
   // Rodameios e acabamento das paredes, com o mesmo nível em toda a ala.
   const wall=(x,y,w,h)=>{
     rect(x+2,y+3,w+3,h+3,1,'#7033472e');
     for(const [a,d,col] of [[0,0,'#ad7564'],[.7,1,'#cd976c'],[1.3,2,cream],[2.4,3.2,light],[4,4,'#ffe3ba']])
       rect(x+a,y+a,w-a*2,h-d-a,1,col);
   };
   function foot(x,y){
     rect(x-6,y-2,12,5,1.2,'#ae7056');rect(x-6,y-3,12,4,.8,gold);
     rect(x-5.5,y-3,11,3,.8,light);gem(x,y-1.7,2,1.18,'#dd966d');
   }
   function stone(x,y,w,h){
     rect(x,y,w,h,0,'#e4bc94');
     for(let i=0;i<w-1;i+=16)for(let j=0;j<h-1;j+=11)
       rect(x+i+.22,y+j+.25,Math.min(15.56,w-i-.44),Math.min(10.5,h-j-.5),.43,(i+j)%2?'#ffe9ce':'#fff1d8');
   }
   let start=0;
   for(const gx of [...passages,51]){
     wall(start,160,gx*16-start,16);start=gx*16+32;
   }
   for(const [x,y] of [[200,0],[408,0],[200,176],[408,176],[616,176]]){
     if(!visible(x-10,y,20,160))continue;
     wall(x-8,y,16,94);wall(x-8,y+130,16,30);
     stone(x-8,y+94,16,36);
     for(const u of [y+93,y+131])foot(x,u);
     for(const a of [-1,1]){
       const u=x+7*a;
       rect(u-1,y+96,2,32,.3,'#c08359');
       rect(u-.6,y+96,.95,32,.3,light);
     }
     poly('#78384921',x-7,y+96,x+7,y+96,x+15,y+102,x-2,y+102);
   }
   for(const gx of passages){
     const x=gx*16;
     if(!visible(x,154,32,58))continue;
     stone(x,156,32,52);
     for(const a of [-1,1]){
       const edge=x+16+16*a,u=edge+3*a;
       poly('#7c42332b',edge,156,edge+5,159,edge+5,209,edge,209);
       // Vistas laterais dos batentes e das duas folhas totalmente abertas.
       poly('#cf966f',edge,159,edge-3*a,166,edge-3*a,187,edge,206);
       rect(u-2.9,159,5.8,49,1,'#c38263');
       rect(u-2.15,159,4.3,47,1,'#ffe3b5');
       rect(u-1.76,161,1.15,44,.42,light);
       for(const i of [161,175,202,205])rect(u-3.5,i,7,1.67,.3,gold);
       rect(edge-1.3,169,2.6,25,.7,gx>25?'#438985':'#9b3f59');
       oval(edge-a*1.75,189,1.45,1.43,gold);oval(edge-a*2,188.7,.72,.67,light);
       foot(u,208);
     }
     for(const j of [157,206])rect(x,j,32,.92,0,gold);
     poly('#ffffff50',x+2,158,x+29,158,x+42,214,x+13,214);
   }
 }

 // Vitrines e objetos de trabalho distinguem a atividade de cada loja.
 const displays={
   hortela:['girassol','regador','#3c9779'],canela:['cupcake','livros','#d76444'],
   melodia:['harpa','creme','#925bc3'],cometa:['trem','vestido','#317bbf'],
   cedro:['livros','planta','#aa5a42'],amora:['rosquinha','flores','#d4507a'],
   boutique:['vestido','presente','#e66995'],doceria:['cupcake','morango','#e34964'],
   moveis:['cadeira','livros','#428ca6'],floricultura:['girassol','regador','#499e67'],
   autos:['carrinho','trem','#277b97'],galinheiro:['ovo','milho','#ce3927'],escola:['livros','globo','#ef9927'],
   pomar:['maca','laranja','#88ae33'],bombons:['rosquinha','rosquinhaCacau','#b14767'],
   estufa:['flores','planta','#399681'],sucos:['laranja','morango','#fa852c'],
   gelato:['shampoo','creme','#9693ce'],venda:['cesta','maca','#719e53'],
   cogumelo:['cogumelo','folhinha','#cd4436'],arvore:['trem','livros','#4b9c54'],
   conservatorio:['harpa','piano','#a657ab'],casinha:['vestido','flores','#9263bc']
 };
 function shop(c,id){
   const [item,other,color]=displays[id];
   const {poly,rect,oval,border,gem}=kit(c);
   const tint=Volume.css(Volume.shade(color,.68));
   // Um tapete tecido no centro e uma pequena vitrine sob cada janela.
   if(id==='galinheiro'){
     for(let x=0;x<160;x+=8){
       rect(x,1,8,29,0,x%16?'#c34932':'#dd5238');
       rect(x,1,.7,29,0,'#8f3f30');
     }
     for(const y of [1,26])rect(0,y,160,3,0,cream);
     for(const x of [7,153]){
       for(let i=0;i<3;i++){
         const y=41+21*i,u=x+(x===7?1:-1)*i;
         oval(u,y+8,18,9,'#d89235');
         for(let j=0;j<27;j++){
           const a=j*1.18;
           poly(j%2?'#fbc23b':'#ffe270',u,y+9,u+Math.sin(a)*19,y+8+Math.cos(a)*9,u+Math.sin(a+.35)*15,y+6+Math.cos(a)*7);
         }
       }
     }
   }else{
     oval(80,89,42,21,'#79516130');oval(80,87,42,21,color);
     oval(80,87,41.3,20.3,cream);oval(80,87,40.45,19.64,tint);
     oval(80,87,38.3,18.53,color);oval(80,87,37.7,18.04,tint);
     for(let i=0;i<16;i++){
       const a=i*Math.PI/8;
       gem(80+32*Math.cos(a),87+14*Math.sin(a),1.93,1.24,light);
     }
     for(const side of [-1,1]){
       const x=80+side*67;
       rect(x-12,38,24,6,1.7,'#965345');rect(x-12,37,24,4,1.7,cream);
       rect(x-11,39,22,1,.4,color);
       for(let j=-1;j<=1;j++)Objetos.fit(c,Objetos.model(j?item:other),x+j*7,34,7,9);
     }
   }
   // O brasão único, já projetado em Interiores.walls, fica livre para a placa.
   for(const s of [-1,1]){
     const u=80+s*76;
     rect(u-3,0,6,33,.56,'#b7704a');rect(u-2.5,0,4.3,33,.45,cream);
     for(const j of [2,28,31])rect(u-4,j,8,1.9,.64,gold);
   }
   // Feixe de sol, recortado no chão.
   for(const u of [38,122])for(const d of [-11,2]){
     poly('#fffcdd29',u+d,32,u+d+12,32,u+d+42,102,u+d+30,102);
   }
 }
 function desk(c,id,t){
   const [item,other,color]=displays[id],{rect,oval,gem}=kit(c);
   oval(80,62,34,4,'#72302e36');
   if(id==='galinheiro'){
     for(const x of [57,101]){
       Volume.put(c,Vale.image('feno'),x,55,.63);
       const im=Objetos.model(x<80?item:other,Vista.angle);
       Objetos.fit(c,im,x,43+Math.sin(t*2+x)*.66,14,16);
     }
     for(const y of [52,58])rect(48,y,64,2.4,.72,'#ad572c');
     for(let x=49;x<=111;x+=6)rect(x,50,3,13,.72,cream);
     for(const x of [48,108])rect(x,47,4,16,1.45,'#f6d690');
     for(let x=77;x<=83;x+=3)Objetos.fit(c,Objetos.model(item),x,59,4,5);
   }else{
     rect(50,49,60,14,2,'#91563b');rect(51,48,58,14,1.2,color);
     for(let j=0;j<3;j++){
       rect(52+j*19,51,17.5,9,1,cream);
       rect(53+j*19,52,15.5,7,.83,Volume.css(Volume.shade(color,.41)));
       gem(61+j*19,55.5,2.27,2.42,gold);
     }
     rect(48,44,64,7.6,2,'#b26b42');rect(48,43,64,7.6,2,cream);
     rect(49,43,62,5.3,1.6,light);
     for(const x of [56,103])Objetos.fit(c,Objetos.model(x===56?item:other),x,43+Math.sin(t+x)*.37,11,11);
   }
 }

 function patio(c,t,water,anim=false){
   const {oval}=kit(c);
   if(!anim)c.drawImage(cached('patio','stone',400,160,terrace),416,0,400,160);
   if(!anim)return;
   for(let i=0;i<32;i++){
     const u=Math.sin(i*51)*52,v=Math.cos(i*31)*31;
     if((u/63)**2+(v/36)**2<1){
       const x=712+u+Math.sin(t+i)*2,y=87+v;
       oval(x,y,2+i%4,.53,i%2?'#baffff':'#77e6f3');oval(x-1,y-.56,1.82,.35,light);
     }
   }
   c.save();c.translate(0,-176);water(c,t);c.restore();
 }
 return {fountain,streets,streetscape,stoops,room,palace,mat,rug,shop,desk,patio,displays,kit,crown};
})();
