// Jogos da 5.4. Cada personagem passou a ter pelo menos três brincadeiras, sempre no
// lugar e com as coisas dele. Usam o tabuleiro de 720 × 480 e o motor de js/novos47.js.
const Jogos54=(()=>{
 const N=typeof Novos47!=='undefined'?Novos47:require('./novos47.js');
 const W=typeof Mundos52!=='undefined'?Mundos52:require('./mundos52.js');
 const A=typeof Acervo52!=='undefined'?Acervo52:require('./acervo52.js');
 const {ink,creme,rosa,azul,ouro,verde,roxo,laranja}=N.cores,{som,nota,brilha}=N,tau=Math.PI*2;
 const faixa=n=>Array.from({length:n},(_,i)=>i),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(x,y,p)=>Math.hypot(x-p[0],y-p[1]);
 const suave=u=>{u=clamp(u,0,1);return u*u*(3-2*u)},ate=(a,b,u)=>a+(b-a)*u,keys=[];
 function jogo(id,titulo,desc,tema,j){N.catalog[id]=[titulo,desc,tema];N.keys.push(id);keys.push(id);
   // O relógio já começa andando: um toque no primeiro instante também vale.
   const c=j.create;j.create=function(g,l){g.time=.01;c.call(this,g,l)};N.jogos[id]=j}
 // ---------------------------------------------------------------- lugar e gente
 const CAES=new Set(['una','joe','kurt','otto','aila','teslinha']),folhas=new Map();
 // O cenário é pintado uma vez e depois só copiado. O véu deixa as peças na frente.
 function fundo(T,mundo,veu='#ffffff4d'){
   if(typeof document==='undefined')return;
   const k=mundo+veu;let cv=folhas.get(k);
   if(!cv){
     cv=document.createElement('canvas');cv.width=1080;cv.height=720;const c=cv.getContext('2d');if(!c)return;
     c.save();c.scale(1.5,1.5);c.lineCap=c.lineJoin='round';W.cena(N.tintas(c),mundo==='quarto'?{...W.M.lorena,limpo:true}:W.M[mundo],true);c.fillStyle=veu;c.fillRect(0,0,720,480);c.restore();
     if(folhas.size>3)folhas.delete(folhas.keys().next().value);folhas.set(k,cv);
   }
   T.c.drawImage(cv,0,0,720,480);
 }
 const obj=(T,id,x,y,w,yaw=.15)=>A.desenhar(T.c,id,x,y,w,yaw);
 const STAFF={professora:'escola',fazendeira:'galinheiro',guia:'cogumelo'};
 function acerto(g,x,y,k,n){g.feliz=g.time;brilha(g,x,y,k,n)}
 function erro(g,txt,x,y){g.triste=g.time;N.aviso(g,txt,x,y)}
 // y é o chão. A pessoa trabalha, pula no acerto e faz "ops" no erro.
 function ator(T,g,id,x,y,h,{yaw=.3,act='',corre=0,vira=0,sombra=true}={}){
   if(typeof Bonecos==='undefined')return;
   yaw=-yaw; // aqui, positivo olha para a direita
   const t=g.time,f=t-(g.feliz??-9),e=t-(g.triste??-9),pulo=f<.9?Math.abs(Math.sin(f*7))*h*.09:0,giro=e<.6?.08*Math.sin(e*22)*(1-e/.6):0;
   if(sombra)T.dot(x,y,h*.25,'#3f275033',h*.055);
   if(CAES.has(id)){T.local(x,y-h*.5-pulo,()=>T.pet(id,0,0,h,yaw,corre?Math.floor(t*corre)%2:Math.floor(t*1.6)%2),1,giro+vira);return}
   const p=typeof Familia==='undefined'?null:Familia.profiles[id]||Familia.staff[STAFF[id]];
   let im=id==='lorena'?Bonecos.person('lorena',N.look(),yaw,corre?[0,1,0,3][Math.floor(t*corre)%4]:f<.9?Math.floor(f*7)%2:0,f<.9?'wave':act):
     p&&Bonecos.person(p.id||id,{...p.look,...(f<.9?{pad:false}:null)},yaw,f<.9?(Math.floor(f*7)%2?1:3):act?[0,1,0,3][Math.floor(t*3)%4]:0,f<.9?'dance':e<.6?'nod':act);
   if(!im)return;const k=h/25,alvo=Math.max(im.w,im.h)*k*(T.c.getTransform?.()?.a||1);if(im.large&&alvo>Math.max(im.width,im.height))im=im.large(Math.min(320,alvo));
   T.c.save();T.c.translate(x,y-pulo);T.c.rotate(giro);T.c.drawImage(im,-im.ox*k,-im.oy*k,im.w*k,im.h*k);T.c.restore();
 }
 // Quantas etapas já foram, no alto da tela.
 function etapas(T,n,total,x=360,y=30){const w=total*26+20;T.box(x-w/2,y-17,w,34,17,'#fffaf0e8');for(let i=0;i<total;i++){const a=x+(i-(total-1)/2)*26;if(i<n)T.star(a,y,12,ouro);else T.dot(a,y,8,'#dcc5d2')}}
 const certo=(T,x,y,z=1)=>{T.dot(x,y,17*z,verde);T.path([[x-8*z,y],[x-2*z,y+7*z],[x+9*z,y-7*z]],creme,5*z)};
 const mesa=(T,y,a,b)=>{T.box(0,y+6,720,480-y,0,b);T.box(0,y,720,16,0,a);T.box(0,y+3,720,4,0,'#ffffff55')};
 const acaba=(g,s=1.2)=>{if(g.fim&&g.time-g.fim>s)g.win=true};
 // O ponto do caminho depois de andar d, e o comprimento dele.
 const comprimento=p=>p.reduce((s,q,i)=>i?s+Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1]):0,0);
 function ponto(p,d){
   for(let i=1;i<p.length;i++){const q=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d<=q||i===p.length-1){const u=q?clamp(d/q,0,1):1;return [ate(p[i-1][0],p[i][0],u),ate(p[i-1][1],p[i][1],u),Math.atan2(p[i][1]-p[i-1][1],p[i][0]-p[i-1][0])]}d-=q}
   return [...p[0],0];
 }

 // ================================================================ Tia Bárbara
 // Encher no tamanho certo: segurar enche, soltar para. Encheu demais, estoura.
 const CORES=[[rosa,'rosa'],[ouro,'amarelo'],[azul,'azul'],[verde,'verde'],[roxo,'roxo']],bomba=[360,404],bico=[360,314];
 function balao(T,x,y,r,cor,z=1){
   if(r<3)return;const {c,dot,path}=T;
   T.local(x,y,()=>{path([[0,r*1.1],[-r*.16,r*1.32],[r*.16,r*1.32]],cor);dot(0,0,r*.94,cor,r*1.12);dot(-r*.34,-r*.44,r*.2,'#ffffff8c',r*.3);c.save();c.globalAlpha=.16;dot(r*.2,r*.3,r*.62,'#4b2b52',r*.66);c.restore()},z);
 }
 jogo('baloes54','ARCO DE BALÕES','Ajude a Tia Bárbara a enfeitar a festa. Encha cada balão até a linha e solte.','afeto',{
  create(g,{ri,mix}){
    const L=g.level;g.total=[3,4,5,6,7][L-1];g.vel=[36,42,48,54,60][L-1];g.tol=[13,12,11,10,10][L-1];
    g.cores=mix(faixa(5)).slice(0,L<3?2:3);g.pad=faixa(g.total).map(i=>g.cores[i%g.cores.length]);
    g.alvos=faixa(g.total).map(()=>46+ri(5)*9);g.n=0;g.cor=L<3?g.pad[0]:null;g.r=14;g.prontos=[];
  },
  lugar:(g,k)=>[150+k*84,404],
  // O arco vai de um lado ao outro da festa.
  arco:(g,i)=>{const a=Math.PI*(1-(i+.5)/g.total);return [360+282*Math.cos(a),208-150*Math.sin(a)]},
  hint:g=>g.fim?'O arco ficou lindo!':g.cor==null?'Que cor vem agora? Toque no balão.':g.r>g.alvos[g.n]-g.tol?'Agora solte!':'Segure a bomba. Solte quando chegar na linha.',
  gesto(g){
    if(g.fim||g.time<(g.livre||0))return null;
    if(g.cor==null)return [this.lugar(g,g.cores.indexOf(g.pad[g.n]))];
    return Object.assign([bomba],{segurar:Math.max(30,(g.alvos[g.n]-g.r)/g.vel*1000)});
  },
  down(g,x,y,d){
    if(g.fim||g.time<(g.livre||0))return;
    if(g.cor==null){
      const k=g.cores.findIndex((_,k)=>dist(x,y,this.lugar(g,k))<46);if(k<0)return;
      if(g.cores[k]===g.pad[g.n]){g.cor=g.cores[k];som(g,'pop')}else erro(g,'Olhe a ordem das cores no arco.',x,y);return;
    }
    if(dist(x,y,bomba)<92||dist(x,y,bico)<90){d.enche=true;som(g,'pop')}
  },
  up(g,x,y,d){
    if(!d.enche)return;const a=g.alvos[g.n];
    if(g.r<a-g.tol)return;
    g.prontos.push({i:g.n,r:g.r,cor:g.cor,t:g.time});acerto(g,bico[0],bico[1]-70,CORES[g.cor][0]);nota(g,440*2**(g.n*2/12),.3);
    g.n++;g.r=14;g.cor=g.level<3?g.pad[g.n]:null;g.livre=g.time+.55;if(g.n===g.total)g.fim=g.time;
  },
  cancelar(){},
  tick(g,dt){
    if(g.hold?.enche&&!g.fim){
      g.r+=g.vel*dt;const a=g.alvos[g.n];
      if(g.r>a+g.tol+4){brilha(g,bico[0],bico[1]-60,CORES[g.cor][0],14);erro(g,'Estourou! Solte quando chegar na linha.',360,200);g.r=14;g.livre=g.time+.5;g.hold.enche=false}
    }
    acaba(g,1.5);
  },
  draw(T,g,capa){
    const {c,box,dot,ring,line}=T,t=g.time;fundo(T,'barbara','#2a1f5a30');
    // Estrutura do arco e os lugares que faltam, já com a cor certa.
    c.beginPath();c.ellipse(360,208,282,150,0,Math.PI,tau);c.lineWidth=7;c.strokeStyle='#ffffff66';c.stroke();line(78,208,78,346,7,'#ffffff66');line(642,208,642,346,7,'#ffffff66');
    for(let i=0;i<g.total;i++){const [x,y]=this.arco(g,i);if(i>=g.n){c.save();c.globalAlpha=i===g.n?.5+.2*Math.sin(t*5):.28;balao(T,x,y,24,CORES[g.pad[i]][0]);c.restore()}}
    for(const p of g.prontos){const u=suave((t-p.t)/.55),[x,y]=this.arco(g,p.i);balao(T,ate(bico[0],x,u),ate(bico[1]-70,y,u)-Math.sin(u*Math.PI)*50+2*Math.sin(t*2+p.i),ate(p.r,30,u),CORES[p.cor][0])}
    ator(T,g,'barbara',596,436,178,{yaw:-.4,act:g.hold?.enche?'dj':''});
    dot(360,452,104,'#1b143a40',13);box(338,330,44,104,12,'#5a4b9c');box(346,338,10,88,5,'#ffffff30');box(296,430,128,20,10,'#3d3273');box(349,306,22,28,6,'#c9c2e8');
    const d=g.hold?.enche?10+8*Math.sin(t*16):0;box(354,350+d,12,40,4,'#c9c2e8');dot(360,404+d*.4,58,'#b73a70',40);dot(360,397+d*.4,58,rosa,40);dot(344,384+d*.4,20,'#ffffff55',9);T.text('SEGURE',360,399+d*.4,20,creme);
    if(!g.fim){
      const a=g.alvos[g.n]??50,y=bico[1]-g.r*1.3,ok=g.r>a-g.tol;
      if(g.cor!=null){
        balao(T,bico[0],y,g.r,CORES[g.cor][0]);
        c.save();c.setLineDash([9,8]);c.lineWidth=ok?8:5;c.strokeStyle=ok?'#a8ffcf':'#fffdf0';c.beginPath();c.ellipse(bico[0],bico[1]-a*1.3,a*.94,a*1.12,0,0,tau);c.stroke();c.restore();
      }else g.cores.forEach((k,i)=>{const [x,y]=this.lugar(g,i);box(x-40,y-46,80,92,20,creme);balao(T,x,y-6,26,CORES[k][0])});
    }
    etapas(T,g.n,g.total);
  },
  amostra(g,passar){g.cor=g.pad[0];for(let i=0;i<Math.ceil(g.total*.6);i++){g.prontos.push({i,r:40,cor:g.pad[i],t:-9});g.n++}g.cor=g.pad[g.n];g.r=42}
 });

 // ================================================================ Romeuzinho
 // Um raio de luz atravessa a cidade. Os espelhos viram no toque e levam o raio até o farol.
 const PASSO=[[1,0],[0,1],[-1,0],[0,-1]];
 // Espelho 0 é "/" e 1 é "\". A direção vai de 0 a 3: direita, baixo, esquerda, cima.
 const reflete=(d,m)=>m?[1,0,3,2][d]:[3,2,1,0][d];
 jogo('espelhos54','RAIO DOS HERÓIS','Vire os espelhos e leve o raio de luz até o farol dos heróis.','obra',{
  create(g,{ri,mix}){
    const L=g.level,[w,h]=[[4,3],[5,3],[5,4],[6,4],[7,4]][L-1],quer=[1,2,3,4,5][L-1];
    Object.assign(g,{w,h,s:Math.min(540/w,322/h)});g.ox=386-w*g.s/2;g.oy=236-h*g.s/2;
    let melhor=null;
    for(let v=0;v<400&&!melhor;v++){
      let x=0,y=ri(h),d=0;const esp=new Map(),visto=new Set([x+','+y]);const inicio=y;let ok=true;
      for(let k=0;k<quer&&ok;k++){
        const livre=[];let a=x,b=y;if(k===0){livre.push([a,b])}
        while(true){a+=PASSO[d][0];b+=PASSO[d][1];if(a<0||b<0||a>=w||b>=h||visto.has(a+','+b))break;livre.push([a,b])}
        const op=livre.filter((_,i)=>k===0?i>0:true);if(!op.length){ok=false;break}
        const q=op[ri(op.length)];
        for(const p of livre){visto.add(p+'');if(p===q)break}
        [x,y]=q;const m=ri(2);esp.set(x+','+y,m);d=reflete(d,m);
      }
      if(!ok)continue;
      // Do último espelho, a luz anda ao menos uma casa até o farol.
      const fim=[];let a=x,b=y;while(true){a+=PASSO[d][0];b+=PASSO[d][1];if(a<0||b<0||a>=w||b>=h||visto.has(a+','+b))break;fim.push([a,b])}
      if(!fim.length)continue;const alvo=fim[fim.length-1];for(const p of fim)visto.add(p+'');
      melhor={inicio,esp,alvo,visto};
    }
    g.inicio=melhor.inicio;g.alvo=melhor.alvo;g.esp=[...melhor.esp].map(([k,m])=>{const [x,y]=k.split(',').map(Number);return {x,y,m:1-m,sol:m,t:-9}});
    // Nem todo espelho começa torto, mas o primeiro sempre começa.
    g.esp.forEach((e,i)=>{if(i&&ri(3)===0)e.m=e.sol});
    const vazias=mix(faixa(w*h).map(i=>[i%w,Math.floor(i/w)]).filter(p=>!melhor.visto.has(p+'')));
    g.predios=vazias.slice(0,Math.ceil(vazias.length*.45)).map(([x,y])=>({x,y,k:ri(4)}));
    vazias.slice(g.predios.length,g.predios.length+Math.max(0,L-2)).forEach(([x,y])=>g.esp.push({x,y,m:ri(2),sol:null,t:-9}));
  },
  p:(g,x,y)=>[g.ox+(x+.5)*g.s,g.oy+(y+.5)*g.s],
  luz(g){
    let x=-1,y=g.inicio,d=0;const c=[this.p(g,-.7,y)];
    for(let i=0;i<60;i++){
      x+=PASSO[d][0];y+=PASSO[d][1];
      if(x<0||y<0||x>=g.w||y>=g.h){c.push(this.p(g,x-PASSO[d][0]*.45,y-PASSO[d][1]*.45));return {c,ok:false}}
      if(x===g.alvo[0]&&y===g.alvo[1]){c.push(this.p(g,x,y));return {c,ok:true}}
      if(g.predios.some(p=>p.x===x&&p.y===y)){c.push(this.p(g,x-PASSO[d][0]*.5,y-PASSO[d][1]*.5));return {c,ok:false}}
      const e=g.esp.find(e=>e.x===x&&e.y===y);if(e){c.push(this.p(g,x,y));d=reflete(d,e.m)}
    }
    return {c,ok:false};
  },
  hint:g=>g.fim?'A cidade está iluminada!':'Toque nos espelhos para virar o raio até o farol.',
  gesto(g){if(g.fim)return null;const e=g.esp.find(e=>e.sol!=null&&e.m!==e.sol);return e&&[this.p(g,e.x,e.y)]},
  down(g,x,y){
    if(g.fim)return;const e=g.esp.find(e=>Math.abs(x-this.p(g,e.x,e.y)[0])<g.s/2&&Math.abs(y-this.p(g,e.x,e.y)[1])<g.s/2);if(!e)return;
    e.m=1-e.m;e.t=g.time;som(g,'pop');if(this.luz(g).ok){g.fim=g.time;const [a,b]=this.p(g,...g.alvo);acerto(g,a,b,ouro,16);[523,659,784,1047].forEach((f,i)=>som(g,'nota',f,.25,'triangle',.1,i*.08))}
  },
  up(){},tick(g){acaba(g,1.6)},
  draw(T,g,capa){
    const {c,box,dot,line,ring,star}=T,t=g.time,s=g.s,{c:raio,ok}=this.luz(g),claro=g.fim?suave((t-g.fim)/.8):0;
    fundo(T,'romeu',claro>.5?'#fff0b030':'#1a235a66');
    box(g.ox-12,g.oy-12,g.w*s+24,g.h*s+24,22,'#26356ecc');
    for(let y=0;y<g.h;y++)for(let x=0;x<g.w;x++)box(g.ox+x*s+3,g.oy+y*s+3,s-6,s-6,12,(x+y)%2?'#3a4b8c':'#435599');
    for(const p of g.predios){const [x,y]=this.p(g,p.x,p.y),h=s*(.62+p.k*.05);box(x-s*.28,y+s*.38-h,s*.56,h,6,['#7f8fd0','#8d7fd0','#6fa3cf','#a07fc2'][p.k]);for(let j=0;j<3;j++)for(let i=0;i<2;i++)box(x-s*.18+i*s*.22,y+s*.44-h+j*s*.18,s*.13,s*.1,2,claro>.3||(i+j+p.k)%3===0?'#ffe98a':'#4a5794')}
    for(const [w,k]of [[17,'#ffe27a44'],[9,'#ffe27a'],[3.5,'#fffdf0']])T.path(raio,k,w);
    for(let i=0;i<5;i++){const L=comprimento(raio),[x,y]=ponto(raio,(t*220+i*L/5)%L);dot(x,y,5,'#fffdf0')}
    for(const e of g.esp){
      const [x,y]=this.p(g,e.x,e.y),u=clamp((t-e.t)/.18,0,1),a=(e.m?1:-1)*Math.PI/4*(u<1?ate(-1,1,suave(u)):1);
      dot(x,y,s*.38,'#1f2a5c70');ring(x,y,s*.37,'#cdd6ff',4);T.local(x,y,()=>{box(-s*.33,-6,s*.66,14,6,'#7584b8');box(-s*.33,-8,s*.66,11,5,'#e9f3ff');box(-s*.25,-6,s*.26,3,1.5,'#fff')},1,a);
    }
    const [ax,ay]=this.p(g,...g.alvo);if(ok)for(let i=0;i<8;i++)T.local(ax,ay,()=>T.path([[s*.3,-5],[s*(.72+.12*claro),0],[s*.3,5]],'#ffe27a'),1,i*tau/8+t);dot(ax,ay,s*.36,ok?'#fff3b0':'#56629c');T.ring(ax,ay,s*.36,creme,5);star(ax,ay,s*.25,ok?laranja:'#9aa6dc');
    const [hx,hy]=this.p(g,-.95,g.inicio);ator(T,g,'romeu',Math.max(58,hx-14),Math.min(470,hy+70),132,{yaw:.9,act:'speak'});obj(T,'lanternaMao',hx+18,hy,46);
    if(!capa&&!g.fim&&t<5){const e=g.esp[0],[x,y]=this.p(g,e.x,e.y);T.halo(x,y,s*.42,t)}
  },
  amostra(g){g.esp.forEach((e,i)=>{if(e.sol!=null&&i<g.esp.length-1)e.m=e.sol})}
 });

 // Três janelas por andar. O caminho fecha e é preciso trocar de lado para subir.
 const RAIAS=[238,360,482],HEROI=392;
 jogo('escalada54','ESCALADA DO HERÓI','Suba no prédio com o herói. Toque no lado livre e salve os gatinhos das janelas.','viagem',{
  create(g,{ri}){
    const L=g.level;g.total=[3,4,5,6,7][L-1];g.vel=[96,108,120,134,148][L-1];g.raia=1;g.x=360;g.y=0;g.n=0;g.itens=[];g.r=ri;g.prox=230;g.k=0;g.pa=9;
    while(g.itens.length<12)this.criar(g);
  },
  criar(g){
    const r=g.r,L=g.level,y=g.prox,k=g.k++;
    if(k%2===0){ // gatinho esperando numa janela, sempre longe da raia anterior
      const a=(g.ult??1),l=[0,1,2].filter(i=>i!==a),q=l[r(l.length)];g.ult=q;g.itens.push({tipo:'gato',raia:q,y});
    }else{
      // Um ou dois toldos fechados. Sobra sempre uma passagem.
      const livre=r(3),f=[0,1,2].filter(i=>i!==livre);if(L<3)f.splice(r(2),1);
      for(const q of f)g.itens.push({tipo:L>3&&r(3)===0?'pombo':'toldo',raia:q,y});
    }
    g.prox+=[150,146,140,136,130][L-1];
  },
  tela:(g,y)=>HEROI-(y-g.y),
  bloqueio(g){return g.itens.find(i=>i.tipo!=='gato'&&i.raia===g.raia&&i.y-g.y>20&&i.y-g.y<66)},
  hint:g=>g.fim?'Todos os gatinhos estão salvos!':g.parado?'Caminho fechado! Toque em outro lado.':'Toque no lado do gatinho para o herói ir até lá.',
  gesto(g){
    if(g.fim)return null;
    const perto=g.itens.filter(i=>!i.ok&&i.y-g.y>-6&&i.y-g.y<200).sort((a,b)=>a.y-b.y);if(!perto.length)return null;
    const y=perto[0].y,f=perto.filter(i=>i.y===y),gato=f.find(i=>i.tipo==='gato');let alvo=gato?gato.raia:[0,1,2].filter(r=>!f.some(i=>i.raia===r)).sort((a,b)=>Math.abs(a-g.raia)-Math.abs(b-g.raia))[0];
    return alvo===g.raia?null:[[RAIAS[alvo],HEROI-40]];
  },
  down(g,x,y){
    if(g.fim||x<160||x>560)return;const q=x<299?0:x<421?1:2;if(q===g.raia)return;
    // Passa uma janela por vez e não atravessa um toldo fechado ao lado.
    g.raia=q;som(g,'pop');g.pulo=g.time;
  },
  up(){},
  tick(g,dt){
    if(g.fim){acaba(g,1.4);return}
    g.x+=(RAIAS[g.raia]-g.x)*(1-Math.exp(-dt*13));
    const b=this.bloqueio(g);g.parado=!!b;
    if(b){if(!g.bateu||g.bateu!==b){g.bateu=b;g.triste=g.time;som(g,'no')}g.y+=Math.max(0,Math.min(g.vel*dt,b.y-g.y-44))}
    else{g.y+=g.vel*dt;g.bateu=null}
    for(const i of g.itens)if(i.tipo==='gato'&&!i.ok&&Math.abs(i.y-g.y)<26&&Math.abs(g.x-RAIAS[i.raia])<40){
      i.ok=g.time;g.n++;acerto(g,RAIAS[i.raia],this.tela(g,i.y));nota(g,440*2**(g.n*2/12),.3);if(g.n===g.total){g.fim=g.time;return}
    }
    g.itens=g.itens.filter(i=>i.y>g.y-170);while(g.itens.length<12)this.criar(g);
  },
  draw(T,g,capa){
    const {box,dot,line,path,c}=T,t=g.time;fundo(T,'romeu','#ffffff22');
    box(158,-10,404,500,0,'#a9607e');box(170,-10,380,500,0,'#d98aa0');for(const x of [170,540])box(x,-10,10,500,0,'#ffd9c9');
    const h=146,o=(g.y%h);
    for(let j=-1;j<5;j++){const y=HEROI+o-j*h-70;box(158,y+96,404,12,4,'#ffe3d2');for(const x of RAIAS){box(x-38,y+4,76,84,12,'#8c4a66');box(x-32,y+10,64,72,8,'#9fdcf2');box(x-32,y+10,64,26,8,'#c9f0fb');line(x,y+10,x,y+82,4,'#fff3e6');line(x-32,y+46,x+32,y+46,4,'#fff3e6')}}
    for(const i of g.itens){
      const x=RAIAS[i.raia],y=this.tela(g,i.y);if(y<-60||y>520)continue;
      if(i.tipo==='toldo'){box(x-54,y-12,108,26,6,'#2c6f9e');for(let k=0;k<5;k++){box(x-54+k*21.6,y-18,21.6,30,3,k%2?creme:azul);dot(x-43+k*21.6,y+12,10.8,k%2?creme:azul,8)}}
      if(i.tipo==='pombo'){box(x-50,y+14,100,10,4,'#8c4a66');T.local(x,y-6+2*Math.sin(t*5+i.y),()=>{dot(0,4,24,'#8fa0c2',17);dot(17,-12,12,'#a9b8d6');path([[28,-13],[38,-9],[28,-6]],laranja);dot(20,-14,2.4,ink);dot(-6,3,14,'#71829f',9);path([[-20,2],[-40,-6],[-36,10]],'#8fa0c2')})}
      if(i.tipo==='gato'){if(i.ok){const u=(t-i.ok)/.7;if(u<1)T.heart(x,y-20-u*50,16*(1-u*.5),rosa);continue}T.pet('gato',x,y-4+3*Math.sin(t*4+i.y),78,0,0);if(!capa&&y>120&&y<HEROI)T.ring(x,y-4,44+2*Math.sin(t*6),'#fffdf0',5)}
    }
    // O herói, com a capa ao vento.
    const e=g.triste!=null?t-g.triste:9,inc=clamp((RAIAS[g.raia]-g.x)/90,-.5,.5)+(e<.4?.14*Math.sin(e*40):0);
    T.local(g.x,HEROI,()=>{path([[-16,-20],[16,-20],[26+5*Math.sin(t*9),44],[0,34],[-26+5*Math.cos(t*9),44]],'#e0413f');if(typeof Bonecos!=='undefined'){const im=Bonecos.heroi46?.(0,0,Math.floor(t*6)%2);if(im)Objetos.fit(c,im,0,-8,84,100)}},1,inc);
    if(g.parado&&!capa)for(const q of [0,1,2])if(q!==g.raia&&!g.itens.some(i=>i.tipo!=='gato'&&i.raia===q&&Math.abs(i.y-g.y)<80))T.seta(RAIAS[q],HEROI-6+4*Math.sin(t*7),-Math.PI/2,1.2);
    ator(T,g,'romeu',78,452,150,{yaw:.5,act:'herois'});
    for(let i=0;i<g.total;i++){const y=90+i*40;dot(640,y,18,'#fffaf0e0');T.pet('gato',640,y,i<g.n?36:0,0,0);if(i>=g.n)dot(640,y,8,'#dcc5d2')}
  },
  amostra(g,passar){passar(38);g.triste=null;g.fx=[]}
 });

 // ================================================================ Tio Alexandre
 const VISTAS=[['barquinho','o barco'],['pato','o pato'],['vaca','a vaca'],['caminhonete','a caminhonete'],['arvore','a árvore'],['casinhaCao','a casinha'],['bola','a bola'],['coelho','o coelho'],['balao','o balão'],['galinha','a galinha']];
 function barco(T,x,y,w){const k=w/60;T.local(x,y,()=>{T.path([[-28,8],[28,8],[18,24],[-18,24]],'#c8433f');T.box(-28,4,56,7,3,creme);T.line(0,4,0,-26,4,'#8a5138');T.path([[3,-26],[24,-2],[3,-2]],'#fffdf5');T.path([[-3,-20],[-18,-2],[-3,-2]],'#ffd35a')},k)}
 const vista=(T,i,x,y,w)=>VISTAS[i][0]==='barquinho'?barco(T,x,y,w):obj(T,VISTAS[i][0],x,y,w);
 jogo('fotos54','FOTOS DO DRONE','O drone do Tio Alexandre tira fotos do alto. Leve a moldura até o que ele pediu e solte.','viagem',{
  create(g,{ri,mix}){
    const L=g.level;g.total=[3,4,5,5,6][L-1];const n=[5,6,7,8,9][L-1],ids=mix(faixa(10)).slice(0,n);
    // Cada coisa mora num canto do mapa. Nos níveis altos elas passeiam.
    const casas=mix([[250,120],[390,110],[540,126],[660,150],[230,240],[380,236],[520,250],[650,290],[270,370],[420,372],[566,392]]);
    g.coisas=ids.map((id,k)=>({id,x0:casas[k][0],y0:casas[k][1],f:ri(628)/100,amp:L<3?0:L<5?26:34,ok:false}));g.ordem=faixa(n).slice(0,g.total);g.n=0;g.d=[140,300];g.flash=-9;
  },
  onde:(g,o,t=g.time)=>[o.x0+o.amp*Math.sin(t*.8+o.f),o.y0+o.amp*.35*Math.sin(t*1.1+o.f*2)],
  hint:g=>g.fim?'Que fotos lindas!':'Arraste a moldura até '+VISTAS[g.coisas[g.ordem[g.n]].id][1]+' e solte.',
  gesto(g){if(g.fim||g.time-g.flash<.8)return null;const a=this.onde(g,g.coisas[g.ordem[g.n]],g.time+.12);return [g.d.slice(),a]},
  down(g,x,y,d){if(g.fim||g.time-g.flash<.7)return;d.dx=dist(x,y,g.d)<90?g.d[0]-x:0;d.dy=dist(x,y,g.d)<90?g.d[1]-y:0;d.voa=true;g.d=[x+d.dx,y+d.dy];som(g,'pop')},
  move(g,x,y,d){if(d.voa)g.d=[clamp(x+d.dx,60,690),clamp(y+d.dy,70,430)]},
  up(g,x,y,d){
    if(!d.voa||Math.hypot(x-d.ox,y-d.oy)<14&&dist(...g.d,this.onde(g,g.coisas[g.ordem[g.n]]))>56)return;
    const o=g.coisas[g.ordem[g.n]];g.flash=g.time;
    if(dist(...g.d,this.onde(g,o))<50){o.ok=true;acerto(g,...g.d);nota(g,659*2**(g.n*2/12),.28);g.n++;g.album=(g.album||[]).concat(o.id);if(g.n===g.total)g.fim=g.time}
    else{const q=g.coisas.find(q=>q!==o&&dist(...g.d,this.onde(g,q))<50);erro(g,q?'Essa foto é de outra coisa. Olhe o pedido.':'Quase! Deixe bem no meio da moldura.',...g.d)}
  },
  cancelar(){},tick(g){acaba(g,1.3)},
  draw(T,g,capa){
    const {c,box,dot,line,ring,cloud}=T,t=g.time;
    box(0,0,720,480,0,'#9bd47e');for(let i=0;i<60;i++)dot(i*131%720,i*77%480,16+i%4*7,i%2?'#8fca72':'#a7dd8b',10);
    c.beginPath();c.moveTo(190,-10);c.bezierCurveTo(330,90,300,210,470,230);c.bezierCurveTo(620,250,600,380,740,400);c.lineWidth=64;c.strokeStyle='#f3dca6';c.stroke();c.lineWidth=54;c.strokeStyle='#63bfe6';c.stroke();c.lineWidth=5;c.strokeStyle='#a9e2f6';c.stroke();
    c.beginPath();c.moveTo(180,470);c.bezierCurveTo(330,300,520,330,560,-10);c.lineWidth=40;c.strokeStyle='#e9cf9c';c.stroke();c.lineWidth=30;c.strokeStyle='#f5e2b9';c.stroke();
    for(const o of g.coisas){const [x,y]=this.onde(g,o);dot(x,y+24,30,'#2c5a3340',8);vista(T,o.id,x,y,66)}
    // Painel do pedido e álbum das fotos tiradas.
    box(-20,-10,188,500,0,'#eaf4fd');box(162,-10,8,500,0,'#7ea6cf');ator(T,g,'alexandre',82,468,170,{yaw:.5,act:'pilot'});
    if(!g.fim){box(20,54,124,128,20,azul);box(27,61,110,114,15,creme);vista(T,g.coisas[g.ordem[g.n]].id,82,118,86)}
    etapas(T,g.n,g.total,82,30);
    const f=t-g.flash,[x,y]=g.d;
    if(!g.fim||f<.5){
      dot(x+10,y+70,44,'#2c5a3330',12);const l=this.onde(g,g.coisas[g.ordem[Math.min(g.n,g.total-1)]]),bom=g.hold&&dist(x,y,l)<50,k=bom?'#a8ffcf':creme;
      for(const [a,b]of [[-1,-1],[1,-1],[1,1],[-1,1]]){line(x+a*52,y+b*52,x+a*28,y+b*52,bom?10:7,'#3a4a66');line(x+a*52,y+b*52,x+a*52,y+b*28,bom?10:7,'#3a4a66');line(x+a*52,y+b*52,x+a*28,y+b*52,bom?6:4,k);line(x+a*52,y+b*52,x+a*52,y+b*28,bom?6:4,k)}
      if(!g.hold)obj(T,'drone',x,y-60+3*Math.sin(t*6),64);
    }
    if(f<.25){c.save();c.globalAlpha=1-f*4;box(x-54,y-54,108,108,8,'#fff');c.restore()}
  },
  amostra(g){g.d=this.onde(g,g.coisas[g.ordem[0]])}
 });

 // ================================================================ Priminho Max
 // Trilho reto liga dois lados opostos; a curva liga dois vizinhos. Lados: 0 direita, 1 baixo, 2 esquerda, 3 cima.
 const ligaT=(p,lado)=>p.curva?[p.r,(p.r+1)%4].includes(lado):p.r%2===lado%2;
 jogo('trilhos54','TRILHOS DO TREM','Gire os trilhos e monte o caminho. Depois o trem do Max leva todos para casa.','obra',{
  create(g,{ri,mix}){
    const L=g.level,[w,h]=[[4,2],[4,3],[5,3],[6,3],[6,4]][L-1];Object.assign(g,{w,h,s:Math.min(524/w,340/h)});g.ox=360-w*g.s/2;g.oy=256-h*g.s/2;
    let cam,k=0;const min=w+[0,2,2,4,5][L-1];
    do{ // caminho da esquerda para a direita, sem passar duas vezes na mesma casa
      cam=[[0,ri(h)]];const v=new Set([cam[0]+'']);
      while(cam.at(-1)[0]<w-1||ri(3)){const [x,y]=cam.at(-1),op=mix([[1,0],[0,1],[0,-1],[-1,0]]).map(([a,b])=>[x+a,y+b]).filter(p=>p[0]>=0&&p[1]>=0&&p[0]<w&&p[1]<h&&!v.has(p+''));if(!op.length)break;cam.push(op[0]);v.add(op[0]+'')}
    }while((cam.at(-1)[0]!==w-1||cam.length<min||cam.length>min+4)&&k++<3000);
    g.cam=cam;const lado=(a,b)=>PASSO.findIndex(([x,y])=>a[0]+x===b[0]&&a[1]+y===b[1]);
    g.pecas=faixa(w*h).map(i=>({x:i%w,y:Math.floor(i/w),curva:ri(2)===1,r:ri(4),t:-9,sol:null}));
    cam.forEach((p,i)=>{
      const q=g.pecas[p[1]*w+p[0]],a=i?lado(p,cam[i-1]):2,b=i<cam.length-1?lado(p,cam[i+1]):0;
      q.curva=(a+b)%2===1;q.sol=q.curva?((a+1)%4===b?a:b):a%2;q.r=q.sol;
    });
    const do_=mix(cam.map(p=>g.pecas[p[1]*w+p[0]])),n=Math.min(do_.length,[3,4,6,8,10][L-1]);
    do_.slice(0,n).forEach(q=>{q.r=q.curva?(q.sol+1+ri(3))%4:(q.sol+1)%2});g.trem=-1;
  },
  p:(g,x,y)=>[g.ox+(x+.5)*g.s,g.oy+(y+.5)*g.s],
  bem:q=>q.sol==null||(q.curva?q.r===q.sol:q.r%2===q.sol%2),
  // Até onde o trilho já liga, saindo da estação.
  ligado(g){let x=0,y=g.cam[0][1],de=2;const v=[];for(let i=0;i<40;i++){const q=g.pecas[y*g.w+x];if(!q||x<0||y<0||x>=g.w||y>=g.h||!ligaT(q,de))break;v.push(q);const sai=[0,1,2,3].find(l=>l!==de&&ligaT(q,l)),f=g.cam.at(-1);if(x===f[0]&&y===f[1]&&sai===0)return {v,ok:true};x+=PASSO[sai][0];y+=PASSO[sai][1];de=(sai+2)%4}return {v,ok:false}},
  hint:g=>g.fim?'Chegamos!':g.trem>=0?'Piuí! Lá vai o trem!':'Toque no trilho para girar. Ligue a estação até a casa.',
  gesto(g){if(g.trem>=0)return null;const q=g.cam.map(p=>g.pecas[p[1]*g.w+p[0]]).find(q=>!this.bem(q));return q&&[this.p(g,q.x,q.y)]},
  down(g,x,y){
    if(g.trem>=0)return;const a=Math.floor((x-g.ox)/g.s),b=Math.floor((y-g.oy)/g.s);if(a<0||b<0||a>=g.w||b>=g.h)return;
    const q=g.pecas[b*g.w+a],antes=this.ligado(g).v.length;q.r=(q.r+1)%(q.curva?4:2);q.t=g.time;som(g,'pop');const l=this.ligado(g);if(l.v.length>antes)nota(g,392*2**(l.v.length/12),.2,.08);
    if(l.ok){g.trem=0;g.rota=[[g.ox-74,this.p(g,0,g.cam[0][1])[1]],...l.v.map(q=>this.p(g,q.x,q.y)),[g.ox+g.w*g.s+70,this.p(g,0,g.cam.at(-1)[1])[1]]];acerto(g,...this.p(g,...g.cam.at(-1)),ouro,12);som(g,'toca','trem')}
  },
  up(){},
  tick(g,dt){if(g.trem>=0&&!g.fim){g.trem+=dt*g.s*2.4;if(g.trem>=comprimento(g.rota)){g.fim=g.time;g.feliz=g.time;brilha(g,...g.rota.at(-1),null,14)}}acaba(g,1)},
  trilho(T,q,x,y,s,lig){
    const {c}=T,u=clamp((T.agora-q.t)/.18,0,1);T.local(x,y,()=>{
      const via=(w,k,d)=>{c.beginPath();if(q.curva)c.arc(s/2,s/2,s/2,Math.PI,Math.PI*1.5);else{c.moveTo(-s/2,0);c.lineTo(s/2,0)}c.setLineDash(d||[]);c.lineCap='butt';c.lineWidth=w;c.strokeStyle=k;c.stroke();c.setLineDash([])};
      via(s*.46,lig?'#ffe6a0':'#e4c793');via(s*.4,'#a9683c',[s*.07,s*.1]);
      for(const o of [-1,1]){c.beginPath();if(q.curva)c.arc(s/2,s/2,s/2+o*s*.1,Math.PI,Math.PI*1.5);else{c.moveTo(-s/2,o*s*.1);c.lineTo(s/2,o*s*.1)}c.lineWidth=s*.055;c.strokeStyle=lig?'#ffb52e':'#7c87a4';c.stroke()}c.lineCap='round';
    },1,(q.r-(1-suave(u)))*Math.PI/2+(q.curva?0:0));
  },
  draw(T,g,capa){
    const {box,dot,c}=T,t=g.time,s=g.s;T.agora=t;fundo(T,'max','#ffffff38');
    box(g.ox-14,g.oy-8,g.w*s+28,g.h*s+28,22,'#4c9a4a');box(g.ox-14,g.oy-14,g.w*s+28,g.h*s+28,22,'#7ccb62');
    const lig=new Set(this.ligado(g).v);
    for(const q of g.pecas){const [x,y]=this.p(g,q.x,q.y);box(x-s/2+2.5,y-s/2+2.5,s-5,s-5,10,(q.x+q.y)%2?'#8fd877':'#99e082');c.save();c.beginPath();c.rect(x-s/2,y-s/2,s,s);c.clip();this.trilho(T,q,x,y,s,lig.has(q));c.restore()}
    const ya=this.p(g,0,g.cam[0][1])[1],yb=this.p(g,0,g.cam.at(-1)[1])[1],xa=g.ox-10,xb=g.ox+g.w*s+10;
    for(const [x,y]of [[xa-26,ya],[xb+26,yb]]){box(x-34,y-s*.2,68,s*.4,6,'#e4c793');for(const o of [-1,1])box(x-34,y+o*s*.1-2,68,4,2,'#7c87a4')}
    obj(T,'posto',Math.max(36,xa-36),ya-46,64);obj(T,'casinhaCao',Math.min(684,xb+36),yb-44,76);
    if(g.trem>=0){for(const d of [s*.5,0]){const [x,y,a]=ponto(g.rota,Math.max(0,g.trem-d));T.local(x,y-6,()=>{if(!d){box(-20,-16,42,26,7,'#e0413f');box(-20,-32,20,22,5,'#b93250');box(-15,-27,10,10,2,'#bff0ff');box(8,-30,9,16,3,'#4b2b52');dot(23,-3,6,ouro);for(let i=0;i<3;i++)dot(12-i*9,-38-i*9-4*Math.sin(t*9),6+i*2.5,'#ffffffb0')}else{box(-20,-14,40,24,6,azul);T.pet('coelho',-8,-22,26);T.pet('pato',10,-20,24)}for(const k of [-12,12]){dot(k,12,7,'#4b2b52');dot(k,12,3,'#cdd6ff')}},s/92,Math.cos(a)<0?0:0)}}
    ator(T,g,'max',46,470,104,{yaw:.6,act:'pilot'});
  },
  amostra(g){g.cam.slice(0,-2).forEach(p=>{const q=g.pecas[p[1]*g.w+p[0]];q.r=q.sol})}
 });

 // ================================================================ Una
 // Um passeio sem repetir casa: risca o caminho todo de uma vez, e voltar desfaz.
 jogo('passeio54','PASSEIO DA UNA','Leve a Una para passear. Passe por todas as florzinhas sem pisar duas vezes no mesmo lugar.','afeto',{
  create(g,{ri,mix}){
    const L=g.level,n=[5,8,11,14,18][L-1],[w,h]=[[4,3],[5,3],[5,4],[6,4],[7,4]][L-1];Object.assign(g,{w,h,s:Math.min(600/w,366/h)});
    let c,k=0;do{c=[[ri(w),ri(h)]];const v=new Set([c[0]+'']);while(c.length<n){const [x,y]=c.at(-1),op=mix(PASSO).map(([a,b])=>[x+a,y+b]).filter(p=>p[0]>=0&&p[1]>=0&&p[0]<w&&p[1]<h&&!v.has(p+''));if(!op.length)break;c.push(op[0]);v.add(op[0]+'')}}while(c.length<n&&k++<4000);
    const xs=c.map(p=>p[0]),ys=c.map(p=>p[1]),a=Math.min(...xs),b=Math.min(...ys);g.w=Math.max(...xs)-a+1;g.h=Math.max(...ys)-b+1;g.s=Math.min(600/g.w,360/g.h,124);
    g.sol=c.map(([x,y])=>[x-a,y-b]);g.casas=g.sol.map(p=>p+'');g.ox=360-g.w*g.s/2;g.oy=262-g.h*g.s/2;g.cam=[g.casas[0]];
  },
  p(g,k){const [x,y]=k.split(',').map(Number);return [g.ox+(x+.5)*g.s,g.oy+(y+.5)*g.s]},
  hint:g=>g.fim?'Que passeio gostoso!':g.preso?'Ficou uma flor para trás. Volte um pouco.':'Arraste a Una por todas as casas com flor.',
  gesto(g){
    if(g.fim)return null;let i=0;while(i<g.cam.length&&g.cam[i]===g.casas[i])i++;
    const base=i===g.cam.length?i-1:0;return g.casas.slice(base).map(k=>this.p(g,k));
  },
  entra(g,x,y){
    const a=Math.floor((x-g.ox)/g.s),b=Math.floor((y-g.oy)/g.s),k=a+','+b;if(!g.casas.includes(k))return;const [cx,cy]=this.p(g,k);if(Math.max(Math.abs(x-cx),Math.abs(y-cy))>g.s*.42)return;
    const u=g.cam.at(-1);if(k===u)return;const j=g.cam.indexOf(k);if(j>=0){if(j===g.cam.length-2||j===0){g.cam.length=j+1;g.preso=false}return}
    const [p,q]=u.split(',').map(Number);if(Math.abs(p-a)+Math.abs(q-b)!==1)return;
    g.cam.push(k);g.anda=g.time;nota(g,392*2**(Math.min(19,g.cam.length)/12),.18,.08);brilha(g,cx,cy,null,5);
    if(g.cam.length===g.casas.length){g.fim=g.time;acerto(g,cx,cy,rosa,14);return}
    const livre=PASSO.some(([dx,dy])=>{const v=(a+dx)+','+(b+dy);return g.casas.includes(v)&&!g.cam.includes(v)});if(!livre){g.preso=true;g.triste=g.time;som(g,'no')}
  },
  down(g,x,y,d){if(g.fim)return;const [ux,uy]=this.p(g,g.cam.at(-1)),[ix,iy]=this.p(g,g.cam[0]);if(dist(x,y,[ux,uy])<g.s*.7){d.leva=true;som(g,'pop')}else if(dist(x,y,[ix,iy])<g.s*.6){g.cam.length=1;g.preso=false;d.leva=true;som(g,'pop')}else{const k=g.cam.findIndex(k=>dist(x,y,this.p(g,k))<g.s*.5);if(k>=0){g.cam.length=k+1;g.preso=false;d.leva=true;som(g,'pop')}}},
  move(g,x,y,d){if(!d.leva||g.fim)return;const n=Math.max(1,Math.ceil(Math.hypot(x-d.px,y-d.py)/(g.s*.25)));for(let i=1;i<=n&&!g.fim;i++)this.entra(g,ate(d.px,x,i/n),ate(d.py,y,i/n))},
  up(){},tick(g){acaba(g,1.2)},
  draw(T,g,capa){
    const {box,dot,line}=T,t=g.time,s=g.s;fundo(T,'una','#ffffff30');
    for(const k of g.casas){const [x,y]=this.p(g,k),pis=g.cam.includes(k);box(x-s/2+3,y-s/2+9,s-6,s-6,16,'#4c8a3f66');box(x-s/2+3,y-s/2+3,s-6,s-6,16,pis?'#ffd9e6':'#f6e3b8');box(x-s/2+9,y-s/2+8,s-18,7,4,'#ffffff80')}
    const P=g.cam.map(k=>this.p(g,k));if(P.length>1){T.path(P,'#f1598c',s*.2);T.path(P,'#ffb3cf',s*.1)}
    for(const k of g.casas)if(!g.cam.includes(k)){const [x,y]=this.p(g,k),r=s*.13;for(let i=0;i<5;i++)dot(x+r*1.1*Math.cos(i*tau/5+.3),y+r*1.1*Math.sin(i*tau/5+.3),r*.8,g.preso?'#ff9c6b':'#ff8fb4');dot(x,y,r*.7,ouro)}
    const [x,y]=P.at(-1),and=t-(g.anda??-9)<.25;if(!g.hold&&!g.fim&&!capa)T.halo(x,y,s*.46,t);ator(T,g,'una',x,y+s*.36,s*.86,{yaw:-.2,corre:and?10:0});
    box(300,10,120,38,19,'#fffaf0ee');T.text(g.cam.length+' / '+g.casas.length,360,30,22);
  },
  amostra(g){g.cam=g.casas.slice(0,Math.ceil(g.casas.length*.55))}
 });

 // ================================================================ Joe
 // Enfeites sobre o rosto de frente: cada parte do look tem o seu lugar.
 const PARTES=['cabeca','olhos','pescoco','rabo'],LOOK={
  cabeca:[['cartola','#4b2b52'],['laco','#f1598c'],['coroa','#ffc23c'],['bone','#3f93e6']],
  olhos:[['oculos','#e0413f'],['oculos','#2fb58b'],['estrela','#ffc23c'],['coracao','#f1598c']],
  pescoco:[['gravata','#e0413f'],['gravata','#3f93e6'],['lenco','#2fb58b'],['lenco','#ff8b3d']],
  rabo:[['fita','#f1598c'],['fita','#8d63cf'],['fita','#2fb58b'],['fita','#ffc23c']]};
 function enfeite(T,parte,i,x,y,z=1){
   const [tipo,k]=LOOK[parte][i],{box,dot,path,ring,line,star,heart}=T;
   T.local(x,y,()=>{
     if(tipo==='cartola'){box(-30,6,60,9,4,k);box(-20,-28,40,38,6,k);box(-20,-4,40,9,0,rosa)}
     if(tipo==='laco'||tipo==='fita'){const q=tipo==='fita'?.8:1;path([[0,0],[-30*q,-17*q],[-30*q,17*q]],k);path([[0,0],[30*q,-17*q],[30*q,17*q]],k);dot(0,0,8*q,'#fff6');dot(0,0,7*q,k);dot(-20*q,-4*q,4,'#ffffff70')}
     if(tipo==='coroa'){path([[-28,12],[-30,-16],[-14,0],[0,-24],[14,0],[30,-16],[28,12]],k);box(-28,8,56,9,3,'#e59a1f');dot(0,12,4,rosa)}
     if(tipo==='bone'){dot(0,2,26,k,21);box(-28,2,56,12,5,k);box(-8,8,48,9,5,'#2b6fb8');dot(0,-18,4,creme)}
     if(tipo==='oculos'){for(const s of [-1,1]){dot(s*16,0,14,'#bfe9ffb0');ring(s*16,0,14,k,5)}line(-3,-2,3,-2,5,k)}
     if(tipo==='estrela')for(const s of [-1,1]){star(s*17,0,18,k);dot(s*17,0,7,'#4b2b52b0')}
     if(tipo==='coracao')for(const s of [-1,1]){heart(s*17,0,11,k);dot(s*17,-2,6,'#4b2b52a0')}
     if(tipo==='gravata'){path([[0,0],[-24,-14],[-24,14]],k);path([[0,0],[24,-14],[24,14]],k);box(-6,-7,12,14,4,'#ffffff90')}
     if(tipo==='lenco'){path([[-30,-10],[30,-10],[0,26]],k);box(-32,-14,64,9,4,k);for(const [a,b]of [[-10,-2],[10,-2],[0,10]])dot(a,b,3.4,creme)}
   },z);
 }
 function vestido(T,g,look,x,y,w,t=0){
   const k=w/200;
   T.pet('joe',x,y,w,0,0);if(look.rabo!=null)enfeite(T,'rabo',look.rabo,x+80*k,y-34*k,1.1*k);if(look.pescoco!=null)enfeite(T,'pescoco',look.pescoco,x,y+73*k,1.55*k);if(look.olhos!=null)enfeite(T,'olhos',look.olhos,x+2*k,y+18*k,1.95*k);if(look.cabeca!=null)enfeite(T,'cabeca',look.cabeca,x,y-84*k,1.5*k);
 }
 jogo('look54','DESFILE DO JOE','O Joe vai desfilar! Olhe a foto da revista e vista o Joe igualzinho.','arte',{
  create(g,{ri}){const L=g.level;g.total=[2,2,3,3,3][L-1];g.partes=PARTES.slice(0,[2,3,3,4,4][L-1]);g.op=[2,3,4,4,4][L-1];g.looks=[];
    while(g.looks.length<g.total){const l={};for(const p of g.partes)l[p]=ri(g.op);if(!g.looks.some(q=>JSON.stringify(q)===JSON.stringify(l)))g.looks.push(l)}
    g.n=0;g.meu={};g.viu=0;g.some=[0,0,0,4,3][L-1];g.espia=-9},
  parte:g=>g.partes.find(p=>g.meu[p]==null),
  lugar:(g,i)=>[360+(i-(g.op-1)/2)*128,412],
  hint(g){const p=this.parte(g);return g.sai?'Olha o desfile!':p==='cabeca'?'O que vai na cabeça? Olhe a foto.':p==='olhos'?'Quais óculos? Olhe a foto.':p==='pescoco'?'E no pescoço? Olhe a foto.':'Que cor é a fita da orelha?'},
  gesto(g){if(g.sai)return null;const p=this.parte(g);return p&&[this.lugar(g,g.looks[g.n][p])]},
  down(g,x,y){
    if(g.sai)return;if(x>520&&y<330){g.espia=g.time;som(g,'pop');return}
    const i=faixa(g.op).findIndex(i=>dist(x,y,this.lugar(g,i))<60),p=this.parte(g);if(i<0||!p)return;
    if(i!==g.looks[g.n][p]){g.espia=g.time;erro(g,'Esse é diferente. Olhe a foto de novo.',x,y);return}
    g.meu[p]=i;acerto(g,300,200,LOOK[p][i][1]);nota(g,523*2**(Object.keys(g.meu).length*2/12),.25);if(!this.parte(g)){g.sai=g.time;[523,659,784].forEach((f,k)=>som(g,'nota',f,.24,'triangle',.1,.1+k*.09))}
  },
  up(){},
  tick(g){if(g.sai&&g.time-g.sai>1.7){if(++g.n>=g.total){g.n=g.total-1;g.win=true;return}g.meu={};g.sai=0;g.viu=g.time}},
  draw(T,g,capa){
    const {box,dot,c,star}=T,t=g.time;fundo(T,'joe','#ffffff40');
    // Passarela com cortina e luzes.
    for(let i=0;i<9;i++)box(i*56,0,56,300,0,i%2?'#c9487a':'#d95c8b');box(0,0,504,26,0,'#8d2f5a');for(let i=0;i<9;i++)dot(28+i*56,30,11,(Math.floor(t*4)+i)%2?'#fff3b0':'#ffd35a');
    box(0,296,720,60,0,'#7b4a86');c.beginPath();c.ellipse(270,330,220,42,0,0,tau);T.fill('#a06ab0');c.beginPath();c.ellipse(270,324,206,36,0,0,tau);T.fill('#f3d9ff');
    const u=g.sai?clamp((t-g.sai-.6)/1,0,1):suave(Math.min(1,(t-g.viu)/.4)),x=g.sai?270+u*u*420:270-(1-u)*220;
    dot(x,330,80,'#5a2f6640',12);vestido(T,g,g.meu,x,218-(g.sai?Math.abs(Math.sin(t*9))*14:0),222);
    if(g.sai&&Math.floor(t*6)%3===0)for(let i=0;i<4;i++)star(80+i*120,70+i%2*50,16,'#fffbe0');
    // Foto da revista. Nos níveis altos ela vira e um toque mostra de novo.
    const ve=!g.some||t-g.viu<g.some||t-g.espia<2||g.sai||capa;
    T.local(614,176,()=>{box(-94,-136,188,282,16,'#5a2f6650');box(-94,-142,188,282,16,creme);box(-82,-130,164,226,10,ve?'#cfe8ff':'#f1a7c6');if(ve)vestido(T,g,g.looks[g.n],0,0,172);else{T.heart(0,-20,26,creme);T.text('ESPIAR',0,36,24,creme)}T.text('REVISTA',0,118,24,'#c9487a')},1,.035);
    box(0,352,720,130,0,'#ffe9f2');box(0,350,720,7,0,'#f3a6c4');
    const p=this.parte(g);if(p&&!g.sai)faixa(g.op).forEach(i=>{const [a,b]=this.lugar(g,i);box(a-55,b-45,110,100,22,'#d98aae55');box(a-55,b-50,110,100,22,'#fff');enfeite(T,p,i,a,b+(p==='pescoco'?-4:0),1.3)});
    etapas(T,g.n+(g.sai?1:0),g.total,80,64);
  },
  amostra(g){g.viu=-9;g.partes.slice(0,-1).forEach(p=>g.meu[p]=g.looks[0][p])}
 });

 // Siga o mestre: o Joe mostra a dança e a criança repete os passos.
 const PASSOS=[['esquerda',-1,0,'#3f93e6'],['cima',0,-1,'#ffc23c'],['direita',1,0,'#f1598c'],['giro',0,1,'#2fb58b']];
 jogo('danca54','DANÇA DO JOE','O Joe inventou uma dança. Olhe os passos e repita na mesma ordem.','arte',{
  create(g,{ri}){const L=g.level;g.maximo=[3,4,5,6,7][L-1];g.de=[2,2,3,3,4][L-1];g.op=L<2?3:4;g.seq=[];while(g.seq.length<g.maximo){const p=ri(g.op);if(p!==g.seq.at(-1)||ri(4)===0)g.seq.push(p)}g.tam=g.de;g.i=0;g.fase='mostra';g.ini=.9;g.passo=-1;g.vel=[.72,.66,.6,.55,.5][L-1];g.move=null},
  lugar:(g,i)=>[360+(i-(g.op-1)/2)*142,406],
  hint:g=>g.fim?'Que dançarina!':g.fase==='mostra'?'Olhe a dança do Joe.':'Agora é a sua vez! Repita os passos.',
  gesto(g){return g.fase==='vez'&&!g.fim?[this.lugar(g,g.seq[g.i])]:null},
  faz(g,p){g.move={p,t:g.time};nota(g,[392,523,659,784][p],.24,.1)},
  down(g,x,y){
    if(g.fase!=='vez'||g.fim)return;const p=faixa(g.op).findIndex(i=>dist(x,y,this.lugar(g,i))<66);if(p<0)return;
    if(p!==g.seq[g.i]){erro(g,'Quase! Olhe a dança outra vez.',x,y);g.fase='mostra';g.ini=g.time+1;g.passo=-1;g.i=0;return}
    this.faz(g,p);if(++g.i<g.tam)return;
    acerto(g,360,180,PASSOS[p][3],12);if(g.tam===g.maximo){g.fim=g.time;return}g.tam++;g.i=0;g.fase='mostra';g.ini=g.time+1.1;g.passo=-1;
  },
  up(){},
  tick(g){if(g.fase==='mostra'){const k=Math.floor((g.time-g.ini)/g.vel);if(k>=0&&k!==g.passo){g.passo=k;if(k<g.tam)this.faz(g,g.seq[k]);else{g.fase='vez';g.i=0}}}acaba(g,1.3)},
  seta(T,p,x,y,z){const {path,line,c}=T;T.local(x,y,()=>{if(p===3){c.beginPath();c.arc(0,0,20,.3,tau-.9);c.lineWidth=11;c.strokeStyle=creme;c.stroke();path([[8,-30],[32,-18],[8,-4]],creme)}else{line(-20,0,10,0,13,creme);path([[6,-22],[32,0],[6,22]],creme)}},z,p===0?Math.PI:p===1?-Math.PI/2:0)},
  draw(T,g,capa){
    const {box,dot,c}=T,t=g.time;box(0,0,720,480,0,T.grad(0,480,'#3b2b78','#8a4aa0'));
    for(let i=0;i<5;i++){c.save();c.globalAlpha=.16;const a=.3*Math.sin(t*.8+i*1.3);T.path([[80+i*140,-10],[20+i*140+a*260,340],[150+i*140+a*260,340]],[rosa,ouro,azul,verde,roxo][i]);c.restore()}
    for(let j=0;j<3;j++)for(let i=0;i<8;i++)box(i*92-10+(j%2)*12,262+j*28,86,25,6,(i+j+Math.floor(t*2))%3?'#6b4aa6':['#f1598c','#ffc23c','#3f93e6','#2fb58b'][(i+j)%4]);
    const m=g.move,u=m?clamp((t-m.t)/(g.vel*.8),0,1):1,q=Math.sin(u*Math.PI),[,dx,dy]=m?PASSOS[m.p]:[0,0,0];dot(360+dx*96*q,322,78,'#2b165060',13);
    T.local(360+dx*96*q,214+(dy<0?dy*74*q:0)+(u===1?3*Math.sin(t*4):0),()=>{T.pet('joe',0,0,210,0,Math.floor(t*5)%2);enfeite(T,'pescoco',0,0,78,1.5)},1,m?.p===3&&u<1?suave(u)*tau:dx*.16*q);
    if(m&&u<1){const k=PASSOS[m.p];box(310,24,100,84,26,k[3]);this.seta(T,m.p,360,66,1.1)}
    ator(T,g,'una',112,330,110,{yaw:.4,corre:4});ator(T,g,'aila',612,330,110,{yaw:-.4,corre:4});
    box(0,346,720,140,0,'#2c1f5ccc');for(let i=0;i<g.op;i++){const [x,y]=this.lugar(g,i),z=m?.p===i&&u<1?1.1:1,vez=g.fase==='vez';c.save();c.globalAlpha=vez||capa||m?.p===i&&u<1?1:.55;box(x-56*z,y-46*z+6,112*z,98*z,26,'#1b143a80');box(x-56*z,y-46*z,112*z,98*z,26,PASSOS[i][3]);this.seta(T,i,x,y+2,1.15*z);c.restore()}
    for(let i=0;i<g.tam;i++)dot(360+(i-(g.tam-1)/2)*26,128,8,i<(g.fase==='vez'?g.i:g.passo+1)?ouro:'#ffffff50');
  },
  amostra(g){g.fase='vez';g.time=2;g.move={p:1,t:1.72}}
 });

 // ================================================================ Kurt
 // Puxar para trás e soltar. Os pontinhos mostram por onde o disco vai.
 const MAO=[150,330],PUXA=130,G=520,FORCA=5.4;
 jogo('disco54','DISCO DO KURT','Puxe o disco para trás, mire no Kurt e solte. Ele pula para pegar!','viagem',{
  create(g,{ri}){const L=g.level;g.total=[3,4,4,5,5][L-1];g.n=0;g.ri=ri;g.disco=null;this.novo(g)},
  novo(g){const r=g.ri,L=g.level;g.kx0=[360,400,420,430,440][L-1]+r(5)*([30,42,50,52,54][L-1]);g.ky=r(2)&&L>1?250:376;g.amp=L<4?0:28+L*4;g.f=r(6);g.obst=L<3?null:{x:(MAO[0]+g.kx0)/2+20,h:90+r(3)*24+(L-3)*14};g.chega=g.time},
  kurt:(g,t=g.time)=>[g.kx0+g.amp*Math.sin(t*1.1+g.f),g.ky-34],
  voo(g,px,py,u){return [MAO[0]-px+px*FORCA*u,MAO[1]-py+py*FORCA*u+G*u*u/2]},
  // Procura um arremesso que chega no Kurt sem bater na árvore.
  mira(g){
    let bom=null;
    for(let a=.25;a<1.25;a+=.05)for(let f=40;f<=PUXA;f+=5){
      const px=Math.cos(a)*f,py=-Math.sin(a)*f;let m=99;
      for(let u=.1;u<2.2;u+=.04){const [x,y]=this.voo(g,px,py,u),[kx,ky]=this.kurt(g,g.time+u+.25);if(g.obst&&Math.abs(x-g.obst.x)<46&&y>376-g.obst.h)break;if(y>402&&py*FORCA+G*u>0||x>740)break;const d=Math.hypot(x-kx,y-ky);if(d<m)m=d;else if(m<30)break}
      if(!bom||m<bom.m)bom={m,px,py};
    }
    return bom;
  },
  hint:g=>g.fim?'O Kurt pegou todos!':g.disco?'Pega, Kurt!':g.hold?.puxa?'Mire nos pontinhos e solte!':'Puxe o disco para trás e solte para lançar.',
  gesto(g){if(g.fim||g.disco||g.time-g.chega<.5)return null;const m=this.mira(g);return [MAO.slice(),[MAO[0]-m.px,MAO[1]-m.py]]},
  puxada(x,y){let px=MAO[0]-x,py=MAO[1]-y;const d=Math.hypot(px,py),k=d>PUXA?PUXA/d:1;return [px*k,py*k]},
  down(g,x,y,d){if(!g.fim&&!g.disco&&dist(x,y,MAO)<84){d.puxa=true;som(g,'pop')}},
  up(g,x,y,d){
    if(!d.puxa)return;const [px,py]=this.puxada(x,y);if(Math.hypot(px,py)<26||px<4)return;
    g.disco={px,py,u:0,x:MAO[0]-px,y:MAO[1]-py};nota(g,300,.2,.09);som(g,'toca','voo');
  },
  cancelar(){},
  tick(g,dt){
    const q=g.disco;
    if(q&&!q.pega){
      const n=Math.max(1,Math.ceil(dt/.012));
      for(let i=0;i<n&&g.disco&&!q.pega;i++){
        q.u+=dt/n;[q.x,q.y]=this.voo(g,q.px,q.py,q.u);const k=this.kurt(g);
        if(dist(q.x,q.y,k)<56){q.pega=g.time;g.n++;acerto(g,q.x,q.y,ouro,12);som(g,'toca','latidos')}
        else if(g.obst&&Math.abs(q.x-g.obst.x)<38&&q.y>376-g.obst.h+10){erro(g,'Bateu na árvore. Mire mais alto!',q.x,q.y);g.disco=null}
        else if(q.y>402&&q.py*FORCA+G*q.u>0||q.x>760){erro(g,q.x<k[0]?'Foi perto! Puxe um pouco mais.':'Passou! Puxe um pouco menos.',Math.min(680,q.x),380);g.disco=null}
      }
    }else if(q?.pega&&g.time-q.pega>.9){g.disco=null;if(g.n===g.total){g.fim=g.time;return}this.novo(g)}
    acaba(g,.9);
  },
  prato(T,x,y,z=1){T.local(x,y,()=>{T.dot(0,4,25,'#b93250',9);T.dot(0,0,25,'#f1598c',9);T.dot(0,-2,15,'#ffb3cf',5);T.dot(-9,-4,5,'#fff8',2)},z)},
  draw(T,g,capa){
    const {box,dot,line,cloud}=T,t=g.time;fundo(T,'kurt','#ffffff1c');box(0,378,720,110,0,'#7cc45f');for(let i=0;i<22;i++)line(i*34+8,392+i%3*24,i*34+4,380+i%3*24,3,'#62ab4b');
    if(g.obst){const {x,h}=g.obst;dot(x,378,54,'#3c6e3340',10);box(x-9,378-h*.6,18,h*.6,5,'#a5673f');cloud(x,378-h*.68,46,'#4f9f52');cloud(x-4,378-h*.74,36,'#67b866')}
    const [kx,ky]=this.kurt(g),q=g.disco,pula=q&&!q.pega?suave(1-Math.min(1,Math.hypot(q.x-kx,q.y-ky)/170))*16:q?.pega?10:0;
    if(g.ky<300){box(g.kx0-g.amp-62,g.ky+4,g.amp*2+124,16,8,'#c98a52');box(g.kx0-g.amp-44,g.ky+18,12,112,4,'#a5673f');box(g.kx0+g.amp+32,g.ky+18,12,112,4,'#a5673f')}
    ator(T,g,'kurt',kx,g.ky+6-pula,104,{yaw:-.45,corre:g.amp?7:0});if(!q&&!capa)T.ring(kx,ky,50+3*Math.sin(t*5),'#fffdf0b0',4);
    ator(T,g,'lorena',66,412,172,{yaw:.7,act:g.hold?.puxa?'dj':''});
    const d=g.hold?.puxa?this.puxada(g.hold.x,g.hold.y):null;
    if(d&&Math.hypot(...d)>20){for(let i=1;i<15;i++){const [x,y]=this.voo(g,d[0],d[1],i*.085);if(y>396)break;dot(x,y,7-i*.28,i%2?creme:'#ffe27a')}line(MAO[0],MAO[1],MAO[0]-d[0],MAO[1]-d[1],6,'#ffffffa0')}
    if(q){const p=q.pega?[kx-16,ky-pula+4]:[q.x,q.y];this.prato(T,...p,1)}else if(!g.fim){const p=d?[MAO[0]-d[0],MAO[1]-d[1]]:MAO;if(!d&&!capa)T.halo(...MAO,42,t);this.prato(T,...p,1.15)}
    etapas(T,g.n,g.total);
  },
  amostra(g){g.hold={puxa:true,x:60,y:392,id:0}}
 });

 // Nadar de verdade: o Kurt vai atrás do dedo, com inércia, e leva um brinquedo de cada vez.
 const BOTE=[92,250],BOIAS=['bola','patinho','bolaTenis','graveto','discoCao','ossinho'];
 jogo('lago54','KURT NO LAGO','Os brinquedos caíram na água! Nade com o Kurt e traga um de cada vez para o bote.','viagem',{
  create(g,{ri,mix}){
    const L=g.level;g.total=[3,4,5,6,6][L-1];g.x=200;g.y=300;g.vx=g.vy=0;g.n=0;g.leva=null;g.lado=1;
    const c=mix([[330,120],[470,90],[620,130],[300,390],[450,330],[600,390],[640,250],[400,220]]);g.itens=faixa(g.total).map(i=>({id:BOIAS[i%6],x:c[i][0],y:c[i][1]}));
    g.patos=faixa([0,1,2,3,4][L-1]).map(i=>({x:330+i*92,f:i*1.7,v:.55+ri(4)*.08,a:96+i*8}));g.zonzo=0;
  },
  pato:(g,p)=>[p.x+22*Math.sin(g.time*.9+p.f),248+p.a*Math.sin(g.time*p.v+p.f)],
  meta:g=>g.leva?BOTE:g.itens.filter(i=>!i.ok).sort((a,b)=>Math.hypot(a.x-g.x,a.y-g.y)-Math.hypot(b.x-g.x,b.y-g.y)).map(i=>[i.x,i.y])[0],
  hint:g=>g.fim?'O bote está cheio!':g.leva?'Agora leve para o bote.':'Segure o dedo na água. O Kurt nada até lá.',
  gesto(g){
    if(g.fim)return null;let m=this.meta(g);if(!m)return null;
    // Com um patinho no caminho, a mão mostra a volta por fora.
    const dx=m[0]-g.x,dy=m[1]-g.y,q=Math.hypot(dx,dy)||1,p=g.patos.map(p=>this.pato(g,p)).filter(([x,y])=>{const u=((x-g.x)*dx+(y-g.y)*dy)/q,v=Math.abs((x-g.x)*dy-(y-g.y)*dx)/q;return u>-20&&u<Math.min(q,150)&&v<64})[0];
    if(p){const s=((p[0]-g.x)*dy-(p[1]-g.y)*dx)>0?1:-1;m=[clamp(g.x-dy/q*s*-110*-1+dx/q*30,120,690),clamp(g.y+dx/q*s*110+dy/q*30,80,430)]}
    return Object.assign([m],{segurar:p?260:420});
  },
  down(g,x,y,d){d.nada=true;som(g,'pop')},up(){},
  tick(g,dt){
    if(!g.fim){
      const d=g.hold;let ax=0,ay=0;if(d?.nada&&g.time>g.zonzo){const dx=d.x-g.x,dy=d.y-g.y,q=Math.hypot(dx,dy);if(q>6){const k=Math.min(1,q/60);ax=dx/q*k;ay=dy/q*k}}
      const v=205-(g.leva?30:0),f=1-Math.exp(-dt*5);g.vx+=(ax*v-g.vx)*f;g.vy+=(ay*v-g.vy)*f;g.x=clamp(g.x+g.vx*dt,110,690);g.y=clamp(g.y+g.vy*dt,70,440);if(Math.abs(g.vx)>14)g.lado=Math.sign(g.vx);
      if(!g.leva){const i=g.itens.find(i=>!i.ok&&Math.hypot(i.x-g.x,i.y-g.y)<44);if(i){i.ok=true;g.leva=i;som(g,'toca','splash');nota(g,523,.2,.09);brilha(g,i.x,i.y,'#d9f6ff',8)}}
      else if(dist(g.x,g.y,BOTE)<74){g.leva=null;g.n++;acerto(g,BOTE[0],BOTE[1]-30);nota(g,523*2**(g.n*2/12),.28);if(g.n===g.total)g.fim=g.time}
      if(g.time>g.zonzo+.6)for(const p of g.patos){const [x,y]=this.pato(g,p);if(Math.hypot(x-g.x,y-g.y)<40){const a=Math.atan2(g.y-y,g.x-x);g.vx=Math.cos(a)*240;g.vy=Math.sin(a)*240;g.zonzo=g.time+.5;erro(g,'Opa! Dê a volta nos patinhos.',g.x,g.y-50);som(g,'toca','pato');break}}
    }
    acaba(g,1);
  },
  draw(T,g,capa){
    const {box,dot,line,path,c}=T,t=g.time;box(0,0,720,480,0,T.grad(0,480,'#7fd3ef','#3f9fd0'));
    for(let i=0;i<34;i++){const x=(i*157+t*9*(1+i%3))%800-40,y=(i*89)%480;box(x,y,44+i%3*18,5,2.5,'#ffffff33')}
    c.beginPath();c.moveTo(0,0);c.lineTo(720,0);c.lineTo(720,28);for(let x=720;x>=0;x-=40)c.quadraticCurveTo(x-20,58+10*Math.sin(x),x-40,34);T.fill('#8fd06e');for(let i=0;i<9;i++)dot(i*88+20,16,26,'#6cb658',16);
    for(const [x,y]of [[250,60],[680,440],[380,452],[540,60]]){dot(x,y,26,'#3f9a63',15);dot(x+20,y+12,16,'#55b377',10);T.local(x,y-8,()=>{for(let i=0;i<5;i++)dot(9*Math.cos(i*tau/5),5*Math.sin(i*tau/5),7,'#ffc1dc',5);dot(0,0,4,ouro)})}
    // Bote com os brinquedos já salvos.
    const by=BOTE[1]+4*Math.sin(t*1.6);path([[8,by-62],[150,by-62],[178,by],[150,by+62],[8,by+62]],'#a5532f');path([[18,by-50],[144,by-50],[164,by],[144,by+50],[18,by+50]],'#e5a566');for(const y of [-24,0,24])line(24,by+y,150,by+y,3,'#c98448');
    g.itens.filter(i=>i.ok&&i!==g.leva).forEach((i,k)=>obj(T,i.id,44+k%3*40,by-22+Math.floor(k/3)*42,42));
    for(const i of g.itens)if(!i.ok){const y=i.y+4*Math.sin(t*2.4+i.x);T.ring(i.x,i.y+12,30,'#ffffff66',4);obj(T,i.id,i.x,y,56)}
    for(const p of g.patos){const [x,y]=this.pato(g,p);dot(x,y+20,34,'#2c7ba840',9);T.pet('pato',x,y,70,Math.cos(t*p.v+p.f)>0?.6:-.6,Math.floor(t*3)%2)}
    const v=Math.hypot(g.vx,g.vy),tonto=g.zonzo>t;for(let i=0;i<3;i++){const u=(t*1.4+i/3)%1;if(v>40)T.ring(g.x-g.vx*.16*u,g.y+16-g.vy*.16*u,16+u*26,'#ffffff'+['88','66','44'][i],3)}
    dot(g.x,g.y+22,44,'#2c7ba850',13);T.local(g.x,g.y-6+3*Math.sin(t*5),()=>T.pet('kurt',0,0,92,-g.lado*.7,Math.floor(t*(v>40?9:2))%2),1,tonto?.3*Math.sin(t*26):0);c.beginPath();c.ellipse(g.x,g.y+27,46,12,0,0,tau);T.fill('#6cc3e6cc');
    if(g.leva)obj(T,g.leva.id,g.x+g.lado*30,g.y+2,38);
    if(!g.fim&&!capa){const m=this.meta(g);if(m){if(g.leva)T.seta(BOTE[0],BOTE[1]-94+6*Math.sin(t*5),Math.PI/2,1.2);else if(!g.hold)T.halo(m[0],m[1],38,t)}if(g.hold?.nada)T.ring(g.hold.x,g.hold.y,20+4*Math.sin(t*9),'#ffffffb0',4)}
  },
  amostra(g){g.x=360;g.y=250;g.vx=120;g.leva=g.itens[0];g.itens[0].ok=true}
 });

 // ================================================================ Otto
 const BOLA0=[360,404],GOLX=[170,550],GOLY=[96,238];
 function bolaF(T,x,y,r,a=0){T.dot(x,y,r,'#fffdf8');T.local(x,y,()=>{T.path(faixa(5).map(i=>[r*.4*Math.cos(i*tau/5),r*.4*Math.sin(i*tau/5)]),'#3d3a55');for(let i=0;i<5;i++){const b=i*tau/5;T.line(r*.4*Math.cos(b),r*.4*Math.sin(b),r*.92*Math.cos(b),r*.92*Math.sin(b),r*.1,'#3d3a55');T.dot(r*.86*Math.cos(b+.63),r*.86*Math.sin(b+.63),r*.17,'#3d3a55')}},1,a);T.ring(x,y,r,'#c9c2d4',1.5)}
 jogo('penalti54','PÊNALTI DO OTTO','Hoje o Otto é quem chuta! Passe o dedo da bola até o gol, longe do goleiro.','afeto',{
  create(g,{ri}){const L=g.level;g.total=[3,4,5,5,6][L-1];g.n=0;g.ri=ri;g.bola=null;g.vel=[.9,1.15,1.35,1.6,1.85][L-1];g.estrela=null;this.novo(g)},
  novo(g){const c=[[212,134],[508,134],[212,206],[508,206],[360,124]];g.estrela=g.level<3?null:c[g.ri(g.level<5?4:5)];g.chega=g.time},
  goleiro:(g,t=g.time)=>360+132*Math.sin(t*g.vel),
  hint:g=>g.fim?'Gol! O Otto venceu!':g.estrela?'Chute na estrela, longe do goleiro.':'Passe o dedo da bola até o gol.',
  gesto(g){
    if(g.fim||g.bola||g.time-g.chega<.4)return null;const k=this.goleiro(g,g.time+.62);
    const a=g.estrela||[[212,150],[508,150]].sort((a,b)=>Math.abs(b[0]-k)-Math.abs(a[0]-k))[0];return Math.abs(a[0]-k)>104?[BOLA0.slice(),a]:null;
  },
  down(g,x,y,d){if(!g.fim&&!g.bola&&dist(x,y,BOLA0)<80){d.chuta=true;d.t=g.time;som(g,'pop')}},
  up(g,x,y,d){
    if(!d.chuta)return;const dx=x-BOLA0[0],dy=y-BOLA0[1];if(dy>-50)return;
    // O chute segue a direção do dedo. Curto vai rasteiro, comprido vai até onde apontou.
    const k=Math.max(1,(BOLA0[1]-226)/-dy),a=[BOLA0[0]+dx*k,Math.max(60,BOLA0[1]+dy*k)];g.bola={a,t:g.time};som(g,'toca','chute');nota(g,260,.16,.08);
  },
  cancelar(){},
  tick(g){
    const b=g.bola;
    if(b&&!b.fim&&g.time-b.t>=.55){
      const [x,y]=b.a,k=this.goleiro(g);b.fim=g.time;b.k=k;
      if(x<GOLX[0]+8||x>GOLX[1]-8||y<GOLY[0]-4){b.r='fora';erro(g,'Foi para fora. Mire dentro do gol.',x,y)}
      else if(Math.abs(x-k)<72&&y>110){b.r='pegou';erro(g,'O goleiro pegou! Espere ele sair.',x,y);som(g,'toca','latido')}
      else if(g.estrela&&dist(x,y,g.estrela)>62){b.r='gol';erro(g,'Foi gol! Agora mire na estrela.',x,y)}
      else{b.r='gol';g.n++;acerto(g,x,y,ouro,14);som(g,'toca','rede');nota(g,523*2**(g.n*2/12),.3)}
    }
    if(b?.fim&&g.time-b.fim>.95){g.bola=null;if(g.n===g.total)g.fim=g.time;else this.novo(g)}
    acaba(g,.8);
  },
  draw(T,g,capa){
    const {box,line,dot,star,c}=T,t=g.time;fundo(T,'otto','#ffffff18');box(0,262,720,220,0,'#62ba54');for(let i=0;i<3;i++)box(0,262+i*74,720,37,0,'#ffffff16');T.path([[130,262],[590,262],[680,420],[40,420]],'#ffffffb0',5,true);
    const b=g.bola,bal=b?.r==='gol'&&t-b.fim<.5?8*Math.sin((t-b.fim)*40)*(1-(t-b.fim)*2):0;
    box(GOLX[0],GOLY[0],380,GOLY[1]-GOLY[0]+22,0,'#2b5f7a40');for(let i=0;i<=19;i++)line(GOLX[0]+i*20,GOLY[0],GOLX[0]+i*20+bal*Math.sin(i),GOLY[1]+20,1.6,'#ffffff90');for(let i=0;i<=8;i++)line(GOLX[0],GOLY[0]+i*20,GOLX[1],GOLY[0]+i*20+bal*.5,1.6,'#ffffff90');
    for(const [a,y,w,h]of [[GOLX[0]-12,GOLY[0]-12,14,180],[GOLX[1]-2,GOLY[0]-12,14,180],[GOLX[0]-12,GOLY[0]-14,404,14]]){box(a,y+3,w,h,6,'#9fb2c4');box(a,y,w,h,6,'#fffdf8')}
    if(g.estrela&&!g.fim){const [x,y]=g.estrela;dot(x,y,38+2*Math.sin(t*5),'#ffe27a66');star(x,y,28+2*Math.sin(t*5),ouro,Math.sin(t*2)*.2);star(x,y,13,'#fff6cf',Math.sin(t*2)*.2)}
    const k=b?.fim?b.k:this.goleiro(g),sal=b?.r==='pegou'?clamp((t-b.fim)*5,0,1):0;
    ator(T,g,'teslinha',k,262-24*sal,118,{yaw:0,corre:6});for(const s of [-1,1])dot(k+s*44,216-24*sal-(b?10:0),12,laranja);
    ator(T,g,'otto',236+(b?36:0),440,140,{yaw:.75,corre:b&&t-b.t<.3?10:0});
    if(b){const u=b.fim?1:clamp((t-b.t)/.55,0,1),x=ate(BOLA0[0],b.a[0],u),y=ate(BOLA0[1],b.a[1],u)-Math.sin(u*Math.PI)*46;dot(x,ate(430,268,u),26*(1-u*.45),'#2b5f3040',7);if(b.r!=='pegou')bolaF(T,x,y+(b.fim?Math.min(60,(t-b.fim)*140):0),30*(1-u*.42),t*9);else bolaF(T,k,232-24*sal,18,0)}
    else if(!g.fim){dot(BOLA0[0],BOLA0[1]+28,30,'#2b5f3040',8);if(g.hold?.chuta){const h=g.hold;T.path([BOLA0,[h.x,h.y]],'#ffffff90',9)}else if(!capa){T.halo(...BOLA0,42,t);T.seta(360,338-8*Math.sin(t*5),-Math.PI/2,1.3)}bolaF(T,...BOLA0,30)}
    etapas(T,g.n,g.total);
  },
  amostra(g){g.time=.6;g.bola={a:[500,140],t:.24}}
 });

 // Não deixar a bola cair. Com mais amigos, é preciso ver para quem ela vai.
 const LINHA=300;
 jogo('embaixada54','EMBAIXADINHAS','Não deixe a bola cair! Toque no cachorrinho quando a bola chegar no círculo.','afeto',{
  create(g,{ri}){const L=g.level;g.total=[5,7,8,10,12][L-1];g.time_=[['otto'],['otto'],['otto','kurt'],['otto','kurt','aila'],['otto','kurt','aila']][L-1];g.dur=[1.55,1.35,1.35,1.3,1.16][L-1];g.jan=[.34,.3,.28,.26,.23][L-1];g.ri=ri;g.n=0;g.de=0;g.para=0;g.t0=0;g.alto=200},
  lugar:(g,i)=>360+(i-(g.time_.length-1)/2)*206,
  u:g=>(g.time-g.t0)/g.dur,
  bola(g){const u=this.u(g);return [ate(this.lugar(g,g.de),this.lugar(g,g.para),clamp(u,0,1)),u<=1?LINHA-g.alto*4*u*(1-u):LINHA+Math.min(112,(u-1)*420)]},
  hint:g=>g.fim?'Que craques!':g.time_.length>1?'Toque em quem vai receber a bola.':'Toque no Otto quando a bola chegar no círculo.',
  gesto(g){return !g.fim&&Math.abs(this.u(g)-1)*g.dur<g.jan*.5?[[this.lugar(g,g.para),LINHA+44]]:null},
  chuta(g){g.de=g.para;if(g.time_.length>1){const o=faixa(g.time_.length).filter(i=>i!==g.de||g.ri(3)===0);g.para=o[g.ri(o.length)]}g.t0=g.time;g.alto=170+g.ri(4)*16},
  down(g,x,y){
    if(g.fim||y<170)return;const i=faixa(g.time_.length).sort((a,b)=>Math.abs(x-this.lugar(g,a))-Math.abs(x-this.lugar(g,b)))[0];if(Math.abs(x-this.lugar(g,i))>112)return;
    g.pula={i,t:g.time};const falta=(this.u(g)-1)*g.dur;
    if(i===g.para&&Math.abs(falta)<=g.jan){g.n++;acerto(g,...this.bola(g),null,7);g.feliz=-9;som(g,'toca','bola');nota(g,392*2**(Math.min(14,g.n)/12),.22);if(g.n===g.total){g.fim=g.feliz=g.time;return}this.chuta(g)}
    else if(i!==g.para&&g.time_.length>1&&falta>-.5)erro(g,'A bola vai para outro amigo. Olhe o círculo.',x,y-60);
    else if(falta<0)som(g,'pop');
  },
  up(){},
  tick(g){
    if(g.fim){acaba(g,1);return}
    // Caiu: quica uma vez e volta devagar. O que já fez não se perde.
    if(this.u(g)*g.dur>g.dur+g.jan+.32){erro(g,'Caiu! Toque quando ela chegar no círculo.',this.lugar(g,g.para),380);som(g,'toca','bola');g.de=g.para;g.t0=g.time;g.alto=230}
  },
  draw(T,g,capa){
    const {box,dot,ring}=T,t=g.time;fundo(T,'otto','#ffffff18');box(0,372,720,110,0,'#5cb34e');
    const [bx,by]=this.bola(g),u=this.u(g),perto=Math.abs(u-1)*g.dur<g.jan;
    if(!g.fim){const x=this.lugar(g,g.para),q=clamp(1-u,0,1);ring(x,LINHA,40,'#ffffffb0',5);ring(x,LINHA,40+q*92,perto?'#a8ffcf':ouro,perto?9:5)}
    g.time_.forEach((id,i)=>{const x=this.lugar(g,i),p=g.pula?.i===i?t-g.pula.t:9;ator(T,g,id,x,440-(p<.3?24*Math.sin(p/.3*Math.PI):0),140,{yaw:g.time_.length>1?(bx-x)/500:-.1,corre:3});if(i===g.para&&!g.fim&&!capa)T.seta(x,462,-Math.PI/2,.9)});
    dot(bx,446,24-Math.min(14,(LINHA-by)*.05),'#2b5f3040',6);bolaF(T,bx,by,27,t*(3+g.n*.2));
    box(290,12,140,46,23,'#fffaf0ee');T.text(g.n+' / '+g.total,360,36,26);
  },
  amostra(g){g.time=1;g.t0=.3;g.n=3}
 });

 // ================================================================ Aila
 // A pista corre e a criança pula. Salto derrubado não conta, mas vem outro logo.
 const PISO=380,AILAX=190;
 jogo('corrida54','CORRIDA DA AILA','A Aila corre sozinha, e você manda pular. Toque quando o obstáculo chegar perto.','viagem',{
  create(g,{ri}){const L=g.level;g.total=[5,7,8,10,12][L-1];g.vel=[190,215,240,262,285][L-1];g.x=0;g.y=0;g.vy=0;g.n=0;g.itens=[];g.prox=620;g.ri=ri;g.k=0;g.lento=0;while(g.itens.length<6)this.criar(g)},
  criar(g){const L=g.level,r=g.ri,k=g.k++,tipo=['salto','salto','agua','tunel','duplo'][L<2?0:L<3?r(3):r(L<4?3:5)];const t=tipo==='tunel'?'salto':tipo;g.itens.push({x:g.prox,tipo:t,w:t==='agua'?96:t==='duplo'?84:34,h:t==='agua'?30:54,k});if(r(2))g.itens.push({x:g.prox,tipo:'osso',y:150,k});g.prox+=430+r(4)*46-L*14},
  obs:g=>g.itens.filter(i=>i.tipo!=='osso'&&!i.ok&&i.x-g.x>AILAX-34).sort((a,b)=>a.x-b.x)[0],
  hint:g=>g.fim?'Chegou! Medalha para a Aila!':g.lento>g.time?'Derrubou! Toque um pouco antes.':'Toque na tela para a Aila pular.',
  gesto(g){const o=this.obs(g);if(g.fim||!o||g.y>0)return null;const d=o.x-g.x-AILAX,v=this.v(g),tempo=.37;return d-tempo*v<8&&d>36?[[360,240]]:null},
  v:g=>g.vel*(g.lento>g.time?.45:1),
  down(g,x,y){if(g.fim||g.y>4)return;g.vy=640;g.y=5;g.pulou=g.time;som(g,'toca','pulo');nota(g,440,.14,.06)},
  up(){},
  tick(g,dt){
    if(g.fim){g.x+=120*dt;g.y=Math.max(0,g.y+g.vy*dt);g.vy-=1720*dt;acaba(g,1.5);return}
    g.x+=this.v(g)*dt;if(g.y>0||g.vy>0){g.y+=g.vy*dt;g.vy-=1720*dt;if(g.y<=0){g.y=0;g.vy=0;g.pousou=g.time}}
    for(const i of g.itens){
      const d=i.x-g.x-AILAX;if(i.ok)continue;
      if(i.tipo==='osso'){if(Math.abs(d)<40&&Math.abs(g.y+40-i.y)<62){i.ok=g.time;brilha(g,AILAX,PISO-i.y,ouro,7);nota(g,784,.18,.08)}continue}
      if(Math.abs(d)<i.w/2+12&&g.y<i.h-16){i.ok=g.time;i.caiu=true;g.lento=g.time+.9;g.triste=g.time;som(g,'no')}
      else if(d<-i.w/2-26){i.ok=g.time;g.n++;acerto(g,AILAX-20,PISO-110,null,8);nota(g,440*2**(Math.min(12,g.n)/12),.2);if(g.n===g.total){g.fim=g.feliz=g.time;g.som=1}}
    }
    g.itens=g.itens.filter(i=>i.x>g.x-160);while(g.itens.length<7)this.criar(g);
  },
  draw(T,g,capa){
    const {box,dot,line,path,cloud,c}=T,t=g.time;box(0,0,720,480,0,T.grad(0,380,'#ffd4ea','#fff6e6'));
    for(let i=0;i<5;i++)cloud((i*190-g.x*.12%950+1900)%950-90,58+i%2*40,28,'#ffffffe0');for(let i=0;i<8;i++){const x=(i*130-g.x*.3%1040+2080)%1040-120;dot(x,330,92,i%2?'#a9dc8f':'#b9e5a0',70)}
    for(let i=0;i<18;i++){const x=(i*48-g.x*.6%864+1728)%864-48;box(x,262,18,74,5,'#fff');path([[x,264],[x+9,250],[x+18,264]],'#fff')}box(0,284,720,9,3,'#fff');box(0,312,720,9,3,'#fff');
    box(0,334,720,150,0,'#7cc45f');box(0,PISO-8,720,70,0,'#f0bd88');box(0,PISO-8,720,7,0,'#ffe2b4');for(let i=0;i<10;i++){const x=(i*92-g.x%920+1840)%920-60;box(x,PISO+24,44,7,3,'#fff3dc')}
    for(const i of g.itens){
      const x=i.x-g.x;if(x<-120||x>820)continue;
      if(i.tipo==='osso'){if(!i.ok)T.local(x,PISO-i.y+5*Math.sin(t*4+i.k),()=>obj(T,'ossinho',0,0,46));continue}
      if(i.tipo==='agua'){dot(x,PISO+8,54,'#3f9fd0',14);dot(x,PISO+5,48,'#7fd3ef',10);continue}
      for(const k of i.tipo==='duplo'?[-26,26]:[0]){const q=i.caiu?clamp((t-i.ok)*5,0,1):0;for(const s of [-1,1]){box(x+k+s*17-5,PISO-62+s*4,10,70,4,s<0?'#b9c6da':'#fffdf8');dot(x+k+s*17,PISO-62+s*4,8,rosa)}T.local(x+k,PISO-50+q*46,()=>{for(let b=0;b<4;b++)box(-20+b*10,-5,10,10,1,b%2?creme:rosa)},1,-.2+q*.5)}
    }
    if(!g.fim){const falta=g.total-g.n;box(290,12,140,46,23,'#fffaf0ee');T.text(g.n+' / '+g.total,360,36,26)}
    else{for(const x of [430,640])box(x,150,12,230,4,'#fff');box(424,150,234,46,10,rosa);T.text('CHEGADA',541,174,26,creme)}
    const no=g.y>2,e=g.lento>t;dot(AILAX,PISO+6,42-g.y*.1,'#8a5d3240',9);T.local(AILAX,PISO-46-g.y,()=>T.pet('aila',0,0,112,-.95,no?1:Math.floor(t*(e?5:11))%2),1,no?-g.vy*.0005:e?.1*Math.sin(t*24):0);
    if(!no&&!e&&g.pousou&&t-g.pousou<.3)for(const s of [-1,1])dot(AILAX+s*40*(t-g.pousou)*4,PISO+2,9,'#fff3dca0');
    const o=this.obs(g);if(o&&!capa&&!g.fim&&!no){const d=o.x-g.x-AILAX;if(d<this.v(g)*.5&&d>40)T.text('PULA!',AILAX+10,PISO-160,38,rosa)}
  },
  amostra(g){g.itens=[{x:AILAX+10,tipo:'salto',w:34,h:54,k:0},{x:470,tipo:'salto',w:34,h:54,k:1},{x:470,tipo:'osso',y:150,k:1}];g.y=92;g.n=2}
 });

 // Costurar entre as bandeiras, uma de cada lado.
 jogo('slalom54','SLALOM DA AILA','Leve a Aila no ziguezague. Passe no meio de cada par de bandeiras.','viagem',{
  create(g,{ri}){const L=g.level;g.total=[6,8,10,12,14][L-1];g.vel=[120,140,158,176,194][L-1];g.larg=[150,138,126,116,108][L-1];g.x=360;g.alvo=360;g.y=0;g.n=0;g.ri=ri;g.portas=[];g.prox=250;g.lado=1;g.rastro=[];while(g.portas.length<7)this.criar(g)},
  criar(g){const r=g.ri;g.lado*=r(5)?-1:1;g.portas.push({x:360+g.lado*(g.larg/2+30+r(4)*24),y:g.prox});g.prox+=158+r(3)*12},
  tela:(g,y)=>372-(y-g.y),
  prox_:g=>g.portas.find(p=>!p.foi),
  hint:g=>g.fim?'A Aila ganhou a medalha!':'Arraste o dedo para levar a Aila entre as bandeiras.',
  gesto(g){if(g.fim)return null;const p=this.prox_(g);return Object.assign([[p.x,372]],{segurar:220})},
  down(g,x,y,d){d.leva=true;g.alvo=clamp(x,110,610);som(g,'pop')},move(g,x,y,d){if(d.leva)g.alvo=clamp(x,110,610)},up(){},
  tick(g,dt){
    if(g.fim){g.y+=70*dt;acaba(g,1.3);return}
    const a=g.x;g.x+=(g.alvo-g.x)*(1-Math.exp(-dt*7));g.incl=((g.x-a)/Math.max(dt,.001))*.0011;g.y+=g.vel*dt*(g.hold?.leva?1:.5);g.rastro.push([g.x,g.y]);if(g.rastro.length>70)g.rastro.shift();
    const p=this.prox_(g);if(p&&g.y>=p.y){p.foi=g.time;p.ok=Math.abs(g.x-p.x)<g.larg/2+6;if(p.ok){g.n++;acerto(g,p.x,372,null,8);nota(g,440*2**(Math.min(14,g.n)/12),.2);if(g.n===g.total)g.fim=g.feliz=g.time}else erro(g,'Passou por fora. Vá para o meio das bandeiras.',p.x,330)}
    g.portas=g.portas.filter(p=>p.y>g.y-170);while(g.portas.length<7)this.criar(g);
  },
  draw(T,g,capa){
    const {box,dot,line,path}=T,t=g.time;box(0,0,720,480,0,'#8fd877');const o=g.y%60;for(let j=-1;j<9;j++)box(0,j*60+o,720,30,0,'#9be082');box(84,-10,552,500,0,'#f3cf97');for(let i=0;i<40;i++)dot(100+i*149%520,(i*83+g.y)%500-10,2.5+i%3,'#e0b377');for(const x of [78,630]){for(let j=-1;j<9;j++)box(x,j*60+o,12,32,3,j%2?rosa:creme)}
    for(let i=0;i<5;i++){const y=(i*130+g.y)%620-60;obj(T,i%2?'flor':'arvore',i%2?40:682,y,i%2?44:88)}
    g.rastro.forEach(([x,y],i)=>{if(i%5===0)dot(x+(i%2?8:-8),this.tela(g,y)+30,5,'#c9935580')});
    for(const p of g.portas){const y=this.tela(g,p.y);if(y<-60||y>520)continue;const k=p.foi?p.ok?verde:'#b9a9a0':azul,w=g.larg/2;if(!p.foi){line(p.x-w,y+6,p.x+w,y+6,6,'#ffffff80')}for(const s of [-1,1]){const x=p.x+s*w;dot(x,y+8,12,'#8a5d3250',5);line(x,y+6,x,y-58,7,creme);path([[x,y-58],[x-s*34,y-47+3*Math.sin(t*6)],[x,y-34]],k)}}
    const p=this.prox_(g);if(p&&!capa&&!g.fim){const y=this.tela(g,p.y);if(y>-20)T.seta(p.x,y-30+5*Math.sin(t*6),Math.PI/2,1.1,verde)}
    dot(g.x,404,42,'#8a5d3240',10);T.local(g.x,368-Math.abs(Math.sin(t*11))*5,()=>T.pet('aila',0,0,108,Math.PI+clamp(g.incl||0,-.5,.5),Math.floor(t*10)%2),1,clamp(g.incl||0,-.3,.3));
    box(290,12,140,46,23,'#fffaf0ee');T.text(g.n+' / '+g.total,360,36,26);
  },
  amostra(g){for(let i=0;i<34;i++){const p=this.prox_(g);g.alvo=p.x;g.hold={leva:true};N.tick(g,.05)}g.hold=null;g.fx=[]}
 });

 // ================================================================ Teslinha
 jogo('setas54','MAPA DE SETAS','O mapa do Teslinha tem setas. Conte as casas e toque onde o tesouro está enterrado.','letras',{
  create(g,{ri}){const L=g.level;g.total=[3,3,4,4,4][L-1];[g.w,g.h]=[[5,3],[6,3],[6,4],[7,4],[7,4]][L-1];g.s=Math.min(500/g.w,328/g.h);g.ox=442-g.w*g.s/2;g.oy=262-g.h*g.s/2;g.ri=ri;g.n=0;g.pos=[0,1];g.buracos=[];this.novo(g)},
  novo(g){
    const r=g.ri,L=g.level,n=[1,2,2,3,4][L-1];let k=0;
    do{let [x,y]=g.pos,ult=-1;g.rota=[];const v=new Set([x+','+y]);g.casas=[[x,y]];
      for(let i=0;i<n;i++){const d=r(4);if(d===ult||(d+2)%4===ult)break;const q=1+r(L<3?3:4);let bom=true;for(let j=1;j<=q;j++){const a=x+PASSO[d][0]*j,b=y+PASSO[d][1]*j;if(a<0||b<0||a>=g.w||b>=g.h||v.has(a+','+b)){bom=false;break}}if(!bom)break;for(let j=0;j<q;j++){x+=PASSO[d][0];y+=PASSO[d][1];v.add(x+','+y);g.casas.push([x,y])}g.rota.push([d,q]);ult=d}
      g.alvo=[x,y];
    }while((g.rota.length<n||g.buracos.includes(g.alvo+''))&&k++<5000);
    g.fase='conta';g.chega=g.time;
  },
  p:(g,[x,y])=>[g.ox+(x+.5)*g.s,g.oy+(y+.5)*g.s],
  hint(g){if(g.fase!=='conta')return 'Vamos cavar!';const [d,q]=g.rota[0];return g.rota.length===1?'Conte '+q+(q===1?' casa':' casas')+' na direção da seta e toque lá.':'Siga uma seta de cada vez e toque no fim.'},
  gesto(g){return g.fase==='conta'&&g.time-g.chega>.3?[this.p(g,g.alvo)]:null},
  down(g,x,y){
    if(g.fase!=='conta')return;const a=Math.floor((x-g.ox)/g.s),b=Math.floor((y-g.oy)/g.s);if(a<0||b<0||a>=g.w||b>=g.h)return;
    if(a===g.alvo[0]&&b===g.alvo[1]){g.fase='anda';g.t0=g.time;som(g,'pop');return}
    g.errou={c:[a,b],t:g.time};erro(g,'Ainda não. Conte as casas a partir do Teslinha.',x,y);
  },
  up(){},
  tick(g){
    if(g.fase==='anda'){const k=(g.time-g.t0)/.2;if(Math.floor(k)!==g.pk){g.pk=Math.floor(k);if(g.pk<g.casas.length&&g.pk>0)nota(g,392*2**(g.pk/12),.12,.07)}if(k>=g.casas.length){g.fase='cava';g.t0=g.time;som(g,'toca','areia')}}
    else if(g.fase==='cava'&&g.time-g.t0>.55){g.fase='abre';g.t0=g.time;g.n++;g.buracos.push(g.alvo+'');const [x,y]=this.p(g,g.alvo);acerto(g,x,y,ouro,14);som(g,'toca','tesouro')}
    else if(g.fase==='abre'&&g.time-g.t0>1){if(g.n===g.total){g.win=true;return}g.pos=g.alvo;this.novo(g)}
  },
  draw(T,g,capa){
    const {box,dot,line,path}=T,t=g.time,s=g.s;fundo(T,'teslinha','#ffffff26');
    box(g.ox-16,g.oy-10,g.w*s+32,g.h*s+30,20,'#b57a4870');box(g.ox-16,g.oy-16,g.w*s+32,g.h*s+30,20,'#e9c483');
    for(let y=0;y<g.h;y++)for(let x=0;x<g.w;x++){const [a,b]=this.p(g,[x,y]);box(a-s/2+2,b-s/2+2,s-4,s-4,10,(x+y)%2?'#fbe6b4':'#f6dba0');if(g.buracos.includes(x+','+y)){dot(a,b+s*.1,s*.32,'#c99a5a',s*.2);dot(a,b+s*.12,s*.25,'#a5723c',s*.14)}else if((x*5+y*3)%7===0)T.star(a+s*.26,b+s*.26,s*.08,'#ff9b8c',.3)}
    // Faixa do mapa com as setas da vez.
    const H=92*g.rota.length+44;box(14,60,150,H,18,'#a5673f50');box(14,54,150,H,18,'#fff3d6');box(14,54,150,34,18,'#d9822b');T.text('MAPA',89,72,22,creme);
    g.rota.forEach(([d,q],i)=>{const y=134+i*92;box(26,y-38,126,78,16,'#fbe0a8');T.seta(64,y,d*Math.PI/2,1.25,['#3f93e6','#f1598c','#2fb58b','#8d63cf'][d]);T.text(q,122,y+3,46)});
    const e=g.errou&&t-g.errou.t<1.4;if(e){const [x,y]=this.p(g,g.errou.c);T.local(x,y,()=>{line(-16,-16,16,16,9,rosa);line(16,-16,-16,16,9,rosa)},1-Math.max(0,t-g.errou.t-1)*2);
      // Depois de um engano, os números aparecem no caminho certo da primeira seta.
      let k=0;const [d,q]=g.rota[0];for(let j=1;j<=q;j++){const [x,y]=this.p(g,g.casas[j]);if(t-g.errou.t>j*.14){dot(x,y,s*.24,'#3f93e6');T.text(j,x,y+2,s*.3,creme)}}}
    let p=this.p(g,g.pos);if(g.fase==='anda'){const k=(t-g.t0)/.2,i=Math.min(g.casas.length-1,Math.floor(k)),a=this.p(g,g.casas[i]),b=this.p(g,g.casas[Math.min(g.casas.length-1,i+1)]),u=k-Math.floor(k);p=[ate(a[0],b[0],u),ate(a[1],b[1],u)-Math.abs(Math.sin(k*Math.PI))*8]}else if(g.fase!=='conta')p=this.p(g,g.alvo);
    if(g.fase==='abre')obj(T,'bauTesouro',p[0],p[1]-s*.42,s*.8);if(g.fase==='cava')for(let i=0;i<5;i++)dot(p[0]+Math.cos(i*2+t*20)*s*.4,p[1]-Math.abs(Math.sin(t*18+i))*s*.5,6,'#d9a860');
    if(g.fase==='conta'&&!capa)T.ring(p[0],p[1]+4,s*.44,'#ffffffc0',4);ator(T,g,'teslinha',p[0]-(g.fase==='abre'?s*.32:0),p[1]+s*.34,s*.84,{yaw:.3,corre:g.fase==='anda'||g.fase==='cava'?10:0});
    etapas(T,g.n,g.total,442,34);
  }
 });

 // ================================================================ Professora
 // Letras de traço: cada risco é uma linha de pontos na caixa 0..1. A ordem é a da escola.
 const arcoL=(cx,cy,rx,ry,a,b,n=14)=>faixa(n+1).map(i=>{const q=(a+(b-a)*i/n)*Math.PI/180;return [cx+rx*Math.cos(q),cy+ry*Math.sin(q)]});
 const LETRAS={
  I:[[[.5,0],[.5,1]]],L:[[[.22,0],[.22,1],[.8,1]]],T:[[[.5,0],[.5,1]],[[.12,0],[.88,0]]],O:[arcoL(.5,.5,.42,.5,-90,-450,26)],
  U:[[[.15,0],[.15,.6],...arcoL(.5,.62,.35,.38,180,0,12),[.85,0]]],A:[[[.5,0],[.1,1]],[[.5,0],[.9,1]],[[.25,.65],[.75,.65]]],
  E:[[[.2,0],[.2,1]],[[.2,0],[.82,0]],[[.2,.5],[.72,.5]],[[.2,1],[.82,1]]],N:[[[.15,1],[.15,0]],[[.15,0],[.85,1],[.85,0]]],
  M:[[[.08,1],[.08,0]],[[.08,0],[.5,.65],[.92,0]],[[.92,0],[.92,1]]],P:[[[.2,0],[.2,1]],[[.2,0],[.5,0],...arcoL(.52,.27,.32,.27,-90,90,10),[.2,.54]]],
  R:[[[.2,0],[.2,1]],[[.2,0],[.5,0],...arcoL(.52,.27,.32,.27,-90,90,10),[.2,.54]],[[.46,.54],[.86,1]]],C:[arcoL(.54,.5,.42,.5,-48,-312,20)],
  S:[[...arcoL(.5,.25,.33,.25,-35,-270,12),...arcoL(.5,.75,.33,.25,-90,145,12)]]};
 const PALAVRAS=['OI','LUA','SAPO','LORENA','CASTELO'],CX=[228,92,264,266];
 jogo('tracos54','LETRAS DE GIZ','A Professora vai ensinar a escrever. Passe o giz por cima da letra, seguindo a bolinha.','letras',{
  create(g){g.pal=PALAVRAS[g.level-1];g.k=0;g.risco=0;g.q=0;g.feitas=[];g.tol=[52,48,44,41,38][g.level-1]},
  // Pontos do risco da vez, de 12 em 12, no espaço do tabuleiro.
  pts(g,r=g.risco){const c=LETRAS[g.pal[g.k]][r],out=[];const P=c.map(([x,y])=>[CX[0]+x*CX[2],CX[1]+20+y*(CX[3]-30)]),L=comprimento(P),n=Math.max(2,Math.round(L/12));for(let i=0;i<=n;i++)out.push(ponto(P,L*i/n).slice(0,2));return out},
  hint:g=>g.fim?'Você escreveu '+g.pal+'!':g.solta?'Muito bem!':'Passe o giz na letra '+g.pal[g.k]+'.',
  gesto(g){if(g.fim||g.solta)return null;const p=this.pts(g);return p.slice(Math.max(0,g.q-1)).filter((_,i,a)=>i%3===0||i===a.length-1)},
  risca(g,x,y){
    if(g.solta||g.fim)return;let p=this.pts(g),andou=false;
    while(g.q<p.length&&dist(x,y,p[g.q])<g.tol){g.q++;andou=true}
    if(andou&&g.q%5===0)som(g,'toca','giz');
    if(g.q<p.length)return;
    const u=p.at(-1);nota(g,523*2**(g.risco*2/12),.18,.08);brilha(g,...u,null,6);g.q=0;
    if(++g.risco<LETRAS[g.pal[g.k]].length){g.hold&&(g.hold.risca=false);return}
    g.solta=g.time;acerto(g,360,220,null,14);som(g,'nota',784,.3,'triangle',.1,.08);
  },
  down(g,x,y,d){if(g.solta||g.fim)return;const p=this.pts(g);if(dist(x,y,p[Math.min(g.q,p.length-1)])<g.tol+26){d.risca=true;this.risca(g,x,y)}else if(x>CX[0]-40&&x<CX[0]+CX[2]+40)erro(g,'Comece na bolinha amarela.',x,y)},
  move(g,x,y,d){if(!d.risca)return;const n=Math.max(1,Math.ceil(Math.hypot(x-d.px,y-d.py)/12));for(let i=1;i<=n&&d.risca;i++)this.risca(g,ate(d.px,x,i/n),ate(d.py,y,i/n))},
  up(){},
  tick(g){if(g.solta&&g.time-g.solta>.8){g.solta=0;g.risco=0;g.q=0;if(++g.k>=g.pal.length){g.k=g.pal.length-1;g.fim=g.feliz=g.time;g.pronta=1}}acaba(g,1.3)},
  draw(T,g,capa){
    const {box,dot,c,path}=T,t=g.time;fundo(T,'professora','#ffffff30');
    box(176,62,370,322,18,'#8a5a32');box(176,56,370,322,18,'#c98a52');box(190,70,342,294,10,'#2f7d64');for(let i=0;i<5;i++)box(200+i*66,90+i*50,52,2,1,'#ffffff18');box(196,372,330,14,5,'#a5673f');for(const [x,k]of [[240,creme],[290,'#ffd35a'],[340,'#ffb3cf']])box(x,366,34,9,4,k);
    const L=LETRAS[g.pal[g.k]],r0=g.risco,inteira=g.solta||g.fim||g.pronta;
    L.forEach((_,r)=>{const p=this.pts(g,r),feito=inteira||r<r0;path(p,'#ffffff2e',44);if(!feito)path(p.filter((_,i)=>i%2===0),'#ffffff66',3);if(feito)path(p,'#fffdf0',20)});
    if(!inteira){
      const p=this.pts(g);if(g.q>1)path(p.slice(0,g.q),'#fffdf0',20);const q=p[Math.min(g.q,p.length-1)],s=p[Math.min(g.q+4,p.length-1)];
      if(!capa){dot(...q,19+2*Math.sin(t*6),ouro);dot(...q,8,'#fffdf0');if(dist(...q,s)>10)T.seta(ate(q[0],s[0],1.1),ate(q[1],s[1],1.1),Math.atan2(s[1]-q[1],s[0]-q[0]),.7,'#d9822b')}
    }
    if(g.hold?.risca)T.local(g.hold.x+14,g.hold.y-16,()=>{box(-7,-26,14,46,5,'#fffdf8');box(-7,-26,14,24,5,'#ffb3cf')},1,.6);
    ator(T,g,'professora',86,456,204,{yaw:.5,act:'speak'});
    const n=g.pal.length,w=Math.min(62,500/n);[...g.pal].forEach((l,i)=>{const x=400+(i-(n-1)/2)*w,ok=i<g.k||i===g.k&&inteira;box(x-w/2+3,404,w-6,58,12,ok?'#d5f7e4':i===g.k?'#fff3b8':creme);T.text(l,x,436,36,ok?'#1f8a66':i===g.k?ink:'#c9b6bf')});
  },
  amostra(g){g.q=Math.floor(this.pts(g).length*.6)}
 });

 // ================================================================ Fazendeira
 // Os bichos fogem do dedo devagarinho. É o dedo que leva o rebanho para dentro.
 const CURRAL=[548,150,172,210],ENTRA=[556,255];
 jogo('pastor54','HORA DO CELEIRO','Está na hora de dormir! Chegue perto dos bichinhos para eles andarem até o cercado.','afeto',{
  create(g,{ri}){const L=g.level,n=[3,4,5,6,7][L-1],tipos=['galinha','coelho','pato'];g.bichos=faixa(n).map(i=>({id:tipos[i%(L<2?1:L<4?2:3)],x:110+ri(330),y:120+ri(270),vx:0,vy:0,f:ri(60)/10,dir:1}));g.total=n;g.n=0;
    g.feno=faixa(L<3?0:L-2).map(i=>[[300,180],[380,350],[240,330]][i])},
  hint:g=>g.fim?'Boa noite, bichinhos!':'Chegue o dedo por trás do bichinho. Ele anda para a frente.',
  // Uma posição atrás do bicho mais perto da entrada, contornando o feno.
  gesto(g){
    if(g.fim)return null;const b=g.bichos.filter(b=>!b.ok).sort((a,c)=>dist(a.x,a.y,ENTRA)-dist(c.x,c.y,ENTRA))[0];if(!b)return null;
    let m=b.x>500&&Math.abs(b.y-255)<78?[680,255]:b.x>488?[440,255]:ENTRA;const f=g.feno.find(([x,y])=>x>b.x-20&&Math.abs(y-b.y)<58&&x-b.x<130);if(f&&b.x<f[0]+40)m=[f[0],f[1]+(b.y>=f[1]?110:-110)];
    const a=Math.atan2(m[1]-b.y,m[0]-b.x);return Object.assign([[clamp(b.x-Math.cos(a)*58,8,712),clamp(b.y-Math.sin(a)*58,8,472)]],{segurar:330});
  },
  down(g,x,y,d){d.toca=true;som(g,'pop')},up(){},
  tick(g,dt){
    const h=g.hold;
    for(const b of g.bichos){
      if(b.ok){b.vx+=((b.cx-b.x)*2-b.vx)*dt*3;b.vy+=((b.cy-b.y)*2-b.vy)*dt*3;b.x+=b.vx*dt;b.y+=b.vy*dt;continue}
      let ax=12*Math.sin(g.time*.7+b.f),ay=12*Math.cos(g.time*.9+b.f*2);
      if(h?.toca){const dx=b.x-h.x,dy=b.y-h.y,q=Math.hypot(dx,dy);if(q<128){const k=300*(1-q/128)+90;ax+=dx/(q||1)*k;ay+=dy/(q||1)*k}}
      for(const o of g.bichos)if(o!==b&&!o.ok){const dx=b.x-o.x,dy=b.y-o.y,q=Math.hypot(dx,dy);if(q<46&&q>0){ax+=dx/q*60;ay+=dy/q*60}}
      for(const [x,y]of g.feno){const dx=b.x-x,dy=b.y-y,q=Math.hypot(dx,dy);if(q<62){b.x=x+dx/(q||1)*62;b.y=y+dy/(q||1)*62}}
      const f=1-Math.exp(-dt*4);b.vx+=(ax*.72-b.vx)*f;b.vy+=(ay*.72-b.vy)*f;b.x+=b.vx*dt;b.y+=b.vy*dt;if(Math.abs(b.vx)>8)b.dir=Math.sign(b.vx);
      b.y=clamp(b.y,86,430);b.x=Math.max(42,b.x);
      // Cerca do curral: só se passa pela porteira.
      if(b.x>520&&(b.y<184||b.y>326))b.x=520;
      if(b.x>578){b.ok=g.time;const k=g.n++;b.cx=600+k%3*44;b.cy=200+Math.floor(k/3)*52;acerto(g,b.x,b.y-20);som(g,'toca',b.id);nota(g,523*2**(g.n*2/12),.22);if(g.n===g.total)g.fim=g.time}
    }
    acaba(g,1.3);
  },
  draw(T,g,capa){
    const {box,dot,line,path}=T,t=g.time;box(0,0,720,480,0,'#a9dc86');for(let i=0;i<70;i++)dot(i*131%720,(i*79)%480,13+i%3*6,i%2?'#9dd279':'#b6e595',8);box(0,0,720,62,0,T.grad(0,62,'#ffc58f','#ffe9c2'));dot(120,40,26,'#fff1a6');for(let i=0;i<11;i++)dot(i*72+20,66,48,i%2?'#8ec86c':'#9bd277',20);
    // Celeiro e cercado, com a porteira aberta.
    path([[540,60],[634,6],[728,60],[728,140],[540,140]],'#c8433f');path([[530,64],[634,0],[738,64],[728,70],[634,14],[540,70]],'#fff3dc');box(596,70,76,70,6,'#5a2a2a');for(let i=0;i<5;i++)box(545+i*40,74,2.5,66,0,'#a93430');
    box(CURRAL[0],CURRAL[1],200,CURRAL[3],10,'#e9c483');for(let i=0;i<16;i++)dot(560+i*37%160,164+i*53%190,7,'#d9a860',3);
    for(const [a,b,c,d]of [[548,140,548,188],[548,322,548,364],[548,140,720,140],[548,364,720,364]]){line(a,b+8,c,d+8,9,'#8a5a32');line(a,b,c,d,9,'#fff3dc')}for(const y of [188,322]){box(540,y-26,16,44,5,'#fff3dc');dot(548,y-28,8,rosa)}
    if(!capa&&!g.fim)T.seta(512,255,0,1.5+.1*Math.sin(t*5));
    for(const [x,y]of g.feno)obj(T,'feno',x,y-10,98);
    ator(T,g,'fazendeira',76,478,170,{yaw:.5});
    for(const b of g.bichos.slice().sort((a,c)=>a.y-c.y)){const v=Math.hypot(b.vx,b.vy);dot(b.x,b.y+22,24,'#4b7a3340',7);T.pet(b.id,b.x,b.y-(v>25?Math.abs(Math.sin(t*12+b.f))*7:0),66,-b.dir*.7,Math.floor(t*(v>25?9:2)+b.f)%2);if(b.ok&&t-b.ok>.9)T.text('z',b.x+18+4*Math.sin(t*2+b.f),b.y-34-(t*12+b.f*9)%18,16,'#8a5a8c')}
    if(g.hold?.toca){T.ring(g.hold.x,g.hold.y,30+6*Math.sin(t*10),'#ffffffd0',6);T.ring(g.hold.x,g.hold.y,70,'#ffffff55',4)}
    etapas(T,g.n,g.total,360,30);
  },
  amostra(g){g.bichos.forEach((b,i)=>{if(i<g.total-2){b.ok=1;b.x=b.cx=600+i%3*44;b.y=b.cy=200+Math.floor(i/3)*52;g.n++}})}
 });

 const VOZ=[['galinha','galinha','CÓ CÓ CÓ!'],['vaca','vaca','MUUU!'],['pato','pato','QUÁ QUÁ!'],['una','latidos','AU AU!'],['gato','miado','MIAU!'],['unicornio','relincho','RIIINCH!'],['coruja','passaro','PIU PIU!']];
 jogo('vozes54','VOZES DO CELEIRO','Um bichinho se escondeu no celeiro. Escute a voz dele e toque em quem falou.','letras',{
  create(g,{ri,mix}){const L=g.level;g.total=[3,4,4,5,5][L-1];g.op=[3,4,5,6,6][L-1];g.quer=L<3?1:L<5?2:3;const l=faixa(6);g.rod=[];let u=null;while(g.rod.length<g.total){const s=mix(l).slice(0,g.op),q=mix(s).slice(0,g.quer);if(q[0]!==u){g.rod.push({s,q});u=q[0]}}g.n=0;g.i=0;g.fase='fala';g.t0=.7;g.pk=-1},
  lugar:(g,i)=>{const n=g.op,p=Math.min(132,660/n);return [360+(i-(n-1)/2)*p,392]},
  hint:g=>g.fase==='fala'?'Escute...':g.quer>1?'Quem falou primeiro? Toque na ordem.':'Quem falou? Toque no bichinho.',
  gesto(g){const r=g.rod[g.n];return g.fase==='vez'?[this.lugar(g,r.s.indexOf(r.q[g.i]))]:null},
  down(g,x,y){
    if(g.fase!=='vez')return;const r=g.rod[g.n];
    if(y<300&&Math.abs(x-360)<150){g.fase='fala';g.t0=g.time+.1;g.pk=-1;return}
    const i=faixa(g.op).findIndex(i=>dist(x,y,this.lugar(g,i))<66);if(i<0)return;
    if(r.s[i]!==r.q[g.i]){som(g,'toca',VOZ[r.s[i]][1]);erro(g,'Essa é outra voz. Escute de novo!',x,y);g.fase='fala';g.t0=g.time+1.3;g.pk=-1;g.i=0;return}
    nota(g,523*2**(g.i*4/12),.22);g.ok={i,t:g.time};if(++g.i<g.quer){som(g,'pop');return}
    acerto(g,360,180,null,14);som(g,'toca',VOZ[r.q.at(-1)][1]);g.fase='abre';g.t0=g.time;
  },
  up(){},
  tick(g){
    const r=g.rod[g.n];
    if(g.fase==='fala'){const k=Math.floor((g.time-g.t0)/1.15);if(k>=0&&k!==g.pk){g.pk=k;if(k<g.quer)som(g,'toca',VOZ[r.q[k]][1]);else{g.fase='vez';g.i=0}}}
    else if(g.fase==='abre'&&g.time-g.t0>1.3){if(++g.n>=g.total){g.n=g.total-1;g.win=true;return}g.fase='fala';g.t0=g.time+.4;g.pk=-1;g.i=0}
  },
  draw(T,g,capa){
    const {box,dot,c,ring}=T,t=g.time,r=g.rod[g.n];fundo(T,'fazendeira','#ffffff26');const abre=g.fase==='abre'?suave((t-g.t0)/.35):0;
    box(244,126,232,196,10,'#4a2420');if(abre)r.q.forEach((q,i)=>T.pet(VOZ[q][0],360+(i-(g.quer-1)/2)*72,246-Math.abs(Math.sin(t*8))*12,g.quer>1?96:136,0,Math.floor(t*6)%2));
    else for(const s of [-1,1]){dot(360+s*18,206,8,'#fff6cf');dot(360+s*18,207,4,ink)}
    for(const s of [-1,1]){const w=116*(1-abre*.82),x=s<0?244:476-w;box(x,126,w,196,4,'#c8433f');if(w>50){box(x+8,134,w-16,180,3,'#a93430');T.line(x+10,138,x+w-10,310,8,'#fff3dc');T.line(x+w-10,138,x+10,310,8,'#fff3dc')}}
    const fala=g.fase==='fala'&&g.pk>=0&&g.pk<g.quer,u=(t-g.t0)%1.15;
    if(fala){for(let i=0;i<3;i++)ring(360,214,60+((u*1.6+i/3)%1)*90,'#fff3b0'+['cc','88','55'][i],7);
      // A voz também aparece escrita, para jogar com o som baixo.
      const q=VOZ[r.q[g.pk]];box(250,46,220,60,28,creme);T.path([[340,100],[372,100],[356,126]],creme);T.text(q[2],360,78,34,'#b93a36')}
    else if(g.fase==='vez'){dot(360,214,46,creme);dot(360,214,38,ouro);T.path([[344,204],[354,204],[368,190],[368,238],[354,224],[344,224]],creme);ring(360,214,46+3*Math.sin(t*5),'#ffffff90',4);T.text('DE NOVO',360,282,20,creme);if(g.quer>1)for(let i=0;i<g.quer;i++)dot(360+(i-(g.quer-1)/2)*26,112,9,i<g.i?ouro:'#ffffffb0')}
    ator(T,g,'fazendeira',92,330,184,{yaw:.5,act:fala?'speak':''});
    box(0,336,720,150,0,'#f6dba0');box(0,332,720,9,0,'#c98a52');
    r.s.forEach((q,i)=>{const [x,y]=this.lugar(g,i),ok=g.fase!=='fala'&&r.q.slice(0,g.fase==='abre'?9:g.i).includes(q);box(x-57,y-50,114,110,24,'#a5673f45');box(x-57,y-55,114,110,24,ok?'#d5f7e4':creme);T.pet(VOZ[q][0],x,y-2+(g.fase==='vez'?2*Math.sin(t*3+i):0),92,.1,Math.floor(t*2+i)%2);if(ok)certo(T,x+40,y-40)});
    etapas(T,g.n+(g.fase==='abre'?1:0),g.total,620,30);
  },
  amostra(g){g.fase='vez'}
 });

 // ================================================================ Guia do bosque
 // Trilhas embaralhadas: o dedo segue as pegadas certas até a toca.
 const MORA=[['coelho','#f1798f'],['raposa','#ff8b3d'],['una','#8d63cf'],['pato','#3f93e6'],['galinha','#2f9d73']];
 jogo('pegadas54','PEGADAS NO BOSQUE','De quem são estas pegadas? Siga a trilha com o dedo e leve cada bichinho até a casa dele.','obra',{
  create(g,{ri,mix}){
    const L=g.level,n=g.total=[2,3,3,4,5][L-1];g.n=0;g.q=0;
    let fim;do fim=mix(faixa(n));while(fim.every((f,i)=>f===i));
    const Y=i=>112+(i+.5)*(330/n);
    g.trilhas=faixa(n).map(i=>{
      const a=[112,Y(i)],b=[612,Y(fim[i])],k=[[250,Y((i+1+ri(n-1))%n)],[400,Y((fim[i]+ri(n))%n)]].map(p=>[p[0]+ri(30)-15,clamp(p[1]+ri(50)-25,110,440)]);
      // Curva suave que passa pelos quatro pontos.
      const P=[a,a,...k,b,b],out=[];for(let s=0;s<3;s++)for(let j=0;j<16;j++){const u=j/16,[p0,p1,p2,p3]=P.slice(s,s+4);out.push([0,1].map(d=>.5*(2*p1[d]+(p2[d]-p0[d])*u+(2*p0[d]-5*p1[d]+4*p2[d]-p3[d])*u*u+(3*p1[d]-p0[d]-3*p2[d]+p3[d])*u**3)))}out.push(b);
      const t=comprimento(out),m=Math.round(t/14);return faixa(m+1).map(j=>ponto(out,t*j/m));
    });
  },
  hint:g=>g.fim?'Todos chegaram em casa!':'Leve '+['o coelhinho','a raposinha','a Una','o patinho','a galinha'][g.n]+' pelas pegadas da mesma cor.',
  gesto(g){if(g.fim)return null;const p=g.trilhas[g.n].slice(Math.max(0,g.q));return p.filter((_,i)=>i%2===0||i===p.length-1).map(q=>q.slice(0,2))},
  segue(g,x,y){
    const p=g.trilhas[g.n];let v=0;while(g.q<p.length-1&&dist(x,y,p[g.q+1])<46&&v++<40)g.q++;
    if(g.q===p.length-1){acerto(g,p.at(-1)[0],p.at(-1)[1],MORA[g.n][1],12);nota(g,523*2**(g.n*3/12),.28);g.q=0;g.n++;if(g.hold)g.hold.leva=false;if(g.n===g.total){g.fim=g.time;g.n--;g.cheio=1}}
  },
  down(g,x,y,d){if(g.fim)return;if(dist(x,y,g.trilhas[g.n][g.q])<62){d.leva=true;som(g,'pop')}else erro(g,'Comece no bichinho que está brilhando.',x,y)},
  move(g,x,y,d){if(!d.leva||g.fim)return;const n=Math.max(1,Math.ceil(Math.hypot(x-d.px,y-d.py)/14));for(let i=1;i<=n&&d.leva;i++)this.segue(g,ate(d.px,x,i/n),ate(d.py,y,i/n));if(d.leva&&dist(x,y,g.trilhas[g.n][g.q])>96){d.leva=false;erro(g,'Saiu da trilha. Volte para o bichinho.',x,y)}},
  up(){},tick(g){acaba(g,1.2)},
  toca(T,i,x,y){const {dot,box,path}=T,k=MORA[i][1];dot(x,y+28,44,'#4b5a3340',9);dot(x,y,40,'#a5673f',32);box(x-40,y,80,30,8,'#a5673f');T.path([[x-48,y-4],[x,y-50],[x+48,y-4]],k);dot(x,y+12,18,'#4a2a20',20);box(x-18,y+14,36,16,2,'#4a2a20');dot(x,y-22,8,creme)},
  draw(T,g,capa){
    const {box,dot,c}=T,t=g.time;box(0,0,720,480,0,'#8fc477');for(let i=0;i<60;i++)dot(i*137%720,60+i*71%420,14+i%3*7,i%2?'#84b96c':'#9ccf85',9);
    for(const [x,k]of [[30,'#5fae7a'],[120,'#7cc08a'],[220,'#58a873'],[330,'#6cb680'],[450,'#5fae7a'],[560,'#7cc08a'],[690,'#58a873']])T.cloud(x,26,52,k);
    for(const [x,y,w]of [[330,450,46],[512,456,40],[214,452,38]])obj(T,'cogumelo',x,y,w);
    const cheio=g.cheio?1:0;
    g.trilhas.forEach((p,i)=>{const ok=i<g.n+cheio,vez=i===g.n&&!cheio;T.path(p.map(q=>q.slice(0,2)),vez?'#fff3cf':'#e0cfa3',vez?30:22)});
    g.trilhas.forEach((p,i)=>{const vez=i===g.n&&!cheio,k=MORA[i][1];c.save();c.globalAlpha=vez?1:.62;p.forEach((q,j)=>{if(j%2||j<2||j>p.length-3)return;const s=j%4?1:-1,x=q[0]-Math.sin(q[2])*6*s,y=q[1]+Math.cos(q[2])*6*s,z=vez?1:.8;dot(x,y,4.6*z,k);for(const a of [-.7,0,.7])dot(x+Math.cos(q[2]+a)*7*z,y+Math.sin(q[2]+a)*7*z,2.3*z,k)});c.restore()});
    g.trilhas.forEach((p,i)=>this.toca(T,i,p.at(-1)[0]+44,p.at(-1)[1]-4));
    g.trilhas.forEach((p,i)=>{const ok=i<g.n+cheio,vez=i===g.n&&!cheio,q=ok?[p.at(-1)[0]+44,p.at(-1)[1]+8]:p[vez?g.q:0];if(vez&&!g.hold&&!capa)T.halo(q[0],q[1],38,t);if(!ok)dot(q[0],q[1]+24,24,'#4b5a3340',6);T.pet(MORA[i][0],q[0],q[1]-(vez&&g.hold?.leva?Math.abs(Math.sin(t*12))*6:0),ok?46:70,vez?-.6:-.3,Math.floor(t*(vez&&g.hold?8:2))%2)});
    ator(T,g,'guia',40,474,128,{yaw:.6});
  },
  amostra(g){g.q=Math.floor(g.trilhas[0].length*.45)}
 });

 // Laço: desenhar uma volta em torno dos vaga-lumes pedidos.
 const dentro=(x,y,p)=>{let r=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])r=!r;return r};
 jogo('vagalumes54','VAGA-LUMES','A noite chegou no bosque. Desenhe uma roda em volta dos vaga-lumes que o Guia pedir.','letras',{
  create(g,{ri}){const L=g.level;g.total=[3,3,4,4,5][L-1];g.ri=ri;g.n=0;g.pote=0;this.novo(g)},
  novo(g){
    const r=g.ri,L=g.level;let k=0,ok=false;
    while(!ok&&k++<300){
      g.quer=1+r([2,3,4,4,5][L-1])+(L>1?1:0);const t=g.quer+[2,2,3,3,4][L-1],P=[];let v=0;
      while(P.length<t&&v++<400){const x=170+r(500),y=96+r(270);if(P.every(p=>Math.hypot(p.x-x,p.y-y)>58))P.push({x,y,f:r(60)/10,azul:false})}
      if(L>3)P.forEach((p,i)=>{if(i>=g.quer&&r(2))p.azul=true});
      g.vaga=P;ok=!!this.roda(g,0);
    }
    g.fio=[];g.chega=g.time;
  },
  onde:(g,p,t=g.time)=>[p.x+7*Math.sin(t*1.1+p.f),p.y+6*Math.cos(t*1.4+p.f*2)],
  // Uma roda que pega exatamente quantos foram pedidos, com a maior folga.
  roda(g,t=g.time){
    let bom=null;const P=g.vaga.filter(p=>!p.ok).map(p=>({q:this.onde(g,p,t),a:p.azul}));
    for(let x=150;x<680;x+=18)for(let y=90;y<390;y+=18){const d=P.map(p=>({d:dist(x,y,p.q),a:p.a})).sort((a,b)=>a.d-b.d);if(d.slice(0,g.quer).some(p=>p.a))continue;const dd=d[g.quer-1].d,f=(d[g.quer]?.d??dd+70)-dd;const raio=dd+Math.min(f/2,34);if(f>34&&x-raio>116&&x+raio<706&&y-raio>34&&y+raio<424&&(!bom||f>bom.f))bom={f,x,y,r:raio}}
    return bom;
  },
  hint:g=>g.fim?'O bosque está brilhando!':'Faça uma roda em volta de '+g.quer+(g.quer===1?' vaga-lume':' vaga-lumes')+(g.level>3?' amarelos.':'.').replace('lume amarelos','lume amarelo'),
  gesto(g){if(g.fim||g.leva||g.time-g.chega<.35)return null;const r=this.roda(g);return r&&faixa(23).map(i=>[r.x+r.r*Math.cos(i*tau/21-1.57),r.y+r.r*Math.sin(i*tau/21-1.57)])},
  down(g,x,y,d){if(!g.fim&&!g.leva){d.laca=true;g.fio=[[x,y]];som(g,'pop')}},
  move(g,x,y,d){if(d.laca&&dist(x,y,g.fio.at(-1))>6){g.fio.push([x,y]);if(g.fio.length>260)g.fio.shift()}},
  up(g,x,y,d){
    if(!d.laca)return;const f=g.fio;g.fio=[];if(comprimento(f)<110)return;
    if(dist(...f[0],f.at(-1))>110){erro(g,'Feche a roda: volte até onde começou.',x,y);return}
    const p=g.vaga.filter(p=>dentro(...this.onde(g,p),f)),az=p.filter(p=>p.azul).length;g.laco={f,t:g.time,ok:false};
    if(az){erro(g,'Pegou um azul. Só os amarelos!',x,y);return}
    if(p.length!==g.quer){erro(g,p.length>g.quer?'Pegou '+p.length+'. Tente uma roda menor.':p.length?'Só tem '+p.length+'. Faça uma roda maior.':'Faça a roda em volta dos vaga-lumes.',x,y);return}
    g.laco.ok=true;g.leva={p,t:g.time,de:p.map(q=>this.onde(g,q))};g.feliz=g.time;p.forEach((_,i)=>som(g,'nota',523*2**([0,4,7,12,16,19][i]/12),.3,'sine',.1,i*.09));
  },
  cancelar(g){g.fio=[]},
  tick(g){if(g.leva&&g.time-g.leva.t>1){g.pote+=g.leva.p.length;g.leva=null;if(++g.n===g.total){g.fim=g.time;return}this.novo(g)}acaba(g,1)},
  luz(T,x,y,t,f,az,z=1){const k=az?'#7fd0ff':'#ffe96b',p=.75+.25*Math.sin(t*4+f);T.dot(x,y,26*z*p,k+'38');T.dot(x,y,15*z*p,k+'70');for(const s of [-1,1])T.local(x+s*6*z,y-7*z,()=>T.dot(0,0,8*z,'#e8f6ffa0',4*z),1,s*(.5+.4*Math.sin(t*26+f)));T.dot(x,y-2*z,5*z,'#4b3a55',6*z);T.dot(x,y+5*z,6.5*z,k,7*z)},
  draw(T,g,capa){
    const {box,dot,c,line}=T,t=g.time;box(0,0,720,480,0,T.grad(0,480,'#1d2453','#3b4a86','#3d6b62'));for(let i=0;i<40;i++)dot(i*97%720,i*53%170,1+i%3*.7,'#fff6cf');dot(640,70,34,'#fff3c4');dot(628,62,30,'#2a3264');
    for(let i=0;i<9;i++){box(i*92-20,60,26,360,8,'#1b254f');T.cloud(i*92-8,60,56,i%2?'#24386a':'#2b4470')}box(0,404,720,80,0,'#27524a');for(let i=0;i<30;i++)line(i*25,418+i%3*16,i*25-4,404+i%3*16,3,'#3a7060');obj(T,'cogumelo',670,420,64);obj(T,'cogumelo',300,440,44);
    ator(T,g,'guia',70,442,176,{yaw:.6});
    // Pote que enche de luz.
    box(20,112,98,132,22,'#dff3ff30');c.lineWidth=5;c.strokeStyle='#dff3ffb0';c.beginPath();c.roundRect(20,112,98,132,22);c.stroke();box(30,98,78,18,7,'#c98a52');for(let i=0;i<Math.min(14,g.pote);i++)this.luz(T,40+i%4*20+3*Math.sin(t*2+i),222-Math.floor(i/4)*26,t,i,false,.55);
    for(const p of g.vaga){const i=g.leva?g.leva.p.indexOf(p):-1;let [x,y]=this.onde(g,p);if(i>=0){const u=suave((t-g.leva.t-.1)/.8);x=ate(g.leva.de[i][0],68,u);y=ate(g.leva.de[i][1],170,u)-Math.sin(u*Math.PI)*70;if(u>=1)continue}this.luz(T,x,y,t,p.f,p.azul)}
    const f=g.fio;if(f.length>1){T.path(f,'#fffdf080',13);T.path(f,'#fff6a8',5);if(f.length>8)T.ring(...f[0],17+3*Math.sin(t*8),'#a8ffcf',5)}
    const l=g.laco;if(l&&t-l.t<.5){c.save();c.globalAlpha=1-(t-l.t)*2;T.path(l.f,l.ok?'#a8ffcf':'#ff9cae',8,true);c.restore()}
    box(276,8,172,48,24,'#fffaf0f0');this.luz(T,312,32,t,0,false,.8);T.text('x '+g.quer,384,34,30);etapas(T,g.n,g.total,70,64);
  },
  amostra(g){g.pote=5;const r=this.roda(g,0);g.fio=faixa(16).map(i=>[r.x+r.r*Math.cos(i*tau/21-1.57),r.y+r.r*Math.sin(i*tau/21-1.57)])}
 });

 // ================================================================ Lorena
 const QUARTO=['ursinho','bola','coroa','piao','livro','sapato','laco','brinquedo_boneca','lapis','xicara','globo','carrinho','estrela','chapeu','foguete','tambor','maca','lua'];
 const ROT={ursinho:'o ursinho',bola:'a bola',coroa:'a coroa',piao:'o pião',livro:'o livro',sapato:'o sapato',laco:'o laço',brinquedo_boneca:'a boneca',lapis:'o lápis',xicara:'a xícara',globo:'o globo',carrinho:'o carrinho',estrela:'a estrela',chapeu:'o chapéu',foguete:'o foguete',tambor:'o tambor',maca:'a maçã',lua:'a lua'};
 const idQ=i=>i==='chapeu'?'chapéu':i;
 jogo('quarto54','CAÇA AO BRINQUEDO','O quarto da Lolo está uma bagunça! Ache cada coisa da lista.','obra',{
  create(g,{ri,mix}){
    const L=g.level,n=[8,11,14,16,18][L-1];g.total=[4,5,6,6,7][L-1];g.noite=L>3;const vagas=mix([[64,150],[150,196],[250,138],[344,120],[430,158],[520,112],[622,142],[666,226],[90,268],[196,300],[300,246],[404,268],[500,228],[586,300],[70,392],[176,410],[290,380],[398,402],[510,386],[640,404]]);
    g.itens=mix(QUARTO).slice(0,n).map((id,i)=>({id,x:vagas[i][0]+ri(17)-8,y:vagas[i][1]+ri(13)-6,a:(ri(7)-3)*.12,w:[74,68,64,64,60][L-1]}));
    // Nos níveis maiores uma almofada cobre um pedacinho de algumas coisas.
    g.itens.forEach((o,i)=>{o.capa=L>1&&i%3===0?1+ri(3):0});g.lista=mix(faixa(n)).slice(0,g.total);g.n=0;g.luz=[360,240];g.erra=0;
  },
  alvo:g=>g.itens[g.lista[g.n]],
  hint:g=>g.fim?'Achou tudo! O quarto ficou lindo!':(g.noite&&!g.mexeu?'Arraste a lanterna. ':'')+'Cadê '+ROT[this_(g)]+'?',
  gesto(g){if(g.fim)return null;const o=this.alvo(g);return g.noite?[g.luz.slice(),[o.x,o.y]]:[[o.x,o.y]]},
  down(g,x,y,d){if(g.fim)return;d.toca=true;if(g.noite){g.luz=[x,y];g.mexeu=true}else this.escolhe(g,x,y)},
  move(g,x,y,d){if(g.noite&&d.toca)g.luz=[x,y]},
  up(g,x,y,d){if(g.noite&&d.toca)this.escolhe(g,x,y)},
  escolhe(g,x,y){
    const o=g.itens.filter(o=>!o.ok&&dist(x,y,[o.x,o.y])<o.w*.62).sort((a,b)=>dist(x,y,[a.x,a.y])-dist(x,y,[b.x,b.y]))[0],a=this.alvo(g);
    if(!o||dist(x,y,[a.x,a.y])<a.w*.5&&o!==a&&false)return;
    if(o===a){o.ok=g.time;g.n++;g.erra=0;acerto(g,o.x,o.y);nota(g,523*2**(g.n*2/12),.25);if(g.n===g.total){g.fim=g.time;g.noite=false}}
    else{o.treme=g.time;if(!g.noite||++g.erra>1)erro(g,'Isso é '+ROT[o.id]+'. Procure mais.',x,y);else som(g,'pop')}
  },
  tick(g){acaba(g,1.2)},
  almofada(T,o){const {box,dot}=T,k=['#f7a3c1','#9fd8f0','#ffd98a'][o.capa-1],y=o.y+o.w*.3;box(o.x-o.w*.5,y-6,o.w,o.w*.34,12,'#00000018');box(o.x-o.w*.5,y-10,o.w,o.w*.34,12,k);dot(o.x,y+o.w*.07,4,'#ffffff90')},
  draw(T,g,capa){
    const {box,dot,c}=T,t=g.time;fundo(T,'quarto','#ffffff3a');
    for(const o of g.itens){if(o.ok)continue;const q=o.treme&&t-o.treme<.4?.16*Math.sin((t-o.treme)*40):0;dot(o.x,o.y+o.w*.42,o.w*.36,'#7a3f5a26',o.w*.09);T.local(o.x,o.y,()=>obj(T,idQ(o.id),0,0,o.w),1,o.a+q);if(o.capa)this.almofada(T,o)}
    for(const o of g.itens)if(o.ok&&t-o.ok<.7){const u=suave((t-o.ok)/.7),k=g.lista.indexOf(g.itens.indexOf(o));T.local(ate(o.x,360+(k-(g.total-1)/2)*72,u),ate(o.y,34,u),()=>obj(T,idQ(o.id),0,0,ate(o.w*1.3,46,u)))}
    if(g.noite&&!capa||capa&&g.level>3){
      const [x,y]=g.luz;c.save();const q=c.createRadialGradient(x,y,46,x,y,112);q.addColorStop(0,'#1b1740' +'00');q.addColorStop(1,'#1b1740e8');c.fillStyle=q;c.fillRect(0,0,720,480);c.restore();T.ring(x,y,88,'#ffe98a66',5);
    }
    const w=g.total*72+22;box(360-w/2,2,w,64,24,'#fffaf0f4');g.lista.forEach((k,i)=>{const x=360+(i-(g.total-1)/2)*72,o=g.itens[k];if(i===g.n&&!g.fim){box(x-33,6,66,56,17,'#ffe3ee');T.ring(x,34,31+1.5*Math.sin(t*5),rosa,4)}c.save();c.globalAlpha=i>g.n?.45:1;obj(T,idQ(o.id),x,34,44);c.restore();if(i<g.n)certo(T,x+20,50,.62)});
  },
  amostra(g){g.n=1;g.itens[g.lista[0]].ok=-9;g.luz=[430,230]}
 });
 function this_(g){return g.itens[g.lista[Math.min(g.n,g.total-1)]].id}

 // ================================================================ Tia Jô
 // Cinco flores desenhadas na mesma medida: cabem no balde, no buquê e no canteiro.
 const FLORES=[['rosa','rosas','#e8365d','#ff7d98'],['girassol','girassóis','#ffbf2e','#ffe07a'],['tulipa','tulipas','#8d63cf','#b795ee'],['margarida','margaridas','#ffffff','#fff3b8'],['flor azul','flores azuis','#3f93e6','#9fd0ff']],FEM=[1,0,1,1,1];
 function flor(T,i,x,y,r,haste=0){
   const {dot,c,path,line}=T,[, ,k,l]=FLORES[i];
   if(haste){line(x,y,x,y+haste,Math.max(3,r*.18),'#3f9a55');dot(x+r*.4,y+haste*.55,r*.34,'#57b56b',r*.15)}
   T.local(x,y,()=>{
     if(i===0){for(let j=0;j<6;j++)dot(r*.48*Math.cos(j*tau/6),r*.48*Math.sin(j*tau/6),r*.52,j%2?k:'#d02650');dot(0,0,r*.56,k);c.lineWidth=r*.12;c.strokeStyle=l;c.beginPath();c.arc(0,0,r*.34,.4,4.6);c.stroke();c.beginPath();c.arc(r*.06,0,r*.14,3,7.4);c.stroke()}
     if(i===1){for(let j=0;j<12;j++)T.local(0,0,()=>dot(r*.7,0,r*.36,j%2?k:'#f5a51e',r*.18),1,j*tau/12);dot(0,0,r*.46,'#8a4f24');dot(0,0,r*.33,'#6b3a18');for(let j=0;j<6;j++)dot(r*.2*Math.cos(j),r*.2*Math.sin(j),r*.05,'#d9953f')}
     if(i===2){path([[-r*.62,-r*.6],[-r*.3,-r*.2],[0,-r*.86],[r*.3,-r*.2],[r*.62,-r*.6],[r*.6,r*.3],[0,r*.74],[-r*.6,r*.3]],k);dot(0,r*.22,r*.58,k,r*.52);path([[-r*.26,r*.5],[0,-r*.72],[r*.26,r*.5]],l)}
     if(i===3){for(let j=0;j<10;j++)T.local(0,0,()=>dot(r*.6,0,r*.4,j%2?'#ffffff':'#eef1fb',r*.17),1,j*tau/10);dot(0,0,r*.32,'#ffc23c');dot(-r*.08,-r*.08,r*.12,'#ffe38a')}
     if(i===4){for(let j=0;j<5;j++)T.local(0,0,()=>dot(r*.5,0,r*.46,k,r*.32),1,j*tau/5-1.57);for(let j=0;j<5;j++)T.local(0,0,()=>dot(r*.38,0,r*.24,l,r*.14),1,j*tau/5-1.57);dot(0,0,r*.2,'#fff3b8')}
   });
 }
 const FITAS=[['rosa',rosa],['azul',azul],['amarela',ouro]],VASO=[420,262],CLIENTES=['una','coelho','otto','gato','aila'];
 jogo('buque54','BUQUÊ DA TIA JÔ','Chegou cliente na floricultura! Conte as flores do pedido e monte o buquê com a Tia Jô.','letras',{
  create(g,{ri,mix}){
    const L=g.level,cl=[1,2,2,2,3][L-1],tipos=[2,2,3,3,4][L-1],max=[2,2,2,3,3][L-1];g.op=mix(faixa(5)).slice(0,[3,4,4,5,5][L-1]);g.total=cl;const q=mix(CLIENTES);
    g.pedidos=faixa(cl).map(i=>({quem:q[i],f:mix(g.op).slice(0,tipos).map((k,j)=>[k,j===0?max:1+ri(max)]),fita:L>1?ri(3):-1}));g.n=0;g.meu=[];g.fita=-1;g.chega=0;
  },
  ped:g=>g.pedidos[g.n],conta:(g,k)=>g.meu.filter(f=>f.k===k).length,
  fase(g){const p=this.ped(g);return g.sai?'sai':p.f.some(([k,n])=>this.conta(g,k)<n)?'flor':p.fita>=0&&g.fita<0?'fita':'entrega'},
  lugar:(i,n)=>[400+(i-(n-1)/2)*Math.min(124,600/n),414],
  monte(j){const a=[[0,-92],[-34,-74],[34,-74],[-16,-120],[20,-122],[-58,-98],[58,-98],[0,-62],[-42,-130],[44,-132],[0,-150],[-70,-66],[70,-66]][j%13];return [VASO[0]+a[0],VASO[1]+a[1]]},
  hint(g){const p=this.ped(g),f=this.fase(g);if(f==='sai')return 'Que buquê lindo!';if(f==='fita')return 'Agora amarre com a fita '+FITAS[p.fita][0]+'.';if(f==='entrega')return 'Pronto! Leve o buquê até o cliente.';
    const [k,n]=p.f.find(([k,n])=>this_conta(g,k)<n),d=n-this_conta(g,k);return 'Ponha '+(FEM[k]?['uma','duas','três'][d-1]:['um','dois','três'][d-1])+' '+FLORES[k][d>1?1:0]+' no vaso.'},
  gesto(g){const f=this.fase(g),p=this.ped(g);if(f==='sai'||g.time-g.chega<.5)return null;if(f==='entrega')return [[VASO[0],VASO[1]-50],[92,250]];if(f==='fita')return [this.lugar(p.fita,3),VASO];const k=p.f.find(([k,n])=>this.conta(g,k)<n)[0];return [this.lugar(g.op.indexOf(k),g.op.length),[VASO[0],VASO[1]-60]]},
  down(g,x,y,d){const f=this.fase(g);if(f==='sai')return;if(f==='entrega'){if(dist(x,y,[VASO[0],VASO[1]-40])<130){d.leva=true;som(g,'pop')}return}const n=f==='fita'?3:g.op.length,i=faixa(n).findIndex(i=>dist(x,y,this.lugar(i,n))<62);if(i>=0){d.f=f;d.k=f==='fita'?i:g.op[i];som(g,'pop')}},
  up(g,x,y,d){
    const p=this.ped(g);if(d.leva){if(x<230){g.sai=g.time;acerto(g,92,170,rosa,14);[523,659,784].forEach((f,i)=>som(g,'nota',f,.25,'triangle',.1,i*.09))}return}
    if(d.k==null)return;const tocou=dist(x,y,[d.ox,d.oy])<26;if(!tocou&&(Math.abs(x-VASO[0])>150||y>352))return;
    if(d.f==='fita'){if(d.k!==p.fita){erro(g,'Olhe a cor da fita no pedido.',VASO[0],120);return}g.fita=d.k;acerto(g,VASO[0],VASO[1],FITAS[d.k][1]);nota(g,784,.25);return}
    const q=p.f.find(([k])=>k===d.k);if(!q){erro(g,'Essa flor não está no pedido.',VASO[0],120);return}
    if(this.conta(g,d.k)>=q[1]){erro(g,'Já tem '+(FEM[d.k]?['uma','duas','três'][q[1]-1]:['um','dois','três'][q[1]-1])+'. Conte o que falta.',VASO[0],120);return}
    g.meu.push({k:d.k,t:g.time});acerto(g,...this.monte(g.meu.length-1),FLORES[d.k][2],7);nota(g,440*2**(Math.min(12,g.meu.length)/12),.2);
  },
  cancelar(){},
  tick(g){if(g.sai&&g.time-g.sai>1.5){if(++g.n>=g.total){g.n=g.total-1;g.win=true;return}g.meu=[];g.fita=-1;g.sai=0;g.chega=g.time}},
  buque(T,g,x,y,z,t){const {path,box,dot}=T;T.local(x,y,()=>{
     g.meu.forEach((f,j)=>{const [a,b]=this.monte(j);T.line(a-VASO[0],b-VASO[1],(a-VASO[0])*.16,20,5,'#3f9a55')});
     path([[-62,-40],[62,-40],[26,70],[-26,70]],'#ffd0de');path([[-62,-40],[-20,-40],[-8,70],[-26,70]],'#ffe3ec');path([[30,-40],[62,-40],[26,70],[14,70]],'#f7b0c6');
     g.meu.forEach((f,j)=>{const [a,b]=this.monte(j),u=clamp((t-f.t)/.25,0,1);flor(T,f.k,a-VASO[0],b-VASO[1],27*(.7+.3*u+.12*Math.sin(u*Math.PI)))});
     if(g.fita>=0){const k=FITAS[g.fita][1];box(-34,14,68,14,5,k);path([[0,20],[-34,2],[-34,38]],k);path([[0,20],[34,2],[34,38]],k);dot(0,20,9,'#ffffff90')}
   },z)},
  draw(T,g,capa){
    const {box,dot,text}=T,t=g.time,p=this.ped(g),f=this.fase(g);fundo(T,'tiajo','#ffffff26');
    const sai=g.sai?clamp((t-g.sai-.6)/.8,0,1):0,en=suave((t-g.chega)/.45),x=92-200*(1-en)-240*sai;
    dot(x,330,62,'#4b6a3a40',11);T.pet(p.quem,x,258-(g.sai?Math.abs(Math.sin(t*9))*12:2*Math.sin(t*3)),142,g.sai?0:-.35,Math.floor(t*2)%2);if(g.sai)this.buque(T,g,x+58,256,.55,t);
    // Cartão do pedido: figura e número.
    if(!g.sai&&en>.9){const n=p.f.length+(p.fita>=0?1:0),w=n*76+18;box(22,54,w,98,22,'#4b6a3a40');box(22,48,w,98,22,creme);T.path([[70,140],[104,140],[84,166]],creme);
      p.f.forEach(([k,q],i)=>{const a=68+i*76,ok=this.conta(g,k)>=q;flor(T,k,a,82,24);text(ok?'':q,a,128,30);if(ok)certo(T,a,126,.75);else if(f==='flor'&&p.f.find(([k,n])=>this.conta(g,k)<n)[0]===k&&!capa)T.ring(a,82,32+2*Math.sin(t*5),rosa,4)});
      if(p.fita>=0){const a=68+p.f.length*76,k=FITAS[p.fita][1];T.path([[a,88],[a-25,74],[a-25,102]],k);T.path([[a,88],[a+25,74],[a+25,102]],k);dot(a,88,7,'#ffffff90');if(g.fita>=0)certo(T,a,126,.75)}}
    ator(T,g,'tiajo',606,352,206,{yaw:-.4,act:f==='flor'?'':'dj'});
    box(0,338,720,150,0,'#a8714a');box(0,332,720,18,8,'#e6b27c');dot(VASO[0],338,70,'#6b432640',10);
    if(!g.sai&&!g.hold?.leva){this.buque(T,g,VASO[0],VASO[1],1,t);if(!g.meu.length&&!capa)text('?',VASO[0],VASO[1]-80,54,'#d96a8f80');if(f==='entrega'&&!capa){T.halo(VASO[0],VASO[1]-40,112,t);T.seta(250-8*Math.sin(t*5),230,Math.PI,1.3)}}
    const n=f==='fita'?3:g.op.length;if(f==='flor'||f==='fita')for(let i=0;i<n;i++){const [a,b]=this.lugar(i,n);if(f==='fita'){box(a-50,b-46,100,98,20,creme);const k=FITAS[i][1];if(!(g.hold?.f==='fita'&&g.hold.k===i)){T.path([[a,b],[a-32,b-20],[a-32,b+20]],k);T.path([[a,b],[a+32,b-20],[a+32,b+20]],k);dot(a,b,9,'#ffffff90')}}
      else{const k=g.op[i];for(const [u,v]of [[-18,-16],[18,-16],[0,-32]])flor(T,k,a+u,b+v,21,26);T.path([[a-42,b-4],[a+42,b-4],[a+32,b+54],[a-32,b+54]],'#7f93ab');T.path([[a-42,b-4],[a-12,b-4],[a-10,b+54],[a-32,b+54]],'#a9bace');box(a-45,b-9,90,11,5,'#cfdbe8')}}
    const h=g.hold;if(h?.f==='flor')flor(T,h.k,h.x,h.y-20,34,40);if(h?.f==='fita'){const k=FITAS[h.k][1],y=h.y-18;T.path([[h.x,y],[h.x-36,y-22],[h.x-36,y+22]],k);T.path([[h.x,y],[h.x+36,y-22],[h.x+36,y+22]],k);dot(h.x,y,10,'#ffffff90')}if(h?.leva)this.buque(T,g,h.x,h.y+30,.95,t);
    if(g.total>1)etapas(T,g.n+(g.sai?1:0),g.total,420,26);
  },
  amostra(g){g.chega=-9;const p=g.pedidos[0];p.f.forEach(([k,n])=>{for(let i=0;i<n;i++)g.meu.push({k,t:-9})});g.meu.pop()}
 });
 function this_conta(g,k){return g.meu.filter(f=>f.k===k).length}

 // Sem repetir flor na linha nem na coluna.
 jogo('canteiro54','CANTEIRO COLORIDO','Plante o canteiro da Tia Jô. A mesma flor não pode repetir na linha nem na coluna.','letras',{
  create(g,{ri,mix}){
    const L=g.level,n=g.t=L<3?3:4;g.op=mix(faixa(5)).slice(0,n);const a=mix(faixa(n)),b=mix(faixa(n)),c=mix(faixa(n));
    g.sol=faixa(n*n).map(i=>g.op[c[(a[i%n]+b[Math.floor(i/n)])%n]]);g.casa=g.sol.slice();
    // Tira uma flor por vez, sem nunca deixar duas respostas possíveis.
    const quer=[3,5,6,8,10][L-1];let m=0;for(const i of mix(faixa(n*n))){if(m>=quer)break;const v=g.casa[i];g.casa[i]=null;if(this.respostas(g)!==1)g.casa[i]=v;else m++}
    g.fixa=g.casa.map(v=>v!=null);g.total=m;g.n=0;g.s=Math.min(104,344/n);g.ox=330-n*g.s/2;g.oy=236-n*g.s/2;g.t0={};
  },
  cabe:(g,i,v)=>{const n=g.t;for(let k=0;k<n;k++){const a=Math.floor(i/n)*n+k,b=k*n+i%n;if(a!==i&&g.casa[a]===v||b!==i&&g.casa[b]===v)return a!==i&&g.casa[a]===v?a:b}return -1},
  respostas(g){const i=g.casa.indexOf(null);if(i<0)return 1;let r=0;for(const v of g.op)if(this.cabe(g,i,v)<0){g.casa[i]=v;r+=this.respostas(g);g.casa[i]=null;if(r>1)break}return r},
  p:(g,i)=>[g.ox+(i%g.t+.5)*g.s,g.oy+(Math.floor(i/g.t)+.5)*g.s],
  lugar:(g,i)=>[610,96+i*Math.min(100,372/g.t)+(g.t<4?24:0)],
  // A casa com menos opções é a mais fácil de descobrir.
  facil(g){const l=faixa(g.casa.length).filter(i=>g.casa[i]==null).map(i=>[i,g.op.filter(v=>this.cabe(g,i,v)<0).length]).sort((a,b)=>a[1]-b[1]);return l[0]?.[0]},
  hint:g=>g.fim?'O canteiro floresceu!':g.briga?.ate>g.time?'Essa flor já tem aqui. Escolha outra.':'Qual flor falta na linha? Arraste até o buraco.',
  gesto(g){const i=this.facil(g);return g.fim||i==null?null:[this.lugar(g,g.op.indexOf(g.sol[i])),this.p(g,i)]},
  down(g,x,y,d){if(g.fim)return;const i=faixa(g.t).findIndex(i=>dist(x,y,this.lugar(g,i))<50);if(i>=0){d.k=g.op[i];som(g,'pop')}},
  up(g,x,y,d){
    if(d.k==null)return;const i=faixa(g.casa.length).find(i=>Math.max(Math.abs(x-this.p(g,i)[0]),Math.abs(y-this.p(g,i)[1]))<g.s*.55);if(i==null||g.casa[i]!=null)return;
    const b=this.cabe(g,i,d.k);
    if(b>=0||g.sol[i]!==d.k){g.briga={a:i,b,ate:g.time+1.8,linha:b>=0&&Math.floor(b/g.t)===Math.floor(i/g.t)};erro(g,b>=0?(g.briga.linha?'Essa flor já tem nesta linha.':'Essa flor já tem nesta coluna.'):'Essa flor vai fazer falta em outro lugar.',x,y);return}
    g.casa[i]=d.k;g.t0[i]=g.time;g.n++;acerto(g,...this.p(g,i),FLORES[d.k][2],8);nota(g,440*2**(g.n/12),.22);if(g.n===g.total)g.fim=g.time;
  },
  cancelar(){},tick(g){acaba(g,1.4)},
  draw(T,g,capa){
    const {box,dot,ring}=T,t=g.time,n=g.t,s=g.s;fundo(T,'tiajo','#ffffff30');
    box(g.ox-20,g.oy-10,n*s+40,n*s+34,24,'#7a4a2c');box(g.ox-20,g.oy-20,n*s+40,n*s+34,24,'#c08552');
    const br=g.briga&&g.briga.ate>t?g.briga:null;
    if(br&&br.b>=0){const [x,y]=this.p(g,br.a);if(br.linha)box(g.ox-8,y-s/2,n*s+16,s,16,'#ff9cae80');else box(x-s/2,g.oy-8,s,n*s+16,16,'#ff9cae80')}
    g.casa.forEach((v,i)=>{const [x,y]=this.p(g,i);box(x-s/2+5,y-s/2+5,s-10,s-10,18,'#5f3820');box(x-s/2+5,y-s/2+9,s-10,s-14,18,g.fixa[i]?'#8a5532':'#a5693f');for(let k=0;k<4;k++)dot(x-s*.3+k*s*.2,y+s*.28,3,'#6b4026');
      if(v!=null){const u=g.t0[i]!=null?clamp((t-g.t0[i])/.4,0,1):1,z=br?.b===i?1+.1*Math.sin(t*16):1;flor(T,v,x,y-s*.06-(g.fim?Math.abs(Math.sin(t*6+i))*6:0),s*.33*(u+.15*Math.sin(u*Math.PI))*z,s*.3*u)}else if(!capa){T.ring(x,y,s*.25+1.5*Math.sin(t*4),'#ffe9c9b0',4)}});
    ator(T,g,'tiajo',72,452,196,{yaw:.45});
    box(552,34,116,412,26,'#4b6a3a40');box(552,28,116,412,26,creme);g.op.forEach((k,i)=>{const [x,y]=this.lugar(g,i);if(!(g.hold?.k===k))flor(T,k,x,y-4,30,26)});
    if(g.hold?.k!=null)flor(T,g.hold.k,g.hold.x,g.hold.y-16,s*.36,24);
  },
  amostra(g){const i=this.facil(g);g.casa[i]=g.sol[i];g.n=1}
 });

 // Poda em forma: a tesoura só tira as folhas de fora da linha.
 const FORMAS={
  coracao:['um coração',(x,y)=>{const a=x*1.15,b=-(y*1.15-.18);return (a*a+b*b-.62)**3-a*a*b**3*1.5<0}],
  estrela:['uma estrela',(x,y)=>{const r=Math.hypot(x,y),a=((Math.atan2(x,-y)%(tau/5))+tau/5)%(tau/5),u=Math.abs(a-tau/10)/(tau/10);return r<.46+.5*u*u}],
  ursinho:['um ursinho',(x,y)=>Math.hypot(x,y-.12)<.7||Math.hypot(Math.abs(x)-.56,y+.56)<.3],
  coelho:['um coelhinho',(x,y)=>Math.hypot(x,(y-.38)*1.1)<.58||Math.hypot((Math.abs(x)-.26)*2.7,y+.46)<.52],
  castelo:['um castelo',(x,y)=>Math.abs(x)<.78&&y>-.1&&y<.86||Math.abs(Math.abs(x)-.6)<.24&&y>-.62&&y<.86||Math.abs(x)<.22&&y>-.9&&y<.1]};
 const TOPI=Object.keys(FORMAS),MATO=[394,206],RAIO=158;
 jogo('poda54','TESOURA DE JARDIM','Corte as folhas que passam da linha e dê uma forma linda para o arbusto da Tia Jô.','arte',{
  // A partir do nível 2 o freguês pede dois arbustos.
  create(g){g.formas=[[0],[1,0],[2,1],[3,2],[4,3]][g.level-1].map(i=>TOPI[i]);g.vez=0;this.arma(g)},
  arma(g){
    g.forma=g.formas[g.vez];const f=FORMAS[g.forma][1];g.folhas=[];g.total=0;g.n=0;
    for(let j=-7;j<=7;j++)for(let i=-8;i<=8;i++){const x=(i+(j%2?.5:0))*.155,y=j*.15;const r=Math.hypot(x*.9,y);if(r>1.12)continue;const fora=!f(x,y),perto=fora&&[[.07,0],[-.07,0],[0,.07],[0,-.07]].some(([a,b])=>f(x+a,y+b));if(perto)continue;if(fora)g.total++;g.folhas.push({x:MATO[0]+x*RAIO,y:MATO[1]+y*RAIO,fora,k:(i*5+j*3+80)%4,a:(i*3+j*5+80)%7-3})}
    g.corta=[30,28,26,24,22][g.level-1];g.caem=[];g.ai=-9;
    // Contorno pontilhado, achado andando do centro para fora em cada ângulo.
    g.linha=faixa(96).map(i=>{const a=i*tau/96;let r=1.1;while(r>.05&&!f(Math.cos(a)*r,Math.sin(a)*r))r-=.012;return [MATO[0]+Math.cos(a)*r*RAIO,MATO[1]+Math.sin(a)*r*RAIO]});
  },
  hint:g=>g.fim?'Virou '+FORMAS[g.forma][0]+'!':g.ai>g.time-1.6?'Cuidado! Corte só o que está fora da linha.':'Passe a tesoura nas folhas claras, fora da linha.',
  gesto(g){
    if(g.fim)return null;const ang=o=>Math.atan2(o.y-MATO[1],o.x-MATO[0]),l=g.folhas.filter(o=>o.fora&&!o.ok).sort((a,b)=>ang(a)-ang(b));if(!l.length)return null;
    const p=[l[0]];for(const o of l.slice(1)){if(p.length>7)break;if(dist(o.x,o.y,[p.at(-1).x,p.at(-1).y])<74)p.push(o)}const r=p.map(o=>[o.x+(o.x-MATO[0])*.05,o.y+(o.y-MATO[1])*.05]);return r.length>1?r:[[r[0][0]-12,r[0][1]],r[0],[r[0][0]+12,r[0][1]]];
  },
  tira(g,x,y){
    for(const o of g.folhas)if(o.fora&&!o.ok&&dist(x,y,[o.x,o.y])<g.corta){o.ok=g.time;g.n++;g.caem.push({x:o.x,y:o.y,t:g.time,k:o.k,v:(o.a)*16});if(g.caem.length>40)g.caem.shift();if(g.n%3===0){som(g,'toca','tesoura');nota(g,392*2**(g.n/g.total*12/12),.1,.05)}}
    const [,f]=FORMAS[g.forma],u=(x-MATO[0])/RAIO,v=(y-MATO[1])/RAIO;
    if(g.time-g.ai>1.6&&[0,1,2,3,4,5].every(i=>f(u+.26*Math.cos(i),v+.26*Math.sin(i)))){g.ai=g.time;if(g.hold)g.hold.corta=false;erro(g,'Cuidado! Corte só o que está fora da linha.',x,y)}
    if(g.n===g.total&&!g.fim){g.fim=g.time;acerto(g,...MATO,rosa,18);[523,659,784,1047].forEach((f,i)=>som(g,'nota',f,.28,'triangle',.1,i*.09))}
  },
  down(g,x,y,d){if(!g.fim){d.corta=true;som(g,'pop');this.tira(g,x,y)}},
  move(g,x,y,d){if(!d.corta||g.fim)return;const n=Math.max(1,Math.ceil(Math.hypot(x-d.px,y-d.py)/12));for(let i=1;i<=n&&d.corta&&!g.fim;i++)this.tira(g,ate(d.px,x,i/n),ate(d.py,y,i/n))},
  up(){},tick(g){if(g.caem.length)g.caem=g.caem.filter(f=>g.time-f.t<.9);if(g.fim&&g.vez<g.formas.length-1){if(g.time-g.fim>1.7){g.vez++;g.fim=0;this.arma(g);som(g,'pop')}}else acaba(g,1.7)},
  folha(T,x,y,k,r,a){T.local(x,y,()=>{T.dot(0,0,r,k,r*.74);T.dot(-r*.25,-r*.22,r*.4,'#ffffff24',r*.22)},1,a*.25)},
  draw(T,g,capa){
    const {box,dot,c,path}=T,t=g.time,[mx,my]=MATO;fundo(T,'tiajo','#ffffff33');
    dot(mx,420,120,'#4b6a3a40',16);path([[mx-62,366],[mx+62,366],[mx+46,426],[mx-46,426]],'#c9644a');path([[mx-62,366],[mx-20,366],[mx-16,426],[mx-46,426]],'#e5866a');box(mx-70,352,140,22,8,'#d9755a');box(mx-10,300,20,60,5,'#8a5a32');
    for(const o of g.folhas)if(o.ok==null)if(o.fora)this.folha(T,o.x,o.y,['#a8d95c','#b9e46e','#98cc50','#c5ea80'][o.k],16,o.a);
    const pul=g.fim?1+.03*Math.sin(t*9)*Math.max(0,1-(t-g.fim)):1;T.local(mx,my,()=>{for(const o of g.folhas)if(!o.fora)this.folha(T,o.x-mx,o.y-my,['#3f9a4f','#4aa85a','#358a46','#56b565'][o.k],17,o.a);if(g.fim)for(let i=0;i<9;i++){const o=g.folhas.filter(o=>!o.fora)[i*9+4];if(o)flor(T,i%5,o.x-mx,o.y-my,13*suave((t-g.fim-i*.05)/.3))}},pul);
    if(!g.fim){c.save();c.setLineDash([11,9]);path(g.linha,'#fffdf0',5,true);c.restore()}
    for(const f of g.caem){const u=t-f.t;c.save();c.globalAlpha=1-u/.9;this.folha(T,f.x+f.v*u,f.y+260*u*u,'#a8d95c',14,f.v*.1+u*9);c.restore()}
    ator(T,g,'tiajo',92,452,206,{yaw:.5,act:g.hold?.corta?'dj':''});
    if(!g.fim&&!capa){const h=g.hold?.corta?g.hold:null,x=h?h.x:mx+232,y=h?h.y:120,a=h?.32+.3*Math.abs(Math.sin(t*16)):.4;T.local(x,y,()=>{for(const s of [-1,1])T.local(0,0,()=>{box(-5,-44,10,46,5,'#dfe7f1');T.ring(0,24,13,rosa,7);box(-4,0,8,14,3,rosa)},1,s*a);dot(0,0,5,'#7f8ea3')},1,-.7);if(!h){const o=g.folhas.find(o=>o.fora&&!o.ok&&o.x>mx);if(o)T.ring(x,y,54+3*Math.sin(t*5),'#ffffffc0',4)}}
    const w=150,u=g.n/Math.max(1,g.total);box(612-w/2,432,w,22,11,'#4b6a3a55');box(612-w/2+3,435,Math.max(16,(w-6)*u),16,8,verde);T.star(612+w/2,443,18,u>=1?ouro:'#e9d9c9');
    if(g.formas.length>1)etapas(T,g.vez+(g.fim?1:0),g.formas.length,612,398);
  },
  amostra(g){g.folhas.forEach(o=>{if(o.fora&&o.x<MATO[0]){o.ok=-9;g.n++}})}
 });

 return {keys,CAES,flor,FLORES,LETRAS,VOZ,FORMAS};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Jogos54;
