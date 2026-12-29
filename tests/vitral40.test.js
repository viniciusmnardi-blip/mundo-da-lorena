const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');

function puzzle(level,reverse=false){
 const noop=()=>{},events=[],anim=[],games={},g={level};
 let board,live=true,paused=false;
 const pen=new Proxy({createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]??noop});
 const document={createElement:()=>({style:{},isConnected:true,
   getBoundingClientRect:()=>({width:380,height:195,left:53,top:37}),
   getContext:()=>pen,setAttribute(k,v){this[k]=v}})};
 const ctx=vm.createContext({document,Objetos:{},requestAnimationFrame:fn=>anim.push(fn)});
 vm.runInContext(fs.readFileSync(require.resolve('../js/guia47'),'utf8'),ctx);
 vm.runInContext(fs.readFileSync(require.resolve('../js/ludoteca'),'utf8'),ctx);
 const area={isConnected:true,querySelector:()=>({appendChild:b=>board=b,classList:{add:noop}})};
 ctx.Ludoteca({GAMES:games,G15:{},body:()=>area,session:()=>live?g:null,shuffle:a=>reverse?a.slice().reverse():a.slice(),
   setLine:noop,goodRound:()=>{events.push('ok');g.lock=true},badTry:()=>events.push('erro'),
   SFX:{pop:()=>events.push('peça')},paused:()=>paused});
 games.vitral.next();
 const event=([x,y],id=1)=>({clientX:53+x/2,clientY:37+y/2,pointerId:id});
 let clock=0;
 function flush(){while(anim.length)anim.shift()(clock+=100)}
 function drag(a,b){
   board.onpointerdown(event(a));board.onpointermove(event(b));flush();board.onpointerup(event(b));flush();
 }
 return {events,board,drag,flush,event,pause:v=>paused=v,leave:()=>live=false};
}

// Pontos obtidos nas figuras, em coordenadas lógicas de 760 × 390.
const targets=[
 [[173,149],[277,149],[225,274]],
 [[168,188],[276,195],[221,275],[264,89]],
 [[115,190],[220,190],[303,184],[196,122],[196,266]],
 [[152,138],[298,138],[161,230],[289,230],[225,189]],
 [[227,97],[227,209],[133,153],[133,236],[321,153],[321,236]]
];
const trays=[
 [[538,124],[672,124],[605,266]],
 [[538,124],[672,124],[538,266],[672,266]],
 [[538,85],[672,85],[538,195],[672,195],[605,305]],
 [[538,85],[672,85],[538,195],[672,195],[605,305]],
 [[538,85],[672,85],[538,195],[672,195],[538,305],[672,305]]
];
test('Vitral • cinco figuras em qualquer ordem, com a bandeja embaralhada e a tela reduzida',()=>{
 for(let n=0;n<5;n++)for(const reverse of [false,true]){
   const a=puzzle(n+1,reverse),count=targets[n].length;
   const tray=reverse?trays[n].slice().reverse():trays[n];
   assert.match(a.board['aria-label'],/vitral/);
   for(let i=count-1;i>=0;i--){
     a.drag(tray[i],targets[n][i]);
     a.drag(tray[i],targets[n][i]);
   }
   assert.deepEqual(a.events,[...Array(count).fill('peça'),'ok']);
 }
});
test('Vitral • toque, segundo dedo, pausa e perda de captura não completam uma peça',()=>{
 const a=puzzle(1),[x,y,z]=trays[0],[u,v,w]=targets[0];
 const {board,event}=a;
 a.drag(x,x);a.drag(u,u);a.drag(u,x);a.pause(true);a.drag(x,u);a.pause(false);
 board.onpointerdown(event(x));board.onpointerup(event(u,2));board.onlostpointercapture(event(u));board.onpointerup(event(u));
 board.onpointerdown(event(y));board.onpointermove(event(v));board.onpointercancel(event(v));a.flush();board.onpointerup(event(v));
 assert.deepEqual(a.events,[]);
 a.drag(z,w);a.drag(x,v);a.drag(x,u);a.drag(y,v);
 assert.deepEqual(a.events,['peça','erro','peça','peça','ok']);
 const b=puzzle(1);b.board.onpointerdown(event(x));b.leave();b.board.onpointerup(event(u));b.flush();assert.deepEqual(b.events,[]);
});
