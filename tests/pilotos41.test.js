const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const P=vm.runInNewContext(fs.readFileSync('js/pilotos.js','utf8')+';Pilotos');
for(const id of ['pista','voo']){
 test(id+' • pista contínua e sem bicos, inclusive na emenda de largada',()=>{
   for(let level=1;level<=5;level++){
     const g=P.create(id,()=>.7,level);
     const pts=g.lanes.flatMap(l=>l.slice(0,-1));
     for(let i=0;i<pts.length;i++){
       const [x,y]=pts[i],[a,b]=pts[(i+1)%pts.length],[u,v]=pts.at(i-1);
       const angle=Math.atan2(b-y,a-x)-Math.atan2(y-v,x-u);
       assert.ok(Math.cos(angle)>.98,'mudança de direção abrupta');
       assert.ok(x>60&&x<660&&y>=55&&y<=254);
     }
     for(const [i,lane] of g.lanes.entries()){
       assert.deepEqual(lane[0],g.pts[i]);
       assert.deepEqual(lane.at(-1),g.pts[i+1]);
     }
   }
 });
 test(id+' • 100 voltas assistidas atravessam os impulsos sem esbarrar nas laterais',()=>{
   for(const direction of [0,1,2,3])for(const hz of [20,30,60,90,120])for(let level=1;level<=5;level++){
     const coin=[direction&1?.2:.8,direction&2?.2:.8];
     const g=P.create(id,()=>coin.shift(),level);
     const ramps=g.props.filter(o=>o.type==='lift'),posts=g.props.filter(o=>o.type==='post');
     assert.equal(ramps.length,[0,1,1,2,3][level-1]);
     assert.equal(posts.length,[0,0,1,2,5][level-1]);
     let peak=0;
     for(const [j,lane] of g.lanes.entries()){
       P.input(g,625,393,'start',1);
       for(let k=0;k<3*hz&&g.n===j;k++){
         P.step(g,1/hz);
         peak=Math.max(peak,g.height);
         assert.ok(lane.some(([x,y])=>(x-g.x)**2+(y-g.y)**2<81));
       }
       assert.equal(g.n,j+1);assert.deepEqual([g.x,g.y],Array.from(g.pts[g.n]));
       P.input(g,625,393,'end',1);
     }
     assert.ok(g.won&&ramps.every(o=>o.t>0)&&posts.every(o=>o.t<0));
     assert.ok(level===1?peak===0:peak>(g.car?14:21));
   }
 });
 test(id+' • tocar a fita dourada guia a curva, soltar no salto termina a queda sem ganhar ponto',()=>{
   const g=P.create(id,()=>.84,2);
   P.input(g,...g.lanes[0][16],'start',0);
   assert.ok(g.path);
   for(let i=0;i<100&&!g.height;i++)P.step(g,.025);
   assert.ok(g.height>0);
   P.input(g,0,0,'cancel',0);
   const xy=[g.x,g.y];
   let bounce=false;
   for(let i=0;i<60;i++){
      P.step(g,.025);
      bounce||=g.compress>0;
      assert.deepEqual([g.x,g.y],xy);
      assert.equal(g.n,0);
   }
   assert.ok(bounce);assert.equal(g.height,0);
 });
 test(id+' • contato lateral freia uma vez e devolve o controle, sem reiniciar a etapa',()=>{
   const g=P.create(id,()=>.75,3);
   const post=g.props.find(o=>o.type==='post');
   g.x=post.x-24;g.y=post.y;g.angle=0;g.speed=150;
   P.input(g,163,393,'start',2);P.step(g,.03);
   assert.ok(post.contact&&g.speed<80);
   const impact=post.t;
   for(let i=0;i<25;i++)P.step(g,.025);
   assert.equal(post.t,impact);assert.ok(g.speed>90);
   assert.ok(!post.contact);assert.equal(g.n,0);
 });
}
