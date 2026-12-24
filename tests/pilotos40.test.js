const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const {P,O}=vm.runInNewContext(
 ['pilotos','bancada','padaria','cuidados','obra','missoes','oficinas29']
 .map(f=>fs.readFileSync('js/'+f+'.js','utf8')).join('\n')+';({P:Pilotos,O:Oficinas29})'
);
function tick(g,frames){
 for(let i=0;i<frames;i++)P.step(g,1/60);
}
const pedal=(g,kind)=>P.input(g,625,393,kind,8);

for(const id of ['voo','pista']){
 test(id+' • soltar ou cancelar antes da chegada estaciona sem pontuar e mantém a faixa',()=>{
   for(let level=1;level<=5;level++)for(const mode of ['end','cancel']){
     const g=P.create(id,()=>mode==='end'?.21:.89,level);
     for(let i=0;i<g.lanes.length;i++){
       const [x,y]=g.pts[i+1];
       pedal(g,'start');
       for(let j=0;j<200&&Math.hypot(x-g.x,y-g.y)>32;j++)P.step(g,1/60);
       assert.ok(Math.hypot(x-g.x,y-g.y)<33);
       assert.ok(g.progress>.45&&g.progress<1);
       const state=[g.x,g.y,g.progress];
       pedal(g,mode);tick(g,60);
       assert.deepEqual([g.x,g.y,g.progress],state);
       assert.equal(g.n,i);assert.equal(g.won,false);
       pedal(g,'start');tick(g,65);
       assert.equal(g.n,i+1);assert.equal(g.progress,0);
       if(!g.won){
         assert.equal(g.release,8);assert.match(O.prompt(g),/Solte/);
         P.input(g,...g.pts[g.n+1],'start',12);tick(g,160);
         assert.equal(g.n,i+1);
       }
       pedal(g,'end');assert.equal(g.release,null);
       if(!g.won)assert.match(O.prompt(g),new RegExp((g.n+1)+'[.]$'));
     }
     assert.equal(g.won,true);
   }
 });
 test(id+' • volante central com acelerador e cancelamento da direção não provocam arrancadas',()=>{
   const g=P.create(id,()=>.62,3);
   const start=[g.x,g.y];
   P.input(g,103,393,'start',0);pedal(g,'start');tick(g,45);
   assert.deepEqual([g.x,g.y],start);assert.equal(g.speed,0);
   P.input(g,156,393,'move',0);tick(g,15);
   assert.notDeepEqual([g.x,g.y],start);
   const current=[g.x,g.y];
   P.input(g,0,0,'cancel',0);tick(g,50);
   assert.deepEqual([g.x,g.y],current);assert.equal(g.power,8);
   P.stop(g);assert.equal(g.power,null);
 });
 test(id+' • deslizar o dedo depois do marco só libera outra curva ao soltar',()=>{
   const g=P.create(id,()=>.4,5);
   P.input(g,...g.pts[1],'start',11);tick(g,180);
   assert.equal(g.release,11);
   const state=[g.x,g.y];
   P.input(g,...g.pts[2],'move',11);tick(g,170);
   assert.equal(g.n,1);assert.deepEqual([g.x,g.y],state);
   P.stop(g);assert.equal(g.release,null);
   P.input(g,317,419,'start',0);tick(g,160);
   assert.equal(g.n,2);assert.equal(g.release,0);
   P.input(g,317,419,'end',0);assert.equal(g.release,null);
 });
}
test('Bandeiras • tocar na extremidade do tecido seleciona a curva sem dar o ponto',()=>{
 const g=P.create('pista',()=>.6,3),[x,y]=g.pts[1];
 P.input(g,x+34,y-46,'start',4);
 assert.equal(g.path.lane,g.lanes[0]);
 P.input(g,x+34,y-46,'end',4);tick(g,90);
 assert.equal(g.n,0);assert.equal(g.progress,0);
});
test('Botão central • deslizar para cima sem querer não desvia o carrinho da curva',()=>{
 const g=P.create('pista',()=>.25,2);
 P.input(g,306,408,'start',9);tick(g,15);
 P.input(g,283,280,'move',9);assert.equal(g.path.lane,g.lanes[0]);
 tick(g,130);assert.equal(g.n,1);
 P.input(g,0,0,'end',9);
 P.input(g,140,110,'start',9);P.input(g,360,150,'move',9);
 assert.deepEqual(Array.from(g.aim),[360,150]);
});
