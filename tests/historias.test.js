const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const H=vm.runInNewContext(fs.readFileSync('js/historias.js','utf8')+';Historias');
for(const id of H.keys)test('Cena • '+id+' permite concluir e pontua uma única vez',()=>{
 for(let i=0;i<20;i++){
  let seed=i*9749+317;
  const g=H.create(id,()=>((seed=seed*16807%2147483647)/2147483647));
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
  const match=(k,l,X,Y)=>{const x=side(k,l);if(i%2)drag(x,396,X,Y);else{drag(x,396);drag(X,Y)}};
  const answer=()=>drag(side(g.opts.indexOf(g.total)),396);
  switch(id){
   case 'frutas':each(g.total,j=>drag(...[[113,155],[224,92],[343,162],[467,90]][j],360,386));drag(360,386);break;
   case 'estrelas':case 'bolhas':each(g.seq.length,j=>drag(...(id==='bolhas'?[[119,229],[307,110],[414,321],[594,169]]:[[193,128],[492,93],[600,290],[354,372],[114,320]])[g.seq.indexOf(j)]));break;
   case 'correio':drag(360,391,side(g.v),190);break;
   case 'palavras':case 'silabas':g.parts.forEach((p,j)=>match(g.tiles.findIndex((t,k)=>p===t&&!g.marked.has(k)),g.parts.length,side(j,g.parts.length),238));break;
   case 'pintar':drag(side(g.v),399);for(const p of [[360,71],[445,137],[412,231],[303,231],[274,137]])drag(...p);break;
   case 'memoria':for(const key of new Set(g.cards))g.cards.forEach((k,j)=>{if(k===key)drag(side(j%3),124+226*Math.floor(j/3))});break;
   case 'bichos':case 'formas':each(3,k=>match(k,3,side(g.a[k]),164));break;
   case 'arrumar':case 'guardar':g.list.forEach((k,j)=>match(j,g.list.length,side(id==='arrumar'?({vestido:0,livros:1,bola:2,trem:2})[k]:['maca pera laranja','bola trem robo','bule xicara colher'].findIndex(row=>row.split(' ').includes(k))),164));break;
   case 'mover':for(const p of [[100,354],[223,236],[357,316],[478,196],[606,127]])drag(...p);break;
   case 'cha':each(g.total,k=>drag(360,393,side(k,g.total),226));answer();break;
   case 'contas':each(g.two,j=>g.minus?drag(360-54*(g.one-j-1),207,360,397):drag(side(j,g.two),394,360,200));answer();break;
   case 'cultivar':drag(134,332,360,256);drag(585,289,360,249);drag(140,145,360,145);break;
   case 'sequencia':each(2,k=>drag(side(g.a[g.seq[4+k]]),399));break;
   case 'musica':g.seq.forEach(k=>drag(156+204*k,293));break;
   case 'tempo':drag(side(g.v),399,360,190);break;
   case 'lavar':drag(360,69);drag(105,382);drag(257,230,463,230);drag(360,69);drag(608,382);break;
   case 'cozinhar':{
     const j=i%5;drag(360+(j%3-1)*211+(j>2?105:0),132+222*Math.floor(j/3));
     g.rec.ing.forEach(([,q],k)=>each(q,()=>drag(side(k,g.amount.length),391,360,206)));
     each(3,()=>drag(360,215));
     if(g.phase==='forma')for(const p of [[235,250],[360,191],[485,250]])drag(...p);
     drag(145,277,483,237);
     if(g.phase==='enfeite')for(const p of [[264,174],[360,139],[456,174]])drag(360,419,...p);
     drag(360,232);break;
   }
   default:assert.fail(id);
  }
  assert.ok(g.won,id+' '+i);drag(360,233);assert.equal(wins,1);
 }
});
