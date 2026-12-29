const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const P=vm.runInNewContext(fs.readFileSync('js/padaria.js','utf8')+';Padaria');
const start=(id,step,level=5,seed=.2)=>{
  const game=P.create(id,()=>seed,level);
  game.n=game.steps.indexOf(step);
  assert.ok(game.n>=0);
  return game;
};
const drag=(game,from,to,end='end')=>{
  P.act(game,...from,'start');P.act(game,...to,'move');
  return P.act(game,...to,end);
};
const tray=i=>[174+186*i,405];

test('Padaria • o ingrediente indicado precisa sair da prateleira certa',()=>{
  for(const id of ['pao','rosquinhas'])for(const seed of [.1,.45,.93]){
    const g=start(id,'farinha',3,seed);
    for(const step of g.pantry){
      g.n=g.steps.indexOf(step);
      const i=g.pantry.indexOf(step);
      assert.equal(drag(g,tray((i+1)%3),[360,193]),'miss');
      assert.equal(g.steps[g.n],step);
      assert.equal(drag(g,tray(i),[360,193]),'wait');
    }
  }
});

test('Pão • a dobra acompanha a direção e o cancelamento preserva as anteriores',()=>{
  for(const seed of [.15,.9]){
    const g=start('pao','dobrar',5,seed);
    assert.equal(new Set(g.folds).size,3);
    for(const [i,side] of g.folds.entries()){
      const a=side?[360+side*137,204]:[360,273],b=side?[360-side*35,204]:[360,168];
      assert.equal(drag(g,a,a),'miss');
      assert.equal(drag(g,b,a),'miss');
      assert.equal(drag(g,a,b,'cancel'),undefined);
      assert.equal(g.fold,i);
      assert.equal(drag(g,a,b),i===2?'wait':'mark');
    }
  }
});

test('Pão • o botão do forno só confirma quando for solto junto à estrela',()=>{
  for(const seed of [.15,.49,.9]){
    const g=start('pao','painel',3,seed);
    const target=[g.heat,384];
    assert.equal(drag(g,target,target),'miss');
    assert.equal(drag(g,[144,384],[212,384]),'miss');
    assert.equal(drag(g,[144,384],[g.heat,208]),'miss');
    assert.equal(drag(g,[144,384],target,'cancel'),undefined);
    assert.equal(drag(g,[167,391],[g.heat-35,420]),'wait');
    assert.ok(!g.won);
    P.resume(g);
    assert.equal(g.steps[g.n],'assar');
  }
});

test('Rosquinhas • a Lê oferece massa pronta no início, escolha livre e depois molde sob encomenda',()=>{
  const first=P.create('rosquinhas',()=>.9,1);
  assert.equal(first.steps[0],'furar');assert.equal(first.shape,0);
  assert.equal(drag(first,[360,405],[360,206]),'wait');
  for(let i=0;i<3;i++){
    const g=start('rosquinhas','furar',2);
    assert.equal(drag(g,tray(i),[360,206]),'wait');assert.equal(g.shape,i);
    const order=start('rosquinhas','furar',3,(i+.5)/3);
    assert.equal(drag(order,tray(i),[533,206]),'miss');
    assert.equal(drag(order,tray((i+1)%3),[360,206]),'miss');
    assert.equal(drag(order,tray(i),[330,190]),'wait');assert.equal(order.shape,i);
  }
});

test('Rosquinhas • as peças encaixam em qualquer ordem e permanecem ao cancelar outra',()=>{
  for(const level of [2,3,4,5]){
    const g=start('rosquinhas','enfeites',level,.78);
    assert.equal(g.decor.length,Math.min(level-1,3));
    for(let j=g.decor.length-1;j>=0;j--){
      const from=tray(g.decor[j]),a=2*Math.PI*(j+.5)/3;
      const goal=[360+93*Math.sin(a),206+67*Math.cos(a)],was=g.placed;
      assert.equal(drag(g,tray((g.decor[j]+1)%3),goal),'miss');
      assert.equal(drag(g,from,goal,'cancel'),undefined);
      assert.equal(g.placed,was);
      assert.equal(drag(g,from,goal),j===0?'wait':'mark');
      assert.equal(g.placed,was|1<<j);
      if(j>0)assert.equal(drag(g,from,goal),'miss');
    }
  }
});
