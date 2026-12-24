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
     B.down(g,624,201,2);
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
test('A esponja conta só a distância esfregada e preserva a parte limpa após um cancelamento',()=>{
 const g=B.create(4);fill(g);toys(g);
 B.down(g,270,102,1);B.stroke(g,450,102,2);B.tick(g,2);
 assert.equal(g.done.size,0);assert.equal(g.scrub.length,0);
 B.stroke(g,280,102,1);const first=g.scrub[0];
 assert.ok(first>0&&first<1);assert.equal(g.done.size,0);
 B.release(g,450,102,1,true);B.stroke(g,450,102,1);
 assert.equal(g.scrub[0],first);
 B.down(g,275,102,4);B.release(g,275,102,4);
 assert.equal(g.scrub[0],first);
 B.down(g,270,102,4);B.release(g,294,102,4);
 assert.equal(g.done.size,1);assert.equal(g.scrub[0],1);
});
test('A mesma passada limpa a mesma quantidade com poucos ou muitos eventos',()=>{
 const run=count=>{
   const g=B.create(5);fill(g);toys(g);
   B.down(g,180,113,1);
   for(let i=1;i<count;i++)B.stroke(g,180+114*i/count,113,1);
   B.release(g,294,113,1);
   return g;
 };
 const quick=run(1),slow=run(57);
 assert.equal(quick.done.size,1);assert.ok(quick.scrub[1]>0&&quick.scrub[1]<1);
 assert.deepEqual(slow.done,quick.done);assert.ok(Math.abs(slow.scrub[1]-quick.scrub[1])<1e-6);
});
test('Marcas de tinta aparecem aos poucos, e a ducha só remove espuma por onde passa',()=>{
 for(let level=1;level<=5;level++){
   const g=B.create(level);fill(g);
   assert.equal(B.spots(g).filter(([,y])=>y>240).length,0);
   toys(g);
   const line=B.spots(g);
   assert.equal(line.filter(([,y])=>y>150&&y<=240).length,Math.min(2,level-1));
   assert.equal(line.filter(([,y])=>y>240).length,Math.max(0,level-3));
   assert.match(B.prompt(g),/estrelinhas de tinta/);
   B.down(g,278,109,1);B.release(g,444,109,1);
   if(level===1){assert.equal(g.step,3);continue}
   assert.equal(g.step,2);
   B.down(g,280,110,2);
   for(const [x,y]of line)B.stroke(g,x,y,2);
   B.release(g,444,108,2);
   assert.equal(g.step,3);assert.equal(g.done.size,0);assert.equal(g.scrub.length,0);
   B.down(g,350,250,2);B.release(g,440,250,2);
   assert.equal(g.step,3);assert.equal(g.done.size,0);
   B.down(g,303,196,2);B.release(g,303,196,2);assert.equal(g.done.size,1);
 }
});
test('O nível inicial continua compatível com os gestos do roteiro Android',()=>{
 const g=B.create(1);
 B.down(g,120,182,1);B.release(g,120,182,1);B.tick(g,2);
 B.down(g,360,410,1);B.release(g,203,272,1);
 for(let step=2;step<6;step++){
   assert.equal(g.step,step);
   B.down(g,278,109,1);B.release(g,444,109,1);
 }
 assert.equal(g.finished,true);
});
