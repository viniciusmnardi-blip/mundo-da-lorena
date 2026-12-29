const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');

// Pequena vila sem DOM. A suíte mundo.test.js cobre o mapa e os prédios reais.
function village(){
 const code=['planta51','familia','vida36','bairro','passeios'].map(id=>
   fs.readFileSync(path.join(__dirname,'..','js',id+'.js'),'utf8')).join('\n');
 const {Familia,Vida36,Bairro,Passeios}=vm.runInNewContext(code+';({Familia,Vida36,Bairro,Passeios})',{Vista:{angle:.47}});
 const state={light:'auto',day34:1200};
 const grid=Array.from({length:82},(_,y)=>Array.from({length:80},(_,x)=>
   y>=31&&y<=38&&x>=30&&x<=38?'w':'s'));
 const actors=Familia.residents.map(n=>({...n,fx:n.hx+.5,fy:n.hy+.5}));
 const block=new Set(['52,37','59,18','65,18']);
 const agenda=Bairro.schedule(grid,block,actors,Passeios.create(),{autos:[48,36]},state);
 const life=Vida36.create(grid,block,actors,state,agenda);
 function at(t,mix=0){
   state.day34=1200+t;agenda.sync(t);life.sync(.05,t,{event:mix?'chuva':'sol',mix});
 }
 return {at,life,agenda,actors,block,grid,Familia};
}

test('Chuva gradual • sair a nado, buscar abrigo e voltar sem atravessar a margem',()=>{
 const {at,actors,life,grid}=village(),where=new Map();
 const dad=actors.find(n=>n.id==='vini');
 at(300);assert.ok(dad.swim);
 let both=false;
 for(let j=1;j<1280;j++){
   const t=j/20;
   at(300+t,Math.max(0,Math.min(1,t-3,36-t)));
   both||=life.indoors.length===2;
   for(const n of actors){
     if(n.inside){where.delete(n);continue}
     const old=where.get(n);
     if(old)assert.ok(Math.hypot(n.fx-old.x,n.fy-old.y)<.13,n.id+' deu um salto aos '+t+' s');
     if(grid[Math.floor(n.fy)][Math.floor(n.fx)]==='w')assert.ok(n.swim);
     where.set(n,{x:n.fx,y:n.fy});
   }
 }
 assert.ok(both);assert.equal(life.indoors.length,0);
 assert.ok(!dad.cover&&!dad.swim&&dad.fx===dad.hx+.5);
});

test('Pelas calçadas • Kurt acompanha as curvas e a família espera o toque de Lorena',()=>{
 const {at,block,agenda}=village();
 let dog,waiting=false;
 for(let j=1580;j<3160;j++){
   at(j/10);
   const [deb,le]=agenda.trips.group;
   const {fx:x,fy:y}=deb.dog;
   if(dog)assert.ok(Math.hypot(x-dog.x,y-dog.y)<.22,'Kurt aos '+j/10+' s');
   assert.ok(Math.hypot(x-deb.fx,y-deb.fy)<1.52);
   assert.ok(!block.has(Math.floor(x)+','+Math.floor(y)));
   if(j===2020)waiting=!deb.walk&&le.walk;
   if(j===2140)le.talk=1;
   if(j===2144)assert.ok(!deb.walk&&!le.walk&&!deb.dog.walk);
   dog={x,y};
 }
 assert.ok(waiting);
 at(320);assert.ok(agenda.trips.atShop&&!agenda.trips.closed);
});

test('Noite • a cama fica vazia durante todo o passeio e há sempre alguém acordado',()=>{
 const {agenda,at}=village(),seen=new Map();
 for(let t=2850;t<4500;t++){
   at(t%3600-1200);
   assert.ok(agenda.walkers.length>0);
   for(const person of agenda.walkers){
     assert.equal(agenda.sleep.has(person.id),false);
     assert.equal(agenda.work(person.id),false);
     if(seen.has(person.id))assert.equal(seen.get(person.id),person);
     seen.set(person.id,person);
   }
 }
 assert.equal(seen.size,3);
});

test('Brinquedos • drone pousa no H e carrinho para na faixa antes de cada largada',()=>{
 const {Familia:{flight,laps}}=village();
 assert.equal(flight(0).lift,0);
 assert.ok(flight(1).spin>.5&&flight(1).lift===0&&flight(9).lift>18);
 assert.deepEqual(flight(0),flight(24));
 assert.equal(laps(0).light,0);assert.equal(laps(1).light,1);assert.equal(laps(2).light,2);
 assert.deepEqual(laps(0),laps(18));
 const angles=new Set(),cx=laps(0).x,cy=laps(0).y-15;
 for(let i=0;i<1800;i++){
   const p=laps(i/100);angles.add(p.angle);
   assert.ok(Math.abs(((p.x-cx)/27)**2+((p.y-cy)/15)**2-1)<1e-8);
 }
 assert.ok(angles.size<=27);
});
