// Consertos 5.2 dos jogos de oficina: a criança faz o gesto, o jogo responde na hora,
// o erro mostra o certo e cada nível traz uma dificuldade que se vê.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const ler=f=>fs.readFileSync('js/'+f+'.js','utf8');
const mods=['guia47','pilotos','bancada','padaria','cuidados','gente52','obra','bosque44','missoes','oficinas29'];
const {O,Padaria,Missoes}=vm.runInNewContext(mods.map(ler).join('\n')+';({O:Oficinas29,Padaria,Missoes})',{Familia:{dogs:['una','joe','kurt']}});
const nosso=O.keys.filter(id=>!['voo','pista'].includes(id));
const fazer=(g,p)=>{
 let r=O.act(g,...p[0],'start');
 for(const [i,b] of p.slice(1).entries()){
   const a=p[i];
   for(let k=1;k<=8;k++)r=O.act(g,a[0]+(b[0]-a[0])*k/8,a[1]+(b[1]-a[1])*k/8,'move')??r;
 }
 if(p.segurar)for(let i=0;i<8;i++)r=O.step(g,.09)??r;
 r=O.act(g,...p.at(-1),'end')??r;
 if(g.wait||r==='wait'){g.wait=true;O.resume(g)}
 return r;
};
const jogar=(g,limite=90)=>{let n=0;while(!g.won&&n<limite){const p=O.gesto(g);assert.ok(p?.length,g.id+' sem gesto: '+O.prompt(g));assert.notEqual(fazer(g,p),'miss',g.id+' '+g.level+' '+O.prompt(g));n++}return n};

test('Jogos B • a mãozinha ensina um caminho que vence todos os níveis',()=>{
 for(const id of nosso)for(let level=1;level<=5;level++)for(const v of [.05,.42,.88]){
   const g=O.create(id,()=>v,level);jogar(g);
   assert.equal(g.won,true,id+' '+level);
 }
});
test('Disco • a batida vale assim que o giro completa, com o dedo ainda no disco',()=>{
 for(let level=1;level<=5;level++){
   const g=O.create('discos',()=>.6,level),raio=128;
   const em=a=>[360+raio*Math.cos(a),241+raio*Math.sin(a)];
   let a=-Math.PI/2;O.act(g,...em(a),'start');
   for(let n=0;n<g.beats;n++){
     const d=g.direction(n);let i=0;
     while(g.n===n&&i++<60)O.act(g,...em(a+=d*.1),'move');
     assert.equal(g.n,n+1,'nível '+level+' batida '+n);
     // Continuar no embalo não conta uma batida de presente.
     if(!g.won){O.act(g,...em(a+=d*.1),'move');assert.equal(g.n,n+1)}
   }
   assert.equal(g.won,true);
 }
 const g=O.create('discos',()=>.6,1),d=g.direction(0);
 O.act(g,360,113,'start');
 for(let i=1;i<9;i++)O.act(g,360+128*Math.sin(-d*i*.15),241-128*Math.cos(-d*i*.15),'move');
 assert.equal(O.act(g,360-d*120,200,'end'),'miss');assert.equal(g.n,0);
});
test('Porta e janelas • nos últimos níveis cada abertura aceita só a sua forma',()=>{
 for(const level of [4,5]){
   const g=O.create('encaixe',()=>.3,level),usados=[];
   for(let i=0;i<4;i++){const p=O.gesto(g);assert.equal(fazer(g,p),'ok');usados.push(p.at(-1).join())}
   assert.equal(new Set(usados).size,4);
 }
 // A janela em arco não entra na abertura reta.
 const g=O.create('encaixe',()=>.3,5);let ps=[];
 for(let i=0;i<4;i++){ps.push(O.gesto(g));fazer(g,ps[i])}
 const arco=ps.find(p=>p.at(-1)[0]===518),h=O.create('encaixe',()=>.3,5);
 assert.equal(fazer(h,[arco[0],[196,202]]),'miss');assert.equal(h.n,0);
 assert.equal(fazer(h,arco),'ok');
});
test('Pintor • o desenho da parede cresce: uma cor, faixas e retalhos',()=>{
 const trocas=level=>{const g=O.create('parede',()=>.1,level);let n=0;while(!g.won){const p=O.gesto(g);if(p.length===1)n++;fazer(g,p);assert.ok(n<20)}return new Set(g.patches).size};
 assert.equal(trocas(1),1);assert.equal(trocas(2),2);for(const l of [3,4,5])assert.equal(trocas(l),3);
 // No nível 5 a mesma fileira pede mais de uma cor.
 const g=O.create('parede',()=>.1,5);while(!g.won)fazer(g,O.gesto(g));
 assert.equal(new Set(g.patches.slice(0,6)).size,3);
});
test('Carros da Debs • a lama sai esfregando e a roda vai no eixo de miolo igual',()=>{
 const g=O.create('garagem',()=>.4,1),[x,y]=g.dirt[0];
 // Uma encostadinha amolece, mas não limpa.
 O.act(g,x-14,y,'start');O.act(g,x+12,y,'move');O.act(g,x+12,y,'end');
 assert.equal(g.n,0);assert.ok(g.suja[0]>0);
 assert.equal(fazer(g,[[x-30,y],[x+30,y]]),'ok');assert.equal(g.n,1);
 for(const level of [3,4,5]){
   const g=O.create('garagem',()=>.4,level);
   while(g.n<g.dirt.length)fazer(g,O.gesto(g));
   const certo=O.gesto(g),errado=g.tyres.find(p=>p.join()!==certo[1].join());
   assert.equal(fazer(g,[[355,408],errado]),'miss');assert.equal(g.n,g.dirt.length);
   assert.equal(fazer(g,certo),'ok');jogar(g);assert.ok(g.won);
 }
 assert.equal(O.create('garagem',()=>.4,1).miolos,undefined);
});
test('Obra • a parede alta já começa com a primeira fileira e cansa menos',()=>{
 for(const level of [4,5]){
   const g=O.create('tijolos',()=>.4,level);
   assert.equal(g.n,g.cols);assert.equal(g.marked.size,g.cols);
   assert.ok(g.wall.length-g.n<=17);assert.ok(g.bands[g.n]===1);
 }
 assert.equal(O.create('tijolos',()=>.4,3).n,0);
});
test('Dicas • curtas, sem palavra que não cabe na lateral, e com gravação',()=>{
 const L=vm.runInNewContext(ler('falas')+ler('locucao')+';Locucao39',{});
 for(const id of nosso)for(let level=1;level<=5;level++){
   const g=O.create(id,()=>.42,level);let n=0;
   while(!g.won&&n++<90){
     const t=O.prompt(g);
     assert.ok(t.length<=62,id+': '+t);
     assert.ok(t.split(/\s+/).every(p=>p.length<=12),id+': '+t);
     fazer(g,O.gesto(g));
   }
 }
 for(const t of ['Alise o reboco da parede.','Carimbe a carta! Toque no carimbo.','Espere brotar. Toque na terra!','Arraste uma roda até o desenho igual.'])
   assert.ok(L.key(t),t);
});
test('Padaria • só o que se carrega volta para a bandeja quando cai fora do lugar',()=>{
 const g=Padaria.create('rosquinhas',()=>.4,5),leva={};
 g.steps.forEach((k,i)=>{g.n=i;leva[k]=Padaria.leva(g)});
 for(const k of ['farinha','furar','fruta','enfeites','servir'])assert.equal(leva[k],true,k);
 for(const k of ['mexer','abrir','assar','calda','confeitos'])assert.equal(leva[k],false,k);
});
test('Entregas • do nível 3 em diante a caixa vem sem cor e vale o desenho',()=>{
 for(let level=1;level<=5;level++)assert.equal(!!O.create('entregas',()=>.4,level).cinza,level>=3);
});
test('Motor • lanterna montada uma vez só, terra que aceita toque e dedo esquecido que não trava',()=>{
 const s=ler('oficinas29');
 assert.match(s,/id==='luz'&&turn\.round>0\)g\.n=2/);
 assert.match(s,/g\.rega=\(g\.rega\|\|0\)\+420/);
 assert.ok(!/isPrimary/.test(s));
 // A mão que ensina é uma só: nenhum jogo desenha outra por baixo dela.
 for(const f of ['padaria','bosque44'])assert.ok(!/function finger/.test(ler(f)),f);
});
test('Controle do Papai • a bandeja ganha formas novas nos níveis 4 e 5',()=>{
 for(let level=1;level<=5;level++){
   const g=O.create('circuito',()=>.42,level),tipos=new Set(g.order).size;
   assert.equal(g.order.length,2+level);assert.equal(tipos,Math.max(3,level>3?level:3));jogar(g);assert.ok(g.won);
 }
});
test('Batedeira • nos níveis altos há brinquedos na bandeja e eles não entram na massa',()=>{
 for(let level=1;level<=5;level++){
   const g=O.create('batedeira',()=>.42,level);
   assert.equal(g.order.length,[3,3,4,4,5][level-1]);
   const k=g.order.length,x=i=>360+(i-(k-1)/2)*(k<4?219:654/k);
   for(const b of [3,4])if(g.order.includes(b))assert.equal(fazer(g,[[x(g.order.indexOf(b)),394],[360,190]]),'miss');
   assert.equal(g.n,0);jogar(g);assert.ok(g.won);
 }
});
test('Personagens • quem convida está na cena do próprio jogo e a capa também o mostra',()=>{
 const F=vm.runInNewContext(ler('planta51')+'\n'+ler('familia')+';Familia',{Volume:{},Objetos:{},Vista:{},console,module:undefined});
 const vistos={};
 const ctx=new Proxy({canvas:{width:720,height:480}},{get:(o,k)=>k in o?o[k]:k==='getTransform'?()=>({a:1}):String(k).startsWith('create')?()=>({addColorStop(){}}):()=>{},set:(o,k,v)=>{o[k]=v;return true}});
 const im={w:15,h:25,ox:7,oy:24,width:90,height:150};
 const cena=vm.runInNewContext(mods.map(ler).join('\n')+';({O:Oficinas29,G:Gente52})',{Familia:Object.assign(Object.create(F),{prop:()=>im}),
   Bonecos:{person:id=>{vistos.agora.add(id);return im},pet:id=>{vistos.agora.add(id);return im}},Objetos:{fit(){},model:()=>im,plant:()=>im},
   Volume:{get:()=>im,put(){},shadow(){},shade:x=>x},document:{createElement:()=>({getContext:()=>ctx})}});
 for(const id of nosso){
   const dono=Object.values(F.profiles).find(p=>p.games.includes(id));
   if(!dono)continue; // No banho quem aparece é o próprio cãozinho.
   for(const capa of [false,true]){
     vistos.agora=new Set();const g=cena.O.create(id,()=>.4,1);g.clock=0;
     if(id==='luz')g.n=2;
     cena.O.draw(ctx,g,capa);assert.ok(vistos.agora.has(dono.id),id+' sem '+dono.name+(capa?' na capa':''));
   }
   // O modelo do cenário borrado fica sem ninguém, para não repetir a pessoa.
   if(!['encaixe','discos'].includes(id)){vistos.agora=new Set();const g=cena.O.create(id,()=>.4,1);g.clock=0;g.vazio=true;if(id==='luz')g.n=2;cena.O.draw(ctx,g);assert.ok(!vistos.agora.has(dono.id),id)}
 }
});
test('Personagens • reagem ao acerto, ao erro e à vitória com o relógio do tabuleiro',()=>{
 const G=vm.runInNewContext(ler('gente52')+';Gente52',{}),g={clock:5};
 assert.equal(G.humor(g).bom,undefined);
 G.sentir(g,false);assert.equal(G.humor(g).bom,false);g.clock=6;assert.equal(G.humor(g).bom,undefined);
 G.sentir(g,true);g.clock=6.4;assert.equal(G.humor(g).bom,true);
 g.clock=60;g.won=true;assert.equal(G.humor(g).bom,true);
});
test('Temas • sem brinquedo na padaria nem bola na bancada da lanterna',()=>{
 assert.ok(!/ursinho/.test(ler('oficinas29')));assert.ok(!/model\('bola'\)/.test(ler('bosque44')));
 assert.match(O.catalog.circuito[1],/Papai Vini.*robô/);
});
