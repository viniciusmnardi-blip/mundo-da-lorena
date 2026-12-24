const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const H=vm.runInNewContext(fs.readFileSync('js/cuidados.js','utf8')+'\n'+fs.readFileSync('js/historias.js','utf8')+';Historias');
for(const id of H.keys)test('Cena • '+id+' permite concluir e pontua uma única vez',()=>{
 for(let i=0;i<50;i++){
  let seed=i*9749+317;
  const level=i%5+1,g=H.create(id,()=>((seed=seed*16807%2147483647)/2147483647),level);
  let wins=0;
  const side=(k,l=3)=>360+(k-(l-1)/2)*Math.min(218,655/l);
  const send=(x,y,kind)=>{
   const result=H.act(g,x,y,kind);
   assert.notEqual(result,'miss',[id,i,x,y,kind,g.n,H.prompt(g)].join(' '));
   if(result==='win')wins++;
   if(result==='wait'){
    g.wait=true;assert.equal(H.act(g,360,210,'start'),undefined);
    g.wait=false;H.resume(g);
   }
  };
  const drag=(x,y,X=x,Y=y)=>{send(x,y,'start');if(x!==X||y!==Y)send(X,Y,'move');send(X,Y,'end')};
  const each=(n,fn)=>Array.from({length:n},(_,k)=>fn(k));
  const match=(k,l,X,Y)=>drag(side(k,l),396,X,Y);
  const answer=()=>drag(side(g.opts.indexOf(g.total)),396);
  switch(id){
   case 'frutas':
     each(g.total,j=>drag(...g.orchard.filter((_,k)=>!g.other.includes(k))[j],360,386));drag(360,386);
     if(level>=2){assert.equal(g.phase,'press');drag(264,87,264,225)}
     if(level>=3){
       assert.equal(g.phase,'serve');
       for(const j of g.order)drag(177,344,506+(j-(g.cups-1)/2)*128,345);
       assert.equal(g.served,level-2);
     }
     break;
   case 'estrelas':{
     const line=g.seq.map((_,j)=>g.points[g.seq.indexOf(j)]);
     each(line.length-1,j=>drag(...line[j],...line[j+1]));break;
   }
   case 'bolhas':each(g.seq.length,j=>drag(...g.points[g.seq.indexOf(j)]));break;
   case 'correio':each(level,()=>drag(360,391,side(g.v),190));break;
   case 'palavras':case 'silabas':
     g.parts.forEach((p,j)=>match(g.tiles.findIndex((t,k)=>p===t&&!g.marked.has(k)),g.parts.length,side(j,g.parts.length),238));
     if(id==='silabas'&&level>=2){
       assert.equal(g.phase,'clap');
       g.parts.forEach((_,j)=>drag(side(j,g.parts.length),236));
       assert.equal(g.phase,'count');drag(side(g.choices.indexOf(g.parts.length)),399);
     }
     break;
   case 'pintar':{
     const blends=[[0],[1],[2],[3],[1,2],[0,2],[0,1],[0,2,3],[1,2,3],[0,1,3]];
     for(const [x,y] of [[202,68],[291,134],[257,237],[147,237],[113,134]]){
       if(g.phase==='color')for(const k of blends[g.v]){
         const X=side(g.list.indexOf(k),g.list.length);
         i%2?drag(X,399):drag(X,399,542,214);
         if(g.phase==='stir'){
           for(let j=0;j<=12&&g.phase==='stir';j++)send(542+55*Math.cos(j*.5),214+44*Math.sin(j*.5),j?'move':'start');
           send(542,214,'end');
         }
       }
       assert.equal(g.phase,'petals');drag(x-24,y,x+18,y);
     }
     assert.deepEqual(g.painted,g.inks);
     break;
   }
   case 'memoria':for(const key of new Set(g.cards))g.cards.forEach((k,j)=>{if(k===key)drag(...g.grid.points[j])});break;
   case 'bichos':case 'formas':each(g.list.length,k=>{
     const j=g.lineup?.[k]??k,m=g.a.indexOf(j);
     if(id==='formas')each((4-g.turns[m])%4,()=>drag(side(m,g.list.length),399));
     match(m,g.list.length,side(j,g.list.length),164);
   });break;
   case 'arrumar':
     if(level>=2)drag(360,240,613,354);
     drag(99,249,360,104);drag(360,335,360,169);
     if(level>=3){drag(159,200,251,275);drag(561,200,469,275)}
     if(level===5){drag(148,212,348,212);drag(572,212,372,212)}
     if(level>=4)drag(608,107);
     break;
   case 'guardar':
     for(const r of [...g.ribbons])drag(...[[211,241,509,241],[509,241,211,241],[360,120,360,370]][r]);
     each(g.list.length,index=>{
       const j=g.lineup?.[index]??index,k=g.list[j];
       match(j,g.list.length,side(['maca pera laranja','bola trem robo','bule xicara colher'].findIndex(row=>row.split(' ').includes(k))),164)});
     break;
   case 'mover':each(g.points.length-1,j=>drag(...g.points[j],...g.points[j+1]));break;
   case 'cha':each(g.total,k=>drag(360,393,side(k,g.total),226));answer();break;
   case 'contas':each(g.two,j=>g.minus?drag(360-Math.min(54,275/(g.one-j))*(g.one-j-1),207,360,397):drag(side(j,g.two),394,360,200));answer();break;
   case 'cultivar':
     drag(134,332,360,256);drag(585,289,360,249);
     g.flowers.forEach((goal,k)=>drag(...(k?g.flowers[k-1]:[140,145]),...goal));
     if(level>=3){assert.equal(g.home,true);drag(...g.flowers.at(-1),96,342)}
     break;
   case 'sequencia':each(g.seq.length-4,k=>drag(side(g.a[g.seq[4+k]]),399,...g.neck[4+k]));break;
   case 'musica':g.seq.forEach(k=>drag(156+204*k,293));break;
   case 'tempo':each(level,()=>drag(side(g.v),399,360,190));break;
   case 'lavar':
     drag(360,69);if(level>=4)drag(360,69);drag(105,382);
     for(let step=0;step<3;step++){
       if(step===1&&level>=4||step===2&&level>=2)drag(360,69);
       for(const [x,y] of g.spots)drag(x-28,y,x+28,y);
     }
     break;
   case 'cozinhar':{
     const j=Math.floor(i/5)%5;drag(360+(j%3-1)*211+(j>2?105:0),132+222*Math.floor(j/3));
     g.rec.ing.forEach(([,q],k)=>each(q,()=>drag(side(k,g.amount.length),391,360,206)));
     // Uma volta de dedo acompanha a colher. A cada nível mexa um pouco mais.
     send(464,228,'start');
     for(let t=.38;t<16&&g.phase==='mexer';t+=.38)send(360+104*Math.cos(t),228+94*Math.sin(t),'move');
     send(464,228,'end');
     if(g.phase==='forma')for(const p of [[235,250],[360,191],[485,250]])drag(360,410,...p);
     drag(145,277,483,237);
     if(g.phase==='enfeite')for(const p of [[264,174],[360,139],[456,174]])drag(360,419,...p);
     drag(360,232);break;
   }
   default:assert.fail(id);
  }
  assert.ok(g.won,id+' '+i);drag(360,233);assert.equal(wins,1);
 }
});

test('Constelações • cada nível desenha uma figura completa, sem exigir novo toque',()=>{
 const names=new Set();
 for(let level=1;level<=5;level++){
   const g=H.create('estrelas',()=>.3,level);
   names.add(g.figure);
   const order=g.seq.map((_,i)=>g.points[g.seq.indexOf(i)]);
   const distances=order.flatMap(([x,y],i)=>order.slice(i+1).map(([X,Y])=>Math.hypot(X-x,Y-y)));
   assert.ok(Math.min(...distances)>110);
   assert.equal(H.act(g,...order[1],'start'),'miss');
   assert.equal(g.n,0);
   for(const [i,p] of order.entries()){
     const action=H.act(g,...p,i?'move':'start');
     assert.equal(action,i<order.length-1?'ok':'win');
   }
   assert.ok(H.prompt(g).includes(g.figure));
   assert.equal(g.marked.size,level+4);
 }
 assert.equal(names.size,5);
});

test('Ursinho • o gesto rápido inclui os pontos intermediários, em ordem',()=>{
 const g=H.create('mover',()=>.4,5);
 assert.equal(H.act(g,...g.points[0],'start'),'ok');
 assert.equal(H.act(g,...g.points[3],'move'),'ok');
 assert.equal(g.n,4);
 assert.equal(H.act(g,...g.points[0],'end'),undefined);
 assert.equal(g.n,4);
});

test('Alfabetização • a dica conserva a peça até o encaixe em um único gesto',()=>{
 for(const id of ['silabas','palavras']){
   const g=H.create(id,()=>.41,5);
   const count=g.tiles.length;
   const x=i=>360+(i-(count-1)/2)*Math.min(218,655/count);
   const tap=(i,y)=>{H.act(g,x(i),y,'start');return H.act(g,x(i),y,'end')};
   const first=g.tiles[0],wrong=g.parts.findIndex(part=>part!==first);
   assert.equal(tap(0,399),'chosen');
   assert.ok(g.guide);
   assert.equal(tap(g.parts.indexOf(first),238),undefined);
   assert.equal(g.n,0);
   H.act(g,x(0),399,'start');
   assert.equal(H.act(g,x(wrong),238,'end'),'miss');
   assert.ok(g.errors>0);
   H.act(g,x(0),399,'start');
   assert.equal(H.act(g,x(g.parts.indexOf(first)),238,'end'),'ok');
   assert.equal(g.errors,0);
   assert.equal(g.marked.size,1);
 }
});

test('Bolhas • tocar, deslizar por várias e acertar a sequência sem tirar o dedo',()=>{
 for(let level=1;level<=5;level++){
   const g=H.create('bolhas',()=>.6,level);
   const order=g.seq.map((_,i)=>g.points[g.seq.indexOf(i)]);
   assert.equal(H.act(g,...order[1],'start'),'miss');
   for(const [j,p] of order.entries()){
     const reply=H.act(g,...p,j===0?'start':'move');
     assert.equal(reply,j===order.length-1?'win':'ok');
   }
   assert.equal(g.marked.size,level+3);
   assert.equal(H.act(g,...order.at(-1),'end'),undefined);
 }
});
test('Memória • o segundo toque deixa a primeira carta aberta durante a virada',()=>{
 const g=H.create('memoria',()=>.39,3);
 const a=0,b=g.cards.indexOf(g.cards[0],1);
 for(const i of [a,b]){
   H.act(g,...g.grid.points[i],'start');H.act(g,...g.grid.points[i],'end');
   assert.equal(g.flip,i);
 }
 assert.ok(g.marked.has(a)&&g.marked.has(b));
 assert.equal(g.n,1);
});
test('Sílaba • sem bloco vazio, com palavras de duas, três e quatro sílabas',()=>{
 const words=new Set();
 for(let level=1;level<=5;level++)for(let i=0;i<100;i++){
   const g=H.create('silabas',()=>i/100,level);
   assert.equal(g.parts.length,level<=2?2:level<5?3:4);
   assert.ok(g.parts.every(Boolean));
   assert.equal(g.parts.join(''),g.word);
   words.add(g.word);
 }
 for(const w of ['NINHO','AVIÃO','GALINHA','UNICÓRNIO'])assert.ok(words.has(w),w);
});

test('Movimentos completos • tocar na origem e depois no destino nunca transporta a peça',()=>{
 for(const id of ['correio','frutas','cultivar','cha','contas','sequencia','bichos','guardar','arrumar','tempo','formas']){
   const g=H.create(id,()=>0,1);
   for(const [x,y] of [[360,391],[113,155],[134,332],[142,399],[142,190],[360,190],[360,261],[360,386],g.neck?.[4]||[360,191]]){
     H.act(g,x,y,'start');H.act(g,x,y,'end');
     assert.equal(g.n,0,id);assert.equal(g.won,false,id);
   }
 }
});
test('Receita • mexer exige o caminho circular, sem atalhos pelo centro',()=>{
 const g=H.create('cozinhar',()=>.23,2);
 const move=(x,y,X=x,Y=y)=>{H.act(g,x,y,'start');H.act(g,X,Y,'end')};
 move(149,132);move(142,399);assert.equal(g.amount[0],0);
 g.phase='mexer';
 for(let i=0;i<9;i++){move(410,217);move(235,228,485,228)}
 assert.equal(g.phase,'mexer');assert.equal(g.angle,0);
 H.act(g,458,228,'start');H.act(g,360,327,'move');H.act(g,0,0,'cancel');
 assert.ok(g.angle>1);assert.equal(g.drag,null);assert.equal(g.phase,'mexer');
});
test('Caminho • soltar no meio permite retomar da última estrela ou do ursinho',()=>{
 for(const id of ['estrelas','mover']){
   const g=H.create(id,()=>.31,3),p=id==='mover'?g.points:g.seq.map((_,i)=>g.points[g.seq.indexOf(i)]);
   H.act(g,...p[0],'start');H.act(g,...p[1],'end');
   assert.equal(g.n,2);H.act(g,...p[2],'start');H.act(g,...p[2],'end');
   assert.equal(g.n,2);H.act(g,...p[1],'start');H.act(g,...p[2],'end');
   assert.equal(g.n,3);
 }
});

test('Ateliê • faz o verde antes do tom claro, sem perder tinta, giro nem pétalas',()=>{
 const g=H.create('pintar',()=>.28,5);
 const touch=(x,y,X=x,Y=y)=>{H.act(g,x,y,'start');return H.act(g,X,Y,'end')};
 const pot=k=>touch(360+(g.list.indexOf(k)-1.5)*655/4,399);
 const circle=(length,dir=1)=>{
   for(let i=0;i<=length;i++){
     const a=i*dir*.44;
     H.act(g,542+48*Math.cos(a),214+49*Math.sin(a),i?'move':'start');
   }
   H.act(g,0,0,'cancel');
 };
 assert.equal(pot(3),'chosen');assert.equal(g.pours.length,0);assert.ok(g.guide);
 assert.equal(pot(2),'ok');assert.equal(pot(2),'chosen');
 assert.equal(pot(0),'chosen');assert.deepEqual([...g.pours],[2]);
 assert.equal(pot(1),'ok');assert.equal(g.phase,'stir');
 for(let i=0;i<12;i++)touch(481,214,602,214);
 assert.equal(g.spin,0);
 circle(4);assert.ok(g.spin>1);assert.equal(g.phase,'stir');
 circle(11,-1);assert.equal(g.phase,'color');assert.equal(g.base,4);
 assert.match(H.prompt(g),/branco/);assert.equal(g.spin,0);
 assert.equal(pot(0),'chosen');assert.equal(pot(3),'ok');assert.equal(g.phase,'stir');
 circle(14);assert.equal(g.phase,'petals');assert.equal(g.selected,8);
 assert.equal(touch(130,237,171,237),'chosen');assert.equal(g.marked.size,0);
 assert.equal(touch(291,134),'chosen');assert.equal(g.marked.size,0);
 touch(269,134,313,134);assert.ok(g.marked.has(1));assert.equal(g.phase,'petals');
 touch(174,68,231,68);assert.equal(g.phase,'color');assert.equal(g.v,7);
 assert.deepEqual([...g.painted],[8,8]);assert.equal(g.pours.length,0);
});

test('Suco • a alavanca deve descer, e cada copo só é servido na sua vez',()=>{
 const g=H.create('frutas',()=>.62,5);
 const drag=(x,y,X=x,Y=y)=>{H.act(g,x,y,'start');return H.act(g,X,Y,'end')};
 g.orchard.forEach(([x,y],j)=>{if(!g.other.includes(j))drag(x,y,360,386)});
 drag(360,386);assert.equal(drag(264,87),'chosen');assert.equal(g.phase,'press');
 assert.equal(drag(266,90,264,232),'ok');
 const serve=i=>drag(177,344,506+(g.order[i]-1)*128,345);
 assert.equal(serve(1),'chosen');assert.equal(g.served,0);
 assert.equal(serve(0),'ok');assert.equal(serve(0),'chosen');assert.equal(g.served,1);
 assert.equal(serve(1),'ok');assert.equal(serve(2),'win');
});

test('Submarino • peça deitada não encaixa antes de tocar no giro',()=>{
 const g=H.create('formas',()=>.76,2),i=g.turns.findIndex(Boolean);
 const x=360+(i-1.5)*655/4,u=360+(g.a[i]-1.5)*655/4;
 H.act(g,x,399,'start');assert.equal(H.act(g,u,164,'end'),'chosen');
 assert.equal(g.n,0);assert.equal(g.turns[i],3);
 H.act(g,x+55,354,'start');assert.equal(H.act(g,x+55,354,'end'),'ok');
 assert.equal(g.turns[i],0);assert.equal(g.n,0);
 H.act(g,x,399,'start');H.act(g,u,164,'end');assert.equal(g.n,1);
});

test('Memória • os pares de sombra, letra e contagem são complementares',()=>{
 for(let level=2;level<=5;level++){
   const g=H.create('memoria',()=>.07,level);
   for(const k of new Set(g.cards)){
     const pair=g.faces.filter(f=>f.key===k);
     assert.equal(pair.length,2);assert.notEqual(pair[0].other,pair[1].other);
     assert.equal(pair[0].amount,pair[1].amount);assert.equal(pair[0].letter,pair[1].letter);
   }
   const tap=i=>{H.act(g,...g.grid.points[i],'start');return H.act(g,...g.grid.points[i],'end')};
   const other=g.cards.findIndex(k=>k!==g.cards[0]);
   tap(0);assert.equal(tap(other),'miss');
   assert.equal(tap(g.cards.indexOf(g.cards[0],1)),undefined);
   assert.equal(g.marked.size,0);assert.equal(g.selected,0);assert.equal(g.wrong,other);
 }
});

test('Sílabas • a contagem errada oferece nova batida sem desmontar a palavra',()=>{
 const g=H.create('silabas',()=>.49,3);
 const move=(i,y,k=i,Y=y)=>{H.act(g,142+i*218,y,'start');return H.act(g,142+k*218,Y,'end')};
 g.parts.forEach((p,i)=>move(g.tiles.findIndex((q,j)=>p===q&&!g.marked.has(j)),399,i,238));
 assert.equal(g.phase,'clap');assert.equal(move(1,236),'chosen');assert.equal(g.claps,0);
 g.parts.forEach((_,i)=>move(i,236));
 assert.equal(g.phase,'count');
 move(g.choices.findIndex(k=>k!==3),399);assert.equal(g.phase,'clap');
 assert.equal(g.marked.size,3);assert.equal(g.claps,0);
 g.parts.forEach((_,i)=>move(i,236));assert.equal(move(g.choices.indexOf(3),399),'win');
});

test('Quarto • não guarda o travesseiro no baú nem fecha a cortina com um toque',()=>{
 const g=H.create('arrumar',()=>.24,5);
 const move=(x,y,X=x,Y=y)=>{H.act(g,x,y,'start');return H.act(g,X,Y,'end')};
 assert.equal(move(99,249,613,354),'chosen');assert.equal(g.n,0);
 assert.equal(move(360,240,613,354),'ok');
 assert.equal(move(99,249,360,104),'ok');
 assert.equal(move(360,335,371,312),'chosen');assert.equal(g.n,2);
 move(360,335,360,169);move(159,200,251,275);move(561,200,469,275);
 assert.match(H.prompt(g),/cortina/);
 assert.equal(move(148,212),'chosen');assert.equal(move(608,107),'chosen');assert.equal(g.n,5);
 H.act(g,148,212,'start');H.act(g,344,211,'move');H.act(g,0,0,'cancel');
 assert.equal(g.n,5);assert.ok(!g.marked.has('drapeL'));
 move(148,212,348,212);move(572,212,372,212);
 assert.match(H.prompt(g),/abajur/);
 assert.equal(move(608,107),'win');
});

test('Presentes • só abre as duas fitas na direção indicada, e ainda falta separar os grupos',()=>{
 const g=H.create('guardar',()=>.18,5);
 const pull=(x,y,X,Y)=>{H.act(g,x,y,'start');return H.act(g,X,Y,'end')};
 assert.equal(g.ribbons.length,2);
 assert.equal(pull(509,241,211,241),'chosen');assert.equal(g.ribbons.length,2);
 pull(211,241,509,241);assert.equal(g.ribbons.length,1);
 pull(360,120,360,370);assert.equal(g.ribbons.length,0);
 assert.equal(g.n,0);assert.equal(g.won,false);assert.match(H.prompt(g),/item dourado/);
});
