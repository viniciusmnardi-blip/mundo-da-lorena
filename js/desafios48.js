// Desafios surpresa da 4.8, vestidos na 5.2 com o mundo de quem convidou para o jogo:
// mesmo cenário, mesmos objetos e a mesma pessoa pedindo ajuda (js/mundos52.js).
// Usam o tabuleiro e os pincéis dos jogos da 4.7.
const Desafios48=(()=>{
 const N=typeof Novos47!=='undefined'?Novos47:require('./novos47.js');
 const W=typeof Mundos52!=='undefined'?Mundos52:require('./mundos52.js');
 const A=typeof Acervo52!=='undefined'?Acervo52:require('./acervo52.js');
 const {ink,creme,rosa,azul,ouro,verde,roxo,laranja}=N.cores,{som,nota}=N,tau=Math.PI*2;
 const faixa=n=>Array.from({length:n},(_,i)=>i),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),suave=u=>u*u*(3-2*u);
 const TIPOS={pedido:'O PEDIDO',copos:'ONDE ESTÁ?',ordem:'SIGA AS LUZES',intruso:'O DIFERENTE',esteira:'ESTEIRA',conta:'QUANTOS FICARAM?'};
 const tipos=Object.keys(TIPOS);
 // Não repetir no desafio a mesma habilidade que o jogo acabou de treinar.
 const EVITA={musica:'ordem',banda47:'ordem',fogos47:'ordem',sequencia:'ordem',ritmo:'ordem',contas:'conta',frutas:'conta',balanca:'conta',metade:'conta',carga:'conta',
  guardar:'esteira',cesta47:'esteira',palavras:'ordem',visita:'copos',memoria:'pedido',sorvete47:'pedido',cozinhar:'pedido',vestir:'pedido'};
 let look=()=>({});
 const convida=(id,pet)=>typeof Tela48!=='undefined'?Tela48.anfitriao(id,pet):null;
 // Os tipos que combinam com a pessoa, sem a habilidade que ela acabou de pedir no jogo.
 function opcoes(id,pet){const l=W.de(convida(id,pet)).tipos;return l.filter(t=>t!==EVITA[id])}
 function escolher(id,vez,pet){const l=opcoes(id,pet);return l[((vez%l.length)+l.length)%l.length]}
 const titulo=(tipo,id,pet)=>W.de(convida(id,pet)).titulos[tipo]||TIPOS[tipo];
 const obj=(T,id,x,y,w,yaw=.15)=>A.desenhar(T.c,id,x,y,w,yaw);
 const em=([a,n])=>'n'+a+' '+n,de=([a,n])=>'d'+a+' '+n;
 function acerto(g,x,y,k,n){g.feliz=g.time;N.brilha(g,x,y,k,n)}
 function aviso(g,texto,x,y){g.triste=g.time;N.aviso(g,texto,x,y)}

 // ---------------------------------------------------------------- cenário e personagem
 // O lugar é pintado uma vez, numa folha do tamanho do tabuleiro.
 let folha=null;
 function lugar(T,g){
   const k=g.mundo.id;
   if(folha?.k!==k){
     const cv=document.createElement('canvas'),c=cv.getContext('2d');cv.width=1080;cv.height=720;
     c.save();c.scale(1.5,1.5);c.lineCap=c.lineJoin='round';W.cena(N.tintas(c),g.mundo);
     // Um véu claro no meio deixa as peças do jogo na frente do cenário.
     const v=c.createRadialGradient(360,250,60,360,250,430);v.addColorStop(0,g.mundo.noite?'#ffffff16':'#ffffff52');v.addColorStop(1,'#ffffff00');c.fillStyle=v;c.fillRect(0,0,720,480);c.restore();
     folha={k,cv};
   }
   T.c.drawImage(folha.cv,0,0,720,480);
 }
 const CAO=new Set(['una','joe','kurt','otto','aila','teslinha']);
 // Cinco poses por partida: parado, falando, duas de festa e uma de "ops".
 function pose(g,nome,lado){
   const k=nome+lado;g.poses??={};
   if(!g.poses[k]){
     const q=g.quem||{},id=q.ani||q.id||'lorena',yaw=lado?-.42:0,f=nome==='festa1'?1:nome==='festa2'?3:nome==='fala'?1:0;
     let im;
     if(CAO.has(id))im=Bonecos.pet(id,yaw,f?1:0);
     else{
       const l={...(id==='lorena'?look():q.look)};if(nome==='ops')l.smile=false;else l.smile=true;
       if(nome.startsWith('festa'))l.pad=false;
       im=Bonecos.person(q.id||id,l,yaw,f,nome==='fala'?'speak':nome.startsWith('festa')?'wave':nome==='ops'?'nod':'',nome==='ops'?{turn:.22,lift:.2}:null);
     }
     g.poses[k]=im.large?.(320)||im;
   }
   return g.poses[k];
 }
 function pessoa(T,g,x,y,h,lado=false){
   const t=g.time,feliz=g.feliz!=null?t-g.feliz:9,triste=g.triste!=null?t-g.triste:9,cao=CAO.has(g.quem?.ani);
   const nome=triste<1.1&&triste<feliz?'ops':feliz<.95?(Math.floor(feliz*7)%2?'festa1':'festa2'):t<2&&Math.floor(t*5)%2?'fala':'parado';
   const im=pose(g,nome,lado),base=pose(g,'parado',lado),z=cao?.56:g.quem?.kid?.8:1,s=h*z/(base.h||1);
   // Atrás das peças, criança e cachorro sobem num banquinho para o rosto aparecer.
   if(!lado&&z<1){const [a,b]=g.mundo.mesa,sobe=h*(1-z)*(cao?.82:1);T.box(x-h*.24,y-sobe-4,h*.48,sobe+8,12,b);T.box(x-h*.27,y-sobe-10,h*.54,18,9,a);y-=sobe}
   const pulo=feliz<.95?Math.abs(Math.sin(feliz*tau))*16:0,treme=triste<.5?5*Math.sin(triste*42):0,vida=1+.008*Math.sin(t*2.4);
   T.dot(x,y,h*.24,'#2b1f3a2e',h*.05);
   T.c.drawImage(im,x-im.ox*s+treme,y-pulo-im.oy*s*vida,im.w*s,im.h*s*vida);
   const topo=y-pulo-base.oy*s;
   if(feliz<.95)for(let i=0;i<3;i++){const u=clamp(feliz*1.2-i*.12,0,1);if(u>0&&u<1)T.heart(x+(i-1)*34+6*Math.sin(u*9),topo+16-u*30-(i%2)*8,9*(1-u*.4),[rosa,ouro,'#ff8fb4'][i])}
   if(triste<1){const u=clamp(triste*1.4,0,1);T.dot(x+h*.2,topo+h*.13+u*16,6,'#8fd0f6',8);T.path([[x+h*.2-5,topo+h*.13+u*16-3],[x+h*.2,topo+h*.13+u*16-15],[x+h*.2+5,topo+h*.13+u*16-3]],'#8fd0f6')}
 }
 // Bancada onde as peças ficam, na cor do lugar.
 function mesa(T,g,x,y,w,h){const [a,b]=g.mundo.mesa;T.box(x+6,y+14,w-12,h,20,'#2b1f3a30');T.box(x,y+12,w,h-4,18,b);for(let k=1;k<Math.round(w/120);k++)T.box(x+k*w/Math.round(w/120),y+24,2.5,h-28,1,'#0000001c');T.box(x-6,y,w+12,26,13,a);T.box(x+4,y+4,w-8,6,3,'#ffffff55')}
 function carta(T,x,y,w,h,estado,cor){
   T.box(x-w/2,y-h/2+6,w,h,20,'#2b1f3a3a');
   T.box(x-w/2,y-h/2,w,h,20,estado==='ok'?'#d5f7e4':creme);
   T.c.lineWidth=estado==='ok'?5:3.5;T.c.strokeStyle=estado==='ok'?verde:cor||'#e8c9b8';T.c.beginPath();T.c.roundRect(x-w/2+2,y-h/2+2,w-4,h-4,18);T.c.stroke();
 }
 function certo(T,x,y,z=1){T.dot(x,y,17*z,verde);T.path([[x-8*z,y],[x-2*z,y+7*z],[x+9*z,y-7*z]],creme,5*z)}
 // Quantas etapas faltam, no canto de cima.
 function etapas(T,n,total){if(total>1){T.box(678-total*26,14,total*26+8,32,16,'#fffaf0e6');for(let i=0;i<total;i++)T.dot(695-(total-i)*26,30,8.5,i<n?ouro:'#dcc5d2')}}

 const jogos={};
 // ---------------------------------------------------------------- memorizar o pedido
 jogos.pedido={
  create(g,{mix}){
    const n=[2,3,4,4,5][g.level-1],m=[5,6,8,8,9][g.level-1];
    const l=mix(g.itens);g.pede=l.slice(0,n);g.mesa=mix(l.slice(0,Math.min(m,l.length)));g.ok=[];g.fase='olha';g.ate=1.7+n*.95;g.espiou=0;
  },
  // A pessoa fica à esquerda, com o balão do pedido ao lado e a bancada embaixo dele.
  lugar(g,k){const m=g.mesa.length,cols=m>5?Math.ceil(m/2):m,l2=m>5,lin=l2?Math.floor(k/cols):0,na=l2&&lin?m-cols:cols,col=k-lin*cols,p=Math.min(114,508/cols);return [436+(col-(na-1)/2)*p,l2?276+lin*102:326]},
  tam:g=>g.mesa.length>5?92:98,
  hint(g){return g.fase==='olha'?'Olhe bem o pedido e guarde na memória.':g.mundo.pergunta?g.mundo.pergunta+' Toque nas figuras.':'O que eu pedi? Toque nas figuras.'},
  gesto(g){if(g.fase!=='pega')return null;const k=g.mesa.findIndex(id=>g.pede.includes(id)&&!g.ok.includes(id));return k<0?null:[this.lugar(g,k)]},
  down(g,x,y){
    if(g.fase!=='pega')return;const w=this.tam(g)/2+6,k=g.mesa.findIndex((id,k)=>{const [a,b]=this.lugar(g,k);return Math.abs(x-a)<w&&Math.abs(y-b)<w});if(k<0)return;
    const id=g.mesa[k];if(g.ok.includes(id))return;
    if(g.pede.includes(id)){g.ok.push(id);acerto(g,x,y);nota(g,440*2**(g.ok.length*2/12));if(g.ok.length===g.pede.length){g.fase='fim';g.ate=g.time+1}}
    else{g.errado={k,t:g.time};aviso(g,'Esse não estava. Espie o pedido de novo!',x,y);g.fase='espia';g.ate=g.time+1.5}
  },
  up(){},
  tick(g){if(g.time<g.ate)return;if(g.fase==='olha'||g.fase==='espia'){g.fase='pega';som(g,'pop')}else if(g.fase==='fim')g.win=true},
  draw(T,g){
    const {box,dot,path}=T,t=g.time,cor=g.mundo.cor;
    const ve=g.fase==='olha'||g.fase==='espia'||g.fase==='fim',n=g.pede.length,l2=g.mesa.length>5;
    mesa(T,g,176,l2?396:374,518,100);
    pessoa(T,g,92,446,300,true);
    box(190,66,502,146,34,'#2b1f3a2c');path([[196,120],[158,158],[200,162]],cor);box(188,58,502,146,34,cor);box(195,65,488,132,28,creme);path([[199,125],[172,152],[203,154]],creme);
    g.pede.forEach((id,i)=>{const x=438+(i-(n-1)/2)*Math.min(112,460/n);
      if(ve||g.ok.includes(id))obj(T,id,x,130+(ve?4*Math.sin(t*3+i):0),96);
      else{dot(x,130,34,cor+'33');T.text('?',x,133,42,cor)}
      if(g.ok.includes(id))certo(T,x+36,166,.85)});
    if(g.fase==='olha'){const u=clamp((g.ate-t)/(1.7+n*.95),0,1);box(318,186,240,14,7,'#e9d3c7');box(318,186,240*u,14,7,verde)}
    const w=this.tam(g);
    g.mesa.forEach((id,k)=>{const [x,y]=this.lugar(g,k),ruim=g.errado?.k===k&&t-g.errado.t<.6;T.c.save();if(g.fase==='olha')T.c.globalAlpha=.5;
      carta(T,x+(ruim?6*Math.sin(t*50):0),y,w,w,g.ok.includes(id)?'ok':'',g.mundo.mesa[1]);if(g.fase!=='olha')obj(T,id,x+(ruim?6*Math.sin(t*50):0),y,w*.8);else T.text('?',x,y+2,40,'#c79a9f');T.c.restore()});
  }
 };
 // ---------------------------------------------------------------- onde está?
 jogos.copos={
  create(g,{ri,mix}){g.n=0;g.total=2;g.copos=g.level>=4?4:3;g.id2=mix(g.itens.filter(id=>A.nome(id)[1]!==g.mundo.copo[2]));g.ri=ri;this.nova(g)}, // um cone não se esconde debaixo de outro cone
  nova(g){
    g.item=g.id2[g.n%g.id2.length];g.lugar=faixa(g.copos);g.certo=g.ri(g.copos);g.fase='mostra';g.ate=g.time+1.9;g.trocas=[2,3,4,5,6][g.level-1]+g.n;g.feitas=0;g.troca=null;g.dur=[.75,.66,.56,.5,.42][g.level-1];g.abre=null;
  },
  x:(g,p)=>360+(p-(g.copos-1)/2)*(g.copos===4?166:196),
  Y:308,
  posicao(g,k){
    const p=g.lugar[k],q=g.troca;if(!q||!q.par.includes(k))return [this.x(g,p),this.Y];
    const u=suave(clamp((g.time-q.t)/g.dur,0,1)),o=g.lugar[q.par[0]===k?q.par[1]:q.par[0]],a=this.x(g,p),b=this.x(g,o);
    return [a+(b-a)*u,this.Y+(q.par[0]===k?-1:1)*40*Math.sin(u*Math.PI)];
  },
  hint(g){const [,a,n]=g.mundo.copo,este=a==='a'?'Esta ':'Este ';
    return g.vazio>g.time?este+n+' está vazi'+a+'! Tente outr'+a+'.':
     g.fase==='mostra'?'Olhe onde está '+A.um(g.item)+'.':g.fase==='mexe'?'Siga '+a+' '+n+' com os olhos!':g.fase==='achou'?'Isso mesmo! Muito bem!':'Em qual '+n+' está '+A.um(g.item)+'?'},
  gesto(g){return g.fase==='escolhe'?[this.posicao(g,g.certo)]:null},
  down(g,x,y){
    if(g.fase!=='escolhe')return;const k=faixa(g.copos).find(k=>{const [a,b]=this.posicao(g,k);return Math.abs(x-a)<80&&Math.abs(y-b)<94});if(k==null)return;
    g.abre={k,t:g.time};
    if(k===g.certo){g.fase='achou';g.ate=g.time+1.25;acerto(g,this.posicao(g,k)[0],this.Y+10,null,14);nota(g,523);nota(g,784,.3)}
    else{const [,a,n]=g.mundo.copo;aviso(g,(a==='a'?'Esta ':'Este ')+n+' está vazi'+a+'! Tente outr'+a+'.',x,y);g.fase='errou';g.ate=g.time+.9}
  },
  up(){},
  tick(g){
    if(g.fase==='mexe'){
      if(g.troca&&g.time-g.troca.t>=g.dur){const [a,b]=g.troca.par;[g.lugar[a],g.lugar[b]]=[g.lugar[b],g.lugar[a]];g.troca=null;g.feitas++}
      if(!g.troca){
        if(g.feitas>=g.trocas){g.fase='escolhe';return}
        // A maior parte das trocas envolve o copo certo, para valer a pena acompanhar.
        const a=g.feitas%3===2?g.ri(g.copos):g.certo;let b=g.ri(g.copos);if(b===a)b=(b+1)%g.copos;
        g.troca={par:[a,b],t:g.time};nota(g,330+g.feitas*22,.08,.05);
      }
      return;
    }
    if(g.time<g.ate)return;
    if(g.fase==='mostra'){g.fase='mexe';som(g,'pop')}
    else if(g.fase==='errou'){g.fase='escolhe';g.abre=null}
    else if(g.fase==='achou'){if(++g.n===g.total)g.win=true;else this.nova(g)}
  },
  draw(T,g){
    const {box,dot}=T,t=g.time;etapas(T,g.n,g.total);
    pessoa(T,g,360,376,292);mesa(T,g,34,352,652,96);
    const ordem=faixa(g.copos).sort((a,b)=>this.posicao(g,a)[1]-this.posicao(g,b)[1]);
    for(const k of ordem){
      const [x,y]=this.posicao(g,k);let sobe=0;
      if(g.fase==='mostra')sobe=k===g.certo?96*Math.sin(clamp((g.ate-t)/.45,0,1)*Math.PI/2):0;
      if(g.abre?.k===k)sobe=96*Math.min(1,(t-g.abre.t)/.22);
      dot(x,y+58,62,'#2b1f3a33',13);
      if(k===g.certo&&sobe>4)obj(T,g.item,x,y+16,88);
      obj(T,g.mundo.copo[0],x,y-sobe,142,.1);
      if(g.fase==='escolhe'){dot(x,y-88+3*Math.sin(t*5+k),18,g.mundo.cor);T.text('?',x,y-86+3*Math.sin(t*5+k),27,creme)}
    }
  }
 };
 // ---------------------------------------------------------------- siga as luzes
 const TONS=[262,330,392,523,587],PLACAS=[rosa,azul,ouro,verde,roxo];
 // Cada lugar tem a sua luz: poste, botão, semáforo, flor, letra... Desenho em volta de (0,0).
 function luz(T,tipo,w,on,cor,id,t){
   const {c,box,dot,ring,path,line,star}=T,r=Math.min(66,w*.44);
   const claro=()=>{c.save();c.globalAlpha=.34;dot(0,-22,r*1.55,cor);c.globalAlpha=.3;dot(0,-22,r*1.95,cor);c.restore()};
   if(on)claro();
   const placa=(y=62,s=52)=>{box(-s/2-8,y-s/2-4,s+16,s+8,14,creme);c.lineWidth=3;c.strokeStyle=on?cor:'#e8c9b8';c.beginPath();c.roundRect(-s/2-7,y-s/2-3,s+14,s+6,13);c.stroke();obj(T,id,0,y,s)};
   if(tipo==='poste'){
     box(-6,-20,12,104,4,'#2c2f62');box(-24,78,48,12,5,'#2c2f62');
     path([[-r*.8,-74],[r*.8,-74],[r*.52,8],[-r*.52,8]],on?cor:'#7276a8');path([[-r*.62,-66],[r*.62,-66],[r*.38,2],[-r*.38,2]],on?'#fffce0':cor+'88');
     path([[-r,-72],[0,-104],[r,-72]],'#2c2f62');dot(0,-106,7,'#2c2f62');box(-r*.6,4,r*1.2,9,4,'#2c2f62');dot(0,-34,on?17:11,on?'#fff':cor);placa(54,44);
   }else if(tipo==='globo'){
     line(0,-120,0,-80,4,'#d6dcea');dot(0,-20,r,cor);for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const x=i*r*.36*Math.cos(j*.36),y=-20+j*r*.36;if(Math.hypot(x,y+20)<r*.86)box(x-r*.13,y-r*.13,r*.26,r*.26,3,(i+j)%2?(on?'#fffde8':'#ffffff66'):(on?'#ffffffaa':'#ffffff2c'))}
     if(on)for(let i=0;i<8;i++){const a=i*tau/8+t;line(Math.cos(a)*r*1.12,-20+Math.sin(a)*r*1.12,Math.cos(a)*r*1.42,-20+Math.sin(a)*r*1.42,6,cor)}placa(68,40);
   }else if(tipo==='semaforo'||tipo==='largada'){
     if(tipo==='semaforo'){box(-6,56,12,32,3,'#5a607c');box(-26,82,52,10,5,'#5a607c')}else{for(const k of [-1,1])box(k*r*.6-5,74,10,20,3,'#5a607c');box(-r*.9,88,r*1.8,9,4,'#5a607c')}
     box(-r-9,-22-r-10,r*2+18,r*2+(tipo==='semaforo'?22:66),22,'#2d2f45');dot(0,-22,r*.86,on?cor:'#4b4f68');dot(0,-22,r*.72,on?'#fffde0':cor+'70');if(on)dot(0,-22,r*.6,cor);dot(-r*.26,-22-r*.3,r*.16,'#ffffff90');path([[-r*.94,-22-r*.42],[-r*.6,-22-r*.92],[r*.6,-22-r*.92],[r*.94,-22-r*.42],[r*.5,-22-r*.7],[-r*.5,-22-r*.7]],'#1d1f33');
     if(tipo==='largada')obj(T,id,0,64,50);else placa(56,40);
   }else if(tipo==='botao'){
     dot(3,-8,r*1.12,'#2b1f3a33');dot(0,-14,r*1.12,cor);dot(0,-14,r*.94,'#ffffff38');dot(0,-14,r*.84,on?'#fffde0':cor);if(on){dot(0,-14,r*.76,cor);ring(0,-14,r*1.2,'#fff',6)}for(const a of [-1,1])for(const b of [-1,1])dot(a*r*.28,-14+b*r*.28,r*.13,ink);line(-r*.28,-14-r*.28,r*.28,-14+r*.28,5,creme);line(r*.28,-14-r*.28,-r*.28,-14+r*.28,5,creme);placa(70,40);
   }else if(tipo==='vaso'){
     line(0,40,0,-10,8,'#4faf5f');dot(-18,20,18,'#5fc06f',9);dot(18,14,18,'#5fc06f',9);const n=8,q=on?1.12:1;for(let i=0;i<n;i++){const a=i*tau/n;dot(r*.62*q*Math.cos(a),-34+r*.62*q*Math.sin(a),r*.38*q,on?cor:cor+'c8')}dot(0,-34,r*.46,on?'#fffde0':'#7a4a2c');if(on)ring(0,-34,r*1.16,'#fff',6);path([[-34,34],[34,34],[25,88],[-25,88]],'#c96a45');box(-39,28,78,16,7,'#d97b52');obj(T,id,0,66,36);
   }else if(tipo==='cogumelo'){
     box(-20,-6,40,82,18,creme);path([[-r*1.1,4],[-r,-34],[-r*.5,-70],[0,-80],[r*.5,-70],[r,-34],[r*1.1,4]],on?cor:cor+'e0');dot(0,4,r*1.1,on?cor:cor+'e0',12);dot(0,8,r*.86,'#00000022',7);for(const [x,y,q]of [[-r*.5,-28,11],[r*.42,-36,13],[0,-58,9],[r*.75,-8,7],[-r*.1,-14,8]])dot(x,y,q,on?'#fffde0':'#ffffffb8');if(on)ring(0,-30,r*1.3,'#fff',6);placa(58,40);
   }else if(tipo==='painel'){
     box(-w/2,-88,w,172,24,'#3a4058');dot(0,-20,r*.98,on?cor:'#596080');dot(0,-20,r*.84,on?'#fffde8':'#dfe5f2');for(let i=0;i<9;i++){const a=Math.PI*(.85+i*.1625);line(Math.cos(a)*r*.7,-20+Math.sin(a)*r*.7,Math.cos(a)*r*.82,-20+Math.sin(a)*r*.82,4,'#596080')}obj(T,id,0,-18,r*1.08);box(-w*.3,52,w*.6,20,10,on?cor:cor+'66');if(on)ring(0,-20,r*1.06,'#fff',5);
   }else if(tipo==='sinal'){
     path([[-r*.4,58],[r*.4,58],[r*.8,-22],[-r*.8,-22]],on?'#fff6bcaa':'#ffffff22');dot(0,-26,r,on?cor:cor+'99');dot(0,-26,r*.84,on?'#fffde0':'#eef2ff');obj(T,id,0,-26,r*1.14);if(on)ring(0,-26,r*1.08,'#fff',6);path([[-30,54],[30,54],[22,86],[-22,86]],'#3f4f86');box(-34,48,68,13,6,'#5d72b8');box(-26,82,52,8,4,'#2d3a68');
   }else if(tipo==='controle'){
     box(-w/2,-86,w,172,34,'#4b3f86');box(-w/2+7,-80,w-14,120,28,'#6a5bb0');dot(0,-18,r*.96,'#2f2759');dot(0,-24,r*.86,on?cor:cor+'c8');dot(0,-24,r*.7,on?'#fffde0':'#ffffff3a');obj(T,id,0,-24,r*1.0);if(on)ring(0,-24,r*.96,'#fff',6);dot(0,62,9,on?cor:'#2f2759');dot(-22,62,5,'#2f2759');dot(22,62,5,'#2f2759');
   }else if(tipo==='lousa'){
     box(-w/2,-88,w,150,12,'#c98a52');box(-w/2+8,-80,w-16,134,6,on?cor:'#2f7d64');if(on)box(-w/2+16,-72,w-32,118,10,'#fffde0');obj(T,id,0,-14,w*.66);box(-w*.3,66,w*.6,12,6,'#8a5a34');box(-14,60,28,8,4,on?cor:'#fff');
   }else{
     box(-w/2,-84,w,172,26,'#2b1f3a40');box(-w/2,-92,w,172,26,cor);box(-w/2+9,-83,w-18,w-10,20,on?'#fffde0':'#ffffffb0');if(on)ring(0,-14,w*.44,'#fff',7);obj(T,id,0,-14,w*.66);for(const x of [-18,0,18])dot(x,64,5.5,on?'#fff':'#ffffff70');
   }
 }
 jogos.ordem={
  create(g,{ri,mix}){
    g.placas=g.level>=5?5:g.level>=2?4:3;g.obj=mix(g.mundo.luzes||g.itens).slice(0,g.placas);g.fim=[3,4,4,5,6][g.level-1];g.seq=[];
    while(g.seq.length<g.fim){let k=ri(g.placas);if(k===g.seq.at(-1)&&k===g.seq.at(-2))k=(k+1)%g.placas;g.seq.push(k)}
    g.len=g.fim-1;g.fase='toca';g.t0=.9;g.n=0;g.acesa=[-1,-9];g.passo=[.72,.68,.62,.56,.5][g.level-1];g.dada=-1;
  },
  x:(g,k)=>360+(k-(g.placas-1)/2)*(g.placas===5?136:g.placas===4?166:208),
  Y:320,
  hint(g){return g.fase==='toca'?'Olhe a ordem das luzes.':g.mundo.vez||'Sua vez! Toque na mesma ordem.'},
  gesto(g){return g.fase==='vez'?[[this.x(g,g.seq[g.n]),this.Y]]:null},
  acende(g,k){g.acesa=[k,g.time];nota(g,TONS[k],.32,.13)},
  down(g,x,y){
    if(g.fase!=='vez')return;const k=faixa(g.placas).find(k=>Math.abs(x-this.x(g,k))<(g.placas===5?66:78)&&Math.abs(y-this.Y)<98);if(k==null)return;
    this.acende(g,k);
    if(k!==g.seq[g.n]){aviso(g,'Quase! Olhe a ordem de novo.',x,y);g.fase='toca';g.t0=g.time+1;g.n=0;g.dada=-1;return}
    N.brilha(g,x,this.Y-60,PLACAS[k],6);
    if(++g.n===g.len){g.fase='bravo';g.feliz=g.time;g.ate=g.time+.95}
  },
  up(){},
  tick(g){
    if(g.fase==='toca'){const i=Math.floor((g.time-g.t0)/g.passo);if(i>g.dada&&i>=0){g.dada=i;if(i<g.len)this.acende(g,g.seq[i]);else{g.fase='vez';g.n=0}}}
    else if(g.fase==='bravo'&&g.time>=g.ate){if(g.len===g.fim)g.win=true;else{g.len++;g.fase='toca';g.t0=g.time+.4;g.dada=-1;g.n=0}}
  },
  draw(T,g){
    const {box,dot}=T,t=g.time;pessoa(T,g,360,350,286);
    const w=g.placas===5?120:g.placas===4?146:172;
    for(let k=0;k<g.placas;k++){
      const x=this.x(g,k),on=g.acesa[0]===k&&t-g.acesa[1]<.42;
      dot(x,this.Y+88,w*.42,'#2b1f3a30',10);T.local(x,this.Y,()=>luz(T,g.mundo.luz[0],w,on,PLACAS[k],g.obj[k],t),on?1.07:1);
    }
    const L=g.len*36+22;box(360-L/2,430,L,42,21,'#fffaf0ee');
    for(let i=0;i<g.len;i++){const x=360+(i-(g.len-1)/2)*36,on=g.fase==='toca'?i<=g.dada:g.fase==='bravo'||i<g.n;dot(x,451,12,on?(g.fase==='toca'?ouro:verde):'#dcc5d2');if(on&&g.fase!=='toca')T.path([[x-5,451],[x-1,456],[x+6,446]],creme,3.5)}
  }
 };
 // ---------------------------------------------------------------- qual é o diferente?
 jogos.intruso={
  create(g,{ri,mix}){g.n=0;g.total=[2,3,3,3,4][g.level-1];g.ri=ri;g.sacola=mix(g.mundo.intruso||g.itens);this.nova(g)},
  nova(g){
    const [cols,rows]=[[3,2],[4,2],[4,3],[5,3],[5,3]][g.level-1],s=g.sacola,a=s[g.n*2%s.length],b=s[(g.n*2+1)%s.length];
    // Do mais fácil (outro objeto) ao mais fino (só o tamanho ou a posição mudam).
    g.modo=['objeto','objeto','giro','tamanho','objeto'][(g.level-1+g.n)%([1,2,3,4,4][g.level-1])];
    // Um disco ou uma flor de cabeça para baixo parecem iguais: nesses muda o tamanho.
    if(g.modo==='giro'&&REDONDOS.has(a))g.modo='tamanho';
    Object.assign(g,{cols,rows,a,b,certo:g.ri(cols*rows),entrou:g.time,achou:null});
  },
  lugar(g,k){const px=g.cols===5?101:g.cols===4?128:164,py=g.rows===3?112:154;return [432+(k%g.cols-(g.cols-1)/2)*px,(g.rows===3?258:262)+(Math.floor(k/g.cols)-(g.rows-1)/2)*py]},
  tam:g=>g.cols===5?93:g.rows===3?98:g.cols===4?122:136,
  hint:g=>'Um deles é diferente. Toque nele!',
  gesto(g){return g.achou==null?[this.lugar(g,g.certo)]:null},
  down(g,x,y){
    if(g.achou!=null)return;const w=this.tam(g)/2+4,k=faixa(g.cols*g.rows).find(k=>{const [a,b]=this.lugar(g,k);return Math.abs(x-a)<w&&Math.abs(y-b)<w});if(k==null)return;
    if(k===g.certo){g.achou=g.time;acerto(g,x,y,null,14);nota(g,440+g.n*80);nota(g,660+g.n*80,.3)}else{g.errado={k,t:g.time};aviso(g,'Esse é igual aos outros. Procure mais!',x,y)}
  },
  up(){},
  tick(g){if(g.achou!=null&&g.time-g.achou>.95){if(++g.n===g.total)g.win=true;else this.nova(g)}},
  draw(T,g){
    const t=g.time,{box}=T,[a,b]=g.mundo.mesa,w=this.tam(g);etapas(T,g.n,g.total);
    pessoa(T,g,86,446,292,true);
    // Uma estante do lugar segura as peças.
    const [x0,y0]=this.lugar(g,0),[x1,y1]=this.lugar(g,g.cols*g.rows-1),L=x0-w/2-14,R=x1+w/2+14,U=y0-w/2-14,B=y1+w/2+18;
    box(L+5,U+9,R-L,B-U,22,'#2b1f3a30');box(L,U,R-L,B-U,22,b);box(L+7,U+7,R-L-14,B-U-14,17,a);for(let r=0;r<g.rows;r++){const y=this.lugar(g,r*g.cols)[1]+w/2+2;box(L+7,y,R-L-14,7,3,b)}
    for(let k=0;k<g.cols*g.rows;k++){
      const [x,y]=this.lugar(g,k),é=k===g.certo,z=clamp((t-g.entrou)*5-k*.12,0,1),ruim=g.errado?.k===k&&t-g.errado.t<.5;if(z<=0)continue;
      T.local(x+(ruim?6*Math.sin(t*50):0),y,()=>{
        carta(T,0,0,w,w,é&&g.achou!=null?'ok':'','#ffffff00');
        const id=é&&g.modo==='objeto'?g.b:g.a,gi=é&&g.modo==='giro'?Math.PI:0,s=é&&g.modo==='tamanho'?.56:1;
        T.local(0,0,()=>obj(T,id,0,0,w*.8),s,gi);
      },é&&g.achou!=null?1+.08*Math.sin((t-g.achou)*9):z);
    }
  }
 };
 const REDONDOS=new Set(['gravatinha','ossinho','laco','retalho','nuvem','piano','tomada','peca','vinil','pneu','pneuAzul','pneuOuro','botao','botaoAzul','botaoOuro','volante','farol','engrenagem','helice','flor','sol','letraO','rosquinha','bola','bolaTenis','pandeiro','novelo','moeda','adesivo','globoLuz','raio']);
 // ---------------------------------------------------------------- esteira de separar
 const CHAOS={borracha:['#5a5f86','#6f75a3','#8f96c6'],estrada:['#6b7089','#ffe89a','#c9ccd9'],terra:['#a9683c','#c98a5a','#d9a06b'],pano:['#f7a3c1','#ffd1e0','#fff0f6'],areia:['#e6be78','#f7dca0','#fff0cc'],grama:['#4fa04a','#6cc062','#9fe08a'],arara:['#e58ab0','#f9c2d6','#fff0f6']};
 jogos.esteira={
  create(g,{ri,mix}){
    const par=g.mundo.grupos.map(q=>[q.nome,q.ids,q.cor]);g.caixas=ri(2)?[par[0],par[1]]:[par[1],par[0]];
    g.total=[6,7,9,10,12][g.level-1];g.fila=[];
    while(g.fila.length<g.total){const k=g.fila.length<2?g.fila.length:ri(2),l=g.caixas[k][1];g.fila.push({grupo:g.caixas[k][0],id:l[ri(l.length)]})}
    g.fila=mix(g.fila);g.n=0;g.chega=0;g.voa=null;g.trocaEm=g.level>=4?Math.floor(g.total/2):-1;g.mudou=-9;g.par=par;
  },
  hint(g){return g.time-g.mudou<2.4?'As caixas trocaram de lugar! Olhe bem.':'Separe: '+g.par[0][0]+' de um lado, '+g.par[1][0]+' do outro.'},
  alvo:(g,k)=>[k?610:110,214],
  gesto(g){if(g.voa||g.time-g.chega<.5||g.time-g.mudou<.7)return null;const k=g.caixas.findIndex(q=>q[0]===g.fila[g.n]?.grupo);return k<0?null:[[360,336],this.alvo(g,k)]},
  down(g,x,y,d){if(!g.voa&&g.n<g.total&&Math.hypot(x-360,y-336)<88&&g.time-g.mudou>.6){d.pega=true;som(g,'pop')}},
  up(g,x,y,d){
    if(!d.pega)return;const k=x<285?0:x>435?1:-1;if(k<0)return;
    if(g.caixas[k][0]===g.fila[g.n].grupo){g.voa={x,y,k,t:g.time,id:g.fila[g.n].id};nota(g,392*2**((g.n%8)/12))}
    else aviso(g,'Olhe o desenho da caixa. Ali ficam '+g.caixas[k][0]+'.',x,y);
  },
  tick(g){
    if(g.fim){if(g.time-g.fim>.6)g.win=true;return}
    if(!g.voa||g.time-g.voa.t<.24)return;
    acerto(g,...this.alvo(g,g.voa.k),null,7);g.voa=null;g.n++;g.chega=g.time;
    if(g.n===g.total)g.fim=g.time;
    else if(g.n===g.trocaEm){g.caixas.reverse();g.mudou=g.time;nota(g,262,.4,.12,'square')}
  },
  draw(T,g){
    const {box,dot,path,ring}=T,t=g.time,[a,b,d]=CHAOS[g.mundo.esteira]||CHAOS.borracha,anda=(Math.min(t,g.chega+.45)*150)%62;
    pessoa(T,g,360,372,296);
    // A esteira vira estrada, trilha de terra, pano ou areia conforme o lugar.
    box(-10,396,740,64,0,a);
    if(g.mundo.esteira==='estrada')for(let i=-1;i<13;i++)box(i*62-anda,424,34,8,4,b);
    else if(['terra','areia','grama'].includes(g.mundo.esteira))for(let i=-1;i<26;i++){const x=i*31-anda;dot(x,412+(i*17&31),4+(i&3),b,3)}
    else if(g.mundo.esteira==='borracha')for(let i=-1;i<13;i++){const x=i*62-anda;path([[x,402],[x+30,402],[x+18,452],[x-12,452]],b)}
    else for(let i=-1;i<13;i++){const x=i*62-anda;path([[x+16,408],[x+30,427],[x+16,446],[x+2,427]],b)}
    box(-10,388,740,12,4,d);box(-10,452,740,12,4,'#2b1f3a40');
    if(g.mundo.esteira==='borracha')for(let i=0;i<10;i++){dot(i*80+4,470,9,'#444869');dot(i*80+4,470,4,d)}
    const gira=clamp((t-g.mudou)/.6,0,1);
    g.caixas.forEach(([nome,l,cor],k)=>{let [x,y]=this.alvo(g,k);if(gira<1){const de=this.alvo(g,1-k)[0];x=de+(x-de)*suave(gira);y-=60*Math.sin(gira*Math.PI)*(k?1:-1)}
      T.local(x,y,()=>{box(-88,-84,176,176,24,'#2b1f3a36');box(-88,-94,176,178,24,cor);box(-88,-94,176,26,13,'#ffffff40');box(-75,-78,150,148,18,creme);obj(T,l[0],-35,-38,68);obj(T,l[1],35,-38,68);if(l[3]){obj(T,l[2],-35,33,66);obj(T,l[3],35,33,66)}else obj(T,l[2],0,32,70)},1+(g.voa?.k===k?.05:0))});
    const at=g.fila[g.n];
    if(g.fila[g.n+1])obj(T,g.fila[g.n+1].id,548+(1-suave(clamp((t-g.chega)/.42,0,1)))*170,372,62);
    if(at&&!g.voa){const u=suave(clamp((t-g.chega)/.42,0,1)),h=g.hold?.pega?g.hold:null,x=h?h.x:360+(1-u)*188,y=h?h.y:336;dot(x,396,44,'#2b274830',9);dot(x,y,62,'#fffffff0');ring(x,y,60,g.mundo.cor,4);obj(T,at.id,x,y,98)}
    if(g.voa){const [a,b]=this.alvo(g,g.voa.k),u=clamp((t-g.voa.t)/.24,0,1);obj(T,g.voa.id,g.voa.x+(a-g.voa.x)*u,g.voa.y+(b-g.voa.y)*u,98*(1-.5*u))}
    box(584,14,102,34,17,'#fffaf0f2');T.text(g.n+' / '+g.total,635,32,20);
  }
 };
 // ---------------------------------------------------------------- quantos ficaram?
 // Baú, caçamba, forno, cesta... A frente sobe como uma porta e mostra quem ficou.
 function guarda(T,g,tampa,dentro){
   const {c,box,dot,path,line,ring}=T,[,,tipo,cor,claro,emb]=g.mundo.caixa,x=276,y=172,w=328,h=150;
   dot(440,y+h+20,196,'#2b1f3a2c',15);
   if(tipo==='rodas'){path([[600,214],[648,214],[676,258],[676,322],[600,322]],cor);path([[612,224],[644,224],[662,256],[612,256]],'#bfe8f7');dot(668,286,7,'#ffe89a')}
   if(tipo==='carroca'){line(264,y+h-6,196,y+h+26,10,'#8a5138');line(196,y+h+26,184,y+h+20,10,'#8a5138')}
   if(tipo==='telhado'){path([[248,y+4],[440,82],[632,y+4]],cor);path([[286,y+2],[440,102],[594,y+2]],'#ffffff26')}
   if(tipo==='bau'){box(x-8,y-44,w+16,90,40,cor);box(x+4,y-34,w-8,60,30,claro)}
   if(tipo==='caixa'){box(x-16,y-30,w+32,34,12,cor);box(x-6,y-24,w+12,6,3,'#ffffff50')}
   if(tipo==='alca'){c.beginPath();c.arc(440,y+2,62,Math.PI,tau);c.lineWidth=15;c.strokeStyle=cor;c.stroke()}
   if(tipo==='forno'){box(540,72,52,90,6,cor);path([[258,y+6],[300,116],[580,116],[622,y+6]],cor)}
   if(tipo==='drone'){for(const k of [-1,1]){line(440+k*60,122,440+k*170,108,9,'#3d3a55');dot(440+k*170,98,68,'#7fb9d8',10);dot(440+k*170,97,64,'#e9f7ff',8);box(440+k*170-8,96,16,18,5,laranja);line(440+k*90,130,440+k*120,y,4,'#5b5560')}box(364,96,152,46,22,creme);dot(440,122,15,'#3d3a55');dot(440,122,7,'#69c6ec')}
   if(tipo==='boca'){box(x-22,y-22,w+44,h+34,50,cor);ring(300,150,16,'#ffffff30',5)}
   if(tipo==='rede'){box(x-14,y-40,w+28,14,6,creme);for(const k of [x-14,x+w])box(k,y-40,14,h+44,6,creme)}
   box(x-8,y-6,w+16,h+18,18,tipo==='rede'?'#cfe6dc':cor);box(x+4,y+4,w-8,h-4,12,tipo==='rede'?'#5f8f78':tipo==='boca'?'#4a3348':'#4d2f3d');
   dentro();
   c.save();c.beginPath();c.rect(x-10,y-4,w+20,h+8);c.clip();
   if(tampa<1){const s=-tampa*(h+12);box(x,y+s,w,h+4,14,claro);
     if(tipo==='forno'){box(x+60,y+24+s,w-120,76,30,'#5c2c28');box(x+72,y+42+s,w-144,56,24,'#ffa23c')}
     else if(tipo==='rede'){for(let i=0;i<12;i++)line(x+i*30,y+s,x+i*30,y+h+s,3,'#ffffffd0');for(let j=0;j<6;j++)line(x,y+j*30+s,x+w,y+j*30+s,3,'#ffffffd0')}
     else if(tipo==='telhado')for(let j=0;j<5;j++)box(x+8,y+10+j*29+s,w-16,4,2,'#00000020');
     else for(let i=1;i<6;i++)box(x+i*w/6,y+8+s,3,h-14,1,'#00000018');
     dot(440,y+76+s,49,'#ffffffd8');obj(T,emb,440,y+76+s,80);box(x+w/2-34,y+h-16+s,68,9,4,cor)}
   c.restore();
   if(tipo==='carroca')for(const k of [340,540]){dot(k,y+h+14,38,'#8a5138');dot(k,y+h+14,28,'#e6b27a');for(let i=0;i<4;i++){const a=i*Math.PI/4;line(k-30*Math.cos(a),y+h+14-30*Math.sin(a),k+30*Math.cos(a),y+h+14+30*Math.sin(a),6,'#8a5138')}dot(k,y+h+14,9,ouro)}
   if(tipo==='rodas'||tipo==='drone')box(x-8,y+h+6,w+16,12,5,cor);
   if(tipo==='rodas')for(const k of [320,560,640]){dot(k,y+h+20,23,'#3d3a55');dot(k,y+h+20,10,'#d6dcea')}
 }
 jogos.conta={
  create(g,{ri,mix}){g.r=0;g.total=[2,2,2,3,3][g.level-1];g.ri=ri;g.mix=mix;g.sacola=mix(g.mundo.conta||g.itens);this.nova(g)},
  nova(g){
    const L=g.level,max=[4,5,7,9,10][L-1],a=1+g.ri(Math.min(5,max-2)),mais=1+g.ri(Math.min(L>2?4:2,max-a));
    // A partir do nível 3, alguns saem da caixa depois de entrar.
    const menos=L>=3&&(g.r>0||L>=4)?1+g.ri(Math.min(3,a+mais-1)):0;
    g.item=g.sacola[g.r%g.sacola.length];g.a=a;g.mais=mais;g.menos=menos;g.certo=a+mais-menos;
    g.acoes=[...faixa(a+mais).map(i=>i<a?null:1).filter(Boolean),...faixa(menos).map(()=>-1)];
    const op=new Set([g.certo]);for(const d of g.mix([-2,-1,1,2,3]))if(op.size<(L>2?4:3)&&g.certo+d>0)op.add(g.certo+d);g.op=[...op].sort((x,y)=>x-y);
    g.fase='mostra';g.t0=g.time;g.som=-1;g.passo=[.95,.9,.8,.74,.66][L-1];g.espia=0;
  },
  inicio:2.1,
  x:(g,k)=>440+(k-(g.op.length-1)/2)*132,
  hint(g){const cx=g.mundo.caixa,[a,,p]=A.nome(g.item);
    return g.fase==='conta'?'Quant'+a+'s '+p+' ficaram '+em(cx)+'? Toque no número.':g.fase==='abre'?(g.certo===1?'Muito bem! Ficou 1.':'Muito bem! Ficaram '+g.certo+'.'):
     'Conte '+a+'s '+p+(g.menos?' que entram e saem '+de(cx):' que entram '+em(cx))+'.'},
  gesto(g){return g.fase==='conta'?[[this.x(g,g.op.indexOf(g.certo)),424]]:null},
  down(g,x,y){
    if(g.fase!=='conta')return;
    const k=g.op.findIndex((_,k)=>Math.abs(x-this.x(g,k))<62&&Math.abs(y-424)<54);if(k<0)return;
    if(g.op[k]===g.certo){g.fase='abre';g.ate=g.time+1.5;acerto(g,x,y,null,14);nota(g,523);nota(g,659,.3)}
    else{g.errado={k,t:g.time};g.espia=g.time+2.1;aviso(g,'Vamos espiar e contar juntos.',x,y)}
  },
  up(){},
  tick(g){
    if(g.fase==='mostra'){const i=Math.floor((g.time-g.t0-this.inicio)/g.passo);if(i>g.som&&i>=0&&i<g.acoes.length){g.som=i;nota(g,g.acoes[i]>0?440+i*30:300-i*8,.12,.09)}if(g.time-g.t0-this.inicio>=g.acoes.length*g.passo+.35)g.fase='conta'}
    else if(g.fase==='abre'&&g.time>=g.ate){if(++g.r===g.total)g.win=true;else this.nova(g)}
  },
  grade(T,g,n){for(let i=0;i<n;i++){const lin=Math.floor(i/5),na=Math.min(5,n-lin*5);obj(T,g.item,440+(i%5-(na-1)/2)*60,(n>5?214:248)+lin*66,n>5?58:62)}},
  draw(T,g){
    const {box}=T,t=g.time;etapas(T,g.r,g.total);
    const u=t-g.t0,aberta=g.fase==='abre'||g.espia>t,tampa=aberta?1:g.fase==='mostra'?clamp((this.inicio-.25-u)/.4,0,1):0;
    pessoa(T,g,96,446,296,true);
    guarda(T,g,tampa,()=>{if(tampa>0)this.grade(T,g,g.fase==='mostra'?g.a:g.certo)});
    if(g.fase==='mostra'&&u>this.inicio){const v=(u-this.inicio)/g.passo,i=Math.floor(v),f=v-i,s=g.acoes[i];
      // Quem entra sai da mão da pessoa; quem sai pula para o outro lado.
      if(s>0){const q=suave(f);obj(T,g.item,162+q*278,322-q*84-150*Math.sin(q*Math.PI),86*(1-Math.max(0,q-.8)*2.4))}
      if(s<0){const q=suave(f);obj(T,g.item,440+q*250,238+q*60-150*Math.sin(q*Math.PI),86*Math.min(1,.45+q*2))}
      if(s){box(392,52,96,44,22,s>0?verde:laranja);T.text(s>0?'+ 1':'− 1',440,75,28,creme)}
    }
    if(tampa===1&&g.fase==='mostra'){box(628,60,68,62,20,creme);T.text(g.a,662,93,46,g.mundo.cor)}
    if(g.fase==='conta'||g.fase==='abre')g.op.forEach((v,k)=>{const x=this.x(g,k)+(g.errado?.k===k&&t-g.errado.t<.6?6*Math.sin(t*50):0),ok=g.fase==='abre'&&v===g.certo;box(x-57,380,114,96,24,g.mundo.mesa[1]);box(x-57,372,114,96,24,ok?'#d5f7e4':creme);T.c.lineWidth=4;T.c.strokeStyle=ok?verde:g.mundo.cor;T.c.beginPath();T.c.roundRect(x-54,375,108,90,22);T.c.stroke();T.text(v,x,422,54,ok?verde:ink)});
  }
 };
 let atual=null;
 for(const [t,j] of Object.entries(jogos)){
   const chave='d48'+t,desenha=j.draw,cria=j.create;
   N.jogos[chave]={...j,create(g,r){g.quem=atual;g.mundo=W.de(atual);g.itens=g.mundo.itens;g.ler=true;cria.call(this,g,r)},draw(T,g,capa){T.c.save();lugar(T,g);desenha.call(this,T,g,capa);T.c.restore()}};
 }
 function criar(tipo,id,level,random=Math.random,pet=null){
   atual=convida(id,pet)||{id:'lorena',ani:'lorena',name:'Lorena'};
   return N.create('d48'+tipo,Math.max(1,Math.min(5,level)),random);
 }
 // Pinta o lugar e as poses enquanto o cartão da surpresa está na tela.
 let pronto=null;
 function preparar(turn,tipo){
   pronto={turn,tipo,g:criar(tipo,turn.id,turn.level,Math.random,turn.pet)};
   if(typeof document==='undefined')return;
   const cv=document.createElement('canvas');cv.width=72;cv.height=48;N.draw(cv.getContext('2d'),pronto.g);
 }
 function next(turn,tipo){
   const g=pronto?.turn===turn&&pronto.tipo===tipo?pronto.g:criar(tipo,turn.id,turn.level,Math.random,turn.pet);pronto=null;
   N.abrir(turn,g,'Desafio surpresa: '+titulo(tipo,turn.id,turn.pet).toLowerCase());
   // Atrás do tabuleiro continua só o lugar, sem repetir a pessoa.
   const quadro=typeof document!=='undefined'&&document.querySelector?.('#gbody canvas.novo47');if(quadro)quadro.lugar52=()=>folha?.cv;
 }
 return {TIPOS,tipos,EVITA,opcoes,escolher,titulo,criar,preparar,next,convida,definir:o=>{if(o.look)look=o.look}};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Desafios48;
