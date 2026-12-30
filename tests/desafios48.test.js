const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const N=require('../js/novos47.js');global.Novos47=N;global.Familia=require('../js/familia.js');global.Tela48=require('../js/tela48.js').Tela48;
const D=require('../js/desafios48.js'),W=require('../js/mundos52.js'),P=require('../js/partida48.js');
const sorteio=s=>()=>(s=s*16807%2147483647)/2147483647,JOGOS=Object.keys(P.PESO);
const criar=(t,l,s)=>D.criar(t,JOGOS[s*7%75],l,sorteio(s*7919+l));
const passar=(g,s)=>{for(let i=0;i<s*20;i++)N.tick(g,.05)};
function toque(g,p){N.down(g,...p[0]);for(const q of p.slice(1))N.move(g,...q);N.up(g,...p.at(-1))}
for(const t of D.tipos)test('Desafio • '+D.TIPOS[t]+' termina seguindo a mãozinha, em todos os níveis',()=>{
 for(let l=1;l<=5;l++)for(let s=1;s<=25;s++){
   const g=criar(t,l,s);let voltas=0;
   while(!g.win&&voltas++<900){const p=N.gesto(g);if(p){for(const [x,y] of p)assert.ok(x>=0&&x<=720&&y>=0&&y<=480,t+' fora da tela');toque(g,p)}passar(g,.15);assert.ok(N.hint(g).length>8)}
   assert.ok(g.win,t+' '+l+' '+s);assert.ok(!g.erros,t+' a ajuda não pode errar');
 }
});
test('Desafio • errar explica, conta um erro e deixa tentar de novo',()=>{
 const g=criar('pedido',3,4);passar(g,6);const k=g.mesa.findIndex(i=>!g.pede.includes(i));
 toque(g,[N.jogos.d48pedido.lugar(g,k)]);assert.equal(g.erros,1);assert.equal(g.fase,'espia');passar(g,2);assert.equal(g.fase,'pega');
 const o=criar('ordem',3,4);passar(o,6);assert.equal(o.fase,'vez');const errado=(o.seq[0]+1)%o.placas;
 toque(o,[[N.jogos.d48ordem.x(o,errado),N.jogos.d48ordem.Y]]);assert.equal(o.fase,'toca');assert.equal(o.n,0);
 const c=criar('conta',5,9);passar(c,20);assert.equal(c.fase,'conta');assert.equal(new Set(c.op).size,c.op.length);assert.ok(c.op.includes(c.certo)&&c.op.every(n=>n>0));assert.equal(c.a+c.mais-c.menos,c.certo);
});
test('Desafio • cada mundo tem objetos de sobra e o tipo muda a cada partida',()=>{
 for(const m of Object.values(W.M)){assert.ok(m.itens.length>=8,m.id);assert.equal(new Set(m.itens).size,m.itens.length,m.id)}
 for(const id of JOGOS){const v=Array.from({length:6},(_,i)=>D.escolher(id,i));assert.ok(new Set(v).size>=2,id);for(let i=1;i<v.length;i++)assert.notEqual(v[i],v[i-1],id);assert.ok(!v.includes(D.EVITA[id]),id)}
});
test('Retratos • falha ao carregar tenta de novo, mostra o boneco e depois a foto',()=>{
 const imgs=[],espera=[];let desenhos=[];
 class Img{set src(v){this.s=v;imgs.push(this)}get src(){return this.s}}
 const document={createElement:()=>({getContext:()=>({clearRect(){},fillRect(){},drawImage:im=>desenhos.push(im)}),setAttribute(){}})};
 const R=vm.runInNewContext(fs.readFileSync('js/tela48.js','utf8')+';Retratos48',{Image:Img,document,setTimeout:(f,ms)=>espera.push(f)});
 const boneco={width:100,height:160};R.foto({id:'vini'},()=>boneco);
 assert.equal(desenhos.at(-1),boneco);assert.equal(imgs.length,1);
 for(let i=0;i<3;i++){imgs.at(-1).onerror();espera.shift()()}
 assert.equal(imgs.length,4);assert.match(imgs.at(-1).src,/vini\.webp\?r=4/);assert.equal(R.pronto('vini'),false);
 imgs.at(-1).onload();assert.equal(desenhos.at(-1),imgs.at(-1),'a foto entra no lugar do boneco sem reabrir a tela');
 desenhos=[];R.foto({id:'vini'});assert.equal(desenhos.length,1);assert.equal(R.foto({id:'florista'}),null);
 for(let i=0;i<12;i++){R.foto({id:'ro'},()=>boneco);const m=imgs.findLast(q=>q.src.includes('/ro.'));m.onerror();espera.splice(0).forEach(f=>f())}
 const m=imgs.findLast(q=>q.src.includes('/ro.'));m.onload();assert.equal(R.pronto('ro'),true);
 for(const id of R.IDS)assert.ok(fs.existsSync(R.caminho(id)),id);
});
