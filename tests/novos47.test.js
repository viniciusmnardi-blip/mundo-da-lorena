const test=require('node:test'),assert=require('node:assert/strict');
globalThis.Guia47=require('../js/guia47.js');
const N=require('../js/novos47.js'),D=require('../js/diario47.js');
const sorteio=s=>()=>((s=s*16807%2147483647)/2147483647);
// Joga seguindo só a mãozinha. Se a dica ensinar algo errado, a partida não termina.
function jogar(g,limite=2600){
 for(let i=0;i<limite&&!g.win;i++){
   N.tick(g,.05);const p=N.gesto(g);if(!p)continue;
   N.down(g,...p[0]);if(p.segurar)for(let t=0;t<p.segurar;t+=50)N.tick(g,.05);
   for(let k=1;k<p.length;k++)for(let j=1;j<=8;j++)N.move(g,p[k-1][0]+(p[k][0]-p[k-1][0])*j/8,p[k-1][1]+(p[k][1]-p[k-1][1])*j/8);
   N.up(g,...p.at(-1));
 }
 return g;
}
for(const id of N.keys)for(let level=1;level<=5;level++)test(id+' • nível '+level+' termina seguindo a mãozinha',()=>{
 for(let v=1;v<=12;v++){const g=jogar(N.create(id,level,sorteio(v*7919+level)));assert.ok(g.win,id+' variação '+v+' '+N.hint(g));assert.ok(N.hint(g).length>5)}
});
test('Um segundo dedo e um gesto cancelado não mexem na partida',()=>{
 const g=N.create('quebra47',2,sorteio(5)),[a,b]=N.gesto(g);
 N.down(g,...a,1);N.down(g,...b,2);assert.equal(g.hold.id,1);N.up(g,...b,2);assert.equal(g.n,0);
 N.up(g,...b,1,true);assert.equal(g.n,0);assert.equal(g.hold,null);N.down(g,...a,1);N.up(g,...b,1);assert.equal(g.n,1);
});
test('Errar não tira nada: sorvete, fogos e frutas só convidam a tentar de novo',()=>{
 const s=N.create('sorvete47',3,sorteio(9)),j=N.jogos.sorvete47;s.time=1;
 const o=j.opcoes(s),i=o.findIndex(k=>k!==j.certo(s));N.down(s,...j.lugar(s,i,o.length));N.up(s,424,200);
 assert.equal(s.casca,-1);assert.match(N.hint(s),/pedido/);
 const f=N.create('fogos47',2,sorteio(3)),e=[0,1,2].find(k=>k!==f.ordem[0]);const p=N.jogos.fogos47.lugar(f,e);N.down(f,...p);N.up(f,p[0],p[1]-200);assert.equal(f.n,0);
});
test('Labirinto • o cachorrinho nunca atravessa um muro',()=>{
 const g=N.create('labirinto47',5,sorteio(77)),L=N.jogos.labirinto47;let antes=g.cel;
 N.down(g,...g.pos);for(let i=0;i<900&&!g.win;i++){N.move(g,40+(i*173)%640,80+(i*97)%360);N.tick(g,.05);if(g.cel!==antes)assert.ok(g.abre[antes].includes(g.cel)||L.rota(g,antes)[g.cel].length<=2);antes=g.cel}
});
test('Missões • três por dia, estáveis na data, figurinha sem repetição e bônus único',()=>{
 const S={stars:0,done:{a:1}},ids=['a','b','c','d'];const h=D.hoje(S,'2026-11-28',ids);
 assert.equal(h.m.length,3);assert.deepEqual(D.sortear('2026-11-28',ids,{a:1}),h.m);assert.notEqual(h.m[0][1],h.m[1][1]);assert.notEqual(h.m[0][1],'a');
 D.evento(S,'jogo',h.m[0][1]);D.evento(S,'jogo',h.m[0][1]);assert.equal(S.figuras47.length,1);
 D.evento(S,'jogo',h.m[1][1]);const v=D.VILA[h.m[2][1]];for(let i=0;i<v[1];i++)D.evento(S,v[0]);
 assert.equal(S.figuras47.length,3);assert.equal(new Set(S.figuras47).size,3);assert.equal(S.stars,5);D.evento(S,v[0]);assert.equal(S.stars,5);
 assert.notEqual(D.hoje(S,'2026-11-29',ids),h);assert.equal(S.figuras47.length,3);
});
test('Cópia de progresso • só entram figurinhas e desenhos válidos',()=>{
 const v=D.validar([0,0,3,99,-1,'x'],{dia:'2026-1-1',m:[['jogo','b',1],['jogo','c',1],['vila',2,0]],n:[1,0,0],x:'<b>'},{1:[0,null,9],2:[77],9:[1]},['b','c']);
 assert.deepEqual(v.figuras47,[0,3]);assert.deepEqual(v.arte47,{1:[0,null,9]});assert.equal(v.hoje47.x,undefined);
 assert.equal(D.validar([],{dia:'d',m:[['jogo','__proto__',1]],n:[0]},null,[]).hoje47,null);
});
