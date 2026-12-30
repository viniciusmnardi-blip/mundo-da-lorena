// A mesma carroceria da pista, na escala do tabuleiro. Os pontos de toque
// vêm da malha em coordenadas locais e passam pela mesma projeção do carro.
const Garagem46=(()=>{
 const catalog={
   pintura46:['PINTURA DO JAPA','Escolha uma cor e passe o dedo nas estrelinhas.'],
   adesivos46:['ADESIVOS DE CORRIDA','Arraste o adesivo até a figura que combina.'],
   lavagem46:['LAVA-RÁPIDO','Escolha a ferramenta que brilha. Segure o dedo nas manchas.']
 };
 const keys=Object.keys(catalog);
 const colors=[0x8fed42,0x24c0fb,0xff7348,0xffc733,0x994de5,0xf8509d];
 const decals=['#ffc429','#ff547f','#4b57df','#ff7530','#0bc4b2'];
 let profile=()=>null;
 const shade=i=>i===4?0xffcd38:0x8241ca;
 const paint=()=>colors[profile()?.tinta46]??colors[0],accent=()=>shade(profile()?.tinta46);
 const rgb=n=>'#'+n.toString(16).padStart(6,'0');
 const angle=.18,scale=10.7,tau=Math.PI*2;
 function project([x,y,z]){
   const u=Math.cos(angle),v=Math.sin(angle);
   return [360+scale*(x*u-y*v),260+scale*(.6*(y*u+x*v)-.8*z)];
 }
 const panels={
   body:[[ -15,7,9],[-4,10,6],[6,10,6],[16,5,8]],
   wing:[[-21,-6,15.5],[-21,6,15.5]],
   door:[[-5,10,6],[4,10,6]],
   roof:[[-2,-5,16.45],[-2,4,16.45]],
   hood:[[12,0,9],[19,0,9]],
   rim:[[-14,11,4.5],[14,11,4.5]]
 };
 const panelNames={body:'Carroceria',wing:'Aerofólio',door:'Porta',roof:'Teto',hood:'Capô',rim:'Rodas'};
 const order=[
   ['body'],['body','wing'],['body','rim','door'],
   ['body','rim','hood','roof','wing'],['body','rim','door','hood','roof','wing']
 ];
 const spots=[[0,10,6],[16,0,9],[-12,6,10],[-2,0,16.45],[14,11,4.5],[-14,11,4.5],[-21,0,15.5],[8,-2,12]].map(project);
 const stickerSpots=[[0,10,6],[16,0,9],[-16,4,10],[-2,0,16.45],[6,10,6]].map(project);
 const styles=['Espuma','Escova','Água','Secar'];
 const verbs=['Cubra a sujeira com espuma.','Esfregue as manchas com a escova.','Enxágue a espuma com água.','Seque as gotinhas com o pano.'];
 const nearby=(x,y,pt,r)=>Math.hypot(x-pt[0],y-pt[1])<=r;
 const finishPoint=[360,418];
 const tool=(i,total)=>[360+(i-(total-1)/2)*Math.min(142,648/total),418];
 function create(id,level=1,random=Math.random){
   const g={id,level,time:0,hold:null,choice:-1,stage:0,ready:false,win:false,placed:[],glow:[],body:profile()?.tinta46||0,parts:{},warn:0};
   if(id==='pintura46'){
     g.steps=order[level-1];g.body=-1;
   }else if(id==='adesivos46'){
     // Dois adesivos já no primeiro nível: um só acabava antes de a brincadeira começar.
     const n=Math.min(5,2+level),first=Math.floor(random()*n);
     g.deck=Array.from({length:n},(_,i)=>(first+i)%n);
     g.steps=Array.from({length:[2,3,4,4,5][level-1]},(_,i)=>g.deck[n-1-i]);
   }else{
     g.steps=level===1?[2]:level===2?[0,2]:level===3?[0,1,2]:[0,1,2,3];
   }
   prepare(g);
   return g;
 }
 function prepare(g){
   g.choice=-1;g.warn=0;g.touchPass=false;
   if(g.stage>=g.steps.length){g.ready=true;return}
   g.part=g.steps[g.stage];
   const paint=g.id===keys[0],sticker=g.id===keys[1];
   g.tools=paint?colors.map((_,i)=>i):sticker?g.deck:g.steps;
   g.points=paint?panels[g.part].map(project):sticker?[stickerSpots[g.stage]]:spots.slice(0,g.level+2);
   g.values=g.points.map(()=>0);
 }
 // A equipe mantém o verde e o roxo. Nos dois primeiros níveis, a tinta
 // da carroceria vira detalhe nos aros do carro exposto fora da oficina.
 function prize(g){return g.parts.rim===undefined?g.body:colors.indexOf(g.parts.rim)}
 function hint(g){
   if(g.win)return 'Conseguiu!';
   if(g.ready)return 'Toque na bandeira para entregar o carro.';
   if(g.id===keys[0])return g.choice<0?(g.stage?'Escolha outra tinta para a parte marcada.':catalog[g.id][1]):'Passe a tinta em todas as estrelas.';
   if(g.id===keys[1])return g.touchPass?'Alise o adesivo seguindo a seta.':catalog[g.id][1];
   return g.choice<0?catalog[g.id][1]:g.part===1?verbs[1]:verbs[g.part]+' Segure o dedo em cada marca.';
 }
 function status(g){
   if(g.ready)return g.id===keys[0]?'A cor vai para os aros da pista!':g.win?'Prontinho!':'Carro pronto!';
   return (g.id===keys[0]?panelNames[g.part]:g.id===keys[1]?'Adesivo':styles[g.part])+'  '+(g.stage+1)+' / '+g.steps.length;
 }
 function sparkle(g,[x,y]){g.glow.push({x,y,time:g.time})}
 function next(g){
   if(g.id===keys[0]){
     if(g.part==='body')g.body=g.choice;
     else g.parts[g.part]=colors[g.choice];
   }
   if(g.id===keys[1])g.placed.push(g.part);
   g.stage++;g.hold=null;prepare(g);
 }
 function hit(g,x,y){return g.tools.findIndex((_,i)=>nearby(x,y,tool(i,g.tools.length),53))}
 function down(g,x,y,id=0){
   if(g.win||g.hold)return;
   const d=g.hold={id,x,y,ox:x,oy:y};
   if(g.ready){d.finish=nearby(x,y,finishPoint,94);return}
   if(g.touchPass){
     const [u,v]=g.points[0];d.smooth=nearby(x,y,[u-43,v],49);return;
   }
   const i=hit(g,x,y);
   if(i>=0){
     const picked=g.tools[i];
     if(g.id===keys[2]&&picked!==g.part||g.id===keys[1]&&g.placed.includes(picked)){g.warn=g.time+.6;g.nega={k:picked,t:g.time};g.hold=null;return}
     g.choice=picked;d.fromTool=true;
   }else if(g.choice<0){g.warn=g.time+.55;g.hold=null;return}
   if(g.id===keys[0])fill(g,x,y,1);
 }
 function fill(g,x,y,value){
   if(g.choice<0||g.ready)return;
   g.points.forEach((pt,i)=>{
     if(g.values[i]>=1||!nearby(x,y,pt,g.id===keys[0]?49:45))return;
     g.values[i]=Math.min(1,g.values[i]+value);
     if(g.values[i]>=1)sparkle(g,pt);
   });
   if(g.values.every(v=>v>=1))next(g);
 }
 function move(g,x,y,id=0){
   const d=g.hold;
   if(!d||d.id!==id||g.ready)return;
   const dx=x-d.x,dy=y-d.y,len=Math.hypot(dx,dy);
   d.x=x;d.y=y;
   if(g.touchPass||g.id===keys[1]||g.choice<0)return;
   // Interpolar o gesto evita pular pontos nos celulares mais lentos.
   const n=Math.ceil(Math.min(len,1200)/10);
   if(g.id===keys[2]&&g.part!==1){
     // Passar por cima também vale: o jato, a espuma e o pano limpam por onde andam.
     for(let i=n-1;i>=0&&g.hold;i--)fill(g,x-dx*i/n,y-dy*i/n,Math.min(len/n,10)/96);
   }
   if(g.id===keys[0]||g.part===1){
     for(let i=n-1;i>=0&&g.hold;i--)fill(g,x-dx*i/n,y-dy*i/n,g.id===keys[0]?1:Math.min(len/n,10)/124);
   }
 }
 function up(g,x,y,id=0,cancel=false){
   const d=g.hold;if(!d||d.id!==id)return;
   if(cancel){g.hold=null;return}
   move(g,x,y,id);if(!g.hold)return;
   g.hold=null;
   if(g.ready){
     if(d.finish&&nearby(x,y,finishPoint,94)){g.win=true;for(const q of [[250,330],[360,300],[470,330]])sparkle(g,q)}
     return;
   }
   if(g.id!==keys[1])return;
   const [u,v]=g.points[0];
   if(g.touchPass){
     if(d.smooth&&x-d.ox>54&&x>u+13&&Math.abs(y-v)<68){sparkle(g,[u,v]);next(g)}
     else g.warn=g.time+.5;
   }else if(g.choice===g.part&&nearby(x,y,[u,v],68)){
     sparkle(g,[u,v]);
     if(g.level>=3){g.touchPass=true;g.choice=-1}
     else next(g);
   }else if(!nearby(x,y,[d.ox,d.oy],17)||!d.fromTool){if(d.fromTool&&g.choice!==g.part&&nearby(x,y,[u,v],68))g.erros=(g.erros||0)+1;g.choice=-1;g.warn=g.time+.58}
 }
 function tick(g,dt){
   dt=Math.max(0,Math.min(.1,dt));
   g.time+=dt;
   g.glow=g.glow.filter(p=>g.time-p.time<.65);
   if(g.hold&&g.id===keys[2]&&!g.ready&&g.part!==1)fill(g,g.hold.x,g.hold.y,dt/.29);
 }
 function draw(c,g){
   const width=c.canvas?.width||720;
   c.save();c.scale(width/720,width/720);
   const t=g.time,white='#fffdf1',dark='#28324e',gold='#ffce38',teal='#12bbaa';
   function path(ink,edge,w=3){
     if(ink){c.fillStyle=ink;c.fill()}
     if(edge){c.lineWidth=w;c.strokeStyle=edge;c.stroke()}
   }
   function box(x,y,w,h,r,color,edge,b){
     c.beginPath();c.roundRect(x,y,w,h,r);path(color,edge,b);
   }
   function dot(x,y,r,color,edge,w,ry=r){
     c.beginPath();c.ellipse(x,y,r,ry,0,0,tau);path(color,edge,w)
   }
   function poly(p,color,edge,w){
     c.beginPath();for(let i=0;i<p.length;i+=2)c[i?'lineTo':'moveTo'](p[i],p[i+1]);
     c.closePath();path(color,edge,w)
   }
   function line(p,color,w){
     c.beginPath();for(let i=0;i<p.length;i+=2)c[i?'lineTo':'moveTo'](p[i],p[i+1]);path(null,color,w)
   }
   function text(s,x,y,size,color){
     c.font='900 '+size+'px Nunito, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.fillText(s,x,y)
   }
   function gradient(y,h,a,b){
     const f=c.createLinearGradient(0,y,0,y+h);f.addColorStop(0,a);f.addColorStop(1,b);return f;
   }
   function star(x,y,r,color,edge,w){
     const p=[];
     for(let i=0;i<10;i++){const a=i*Math.PI/5,l=i%2?r*.5:r;p.push(x+Math.sin(a)*l,y-Math.cos(a)*l)}
     poly(p,color,edge,w)
   }
   function badge(k,x,y,s=1,ghost=false){
     const color=ghost?'#353253b0':decals[k];
     c.save();c.translate(x,y);c.scale(s,s);
     if(k===0)star(0,1,29,color,white,4);
     if(k===1){
       c.beginPath();c.moveTo(0,24);c.bezierCurveTo(-57,-12,-16,-39,0,-15);c.bezierCurveTo(16,-39,57,-12,0,24);path(color,white,4)
     }
     if(k===2)poly([-4,-26,22,-26,7,-5,20,-5,-14,26,-6,5,-22,5],color,white,4);
     if(k===3){
       poly([-27,18,-25,-13,-10,-3,0,-24,10,-3,25,-13,22,18],color,white,4);
       if(!ghost)dot(0,6,5,white)
     }
     if(k===4){
       poly([-27,0,-13,-20,13,-20,27,0,0,25],color,white,4);
       if(!ghost)line([-24,0,24,0],white,3)
     }
     c.restore()
   }
   function check(x,y,s){line([x-s,y,x-s*.26,y+s*.65,x+s,y-s*.68],white,5)}
   function can(x,y,k){
     const col=rgb(colors[k]);box(x-28,y-19,56,46,8,'#526687');
     box(x-25,y-16,50,38,4,col);box(x-20,y-12,8,30,4,'#ffffff66');
     dot(x,y+19,24,col,null,0,6);dot(x,y-17,26,col,white,4,11);
     box(x+8,y-15,10,22,5,col);dot(x+13,y+11,5,col);
   }
   function toolIcon(x,y,n){
     if(n===0){
       for(const [u,v,r]of [[-17,9,11],[12,3,16],[-9,-11,14],[-1,9,11],[21,-21,5]])dot(x+u,y+v,r,'#fefeff','#71bdef',3)
     }else if(n===1){
       for(let i=-2;i<=2;i++)box(x+10*i-4,y,8,24,3,i%2?gold:'#ff9360');
       box(x-9,y-25,18,24,8,'#bd5276');box(x-29,y-9,58,17,7,'#fb6896','#ae365b',3)
     }else if(n===2){
       c.beginPath();c.moveTo(x,y-29);c.bezierCurveTo(x-76,y+55,x+76,y+55,x,y-29);path('#188ffe',white,4);
       dot(x-8,y+7,5,'#a7eaff')
     }else{
       box(x-27,y-13,54,35,7,'#11b68b','#128175',3);box(x-26,y-23,53,29,7,'#81ecbc','#128175',3);line([x-17,y-15,x-17,y],white,4)
     }
   }
   c.lineJoin=c.lineCap='round';
   const wash=g.id===keys[2],sticker=g.id===keys[1],ink=wash?'#388fbb':sticker?'#7850b4':'#4669a2';
   box(0,0,720,480,0,gradient(0,210,ink,'#81cbe2'));
   // Baia aberta, montantes em perspectiva e luzes de oficina.
   for(let i=0;i<14;i++){
     const h=37+(13*i)%41;box(i*59,175-h,54,h,5,'#3c5d8e57');
     for(let j=0;j<3;j++)box(i*59+8+14*j,185-h,8,10,2,'#ffffff50')
   }
   for(const right of [false,true]){
     c.save();if(right){c.translate(720,0);c.scale(-1,1)}
     poly([0,0,132,0,96,194,0,231],'#263458');
     poly([0,0,86,0,52,204,0,223],'#424d77');
     line([95,10,69,178],'#7decdf',8);
     for(let j=0;j<3;j++)poly([0,45+43*j,44,27+43*j,39,50+43*j,0,67+43*j],gold);
     c.restore()
   }
   box(0,0,720,37,0,dark);
   for(let i=0;i<26;i++)for(let j=0;j<2;j++)if((j+i)%2===0)box(126+i*18,j*18,18,18,0,'#ffffff59');
   box(0,184,720,295,0,gradient(184,264,'#afbddd','#556893'));
   for(let i=-4;i<=4;i++)line([360+88*i,184,360+182*i,424],'#7485a981',3);
   dot(360,279,337,dark,null,0,90);dot(360,267,337,ink,'#2a3054',4,90);
   dot(360,255,337,gradient(165,180,'#716d9a','#4c4770'),'#d3e4ff',5,90);
   dot(360,254,316,null,'#87eee1',3,78);
   dot(360,277,264,'#17153787',null,0,54);
   function vehicle(body,parts){
     Volume.put(c,Drift46.model(angle,body<0?0xb9c6da:colors[body],shade(body),{livery:g.id!==keys[1]&&body>=0,...parts}).large(820),360,260,scale)
   }
   // O Tio Japa cuida do box ao lado do carro.
   if(typeof Cenas52!=='undefined')Cenas52.gente(c,'japa',664,360,146,{yaw:-.45,t,act:g.ready?'':'carry',alegre:g.ready||g.win,erro:g.warn>t});
   vehicle(g.body,g.parts);
   if(!g.ready&&!wash&&!sticker&&g.choice>=0&&g.values.includes(1)){
     c.save();c.beginPath();
     g.points.forEach(([x,y],i)=>{if(g.values[i]){c.moveTo(x+82,y);c.arc(x,y,82,0,tau)}});
     c.clip();vehicle(g.part==='body'?g.choice:g.body,{...g.parts,[g.part]:colors[g.choice]});c.restore()
   }
   if(sticker)g.placed.forEach((n,i)=>badge(n,...stickerSpots[i],.86));
   const pulse=2.5*Math.sin(t*5);
   if(!g.ready){
     g.points.forEach(([x,y],i)=>{
       const v=g.values[i];
       if(v>=1)return;
       if(wash){
         c.save();c.translate(x,y);c.rotate(i*1.7);c.scale(1-v*.49,1-v*.49);
         if(g.stage===0||g.part===1){
           for(let j=0;j<7;j++){
             const a=j*tau/7;dot(19*Math.cos(a),15*Math.sin(a),j%3?11:16,'#874538')
           }
           dot(0,0,24,'#aa5f3c');dot(-7,-6,11,'#c68150',null,0,6);
           dot(-31,-19,6,'#824333');dot(17,27,6,'#894938')
         }
         if(g.part===3){
           toolIcon(0,0,2);dot(23,-18,8,'#88f3ff',white,2)
         }else if(g.stage>0){
           for(let j=0;j<8;j++){
             const a=j*2.4+t*.17;
             dot(22*Math.cos(a),19*Math.sin(a),7+(j%3)*4,white,'#94d7f4',2)
           }
           if(g.part===2)dot(0,0,22,'#ebfaff')
         }
         c.restore();
         if(g.part===1&&g.choice===1&&g.values.findIndex(a=>a<1)===i&&!g.hold){
           const u=x+Math.sin(t*4)*33;
           line([x-40,y,x+40,y],dark,13);
           line([x-40,y,x+40,y],white,7);
           line([x-29,y-9,x-41,y,x-29,y+9],white,6);
           line([x+29,y-9,x+41,y,x+29,y+9],white,6);
           toolIcon(u,y-4,1)
         }
         if(v>0){
           dot(x,y,39,null,'#33345780',7);c.beginPath();c.arc(x,y,39,-tau*.25,tau*(v-.25));path(null,'#57ffdf',7)
         }
       }else if(sticker){
         if(g.touchPass){
           badge(g.part,x,y);const ax=x-46;
           line([ax,y,x+51,y],dark,14);line([ax,y,x+51,y],white,8);line([x+36,y-13,x+51,y,x+36,y+13],white,7);
           dot(ax,y,11+pulse,gold,white,3);dot(ax+89*(t%.96),y,7,gold,white,2)
         }else{
           dot(x,y,37+pulse,'#19224abb',g.warn>t?'#ff665d':white,4);
           badge(g.part,x,y,.97,true)
         }
       }else{
         dot(x,y,26+pulse,'#2a215478',white,3);
         star(x,y,21,g.choice<0?gold:rgb(colors[g.choice]),white,3);
       }
     });
   }
   // Bancada. O item selecionado fica marcado mesmo quando se solta o dedo.
   box(0,371,720,120,0,dark);box(0,369,720,6,0,'#acc2e2');
   if(!g.ready){
     g.tools.forEach((k,i)=>{
       let [x,y]=tool(i,g.tools.length);
       // Ferramenta fora de hora balança que não; a certa cresce e pula.
       if(g.nega?.k===k&&t-g.nega.t<.45)x+=7*Math.sin((t-g.nega.t)*44)*(1-(t-g.nega.t)/.45);
       if(g.warn>t&&g.choice<0&&(k===g.part||g.id===keys[0]))y-=9*Math.abs(Math.sin((g.warn-t)*9));
       const active=g.choice===k,help=(wash&&k===g.part||sticker&&g.warn>t&&k===g.part)&&g.choice<0;
       const muted=sticker&&g.placed.includes(k);
       const radius=42+(help?pulse:0);
       dot(x,y+5,radius,'#0c1d3d');
       dot(x,y,radius,muted?teal:active?'#fff7b2':help?'#ffd047':'#e8f4ff',active?'#45f2be':help?white:'#a3bee3',active?6:3);
       if(muted)check(x,y,17);
       else if(sticker)badge(k,x,y,1.13);
       else if(wash)toolIcon(x,y,k);
       else can(x,y,k);
       if(help||active){
         const a=y-59-pulse;
         poly([x-13,a-3,x+13,a-3,x,a+10],active?teal:gold,white,3)
       }
     });
   }else{
     box(225,387,270,76,32,'#087475');box(225,381,270,76,32,'#12b58d',white,4);
     line([264,439,264,398],white,5);
     for(let i=0;i<4;i++)for(let j=0;j<3;j++)box(266+i*9,397+j*9,9,9,0,(i+j)%2?white:dark);
     text(g.win?'BRAVO!':'PRONTO',389,419,32,white);
     for(let i=0;i<10;i++)star(90+i*61,136+83*Math.sin(i*7+1.9*t),6+3*Math.cos(t*4+i),gold,white,2)
   }
   const d=g.hold;
   if(d&&d.y<367&&!g.ready&&g.choice>=0){
     const {x,y}=d;
     if(sticker)badge(g.choice,x,y,1.15);
     else if(wash){
       if(g.part===2){
         line([x+107,y+54,x+22,y+14],'#26539c',13);line([x+98,y+51,x+22,y+13],'#94dafe',6);
         for(let j=-2;j<3;j++)line([x+23,y+14,x-15-4*j,y-11+8*j],'#aeffff',4);
       }else toolIcon(x,y,g.part);
     }else{
       for(let j=0;j<21;j++){
         const a=j*5.2+t*4,r=(j*13+t*57)%43;
         dot(x+r*Math.sin(a),y+r*Math.cos(a),2+j%4,rgb(colors[g.choice]))
       }
       can(x+42,y-35,g.choice)
     }
   }
   for(const p of g.glow){
     const v=(t-p.time)/.65;c.globalAlpha=1-v;
     for(let i=0;i<6;i++){
       const a=i*tau/6+t*.34,r=31+37*v;
       star(p.x+r*Math.cos(a),p.y+r*Math.sin(a),11-i%2*3,gold,white,2);
     }
   }
   c.globalAlpha=1;
   const n=g.steps.length;
   box(360-20*n-22,5,n*40+44,45,20,dark);
   for(let j=0;j<n;j++){
     const x=360+40*(j-(n-1)/2);
     dot(x,27,14,j<g.stage?teal:j===g.stage?gold:'#62658c',white,2);
     if(j<g.stage)check(x,27,7);else if(j===g.stage)star(x,27,9,white)
   }
   c.restore();
 }
 function preview(c,id,level=1){
   const g=create(id,level,()=>.16);g.time=.45;
   if(id===keys[0]){
     g.choice=(level+2)%6;g.body=0;
     g.values[0]=g.values[1]=1;g.hold={x:284,y:239}
   }
   if(id===keys[1]){
     g.body=0;
     while(g.stage+1<level)next(g);
     g.choice=g.part;g.hold={x:420,y:322}
   }
   if(id===keys[2]){g.body=0;if(level===4)next(g);g.choice=g.part;g.hold=level===4?null:{x:355,y:273}}
   draw(c,g);
 }
 const covers=new Map();
 function cover(id,level=1){
   const name=id+level;
   if(!covers.has(name)){
     const cv=document.createElement('canvas');cv.width=720;cv.height=480;
     preview(cv.getContext('2d'),id,level);
     if(covers.size>=6)covers.delete(covers.keys().next().value);
     covers.set(name,'<img class="cena18 capa21 friendCover43" alt="'+catalog[id][0]+'" src="'+(cv.toDataURL?.('image/webp',.9)||'')+'">')
   }
   return covers.get(name);
 }
 function install({GAMES,G15,body,current,setLine,success,paused,profile:source,save}){
   if(source)profile=source;
   for(const id of keys){
     const [name,desc]=catalog[id];
     G15[id]=[name,desc,5];
     GAMES[id]={name,rounds:1,icon:'estrela',next(){
       const turn=current(),g=create(id,turn.level),area=body();
       area.innerHTML='<button class="say" id="sayLine"></button><canvas class="bath42 garage46" aria-label="'+desc+'"></canvas><div class="bathStep42" role="status"></div>';
       const board=area.querySelector('.garage46'),label=area.querySelector('.bathStep42');
       turn.gesto=()=>({el:board,p:gesto(g)});
       turn.tabuleiro=g;
       board.width=1080;board.height=720;
       const ctx=board.getContext('2d');
       let done=false,prev='',last=null,dirty=true;
       const live=()=>!done&&turn===current()&&area.isConnected;
       function refresh(){
         const tip=hint(g);if(!g.win&&prev!==tip){prev=tip;setLine(tip,tip,tip)}
         const line=status(g);
         if(label.textContent!==line)label.textContent=line;
         if(g.erros){turn.erros=(turn.erros||0)+g.erros;g.erros=0}
         Ritmo47.medir(()=>draw(ctx,g));dirty=false;
         if(g.win){
           done=true;
           if(g.id===keys[0]&&profile()){profile().tinta46=prize(g);save?.()}
           success('Conseguiu!');
         }
       }
       function input(e,fn,cancel=false){
         if(!live()||turn.lock||paused()||!cancel&&(e.button>0||e.isPrimary===false))return;
         e.preventDefault();
         const r=board.getBoundingClientRect();
         if(!r.width||!r.height){g.hold=null;return}
         fn(g,(e.clientX-r.left)*720/r.width,(e.clientY-r.top)*480/r.height,e.pointerId,cancel);
         if(fn===down&&g.hold?.id===e.pointerId)board.setPointerCapture?.(e.pointerId);
         dirty=true;
       }
       board.onpointerdown=e=>input(e,down);
       board.onpointermove=e=>{if(g.hold)input(e,move)};
       board.onpointerup=e=>input(e,up);
       board.onlostpointercapture=board.onpointercancel=e=>input(e,up,true);
       turn.stopWait=()=>{g.hold=null;done=true};
       function frame(now){
         if(!live())return;
         if(paused()||document.hidden){last=null;g.hold=null}
         else if(last===null||dirty||now-last>=Ritmo47.intervalo(!!g.hold||g.glow.length>0)){
           tick(g,last===null?0:Math.min(.1,(now-last)/1000));last=now;refresh();
         }
         if(live())requestAnimationFrame(frame);
       }
       refresh();requestAnimationFrame(frame);
     }}
   }
 }
 function gesto(g){
   if(g.win)return null;
   if(g.ready)return [finishPoint];
   if(g.touchPass){const [u,v]=g.points[0];return [[u-43,v],[u+46,v]]}
   const falta=g.points.filter((_,i)=>g.values[i]<1),i=k=>tool(g.tools.indexOf(k),g.tools.length);
   if(g.id===keys[0])return g.choice<0?[tool(g.stage%colors.length,colors.length)]:Guia47.passar(falta,20);
   if(g.id===keys[1])return [i(g.part),g.points[0]];
   if(g.choice!==g.part)return [i(g.part)];
   return g.part===1?Guia47.esfregar(falta[0],34,6):Guia47.segurar(falta[0],900);
 }
 return {gesto,catalog,keys,create,install,draw,preview,cover,down,move,up,tick,hint,status,tool,finishPoint,prize,paint,accent}
})();
if(typeof module!=='undefined')module.exports=Garagem46;
