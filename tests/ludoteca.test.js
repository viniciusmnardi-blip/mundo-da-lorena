const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');

// Teste dos botões reais com sorteio determinístico. Não inspeciona respostas
// internas e não depende do tempo de narração nem de imagens externas.
function make(){
 let board;const lines=[],events=[],buttons=[],noop=()=>{};
 const canvas=new Proxy({createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]??noop});
 const document={createElement:()=>({style:{},isConnected:true,getBoundingClientRect:()=>({left:0,top:0,width:760,height:390}),getContext:()=>canvas,setAttribute(k,v){this[k]=v}})};
 const picks={set innerHTML(v){buttons.length=0},appendChild:b=>buttons.push(b),classList:{add:noop}};
 const area={isConnected:true,querySelector:s=>s==='.picks21'?picks:{appendChild:a=>board=a}};
 const games={};let paused=false,g;
 let clock=0;
 const ctx=vm.createContext({document,requestAnimationFrame:fn=>fn(clock+=90),setTimeout:noop,clearTimeout:noop,Objetos:{url:k=>k,model:k=>k,fit:noop},VilaPoly:{frame:noop}});
 vm.runInContext(fs.readFileSync(require.resolve('../js/guia47'),'utf8'),ctx);
 vm.runInContext(fs.readFileSync(require.resolve('../js/ludoteca'),'utf8'),ctx);
 const lib=ctx.Ludoteca({GAMES:games,G15:{},body:()=>area,session:()=>g,shuffle:a=>a.slice(),setLine:(...a)=>lines.push(a),
  goodRound:()=>{g.lock=true;events.push('ok')},badTry:()=>events.push('erro'),SFX:{pop:noop},paused:()=>paused});
 function play(id,level=1){buttons.length=events.length=0;g={id,level};games[id].next()}
 function press(i){
   complete(g.id,g.level,i,board,buttons);
 }
 return {lines,get board(){return board},play,buttons,events,press,surprise:lib.surprise,pause:b=>paused=b,leave:()=>{g=null}};
}
// Mesmo gesto nos botões e no quadro como no tablet, em coordenadas lógicas.
function complete(id,level,i,board,buttons){
 const drag=(obj,a,b,x,y)=>{
   const event=(clientX,clientY)=>({clientX,clientY,pointerId:1});
   obj.onpointerdown(event(a,b));obj.onpointermove(event(x,y));obj.onpointerup(event(x,y));
 };
 switch(id){
   case 'ponte':case 'torre':drag(buttons[i],380,473,id==='ponte'?566:380,192);break;
   case 'metade':drag(board,380,59,i===0?181:587,247);break;
   case 'balanca':{
     const len=level>=3?level:3,step=Math.min(198,731/len);
     drag(board,380+(i-(len-1)/2)*step,320,583,117);break;
   }
   case 'ritmo':{
     const count=Math.min(9,level+5),h=324/Math.ceil(count/3);
     drag(board,231+i%3*115,26+h*(.5+Math.floor(i/3)),631,211);break;
   }
   default:buttons[i].onclick();
 }
}
for(const [id,wrong,steps] of [
 ['torre',0,[2,1,0]],['balanca',1,[0]],['ponte',2,[1]],
 ['sombras',1,[0]],['visita',null,[0,0,2]],['metade',null,[0,0,1]],['ritmo',5,[0,0,1]]
]){
 test(id+' permite errar e corrigir, sem duplicar a moeda',()=>{
  const g=make();g.play(id);
  g.pause(true);g.buttons.forEach(el=>el.onclick());assert.deepEqual(g.events,[]);g.pause(false);
  if(wrong!==null)g.press(wrong);
  steps.forEach(g.press);
  assert.deepEqual(g.events,['erro','ok']);
  g.press(0);assert.deepEqual(g.events,['erro','ok']);
  const old=g.buttons[0];g.leave();old.onclick();assert.equal(g.events.length,2);
 });
}
test('Todos os seis caminhos do robô chegam ao presente e permitem corrigir uma colisão',()=>{
 const g=make();
 for(const seq of [[1,0,1,1,3],[3,1,3,3,2],[1,2,0,0,2],[0,3,3,2,2],[3,0,0,1,1],[0,1,1,3,3]]){
  g.play('trilha');seq.forEach(g.press);assert.deepEqual(g.events,['erro','ok']);
 }
});
test('O sorteio passa por cada jogo antes de repetir',()=>{
 const g=make();
 for(let j=0;j<3;j++){
  const ids=new Set(Array.from({length:9},()=>g.surprise()));
  assert.equal(ids.size,9);
 }
});

test('Os rótulos lidos em voz alta distinguem uma peça de várias',()=>{
 const g=make();
 for(const [id,one,many] of [['ponte','tábua','tábuas'],['balanca','rosquinha','rosquinhas']]){
  g.play(id);
  assert.deepEqual(g.buttons.map(b=>b['aria-label']),['1 '+one,'2 '+many,'3 '+many]);
 }
});

test('Os oito jogos de inventores permitem chegar do primeiro ao quinto nível',()=>{
 const paths=[[0,1,1,3],[1,1,0,0,2,2],[3,3,3,1,1,1],[3,3,3,1,1,1,0,0,0],[1,1,3,3,3,3,1,1,0,0,0,0]];
 for(let level=1;level<=5;level++){
   const seqs={
     torre:Array.from({length:Math.min(level+2,6)},(_,j)=>Math.min(level+2,6)-1-j),
     balanca:[[0],[1],[0,1],[0,2],[1,2]][level-1],ponte:Array(level+1).fill(0),
     sombras:level===1?[0]:level<4?[0,1]:[0,1,2],visita:level===1?[0,level+1]:level<4?[0,level+1,0]:[0,level+1,0,1],metade:Array.from({length:2*level},(_,j)=>j%2),
     ritmo:Array.from({length:level+1},(_,i)=>i),trilha:paths[level-1]
   };
   for(const [id,seq] of Object.entries(seqs)){
     const g=make();g.play(id,level);seq.forEach(g.press);assert.deepEqual(g.events,['ok'],id+' '+level);
   }
 }
});

test('Robô • use a alavanca da direita até o presente sem botões externos',()=>{
 const g=make();g.play('trilha',2);
 const board=g.board;
 board.getBoundingClientRect=()=>({left:0,top:0,width:760,height:390});
 for(const [dx,dy] of [[0,-70],[0,-70],[-70,0],[-70,0],[0,70],[0,70]]){
   const e={pointerId:10,clientX:602,clientY:193,preventDefault(){}};
   board.onpointerdown(e);e.clientX+=dx;e.clientY+=dy;board.onpointermove(e);
   board.onpointerup(e);
 }
 assert.deepEqual(g.events,['ok']);
});

test('Ponte • dois arrastos de três tábuas completam os seis espaços',()=>{
 const g=make();g.play('ponte',5);
 const board=g.board;
 board.getBoundingClientRect=()=>({left:20,top:15,width:380,height:195});
 const event=x=>({pointerId:1,clientX:20+x/2,clientY:116});
 for(const x of [201,418]){
   board.onpointerdown(event(x));board.onpointermove(event(x+145));board.onpointerup(event(x+145));
 }
 assert.deepEqual(g.events,['ok']);
});

test('Piquenique • cancelar, ignorar outro dedo e servir os dois lados',()=>{
 const g=make();g.play('metade',2);
 const board=g.board;
 board.getBoundingClientRect=()=>({left:0,top:0,width:760,height:390});
 const event=(clientX,pointerId=2)=>({pointerId,clientX,clientY:clientX===380?56:245});
 board.onpointerdown(event(380));board.onpointermove(event(160));board.onpointercancel(event(160));
 for(const x of [180,580,580,180]){
   board.onpointerdown(event(380));board.onpointermove(event(x));
   board.onpointerup(event(760-x,3));board.onpointerup(event(x));
 }
 assert.deepEqual(g.events,['ok']);
});

test('Jardim • o arrasto vai do canteiro à cesta sem contabilizar cancelamentos',()=>{
 const g=make();g.play('ritmo',1);
 const board=g.board;
 board.getBoundingClientRect=()=>({left:0,top:0,width:760,height:390});
 const event=(x,y,pointerId=1)=>({pointerId,clientX:x,clientY:y});
 board.onpointerdown(event(231,100));board.onpointermove(event(642,212));
 board.onpointercancel(event(642,212));assert.equal(g.buttons[0].disabled,undefined);
 board.onpointerdown(event(231,100));board.onpointerup(event(349,310));
 assert.equal(g.buttons[0].disabled,undefined);
 for(const x of [231,346]){
   board.onpointerdown(event(x,103));board.onpointermove(event(599,191));
   board.onpointerup(event(644,192,2));board.onpointerup(event(644,192));
 }
 assert.deepEqual(g.events,['ok']);
});
test('Balança • um toque mostra o gesto, só o arrasto até a bandeja conclui',()=>{
 for(const tap of [false,true]){
   const g=make();g.play('balanca',1);
   const board=g.board;
   board.getBoundingClientRect=()=>({left:23,top:13,width:380,height:195});
   const event=(x,y)=>({pointerId:3,clientX:23+x/2,clientY:13+y/2});
   board.onpointerdown(event(182,305));
   if(!tap)board.onpointermove(event(600,135));
   board.onpointerup(tap?event(182,305):event(600,135));
   assert.deepEqual(g.events,tap?[]:['ok']);
 }
});

test('Torre, ponte, balança, jardim e piquenique não aceitam atalhos de clique',()=>{
 for(const id of ['torre','ponte','balanca','ritmo','metade']){
   const g=make();g.play(id);
   for(const b of g.buttons)b.onclick();
   for(const [x,y] of [[231,100],[346,100],[566,190],[180,245],[580,245],[180,320]]){
     const event={pointerId:1,clientX:x,clientY:y};
     g.board.onpointerdown(event);g.board.onpointerup(event);
   }
   assert.deepEqual(g.events,[],id);
 }
});

test('Robô • a mesma passada vira duas esquinas e pode terminar mesmo com poucos eventos',()=>{
 for(const zoom of [.35,1,1.4]){
   const g=make();g.play('trilha',2);
   const board=g.board;
   board.getBoundingClientRect=()=>({left:60,top:24,width:760*zoom,height:390*zoom});
   const e=(x,y,pointerId=6)=>({pointerId,clientX:60+x*zoom,clientY:24+y*zoom});
   board.onpointerdown(e(389,317));
   board.onpointermove(e(389,73));
   board.onpointerup(e(145,317,8));
   assert.deepEqual(g.events,[]);
   board.onpointermove(e(145,73));
   board.onpointerup(e(145,317));
   assert.deepEqual(g.events,['ok']);
 }
});

test('Torre • o toque na bandeja reserva a peça e o cancelamento devolve o controle',()=>{
 const g=make();g.play('torre');
 const e=(pointerId,clientX,clientY)=>({pointerId,clientX,clientY});
 const b=g.buttons[2];
 b.onpointerdown(e(1,430,475));
 b.onpointermove(e(1,379,218));
 assert.ok(b.style.transform);
 g.buttons[0].onpointerdown(e(2,129,476));
 g.buttons[0].onpointerup(e(2,367,216));
 b.onlostpointercapture(e(1,380,212));
 assert.deepEqual(g.events,[]);
 assert.equal(b.style.transform,'');
 for(const i of [2,1,0])g.press(i);
 assert.deepEqual(g.events,['ok']);
});

test('Teatro respeita a estrela ao arrastar e mostra um alvo por vez',()=>{
 const g=make();g.play('sombras',5);
 const line='Ache a sombra que está com a estrela.';
 assert.deepEqual(g.lines.at(-1).slice(0,2),[line,line]);
 const b=g.buttons[0],event=(x,y)=>({pointerId:1,clientX:x,clientY:y});
 b.onpointerdown(event(355,461));b.onpointermove(event(578,211));b.onpointerup(event(578,211));
 assert.ok(!b.disabled);
 g.press(2);assert.deepEqual(g.events,['erro']);
 b.onpointerdown(event(355,461));b.onpointermove(event(170,211));b.onpointerup(event(170,211));
 assert.ok(b.disabled);
 g.press(1);assert.deepEqual(g.events,['erro']);
 g.press(2);assert.deepEqual(g.events,['erro','ok']);
});

test('Escondeu permite rever as casas e encontrar o amigo numa casa antes descartada',()=>{
 const g=make();g.play('visita',5);g.press(0);
 const line='Toque na casa do bichinho da figura.';
 assert.deepEqual(g.lines.at(-1).slice(0,2),[line,line]);
 g.press(0);assert.equal(g.buttons[0].disabled,true);
 g.press(6);assert.equal(g.buttons[0].disabled,false);
 const e={pointerId:1,clientX:380,clientY:45};
 g.board.onpointerdown(e);g.board.onpointerup(e);
 assert.equal(g.buttons[6].disabled,true);
 g.press(0);g.press(1);assert.deepEqual(g.events,['erro','ok']);
});

test('Torre e ponte mostram o encaixe e preservam as peças ao cancelar',()=>{
 for(const [id,index,x] of [['torre',5,380],['ponte',2,566]]){
   const g=make();g.play(id,5);
   const b=g.buttons[index],calls=[],preview=b.preview;
   b.preview=over=>{calls.push(over);preview(over)};
   const from={pointerId:1,clientX:380,clientY:458};
   const into={pointerId:1,clientX:x,clientY:211};
   b.onpointerdown(from);b.onpointermove(into);b.onpointermove(into);
   b.onpointercancel(into);b.onpointerup(into);
   assert.deepEqual(calls,[true,false]);assert.deepEqual(g.events,[]);
   assert.ok(!b.disabled);
 }
});
