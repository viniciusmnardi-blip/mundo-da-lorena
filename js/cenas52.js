// Cenas da 5.2: cada brincadeira acontece no mundo de quem convida. Aqui moram os
// cenários (pintados uma vez e reaproveitados), os objetos que faltavam e os
// personagens em ação. Os jogos só dizem qual cena querem; toque e regras ficam lá.
const Cenas52=(()=>{
 const tau=Math.PI*2,creme='#fffaf0',ouro='#ffc23c',ink='#4b2b52';
 const NOME={una:'a Una',joe:'o Joe',kurt:'o Kurt',otto:'o Otto',aila:'a Aila',teslinha:'o Teslinha'};
 function kit(c){
   const fill=k=>{c.fillStyle=k;c.fill()};
   const box=(x,y,w,h,r,k)=>{c.beginPath();c.roundRect(x,y,w,h,r);fill(k)};
   const dot=(x,y,r,k,h=r)=>{c.beginPath();c.ellipse(x,y,Math.max(0,r),Math.max(0,h),0,0,tau);fill(k)};
   const line=(k,w,...p)=>{c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.lineCap=c.lineJoin='round';c.lineWidth=w;c.strokeStyle=k;c.stroke()};
   const poly=(k,...p)=>{c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();fill(k)};
   const ring=(x,y,r,k,w=4)=>{c.beginPath();c.arc(x,y,r,0,tau);c.lineWidth=w;c.strokeStyle=k;c.stroke()};
   const grad=(y,h,...k)=>{const g=c.createLinearGradient(0,y,0,y+h);k.forEach((v,i)=>g.addColorStop(i/(k.length-1),v));return g};
   const star=(x,y,r,k)=>{c.beginPath();for(let i=0;i<10;i++){const a=i*tau/10-Math.PI/2,q=i%2?r*.5:r;c.lineTo(x+q*Math.cos(a),y+q*Math.sin(a))}c.closePath();fill(k)};
   const text=(s,x,y,z,k=ink)=>{c.textAlign='center';c.textBaseline='middle';c.fillStyle=k;c.font='900 '+z+'px "Baloo 2",system-ui,sans-serif';c.fillText(s,x,y)};
   const toy=(id,x,y,w,h=w,yaw=.15)=>Objetos.fit(c,modelo(id,yaw)||Objetos.model(id,yaw),x,y,w,h);
   const bandeirinhas=(x,y,w,n=10,cai=16,cores=['#f1598c',ouro,'#3f93e6','#2fb58b','#8d63cf'])=>{
     const at=u=>[x+w*u,y+cai*4*u*(1-u)];
     for(let i=0;i<n;i++)line('#8a5a6a',2.5,...at(i/n),...at((i+1)/n));
     for(let i=0;i<n;i++){const [a,b]=at((i+.14)/n),[p,q]=at((i+.86)/n);poly(cores[i%5],a,b,p,q,(a+p)/2,(b+q)/2+w/n*.72)}
   };
   return {c,fill,box,dot,line,poly,ring,grad,star,text,toy,bandeirinhas};
 }
 // ---------------------------------------------------------------- objetos próprios
 const mel=0xe69957,cedro=0x985339,ouroN=0xffbc38,ferro=0x8d9bb0,claro=0xfff3d8,azul=0x5895dc;
 const CASAS={una:[0xf55795,0xffe1ec],joe:[0x3f93e6,0xe2f0ff],kurt:[0xf2a63a,0xfff0d0],otto:[0x7f8ea3,0xeaf0f6],aila:[0x8d63cf,0xeee2ff],teslinha:[0x2fb58b,0xdcf7ec],azul:[0x3f93e6,0xfff3dc],rosa:[0xf55795,0xfff3dc],verde:[0x2fb58b,0xfff3dc],roxo:[0x8d63cf,0xfff3dc],ouro:[0xf2a63a,0xfff3dc],coral:[0xe8604c,0xfff3dc],menta:[0x35b6b0,0xfff3dc]};
 const pecas={
  lampada(m){m.ball(0,0,11,6.4,6.4,6.8,0xffe06b,12,8);m.cone(0,0,2,2.8,4.4,5,0xffe9a0,12);for(let i=0;i<3;i++)m.post(0,0,-2.4+i*1.6,2.9-i*.05,1.2,i%2?0x76849a:ferro,12);m.ball(0,0,-2.8,1.5,1.5,1.2,0x4a5568)},
  lanternamao(m){m.rod([-11,0,5],[2,0,5],2.7,0xd8434f,12);m.rod([2,0,5],[8,0,5],2.9,0xb42f3d,12,5.4);m.rod([8,0,5],[9.6,0,5],5.5,0xfff0a6,12);m.box(-4,0,7.4,3.4,2.2,1.2,ouroN,.4);m.rod([-13,0,5],[-11,0,5],2.9,0x4a5568,12)},
  pilha(m){m.post(0,0,0,4.6,10,0x3b4358,14);m.post(0,0,10,4.6,4.4,ouroN,14);m.post(0,0,14.4,1.8,1.7,ferro,12)},
  plugue(m){m.box(0,0,5,10,7,8,0xf3f0e8,2);for(const k of [-1,1])m.box(k*2.6,0,13,1.5,1.5,5.4,ferro,.2);m.rod([0,0,5],[0,0,1],1.6,0x3b4358);m.rod([0,0,1],[6,0,-1.5],1.4,0x3b4358);m.rod([6,0,-1.5],[11,0,1],1.4,0x3b4358)},
  abajur(m){m.post(0,0,0,5.4,1.6,cedro,14);m.post(0,0,1.6,.95,8,ouroN,8);m.cone(0,0,8.4,8.4,4.6,8.6,0xf1798f,14,1,0xfff0a6);m.post(0,0,8.2,8.5,1,claro,14)},
  interruptor(m){m.box(0,0,0,12,2.4,17,0xf6f1e4,1.6);m.box(0,1.6,4.6,5.4,1.8,8,0xffd36b,.8);m.box(0,2.5,8.8,4.2,1.2,3.2,0xfff6d6,.4)},
  pacote(m){m.box(0,0,0,15,13,11,0xd99a5b,.7,0xe9b478);m.box(0,0,.1,3,13.3,11.2,0xffe0a0,.2);m.box(3.6,6.7,2.6,4.6,.5,3.4,0xfffaf0,.1)},
  cone(m){m.box(0,0,0,13,13,1.6,0xe06a24,1);m.cone(0,0,1.6,4.8,3.6,4.6,0xff8a35,12);m.cone(0,0,6.2,3.6,2.6,3.4,claro,12);m.cone(0,0,9.6,2.6,1,5.4,0xff8a35,12)},
  tijolos(m){for(const [x,z]of [[-6,0],[6,0],[0,6],[-12,0],[12,0]])m.box(x,0,z,10.8,6.6,5.3,z?0xd9704c:0xc65a3c,.7,0xe58a63)},
  balde(m){m.cone(0,0,0,4.6,6.4,10,azul,14,1,0xbfc6d2);m.post(0,0,9.4,6.6,1.2,0x3c74bd,14)},
  carrinhomao(m){m.cone(0,0,6,5,9,6,0x35a28c,8,.7,0xc65a3c);m.ball(-9,0,3.6,3.6,1.6,3.6,0x3b4358,12);for(const k of [-1,1]){m.rod([4,k*4,7],[16,k*5,9],.9,cedro);m.rod([5,k*4,6],[6,k*4,0],.9,ferro)}},
  novelo(m){m.ball(0,0,7,7,7,7,0xf1798f,12,8);for(let j=-2;j<=2;j++)m.rod([-6.2,3.2,7+j*2],[5.8,3.8,9+j*2.1],.55,0xffc0cc);m.rod([5,2,1.4],[12,3,.8],.7,0xf1798f)},
  carretel(m){m.post(0,0,0,5,1.8,mel,14);m.post(0,0,1.8,3.9,8,0x35b6b0,14);m.post(0,0,9.8,5,1.8,mel,14)},
  controle(m){m.box(0,0,0,17,9,4.4,0x4d56c9,2.2,0x6a74ea);for(const k of [-1,1])m.ball(k*7.6,3.4,2,3.6,4.4,2.6,0x4d56c9,10);m.post(-4.6,0,4.2,1.7,1.5,0x2a2f66,10);m.box(-4.6,-2.6,4.2,1.2,1.2,.6,claro);for(const [x,y,k]of [[4,0,0xff6b8a],[6.6,0,0x57d5bb],[5.3,-1.8,ouroN],[5.3,1.8,0x74b9ff]])m.ball(x,y,4.7,1,1,.7,k)},
  caixasom(m){m.box(0,0,0,14,10,23,0x3a2f5e,1.2,0x51437d);for(const [z,r]of [[6.8,4.7],[16.6,3.2]]){m.rod([0,5,z],[0,5.7,z],r,0xffc23c,14);m.rod([0,5.7,z],[0,6.1,z],r*.8,0x241d3f,14);m.ball(0,6,z,r*.32,.7,r*.32,0xf1598c)}},
  bau52(m){m.box(0,0,0,17,11,8,0xa8623a,.8);m.box(0,0,8,17.6,11.6,1.6,ouroN,.4);m.rod([-8.4,0,9.4],[8.4,0,9.4],5.2,0xc07a48,12);for(const k of [-1,1])m.box(k*6,0,.1,1.8,11.6,9.6,ouroN,.2);m.box(0,6,6,3.2,.9,3.6,0xffe08a,.4)}
 };
 function modelo(key,yaw=.15){
   if(key.startsWith('casinha_')){
     const [teto,parede]=CASAS[key.slice(8)]||CASAS.azul;
     return Volume.get('cena52:'+key+yaw,()=>{
       const m=Volume.mesh(yaw+.38);
       m.box(0,0,0,16,15,1.6,cedro,.5);m.box(0,0,1.4,14,13,10,parede,.6);
       m.face([[-7,6.6,11],[7,6.6,11],[0,6.6,17.6]],parede);
       for(const k of [-1,1]){m.face([[k*9,8.4,9.6],[0,8.4,19],[0,-8,19],[k*9,-8,9.6]],teto);m.face([[k*9,8.4,8.4],[0,8.4,17.8],[0,8.4,19],[k*9,8.4,9.6]],teto,.08)}
       m.box(0,6.6,1.6,6.8,.5,4.6,0x51304a,.1);m.rod([0,6.5,6],[0,7.1,6],3.4,0x51304a,16);
       m.ball(0,7,13.4,1.7,.6,1.5,ouroN);
       return m;
     });
   }
   const fn=pecas[key];
   return fn?Volume.get('cena52:'+key+yaw,()=>{const m=Volume.mesh(yaw);m.pick=true;fn(m);return m}):null;
 }
 const urls=new Map();
 function url(key){
   const im=modelo(key);if(!im)return Objetos.url(key);
   if(!urls.has(key))urls.set(key,(im.large?im.large(256):im).toDataURL?.('image/png')||'');
   return urls.get(key);
 }
 // ---------------------------------------------------------------- personagens
 let lolo=()=>({});
 const roupa=id=>id==='lorena'?lolo():(typeof Familia==='undefined'?{}:Familia.profiles[id]?.look)||{};
 // Pés em (x,pe) e altura h. alegre pula, erro encolhe os ombros para o lado.
 function gente(c,id,x,pe,h,o={}){
   if(typeof Bonecos==='undefined'||!Bonecos.person)return;
   const t=o.t||0,pulo=o.alegre?Math.abs(Math.sin(t*7))*h*.09:Math.sin(t*2.2)*h*.006,look={...roupa(id),...o.look};
   const im=Bonecos.person(id,look,o.yaw??0,o.f||0,o.alegre?'wave':o.act||'');
   if(o.sombra!==false){c.beginPath();c.ellipse(x,pe-2,h*.27,h*.055,0,0,tau);c.fillStyle='#3f275033';c.fill()}
   c.save();c.translate(x,pe-pulo);if(o.erro)c.rotate(.09*Math.sin(t*16));Objetos.fit(c,im,0,-h/2,h*.95,h);c.restore();
 }
 // ---------------------------------------------------------------- cenários
 const feitos=new Map();
 const cenas={
  torre(k){
    const {box,dot,line,grad,toy,ring,text}=k;
    box(0,0,760,390,0,grad(0,300,'#5a4bb8','#8f74dd'));
    for(let i=0;i<15;i++)for(let j=0;j<5;j++)if((i*3+j*5)%7<3)box(i*54-10+(j%2)*27,j*56-6,46,48,14,'#ffffff12');
    line('#2be3d2',5,0,20,760,20);line('#ff6fb0',5,0,30,760,30);
    // Televisão com o jogo de montar e prateleira de brinquedos.
    box(22,58,150,98,12,'#2a2350');box(30,65,134,80,7,grad(65,80,'#49c5f2','#a6efd8'));box(30,126,134,19,0,'#55b878');
    for(const [x,y,q]of [[54,112,'#ea5e7a'],[74,112,ouro],[64,98,'#6356ba'],[120,112,'#3289cc']])box(x,y,18,13,3,q);
    box(86,156,22,12,2,'#2a2350');
    for(const [y]of [[118],[196]]){box(612,y,136,11,4,'#ffd08a');box(612,y+9,136,5,2,'#a5623c')}
    toy('robo',640,92,50);toy('piao',684,96,42);toy('aviao',724,97,46);toy('controle',650,176,48);toy('carrinho',712,174,52);
    box(0,300,760,90,0,grad(300,90,'#c98a62','#a9654d'));box(0,296,760,9,0,'#ffe0b0');
    for(let i=0;i<9;i++)line('#8d4e3d66',3,i*100-20,306,i*112-60,390);
    dot(380,352,300,'#3b3478',32);dot(380,350,288,'#5a55b4',28);dot(380,350,250,'#6d6ad0',22);
  },
  sombras(k){
    const {c,box,dot,line,grad,poly,toy,ring}=k;
    box(0,0,760,390,0,grad(0,330,'#2b2a5e','#4b3f7e'));
    for(let i=0;i<16;i++)box(i*50,0,24,322,0,'#ffffff09');
    box(0,318,760,72,0,grad(318,72,'#6d4654','#54344b'));box(0,314,760,8,0,'#a9785f');
    // Janela com a noite e o poste do vovô lá fora.
    box(12,26,112,104,16,'#8a5a58');box(20,34,96,88,10,grad(34,88,'#1c2152','#46488f'));dot(94,56,12,'#fff3c4');dot(88,52,11,'#232860');
    for(const [x,y]of [[34,50],[58,44],[46,78],[72,72],[104,92]])dot(x,y,2,'#fff7d6');toy('poste',50,90,38,64);line('#8a5a58',5,68,34,68,122);line('#8a5a58',5,20,78,116,78);
  },
  balcao(k){cenas.rosquinhas(k,true)},
  rosquinhas(k,liso){
    const {box,dot,line,grad,toy,poly,text}=k;
    box(0,0,760,390,0,grad(0,260,'#ffdbe6','#fff0dc'));
    for(let i=0;i<20;i++)box(i*40,0,18,260,0,'#ffffff55');
    for(let i=0;i<14;i++){box(i*58-20,-10,58,38,0,i%2?'#f47ba0':creme);dot(i*58+9,28,29,i%2?'#f47ba0':creme,13)}
    if(liso)return; // na balança só contam as rosquinhas dos pratos
    // Vitrine e prateleiras de rosquinhas dos dois lados.
    for(const x of [10,602]){
      for(const y of [82,134]){box(x,y,148,9,4,'#fff');box(x,y+8,148,5,2,'#d98aa0')}
      ['rosquinha','rosquinhaCacau','rosquinhaLimao'].forEach((r,i)=>toy(r,x+28+i*46,68,42));
      ['rosquinhaMorango','xicara','rosquinha'].forEach((r,i)=>toy(r,x+28+i*46,120,r==='xicara'?32:42));
    }
  },
  obra(k){
    const {box,dot,line,grad,poly,toy}=k;
    box(0,0,760,390,0,grad(0,180,'#a5dcf7','#ffeccb'));
    for(const [x,y]of [[40,38],[624,52]]){box(x,y,96,20,10,'#ffffffb0');box(x+24,y-16,48,32,16,'#ffffffb0')}
    // Guindaste e prédio subindo ao fundo.
    line('#e9a13a',8,664,140,664,18);line('#e9a13a',7,618,22,752,22);line('#8a5a3b',2.5,640,24,640,58);box(630,56,20,14,3,'#c65a3c');
    for(let i=0;i<4;i++)line('#c97f22',3,664+(i%2?-4:4),118-i*26,664+(i%2?4:-4),96-i*26);
    box(0,132,760,258,0,grad(132,258,'#e9bd83','#cf9560'));
    for(let i=0;i<60;i++)dot(i*113%760,150+i*67%232,4+i%4,i%3?'#d9a468':'#f4d3a0',2+i%2);
    for(const x of [0,600])for(let i=0;i<8;i++)poly(i%2?ouro:'#4b3a55',x+i*20,120,x+i*20+20,120,x+i*20+14,133,x+i*20-6,133);
    for(let j=0;j<3;j++)for(let i=0;i<4-(j>1);i++)box(630+i*34-(j%2)*12,148-j*17,31,14,3,(i+j)%2?'#d9704c':'#c65a3c');
    toy('cone',36,330,52);toy('tijolos',708,330,82);toy('cone',628,350,40);toy('carrinhomao',86,350,74);
  },
  horta(k){
    const {box,dot,line,grad,toy}=k;
    box(0,0,760,390,0,grad(0,230,'#9fe0f7','#fff2d2'));dot(700,40,30,'#fff0a0');
    for(const [x,y]of [[20,40],[560,36]]){box(x,y,96,20,10,'#ffffffb0');box(x+24,y-16,48,32,16,'#ffffffb0')}
    dot(130,300,330,'#a4dc86',150);dot(640,310,330,'#8fd07a',150);box(0,250,760,140,0,'#7fc46a');
    for(let i=0;i<12;i++)toy('cerca',i*68,226,66,54);
    for(let i=0;i<5;i++){box(-30+i*172,268+i%2*4,150,30,12,'#9c6242');for(let j=0;j<4;j++)toy(j%2?'broto2':'broto1',-4+i*172+j*32,256,26)}
    toy('espantalho',28,236,66,86);
  },
  caes(k){
    const {box,dot,line,grad,toy}=k;
    box(0,0,760,390,0,grad(0,240,'#9edbff','#eafaff'));
    for(const [x,y]of [[30,60],[590,60],[330,24]]){box(x,y,110,22,11,'#ffffffb0');box(x+28,y-18,54,36,18,'#ffffffb0')}
    dot(120,330,340,'#a9e08c',150);dot(660,330,360,'#97d67f',150);dot(44,250,150,'#9bdc80',136);box(0,236,760,154,0,grad(236,154,'#8fd07a','#79c069'));
    for(let i=0;i<12;i++)toy('cerca',i*68,214,68,58);
    box(0,290,760,88,0,'#e9b27a');box(0,286,760,81,0,'#ffe2ae');
    for(let i=0;i<9;i++)for(const [a,b]of [[0,0],[9,-9],[-8,-8]])dot(46+i*86+a,352+b,a?3.4:5,'#e7b981');
  },
  drone(k){
    const {box,dot,line,grad,toy,ring,text}=k;
    box(0,0,760,390,0,grad(0,300,'#8fd3ff','#e8f8ff'));
    for(const [x,y]of [[14,42],[470,24],[640,40]]){box(x,y,104,22,11,'#ffffffcc');box(x+26,y-18,50,36,18,'#ffffffcc')}
    for(let i=0;i<14;i++){const h=40+(i*37)%62;box(i*58-14,300-h,50,h+20,5,i%2?'#a9cbe8':'#bcd9ef');for(let j=0;j<h/18-1;j++)for(let q=0;q<3;q++)box(i*58-6+q*14,308-h+j*17,8,9,2,'#ffffffa0')}
    box(0,304,760,86,0,grad(304,86,'#9fb6cc','#7f97b2'));box(0,300,760,7,0,'#e7f1fa');
    // Heliponto onde o tio Alexandre espera o robô.
    dot(41,360,62,'#5d7391',20);dot(41,357,54,'#f7c948',16);dot(41,357,46,'#5d7391',12);
  },
  atelie(k){
    const {box,dot,line,grad,toy,ring,poly}=k;
    const {w,h}=k;
    box(0,0,w,h,0,grad(0,h,'#ffe0e8','#fff1dc'));
    for(let x=-20;x<w+20;x+=50)for(let y=16;y<h;y+=50){dot(x+(y%100>50?25:0),y,3.4,'#f0a7bb70')}
    if(h<400){toy('novelo',24,362,42);toy('carretel',736,372,34)}
  }
 };
 // Pinta uma vez na resolução do tabuleiro e depois só copia.
 function fundo(c,id,w=760,h=390){
   if(!cenas[id])return false;
   const key=id+w;let cv=feitos.get(key);
   if(!cv){
     cv=document.createElement('canvas');cv.width=w*1.5;cv.height=h*1.5;
     const d=cv.getContext('2d');if(!d)return false;
     d.scale(1.5,1.5);cenas[id]({...kit(d),w,h});
     if(feitos.size>5)feitos.delete(feitos.keys().next().value);
     feitos.set(key,cv);
   }
   c.drawImage(cv,0,0,w,h);return true;
 }
 return {kit,modelo,url,gente,fundo,cenas,pecas,CASAS,NOME,vestir:fn=>{lolo=fn}};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Cenas52;
