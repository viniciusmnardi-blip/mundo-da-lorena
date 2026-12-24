const test=require('node:test'),assert=require('node:assert/strict');
const Mesa=require('../js/mesa42.js');
const table=(rot=0)=>({id:'mesa',rot,gx:5,gy:16});
const seat=(gx,gy)=>({id:'cadeira',gx,gy});

test('Cozinha • as quatro rotações da mesa reconhecem só os assentos que tocam a borda',()=>{
 for(let rot=0;rot<4;rot++){
   const m=table(rot),v=rot%2;
   const seats=[seat(5,15-v),seat(4,16),seat(5,17),seat(7-v,16)];
   seats.forEach((s,i)=>assert.equal(Mesa.facing(m,s),i));
   assert.equal(Mesa.facing(m,seat(6-v,15-v)),0);
   assert.equal(Mesa.facing(m,seat(4,16-v)),1);
   assert.equal(Mesa.facing(m,seat(4,15-v)),-1);
   assert.equal(Mesa.facing(m,{id:'banco',gx:4,gy:16}),-1);
   assert.equal(Mesa.chair([...seats,m],m,{fx:5,fy:17,pose:{it:seats[1]}}),seats[1]);
   assert.equal(Mesa.chair([m,seat(4,17)],m,{fx:4,fy:17}),undefined);
 }
});
test('Cozinha • duas porções reais acompanham o móvel e voltam à mochila ao guardar',()=>{
 const it=table(),s={bag:{'c:morango':2,'g:flor':1},inHand:'c:morango'};
 assert.equal(Mesa.serve(s,it,'g:flor',1),false);
 assert.ok(Mesa.serve(s,it,'c:morango',0));
 assert.equal(s.inHand,undefined);
 assert.equal(Mesa.serve(s,it,'c:morango',0),false);
 assert.equal(s.bag['c:morango'],1);
 assert.ok(Mesa.serve(s,it,'c:morango',1));
 assert.equal(s.bag['c:morango'],undefined);
 it.rot=1;it.gy++;assert.ok(Mesa.valid(it));
 assert.ok(Mesa.remove(s,it,0));assert.equal(Mesa.remove(s,it,0),false);
 assert.ok(Mesa.serve(s,it,'c:morango',0));
 Mesa.store(s,it);Mesa.store(s,it);
 assert.equal(s.bag['c:morango'],2);assert.equal(it.plates42,undefined);
});
test('Cozinha • um prato consumido não volta à mochila durante a decoração',()=>{
 const it=table(),s={bag:{'g:pao':1,'d:rosquinhaLimao':1}};
 assert.ok(Mesa.serve(s,it,'g:pao',0));assert.ok(Mesa.serve(s,it,'d:rosquinhaLimao',1));
 assert.ok(Mesa.remove(s,it,0,true));assert.equal(Mesa.remove(s,it,0,true),false);
 assert.ok(Mesa.valid(it));Mesa.store(s,it);
 assert.deepEqual(s.bag,{'d:rosquinhaLimao':1});
});
test('Cozinha • a compra e o preparo só consomem saldo e ingredientes suficientes',()=>{
 const recipe=['Pizza da vila','🍕',['c:tomate','g:farinha'],'g:pizza'];
 const s={stars:3,bag:{'c:tomate':1},inHand:'c:tomate'};
 assert.equal(Mesa.cook(s,recipe),false);assert.equal(Mesa.buy(s,'g:farinha',4),false);
 assert.equal(Mesa.buy(s,'g:farinha',-2),false);assert.equal(s.stars,3);
 assert.equal(s.bag['c:tomate'],1);assert.equal(s.inHand,'c:tomate');
 assert.ok(Mesa.buy(s,'g:farinha',2));assert.equal(s.stars,1);
 assert.ok(Mesa.cook(s,recipe));assert.equal(s.inHand,undefined);
 assert.deepEqual(s.bag,{'g:pizza':1});assert.equal(Mesa.cook(s,recipe),false);
});
