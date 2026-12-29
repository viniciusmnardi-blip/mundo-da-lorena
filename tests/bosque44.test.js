const test=require('node:test');
const assert=require('node:assert/strict');
const B=require('../js/bosque44');
const gesture=(g,a,b=a)=>{
 B.act(g,...a,'start');B.act(g,...b,'move');return B.act(g,...b,'end');
};
const lamp=g=>{
 const i=g.order.indexOf(1);
 assert.equal(gesture(g,[145+i*215,394],[350,161]),'ok');
 assert.equal(gesture(g,[230,322],[492,322]),'ok');
};
const light=(g,p=g.queue[g.n-2])=>{
 B.act(g,p.x,p.y,'start');
 for(let i=0;i<4;i++)B.step(g,.1);
 B.act(g,p.x,p.y,'end');
};
test('Lanterna • a ajuda não joga sozinha e os objetos de brinquedo não servem como pilha',()=>{
 const g=B.make(()=>.45,4);
 gesture(g,[672,47]);assert.equal(g.help,g.clock);
 B.step(g,9);assert.equal(B.stage(g),'battery');
 assert.equal(gesture(g,[145+g.order.indexOf(2)*215,394],[350,161]),'miss');
 gesture(g,[492,322]);assert.equal(g.n,0);
 gesture(g,[145+g.order.indexOf(1)*215,394],[350,161]);
 gesture(g,[492,322]);assert.equal(g.n,1);
 gesture(g,[230,322],[492,322]);assert.equal(B.stage(g),'seek');
});
test('Lanterna • nem a direção sozinha, nem outra figura acendem a estrela',()=>{
 const g=B.make(()=>.24,5);lamp(g);
 const p=g.queue[0];
 light(g,g.queue[1]);assert.equal(g.found.size,0);
 light(g,{x:360+(p.x-360)*.1,y:407+(p.y-407)*.1});assert.equal(g.progress,0);
 B.act(g,p.x,p.y,'start');B.step(g,.1);B.step(g,.1);B.step(g,.1);
 B.act(g,p.x,p.y+100,'move');B.act(g,p.x,p.y,'move');B.step(g,.1);
 assert.ok(!g.found.size);assert.equal(g.progress,.1);
 B.act(g,0,0,'cancel');assert.equal(g.progress,0);assert.equal(g.drag,null);
 light(g);assert.equal(g.found.size,1);light(g,p);assert.equal(g.found.size,1);
});
test('Lanterna • nem toques rápidos, nem atalhos vencem as quatro ações e o caminho',()=>{
 for(const sign of [-1,1]){
   const g=B.make(()=>.65,5);lamp(g);light(g);
   light(g);gesture(g,[360,237]);assert.equal(g.task,'leaves');
   gesture(g,[360,237],[360+sign*128,237]);light(g);
   gesture(g,[360,160],[360,100]);assert.equal(g.task,'tent');
   gesture(g,[360,160],[360,334]);light(g);
   for(let j=0;j<5;j++)gesture(g,[440,324],[295,324]);
   assert.equal(g.turn,0);assert.equal(g.task,'bridge');
   const point=i=>[368+75*Math.cos(i*.37),324+75*Math.sin(sign*i*.37)];
   for(let j=0;j<2;j++){
     B.act(g,...point(0),'start');
     for(let i=1;i<=7;i++)B.act(g,...point(i),'move');
     B.act(g,...point(7),'end');
   }
   assert.equal(g.found.size,4);light(g);
   gesture(g,[460,294]);assert.equal(g.task,'chest');
   gesture(g,[162,335],[460,294]);assert.equal(g.task,'walk');
   gesture(g,g.journey[0],g.journey.at(-1));assert.equal(g.won,false);
   gesture(g,g.journey[g.index],g.journey[1]);assert.equal(g.index,1);
   B.act(g,...g.journey[1],'start');B.act(g,...g.journey[2],'move');B.act(g,0,0,'cancel');
   assert.equal(g.index,2);assert.equal(g.won,false);
   gesture(g,g.journey[2],g.journey[3]);
   assert.equal(gesture(g,g.journey[3],g.journey[4]),'win');
   assert.equal(gesture(g,g.journey[3],g.journey[4]),undefined);
 }
});
test('Lanterna • cinco níveis, alvos distintos e trajetos próprios sem figuras sobrepostas',()=>{
 let seed=1173;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<100;i++){
  const n=1+i%5,g=B.make(rnd,n);
  assert.equal(new Set(g.queue.map(p=>p.type)).size,n);
  for(const a of g.targets)for(const b of g.targets){
    if(a!==b)assert.ok(Math.hypot(a.x-b.x,a.y-b.y)>130);
  }
 }
 assert.equal(new Set(B.trails.map(x=>JSON.stringify(x))).size,5);
});
test('Ponte • pequenos movimentos contínuos funcionam nos dois sentidos sem contar tremores',()=>{
 for(const sign of [-1,1]){
   const g=B.make(()=>.48,5);lamp(g);g.task='bridge';g.n=5;
   const at=i=>[368+70*Math.cos(.02*i),324+70*Math.sin(sign*.02*i)];
   B.act(g,...at(0),'start');
   for(let i=0;i<380;i++)B.act(g,...at(i%2),'move');
   B.act(g,...at(0),'end');assert.equal(g.turn,0);assert.equal(g.task,'bridge');
   B.act(g,...at(0),'start');
   for(let i=1;i<=320;i++)B.act(g,...at(i),'move');
   assert.equal(B.act(g,...at(320),'end'),'ok');assert.equal(g.n,6);
 }
});
