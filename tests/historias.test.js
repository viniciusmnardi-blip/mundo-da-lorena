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
   case 'frutas':each(g.total,j=>drag(...g.orchard.filter((_,k)=>!g.other.includes(k))[j],360,386));drag(360,386);break;
   case 'estrelas':{
     const line=g.seq.map((_,j)=>g.points[g.seq.indexOf(j)]);
     each(line.length-1,j=>drag(...line[j],...line[j+1]));break;
   }
   case 'bolhas':each(g.seq.length,j=>drag(...g.points[g.seq.indexOf(j)]));break;
   case 'correio':each(level,()=>drag(360,391,side(g.v),190));break;
   case 'palavras':case 'silabas':g.parts.forEach((p,j)=>match(g.tiles.findIndex((t,k)=>p===t&&!g.marked.has(k)),g.parts.length,side(j,g.parts.length),238));break;
   case 'pintar':for(const p of [[360,71],[445,137],[412,231],[303,231],[274,137]]){if(g.selected<0)drag(side(g.v),399);drag(p[0]-24,p[1],p[0]+18,p[1])}break;
   case 'memoria':for(const key of new Set(g.cards))g.cards.forEach((k,j)=>{if(k===key)drag(...g.grid.points[j])});break;
   case 'bichos':case 'formas':each(g.list.length,k=>{
     const j=g.lineup?.[k]??k;match(g.a.indexOf(j),g.list.length,side(j,g.list.length),164);
   });break;
   case 'arrumar':case 'guardar':each(g.list.length,index=>{
     const j=g.lineup?.[index]??index,k=g.list[j];
     match(j,g.list.length,side(id==='arrumar'?({vestido:0,livros:1,bola:2,trem:2,robo:2,ursinho:2})[k]:['maca pera laranja','bola trem robo','bule xicara colher'].findIndex(row=>row.split(' ').includes(k))),164)});break;
   case 'mover':each(g.points.length-1,j=>drag(...g.points[j],...g.points[j+1]));break;
   case 'cha':each(g.total,k=>drag(360,393,side(k,g.total),226));answer();break;
   case 'contas':each(g.two,j=>g.minus?drag(360-Math.min(54,275/(g.one-j))*(g.one-j-1),207,360,397):drag(side(j,g.two),394,360,200));answer();break;
   case 'cultivar':drag(134,332,360,256);drag(585,289,360,249);g.flowers.forEach((goal,k)=>drag(...(k?g.flowers[k-1]:[140,145]),...goal));break;
   case 'sequencia':each(g.seq.length-4,k=>drag(side(g.a[g.seq[4+k]]),399,...g.neck[4+k]));break;
   case 'musica':g.seq.forEach(k=>drag(156+204*k,293));break;
   case 'tempo':each(level,()=>drag(side(g.v),399,360,190));break;
   case 'lavar':drag(360,69);drag(105,382);for(let step=0;step<3;step++)for(const [x,y] of g.spots)drag(x-28,y,x+28,y);break;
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
