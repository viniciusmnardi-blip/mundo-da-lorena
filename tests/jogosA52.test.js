// 5.2: consertos dos jogos de js/historias.js achados jogando com o dedo.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const H=vm.runInNewContext(['guia47','cuidados','historias'].map(f=>fs.readFileSync('js/'+f+'.js','utf8')).join('\n')+';Historias',{});
const sorte=(k=7)=>()=>{k=k*16807%2147483647;return k/2147483647};
const lado=(i,l=3)=>360+(i-(l-1)/2)*Math.min(218,655/l);
const arrasta=(g,a,b,c,d)=>{H.act(g,a,b,'start');H.act(g,c,d,'move');return H.act(g,c,d,'end')};
const toca=(g,a,b)=>{const r=H.act(g,a,b,'start');return H.act(g,a,b,'end')??r};

test('Área de toque • o cartão inteiro pega a peça, inclusive os cantos, com sete peças na mesa',()=>{
 for(const [id,nivel] of [['guardar',4],['palavras',5],['silabas',5],['bichos',3],['formas',4],['tempo',1]]){
   const g=H.create(id,sorte(),nivel);g.ribbons=g.ribbons&&[];
   const l=g.tiles?.length||g.list?.length||3,meia=Math.min(174,614/l)/2-3;
   for(let i=0;i<l;i++)for(const [dx,dy] of [[-meia,-58],[meia,-58],[-meia,58],[meia,58]]){
     if(id==='formas'&&dx>0&&dy<0)continue;
     assert.equal(H.act(g,lado(i,l)+dx,399+dy,'start'),'pick',[id,i,dx,dy].join());
     assert.equal(g.selected,i,id);H.act(g,0,0,'cancel');
   }
 }
});
test('Área de toque • tecla, carta e receita respondem também na beirada do desenho',()=>{
 let g=H.create('musica',sorte(),1);const k=g.seq[0];
 assert.equal(H.act(g,156+204*k+80,182,'start'),'ok');
 g=H.create('memoria',sorte(),1);const [x,y]=g.grid.points[0];
 assert.equal(H.act(g,x+80,y-85,'start'),'ok');assert.equal(g.selected,0);
 g=H.create('cozinhar',sorte(),1);toca(g,149+84,132-92);assert.equal(g.phase,'ingredientes');
});
test('Resposta na hora • a nota toca e a carta vira ao encostar, sem esperar o dedo sair',()=>{
 const g=H.create('musica',sorte(),1);
 assert.equal(H.act(g,156+204*g.seq[0],293,'start'),'ok');assert.equal(g.n,1);assert.equal(g.lit,g.seq[0]);
 assert.equal(H.act(g,156+204*g.seq[0],293,'end'),undefined);assert.equal(g.n,1);
});
test('Erro justo • soltar no meio do caminho não conta erro, soltar no lugar trocado conta',()=>{
 for(const [id,nivel] of [['formas',1],['bichos',1],['guardar',1],['palavras',1],['silabas',1],['tempo',1]]){
   const g=H.create(id,sorte(19),nivel),l=g.tiles?.length||g.list?.length||3;
   assert.equal(arrasta(g,lado(0,l),399,lado(0,l)+40,id==='tempo'?330:333),'chosen',id);
   assert.ok(!g.errors,id);assert.equal(g.n,0);assert.equal(g.selected,-1);
 }
 let g=H.create('formas',sorte(19),1);
 assert.equal(arrasta(g,lado(0),399,lado((g.a[0]+1)%3),164),'miss');
 g=H.create('frutas',sorte(),1);assert.equal(arrasta(g,...g.orchard[0],300,250),'chosen');
 g=H.create('correio',sorte(),1);assert.equal(arrasta(g,360,391,430,330),'chosen');
 assert.equal(arrasta(g,360,391,lado((g.v+1)%3),190),'miss');
 g=H.create('contas',sorte(),1);assert.equal(arrasta(g,lado(0,g.two),394,lado(0,g.two),345),'chosen');
});
test('Estrelas e ursinho • tocar na próxima da ordem mostra a seta, sem contar erro',()=>{
 for(const id of ['estrelas','mover']){
   const g=H.create(id,sorte(),3),p=id==='mover'?g.points:g.seq.map((_,i)=>g.points[g.seq.indexOf(i)]);
   arrasta(g,...p[0],...p[1]);assert.equal(g.n,2);
   assert.equal(H.act(g,...p[2],'start'),'chosen');assert.ok(g.guide);assert.ok(!g.errors);
   assert.equal(H.act(g,...p[4],'start'),'miss');assert.equal(g.n,2);
 }
});
test('Cultivar • a flor só abre com a criança regando: segurar conta, soltar para, e a água não some',()=>{
 const g=H.create('cultivar',sorte(),1);g.clock=0;
 arrasta(g,134,332,360,261);assert.equal(g.n,1);
 for(let i=0;i<40;i++)H.passo(g,.05);assert.equal(g.grow,0);
 H.act(g,585,289,'start');H.act(g,360,215,'move');const antes=g.grow;
 for(let i=0;i<10;i++)H.passo(g,.05);
 assert.ok(g.grow>antes+.25&&g.grow<1);
 H.act(g,360,215,'end');const parou=g.grow;for(let i=0;i<40;i++)H.passo(g,.05);
 assert.equal(g.grow,parou);assert.equal(g.n,1);
 H.act(g,585,289,'start');H.act(g,360,215,'move');
 let fim=false;for(let i=0;i<60&&!fim;i++)fim=H.passo(g,.05);
 assert.ok(fim);assert.equal(g.n,3);assert.equal(g.drag,null);
});
test('Chá • segurar o bule em cima enche a xícara e o mesmo arrasto segue para a próxima',()=>{
 const g=H.create('cha',sorte(),1);g.clock=0;
 for(let j=0;j<g.total;j++)arrasta(g,360,395,lado(j,g.total),222);
 assert.equal(g.phase,'pour');H.act(g,360,399,'start');
 for(let j=0;j<g.total;j++){
   H.act(g,lado(j,g.total),222,'move');assert.equal(H.passo(g,.05),false);
   g.clock+=1;assert.equal(H.passo(g,.05),true);assert.equal(g.filled.size,j+1);
 }
 assert.equal(g.phase,'count');assert.equal(g.drag,null);
});
test('Contas e chá • do nível 3 em diante as respostas são vizinhas e nunca aparece o zero',()=>{
 for(const id of ['contas','cha'])for(let nivel=1;nivel<=5;nivel++)for(let i=1;i<60;i++){
   const g=H.create(id,sorte(i*911),nivel);
   assert.equal(new Set(g.opts).size,3);assert.ok(g.opts.includes(g.total));assert.ok(g.opts.every(k=>k>0));
   if(nivel>2)assert.ok(g.opts.every(k=>Math.abs(k-g.total)<3),id+g.opts);
 }
});
test('Sílabas • número errado é avisado como erro e a batida recomeça',()=>{
 const g=H.create('silabas',sorte(),3);
 g.parts.forEach((p,j)=>arrasta(g,lado(g.tiles.findIndex((t,k)=>t===p&&!g.marked.has(k)),3),399,lado(j,3),238));
 g.parts.forEach((_,j)=>toca(g,lado(j,3),236));assert.equal(g.phase,'count');
 assert.equal(toca(g,lado(g.choices.findIndex(k=>k!==3)),399),'miss');assert.equal(g.phase,'clap');
});
test('Frutas • as duas a mais do nível 5 ficam dentro da copa e longe das outras',()=>{
 const g=H.create('frutas',sorte(),5);assert.equal(g.orchard.length,7);
 g.orchard.forEach(([x,y],i)=>{
   assert.ok(y<=175&&y>=50);
   g.orchard.forEach(([a,b],j)=>{if(j>i)assert.ok(Math.hypot(a-x,b-y)>100)});
 });
});
test('Depois do erro • o jogo aponta a peça e o lugar certos, menos na memória',()=>{
 for(const id of H.keys)for(const nivel of [1,3,5]){
   const g=H.create(id,sorte(33),nivel);if(g.care)continue;
   const p=H.certo(g,-1);
   if(id==='memoria'){assert.equal(p,null);continue}
   if(id==='pintar'||p){assert.ok(p.length&&p.every(([x,y])=>x>=0&&x<=720&&y>=0&&y<=480),id)}
 }
 const g=H.create('formas',sorte(33),1);assert.equal(H.certo(g,1)[0][0],lado(g.a[1]));
 const f=H.create('frutas',sorte(33),5);assert.equal(H.certo(f,-1).length,5);
});
test('Mãos limpas • tocar nas mãos antes da hora só chama a atenção, trocar a ordem é erro',()=>{
 const g=H.create('lavar',sorte(),1);
 assert.equal(toca(g,252,243),'chosen');assert.equal(toca(g,608,382),'miss');assert.equal(g.n,0);
 toca(g,360,69);assert.equal(g.n,1);
});
// ---- cada jogo no mundo de quem convida
const W=vm.runInNewContext(fs.readFileSync('js/roupas52.js','utf8')+';Roupas52',{});
test('Mundos • os 21 jogos têm título e fala do mundo certo, sem restos do cenário antigo',()=>{
 for(const id of H.keys)if(!['arrumar','mover'].includes(id))assert.ok(W.TITULOS[id]?.every(Boolean),id);
 const antigos=/submarino|frutas na bandeja|para a cesta/;
 for(const id of H.keys)for(let nivel=1;nivel<=5;nivel++)for(let i=1;i<12;i++)assert.doesNotMatch(H.prompt(H.create(id,sorte(i*77),nivel)),antigos,id);
 // Tudo o que fala do mundo novo e não tem gravação é lido pela voz do aparelho.
 assert.ok(W.semVoz('Encaixe as peças no caminhão.'));assert.ok(W.semVoz('Junte os robôs na mesa.'));assert.ok(W.semVoz('Guarde 2 na caixa.'));
 assert.ok(!W.semVoz('Guarde cada coisa com as suas amigas.'));assert.ok(!W.semVoz('Escolha uma receita.'));
});
test('Correio • as cartas vão para a família e as três iniciais nunca se repetem',()=>{
 const nomes=new Set(W.FAMILIA.map(([n])=>n));assert.equal(nomes.size,W.FAMILIA.length);
 const G=vm.runInNewContext(['guia47','cuidados','roupas52','historias'].map(f=>fs.readFileSync('js/'+f+'.js','utf8')).join('\n')+';Historias',{});
 for(let i=1;i<80;i++){
   const g=G.create('correio',sorte(i*313),1+i%5);
   assert.equal(new Set(g.mail.map(([a])=>a)).size,3);
   for(const [a,b,quem] of g.mail){assert.ok(nomes.has(a+b));assert.match(quem,/^rosto:/)}
 }
});
test('Perfumaria • cada figura começa com uma letra só dela e as sombras são diferentes',()=>{
 const letras=new Map();
 for(let i=1;i<60;i++){
   const g=H.create('memoria',sorte(i*19),5);
   for(const f of g.faces){assert.equal(letras.get(f.letter)??f.key,f.key);letras.set(f.letter,f.key)}
   for(const f of H.create('memoria',sorte(i*19),2).faces)assert.ok(!['sabonete','toalha','creme'].includes(f.key));
 }
 assert.equal(letras.size,9);
});
