// O mundo de cada personagem: cenário, objetos, recipientes, luzes e falas do desafio
// surpresa. O desafio acontece onde a pessoa vive, com as coisas que ela usa.
const Mundos52=(()=>{
 const A=typeof Acervo52!=='undefined'?Acervo52:require('./acervo52.js');
 const ink='#4b2b52',creme='#fffaf0',rosa='#f1598c',azul='#3f93e6',ouro='#ffc23c',verde='#2fb58b',roxo='#8d63cf',laranja='#ff8b3d';
 const CHAO=338,tau=Math.PI*2,faixa=n=>Array.from({length:n},(_,i)=>i);
 // ---------------------------------------------------------------- peças de cenário
 function kit(T){
  const {c,box,dot,line,path,ring,grad,local,cloud}=T,obj=(id,x,y,w,yaw=.15)=>A.desenhar(c,id,x,y,w,yaw);
  const parede=(a,b,tipo,cor='#ffffff2e')=>{
   c.fillStyle=grad(0,CHAO,a,b);c.fillRect(0,0,720,CHAO);
   if(tipo==='listras')for(let x=0;x<720;x+=56)box(x,0,28,CHAO,0,cor);
   if(tipo==='bolas')for(let j=0;j<8;j++)for(let i=0;i<14;i++)dot(i*54+(j%2)*27+10,j*44+16,4.5,cor);
   if(tipo==='tabuas')for(let y=0;y<CHAO;y+=42){box(0,y,720,2.5,0,cor);for(let x=(y/42%2)*90+40;x<720;x+=180)box(x,y,2.5,42,0,cor)}
   if(tipo==='ripas')for(let x=0;x<720;x+=36)box(x,0,2.5,CHAO,0,cor);
   if(tipo==='tijolos')for(let j=0;j<13;j++)for(let i=-1;i<13;i++)box(i*60+(j%2)*30+2,j*27+2,56,23,4,cor);
   if(tipo==='azulejo'){for(let x=0;x<720;x+=48)box(x,0,2,CHAO,0,cor);for(let y=0;y<CHAO;y+=48)box(0,y,720,2,0,cor)}
   if(tipo==='losangos')for(let j=0;j<8;j++)for(let i=0;i<13;i++){const x=i*60+(j%2)*30,y=j*46+14;path([[x,y-9],[x+7,y],[x,y+9],[x-7,y]],cor)}
  };
  const rodape=(cor,sombra='#00000018')=>{box(0,CHAO-14,720,16,0,cor);box(0,CHAO+2,720,7,0,sombra)};
  const chao=(a,b,tipo,cor='#ffffff24')=>{
   c.fillStyle=grad(CHAO,142,a,b);c.fillRect(0,CHAO,720,142);
   if(tipo==='tabuas')for(let j=0;j<4;j++){const y=CHAO+j*j*9+j*18;box(0,y,720,2,0,cor);for(let i=0;i<6;i++)box(i*150+(j%2)*70,y,2.5,20+j*18,0,cor)}
   if(tipo==='xadrez')for(let j=0;j<4;j++)for(let i=-8;i<9;i++){if((i+j)%2)continue;const p=(u,v)=>[360+u*(56+v*15),CHAO+v*14+v*v*7];path([p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)],cor)}
   if(tipo==='pontos')for(let i=0;i<46;i++)dot((i*137)%720,CHAO+10+(i*61)%126,2+(i%3),cor);
   if(tipo==='folhas')for(let i=0;i<40;i++){const x=(i*113)%720,y=CHAO+12+(i*53)%124;line(x,y,x-3,y-9,2.4,cor);line(x,y,x+4,y-8,2.4,cor)}
  };
  const ceu=(a,b)=>{c.fillStyle=grad(0,CHAO+20,a,b);c.fillRect(0,0,720,CHAO+20)};
  const morro=(y,h,cor,fase=0,n=2)=>{c.beginPath();c.moveTo(0,CHAO+4);for(let x=0;x<=720;x+=12)c.lineTo(x,y-h*Math.sin(x/720*Math.PI*n+fase)-h*.3*Math.sin(x/90+fase));c.lineTo(720,CHAO+4);c.closePath();T.fill(cor)};
  const estrelinhas=(n,cor='#fff6c8',h=250)=>{for(let i=0;i<n;i++)dot((i*173+31)%720,(i*97+13)%h,1.2+(i%3)*.9,cor)};
  const janela=(x,y,w,h,noite,moldura='#fffaf0')=>{
   box(x-8,y-8,w+16,h+16,12,moldura);c.save();c.beginPath();c.roundRect(x,y,w,h,7);c.clip();c.fillStyle=grad(y,h,...(noite?['#2b3270','#5a5fae']:['#8fd6f7','#dff6ff']));c.fillRect(x,y,w,h);
   if(noite){for(let i=0;i<9;i++)dot(x+(i*37+9)%w,y+(i*23+7)%h,1.6,'#fff3b8');dot(x+w*.74,y+h*.27,h*.13,'#ffeeb0')}else{cloud(x+w*.35,y+h*.34,h*.16,'#ffffffd8');dot(x+w*.3,y+h*1.12,w*.5,'#8fd07a',h*.32);dot(x+w*.85,y+h*1.12,w*.45,'#6fbf6c',h*.36)}
   c.restore();box(x+w/2-3,y,6,h,0,moldura);box(x,y+h/2-3,w,6,0,moldura);box(x-14,y+h+6,w+28,9,4,moldura)};
  const prat=(x,y,w,ids,s=54,cor='#b9774a')=>{ids.forEach((id,i)=>id&&obj(id,x+w*(i+.5)/ids.length,y-s*.46,s));box(x-6,y+6,w+12,5,2,'#00000022');box(x-6,y,w+12,9,4,cor);box(x-6,y,w+12,3,2,'#ffffff55')};
  const placa=(txt,cor,x=360,y=30,letra=creme)=>{c.font='900 21px "Baloo 2",system-ui,sans-serif';const w=(c.measureText?.(txt)?.width||txt.length*13)+44;box(x-w/2,y-17,w,39,17,'#00000026');box(x-w/2,y-20,w,39,17,cor);box(x-w/2+4,y-16,w-8,31,13,'#ffffff26');T.text(txt,x,y+1,21,letra)};
  const arvore=(x,y,r,cor,copa='#0001')=>{box(x-r*.13,y-r*.75,r*.26,r*.8,6,'#a5673f');cloud(x,y-r*1.25,r*.72,cor);dot(x-r*.25,y-r*1.5,r*.26,'#ffffff30')};
  const cerca=(y,cor='#fff6e6')=>{for(let x=-8;x<730;x+=34){box(x,y-34,16,44,5,cor);path([[x,y-32],[x+8,y-44],[x+16,y-32]],cor)}box(0,y-24,720,7,3,cor);box(0,y-6,720,7,3,cor)};
  const mata=(x,y,r,cor)=>{for(const [u,q]of [[-1,.7],[0,1],[1,.75]])dot(x+u*r*.8,y,r*q*.75,cor,r*q*.6)};
  const lampada=(x,y,cor='#fff0a8')=>{line(x,0,x,y-12,3,'#6b5870');path([[x-20,y],[x-9,y-15],[x+9,y-15],[x+20,y]],'#6b5870');dot(x,y+2,10,cor);dot(x,y+6,38,'#fff3b03a')};
  const tapete=(cor,cor2,y=414)=>{dot(360,y,300,cor,50);dot(360,y,268,cor2,41);dot(360,y,250,cor,37)};
  const toldo=(y,a,b)=>{for(let i=0;i<12;i++){const k=i%2?a:b;box(i*60,y,60,30,0,k);dot(i*60+30,y+30,30,k,15)}box(0,y,720,5,0,'#00000014')};
  // Bandeirinhas só para quem vive em festa.
  const varal=(y,cores)=>{for(let i=0;i<15;i++){const x=i*50,k=y+18*Math.sin((i+.5)/15*Math.PI);path([[x+4,k],[x+46,k+1],[x+25,k+28]],cores[i%cores.length])}};
  return {...T,obj,parede,rodape,chao,ceu,morro,estrelinhas,janela,prat,placa,arvore,cerca,mata,lampada,tapete,toldo,varal};
 }
 // ---------------------------------------------------------------- lugares
 const cenas={
  jogos(K){const {box,obj,dot}=K;K.parede('#40386f','#6d5cab','losangos','#ffffff14');K.rodape('#f0b04a');K.chao('#8d6fd0','#5e4aa3','tabuas');
   box(28,52,196,120,14,'#2a2548');box(38,62,176,100,8,'#4fc3e8');box(38,128,176,34,0,'#5ec76a');K.cloud(84,88,15,'#ffffffcc');for(const [x,h]of [[150,30],[172,46]])box(x,128-h,20,h,4,'#e07a4c');dot(70,118,9,'#ffd23f');obj('robo',116,112,52);
   K.prat(500,110,196,['foguete','dado','controle'],58,'#f0b04a');K.prat(500,196,196,['peca','piao','fone'],54,'#f0b04a');
   for(const [x,k]of [[250,'#f1598c'],[470,'#57d5bb']]){box(x-3,0,6,40,0,'#2a2548');K.star(x,56,17,k)}K.tapete('#ff9a5a','#ffc978');obj('blocos',664,420,86)},
  boutique(K){const {box,obj,dot,path,line}=K;K.parede('#ffd9e6','#fff1ea','listras','#ffffff66');K.rodape('#fffaf0');K.chao('#f2b8a0','#dc9a88','tabuas');
   for(const x of [0,672]){for(let i=0;i<3;i++)box(x+i*16,0,18,300,8,i%2?'#e0588c':'#f27aa6')}
   line(74,96,232,96,6,'#c98a5a');line(84,96,84,250,6,'#c98a5a');line(222,96,222,250,6,'#c98a5a');['#6cb8ea','#ffc23c','#a174d5','#57c9a4'].forEach((k,i)=>{const x=108+i*31;line(x,96,x,112,3,'#8a6a5a');path([[x-9,112],[x+9,112],[x+19,186],[x-19,186]],k);box(x-10,136,20,5,2,creme)});
   K.prat(500,120,150,['chapéu','bolsa'],62,'#e9a6b4');K.prat(500,208,150,['sapato','colar'],58,'#e9a6b4');K.tapete('#fbe3ea','#f7a3c1');},
  horta(K){const {box,obj,dot}=K;K.ceu('#8fd8f7','#e9fbf4');dot(640,64,34,'#ffe27a');dot(640,64,48,'#ffe27a40');K.cloud(140,66,34,'#fff');K.cloud(470,44,24,'#ffffffcc');K.morro(270,34,'#a7dc85',.4);K.morro(306,22,'#86cb69',2.2);K.cerca(326);
   K.chao('#7cc557','#5aa746','folhas','#ffffff3a');box(18,196,96,118,10,'#c56b4b');K.path([[6,200],[66,150],[126,200]],'#8f4a3e');box(48,238,36,76,8,'#7a4a3a');
   for(let j=0;j<2;j++)for(let i=0;i<9;i++){const y=392+j*44;box(i*82-20+j*30,y,72,20,10,'#8d5537');}['cenoura','tomate','milho','cenoura','morango','girassol','tomate','cenoura'].forEach((id,i)=>obj(id,28+i*96,390,42));K.arvore(676,318,62,'#5fb65a')},
  obra(K){const {box,obj,line,path}=K;K.ceu('#9fd4f2','#fdeccb');K.cloud(120,58,28,'#fff');K.morro(300,26,'#c8d7a4',1);
   box(446,96,250,242,4,'#e8936a');for(let j=0;j<10;j++)for(let i=0;i<5;i++)if(j>1||i<3)box(449+i*50+(j%2)*18,99+j*24,45,20,3,j%3?'#d77953':'#e0855e');box(520,176,86,96,6,'#8fd3ee');box(514,170,98,8,3,'#fff3dc');box(559,176,7,96,0,'#fff3dc');
   for(const x of [430,704])line(x,40,x,CHAO,8,'#c89150');for(const y of [86,206])box(420,y,300,9,3,'#e0ab68');
   line(150,CHAO,150,60,9,'#f0b32f');line(60,76,330,76,9,'#f0b32f');for(let i=0;i<8;i++)line(66+i*32,76,82+i*32,60,3,'#d2921c');line(80,60,330,60,4,'#f0b32f');line(290,80,290,128,3,'#5b5560');obj('tijolo',290,146,54);box(132,150,36,40,6,'#5db3dc');
   K.chao('#dcb27c','#c19360','pontos','#a9784a50');obj('cone',38,372,66);obj('cimento',680,392,82)},
  padaria(K){const {box,obj}=K;K.parede('#fff0cf','#ffe0b0','azulejo','#ffffff99');K.toldo(0,'#e8635f','#fff6e6');K.rodape('#c9834f');K.chao('#e2a368','#c98149','xadrez');
   box(18,120,170,196,24,'#c3654a');box(32,136,142,170,18,'#d97d5c');box(52,176,102,92,40,'#5c2c28');box(60,204,86,60,28,'#ffa23c');box(74,222,58,38,18,'#ffd75e');obj('pao',103,240,58);box(76,60,54,64,6,'#b3573f');
   K.prat(508,134,184,['pao','torta','bolo'],58);K.prat(508,220,184,['farinha','ovo','leite'],52);K.lampada(270,70);K.lampada(450,70)},
  rua(K){const {box,dot,obj,path}=K;K.ceu('#20265c','#6a62ad');K.estrelinhas(54);dot(112,72,34,'#fff0b8');dot(126,64,30,'#31397a');
   [['#4b4f92',10,150,96],['#5a5aa2',118,196,110],['#454a8a',520,176,96],['#57589f',626,140,100]].forEach(([k,x,y,w],n)=>{box(x,y,w,200,8,k);path([[x-8,y+4],[x+w/2,y-40],[x+w+8,y+4]],'#383b78');for(let j=0;j<3;j++)for(let i=0;i<2;i++)box(x+16+i*(w/2-4),y+20+j*46,24,28,5,(i+j+n)%3?'#ffdf87':'#6f73b8')});
   box(0,CHAO-10,720,14,0,'#a7a3cf');K.chao('#4d4f82','#3b3c6a');for(let i=0;i<7;i++)box(i*116+10,402,64,9,4,'#ffe89a');for(const x of [252,470]){box(x-4,130,8,212,3,'#2c2f62');box(x-14,CHAO-14,28,12,5,'#2c2f62');dot(x,120,46,'#ffe9912e');path([[x-15,104],[x+15,104],[x+10,134],[x-10,134]],'#fff0a8');path([[x-20,105],[x,88],[x+20,105]],'#2c2f62')}},
  discos(K){const {box,dot,obj,ring,path}=K;K.parede('#372a63','#7a3f8f','ripas','#ffffff12');for(const [x,k]of [[120,'#ff6fae'],[360,'#5fe0ff'],[600,'#ffd34f']]){path([[x-10,0],[x+10,0],[x+90,CHAO],[x-90,CHAO]],k+'1f');box(x-14,0,28,20,6,'#241b44')}
   for(const [x,y,k]of [[56,76,'#ff8b3d'],[140,112,'#57d5bb'],[62,172,'#f1598c'],[660,72,'#ffc23c'],[582,114,'#5895dc'],[656,176,'#a174d5']]){dot(x,y,34,'#1d1738');ring(x,y,25,'#ffffff1c',3);dot(x,y,12,k);dot(x,y,3,creme)}
   K.rodape('#ff8b3d');K.chao('#4a3475','#2f2356','xadrez','#ffffff16');for(const x of [0,650]){box(x,226,70,150,10,'#241b44');ring(x+35,270,22,'#8d84c4',6);dot(x+35,270,9,'#ff8b3d');ring(x+35,332,26,'#8d84c4',6);dot(x+35,332,11,'#57d5bb')}},
  festa(K){const {box,dot,obj,line,star}=K;K.ceu('#3b2f86','#b56ac4');K.estrelinhas(46);for(let i=0;i<8;i++)star(60+i*90,40+(i%3)*42,8+(i%3)*5,'#ffe27a');K.varal(6,[rosa,ouro,azul,verde,roxo]);
   line(180,0,180,84,3,'#d6dcea');obj('globoLuz',180,108,78);line(540,0,540,84,3,'#d6dcea');obj('globoLuz',540,108,78);
   K.morro(306,24,'#6a4aa6',.8);K.chao('#e58ac4','#a85bb8','pontos','#ffffff66');for(const [x,y,w]of [[34,250,92],[86,300,84],[686,250,92],[636,300,84]])obj('balao',x,y-10,w);K.tapete('#ffd76b66','#ffffff33',416)},
  herois(K){const {box,dot,obj,path,star}=K;K.ceu('#3155b5','#a9d6ff');K.cloud(90,70,26,'#ffffffb0');K.cloud(640,58,30,'#ffffffb0');
   [['#3f62b8',0,150,86],['#4d72c9',80,206,70],['#3f62b8',560,190,74],['#4d72c9',630,136,96]].forEach(([k,x,y,w])=>{box(x,y,w,200,4,k);for(let j=0;j<4;j++)for(let i=0;i<3;i++)box(x+10+i*(w/3.3),y+16+j*36,12,18,2,(i*2+j)%3?'#ffe58d':'#8fb2ee')});
   box(176,170,368,170,12,'#e4ebfa');box(176,170,368,22,10,'#e0413f');for(let i=0;i<6;i++)box(196+i*58,208,38,44,6,'#9fd4f5');box(300,96,120,86,16,'#e0413f');box(308,104,104,70,12,'#3f6fd8');star(360,140,28,ouro);
   K.chao('#c3cbe0','#98a3c4','xadrez','#ffffff40')},
  box(K){const {box,dot,obj,line,path}=K;K.parede('#d9dfec','#eef1f8','ripas','#b7c0d455');box(0,0,720,34,0,'#2d2f45');for(let i=0;i<24;i++)for(let j=0;j<2;j++)if((i+j)%2)box(i*30,j*12+5,30,12,0,'#f7f8ff');
   box(20,66,182,150,10,'#c2cadb');for(let j=0;j<5;j++)for(let i=0;i<7;i++)dot(38+i*25,86+j*28,2.4,'#8f99b3');obj('chaveRoda',66,120,74);obj('capacetePiloto',140,112,66);box(34,170,152,30,6,'#95e958');K.text('DRIFT',110,186,22,'#2d2f45');
   K.prat(520,136,176,['lataTinta','lataAzul','lataVerde'],58,'#6b7694');obj('pneu',552,186,56);obj('pneuAzul',606,186,56);obj('pneuOuro',660,186,56);K.prat(520,214,176,[],50,'#6b7694');K.rodape('#95e958');K.chao('#6a6f88','#4b4f68','xadrez','#ffffff14')},
  nuvens(K){const {dot,obj,cloud,line,path}=K;K.ceu('#5fb9f2','#e6f7ff');dot(620,66,36,'#ffe27a');dot(620,66,52,'#ffe27a40');cloud(110,86,40,'#fff');cloud(560,150,34,'#ffffffd0');cloud(250,48,20,'#ffffffb0');cloud(690,214,30,'#fff');K.morro(290,34,'#a8dd8c',.3);K.morro(318,18,'#83ca6b',2.4);
   for(const [x,k]of [[60,'#f27a5c'],[104,'#f2b13c'],[642,'#6c8fe0']]){K.box(x,276,36,34,3,'#fff6e6');path([[x-5,278],[x+18,256],[x+41,278]],k)}K.chao('#7fc765','#5eab4f','folhas','#ffffff38');dot(90,430,96,'#7a86a6',28);dot(90,430,80,'#ffc23c',22);dot(90,430,72,'#7a86a6',19);K.text('H',90,431,34,creme);obj('drone',150,190,92);line(150,226,150,252,2.5,'#5b5560');obj('pacote',150,272,40)},
  pista(K){const {box,dot,obj,path,line}=K;K.parede('#bfe6ff','#eaf7ff','bolas','#ffffff88');K.janela(36,58,130,96);K.prat(520,128,176,['trem','aviao','caminhao'],60,'#f2a53c');K.prat(520,212,176,['carrinho','trofeu43','posto'],56,'#f2a53c');K.rodape('#ffb648');K.chao('#8fd27c','#6dbb62');
   const {c}=K;c.lineCap='round';for(const [w,k]of [[74,'#e9edf5'],[62,'#5a607c']]){c.beginPath();c.moveTo(-30,398);c.bezierCurveTo(160,352,300,474,420,408);c.bezierCurveTo(540,346,620,440,760,384);c.lineWidth=w;c.strokeStyle=k;c.stroke()}c.setLineDash?.([22,20]);c.lineWidth=5;c.strokeStyle='#ffe89a';c.stroke();c.setLineDash?.([]);obj('cone',30,346,46);obj('semaforo',230,300,84)},
  atelie(K){const {box,dot,obj,line}=K;K.parede('#fdf1df','#f8dccb','bolas','#f3b9a855');K.janela(40,56,128,104);
   K.prat(496,118,200,['novelo','carretel','botaoAzul'],60);K.prat(496,206,200,['fita','agulha','botao'],56);box(214,60,70,92,6,'#d9965a');box(221,67,56,78,3,creme);[rosa,ouro,verde,azul].forEach((k,i)=>dot(238+(i%2)*24,90+Math.floor(i/2)*28,10,k));
   K.rodape('#d99a72');K.chao('#cf9468','#b27850','tabuas');for(const [x,y,k]of [[60,390,'#f7a8c0'],[180,440,'#8fd0c0'],[560,436,'#ffd37a'],[676,396,'#b79be8']])box(x-30,y-13,60,26,6,k);line(16,196,190,196,4,'#c98a5a');['#f7a8c0','#8fd0c0','#ffd37a'].forEach((k,i)=>{box(30+i*52,198,40,64,4,k);box(30+i*52,214,40,6,0,'#ffffff88')})},
  perfumaria(K){const {box,obj,dot,cloud}=K;K.parede('#efe3ff','#fdeef6','listras','#ffffff77');K.prat(28,122,180,['frasco','frascoLilas','frascoAzul'],62,'#c9a2dd');K.prat(28,212,180,['sabonete','flor','creme'],54,'#c9a2dd');K.prat(512,122,180,['frascoAzul','flor','frasco'],62,'#c9a2dd');K.prat(512,212,180,['shampoo','esponja','frascoLilas'],54,'#c9a2dd');
   K.rodape('#d9b8ea');K.chao('#e7c9ea','#cda4d9','xadrez','#ffffff50');for(let i=0;i<14;i++){const x=(i*157+40)%720,y=(i*83+30)%300;K.ring(x,y,6+i%4*4,'#ffffffb0',2.5)}cloud(360,430,40,'#ffffff70')},
  rosquinhas(K){const {box,obj,dot}=K;K.parede('#ffe1ee','#fff3df','bolas','#ffffff99');K.toldo(0,'#ff9fc0','#fffaf0');K.prat(28,132,180,['rosquinha','rosquinhaCacau','rosquinhaLimao'],62,'#b9774a');K.prat(28,218,180,['cafe','caixaRosquinha','rosquinhaMorango'],56,'#b9774a');
   box(512,84,184,226,18,'#7fc9df');box(524,98,160,150,12,'#e6f8ff');['sorvete','taca','picole'].forEach((id,i)=>obj(id,552+i*52,142,56));['taca','sorvete','picole'].forEach((id,i)=>obj(id,552+i*52,212,50));box(524,176,160,5,0,'#a9dcea');K.text('GELADO',604,278,22,creme);K.rodape('#d98a9e');K.chao('#f4c89c','#e3a877','xadrez','#ffffff50');K.lampada(270,72);K.lampada(450,72)},
  oficina(K){const {box,dot,obj,line}=K;K.parede('#cfe0ee','#e9f0f6','tijolos','#ffffff50');box(20,62,188,140,10,'#4f83b8');for(const [id,x,y]of [['chaveRoda',58,106],['macaco',122,104],['chaveRoda',178,108],['oleo',66,166],['volante',122,164],['farol',176,164]])obj(id,x,y,54);
   box(500,58,196,250,10,'#8996b4');for(let j=0;j<9;j++)box(508,68+j*26,180,20,4,'#a7b2cc');box(500,58,196,18,8,'#f2b13c');for(let i=0;i<7;i++)K.path([[500+i*30,76],[514+i*30,76],[526+i*30,58],[512+i*30,58]],'#3d3a55');K.rodape('#4f83b8');K.chao('#a9b1c4','#8892ab','xadrez','#ffffff2a');obj('carro',606,266,150);obj('pneu',30,300,64);obj('pneuOuro',30,254,60)},
  estrada(K){const {box,dot,obj,path}=K;K.ceu('#ffc58f','#fff2cf');dot(140,96,38,'#fff1a6');dot(140,96,56,'#fff1a640');K.cloud(330,56,26,'#ffffffc0');K.cloud(600,84,32,'#ffffffc0');K.morro(262,40,'#e2b36a',.2);K.morro(300,26,'#b8c96b',2.1);
   for(const [x,k]of [[36,'#f27a5c'],[600,'#6c9fe0'],[662,'#f2b13c']]){box(x,264,44,44,3,'#fff6e6');path([[x-6,266],[x+22,238],[x+50,266]],k);box(x+15,282,14,26,3,'#8a5138')}K.arvore(214,318,48,'#8fb84e');K.arvore(546,316,42,'#a4bf55');obj('caixa_correio',104,290,60);K.chao('#a3a7bb','#7d829b');box(0,CHAO,720,12,0,'#c9b06b');for(let i=0;i<7;i++)box(i*116+6,406,66,9,4,'#fff3c9')},
  quintal(K,m){const {box,dot,obj,path}=K,[a,b]=m.tom||['#9fdcf7','#e9fbff'];K.ceu(a,b);K.cloud(120,60,32,'#fff');K.cloud(610,72,28,'#ffffffd8');K.morro(300,20,'#a5dc8a',1.2);K.cerca(328,m.cerca||'#fff6e6');K.arvore(676,322,66,'#62b95c');K.mata(30,328,40,'#6cc062');K.chao('#86cd66','#63b152','folhas','#ffffff40');
   for(let i=0;i<9;i++){const x=(i*97+44)%720,y=366+(i*47)%96;for(let k=0;k<5;k++)dot(x+5*Math.cos(k*tau/5),y+5*Math.sin(k*tau/5),3.6,[creme,'#ffd1e0','#fff0a8'][i%3]);dot(x,y,3,ouro)}m.cena?.forEach(([id,x,y,w])=>obj(id,x,y,w))},
  campinho(K){const {box,dot,obj,line,ring}=K;K.ceu('#8fd4f5','#eafaff');for(let j=0;j<3;j++){box(0,150+j*40,720,42,0,['#e58a5a','#d97b4c','#cc6d40'][j]);for(let i=0;i<19;i++)dot(14+i*39+(j%2)*18,150+j*40,13,['#ffd37a','#8fc4ee','#f7a3c1','#9fdcae','#fff'][(i*3+j)%5])}box(0,266,720,60,0,'#3f93e6');for(let i=0;i<5;i++)K.star(72+i*144,296,18,'#ffffffb0');
   K.chao('#6cc45c','#4da648');for(let i=0;i<4;i++)if(i%2)box(0,CHAO+i*36,720,36,0,'#ffffff1c');line(0,350,720,350,5,'#ffffffcc');ring(360,470,120,'#ffffffcc',5);for(const x of [30,690]){box(x-5,40,10,120,4,'#8996b4');box(x-28,20,56,40,8,'#5a607c');for(let i=0;i<6;i++)dot(x-16+i%3*16,32+Math.floor(i/3)*17,6,'#fff6c4')}},
  circuito(K){const {box,dot,obj,line}=K;K.ceu('#ffd4ea','#fff6e6');K.cloud(110,58,28,'#fff');K.cloud(600,66,30,'#fff');K.varal(4,[rosa,ouro,roxo,verde]);K.morro(296,24,'#b7e29a',.6);K.cerca(326,'#ffe1ee');K.chao('#8fd06e','#69b557','folhas','#ffffff3c');obj('salto',110,290,110);obj('tunel',612,290,120);obj('bandeirola',206,284,76);obj('rampa',516,304,72);for(const x of [30,690])obj('cone',x,372,56)},
  praia(K){const {box,dot,obj,path,line}=K;K.ceu('#6fc8f2','#fff1cf');dot(596,74,36,'#ffe27a');K.cloud(150,60,30,'#fff');box(0,212,720,130,0,'#3fb4d8');for(let i=0;i<11;i++)box((i*131)%700,226+(i*29)%90,54,5,2,'#bdf0fa');path([[430,214],[470,186],[530,176],[590,194],[624,214]],'#8fcf7a');
   K.chao('#f7dca0','#e6be78','pontos','#c99b5855');c0(K,'#fdeec4');line(58,340,84,176,13,'#b57a48');for(const a of [-2.7,-2.1,-1.2,-.5,.1]){const x=86,y=172;K.local(x,y,()=>{path([[0,-7],[62,-16],[92,8],[58,6],[0,8]],'#4faf5f')},1,a)}obj('bauTesouro',650,320,108)},
  escola(K){const {box,dot,obj}=K;K.parede('#dff0e4','#f4f8e6','listras','#ffffff66');box(196,34,328,152,12,'#c98a52');box(206,44,308,132,6,'#2f7d64');K.text('A  E  L  O',360,86,40,'#ffffffd8');for(let i=0;i<4;i++)box(238+i*64,130,48,3,1,'#ffffff60');K.star(496,62,10,'#ffe27a');
   K.janela(36,60,112,100);K.prat(556,120,140,['globo','livro'],64);K.prat(556,208,140,['mochila','maca'],58);K.rodape('#c98a52');K.chao('#d9a873','#c08a56','tabuas');['#f1598c','#ffc23c','#3f93e6','#2fb58b'].forEach((k,i)=>box(26+i*40,206,32,24,5,k))},
  celeiro(K){const {box,dot,obj,path,line}=K;K.ceu('#a5dcf5','#fff3d2');K.cloud(76,62,28,'#fff');K.cloud(646,58,28,'#fff');K.morro(300,24,'#b9d977',.7);path([[176,150],[230,74],[360,34],[490,74],[544,150],[544,340],[176,340]],'#c8433f');path([[164,156],[224,68],[360,24],[496,68],[556,156],[540,156],[486,80],[360,42],[234,80],[180,156]],'#fff3dc');for(let i=0;i<9;i++)box(196+i*42,120,3,220,0,'#a93430');box(268,184,184,156,8,'#fff3dc');box(278,194,164,146,4,'#8a2c2a');line(280,196,440,338,8,'#fff3dc');line(440,196,280,338,8,'#fff3dc');box(330,92,60,52,8,'#fff3dc');box(338,100,44,36,4,'#5a2a2a');
   K.cerca(330,'#fff3dc');K.chao('#93c95c','#71ae48','folhas','#ffffff3a');obj('feno',50,352,100);obj('feno',672,352,100);obj('feno',664,292,76)},
  bosque(K){const {box,dot,obj}=K;K.ceu('#bfe9e0','#f6fbdc');for(let i=0;i<9;i++)box(i*88-10,0,30,CHAO,8,i%2?'#a98a6455':'#8c745a44');for(const [x,y,r,k]of [[20,40,96,'#5fae7a'],[170,-6,70,'#7cc08a'],[330,-26,66,'#6cb680'],[520,-8,74,'#5fae7a'],[700,36,96,'#6cb680']])K.cloud(x,y,r,k);
   box(48,176,112,164,30,'#f2dfc0');dot(104,184,92,'#e0453f',62);for(const [x,y,r]of [[70,160,13],[120,146,16],[150,186,10],[92,196,8]])dot(x,y,r,creme);box(84,252,42,88,20,'#8a5138');dot(118,296,3.4,ouro);K.arvore(646,326,92,'#58a873');K.mata(560,334,34,'#6cc062');K.chao('#8cc56b','#649f55','folhas','#ffffff3a');obj('cogumelo',212,350,58);obj('cogumelo',246,362,40);obj('folhaSeca',604,430,44);obj('folhaSeca',38,430,40)},
  floricultura(K){const {box,dot,obj,line,path}=K;K.parede('#e2f4de','#fbf6e2','listras','#ffffff88');K.toldo(0,'#57b56b','#fffaf0');K.janela(292,66,136,104);
   K.prat(26,136,190,['vaso','girassol','vaso'],62,'#b9774a');K.prat(26,226,190,['flor','regador','flor'],58,'#b9774a');K.prat(504,136,190,['girassol','vaso','flor'],62,'#b9774a');K.prat(504,226,190,['vaso','flor','regador'],58,'#b9774a');
   for(const x of [246,476])for(let i=0;i<5;i++){line(x,46,x+((i%2)*16-8),70+i*26,3,'#5aa868');dot(x+((i%2)*16-8),72+i*26,9,i%2?'#7cc88a':'#5fb871',7);if(i%2===0)dot(x+((i%2)*16-8)+4,80+i*26,5,'#ff9cc0')}
   K.rodape('#8fcf9a');K.chao('#e9cf9f','#cfa871','xadrez','#ffffff48');for(const [x,k]of [[44,'#e8365d'],[676,'#8d63cf']]){path([[x-26,300],[x+26,300],[x+19,352],[x-19,352]],'#9fb2c4');for(const [a,b]of [[-14,-10],[14,-10],[0,-24]])for(let j=0;j<5;j++)dot(x+a+7*Math.cos(j*1.26),292+b+7*Math.sin(j*1.26),6,k)}},
  quarto(K,m){const {box,dot,obj}=K;K.parede('#ffe0ef','#fff2e4','bolas','#ffffffaa');K.janela(300,46,120,92);K.prat(28,118,176,m.limpo?[]:['ursinho','brinquedo_boneca','coroa'],64,'#e58ab0');K.prat(28,208,176,m.limpo?[]:['bola','foto','piao'],56,'#e58ab0');box(512,196,196,120,18,'#fffaf0');box(512,150,26,170,12,'#e58ab0');box(690,190,20,130,10,'#e58ab0');box(530,214,164,70,18,'#f27aa6');dot(566,206,36,'#fff',20);for(let i=0;i<4;i++)K.heart(584+i*30,250,8,'#ffd1e2');for(const x of [230,470])K.star(x,54,14,'#ffd76b');K.rodape('#fffaf0');K.chao('#f0bfa0','#dda083','tabuas');K.tapete('#fff0f6','#f7a3c1')}
 };
 // Faixa clara na areia molhada.
 function c0(K,cor){K.dot(360,342,420,cor,15)}
 // ---------------------------------------------------------------- quem é quem
 const g=(nome,cor,...ids)=>({nome,cor,ids}),M={};
 const D=(id,m)=>{M[id]={id,...m}};
 // copo: [desenho, artigo, nome]; caixa: [artigo, nome, desenho]; luz: [desenho, o que se acende].
 D('vini',{lugar:'SALA DE JOGOS',cena:'jogos',cor:'#ff8b3d',mesa:['#f0b04a','#c47d2c'],
  itens:['controle','robo','blocos','peca','dado','foguete','fone','engrenagem','piao'],grupos:[g('os brinquedos',rosa,'robo','foguete','dado','piao'),g('as peças de montar',azul,'peca','engrenagem','blocos')],
  copo:['capaceteRobo','o','capacete'],luz:['controle','os botões'],caixa:['o','baú','bau','#7b61c4','#a78ae8','blocos'],esteira:'borracha',tipos:['ordem','conta','copos','esteira'],
  titulos:{ordem:'LUZES DO CONTROLE',conta:'BAÚ DE BRINQUEDOS',copos:'CAPACETES DE ROBÔ',esteira:'ARRUMAR A SALA'},vez:'Aperte os botões na mesma ordem!'});
 D('ro',{lugar:'BOUTIQUE',cena:'boutique',cor:'#e0588c',mesa:['#fbe3ea','#e58ab0'],
  itens:['vestido','chapéu','bolsa','sapato','colar','laco','espelho','cabide'],grupos:[g('as roupas',rosa,'vestido','chapéu','sapato','bolsa'),g('as coisas do chá',verde,'bule','xicara','cupcake')],
  copo:['caixaChapeu','a','caixa'],luz:['pad','as luzes'],caixa:['a','caixa','alca','#e0588c','#f7a3c1','laco'],esteira:'arara',tipos:['pedido','copos','esteira','intruso'],
  titulos:{pedido:'PEDIDO DA CLIENTE',copos:'CAIXAS DE CHAPÉU',esteira:'ARARA DA BOUTIQUE',intruso:'OLHO NA VITRINE'},pergunta:'O que a cliente pediu?'});
 D('juh',{lugar:'HORTA',cena:'horta',cor:'#4f9a45',mesa:['#d9965a','#a5673f'],
  itens:['cenoura','tomate','morango','milho','girassol','regador','pa','cesta','ancinho'],grupos:[g('a colheita',laranja,'cenoura','tomate','milho','morango'),g('as ferramentas',azul,'regador','pa','ancinho')],
  copo:['vasoBarro','o','vaso'],luz:['vaso','as flores'],caixa:['a','carroça','carroca','#b9774a','#d9965a','cenoura'],esteira:'terra',tipos:['ordem','conta','copos','esteira'],conta:['cenoura','tomate','morango','milho'],
  titulos:{ordem:'FLORES QUE ACENDEM',conta:'COLHEITA NA CARROÇA',copos:'VASOS DA HORTA',esteira:'SEPARAR A COLHEITA'},vez:'Toque nas flores na mesma ordem!'});
 D('vi',{lugar:'OBRA',cena:'obra',cor:'#e08a2c',mesa:['#e0ab68','#b27c42'],
  itens:['tijolo','martelo','capaceteObra','colherPedreiro','balde','cone','lataTinta','trena','cimento'],grupos:[g('as ferramentas',ouro,'martelo','colherPedreiro','trena'),g('os materiais',laranja,'tijolo','cimento','tabua')],
  copo:['baldeVirado','o','balde'],luz:['largada','as luzes'],caixa:['a','caçamba','rodas','#e0a02a','#f7c653','capaceteObra'],esteira:'borracha',tipos:['pedido','conta','copos','esteira'],conta:['tijolo','balde','cone','tabua'],
  titulos:{pedido:'CAIXA DE FERRAMENTAS',conta:'CAÇAMBA DA OBRA',copos:'BALDES DA OBRA',esteira:'ESTEIRA DA OBRA'},pergunta:'Quais ferramentas eu pedi?'});
 D('jo',{lugar:'PADARIA',cena:'padaria',cor:'#d0574a',mesa:['#f6d6a4','#c9834f'],
  itens:['pao','bolo','torta','rolo','farinha','ovo','forma','cupcake'],grupos:[g('o que já assou',laranja,'pao','bolo','torta','cupcake'),g('os ingredientes',azul,'farinha','ovo','leite')],
  copo:['tigelaVirada','a','tigela'],luz:['painel','os fornos'],caixa:['o','forno','forno','#b3573f','#d97d5c','pao'],esteira:'borracha',tipos:['pedido','conta','copos','esteira'],conta:['pao','cupcake','torta','bolo'],
  titulos:{pedido:'PEDIDO DO BALCÃO',conta:'FORNADA DE PÃES',copos:'TIGELAS VIRADAS',esteira:'ESTEIRA DO FORNO'},pergunta:'O que pediram no balcão?'});
 D('airton',{lugar:'RUA DAS LUZES',cena:'rua',cor:'#f2a53c',noite:true,mesa:['#8d93cf','#5a5f9e'],
  itens:['lampada','lanternaMao','pilha','tomada','poste','vela','interruptor','plugue'],grupos:[g('o que ilumina',ouro,'lampada','lanternaMao','poste','vela'),g('as peças elétricas',azul,'tomada','plugue','interruptor','pilha')],
  copo:['abajur','o','abajur'],luz:['poste','os postes'],caixa:['a','caixa','alca','#4b4f92','#7f86d0','lampada'],esteira:'borracha',tipos:['ordem','copos','intruso'],
  titulos:{ordem:'POSTES DA RUA',copos:'ABAJURES',intruso:'QUAL É DIFERENTE?'},vez:'Acenda os postes na mesma ordem!'});
 D('matheus',{lugar:'CABINE DO DJ',cena:'discos',cor:'#ff8b3d',noite:true,mesa:['#5a4a94','#372a63'],
  itens:['vinil','fone','caixaSom','microfone','violao','tambor','piano','nota','pandeiro'],grupos:[g('o som do DJ',laranja,'vinil','fone','caixaSom','microfone'),g('os instrumentos',azul,'violao','tambor','piano','pandeiro')],
  copo:['caixaSomCopo','a','caixa de som'],luz:['pad','os botões do som'],caixa:['a','maleta','alca','#372a63','#7a5fc0','vinil'],esteira:'borracha',tipos:['ordem','copos','esteira','intruso'],
  titulos:{ordem:'MESA DE SOM',copos:'CAIXAS DE SOM',esteira:'ARRUMAR O PALCO',intruso:'DISCO TROCADO'},vez:'Toque nos botões na mesma ordem!'});
 D('barbara',{lugar:'FESTA DAS ESTRELAS',cena:'festa',cor:'#d255a8',noite:true,mesa:['#f7b8e0','#b56ac4'],
  itens:['estrela','balao','lua','globoLuz','bandeirinhas','laco','bolo','unicornio'],grupos:[g('as coisas do céu',azul,'estrela','lua','nuvem'),g('as coisas da festa',rosa,'balao','bolo','chapeuFesta')],
  copo:['chapeuFestaCopo','o','chapéu'],luz:['globo','os globos'],caixa:['a','caixa de surpresas','caixa','#b0479c','#ee8fcb','estrela'],esteira:'pano',tipos:['ordem','conta','copos'],conta:['estrela','balao','bolo'],
  titulos:{ordem:'GLOBOS DA PISTA',conta:'CAIXA DE ESTRELAS',copos:'CHAPÉUS DE FESTA'},vez:'Acenda os globos na mesma ordem!'});
 D('romeu',{lugar:'QUARTEL DOS HERÓIS',cena:'herois',cor:'#e0413f',mesa:['#f0f3fc','#8fa4d8'],
  itens:['capa','mascara','escudo','raio','estrela','foguete','predio','cachorro'],grupos:[g('as coisas do herói',rosa,'capa','mascara','escudo'),g('a cidade',azul,'predio','arvore','carro')],
  copo:['capaceteHeroi','o','capacete'],luz:['sinal','os sinais'],caixa:['o','cofre','alca','#3155b5','#6f94ea','escudo'],esteira:'borracha',tipos:['ordem','pedido','copos'],
  titulos:{ordem:'SINAIS DO QUARTEL',pedido:'MISSÃO DO HERÓI',copos:'CAPACETES DE HERÓI'},vez:'Toque nos sinais na mesma ordem!',pergunta:'O que o herói vai levar?'});
 D('japa',{lugar:'BOX DO DRIFT',cena:'box',cor:'#2d2f45',mesa:['#8f9ab8','#5a607c'],
  itens:['pneu','lataTinta','adesivo','bandeiraXadrez','trofeu43','chaveRoda','cone','capacetePiloto'],grupos:[g('as tintas',verde,'lataTinta','lataAzul','lataVerde'),g('os pneus',azul,'pneu','pneuAzul','pneuOuro')],
  copo:['capaceteCorrida','o','capacete'],luz:['largada','as luzes'],caixa:['a','garagem','telhado','#5a607c','#a9b2cc','pneu'],esteira:'borracha',tipos:['ordem','pedido','copos','esteira'],
  titulos:{ordem:'LUZES DE LARGADA',pedido:'PARADA NO BOX',copos:'CAPACETES DE PILOTO',esteira:'ESTEIRA DO BOX'},vez:'Acenda as luzes na mesma ordem!',pergunta:'O que eu pedi para o box?'});
 D('alexandre',{lugar:'ENTREGA PELO CÉU',cena:'nuvens',cor:'#2f86d0',mesa:['#cfe6f7','#7fa9cf'],
  itens:['drone','pacote','bateria','helice','controleDrone','heliponto','nuvem','mapa'],grupos:[g('as entregas',laranja,'pacote','presente','carta'),g('as peças do drone',azul,'helice','bateria','controleDrone')],
  copo:['caixaEntrega','a','caixa'],luz:['pad','os helipontos'],caixa:['o','drone','drone','#cf9258','#e2ac74','drone'],esteira:'borracha',tipos:['conta','copos','esteira'],conta:['pacote','presente','caixote','carta'],
  titulos:{conta:'CARGA DO DRONE',copos:'CAIXAS DE ENTREGA',esteira:'SEPARAR AS ENTREGAS'}});
 D('max',{lugar:'PISTA DO MAX',cena:'pista',cor:'#ef7d2e',mesa:['#ffd35a','#e09a2a'],
  itens:['carrinho','cone','bandeiraXadrez','rampa','pontezinha','trem','posto','trofeu43','semaforo'],grupos:[g('o que anda',rosa,'carrinho','trem','caminhao'),g('as peças da pista',ouro,'cone','rampa','semaforo')],
  copo:['garagemCopo','a','garagem'],luz:['semaforo','os semáforos'],caixa:['a','garagem','telhado','#e0413f','#ffd35a','carrinho'],esteira:'estrada',tipos:['ordem','copos','esteira','intruso'],
  titulos:{ordem:'SEMÁFORO DA PISTA',copos:'GARAGENS',esteira:'GUARDAR A PISTA',intruso:'CARRINHO TROCADO'},vez:'Acenda os semáforos na mesma ordem!'});
 D('mariana',{lugar:'ATELIÊ',cena:'atelie',cor:'#c9566f',mesa:['#f2cfa4','#c98a5a'],
  itens:['botao','novelo','tesoura','carretel','retalho','agulha','fita','pincel','botaoAzul'],grupos:[g('as coisas de costura',rosa,'botao','carretel','tesoura','novelo'),g('as coisas de pintar',azul,'pincel','paleta','lapis')],
  copo:['cestinho','o','cestinho'],luz:['botao','os botões'],caixa:['a','gaveta','alca','#c98a5a','#eab98a','botao'],esteira:'pano',tipos:['ordem','pedido','esteira','intruso'],intruso:['botao','botaoAzul','botaoOuro','novelo','carretel','retalho'],
  titulos:{ordem:'BOTÕES QUE BRILHAM',pedido:'GAVETA DE COSTURA',esteira:'ARRUMAR O ATELIÊ',intruso:'BOTÃO TROCADO'},vez:'Toque nos botões na mesma ordem!',pergunta:'O que eu pedi para costurar?'});
 D('eduarda',{lugar:'PERFUMARIA',cena:'perfumaria',cor:'#8d63cf',mesa:['#f3e4fb','#c9a2dd'],
  itens:['frasco','sabonete','flor','esponja','espuma','creme','toalha','shampoo','frascoAzul'],grupos:[g('os perfumes',roxo,'frasco','frascoAzul','frascoLilas'),g('as coisas do banho',verde,'esponja','sabonete','toalha','shampoo')],
  copo:['tampaPerfume','a','tampa'],luz:['pad','as luzes'],caixa:['o','armário','alca','#b48ad6','#e0c6f2','frasco'],esteira:'borracha',tipos:['pedido','copos','esteira','intruso'],intruso:['frasco','frascoAzul','frascoLilas','sabonete','flor','creme'],
  titulos:{pedido:'PRATELEIRA DE FRASCOS',copos:'TAMPAS DE PERFUME',esteira:'ARRUMAR A LOJA',intruso:'FRASCO TROCADO'},pergunta:'O que eu pedi da prateleira?'});
 D('le',{lugar:'ROSQUINHAS',cena:'rosquinhas',cor:'#e0648f',mesa:['#ffe0c2','#e58ab0'],
  itens:['rosquinha','rosquinhaCacau','rosquinhaLimao','sorvete','caixaRosquinha','cafe','cereja','picole','taca'],grupos:[g('as rosquinhas',laranja,'rosquinha','rosquinhaCacau','rosquinhaLimao','rosquinhaMorango'),g('os sorvetes',azul,'sorvete','picole','taca')],
  copo:['caixinhaRosca','a','caixinha'],luz:['pad','as luzes'],caixa:['a','caixa','caixa','#e06a92','#ffb3cd','rosquinha'],esteira:'borracha',tipos:['pedido','conta','copos','esteira'],conta:['rosquinha','rosquinhaCacau','rosquinhaLimao','rosquinhaMorango'],
  titulos:{pedido:'PEDIDO DO BALCÃO',conta:'CAIXA DE ROSQUINHAS',copos:'CAIXINHAS SURPRESA',esteira:'ESTEIRA DE ROSQUINHAS'},pergunta:'O que pediram no balcão?'});
 D('debs',{lugar:'OFICINA',cena:'oficina',cor:'#3a6ea5',mesa:['#a9b7d0','#6b7694'],
  itens:['carro','pneu','chaveRoda','macaco','volante','farol','placaCarro','oleo'],grupos:[g('as ferramentas',laranja,'chaveRoda','macaco','oleo'),g('as peças do carro',azul,'pneu','volante','farol')],
  copo:['coneCopo','o','cone'],luz:['painel','as luzes do painel'],caixa:['a','garagem','telhado','#3a6ea5','#a7b2cc','carro'],esteira:'borracha',tipos:['ordem','pedido','conta','esteira'],conta:['pneu','pneuOuro','volante','farol'],
  titulos:{ordem:'LUZES DO PAINEL',pedido:'PEÇAS DO CARRO',conta:'PNEUS NA GARAGEM',esteira:'ESTEIRA DA OFICINA'},vez:'Acenda o painel na mesma ordem!',pergunta:'Quais peças eu pedi?'});
 D('vitorio',{lugar:'ENTREGAS',cena:'estrada',cor:'#c9566f',mesa:['#e2ac74','#a9683c'],
  itens:['caixote','carta','pacote','caminhonete','placa','caixa_correio','mapa','corda','presente'],grupos:[g('as cartas',rosa,'carta','cartaAzul','cartaRosa'),g('as caixas',laranja,'pacote','caixote','presente')],
  copo:['papelao','a','caixa'],luz:['largada','as luzes'],caixa:['a','caçamba','rodas','#b8485f','#f0b0bd','pacote'],esteira:'estrada',tipos:['pedido','conta','copos','esteira'],conta:['pacote','caixote','carta','presente'],
  titulos:{pedido:'LISTA DE ENTREGAS',conta:'ENCOMENDAS NA CAÇAMBA',copos:'CAIXAS DE PAPELÃO',esteira:'CARTAS E CAIXAS'},pergunta:'O que vai na caminhonete?'});
 D('tiajo',{lugar:'FLORICULTURA',cena:'floricultura',cor:'#3f9a6a',mesa:['#e6b27c','#a8714a'],
  itens:['flor','girassol','regador','vaso','pa','cesta','laco','arvore','tesoura'],grupos:[g('as plantas',rosa,'flor','girassol','arvore'),g('as coisas de jardim',verde,'regador','pa','tesoura')],
  copo:['vasoBarro','o','vaso'],luz:['vaso','as flores'],caixa:['a','cesta','alca','#b9774a','#e6ac70','flor'],esteira:'terra',tipos:['pedido','ordem','copos','esteira'],conta:['flor','girassol','vaso'],
  titulos:{pedido:'LISTA DE FLORES',ordem:'FLORES QUE BRILHAM',copos:'VASOS DE BARRO',esteira:'ARRUMAR A FLORICULTURA'},vez:'Toque nas flores na mesma ordem!',pergunta:'O que eu pedi para o jardim?'});
 // Os cães não falam: quem conta é a voz da brincadeira.
 const cao=(id,nome,m)=>D(id,{cao:true,nome,copo:['tigelaCaoVirada','a','tigela'],luz:['pad','as luzes'],esteira:'terra',mesa:['#d9965a','#a5673f'],cena:'quintal',...m});
 cao('una','Una',{lugar:'BANHO DA UNA',cor:'#e83771',tom:['#a9dcfa','#f3fbff'],enfeites:[['banheira',116,284,126],['casinhaCao',596,276,116]],
  itens:['ossinho','bola','casinhaCao','tigelaCao','banheira','escova','toalha','shampoo'],grupos:[g('as coisas do banho',azul,'escova','toalha','shampoo'),g('os brinquedos',rosa,'ossinho','bola','patinho')],copo:['casinhaCopo','a','casinha'],caixa:['a','casinha','telhado','#3f93e6','#f0b87a','ossinho'],
  tipos:['copos','pedido','esteira'],conta:['ossinho','bola'],titulos:{copos:'CASINHAS DOS CÃES',pedido:'PEDIDO DA UNA',esteira:'BANHO OU BRINCADEIRA?'},pergunta:'O que a Una quer?'});
 cao('joe','Joe',{lugar:'CAMARIM DO JOE',cor:'#1a9fc4',tom:['#ffd9b0','#fff6e6'],cerca:'#ffe6c4',enfeites:[['espelho',108,268,130],['gravatinha',600,250,70]],
  itens:['laco','lenco','gravatinha','escova','ossinho','coleira','espelho','flor'],grupos:[g('os enfeites',roxo,'laco','lenco','gravatinha'),g('os brinquedos',ouro,'ossinho','bola','graveto')],caixa:['a','cesta','alca','#b9774a','#e6ac70','laco'],
  tipos:['pedido','copos','intruso','esteira'],intruso:['laco','lenco','gravatinha','coleira','flor'],titulos:{pedido:'ENFEITES DO JOE',copos:'TIGELAS DO JOE',intruso:'LAÇO TROCADO',esteira:'CESTA DO JOE'},pergunta:'O que o Joe quer usar?'});
 cao('kurt','Kurt',{lugar:'QUINTAL DO KURT',cor:'#d9822b',enfeites:[['casinhaCao',108,274,132],['pneu',604,300,84]],
  itens:['bola','ossinho','graveto','discoCao','tigelaCao','casinhaCao','coleira','pneu','bolaTenis'],grupos:[g('as bolas',rosa,'bola','bolaA','bolaTenis','bolaO'),g('os ossinhos',azul,'ossinho','ossinhoAzul','ossinhoRosa')],caixa:['a','casinha','telhado','#e0413f','#f0b87a','ossinho'],
  tipos:['copos','conta','esteira'],conta:['bolaTenis','ossinho','bola','graveto'],titulos:{copos:'TIGELAS DO KURT',conta:'CASINHA DO KURT',esteira:'BOLAS E OSSINHOS'}});
 cao('otto','Otto',{lugar:'CAMPINHO',cor:'#1289a4',cena:'campinho',esteira:'grama',
  itens:['bolaFut','luva','apito','trave','trofeu43','cone','ossinho','camisa'],grupos:[g('o uniforme',azul,'luva','camisa','chuteira'),g('as coisas do campo',laranja,'bolaFut','cone','apito')],copo:['coneCopo','o','cone'],caixa:['o','gol','rede','#fffaf0','#e6f3ee','bolaFut'],
  tipos:['copos','conta','esteira'],conta:['bolaFut','bolaTenis','bolaA','bolaO'],titulos:{copos:'CONES DO TREINO',conta:'BOLAS NO GOL',esteira:'MALA DO GOLEIRO'}});
 cao('aila','Aila',{lugar:'CIRCUITO DA AILA',cor:'#d8437f',cena:'circuito',esteira:'grama',
  itens:['tunel','salto','bandeirola','medalha','ossinho','bola','cone','rampa'],grupos:[g('as peças da pista',roxo,'tunel','salto','rampa','cone'),g('os prêmios',ouro,'medalha','ossinho','trofeu43')],copo:['coneCopo','o','cone'],caixa:['o','túnel','boca','#e65783','#ffc23c','medalha'],
  tipos:['copos','esteira','intruso'],titulos:{copos:'CONES DA PISTA',esteira:'MONTAR O CIRCUITO',intruso:'PISTA TROCADA'}});
 cao('teslinha','Teslinha',{lugar:'PRAIA DO TESOURO',cor:'#d9822b',cena:'praia',esteira:'areia',mesa:['#f7dca0','#d9a860'],
  itens:['mapaTesouro','lupa','joia','coroa','moeda','chaveOuro','pa','ossinho'],grupos:[g('o tesouro',ouro,'joia','moeda','coroa'),g('as coisas de explorar',azul,'lupa','pa','mapaTesouro')],copo:['montinho','o','montinho'],caixa:['o','baú','bau','#8a5138','#c98455','moeda'],
  tipos:['copos','conta','pedido'],conta:['moeda','joia','coroa','ossinho'],titulos:{copos:'MONTINHOS DE AREIA',conta:'BAÚ DO TESOURO',pedido:'PISTAS DO MAPA'},pergunta:'O que o Teslinha achou?'});
 D('professora',{lugar:'',cena:'escola',cor:'#2f7d64',mesa:['#e2b27c','#b27c4a'],
  itens:['letraA','livro','lapis','lousa','mochila','globo','maca','regua','letraE'],grupos:[g('as letras',rosa,'letraA','letraE','letraL','letraO'),g('o material',azul,'lapis','livro','regua')],
  copo:['estojo','o','estojo'],luz:['lousa','as letras'],luzes:['letraA','letraE','letraL','letraO','maca'],caixa:['a','mochila','alca','#e0588c','#f98bb0','letraA'],esteira:'borracha',tipos:['ordem','pedido','esteira','intruso'],intruso:['letraA','letraE','letraL','letraO'],
  titulos:{ordem:'LETRAS DA LOUSA',pedido:'MATERIAL DA AULA',esteira:'LETRAS OU MATERIAL?',intruso:'LETRA DIFERENTE'},vez:'Toque nas letras na mesma ordem!',pergunta:'O que eu pedi para a aula?'});
 D('fazendeira',{lugar:'CELEIRO',cena:'celeiro',cor:'#b93a36',mesa:['#d9965a','#a5673f'],
  itens:['galinha','vaca','pato','coelho','feno','ovo','balde','milho'],grupos:[g('os bichos',rosa,'galinha','vaca','pato','coelho'),g('a comida',ouro,'feno','milho','cenoura')],
  copo:['cestoOvos','o','cesto'],luz:['pad','as luzes'],caixa:['o','celeiro','telhado','#b93a36','#e0625c','galinha'],esteira:'terra',tipos:['conta','copos','esteira'],conta:['galinha','pato','coelho','vaca'],
  titulos:{conta:'BICHOS NO CELEIRO',copos:'CESTOS DA FAZENDA',esteira:'BICHOS E COMIDA'}});
 D('guia',{lugar:'BOSQUE',cena:'bosque',cor:'#3c8a63',mesa:['#c99a68','#8f653f'],
  itens:['sol','nuvem','guarda-chuva','cachecol','cogumelo','folhaSeca','flor','bota'],grupos:[g('as coisas do céu',azul,'sol','nuvem','chuva'),g('as coisas do bosque',verde,'cogumelo','folhaSeca','flor')],
  copo:['cogumeloCopo','o','cogumelo'],luz:['cogumelo','os cogumelos'],caixa:['o','tronco','boca','#8f653f','#c99a68','folhaSeca'],esteira:'terra',tipos:['ordem','copos','esteira','intruso'],intruso:['folhaSeca','flor','cogumelo','sol','bota'],
  titulos:{ordem:'COGUMELOS DE LUZ',copos:'COGUMELOS',esteira:'CÉU OU BOSQUE?',intruso:'FOLHA DIFERENTE'},vez:'Toque nos cogumelos na mesma ordem!'});
 D('lorena',{lugar:'QUARTO DA LOLO',cena:'quarto',cor:'#e0588c',mesa:['#fff0f6','#f27aa6'],
  itens:['ursinho','brinquedo_boneca','bola','coroa','foto','coracao','morango','banana','maca'],grupos:[g('as frutas',verde,'morango','banana','maca','pera'),g('os brinquedos',rosa,'ursinho','brinquedo_boneca','bola','piao')],
  copo:['caixaBrinquedo','a','caixa'],luz:['pad','as luzes'],caixa:['o','baú','bau','#e0588c','#f7a3c1','coracao'],esteira:'pano',tipos:['pedido','copos','esteira'],
  titulos:{pedido:'MALA DA LOLO',copos:'CAIXAS DE BRINQUEDO',esteira:'ARRUMAR O QUARTO'},pergunta:'O que você guardou na mala?'});
 // O dono do jogo na tela tem outro id quando atende numa loja.
 const STAFF={balcao_escola:'professora',balcao_galinheiro:'fazendeira',balcao_cogumelo:'guia'};
 const de=quem=>M[STAFF[quem?.id]||quem?.ani||quem?.id]||M.lorena;
 function cena(T,m,sem){
  const K=kit(T);(cenas[m.cena]||cenas.quarto)(K,{...m,cena:m.enfeites});
  if(m.lugar&&!sem)K.placa(m.lugar,m.cor,360,30);
 }
 return {M,de,cena,cenas,kit,STAFF,CHAO};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Mundos52;
