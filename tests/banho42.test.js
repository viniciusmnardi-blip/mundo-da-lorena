const test=require('node:test'),assert=require('node:assert/strict');
const B=require('../js/banho42'),palace=require('../js/palacio'),catalog=require('../js/vila40');
test('Banheira e lavatório abrem brincadeiras diferentes',()=>{
 assert.equal(palace.actions.banheira,'banho42');
 assert.equal(palace.actions.lavabo,'lavar');
 assert.equal(catalog.themes.flatMap(a=>a[3]).filter(a=>a==='banho42').length,1);
});
function fill(g){
 B.down(g,120,180,5);B.release(g,120,180,5);
 assert.ok(g.running);B.tick(g,.5);assert.ok(g.water>0&&g.water<1);
 B.tick(g,1);assert.equal(g.step,1);assert.equal(g.water,1);
}
function toys(g){
 for(const k of g.needs){
   const [x,y]=B.slots(g).find(p=>p[2]===k);
   B.down(g,x,y,2);B.stroke(g,233,273,2);B.release(g,233,273,2);
 }
 assert.equal(g.step,2);assert.deepEqual(g.toys,g.needs);
}
for(let level=1;level<=5;level++){
 test('Banho da Lolo • sequência completa no nível '+level,()=>{
   const g=B.create(level);
   fill(g);toys(g);
   for(const [i,msg] of [/esponja/,/ducha/,/gotinhas/].entries()){
     assert.match(B.prompt(g),msg);
     const line=B.spots(g);
     B.down(g,550,191,2);
     for(const [x,y]of line)B.stroke(g,x,y,2);
     B.release(g,444,108,2);
     assert.equal(g.step,3+i);
     assert.equal(g.touch,null);
   }
   assert.match(B.prompt(g),/pente/);
   B.down(g,434,102,1);B.release(g,434,102,1);
   assert.ok(!g.finished);
   B.down(g,280,111,1);B.release(g,439,102,1);
   assert.ok(g.finished);
   B.down(g,120,180,1);B.tick(g,1);
   assert.equal(g.step,6);assert.ok(!g.running);
 });
}
test('Arrastar o brinquedo errado, tocar fora ou perder captura preserva o alvo',()=>{
 const g=B.create(5);B.down(g,360,341,1);B.tick(g,4);
 assert.equal(g.water,0);fill(g);
 const [wrong,right]=B.slots(g);
 for(const [which,cancel,x,y] of [[wrong,false,181,273],[right,false,502,410],[right,true,237,296]]){
   B.down(g,which[0],which[1],1);B.release(g,x,y,1,cancel);assert.deepEqual(g.toys,[]);
 }
 B.down(g,right[0],right[1],1);B.release(g,180,290,2);
 assert.deepEqual(g.toys,[]);B.release(g,180,290,1);
 assert.deepEqual(g.toys,[1]);
});
test('A água não apaga espuma de uma região sem passar por ela',()=>{
 const g=B.create(4);fill(g);toys(g);
 B.down(g,270,102,1);B.stroke(g,450,102,2);
 assert.equal(g.done.size,1);
 B.release(g,450,102,1,true);B.stroke(g,450,102,1);
 assert.equal(g.done.size,1);
 B.down(g,440,106,4);B.release(g,279,106,4);
 assert.equal(g.step,3);assert.equal(g.done.size,0);
 B.down(g,350,250,2);B.release(g,440,250,2);
 assert.equal(g.step,3);assert.equal(g.done.size,0);
});
