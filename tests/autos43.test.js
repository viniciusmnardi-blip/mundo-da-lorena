require('../js/guia47.js');
const test=require('node:test'),assert=require('node:assert/strict');
const A=require('../js/autos43.js');
function swipe(g,from,to=from,id=1){
 A.down(g,...from,id);A.move(g,...to,id);A.release(g,...to,id);
}
function fit(g){
 const a=g.choices.find(p=>p.cap===g.cap);
 swipe(g,[a.x,a.y],A.hub);
 assert.equal(g.phase,1);
}
function inspect(cars){
 const cells=new Set();
 for(const p of cars){
   for(let j=0;j<p.len;j++){
     const x=p.x+(p.vertical?0:j),y=p.y+(p.vertical?j:0);
     assert.ok(x>=0&&x<5&&y>=0&&y<5);
     assert.ok(!cells.has(5*y+x),'as vagas não se sobrepõem');
     cells.add(5*y+x);
   }
 }
}
function solveByTouch(g){
 const n=g.solution.length;
 for(let j=0;j<n;j++){
   const {x,y,dx,dy}=A.hint(g);
   swipe(g,[x,y],[x+dx*A.step,y+dy*A.step]);
   inspect(g.cars);
 }
 assert.ok(g.exiting);assert.equal(g.cars[0].x,3);
 assert.ok(!g.done);A.tick(g,.8);assert.ok(g.done);
}
test('Loja ampliada • dois carros com seis casas cada, corredor central livre e acesso aos jogos',()=>{
 const cars=A.props.filter(p=>p[5]);
 assert.deepEqual(cars.map(p=>p[0]),['sedan','hatch']);
 assert.deepEqual(cars.map(p=>p[5]).sort(),A.keys);
 const w=A.showroom.w/16,h=A.showroom.h/16;
 assert.equal(w,12);assert.equal(h,9);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const all=A.props.filter(p=>A.inProp(p,x,y));
   assert.ok(all.length<=1);
   if(x>=4&&x<=7||y>=7)assert.equal(all.length,0);
 }
 for(const p of cars){
   for(const dx of [0,1,2])for(const dy of [0,1])assert.ok(A.inProp(p,p[1]+dx,p[2]-dy));
   assert.ok(!A.inProp(p,p[1],p[2]-2));
   assert.ok(!A.inProp(p,p[1]+3,p[2]));
 }
});
for(let level=1;level<=5;level++){
 test('Saída do pátio • nível '+level+' tem solução e exige mais movimentos',()=>{
   const g=A.create('patio43',level);
   inspect(g.cars);assert.equal(g.best,[1,2,3,4,6][level-1]);
   solveByTouch(g);assert.equal(g.moves,g.best);
 });
 test('Pneus em dia • nível '+level+' exige encaixe, aperto e calibragem de cada roda',()=>{
   const g=A.create('pneus43',level);
   assert.equal(g.total,level>=4?2:1);
   let last;
   for(let wheel=0;wheel<g.total;wheel++){
     assert.equal(g.wheel,wheel);
     assert.equal(g.phase,0);
     assert.equal(g.choices.length,level===1?2:3);
     assert.equal(g.choices.filter(a=>a.cap===g.cap).length,1);
     assert.notDeepEqual([g.cap,g.air,g.goal],last);
     last=[g.cap,g.air,g.goal];
     const wrong=g.choices.find(a=>a.cap!==g.cap);
     swipe(g,[wrong.x,wrong.y],A.hub);
     assert.equal(g.phase,0);assert.ok(g.reject>g.t);
     fit(g);
     assert.equal(g.bolts,[2,3,3,4,5][level-1]);
     swipe(g,[524,220],A.bolt(g,1));assert.equal(g.tight,0);
     for(let k=0;k<g.bolts;k++){
       const target=A.bolt(g,k);
       swipe(g,k%2?target:[524,220],target);
       assert.equal(g.tight,k+1);
     }
     assert.equal(g.phase,2);
     const diff=g.goal-g.air;
     assert.notEqual(diff,0);
     for(let i=0;i<Math.abs(diff);i++){
       const prev=g.air;
       if(diff>0)swipe(g,A.press,i%2?A.press:[610,245]);
       else swipe(g,A.valve);
       assert.equal(g.air,prev+Math.sign(diff));
     }
     assert.equal(g.phase,3);assert.equal(g.air,g.goal);
     swipe(g,A.valve);assert.equal(g.air,g.goal);
     A.tick(g,1);assert.equal(g.done,wheel+1===g.total);
   }
 });
}
test('Pátio • nem um arrasto veloz atravessa outro carro ou sai da vaga lateral',()=>{
 const g=A.create('patio43',2),positions=structuredClone(g.cars);
 assert.deepEqual(A.bounds(g.cars,0),[0,0]);
 swipe(g,A.center(g.cars[0]),[9000,264]);assert.deepEqual(g.cars,positions);
 swipe(g,A.center(g.cars[1]),[732,9000]);assert.equal(g.cars[1].y,2);
 assert.equal(g.cars[1].x,2);assert.equal(g.moves,1);
 swipe(g,[66,365]);assert.deepEqual(g.cars,positions);assert.equal(g.moves,0);
 swipe(g,[66,98]);assert.equal(g.show,true);
});
test('Pátio • a dica é recalculada mesmo após um desvio',()=>{
 const g=A.create('patio43',4);
 const [x,y]=A.center(g.cars[4]);swipe(g,[x,y],[x+A.step,y]);
 assert.equal(g.moves,1);
 solveByTouch(g);
});
test('Toque • cancelar e usar outro dedo não move peças nem aciona a bomba',()=>{
 const g=A.create('patio43',1),[x,y]=A.center(g.cars[0]);
 A.down(g,x,y,8);A.move(g,540,y,9);A.release(g,540,y,9);
 assert.equal(g.hold.id,8);assert.equal(g.hold.delta,0);
 A.release(g,540,y,8,true);assert.equal(g.moves,0);assert.equal(g.hold,null);
 const w=A.create('pneus43',1);
 fit(w);swipe(w,A.bolt(w,0));swipe(w,A.bolt(w,1));
 swipe(w,A.valve);assert.equal(w.air,0);
 A.down(w,...A.press,2);A.release(w,610,250,2,true);assert.equal(w.air,0);
 swipe(w,A.press,[0,480]);assert.equal(w.air,0);
});
test('Tela • a pausa interrompe o arrasto e a animação só paga uma rodada',t=>{
 const frames=[],lines=[],wins=[];
 const noop=()=>{};
 const ctx=new Proxy({},{get:(obj,k)=>obj[k]??noop});
 const board={getContext:()=>ctx,getBoundingClientRect:()=>({left:40,top:15,width:360,height:240})};
 const label={},area={isConnected:true,querySelector:k=>k==='.auto43'?board:label};
 let paused=false;
 const turn={level:1},GAMES={},G15={};
 const restore=[];
 for(const [key,value]of Object.entries({document:{hidden:false},requestAnimationFrame:fn=>frames.push(fn)})){
   const old=globalThis[key];
   globalThis[key]=value;
   restore.push(()=>old===undefined?delete globalThis[key]:globalThis[key]=old);
 }
 t.after(()=>restore.forEach(fn=>fn()));
 A.install({GAMES,G15,current:()=>turn,body:()=>area,setLine:msg=>lines.push(msg),paused:()=>paused,success:msg=>wins.push(msg)});
 assert.deepEqual(Object.keys(GAMES),A.keys);assert.deepEqual(Object.keys(G15),A.keys);
 GAMES.patio43.next();
 const pointer=x=>({clientX:40+x/2,clientY:135,pointerId:7,preventDefault:noop});
 board.onpointerdown(pointer(228));paused=true;frames.shift()(20);paused=false;
 board.onpointerup(pointer(480));frames.shift()(60);
 assert.equal(label.textContent,'Movimentos · 0');
 board.onpointerdown(pointer(228));board.onpointerup(pointer(480));
 for(let i=1;i<=15&&frames.length;i++)frames.shift()(60+i*100);
 assert.equal(wins.length,1);assert.equal(frames.length,0);
 assert.ok(lines.some(line=>line.includes('hatch')));
 GAMES.pneus43.next();turn.stopWait();frames.shift()(1900);
 assert.equal(wins.length,1);assert.equal(frames.length,0);
});
