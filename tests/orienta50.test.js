const test=require('node:test'),assert=require('node:assert/strict');
const O=require('../js/orienta50.js'),B=require('../js/bairro.js');
const sala={x0:0,y0:2,x1:9,y1:7};
const p=(id,gx,gy,w=1,h=1,rot)=>({id,gx,gy,w,h,rot});
const lado=(...a)=>O.lado(p(...a),sala,[]);
test('As costas ficam na parede: fundo 0, esquerda 1, direita 3 e frente 2',()=>{
 assert.equal(lado('fogao',4,2,2),0);assert.equal(lado('sofa',0,5,1,2),1);
 assert.equal(lado('sofa',9,5,1,2),3);assert.equal(lado('sofa',4,7,2),2);
 // gy é a linha da frente: uma peça funda toca o fundo com a última fila.
 assert.equal(lado('cama',4,4,2,3),0);assert.equal(lado('cama',0,5,3,2),1);
});
test('O fundo vence nos dois cantos e a parede lateral vence a beira da frente',()=>{
 assert.equal(lado('livros',0,2,2),0);assert.equal(lado('livros',8,2,2),0);
 assert.equal(lado('poltrona',0,7),1);assert.equal(lado('poltrona',9,7),3);
});
test('Espelho, televisão e vitrines nunca dão as costas na beira da frente',()=>{
 for(const id of ['espelho','tv','televisao','quadro','vitrine_bolos','prateleira_sementes','livros','estante','geladeira'])
   for(let x=0;x<=9;x++)assert.notEqual(lado(id,x,7),2,id+x);
 assert.equal(lado('espelho',4,7),0);assert.equal(lado('espelho',0,7),1);assert.equal(lado('espelho',9,7),3);
});
test('Plantas, tapetes, luzes e peças redondas conservam o lado em que estavam',()=>{
 for(const id of ['planta','vasos','flores','tapete','tapeteazul','lunar','coroaReal','luminaria','vela','bola','globo','cesto','bolo','manequim','ninho'])
   for(const [x,y] of [[0,5],[9,5],[4,7],[4,2],[4,5]]){
     assert.equal(lado(id,x,y),0,id);assert.equal(lado(id,x,y,1,1,3),3,id);assert.equal(O.gira(id),false);
   }
 // "vaso" é o vaso sanitário do castelo, e esse tem frente.
 assert.equal(lado('vaso',0,5),1);
});
test('Cadeiras olham para a mesa ao lado, mesmo junto da parede',()=>{
 const mesa=[p('mesa',4,5,2,1)];
 const em=(x,y,id='cadeira')=>O.lado(p(id,x,y),sala,mesa);
 assert.equal(em(4,4),0);assert.equal(em(5,6),2);assert.equal(em(3,5),1);assert.equal(em(6,5),3);
 assert.equal(em(6,5,'pufe'),3);
 assert.equal(O.lado(p('cadeira',1,5),sala,[p('mesa',0,5)]),3);
 // De quina não é a mesa dela.
 assert.equal(O.lado(p('cadeira',3,4,1,1,2),sala,mesa),2);
});
test('Assentos soltos procuram a TV, a lareira, o tapete ou o meio da sala',()=>{
 const s=(x,y,v=[])=>O.lado(p('poltrona',x,y),sala,v);
 assert.equal(s(1,4),1);assert.equal(s(8,4),3);assert.equal(s(5,3),0);assert.equal(s(5,6),2);
 assert.equal(s(5,5,[p('tv',5,2)]),2);assert.equal(s(5,3,[p('lareira',1,3)]),3);
 assert.equal(s(3,4,[p('tapete',6,4,2,1)]),1);
 // Uma peça sem parede nem alvo não perde a direção que alguém escolheu.
 assert.equal(lado('fogao',4,5,2,1,2),2);
});
test('A luneta aponta para fora da sala',()=>{
 assert.equal(lado('telescopio',4,2),1);assert.equal(lado('telescopio',0,5),2);assert.equal(lado('telescopio',9,5),0);
});
test('Ajustar troca largura por profundidade e continua encostado, ou deixa como estava',()=>{
 const aj=(q,livre)=>O.ajustar(q,sala,[],livre||(()=>true));
 const e=aj(p('sofa',0,5,2,1,0));assert.equal(e.rot,1);assert.equal(e.gx,0);assert.ok(Math.abs(e.gy-5)<=1);
 const d=aj(p('sofa',8,5,2,1,0));assert.equal(d.rot,3);assert.equal(d.gx,9);
 const cama=aj(p('cama',7,6,3,2,0));assert.deepEqual([cama.rot,cama.gx],[3,8]);
 // Uma peça já de lado volta a caber no fundo.
 const f=aj(p('livros',4,3,1,2,1));assert.deepEqual([f.rot,f.gy],[0,2]);
 // Meia-volta não pede espaço.
 assert.deepEqual(aj(p('sofa',4,7,2,1,0),()=>false),{gx:4,gy:7,rot:2});
 // Sem vaga: nada muda. Com uma vaga só, é ela.
 assert.deepEqual(aj(p('sofa',0,5,2,1,0),()=>false),{gx:0,gy:5,rot:0});
 assert.deepEqual(aj(p('sofa',0,5,2,1,0),(x,y)=>x===0&&(y===5||y===6)),{gx:0,gy:6,rot:1});
});
test('Ajustar nunca sai da sala, nunca invade e se repete sem mudar mais nada',()=>{
 for(const id of ['sofa','livros','cama','mesa','piano','espelho'])for(const [w,h] of [[1,1],[2,1],[3,1],[2,3],[1,2]])
  for(let x=0;x<=10-w;x++)for(let y=1+h;y<=7;y++){
   const ocupado=(a,b)=>a===4&&b===5||a===1&&b===4,q=p(id,x,y,w,h,0);
   const r=O.ajustar(q,sala,[],(a,b)=>!ocupado(a,b)),gira=r.rot%2;
   const W=gira?h:w,H=gira?w:h;
   if(!gira){assert.deepEqual([r.gx,r.gy],[x,y]);continue}
   assert.ok(r.gx>=0&&r.gx+W<=10&&r.gy<=7&&r.gy-H+1>=2,id);
   if(W!==w)for(let a=r.gx;a<r.gx+W;a++)for(let b=r.gy;b>r.gy-H;b--)assert.ok(!ocupado(a,b));
   // Um sofá solto também gira, para olhar o meio da sala.
   if(x===0||x+w===10)assert.ok(r.rot===1?r.gx===0:r.gx+W===10);
   const nova=p(id,r.gx,r.gy,W,H,r.rot);
   if(O.lado(nova,sala,[])===r.rot)assert.deepEqual(O.ajustar(nova,sala,[],()=>true),{gx:r.gx,gy:r.gy,rot:r.rot});
  }
});
test('Bancos da praça olham para o caminho ou a água mais perto',()=>{
 const mapa=(...c)=>(x,y)=>c.some(([a,b])=>a===x&&b===y);
 assert.equal(O.caminho(5,5,mapa([5,8])),0);assert.equal(O.caminho(5,5,mapa([7,5])),1);
 assert.equal(O.caminho(5,5,mapa([5,3])),2);assert.equal(O.caminho(5,5,mapa([3,5],[5,9])),3);
 assert.equal(O.caminho(5,5,()=>false),0);
});
test('Nas casas dos moradores nada se sobrepõe nem tampa a porta',()=>{
 for(const h of B.homes){
   const {props}=B.interior(h,[],[]),vistas=new Set();
   for(const [id,x,y,w=1,d=1] of props)for(let a=x;a<x+w;a++)for(let b=y;b>y-d;b--){
     assert.ok(a>=0&&a<10&&b>=2&&b<8,h.id+id);
     assert.ok(!(b>=6&&a>=3&&a<=5),h.id+id);
     const k=a+','+b;assert.ok(!vistas.has(k),h.id+' '+id+k);vistas.add(k);
   }
 }
});
