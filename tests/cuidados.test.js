// Exercita movimentos longos, toques curtos e interrupções nos cinco níveis.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const C=vm.runInNewContext(fs.readFileSync('js/cuidados.js','utf8')+';Cuidados');
test('Banho • escolhe o companheiro da rua, inclusive na conversa com a Tia Debs',()=>{
 assert.equal(C.petOf({id:'debs'}),'kurt');
 for(const pet of ['una','joe','kurt']){
   assert.equal(C.petOf({ani:pet}),pet);
   assert.equal(C.petOf({id:pet}),pet);
 }
 assert.equal(C.petOf(null),null);
});
test('Banho • só limpa a área percorrida e não inventa um trajeto depois de cancelar',()=>{
 const g=C.create(1,'kurt');
 C.act(g,150,200,'start');
 assert.equal(C.act(g,610,200,'move'),'mark');
 assert.equal(g.marked.size,2);
 assert.equal(g.n,0);
 C.act(g,0,0,'cancel');
 C.act(g,120,343,'move');C.act(g,120,343,'end');
 assert.equal(g.marked.size,2);
 assert.equal(g.drag,null);
});
for(const pet of ['una','joe','kurt'])test('Banho • '+pet+' precisa de esponja, água e toalha, com apenas uma vitória',()=>{
 for(let level=1;level<=5;level++){
   const g=C.create(level,pet);
   assert.equal(g.spots.length,3+level);
   for(let n=0;n<3;n++){
     assert.match(C.prompt(g),[/esponja/,/chuveirinho/,/toalha/][n]);
     C.act(g,160,145,'start');C.act(g,160,145,'end');
     assert.equal(g.marked.size,0);
     C.act(g,...g.spots[0],'start');
     assert.ok(g.marked.size>0&&g.marked.size<g.spots.length);
     for(const pt of g.spots.slice(1))C.act(g,...pt,'move');
     assert.equal(g.n,n+1);
     assert.equal(g.drag,null);
     for(const pt of g.spots)assert.equal(C.act(g,...pt,'move'),undefined);
     assert.equal(C.act(g,...g.spots[0],'end'),undefined);
     assert.equal(g.marked.size,0);
     assert.ok(g.bits.every(b=>b===0));
     assert.equal(g.won,n===2);
   }
   assert.equal(C.act(g,312,281,'start'),undefined);
   assert.equal(g.n,3);
 }
});
