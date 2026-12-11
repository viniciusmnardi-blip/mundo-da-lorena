const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');

function create(reverse=false){
  const buttons=[],sample={isConnected:true,style:{setProperty(){}}};
  const area={querySelector(s){return s==='.sample'?sample:s==='.choices'?{appendChild:b=>buttons.push(b)}:{};}};
  const doc={createElement:()=>({setAttribute(k,v){this[k]=v;},classList:{add(){}}})};
  let tick,elapsed=0,question,paused=false,score=0,misses=0;
  const context=vm.createContext({document:doc,requestAnimationFrame:f=>tick=f,performance:{now:()=>elapsed}});
  vm.runInContext(fs.readFileSync(require.resolve('../js/oficinas'),'utf8'),context);
  const GAMES={},session={used:[],round:0};
  context.instalarOficinas({GAMES,G15:{},current:()=>session,body:()=>area,shuffle:list=>reverse?[...list].reverse():list,
    setLine:text=>question=text,success(){score++;session.lock=true;},retry(){misses++;},
    SFX:{water(){},magic(){}},paused:()=>paused});
  return {
    play(id,step){
      buttons.length=0;
      session.round=step;
      session.lock=false;
      GAMES[id].next();
      const markup=sample.innerHTML+buttons.map(b=>b.innerHTML).join('');
      for(const [,file] of markup.matchAll(/src="([^"]+)"/g))assert.ok(fs.existsSync(file),file);
      return {question,buttons};
    },
    wait(seconds,block=false){
      paused=block;
      for(let i=0;i<seconds*10 && tick;i++){
        const next=tick;tick=null;
        elapsed+=100;next(elapsed);
      }
      paused=false;
    },
    get score(){return score;},get misses(){return misses;}
  };
}

test('Adições e subtrações têm uma resposta correta entre zero e cinco',()=>{
  for(const reverse of [false,true]){
    const game=create(reverse);
    for(let step=0;step<5;step++){
      const {question,buttons}=game.play('contas',step);
      const [,a,op,b]=question.match(/(\d) ([+−]) (\d)/);
      const answer=op==='+'?Number(a)+Number(b):Number(a)-Number(b);
      assert.ok(answer>=0&&answer<=5);
      const correct=buttons.filter(el=>Number(el['aria-label'])===answer);
      assert.equal(correct.length,1);
      buttons.find(el=>el!==correct[0]).onclick();
      assert.equal(game.misses,step+1);
      assert.equal(game.score,step);
      correct[0].onclick();correct[0].onclick();
      assert.equal(game.score,step+1);
    }
  }
});
test('Sílabas e categorias permitem terminar todas as rodadas sem pontuar em dobro',()=>{
  for(const [id,rounds] of [['silabas',4],['guardar',5]]){
    for(const reverse of [false,true]){
      const game=create(reverse);
      for(let i=0;i<rounds;i++){
        const {buttons}=game.play(id,i);
        for(const b of buttons)b.onclick();
        assert.equal(game.score,i+1);
      }
    }
  }
});
test('Jardim exige regar, aguardar com o jogo ativo e depois colher',()=>{
  const game=create();
  for(let step=0;step<3;step++){
    const {buttons:[button]}=game.play('cultivar',step);
    button.onclick();button.onclick();
    game.wait(10,true);
    game.wait(2+step);
    button.onclick();assert.equal(game.score,step);
    game.wait(1);button.onclick();assert.equal(game.score,step+1);
  }
});
