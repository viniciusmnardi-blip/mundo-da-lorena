const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

function partida(id){
 const events=[],buttons=[],area={isConnected:true},example={},status={lock:false};
 const next={};

 let errors=0,points=0;
 const makeButton=()=>({setAttribute(k,v){this[k]=v},classList:{add(){},remove(){}}});
 const listen=makeButton();
 example.querySelector=()=>listen;
 area.querySelector=q=>q==='.amostra18'?example:{appendChild:b=>buttons.push(b)};
 const ctx=vm.createContext({document:{createElement:makeButton},setTimeout:(fn,t)=>events.push({fn,t})});
 vm.runInContext(fs.readFileSync(require.resolve('../js/brincar'),'utf8'),ctx);
 const noop=()=>{};
 const cover=ctx.instalarBrincadeiras({GAMES:next,G15:{},body:()=>area,shuffle:a=>a,say:noop,
    setLine:noop,goodRound:()=>{status.lock=true;points++},badTry:()=>errors++,
    tone:noop,SFX:{water:noop,pop:noop},session:()=>status,paused:()=>false,sound:()=>false});
 next[id].next();
 assert.match(cover(id),/cena18/);
 return {
  click:k=>buttons[k].onclick(),end:()=>{status.lock=true},
  playNotes:()=>events.slice().sort((a,b)=>a.t-b.t).forEach(e=>e.fn()),
  get points(){return points},get errors(){return errors}
 };
}

for(const [id,wrong,correct] of [
 ['musica',1,[0,1]],['bolhas',2,[0,1,2,3]],['lavar',3,[0,1,2,3]],['sequencia',1,[0]],['tempo',2,[0]]
]){
 test(id+' aceita nova tentativa e impede pontuação duplicada',()=>{
   const game=partida(id);
   if(id==='musica'){game.click(0);assert.equal(game.points,0);game.playNotes()}
   game.click(wrong);
   assert.equal(game.errors,1);
   assert.equal(game.points,0);
   correct.forEach(game.click);
   assert.equal(game.points,1);
   correct.forEach(game.click);
   assert.equal(game.points,1);
 });
}
