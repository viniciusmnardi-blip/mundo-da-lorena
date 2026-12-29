const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const P=vm.runInNewContext(fs.readFileSync('js/pilotos.js','utf8')+';Pilotos');

function tick(g,count=90){
  let wins=0;
  for(let i=0;i<count;i++)if(P.play(g,1/60)==='win')wins++;
  return wins;
}
function drag(g,x,y,X=x,Y=y,kind='end'){
  P.input(g,x,y,'start',4);
  P.input(g,(x+X)/2,(y+Y)/2,'move',4);
  P.input(g,X,Y,kind,4);
}
function pilot(g){
  const n=g.n,[x,y]=g.pts[g.n+1];
  P.input(g,x,y,'start',2);
  for(let k=0;k<240&&g.n===n;k++)P.play(g,1/60);
  P.input(g,x,y,'end',2);
  assert.equal(g.n,n+1);
}
function race(id,level,variant=0){
  const seeds=[variant&1?.2:.8,variant&2?.2:.8];
  const g=P.create(id,()=>seeds.shift(),level);
  while(!g.mission44&&!g.won)pilot(g);
  assert.equal(g.won,false);assert.ok(g.mission44);assert.equal(g.field,null);
  return g;
}
function cable(m,i=m.correct){return m.choices===1?333:324+(i-(m.choices-1)/2)*155}
function turn(g,steps,dir=1,kind='end'){
  const point=j=>[522+94*Math.cos(j*dir*.23),322+94*Math.sin(j*dir*.23)];
  P.input(g,...point(0),'start',4);
  for(let j=1;j<=steps;j++)P.input(g,...point(j),'move',4);
  P.input(g,...point(steps),kind,4);
}

test('Max • a parada no box interrompe a volta e não concede a vitória',()=>{
  for(let level=1;level<=5;level++)for(let variant=0;variant<4;variant++){
    const g=race('pista',level,variant),m=g.mission44;
    assert.equal(g.n,Math.floor((level+3)/2));assert.equal(m.stage,'plug');
    assert.match(P.prompt(g),/cabo/);
    if(m.choices>1){
      drag(g,cable(m,(m.correct+1)%m.choices),399,205,201);
      assert.equal(m.stage,'plug');
    }
    drag(g,cable(m),399,205,201,'cancel');assert.equal(m.stage,'plug');
    drag(g,cable(m),399,205,201);assert.equal(m.stage,'spin');
    turn(g,5);assert.ok(m.energy>0&&m.energy<m.total);
    const old=m.energy;
    turn(g,60,1,'cancel');assert.equal(m.energy,old);assert.equal(m.stage,'spin');
    turn(g,60,-1);
    if(level>=2){
      assert.equal(m.stage,'latch');
      drag(g,483,272,490,227);assert.equal(m.stage,'latch');
      drag(g,483,272,483,96);
    }
    assert.equal(m.stage,'charged');
    assert.equal(tick(g),0);assert.equal(g.mission44,null);
    assert.equal(g.won,false);assert.match(P.prompt(g),/bandeira/);
    while(!g.won){pilot(g);assert.equal(g.mission44,null)}
    assert.equal(g.n,g.pts.length-1);
  }
});

test('Alexandre • a entrega exige o desenho certo e o guincho até a soleira, com ou sem vento',()=>{
  for(let level=1;level<=5;level++)for(let variant=0;variant<4;variant++){
    const g=race('voo',level,variant),m=g.mission44;
    assert.equal(g.n,g.pts.length-1);assert.equal(m.lots,Math.min(level,3));
    assert.equal(m.total,level<4?1:2);
    for(let j=0;j<m.total;j++){
      assert.equal(m.stage,'flight');
      const x=m.targetX;
      if(level===5)assert.match(P.prompt(g),/vento/);
      if(m.lots>1){
        const wrong=m.house===0?360+(m.lots===2?142:0):m.lots===2?218:131;
        drag(g,wrong,370);tick(g);assert.equal(m.stage,'flight');
      }
      if(variant%2){
        drag(g,m.x+m.wind,155,x,155);
      }else{
        drag(g,x,399);tick(g);
      }
      assert.equal(m.stage,'winch');
      assert.equal(m.x+m.wind,x);assert.equal(m.delivered,j);
      drag(g,x,155,x,244);assert.equal(m.stage,'winch');
      drag(g,x,155,x,394,'cancel');assert.equal(m.rope,0);assert.equal(m.delivered,j);
      drag(g,x,155,x,394);assert.equal(m.stage,'landed');
      assert.equal(tick(g),j+1===m.total?1:0);
      assert.equal(m.delivered,j+1);
    }
    assert.equal(g.won,true);assert.equal(tick(g),0);
    assert.equal(new Set(m.opened).size,m.total);
  }
});

test('Pausa e dois dedos • interromper o gesto conserva apenas as etapas confirmadas',()=>{
  const g=race('pista',5),m=g.mission44;
  P.input(g,cable(m),399,'start',1);
  P.input(g,205,201,'end',2);
  assert.equal(m.stage,'plug');assert.equal(g.field,1);
  P.input(g,205,201,'end',1);
  assert.equal(m.stage,'spin');
  turn(g,12,1,'move');assert.ok(m.energy>0);
  P.stop(g);assert.equal(m.energy,0);assert.equal(m.pointer,null);
  const h=race('voo',5),v=h.mission44;
  drag(h,v.targetX,399);tick(h,4);P.stop(h);tick(h);
  assert.equal(v.stage,'flight');assert.equal(v.delivered,0);
});
