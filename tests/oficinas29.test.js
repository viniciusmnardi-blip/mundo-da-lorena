// Exercita as coordenadas do tabuleiro lógico nas duas formas de interação.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const O=vm.runInNewContext(['guia47','pilotos','bancada','padaria','cuidados','obra','bosque44','missoes','oficinas29'].map(f=>fs.readFileSync('js/'+f+'.js','utf8')).join('\n')+';Oficinas29',{Familia:{dogs:['una','joe','kurt']}});
for(const id of O.keys.filter(id=>!['voo','pista'].includes(id)))test('Família • '+O.catalog[id][0]+' exige o gesto de cada etapa e só termina uma vez',()=>{
 for(let variation=0;variation<20;variation++){
   let seed=(variation+1)*54377;
   const level=1+variation%5,g=O.create(id,()=>((seed=seed*16807%2147483647)/2147483647),level);
   const drag=variation%2;
   let wins=0;
   function act(pt,phase){
     const r=O.act(g,...pt,phase);
     assert.notEqual(r,'miss',id+' '+phase+' '+pt+' '+O.prompt(g));
     if(r==='wait'){
       g.wait=true;const n=g.n;
       assert.equal(O.act(g,...pt,'start'),undefined);
       assert.equal(g.n,n);O.resume(g);
     }
     if(r==='win')wins++;
   }
   const tap=(p,q=p)=>{act(p,'start');if(p!==q)act(q,'move');act(q,'end')};
   const sweep=points=>{
     if(!drag&&points===g.spots&&!g.wall){for(const [x,y] of points)tap([x-24,y],[x+24,y]);return}
     act(points[0],'start');for(const p of points.slice(1))act(p,'move');act(points.at(-1),'end');
   };
   const supply=i=>[141+219*i,394],from=k=>supply(g.order.indexOf(k));
   if(g.points)sweep(g.points);
   else switch(id){
     case 'tijolos':
       for(const p of g.wall)tap([360,405],p);
       for(let i=1;i<4;i++){assert.equal(g.phase,i);sweep(g.spots)}
       break;
     case 'encaixe':
       while(!g.decorate&&!g.won)tap(...O.gesto(g));break;
     case 'parede':for(let i=0;i<9&&!g.won;i++){const p=O.gesto(g);p.length>1?sweep(p):tap(p[0])}break;
     case 'hortinha':
       tap([141,278],[360,275]);tap([599,278],[241,259]);
       for(const point of [...g.bugs])tap(point,[602,190]);
       for(const point of [...g.leaves])tap(point,[110,359]);
       tap([358,225],[358,92]);break;
     case 'discos':
       for(const x of Array.from({length:g.beats},(_,j)=>360+213*g.direction(j)))tap([340,240],[x,241]);
       break;
     case 'perfumaria':case 'camadas':
       while(!g.decorate&&!g.won)tap(...O.gesto(g));break;
     case 'batedeira':
       for(let n=0;n<3;n++){
         const k=id==='camadas'?2-n:n;
         tap(from(k),id==='perfumaria'?[141+219*k,188]:[360,190]);
       }
       if(id==='batedeira'){
         sweep(Array.from({length:66},(_,i)=>[359+84*Math.cos(i/4),238+84*Math.sin(i/4)]));
       }break;
     case 'acucar':sweep(O.spots(g));break;
     case 'pao':case 'rosquinhas':
       for(const step of g.steps){
         const item=step==='calda'?g.orderColor:step==='furar'&&level>1?g.shape:level>=3?g.pantry.indexOf(step):-1;
         const p=[item<0?360:174+item*186,407];
         if(step==='mexer')sweep(Array.from({length:24},(_,i)=>[360+92*Math.cos(i*.3),187+60*Math.sin(i*.3)]));
         else if(step==='cortar')for(const x of [306,414])tap([x,134],[x,265]);
         else if(step==='abrir')tap(p,[360,130]);
         else if(step==='dobrar')for(const side of g.folds){
           if(side===0)tap([360,273],[360,168]);else tap([360+side*137,204],[360-side*35,204]);
         }
         else if(step==='painel')tap([144,384],[g.heat,384]);
         else if(step==='enfeites')for(const [j,a] of g.decor.entries()){
           const angle=(j+.5)*Math.PI*2/3;
           tap([174+186*a,407],[360+93*Math.sin(angle),206+67*Math.cos(angle)]);
         }
         else if(['manteiga','graos'].includes(step))tap([217,204],[505,204]);
         else if(['fios','calda','confeitos'].includes(step)){
           sweep([p,...Array.from({length:17},(_,j)=>[360+95*Math.cos(j*Math.PI/8),206+69*Math.sin(j*Math.PI/8)])]);
         }else if(step==='fruta')for(const j of [0,1,2])tap(p,[360+89*Math.sin(j*2.0944),206+64*Math.cos(j*2.0944)]);
         else if(step==='crescer'||step==='assar')tap(p);
         else if(step==='servir')tap([360,205],p);
         else tap(p,[358,187]);
       }break;
     case 'vestir':tap(supply(g.value),[360,237]);break;
     case 'circuito':for(const [j,k] of g.order.entries())tap(supply(k),[360+422*((j+.5)/g.order.length-.5),172]);break;
     case 'banhoPet':for(let step=0;step<3;step++)sweep(O.spots(g));tap(O.gesto(g)[0]);break;
     case 'fios':{
       const y=i=>236+(i-(g.plugs.length-1)*.5)*86;
       for(const i of g.plugs){
         const a=[111,y(i)],b=[608,y(g.slots.indexOf(i))];
         if(drag)tap(a,b);else tap(b,a)
       }
       tap([360,332]);tap([111,y(g.bulb)]);break;
     }
     case 'garagem':
       sweep(g.dirt);
       for(const p of g.tyres)tap([355,408],p);
       tap([571,226]);break;
     case 'luz':{
       tap(from(1),[357,162]);tap([222,315],[495,316]);
       for(const p of g.queue){
         act([360,407],'start');act([p.x,p.y],'move');
         for(let j=0;j<6;j++)if(O.step(g,.09)==='win')wins++;
         act([p.x,p.y],'end');
         if(g.task==='leaves')tap([360,237],[544,237]);
         if(g.task==='tent')tap([360,160],[360,332]);
         if(g.task==='bridge')sweep(Array.from({length:17},(_,i)=>[368+70*Math.cos(i*.36),324+70*Math.sin(i*.36)]));
         if(g.task==='chest')tap([162,335],[460,294]);
       }
       if(g.task==='walk')sweep(g.journey);
       break;
     }
     case 'pulseira':
       for(let i=g.start;i<10;i++){
         const a=(i-4.5)*.279;
         tap(supply(g.sequence[i]),[360+277*Math.sin(a),48+205*Math.cos(a)]);
       }tap([360,127]);break;
     case 'entregas':
       for(const k of g.sequence){const p=[134+226*g.houses.indexOf(k),201];tap([360,386],p)}
       tap([401,380]);break;
     case 'carga':
       for(let i=0;i<g.value+2;i++){tap([100+147*(g.manifest?.[i]||0),391],[446,167])}
       tap([641,395]);break;
     default:assert.fail(id);
   }
   if(g.details){
     assert.equal(g.decorate,true);
     for(const [i,k] of g.details.pattern.entries())tap(supply(k),g.details.points[i]);
   }
   if(g.final45){
     assert.equal(g.won,false);
     const pts=g.final45.points;
     for(const [x,y] of pts){
       if(id==='vestir')tap([x,y],[x,y-211]);
       else if(id==='encaixe')tap([x,y],[x,y+162]);
       else tap([x,y]);
     }
   }
   assert.equal(g.won,true,id+' nível '+level);assert.equal(wins,1,id);
   tap([360,238]);assert.equal(wins,1);
 }
});
const P=vm.runInNewContext(fs.readFileSync('js/pilotos.js','utf8')+';Pilotos');
for(const id of ['voo','pista'])for(const assisted of [true,false]){
 test(id+' • cinco níveis com '+(assisted?'toque assistido':'controle e acelerador simultâneos'),()=>{
  for(let level=1;level<=5;level++)for(let m=0;m<8;m++){
   const draws=[(m%4+.1)/4,m>=4?.1:.8],g=O.create(id,()=>draws.shift()??.55,level);
   assert.equal(g.pts.length,4+level);
   let frames=0,wins=0;
   if(!assisted)O.act(g,103,393,'start',5);
   for(let k=1;k<g.pts.length;k++){
    const [x,y]=g.pts[k],start=[g.x,g.y];
    if(assisted)O.act(g,x,y,'start',5);
    else O.act(g,625,393,'start',6);
    assert.deepEqual([g.x,g.y],start);
    for(;g.n<k&&frames<1600;frames++){
     const r=Math.hypot(x-g.x,y-g.y);
     if(!assisted){
      if(r<80)O.act(g,625,393,'end',6);
      O.act(g,103+55*(x-g.x)/r,393+55*(y-g.y)/r,'move',5);
     }
     if(P.step(g,1/60)==='win')wins++;
    }
    if(assisted)O.act(g,x,y,'end',5);
    assert.equal(g.n,k,id+' '+m);
   }
   assert.equal(wins,1);assert.ok(g.won);assert.equal(P.step(g,.04),undefined);
  }
 });
}
test('Frear e cancelar o toque para o veículo',()=>{
 const g=O.create('voo',()=>.6);
 P.input(g,152,393,'start',77);P.step(g,.05);assert.ok(g.speed>1);
 P.input(g,152,393,'cancel',77);for(let i=0;i<18;i++)P.step(g,.04);
 assert.ok(g.speed<.001);assert.equal(g.steer,null);P.stop(g);assert.equal(g.speed,0);
});
test('Caçamba • cabine não conta, permite remover e recusa uma entrega incompleta',()=>{
 const g=O.create('carga',()=>.5);
 function drag(x,y,X=x,Y=y){O.act(g,x,y,'start');return O.act(g,X,Y,'end')}
 assert.equal(drag(100,391,122,164),'miss');assert.equal(g.n,0);
 drag(247,391,437,132);assert.equal(g.n,1);drag(524,395);assert.equal(g.n,0);
 drag(394,391);drag(360,138);assert.equal(g.n,0);drag(394,391,360,138);assert.equal(g.boxes[0],2);
 assert.equal(drag(641,395),'miss');drag(344,148);assert.equal(g.n,0);
});

test('Cada rota aumenta de extensão com alvos separados e curvas contínuas',()=>{
 for(const id of ['voo','pista']){
   let previous=0;
   for(let level=1;level<=5;level++){
     const {pts}=O.create(id,()=>.7,level);
     let length=0,changes=0,dy=0;
     for(let j=1;j<pts.length;j++){
       const [a,b]=pts[j-1],[x,y]=pts[j];
       assert.ok(y>=60&&y<265&&x>45&&x<680);
       length+=Math.hypot(x-a,y-b);
       if(Math.abs(y-b)>35){if(dy*(y-b)<0)changes++;dy=y-b}
       if(j===pts.length-1)assert.deepEqual(pts[j],pts[0]);
       else for(const [u,v] of pts.slice(0,j))assert.ok(Math.hypot(x-u,y-v)>85);
     }
     assert.ok(changes<=2);assert.ok(length>previous);previous=length;
   }
 }
});
test('Padaria • um toque errado não pula o preparo nem troca o sabor do pedido',()=>{
 const g=O.create('rosquinhas',()=>.01,5);
 const touch=(x,y)=>{O.act(g,x,y,'start');return O.act(g,x,y,'end')};
 assert.equal(touch(12,45),'miss');assert.equal(g.n,0);
 for(let j=0;j<g.steps.indexOf('calda');j++){
   g.n=j;
   if(g.steps[j]==='assar')continue;
   assert.equal(touch(360,403),'miss');assert.equal(g.n,j);
 }
 g.n=g.steps.indexOf('calda');
 assert.equal(touch(548,401),'miss');assert.match(O.prompt(g),/morango/);
 assert.equal(touch(179,401),'miss');
 O.act(g,179,401,'start');O.act(g,265,206,'move');O.act(g,360,137,'move');
 assert.equal(O.act(g,455,206,'end'),'mark');
 assert.equal(g.steps[g.n],'calda');
 O.act(g,455,206,'start');assert.equal(O.act(g,360,275,'end'),'wait');assert.equal(g.flavor,0);
});
test('Hortinha • uma passada rápida do regador molha a terra toda e inicia a espera',()=>{
 const g=O.create('hortinha',()=>.2,5);
 O.act(g,141,278,'start');O.act(g,360,275,'end');
 O.act(g,33,274,'start');O.act(g,555,256,'move');
 assert.equal(g.water,0);O.act(g,555,256,'end');
 O.act(g,600,278,'start');assert.equal(O.act(g,222,259,'move'),'wait');
 assert.equal(g.water,5);assert.equal(g.n,2);
 assert.equal(O.act(g,222,259,'end'),undefined);
});

test('Obra • juntas alternadas sem buracos e cada ferramenta exige um gesto novo',()=>{
 for(let level=1;level<=5;level++){
   const g=O.create('tijolos',()=>.4,level);
   const tap=q=>{const r=O.act(g,...q,'start');return O.act(g,...q,'end')??r};
   assert.equal(tap(g.wall.at(-1)),'miss');assert.equal(g.n,0);
   for(let row=0;row<g.rows;row++){
     let edge=126;
     for(const [i,p] of g.wall.entries())if(g.bands[i]===row){
       assert.ok(Math.abs(p[0]-g.sizes[i]/2-edge)<1e-6);
       assert.equal(g.sizes[i],row%2&&(edge===126||edge+g.sizes[i]>593.99)?g.w/2:g.w);
       edge+=g.sizes[i];O.act(g,360,405,'start');assert.equal(O.act(g,...p,'end'),'ok');
     }
     assert.ok(Math.abs(edge-594)<1e-6);
   }
   for(let j=1;j<=3;j++){
     assert.equal(g.phase,j);
     O.act(g,...g.spots[0],'start');
     for(const p of g.spots)O.act(g,...p,'move');
     assert.equal(g.phase,j+1);assert.equal(g.covered.size,0);
     O.act(g,...g.spots.at(-1),'end');
   }
   assert.equal(g.won,true);
 }
});

test('Lanterna • é preciso segurar, a pausa entre toques não acumula tempo',()=>{
 const g=O.create('luz',()=>.21,1);
 for(const [x,y] of [[145+215*g.order.indexOf(1),394],[230,322]]){
   O.act(g,x,y===322?322:394,'start');O.act(g,...(y===322?[492,322]:[357,162]),'end');
 }
 const {x,y}=g.queue[0];
 O.act(g,x,y,'start');O.step(g,.1);O.step(g,.1);O.step(g,.1);
 O.act(g,x,y,'cancel');O.step(g,2);assert.equal(g.progress,0);assert.ok(!g.won);
 O.act(g,x,y,'start');O.step(g,.1);assert.ok(!g.won);
 O.step(g,.1);O.step(g,.1);assert.equal(O.step(g,.1),'win');
 assert.ok(g.won);assert.equal(O.step(g,.1),undefined);
});
test('Fios • um símbolo errado não liga o painel nem gasta a peça',()=>{
 const g=O.create('fios',()=>.5,1);
 O.act(g,111,193,'start');assert.equal(O.act(g,608,193,'end'),'miss');
 assert.equal(g.n,0);assert.equal(g.won,false);
 O.act(g,111,193,'start');assert.equal(O.act(g,608,279,'end'),'ok');
 assert.equal(g.n,1);
});

test('Circuitos • a seta amplia o alvo e o veículo acompanha as curvas em telas lentas',()=>{
 for(const id of ['voo','pista'])for(let level=1;level<=5;level++)for(const side of [.12,.84]){
   const g=O.create(id,()=>side,level);
   for(const [j,lane] of g.lanes.entries()){
     assert.equal(g.n,j);
     P.input(g,317,414,'start',3);
     assert.equal(g.path.lane,lane);
     for(let frames=0;frames<95&&g.n===j;frames++){
       P.step(g,.05);
       assert.ok(lane.some(([x,y])=>Math.hypot(x-g.x,y-g.y)<20),id+' nível '+level);
     }
     P.input(g,317,414,'end',3);
     assert.equal(g.n,j+1);
     assert.equal(g.path,null);assert.equal(g.aim,null);
     assert.ok(g.pulse>0);
   }
   assert.equal(g.won,true);
 }
});

test('Circuitos • um segundo dedo acelera, cancelar o gesto não deixa um destino ativo',()=>{
 const g=O.create('voo',()=>.7,3);
 P.input(g,231,63,'start',9);P.input(g,625,393,'start',8);
 assert.equal(g.power,8);assert.equal(g.field,9);
 P.input(g,350,165,'move',9);P.step(g,.05);
 assert.equal(g.aim[0],350);assert.equal(g.aim[1],165);
 P.input(g,0,0,'cancel',9);
 assert.equal(g.field,null);assert.equal(g.aim,null);assert.equal(g.power,8);
 P.stop(g);assert.equal(g.power,null);assert.equal(g.speed,0);
});

test('Padaria • mexer a colher adianta a animação sem pular a etapa',()=>{
 for(const id of ['rosquinhas','pao']){
   const g=O.create(id,()=>.7,4);
   assert.equal(g.steps[2],id==='pao'?'fermento':'ovo');
   g.n=g.steps.indexOf('mexer');
   O.act(g,360,407,'start');
   for(let i=0;i<=24;i++)O.act(g,360+93*Math.cos(i*.27),187+51*Math.sin(i*.27),'move');
   const progress=g.drag.stroke;
   assert.ok(progress>.5&&progress<1);assert.equal(g.steps[g.n],'mexer');
   assert.equal(O.act(g,294,230,'end'),'wait');assert.equal(g.startAt,progress);assert.ok(g.duration<1080);
   g.wait=true;O.resume(g);
   assert.equal(g.startAt,0);assert.equal(g.steps[g.n],'abrir');
 }
});

test('Garagem • uma passada entre dois eventos remove toda a lama no trajeto',()=>{
 const g=O.create('garagem',()=>.7,5);
 O.act(g,115,234,'start');O.act(g,606,234,'move');
 assert.equal(g.found.size,5);assert.equal(g.n,5);
 for(const k of [0,1,3,4,6])assert.ok(g.found.has(k));
 O.act(g,0,0,'cancel');O.act(g,311,145,'move');assert.equal(g.n,5);
 O.act(g,285,146,'start');O.act(g,489,146,'move');
 assert.equal(g.n,g.dirt.length);assert.equal(g.drag,null);
 assert.match(O.prompt(g),/roda/);
});

test('Obra • a fachada preserva cada tinta quando se troca de rolo',()=>{
 const g=O.create('tijolos',()=>.4,1);
 const tap=(x,y)=>{O.act(g,x,y,'start');O.act(g,x,y,'end')};
 const swipe=([x,y])=>{O.act(g,x-25,y,'start');O.act(g,x+25,y,'end')};
 for(const pt of g.wall){O.act(g,360,405,'start');O.act(g,...pt,'end')}
 for(let phase=1;phase<3;phase++)for(const pt of g.spots)swipe(pt);
 for(const [i,pt] of g.spots.entries()){tap(443+i%4*68,407);swipe(pt)}
 assert.ok(g.won);
 assert.deepEqual(Array.from(g.colors),[0,1,2,3,0,1,2,3]);
});
test('Um dedo • segurar até o arco, soltar, retomar e completar cada circuito sem sair na tangente',()=>{
 for(const id of ['voo','pista'])for(let level=1;level<=5;level++)for(let m=0;m<8;m++){
   const draws=[(m%4+.1)/4,m>=4?.1:.8],g=O.create(id,()=>draws.shift()??.55,level);
   const dt=m%2?1/24:.05;
   for(const [j,lane] of g.lanes.entries()){
     const press=()=>P.input(g,625,393,'start',1);
     press();P.step(g,dt);P.step(g,dt);
     P.input(g,625,393,j%2?'cancel':'end',1);
     const hold=[g.x,g.y];P.step(g,dt);assert.deepEqual([g.x,g.y],hold);
     press();
     for(let tick=0;tick<240&&g.n===j;tick++){
       P.step(g,dt);
       assert.ok(lane.some(([x,y])=>Math.hypot(g.x-x,g.y-y)<26),id+' '+level+' '+m+' '+j);
     }
     assert.equal(g.n,j+1);
     const reached=[g.x,g.y];
     for(let k=0;k<50;k++)P.step(g,dt);
     assert.deepEqual([g.x,g.y],reached);
     P.input(g,625,393,'end',1);
   }
   assert.ok(g.won);
 }
});
test('Piloto assume o controle mesmo se tocar no volante depois do acelerador',()=>{
 const g=O.create('pista',()=>.18,3);
 P.input(g,625,393,'start',1);P.step(g,.033);
 assert.equal(g.pedal,true);
 P.input(g,150,405,'start',2);
 assert.equal(g.path,null);assert.equal(g.pedal,false);
 P.input(g,625,393,'end',1);
 assert.ok(g.dx>.5);assert.equal(g.steer,2);
});

test('Controle e ateliê • a peça segue o dedo e só encaixa ao soltar sobre a área indicada',()=>{
 for(const id of ['vestir','circuito'])for(let level=1;level<=5;level++){
   const g=O.create(id,()=>.63,level),moves=id==='vestir'?[g.value]:g.order;
   for(const [j,k] of moves.entries()){
     const x=141+219*k;
     O.act(g,x,394,'start');
     assert.equal(g.selected,k);
     O.act(g,688,74,'move');
     assert.equal(O.act(g,688,74,'end'),'miss');assert.equal(g.n,j);
     O.act(g,x,394,'start');
     O.act(g,300,100,'cancel');
     assert.equal(g.selected,-1);assert.equal(g.n,j);
     O.act(g,x,394,'start');
     const dest=id==='vestir'?[360,237]:[360+422*((j+.5)/moves.length-.5),172];
     O.act(g,...dest,'move');
     assert.ok(['ok','win'].includes(O.act(g,...dest,'end')));
     assert.equal(g.n,j+1);
   }
   assert.ok(g.decorate||g.won);
 }
});
test('Toca-discos • uma volta curta na borda conta uma vez mesmo passando de π a −π',()=>{
 for(let level=1;level<=5;level++){
   const g=O.create('discos',()=>.77,level);
   const point=(a,phase)=>O.act(g,360+135*Math.cos(a),241+135*Math.sin(a),phase);
   for(let i=0;i<g.beats;i++){
     const dir=g.direction(i);
     point(Math.PI+.5*dir,'start');
     point(Math.PI,'move');
     assert.equal(point(Math.PI-.5*dir,'end'),'miss');assert.equal(g.n,i);
     point(Math.PI-.5*dir,'start');point(Math.PI,'move');
     assert.equal(point(Math.PI+.5*dir,'end'),i===g.beats-1?'win':'ok');
     assert.equal(g.n,i+1);
   }
 }
});
test('Pintura • a segunda tinta preserva os trechos da primeira e permite retoques',()=>{
 const g=O.create('parede',()=>.29,4);
 const tap=(x,y)=>{O.act(g,x,y,'start');O.act(g,x,y,'end')};
 const p=O.spots(g);
 const swipe=([x,y])=>{O.act(g,x-18,y,'start');O.act(g,x+18,y,'end')};
 // Cada fileira pede uma cor. A tinta errada não conta e a certa não é coberta depois.
 swipe(p.at(-1));assert.equal(g.patches.length,0);
 swipe(p[0]);tap(563,404);tap(563,404);swipe(p.at(-1));
 assert.equal(g.patches[0],0);assert.equal(g.patches.at(-1),2);
 assert.equal(g.strokes[0].at(-1),0);assert.equal(g.strokes.at(-1).at(-1),2);
 swipe(p[0]);assert.equal(g.patches[0],0);
});
test('Fios • arrastar da direita, cancelar, bloquear dois toques e reconhecer a cor em ambas as pontas',()=>{
 for(let level=1;level<=5;level++){
   const g=O.create('fios',()=>.79,level);
   const y=i=>236+86*(i-(g.plugs.length-1)/2);
   O.act(g,608,y(0),'start');O.act(g,111,y(1),'cancel');
   assert.equal(g.pin,-1);assert.equal(g.n,0);
   for(const [j,i] of g.slots.entries()){
     O.act(g,608,y(j),'start');
     if(j%2){
       O.act(g,608,y(j),'end');O.act(g,111,y(i),'start');O.act(g,111,y(i),'end');assert.equal(g.n,j);
       O.act(g,608,y(j),'start');
     }
     assert.equal(O.act(g,111,y(i),'end'),'ok');
     assert.ok(g.found.has(i));
   }
   O.act(g,360,332,'start');assert.equal(O.act(g,360,332,'end'),'ok');
   const row=y(g.slots.indexOf(g.bulb));
   O.act(g,608,row,'start');assert.equal(O.act(g,608,row,'end'),'win');
 }
});
test('Rosquinha • o caminho do chocolate e dos confeitos respeita a borda, o furo e o cancelamento',()=>{
 const g=O.create('rosquinhas',()=>.37,5);
 for(const k of ['fios','confeitos']){
   g.n=g.steps.indexOf(k);g.wait=false;
   O.act(g,360,407,'start');O.act(g,260,197,'move');O.act(g,475,192,'cancel');
   assert.equal(g.drawing?.[k],undefined);
   O.act(g,360,407,'start');O.act(g,258,206,'move');O.act(g,360,137,'move');O.act(g,460,206,'move');O.act(g,360,276,'move');
   assert.equal(O.act(g,478,220,'end'),'wait');
   const list=g.drawing[k];
   assert.ok(list.length>=8&&list.length<=144);
   assert.ok(list.some(([x])=>x<0)&&list.some(([x])=>x>0));
   for(const [x,y] of list)assert.ok(Math.hypot(x,y)>=60&&Math.hypot(x,y)<=127);
 }
});

test('Tocar a peça ou o alvo sem arrastar não conta como ação, nem com pequenos tremores do dedo',()=>{
 for(let level=1;level<=5;level++)for(const id of O.keys.filter(k=>!['voo','pista'].includes(k))){
   const g=O.create(id,()=>.42,level,'una');
   const pts=[[360,405],[141,394],[579,394],[115,274],[360,230],[605,278],[111,193],[608,279],
     [360,241],[147,241],[573,241],[100,391],[360,138],[360,386],[571,226],[145,394],[230,322],[357,162],[492,322],
     ...g.points||[],...g.spots||[],...g.wall||[],...g.dirt||[],...g.tyres||[]];
   if(id==='acucar'||id==='parede')pts.push(...O.spots(g));
   for(const [x,y] of pts){
     O.act(g,x,y,'start');O.act(g,x+2,y-2,'move');
     const r=O.act(g,x+1,y+1,'end');
     assert.equal(g.n,0,id+' no nível '+level+' em '+x+','+y);
     assert.equal(g.won,false,id);
     assert.notEqual(r,'wait',id);
     assert.equal(g.marked?.size||g.found?.size||0,0,id);
   }
 }
});
test('Provador • cada acessório vai da bandeja até o desenho antes de fechar o zíper',()=>{
 for(const id of ['vestir']){
   const g=O.create(id,()=>.21,5);
   g.decorate=true;
   for(const [i,k] of g.details.pattern.entries()){
     const a=[141+219*k,394],b=g.details.points[i];
     O.act(g,...a,'start');O.act(g,...a,'end');
     O.act(g,...b,'start');O.act(g,...b,'end');
     assert.equal(g.details.at,i);assert.equal(g.won,false);
     O.act(g,...a,'start');O.act(g,...b,'end');
     assert.equal(g.details.at,i+1);
   }
   assert.equal(g.won,false);assert.match(O.prompt(g),/zíper/);
   O.act(g,360,337,'start');O.act(g,360,121,'end');
   assert.equal(g.won,true);
 }
});
test('Pão • um corte por linha, sem perder os anteriores ao cancelar o toque seguinte',()=>{
 const g=O.create('pao',()=>.35,4);
 g.n=g.steps.indexOf('cortar');
 const draw=(x,mode='end')=>{O.act(g,x,139,'start');O.act(g,x,211,'move');return O.act(g,x,267,mode)};
 assert.equal(draw(414),'mark');assert.equal(g.partial.mask,2);
 assert.equal(draw(414),'mark');assert.equal(g.partial.mask,2);
 draw(306,'cancel');assert.equal(g.partial.mask,2);
 assert.equal(draw(306),'wait');assert.equal(g.partial,null);
});
test('Rosquinha • não adianta tocar nos enfeites nem servir antes de levar o doce para o prato',()=>{
 const g=O.create('rosquinhas',()=>.3,5);
 g.n=g.steps.indexOf('fruta');
 for(let j=0;j<3;j++){
   const p=[360+89*Math.sin(j*2.0944),206+64*Math.cos(j*2.0944)];
   O.act(g,...p,'start');assert.equal(O.act(g,...p,'end'),'miss');
   O.act(g,360,405,'start');assert.equal(O.act(g,...p,'end'),j===2?'wait':'mark');
 }
 g.wait=true;O.resume(g);
 O.act(g,360,405,'start');assert.equal(O.act(g,360,405,'end'),'miss');
 assert.equal(g.won,false);
 O.act(g,360,214,'start');assert.equal(O.act(g,360,405,'end'),'win');
});
test('Horta e batedeira • a cenoura precisa subir e a tigela não gira sozinha',()=>{
 const g=O.create('hortinha',()=>.46,2);g.n=3;
 O.act(g,360,185,'start');O.act(g,360,200,'end');assert.ok(!g.won);
 O.act(g,360,185,'start');O.act(g,360,106,'end');assert.ok(g.won);
 const h=O.create('batedeira',()=>.3,5);h.n=3;
 for(let i=0;i<25;i++){
   O.act(h,360,238,'start');O.act(h,360,238,'end');
   O.act(h,258,226,'start');O.act(h,441,226,'end');
 }
 assert.equal(h.angle,0);assert.equal(h.won,false);
});

test('Obra • alvos estreitos aceitam a margem e respeitam a ordem do nível cinco',()=>{
 const g=O.create('tijolos',()=>.55,5);
 const drop=(x,y)=>{O.act(g,360,405,'start');return O.act(g,x,y,'end')};
 assert.equal(drop(...g.wall[1]),'miss');
 assert.equal(g.n,0);
 for(let i=0;i<5;i++)assert.equal(drop(...g.wall[i]),'ok');
 const [x,y]=g.wall[5];
 assert.equal(drop(x-38,y+42),'ok');
 assert.equal(g.n,6);assert.ok(g.marked.has(5));
 assert.equal(drop(...g.wall[5]),'miss');
 assert.equal(g.n,6);
});

test('Tinta • arrastar do pote até a parede pinta com a cor escolhida no mesmo gesto',()=>{
 for(const id of ['tijolos','parede']){
   const g=O.create(id,()=>.4,2);
   if(g.wall)g.phase=3;
   const x=g.wall?443:563;
   assert.equal(O.act(g,x,407,'start'),'pick');
   const paint=g.value;
   const alvo=g.wall?0:O.spots(g).length/2,[u,v]=g.wall?g.spots[0]:O.spots(g)[alvo];
   O.act(g,u,v,'move');O.act(g,u,v,'end');
   assert.equal((g.wall?g.colors:g.patches)[alvo],paint);
   assert.ok(!g.won);
 }
});
test('Horta • as joaninhas vão para a folha verde e só as folhas secas viram adubo',()=>{
 const g=O.create('hortinha',()=>.15,5);g.n=3;
 const drop=(a,b)=>{O.act(g,...a,'start');return O.act(g,...b,'end')};
 assert.match(O.prompt(g),/joaninhas/);
 assert.equal(drop([360,185],[360,101]),'miss');
 assert.equal(drop(g.bugs[0],g.compost),'miss');assert.equal(g.bugs.length,2);
 for(const pt of [...g.bugs])assert.equal(drop(pt,g.refuge),'ok');
 assert.match(O.prompt(g),/adubo/);
 assert.equal(drop(g.leaves[0],g.refuge),'miss');assert.equal(g.leaves.length,2);
 O.act(g,...g.leaves[0],'start');O.act(g,0,0,'cancel');
 O.act(g,...g.compost,'end');assert.equal(g.leaves.length,2);
 for(const pt of [...g.leaves])assert.equal(drop(pt,g.compost),'ok');
 assert.match(O.prompt(g),/cenoura/);assert.equal(drop([360,185],[360,101]),'win');
});

test('Entregas • só depois de levar as caixas o carimbo, a carta e o selo viram alvos',()=>{
 for(let level=1;level<=5;level++)for(const [from,to] of [
   [[567,340],[567,340]],[[569,445],[570,444]],[[360,378],[360,378]],
   [[401,380],[401,380]],[[220,361],[222,368]],
   [[567,340],[391,376]],[[585,379],[233,337]]
 ]){
   const g=O.create('entregas',()=>.31,level);
   const move=(a,b=a)=>{O.act(g,...a,'start');O.act(g,...b,'move');return O.act(g,...b,'end')};
   assert.equal(move([567,340]),undefined);assert.equal(g.n,0);
   for(const k of g.sequence)assert.equal(move([360,386],[134+226*g.houses.indexOf(k),201]),'ok');
   assert.match(O.prompt(g),/^Carimbe a carta.*carimbo/);
   assert.equal(g.n,g.count);assert.equal(g.won,false);
   assert.equal(move([132,182],[391,376]),'miss');
   assert.equal(move([567,340],[698,210]),'miss');
   O.act(g,567,340,'start');O.act(g,390,375,'move');O.act(g,0,0,'cancel');
   assert.equal(O.act(g,390,375,'end'),undefined);
   assert.equal(g.n,g.count);assert.equal(g.won,false);assert.equal(g.drag,null);
   assert.equal(move(from,to),'win');assert.equal(g.n,g.count+1);
   assert.equal(move([401,380]),undefined);assert.equal(g.won,true);
   assert.equal(O.step(g,.45),undefined);
 }
});

test('Pulseira • depois da última peça, o coração e o botão de fechar funcionam uma vez',()=>{
 for(let level=1;level<=5;level++)for(const end of [[360,127],[360,392]]){
   const g=O.create('pulseira',()=>.62,level);
   const move=(a,b=a)=>{O.act(g,...a,'start');return O.act(g,...b,'end')};
   for(let i=g.start;i<10;i++){
     const a=(i-4.5)*.279;
     assert.equal(move([145+215*g.sequence[i],394],[360+277*Math.sin(a),48+205*Math.cos(a)]),'ok');
   }
   assert.match(O.prompt(g),/^Toque no coração para fechar/);
   assert.equal(move([145,394]),'miss');assert.equal(g.won,false);
   assert.equal(move([55,75],end),'miss');
   O.act(g,...end,'start');O.act(g,0,0,'cancel');assert.equal(O.act(g,...end,'end'),undefined);
   assert.equal(g.won,false);assert.equal(move(end),'win');assert.equal(move(end),undefined);
 }
});

function montarOficina(id,level){
 const g=O.create(id,()=>.36,level),supply=i=>[141+219*i,394];
 const tap=(a,b=a,end='end')=>{
   O.act(g,...a,'start');O.act(g,...b,'move');return O.act(g,...b,end);
 };
 if(id==='vestir'){
   tap(supply(g.value),[360,237]);
   for(const [i,k] of g.details.pattern.entries())tap(supply(k),g.details.points[i]);
 }else if(id!=='batedeira'){
   while(!g.decorate)tap(...O.gesto(g));
 }else{
   for(let a=0;a<3;a++){
     const k=id==='camadas'?2-a:a;
     tap(supply(g.order.indexOf(k)),id==='perfumaria'?[141+219*k,188]:id==='encaixe'?[[196,202],[357,245],[518,202]][k]:[360,190]);
   }
 }
 assert.equal(g.won,false);
 return {g,tap};
}
test('Provador e casinha • soltar cedo, inverter ou cancelar o gesto não puxa o zíper nem as cordinhas',()=>{
 for(let level=2;level<=5;level++)for(const id of ['vestir','encaixe']){
   const {g,tap}=montarOficina(id,level);
   const points=g.final45.points;
   assert.equal(points.length,id==='encaixe'&&level>3?2:1);
   const dy=id==='vestir'?-212:150;
   for(const [x,y] of points.slice().reverse()){
     const n=g.final45.at;
     for(const d of [0,dy*.28,-dy*.7])assert.equal(tap([x,y],[x,y+d]),'miss');
     tap([x,y],[x,y+dy],'cancel');
     assert.equal(g.drag,null);assert.equal(g.final45.at,n);
     assert.equal(tap([x,y],[x,y+dy]),n+1===points.length?'win':'ok');
     assert.equal(tap([x,y],[x,y+dy]),g.won?undefined:'miss');
   }
   assert.ok(g.won);
 }
});
test('Bolo e perfume • velinhas em qualquer ordem, jatos na sequência do pedido, vitória só uma vez',()=>{
 for(let level=2;level<=5;level++)for(const id of ['camadas','perfumaria']){
   const {g,tap}=montarOficina(id,level);
   const pts=g.final45.points.slice();
   if(id==='camadas')pts.reverse();
   assert.equal(pts.length,id==='camadas'?level:level-1);
   for(const [i,p] of pts.entries()){
     assert.equal(tap([122,383],p),'miss');
     tap(p,p,'cancel');assert.equal(g.final45.at,i);
     if(id==='perfumaria')assert.equal(tap([p[0]===146?360:146,170]),'miss');
     assert.equal(tap(p),i<pts.length-1?'ok':'win');
     assert.equal(tap(p),g.won?undefined:'miss');
   }
   assert.ok(g.won);
 }
});
test('Disco e batedeira • atravessar o centro ou tremer a mão não completa uma volta',()=>{
 const d=O.create('discos',()=>.31,1);
 O.act(d,220,241,'start');assert.equal(O.act(d,500,241,'end'),'miss');assert.equal(d.n,0);
 const {g}=montarOficina('batedeira',5);
 const point=a=>[352+81*Math.cos(a),226+81*Math.sin(a)];
 O.act(g,...point(0),'start');
 for(let i=0;i<240;i++)O.act(g,...point(.06*(i%2)),'move');
 assert.equal(O.act(g,...point(0),'end'),'miss');assert.equal(g.angle,0);
 for(let i=0;i<5&&!g.won;i++){
   O.act(g,...point(0),'start');
   for(let j=1;j<=14;j++)O.act(g,...point(-.2*j),'move');
   O.act(g,...point(-2.8),'end');
 }
 assert.ok(g.won);
});

test('Açúcar • os quatro moldes têm desenhos diferentes e uma passada reta não cobre o bolo',()=>{
 const desenhos=new Set();
 for(let level=2;level<=5;level++){
   const g=O.create('acucar',()=>.38,level),pts=O.spots(g);
   desenhos.add(JSON.stringify(pts));
   O.act(g,144,227,'start');O.act(g,560,227,'end');
   assert.ok(!g.won&&g.marked.size<pts.length);
   for(const [x,y] of pts){
     O.act(g,x-26,y,'start');O.act(g,x+26,y,'end');
   }
   assert.equal(g.won,true);
 }
 assert.equal(desenhos.size,4);
});
