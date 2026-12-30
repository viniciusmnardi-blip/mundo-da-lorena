const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const raiz=path.join(__dirname,'..'),ler=f=>fs.readFileSync(path.join(raiz,f),'utf8');
globalThis.Vale={take(s,req){if(req.some(([k,n])=>!(s.bag[k]>=n)))return false;for(const [k,n] of req)if(!(s.bag[k]-=n))delete s.bag[k];return true}};
const Pedidos51=globalThis.Pedidos51=require('../js/pedidos51.js'),Aquario51=globalThis.Aquario51=require('../js/aquario51.js'),Colecoes51=globalThis.Colecoes51=require('../js/colecoes51.js');
const Progresso=require('../js/progresso.js'),nada=()=>{};
const partida=(o={})=>({bag:{},field:{},carinho51:{},pedidos51:null,...o});
const dias=Array.from({length:120},(_,i)=>'2027-'+(i%12)+'-'+(1+i));

test('Pedidos • três pessoas e três itens diferentes, iguais o dia todo, sempre a até dois passos',()=>{
 const vistos=new Set(),gente=new Set();
 for(const dia of dias){
   const S=partida(),l=Pedidos51.sortear(dia,S);
   assert.deepEqual(l,Pedidos51.sortear(dia,partida()));
   assert.equal(new Set(l.map(p=>p[0])).size,3);assert.equal(new Set(l.map(p=>p[1])).size,3);
   assert.ok(l.every(p=>Pedidos51.caminho(S,p[1]).n<=2&&p[2]===0));
   assert.ok(l.filter(p=>Pedidos51.caminho(S,p[1]).n===2).length<=1);
   l.forEach(p=>{gente.add(p[0]);vistos.add(p[1])});
 }
 assert.equal(gente.size,Pedidos51.PESSOAS.length);assert.ok(vistos.size>=10);
 // Pão e plantas só entram quando já estão ao alcance.
 assert.ok(!vistos.has('g:pao')&&!vistos.has('c:tomate'));
});
test('Pedidos • um deles já está na mochila; ninguém que dorme é escolhido se houver três acordados',()=>{
 for(const dia of dias){
   const S=partida({bag:{'c:milho':1}}),l=Pedidos51.sortear(dia,S,id=>['jo','max','vi','ro'].includes(id));
   assert.ok(l.some(p=>p[1]==='c:milho'));assert.ok(l.every(p=>['jo','max','vi','ro'].includes(p[0])));
 }
 const S=partida({pedidos51:{dia:'ontem',l:[['jo','ovo',1],['max','ovo',1],['vi','ovo',1]]}});
 assert.ok(Pedidos51.sortear('hoje',S).every(p=>!['jo','max','vi'].includes(p[0])));
});
test('Pedidos • item que ficou longe demais é trocado, o que já foi entregue não muda',()=>{
 const S=partida({pedidos51:{dia:'x',l:[['jo','g:pao',0],['max','c:milho',1],['vi','g:maca',0]]}});
 const {l}=Pedidos51.hoje(S,'x');
 assert.ok(Pedidos51.caminho(S,l[0][1]).n<=1);assert.notEqual(l[0][1],'g:maca');assert.deepEqual(l[1],['max','c:milho',1]);
 S.bag['g:farinha']=1;assert.equal(Pedidos51.caminho(S,'g:pao').ir[1],'forno');
 S.field['3,4']={c:'tomate',st:3};assert.equal(Pedidos51.caminho(S,'c:tomate').n,1);
 assert.equal(Pedidos51.caminho(S,'g:suco').meio,'suco');S.bag['g:pera']=1;assert.equal(Pedidos51.caminho(S,'g:suco').n,1);
});
test('Entrega • tira uma unidade, só uma vez, e a cada cinco corações sai uma caixa',()=>{
 const S=partida({bag:{'g:maca':2},carinho51:{jo:3,vi:1},pedidos51:{dia:'x',l:[['jo','g:maca',0],['max','f:peixe',0],['vi','ovo',0]]}});
 assert.equal(Pedidos51.entregar(S,'vi'),null);assert.equal(Pedidos51.entregar(S,'ro'),null);
 const r=Pedidos51.entregar(S,'jo');
 assert.equal(S.bag['g:maca'],1);assert.equal(r.coracao,4);assert.equal(r.presente,Pedidos51.PRESENTES[0]);
 assert.equal(Pedidos51.entregar(S,'jo'),null);assert.equal(S.bag['g:maca'],1);
 // Qualquer bicho do lago serve. A bota não.
 S.bag['f:bota']=9;assert.equal(Pedidos51.entregar(S,'max'),null);
 S.bag['f:siri']=1;S.bag['f:polvo']=2;assert.equal(Pedidos51.entregar(S,'max').k,'f:polvo');
 assert.equal(Pedidos51.enche(2),.4);assert.equal(Pedidos51.enche(40),1);
 const itens=ler('index.html');for(const k of Pedidos51.PRESENTES)assert.match(itens,new RegExp('\\b'+k+":\\{n:'[^']+',s:'jardim'"));
});
test('Balão • aparece perto com poucas pistas, some longe, com janela ou depois da entrega; o toque acha a pessoa',()=>{
 const S=partida({bag:{ovo:1},pedidos51:{dia:'d',l:[['vi','ovo',0],['jo','g:maca',0],['max','g:flor',0]]}}),P={fx:20,fy:20};
 let livre=true,hora=1,caixas=0,fechou=0;
 const casas={vi:[22,20],jo:[60,60]},SFX=new Proxy({},{get:()=>nada});
 const m=Pedidos51.create({S,P,dia:()=>'d',hora:()=>hora,acordado:()=>true,poucas:()=>true,livre:()=>livre,save:nada,say:nada,toast:nada,SFX,setAct:nada,star5:nada,pintar:nada,
   pessoas:ids=>Object.entries(casas).filter(([id])=>ids.includes(id)).map(([id,[x,y]])=>({id,x,y,alto:28})),
   w2s:(x,y,a=0)=>({x:400+(x-P.fx*16)*2,y:200+(y-P.fy*16)*2-a*2}),tela:()=>[844,390],nome:k=>k,url:k=>k,fechar:()=>fechou++,presente:()=>caixas++,levar:nada});
 m.medir(1);assert.ok(m.mostra('vi'));assert.equal(m.visiveis.length,1);
 const v=m.visiveis[0];assert.equal(m.tap(v.x,v.y).id,'vi');assert.equal(m.tap(v.x+200,v.y),undefined);assert.ok(m.cobre(v.x,v.y,24,24));
 livre=false;m.medir(2);assert.ok(!m.mostra('vi'));livre=true;P.fx=40;m.medir(3);assert.ok(!m.mostra('vi'));P.fx=20;
 assert.match(m.botao({id:'vi'}),/id="dar51"/);assert.match(m.botao({id:'jo'}),/id="falta51".*tree0/);assert.equal(m.botao({id:'ro'}),'');assert.equal(m.botao({id:'una',ani:'una'}),'');
 S.carinho51={jo:4};m.dando({id:'vi',name:'Vi'});
 assert.equal(caixas,1);assert.equal(fechou,1);assert.equal(S.bag.ovo,undefined);assert.ok(m.festa);
 hora+=.3;assert.ok(m.pulo('vi')>0);hora+=5;assert.equal(m.pulo('vi'),0);
 m.medir(9);assert.equal(m.visiveis.length,0);assert.equal(m.botao({id:'vi'}),'');assert.ok(m.ordem('jo')<m.ordem('vi')&&m.ordem('vi')<m.ordem('ro'));
});
test('Aquário • depois de três repetidos vem um que falta; partida antiga começa com a mochila',()=>{
 for(let i=0;i<50;i++)assert.ok([4,6].includes(Aquario51.escolher([0,1,2,3,5],3,()=>i/50)));
 assert.equal(Aquario51.escolher([0,1,2,3,5],2,()=>0),0);assert.equal(Aquario51.escolher([0,1,2,3,4,5,6],9,()=>.999),6);
 assert.deepEqual(Aquario51.validar(null,{fish:4,bag:{'f:siri':1,'f:bota':2,'g:maca':1}}),[3,6]);
 assert.deepEqual(Aquario51.validar(null,{fish:0,bag:{'f:siri':1}}),[]);assert.deepEqual(Aquario51.validar([],{fish:9,bag:{'f:siri':1}}),[]);
 assert.deepEqual(Aquario51.validar([2,2,7,-1,'1',5]),[2,5]);
 // A ordem do aquário é a mesma da lista de achados do jogo.
 const lista=/const FISHES=\[(.*?)\];/.exec(ler('index.html'))[1];
 assert.deepEqual([...lista.matchAll(/\['(\w+)'/g)].map(m=>m[1]),Aquario51.LISTA);
});
test('Aquário • todos completam com sorte ruim em poucas pescarias',()=>{
 let tem=[],seguidos=0,n=0;
 while(tem.length<7&&n<99){n++;const i=Aquario51.escolher(tem,seguidos,()=>0);if(tem.includes(i))seguidos++;else{tem.push(i);seguidos=0}}
 assert.equal(tem.length,7);assert.ok(n<=25,String(n));
});
test('Coleções • o prêmio sai uma vez, só com a fileira cheia, e fica fora da loja',()=>{
 const S={premios51:[],inv:{}},listas=Object.fromEntries(Colecoes51.FILEIRAS.map(([id,,n])=>[id,Array(n-1).fill(0)]));
 const c=Colecoes51.create({S,save:nada,fileiras:Object.fromEntries(Colecoes51.IDS.map(id=>[id,{tem:()=>listas[id]}]))});
 assert.deepEqual(c.pendentes(),[]);assert.equal(c.premiar('jogos'),null);
 for(const [id,,,item] of Colecoes51.FILEIRAS){
   listas[id].push(1);assert.deepEqual(c.pendentes(),[id]);assert.equal(c.premiar(id),item);
   assert.equal(c.premiar(id),null);assert.equal(S.inv[item],1);assert.equal(Colecoes51.itens[item].retired43,true);
 }
 assert.deepEqual(S.premios51,Colecoes51.IDS);assert.equal(Colecoes51.FILEIRAS.find(f=>f[0]==='jogos')[2],75);
});
test('Cópia • os quatro campos novos voltam inteiros e valores estranhos viram começo',()=>{
 const base={planta26:true,stars:1,fish:0,char:'lorena',looks:{lorena:{}},owned:{},inv:{},bag:{},done:{},treeT:{},forage:{},eggs:[],field:{},rooms:{},castleItems:[],garden:[],boxes:[],
   tut:2,lastEgg:0,seed:'morango',houseColor:null,tidy:false,visitedCastle:false,pedidos51:null,carinho51:{},peixes51:null,premios51:[]};
 const regras={items:{},goods:{'f:siri':1},crops:{morango:1},sweets:{},rooms:[],looks:{lorena:{}},colors:{},w:84,h:85};
 const abrir=s=>Progresso.unpack(Progresso.pack({...base,...s}),{...base},regras).state;
 const bom={pedidos51:{dia:'2027-0-1',l:[['jo','ovo',1],['vi','g:maca',0],['max','g:flor',0]]},carinho51:{jo:7},peixes51:[0,6],premios51:['peixes']},v=abrir(bom);
 for(const k in bom)assert.deepEqual(v[k],bom[k],k);
 const r=abrir({pedidos51:{dia:'x',l:[['ninguem','ovo',0]]},carinho51:{jo:-2,intruso:3},peixes51:[9,1,1],premios51:['peixes','peixes','ouro']});
 assert.equal(r.pedidos51,null);assert.deepEqual(r.carinho51,{});assert.deepEqual(r.peixes51,[1]);assert.deepEqual(r.premios51,['peixes']);
 const velho={...base,fish:3,bag:{'f:siri':1}};for(const k of ['pedidos51','carinho51','peixes51','premios51'])delete velho[k];
 const a=Progresso.unpack(Progresso.pack(velho),{...base},regras).state;assert.deepEqual(a.peixes51,[3]);assert.deepEqual(a.premios51,[]);assert.deepEqual(a.carinho51,{});
});
test('Página • carrega os três módulos antes do jogo e os estilos por último',()=>{
 const h=ler('index.html');for(const k of ['pedidos51','aquario51','colecoes51'])assert.ok(h.indexOf('js/'+k+'.js?v=53')<h.indexOf('js/interiores.js?v=53'));
 assert.ok(h.indexOf('js/novidades51.css')>h.indexOf('js/interface50.css'));
 for(const k of ['pedidos51','carinho51','peixes51','premios51'])assert.match(h,new RegExp('function defaultState[\\s\\S]{0,500}'+k+':'));
});
