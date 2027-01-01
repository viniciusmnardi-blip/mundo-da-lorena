// Os jogos da 5.4: todo personagem com três ou mais, nenhum vence sozinho e a mãozinha sabe jogar todos.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const N=require('../js/novos47.js');global.Novos47=N;const Familia=global.Familia=require('../js/familia.js');
require('../js/mundos52.js');const J=require('../js/jogos54.js');
const raiz=path.join(__dirname,'..'),sorteio=s=>()=>(s=s*16807%2147483647)/2147483647;
function joga(id,l,semente){
 const g=N.create(id,l,sorteio(semente)),tk=ms=>{for(let t=0;t<ms;t+=16)N.tick(g,.016)},falas=new Set();let n=0,esp=0;
 while(!g.win&&n<400&&g.time<240){
  const h=N.hint(g);assert.ok(typeof h==='string'&&h&&!/undefined|NaN|null/.test(h),id+' '+h);falas.add(h);
  const q=N.gesto(g);if(!q?.length){tk(70);if(++esp>1400)break;continue}
  esp=0;n++;if(q.length>2)n+=q.length/50;N.down(g,...q[0]);
  if(q.segurar)tk(q.segurar);else if(q.length===1)tk(25);
  else{for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i],k=Math.max(2,Math.floor(Math.hypot(b[0]-a[0],b[1]-a[1])/26));for(let j=1;j<=k;j++){N.move(g,a[0]+(b[0]-a[0])*j/k,a[1]+(b[1]-a[1])*j/k);tk(4)}}tk(20)}
  N.up(g,...q.at(-1));tk(45);g.sons.length=0;
 }
 return {g,n,falas};
}
test('Jogos 5.4 • todo personagem tem pelo menos três minijogos',()=>{
 const gente=[...Object.values(Familia.profiles),...Object.values(Familia.staff).filter(s=>s.games),Familia.lolo];
 for(const p of gente)if(p.games?.length)assert.ok(p.games.length>=3,p.name+' '+p.games.length);
 for(const [id,l] of Object.entries(Familia.petGames))assert.ok(l.length>=3,id+' '+l.length);
});
test('Jogos 5.4 • os cinco níveis se resolvem com os gestos da mãozinha e ficam mais longos',()=>{
 assert.equal(J.keys.length,24);
 for(const id of J.keys){const n=[];for(let l=1;l<=5;l++){const r=joga(id,l,l*77+991);assert.ok(r.g.win,id+' '+l+' '+N.hint(r.g));n.push(r.n)}assert.ok(n[4]>n[0],id+' '+n)}
});
test('Jogos 5.4 • sem ninguém tocar, nenhum jogo se vence',()=>{
 for(const id of J.keys)for(let l=1;l<=5;l++){const g=N.create(id,l,sorteio(3));for(let t=0;t<60;t+=.05)N.tick(g,.05);assert.ok(!g.win,id+' '+l)}
});
test('Jogos 5.4 • a Tia Jô cuida da floricultura, sem se misturar com a Vovó Jô',()=>{
 const t=Familia.profiles.tiajo,v=Familia.profiles.jo;assert.equal(t.name,'Tia Jô');assert.equal(v.name,'Vovó Jô');
 assert.deepEqual(Familia.stores.floricultura,['tiajo','Floricultura da Tia Jô']);assert.deepEqual(t.games,['buque54','canteiro54','poda54']);
 assert.ok(fs.existsSync(path.join(raiz,'assets/ui/rosto/tiajo.webp')));
});
test('Jogos 5.4 • capa e tira de níveis existem para todos',()=>{
 for(const id of J.keys)for(const d of ['jogos','niveis'])assert.ok(fs.statSync(path.join(raiz,'assets/ui',d,id+'.webp')).size>1500,d+' '+id);
});
test('Jogos 5.4 • toda dica e todo aviso têm gravação',()=>{
 const Voz53=require('../js/voz53.js'),F=new Function(fs.readFileSync(path.join(raiz,'js/falas53.js'),'utf8')+';return Falas53')();
 const ditas=Object.keys(JSON.parse(fs.readFileSync(path.join(raiz,'scripts/narracao/ouvidas/jogos54.json'),'utf8')));
 for(const id of J.keys)for(const l of [1,3,5])ditas.push(...joga(id,l,l*31+7).falas);
 assert.deepEqual([...new Set(ditas.flatMap(t=>Voz53.roteiro(t,k=>Object.hasOwn(F.i,k)).faltam))],[]);
});
