const suite=require('node:test'),assert=require('node:assert/strict');
const city=['planta51','passeios'].map(f=>require('node:fs').readFileSync('js/'+f+'.js','utf8')).join('\n');
const {frame,gate,aperture,lanes}=new Function('Vista',city+';return Estrada41')({angle:.493});

suite('A caminhonete sai e estaciona na mesma orientação, com uma volta separada',()=>{
 for(const t of [-1,34,36,39,73])assert.equal(frame(t),null);
 for(const t of [0,72.999]){
   const p=frame(t);
   assert(Math.hypot(p.x-6.5,p.y-30.5)<.001);
   assert.equal(p.angle,.493);
   assert.equal(p.moving,false);
 }
 assert(frame(2).x<6.5 && frame(71).x>6.5);
 assert.equal(aperture(null),0);
});
suite('Nos dois sentidos, portão totalmente aberto antes de chegar e fechado depois de passar',()=>{
 let last=null,passes=0,opens=0,wasOpen=false;
 const views=new Set();
 for(let i=0;i<=73*60;i++){
   const p=frame(i/60),opening=aperture(p);
   assert(opening>=0&&opening<=1);
   if(opening>0&&!wasOpen)opens++;
   wasOpen=opening>0;
   if(p){
     assert(p.alpha>=0&&p.alpha<=1);
     views.add(p.angle);
     if(last){
       assert(Math.hypot(last.x-p.x,last.y-p.y)<.05);
       if((last.y-gate.y)*(p.y-gate.y)<0)passes++;
     }
     if(p.x<3&&Math.abs(p.y-gate.y)<2.6){
       assert.equal(opening,1);
       assert(Math.abs(p.x-gate.x)<.01);
     }
     if(p.y>=0)assert(lanes.has(Math.floor(p.x)+','+Math.floor(p.y)));
     if(p.x>5&&p.x<15)assert(p.y>25);
   }
   last=p;
 }
 assert.equal(passes,2);assert.equal(opens,2);assert(views.size<=48);
});
