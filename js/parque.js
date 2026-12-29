// Calçamento, meio-fio e miudezas das ruas. Tudo entra uma única vez na
// maquete do chão: nada aqui muda colisão, rota ou custo por quadro.
// Medidas em casas do mapa. A luz vem do alto à esquerda, como nas fachadas:
// as pedras brilham em cima e à esquerda e fazem sombra embaixo e à direita.
const Ruas=(()=>{
 const tau=Math.PI*2,PX=32,LADO=8;
 function sorteio(n){return ()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296)}
 function kit(c){
   const rect=(x,y,w,h,r,k)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=k;c.fill()};
   const oval=(x,y,w,h,k,a=0)=>{c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fillStyle=k;c.fill()};
   const flor=(x,y,s,k)=>{
     for(let i=0;i<5;i++)oval(x+s*Math.cos(i*1.257),y+s*.86*Math.sin(i*1.257),s*.76,s*.7,k);
     oval(x,y,s*.56,s*.52,'#ffbe37');
   };
   return {rect,oval,flor};
 }
 // Cada piso é um azulejo de 8x8 casas que emenda nele mesmo. A origem é a do
 // mapa: duas ruas que se cruzam continuam a mesma fiada sem costura.
 const tipos={
   mel:{fiada:.4,min:.36,max:.62,raio:3.6,junta:'#dbb07a',sombra:'#c7975f',luz:'#fff3cf',
     tons:['#f4d199','#efc588','#f8dcaa','#eabb80','#f6d6a4','#edc896','#f1c493','#e9bf96','#f9e2b8']},
   rosa:{fiada:.4,min:.38,max:.66,raio:3.6,junta:'#c98f80',sombra:'#b27268',luz:'#ffece0',
     tons:['#f1c0ab','#ebb09f','#f5cdb8','#e7a598','#f2c5b6','#eeb8a4','#f7d6c2','#e9ada6','#f3c9ad']},
   laje:{fiada:.8,min:.86,max:1.5,raio:2.6,junta:'#d9a791',sombra:'#c98f7a',luz:'#fff6e8',
     tons:['#f8d8c0','#f6cfb6','#fbe0cb','#f4c8b0','#f9d9c8','#f7d3b4','#fce5d2']}
 };
 const azulejos=new Map();
 function azulejo(nome){
   if(azulejos.has(nome))return azulejos.get(nome);
   const cv=document.createElement('canvas'),lado=cv.width=cv.height=LADO*PX,c=cv.getContext('2d');
   const {rect,oval}=kit(c),t=tipos[nome],rnd=sorteio(nome.length*977+61);
   rect(0,0,lado,lado,0,t.junta);
   const h=t.fiada*PX,linhas=Math.round(lado/h);let antes=-1;
   for(let j=0;j<linhas;j++){
     // Larguras sorteadas e depois ajustadas para fechar a volta exata.
     const larg=[];let soma=0;
     while(soma<LADO-t.min){const w=t.min+(t.max-t.min)*rnd();larg.push(w);soma+=w}
     let x=(j%2*.5+rnd()*.3)*t.max*PX;
     for(const v of larg){
       const w=v*lado/soma,y=j*h;let tom=Math.floor(rnd()*t.tons.length);
       if(tom===antes)tom=(tom+1)%t.tons.length;antes=tom;
       const brilho=rnd(),lasca=rnd();
       for(const X of x+w>lado?[x,x-lado]:[x]){
         rect(X+1.1,y+1.5,w-1.3,h-1.7,t.raio,t.sombra);
         rect(X+.7,y+.7,w-1.9,h-2.3,t.raio,t.tons[tom]);
         c.globalAlpha=.42+.4*brilho;
         rect(X+2.4,y+1.2,w-5.6,1.15,.6,t.luz);rect(X+1.2,y+2.6,1,h-6.4,.5,t.luz);
         c.globalAlpha=1;
         if(lasca<.2)oval(X+w*(.3+lasca*2),y+h*.62,1.7,.75,t.sombra+'66');
         else if(lasca>.86)oval(X+w*.55,y+h*.45,w*.2,h*.15,t.luz+'70');
       }
       x+=w;if(x>=lado)x-=lado;
     }
   }
   azulejos.set(nome,cv);return cv;
 }
 // `casa` é quantas unidades do desenho atual valem uma casa do mapa.
 function piso(c,nome,casa=1){
   const p=c.createPattern(azulejo(nome),'repeat');
   if(typeof DOMMatrix!=='undefined')p?.setTransform?.(new DOMMatrix().scale(casa/PX));
   return p;
 }
 // Manchas largas e quase invisíveis de sol e de uso quebram a repetição.
 let nevoa;
 function manchas(c,x,y,w,h,n,semente,casa=1){
   if(!nevoa)nevoa=['255,244,205','158,92,66'].map(k=>{
     const cv=document.createElement('canvas');cv.width=cv.height=64;
     const g=cv.getContext('2d'),a=g.createRadialGradient(32,32,0,32,32,32);
     a.addColorStop(0,`rgba(${k},1)`);a.addColorStop(.5,`rgba(${k},.55)`);a.addColorStop(1,`rgba(${k},0)`);
     g.fillStyle=a;g.fillRect(0,0,64,64);return cv;
   });
   const rnd=sorteio(semente);
   c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
   for(let i=0;i<n;i++){
     const r=(.8+rnd()*1.5)*casa,sol=rnd()<.56;
     c.globalAlpha=sol?.13+rnd()*.13:.07+rnd()*.07;
     c.drawImage(nevoa[sol?0:1],x+rnd()*w-r,y+rnd()*h-r,2*r,2*r*(.6+rnd()*.4));
   }
   c.restore();
 }
 const pertoDaVila=([x,y,u,v])=>(y<21||y>=70||x>42&&y<45)&&Math.min(u-x,v-y)>=1.8;
 // Pista de paralelepípedos, sarjeta e a sombra que o meio-fio deita nela.
 function leitos(c,edges){
   const {rect}=kit(c),vila=edges.filter(pertoDaVila);
   for(const [x,y,u,v,r] of vila){
     c.beginPath();c.roundRect(x+.05,y+.05,u-x-.1,v-y-.1,r);c.fillStyle=piso(c,'mel');c.fill();
     manchas(c,x,y,u-x,v-y,Math.ceil((u-x)*(v-y)*.42),Math.round(x*91+y*37)+5);
   }
 }
 // Uma peça do meio-fio na faixa local de Parque.sidewalks: x corre ao longo
 // da rua e y=0 é a borda. `luz` diz se este lado recebe o sol de frente.
 function guia(c,a,passo,luz,tom,vao){
   const {rect}=kit(c);
   // Sarjeta: canaleta rebaixada junto da guia, com um ralo de vez em quando.
   rect(a-.01,.1,passo+.02,.25,0,luz?'#a5703f5c':'#c0894f40');
   rect(a-.01,.1,passo+.02,luz?.11:.045,0,luz?'#7a4a3a70':'#a16c4460');
   // Peça de pedra clara: sombra na grama, corpo, face e quina iluminada.
   rect(a-.015,-.37,passo+.03,.5,.03,'#5e7a3a66');
   rect(a,-.33,passo-.028,.455,.06,luz?'#b98a68':'#a97a5c');
   rect(a,-.33,passo-.028,luz?.37:.43,.06,tom);
   if(luz)rect(a+.05,-.315,passo-.13,.05,.025,'#fffdf0');
   else rect(a+.05,.05,passo-.13,.045,.02,'#fffbe8');
   if(vao){
     rect(a+passo*.5-.2,.115,.4,.16,.05,'#6f5a5c');
     for(let i=0;i<4;i++)rect(a+passo*.5-.155+i*.09,.135,.045,.12,.02,'#3f3743');
   }
 }
 // Folhas que parecem em pé: o "para cima" da tela, desfeito pela inclinação.
 const cima=Vista.inverse(0,-1);
 function moita(c,x,y,s,rnd,flor){
   const {oval,flor:petala}=kit(c);
   oval(x+.05*s,y+.05*s,.24*s,.11*s,'#4d8a3a55');
   const n=4+Math.floor(rnd()*3);
   for(let i=0;i<n;i++){
     const f=(i/(n-1)-.5),alto=s*(.13+.1*rnd())*(1-Math.abs(f)*.5);
     const bx=x+f*.3*s,by=y-f*.12*s,tx=bx+cima.x*alto+f*.2*s,ty=by+cima.y*alto;
     c.beginPath();c.moveTo(bx-.045*s,by+.01);c.quadraticCurveTo((bx+tx)/2-.03*s,(by+ty)/2,tx,ty);
     c.quadraticCurveTo((bx+tx)/2+.05*s,(by+ty)/2,bx+.045*s,by+.01);c.closePath();
     c.fillStyle=['#5fa03d','#76b846','#9fd653','#c3ea74'][(i+Math.floor(rnd()*3))%4];c.fill();
   }
   if(flor){
     for(let i=0;i<2;i++){
       const h=.2+.07*i,px=x+(i?.14:-.12)*s+cima.x*h*s,py=y+(i?-.03:.05)*s+cima.y*h*s;
       petala(px,py,.066*s,flor);
     }
   }
 }
 const petalas=['#fffbe9','#ffb0c4','#ffe27a','#d9c2ff','#fffbe9','#ff9f8c'];
 function seixos(c,x,y,rnd){
   const {oval}=kit(c);
   for(let i=0;i<2+Math.floor(rnd()*2);i++){
     const u=x+(rnd()-.5)*.4,v=y+(rnd()-.5)*.24,r=.05+rnd()*.055;
     oval(u+.02,v+.03,r*1.15,r*.8,'#6d5a4a66');
     oval(u,v,r,r*.72,['#cdbba9','#e3cfb4','#b9a9a4'][Math.floor(rnd()*3)]);
     oval(u-r*.25,v-r*.25,r*.45,r*.24,'#fff8e6c0');
   }
 }
 // A beirada deixa de ser uma linha: moitas, flores e seixos passam por cima dela.
 function beiradas(c,proibido){
   const rnd=sorteio(90217);
   const por=(x,y,fora)=>{
     const a=rnd(),b=rnd(),s=.78+rnd()*.62;
     if(x<2.6||y<1.6||x>82||y>83||proibido(x,y))return;
     if(Paisagem.water(x,y)<.34||Paisagem.route(x,y)<fora-.1||Paisagem.onTrail(x,y))return;
     if(a<.2)seixos(c,x,y,rnd);else moita(c,x,y,s,rnd,b<.24?petalas[Math.floor(b*25)]:null);
   };
   for(const e of Paisagem.edges){
     const [x,y,u,v]=e,d=pertoDaVila(e)?.45:.09;
     for(const lado of [0,1]){
       for(let t=x+rnd();t<u;t+=.32+rnd()*rnd()*2.1)por(t,lado?v+d:y-d,d);
       for(let t=y+rnd();t<v;t+=.32+rnd()*rnd()*2.1)por(lado?u+d:x-d,t,d);
     }
   }
   for(const [w,pts] of Paisagem.trails)for(let i=1;i<pts.length;i++){
     const [x,y]=pts[i-1],[u,v]=pts[i],len=Math.hypot(u-x,v-y),nx=(y-v)/len,ny=(u-x)/len;
     for(const s of [-1,1])for(let t=rnd()*.8;t<len;t+=.36+rnd()*rnd()*1.9){
       const k=s*(w*.5+.1);por(x+(u-x)*t/len+nx*k,y+(v-y)*t/len+ny*k,.09);
     }
   }
 }
 // Terra batida: trilho das rodas, pedriscos e folhinhas nas estradas do vale.
 function terra(c,edges){
   const {oval,rect}=kit(c),rnd=sorteio(5519);
   for(const e of edges){
     const [x,y,u,v,r]=e,deitada=u-x>v-y,len=deitada?u-x:v-y,w=deitada?v-y:u-x;
     if(pertoDaVila(e)||len<3||w<1)continue;
     manchas(c,x,y,u-x,v-y,Math.ceil(len*w*.5),Math.round(x*53+y*71)+9);
     c.save();c.translate(x,y);if(!deitada)c.transform(0,1,1,0,0,0);
     if(w>=1.8)for(const s of [-1,1])for(let t=r;t<len-r;){
       const n=Math.min(len-r-t,.9+rnd()*2.4),m=w*.5+s*.43+(rnd()-.5)*.05;
       rect(t,m-.12,n,.24,.12,'#d9a062'+(rnd()<.5?'4a':'62'));
       rect(t+.05,m+.06,n-.1,.06,.03,'#ffe9b880');
       t+=n+rnd()*.7;
     }
     for(let i=0;i<len*w*1.5;i++){
       const a=r*.5+rnd()*(len-r),b=.2+rnd()*(w-.4),z=.03+rnd()*.05;
       oval(a+.012,b+.02,z*1.2,z*.8,'#b87f4a70');oval(a,b,z,z*.68,i%3?'#ffeabf':'#d8a878');
     }
     c.restore();
   }
   // Nas trilhas curvas, os mesmos pedriscos acompanham o traçado.
   for(const [w,pts] of Paisagem.trails)for(let i=1;i<pts.length;i++){
     const [x,y]=pts[i-1],[u,v]=pts[i],len=Math.hypot(u-x,v-y),nx=(y-v)/len,ny=(u-x)/len;
     for(let t=0;t<len;t+=.16+rnd()*.3){
       const k=(rnd()-.5)*(w-.3),px=x+(u-x)*t/len+nx*k,py=y+(v-y)*t/len+ny*k,z=.03+rnd()*.05;
       if(Paisagem.route(px,py)<.1||Paisagem.water(px,py)<.1)continue;
       if(rnd()<.2)manchas(c,px-.7,py-.5,1.4,1,1,Math.round(px*977+py*61));
       oval(px+.012,py+.02,z*1.2,z*.8,'#b87f4a70');oval(px,py,z,z*.68,i%3?'#ffeabf':'#d8a878');
     }
   }
 }
 // Faixas de pedestre: x,y é o canto. `v` atravessa uma rua vertical.
 const faixas=[
   [17,18.36,2,.92,'v'],[28,18.36,2,.92,'v'],[44,19.55,2,.92,'v'],[57.1,19.55,1.9,.92,'v'],
   [44,28,2,1.15,'v','arco'],[57.1,28.9,1.9,.92,'v'],[79.1,28.6,1.9,.92,'v'],
   [15,77.72,2,.92,'v'],[39,77.72,2,.92,'v'],[63,77.72,2,.92,'v'],
   [17.5,79,.95,2,'h'],[41.5,79,.95,2,'h'],[65.5,79,.95,2,'h'],
   [15.4,16,.95,2,'h'],[30.6,16,.95,2,'h']
 ];
 function travessias(c){
   const {rect}=kit(c),arco=['#ff9d9d','#ffc887','#ffe88a','#a9dd8f','#8fd3e8','#c3adf0'];
   for(const [x,y,w,h,d,tipo] of faixas){
     const n=tipo?6:4,largo=(d==='v'?w:h)-.42,passo=largo/n;
     for(let i=0;i<n;i++){
       const a=.21+i*passo+passo*.13,b=passo*(tipo?.86:.68);
       const [X,Y,W,H]=d==='v'?[x+a,y,b,h]:[x,y+a,w,b];
       rect(X+.03,Y+.045,W,H,.07,'#9c663f66');
       rect(X,Y,W,H,.07,tipo?arco[i]:'#fffdf6');
       rect(X+.04,Y+.04,W-.08,.05,.025,'#ffffffd0');
       // Tinta gasta deixa a junta das pedras aparecer de leve.
       if(d==='v')for(let k=1;k<h/.4;k++)rect(X+.03,Y+k*.4-(y%.4),W-.06,.022,.01,'#c08f6447');
       else for(let k=1;k<w/.42;k++)rect(X+k*.42,Y+.03,.022,H-.06,.01,'#c08f6447');
     }
   }
 }
 function tampa(c,x,y,r=.36){
   const {oval}=kit(c);
   oval(x+.03,y+.05,r+.09,r+.08,'#8d5f4470');oval(x,y,r+.07,r+.07,'#ecd2a6');
   oval(x,y,r,r,'#6f7287');oval(x-.012,y-.02,r*.92,r*.92,'#959ab0');oval(x,y,r*.76,r*.76,'#7d8198');
   for(let i=0;i<5;i++){const a=i*tau/5-.3;oval(x+Math.cos(a)*r*.36,y+Math.sin(a)*r*.36,r*.25,r*.25,'#aeb4c8')}
   oval(x,y,r*.2,r*.2,'#e8c983');
   for(let i=0;i<10;i++){const a=i*tau/10;oval(x+Math.cos(a)*r*.84,y+Math.sin(a)*r*.84,.022,.022,'#c5cadb')}
 }
 // Desenhos de giz que as crianças do bairro deixaram na rua das casas.
 function giz(c){
   const traco=(k,w=.075)=>{c.strokeStyle=k;c.lineWidth=w;c.stroke()};
   c.save();c.lineCap=c.lineJoin='round';const [ax,ay]=[25.2,80],q=.66,cores=['#fffdf4','#ffdbe6','#fff2b0','#d6f3ff'];
   c.textAlign='center';c.textBaseline='middle';c.font='bold .4px sans-serif';
   const casas=[[0,0],[1,0],[2,-.5],[2,.5],[3,0],[4,-.5],[4,.5],[5,0]];
   for(const [i,[u,v]] of casas.entries()){
     const x=ax+u*q,y=ay+v*q-q/2,k=cores[i%4];
     c.beginPath();c.roundRect(x+.025,y+.025,q-.05,q-.05,.05);c.fillStyle='#8f6a5a30';c.fill();c.fillStyle=k+'4c';c.fill();traco(k);
     // Os pontinhos contam de 1 a 8 mesmo para quem ainda não lê número.
     c.fillStyle=k;
     const n=i+1;
     for(let j=0;j<n;j++){
       const col=n<4?n:n<7?3:4,lin=Math.ceil(n/col),px=(j%col-(Math.min(col,n-Math.floor(j/col)*col)-1)/2)*.135;
       c.beginPath();c.arc(x+q/2+px,y+q/2+(Math.floor(j/col)-(lin-1)/2)*.17,.05,0,tau);c.fill();
     }
   }
   c.beginPath();c.arc(ax+6.05*q+.05,ay,.36,-Math.PI/2,Math.PI/2);c.closePath();c.fillStyle='#ffe9a03c';c.fill();traco('#fff2b0');
   // Sol, coração e flor.
   const sol=[49.3,80.1];
   c.beginPath();c.arc(...sol,.26,0,tau);c.fillStyle='#fff0a060';c.fill();traco('#fff3b4');
   for(let i=0;i<9;i++){const a=i*tau/9;c.beginPath();c.moveTo(sol[0]+Math.cos(a)*.36,sol[1]+Math.sin(a)*.36);c.lineTo(sol[0]+Math.cos(a)*.54,sol[1]+Math.sin(a)*.54);traco('#fff3b4')}
   const cor=(x,y,s,k)=>{c.beginPath();c.moveTo(x,y+s);c.bezierCurveTo(x-s*1.7,y-s*.2,x-s*.8,y-s*1.3,x,y-s*.35);c.bezierCurveTo(x+s*.8,y-s*1.3,x+s*1.7,y-s*.2,x,y+s);c.fillStyle=k+'50';c.fill();traco(k)};
   cor(50.6,80.05,.3,'#ffc4d6');cor(51.35,80.35,.19,'#ffe3ec');
   for(const [x,y,k] of [[53,79.95,'#dcecff'],[73.2,80.1,'#ffd6e2'],[9.9,80.15,'#fff2b0']]){
     for(let i=0;i<5;i++){const a=i*tau/5;c.beginPath();c.arc(x+Math.cos(a)*.21,y+Math.sin(a)*.21,.135,0,tau);traco(k)}
     c.beginPath();c.arc(x,y,.09,0,tau);c.fillStyle='#fff0a0';c.fill();
   }
   c.restore();
 }
 // Pé dos postes: anel de pedra com terra e florzinhas, rente ao chão.
 const postes=[[41,12],[56,12],[41,18],[56,18],[21,12],[34,12],[59,18],[65,18],[71,18],[77,18],
   ...Bairro.homes.map(h=>[h.x+3,81])].map(([x,y])=>[x+.5,y+1]);
 const vasos=[[59,13],[65,13],[71,13],[77,13],[60,26],[65,26],[71,26],[77,26],[64,38],[71,38]].map(([x,y])=>[x+.5,y+1]);
 function pes(c){
   const {oval,flor}=kit(c);
   for(const [i,[x,y]] of postes.entries()){
     oval(x+.06,y+.08,.56,.5,'#7c4c4a55');oval(x,y+.03,.52,.47,'#b9856f');oval(x,y-.01,.52,.46,'#fff0d4');
     for(let k=0;k<10;k++){const a=k*tau/10;c.beginPath();c.moveTo(x+Math.cos(a)*.38,y-.01+Math.sin(a)*.34);c.lineTo(x+Math.cos(a)*.52,y-.01+Math.sin(a)*.46);c.strokeStyle='#d9a98a';c.lineWidth=.028;c.stroke()}
     oval(x,y,.385,.335,'#c58e72');oval(x+.01,y+.02,.35,.3,'#66a046');oval(x-.02,y-.02,.29,.23,'#86c14f');
     for(let k=0;k<7;k++){const a=k*tau/7+.35;flor(x+Math.cos(a)*.27,y+Math.sin(a)*.225,.054,['#fff8e2','#ff9fb6','#ffd35c','#cdb2ff'][(k+i)%4])}
   }
   for(const [x,y] of vasos){
     oval(x+.03,y+.06,.62,.54,'#86504f40');oval(x,y,.6,.53,'#d99f8a');oval(x,y-.015,.585,.515,'#fff1da');oval(x,y,.45,.39,'#e9a698');oval(x,y,.4,.345,'#fbdcc8');
   }
 }
 // À noite cada poste derrama uma poça de luz no chão, com a mesma
 // inclinação da rua. Fica no recorte do chão, sem custo por quadro. Um só degradê pronto serve para todas.
 let poca;
 function luz(c,l,t,w,h,noite){
   if(noite<.12)return;
   if(!poca){
     poca=document.createElement('canvas');poca.width=poca.height=96;
     const g=poca.getContext('2d'),a=g.createRadialGradient(48,48,0,48,48,48);
     for(const [p,v] of [[0,.95],[.18,.72],[.42,.36],[.72,.1],[1,0]])a.addColorStop(p,`rgba(255,214,128,${v})`);
     g.fillStyle=a;g.fillRect(0,0,96,96);
   }
   c.save();c.globalAlpha=noite*.78;c.imageSmoothingEnabled=true;
   for(const [x,y] of postes){
     const X=x*16,Y=y*16,r=42;
     if(X+r>l&&X-r<l+w&&Y+r>t&&Y-r<t+h)c.drawImage(poca,X-r,Y-r,2*r,2*r);
   }
   c.restore();
 }
 // Varal de bandeirinhas entre os postes da rua do comércio, bem acima das
 // cabeças. Cada trecho de duas casas entra na fila de profundidade sozinho.
 const vaos=[59,65,71];
 let tecido;
 function varal(){
   if(tecido)return tecido;
   const S=4,A=Vista.point(96,0),cv=document.createElement('canvas');
   cv.width=Math.ceil(A.x)*S;cv.height=Math.ceil(A.y+20)*S;cv.A=A;cv.S=S;
   const c=cv.getContext('2d');c.scale(S,S);c.lineCap=c.lineJoin='round';
   const em=u=>[A.x*u,2+A.y*u+21*u*(1-u)];
   const corda=(k,w,d)=>{c.beginPath();for(let i=0;i<=24;i++){const [x,y]=em(i/24);i?c.lineTo(x,y+d):c.moveTo(x,y+d)}c.strokeStyle=k;c.lineWidth=w;c.stroke()};
   const cores=['#f2678e','#ffc64f','#62bfc4','#fff3dc','#a786d8','#8cc964'];
   for(let i=0;i<11;i++){
     const a=em((i+.18)/11),b=em((i+.88)/11),m=[(a[0]+b[0])/2,(a[1]+b[1])/2+6.1];
     c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineTo(...m);c.closePath();
     c.fillStyle=cores[i%6];c.fill();c.strokeStyle='#7d3f5a';c.lineWidth=.42;c.stroke();
     c.beginPath();c.moveTo(a[0]+.7,a[1]+.9);c.lineTo(b[0]-.7,b[1]+.9);c.strokeStyle='#ffffff90';c.lineWidth=.8;c.stroke();
   }
   corda('#7d3f5a',1.05,0);corda('#fff0d8',.5,-.12);
   tecido=cv;return cv;
 }
 function varais(objetos,pessoa){
   for(const x0 of vaos)for(let k=0;k<3;k++){
     const base=19*16,x=(x0+.5+k*2)*16;
     objetos.push({base,x0:x,x1:x+32,y0:base-58,y1:base+1,draw:c=>{
       const im=varal(),{A,S}=im,o=Vista.point(16,0),f=im.width/3;
       // O recorte começa no primeiro poste; o objeto fica no meio do trecho.
       // Fica transparente enquanto a Lolo passa logo atrás das bandeirinhas.
       const {fx,fy}=pessoa(),d=Math.max(Math.abs(fx*16-x-16)-16,Math.abs(fy-18)*16-18);
       if(d<14)c.globalAlpha*=Math.max(.3,d/14);
       // Só a faixa que tem tecido é copiada, não o céu em volta.
       const topo=k*A.y/3,alto=A.y/3+15;
       c.drawImage(im,k*f,topo*S,f,alto*S,x+16-o.x-.02,base-33-o.y,f/S+.04,alto);
     }});
   }
 }
 return {azulejo,piso,manchas,leitos,guia,beiradas,terra,travessias,tampa,giz,pes,luz,varais,postes,vasos,faixas,pertoDaVila};
})();
// Uma maquete única serve de piso e de mapa. As estradas e o lago usam as
// coordenadas da lógica de caminhada. As juntas das pontes ficam transitáveis.
const Parque=(()=>{
 // A base do pedestal, e não a borda da imagem, encosta no centro da rosa.
 const fountain=Arquitetura.fountain;
 function fountainModel(){
   return Volume.get('fonte41',()=>{
     const m=Volume.mesh(),{post,cone,ball}=m;
     const stone=0xffe5c9,copper=0xc8806f,gold=0xe2a553,water=0x53cfdd;
     post(0,0,0,16.2,1.6,copper,24);
     cone(0,0,1.5,16.2,15.7,1.1,stone,24);
     post(0,0,2.55,15.6,2.84,0xe4ab94,24);
     post(0,0,4,15.81,.6,gold,24);
     cone(0,0,5.26,15.67,16.63,1,stone,24);
     post(0,0,6.23,16.47,.73,0xffefd6,24);
     post(0,0,6.97,14.64,.28,0x38a8ba,24);
     post(0,0,7.27,13.75,.15,water,24);
     post(0,0,7.42,5,1.2,0x4eb4bc,16);
     post(0,0,8,4.2,1.33,stone,16);
     cone(0,0,9.3,3.34,2,5.4,0xedb683,16);
     post(0,0,13.5,2.65,1,gold,16);
     cone(0,0,14.45,2.2,7.5,2.6,stone,18);
     post(0,0,16.97,7.9,1.18,gold,18);
     post(0,0,18.12,8,.68,0xfff6df,18);
     post(0,0,18.84,6.99,.28,water,18);
     post(0,0,19,1.2,2.47,0xe8a151,10);
     ball(0,0,22.5,2.64,2.64,2.92,0xffc458,8,5);
     return m;
   },4);
 }
 function drawFountain(c,t,p,night){
   const {x,y}=fountain;
   const near=Math.min(1,Math.max(0,(5-Math.hypot(p.fx-x/16,p.fy-y/16))*.5));
   c.save();c.translate(x,y);
   Volume.shadow(c,0,0,16.2,9.68,.23);
   Volume.put(c,fountainModel(),0,0);
   c.translate(0,-5.95);c.lineCap='round';
   // Duas bicas, com cada queda terminando exatamente na crista da onda.
   for(const sign of [-1,1]){
     const h=1.6+near*(2.9+.68*Math.sin(t*2.1+sign));
     const x0=sign*7.22,y0=-8.84,x1=sign*12,mid=sign*11.62;
     c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(mid,y0-h,x1,1);
     c.strokeStyle='#69d0e0';c.lineWidth=1.08;c.stroke();
     c.strokeStyle=night?'#fff1b8':'#ccffff';c.lineWidth=.45;c.stroke();
     const u=(t*1.38+.29*sign+1)%1,v=1-u;
     c.fillStyle=night?'#fff1bd':'#faffff';
     c.beginPath();c.ellipse(v*v*x0+2*u*v*mid+u*u*x1,v*v*y0+2*u*v*(y0-h)+u*u,.5,.85,-sign*.28,0,Math.PI*2);c.fill();
     const r=(u+.1)%1;
     c.globalAlpha=(1-r)*.82;c.lineWidth=.42;c.strokeStyle='#f4ffff';
     c.beginPath();c.ellipse(x1,1,.54+1.88*r,.39+1.04*r,0,0,Math.PI*2);c.stroke();c.globalAlpha=1;
   }
   c.restore();
 }
 let fundo;
 // Limites das cercas no mapa. O chão e as colisões usam o mesmo cadastro.
 const yards=[[14,20,3,11,16],[46,54,27,32,51],[59,78,28,36,65]];
 const clearings=[[45,38.5,1.86],[35,46,2.1],[58,26.5,1.69],[11,33,1.86]];
 function terrain(){
  if(fundo)return fundo;
  const el=document.createElement('canvas');el.width=Vale.W*32;el.height=Vale.H*32;
  const c=el.getContext('2d');c.scale(32,32);
  let seed=316;
  const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  function fill(col){c.fillStyle=col;c.fill()}
  function rect(x,y,w,h,r,col){c.beginPath();c.roundRect(x,y,w,h,r);fill(col)}
  function oval(x,y,w,h,col){c.beginPath();c.ellipse(x,y,w,h,0,0,7);fill(col)}
  function facets(x,y,w,h,step,alpha){
    for(let j=0;j<h;j+=step)for(let i=0;i<w;i+=step){
      const a=x+i,b=y+j;
      c.beginPath();c.moveTo(a,b+step*rnd());c.lineTo(a+step*rnd(),b);c.lineTo(a+step,b+step);c.closePath();
      c.globalAlpha=rnd()*alpha;fill(rnd()<.45?'#fff9c6':'#427e8d');
    }
    c.globalAlpha=1;
  }
  function flower(x,y,s,color){
    for(let i=0;i<5;i++)oval(x+s*Math.cos(i*1.257),y+s*.76*Math.sin(i*1.257),s*.8,s*.7,color);
    oval(x,y,s*.63,s*.56,'#ffbe37');
  }
  const grass=c.createLinearGradient(0,0,27,Vale.H);
  grass.addColorStop(0,'#82c353');grass.addColorStop(.34,'#a4d851');grass.addColorStop(.68,'#97ce55');grass.addColorStop(1,'#69b84c');
  rect(0,0,Vale.W,Vale.H,0,grass);
  for(let i=0;i<96;i++)oval(Vale.W*rnd(),Vale.H*rnd(),1+6*rnd(),1+3*rnd(),i%2?'#ccea8a52':'#7ec87e3b');
  facets(0,0,Vale.W,Vale.H,2.18,.034);
  for(let i=0;i<1100;i++){
   const x=rnd()*Vale.W,y=rnd()*Vale.H;
   for(let j=0;j<3;j++){
    const a=x+j*.13;
    c.beginPath();c.moveTo(a,y);c.lineTo(a-.09+j*.08,y-rnd()*.18-.07);c.lineTo(a+.11,y);fill(i%3?'#73ad625c':'#eafb977b');
   }
   if(i%17===0){
     flower(x,y-.16,.073,i%5?'#fffde3':'#ff979e');
     flower(x+.23,y+.02,.059,i%4?'#fff3b7':'#bd9ef4');
   }
  }
  // Pequenos grupos de folhas, trevos e flores. A variação tem semente
  // própria para preservar o desenho dos outros elementos do terreno.
  {
    let state=11443;
    const next=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
    const palette=['#fff6d1','#ffe65e','#f4daff','#fffdec','#ffabaa'];
    for(let i=0;i<1890;i++){
      const x=next()*Vale.W,y=next()*Vale.H;
      const shade=next(),scale=.53+next()*.87;
      const color=shade<.3?'#66a541':shade<.65?'#76b94b':'#b8e768';
      const bloom=palette[i%palette.length];
      for(let j=0;j<3+(i%3);j++){
        const u=x+.48*scale*Math.cos(j*1.57)*next(),v=y+.26*scale*Math.sin(j*1.57);
        const r=(.072+next()*.086)*scale;
        c.beginPath();c.ellipse(u,v,r,r*.43,j*2.4,0,7);fill(color+'c8');
        if(!j||j===3){
          if(i%6===0)flower(u,v-r*.32,r*.68,bloom);
          else oval(u-r*.28,v-r*.3,r*.55,r*.28,'#e5f77b95');
        }
      }
    }
  }
  for(const [l,r,t,b,gate] of yards){
    const mid=t+3;
    rect(l+.11,t+.12,r-l+.78,b-t+.55,.83,'#78b244');
    rect(l+.31,t+.36,r-l+.38,b-t+.07,.7,'#abda5c');
    // Eixo central, alamedas entre os portões e um pátio diferente por lote.
    for(const [color,g]of [['#c89655',.08],['#ffe4a7',0]]){
      rect(l-.3,mid-.51+g,r-l+1.6,1.16,.56,color);
      rect(gate+.26,t-.27+g,1.47,mid-t+.86,.56,color);
      if(l===46)rect(49.25,mid-.33+g,1.5,b-mid+1.7,.57,color);
      if(l===59)for(const x of [61,68,74])rect(x-.5,mid-.4+g,1.32,4,.52,color);
      oval(gate+1,mid+g,1.62,1.53,color);
    }
    oval(gate+1,mid,.91,.92,'#f2b674');oval(gate+1,mid,.79,.8,'#fff1cb');
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3;
      oval(gate+1+Math.cos(a)*.49,mid+Math.sin(a)*.49,.145,.145,'#efa15d');
    }
    if(l===46){
      for(let i=0;i<5;i++)rect(50.87+i%2*.6,mid+.86+i*.42,.59,.41,.08,['#f77872','#fbb24d','#96ca55','#62c9d5','#df89bc'][i]);
    }
    for(const x of [l+.77,r+.23])for(const y of [t+1,t+1.54,t+4.57,t+5]){
      oval(x,y,.48,.36,'#589647');flower(x,y,.146,y%1?'#ffae66':'#fff4bb');
    }
  }
  oval(31,36,11.69,6.34,'#eebe72');oval(31,36,11.55,6.24,'#ffe2a4');
  for(let i=0;i<82;i++){
    const a=rnd()*Math.PI*2;
    oval(31+11*Math.cos(a),36+5.85*Math.sin(a),.16,.08,i%2?'#ebb87e':'#fff5bd');
  }
  // Faixa de areia úmida e água rasa antes do canal mais fundo.
  for(const [d,k]of [[.32,'#f2c481'],[.15,'#dcad75'],[.07,'#fff5d4'],[0,'#a0ead8'],[-.17,'#74daca'],[-.46,'#52c7d3'],[-.72,'#43b7d6']]){
   c.beginPath();
   c.moveTo(37-d,0);c.lineTo(37-d,30.92-d);
   c.quadraticCurveTo(37-d,32.02,35.7-d,31.46-d);
   c.ellipse(31,36,10.5+d,5.2+d,0,5.17,5.65,true);
   c.quadraticCurveTo(39+d,32.7,39+d,31.7);
   c.lineTo(39+d,0);c.closePath();fill(k);
  }
  c.save();c.clip();
  const deep=c.createRadialGradient(31,36,.9,31,36,7);
  deep.addColorStop(0,'#327cb670');deep.addColorStop(1,'#3585b700');
  rect(20,30,22,12,0,deep);
  facets(20,0,23,42,1.6,.059);
  for(let i=0;i<124;i++){
    const x=rnd()*22+20,y=rnd()*12+30;
    rect(x,y,.09+rnd()*.46,.037,.018,'#affffe5c');
  }
  c.restore();
  for(let i=0;i<49;i++){
    const a=rnd()*Math.PI*2,x=31+10.8*Math.cos(a),y=36+5.47*Math.sin(a);
    if(x>36&&x<39.6&&y<33||x>27.8&&x<30.2&&y<32)continue;
    oval(x,y,.1+rnd()*.075,.053,i%3?'#fff1bf':'#da9f6f');
  }
  // Faixas de lavanda no apiário, hortas de trigo e pátio de terracota.
  for(const [x,y,w,h] of [[59,53,2.4,4],[65,53,1.4,4],[70,53,1.4,4],[75.6,53,2.4,4],[63,61,2,5],[71,61,2,5]]){
    rect(x,y,w,h,.49,'#81b267');
    for(let u=.3;u<w;u+=.48)for(let v=.21;v<h;v+=.39){
      const a=x+u+rnd()*.14,b=y+v+rnd()*.18;
      oval(a,b,.245,.17,'#559662');
      for(let i=-1;i<=1;i++){
        const dx=a+i*.108,dy=b-.09-rnd()*.19;
        oval(dx,dy,.068,.21,i?'#8560ae':'#a97ccc');
        oval(dx-.014,dy-.088,.059,.1,rnd()<.35?'#f2dffe':'#d0aafa');
      }
    }
  }
  for(const y of [55,63]){
    rect(27.55,y-.63,3.9,2.22,.49,'#bc7950');
    for(let x=28;x<=31;x++)for(let i=0;i<9;i++)oval(x+rnd()*.54,y+rnd(),.08,.046,'#e39a5d');
  }
  for(const x of [6,14,19])for(const y of [55,63]){
    oval(x+.5+(x===6&&y===63?1:0),y+.48,1.79,1.42,'#8dbd5e');
  }
  oval(68.5,64.33,3.77,2.5,'#c8e697');
  for(let i=0;i<25;i++){
    const a=rnd()*Math.PI*2;
    if(Math.sin(a)<-.84)continue;
    flower(68.5+3.51*Math.cos(a),64.3+2.18*Math.sin(a),.079,i%2?'#ffe477':'#fff9d7');
  }
  // Concordâncias de curva nos encontros de vias ortogonais. Uma curva
  // interna arredonda a transição entre as duas bordas de cada rua.
  const joins=[];
  for(const [l,t,r,b,ry] of Paisagem.edges){
    for(const [u,v,w,h,rx] of Paisagem.edges){
      if(b-t<=r-l||w-u<=h-v)continue;
      for(const [x,sx] of [[l,-1],[r,1]])for(const [y,sy] of [[v,-1],[h,1]]){
        if(x<u||x>w||y<t||y>b)continue;
        const radius=Math.min(.89,(sx<0?x-u:w-x)-rx,(sy<0?y-t:b-y)-ry);
        if(radius>.23)joins.push({x,y,sx,sy,radius});
      }
    }
  }
  for(const [d,k] of [[.1,'#93ba65'],[.04,'#dcaa69'],[0,'#f6cd8a']]){
    c.save();c.strokeStyle=k;c.lineJoin='round';c.lineCap='round';
    for(const [w,line]of Paisagem.trails){
      c.lineWidth=w+2*d;c.beginPath();
      for(const [i,[x,y]]of line.entries())if(i)c.lineTo(x,y);else c.moveTo(x,y);
      c.stroke();
    }
    c.restore();
    for(const [x,y,X,Y,r] of Paisagem.edges)rect(x-d,y-d,X-x+2*d,Y-y+2*d,r,k);
    for(const {x,y,sx,sy,radius} of joins){
      const u=x+sx*d,v=y+sy*d;
      c.beginPath();c.moveTo(u-.075*sx,v-.075*sy);
      c.lineTo(x+sx*radius,v-.035*sy);
      c.quadraticCurveTo(u,v,u-.035*sx,y+sy*radius);
      c.closePath();fill(k);
    }
  }
  // A pintura é feita uma única vez no atlas. As juntas param nos
  // cruzamentos e nas pontes, sem transformar a borda em obstáculo.
  function sidewalks(){
    let patch=421;
    const noise=()=>((patch=Math.imul(patch,1664525)+1013904223>>>0)/4294967296);
    const dry=['#ffe6b0','#f6d597','#ffe2a5','#efc17f'];
    for(const [x,y,u,v,r] of Paisagem.edges){
      const along=u-x>v-y,len=along?u-x:v-y,width=along?v-y:u-x;
      if(len<3)continue;
      const city=y<21||y>=70||x>42&&y<45,village=city&&width>=1.8;
      const pavers=city?['#ffe5bf','#ffefcf','#f7d6ae','#ffe2be']:['#f9dba4','#efc48a','#ffe0a8','#efc593'];
      const count=Math.ceil((len-2*r)/(.74+(village?.13:0))),step=(len-2*r)/count;
      for(const side of [-1,1]){
        c.save();c.translate(x,y);if(!along)c.transform(0,1,1,0,0,0);
        if(side>0){c.translate(0,width);c.scale(1,-1)}
        for(let i=0;i<count;i++){
          const a=r+i*step,t=a+.5*step,out=(side>0?width:0)+side*.15;
          const px=x+(along?t:out),py=y+(along?out:t);
          if(Paisagem.route(px,py)<.055||Paisagem.onTrail(px,py)||Paisagem.water(px,py)<.28)continue;
          const tone=pavers[Math.floor(4*noise())];
          if(village){
            // O lado do fundo mostra a face da guia e sombreia a sarjeta.
            Ruas.guia(c,a,step,side<0,tone,i%9===4);
          }else{
            const z=.165+noise()*.065;
            rect(a,.034,step-.024,z,.053,'#ca995c');
            rect(a,-.025,step-.024,z,.054,tone);
          }
          if(noise()<.25&&!village){
            oval(t,.34,.113,.048,'#cd965e75');
            oval(t-.18,.38,.045,.044,'#fff4c0ad');
          }
        }
        c.restore();
      }
    }
    // As trilhas do bosque têm seixos soltos. Nas do vale, lajes largas
    // alternam com terra batida. O veio acompanha as curvas em vez da grade.
    for(const [width,line] of Paisagem.trails){
      const vale=line[0][1]>=54,forest=line[0][1]>=29&&line[0][0]<=20;
      if(!vale&&!forest&&line[0][1]>=20)continue;
      let t=.28;
      for(let j=1;j<line.length;j++){
        const [x,y]=line[j-1],[u,v]=line[j],len=Math.hypot(u-x,v-y);
        c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
        for(;t<len;t+=.36+noise()*.59){
          const px=x+(u-x)*t/len,py=y+(v-y)*t/len;
          if(Paisagem.route(px,py)<.05||Paisagem.water(px,py)<.06)continue;
          const side=noise()>.5?1:-1;
          const a=.12+.2*noise(),b=side*(width*.5-.164);
          oval(t,b+.03,a,.09,'#cb8f547e');
          oval(t,b,a,.085,dry[Math.floor(4*noise())]);
          if(noise()<.75)oval(t-.18,-b,.117,.055,'#e4b178');
          if(vale||forest){
            const s=.13+noise()*.17,k=(noise()-.5)*.38;
            oval(t,k+.06,s,s*1.16,'#cf965e85');
            oval(t,k,s,s*1.14,vale?'#ffe1a6':'#ffd99b');
            oval(t-.06,k-.13,s*.58,.043,'#ffebbc');
          }
        }
        t-=len;c.restore();
      }
    }
  }
  Ruas.leitos(c,Paisagem.edges);
  Ruas.terra(c,Paisagem.edges);
  sidewalks();
  // Jardim individual, caminho até a porta e canteiros de cada família.
  for(const [iHome,{x,y}] of Bairro.homes.entries()){
    rect(x-3.97,71.8,8.96,6.87,.96,'#77b75b');
    rect(x-3.81,72,8.64,6.49,.8,'#b2da70');
    // O caminho de lajes para na guia, sem cobrir o calçamento da rua.
    rect(x-.42,y-1,1.9,3.13,.12,'#7f5a4652');
    rect(x-.42,y-1,1.84,3.06,.12,'#b98a68');rect(x-.42,y-1,1.84,3,.12,'#fff0d2');
    rect(x-.3,y-1,1.6,2.94,.06,Ruas.piso(c,'laje'));
    rect(x-.3,y-1,.07,2.94,0,'#7a4a3a38');
    for(const k of [-1,1]){
      const u=x+.5+k*2.55;
      rect(u-1.24,y+.46,2.48,.82,.37,'#49945b');
      const accent=['#fa9f91','#fff8df','#fbb44d','#b898ef','#fad477','#ff9cc6'][iHome%6];
      for(let i=0;i<6;i++)flower(u-.95+i*.38,y+.86+.13*Math.sin(i*5),.119,i%3===0?'#fff4c8':accent);
    }
  }
  // Lajes baixas de travessia, sempre fora da água.
  for(const [x,y]of [[29,25],[11,27],[45,30.5],[68,46],[11,51.6],[68,54]]){
    for(const a of [-.62,0,.62]){
      rect(x+a-.19,y-.74,.38,1.48,.115,'#daab69');
      rect(x+a-.19,y-.79,.38,1.48,.115,'#ffedbb');
    }
  }
  for(let i=0;i<1550;i++){const x=rnd()*81,y=rnd()*69;if(Paisagem.route(x,y)<-.14)oval(x,y,.06+rnd()*.18,.065,i%2?'#ffe5ab':'#eaba79')}
  // Ampliar as clareiras onde os caminhos se encontram.
  for(const [x,y,r] of clearings){
    for(const [f,color] of [[1,'#f6cd8a'],[.88,'#ffde9f'],[.74,'#dc9958'],[.695,'#fff0be']])oval(x,y,r*f,r*f,color);
    flower(x,y,.37,'#e8b47b');
  }
  Ruas.travessias(c);
  for(const [x,y] of [[12.6,17.1],[24.6,17],[35.4,17],[18,22.3],[29.1,21.4],[45,22.1],[58,22.4],[7.4,80.1],[30.9,80.1],[60.3,80]])Ruas.tampa(c,x,y);
  Ruas.giz(c);
  Arquitetura.streetscape(c);
  // As moitas passam por cima das guias, mas nunca sobre a horta, as
  // calçadas do comércio, os portões e o caminho até a porta das casas.
  Ruas.beiradas(c,(x,y)=>x>21.6&&x<35.4&&y>11.4&&y<16.3||x>4.6&&x<16.4&&y>18.6&&y<25.4||
    Arquitetura.streets.some(([l,t,r,b])=>x>l-.35&&x<r+.35&&y>t-.35&&y<b+.45)||
    clearings.some(([u,v,r])=>Math.hypot(x-u,y-v)<r+.12)||
    yards.some(([l,r,t,b])=>x>l-.1&&x<r+1.1&&y>t-.1&&y<b+1.1)||
    Bairro.homes.some(h=>x>h.x-.7&&x<h.x+1.7&&y>76&&y<79.2)||
    Math.hypot(x-5.5,y-42.5)<5.2);
  Ruas.pes(c);
  rect(4.9,18.9,11.2,6.25,.47,'#88b647');
  for(let j=0;j<6;j++)for(const x of [5,11]){
    const y=19+j;
    rect(x,y+.1,5,.91,.42,'#793f2e');
    rect(x,y+.06,5,.82,.41,'#ad6039');
    rect(x+.08,y+.09,4.8,.36,.18,'#c37a48');
    for(let i=0;i<28;i++)oval(x+.27+rnd()*4.5,y+.17+rnd()*.53,rnd()*.08+.03,.047,i%2?'#693d293b':'#ffbb694d');
  }
  for(const [x,y,n,h] of Paisagem.bridges){
   c.save();c.translate(x,y);if(h){c.translate(2,0);c.rotate(Math.PI/2)}
   // A sombra passa por baixo do tabuleiro. Os batentes ficam fora da faixa de passagem.
   rect(-.04,.04,n+.11,2.26,.17,'#3f576649');
   rect(-.13,0,n+.26,2,.08,'#915b48');
   for(let i=0;i<n*3+1;i++){
     const x=i/3-.14;
     rect(x,.06,.302,1.88,.05,i%2?'#d99456':'#e0a05e');
     rect(x+.014,.1,.042,1.8,.02,'#ffe0a0');
     rect(x+.16,.34+i%4*.16,.031,.71,.015,'#ac653e80');
     for(const v of [.24,1.76])oval(x+.15,v,.045,.042,'#854632');
   }
   for(let j of [.04,1.96]){
     rect(-.1,j-.06,n+.2,.12,.045,'#925436');
     for(let i=0;i<=n;i++){
       if(i!==0&&i!==n&&i%2)continue;
       oval(i,j,.17,.17,'#764530');oval(i,j-.08,.14,.12,'#ffd08c');
     }
   }c.restore();
  }
  fundo=el;return el;
 }
 // A entrada da casa e a soleira da rua compartilham a mesma coordenada.
 const walkways=Arquitetura.stoops;
 function map(P,build,trees,objects=[],field={}){
   const el=document.createElement('canvas');el.width=Vale.W*13;el.height=Vale.H*13;
   const c=el.getContext('2d');c.scale(13/16,13/16);c.drawImage(terrain(),0,0,Vale.W*16,Vale.H*16);
   if(typeof Estrada41!=='undefined')Estrada41.road(c);
   walkways(c,build);
   for(const k in field){
     const [x,y]=k.split(',').map(Number),p=field[k];
     Volume.put(c,Objetos.plant(p.c,p.st),x*16+8,y*16+11,.91);
   }
   for(const o of objects){
     if(o.model)Volume.put(c,o.model(),(o.x0+o.x1)/2,o.base,.82);
     else if(o.rail){
       const [x,y,dirs,wood]=o.rail;c.fillStyle=wood?'#a65b34':'#fffbea';
       for(const [i,[a,b]]of [[-1,0],[1,0],[0,-1],[0,1]].entries())
         if(dirs[i])c.fillRect(x-1.3+Math.min(0,a)*8,y-1.3+Math.min(0,b)*8,2.6+8*Math.abs(a),2.6+8*Math.abs(b));
     }
   }
   for(const tr of trees){
     const im=Quintais.tree(tr);
     Volume.put(c,im,tr.x*16+8,tr.y*16+14,.63);
   }
   for(const p of Vale.spots)Vale.draw(c,p,0,null,true);
   Volume.put(c,fountainModel(),fountain.x,fountain.y);
   for(const b of build)VilaPoly.draw(c,{...b,swing:0},b.polyTime||0,{fx:-20,fy:-20},false);
   if(typeof pistaChao46==='function'){
     pistaChao46(c);
     for(const [gx,gy,col,sign] of [[5.5,42.5,'#5a3390','Z'],[74.5,42,'#ab2c73','♫']]){
       const x=gx*16,y=gy*16;
       c.fillStyle=col;c.strokeStyle='#fff7da';c.lineWidth=4;
       c.beginPath();c.arc(x,y,24,0,7);c.fill();c.stroke();
       c.fillStyle='#fff';c.font='bold 31px sans-serif';c.textAlign='center';c.fillText(sign,x,y+10);
     }
   }
   const x=P.fx*16,y=P.fy*16;
   c.beginPath();c.arc(x,y,26,0,7);c.fillStyle='#9c3156';c.fill();c.strokeStyle='white';c.lineWidth=6;c.stroke();
   Objetos.fit(c,Bonecos.person('lorena',{hairColor:'mel'}),x,y-6,50,56);
   return el;
 }
 return {terrain,map:(...a)=>Volume.leve(()=>map(...a)),yards,clearings,walkways,fountain,drawFountain};
})();
