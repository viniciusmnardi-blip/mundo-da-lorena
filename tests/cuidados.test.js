// Exercita movimentos longos, toques curtos e interrupções nos cinco níveis.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const C=vm.runInNewContext(fs.readFileSync('js/cuidados.js','utf8')+';Cuidados');
test('Banho • escolhe o companheiro da rua, inclusive na conversa com a Tia Debs',()=>{
 assert.equal(C.petOf({id:'debs'}),'kurt');
 for(const pet of ['una','joe','kurt','teslinha']){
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
for(const pet of ['una','joe','kurt','teslinha'])test('Banho • '+pet+' precisa de esponja, água e toalha, com apenas uma vitória',()=>{
 for(let level=1;level<=5;level++){
   const g=C.create(level,pet);
   assert.equal(g.spots.length,3+level);
   for(let n=0;n<3;n++){
     assert.match(C.prompt(g),[/esponja/,/chuveirinho/,/toalha/][n]);
     C.act(g,160,145,'start');C.act(g,160,145,'end');
     assert.equal(g.marked.size,0);
     C.act(g,...g.spots[0],'start');
     assert.equal(g.marked.size,0);
     C.act(g,g.spots[0][0]+27,g.spots[0][1],'move');
     assert.ok(g.marked.size>0&&g.marked.size<g.spots.length);
     for(const pt of g.spots.slice(1))C.act(g,...pt,'move');
     assert.equal(g.n,n+1);
     assert.equal(g.drag,null);
     for(const pt of g.spots)assert.equal(C.act(g,...pt,'move'),undefined);
     assert.equal(C.act(g,...g.spots[0],'end'),undefined);
     assert.equal(g.marked.size,0);
     assert.ok(g.bits.every(b=>b===0));
     assert.equal(g.won,false);
   }
   // Sai do banho só depois de escolher um enfeite.
   assert.match(C.prompt(g),/enfeite/);const [laco]=C.gesto(g);
   C.act(g,360,200,'start');assert.equal(C.act(g,360,200,'end'),undefined);assert.equal(g.won,false);
   C.act(g,...laco,'start');assert.equal(C.act(g,...laco,'end'),'win');assert.ok(g.won&&g.laco);
   assert.equal(C.act(g,312,281,'start'),undefined);
   assert.equal(g.n,4);
 }
});
test('Toques sem deslocamento não retiram manchas e gestos curtos continuam de onde pararam',()=>{
 for(const pet of ['una','joe','kurt','aila','otto','teslinha',null])for(let level=1;level<=5;level++){
   const g=C.create(level,pet);
   if(!pet)for(const p of level>=4?[[360,69],[360,69],[105,382]]:[[360,69],[105,382]]){C.act(g,...p,'start');C.act(g,...p,'end')}
   for(let k=0;k<3;k++){
     if(g.tapAction){C.act(g,360,69,'start');C.act(g,360,69,'end')}
     for(const [x,y] of g.spots){
       C.act(g,x,y,'start');C.act(g,x+3,y+2,'move');C.act(g,x+2,y,'end');
     }
     assert.ok(g.bits.every(b=>b===0));
     assert.equal(g.n,k+(pet?0:2));
     for(const [x,y] of g.spots){
       if(g.n!==k+(pet?0:2))break;
       C.act(g,x-21,y,'start');C.act(g,x+21,y,'end');
     }
   }
   if(pet){assert.equal(g.won,false);const [l]=C.gesto(g);C.act(g,...l,'start');C.act(g,...l,'end')}
   assert.ok(g.won);
 }
});
test('Torneira • pausa a água durante a ensaboada e fecha antes de secar',()=>{
 const g=C.create(5);
 const touch=(x,y,X=x,Y=y)=>{C.act(g,x,y,'start');return C.act(g,X,Y,'end')};
 const faucet=()=>touch(360,69);
 const rub=()=>{for(const [x,y] of g.spots)touch(x-28,y,x+28,y)};
 faucet();assert.match(C.prompt(g),/economizar/);
 assert.equal(touch(105,382),'miss');assert.equal(g.n,1);
 faucet();touch(105,382);rub();assert.match(C.prompt(g),/tirar a espuma/);
 rub();assert.equal(g.n,3);assert.equal(g.marked.size,0);
 faucet();rub();assert.match(C.prompt(g),/antes de secar/);
 rub();assert.equal(g.won,false);assert.equal(g.n,4);
 faucet();rub();assert.equal(g.won,true);
});
