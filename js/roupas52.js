// O mundo de cada personagem nos jogos de js/historias.js: objetos, cenários, títulos e
// falas. A regra do jogo fica lá; aqui mora só a roupa, conforme a ficha de cada um.
const Roupas52=(()=>{
 const pink='#f15c7c',blue='#3688df',sun='#ffc144',aqua='#3abda8',grape='#845fc5',iv='#fffae6',ink='#473758';
 // ------------------------------------------------------------------ objetos
 // Malhas pequenas com a mesma câmera e a mesma luz da vila.
 const vidro=(tampa,corpo,luz)=>({box,post,ball})=>{
   box(0,0,0,14,9,12,corpo,2.2,luz);box(0,4.3,3,9.4,.8,5.6,0xfff8e6,.2);ball(0,4.8,5.8,1.7,.7,1.7,tampa);
   post(0,0,12,3.1,2.2,0xffcf5c,12);ball(0,0,17,4,4,3.6,tampa,12,7);
 };
 const MALHAS={
   perfume:vidro(0xf15c7c,0xf7a9c4,0xffd3e0),perfumeA:vidro(0x3688df,0x9fd0f7,0xd3ecff),perfumeL:vidro(0x845fc5,0xccb0f2,0xe9dcff),
   esponja({box,ball}){
     box(0,0,0,19,11,6.4,0xffcf45,1.6);box(0,0,6.3,19,11,3,0x4fc7ae,1);
     for(const [x,z,r] of [[-6,3.8,1.2],[-2,2.2,.8],[2.6,4.2,1.1],[6.4,2.4,1]])ball(x,5.5,z,r,.4,r,0xdc9c22);
     for(const [x,y,r] of [[-6,1,2.5],[-1,-1,3.3],[5,1,2.6]])ball(x,y,10,r,r,r,0xf4ffff);
   },
   toalha({box,ball}){
     box(0,0,0,19,12,4.4,0xa580e5,1.5);box(0,0,4.4,18,11.4,4.4,0xfff5ec,1.5);box(0,0,8.8,17,11,4.2,0xf58bb0,1.5);
     box(0,5.4,8.9,5.6,.7,4,0xfff5ec,.2);ball(0,6,11,1.5,.5,1.5,0xf15c7c);
   },
   laco({ball,rod}){
     for(const k of [-1,1]){rod([k*1.4,0,7],[k*5.4,1,-1],2.1,0xd8456d,8,2.7);ball(k*6.4,0,9.6,6.2,3,4.9,0xf15c7c,10,7);ball(k*6.6,2.1,9.6,3,1.5,2.4,0xc83a62)}
     ball(0,1.4,9.2,2.9,3,3,0xffb1c4);
   },
   blusa({box,rod,ball}){
     box(0,0,0,13,6,13.4,0x3abda8,1.6);for(const k of [-1,1]){rod([k*5,0,11.4],[k*11,0,6.4],3,0x3abda8,8);rod([k*10.4,0,6.9],[k*11.6,0,5.9],3.2,0xfff5e2,8)}
     box(0,0,12.4,7,6.6,1.8,0xfff5e2,.7);for(const z of [3,6.6,10])ball(0,3.2,z,.9,.5,.9,0xffcf5c);
   },
   saia({cone,post,ball}){
     cone(0,0,1.6,10.6,4.8,10.6,0x845fc5,16);cone(0,0,0,11.2,10.7,2,0xf6b7d3,16);post(0,0,12,5,2,0xffcf5c,16);
     for(const [x,z] of [[-4,5],[1,7],[5,4],[-.6,3]])ball(x,Math.sqrt(Math.max(1,(10.6-z*.5)**2-x*x)),z+1,1.1,.6,1.1,0xffe08a);
   },
   gorro({ball,post}){
     ball(0,0,6,9,9,8.6,0x3abda8,14,8);post(0,0,0,9.8,4.6,0xfff5e2,16);ball(0,0,15.6,3.6,3.6,3.6,0xf15c7c,10,6);
     for(const x of [-6,-2,2,6])ball(x,Math.sqrt(90-x*x)-.4,2.2,1,.7,1,0xf15c7c);
   },
   bone({ball,box,post}){
     ball(0,-1,3.4,9,8.6,8,0x3688df,14,8);box(0,9,1.4,13,9,1.6,0x2563ad,2.6);post(0,-1,1,9.2,1.8,0xffcf5c,16);
     ball(0,-1,11.2,1.3,1.3,1,0xffcf5c);ball(0,7.3,6.4,2.6,.8,2.6,0xfff5e2);
   },
   sapato({box,ball,rod}){
     box(0,0,0,20,8,1.6,0xb93a62,1.2);box(6.6,0,1.4,6,7.4,3,0xb93a62,.6);ball(-3.6,0,3.6,6.8,4.3,4,0xf15c7c,12,7);ball(5.4,0,5.6,5,4.2,4.6,0xf15c7c,12,7);
     box(5.2,0,7.6,6.8,5.2,2.8,0x8c2a4a,.6);rod([0,-3.8,7],[0,4.2,7],1,0xffcf5c,8);
     for(const k of [-1,1])ball(-5+k*2.3,4,5.4,2.3,1.2,1.7,0xfff5e2);ball(-5,4.8,5.4,1,1,1,0xffcf5c);
   },
   bota({box,ball,post}){
     box(-1.6,0,0,19,8,1.8,0x7d4a30,1.2);ball(-4,0,4,6.8,4.4,4,0x9b6bd0,12,7);post(4,0,2,5,13.6,0x9b6bd0,14);post(4,0,14,5.8,3.2,0xfff5e2,14);
     ball(4,5,7.4,1.7,.7,1.7,0xffcf5c);
   },
   tenis({box,ball}){
     box(0,0,0,21,8.4,2.8,0xfff5e2,1.6);ball(-4,0,4.4,6.8,4.2,3.6,0x3688df,12,7);box(4,0,2.6,10.6,7.4,6.2,0x3688df,2);
     box(4,0,8.2,7.6,5,1.4,0xfff5e2,.5);for(const x of [-4,-1,2])box(x,3.3,5+x*.3,1.4,2.2,1.6,0xfff5e2,.3);ball(6.6,3.9,5.4,1.5,.5,1.5,0xffcf5c);
   },
   bolsa({box,ball,rod}){
     box(0,0,0,18,7,11.4,0xf15c7c,2);box(0,3.5,5,18.4,1.2,6.8,0xc83a62,1.4);ball(0,4.8,5.6,1.8,1,1.8,0xffcf5c);
     for(let i=0;i<8;i++){const p=j=>[6.4*Math.cos(j*Math.PI/8),0,11+6.4*Math.sin(j*Math.PI/8)];rod(p(i),p(i+1),1.1,0xffcf5c,7)}
   },
   caixaChapeu({post,ball}){
     post(0,0,0,10.6,11,0xf8c3d5,18);for(let i=0;i<18;i+=2){const a=(i+.5)*Math.PI/9;ball(10.4*Math.cos(a),10.4*Math.sin(a),5.4,1,1,4.8,0xfff5ec)}
     post(0,0,11,11.6,3.6,0xf15c7c,18);for(const k of [-1,1])ball(k*4,2,16.6,3.9,2.4,2.4,0xffcf5c,10,6);ball(0,2.6,16.6,1.7,1.8,1.7,0xe8a22e);
   },
   sapateira({box}){
     for(const x of [-13,13])box(x,0,0,2.4,10,17,0xb9674c,.5);for(const z of [0,7.4,15.4])box(0,0,z,26,10,1.8,0xe09a6c,.4);box(0,-4.4,1,25,.8,15,0x8e4a3a);
   },
   blocos({box,post}){
     const b=(x,z,cor)=>{box(x,0,z,10.4,8.6,6.6,cor,.7);for(const k of [-1,1])post(x+k*2.5,0,z+6.5,1.7,1.2,cor,10)};
     b(-5.5,0,0xe9464a);b(5.5,0,0x3688df);b(0,7,0xffc53c);
   },
   dado({box,ball}){
     box(0,0,0,14.4,14.4,14.4,0xfffaf0,2.4);
     for(const [x,z] of [[-3.8,3.6],[3.8,3.6],[0,7.2],[-3.8,10.8],[3.8,10.8]])ball(x,7.1,z,1.5,.5,1.5,0x7a4bc0);
     for(const [x,y] of [[-3.4,-2.6],[3.4,2.6]])ball(x,y,14.3,1.6,1.6,.4,0xf15c7c);
   },
   controle({box,ball}){
     box(0,0,4,17,5.4,9.6,0x6c4bb4,2.6);for(const k of [-1,1])ball(k*8.4,.6,5.4,5,4.4,6.2,0x845fc5,12,7);
     box(-6.6,4.4,7.8,5.6,1.4,1.9,0x2f2745,.2);box(-6.6,4.4,5.9,1.9,1.4,5.6,0x2f2745,.2);
     for(const [x,z,cor] of [[5,8.6,0xffc53c],[8.6,8.6,0xe9464a],[6.8,5.4,0x3abda8],[6.8,11.6,0x3ea0f2]])ball(x,4.8,z,1.5,1,1.5,cor);ball(0,3,10.6,1.4,.8,1.4,0xfffaf0);
   },
   caixaBlocos({box,post}){
     box(0,0,0,27,16,11.4,0x3688df,1.6);box(0,0,10,24,13,1.7,0x234f86,.3);
     for(const y of [-7.4,7.4])box(0,y,9.6,28.4,2.4,3,0xffc53c,.6);for(const x of [-13.2,13.2])box(x,0,9.6,2.4,16,3,0xffc53c,.6);
     for(const [x,cor] of [[-8,0xe9464a],[0,0xfffaf0],[8,0x3abda8]]){box(x,8.2,3,5.8,1.2,4.6,cor,.4);post(x,8.6,7.4,1.2,.7,cor,8)}
   },
   gamela({cone,post,box}){
     cone(0,0,0,8,11.4,5,0xa9643a,16,.72);post(0,0,5,11.8,1.3,0xd1905a,16,.72);post(0,0,6.1,10,.4,0x70402a,16,.7);box(0,8,1.6,5,.8,2.6,0xffc53c,.3);
   },
   feno({box}){box(0,0,0,22,12,11,0xefbd4b,1.4,0xf9d676);for(const x of [-6,6])box(x,0,-.1,1.6,12.6,11.4,0xb8652f,.2)},
   pacote({box}){box(0,0,0,16,13,12,0xd59a5c,.7,0xe6b57c);box(0,0,11.8,4,13.3,.7,0xfff0c4);box(0,6.6,6,4,.5,6,0xfff0c4);box(4.6,6.6,1.6,4.4,.5,3,0xf15c7c)},
   carretel({post}){post(0,0,0,7,2.4,0xe6b57c,14);post(0,0,2.4,5.6,9,0xf15c7c,16);post(0,0,5,5.8,1,0xc83a62,16);post(0,0,8,5.8,1,0xc83a62,16);post(0,0,11.4,7,2.4,0xe6b57c,14)},
   carretelA({post}){post(0,0,0,7,2.4,0xe6b57c,14);post(0,0,2.4,5.6,9,0x3688df,16);post(0,0,5,5.8,1,0x2563ad,16);post(0,0,8,5.8,1,0x2563ad,16);post(0,0,11.4,7,2.4,0xe6b57c,14)}
 };
 function modelo(id){
   if(!Object.hasOwn(MALHAS,id)||typeof Volume==='undefined')return null;
   return Volume.get('roupa52/'+id,()=>{const m=Volume.mesh(.13);MALHAS[id](m);return m});
 }
 // ------------------------------------------------------------------ cenários
 const faixa=n=>Array.from({length:n},(_,i)=>i);
 function parede(T,a,b,chao,rodape){
   const {box}=T;box(0,0,720,480,0,T.grad(0,320,a,b));
   for(const j of faixa(12))box(j*62,0,27,306,0,'#ffffff22');
   box(0,300,720,180,0,T.grad(300,180,chao[0],chao[1]));box(0,296,720,11,0,rodape);
   for(const j of faixa(3))T.line(0,346+j*44,720,346+j*44,4,'#ffffff3a');
 }
 const CENA={
  // Fazendeira: dentro do celeiro, com baias, viga, lampião e feno.
  celeiro(T){
   const {box,line,path,dot}=T;
   box(0,0,720,300,0,T.grad(0,300,'#a8473f','#c9654c'));
   for(const j of faixa(15)){box(j*49,0,45,296,2,j%2?'#b95245':'#c25a49');line(j*49+9,20,j*49+9,290,2,'#8f3a3655')}
   for(const x of [60,290,520]){box(x-2,34,124,150,8,'#7a2f33');box(x+6,42,108,134,5,'#8fd8f4');dot(x+60,190,80,'#7cc96f',44);dot(x+88,64,17,'#fff8',11);box(x+56,40,9,140,0,'#fff1d6');box(x+2,104,116,9,0,'#fff1d6')}
   box(0,0,720,28,0,'#6e2d30');box(0,24,720,9,0,'#fff1d6');
   for(const x of [22,250,470,698]){box(x-9,24,18,252,4,'#fff1d6');line(x,60,x+(x<360?38:-38),30,11,'#fff1d6')}
   box(0,268,720,212,0,T.grad(268,212,'#f2c25a','#d99a3c'));box(0,264,720,9,0,'#8a4530');
   for(const j of faixa(80)){const x=j*89%720,y=280+j*53%196;line(x,y,x+13,y-5+j%3*4,3,j%2?'#ffe08f':'#c47f2c')}
   T.obj('feno',34,268,112);T.obj('feno',688,266,112);
  },
  // Mamãe Ro: a Boutique, com arara, espelho, provador e balcão.
  boutique(T){
   const {box,line,dot}=T;
   parede(T,'#f9c9d9','#fff0ea',['#d98a72','#eeb08d'],'#fff6e4');
   box(0,0,720,19,0,'#c94f78');for(const j of faixa(24))T.half(j*31+15,19,15,j%2?'#fff4ec':'#ee7ba0');
   for(const j of faixa(60))dot((j*113)%720,54+(j*67)%236,3,'#ffffffa0');
   line(-10,258,30,258,7,'#fff6e4');T.obj('manequim',14,236,104);T.obj('espelho',707,232,116);
   for(const j of faixa(24)){line(j*30+8,470,j*30+8,j%5?462:454,3,'#a4543f')}box(0,470,720,10,0,'#ffd76e');
  },
  // Mamãe Ro: a mesa de chá no salão da Boutique, com as roupas ao fundo.
  cha(T){
   const {box,line,dot}=T;
   box(0,0,720,480,0,T.grad(0,200,'#f7bfd3','#ffe9e6'));for(const j of faixa(12))box(j*62,0,27,190,0,'#ffffff30');
   box(24,30,150,8,4,'#d99b52');box(546,30,150,8,4,'#d99b52');
   for(const [x,cor] of [[44,pink],[78,aqua],[112,sun],[148,grape],[566,blue],[602,pink],[638,sun],[672,aqua]]){line(x,34,x,48,3,ink);T.roupa(x,48,cor)}
   box(280,18,160,140,70,'#d99b52');box(289,27,142,124,62,T.grad(27,124,'#a9ddf4','#e4f8ff'));line(322,60,352,40,7,'#ffffffb0');line(318,82,368,46,5,'#ffffff80');
   for(const x of [226,494]){dot(x,74,17,'#ffeeb0');dot(x,74,9,'#fff');box(x-4,88,8,24,3,'#d99b52')}
  },
  // Tia Du: a parede da perfumaria. As prateleiras aparecem nas beiradas e atrás das peças.
  perfumaria(T){
   const {box,dot,line}=T;
   parede(T,'#cdbdf0','#fbe6f3',['#b78fd0','#e2b8dc'],'#fff6ef');
   for(const y of [150,292]){box(0,y,720,12,3,'#9a6bb8');box(0,y,720,5,3,'#fff1f8')}
   [['perfume',22,118],['perfumeL',700,118],['sabonete',26,274],['creme',696,264],['perfumeA',252,118],['shampoo',468,114],['toalha',252,264],['perfumeL',468,260]].forEach(([k,x,y])=>T.obj(k,x,y,60));
   for(const j of faixa(26))dot((j*157)%720,(j*91)%470,3+j%4*2,'#ffffff55');
   line(0,14,720,14,6,'#fff1f8');for(const j of faixa(13))T.flor(j*60,14,9,j%2?pink:'#fff6ef');
  },
  // Tia Du: a bancada onde as bolhas de sabão sobem.
  espuma(T){
   const {box,dot,line}=T;
   box(0,0,720,480,0,T.grad(0,400,'#8fdcea','#d9f3fb'));
   for(const j of faixa(6))for(const i of faixa(9))box(i*84-14,j*70-6,78,64,8,(i*2+j)%3?'#ffffff2c':'#ffffff52');
   box(0,60,720,11,3,'#9a6bb8');box(0,60,720,5,3,'#fff1f8');
   [['perfume',30],['creme',210],['perfumeL',470],['shampoo',690]].forEach(([k,x])=>T.obj(k,x,30,58));
   box(0,392,720,88,0,T.grad(392,88,'#f3b9d6','#d98dbb'));box(0,388,720,10,0,'#fff1f8');
   dot(360,470,330,'#f6fdff',56);for(const j of faixa(17))dot(44+j*40,424+13*Math.sin(j*2.3),26+8*Math.cos(j*1.7),j%2?'#ffffff':'#e3f6ff');
   for(const j of faixa(12))dot(70+j*53,430+j%3*9,8,'#bfe6f7');
  },
  // Papai Vini: a sala de jogos, com a tela grande, as luzes e o tapete de blocos.
  jogos(T){
   const {box,dot,line}=T;
   box(0,0,720,480,0,T.grad(0,310,'#3c3772','#6a59ad'));
   for(const j of faixa(9))for(const i of faixa(14))dot(i*54+(j%2?27:0),16+j*34,2.4,'#ffffff2e');
   for(const [x,cor] of [[0,'#ff7fa6'],[715,'#5fd6ff']]){box(x-6,0,16,300,6,cor+'66');box(x-2,0,8,300,4,cor)}
   box(18,92,104,10,3,'#a98be0');T.obj('robo',46,62,58);T.obj('dado',94,68,44);
   box(598,158,104,10,3,'#a98be0');T.obj('controle',630,132,58);T.obj('blocos',678,132,50);
   box(0,306,720,174,0,T.grad(306,174,'#4a9ea8','#77c9bd'));box(0,300,720,11,0,'#ffcf5c');
   for(const j of faixa(3))for(const i of faixa(12))dot(30+i*60+(j%2?30:0),336+j*54,15,'#ffffff24',9);
  },
  // Priminho Max: o tapete de pista do quarto de brinquedos.
  pista(T){
   const {box,dot,line,path}=T;
   box(0,0,720,480,0,T.grad(0,270,'#8fd9fb','#e4f8ff'));
   for(const x of [40,330,610]){dot(x,42,34,'#fff',19);dot(x+34,48,26,'#fff',15)}
   for(const j of faixa(9)){const x=j*90-20;box(x,206-j%3*26,62,120,5,['#ffb0a0','#ffd98a','#a9d8f5'][j%3]);for(const k of faixa(4))box(x+11+k%2*24,222-j%3*26+Math.floor(k/2)*26,15,15,2,'#ffffffb0')}
   box(0,268,720,212,0,'#7fca76');for(const j of faixa(40))dot(j*97%720,276+j*61%200,4,j%2?'#a5e08f':'#62b05f');
   box(0,276,720,52,0,'#5c6172');box(0,274,720,5,0,'#fff');box(0,325,720,5,0,'#fff');
   for(const j of faixa(13))box(j*60,298,32,6,3,'#ffe06b');
   for(const j of faixa(24))box(j*30,328,30,9,0,j%2?'#f04f56':'#fff');
   for(const x of [24,696]){path([[x-15,452],[x+15,452],[x,404]],'#ff8a34');path([[x-10,436],[x+10,436],[x+6,424],[x-6,424]],'#fff');box(x-20,450,40,8,3,'#e06a1c')}
  },
  // Professora: a sala de aula, com lousa, alfabeto, livros e globo.
  sala(T){
   const {box,dot,line,text}=T;
   parede(T,'#ffe7b0','#fff6dc',['#c98b5c','#e3b07c'],'#fff');
   box(0,0,720,31,0,'#5a79c9');[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].forEach((l,i)=>text(l,14+i*27.7,17,19,['#fff','#ffe08a','#ffc3d2'][i%3]));
   box(12,150,696,158,16,'#a5653f');box(20,157,680,144,12,'#2c7a62');box(20,157,680,10,8,'#236650');
   for(const [x,y,w] of [[60,176,90],[560,180,110],[70,288,120],[540,290,100]])line(x,y,x+w,y,4,'#ffffff26');
   box(250,303,220,9,4,'#c98b5c');line(286,302,318,302,7,'#fff');line(332,302,356,302,7,'#ffc3d2');line(372,302,398,302,7,'#ffe08a');
   box(16,134,116,10,3,'#c98b5c');box(588,134,116,10,3,'#c98b5c');T.obj('livros',52,106,68);T.obj('maca',104,114,42);T.obj('globo',624,98,72);
   for(const [x,cor] of [[668,pink],[684,sun],[700,blue]]){line(x,130,x,92,9,cor);T.path([[x-5,92],[x+5,92],[x,80]],'#ffe2b8')}
  },
  // Tia Mariana: o ateliê, com carretéis, moldes, tesoura e fita métrica.
  atelie(T){
   const {box,dot,line,path}=T;
   parede(T,'#b7a9e6','#f3e4f6',['#a879c4','#cfa2d8'],'#fff3df');
   box(0,300,720,14,0,'#ffd76e');for(const j of faixa(49))line(j*15,301,j*15,j%5?306:311,2,'#8a5a2c');
   box(18,282,120,9,3,'#8a5aa8');T.obj('carretel',44,254,54);T.obj('carretelA',92,254,54);
   box(584,282,120,9,3,'#8a5aa8');T.obj('carretelA',620,254,54);
   c0(T,674,250);
   function c0({dot,line},x,y){line(x-15,y+22,x+13,y-18,6,'#b9c4d6');line(x+15,y+22,x-13,y-18,6,'#dfe6ef');for(const k of [-1,1]){dot(x+k*17,y+25,10,'#e9526f');dot(x+k*17,y+25,5,'#f3e4f6')}}
  },
  // Tia Juh: a horta, com cerca, canteiros e placa.
  horta(T){
   const {box,dot,line,path}=T;
   for(const j of faixa(16)){box(j*47+4,246,17,58,6,'#fff6e0');path([[j*47+4,249],[j*47+21,249],[j*47+12.5,238]],'#fff6e0')}
   for(const y of [258,282])box(0,y,720,8,3,'#ffe6b8');
   for(const [y,cor] of [[436,'#7d4b2d'],[472,'#8f5a37']]){box(-8,y,736,24,12,cor);box(-8,y,736,8,5,'#a86c44')}
   for(const j of faixa(24)){const x=j*31+6,y=j%2?478:441;for(const k of [-1,0,1])T.leaf(x+k*7,y,k*.5,j%3?'#4db25f':'#7bd276')}
   for(const [x,k] of [[24,'cenoura'],[76,'tomate'],[648,'cenoura'],[698,'milho']])T.obj(k,x,424,42);
  },
  // Tia Bárbara: bandeirinhas, fio de luz e balões em volta das estrelas.
  festa(T){
   const {dot,line,path,box}=T;
   for(const j of faixa(18)){const x=j*42,y=5+13*Math.sin((j+.5)/18*Math.PI*3)**2;path([[x+3,y],[x+38,y],[x+20,y+25]],[pink,sun,aqua,blue,grape][j%5])}
   for(const [x,y,cor] of [[26,342,pink],[62,386,sun],[694,336,blue],[656,390,aqua],[24,412,grape],[697,424,pink]]){line(x,y+24,x+(x<360?-6:6),480,3,'#ffffff70');dot(x,y,23,cor,28);dot(x-8,y-10,6,'#ffffff90',9);path([[x-5,y+33],[x+5,y+33],[x,y+25]],cor)}
  },
  // Vovô Vitório: a estrada das entregas, com a caminhonete e as cartas na caçamba.
  caminhonete(T){
   const {box,dot,path,line}=T;
   dot(134,462,128,'#8a5a3a55',11);
   box(10,372,176,62,9,'#c5433f');box(10,372,176,15,7,'#e2605a');box(16,366,160,8,3,'#8f2c30');
   path([[180,434],[180,336],[222,336],[246,378],[266,384],[266,434]],'#d64d48');path([[190,345],[218,345],[238,378],[190,378]],'#bfe9fb');line(200,352,212,374,4,'#ffffffa0');
   box(256,392,12,14,4,'#ffe27a');box(8,430,264,9,4,'#6f3436');box(222,392,15,5,2,'#8f2c30');
   for(const x of [60,222]){dot(x,438,25,'#33303f');dot(x,438,12,'#dfe4ee');dot(x,438,5,'#8d93a6')}
  },
  // Tia Du: as prateleiras cheirosas em cima da pia.
  pia(T){
   const {box}=T;
   for(const [x,l] of [[-8,['perfume','creme','shampoo']],[524,['flores','perfumeL','perfumeA']]]){box(x,104,204,12,4,'#9a6bb8');box(x,104,204,5,3,'#fff1f8');l.forEach((k,i)=>T.obj(k,x+44+i*60,72,62))}
  },
  // Tio Matheus: a cabine do DJ, com caixas de som, luzes e a mesa.
  cabine(T){
   const {box,dot,path}=T;
   box(0,0,720,480,0,T.grad(0,480,'#2a1f4a','#7a3f94'));
   for(const [x,a,cor] of [[90,-120,'#ff7fa6'],[250,60,'#5fd6ff'],[470,-60,'#ffe06b'],[630,120,'#8be28f']])path([[x-9,0],[x+9,0],[x+a+70,480],[x+a-70,480]],cor+'22');
   for(const x of [12,708]){box(x-46,140,92,330,12,'#1c1733');for(const y of [196,300,410]){dot(x,y,37,'#3c3358');dot(x,y,28,'#181229');dot(x,y,11,'#7c69ac')}}
  },
  // Guia do bosque: a Casa do Bosque, um cogumelo entre as árvores.
  bosque(T){
   const {box,dot,path,line}=T;
   for(const j of faixa(9)){const x=j*92-6,h=190+j*47%60;path([[x-52,322],[x,322-h],[x+52,322]],j%2?'#3f9a78aa':'#2f8569aa')}
   const x=86;
   box(x-50,196,100,124,26,'#fff0d2');box(x-50,284,100,36,14,'#ecd0a2');T.half(x,204,96,'#e2494f',.78,true);
   for(const [u,v,r] of [[-52,172,13],[-14,146,15],[30,166,13],[62,188,9],[-26,188,8]])dot(x+u,v,r,'#fff6e4',r*.8);
   box(x-19,240,38,80,18,'#8a5134');dot(x+10,284,4,sun);dot(x-34,236,10,'#ffe28a');dot(x+34,236,10,'#ffe28a');
   for(const [u,s] of [[640,.8],[694,1.1],[176,.6]]){box(u-7*s,330-22*s,14*s,30*s,5,'#fff0d2');T.half(u,330-20*s,24*s,u===694?'#f0a13c':'#e2494f',.8,true);dot(u-7*s,330-30*s,4*s,'#fff6e4');dot(u+8*s,330-28*s,3*s,'#fff6e4')}
  }
 };
 // Um pincel com o que os cenários precisam a mais: degradê, objeto, meia-lua e flor.
 function pincel(c){
   const T=Pilotos.paint(c);
   return Object.assign(T,{c,
     grad(y,h,a,b){const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g},
     obj(k,x,y,w){Objetos.fit(c,modelo(k)||Objetos.model(k,.13),x,y,w,w)},
     half(x,y,r,cor,k=1,cima){c.fillStyle=cor;c.beginPath();c.ellipse(x,y,r,r*k,0,cima?Math.PI:0,cima?Math.PI*2:Math.PI);c.fill()},
     flor(x,y,r,cor){for(const i of faixa(6))T.dot(x+Math.sin(i*1.047)*r*.65,y+Math.cos(i*1.047)*r*.65,r*.48,cor);T.dot(x,y,r*.39,sun)},
     leaf(x,y,a,cor){c.save();c.translate(x,y);c.rotate(a);T.dot(0,-8,5,cor,13);c.restore()},
     roupa(x,y,cor){T.path([[x-9,y],[x+9,y],[x+17,y+12],[x+10,y+19],[x+15,y+76],[x-15,y+76],[x-10,y+19],[x-17,y+12]],cor);T.box(x-10,y+30,20,5,2,'#ffffff90')}
   });
 }
 // Cada cenário é pintado uma vez por tamanho e guardado. O jogo só copia a imagem.
 const prontos=new Map();
 function cenario(c,id){
   const w=c.canvas?.width||720,key=id+w;
   if(typeof document==='undefined'||!document.createElement||!c.drawImage)return CENA[id](pincel(c));
   let cv=prontos.get(key);
   if(!cv){
     cv=document.createElement('canvas');cv.width=w;cv.height=Math.round(w*2/3);
     const g=cv.getContext('2d');g.scale(w/720,w/720);CENA[id](pincel(g));
     while(prontos.size>=3)prontos.delete(prontos.keys().next().value);
     prontos.set(key,cv);
   }
   c.drawImage(cv,0,0,720,480);
 }
 // ------------------------------------------------------------------ a família nas caixas de correio
 const FAMILIA=[['VINI','vini'],['RO','ro'],['JÔ','jo'],['AIRTON','airton'],['MAX','max'],['BÁRBARA','barbara'],['MATHEUS','matheus'],['LORENA','lorena'],['DU','eduarda'],['LÊ','le'],['DEBS','debs'],
  ['ROMEU','romeu'],['MARIANA','mariana'],['JAPA','japa'],['ALEXANDRE','alexandre'],['JUH','juh'],['UNA','una'],['JOE','joe'],['KURT','kurt'],['OTTO','otto'],['AILA','aila'],['TESLINHA','teslinha']];
 function rosto(c,id,x,y,r){
   const {dot,text}=Pilotos.paint(c),im=typeof Retratos48==='undefined'?null:Retratos48.imagem(id);
   dot(x,y+4,r+5,'#6b465240');dot(x,y,r+5,iv);
   if(!im){dot(x,y,r,'#ffd9b0');dot(x-r*.33,y-r*.05,r*.1,ink,r*.15);dot(x+r*.33,y-r*.05,r*.1,ink,r*.15);dot(x,y+r*.35,r*.22,pink,r*.12);return}
   c.save();c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.clip();c.drawImage(im,x-r,y-r,r*2,r*2);c.restore();
 }
 // ------------------------------------------------------------------ títulos e explicações
 const TITULOS={
   formas:['CAMINHÃO DE ENCAIXE','Encaixe as formas no caminhão do Max. Toque nas peças deitadas para girar.'],
   bichos:['CELEIRO','Leve a comida certa a cada bicho do celeiro. Depois, dê água.'],
   guardar:['CLOSET DA BOUTIQUE','Guarde roupas, chapéus e sapatos com a Mamãe Ro. Nos níveis seguintes, puxe a fita da caixa.'],
   frutas:['COLHEITA','Colha as frutas da Tia Juh e toque na cesta. Nos próximos níveis, prepare e sirva o suco.'],
   memoria:['PARES CHEIROSOS','Vire as cartas da perfumaria e procure os pares. A cada nível muda a pista.'],
   estrelas:['ESTRELAS DA FESTA','Ligue as estrelas da festa da Tia Bárbara. Deslize o dedo de uma à próxima.'],
   correio:['CORREIO DO VOVÔ','Tire as cartas da caminhonete e entregue na caixa com a mesma letra.'],
   cultivar:['GIRASSOL DA TIA JUH','Plante, regue e leve a abelha de flor em flor até a colmeia.'],
   cha:['CHÁ NA BOUTIQUE','Ponha as xícaras na mesa da Mamãe Ro. Leve o bule até cada uma e conte quantas serviu.'],
   musica:['MESA DO DJ','Escute os discos do Tio Matheus e repita a melodia.'],
   tempo:['CASA DO BOSQUE','Como está o céu do bosque? Escolha o que usar lá fora.'],
   cozinhar:['COZINHA DA VOVÓ','Escolha a receita da Vovó Jô, misture os ingredientes e asse no forno.'],
   sequencia:['COLAR DE BOTÕES','Complete o colar de botões da Tia Mariana seguindo as cores.'],
   pintar:['TINTAS DO ATELIÊ','Toque nos potinhos da receita. Misture as tintas na tigela e pinte as pétalas com estrela.'],
   contas:['CONTAS DO JOGO','Junte ou guarde as peças do Papai Vini e conte quantas ficaram.'],
   bolhas:['BOLHAS DE SABÃO','Estoure as bolhas de sabão da Tia Du em ordem.'],
   lavar:['MÃOS CHEIROSAS','Abra a torneira. Esfregue, enxágue e seque as duas mãos.'],
   silabas:['AULA DE SÍLABAS','Junte os pedacinhos da palavra na lousa. Depois, conte as sílabas.'],
   palavras:['AULA DE PALAVRAS','Monte na lousa a palavra da figura.']
 };
 // Frases novas ainda sem gravação: a voz do aparelho lê.
 const semVoz=t=>/caminhão|^(Junte|Leve \d|Guarde \d)/.test(t);
 return {modelo,cenario,pincel,rosto,FAMILIA,TITULOS,semVoz,objetos:Object.keys(MALHAS),cenas:Object.keys(CENA)};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Roupas52;
