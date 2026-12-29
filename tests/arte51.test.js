const test=require('node:test'),assert=require('node:assert/strict');
const M=require('../js/planta51'),Paisagem=require('../js/paisagem');
const {test:t,game,context,vm}=require('./apoio51')();
const {G,BLOCK}=game,k=(x,y)=>x+','+y;
const R=vm.runInContext('Recantos51',context),V=vm.runInContext('Volume',context);
const pecas=M.recantos.map(r=>({r,nome:r[2].split('.')[0],casas:[...R.casas(r)].map(p=>[...p])}));
const uma=n=>pecas.filter(p=>p.nome===n);
const alcance=(()=>{
 const seen=new Set([k(42,13)]),fila=[[42,13]];
 for(const [x,y] of fila)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const u=x+a,v=y+b;
   if(!seen.has(k(u,v))&&!BLOCK.has(k(u,v))&&G[v]?.[u]&&G[v][u]!=='w'){seen.add(k(u,v));fila.push([u,v])}
 }
 return seen;
})();

test('Arte • cada recanto nasceu inteiro, sem dividir casa, rua de terra, porta ou rota com ninguém',()=>{
 const donos=new Map(),reservado=new Set([...Object.values(M.portas),...Object.values(M.pessoas),...Object.values(M.visitas),...M.presentes,
   ...M.coleta.map(c=>[c[1],c[2]]),...M.encontros.map(v=>[v[4],v[5]]),...M.borboletas.flatMap(([,,x,y,u,v])=>[[x,y],[u,v]]),
   ...Object.values(M.caes).flat().map(v=>v.slice(0,2)),M.banho.margem].map(p=>k(...p)));
 for(const c of [...M.canteiros,...M.enfeites,...M.lampioes,...M.vasos,...M.placas])donos.set(k(c[0],c[1]),'planta '+c);
 for(const {r,casas} of pecas){
   assert.ok(R.tem(r[2]),r[2]);
   for(const [x,y] of casas){
     const q=k(x,y);
     assert.ok(BLOCK.has(q),r+' não apareceu');assert.ok('gsa'.includes(G[y][x]),r+' em '+G[y][x]);
     assert.ok(!donos.has(q),r+' sobre '+donos.get(q));donos.set(q,String(r));
     assert.ok(!reservado.has(q),r+' tapa um lugar reservado');assert.ok(!t.Estrada41.lanes.has(q),r+' na rota da caminhonete');
     for(const {id,door:[a,b]} of t.BUILD)assert.ok(!(a===x&&y>=b&&y-b<3),r+' na porta '+id);
   }
 }
});
test('Arte • cada loja tem uma vitrine só, encostada na fachada, e a calçada continua larga',()=>{
 const vitrines=pecas.filter(({r})=>r[1]===11||r[1]===25);
 for(const id of ['floricultura','estufa','pomar','boutique','moveis','doceria','bombons','casinha','escola','sucos','gelato','venda','conservatorio']){
   const [x,y]=M.portas[id],minhas=vitrines.filter(({r})=>r[1]===y&&Math.abs(r[0]-x)<3);
   assert.equal(minhas.length,1,id);assert.equal(Math.abs(minhas[0].r[0]-x),2,id);
   // Quatro faixas livres de ponta a ponta na frente de cada porta.
   for(let v=y+1;v<=y+2;v++)for(let u=x-1;u<=x+1;u++)assert.ok(!BLOCK.has(k(u,v)),id+' '+k(u,v));
 }
});
test('Arte • a alameda é um espelho: estandartes, floreiras e as duas topiarias',()=>{
 for(const n of ['estandarte','floreira','topiaria']){
   const l=uma(n);assert.equal(l.length,2,n);
   assert.equal(l[0].r[0]+l[1].r[0],2*M.EIXO,n);assert.equal(l[0].r[1],l[1].r[1],n);
 }
 assert.deepEqual(uma('topiaria').map(p=>p.r[2]),['topiaria.coracao','topiaria.estrela']);
});
test('Arte • dá para entrar na clareira, dançar na pista e passar por baixo do arco de balões',()=>{
 const [a,b]=M.clareira;assert.ok(alcance.has(k(22,46))&&alcance.has(k(24,47)));
 for(const tr of t.rotas43.TREES)assert.ok(Math.hypot(tr.x+.5-a,tr.y+.5-b)>2.7,'árvore na clareira '+k(tr.x,tr.y));
 for(let y=46;y<49;y++)for(let x=71;x<75;x++)assert.ok(!BLOCK.has(k(x,y)),'pista '+k(x,y));
 const [x,y]=uma('arco_baloes')[0].r;
 for(const i of [1,2])assert.ok(alcance.has(k(x+i,y)));for(const i of [0,3])assert.ok(BLOCK.has(k(x+i,y)));
 // Todo poste do varal de luz existe nas duas pontas.
 const postes=new Set(uma('poste_festa').map(p=>k(p.r[0],p.r[1])));
 for(const [u,v,dx,dy] of M.luzinhas){assert.ok(postes.has(k(u,v)));assert.ok(postes.has(k(u+dx,v+dy)))}
});
test('Arte • cada casa da família tem caixa de correio, um detalhe só dela e a entrada livre',()=>{
 assert.equal(new Set(Object.values(M.quintal51)).size,6);
 for(const [id,x] of Object.entries(M.casas)){
   assert.ok(BLOCK.has(k(x+1,78)),'correio '+id);
   assert.ok(R.tem(M.quintal51[id]));assert.ok(BLOCK.has(k(x+3,76)),M.quintal51[id]);
   for(const p of [[x,77],[x,78],[x-1,78],[x+1,77]])assert.ok(alcance.has(k(...p)),id+' '+p);
 }
});
test('Arte • barco, vitórias-régias e patos ficam na água, longe do píer e da rota do banho',()=>{
 const agua=(x,y)=>Paisagem.lake(x,y)<-.3&&!M.naPonte(x,y);
 for(const [x,y,id] of M.agua51)assert.ok(agua(x,y),id);
 for(const [x,y] of M.banho.nado)for(const [a,b,id] of M.agua51)assert.ok(Math.hypot(a-x,b-y)>.9,id+' no caminho a nado');
 for(const [x,y,rx,ry] of M.patos)for(let i=0;i<24;i++){
   const u=x+rx*Math.cos(i*Math.PI/12),v=y+ry*Math.sin(i*Math.PI/12);
   assert.ok(agua(u,v),k(u,v));
   for(const [a,b,id] of M.agua51)assert.ok(Math.hypot(a-u,b-v)>.75,'pato em cima de '+id);
 }
});
test('Arte • modelos leves, com números válidos, e poucas peças a mais na fila de desenho',()=>{
 const ids=new Set([...M.recantos,...M.agua51,...M.enfeites].map(r=>r[2]).filter(R.tem).concat(Object.values(M.quintal51),['correio.0','pato','patinho']));
 let total=0;
 for(const id of ids){
   const [nome,extra]=id.split('.'),m=V.mesh(.5);R.desenhos[nome](m,isNaN(extra)?extra:+extra);
   assert.ok(m.tris.length>10&&m.tris.length<4200,id+' '+m.tris.length);total+=m.tris.length;
   for(const tri of m.tris)for(let i=0;i<3;i++)for(const n of tri[i])assert.ok(Number.isFinite(n)&&Math.abs(n)<90,id);
 }
 assert.ok(ids.size>45&&total<65000,ids.size+' modelos, '+total+' faces');
 const lista=t.STATIC,animados=lista.filter(o=>o.pato);
 assert.equal(animados.length,M.patos.length);
 for(const o of lista.filter(o=>o.fio||o.pato))assert.ok(o.x1>o.x0&&o.y1>=o.base&&o.x1-o.x0<120,'recorte pequeno');
 // Sebe contínua: três casas viram uma peça.
 assert.ok(lista.length<1500,lista.length+' peças');
});
