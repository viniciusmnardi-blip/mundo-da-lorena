const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const Amigo50=require('../js/amigo50.js'),Noite50=require('../js/noite50.js'),Fonte50=require('../js/fonte50.js'),Progresso=require('../js/progresso.js');
const nada=()=>{};
const SFX=new Proxy({},{get:()=>nada});
const acaso=(s=7)=>()=>(s=Math.imul(s^s>>>15,2246822507)+0x6D2B79F5|0,(s>>>0)/4294967296);
const comum=()=>({save:nada,say:nada,toast:nada,SFX,addParts:nada,burst:nada,setAct:nada,faceTo:nada,star5:nada,w2s:(x,y)=>({x:x*2,y:y*2}),Z:()=>2,tela:()=>[844,390]});

// Vila de verdade (família, rotina e passeios dos cães) com ruas livres e um muro.
function vila(extra={}){
 const code=['planta51','familia','vida36','bairro','passeios'].map(id=>fs.readFileSync(path.join(__dirname,'..','js',id+'.js'),'utf8')).join('\n');
 const {Familia,Vida36,Bairro,Passeios}=vm.runInNewContext(code+';({Familia,Vida36,Bairro,Passeios})',{Vista:{angle:.47}});
 const S={light:'auto',day34:1200,stars:3,...extra},grid=Array.from({length:82},()=>Array(80).fill('p'));
 const NPCS=Familia.residents.map(n=>({...n,fx:n.hx+.5,fy:n.hy+.5})),muro=new Set();
 for(let y=10;y<30;y++)if(y!==20)muro.add('35,'+y);
 const agenda=Bairro.schedule(grid,muro,NPCS,Passeios.create(),{autos:[48,36]},S),vida=Vida36.create(grid,muro,NPCS,S,agenda);
 const P={fx:28.5,fy:18.5,walk:false};
 const blocked=(x,y)=>x<2||y<2||x>77||y>79||muro.has(x+','+y);
 function findPath(sx,sy,meta){
   const veio=new Map([[sx+','+sy,null]]),fila=[[sx,sy]];
   for(const [x,y] of fila){
     if(meta(x,y)){const via=[];for(let p=[x,y];veio.get(p+'');p=veio.get(p+''))via.push(p);return via.reverse()}
     for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const q=[x+a,y+b];if(!blocked(...q)&&!veio.has(q+'')){veio.set(q+'',[x,y]);fila.push(q)}}
   }
   return null;
 }
 let salvo=0,cena='world',moedas=0;
 const d={...comum(),S,P,NPCS,rand:acaso(),mundo:()=>cena==='world',calmo:()=>true,pode:()=>d.livre,livre:true,walkers:()=>agenda.walkers,blocked,findPath,
   cavavel:(x,y)=>!blocked(x,y),goNear:nada,ficha:nada,save:()=>salvo++,balao:nada,pparts:[],addStars:n=>{S.stars+=n;moedas+=n},evento:nada,au:nada,cavar:nada};
 const amigo=Amigo50.create(d);let t=0;
 function passo(dt=.05){t+=dt;if(S.light==='auto')S.day34=1200+t;agenda.sync(t);vida.sync(dt,t,{event:'sol',mix:0});amigo.sync(dt,t)}
 function andar(x,y){while(Math.hypot(x-P.fx,y-P.fy)>.1){const u=x-P.fx,v=y-P.fy,k=Math.hypot(u,v),q=Math.min(k,.17);P.fx+=u/k*q;P.fy+=v/k*q;P.walk=true;passo()}P.walk=false}
 return {S,P,NPCS,amigo,passo,andar,d,agenda,blocked,ir:c=>cena=c,get salvo(){return salvo},get moedas(){return moedas}};
}
test('Cão • acompanha sem atravessar o muro, não fica em cima e nunca aparece dois',()=>{
 const v=vila();v.passo();v.amigo.chamar('joe');v.d.livre=false;
 const joe=v.NPCS.find(n=>n.id==='joe');
 const olhar=()=>{const c=v.amigo.cao;assert.ok(joe.inside);assert.ok(!v.blocked(Math.floor(c.fx),Math.floor(c.fy)),c.fx+','+c.fy);assert.ok(Math.hypot(c.fx-v.P.fx,c.fy-v.P.fy)<11)};
 for(const [x,y] of [[28.5,20.5],[40.5,20.5],[40.5,14.5],[44.5,14.5],[40.5,14.5]]){v.andar(x,y);olhar()}
 for(let i=0;i<80;i++){v.passo();olhar()}
 const c=v.amigo.cao;assert.ok(Math.hypot(c.fx-v.P.fx,c.fy-v.P.fy)>.8);assert.equal(c.walk,false);
 // Depois do mapa ou da saída de um prédio, reaparece ao lado.
 v.P.fx=60.5;v.P.fy=60.5;v.passo();assert.ok(Math.hypot(v.amigo.cao.fx-60.5,v.amigo.cao.fy-60.5)<2);
 v.ir('shop');v.passo();assert.equal(v.amigo.cao,null);v.ir('world');v.P.fx=20.5;v.passo();assert.ok(Math.hypot(v.amigo.cao.fx-20.5,v.amigo.cao.fy-60.5)<2);
});
test('Cão • na volta para casa não existe um segundo caminhando, e o antigo é liberado na troca',()=>{
 const v=vila();v.passo();v.amigo.chamar('una');v.amigo.chamar('otto');
 assert.equal(v.NPCS.find(n=>n.id==='una').inside,false);assert.equal(v.S.amigo50,'otto');
 v.S.light='tarde';let outros=0;
 for(let i=0;i<40;i++){v.S.light='auto';v.S.day34=18*150+i;v.agenda.sync(i);v.amigo.sync(.05,i);assert.ok(!v.agenda.walkers.some(n=>n.id==='otto'));outros+=v.agenda.walkers.length}
 assert.ok(outros>0);
 v.amigo.mandar();assert.equal(v.S.amigo50,null);assert.equal(v.amigo.cao,null);assert.equal(v.NPCS.find(n=>n.id==='otto').inside,false);
 v.amigo.chamar('kurt');assert.equal(v.S.amigo50,null);
});
test('Tesouro • só fareja quando pode, três toques, novo entra uma vez e repetido vale moeda',()=>{
 const v=vila();v.passo();v.amigo.chamar('teslinha');v.d.livre=false;v.amigo.pressa(0);
 v.andar(28.5,24.5);assert.equal(v.amigo.fase,'');
 v.d.livre=true;let achados=0;
 for(let r=0;r<60&&v.S.tesouros50.length<8;r++){
   v.amigo.pressa(0);v.andar(v.P.fx+(r%2?-1:1),v.P.fy);
   for(let i=0;i<80&&v.amigo.fase!=='cava';i++)v.passo();
   const c=v.amigo.cova;if(!c)continue;
   assert.ok(!v.blocked(c.x,c.y));
   const x=v.P.fx,y=v.P.fy;v.P.fx=c.x+1.5;v.P.fy=c.y+.5;
   assert.equal(v.amigo.frente()?.lbl,'CAVAR');
   v.passo(.2);v.amigo.bater();v.amigo.bater();assert.equal(v.amigo.cova.n,1,'toque duplo');
   v.passo(.2);v.amigo.bater();v.passo(.2);v.amigo.bater();assert.equal(v.amigo.cova,null);achados++;
   v.P.fx=x;v.P.fy=y;for(let i=0;i<100;i++)v.passo();
 }
 assert.deepEqual([...v.S.tesouros50].sort(),[0,1,2,3,4,5,6,7]);assert.equal(v.moedas,achados-8);assert.equal(v.S.stars,3+achados-8);
});
test('Sorteio dos tesouros • o primeiro é sempre novo e a coleção não trava',()=>{
 assert.equal(Amigo50.sortear([],()=>.99),7);assert.equal(Amigo50.sortear([3],()=>.8),3);
 assert.ok(Number.isInteger(Amigo50.sortear([0,1,2,3,4,5,6,7],()=>.999)));
 assert.deepEqual(Amigo50.lista([1,1,8,-1,'2',2.5,7]),[1,7]);assert.deepEqual(Amigo50.lista(null),[]);
});
function noite(S={}){
 S={stars:0,...S};const P={fx:30.5,fy:30.5};let luz=1,chuva=0,salvo=0;
 const d={...comum(),S,P,rand:acaso(3),mundo:()=>true,quieto:()=>false,ocupada:()=>false,escuro:()=>luz,chuva:()=>chuva,vaga:nada,save:()=>salvo++,addStars:n=>S.stars+=n,w2s:(x,y)=>({x:x-68,y:y-290})};
 const n=Noite50.create(d);let t=0;
 return {S,P,n,luz:v=>luz=v,molhar:v=>chuva=v,passar(s){for(let i=0;i<s*20;i++){t+=.05;n.tick(.05,t)}}};
}
test('Vaga-lumes • até oito, cinco enchem o pote uma vez e a manhã apaga',()=>{
 const v=noite();v.passar(12);assert.ok(v.n.soltos.length>4&&v.n.soltos.length<=Noite50.MAXIMO);assert.equal(v.n.luz(),null);
 for(let i=0;i<9;i++){v.n.pegar(v.n.soltos[0]);v.passar(4)}
 assert.equal(v.S.vagalumes50,5);assert.equal(v.S.noites50,1);assert.ok(v.n.luz().r>60);
 v.molhar(.9);v.passar(.2);assert.equal(v.n.soltos.length,0);assert.equal(v.S.vagalumes50,5);
 v.luz(.2);v.passar(.1);assert.equal(v.S.vagalumes50,0);assert.equal(v.S.noites50,1);
 v.passar(3);assert.equal(v.n.soltos.length,0);assert.equal(v.n.mostra(),false);
});
test('Vaga-lumes • chegar perto também pega, e a estrela cadente vale só uma moeda',()=>{
 const v=noite();v.passar(6);const a=v.n.soltos[0];v.P.fx=a.x;v.P.fy=a.y;v.passar(8);assert.ok(v.S.vagalumes50>=1);
 v.n.riscar();v.passar(.3);const [x,y]=v.n.estrela,antes=v.S.stars;
 assert.ok(v.n.tap(x,y));assert.equal(v.S.stars,antes+1);assert.equal(v.n.estrela,null);
});
test('Fonte • uma moeda por desejo, espera de seis segundos, grátis sem moeda e sem repetir',()=>{
 const S={stars:2},P={fx:47.5,fy:15.5};let nadar='';
 const d={...comum(),S,P,rand:acaso(11),lugar:[49,15],mundo:()=>true,updateHUD:nada,goNear:(x,y,cb)=>{nadar=x+','+y;cb()},petalas:nada,efeito:nada};
 const f=Fonte50.create(d);let t=0;const passar=s=>{for(let i=0;i<s*20;i++){t+=.05;f.tick(.05,t)}};
 passar(1);f.ir();assert.equal(nadar,'48,15');assert.equal(S.stars,1);f.pedir();f.pedir();assert.equal(S.stars,1);
 passar(1);const vistas=[f.ultima];assert.ok(vistas[0]);
 for(let i=0;i<14;i++){passar(6);f.pedir();passar(1);assert.notEqual(f.ultima,vistas.at(-1));vistas.push(f.ultima);assert.ok(S.stars>=0)}
 assert.equal(S.stars,0);assert.equal(new Set(vistas).size,5);
});
test('Cópia da partida • guarda amigo, tesouros, pote e noites, e recusa valores estranhos',()=>{
 const base={planta26:true,planta50:true,stars:4,fish:0,char:'lorena',lastEgg:0,seed:'milho',houseColor:null,visitedCastle:true,tidy:false,tut:2,looks:{lorena:{skin:0}},owned:{},inv:{},bag:{},done:{},levels:{},treeT:{},forage:{},eggs:[],field:{},rooms:{},castleItems:[],garden:[],boxes:[]};
 const regras={items:{},goods:{},crops:{milho:1},sweets:{},rooms:[],looks:{lorena:{}},colors:{},w:80,h:82};
 const abrir=s=>Progresso.unpack(Progresso.pack({...base,...s}),{...base},regras).state;
 const a=abrir({amigo50:'aila',tesouros50:[4,0,7],vagalumes50:3,noites50:12});
 assert.deepEqual([a.amigo50,a.tesouros50,a.vagalumes50,a.noites50],['aila',[4,0,7],3,12]);
 const b=abrir({amigo50:'kurt',tesouros50:[1,1,9,'x'],vagalumes50:6,noites50:-1});
 assert.deepEqual([b.amigo50,b.tesouros50,b.vagalumes50,b.noites50],[null,[1],0,0]);
 const c=abrir({});assert.deepEqual([c.amigo50,c.tesouros50,c.vagalumes50,c.noites50],[null,[],0,0]);
});
