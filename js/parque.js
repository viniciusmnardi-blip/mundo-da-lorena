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
 // O piso de cada rua vem dito no sexto campo: 'pedra' ou 'terra'.
 const tipo=e=>e[5]||'terra';
 // Traduz as listas do mapa em formas. Muda o traçado, nada muda aqui.
 function planta({W,H,edges,trails,clearings=[],yards=[],passeio,estrada,agua,praia}){
   const E=Estradas,passeios=passeio?[].concat(passeio):[],ruas=edges.filter(e=>tipo(e)==='pedra');
   const terra=edges.filter(e=>tipo(e)==='terra').map(E.caixa),trilhos=[];
   for(const [w,pts] of trails)terra.push(E.linha(E.macia(pts),w));
   for(const [x,y,r] of clearings)terra.push(E.disco(x,y,r));
   // Jardins: o caminho que atravessa, a travessa dos bancos e a pracinha.
   for(const [l,r,t,b,gate] of yards){
     const mid=(t+b+1)/2;
     terra.push(E.caixa([gate+.2,t-.4,gate+1.8,b+1.4,.3]),E.caixa([l+1.4,mid-.5,r-.4,mid+.5,.5]),E.disco(gate+1,mid,1.55));
   }
   if(estrada){
     for(const l of estrada.linhas){terra.push(E.linha(l,estrada.largura));trilhos.push({l,w:estrada.largura})}
     terra.push(E.caixa(estrada.patio));
   }
   for(const e of edges){
     const [x,y,u,v]=e,w=Math.min(u-x,v-y),h=w/2;
     if(tipo(e)==='terra'&&w>=1.8)trilhos.push({w,l:u-x>v-y?[[x+h,y+h],[u-h,y+h]]:[[x+h,y+h],[x+h,v-h]]});
   }
   // A pedra acaba reta onde encosta na terra e redonda onde acaba na grama.
   const solta=E.campo(W,H,[...terra,...passeios.map(E.anel)],0),pedra=[];
   // Ponta que entrou numa rua de terra atravessada recua até a beira dela.
   // Se outra pedra segue adiante, é cruzamento, e a pedra não se interrompe.
   const segue=(x,y)=>ruas.some(([a,b,u,v])=>x>a&&x<u&&y>b&&y<v);
   // Só recua o lado que está quase todo na terra: uma rua que chega no meio não conta.
   const recua=(x,y,dx,dy,meia)=>{
     let k=0;const entrou=[-.5,0,.5].every(q=>E.le(solta,x+dx*.06-dy*q*meia,y+dy*.06+dx*q*meia)<-.02);
     if(!entrou||segue(x-dx*.3,y-dy*.3))return 0;
     while(k<3&&E.le(solta,x+dx*(k+.06),y+dy*(k+.06))<-.02)k+=.0625;
     return k<3?k:0;
   };
   for(let [x,y,u,v,r] of ruas){
     const d=u-x>v-y,cx=(x+u)/2,cy=(y+v)/2;
     if(u-x>2.5){x+=recua(x,cy,1,0,(v-y)/2);u-=recua(u,cy,-1,0,(v-y)/2)}
     if(v-y>2.5){y+=recua(cx,y,0,1,(u-x)/2);v-=recua(cx,v,0,-1,(u-x)/2)}
     const mx=(x+u)/2,my=(y+v)/2,ponta=(a,b)=>E.le(solta,a,b)<-.12?.06:r;
     if(d)pedra.push(E.caixa([x,y,mx+1,v,ponta(x-.3,my)]),E.caixa([mx-1,y,u,v,ponta(u+.3,my)]));
     else pedra.push(E.caixa([x,y,u,my+1,ponta(mx,y-.3)]),E.caixa([x,my-1,u,v,ponta(mx,v+.3)]));
   }
   // Alamedas dos quintais têm pintura própria, mas também abrem a guia.
   const portas=[];
   for(const [,,t,b,gate] of yards)portas.push(E.caixa([gate+.2,t-.6,gate+1.8,b+1.6,.1]));
   const p=E.plano({W,H,solta,pedra,passeios,portas,seco:agua&&((x,y)=>agua(x,y)-.12),praia});
   p.trilhos=trilhos;p.ruas=ruas;p.clearings=clearings;p.agua=agua;return p;
 }
 // Dois passes: a terra vai antes do lago e do rio, que pintam a margem por
 // cima dela; a pedra vai depois e para numa soleira antes da água.
 function chaoDeTerra(c,p){p.borda=Estradas.pintaTerra(c,p,p.trilhos)}
 function chaoDePedra(c,p){
   Object.assign(p,Estradas.pintaPedra(c,p,{piso:piso(c,'mel'),agua:p.agua}));
   // Embaixo da cantaria das lojas e da praça ninguém veria as manchas.
   const coberta=(x,y,u,v)=>[...Planta51.calcadas,Planta51.praca].some(([a,b,c,d])=>x>=a-.9&&y>=b-.2&&u<=c+.9&&v<=d+.1);
   for(const [x,y,u,v] of p.ruas)if(!coberta(x,y,u,v))manchas(c,x,y,u-x,v-y,Math.ceil((u-x)*(v-y)*.42),Math.round(x*91+y*37)+5);
   for(const o of p.passeios)Estradas.passeio(c,o,p);
   for(const [x,y,r] of p.clearings)Estradas.rotatoria(c,x,y,r);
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
 // A beirada deixa de ser uma linha: moitas, flores e seixos passam por cima
 // dela. Andam pelo contorno pintado, então acompanham curva e rotatória.
 function beiradas(c,proibido,p){
   const rnd=sorteio(90217),{chao,rua,W,H}=p;
   const por=(x,y)=>{
     const a=rnd(),b=rnd(),s=.74+rnd()*.6;
     if(x<2.6||y<1.6||x>W-2||y>H-2||proibido(x,y)||p.agua&&p.agua(x,y)<.34||p.praia&&p.praia(x,y)<.2)return;
     if(a<.17)seixos(c,x,y,rnd);else moita(c,x,y,s,rnd,b<.24?petalas[Math.floor(b*25)]:null);
   };
   for(const [lacos,fora,outro] of [[p.borda||[],.1,rua],[p.meio||[],.36,null]])for(const l of lacos){
     let falta=rnd();
     for(const [x,y,tx,ty] of Estradas.passos(l,.2)){
       if((falta-=.2)>0)continue;
       falta=.38+rnd()*rnd()*2.4;
       const k=fora+rnd()*.07,u=x-ty*k,v=y+tx*k;
       if(outro?Estradas.le(outro,u,v)<.5:Estradas.le(chao,u,v)<.3)continue;
       por(u,v);
     }
   }
 }
 // Faixas de pedestre: x,y é o canto. `v` atravessa uma rua vertical.
 const faixas=Planta51.faixas;
 // Na terra não há tinta: a travessia é de lajes claras, assentadas no chão.
 function travessias(c,p){
   const {rect}=kit(c),arco=['#ff9d9d','#ffc887','#ffe88a','#a9dd8f','#8fd3e8','#c3adf0'];
   for(const [x,y,w,h,d,tipo] of faixas){
     const terra=p&&Estradas.le(p.rua,x+w/2,y+h/2)>.1;
     const n=tipo?6:4,largo=(d==='v'?w:h)-.42,passo=largo/n;
     for(let i=0;i<n;i++){
       const a=.21+i*passo+passo*.13,b=passo*(tipo?.86:.68);
       const [X,Y,W,H]=d==='v'?[x+a,y,b,h]:[x,y+a,w,b];
       if(terra){rect(X,Y+.07,W,H,.12,'#a5724f');rect(X,Y,W,H,.12,['#f9e3c0','#f1d0a6','#fdecd0'][i%3]);rect(X+.05,Y+.045,W-.1,.05,.025,'#fffaeac0');continue}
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
   const sol=[45.6,80.1];
   c.beginPath();c.arc(...sol,.26,0,tau);c.fillStyle='#fff0a060';c.fill();traco('#fff3b4');
   for(let i=0;i<9;i++){const a=i*tau/9;c.beginPath();c.moveTo(sol[0]+Math.cos(a)*.36,sol[1]+Math.sin(a)*.36);c.lineTo(sol[0]+Math.cos(a)*.54,sol[1]+Math.sin(a)*.54);traco('#fff3b4')}
   const cor=(x,y,s,k)=>{c.beginPath();c.moveTo(x,y+s);c.bezierCurveTo(x-s*1.7,y-s*.2,x-s*.8,y-s*1.3,x,y-s*.35);c.bezierCurveTo(x+s*.8,y-s*1.3,x+s*1.7,y-s*.2,x,y+s);c.fillStyle=k+'50';c.fill();traco(k)};
   cor(46.9,80.05,.3,'#ffc4d6');cor(47.65,80.35,.19,'#ffe3ec');
   for(const [x,y,k] of [[55.4,79.95,'#dcecff'],[73.2,80.1,'#ffd6e2'],[9.9,80.15,'#fff2b0']]){
     for(let i=0;i<5;i++){const a=i*tau/5;c.beginPath();c.arc(x+Math.cos(a)*.21,y+Math.sin(a)*.21,.135,0,tau);traco(k)}
     c.beginPath();c.arc(x,y,.09,0,tau);c.fillStyle='#fff0a0';c.fill();
   }
   c.restore();
 }
 // Pé dos postes: anel de pedra com terra e florzinhas, rente ao chão.
 const postes=[...Planta51.lampioes,...Bairro.homes.map(h=>[h.x+3,81])].map(([x,y])=>[x+.5,y+1]);
 const vasos=Planta51.vasos.map(([x,y])=>[x+.5,y+1]);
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
 // Varal de bandeirinhas entre os postes da alameda e da rua do comércio, bem
 // acima das cabeças. Cada trecho de duas casas entra na fila de profundidade sozinho.
 const vaos=Planta51.varais;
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
   for(const [x0,y0] of vaos)for(let k=0;k<3;k++){
     const base=(y0+1)*16,x=(x0+.5+k*2)*16;
     objetos.push({base,x0:x,x1:x+32,y0:base-58,y1:base+1,draw:c=>{
       const im=varal(),{A,S}=im,o=Vista.point(16,0),f=im.width/3;
       // O recorte começa no primeiro poste; o objeto fica no meio do trecho.
       // Fica transparente enquanto a Lolo passa logo atrás das bandeirinhas.
       const {fx,fy}=pessoa(),d=Math.max(Math.abs(fx*16-x-16)-16,Math.abs(fy-y0)*16-18);
       if(d<14)c.globalAlpha*=Math.max(.3,d/14);
       // Só a faixa que tem tecido é copiada, não o céu em volta.
       const topo=k*A.y/3,alto=A.y/3+15;
       c.drawImage(im,k*f,topo*S,f,alto*S,x+16-o.x-.02,base-33-o.y,f/S+.04,alto);
     }});
   }
 }
 return {azulejo,piso,manchas,planta,tipo,chaoDeTerra,chaoDePedra,passeio:Estradas.passeio,beiradas,travessias,tampa,giz,pes,luz,varais,postes,vasos,faixas};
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
 const yards=Planta51.quintais;
 const clearings=[...Planta51.rotatorias,Planta51.palco];
 // A conta das ruas vem separada da pintura: na capa são dois passos curtos em
 // vez de um longo. Quem chamar o terreno direto faz os dois.
 let desenho;
 function prepara(){
   return desenho=desenho||Ruas.planta({W:Vale.W,H:Vale.H,edges:Paisagem.edges,trails:Paisagem.trails,clearings,yards,
     passeio:Planta51.passeio,agua:Paisagem.water,praia:(x,y)=>Paisagem.lake(x,y)-Planta51.lago.praia,
     estrada:typeof Estrada41==='undefined'?null:Estrada41});
 }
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
      // Longe da água o recorte jogaria a faceta fora.
      if(Paisagem.water(a+step/2,b+step/2)>step)continue;
      c.beginPath();c.moveTo(a,b+step*rnd());c.lineTo(a+step*rnd(),b);c.lineTo(a+step,b+step);c.closePath();
      c.globalAlpha=rnd()*alpha;fill(rnd()<.45?'#fff9c6':'#427e8d');
    }
    c.globalAlpha=1;
  }
  function flower(x,y,s,color){
    for(let i=0;i<5;i++)oval(x+s*Math.cos(i*1.257),y+s*.76*Math.sin(i*1.257),s*.8,s*.7,color);
    oval(x,y,s*.63,s*.56,'#ffbe37');
  }
  Estradas.gramado(c,Vale.W,Vale.H);
  for(let i=0;i<1100;i++){
   const x=rnd()*Vale.W,y=rnd()*Vale.H;
   c.beginPath();
   for(let j=0;j<3;j++){const a=x+j*.13;c.moveTo(a,y);c.lineTo(a-.09+j*.08,y-rnd()*.18-.07);c.lineTo(a+.11,y)}
   fill(i%3?'#73ad625c':'#eafb977b');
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
    for(let i=0;i<700;i++){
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
  Estradas.floradas(c,Vale.W,Vale.H,flower);
  const pracinhas=[];
  for(const [l,r,t,b,gate] of yards){
    // O chão batido é pintado com as ruas. Um caminho atravessa o jardim, com uma pracinha redonda e uma travessa para os bancos.
    const mid=(t+b+1)/2,meio=gate+1;
    rect(l+.11,t+.12,r-l+.78,b-t+.55,.83,'#78b244');
    rect(l+.31,t+.36,r-l+.38,b-t+.07,.7,'#abda5c');
    pracinhas.push([meio,mid]);
    for(const x of [l+.77,r+.23])for(const y of [t+1,t+1.54,b-.1,b+.4]){
      oval(x,y,.48,.36,'#589647');flower(x,y,.146,y%1?'#ffae66':'#fff4bb');
    }
  }
  // O lago espera a terra das ruas: a areia da margem fica por cima dela.
  const margem=()=>{
  const {x:lx,y:ly,rx:lrx,ry:lry}=Planta51.lago;
  oval(lx,ly,lrx+1.19,lry+1.14,'#eebe72');oval(lx,ly,lrx+1.05,lry+1.04,'#ffe2a4');
  for(let i=0;i<92;i++){
    const a=rnd()*Math.PI*2;
    oval(lx+(lrx+.5)*Math.cos(a),ly+(lry+.62)*Math.sin(a),.16,.08,i%2?'#ebb87e':'#fff5bd');
  }
  // O rio é uma fita de largura variável colada ao lago. Os dois contornos giram
  // para o mesmo lado, senão a sobreposição da foz viraria um buraco.
  const fita=d=>{
    const p=Planta51.rio,lado=[[],[]];
    for(let i=0;i<p.length;i++){
      const [a,b]=p[Math.max(0,i-1)],[u,v]=p[Math.min(p.length-1,i+1)],n=Math.hypot(u-a,v-b);
      for(const s of [0,1])lado[s].push([p[i][0]+(s?1:-1)*(b-v)/n*(p[i][2]+d),p[i][1]+(s?1:-1)*(u-a)/n*(p[i][2]+d)]);
    }
    return lado[0].concat(lado[1].reverse());
  };
  // Faixa de areia úmida e água rasa antes do canal mais fundo.
  for(const [d,k]of [[.32,'#f2c481'],[.15,'#dcad75'],[.07,'#fff5d4'],[0,'#a0ead8'],[-.17,'#74daca'],[-.46,'#52c7d3'],[-.72,'#43b7d6']]){
   c.beginPath();
   c.ellipse(lx,ly,lrx+d,lry+d,0,0,Math.PI*2);c.closePath();
   for(const [i,[x,y]]of fita(d).entries())if(i)c.lineTo(x,y);else c.moveTo(x,y);
   c.closePath();fill(k);
  }
  c.save();c.clip();
  const deep=c.createRadialGradient(lx,ly,.9,lx,ly,8);
  deep.addColorStop(0,'#327cb670');deep.addColorStop(1,'#3585b700');
  rect(lx-12,ly-7,24,14,0,deep);
  facets(lx-12,ly-7,24,52,1.6,.059);
  for(let i=0;i<150;i++){
    const x=lx-11.5+rnd()*23,y=ly-6+rnd()*12;
    rect(x,y,.09+rnd()*.46,.037,.018,'#affffe5c');
  }
  c.restore();
  for(let i=0;i<58;i++){
    const a=rnd()*Math.PI*2,x=lx+(lrx+.3)*Math.cos(a),y=ly+(lry+.27)*Math.sin(a);
    if(Planta51.noRio(x,y)<.5||Planta51.naPonte(x,y))continue;
    oval(x,y,.1+rnd()*.075,.053,i%3?'#fff1bf':'#da9f6f');
  }
  };
  // Faixas de lavanda no apiário, hortas de trigo e pátio de terracota.
  for(const [x,y,w,h] of [[59,53.4,2.4,4],[65,53.4,1.3,4],[70,53.4,1.4,4],[75.6,53.4,2.4,4],[71.4,61.2,2.4,4.4]]){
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
    for(const [f,k] of [[1,'#6fae4738'],[.8,'#6fae4738'],[.58,'#5fa03d40']])oval(x+.5+(x===6&&y===63?1:0),y+.48,1.79*f,1.42*f,k);
  }
  // Terra fofa sob as fileiras de girassóis e flores rasteiras entre as sebes.
  for(const [x,y] of Planta51.girassois){
    rect(x-.02,y+.12,3.04,.92,.34,'#8a5133');rect(x-.02,y+.08,3.04,.82,.34,'#ad6a40');rect(x+.08,y+.12,2.84,.3,.15,'#c5824f');
  }
  for(const [x,y] of [[66.9,67.9],[74.9,67.9]])for(const v of [0,2.1]){
    rect(x,y+v-.02,5.1,.56,.26,'#6faa48');
    for(let i=0;i<13;i++)flower(x+.3+i*.375,y+v+.26+.07*Math.sin(i*4),.1,['#fff6d1','#ff9fb6','#ffd35c','#cdb2ff'][i%4]);
  }
  oval(68.5,64.33,3.77,2.5,'#c8e697');
  for(let i=0;i<25;i++){
    const a=rnd()*Math.PI*2;
    if(Math.sin(a)<-.84)continue;
    flower(68.5+3.51*Math.cos(a),64.3+2.18*Math.sin(a),.079,i%2?'#ffe477':'#fff9d7');
  }
  // Toda rua, trilha, rotatória e a estrada da caminhonete saem do mesmo
  // desenho, com curva de concordância em cada encontro (js/estradas.js).
  const planta=prepara();
  Ruas.chaoDeTerra(c,planta);
  margem();
  Estradas.areia(c,planta,planta.praia);
  Ruas.chaoDePedra(c,planta);
  for(const [x,y] of pracinhas){
    oval(x+.03,y+.07,1,.99,'#a86f3d66');oval(x,y,.96,.95,'#e4ae78');oval(x,y-.02,.86,.85,'#fff1cb');
    for(let i=0;i<6;i++)oval(x+Math.cos(i*Math.PI/3)*.52,y+Math.sin(i*Math.PI/3)*.52,.17,.165,i%2?'#efa15d':'#f7c06e');
    oval(x,y,.2,.2,'#efa15d');
  }
  if(typeof Estrada41!=='undefined')Estrada41.vaga(c);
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
  Ruas.travessias(c,planta);
  for(const [x,y] of Planta51.tampas)Ruas.tampa(c,x,y);
  Ruas.giz(c);
  Arquitetura.streetscape(c);
  // As moitas passam por cima das guias, mas nunca sobre a horta, as
  // calçadas do comércio, os portões e o caminho até a porta das casas.
  Ruas.beiradas(c,(x,y)=>x>34.6&&x<50.4&&y>11.4&&y<18.3||x>4.6&&x<16.4&&y>18.6&&y<25.4||
    Arquitetura.streets.some(([l,t,r,b])=>x>l-.35&&x<r+.35&&y>t-.35&&y<b+.45)||
    clearings.some(([u,v,r])=>Math.hypot(x-u,y-v)<r+.12)||
    yards.some(([l,r,t,b])=>x>l-.1&&x<r+1.1&&y>t-.1&&y<b+1.1)||
    Bairro.homes.some(h=>x>h.x-.7&&x<h.x+1.7&&y>76&&y<79.2)||
    Math.hypot(x-5.5,y-42.5)<5.2||Planta51.noPasseio(x,y)<.1||Planta51.noLargo(x,y)<.15,planta);
  Ruas.pes(c);
  rect(4.9,18.9,11.2,6.25,.47,'#88b647');
  for(let j=0;j<6;j++)for(const x of [5,11]){
    const y=19+j;
    rect(x,y+.1,5,.91,.42,'#793f2e');
    rect(x,y+.06,5,.82,.41,'#ad6039');
    rect(x+.08,y+.09,4.8,.36,.18,'#c37a48');
    for(let i=0;i<28;i++)oval(x+.27+rnd()*4.5,y+.17+rnd()*.53,rnd()*.08+.03,.047,i%2?'#693d293b':'#ffbb694d');
  }
  // Cada ponte tem a sua largura. A do calçadão já saiu junto com ele, tábua a
  // tábua na curva do oval, e o píer nasce da própria calçadinha.
  for(const [x,y,n,h,l=2] of Paisagem.bridges){
   Estradas.cabeceira(c,[x,y,n,h,l],(a,b)=>Planta51.noPasseio(a,b)<.2?0:Paisagem.water(a,b));
   c.save();c.translate(x,y);if(h){c.translate(l,0);c.rotate(Math.PI/2)}
   // A sombra passa por baixo do tabuleiro. Os batentes ficam fora da faixa de passagem.
   rect(-.04,.04,n+.11,l+.26,.17,'#3f576649');
   rect(-.13,0,n+.26,l,.08,'#915b48');
   for(let i=0;i<n*3+1;i++){
     const x=i/3-.14;
     rect(x,.06,.302,l-.12,.05,i%2?'#d99456':'#e0a05e');
     rect(x+.014,.1,.042,l-.2,.02,'#ffe0a0');
     rect(x+.16,.34+i%4*.16,.031,.71,.015,'#ac653e80');
     for(const v of [.24,l-.24])oval(x+.15,v,.045,.042,'#854632');
   }
   for(let j of [.04,l-.04]){
     rect(-.1,j-.06,n+.2,.12,.045,'#925436');
     // Pilaretes em passo igual: nas pontas e no meio, ou de dois em dois.
     for(let i=0;i<=n;i+=n<=3?n/2:i+2>n&&i<n?n-i:2){
       oval(i,j,.17,.17,'#764530');oval(i,j-.08,.14,.12,'#ffd08c');
     }
   }c.restore();
  }
  // Os campos ocupam alguns megas e não servem mais para nada.
  desenho=null;fundo=el;return el;
 }
 // A entrada da casa e a soleira da rua compartilham a mesma coordenada.
 const walkways=Arquitetura.stoops;
 function map(P,build,trees,objects=[],field={}){
   const el=document.createElement('canvas');el.width=Vale.W*13;el.height=Vale.H*13;
   const c=el.getContext('2d');c.scale(13/16,13/16);c.drawImage(terrain(),0,0,Vale.W*16,Vale.H*16);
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
   // Pista de drift, gramado do drone, oficina, obra e palco também aparecem no mapa.
   if(typeof pistaChao46==='function')pistaChao46(c);
   if(typeof Familia!=='undefined'){
     Familia.pista(c);Recantos51.chao(c);
     for(const [id,gx,gy] of Familia.patches)if(id!=='poste'&&id!=='aula')
       Volume.put(c,Familia.prop(id),gx*16+8,gy*16+8,id==='obra'?1.31:1.15);
   }
   const x=P.fx*16,y=P.fy*16;
   c.beginPath();c.arc(x,y,26,0,7);c.fillStyle='#9c3156';c.fill();c.strokeStyle='white';c.lineWidth=6;c.stroke();
   Objetos.fit(c,Bonecos.person('lorena',{hairColor:'mel'}),x,y-6,50,56);
   return el;
 }
 return {terrain,prepara,map:(...a)=>Volume.leve(()=>map(...a)),yards,clearings,walkways,fountain,drawFountain};
})();
