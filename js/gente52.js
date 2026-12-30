// Cada jogo é um lugar da vila e a pessoa que convida está ali, fazendo o que ela faz.
// Enquanto a criança mexe, ela trabalha junto. No acerto pula de alegria, no erro faz "ops".
const Gente52=(()=>{
 const tau=Math.PI*2,ink='#45344d',creme='#fff6e0';
 const ROUPA={vi:{helmet:true},vini:{pad:true}};
 const temDesenho=()=>typeof Bonecos!=='undefined'&&typeof Familia!=='undefined'&&!!Familia.profiles;
 // O motor avisa o resultado do gesto. O relógio é o do próprio tabuleiro, que para na pausa.
 function sentir(g,bom){g.animo={bom,em:g.clock||0}}
 function humor(g){
   const a=g.animo,t=(g.clock||0)-(a?.em??-9);
   if(g.won)return {bom:true,u:t<1.6?t/1.6:1,t};
   return a&&t<(a.bom?.9:.8)?{bom:a.bom,u:t/(a.bom?.9:.8),t}:{t};
 }
 // y é o chão. h é a altura de uma pessoa em pé, no espaço de 720 por 480.
 function pessoa(c,g,id,x,y,h,{yaw=.3,acao='',corte=0,capa=false,olha=.4,vira=0}={}){
   if(g.vazio||!temDesenho())return;
   const p=Familia.profiles[id],t=g.clock||0,m=capa?{t:9}:humor(g),bicho=!p;
   let f=0,a='',dy=0,giro=0;
   if(m.bom){f=Math.floor(m.t*7)%2?1:3;a='dance';dy=-Math.abs(Math.sin(m.t*8.5))*h*.075*(m.u<1?1:0)}
   else if(m.bom===false){a='nod';f=Math.floor(m.t*6)%2?1:3;giro=.05*Math.sin(m.t*17)*(1-m.u)}
   else if(g.drag||g.wait){a=acao;f=[0,1,0,3][Math.floor(t*5)%4]}
   else if(t%3.7>3.52)a='blink';
   else if(acao&&t%9<1.6){a=acao;f=[0,1,0,3][Math.floor(t*4)%4]}
   let im=bicho?Bonecos.pet(id,yaw,m.bom?f%2:0):Bonecos.person(id,{...p.look,...ROUPA[id]},yaw,f,a,{turn:vira,lift:olha});
   if(!im)return;
   // Uma pessoa mede perto de 25 unidades da malha e um cão, 17.
   const k=h/(bicho?17:25),alvo=Math.max(im.w,im.h)*k*(c.getTransform?.()?.a||1);
   if(im.large&&alvo>Math.max(im.width,im.height))im=im.large(Math.min(320,alvo));
   c.save();
   if(corte){c.beginPath();c.rect(x-h,corte-h*3,h*2,h*3);c.clip()}
   else{c.fillStyle='#4b2f5633';c.beginPath();c.ellipse(x,y,h*.24,h*.055,0,0,tau);c.fill()}
   c.translate(x,y+dy);c.rotate(giro);c.drawImage(im,-im.ox*k,-im.oy*k,im.w*k,im.h*k);c.restore();
 }
 // Objetos pequenos de cada lugar, no mesmo traço dos tabuleiros.
 function coisas(c){
   const dot=(x,y,r,col,h=r)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,h,0,0,tau);c.fill()};
   const box=(x,y,w,h,r,col)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
   const line=(x,y,u,v,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()};
   const path=(p,col)=>{c.fillStyle=col;c.beginPath();p.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.closePath();c.fill()};
   const em=(x,y,s,fn,r=0)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);fn();c.restore()};
   return {
     cone:(x,y,s=1)=>em(x,y,s,()=>{dot(0,1,30,'#4b2f5633',7);box(-27,-8,54,10,4,'#c9552c');path([[-17,-8],[-6,-58],[6,-58],[17,-8]],'#f47b3a');path([[-13.5,-24],[-10,-39],[10,-39],[13.5,-24]],creme)}),
     lata:(x,y,s=1,cor='#ee678c')=>em(x,y,s,()=>{dot(0,1,27,'#4b2f5633',6);c.strokeStyle='#7c8aa6';c.lineWidth=4;c.beginPath();c.arc(0,-34,22,Math.PI,tau);c.stroke();box(-23,-38,46,39,6,'#8b9ab5');box(-23,-27,46,17,0,cor);dot(0,-38,23,creme,7);dot(0,-38,19,cor,5)}),
     escada:(x,y,h)=>{for(const a of [-15,15])line(x+a,y,x+a*.8,y-h,8,'#b9713e');for(let b=22;b<h-6;b+=25)line(x-14,y-b,x+14,y-b,6,'#e2a05c')},
     capacete:(x,y,s=1,cor='#ffc247')=>em(x,y,s,()=>{box(-31,-7,62,9,5,'#d98d26');c.fillStyle=cor;c.beginPath();c.ellipse(0,-5,25,24,0,Math.PI,tau);c.fill();box(-5,-30,10,25,4,'#ffe08c')}),
     tijolos:(x,y,s=1)=>em(x,y,s,()=>{for(const [a,b] of [[-30,0],[0,0],[30,0],[-15,-15],[15,-15],[0,-30]]){box(a-14,b-14,28,14,3,'#9c4338');box(a-13,b-13,26,11,3,'#e26d47')}}),
     lampada:(x,y,s=1,acesa=true)=>em(x,y,s,()=>{if(acesa)dot(0,-8,40,'#ffe68a55');box(-11,14,22,20,5,'#8f9bb4');for(const b of [19,26])line(-10,b,10,b,3,'#5f6a86');dot(0,-8,25,acesa?'#ffd95c':'#c9dbec');dot(-8,-16,7,'#ffffffb0');c.strokeStyle='#b9782a';c.lineWidth=3;c.beginPath();c.moveTo(-6,14);c.lineTo(-7,-3);c.lineTo(0,3);c.lineTo(7,-3);c.lineTo(6,14);c.stroke()}),
     // O poste que o Vovô Airton cuida, com a base no chão.
     poste:(x,y,h,luz=0,t=0)=>{
       if(luz)dot(x,y-h,58+3*Math.sin(t*3),'#ffe07a'+(luz>.6?'60':'30'));
       dot(x,y,22,'#1b1a3a55',6);box(x-13,y-16,26,16,5,'#3d3d5e');box(x-5,y-h+10,10,h-18,4,'#565a80');line(x-13,y-h*.72,x+13,y-h*.72,5,'#565a80');
       box(x-11,y-h+6,22,8,3,'#3d3d5e');path([[x-13,y-h+7],[x-18,y-h-20],[x+18,y-h-20],[x+13,y-h+7]],luz?'#fff0a6':'#93a3c9');
       path([[x-22,y-h-19],[x,y-h-36],[x+22,y-h-19]],'#3d3d5e');dot(x,y-h-37,4,'#3d3d5e');
     },
     chapeleira:(x,y,s=1,cor='#f49ab5')=>em(x,y,s,()=>{box(-33,-34,66,35,7,cor);for(const a of [-20,0,20])box(a-4,-34,8,35,0,'#fff6');box(-37,-43,74,14,6,ink);box(-36,-44,72,12,6,creme);path([[0,-44],[-17,-55],[-17,-37]],'#d8436f');path([[0,-44],[17,-55],[17,-37]],'#d8436f');dot(0,-45,5,'#d8436f')}),
     novelo:(x,y,s=1,cor='#ee678c')=>em(x,y,s,()=>{dot(0,2,23,'#4b2f5633');dot(0,0,22,cor);c.strokeStyle='#ffffff80';c.lineWidth=3;for(const a of [-9,0,9]){c.beginPath();c.ellipse(a*.4,a*.5,19,8,.7,0,tau);c.stroke()}}),
     botao:(x,y,r,cor)=>{dot(x,y+2,r,'#4b2f5630');dot(x,y,r,cor);dot(x,y,r*.74,'#ffffff40');for(const a of [-1,1])for(const b of [-1,1])dot(x+a*r*.25,y+b*r*.25,r*.11,'#5b3a55')},
     flor:(x,y,r,cor)=>{line(x,y,x,y+r*3,r*.35,'#4a9a5d');for(let i=0;i<6;i++)dot(x+r*.75*Math.cos(i*tau/6),y+r*.75*Math.sin(i*tau/6),r*.58,cor);dot(x,y,r*.5,'#ffd35c')},
     sabonete:(x,y,s=1,cor='#ffb3cf')=>em(x,y,s,()=>{box(-24,-20,48,22,10,'#c9698f');box(-24,-23,48,21,10,cor);box(-14,-18,28,8,4,'#fff9')}),
     dot,box,line,path,em
   };
 }
 return {pessoa,sentir,humor,coisas};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Gente52;
