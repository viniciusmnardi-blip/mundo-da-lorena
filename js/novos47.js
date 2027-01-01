// Oito brincadeiras da versão 4.7. O tabuleiro tem sempre 720 × 480 e a mesma
// geometria serve ao desenho, ao toque e à mãozinha que ensina o gesto.
const Novos47=(()=>{
 const catalog={
  quebra47:['FOTOS DA FAMÍLIA','Monte as fotos da família da Lolo. Arraste cada pedaço até o lugar dele.','obra'],
  sorvete47:['SORVETES DA TIA LÊ','Ajude a Tia Lê no balcão. Veja o pedido, monte o sorvete de baixo para cima e sirva.','receita'],
  voa47:['FESTA NO CÉU','Voe no unicórnio da Tia Bárbara. Pegue as estrelas e chegue à festa no castelo.','viagem'],
  fogos47:['FOGOS DO PAPAI','No terraço do castelo com o Papai Vini, solte os foguetes e encha o céu de luz.','arte'],
  colorir47:['ATELIÊ DE PINTURA','No ateliê da Tia Mariana, escolha uma cor e toque no desenho. Pinte do seu jeito.','arte'],
  cesta47:['POMAR DA LOLO','Leve a Lolo com a cesta. Pegue as frutas que aparecem no cartão.','letras'],
  labirinto47:['TRILHA DO TESLINHA','Leve o Teslinha pelo labirinto. Pegue os ossinhos e ache o tesouro na casinha.','obra'],
  banda47:['BANDA DO TIO MATHEUS','Suba ao palco com o Tio Matheus. Toque quando a nota chegar ao círculo.','arte']
 };
 const keys=Object.keys(catalog),tau=Math.PI*2;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(x,y,p)=>Math.hypot(x-p[0],y-p[1]);
 const faixa=n=>Array.from({length:n},(_,i)=>i);
 const ink='#4b2b52',creme='#fffaf0',rosa='#f1598c',azul='#3f93e6',ouro='#ffc23c',verde='#2fb58b',roxo='#8d63cf',laranja='#ff8b3d';
 const lab=(r,a)=>({ri:n=>Math.floor(r()*n),mix:l=>{const b=l.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}});
 const Cena=typeof Cenas52==='undefined'?null:Cenas52;
 let ambiente={capa:()=>null,perfil:()=>null,look:()=>({})};

 // ---------------------------------------------------------------- pincéis
 function tintas(c){
   const fill=k=>{c.fillStyle=k;c.fill()};
   const dot=(x,y,r,k,h=r)=>{c.beginPath();c.ellipse(x,y,Math.max(0,r),Math.max(0,h),0,0,tau);fill(k)};
   const box=(x,y,w,h,r,k)=>{c.beginPath();c.roundRect(x,y,w,h,r);fill(k)};
   const line=(x,y,u,v,w,k)=>{c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=k;c.stroke()};
   const ring=(x,y,r,k,w=5)=>{c.beginPath();c.arc(x,y,Math.max(0,r),0,tau);c.lineWidth=w;c.strokeStyle=k;c.stroke()};
   const path=(p,k,w,fechar)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(w){if(fechar)c.closePath();c.lineWidth=w;c.strokeStyle=k;c.stroke()}else{c.closePath();fill(k)}};
   const text=(s,x,y,z,k=ink,al='center')=>{c.textAlign=al;c.textBaseline='middle';c.fillStyle=k;c.font='900 '+z+'px "Baloo 2",system-ui,sans-serif';c.fillText(String(s),x,y)};
   const star=(x,y,r,k,giro=0)=>{c.beginPath();for(let i=0;i<10;i++){const a=giro+i*tau/10-Math.PI/2,q=i%2?r*.5:r;c.lineTo(x+q*Math.cos(a),y+q*Math.sin(a))}c.closePath();fill(k)};
   const heart=(x,y,s,k)=>{c.beginPath();c.moveTo(x,y+s);c.bezierCurveTo(x-s*2,y-s*.55,x-s*.55,y-s*1.5,x,y-s*.45);c.bezierCurveTo(x+s*.55,y-s*1.5,x+s*2,y-s*.55,x,y+s);fill(k)};
   const grad=(y,h,...k)=>{const g=c.createLinearGradient(0,y,0,y+h);k.forEach((v,i)=>g.addColorStop(i/(k.length-1),v));return g};
   const local=(x,y,fn,z=1,a=0)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(z,z);fn();c.restore()};
   const cloud=(x,y,r,k)=>{for(const [u,v,q]of [[-1,.12,.6],[.95,.1,.64],[-.35,-.36,.78],[.4,-.28,.7],[0,.16,.8]])dot(x+u*r,y+v*r,q*r,k)};
   const toy=(id,x,y,w,h=w,yaw=.15)=>Objetos.fit(c,Cena?.modelo(id,yaw)||Objetos.model(id,yaw),x,y,w,h);
   const gente=(...a)=>Cena?.gente(c,...a);
   const pet=(id,x,y,w,yaw=0,f=0)=>Objetos.fit(c,Bonecos.pet(id,yaw,f),x,y,w,w);
   const halo=(x,y,r,t)=>{const p=1+.06*Math.cos(t*5);ring(x,y,r*p,'#fffdf0',10);ring(x,y,r*p,ouro,5)};
   const seta=(x,y,a,z=1,k=verde)=>local(x,y,()=>{for(const [w,q]of [[17,creme],[9,k]]){line(-24,0,19,0,w,q);path([[4,-15],[20,0],[4,15]],q,w)}},z,a);
   return {c,fill,dot,box,line,ring,path,text,star,heart,grad,local,cloud,toy,gente,pet,halo,seta};
 }
 // Faíscas curtas depois de cada acerto. O limite evita acumular em telas lentas.
 const brilha=(g,x,y,k,n=9)=>{if(g.fx.length<70)for(let i=0;i<n;i++){const a=tau*i/n+i*.7;g.fx.push({x,y,vx:Math.cos(a)*(90+i%3*40),vy:Math.sin(a)*(90+i%3*40)-40,t:0,k:k||[ouro,creme,rosa][i%3]})}};
 const som=(g,...s)=>g.sons.push(s);
 const nota=(g,f,d=.22,v=.11,tipo='triangle')=>som(g,'nota',f,d,tipo,v);
 function aviso(g,texto,x,y,conta=true){if(conta)g.erros=(g.erros||0)+1;g.aviso={texto,ate:g.time+2.2,x,y,t:g.time};som(g,'no')}
 const jogos={};

 // ---------------------------------------------------------------- quebra-cabeça
 // Fotos da família: a Lolo com os pais, os avós, os tios, os primos e cachorros, e o passeio no castelo.
 const RECORTES=[[170,200,560,420],[640,88,487,365],[170,200,560,420],[150,30,812,609],[150,30,812,609]];
 const FOTOS=[null,['airton','lorena','jo','ro','vitorio','vini'],['juh','vi','barbara','matheus','lorena','mariana','le','japa','debs'],
  ['una','max','joe','romeu','kurt','lorena','alexandre','otto','aila','eduarda','teslinha','vini'],null];
 const albuns=new Map();
 // Mural com um retrato em cada pedaço. Se algum rosto ainda não chegou, usa a foto da capa.
 function album(g){
   if(g.album!==undefined)return g.album;
   const ids=FOTOS[g.level-1];g.album=null;
   if(ids&&typeof Retratos48!=='undefined'&&typeof document!=='undefined'){
     if(!albuns.has(g.level)&&ids.every(id=>Retratos48.pronto(id))){
       const cv=document.createElement('canvas'),d=cv.getContext('2d');cv.width=904;cv.height=678;const w=904/g.cols,h=678/g.rows;
       ids.forEach((id,i)=>{
         const x=i%g.cols*w,y=Math.floor(i/g.cols)*h,q=Math.max(w,h);d.save();d.beginPath();d.rect(x,y,w,h);d.clip();
         d.fillStyle=['#ffd6e4','#cfe8ff','#fff0c2','#d9f5dc','#e6dcff'][i%5];d.fillRect(x,y,w,h);d.drawImage(Retratos48.imagem(id),x+(w-q)/2,y+(h-q)/2,q,q);d.restore();
       });
       d.strokeStyle='#fffaf0';d.lineWidth=7;for(let i=1;i<g.cols;i++){d.beginPath();d.moveTo(i*w,0);d.lineTo(i*w,678);d.stroke()}for(let i=1;i<g.rows;i++){d.beginPath();d.moveTo(0,i*h);d.lineTo(904,i*h);d.stroke()}
       albuns.set(g.level,cv);
     }
     g.album=albuns.get(g.level)||null;
   }
   return g.album;
 }
 const figura=g=>{const a=album(g);return a?[a,0,0,904,678]:ambiente.capa()?.naturalWidth?[ambiente.capa(),...RECORTES[g.level-1]]:null};
 const GRADES=[[2,2],[3,2],[3,3],[4,3],[5,3]];
 const quadro={x:28,y:68,w:452,h:339},bandejaX=506;
 jogos.quebra47={
  FOTOS,
  create(g,{ri,mix}){
    const [cols,rows]=GRADES[g.level-1];
    Object.assign(g,{cols,rows,w:quadro.w/cols,h:quadro.h/rows,recorte:RECORTES[g.level-1]});
    const lados=faixa((cols+1)*(rows+1)*2).map(()=>ri(2)?1:-1);
    g.pecas=faixa(cols*rows).map(i=>{
      const cx=i%cols,cy=Math.floor(i/cols),id=(x,y,v)=>lados[((y*(cols+1)+x)*2+v)%lados.length];
      return {i,cx,cy,ok:false,x:quadro.x+(cx+.5)*g.w,y:quadro.y+(cy+.5)*g.h,
        abas:[cy?id(cx,cy,0):0,cx<cols-1?id(cx+1,cy,1):0,cy<rows-1?-id(cx,cy+1,0):0,cx?-id(cx,cy,1):0]};
    });
    g.fila=mix(faixa(cols*rows));g.vagas=faixa(Math.min(6,g.fila.length)).map(()=>g.fila.shift());g.n=0;
  },
  vaga(g,k){const linhas=Math.ceil(g.vagas.length/2);return [bandejaX+52+(k%2)*102,238+(Math.floor(k/2)-(linhas-1)/2)*128]},
  // As abas saem para fora do pedaço: contam na medida para nada escapar do cartão.
  zoom:g=>{const aba=.42*Math.min(g.w,g.h);return Math.min(1,88/(g.w+aba),106/(g.h+aba))},
  hint:g=>g.level<4?'Arraste o pedaço até o lugar dele.':'Procure onde cada pedaço continua o desenho.',
  gesto(g){const k=g.vagas.findIndex(i=>i!=null);const p=g.pecas[g.vagas[k]];return p&&[this.vaga(g,k),[p.x,p.y]]},
  down(g,x,y,d){
    const k=g.vagas.findIndex((i,k)=>i!=null&&Math.abs(x-this.vaga(g,k)[0])<51&&Math.abs(y-this.vaga(g,k)[1])<62);
    if(k>=0){d.vaga=k;d.p=g.pecas[g.vagas[k]];som(g,'pop')}
  },
  up(g,x,y,d){
    if(!d.p)return;
    const p=d.p,perto=Math.hypot(x-p.x,y-p.y)<Math.min(g.w,g.h)*.5+14;
    if(!perto){if(x<bandejaX-20)aviso(g,'Olhe a figura de fundo e tente outro lugar.',x,y);g.volta={p,k:d.vaga,x,y,t:g.time};return}
    p.ok=true;p.t=g.time;g.n++;g.vagas[d.vaga]=g.fila.shift()??null;brilha(g,p.x,p.y);nota(g,392*2**(g.n/12));
    if(g.n===g.pecas.length)g.fim=g.time;
  },
  tick(g){if(g.fim&&g.time-g.fim>1.1)g.win=true},
  borda(c,g,p){
    // Contorno com encaixes arredondados. As quinas ficam no centro 0,0.
    const w=g.w/2,h=g.h/2,r=Math.min(g.w,g.h)*.13;
    const lado=(ax,ay,bx,by,s,nx,ny)=>{
      if(!s){c.lineTo(bx,by);return}
      const mx=(ax+bx)/2,my=(ay+by)/2,dx=(bx-ax)/Math.hypot(bx-ax,by-ay),dy=(by-ay)/Math.hypot(bx-ax,by-ay),q=r*.62,o=s*r*1.15;
      c.lineTo(mx-dx*q,my-dy*q);
      c.bezierCurveTo(mx-dx*r*1.7+nx*o*1.9,my-dy*r*1.7+ny*o*1.9,mx+dx*r*1.7+nx*o*1.9,my+dy*r*1.7+ny*o*1.9,mx+dx*q,my+dy*q);
      c.lineTo(bx,by);
    };
    c.beginPath();c.moveTo(-w,-h);
    lado(-w,-h,w,-h,p.abas[0],0,-1);lado(w,-h,w,h,p.abas[1],1,0);lado(w,h,-w,h,p.abas[2],0,1);lado(-w,h,-w,-h,p.abas[3],-1,0);
    c.closePath();
  },
  peca(T,g,p,x,y,z=1,solta=false){
    const {c}=T,fig=figura(g);
    c.save();c.translate(x,y);c.scale(z,z);
    if(solta){c.save();c.translate(3/z,7/z);this.borda(c,g,p);T.fill('#4b2b5238');c.restore()}
    this.borda(c,g,p);c.save();c.clip();
    T.fill(['#ffd6e4','#d5ecff','#fff0c2','#d9f5dc'][p.i%4]);
    if(fig)c.drawImage(...fig,quadro.x-p.x,quadro.y-p.y,quadro.w,quadro.h);
    c.restore();this.borda(c,g,p);c.lineWidth=solta?3.5/z:1.5;c.strokeStyle=solta?'#fffdf5':'#ffffff8c';c.stroke();
    c.restore();
  },
  draw(T,g,capa){
    const {c,box}=T,q=quadro,fig=figura(g);
    box(0,0,720,480,0,T.grad(0,480,'#cdb7f2','#f8cfe0'));
    for(let i=0;i<14;i++)T.heart(26+i*53,28+(i%2)*430,9,'#ffffff4a');
    box(q.x-15,q.y-9,q.w+30,q.h+34,22,'#8b4c3a');box(q.x-15,q.y-15,q.w+30,q.h+30,22,'#d68a56');box(q.x-7,q.y-7,q.w+14,q.h+14,12,'#fff6e4');
    if(fig){c.save();c.globalAlpha=capa?1:[.46,.36,.28,.2,.16][g.level-1];c.drawImage(...fig,q.x,q.y,q.w,q.h);c.restore()}
    if(!g.fim)for(const p of g.pecas)if(!p.ok){c.save();c.translate(p.x,p.y);this.borda(c,g,p);c.lineWidth=2;c.setLineDash([7,6]);c.strokeStyle='#8d63cf80';c.stroke();c.restore()}
    for(const p of g.pecas)if(p.ok){const u=clamp((g.time-p.t)/.28,0,1);this.peca(T,g,p,p.x,p.y,1+.08*Math.sin(Math.PI*u))}
    if(g.fim&&fig){
      const u=clamp((g.time-g.fim)/.9,0,1);c.save();c.beginPath();c.rect(q.x,q.y,q.w,q.h);c.clip();c.globalAlpha=u;c.drawImage(...fig,q.x,q.y,q.w,q.h);
      c.globalAlpha=.55;c.beginPath();const x=q.x-160+u*(q.w+240);c.moveTo(x,q.y);c.lineTo(x+70,q.y);c.lineTo(x-10,q.y+q.h);c.lineTo(x-80,q.y+q.h);T.fill('#fff');c.restore();
    }
    box(bandejaX-10,46,214,392,26,'#b06a4c');box(bandejaX-10,40,214,392,26,'#ffeccb');
    const z=this.zoom(g);
    g.vagas.forEach((i,k)=>{
      const [x,y]=this.vaga(g,k);box(x-47,y-57,94,114,18,'#fffaf0');
      if(i==null){T.star(x,y,17,'#f1d9b5');return}
      if(g.hold?.p?.i===i||g.volta?.p.i===i)return;
      this.peca(T,g,g.pecas[i],x,y,z,true);
    });
    if(g.volta){
      const v=g.volta,u=clamp((g.time-v.t)/.26,0,1),[a,b]=this.vaga(g,v.k),e=u*(2-u);
      this.peca(T,g,v.p,v.x+(a-v.x)*e,v.y+(b-v.y)*e,1+(z-1)*e,true);if(u===1)g.volta=null;
    }
    if(g.hold?.p){const d=g.hold;this.peca(T,g,d.p,d.x,d.y-10,1.03,true)}
    box(bandejaX+40,14,114,40,20,creme);T.text(g.n+' / '+g.pecas.length,bandejaX+97,35,23);
  }
 };

 // ---------------------------------------------------------------- sorveteria
 const SABORES=[['morango','#ff86ab','#ffd0de','morango'],['chocolate','#8a5138','#bd8463','chocolate'],['creme','#fff0c4','#fffdf0','leite'],['pera','#a8d86c','#dcf5b9','pera'],['uva','#a287ee','#d9ccff','uva']];
 const COBERTURAS=['calda','granulado','cereja'];
 const FREGUESES=['una','coelho','otto','gato','teslinha','raposa','aila','joe'];
 const suporte=[424,214],freguesP=[112,236];
 jogos.sorvete47={
  create(g,{ri,mix}){
    const total=[1,2,2,3,3][g.level-1],bolas=[2,2,3,3,4][g.level-1],sabores=[3,3,4,5,5][g.level-1];
    const clientes=mix(FREGUESES);
    g.sabores=mix(faixa(5)).slice(0,sabores);
    g.pedidos=faixa(total).map(i=>{
      const pilha=[];while(pilha.length<Math.max(1,bolas-(total>2&&i===0?1:0))){const s=g.sabores[ri(sabores)];if(pilha.at(-1)!==s||ri(3)===0)pilha.push(s)}
      return {quem:clientes[i],casca:g.level>1?ri(2):0,pilha,topo:g.level>1?ri(g.level>2?3:2):-1};
    });
    g.cliente=0;g.chegou=0;this.limpar(g);g.feitos=0;g.total=total;
  },
  limpar(g){g.casca=-1;g.pilha=[];g.topo=-1;g.saiu=null},
  pedido:g=>g.pedidos[g.cliente],
  fase(g){const p=this.pedido(g);return g.saiu?'saindo':g.casca<0?'casca':g.pilha.length<p.pilha.length?'bola':p.topo>=0&&g.topo<0?'topo':'servir'},
  opcoes(g){const f=this.fase(g);return f==='casca'?(g.level>1?[0,1]:[0]):f==='bola'?g.sabores:f==='topo'?(g.level>2?[0,1,2]:[0,1]):[]},
  lugar:(g,i,n)=>[360+(i-(n-1)/2)*Math.min(150,640/n),412],
  certo(g){const p=this.pedido(g),f=this.fase(g);return f==='casca'?p.casca:f==='bola'?p.pilha[g.pilha.length]:p.topo},
  alto:g=>[suporte[0],suporte[1]-g.pilha.length*36],
  hint(g){
    const f=this.fase(g),p=this.pedido(g);
    return f==='casca'?'Pegue '+(p.casca?'o copinho':'a casquinha')+' do pedido.':f==='bola'?'Agora, uma bola de '+SABORES[p.pilha[g.pilha.length]][0]+'.':
      f==='topo'?['Ponha a calda por cima.','Ponha o granulado por cima.','Ponha a cereja no topo.'][p.topo]:f==='servir'?'Leve o sorvete até o cliente.':'Que delícia!';
  },
  gesto(g){
    const f=this.fase(g);if(f==='saindo'||g.time-g.chegou<.5)return null;
    if(f==='servir')return [[suporte[0],suporte[1]+10],freguesP];
    const o=this.opcoes(g);return [this.lugar(g,o.indexOf(this.certo(g)),o.length),this.alto(g)];
  },
  down(g,x,y,d){
    const f=this.fase(g);
    if(f==='servir'){if(Math.abs(x-suporte[0])<100&&y>40&&y<340){d.leva=true;som(g,'pop')}return}
    const o=this.opcoes(g),i=o.findIndex((_,i)=>dist(x,y,this.lugar(g,i,o.length))<74);
    if(i>=0){d.op=o[i];d.f=f;som(g,'pop')}
  },
  up(g,x,y,d){
    if(d.leva){
      if(dist(x,y,freguesP)<150){g.saiu=g.time;brilha(g,112,170,rosa,12);g.feitos++;[523,659,784].forEach((f,i)=>som(g,'nota',f,.25,'triangle',.1,i*.09))}
      return;
    }
    if(d.op==null)return;
    const tocou=dist(x,y,[d.ox,d.oy])<26;
    if(!tocou&&(Math.abs(x-suporte[0])>125||y>350))return;
    if(d.op!==this.certo(g)){aviso(g,'Olhe o balão do pedido.',330,70);return}
    if(d.f==='casca')g.casca=d.op;else if(d.f==='bola')g.pilha.push(d.op);else g.topo=d.op;
    g.pos=g.time;brilha(g,...this.alto(g),null,7);nota(g,392*2**((g.pilha.length*2+(g.topo>=0?5:0))/12));
  },
  tick(g){
    if(g.saiu&&g.time-g.saiu>1.5){
      if(++g.cliente>=g.total){g.cliente=g.total-1;g.win=true;return}
      this.limpar(g);g.chegou=g.time;
    }
  },
  sorvete(T,s,x,y,z=1){
    const {c,dot,box,path}=T;
    T.local(x,y,()=>{
      if(s.casca===0){
        path([[-33,-6],[33,-6],[3,92],[-3,92]],'#d58a3c');path([[-28,-4],[24,-4],[-1,84]],'#f3b45c');
        for(let i=0;i<4;i++){T.line(-26+i*13,-2,-2+i*4,60-i*3,2.5,'#c07a30');T.line(26-i*13,-2,2-i*4,60-i*3,2.5,'#c07a30')}
        box(-38,-14,76,15,7,'#eaa04a');
      }else if(s.casca===1){
        path([[-40,-8],[40,-8],[28,78],[-28,78]],'#3f93e6');path([[-34,-6],[12,-6],[4,76],[-24,76]],'#6fb4f6');
        for(let i=-2;i<=2;i++)T.star(i*14,30+(i%2)*12,6,'#fff9');box(-44,-16,88,15,7,creme);
      }
      s.pilha.forEach((k,i)=>{
        const yy=-30-i*36,r=36-i*1.5,[,cor,luz]=SABORES[k];
        for(let j=-2;j<=2;j++)dot(j*r*.42,yy+r*.62,r*.26,cor);
        dot(0,yy,r,cor);dot(-r*.3,yy-r*.32,r*.42,luz+'b0');dot(-r*.38,yy-r*.42,r*.16,'#ffffffcc');
        for(let j=0;j<4;j++)dot(r*.55*Math.cos(j*2.1+k),yy+r*.4*Math.sin(j*1.7+k),2.6,luz);
      });
      const t=-30-(s.pilha.length-1)*36;
      if(s.topo===0){c.beginPath();c.moveTo(-34,t-2);c.bezierCurveTo(-30,t-44,30,t-44,34,t-2);c.quadraticCurveTo(26,t+18,20,t);c.quadraticCurveTo(12,t+22,4,t+2);c.quadraticCurveTo(-6,t+24,-14,t+2);c.quadraticCurveTo(-24,t+16,-34,t-2);T.fill('#a3283f');dot(-12,t-22,8,'#ff8ea0a0',5)}
      if(s.topo===1)for(let j=0;j<14;j++){const a=j*2.4,r=8+j%5*6;T.local(r*Math.cos(a),t-14+r*.6*Math.sin(a),()=>box(-6,-2,12,5,2.5,[rosa,ouro,azul,verde][j%4]),1,a)}
      if(s.topo===2){T.line(2,t-46,14,t-66,4,'#5a8c3a');dot(0,t-40,13,'#d6203f');dot(-4,t-45,4,'#ffb3bf')}
    },z);
  },
  opcao(T,f,k,x,y,z=1){
    const {box,dot}=T;
    if(f==='casca')this.sorvete(T,{casca:k,pilha:[],topo:-1},x,y-26,.72*z);
    if(f==='bola'){
      const [,cor,luz,fruta]=SABORES[k];
      T.local(x,y,()=>{box(-50,-8,100,46,14,'#7f8ea3');box(-50,-12,100,46,14,'#d8e2ec');dot(0,-12,48,'#93a4b8',18);dot(0,-14,43,cor,15);dot(-9,-24,24,cor,15);dot(-15,-29,9,luz,5);T.toy(fruta,24,16,38)},z);
    }
    if(f==='topo')T.local(x,y,()=>{
      if(k===0){box(-20,-34,40,66,12,'#a3283f');box(-12,-48,24,18,5,creme);box(-14,-12,28,28,8,'#ffd0d6');T.heart(0,0,7,'#a3283f')}
      if(k===1){box(-24,-34,48,66,12,'#fff');box(-24,-34,48,18,8,azul);for(let j=0;j<9;j++)box(-17+j%3*13,-8+Math.floor(j/3)*11,9,5,2,[rosa,ouro,verde][j%3])}
      if(k===2){T.toy('cereja',0,0,76)}
    },z);
  },
  draw(T,g,capa){
    const {box,dot,text,c}=T,p=this.pedido(g),f=this.fase(g),t=g.time;
    box(0,0,720,480,0,T.grad(0,330,'#ffd6e3','#fff3df'));
    for(let i=0;i<10;i++)box(i*74-8,0,37,330,0,'#ffffff48');
    for(let i=0;i<12;i++){box(i*62-10,-12,62,54,0,i%2?'#ff8fb0':'#fffaf0');dot(i*62+21,42,31,i%2?'#ff8fb0':'#fffaf0',14)}
    const sai=g.saiu?clamp((t-g.saiu-.7)/.8,0,1):0,entra=clamp((t-g.chegou)/.5,0,1),px=freguesP[0]-190*(1-entra)*(1-entra)-230*sai*sai;
    dot(px,316,78,'#8a5d5244',13);T.pet(p.quem,px,232+(g.saiu?-12*Math.abs(Math.sin(t*9)):3*Math.sin(t*2.4)),178,g.saiu?0:-.35,Math.floor(t*2)%2);
    if(g.saiu)this.sorvete(T,p,px+66,206,.62);
    if(!g.saiu&&entra>.9){
      dot(214,170,9,creme);dot(228,156,13,creme);box(232,56,118,212,30,creme);
      this.sorvete(T,p,291,190-Math.min(0,(p.pilha.length-3)*10),p.pilha.length>3?.76:.86);
      if(!capa){
        // O anel marca no balão a parte da vez. Depois de um engano ele cresce para chamar o olhar.
        const z=p.pilha.length>3?.76:.86,y0=190-Math.min(0,(p.pilha.length-3)*10),erro=g.aviso&&g.aviso.ate>t,mais=erro?7*Math.abs(Math.sin(t*7)):0;
        if(f==='bola')T.halo(291,y0+(-30-g.pilha.length*36)*z,29+mais,t);
        else if(f==='casca'&&g.level>1)T.halo(291,y0+30*z,44+mais,t);
        else if(f==='topo')T.halo(291,y0+(-46-(p.pilha.length-1)*36)*z,27+mais,t);
      }
    }
    dot(610,318,62,'#8a5d5244',11);if(Cena)T.gente('le',604,322,214,{yaw:-.35,act:'carry',f:Math.floor(t*1.6)%2,t,alegre:!!g.saiu,erro:g.aviso&&g.aviso.ate-1.5>t,sombra:false});else Objetos.fit(c,Bonecos.person('lorena',ambiente.look(),-.35),610,214+2*Math.sin(t*2.1),150,206);
    box(0,322,720,158,0,'#c97b57');box(0,316,720,24,8,'#ffdfae');box(0,338,720,142,0,T.grad(338,142,'#f0a878','#dd875c'));
    ['rosquinhaMorango','rosquinhaCacau','rosquinha'].forEach((r,i)=>T.toy(r,688,320-i*15,56));
    dot(suporte[0],326,64,'#8a5d5240',10);box(suporte[0]-9,286,18,40,6,'#8f9db1');dot(suporte[0],326,44,'#aab7c9',9);T.ring(suporte[0],272,25,'#aab7c9',8);
    const meu={casca:g.casca,pilha:g.pilha,topo:g.topo},pop=1+.07*Math.sin(Math.PI*clamp((t-(g.pos??-9))/.3,0,1));
    if(!g.saiu&&!g.hold?.leva){
      if(g.casca>=0)this.sorvete(T,meu,suporte[0],suporte[1]+10,pop);
      else{c.save();c.globalAlpha=.3;this.sorvete(T,{casca:p.casca,pilha:[],topo:-1},suporte[0],suporte[1]+10);c.restore()}
      if(!capa&&f==='servir'){T.halo(suporte[0],suporte[1],118,t);T.seta(suporte[0]-150-8*Math.sin(t*5),suporte[1]-60,Math.PI,1.1)}
    }
    const o=this.opcoes(g);
    o.forEach((k,i)=>{
      const [x,y]=this.lugar(g,i,o.length);box(x-61,y-55,122,118,24,'#8a4a3b55');box(x-61,y-60,122,118,24,creme);
      if(g.hold?.op===k&&g.hold.f===f)return;this.opcao(T,f,k,x,y);
    });
    if(g.hold?.op!=null)this.opcao(T,g.hold.f,g.hold.op,g.hold.x,g.hold.y-18,1.1);
    if(g.hold?.leva)this.sorvete(T,meu,g.hold.x,g.hold.y-10,.95);
    for(let i=0;i<g.total;i++){dot(684-i*38,70,16,creme);T.heart(684-i*38,71,8,i<g.feitos?rosa:'#e6d3cd')}
  }
 };

 // ---------------------------------------------------------------- unicórnio
 jogos.voa47={
  create(g,{ri}){
    g.r=ri;g.total=6+g.level*2;g.n=0;g.x=0;g.y=240;g.alvo=240;g.vy=0;g.turbo=0;g.tonto=0;g.itens=[];g.prox=430;g.amigos=[];g.k=0;g.rastro=[];
    g.vel=128+g.level*15;while(g.itens.length<7)this.criar(g);
  },
  criar(g){
    const r=g.r,k=g.k++,x=g.prox,L=g.level,antes=g.itens.at(-1)?.y??240;
    // Cada item fica longe da altura do anterior: é preciso subir ou descer para pegar.
    const passo=78+L*13+r(34);let y=antes+(r(2)?passo:-passo);if(y<92||y>340)y=antes+(antes>216?-passo:passo);y=clamp(y,92,340);
    const tipo=L>=2&&k%6===4?'arco':L>=3&&k%5===3?'nuvem':L>=4&&k%7===5?'amigo':'estrela';
    g.itens.push({x,y,tipo,k});g.prox+=(tipo==='nuvem'?175:195)-L*4;
    // Depois de uma nuvem escura há sempre uma estrela longe dela.
    if(tipo==='nuvem')g.itens.push({x:x+20,y:clamp(y>216?y-165:y+165,92,340),tipo:'estrela',k});
  },
  px:176,
  hint:g=>g.fim?'Chegamos ao castelo!':g.tonto>g.time?'Desvie das nuvens escuras!':g.level<3?'Deslize o dedo para voar até as estrelas.':'Pegue as estrelas e desvie das nuvens escuras.',
  gesto(g){
    if(g.fim)return null;
    const p=g.itens.find(i=>!i.ok&&i.tipo!=='nuvem'&&i.x-g.x>this.px-10);
    return p&&Object.assign([[this.px+34,p.y]],{seguir:true,segurar:320});
  },
  down(g,x,y,d){d.voa=true;g.alvo=clamp(y,62,412)},
  move(g,x,y,d){if(d.voa)g.alvo=clamp(y,62,412)},
  up(){},
  tick(g,dt){
    // Quem voa é a criança: sem o dedo na tela o unicórnio plana devagar até as nuvens.
    const voa=!!g.hold?.voa;if(!voa&&!g.fim)g.alvo=Math.min(418,g.y+64);
    const v=g.fim?90:g.vel*(g.turbo>g.time?1.75:g.tonto>g.time?.5:1)*(voa?1:.55);
    g.x+=v*dt;const antes=g.y;g.y+=(g.alvo-g.y)*(1-Math.exp(-dt*(voa||g.fim?9:1.1)));g.vy+=((g.y-antes)/Math.max(dt,.001)-g.vy)*.25;
    g.rastro.push([g.x+this.px-46,g.y+14,g.time]);while(g.rastro.length&&g.time-g.rastro[0][2]>.75)g.rastro.shift();
    if(g.fim){g.alvo=300;if(g.time-g.fim>2.4)g.win=true;return}
    for(const i of g.itens){
      if(i.ok)continue;const dx=i.x-g.x-this.px,d=Math.hypot(dx,i.y-g.y);
      if(d>(i.tipo==='nuvem'?52:i.tipo==='arco'?66:60))continue;
      i.ok=true;
      if(i.tipo==='nuvem'){g.tonto=g.time+1.1;g.alvo=clamp(g.y+(g.y<i.y?-70:70),70,400);som(g,'no');continue}
      if(i.tipo==='arco'){g.turbo=g.time+1.5;[523,659,784,1047].forEach((f,k)=>som(g,'nota',f,.18,'sine',.09,k*.06));brilha(g,this.px+40,i.y,null,12);continue}
      if(i.tipo==='amigo')g.amigos.push(['coruja','coelho','gato'][g.amigos.length%3]);
      g.n++;brilha(g,this.px+30,i.y,ouro);nota(g,440*2**([0,2,4,7,9,12,14,16][g.n%8]/12));
      if(g.n>=g.total){g.fim=g.time;return}
    }
    g.itens=g.itens.filter(i=>i.x-g.x>-120);while(g.itens.length<8)this.criar(g);
  },
  draw(T,g){
    const {box,dot,c,star}=T,t=g.time,L=g.level,noite=L===5,tarde=L===4;
    box(0,0,720,480,0,T.grad(0,480,...(noite?['#2b2566','#6a4aa8','#d98bc4']:tarde?['#ff9e8a','#ffd0a8','#fff0cf']:['#6cc4f5','#bfeaff','#fff3e2'])));
    if(noite)for(let i=0;i<34;i++)star((i*97-g.x*.05%720+1440)%720,(i*53)%300+10,1.8+Math.sin(t*2+i),'#fffbe0');
    dot(612,82,54,noite?'#fff6d822':'#fff3b055');dot(612,82,40,noite?'#fff6d8':'#ffe07a');
    // Três camadas com velocidades próprias dão a sensação de profundidade.
    const rep=(passo,v,fn)=>{const o=(g.x*v)%passo;for(let i=-1;i<720/passo+2;i++)fn(i*passo-o,i+Math.floor(g.x*v/passo))};
    rep(230,.12,(x,i)=>T.cloud(x,90+((i*67)%5+5)%5*22,40,noite?'#8f7cc955':'#ffffff8c'));
    rep(170,.25,(x,i)=>dot(x,470,150,noite?'#4a3d8f':tarde?'#e89a9a':'#9ed8b4',96+((i%3+3)%3)*20));
    rep(120,.45,(x,i)=>{const k=((i%4)+4)%4;dot(x,486,96,noite?'#38337a':tarde?'#cf7f8d':'#74c08e',66);T.toy(['tree1','tree2','tree7','tree1'][k],x,424,64+k*6)});
    rep(150,.8,(x,i)=>T.cloud(x,494,66,noite?'#cdb8f0':'#fffdf8'));
    // Balões da festa sobem devagar pelo caminho.
    c.save();c.globalAlpha=.55;rep(310,.34,(x,i)=>T.toy('baloes',x,150+((i*83)%4+4)%4*46+8*Math.sin(t*1.4+i),52));c.restore();
    if(g.fim){
      const u=clamp((t-g.fim)/1.6,0,1),x=860-300*u*(2-u);T.toy('castelinho',x,318,250);T.toy('baloes',x-92,226,84);T.toy('baloes',x+96,236,84);
      T.gente('barbara',x-104,430,124,{yaw:-.3,alegre:true,t});T.toy('bolo',x+104,404,62);
    }
    for(const i of g.itens){
      const x=i.x-g.x,b=4*Math.sin(t*3+i.k);if(x<-90||x>800||i.ok&&i.tipo!=='nuvem')continue;
      if(i.tipo==='estrela'){dot(x,i.y+b,38,'#fff6b34d');T.toy('estrela',x,i.y+b,58,58,.15+.5*Math.sin(t*2+i.k))}
      if(i.tipo==='arco')['#ff6b8a','#ffb347','#ffe36b','#7ddc8a','#74b9ff','#b98cf0'].forEach((k,j)=>{c.beginPath();c.arc(x,i.y+34,64-j*7,Math.PI,tau);c.lineWidth=7.4;c.strokeStyle=k;c.stroke()});
      if(i.tipo==='nuvem'){T.cloud(x,i.y+b,43,'#5d5a80');T.cloud(x-3,i.y-5+b,40,'#8683ad');T.path([[x+4,i.y-8+b],[x-14,i.y+20+b],[x,i.y+18+b],[x-7,i.y+42+b],[x+18,i.y+10+b],[x+4,i.y+12+b],[x+13,i.y-8+b]],'#ffe15c')}
      if(i.tipo==='amigo'){T.dot(x,i.y+b,44,'#ffffff73');T.ring(x,i.y+b,44,'#ffffffc4',3);T.pet('coruja',x,i.y+b,62)}
    }
    const cores=['#ff6b8a','#ffb347','#ffe36b','#7ddc8a','#74b9ff','#b98cf0'];
    if(g.rastro.length>2)cores.forEach((k,j)=>{c.beginPath();g.rastro.forEach(([x,y],i)=>c.lineTo(x-g.x,y+(j-2.5)*5));c.lineWidth=5.4;c.strokeStyle=k+(g.turbo>t?'':'9c');c.stroke()});
    g.amigos.slice(-3).forEach((a,i)=>{const q=g.rastro[Math.max(0,g.rastro.length-14-i*14)];if(q)T.pet(a,q[0]-g.x-34-i*30,q[1]-8+4*Math.sin(t*5+i),46,-.5)});
    const bate=Math.sin(t*(g.turbo>t?19:11)),x=this.px,y=g.y+(g.hold?0:4*Math.sin(t*2.4)),a=clamp(g.vy/760,-.34,.34)+(g.tonto>t?.16*Math.sin(t*26):0);
    dot(x,456,54,'#40306026',9);
    T.local(x,y,()=>{
      const asa=(s,k)=>{c.beginPath();c.moveTo(-6,0);c.quadraticCurveTo(-38,-34*s-22*bate*s,-66,-16*s-48*bate*s);c.quadraticCurveTo(-52,2-20*bate*s,-44,8-8*bate*s);c.quadraticCurveTo(-28,16,-6,14);T.fill(k)};
      T.local(-8,-6,()=>asa(.8,'#f3b9dc'));
      Objetos.fit(c,Bonecos.pet('unicornio',-1.3,Math.floor(t*6)%2),0,10,142,124);
      Objetos.fit(c,Bonecos.person('lorena',ambiente.look(),-1.3),-12,-36,70,82);
      T.local(-4,8,()=>{asa(1,'#fff');c.lineWidth=2.5;c.strokeStyle='#e9a7cf';c.stroke()});
    },1,a);
    if(!g.hold&&!g.fim&&!g.win&&t>.5){
      const p=this.gesto(g)?.[0];
      if(p){const d=Math.sign(p[1]-y)||-1;T.halo(x+4,y,72,t);T.seta(x+4,y+d*(96+6*Math.sin(t*5)),d*Math.PI/2,1.05,rosa)}
    }
    box(14,14,150,44,22,'#ffffffe6');T.toy('estrela',42,36,34);T.text(Math.min(g.n,g.total)+' / '+g.total,104,37,24);
    box(178,24,380,22,11,'#ffffff80');box(181,27,Math.max(16,374*g.n/g.total),16,8,ouro);T.toy('castelinho',574,32,46);
  }
 };

 // ---------------------------------------------------------------- fogos
 const FOGOS=[['rosa','#ff5d8f'],['azul','#4aa8ff'],['dourado','#ffc93c'],['verde','#4fd68d']];
 const marcaFogo=(T,k,x,y,r,cor=creme)=>k===0?T.heart(x,y,r*.72,cor):k===1?T.box(x-r*.74,y-r*.74,r*1.48,r*1.48,r*.3,cor):k===2?T.star(x,y,r,cor):T.path([[x,y-r],[x+r,y+r*.75],[x-r,y+r*.75]],cor);
 jogos.fogos47={
  create(g,{ri,mix}){
    const L=g.level;g.tipos=[2,3,3,4,4][L-1];g.total=[4,5,6,6,7][L-1];g.n=0;
    g.ordem=[];while(g.ordem.length<g.total){const k=ri(g.tipos);if(k!==g.ordem.at(-1)||ri(4)===0)g.ordem.push(k)}
    g.medir=L>=3;g.memoria=L>=4;g.forca=0;g.voando=[];g.brasas=[];g.explodiu=[];g.alvoF=.72;g.fase=g.memoria?'olhar':'soltar';g.desde=0;g.bloco=0;g.piscou=-1;
  },
  lugar:(g,i)=>[360+(i-(g.tipos-1)/2)*150,398],
  tam:g=>g.level===4?2:3,
  hint(g){
    if(g.fase==='final')return 'Feliz Ano-Novo! Toque no céu para soltar mais fogos.';
    if(g.fase==='olhar')return 'Veja a ordem das luzes.';
    if(g.fase==='esperar')return 'Olha o céu!';
    const cor=FOGOS[g.ordem[g.n]][0];
    if(g.memoria)return 'Solte os foguetes na mesma ordem.';
    return g.medir?'Segure o foguete '+cor+'. Solte quando a luz chegar à estrela.':'Puxe para cima o foguete '+cor+'.';
  },
  gesto(g){
    if(g.fase==='final')return [[360+140*Math.sin(g.time*3),160]];
    if(g.fase!=='soltar')return null;
    const [x,y]=this.lugar(g,g.ordem[g.n]);
    return g.medir?Object.assign([[x,y]],{segurar:900}):[[x,y],[x,y-170]];
  },
  down(g,x,y,d){
    if(g.fase==='final'){this.estoura(g,x,Math.min(y,330),Math.floor(g.time*7)%4);return}
    if(g.fase!=='soltar')return;
    const i=faixa(g.tipos).findIndex(i=>Math.abs(x-this.lugar(g,i)[0])<70&&Math.abs(y-this.lugar(g,i)[1])<88);
    if(i<0)return;
    if(i!==g.ordem[g.n]){aviso(g,g.memoria?'Vamos olhar a ordem de novo?':'Procure o foguete igual ao do cartão.',x,y-90);if(g.memoria){g.n=g.bloco;g.fase='olhar';g.desde=g.time+.9}return}
    d.i=i;g.forca=0;d.inicio=g.time;
  },
  up(g,x,y,d){
    if(d.i==null)return;
    const subiu=d.oy-y>70,[a,b]=this.lugar(g,d.i);
    if(g.medir){
      const f=g.forca;g.forca=0;
      if(f<.18)return;
      const bom=Math.abs(f-g.alvoF)<[.3,.3,.24,.22,.18][g.level-1];
      g.voando.push({x:a,y:b-40,de:b-40,ate:bom?120:300-f*120,t:g.time,k:d.i,bom});
      if(!bom){aviso(g,f<g.alvoF?'Segure mais um pouquinho.':'Passou da estrela. Solte antes.',a,250);return}
    }else{if(!subiu){g.pulinho={i:d.i,t:g.time};return}g.voando.push({x:a,y:b-40,de:b-40,ate:110+(g.n%3)*28,t:g.time,k:d.i,bom:true})}
    som(g,'nota',300,.5,'sine',.05);g.n++;
    if(g.n===g.total){g.fase='esperar';g.desde=g.time}
    else if(g.memoria&&(g.n-g.bloco)>=this.tam(g)){g.bloco=g.n;g.fase='olhar';g.desde=g.time+1.1}
  },
  cancelar(g){g.forca=0},
  estoura(g,x,y,k,bom=true){
    const cor=FOGOS[k][1],n=bom?34:12;
    if(g.brasas.length<420)for(let i=0;i<n;i++){
      let a=i*tau/n,v=bom?150:70;
      if(k===0&&bom){const q=a,hx=16*Math.sin(q)**3,hy=-(13*Math.cos(q)-5*Math.cos(2*q)-2*Math.cos(3*q)-Math.cos(4*q));g.brasas.push({x,y,vx:hx*10,vy:hy*10,t:0,k:cor});continue}
      if(k===2&&bom)v*=i%2?.62:1.2;if(k===1&&bom){const m=Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)));v/=m*1.05}if(k===3&&bom)v*=.55+.5*((i%3)/2);
      g.brasas.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,k:i%5===0?'#fff':cor});
    }
    if(bom)g.explodiu.push({x,y,t:g.time,k});som(g,'nota',bom?[523,587,659,784][k]:200,.5,'triangle',.1);som(g,'chiado');
  },
  tick(g,dt){
    if(g.hold?.i!=null&&g.medir)g.forca=Math.min(1,g.forca+dt*(.62+g.level*.05));
    for(const f of g.voando){const u=clamp((g.time-f.t)/.62,0,1);f.y=f.de+(f.ate-f.de)*(u*(2-u));if(u===1){f.fim=true;this.estoura(g,f.x,f.y,f.k,f.bom)}}
    g.voando=g.voando.filter(f=>!f.fim);
    for(const b of g.brasas){b.t+=dt;b.vx*=1-dt*1.5;b.vy=b.vy*(1-dt*1.5)+46*dt;b.x+=b.vx*dt;b.y+=b.vy*dt}
    g.brasas=g.brasas.filter(b=>b.t<1.45);g.explodiu=g.explodiu.filter(e=>g.time-e.t<1.2);
    if(g.fase==='olhar'){
      const q=g.time-g.desde,i=Math.floor(q/.72),tam=Math.min(this.tam(g),g.total-g.bloco);
      g.aceso=q>=0&&q%.72<.5&&i<tam?g.ordem[g.bloco+i]:-1;
      if(g.aceso>=0&&g.piscou!==g.bloco+i){g.piscou=g.bloco+i;nota(g,[523,587,659,784][g.aceso],.3)}
      if(i>=tam){g.fase='soltar';g.piscou=-1;g.aceso=-1}
    }
    if(g.fase==='esperar'&&g.time-g.desde>1.5){g.fase='final';g.desde=g.time}
    if(g.fase==='final'){if(g.time-(g.auto||0)>.62){g.auto=g.time;this.estoura(g,90+(g.time*211)%540,80+(g.time*97)%170,Math.floor(g.time*3)%4)}if(g.time-g.desde>5.5)g.win=true}
  },
  foguete(T,k,x,y,z=1,fogo=0){
    const {path,box,dot}=T,cor=FOGOS[k][1];
    T.local(x,y,()=>{
      if(fogo){path([[-11,42],[11,42],[0,66+18*fogo]],'#ff8b3d');path([[-6,42],[6,42],[0,56+10*fogo]],'#fff2a6')}
      path([[-18,20],[-34,46],[-18,40]],'#6b4aa0');path([[18,20],[34,46],[18,40]],'#6b4aa0');
      box(-20,-32,40,76,12,cor);box(-14,-28,9,66,5,'#ffffff66');path([[-23,-28],[0,-62],[23,-28]],creme);path([[-23,-28],[0,-62],[-4,-28]],'#ffd8e2');
      dot(0,4,17,'#ffffffe8');marcaFogo(T,k,0,5,11,cor);
    },z);
  },
  draw(T,g,capa){
    const {box,dot,star,c}=T,t=g.time;
    box(0,0,720,480,0,T.grad(0,480,'#141138','#352a7a','#8a4c9d'));
    for(let i=0;i<46;i++)star(i*131%720,i*71%300,1.4+Math.abs(1.3*Math.sin(t*1.6+i)),'#fff7d6');
    dot(634,72,34,'#fff4cf');dot(620,62,30,'#201a55');
    for(const e of g.explodiu){const u=(t-e.t)/1.2;dot(e.x,e.y,70+150*u,FOGOS[e.k][1]+(u<.5?'2e':'18'))}
    c.save();c.globalCompositeOperation='lighter';
    for(const b of g.brasas){const u=1-b.t/1.45;c.globalAlpha=u;T.line(b.x,b.y,b.x-b.vx*.09,b.y-b.vy*.09,4.5*u+1,b.k);dot(b.x,b.y,4*u+1,b.k)}
    c.restore();
    for(let i=0;i<9;i++)dot(i*96-20,356,78,'#241d55',44+(i%3)*14);
    for(let i=0;i<6;i++){const x=40+i*132;T.toy(i===2?'castelinho':'casinha',x,i===2?288:310,i===2?128:78)}
    for(let i=0;i<24;i++){const y=316+9*Math.sin(i*1.3);dot(i*31,y,4,[ouro,'#ff9ab8','#8fe0ff'][i%3])}
    // Terraço do castelo: mureta de pedra, piso claro e o Papai Vini soltando os fogos com a Lolo.
    for(let i=0;i<19;i++){box(i*40-6,306,18,40,6,'#8f7cc4');box(i*40-3,306,5,40,3,'#b6a5e2')}
    box(-10,298,740,13,6,'#a996dc');box(-10,296,740,6,3,'#d2c6f5');
    box(0,342,720,138,0,T.grad(342,138,'#6d5ca8','#4b3d86'));box(0,338,720,9,0,'#b6a5e2');
    for(let i=-6;i<=6;i++)T.line(360+i*70,346,360+i*112,480,2.5,'#ffffff1f');
    const festa=g.fase==='final'||g.explodiu.some(e=>t-e.t<.8);
    T.gente('vini',38,452,176,{yaw:.45,t,alegre:festa,erro:g.aviso&&g.aviso.ate-1.5>t});T.gente('lorena',686,456,134,{yaw:-.4,t:t+.4,alegre:festa});
    if(g.fase==='final'||capa){
      const p=1+.04*Math.sin(t*4);T.local(360,58,()=>{T.text('FELIZ ANO-NOVO!',0,3,46,'#7a2a6b');T.text('FELIZ ANO-NOVO!',0,-1,46,'#ffe27a')},p);
    }
    for(let i=0;i<g.tipos;i++){
      const [x,y]=this.lugar(g,i),quer=g.fase==='soltar'&&!g.memoria&&i===g.ordem[g.n],pega=g.hold?.i===i;
      box(x-62,y-4,124,78,20,'#241d55');box(x-62,y-10,124,78,20,g.aceso===i?FOGOS[i][1]:'#5a49a5');
      if(quer&&!pega)T.halo(x,y-24,70,t);
      if(g.aceso===i)dot(x,y-30,84,FOGOS[i][1]+'66');
      this.foguete(T,i,x+(pega&&g.medir?2*Math.sin(t*50)*g.forca:0),y-28-(pega&&!g.medir?clamp(g.hold.oy-g.hold.y,0,96):0)-(g.pulinho?.i===i&&t-g.pulinho.t<.4?26*Math.sin((t-g.pulinho.t)/.4*Math.PI):0),1,pega?g.medir?g.forca:clamp((g.hold.oy-g.hold.y)/96,0,1):0);
      if(quer&&!pega&&!g.medir)T.seta(x+66,y-60-6*Math.sin(t*5),-Math.PI/2,.8,rosa);
      if(pega&&g.medir){
        const bx=x+70>690?x-94:x+64,topo=y-212,h=196;
        box(bx-6,topo-6,42,h+12,21,'#fffaf0');box(bx,topo,30,h,15,'#33296b');box(bx,topo+h*(1-g.forca),30,h*g.forca,15,FOGOS[i][1]);
        star(bx+15,topo+h*(1-g.alvoF),22,creme);star(bx+15,topo+h*(1-g.alvoF),17,ouro);
      }
    }
    for(const f of g.voando)this.foguete(T,f.k,f.x,f.y,.72,1);
    if(!capa&&g.fase==='soltar'){
      const vis=g.memoria?0:1;box(18,16,vis?150:0,vis?58:0,22,'#fffaf0ee');
      if(vis){const k=g.ordem[g.n];T.text('AGORA',66,46,18);dot(134,45,23,FOGOS[k][1]);marcaFogo(T,k,134,46,13)}
    }
    if(!capa&&g.fase!=='final')for(let i=0;i<g.total;i++){const X=704-(g.total-i)*30;star(X,34,14,i<g.n?'#8a4a12':'#cfc4ff');star(X,34,11,i<g.n?ouro:'#3b2f72')}
  }
 };

 // ---------------------------------------------------------------- colorir
 const PALETA=['#ff5f7e','#ff9b42','#ffd84a','#5ec76f','#4fb3f2','#8f6be0','#ff9ccb','#9b6a4a','#ffffff','arco'];
 // Cada parte: caminho SVG e um ponto interno para a dica. A ordem é a do desenho.
 const DESENHOS=[
  {n:'CUPCAKE',p:[['M0 0H480V480H0Z',[52,60]],['M150 300L330 300L304 430Q240 446 176 430Z',[240,372]],['M130 300Q112 246 168 236Q312 220 316 236Q370 250 350 300Z',[180,272]],['M168 236Q150 188 204 178Q286 168 290 180Q334 192 314 236Z',[212,210]],['M204 178Q196 130 240 118Q290 132 284 178Z',[226,154]],['M240 60A28 28 0 1 1 239.9 60Z',[240,88]]],
   t:['M186 308L204 434M222 308L226 438M258 308L254 438M294 308L276 434','M250 62Q262 36 286 32']},
  {n:'PEIXINHO',p:[['M0 0H480V480H0Z',[40,40]],['M0 402Q120 366 240 402T480 396V480H0Z',[60,442]],['M330 240L446 150Q424 240 446 330Z',[404,240]],['M180 150Q220 74 300 96Q286 130 296 160Z',[246,124]],['M186 326Q216 398 292 388Q276 350 290 322Z',[240,356]],['M56 240Q130 116 250 136Q330 152 352 240Q330 328 250 344Q130 364 56 240Z',[96,240]],['M190 133Q224 240 190 350Q216 352 238 346Q270 240 238 135Q214 130 190 133Z',[232,240]],['M276 142Q306 240 276 338Q300 330 318 312Q336 240 318 166Q300 150 276 142Z',[310,240]]],
   t:['M118 206A15 15 0 1 1 117.9 206Z','M66 262Q88 280 112 268','M66 120A12 12 0 1 1 65.9 120Z','M96 78A17 17 0 1 1 95.9 78Z']},
  {n:'BORBOLETA',p:[['M0 0H480V480H0Z',[240,40]],['M228 220Q150 60 66 98Q16 134 66 208Q120 262 228 240Z',[60,150]],['M252 220Q330 60 414 98Q464 134 414 208Q360 262 252 240Z',[420,150]],['M228 250Q110 256 98 330Q104 398 168 384Q220 360 230 280Z',[126,350]],['M252 250Q370 256 382 330Q376 398 312 384Q260 360 250 280Z',[354,350]],['M130 130A32 32 0 1 1 129.9 130Z',[130,162]],['M350 130A32 32 0 1 1 349.9 130Z',[350,162]],['M164 296A24 24 0 1 1 163.9 296Z',[164,320]],['M316 296A24 24 0 1 1 315.9 296Z',[316,320]],['M240 176Q264 180 262 260Q256 350 240 372Q224 350 218 260Q216 180 240 176Z',[240,280]],['M240 124A28 28 0 1 1 239.9 124Z',[240,152]]],
   t:['M230 126Q206 84 178 82','M250 126Q274 84 302 82']},
  {n:'CASTELO',p:[['M0 0H480V480H0Z',[240,24]],['M424 44A34 34 0 1 1 423.9 44Z',[424,78]],['M0 400Q240 352 480 400V480H0Z',[60,446]],['M140 236H340V412H140Z',[166,300]],['M66 190H146V412H66Z',[84,360]],['M334 190H414V412H334Z',[396,360]],['M196 150H284V240H196Z',[210,222]],['M52 192L106 92L160 192Z',[106,160]],['M320 192L374 92L428 192Z',[374,160]],['M178 152L240 46L302 152Z',[240,120]],['M200 412V340Q240 286 280 340V412Z',[240,376]],['M92 240H120V282H92Z',[106,262]],['M360 240H388V282H360Z',[374,262]],['M226 176H254V212H226Z',[240,194]]],
   t:['M240 46V18L268 28L240 38','M106 92V70L126 78L106 86','M374 92V70L394 78L374 86','M156 262H184M156 330H184M296 262H324M296 330H324']},
  {n:'UNICÓRNIO',p:[['M0 0H480V480H0Z',[40,40]],['M250 480Q240 400 236 350L372 300Q420 380 424 480Z',[330,430]],['M300 120Q392 110 408 210Q424 300 380 330Q372 250 300 200Z',[384,220]],['M378 316Q440 330 446 400Q452 450 432 480L398 480Q408 390 366 340Z',[424,410]],['M196 156Q230 92 300 100Q372 120 384 210Q386 316 300 356Q250 372 220 350Q170 372 116 352Q76 330 88 288Q100 262 150 246Q170 190 196 156Z',[300,290]],['M116 352Q76 330 88 288Q100 262 142 250Q170 300 160 362Q136 362 116 352Z',[122,308]],['M214 120L176 22L254 102Z',[210,82]],['M278 106L322 40L336 126Z',[312,92]],['M212 122Q240 96 286 104Q292 150 252 176Q226 160 212 122Z',[250,136]],['M246 282A24 24 0 1 1 245.9 282Z',[246,306]],['M76 150L88 176L116 180L95 199L101 227L76 213L51 227L57 199L36 180L64 176Z',[76,190]]],
   t:['M214 214Q230 196 250 214','M112 300A6 6 0 1 1 111.9 300Z','M112 334Q136 344 154 330','M196 72L232 84M186 48L214 60']}
 ];
 const folha={x:20,y:20,z:.915},pote=i=>[526+(i%3)*72,78+Math.floor(i/3)*78],pronto=[622,428];
 jogos.colorir47={
  pote,pronto,
  create(g){g.d=DESENHOS[g.level-1];g.cores=g.d.p.map(()=>null);g.cor=-1;g.pinta=[];const s=ambiente.perfil()?.arte47?.[g.level];if(Array.isArray(s))g.guardada=s},
  cheia:g=>g.cores.every(k=>k!==null),
  hint(g){return g.cor<0?'Qual cor você quer usar?':this.cheia(g)?'Que lindo! Toque no botão verde para guardar.':'Toque no desenho para pintar. Troque de cor quando quiser.'},
  gesto(g){
    if(this.cheia(g))return [pronto];
    const i=g.cores.findIndex(k=>k===null),quer=(i*3+g.level)%9;
    if(g.cor<0||g.cor!==quer)return [pote(quer)];
    const [x,y]=g.d.p[i][1];return [[folha.x+x*folha.z,folha.y+y*folha.z]];
  },
  formas:g=>g.formas??=typeof Path2D==='undefined'?[]:g.d.p.map(([d])=>new Path2D(d)),
  parte(g,x,y,c){
    const u=(x-folha.x)/folha.z,v=(y-folha.y)/folha.z;
    if(u<0||v<0||u>480||v>480)return -1;
    const f=this.formas(g);
    if(f.length&&c?.isPointInPath){c.save();c.setTransform(1,0,0,1,0,0);let r=-1;for(let i=f.length-1;i>=0;i--)if(c.isPointInPath(f[i],u,v)){r=i;break}c.restore();return r}
    let m=-1,b=1e9;g.d.p.forEach(([,[a,e]],i)=>{const q=Math.hypot(a-u,e-v);if(q<b){b=q;m=i}});return m;
  },
  down(g,x,y,d,c){
    if(this.cheia(g)&&dist(x,y,pronto)<64){d.ok=true;return}
    const k=PALETA.findIndex((_,i)=>dist(x,y,pote(i))<40);
    if(k>=0){g.cor=k;g.pegou=g.time;nota(g,440*2**(k/12),.14);return}
    const i=this.parte(g,x,y,c);if(i<0)return;
    if(g.cor<0){aviso(g,'Primeiro, escolha uma cor.',600,60,false);return}
    this.pintar(g,i,x,y);d.pinta=true;d.ult=i;
  },
  pintar(g,i,x,y){if(g.cores[i]===g.cor)return;g.pinta=g.pinta.filter(p=>p.i!==i);g.pinta.push({i,x:(x-folha.x)/folha.z,y:(y-folha.y)/folha.z,t:g.time,de:g.cores[i]});g.cores[i]=g.cor;som(g,'pop')},
  move(g,x,y,d,c){if(!d.pinta)return;const i=this.parte(g,x,y,c);if(i>0&&i!==d.ult&&g.cores[i]===null){d.ult=i;this.pintar(g,i,x,y)}},
  up(g,x,y,d){if(d.ok&&dist(x,y,pronto)<72){const p=ambiente.perfil();if(p){(p.arte47??={})[g.level]=g.cores.slice();ambiente.guardar?.()}brilha(g,240,240,null,16);g.win=true}},
  tick(){},
  tinta(T,k){
    if(k==null)return '#fffefb';
    if(PALETA[k]!=='arco')return PALETA[k];
    const a=T.c.createLinearGradient(0,0,480,480);['#ff5f7e','#ff9b42','#ffd84a','#5ec76f','#4fb3f2','#8f6be0','#ff9ccb'].forEach((q,i)=>a.addColorStop(i/6,q));return a;
  },
  quadro(T,g,cores){
    const {c}=T,f=this.formas(g);if(!f.length)return;
    f.forEach((p,i)=>{
      const an=g.pinta.find(q=>q.i===i),u=an?clamp((g.time-an.t)/.38,0,1):1;
      c.fillStyle=this.tinta(T,an&&u<1?an.de:cores[i]);c.fill(p);
      if(an&&u<1){c.save();c.clip(p);T.dot(an.x,an.y,560*u*u+30*u,this.tinta(T,cores[i]));c.restore()}
      c.lineWidth=7;c.strokeStyle=ink;if(i)c.stroke(p);
    });
    c.lineWidth=6;for(const d of g.d.t)c.stroke(new Path2D(d));
  },
  draw(T,g,capa){
    const {box,dot,c}=T,t=g.time;
    box(0,0,720,480,0,T.grad(0,480,'#ffe1b8','#ffc6a8'));
    for(let i=0;i<9;i++)box(0,i*56,720,3,0,'#e8a27a40');
    if(Cena){T.toy('novelo',496,464,40);T.toy('carretel',700,462,34)}
    box(16,22,448,450,18,'#a3604a');box(12,12,456,456,18,'#fffdf8');
    c.save();c.beginPath();c.roundRect(folha.x,folha.y,480*folha.z,480*folha.z,10);c.clip();c.translate(folha.x,folha.y);c.scale(folha.z,folha.z);c.lineJoin=c.lineCap='round';
    this.quadro(T,g,g.cores);c.restore();
    for(let i=0;i<8;i++){dot(13,52+i*54,6,'#a3604a');T.line(2,52+i*54,13,52+i*54,5,'#dfe5ee')}
    box(482,32,232,342,30,'#8e5a43');box(482,26,232,342,30,'#d99a66');box(490,34,216,326,24,'#efb982');
    PALETA.forEach((k,i)=>{
      const [x,y]=pote(i),on=g.cor===i,z=on?1+.1*Math.sin(Math.PI*clamp((t-(g.pegou||-9))/.25,0,1)):1;
      dot(x,y+5,34*z,'#8e5a4366');dot(x,y,34*z,on?ink:creme);dot(x,y,27*z,'#fff');
      if(k==='arco')['#ff5f7e','#ff9b42','#ffd84a','#5ec76f','#4fb3f2','#8f6be0'].forEach((q,j)=>{c.beginPath();c.moveTo(x,y);c.arc(x,y,27*z,j*tau/6,(j+1)*tau/6);T.fill(q)});else dot(x,y,27*z,k);
      dot(x-9,y-10,6,'#ffffffa0',4);
    });
    if(!capa&&g.cor>=0){const [x,y]=pote(PALETA.length+1);T.local(x+18,y-6,()=>{box(-8,-40,16,56,7,'#c98a55');box(-10,8,20,14,3,'#cfd8e4');T.path([[-11,20],[11,20],[4,46],[-4,46]],PALETA[g.cor]==='arco'?rosa:PALETA[g.cor]);},1,.5)}
    const ok=this.cheia(g);dot(...pronto,45,'#8e5a4366');dot(pronto[0],pronto[1]-4,45,creme);dot(pronto[0],pronto[1]-4,38,ok?verde:'#e3d2c4');
    T.path([[604,424],[618,439],[643,408]],creme,10);if(ok&&!capa)T.halo(pronto[0],pronto[1]-4,52,t);
    if(!capa&&!ok){const f=g.cores.filter(k=>k!==null).length;T.text(f+' / '+g.cores.length,526,428,26,'#7a4636')}
  }
 };

 // ---------------------------------------------------------------- chuva de frutas
 const CESTO=['maca','pera','laranja','morango','uva','banana'],NOMEF=['maçãs','peras','laranjas','morangos','uvas','bananas'];
 jogos.cesta47={
  create(g,{ri,mix}){
    const L=g.level,q=mix(faixa(6));g.r=ri;g.pedido=q.slice(0,[1,1,2,2,3][L-1]).map((k,i)=>({k,falta:[4,5,4,5,4][L-1]-(i&&L===3?1:0),q:0}));
    g.pedido.forEach(p=>p.q=p.falta);g.outras=q.slice(g.pedido.length,g.pedido.length+[1,2,2,2,3][L-1]);
    g.x=360;g.alvo=360;g.frutas=[];g.prox=.3;g.ciclo=0;g.total=g.pedido.reduce((s,p)=>s+p.falta,0);g.n=0;g.vento=0;g.balanco=0;
  },
  hint(g){const p=g.pedido.filter(p=>p.falta);return p.length?'Pegue '+NOMEF.filter((_,k)=>p.some(q=>q.k===k)).join(', ').replace(/, (?=[^,]*$)/,' e ')+' com a cesta.':'A cesta está cheia!'},
  gesto(g){
    const f=g.frutas.filter(f=>!f.fora&&f.y<350&&(f.k===9||g.pedido.some(p=>p.k===f.k&&p.falta))).sort((a,b)=>b.y-a.y)[0];
    return f?Object.assign([[g.x,392],[clamp(f.x+f.vx*.1,70,650),392]],{seguir:true}):null;
  },
  down(g,x,y,d){d.leva=true;g.alvo=clamp(x,64,656)},
  move(g,x,y,d){if(d.leva)g.alvo=clamp(x,64,656)},
  up(){},
  tick(g,dt){
    const L=g.level,antes=g.x;g.x+=(g.alvo-g.x)*(1-Math.exp(-dt*15));g.balanco+=((g.x-antes)*.05-g.balanco)*.2;
    if(g.fim){if(g.time-g.fim>1)g.win=true;return}
    g.prox-=dt;
    if(g.prox<=0){
      g.prox=1.22-L*.09;const quer=g.pedido.filter(p=>p.falta),c=g.ciclo++;
      // Ao menos duas em cada três são do pedido. A estrela vale por qualquer fruta.
      const k=L>=3&&c%9===7?9:c%3!==2||!g.outras.length?quer[g.r(quer.length)].k:g.outras[g.r(g.outras.length)];
      // A fruta nunca nasce em cima da cesta: é a criança que vai até ela.
      const ult=g.frutas.at(-1)?.x??360,vao=112+L*4;let x=360;
      for(let n=0;n<14;n++){x=84+g.r(553);if(Math.abs(x-g.x)>=vao&&Math.abs(x-ult)>=70)break;if(n===13)x=g.x>360?84+g.r(60):636-g.r(60)}
      g.frutas.push({k,x,y:104,vx:0,v:(92+L*20),g:0,gira:g.r(9),t:0});
    }
    for(const f of g.frutas){
      f.t+=dt;if(f.t<.55&&!f.fora)continue;
      if(f.fora){f.vy+=520*dt;f.y+=f.vy*dt;f.x+=f.vx*dt;continue}
      if(L>=4)f.vx=Math.sin(f.t*2+f.gira)*30;f.y+=(f.v+f.t*18)*dt;f.x+=f.vx*dt;
      if(f.y>346&&f.y<410&&Math.abs(f.x-g.x)<74){
        const p=f.k===9?g.pedido.find(p=>p.falta):g.pedido.find(p=>p.k===f.k&&p.falta);
        if(p){p.falta--;g.n++;f.pega=true;g.pulo=g.time;brilha(g,g.x,352);nota(g,392*2**([0,2,4,5,7,9,11,12][g.n%8]/12));if(g.n===g.total)g.fim=g.time}
        else{f.fora=true;f.vy=-260;f.vx=f.x<g.x?-150:150;som(g,'no');if((g.erros=(g.erros||0)+1)%2===1)aviso(g,'Essa não está no cartão.',f.x,300)}
      }
    }
    g.frutas=g.frutas.filter(f=>!f.pega&&f.y<520);
  },
  fruta(T,k,x,y,w){k===9?T.toy('estrela',x,y,w):T.toy(CESTO[k],x,y,w)},
  draw(T,g,capa){
    const {box,dot}=T,t=g.time;
    box(0,0,720,480,0,T.grad(0,400,...[['#8fd8ff','#eafaff'],['#a7e3ff','#fff6dd'],['#ffd9a0','#fff4dc'],['#b7c9ff','#ffe6f0'],['#ffb3a0','#ffe9b8']][g.level-1]));
    dot(80,96,34,'#fff3a8');T.cloud(560,96+4*Math.sin(t),32,'#ffffffb0');
    for(let i=0;i<8;i++)dot(i*110-20,424,96,i%2?'#8bd08a':'#73c07f',76);
    box(0,408,720,72,0,'#a8dd7c');for(let i=0;i<30;i++)T.line(i*25,424+i%4*11,i*25+4,416+i%4*11,3,'#7fbf62');
    // Troncos do pomar, atrás das frutas que caem.
    for(const [x,w]of [[70,30],[250,22],[470,22],[652,30]]){box(x-w/2,50,w,376,8,'#a8714d');box(x-w/2+4,50,w*.24,376,4,'#c48e64');T.path([[x-w,430],[x-w/2,384],[x+w/2,384],[x+w,430]],'#a8714d')}
    for(let i=0;i<9;i++)dot(i*92-8,22,72,i%2?'#4fae6c':'#3f9d63',58);for(let i=0;i<12;i++)dot(i*66,56+8*Math.sin(i*2),30,'#6cc46f',24);
    for(const f of g.frutas){
      const w=f.k===9?70:62,s=f.t<.55?.4+f.t*1.1:1;dot(f.x,420,24*clamp((f.y-60)/330,0,1),'#3f704433',7);
      T.local(f.x,f.y,()=>this.fruta(T,f.k,0,0,w),s,f.t<.55?.12*Math.sin(f.t*26):.25*Math.sin(f.t*2+f.gira));
    }
    const p=Math.sin(Math.PI*clamp((t-(g.pulo??-9))/.26,0,1));dot(g.x,434,74,'#3f704444',12);
    T.local(g.x,392-p*8,()=>{if(Cena)T.gente('lorena',0,8,168,{yaw:clamp(g.balanco*4,-.8,.8),f:Math.floor(t*8)%2,act:Math.abs(g.balanco)>.02?'walk':'carry',t,sombra:false});else T.pet('una',0,-58+4*Math.sin(t*4),88);
      T.toy('cesta',0,-6,140,122);const l=faixa(Math.min(5,g.n));l.forEach(i=>T.toy(CESTO[g.pedido[i%g.pedido.length].k],-40+i*20,-30-(i%2)*6,36))},1,g.balanco);
    const w=g.pedido.length*96+18;box(360-w/2,12,w,72,24,'#8a5a4866');box(360-w/2,8,w,72,24,creme);
    g.pedido.forEach((q,i)=>{const x=360-w/2+42+i*96;this.fruta(T,q.k,x,43,48);if(q.falta)T.text(q.falta,x+42,46,32,rosa);else T.path([[x+30,44],[x+38,53],[x+53,34]],verde,8)});
    if(!g.hold&&!capa&&t<4)for(const s of [-1,1])T.seta(g.x+s*(112+6*Math.sin(t*5)),384,s<0?Math.PI:0,.9,rosa);
  }
 };

 // ---------------------------------------------------------------- labirinto
 const PLANTAS=[[4,3],[5,4],[6,4],[7,5],[8,5]];
 jogos.labirinto47={
  create(g,{ri,mix}){
    const [w,h]=PLANTAS[g.level-1];Object.assign(g,{w,h,s:Math.min(640/w,374/h)});
    g.ox=360-w*g.s/2;g.oy=258-h*g.s/2;
    // Um passeio em profundidade abre um único caminho entre todas as casas.
    g.abre=faixa(w*h).map(()=>[]);const visto=new Set([0]),pilha=[0];
    while(pilha.length){
      const q=pilha.at(-1),op=mix(this.viz(g,q).filter(k=>!visto.has(k)));
      if(!op.length){pilha.pop();continue}
      g.abre[q].push(op[0]);g.abre[op[0]].push(q);visto.add(op[0]);pilha.push(op[0]);
    }
    const de=this.rota(g,0),longe=faixa(w*h).sort((a,b)=>de[b].length-de[a].length);
    g.fimC=longe[0];g.cel=0;g.pos=this.centro(g,0);g.caminho=[];
    const cam=new Set(de[g.fimC]),bons=mix(faixa(w*h).filter(k=>k&&k!==g.fimC&&(g.level<4?cam.has(k):true)));
    g.ossos=bons.slice(0,[1,2,3,3,4][g.level-1]).map(k=>({k,ok:false}));g.rastro=[g.pos.slice()];g.lado=1;
    g.quem='teslinha';
  },
  viz(g,q){const x=q%g.w,y=Math.floor(q/g.w),r=[];if(x)r.push(q-1);if(x<g.w-1)r.push(q+1);if(y)r.push(q-g.w);if(y<g.h-1)r.push(q+g.w);return r},
  rota(g,de){const m={[de]:[]},f=[de];for(const q of f)for(const k of g.abre[q])if(!m[k]){m[k]=[...m[q],k];f.push(k)}return m},
  centro:(g,q)=>[g.ox+(q%g.w+.5)*g.s,g.oy+(Math.floor(q/g.w)+.5)*g.s],
  casa(g,x,y){const a=Math.floor((x-g.ox)/g.s),b=Math.floor((y-g.oy)/g.s);return a<0||b<0||a>=g.w||b>=g.h?-1:b*g.w+a},
  meta(g){const m=this.rota(g,g.cel),f=g.ossos.filter(o=>!o.ok).sort((a,b)=>m[a.k].length-m[b.k].length)[0];return m[f?f.k:g.fimC]},
  hint:g=>g.ossos.some(o=>!o.ok)?'Leve o cachorrinho pelo caminho até o ossinho.':'Agora, leve o cachorrinho até a casinha.',
  gesto(g){const r=this.meta(g).slice(0,4);return r.length?[g.pos,...r.map(k=>this.centro(g,k))]:null},
  seguir(g,x,y){
    const k=this.casa(g,x,y);if(k<0||k===(g.caminho.at(-1)??g.cel))return;
    // O dedo precisa percorrer o jardim: só alcança as casas ligadas bem perto.
    const base=g.caminho.at(-1)??g.cel,r=this.rota(g,base)[k];
    if(r&&r.length<=3){g.caminho.push(...r);if(g.caminho.length>14)g.caminho.length=14}
    else if(this.rota(g,g.cel)[k]?.length<=3)g.caminho=this.rota(g,g.cel)[k].slice();
    else g.bate=g.time;
  },
  down(g,x,y,d){if(Math.hypot(x-g.pos[0],y-g.pos[1])<Math.max(62,g.s*.75)){d.leva=true;g.caminho=g.caminho.slice(0,1);som(g,'pop')}else aviso(g,'Comece no cachorrinho.',x,y,false)},
  move(g,x,y,d){
    if(!d.leva)return;
    const n=Math.max(1,Math.ceil(Math.hypot(x-d.px,y-d.py)/(g.s*.3)));for(let i=1;i<=n;i++)this.seguir(g,d.px+(x-d.px)*i/n,d.py+(y-d.py)*i/n);
  },
  up(){},
  tick(g,dt){
    let anda=dt*g.s*7.2;
    while(anda>0&&g.caminho.length){
      const a=this.centro(g,g.caminho[0]),dx=a[0]-g.pos[0],dy=a[1]-g.pos[1],d=Math.hypot(dx,dy);
      if(Math.abs(dx)>2)g.lado=Math.sign(dx);
      if(d>anda){g.pos[0]+=dx/d*anda;g.pos[1]+=dy/d*anda;break}
      anda-=d;g.pos=a.slice();g.cel=g.caminho.shift();g.rastro.push(a);if(g.rastro.length>60)g.rastro.shift();
      const o=g.ossos.find(o=>o.k===g.cel&&!o.ok);
      if(o){o.ok=true;brilha(g,...a);nota(g,523*2**(g.ossos.filter(o=>o.ok).length*2/12),.3)}
      if(g.cel===g.fimC){
        if(g.ossos.every(o=>o.ok)){g.fim=g.time;g.caminho=[]}
        else if(!g.avisou||g.time-g.avisou>3){g.avisou=g.time;aviso(g,'Falta mais um ossinho!',...a)}
      }
    }
    g.andando=g.caminho.length>0;if(g.fim&&g.time-g.fim>.9)g.win=true;
  },
  draw(T,g,capa){
    const {box,dot,line,c}=T,t=g.time,s=g.s,{w,h,ox,oy}=g;
    // A mesma praia do tesouro: mar em volta, areia, conchas e as marcas do mapa.
    box(0,0,720,480,0,'#80d5dc');box(14,-40,692,560,90,'#fff4cf');box(24,-40,672,560,82,'#f7d487');
    for(let i=0;i<70;i++)dot(36+i*97%650,i*61%480,2+i%3,i%2?'#eebb65':'#ffedbb',2);
    for(const [x,y,k]of [[60,440,'#ff9b8c'],[664,70,'#ff9b8c'],[62,60,'#ffc36b'],[660,430,'#ffc36b']])T.star(x,y,15,k,.3);
    box(ox-14,oy-10,w*s+28,h*s+28,26,'#3c7d55');box(ox-14,oy-16,w*s+28,h*s+28,26,'#58a869');
    box(ox-2,oy-2,w*s+4,h*s+4,12,['#f7e3b4','#fbe6c4','#ffeec2','#fdf7ee','#efe2ff'][g.level-1]);
    for(let q=0;q<w*h;q++){const [x,y]=this.centro(g,q);if((q+Math.floor(q/w))%2)box(x-s/2+3,y-s/2+3,s-6,s-6,9,'#d9a86a26')}
    for(let i=1;i<g.rastro.length;i++)line(...g.rastro[i-1],...g.rastro[i],s*.16,'#ffffff8c');
    const L=clamp(s*.17,10,17);
    const muro=(x,y,u,v)=>{line(x,y+5,u,v+5,L,'#2f6b48');line(x,y,u,v,L,'#3f9560');line(x,y-3,u,v-3,L*.55,'#6cc07a')};
    c.lineCap='round';
    for(let q=0;q<w*h;q++){
      const x=ox+q%w*s,y=oy+Math.floor(q/w)*s;
      if(q%w<w-1&&!g.abre[q].includes(q+1))muro(x+s,y,x+s,y+s);
      if(q+w<w*h&&!g.abre[q].includes(q+w))muro(x,y+s,x+s,y+s);
    }
    muro(ox,oy,ox+w*s,oy);muro(ox,oy+h*s,ox+w*s,oy+h*s);muro(ox,oy,ox,oy+h*s);muro(ox+w*s,oy,ox+w*s,oy+h*s);
    for(let i=0;i<=w;i++)for(let j=0;j<=h;j++)if((i*3+j*5)%4===0)T.dot(ox+i*s,oy+j*s-4,6,['#ff9cc0','#ffd95a','#fff'][(i+j)%3]);
    const [fx,fy]=this.centro(g,g.fimC),tudo=g.ossos.every(o=>o.ok);
    if(tudo&&!g.fim&&!capa)T.halo(fx,fy,s*.42,t);T.toy(Cena?'casinha_teslinha':'casinha',fx,fy-4,s*.86);
    if(g.fim&&Cena){const e=clamp((t-g.fim)/.35,0,1);T.toy('bau52',fx,fy-s*.5*Math.sin(e*Math.PI*.6),s*.8*e);for(let i=0;i<6;i++)T.star(fx+Math.cos(i+t*3)*s*.6*e,fy-s*.3+Math.sin(i+t*3)*s*.45*e,s*.09,ouro)}
    for(const o of g.ossos)if(!o.ok){const [x,y]=this.centro(g,o.k);dot(x,y+s*.2,s*.2,'#7a5a3a2b',s*.06);T.local(x,y+3*Math.sin(t*4+o.k),()=>T.toy('osso',0,0,s*.64),1,.75)}
    const bat=t-(g.bate??-9),[x0,y]=g.pos,x=x0+(bat<.3&&!g.andando?Math.sin(bat*44)*s*.07*(1-bat/.3):0),u=g.fim?1-clamp((t-g.fim)/.6,0,1)*.5:1;dot(x,y+s*.28,s*.27,'#5a402a3a',s*.08);
    T.pet(g.quem,x,y-4-(g.andando?Math.abs(Math.sin(t*13))*6:0),Math.min(92,s*.86)*u,g.andando?-g.lado*.9:-.2,Math.floor(t*9)%2);
    // Muro no caminho: o cachorrinho dá uma batidinha e a cerca solta estrelinhas.
    if(bat<.35&&!g.andando&&g.hold){const a=Math.atan2(g.hold.y-y,g.hold.x-x);for(const k of [-.5,0,.5])T.star(x+Math.cos(a+k)*s*(.5+bat*.6),y+Math.sin(a+k)*s*(.5+bat*.6),s*.09*(1-bat/.35),ouro)}
    if(!g.hold&&!g.fim&&!capa)T.halo(x,y,s*.46,t);
    box(360-g.ossos.length*24-14,8,g.ossos.length*48+28,48,24,creme);g.ossos.forEach((o,i)=>{const X=360+(i-(g.ossos.length-1)/2)*48;c.save();if(!o.ok){dot(X,32,19,'#e3d2b4')}c.globalAlpha=o.ok?1:.5;T.local(X,32,()=>T.toy('osso',0,0,40),1,.75);c.restore()});
  }
 };

 // ---------------------------------------------------------------- bandinha
 // Melodias de domínio público. Número = semitom a partir do dó central, com a duração.
 const MUSICAS=[
  ['BRILHA, ESTRELINHA',1,'0 0 7 7 9 9 7:2 5 5 4 4 2 2 0:2'],
  ['FREI JOÃO',1,'0 2 4 0 0 2 4 0 4 5 7:2 4 5 7:2'],
  ['BATE O SINO',1.1,'4 4 4:2 4 4 4:2 4 7 0 2 4:3 5 5 5 5 5 4 4'],
  ['HINO DA ALEGRIA',1.15,'4 4 5 7 7 5 4 2 0 0 2 4 4 2 2:2 4 4 5 7 7 5 4 2'],
  ['PARABÉNS',1.2,'-5:.6 -5:.6 -3 -5 0 -1:2 -5:.6 -5:.6 -3 -5 2 0:2 -5:.6 -5:.6 7 4 0 -1 -3:2']
 ];
 const TOCA=[['tambor','matheus',rosa],['prato','una',ouro],['sino','joe',azul],['xilofone','kurt',verde]];
 const anel=296;
 jogos.banda47={
  create(g){
    const L=g.level,[nome,ritmo,txt]=MUSICAS[L-1];g.nome=nome;g.raias=L<3?3:4;g.espera=L<4;
    let t=2.2;const lista=txt.split(' ').map(s=>{const [n,d=1]=s.split(':').map(Number);return [n,d]});
    const alt=[...new Set(lista.map(a=>a[0]))].sort((a,b)=>a-b);
    g.notas=lista.map(([n,d])=>{const o={n,t,raia:Math.min(g.raias-1,Math.floor(alt.indexOf(n)*g.raias/alt.length)),ok:false};t+=d*(.98/ritmo-(L>3?.14:.1));return o});
    // Notas seguidas na mesma raia trocam de lugar para as mãos não pararem.
    g.dur=t;g.pos=0;g.total=g.notas.length;g.n=0;g.perdidas=0;g.bate=[-9,-9,-9,-9];g.vel=[120,126,134,140,150][L-1];g.volta=0;
  },
  raia:(g,i)=>360+(i-(g.raias-1)/2)*(g.raias===3?200:168),
  y:(g,o)=>anel-(o.t-g.pos)*g.vel,
  proxima:g=>g.notas.find(o=>!o.ok&&!o.foi),
  hint:g=>g.espera?'Toque no instrumento quando a nota chegar ao círculo.':'Siga o ritmo. Toque quando a nota entrar no círculo.',
  gesto(g){
    const o=this.proxima(g);if(!o||g.fim)return null;
    const y=this.y(g,o);return y>anel-26?[[this.raia(g,o.raia),392]]:null;
  },
  down(g,x,y){
    const i=faixa(g.raias).findIndex(i=>Math.abs(x-this.raia(g,i))<(g.raias===3?98:83));if(i<0||y<90)return;
    g.bate[i]=g.time;
    const o=g.notas.filter(o=>!o.ok&&!o.foi&&o.raia===i&&Math.abs(this.y(g,o)-anel)<(g.level<3?78:62)).sort((a,b)=>a.t-b.t)[0];
    if(!o||g.espera&&o!==this.proxima(g)){nota(g,262*2**([0,4,7,12][i]/12),.16,.05);return}
    o.ok=true;g.n++;g.combo=(g.combo||0)+1;nota(g,262*2**(o.n/12),.42,.16);brilha(g,this.raia(g,i),anel,TOCA[i][2],8);
  },
  up(){},
  tick(g,dt){
    if(g.fim){if(g.time-g.fim>1.2)g.win=true;return}
    const o=this.proxima(g);
    // Nos três primeiros níveis a música espera a criança achar o instrumento.
    if(!(g.espera&&o&&g.pos+dt>=o.t))g.pos+=dt;else g.pos=Math.min(g.pos,o.t);
    if(!g.espera)for(const q of g.notas)if(!q.ok&&!q.foi&&this.y(g,q)>anel+64){q.foi=true;g.perdidas++;g.combo=0}
    if(!this.proxima(g)&&g.pos>g.notas.at(-1).t+.4){
      if(g.n>=Math.ceil(g.total*.6))g.fim=g.time;
      else{g.volta++;g.pos=0;g.n=0;g.perdidas=0;g.notas.forEach(q=>q.ok=q.foi=false);aviso(g,'Vamos tocar de novo, com calma!',360,120);g.vel*=.9}
    }
  },
  instrumento(T,k,x,y,b){
    const {dot,box,line,path}=T;
    T.local(x,y,()=>{
      if(k===0){box(-52,-14,104,58,18,'#b93a63');box(-52,-18,104,56,18,'#f1598c');for(let i=-2;i<=2;i++)line(i*21-9,-6,i*21+9,34,5,'#ffd9e4');dot(0,-18,54,'#fff8ec',19);dot(0,-18,45,'#fffdf7',14);T.ring(0,-18,50,'#ffc23c',0.1)}
      if(k===1){line(0,-10,0,46,9,'#8d97a8');dot(0,46,30,'#6d788c',8);T.local(0,-18,()=>{dot(0,3,56,'#c98a17',16);dot(0,0,56,'#ffcf4d',16);dot(0,-2,34,'#ffe38f',9);dot(0,-5,10,'#c98a17',5)},1,.14*Math.sin(b*22)*Math.exp(-b*3))}
      if(k===2)T.local(0,-44,()=>{path([[-34,70],[-26,18],[0,0],[26,18],[34,70]],'#3f93e6');dot(0,22,26,'#3f93e6',24);dot(-9,30,8,'#a9d5ff',22);box(-42,64,84,13,6,'#2b6fb8');dot(0,82,9,'#ffc23c')},1,.22*Math.sin(b*17)*Math.exp(-b*3))
      if(k===3){for(let i=0;i<5;i++){const h=66-i*8;box(-54+i*22.5,-h/2+6,19,h,6,['#f1598c','#ff9b42','#ffd84a','#5ec76f','#4fb3f2'][i]);dot(-44.5+i*22.5,-h/2+14,2.6,'#fff')}line(-56,-14,56,-6,5,'#8a5a3b');line(-56,26,56,18,5,'#8a5a3b')}
    },1+.13*Math.max(0,1-b*5));
  },
  draw(T,g,capa){
    const {box,dot,c,star}=T,t=g.time;
    box(0,0,720,480,0,T.grad(0,480,'#4b2f86','#9a4fa6','#ff9ba6'));
    for(let i=0;i<7;i++){const a=.35*Math.sin(t*.7+i);c.save();c.globalAlpha=.1;T.path([[60+i*100,-10],[60+i*100+a*300-60,480],[60+i*100+a*300+60,480]],['#ffe27a','#8fe0ff','#ffb3d1'][i%3]);c.restore()}
    for(let i=0;i<16;i++)star(i*47+10,24+(i%2)*14,6+2*Math.sin(t*4+i),i%2?'#ffe27a':'#ffd0e0');
    box(0,430,720,60,0,'#6b2f5e');box(0,424,720,14,6,'#ffb36b');
    if(Cena)for(const x of [30,690])T.local(x,372,()=>T.toy('caixasom',0,0,74,110),1+.03*Math.max(0,1-(t-Math.max(...g.bate))*5));
    const lw=g.raias===3?172:146;
    for(let i=0;i<g.raias;i++){
      const x=this.raia(g,i),b=t-g.bate[i],cor=TOCA[i][2];
      box(x-lw/2,58,lw,372,26,'#ffffff1f');if(b<.25){c.save();c.globalAlpha=1-b*4;box(x-lw/2,58,lw,372,26,cor);c.restore()}
      T.line(x,66,x,anel-46,4,'#ffffff40');
      dot(x,anel,45,'#2b1650a0');T.ring(x,anel,41+(b<.2?6:0),creme,7);T.ring(x,anel,41,cor,3);
      if(TOCA[i][1]==='matheus'){if(Cena)T.gente('matheus',x,448,134,{act:'dj',f:Math.floor(t*4)%2,t,alegre:b<.35||!!g.fim,sombra:false});else T.pet('otto',x,366,lw*.52);T.local(x,430,()=>this.instrumento(T,i,0,0,b),.78);continue}
      T.pet(TOCA[i][1],x,366-(b<.35?16*Math.sin(b/.35*Math.PI):2*Math.sin(t*3+i)),lw*.52);this.instrumento(T,i,x,412,b);
    }
    const prox=this.proxima(g);
    for(const o of g.notas){
      if(o.ok||o.foi)continue;const y=this.y(g,o);if(y<34||y>anel+80)continue;
      const x=this.raia(g,o.raia),pr=o===prox&&y>anel-30,z=pr?1+.1*Math.sin(t*10):1;c.save();c.globalAlpha=clamp((y-34)/50,0,1);
      T.local(x,y,()=>{dot(0,3,30,'#2b165066');dot(0,0,30,creme);dot(0,0,25,TOCA[o.raia][2]);dot(-5,7,9,creme,7);T.line(3,6,3,-13,4.5,creme);T.path([[3,-15],[14,-8],[14,-1],[3,-8]],creme)},z);c.restore();
    }
    if(prox&&this.y(g,prox)>=anel-3&&g.espera&&!capa){const x=this.raia(g,prox.raia);T.halo(x,406,62,t)}
    box(210,8,300,42,21,'#fffaf0ee');T.text(g.nome,360,30,g.nome.length>14?20:23);
    box(18,12,118,36,18,'#fffaf0ee');star(40,30,12,ouro);T.text(g.n+' / '+g.total,86,31,20);
  }
 };

 // ---------------------------------------------------------------- sessão
 function create(id,level=1,random=Math.random){
   const g={id,level,time:0,win:false,hold:null,fx:[],sons:[],aviso:null};
   jogos[id].create(g,lab(random));return g;
 }
 const hint=g=>g.aviso&&g.aviso.ate>g.time?g.aviso.texto:jogos[g.id].hint(g);
 const gesto=g=>g.win?null:jogos[g.id].gesto(g);
 function down(g,x,y,id=1,c){
   if(g.win||g.hold)return;
   const d=g.hold={id,x,y,ox:x,oy:y,px:x,py:y};g.mexeu=g.time;jogos[g.id].down(g,x,y,d,c);
 }
 function move(g,x,y,id=1,c){const d=g.hold;if(!d||d.id!==id||g.win)return;d.px=d.x;d.py=d.y;d.x=x;d.y=y;jogos[g.id].move?.(g,x,y,d,c)}
 function up(g,x,y,id=1,cancela=false){
   const d=g.hold;if(!d||d.id!==id)return;
   if(cancela===true){g.hold=null;jogos[g.id].cancelar?.(g);return}
   d.x=x;d.y=y;if(!g.win)jogos[g.id].up(g,x,y,d);g.hold=null;
 }
 function tick(g,dt){
   if(g.win)return;
   g.time+=dt;jogos[g.id].tick(g,dt);
   for(const p of g.fx){p.t+=dt;p.vy+=260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}
   if(g.fx.length)g.fx=g.fx.filter(p=>p.t<.7);
 }
 function draw(c,g,capa=false){
   const T=tintas(c);c.save();c.scale(c.canvas.width/720,c.canvas.height/480);c.lineCap=c.lineJoin='round';
   jogos[g.id].draw(T,g,capa);
   for(const p of g.fx)T.star(p.x,p.y,12*(1-p.t/.7),p.k,p.t*5);
   c.restore();
 }
 // A capa é uma partida parada no meio, com o desenho de cada nível.
 function amostra(id,level){
   let s=level*7919;const g=create(id,level,()=>(s=s*16807%2147483647)/2147483647);
   const passar=n=>{for(let i=0;i<n;i++)tick(g,.05)};
   if(id==='quebra47'){g.pecas.slice(0,Math.ceil(g.pecas.length*.6)).forEach(p=>{p.ok=true;p.t=-9;g.n++;g.vagas=g.vagas.map(k=>k===p.i?null:k)})}
   if(id==='sorvete47'){g.chegou=-9;const p=g.pedidos[0];g.casca=p.casca;g.pilha=p.pilha.slice(0,-1);g.pos=-9}
   if(id==='voa47'){g.y=g.alvo=200;passar(30);g.n=Math.floor(g.total/2)}
   if(id==='fogos47'){g.fase='soltar';faixa(3).forEach(i=>jogos.fogos47.estoura(g,170+i*190,150+(i%2)*40,(i+level)%4));passar(9);g.n=level}
   if(id==='colorir47')g.cores=ambiente.perfil()?.arte47?.[level]?.slice()||g.cores.map((_,i)=>(i*3+level)%9);
   if(id==='cesta47'){passar(46);g.fx=[];g.n=3}
   if(id==='labirinto47'){const r=jogos.labirinto47.meta(g);g.caminho=r.slice(0,2);passar(12)}
   jogos[id].amostra?.(g,passar);
   if(id==='banda47'){g.pos=1.6;g.time=2;g.bate[1]=1.95}
   g.sons=[];g.aviso=null;return g;
 }
 function preview(c,id,level){draw(c,amostra(id,level),true)}
 const cartas=new Map();
 function cover(id,level=1){
   const k=id+level+(id==='colorir47'?JSON.stringify(ambiente.perfil()?.arte47?.[level]||''):'')+(ambiente.capa()?.naturalWidth?1:0);
   if(!cartas.has(k)){
     const cv=document.createElement('canvas');cv.width=720;cv.height=480;preview(cv.getContext('2d'),id,level);
     if(cartas.size>12)cartas.delete(cartas.keys().next().value);
     cartas.set(k,'<img class="cena18 capa21 friendCover43" alt="'+catalog[id][0]+'" src="'+(cv.toDataURL?.('image/webp',.88)||'')+'">');
   }
   return cartas.get(k);
 }
 let abrir=()=>{};
 function install({GAMES,G15,body,current,setLine,success,paused,SFX,tone,chiado,toca,capa,profile,save,look}){
   ambiente={capa:capa||(()=>null),perfil:profile||(()=>null),look:look||(()=>({})),guardar:save};
   for(const id of keys){
     const [name,desc]=catalog[id];
     G15[id]=[name,desc,/54$/.test(id)?6:5];
     GAMES[id]={name,rounds:1,icon:'estrela',thanks:'Que legal, Lorena!',next(){const turn=current();abrir(turn,create(id,turn.level),desc)}};
   }
   // O mesmo tabuleiro atende aos jogos do catálogo e aos desafios surpresa.
   abrir=(turn,g,desc)=>{
       const area=body();
       area.innerHTML='<button class="say" id="sayLine"></button><canvas class="bath42 novo47" role="img" aria-label="'+desc+'"></canvas>';
       const board=area.querySelector('.novo47');board.width=1080;board.height=720;
       const ctx=board.getContext('2d');
       let done=false,prev='',last=null,dirty=true;
       const live=()=>!done&&current()===turn&&area.isConnected;
       turn.gesto=()=>{const p=gesto(g);return p&&{el:board,p}};
       turn.tabuleiro=g;
       function tocar(){
         for(const [k,...a]of g.sons.splice(0)){
           if(k==='nota')tone?.(...a);else if(k==='chiado')chiado?.();else if(k==='toca')toca?.(...a);else SFX?.[k]?.();
         }
       }
       function refresh(){
         const line=hint(g);
         if(!g.win&&line!==prev){prev=line;setLine(line,line,g.aviso?.texto===line?'aviso47'+line:line)}
         Ritmo47.medir(()=>draw(ctx,g));dirty=false;tocar();
         if(g.erros){turn.erros=(turn.erros||0)+g.erros;g.erros=0}
         if(g.win){done=true;success('Conseguiu!',board)}
       }
       function input(e,fn,extra){
         if(!live()||turn.lock||paused()||fn===down&&(e.button>0||e.isPrimary===false))return;
         const r=board.getBoundingClientRect();if(!r.width||!r.height){g.hold=null;return}
         e.preventDefault();
         const ponto=q=>[(q.clientX-r.left)*720/r.width,(q.clientY-r.top)*480/r.height];
         if(fn===move){const l=e.getCoalescedEvents?.()||[];for(let i=0;i<l.length-1;i+=Math.max(1,Math.ceil(l.length/8)))move(g,...ponto(l[i]),e.pointerId,ctx)}
         fn(g,...ponto(e),e.pointerId,extra??ctx);
         if(fn===down&&g.hold?.id===e.pointerId)board.setPointerCapture?.(e.pointerId);
         dirty=true;
       }
       board.onpointerdown=e=>input(e,down);
       board.onpointermove=e=>{if(g.hold)input(e,move)};
       board.onpointerup=e=>input(e,up,false);
       board.onlostpointercapture=board.onpointercancel=e=>input(e,up,true);
       turn.stopWait=()=>{g.hold=null;done=true};
       function frame(now){
         if(!live())return;
         if(paused()||document.hidden){last=null;if(g.hold)up(g,0,0,g.hold.id,true)}
         else if(last===null||now-last>=Ritmo47.intervalo(true)){
           // Passos curtos mantêm o voo e a queda iguais em telas lentas.
           const dt=last===null?0:Math.min(.12,(now-last)/1000),n=Math.max(1,Math.ceil(dt/.034));
           for(let i=0;i<n;i++)tick(g,dt/n);last=now;refresh();
         }
         if(live())requestAnimationFrame(frame);
       }
       refresh();requestAnimationFrame(frame);
   };
 }
 return {look:()=>ambiente.look(),tintas,brilha,som,nota,aviso,lab,cores:{ink,creme,rosa,azul,ouro,verde,roxo,laranja},abrir:(...a)=>abrir(...a),keys,catalog,create,hint,gesto,down,move,up,tick,draw,preview,cover,install,PALETA,DESENHOS,jogos};
})();
if(typeof module!=='undefined')module.exports=Novos47;
