const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const raiz=path.join(__dirname,'..'),ler=n=>fs.readFileSync(path.join(raiz,n),'utf8');
const Polir51=require('../js/polir51.js');

test('Bolsa • um arquivo leve em todos os lugares, sem o desenho antigo do atlas',()=>{
 assert.ok(fs.statSync(path.join(raiz,'assets/ui/bolsa.webp')).size<16000);
 const html=ler('index.html');
 assert.ok(!html.includes('icon18" style="background-position:0% 0%"'));
 assert.equal((html.match(/icon18 bolsa51/g)||[]).length,4);
 assert.match(ler('js/polir51.css'),/\.icon18\.bolsa51\{background:url\(\.\.\/assets\/ui\/bolsa\.webp/);
 assert.ok(html.indexOf('js/polir51.css')>html.indexOf('js/interface50.css'));
});
test('Tiras • cada jogo tem capa e cinco níveis em arquivos próprios, e as folhas grandes saíram',()=>{
 const capas=fs.readdirSync(path.join(raiz,'assets/ui/jogos')).sort(),niveis=fs.readdirSync(path.join(raiz,'assets/ui/niveis')).sort();
 assert.equal(capas.length,75);assert.deepEqual(capas,niveis);
 for(const n of ['niveis.webp','catalogo.webp'])assert.ok(!fs.existsSync(path.join(raiz,'assets/ui',n)));
 // O VP8 guarda largura e altura no cabeçalho: 5 miniaturas de 180x120 lado a lado.
 const b=fs.readFileSync(path.join(raiz,'assets/ui/niveis/torre.webp'));
 assert.equal(b.readUInt16LE(26)&0x3fff,900);assert.equal(b.readUInt16LE(28)&0x3fff,120);
 assert.ok(Polir51.nivel('torre',4).includes("niveis/torre.webp');background-position:100% 0"));
 assert.ok(Polir51.capa('pao').includes("jogos/pao.webp"));
 assert.ok(!/niveis\.webp|catalogo\.webp/.test(ler('js/jogo.css')));
});
test('Horta • o canteiro tocado na diagonal continua sendo o assunto, até andar ou passar o tempo',()=>{
 const c=Polir51.canteiro();
 assert.equal(c.atual(0,8.5,18.5),null);
 c.tocar(9,19,10,8.5,18.5);
 assert.deepEqual(c.atual(12,8.5,18.5),[9,19]);
 assert.deepEqual(c.atual(18,8.7,18.6),[9,19]);
 assert.equal(c.atual(12,9.2,18.5),null,'andou');
 assert.equal(c.atual(12,8.5,18.5),null,'não volta sozinho');
 c.tocar(9,19,10,8.5,18.5);assert.equal(c.atual(19.5,8.5,18.5),null,'passou o tempo');
 c.tocar(12,19,10,8.5,18.5);assert.equal(c.atual(10,8.5,18.5),null,'longe demais');
});
test('Cama • descansa das 7h às 18h e dorme sozinha no resto',()=>{
 for(const h of [7,7.5,12,17.99])assert.ok(Polir51.descansa(h),h);
 for(const h of [0,6.99,18,20,23.5])assert.ok(!Polir51.descansa(h),h);
});

function vila(rota){
 const code=['planta51','familia','vida36','bairro','passeios','polir51'].map(id=>ler('js/'+id+'.js')).join('\n');
 const {Familia,Vida36,Bairro,Passeios,Polir51:P51}=vm.runInNewContext(code+';({Familia,Vida36,Bairro,Passeios,Polir51})',{Vista:{angle:.47},window:{},document:{},performance});
 const S={light:'auto',day34:1200},G=Array.from({length:85},()=>Array(84).fill('p')),muro=new Set();
 const NPCS=Familia.residents.map(n=>({...n,fx:n.hx+.5,fy:n.hy+.5})),portas={autos:[61,39],boutique:[54,11]};
 const agenda=Bairro.schedule(G,muro,NPCS,Passeios.create(),portas,S),vida=Vida36.create(G,muro,NPCS,S,agenda);
 const v={S,ro:NPCS.find(n=>n.id==='ro'),cena:false,agenda};
 v.m=P51.mamae({S,NPCS,agenda,vida,rota:(a,b)=>Bairro.route(G,muro,a,b),porta:()=>portas.boutique,naBoutique:()=>v.cena});
 v.passo=(clima={event:'sol',mix:0},dt=.1)=>{S.day34+=dt;agenda.sync(S.day34);vida.sync(dt,S.day34,clima);v.m.sync(dt,S.day34)};
 return v;
}
test('Mamãe Ro • está na praça ou no balcão, nunca nos dois, e vai a pé de um para o outro',()=>{
 const v=vila();let loja=0,praca=0,antes=null,naPorta=false;
 for(let i=0;i<14900;i++){
   v.passo();
   // Na loja ela não é desenhada na vila; fora dela, sempre é.
   assert.equal(v.m.naLoja,!!v.ro.inside,'t='+(v.S.day34-1200));
   if(antes&&!v.ro.inside&&!antes.in&&!v.ro.chat&&!antes.chat&&!v.ro.swim&&!antes.swim)
     assert.ok(Math.hypot(v.ro.fx-antes.x,v.ro.fy-antes.y)<1.3,'sem saltos em '+(v.S.day34-1200)+' '+[antes.x,antes.y,v.ro.fx,v.ro.fy]);
   antes={x:v.ro.fx,y:v.ro.fy,in:v.ro.inside,chat:v.ro.chat,swim:v.ro.swim};
   v.m.naLoja?loja++:praca++;naPorta||=v.agenda.entrances.has('boutique');
 }
 assert.ok(loja>3500&&praca>5000,loja+' '+praca);assert.ok(naPorta,'a porta abre para ela');
});
test('Mamãe Ro • não some do balcão com a Lolo na loja, volta para casa na chuva e à noite',()=>{
 const v=vila();v.S.day34=1200+250;v.passo();assert.ok(v.m.naLoja,'ao abrir o jogo já está no lugar certo');
 v.cena=true;for(let i=0;i<1700;i++)v.passo();
 assert.ok(v.S.day34-1200>400&&v.m.naLoja);
 v.cena=false;for(let i=0;i<20;i++)v.passo();assert.ok(!v.m.naLoja);
 v.S.day34=1200+250;v.passo();assert.ok(v.m.naLoja);
 for(let i=0;i<40;i++)v.passo({event:'chuva',mix:1});assert.ok(!v.m.naLoja);
 v.S.day34=22*150;v.passo();assert.ok(!v.m.naLoja);
});
test('Mamãe Ro • o expediente não cruza com os passeios dela',()=>{
 const visitas=require('../js/planta51.js').encontros.filter(v=>v[0]==='ro'||v[1]==='ro').map(v=>[v[2],v[3],v[6]===undefined?undefined:String(v[6])]);
 assert.ok(visitas.length>=3);
 for(const [a,b] of Polir51.EXPEDIENTE)for(let e=a;e<b;e++){
   const t=(e+525)%525,turno=String(Math.floor(e/525)&1);
   assert.ok(!visitas.some(([x,y,q])=>t>=x&&t<y&&(q===undefined||q===turno)),'segundo '+e);
 }
});
test('Preparo • respeita a fatia de 6 ms, não repete e um erro não para a fila',()=>{
 let agora=0;const chamadas=[],feitos=[];
 const f=Polir51.fila({ocioso:fn=>chamadas.push(fn),agora:()=>agora});
 for(let i=0;i<8;i++)f.add('casa'+i,()=>{agora+=2.5;feitos.push(i);if(i===1)throw Error('x')});
 f.add('casa3',()=>feitos.push('dupla'));
 assert.equal(chamadas.length,1);assert.equal(f.resta,8);
 chamadas.shift()();assert.equal(feitos.length,3,'três itens de 2,5 ms passam de 6 ms');
 while(chamadas.length)chamadas.shift()({timeRemaining:()=>1});
 assert.deepEqual(feitos,[0,1,2,3,4,5,6,7]);assert.equal(f.resta,0);
 f.add('casa3',()=>feitos.push('nova'));chamadas.shift()();assert.equal(feitos.at(-1),'nova');
});
