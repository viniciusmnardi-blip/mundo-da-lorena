const test=require('node:test'),assert=require('node:assert/strict');
const M=require('../js/planta51'),Paisagem=require('../js/paisagem');
const {test:t,game,S}=require('./apoio51')();
const {G,BLOCK}=game,{TREES,SIGNS,FORAGE,GBOX_SPOTS}=t.rotas43;
const k=(x,y)=>x+','+y,rua=(x,y)=>'psb'.includes(G[y][x]);
// Quem anda pela vila sem enfeites nem caixas da criança.
const alcance=(()=>{
 const seen=new Set([k(42,13)]),fila=[[42,13]];
 for(const [x,y] of fila)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const u=x+a,v=y+b;
   if(!seen.has(k(u,v))&&!BLOCK.has(k(u,v))&&G[v]?.[u]&&G[v][u]!=='w'){seen.add(k(u,v));fila.push([u,v])}
 }
 return seen;
})();

test('Planta • castelo, alameda, fonte, píer e lago dividem o mesmo eixo',()=>{
 assert.equal(M.portas.castelo[0],M.EIXO);
 for(const p of [M.lago,M.passeio,M.largo])assert.equal(p.x,M.EIXO+.5);
 assert.equal(M.pier[0]+M.pier[4]/2,M.MEIO);
 const [a,,b]=M.ruas.find(r=>r[2]-r[0]===5&&r[1]<20);assert.equal((a+b)/2,M.MEIO);
 assert.equal((M.praca[0]+M.praca[2])/2,M.MEIO);
 // O castelo fica no alto e o lago no meio do mapa.
 assert.ok(M.portas.castelo[1]<M.H*.2);
 assert.ok(Math.abs(M.lago.y-M.H/2)<3&&Math.abs(M.lago.x-M.W/2)<1);
 for(const id of ['floricultura','estufa','pomar'])
   assert.ok(['boutique','moveis','doceria'].some(b=>M.portas[b][0]===M.par(M.portas[id][0])),id+' tem par do outro lado');
});
test('Planta • toda porta, destino, morador, visita e coleta é alcançado a pé pelo castelo',()=>{
 for(const b of t.BUILD){
   assert.ok(alcance.has(k(...b.door)),b.id);
   assert.ok(rua(...b.door)||rua(b.door[0],b.door[1]+1),b.id+' abre para uma rua');
 }
 assert.equal(t.REGIONS.length,15);
 for(const {n,go,r} of t.REGIONS){
   assert.ok(alcance.has(k(...go)),n);
   assert.ok(go[0]>=r[0]&&go[0]<=r[2]&&go[1]>=r[1]&&go[1]<=r[3]+1,n+' chega dentro da própria região');
 }
 for(const [id,p] of [...Object.entries(M.pessoas),...Object.entries(M.visitas)])assert.ok(alcance.has(k(...p)),id);
 for(const f of FORAGE)assert.ok(alcance.has(k(f.x,f.y))&&!rua(f.x,f.y),f.id);
 for(const p of GBOX_SPOTS)assert.ok(alcance.has(k(...p))&&G[p[1]][p[0]]==='g');
 for(const [cor,,x,y,u,v] of M.borboletas)assert.ok(alcance.has(k(x,y))&&alcance.has(k(u,v)),cor);
 for(const v of M.encontros)assert.ok(alcance.has(k(v[4],v[5])),v.join());
 for(const way of Object.values(M.caes))for(const [x,y] of way)assert.ok(alcance.has(k(x,y)));
 for(const p of t.Vale.spots)assert.ok(alcance.has(k(p.x,p.face)),p.key);
});
test('Planta • nenhuma árvore, placa, banco ou canteiro nasce em cima de rua nem tapa uma porta',()=>{
 for(const a of TREES)if(a.x>0)assert.ok(!rua(a.x,a.y),'árvore '+k(a.x,a.y));
 for(const [x,y,n] of SIGNS)assert.ok(!rua(x,y),n);
 for(const [x,y,id] of [...M.canteiros,...M.enfeites])assert.equal(G[y][x],'g',id+' '+k(x,y));
 for(const a of [...M.canteiros,...M.enfeites,...M.arvores])assert.ok(BLOCK.has(k(a[0],a[1])),'perdido '+a);
 for(const tr of TREES)for(const {id,door:[a,b]} of t.BUILD){
   // Só a moldura, plantada de propósito na borda, fica de fora desta conta.
   if(tr.y>M.H-4||tr.x>M.W-3||t.Bairro.homes.some(h=>h.id===id))continue;
   const v=t.Vista.point((a-tr.x)*16,(b-tr.y-.8)*16);
   assert.ok(!(Math.abs(v.x)<25&&v.y<4&&v.y>-62),k(tr.x,tr.y)+' tapa '+id);
 }
 // Poste e vaso podem ficar na calçada larga, nunca no eixo de uma porta nem no meio da rua de terra.
 for(const [x,y] of [...M.lampioes,...M.vasos]){
   assert.notEqual(G[y][x],'p',k(x,y));
   assert.ok(!t.BUILD.some(b=>b.door[0]===x&&Math.abs(b.door[1]-y)<3),k(x,y));
 }
});
test('Planta • cada ponta de rua encosta em outra rua, porta, ponte ou lugar útil',()=>{
 const uteis=[...Object.values(M.portas),...Object.values(M.casas).map(x=>[x,M.casaY]),...t.Vale.spots.map(p=>[p.x,p.y]),
   [5,49],[12,39],...M.canteiros.filter(c=>c[2]==='banco'||c[2]==='roseira'),...M.enfeites,[72.6,46.3],[58.8,44.2],[65.8,44.1],[M.porteira.x,24],[4,20],[3,22]];
 const outras=(i,x,y)=>t.Estrada41.lanes.has(k(Math.floor(x)-1,Math.floor(y)))||M.ruas.some((r,j)=>j!==i&&x>r[0]-.3&&x<r[2]+.3&&y>r[1]-.3&&y<r[3]+.3)||
   M.noPasseio(x,y)<.4||M.noLargo(x,y)<.4||[...M.rotatorias,M.palco].some(([a,b,r])=>Math.hypot(x-a,y-b)<r+.3)||M.naPonte(x,y)||
   M.curvas.some(([,p],j)=>j+1000!==i&&p.some(([a,b])=>Math.hypot(x-a,y-b)<1.6));
 const boa=(i,x,y)=>outras(i,x,y)||uteis.some(([a,b])=>Math.hypot(a+.5-x,b+.5-y)<2.3);
 for(const [i,[a,b,c,d]] of M.ruas.entries()){
   const deitada=c-a>d-b;
   // Basta um trecho da ponta encostar: numa esquina a rua larga vira na metade.
   for(const lado of [0,1]){
     const pontos=[.1,.3,.5,.7,.9].map(q=>deitada?[lado?c:a,b+(d-b)*q]:[a+(c-a)*q,lado?d:b]);
     assert.ok(pontos.some(p=>boa(i,...p)),'toco em '+pontos[2]+' da rua '+M.ruas[i]);
   }
 }
 for(const [i,[,p]] of M.curvas.entries())for(const q of [p[0],p.at(-1)])assert.ok(boa(i+1000,...q),'toco da trilha em '+q);
 // Ruas em pé ou deitadas nunca correm coladas uma na outra.
 for(const [i,p] of M.ruas.entries())for(const [j,q] of M.ruas.entries()){
   if(j<=i||p[5]!==q[5]||p[4]===.5||q[4]===.5)continue;
   const dp=p[2]-p[0]>p[3]-p[1],dq=q[2]-q[0]>q[3]-q[1];if(dp!==dq)continue;
   const [e,f]=dp?[1,0]:[0,1],juntas=Math.min(p[f+2],q[f+2])-Math.max(p[f],q[f]),vao=Math.max(p[e],q[e])-Math.min(p[e+2],q[e+2]);
   assert.ok(!(juntas>2.5&&vao>0&&vao<.9),'faixas coladas '+p+' / '+q);
 }
});
test('Planta • há ponte onde uma rua cruza o rio, e as duas margens se ligam por ela',()=>{
 let cruzamentos=0;
 for(let y=40;y<83;y++)for(let x=44;x<57;x++){
   if(Paisagem.water(x+.5,y+.5)>=0||Paisagem.lake(x+.5,y+.5)<0)continue;
   if(M.ruas.some(r=>x+.5>r[0]&&x+.5<r[2]&&y+.5>r[1]&&y+.5<r[3])||M.noPasseio(x+.5,y+.5)<-.1){cruzamentos++;assert.equal(G[y][x],'b',k(x,y))}
 }
 assert.ok(cruzamentos>14);
 for(const [x,y,n] of M.pontes.slice(1))for(const v of [y,y+1])for(let u=x-1;u<=x+n;u++)assert.ok(alcance.has(k(u,v)),k(u,v));
 const po=M.ponteOval;for(const s of [-2.3,0,2.3])assert.ok(alcance.has(k(Math.floor(po.x+s*Math.cos(po.a)),Math.floor(po.y+s*Math.sin(po.a)))));
 // O píer entra na água, e só o lago aceita a boia. No rio, pesca.
 for(let y=33;y<38;y++)assert.equal(G[y][42],'b');
 assert.ok(t.swimmable(42,40)&&!t.swimmable(52,65)&&t.fishingZone(52,65));
 assert.equal(t.targetAt(52.5*16,65.5*16,52,65,false)?.lbl,'PESCAR');
});
test('Planta • a caminhonete sai de baixo da horta, não pisa nela e nunca passa pela vila',()=>{
 for(let i=0;i<730;i++){
   const p=t.Estrada41.frame(i/10);if(!p||p.y<2)continue;
   const x=Math.floor(p.x),y=Math.floor(p.y);
   assert.ok(p.x<12&&p.y<32,k(x,y));assert.notEqual(G[y][x],'f');
 }
});
test('Partida antiga • enfeites andam com o bairro, o que não cabe volta para a mochila e nada some',()=>{
 const it=(id,gx,gy)=>({id,gx,gy});
 const s={garden:[it('flores',22,20),it('flores',47,20),it('arvore',8,60),it('banco',30,33),it('flores',28,17)],
   boxes:[{id:'canteiro',scope:'jardim',gx:26,gy:19},{id:'bolo',scope:'casa',gx:3,gy:15}],inv:{flores:2},field:{'6,19':{c:'milho',st:2,w:true,t:5}},vale:{ready:{'fruta@6,55':99}}};
 const antes={},conta=(o,l)=>{for(const g of l)o[g.id]=(o[g.id]||0)+1;return o};
 conta(antes,s.garden);antes.flores+=2;
 const agua=(x,y)=>x>30&&x<54&&y>32&&y<48,horta=JSON.stringify(s.field),vale=JSON.stringify(s.vale);
 assert.equal(M.migrar(s,(g,x,y)=>!agua(x,y)&&!s.garden.some(o=>o.gx===x&&o.gy===y)),true);
 const depois=conta({...s.inv},s.garden);
 assert.deepEqual(depois,antes);
 assert.ok(s.garden.some(g=>g.id==='flores'&&g.gx===36&&g.gy===20),'o jardim do castelo andou 14');
 assert.ok(s.garden.some(g=>g.id==='flores'&&g.gx===59),'as lojas andaram 12');
 assert.ok(s.garden.some(g=>g.id==='arvore'&&g.gx===8&&g.gy===60),'o vale não mudou');
 assert.equal(s.boxes[0].gx,null);assert.equal(s.boxes[1].gx,3);
 assert.equal(JSON.stringify(s.field),horta);assert.equal(JSON.stringify(s.vale),vale);
 const foto=JSON.stringify(s);assert.equal(M.migrar(s,()=>true),false);assert.equal(JSON.stringify(s),foto);
});
test('Partida antiga • a marca começa falsa, é gravada e passa pela cópia de segurança',()=>{
 assert.equal(t.defaultState().planta51,false);assert.equal(S.planta51,true);
 const regras={items:t.ITEMS,goods:t.GOODS||{},crops:{morango:1},sweets:{},rooms:[],looks:{lorena:{}},colors:{},w:M.W,h:M.H};
 const base={planta26:true,planta50:true,stars:1,fish:0,char:'lorena',lastEgg:0,seed:'morango',houseColor:null,visitedCastle:true,tidy:false,tut:2,looks:{lorena:{skin:0}},owned:{},inv:{},bag:{},done:{},levels:{},treeT:{},forage:{},eggs:[],field:{},rooms:{},castleItems:[],garden:[{id:'canteiro',gx:26,gy:19}],boxes:[]};
 const abrir=o=>t.Progresso.unpack(t.Progresso.pack({...base,...o}),{...base},regras).state;
 assert.equal(abrir({}).planta51,false);assert.equal(abrir({planta51:true}).planta51,true);assert.equal(abrir({planta51:'sim'}).planta51,false);
 assert.equal(abrir({}).garden.length,1);
});
