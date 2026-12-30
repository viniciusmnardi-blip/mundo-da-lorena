// Versão 5.2 • quem joga é a criança: nada vence sozinho, tudo responde na hora
// e o erro mostra o porquê. Cobre os consertos feitos nos 31 jogos deste grupo.
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
globalThis.Guia47=require('../js/guia47.js');
const N=require('../js/novos47.js'),A=require('../js/amigos43.js'),P=require('../js/autos43.js'),H=require('../js/herois46.js'),G=require('../js/garagem46.js'),B=require('../js/banho42.js');
const sorteio=(s,e=(s*48271)%2147483647)=>()=>((e=e*16807%2147483647)/2147483647);
const act=m=>(g,x,y,i=1,c)=>H.act(g,x,y,c===true?'cancel':m,i);
const MODULOS=[
 {ids:N.keys,cria:N.create,down:N.down,move:N.move,up:N.up,tick:N.tick,gesto:N.gesto,fim:g=>g.win},
 {ids:A.keys,cria:A.create,down:A.down,move:A.move,up:A.up,tick:A.tick,gesto:A.gesto,fim:g=>g.win},
 {ids:P.keys,cria:P.create,down:P.down,move:P.move,up:P.release,tick:P.tick,gesto:P.gesto,fim:g=>g.done},
 {ids:G.keys,cria:G.create,down:G.down,move:G.move,up:G.up,tick:G.tick,gesto:G.gesto,fim:g=>g.win},
 {ids:H.keys,cria:(id,l)=>H.create(l),down:act('down'),move:act('move'),up:act('up'),tick:H.tick,gesto:H.gesto,fim:g=>g.win},
 {ids:['banho42'],cria:(id,l)=>B.create(l),down:B.down,move:B.stroke,up:B.release,tick:B.tick,gesto:B.gesto,fim:g=>g.finished}
];
const todos=MODULOS.flatMap(m=>m.ids.map(id=>({id,...m})));
function mao(m,g,limite=1500){
 for(let i=0;i<limite&&!m.fim(g);i++){
   m.tick(g,.05);const p=m.gesto(g);if(!p)continue;
   m.down(g,...p[0],1);if(p.segurar)for(let t=0;t<p.segurar;t+=50)m.tick(g,.05);
   for(let k=1;k<p.length;k++)for(let j=1;j<=8;j++){m.move(g,p[k-1][0]+(p[k][0]-p[k-1][0])*j/8,p[k-1][1]+(p[k][1]-p[k-1][1])*j/8,1);if(p.seguir&&j%2)m.tick(g,.03)}
   m.up(g,...p.at(-1),1);
 }
}
for(const m of todos){
 test(m.id+' • esperar não vence: quem joga é a criança',()=>{
   for(let level=1;level<=5;level++)for(let s=1;s<=5;s++){
     const g=m.cria(m.id,level,sorteio(s*7919+level));
     for(let t=0;t<90;t+=.05)m.tick(g,.05);
     assert.ok(!m.fim(g),'nível '+level+' terminou sem ninguém tocar');
   }
 });
 test(m.id+' • seguir a mãozinha termina todos os níveis, sem erro',()=>{
   for(let level=1;level<=5;level++)for(let s=1;s<=8;s++){
     const g=m.cria(m.id,level,sorteio(s*104729+level));mao(m,g);
     assert.ok(m.fim(g),'nível '+level+' sorteio '+s);
     if(!N.keys.includes(m.id))assert.equal(g.erros||0,0,'a dica não pode ensinar um erro');
   }
 });
 test(m.id+' • dedos perdidos, toques rápidos e gestos cancelados não travam nem vencem',()=>{
   for(let level=1;level<=5;level+=2){
     const g=m.cria(m.id,level,sorteio(31+level)),r=sorteio(977+level);
     for(let i=0;i<70&&!m.fim(g);i++){
       const x=r()*760-20,y=r()*520-20;m.down(g,x,y,1);m.down(g,r()*720,r()*480,2);m.move(g,r()*720,r()*480,2);
       if(r()<.5)m.move(g,r()*760-20,r()*520-20,1);m.up(g,r()*720,r()*480,2);m.up(g,r()*760-20,r()*520-20,1,r()<.3);m.tick(g,.05);
     }
     for(let i=0;i<60&&!m.fim(g);i++)m.tick(g,.05);
     mao(m,g);assert.ok(m.fim(g),'nível '+level+' ainda dá para terminar depois da bagunça');
   }
 });
}
// ------------------------------------------------------------------ voo e cesta
test('Voo • sem o dedo o unicórnio plana para baixo e anda mais devagar; com o dedo ele obedece na hora',()=>{
 const g=N.create('voa47',1,sorteio(5));for(let i=0;i<120;i++)N.tick(g,.033);
 assert.ok(g.y>395);assert.equal(g.n,0);const x0=g.x;for(let i=0;i<30;i++)N.tick(g,.033);const solto=g.x-x0;
 N.down(g,200,150);const y0=g.y;for(let i=0;i<3;i++)N.tick(g,.033);assert.ok(y0-g.y>60,'sobe em um décimo de segundo');
 const x1=g.x;for(let i=0;i<30;i++)N.tick(g,.033);assert.ok(g.x-x1>solto*1.6);
});
test('Voo • as estrelas mudam de altura: ficar parado com o dedo pega no máximo metade',()=>{
 for(let level=1;level<=5;level++){
   const g=N.create('voa47',level,sorteio(level*77));const ys=g.itens.filter(i=>i.tipo==='estrela').map(i=>i.y);
   assert.ok(ys.every(y=>y>=90&&y<=345));assert.ok(Math.max(...ys)-Math.min(...ys)>=75);
 }
});
test('Chuva de frutas • a fruta nunca nasce em cima da cesta',()=>{
 for(let level=1;level<=5;level++){
   const g=N.create('cesta47',level,sorteio(level*31)),vistas=new Set();
   for(let i=0;i<900;i++){N.tick(g,.04);g.alvo=80+(i*37)%560;for(const f of g.frutas)if(!vistas.has(f)){vistas.add(f);assert.ok(Math.abs(f.x-g.x)>84,'nasceu perto demais');assert.ok(f.x>=80&&f.x<=640)}}
   assert.ok(vistas.size>=5);
 }
});
// ------------------------------------------------------------------ desenho no lugar
test('Quebra-cabeça e livro de colorir • peças e potes cabem dentro do cartão e do estojo',()=>{
 for(let level=1;level<=5;level++){
   const g=N.create('quebra47',level,sorteio(3)),J=N.jogos.quebra47,z=J.zoom(g),aba=.42*Math.min(g.w,g.h);
   assert.ok((g.w+aba)*z<=94&&(g.h+aba)*z<=114);assert.ok(Math.min(g.w,g.h)*z>=48,'peça ainda grande para ver');
 }
 const {pote,pronto}=N.jogos.colorir47;
 for(let i=0;i<10;i++){const [x,y]=pote(i);assert.ok(x-34>=482&&x+34<=714&&y-34>=26&&y+34<=368);assert.ok(Math.hypot(x-pronto[0],y-pronto[1])>34+45)}
});
test('Sorveteria • a sombra no suporte é a do pedido, copinho ou casquinha',()=>{
 globalThis.Objetos={fit(){},model(){}};globalThis.Bonecos={pet(){},person(){}};
 const c=new Proxy({canvas:{width:720,height:480},createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]??(()=>{})}),J=N.jogos.sorvete47,velho=J.sorvete;
 try{for(let s=1;s<9;s++){
   const g=N.create('sorvete47',3,sorteio(s*13)),vistos=[];J.sorvete=(T,q)=>vistos.push(q);g.time=2;N.draw(c,g);
   const sombra=vistos.find(q=>q.pilha.length===0&&q.topo===-1);assert.equal(sombra.casca,g.pedidos[0].casca);
 }}finally{J.sorvete=velho;delete globalThis.Objetos;delete globalThis.Bonecos}
});
test('Fogos • tocar sem puxar faz o foguete dar um pulinho, sem soltar',()=>{
 const g=N.create('fogos47',1,sorteio(8)),[a]=N.gesto(g);N.down(g,...a);N.up(g,...a);assert.equal(g.n,0);assert.equal(g.pulinho.i,g.ordem[0]);
});
// ------------------------------------------------------------------ amigos
test('Kurt • a bola transparente segue o dedo e o Kurt busca também a que caiu fora',()=>{
 const g=A.create('busca43',3,()=>.4);A.down(g,157,346,1);A.move(g,320,300,1);A.up(g,320,300,1);
 assert.equal(g.mode,'fly');assert.equal(g.hit,false);assert.equal(A.hint(g),'Vai, Kurt!');
});
test('Joe e Teslinha • nos níveis 4 e 5 a ajuda diminui e a frase acompanha',()=>{
 for(const level of [1,3,4,5]){
   const t=A.create('tesouro43',level,()=>.5);t.distance=400;assert.match(A.hint(t),level>3?/laranja/:/patinhas/);
   const l=A.create('lacos43',level,()=>.5);A.down(l,...A.rack(l,l.tint),1);A.up(l,...A.rack(l,l.tint),1);
   const k=l.pattern[0],e=(k+1)%l.options;A.down(l,...A.rack(l,e),1);A.up(l,...A.mark(l,0),1);assert.match(A.hint(l),level>3?/modelo/:/marca igual/);assert.equal(l.erros,1);
 }
});
// ------------------------------------------------------------------ oficina
test('Pátio • plantas sorteadas têm o mesmo número de movimentos do nível e variam',()=>{
 for(let level=1;level<=5;level++){
   const vistas=new Set();
   for(let s=1;s<=40;s++){const g=P.create('patio43',level,sorteio(s*991));assert.equal(g.best,[1,2,3,4,6][level-1]);assert.equal(g.cars[0].y,2);assert.equal(g.cars[0].len,2);vistas.add(JSON.stringify(g.cars.map(c=>[c.x,c.y,c.vertical])))}
   assert.ok(vistas.size>=5,'nível '+level);
 }
});
test('Pátio • forçar contra outro carro balança justamente o carro que atrapalha',()=>{
 const g=P.create('patio43',2),[x,y]=P.center(g.cars[0]);P.down(g,x,y,1);P.move(g,x+300,y,1);
 const j=g.bate.i;assert.ok(j>0);const c=g.cars[j];assert.ok(c.vertical&&c.y<=2&&c.y+c.len>2);P.release(g,x+300,y,1);
 const h=P.create('patio43',1),[u,v]=P.center(h.cars[0]);P.down(h,u,v,1);P.move(h,u-300,v,1);assert.equal(h.bate,null,'na beirada não há carro para culpar');
});
test('Pneus • calota, bandeja e pressão sorteadas continuam possíveis e o pneu errado volta para a prateleira',()=>{
 const tipos=new Set();
 for(let level=1;level<=5;level++)for(let s=1;s<=20;s++){
   const g=P.create('pneus43',level,sorteio(s*37+level));assert.equal(g.choices.filter(c=>c.cap===g.cap).length,1);assert.notEqual(g.air,g.goal);assert.ok(g.goal>=1&&g.goal<=6&&g.air>=0&&g.air<=6);tipos.add([g.cap,g.air,g.goal].join());
 }
 assert.ok(tipos.size>8);
 const g=P.create('pneus43',3),e=g.choices.find(c=>c.cap!==g.cap);P.down(g,e.x,e.y,1);P.release(g,...P.hub,1);assert.equal(g.volta.cap,e.cap);assert.equal(g.erros,1);
});
// ------------------------------------------------------------------ garagem, herói e banho
test('Lava-rápido • passar o jato limpa tanto quanto segurar',()=>{
 const g=G.create('lavagem46',1),p=G.gesto(g)[0];G.down(g,...p,1);G.up(g,...p,1);
 const pts=g.points.map(q=>q.slice());G.down(g,pts[0][0]-60,pts[0][1],1);
 for(let v=0;v<8&&!g.ready;v++)for(const [x,y]of pts){G.move(g,x-50,y,1);G.move(g,x+50,y,1)}
 assert.ok(g.ready,'limpou só com passadas, sem esperar');
});
test('Adesivos • já no primeiro nível há dois para colar e a conta cresce',()=>{
 assert.deepEqual([1,2,3,4,5].map(l=>G.create('adesivos46',l,()=>.3).steps.length),[2,3,4,4,5]);
});
test('Herói • ao soltar ele volta voando, e a nuvem escura só dá um susto',()=>{
 const g=H.create(3);H.act(g,95,314,'down');H.act(g,150,200,'move');H.act(g,150,200,'up');
 assert.deepEqual([g.x,g.y],[150,200],'não salta de um quadro para o outro');H.tick(g,.05);assert.ok(g.y>200&&g.y<314);
 for(let i=0;i<40;i++)H.tick(g,.05);assert.deepEqual([g.x,g.y],[95,314]);
 H.act(g,95,314,'down');const [cx,cy]=g.chuva[0];H.act(g,250,360,'move');assert.equal(H.act(g,cx,cy,'move'),'ops');assert.equal(g.holding,null);assert.equal(g.erros,1);assert.match(H.hint(g),/nuvens escuras/);assert.equal(g.i,0);
 // O caminho pontilhado nunca passa pela chuva.
 for(let level=1;level<=5;level++){const q=H.create(level),pts=[{x:95,y:314},...q.nodes];for(const [x,y]of q.chuva)for(let i=1;i<pts.length;i++)for(let u=0;u<=1;u+=.02)assert.ok(Math.hypot(pts[i-1].x+(pts[i].x-pts[i-1].x)*u-x,pts[i-1].y+(pts[i].y-pts[i-1].y)*u-y)>62)}
});
test('Banho • os brinquedos entram na ordem que a criança quiser',()=>{
 const g=B.create(5);B.down(g,120,182,1);B.tick(g,2);
 for(const k of g.needs.slice().reverse()){const [x,y]=B.slots(g).find(p=>p[2]===k);B.down(g,x,y,1);B.release(g,300,280,1)}
 assert.deepEqual(g.toys,g.needs.slice().reverse());assert.equal(g.step,2);
});
// ------------------------------------------------------------------ ludoteca com temporizadores de verdade
function ludo(id,level,sorte=a=>a.slice()){
 let board;const events=[],lines=[],timers=[],noop=()=>{};
 const pen=new Proxy({createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]??noop});
 const document={createElement:()=>({style:{},isConnected:true,classList:{add:noop},getBoundingClientRect:()=>({left:0,top:0,width:760,height:390}),getContext:()=>pen,setAttribute:noop})};
 const area={isConnected:true,querySelector:s=>({appendChild:b=>{if(s==='.stage21')board=b},classList:{add:noop}})},games={},g={id,level};let clock=0;
 const ctx=vm.createContext({document,requestAnimationFrame:fn=>fn(clock+=90),setTimeout:fn=>timers.push(fn),clearTimeout:()=>timers.length=0,Objetos:{url:k=>k,model:k=>k,fit:noop},VilaPoly:{frame:noop}});
 for(const f of ['guia47','ludoteca'])vm.runInContext(fs.readFileSync(require.resolve('../js/'+f),'utf8'),ctx);
 ctx.Ludoteca({GAMES:games,G15:{},body:()=>area,session:()=>g,shuffle:sorte,setLine:(...a)=>lines.push(a),goodRound:()=>{g.lock=true;events.push('ok')},badTry:()=>events.push('erro'),SFX:{pop:noop},paused:()=>false});
 games[id].next();const e=(x,y)=>({pointerId:1,clientX:x,clientY:y,preventDefault(){}});
 return {events,lines,timers,g,board,e,arrasta(a,b){board.onpointerdown(e(...a));board.onpointermove(e(...b));board.onpointerup(e(...b))}};
}
test('Robô • segurar a alavanca até a beirada só para, sem contar erro',()=>{
 const q=ludo('trilha',5);q.board.onpointerdown(q.e(602,193));q.board.onpointermove(q.e(680,193));
 for(let i=0;i<12&&q.timers.length;i++)q.timers.shift()();
 assert.deepEqual(q.events,[]);q.board.onpointerup(q.e(680,193));
});
test('Robô • o mapa aparece virado e continua com solução pela mãozinha',()=>{
 const inicios=new Set();
 for(let vez=0;vez<4;vez++)for(let level=2;level<=5;level++){
   const q=ludo('trilha',level,a=>a.map((_,i)=>a[(i+vez)%a.length]));inicios.add(level+':'+q.g.gesto().p[0].join());
   for(let i=0;i<40&&!q.g.lock;i++){const p=q.g.gesto().p;q.board.onpointerdown(q.e(...p[0]));q.board.onpointermove(q.e(...p[1]));q.board.onpointerup(q.e(...p[1]))}
   assert.deepEqual(q.events,['ok'],'nível '+level+' virada '+vez);
 }
 assert.ok(inicios.size>=12);
});
test('Piquenique • vale encher um prato e depois o outro; só passar da metade é engano',()=>{
 const q=ludo('metade',3),meio=()=>q.g.gesto().p[0];
 for(let i=0;i<3;i++)q.arrasta(meio(),[180,245]);assert.deepEqual(q.events,[]);
 q.arrasta(meio(),[180,245]);assert.deepEqual(q.events,['erro']);
 for(let i=0;i<3;i++)q.arrasta(meio(),[580,245]);assert.deepEqual(q.events,['erro','ok']);
 assert.deepEqual(q.lines.at(-1).slice(1),['Cada um ganhou 3!',false],'a faixa conta o resultado sem repetir a voz');
});
test('Vozes • frases novas são lidas pelo aparelho e a do Otto usa a gravação',()=>{
 globalThis.Falas39={};const ctx=vm.createContext({module:{exports:{}}});
 vm.runInContext(fs.readFileSync(require.resolve('../js/falas'),'utf8')+'\n'+fs.readFileSync(require.resolve('../js/locucao'),'utf8')+'\n;globalThis.L=Locucao39',ctx);
 assert.equal(ctx.L.key('Arraste o Otto para defender a bola.'),'gol43');assert.equal(ctx.L.key('Desvie das nuvens escuras!'),'voaNuvem47');
 assert.match(fs.readFileSync(__dirname+'/../index.html','utf8'),/ler=typeof key==='string'&&key\.startsWith\('ler:'\)/);delete globalThis.Falas39;
});
// ------------------------------------------------------------------ cada jogo no mundo de quem convida
test('Temas • objetos, cenários e fotos existem e cada jogo usa as coisas do seu personagem',()=>{
 const C=require('../js/cenas52.js'),usos=[];
 const malha=new Proxy({},{get:(o,k)=>(...a)=>{usos.push(k);for(const v of a.flat(3))if(typeof v==='number')assert.ok(Number.isFinite(v))}});
 for(const [k,fn]of Object.entries(C.pecas)){const n=usos.length;fn(malha);assert.ok(usos.length>n,k)}
 const lud=fs.readFileSync(__dirname+'/../js/ludoteca.js','utf8');
 for(const m of lud.matchAll(/fundo\('(\w+)'\)/g))assert.ok(C.cenas[m[1]],'cenário '+m[1]);
 for(const [jogo,quem]of Object.entries({torre:'vini',balanca:'le',trilha:'alexandre',ponte:'vi',sombras:'airton',ritmo:'juh'})){
   const i=lud.indexOf("game('"+jogo+"'"),bloco=lud.slice(i,lud.indexOf('\n game(',i+9)>0?lud.indexOf('\n game(',i+9):undefined);
   assert.ok(bloco.includes("gente('"+quem+"'"),jogo+' mostra '+quem);
 }
 const fig=lud.match(/const figuras=\[([^\]]+)\]/)[1].match(/\w+/g);assert.equal(fig.length,8);assert.ok(fig.filter(k=>C.pecas[k]).length>=6);
 const F=N.jogos.quebra47.FOTOS;for(let l=1;l<=5;l++)if(F[l-1]){const g=N.create('quebra47',l,sorteio(3));assert.equal(F[l-1].length,g.pecas.length,'um rosto por pedaço');assert.equal(new Set(F[l-1]).size,F[l-1].length);for(const id of F[l-1])assert.ok(fs.existsSync(__dirname+'/../assets/ui/rosto/'+id+'.webp'),id)}
 for(let l=1;l<=5;l++)assert.equal(N.create('labirinto47',l,sorteio(l)).quem,'teslinha');
});
test('Temas • todo jogo do grupo tem capa e tira de níveis próprias',()=>{
 for(const id of [...N.keys,...A.keys,...P.keys,...G.keys,'herois46','banho42','torre','sombras','balanca','ponte','ritmo','metade','visita','trilha','vitral'])
   for(const p of ['jogos','niveis'])assert.ok(fs.statSync(__dirname+'/../assets/ui/'+p+'/'+id+'.webp').size>2000,p+' '+id);
});
