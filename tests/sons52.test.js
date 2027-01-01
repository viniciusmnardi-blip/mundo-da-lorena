const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('fs');
globalThis.window??=globalThis;
const Sons52=require('../js/sons52.js'),Paleta52=require('../js/paleta52.js');
const {PALETA,DESAFIO,MUNDOS,RETRATO,trilha}=Paleta52;
const IDS=['formas','bichos','arrumar','frutas','pintar','guardar','memoria','estrelas','lavar','correio','cultivar','cha','musica','mover','tempo','torre','cozinhar','sequencia','contas','bolhas','sombras','silabas','balanca','ponte','ritmo','metade','visita','palavras','trilha','banhoPet','tijolos','encaixe','parede','hortinha','pao','batedeira','camadas','acucar','rosquinhas','costura','vestir','perfumaria','fios','garagem','luz','pulseira','entregas','discos','voo','pista','carga','circuito','vitral','banho42','patio43','pneus43','tear43','vias43','busca43','gol43','agil43','tesouro43','lacos43','pintura46','adesivos46','lavagem46','herois46','quebra47','sorvete47','voa47','fogos47','colorir47','cesta47','labirinto47','banda47','baloes54','espelhos54','escalada54','fotos54','trilhos54','passeio54','look54','danca54','disco54','lago54','penalti54','embaixada54','corrida54','slalom54','setas54','tracos54','pastor54','vozes54','pegadas54','vagalumes54','quarto54','buque54','canteiro54','poda54'];
const CAMPOS=['pega','passo','junto','errado','etapa','certo','premio','nota'];

// Um AudioContext de mentira, com relógio que o teste adianta.
function mesa({ligado=()=>true,abafado=()=>false}={}){
 const nos=[],param=()=>({value:1,setTargetAtTime(v,t){this.alvo=v;this.t=t},cancelScheduledValues(){this.alvo=undefined}});
 const no=x=>({connect(){},gain:param(),pan:param(),playbackRate:param(),...x});
 const a={currentTime:1,sampleRate:44100,createGain:()=>no(),createStereoPanner:()=>no(),
  createBuffer:(c,n)=>({length:n,getChannelData:()=>new Float32Array(n)}),
  createBufferSource(){const s=no({start(t){s.ini=t;nos.push(s)},stop(t){s.fim=t}});return s}};
 return {a,nos,sons:Sons52.create({ac:()=>a,bus:()=>no(),ligado,abafado})};
}
// Alvos de eventos simples: janela e documento, com captura e bolha.
function palco(id){
 const f={j:{},d:{}},alvo=q=>({addEventListener:(n,fn)=>(f[q][n]??=[]).push(fn),innerWidth:800,navigator:{vibrate:p=>vib.push(p)},hidden:false});
 const vib=[],janela=alvo('j'),documento=alvo('d'),tabuleiro={closest:s=>s==='#gbody'?tabuleiro:null};
 let t=1000;const G={id,line:'',round:0,plano:[{level:1}],lock:false,finished:false};
 const m=mesa(),tocados=[],toca=m.sons.toca;m.sons.toca=(n,o)=>{const r=toca(n,o);if(r)tocados.push(n);return r};
 const antigos=[],SFX=Object.fromEntries(['pop','ok','no','coin','win','magic','water'].map(k=>[k,()=>antigos.push(k)]));
 const e={G,pausado:false,vibrar:true,sessao:G};
 const jogo=Paleta52.ligar({sons:m.sons,SFX,sessao:()=>e.sessao,pausado:()=>e.pausado,vibra:()=>e.vibrar,documento,janela,agora:()=>t});
 const manda=(n,x,y,meio)=>{const ev={target:tabuleiro,pointerId:1,isPrimary:true,clientX:x,clientY:y};f.j[n]?.forEach(q=>q(ev));meio?.();f.d[n]?.forEach(q=>q(ev))};
 const passa=ms=>{for(let i=0;i<ms;i+=50){t+=50;m.a.currentTime+=.05;jogo.quadro(t)}};
 return {...m,e,G,SFX,jogo,tocados,antigos,vib,manda,passa,documento,f};
}

test('A paleta cobre os 99 minijogos e só usa sons que existem',()=>{
 assert.equal(IDS.length,99);
 const src=fs.readFileSync('index.html','utf8');
 for(const id of ['formas','bichos','trilha','vitral','banho42'])assert.ok(src.includes("'"+id+"'"));
 for(const id of IDS){
  const p=PALETA[id];assert.ok(p,id);if(!p.comum)assert.ok(p.certo&&p.premio,id+' acerto e prêmio');
  if(!p.comum&&!p.soNota)assert.ok((p.pega||p.arrasta)&&(p.passo||p.nota),id+' pegar e passo');
  for(const q of [p,...(p.por||[]).map(x=>x[1]),DESAFIO])for(const k of CAMPOS)if(typeof q[k]==='string')assert.ok(Sons52.nomes.includes(q[k])&&!Sons52.ehLaco(q[k]),id+' '+k+' '+q[k]);
  for(const q of [p,...(p.por||[]).map(x=>x[1])])if(q.arrasta)assert.ok(Sons52.ehLaco(q.arrasta),id+' '+q.arrasta);
  if(p.espera)assert.ok(Sons52.ehLaco(p.espera[1]),id);
  assert.ok(trilha[id],'trilha de '+id);
 }
 assert.deepEqual(Object.keys(PALETA).filter(k=>!IDS.includes(k)),[]);
 for(const id of Object.keys(RETRATO))assert.ok(PALETA[id],id);
});
test('Cada som sai inteiro, sem estourar, sem clique nas pontas e com volume parecido',()=>{
 const vistos=new Set();
 for(const n of Sons52.nomes){
  const s=Sons52.amostras(n),laco=Sons52.ehLaco(n);let pico=0,ruim=0;
  for(const x of s){if(!Number.isFinite(x))ruim++;pico=Math.max(pico,Math.abs(x))}
  const db=20*Math.log10(pico);assert.equal(ruim,0,n);
  assert.ok(laco?db>-25&&db<-9:db>-14.1&&db<-5.9,n+' '+db.toFixed(1));
  assert.ok(s.length/Sons52.taxa<2.6,n);
  if(!laco){assert.ok(Math.abs(s[0])<.002&&Math.abs(s.at(-1))<.002,n+' ponta')}
  let soma=0;for(let i=0;i<s.length;i+=37)soma+=s[i]*(i%97);const chave=s.length+':'+soma.toFixed(5);
  assert.ok(!vistos.has(chave),n+' repetido');vistos.add(chave);
 }
});
test('No máximo 12 vozes, e o mesmo som espera 40 ms',()=>{
 const {a,sons}=mesa();
 assert.equal(sons.toca('madeira'),true);assert.equal(sons.toca('madeira'),false);
 a.currentTime+=.05;assert.equal(sons.toca('madeira'),true);
 for(const n of Sons52.nomes.filter(n=>!Sons52.ehLaco(n)).slice(0,30))sons.toca(n);
 assert.ok(sons.vozes<=12,'vozes '+sons.vozes);
 for(const n of Sons52.nomes.filter(Sons52.ehLaco).slice(0,6))sons.laco(n).ajusta(1);
 assert.ok(sons.lacos<=3);sons.toca('gota');assert.ok(sons.vozes+sons.lacos<=12);
 a.currentTime+=5;assert.equal(sons.vozes,0);
});
test('Um contínuo esquecido emudece sozinho e para() encerra a fonte',()=>{
 const {a,nos,sons}=mesa(),h=sons.laco('l_agua');h.ajusta(.8);
 assert.equal(nos.at(-1).loop,true);assert.equal(sons.lacos,1);assert.equal(sons.laco('l_agua'),h);
 h.para();assert.equal(sons.lacos,0);assert.ok(nos.at(-1).fim>a.currentTime);
 const g=fs.readFileSync('js/sons52.js','utf8');assert.match(g,/p\.setTargetAtTime\(0,t\+\.45/);
});
test('Com o som desligado nada toca, nem contínuo',()=>{
 let on=true;const {nos,sons}=mesa({ligado:()=>on}),h=sons.laco('l_agua');h.ajusta(1);on=false;h.ajusta(1);
 assert.equal(sons.lacos,0);const n=nos.length;assert.equal(sons.toca('gota'),false);assert.equal(sons.laco('l_agua').vivo,false);assert.equal(nos.length,n);
});
test('Pegar, arrastar, acertar, errar e vencer têm sons e vibrações diferentes',()=>{
 const p=palco('ponte');p.passa(100);
 p.manda('pointerdown',100,100);assert.deepEqual(p.tocados,['madeira']);assert.deepEqual(p.vib,[8]);
 for(let i=1;i<9;i++){p.manda('pointermove',100+i*20,100);p.passa(50)}
 assert.equal(p.sons.lacos,1,'arrastar');
 p.manda('pointerup',260,100,()=>p.SFX.pop());assert.ok(p.tocados.includes('martelo'));assert.equal(p.vib.at(-1),15);
 p.passa(200);assert.equal(p.sons.lacos,0,'soltou, calou');
 p.SFX.no();assert.ok(p.tocados.includes('ops'));assert.deepEqual(p.vib.at(-1),[30,20,30]);
 p.G.finished=true;p.SFX.win();assert.ok(p.tocados.includes('vitoria')&&p.tocados.includes('aplauso'));assert.ok(p.vib.at(-1).length>3);
 assert.deepEqual(p.antigos,[]);
});
test('A frase da dica escolhe a ferramenta: esponja, ducha e toalha',()=>{
 const p=palco('banhoPet'),som=l=>{p.G.line=l;return p.jogo.etapa(p.G).m.arrasta};
 assert.equal(som('Passe a esponja nas manchas do Kurt.'),'l_esfregar');
 assert.equal(som('Passe o chuveirinho na espuma.'),'l_chuveiro');
 assert.equal(som('Passe a toalha onde está molhado.'),'l_toalha');
});
test('Fechar, pausar, esconder a aba ou dormir para tudo',()=>{
 for(const modo of ['fechar','pausa','aba']){
  const p=palco('tijolos');p.G.line='Passe cimento sobre os tijolos.';p.passa(100);
  p.manda('pointerdown',100,100);for(let i=1;i<6;i++){p.manda('pointermove',100+i*30,100);p.passa(50)}
  assert.equal(p.sons.lacos,1,modo);
  if(modo==='fechar')p.e.sessao=null;
  if(modo==='pausa')p.e.pausado=true;
  if(modo==='aba'){p.documento.hidden=true;p.f.d.visibilitychange.forEach(f=>f())}
  p.passa(100);assert.equal(p.sons.lacos,0,modo);
  if(modo==='pausa'){const n=p.vib.length;p.SFX.pop();assert.equal(p.vib.length,n)}
 }
});
test('Peça largada fora do lugar volta com som; fora dos jogos os sons antigos continuam',()=>{
 const p=palco('metade');p.passa(100);p.manda('pointerdown',100,100);
 for(let i=1;i<6;i++){p.manda('pointermove',100+i*30,100);p.passa(50)}
 p.manda('pointerup',250,100);p.passa(200);assert.ok(p.tocados.includes('volta'));
 // Largada certa: o jogo avisa na hora e a peça não "volta".
 const q=palco('metade');q.passa(100);q.manda('pointerdown',100,100);
 for(let i=1;i<6;i++){q.manda('pointermove',100+i*30,100);q.passa(50)}
 q.manda('pointerup',250,100,()=>q.SFX.pop());q.passa(200);assert.ok(q.tocados.includes(PALETA.metade.passo)&&!q.tocados.includes('volta'));
 p.e.sessao=null;p.SFX.pop();p.SFX.ok();assert.deepEqual(p.antigos,['pop','ok']);assert.equal(p.jogo.tom(440,.2,'sine',.1),false);
});
test('Drone e pista ficam só com acerto, erro e vitória',()=>{
 for(const id of ['voo','pista']){const p=palco(id);p.passa(100);p.manda('pointerdown',9,9);for(let i=1;i<6;i++){p.manda('pointermove',i*30,9);p.passa(50)}
  assert.deepEqual(p.tocados,[]);assert.equal(p.sons.lacos,0);p.SFX.pop();assert.deepEqual(p.antigos,['pop']);p.SFX.no();assert.deepEqual(p.tocados,['ops']);p.SFX.ok();assert.ok(p.tocados.includes('acerto'))}
});
test('A vibração pode ser desligada e a escolha viaja na cópia do progresso',()=>{
 const p=palco('ponte');p.e.vibrar=false;p.passa(100);p.manda('pointerdown',9,9);p.SFX.no();assert.deepEqual(p.vib,[]);
 const h=fs.readFileSync('index.html','utf8');assert.match(h,/vibra52:true/);assert.match(h,/id="vibra52"/);
 assert.match(fs.readFileSync('js/progresso.js','utf8'),/out\.vibra52=v\.vibra52!==false/);
});
test('Tabuleiros sem aviso: o retrato percebe passo e erro',()=>{
 const p=palco('patio43');p.G.tabuleiro={hold:null,moves:0,exiting:false};p.passa(100);p.G.tabuleiro.moves=1;p.passa(100);assert.ok(p.tocados.includes('rodinhas'));
 const q=palco('tear43');q.G.tabuleiro={touch:null,n:0,mode:'move',wrong:0};q.passa(100);q.G.tabuleiro.wrong=3;q.passa(100);assert.ok(q.tocados.includes('ops'));
});
test('O desafio veste os 28 mundos, com luz afinada, recipiente e esteira do lugar',()=>{
 const W=require('../js/mundos52.js');
 assert.deepEqual(Object.keys(MUNDOS).sort(),Object.keys(W.M).sort());assert.equal(Object.keys(MUNDOS).length,28);
 for(const [k,[pega,certo,errado,copo,luz,anda,fim]]of Object.entries(MUNDOS)){
  for(const n of [pega,certo,errado,copo,luz,fim])assert.ok(Sons52.nomes.includes(n)&&!Sons52.ehLaco(n),k+' '+n);
  assert.ok(Sons52.ehLaco(anda),k+' '+anda);assert.notEqual(certo,errado,k);
  const p=palco('ponte');p.G.plano=[{level:1,desafio:'ordem'}];p.G.tabuleiro={id:'d48ordem',mundo:{id:k},sons:[],hold:null,time:1};p.passa(100);
  p.jogo.tom(392,.3,'triangle',.13);assert.deepEqual(p.tocados,[luz],k);
  p.G.tabuleiro={id:'d48esteira',mundo:{id:k},sons:[],hold:null,time:1,chega:.9};p.passa(100);assert.equal(p.sons.lacos,1,k);
  p.G.tabuleiro.chega=-9;p.passa(150);assert.equal(p.sons.lacos,0,k);
 }
});
test('Celeiro: a voz é a do bicho que recebeu a comida',()=>{
 const g={list:[3,0,2],a:[2,0,1],marked:new Set([0])};assert.equal(PALETA.bichos.passo(g),'galinha');g.marked.add(1);assert.equal(PALETA.bichos.passo(g),'vaca');
});
test('Vila: cada chão tem o seu passo; água e bichos param ao abrir um jogo',()=>{
 const p=palco('ponte');p.e.sessao=null;const chaos=[];
 for(const c of 'spgba'){p.a.currentTime+=.4;assert.equal(p.jogo.pisa(c),true);chaos.push(p.tocados.at(-1))}
 assert.equal(new Set(chaos).size,5);assert.equal(p.jogo.pisa(undefined),false);
 p.jogo.vila({agua:1,noite:false});assert.equal(p.sons.lacos,1);p.jogo.vila({agua:30,noite:false});assert.equal(p.sons.lacos,0);
 p.jogo.vila({agua:0,noite:true});p.e.sessao=p.G;p.jogo.vila({agua:0});assert.equal(p.sons.lacos,0);
});
