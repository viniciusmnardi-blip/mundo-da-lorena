// Regra do pai: cada minijogo é do personagem que convida, e o desafio surpresa também.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const N=require('../js/novos47.js');global.Novos47=N;
const Familia=global.Familia=require('../js/familia.js');global.Tela48=require('../js/tela48.js').Tela48;
const D=require('../js/desafios48.js'),W=require('../js/mundos52.js'),A=require('../js/acervo52.js'),P=require('../js/partida48.js');
const Bairro=require('../js/bairro.js');
const Voz53=require('../js/voz53.js'),Falas53=new Function(fs.readFileSync(__dirname+'/../js/falas53.js','utf8')+';return Falas53')();
const gravada=t=>Voz53.roteiro(t,k=>Object.hasOwn(Falas53.i,k)).faltam;
const JOGOS=Object.keys(P.PESO),sorteio=s=>()=>(s=s*16807%2147483647)/2147483647;
// A ficha de FICHAS.md: quem convida para cada jogo.
const FICHA={vini:'circuito torre contas fogos47',ro:'vestir cha arrumar guardar mover banho42',juh:'hortinha cultivar frutas ritmo',vi:'tijolos encaixe parede ponte',jo:'pao batedeira camadas acucar cozinhar',
 airton:'fios luz sombras',matheus:'discos musica banda47',barbara:'estrelas voa47 baloes54',romeu:'herois46 espelhos54 escalada54',japa:'pintura46 adesivos46 lavagem46',alexandre:'voo trilha fotos54',max:'pista formas trilhos54',
 mariana:'costura pulseira tear43 sequencia pintar vitral colorir47',eduarda:'perfumaria lavar memoria bolhas',le:'rosquinhas metade sorvete47 balanca',debs:'garagem patio43 pneus43',vitorio:'carga entregas vias43 correio',
 una:'banhoPet visita passeio54',joe:'lacos43 look54 danca54',kurt:'busca43 disco54 lago54',otto:'gol43 penalti54 embaixada54',aila:'agil43 corrida54 slalom54',teslinha:'tesouro43 labirinto47 setas54',professora:'palavras silabas tracos54',fazendeira:'bichos pastor54 vozes54',guia:'tempo pegadas54 vagalumes54',lorena:'quebra47 cesta47 quarto54',tiajo:'buque54 canteiro54 poda54'};
const donoDe=Object.fromEntries(Object.entries(FICHA).flatMap(([p,l])=>l.split(' ').map(id=>[id,p])));
test('Temas • os 99 jogos têm um anfitrião só, o da ficha, e o desafio é no mundo dele',()=>{
 assert.equal(JOGOS.length,99);assert.equal(Object.keys(donoDe).length,99);assert.equal(Familia.donos.size,99);
 const todos=[...Object.values(Familia.profiles),...Object.values(Familia.staff).filter(s=>s.games),Familia.lolo].flatMap(p=>p.games).concat(Object.values(Familia.petGames).flat());
 assert.equal(todos.length,99,'nenhum jogo é de duas pessoas');assert.equal(new Set(todos).size,99);
 for(const id of JOGOS){
  const quem=Familia.anfitriao(id);assert.ok(quem?.name,id);assert.equal(W.de(quem).id,donoDe[id],id);assert.equal(global.Tela48.anfitriao(id),quem);
  for(const t of D.opcoes(id)){const g=D.criar(t,id,3,sorteio(77));assert.equal(g.mundo.id,donoDe[id],id+' '+t);assert.equal(g.quem,quem);assert.ok(W.M[donoDe[id]].tipos.includes(t));assert.ok(D.titulo(t,id).length>4)}
 }
});
test('Temas • cada personagem tem cenário, objetos, recipiente, dois grupos e dois ou mais desafios',()=>{
 assert.deepEqual(Object.keys(W.M).sort(),Object.keys(FICHA).sort());const titulos=new Set();
 for(const m of Object.values(W.M)){
  assert.equal(typeof W.cenas[m.cena],'function',m.id);assert.ok(m.itens.length>=8,m.id);assert.ok(m.tipos.length>=2&&m.tipos.length<=4,m.id);
  assert.equal(new Set(m.tipos).size,m.tipos.length);assert.equal(m.grupos.length,2);
  const [a,b]=m.grupos;assert.ok(a.ids.length>=3&&b.ids.length>=3,m.id);assert.ok(!a.ids.some(i=>b.ids.includes(i)),m.id);assert.notEqual(a.cor,b.cor);
  assert.equal(m.copo.length,3);assert.ok(m.luz[0]&&m.caixa.length===6);
  for(const id of [...m.itens,...a.ids,...b.ids,m.copo[0],m.caixa[5],...(m.luzes||[]),...(m.conta||[]),...(m.intruso||[])])assert.ok(A.existe(id),m.id+' '+id);
  for(const id of [...m.itens,...(m.conta||[])])assert.equal(A.nome(id).length,3,id);
  for(const t of m.tipos){assert.ok(m.titulos[t],m.id+' '+t);assert.equal(m.titulos[t],m.titulos[t].toUpperCase())}
  if(m.tipos.includes('pedido'))assert.match(m.pergunta,/\?$/);if(m.tipos.includes('ordem'))assert.match(m.vez,/mesma ordem!$/);
  // Um cone não se esconde debaixo de outro cone.
  assert.ok(m.itens.filter(i=>A.nome(i)[1]!==m.copo[2]).length>=5,m.id);
  titulos.add(m.cena+(m.tom||m.lugar));
 }
 assert.equal(titulos.size,28,'nenhum cenário se repete');
});
test('Temas • só aparecem objetos do mundo de quem convidou, em todos os níveis',()=>{
 for(const id of JOGOS)for(const t of D.opcoes(id))for(let l=1;l<=5;l++){
  const g=D.criar(t,id,l,sorteio(l*911+id.length)),m=g.mundo,dele=new Set([...m.itens,...m.grupos.flatMap(q=>q.ids),...(m.luzes||[]),...(m.conta||[]),...(m.intruso||[])]);
  for(const o of [...(g.pede||[]),...(g.mesa||[]),...(g.fila||[]).map(f=>f.id),...(g.obj||[]),...(t==='copos'?g.id2:[]),...(t==='conta'?[g.item]:[]),...(t==='intruso'?[g.a,g.b]:[])])assert.ok(dele.has(o),id+' '+t+' '+o);
  if(t==='copos')assert.ok(g.id2.every(o=>A.nome(o)[1]!==m.copo[2]));
 }
});
test('Temas • no banho o cachorro da tela também comanda o desafio',()=>{
 for(const pet of Familia.dogs){const q=Familia.anfitriao('banhoPet',pet);assert.equal(q.id,pet);for(let v=0;v<6;v++){const t=D.escolher('banhoPet',v,pet);assert.ok(W.M[pet].tipos.includes(t));assert.equal(D.criar(t,'banhoPet',2,sorteio(5),pet).mundo.id,pet)}}
});
test('Temas • toda fala do desafio está gravada',()=>{
 for(const id of JOGOS)for(const t of D.opcoes(id))for(const l of [1,3,5]){
  const g=D.criar(t,id,l,sorteio(31));
  for(let i=0;i<900&&!g.win;i++){const f=N.hint(g);assert.deepEqual(gravada(f),[],id+': '+f);assert.ok(!/undefined|objeto/.test(f),f);const p=N.gesto(g);if(p){N.down(g,...p[0]);for(const q of p.slice(1))N.move(g,...q);N.up(g,...p.at(-1))}for(let j=0;j<4;j++)N.tick(g,.05)}
  assert.ok(g.win,id+' '+t+' '+l);
 }
});
test('Temas • cada casa e cada loja chama para o jogo de quem está lá',()=>{
 const html=fs.readFileSync(__dirname+'/../index.html','utf8');
 for(const h of Bairro.homes)for(const id of [h.first,h.second])assert.ok(h.ids.includes(Familia.anfitriao(id).id),h.id+' '+id);
 for(const [shop,games] of [['escola',['palavras','silabas','tracos54']],['galinheiro',['bichos','pastor54','vozes54']],['cogumelo',['tempo','pegadas54','vagalumes54']]])assert.deepEqual(Familia.staff[shop].games,games);
 for(const [shop,quem] of [['pomar','Juh'],['estufa','Juh'],['sucos','Lê'],['arvore','Mariana'],['conservatorio','Matheus']]){
  const jogo=html.match(new RegExp("\\['"+shop+"','[^']+','(\\w+)'"))[1];assert.ok(Familia.anfitriao(jogo).name.includes(quem),shop);assert.ok(Familia.convites[shop].includes(quem))}
 assert.match(html,/from\(Familia\.anfitriao\(id\)\?\.games\|\|\[\]\)\|\|from\(themed\)/);
 assert.match(html,/Desafios48\.titulo\(p\.desafio,g\.id,g\.pet\)/);
});
