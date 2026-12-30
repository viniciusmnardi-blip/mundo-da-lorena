const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const A=require('../js/amigos43');
const names={tear43:'mariana',vias43:'vitorio',busca43:'kurt',gol43:'otto',agil43:'aila',tesouro43:'teslinha',lacos43:'joe'};
const rounds=(id,level)=>Array.from({length:7},(_,i)=>A.create(id,level,()=>(i+.5)/7));
function drag(g,start,end=start,cancel=false){
 A.down(g,...start,7);
 assert.equal(g.touch?.id,7);
 // Um segundo dedo não pode deslocar nem soltar o primeiro.
 A.down(g,710,40,11);A.move(g,0,0,11);A.up(g,0,0,11,true);
 assert.deepEqual([g.touch?.id,g.touch?.x,g.touch?.y],[7,...start]);
 A.move(g,...end,7);A.up(g,...end,7,cancel);assert.equal(g.touch,null);
}
const abort=(g,a,b=a)=>drag(g,a,b,true);
function wait(g,duration){
 const n=Math.ceil(duration/.04);
 for(let j=0;j<n;j++)A.tick(g,duration/n);
}
function incorrect(g,n){
 assert.equal(g.n,n);assert.ok(!g.win);
 assert.ok(g.wrong>g.time,A.hint(g));assert.equal(A.hint(g),g.notice);
}
function completed(g){
 assert.ok(g.win,g.id+' nível '+g.level);assert.equal(g.touch,null);
 assert.equal(A.hint(g),'Muito bem!');
 const before=structuredClone(g);
 A.down(g,360,140,7);A.move(g,152,150,7);A.up(g,152,150,7);A.tick(g,5);
 assert.deepEqual(g,before,'o resultado não pode mudar após a vitória');
}
for(let level=1;level<=5;level++){
 test('Tear da Mariana • cor, direção e pente no nível '+level,()=>{
   for(const g of rounds('tear43',level)){
     assert.equal(g.total,level+2);
     for(let n=0;n<g.total;n++){
       assert.equal(g.side,n%2);
       const correct=A.thread(g,g.order[n]),wrong=A.thread(g,(g.order[n]+1)%g.options);
       const end=[A.goalX(g),342-29*n];
       drag(g,wrong,end);incorrect(g,n);
       drag(g,correct,[360,220]);incorrect(g,n);
       drag(g,correct,[end[0],28]);incorrect(g,n);
       abort(g,correct,end);assert.equal(g.mode,'move');
       drag(g,correct,end);assert.equal(g.mode,'beat');assert.equal(g.n,n);
       drag(g,[360,104],[360,125]);incorrect(g,n);
       drag(g,[360,162],[360,173]);incorrect(g,n);
       abort(g,[360,104],[360,280]);assert.equal(g.mode,'beat');assert.equal(g.n,n);
       drag(g,[360,104],[360,280]);assert.equal(g.n,n+1);
     }
     completed(g);
   }
 });
 test('Estrada do Vovô • só a pista conectada libera a caminhonete, e ela anda com o dedo no nível '+level,()=>{
   const formas=new Set();
   for(const g of rounds('vias43',level)){
     const {path}=g,start=[65,A.cell(g,g.start)[1]];formas.add(path.join());
     assert.equal(g.road.filter(Boolean).length,path.length);
     assert.equal(new Set(path).size,path.length);assert.equal(path[0]%g.cols,0);assert.equal(path.at(-1)%g.cols,g.cols-1);
     assert.equal(g.ready,false);
     drag(g,start);incorrect(g,0);
     const before=structuredClone(g.road);
     for(let i=0;i<g.road.length;i++){
       const xy=A.cell(g,i);
       if(!g.road[i]||g.road[i].locked)drag(g,xy);else abort(g,xy);
     }
     assert.deepEqual(g.road,before);
     for(let j=1;j<path.length-1;j++){
       const i=path[j],r=g.road[i],xy=A.cell(g,i);
       const sides=[1,g.cols,-1,-g.cols];
       const enter=sides.indexOf(path[j-1]-i),exit=sides.indexOf(path[j+1]-i);
       assert.ok(enter>=0&&exit>=0,'trechos vizinhos');
       const aligned=()=>[r.from,r.to].includes(enter)&&[r.from,r.to].includes(exit);
       for(let n=0;n<3&&!aligned();n++)drag(g,xy);
       assert.ok(aligned(),'trecho '+i);
     }
     assert.deepEqual(g.route,path);assert.ok(g.ready);
     // Nem esperar nem tocar uma vez faz a viagem sozinho.
     wait(g,6);assert.equal(g.km,0);
     drag(g,start);wait(g,6);assert.ok(g.km>0&&g.km<.5,'um toque só buzina e avança um pouquinho');
     abort(g,A.carro(g).slice(0,2),A.cell(g,path[1]));wait(g,3);assert.ok(g.km<1);
     // Um pulo do dedo direto para a casa não corta caminho.
     drag(g,A.carro(g).slice(0,2),[652,A.cell(g,g.exit)[1]]);wait(g,4);assert.equal(g.win,false);
     for(let volta=0;volta<60&&!g.win;volta++){
       const p=A.gesto(g);A.down(g,...p[0],7);
       for(let k=1;k<p.length;k++)for(let j=1;j<=8;j++){A.move(g,p[k-1][0]+(p[k][0]-p[k-1][0])*j/8,p[k-1][1]+(p[k][1]-p[k-1][1])*j/8,7);A.tick(g,.03)}
       A.up(g,...p.at(-1),7);
     }
     completed(g);
   }
   assert.ok(formas.size>=4,'traçados variados');
 });
 test('Kurt • um arremesso ao centro de cada aro é válido no nível '+level,()=>{
   for(const g of rounds('busca43',level)){
     const origin=[157,346];
     for(let n=0;n<g.total;n++){
       const center=A.hoop(g);
       drag(g,[300,200],center);incorrect(g,n);
       drag(g,origin);incorrect(g,n);
       abort(g,origin,center);assert.equal(g.mode,'move');assert.equal(g.n,n);
       drag(g,origin,[229,260]);assert.equal(g.hit,false);
       wait(g,1.6);incorrect(g,n);
       drag(g,origin,A.hoop(g));
       assert.equal(g.mode,'fly');assert.equal(g.hit,true,'centro '+center);
       wait(g,.75);assert.equal(g.n,n);
       A.down(g,...origin,7);assert.equal(g.touch,null);
       wait(g,.8);assert.equal(g.n,n+1);
     }
     completed(g);
   }
 });
 test('Otto • a bola vem longe dele, só a criança defende, e o gol volta a mesma bola no nível '+level,()=>{
   for(const g of rounds('gol43',level)){
     assert.equal(g.total,level+1);
     wait(g,8);assert.equal(g.play,false,'espera a criança começar');
     for(let n=0;n<g.total;n++){
       abort(g,[g.player,150],[g.player,300]);wait(g,3);
       assert.equal(g.n,n,'um gesto cancelado não defende a bola');assert.equal(g.play,false);
       // Tocar e largar o Otto parado nunca basta.
       drag(g,[g.player,320]);wait(g,.6);assert.ok(g.play&&g.fly>0);
       assert.ok(Math.abs(g.aim-g.player)>84);
       wait(g,2.3);incorrect(g,n);wait(g,1.5);assert.equal(g.play,false);
       drag(g,[g.player,150]);wait(g,.55);const {aim}=g;
       drag(g,[g.player,150],[aim,300]);wait(g,.35);
       assert.ok(Math.abs(g.player-aim)<12,'o Otto alcança o dedo depressa');
       for(let i=0;i<80&&g.mode==='move';i++)A.tick(g,.04);
       assert.equal(g.mode,'pegou');assert.equal(g.n,n);
       wait(g,1.1);assert.equal(g.n,n+1);
     }
     completed(g);
   }
 });
 test('Aila • o comando responde na hora, mas só passa perto do obstáculo no nível '+level,()=>{
   for(const g of rounds('agil43',level)){
     assert.equal(g.total,level+2);
     for(let n=0;n<g.total;n++){
       const k=A.hurdle(g),button=[180+180*k,392],outro=[180+180*((k+1)%3),392];
       if(n===0){
         drag(g,button);assert.equal(g.mode,'move');assert.equal(g.gesto.k,k,'ela pula mesmo cedo demais');assert.match(A.hint(g),/perto/);
         wait(g,1.2);
       }
       for(let i=0;i<200&&A.falta(g)>A.janela(g);i++)A.tick(g,.03);
       assert.match(A.hint(g),[/pule/i,/baixo/i,/contorne/i][k]);
       drag(g,outro);incorrect(g,n);wait(g,.34);
       A.down(g,...button,7);assert.equal(g.mode,'run');assert.equal(g.motion,k);A.up(g,...button,7);
       A.down(g,...outro,7);assert.equal(g.touch,null);
       wait(g,.5);assert.equal(g.n,n);
       wait(g,.6);assert.equal(g.n,n+1);
     }
     completed(g);
   }
   // Sem ninguém apertar: ou ela espera (1 e 2), ou esbarra e o obstáculo volta.
   const g=A.create('agil43',level,()=>.1);wait(g,20);
   assert.equal(g.n,0);assert.equal(g.win,false);assert.equal((g.erros||0)>0,level>2);
 });
 test('Teslinha • lupa, descoberta e escavação no nível '+level,()=>{
   for(const g of rounds('tesouro43',level)){
     assert.equal(new Set(g.holes).size,g.total);
     for(let n=0;n<g.total;n++){
       const [x,y]=A.goal(g);
       drag(g,[185,81],[0,0]);assert.equal(g.mode,'move');
       assert.equal(g.n,n);assert.equal(g.digs,0);
       drag(g,[185,81],[x,y]);assert.equal(g.mode,'dig');
       drag(g,[185,81],[x,y]);assert.equal(g.digs,0,'começou fora da estrela');
       abort(g,[x,y]);assert.equal(g.touch,null);assert.equal(g.n,n);
       A.down(g,x,y,7);
       A.move(g,x-56,y,12);assert.equal(g.digs,0);
       for(let j=0;j<6&&g.n===n;j++)A.move(g,x+(j%2?40:-40),y,7);
       assert.equal(g.n,n+1);assert.equal(g.digs,0);assert.equal(g.touch,null);
       A.up(g,x,y,7);
     }
     completed(g);
   }
 });
 test('Joe • cor do lenço, estampas em ordem livre e entrega no nível '+level,()=>{
   for(const g of rounds('lacos43',level)){
     const tint=A.rack(g,g.tint);
     drag(g,A.rack(g,(g.tint+1)%g.options));incorrect(g,0);
     abort(g,tint);assert.equal(g.mode,'color');
     drag(g,tint);assert.equal(g.mode,'stamp');
     for(let i=g.total-1;i>=0;i--){
       const source=A.rack(g,g.pattern[i]),target=A.mark(g,i);
       drag(g,A.rack(g,(g.pattern[i]+1)%g.options),target);incorrect(g,0);
       abort(g,source,target);assert.ok(!g.placed.has(i));
       drag(g,source,target);assert.ok(g.placed.has(i));
       if(i>0){drag(g,source,target);incorrect(g,0)}
       assert.equal(g.placed.size,g.total-i);
     }
     const scarf=[355,222],joe=[587,242];
     assert.equal(g.mode,'gift');
     drag(g,[0,0],joe);assert.equal(g.win,false);
     drag(g,scarf,[150,50]);assert.equal(g.win,false);
     abort(g,scarf,joe);assert.equal(g.win,false);
     drag(g,scarf,joe);completed(g);
   }
 });
}

// Executar a integração com os mesmos eventos do canvas. Os modelos são
// substituídos por marcadores para que uma coordenada inválida quebre o teste.
function screen(){
 const frames=[],calls=[],GAMES={},G15={},turn={level:1,lock:false};
 const sim={paused:false,current:turn,wins:0,lines:[],captured:[],status:{}};
 function record(op,...args){
   for(const v of args)if(typeof v==='number')assert.ok(Number.isFinite(v),op+' com posição inválida');
   calls.push([op,...args]);
 }
 function canvas(){
   const el={width:720,height:480,depth:0,getBoundingClientRect:()=>({left:19,top:52,width:324,height:216}),
     setPointerCapture:id=>sim.captured.push(id),toDataURL:type=>'data:'+type+';base64,AA=='};
   const ctx=new Proxy({canvas:el,save(){el.depth++},restore(){assert.ok(el.depth>0);el.depth--}},
     {get:(o,k)=>o[k]??((...args)=>record(k,...args))});
   el.getContext=()=>ctx;
   return el;
 }
 const area={isConnected:true,querySelector:s=>s==='.friend43'?board:sim.status};
 const board=canvas();
 const context={
   module:{exports:{}},document:{hidden:false,createElement:canvas},
   Math:Object.assign(Object.create(Math),{random:()=>.02}),
   requestAnimationFrame:f=>frames.push(f),
   Bonecos:{pet:id=>id},Interiores:{model:id=>id},
   Objetos:{model:id=>id,fit:(c,...args)=>record('model',...args)}
 };
 vm.runInNewContext(fs.readFileSync(require.resolve('../js/guia47'),'utf8')+'\n'+fs.readFileSync(require.resolve('../js/amigos43'),'utf8'),context);
 const api=context.module.exports;
 api.install({GAMES,G15,body:()=>area,current:()=>sim.current,paused:()=>sim.paused,
   setLine:line=>sim.lines.push(line),success:()=>sim.wins++});
 let now=0;
 function frame(n=1){
   for(let i=0;i<n;i++){
     assert.equal(frames.length,1);
     now+=80;frames.shift()(now);assert.equal(board.depth,0);
   }
 }
 function event(name,x,y,id=7){
   const {left,top,width,height}=board.getBoundingClientRect();
   board['on'+name]({button:0,pointerId:id,clientX:left+x*width/720,clientY:top+y*height/480,preventDefault(){}});
 }
 return {board,api,calls,sim,turn,area,context,frames,GAMES,G15,frame,event};
}
test('Amigos • sete personagens exclusivos, 35 capas e tabuleiros com dimensões válidas',()=>{
 const {api,GAMES,G15,board,calls}=screen();
 assert.deepEqual(Object.keys(GAMES).sort(),Object.keys(names).sort());
 assert.equal(new Set(Object.values(names)).size,7);
 for(const [id,owner] of Object.entries(names)){
   assert.equal(api.catalog[id][2],owner);
   assert.equal(G15[id][2],5);assert.equal(GAMES[id].rounds,1);
   for(let level=1;level<=5;level++){
     calls.length=0;
     const card=api.cover(id,level);
     assert.match(card,/src="data:image\/webp/);
     const rendered=calls.length;assert.ok(rendered>20);
     assert.equal(api.cover(id,level),card);assert.equal(calls.length,rendered);
     const g=api.create(id,level,()=>.45);
     api.tick(g,3);
     api.draw(board.getContext('2d'),g);
     assert.equal(board.depth,0);
     if(!['mariana','vitorio'].includes(owner))assert.ok(calls.some(q=>q[0]==='model'&&q[1]===owner));
   }
 }
});
test('Amigos • toque em tela reduzida, cancelamento, pausa, bloqueio e uma vitória por partida',()=>{
 const {GAMES,frame,event,sim,turn,context,frames}=screen();
 GAMES.agil43.next();frame();
 const tap=(x)=>{event('pointerdown',x,392);event('pointerup',x,392)};
 turn.lock=true;tap(180);turn.lock=false;
 sim.paused=true;tap(180);frame();sim.paused=false;frame();
 assert.deepEqual(sim.captured,[]);
 frame(40);assert.match(sim.status.textContent,/0 \/ 3/);
 tap(180);frame(3);context.document.hidden=true;frame(32);
 assert.match(sim.status.textContent,/0 \/ 3/);
 context.document.hidden=false;frame(15);
 assert.match(sim.status.textContent,/1 \/ 3/);
 frame(30);tap(360);frame(18);assert.match(sim.status.textContent,/2 \/ 3/);
 frame(30);tap(180);for(let i=0;i<20&&frames.length;i++)frame();
 assert.equal(frames.length,0);assert.equal(sim.wins,1);
 tap(180);turn.stopWait();assert.equal(sim.wins,1);
});
test('Amigos • sair no meio do gesto encerra o quadro e invalida o tabuleiro anterior',()=>{
 for(const id of A.keys)for(const stop of ['stop','detach','replace']){
   const {GAMES,frame,event,turn,sim,area,frames}=screen();
   GAMES[id].next();frame();
   event('pointerdown',360,145);
   if(stop==='stop')turn.stopWait();
   if(stop==='detach')area.isConnected=false;
   if(stop==='replace')sim.current={level:2};
   event('pointerup',360,145);frame();
   assert.equal(frames.length,0);assert.equal(sim.wins,0);
 }
});
test('Otto • a captura perdida durante a cobrança não pontua, nem após uma pausa',()=>{
 for(const cancel of ['pointercancel','lostpointercapture','pause','hidden']){
   const {GAMES,frame,event,sim,context}=screen();
   GAMES.gol43.next();frame();
   const {aim}=A.create('gol43',1,()=>.02);
   event('pointerdown',360,150);event('pointermove',aim,150);frame(5);
   if(cancel==='pause'||cancel==='hidden'){
     sim.paused=cancel==='pause';context.document.hidden=cancel==='hidden';
     frame(40);sim.paused=context.document.hidden=false;
   }else event(cancel,aim,150);
   event('pointerup',aim,150);frame(45);
   assert.match(sim.status.textContent,/0 \/ 2/,cancel);
   assert.equal(sim.wins,0);
 }
});
test('Aila • a seta indica para cima na barra e para baixo no túnel',()=>{
 const {api,calls,board}=screen();
 const g=api.create('agil43',1,()=>0);
 for(const sign of [-1,1]){
   for(let i=0;i<120;i++)api.tick(g,.04);
   calls.length=0;
   api.draw(board.getContext('2d'),g);
   const marker=calls.findIndex(q=>q[0]==='translate'&&q[1]===g.ob&&q[2]===112);
   assert.ok(marker>=0);const [op,angle]=calls[marker+1];
   assert.equal(op,'rotate');assert.equal(Math.sign(Math.sin(angle)),sign);
   const k=api.hurdle(g);
   api.down(g,180+k*180,392,1);api.up(g,180+k*180,392,1);api.tick(g,1.2);api.tick(g,.1);
 }
});
