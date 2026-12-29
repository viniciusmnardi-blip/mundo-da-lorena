// Desafios surpresa da 4.8. Fecham a partida com um jogo de atenção, memória ou conta
// feito com os objetos daquela brincadeira. Usam o tabuleiro e os pincéis dos jogos da 4.7.
const Desafios48=(()=>{
 const N=typeof Novos47!=='undefined'?Novos47:require('./novos47.js');
 const {ink,creme,rosa,azul,ouro,verde,roxo,laranja}=N.cores,{brilha,som,nota,aviso,lab}=N,tau=Math.PI*2;
 const faixa=n=>Array.from({length:n},(_,i)=>i),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),suave=u=>u*u*(3-2*u);
 const BICHOS=new Set(['coelho','gato','coruja','raposa','pato','galinha','vaca','unicornio','cervo','una','kurt','otto','aila','joe','teslinha']);
 // Cada tema tem pelo menos oito objetos fáceis de reconhecer.
 const TEMAS={
  frutas:['maca','pera','laranja','morango','banana','cereja','cenoura','uva','abobora'],
  doces:['bolo','sorvete','pirulito','rosquinha','biscoito','pao','chocolate','algodao'],
  brinquedos:['bola','ursinho','trem','robo','aviao','piao','brinquedo_boneca','baloes','carrinho'],
  bichos:['coelho','gato','coruja','raposa','pato','galinha','vaca','unicornio','cervo'],
  cachorros:['una','kurt','otto','aila','joe','teslinha','osso','bola','casinha'],
  casa:['bule','xicara','almofada','vaso','lanterna','livros','espelho','presente','sabonete'],
  moda:['vestido','coroa','chapéu','cachecol','guarda-chuva','joias','espelho','presente'],
  ceu:['sol','lua','estrela','arcoiris','globo','telescopio','aviao','baloes'],
  jardim:['flor','girassol','cogumelo','regador','cesta','arbusto','pedra','vaso','cenoura'],
  estrada:['carrinho','trem','aviao','barquinho42','casinha','caixa_correio','castelinho','trofeu43']
 };
 const TEMA_DE={frutas:'frutas',contas:'frutas',balanca:'frutas',ritmo:'jardim',cesta47:'frutas',metade:'doces',pao:'doces',batedeira:'doces',camadas:'doces',acucar:'doces',rosquinhas:'doces',cozinhar:'doces',cha:'doces',sorvete47:'doces',
  bichos:'bichos',visita:'bichos',ponte:'bichos',palavras:'bichos',bosque:'bichos',luz:'bichos',cultivar:'jardim',hortinha:'jardim',estrelas:'ceu',tempo:'ceu',voo:'ceu',voa47:'ceu',fogos47:'ceu',herois46:'ceu',bolhas:'casa',
  banhoPet:'cachorros',busca43:'cachorros',gol43:'cachorros',agil43:'cachorros',tesouro43:'cachorros',lacos43:'cachorros',labirinto47:'cachorros',banda47:'cachorros',
  vestir:'moda',costura:'moda',pulseira:'moda',tear43:'moda',sequencia:'moda',arrumar:'casa',lavar:'casa',banho42:'casa',perfumaria:'casa',mover:'casa',correio:'casa',fios:'casa',vitral:'casa',quebra47:'casa',colorir47:'casa',pintar:'jardim',parede:'casa',encaixe:'casa',tijolos:'casa',
  garagem:'estrada',entregas:'estrada',pista:'estrada',carga:'estrada',patio43:'estrada',pneus43:'estrada',vias43:'estrada',pintura46:'estrada',adesivos46:'estrada',lavagem46:'estrada'};
 const TIPOS={pedido:'O PEDIDO',copos:'COPOS MÁGICOS',ordem:'SIGA AS LUZES',intruso:'O DIFERENTE',esteira:'ESTEIRA',conta:'QUANTOS FICARAM?'};
 const tipos=Object.keys(TIPOS);
 // Não repetir no desafio a mesma habilidade que o jogo acabou de treinar.
 const EVITA={musica:'ordem',banda47:'ordem',fogos47:'ordem',sequencia:'ordem',contas:'conta',frutas:'conta',guardar:'esteira',visita:'copos',memoria:'pedido',cesta47:'esteira',sorvete47:'pedido',balanca:'conta',metade:'conta'};
 function escolher(id,vez){
   const l=tipos.filter(t=>t!==EVITA[id]);
   return l[((vez%l.length)+l.length)%l.length];
 }
 const obj=(T,id,x,y,w,yaw=.15)=>BICHOS.has(id)?T.pet(id,x,y,w,yaw):T.toy(id,x,y,w,w,yaw);

 // Palco de festa comum a todos: cortina, chão e bandeirinhas.
 function palco(T,g,a='#ffe1ee',b='#ffd1b8'){
   const {c,box,path}=T;
   c.fillStyle=T.grad(0,350,a,'#fff3e6');c.fillRect(0,0,720,480);
   for(let i=0;i<12;i++)box(i*60,0,30,352,0,'#ffffff30');
   c.fillStyle=T.grad(350,130,b,'#eda983');c.fillRect(0,350,720,130);box(0,346,720,8,0,'#fff8ea');
   for(let i=0;i<13;i++){const x=i*60,y=10+16*Math.sin((i+.5)/13*Math.PI);path([[x+6,y],[x+54,y+2],[x+30,y+34]],[rosa,ouro,azul,verde,roxo][i%5])}
 }
 function carta(T,x,y,w,h,estado,t){
   T.box(x-w/2,y-h/2+6,w,h,20,'#b9785f70');
   T.box(x-w/2,y-h/2,w,h,20,estado==='ok'?'#d5f7e4':estado==='sel'?'#fff1b8':creme);
   if(estado==='ok'){T.c.lineWidth=5;T.c.strokeStyle=verde;T.c.beginPath();T.c.roundRect(x-w/2+3,y-h/2+3,w-6,h-6,17);T.c.stroke()}
 }
 function certo(T,x,y,z=1){T.dot(x,y,17*z,verde);T.path([[x-8*z,y],[x-2*z,y+7*z],[x+9*z,y-7*z]],creme,5*z)}
 // Bolinhas de quantas etapas faltam, no canto de cima.
 function etapas(T,n,total){if(total>1)for(let i=0;i<total;i++)T.dot(690-(total-1-i)*24,62,8,i<n?ouro:'#c9a0b6')}

 const jogos={};
 // ---------------------------------------------------------------- memorizar o pedido
 jogos.pedido={
  create(g,{mix}){
    const n=[2,3,4,4,5][g.level-1],m=[5,6,8,8,9][g.level-1];
    const l=mix(g.itens);g.pede=l.slice(0,n);g.mesa=mix(l.slice(0,Math.min(m,l.length)));g.ok=[];g.fase='olha';g.ate=1.7+n*.95;g.espiou=0;
  },
  lugar(g,k){const m=g.mesa.length,cols=m>6?Math.ceil(m/2):m,l2=m>6,lin=l2?Math.floor(k/cols):0,na=l2&&lin?m-cols:cols,col=k-lin*cols,p=Math.min(116,640/cols);return [360+(col-(na-1)/2)*p,l2?318+lin*100:352]},
  tam:g=>g.mesa.length>6?88:104,
  hint(g){return g.fase==='olha'?'Olhe bem o pedido e guarde na memória.':'O que estava na bandeja? Toque em todos.'},
  gesto(g){if(g.fase!=='pega')return null;const k=g.mesa.findIndex(id=>g.pede.includes(id)&&!g.ok.includes(id));return k<0?null:[this.lugar(g,k)]},
  down(g,x,y){
    if(g.fase!=='pega')return;const w=this.tam(g)/2+6,k=g.mesa.findIndex((id,k)=>{const [a,b]=this.lugar(g,k);return Math.abs(x-a)<w&&Math.abs(y-b)<w});if(k<0)return;
    const id=g.mesa[k];if(g.ok.includes(id))return;
    if(g.pede.includes(id)){g.ok.push(id);brilha(g,x,y);nota(g,440*2**(g.ok.length*2/12));if(g.ok.length===g.pede.length){g.fase='fim';g.ate=g.time+1}}
    else{g.errado={k,t:g.time};aviso(g,'Esse não estava. Espie o pedido de novo!',x,y);g.fase='espia';g.ate=g.time+1.5}
  },
  up(){},
  tick(g){if(g.time<g.ate)return;if(g.fase==='olha'||g.fase==='espia'){g.fase='pega';som(g,'pop')}else if(g.fase==='fim')g.win=true},
  draw(T,g){
    const {box,dot}=T,t=g.time;palco(T,g);
    const ve=g.fase==='olha'||g.fase==='espia'||g.fase==='fim',n=g.pede.length;
    box(110,86,500,150,36,'#b66a55');box(110,78,500,150,36,'#ffcf9e');box(124,90,472,124,28,'#fff6e2');
    g.pede.forEach((id,i)=>{const x=360+(i-(n-1)/2)*Math.min(112,450/n);
      if(ve||g.ok.includes(id))obj(T,id,x,152+(ve?4*Math.sin(t*3+i):0),94);
      else{dot(x,152,33,'#f0d3bb');T.text('?',x,155,42,'#b87e70')}
      if(g.ok.includes(id))certo(T,x+34,186,.85)});
    if(g.fase==='olha'){const u=clamp((g.ate-t)/(1.7+n*.95),0,1);box(240,244,240,14,7,'#e9b797');box(240,244,240*u,14,7,verde)}
    const w=this.tam(g);
    g.mesa.forEach((id,k)=>{const [x,y]=this.lugar(g,k),ruim=g.errado?.k===k&&t-g.errado.t<.6;T.c.save();if(g.fase==='olha')T.c.globalAlpha=.35;
      carta(T,x+(ruim?6*Math.sin(t*50):0),y,w,w,g.ok.includes(id)?'ok':'',t);if(g.fase!=='olha')obj(T,id,x,y,w*.76);else T.text('?',x,y+2,40,'#c79a9f');T.c.restore()});
  }
 };
 // ---------------------------------------------------------------- copos mágicos
 jogos.copos={
  create(g,{ri,mix}){g.n=0;g.total=2;g.copos=g.level>=4?4:3;g.id2=mix(g.itens);g.ri=ri;this.nova(g)},
  nova(g){
    g.item=g.id2[g.n%g.id2.length];g.lugar=faixa(g.copos);g.certo=g.ri(g.copos);g.fase='mostra';g.ate=g.time+1.5;g.trocas=[2,3,4,5,6][g.level-1]+g.n;g.feitas=0;g.troca=null;g.dur=[.75,.66,.56,.5,.42][g.level-1];g.abre=null;
  },
  x:(g,p)=>360+(p-(g.copos-1)/2)*(g.copos===4?158:190),
  posicao(g,k){
    const p=g.lugar[k],q=g.troca;if(!q||!q.par.includes(k))return [this.x(g,p),268];
    const u=suave(clamp((g.time-q.t)/g.dur,0,1)),o=g.lugar[q.par[0]===k?q.par[1]:q.par[0]],a=this.x(g,p),b=this.x(g,o);
    return [a+(b-a)*u,268+(q.par[0]===k?-1:1)*46*Math.sin(u*Math.PI)];
  },
  hint(g){return g.fase==='mostra'?'Veja em qual copo o objeto está.':g.fase==='mexe'?'Siga o copo com os olhos!':'Em qual copo está? Toque nele.'},
  gesto(g){return g.fase==='escolhe'?[this.posicao(g,g.certo)]:null},
  down(g,x,y){
    if(g.fase!=='escolhe')return;const k=faixa(g.copos).find(k=>{const [a,b]=this.posicao(g,k);return Math.abs(x-a)<74&&Math.abs(y-b)<92&&g.abre?.k!==k});if(k==null)return;
    g.abre={k,t:g.time};
    if(k===g.certo){g.fase='achou';g.ate=g.time+1.25;brilha(g,this.posicao(g,k)[0],270,null,14);nota(g,523);nota(g,784,.3)}
    else{aviso(g,'Vazio! Tente outro copo.',x,y);g.fase='errou';g.ate=g.time+.9}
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
    const {c,box,dot,path}=T,t=g.time;palco(T,g,'#dfe4ff','#cdb1ee');etapas(T,g.n,g.total);
    box(50,322,620,60,28,'#8d63cf');box(50,314,620,58,28,'#b795ea');
    const ordem=faixa(g.copos).sort((a,b)=>this.posicao(g,a)[1]-this.posicao(g,b)[1]);
    for(const k of ordem){
      const [x,y]=this.posicao(g,k);let sobe=0;
      if(g.fase==='mostra')sobe=k===g.certo?86*Math.sin(Math.min(1,Math.max(0,(g.ate-t)/.45))*Math.PI/2):0;
      if(g.abre?.k===k)sobe=86*Math.min(1,(t-g.abre.t)/.22);
      dot(x,y+62,58,'#4b2b5226',12);
      if(k===g.certo&&sobe>4)obj(T,g.item,x,y+20,82);
      T.local(x,y-sobe,()=>{
        path([[-44,-62],[44,-62],[62,62],[-62,62]],'#c93572');path([[-40,-62],[28,-62],[42,62],[-58,62]],rosa);
        box(-66,50,132,20,10,'#ffd0e2');box(-48,-72,96,17,8,'#ffd0e2');T.star(0,-4,25,ouro);
      });
      if(g.fase==='escolhe')T.text('?',x,y-94+3*Math.sin(t*5+k),34,roxo);
    }
  }
 };
 // ---------------------------------------------------------------- siga as luzes
 const TONS=[262,330,392,523,587],PLACAS=[rosa,azul,ouro,verde,roxo];
 jogos.ordem={
  create(g,{ri,mix}){
    g.placas=g.level>=5?5:g.level>=2?4:3;g.obj=mix(g.itens).slice(0,g.placas);g.fim=[3,4,4,5,6][g.level-1];g.seq=[];
    while(g.seq.length<g.fim){let k=ri(g.placas);if(k===g.seq.at(-1)&&k===g.seq.at(-2))k=(k+1)%g.placas;g.seq.push(k)}
    g.len=g.fim-1;g.fase='toca';g.t0=.9;g.n=0;g.acesa=[-1,-9];g.passo=[.72,.68,.62,.56,.5][g.level-1];g.dada=-1;
  },
  x:(g,k)=>360+(k-(g.placas-1)/2)*(g.placas===5?134:g.placas===4?162:204),
  hint(g){return g.fase==='toca'?'Olhe a ordem das luzes.':'Sua vez! Toque na mesma ordem.'},
  gesto(g){return g.fase==='vez'?[[this.x(g,g.seq[g.n]),250]]:null},
  acende(g,k){g.acesa=[k,g.time];nota(g,TONS[k],.32,.13)},
  down(g,x,y){
    if(g.fase!=='vez')return;const k=faixa(g.placas).find(k=>Math.abs(x-this.x(g,k))<(g.placas===5?64:76)&&Math.abs(y-250)<92);if(k==null)return;
    this.acende(g,k);
    if(k!==g.seq[g.n]){aviso(g,'Quase! Olhe a ordem de novo.',x,y);g.fase='toca';g.t0=g.time+1;g.n=0;g.dada=-1;return}
    brilha(g,x,190,PLACAS[k],6);
    if(++g.n===g.len){g.fase='bravo';g.ate=g.time+.85}
  },
  up(){},
  tick(g){
    if(g.fase==='toca'){const i=Math.floor((g.time-g.t0)/g.passo);if(i>g.dada&&i>=0){g.dada=i;if(i<g.len)this.acende(g,g.seq[i]);else{g.fase='vez';g.n=0}}}
    else if(g.fase==='bravo'&&g.time>=g.ate){if(g.len===g.fim)g.win=true;else{g.len++;g.fase='toca';g.t0=g.time+.4;g.dada=-1;g.n=0}}
  },
  draw(T,g){
    const {c,box,dot}=T,t=g.time;palco(T,g,'#d6f3ff','#9bd6cf');
    const w=g.placas===5?120:g.placas===4?146:176;
    for(let k=0;k<g.placas;k++){
      const x=this.x(g,k),on=g.acesa[0]===k&&t-g.acesa[1]<.42,z=on?1.09:1;
      T.local(x,250,()=>{box(-w/2,-84,w,176,28,'#4b2b5240');box(-w/2,-92,w,176,28,PLACAS[k]);box(-w/2+9,-83,w-18,w-18>150?150:w-10,22,on?'#fffde0':'#ffffffa8');if(on){T.ring(0,-14,w*.42,'#fff',7)}obj(T,g.obj[k],0,-14,w*.62);dot(0,66,9,on?'#fff':'#ffffff70')},z);
    }
    for(let i=0;i<g.len;i++){const x=360+(i-(g.len-1)/2)*34,on=g.fase==='toca'?i<=g.dada:g.fase==='bravo'||i<g.n;dot(x,86,12,creme);dot(x,86,9,on?(g.fase==='toca'?ouro:verde):'#d9c2cb')}
  }
 };
 // ---------------------------------------------------------------- qual é o diferente?
 jogos.intruso={
  create(g,{ri,mix}){g.n=0;g.total=[2,3,3,3,4][g.level-1];g.ri=ri;g.sacola=mix(g.itens);this.nova(g)},
  nova(g){
    const [cols,rows]=[[3,2],[4,2],[4,3],[5,3],[5,3]][g.level-1],s=g.sacola,a=s[g.n*2%s.length],b=s[(g.n*2+1)%s.length];
    // Do mais fácil (outro objeto) ao mais fino (só o tamanho ou a posição mudam).
    g.modo=['objeto','objeto','giro','tamanho','objeto'][(g.level-1+g.n)%([1,2,3,4,4][g.level-1])];
    Object.assign(g,{cols,rows,a,b,certo:g.ri(cols*rows),entrou:g.time,achou:null});
  },
  lugar(g,k){const px=g.cols===5?122:g.cols===4?142:176,py=g.rows===3?116:158;return [360+(k%g.cols-(g.cols-1)/2)*px,266+(Math.floor(k/g.cols)-(g.rows-1)/2)*py]},
  tam:g=>g.rows===3?98:136,
  hint:g=>'Um deles é diferente. Toque nele!',
  gesto(g){return g.achou==null?[this.lugar(g,g.certo)]:null},
  down(g,x,y){
    if(g.achou!=null)return;const w=this.tam(g)/2+5,k=faixa(g.cols*g.rows).find(k=>{const [a,b]=this.lugar(g,k);return Math.abs(x-a)<w&&Math.abs(y-b)<w});if(k==null)return;
    if(k===g.certo){g.achou=g.time;brilha(g,x,y,null,14);nota(g,440+g.n*80);nota(g,660+g.n*80,.3)}else{g.errado={k,t:g.time};aviso(g,'Esse é igual aos outros. Procure mais!',x,y)}
  },
  up(){},
  tick(g){if(g.achou!=null&&g.time-g.achou>.95){if(++g.n===g.total)g.win=true;else this.nova(g)}},
  draw(T,g){
    const t=g.time;palco(T,g,'#e4f7d9','#bfe08f');etapas(T,g.n,g.total);const w=this.tam(g);
    for(let k=0;k<g.cols*g.rows;k++){
      const [x,y]=this.lugar(g,k),é=k===g.certo,z=clamp((t-g.entrou)*5-k*.12,0,1),ruim=g.errado?.k===k&&t-g.errado.t<.5;if(z<=0)continue;
      T.local(x+(ruim?6*Math.sin(t*50):0),y,()=>{
        carta(T,0,0,w,w,é&&g.achou!=null?'ok':'',t);
        const id=é&&g.modo==='objeto'?g.b:g.a,gi=é&&g.modo==='giro'?Math.PI:0,s=é&&g.modo==='tamanho'?.56:1;
        T.local(0,0,()=>obj(T,id,0,0,w*.76),s,gi);
      },é&&g.achou!=null?1+.08*Math.sin((t-g.achou)*9):z);
    }
  }
 };
 // ---------------------------------------------------------------- esteira de separar
 const GRUPOS=[
  [['frutas',['maca','pera','laranja','morango','banana','uva']],['bichos',['coelho','gato','pato','vaca','raposa','coruja']]],
  [['doces',['bolo','cupcake','sorvete','pirulito','rosquinha','biscoito']],['brinquedos',['bola','ursinho','trem','robo','aviao','piao']]],
  [['moda',['vestido','coroa','chapéu','cachecol','joias']],['frutas',['cenoura','abobora','cereja','banana','pera']]],
  [['jardim',['flor','girassol','cogumelo','regador','arbusto']],['casa',['bule','almofada','livros','lanterna','espelho']]]
 ];
 jogos.esteira={
  create(g,{ri,mix}){
    const par=GRUPOS[ri(GRUPOS.length)];g.caixas=ri(2)?[par[0],par[1]]:[par[1],par[0]];
    g.total=[6,7,9,10,12][g.level-1];g.fila=[];
    while(g.fila.length<g.total){const k=g.fila.length<2?g.fila.length:ri(2),l=g.caixas[k][1];g.fila.push({grupo:g.caixas[k][0],id:l[ri(l.length)]})}
    g.fila=mix(g.fila);g.n=0;g.chega=0;g.voa=null;g.trocaEm=g.level>=4?Math.floor(g.total/2):-1;g.mudou=-9;
  },
  hint(g){return g.time-g.mudou<2.4?'As caixas trocaram de lugar! Olhe bem.':'Leve cada um para a caixa da sua turma.'},
  alvo:(g,k)=>[k?610:110,238],
  gesto(g){if(g.voa||g.time-g.chega<.5||g.time-g.mudou<.7)return null;const k=g.caixas.findIndex(q=>q[0]===g.fila[g.n]?.grupo);return k<0?null:[[360,330],this.alvo(g,k)]},
  down(g,x,y,d){if(!g.voa&&g.n<g.total&&Math.hypot(x-360,y-330)<84&&g.time-g.mudou>.6){d.pega=true;som(g,'pop')}},
  up(g,x,y,d){
    if(!d.pega)return;const k=x<285?0:x>435?1:-1;if(k<0)return;
    if(g.caixas[k][0]===g.fila[g.n].grupo){g.voa={x,y,k,t:g.time,id:g.fila[g.n].id};nota(g,392*2**((g.n%8)/12))}
    else aviso(g,'Essa não é a turma dele. Veja o desenho da caixa!',x,y);
  },
  tick(g){
    if(g.fim){if(g.time-g.fim>.6)g.win=true;return}
    if(!g.voa||g.time-g.voa.t<.24)return;
    brilha(g,...this.alvo(g,g.voa.k),null,7);g.voa=null;g.n++;g.chega=g.time;
    if(g.n===g.total)g.fim=g.time;
    else if(g.n===g.trocaEm){g.caixas.reverse();g.mudou=g.time;nota(g,262,.4,.12,'square')}
  },
  draw(T,g){
    const {c,box,dot,path}=T,t=g.time;palco(T,g,'#dff1ff','#a5bfd9');
    box(-10,392,740,56,0,'#5a5f86');for(let i=-1;i<13;i++){const x=i*62-((Math.min(t,g.chega+.45)*150)%62);path([[x,396],[x+30,396],[x+18,444],[x-12,444]],'#6f75a3')}box(-10,386,740,9,4,'#8f96c6');box(-10,444,740,10,4,'#444869');
    const gira=clamp((t-g.mudou)/.6,0,1);
    g.caixas.forEach(([nome,l],k)=>{let [x,y]=this.alvo(g,k);if(gira<1){const de=this.alvo(g,1-k)[0];x=de+(x-de)*suave(gira);y-=60*Math.sin(gira*Math.PI)*(k?1:-1)}
      const cor=[rosa,azul][GRUPOS.flat().findIndex(q=>q[0]===nome)%2];
      T.local(x,y,()=>{box(-86,-86,172,170,26,'#4b2b5230');box(-86,-94,172,170,26,cor);box(-74,-82,148,146,20,creme);obj(T,l[0],-33,-38,62);obj(T,l[1],33,-38,62);obj(T,l[2],0,26,62)},1+(g.voa?.k===k?.05:0))});
    const at=g.fila[g.n];
    if(at&&!g.voa){const u=suave(clamp((t-g.chega)/.42,0,1)),h=g.hold?.pega?g.hold:null,x=h?h.x:360+(1-u)*300,y=h?h.y:330;dot(x,392,40,'#2b274830',9);dot(x,y,58,'#ffffffd8');obj(T,at.id,x,y,94)}
    if(g.fila[g.n+1])obj(T,g.fila[g.n+1].id,560+(1-suave(clamp((t-g.chega)/.42,0,1)))*150,356,58);
    if(g.voa){const [a,b]=this.alvo(g,g.voa.k),u=clamp((t-g.voa.t)/.24,0,1);obj(T,g.voa.id,g.voa.x+(a-g.voa.x)*u,g.voa.y+(b-g.voa.y)*u,94*(1-.5*u))}
    box(304,54,112,34,17,'#fffaf0f2');T.text(g.n+' / '+g.total,360,72,20);
  }
 };
 // ---------------------------------------------------------------- quantos ficaram?
 jogos.conta={
  create(g,{ri,mix}){g.r=0;g.total=[2,2,2,3,3][g.level-1];g.ri=ri;g.mix=mix;g.sacola=mix(g.itens);this.nova(g)},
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
  x:(g,k)=>360+(k-(g.op.length-1)/2)*136,
  hint(g){return g.fase==='conta'?'Quantos ficaram na caixa? Toque no número.':g.fase==='abre'?(g.certo===1?'Muito bem! Ficou 1.':'Muito bem! Ficaram '+g.certo+'.'):'Conte quem entra e quem sai da caixa.'},
  gesto(g){return g.fase==='conta'?[[this.x(g,g.op.indexOf(g.certo)),420]]:null},
  down(g,x,y){
    if(g.fase!=='conta')return;
    const k=g.op.findIndex((_,k)=>Math.abs(x-this.x(g,k))<62&&Math.abs(y-420)<54);if(k<0)return;
    if(g.op[k]===g.certo){g.fase='abre';g.ate=g.time+1.5;brilha(g,x,y,null,14);nota(g,523);nota(g,659,.3)}
    else{g.errado={k,t:g.time};g.espia=g.time+2.1;aviso(g,'Vamos espiar e contar juntos.',x,y)}
  },
  up(){},
  tick(g){
    if(g.fase==='mostra'){const i=Math.floor((g.time-g.t0-this.inicio)/g.passo);if(i>g.som&&i>=0&&i<g.acoes.length){g.som=i;nota(g,g.acoes[i]>0?440+i*30:300-i*8,.12,.09)}if(g.time-g.t0-this.inicio>=g.acoes.length*g.passo+.35)g.fase='conta'}
    else if(g.fase==='abre'&&g.time>=g.ate){if(++g.r===g.total)g.win=true;else this.nova(g)}
  },
  grade(T,g,n,esc=1){const cols=n>5?5:n;for(let i=0;i<n;i++){const lin=Math.floor(i/5),na=Math.min(5,n-lin*5);obj(T,g.item,360+(i%5-(na-1)/2)*58,(n>5?212:240)+lin*62,56*esc)}},
  draw(T,g){
    const {c,box,path}=T,t=g.time;palco(T,g,'#fff0c9','#f0c27f');etapas(T,g.r,g.total);
    const u=t-g.t0,aberta=g.fase==='abre'||g.espia>t,tampa=aberta?1:g.fase==='mostra'?clamp((this.inicio-.25-u)/.4,0,1):0;
    box(196,168,328,152,20,'#8a5138');box(208,178,304,132,14,'#5f3527');
    if(tampa>0||aberta)this.grade(T,g,g.fase==='mostra'?g.a:g.certo);
    if(g.fase==='mostra'&&u>this.inicio){const v=(u-this.inicio)/g.passo,i=Math.floor(v),f=v-i,s=g.acoes[i];
      if(s>0)obj(T,g.item,90+f*250,120+Math.max(0,f-.7)*330-70*Math.sin(f*Math.PI),82*(1-Math.max(0,f-.75)*2));
      if(s<0)obj(T,g.item,380+f*270,230-100*Math.sin(Math.min(1,f*1.1)*Math.PI*.8),82*Math.min(1,.4+f*2));
      if(s){box(312,60,96,44,22,s>0?verde:laranja);T.text(s>0?'+ 1':'− 1',360,83,28,creme)}
    }
    c.save();c.globalAlpha=1;const sobe=tampa*150;c.beginPath();c.rect(0,0,720,322);c.clip();
    if(tampa<1){box(196,168-sobe,328,152,20,'#c98455');for(const y of [204,240,276])box(206,y-sobe,308,5,2,'#a9643f');T.star(360,242-sobe,34,ouro);box(186,156-sobe,348,24,12,'#e0a06b')}c.restore();
    if(tampa===1&&g.fase==='mostra'){T.text(g.a,560,240,54,'#a8562f')}
    if(g.fase==='conta'||g.fase==='abre')g.op.forEach((v,k)=>{const x=this.x(g,k),ruim=g.errado?.k===k&&t-g.errado.t<.6,ok=g.fase==='abre'&&v===g.certo;box(x-56+(ruim?6*Math.sin(t*50):0),374,112,96,24,'#a8623f');box(x-56+(ruim?6*Math.sin(t*50):0),366,112,96,24,ok?'#d5f7e4':creme);T.text(v,x,416,54,ok?verde:ink)});
  }
 };
 for(const [t,j] of Object.entries(jogos)){
   const chave='d48'+t,desenha=j.draw,cria=j.create;
   N.jogos[chave]={...j,create(g,r){g.itens=TEMAS[g.tema]||TEMAS[atual]||TEMAS.brinquedos;cria.call(this,g,r)},draw(T,g,capa){T.c.save();desenha.call(this,T,g,capa);T.c.restore()}};
 }
 let atual='brinquedos';
 function criar(tipo,id,level,random=Math.random){
   atual=TEMA_DE[id]||'brinquedos';
   const g=N.create('d48'+tipo,Math.max(1,Math.min(5,level)),random);g.tema=atual;return g;
 }
 function next(turn,tipo){N.abrir(turn,criar(tipo,turn.id,turn.level),'Desafio surpresa: '+TIPOS[tipo].toLowerCase())}
 return {TIPOS,tipos,TEMAS,TEMA_DE,escolher,criar,next};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Desafios48;
