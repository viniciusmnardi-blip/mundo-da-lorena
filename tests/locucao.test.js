const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {Falas39,Locucao39}=vm.runInNewContext(['js/falas.js','js/locucao.js'].map(n=>fs.readFileSync(n,'utf8')).join('\n')+'\n;({Falas39,Locucao39})');
test('Som • as quatro regiões têm temas diferentes e cada fala tem um intervalo exclusivo',()=>{
 const stat=name=>fs.statSync('assets/sons/'+name+'.mp3').size;
 assert.equal(new Set(['vila','castelo','lago','festa'].map(stat)).size,4);
 const cues={};
 for(const [key,[file,start,len,words]] of Object.entries(Falas39)){
   assert.ok(len>0&&start>=0&&words.length>3,key);
   (cues[file]??=[]).push([start,start+len]);
   assert.ok(Locucao39.key(words),key);
 }
 for(const [name,parts] of Object.entries(cues)){
   const seconds=stat('voz-'+name)*8/64000;
   let end=0;
   for(const [from,to] of parts.sort((a,b)=>a[0]-b[0])){
     assert.ok(from>=end&&to<=seconds,name);end=to;
   }
 }
 for(const [text,id] of [['Toque na borboleta lilás.','Lilás'],['Passe a esponja nas manchas da Una.','banhoPet'],['Arraste a semente até a terra.','hortinha'],['Olhe lá fora. Como está o tempo?','tempo']]){
   assert.equal(Locucao39.key(text),id);
 }
 assert.equal(Locucao39.key('Quanto é 3 mais 2?'),undefined);
 // As gravações do piloto automático não podem mais tocar no carrinho nem no drone.
 for(const id of ['voo','pista'])assert.equal(Locucao39.guide(id),undefined);
 for(const t of ['Empurre a alavanca para virar o carrinho.','Agora segure ACELERA para andar.','Siga as estrelas até a bandeira 1.','Segure a RÉ para sair do canto.'])assert.equal(Locucao39.key(t),undefined);
});
test('Narração • não sobrepõe falas, reaproveita o áudio e cancela o carregamento quando o painel fecha',async()=>{
 const pending=[],spoken=[],released=[],events=[];
 let on=true;
 const next=()=>new Promise(r=>setImmediate(r));
 const ac={
  decodeAudioData:async()=>({duration:120}),
  createBufferSource:()=>({connect(){},disconnect(){},start(...args){spoken.push(args)},stop(){released.push('parou')}})
 };
 const reader=Locucao39.create({ctx:()=>ac,fetchFile:url=>new Promise(r=>pending.push(()=>r({ok:true,arrayBuffer:async()=>url}))),enabled:()=>on,volume:len=>events.push(len)});
 const speak=id=>reader.play(id,()=>events.push('erro'),()=>{});
 speak('tijolos');speak('inicio');assert.equal(pending.length,2);
 pending.pop()();await next();pending.pop()();await next();
 assert.deepEqual(spoken,[[0,...Falas39.inicio.slice(1,3)]]);
 speak('volta');await next();assert.equal(spoken.length,2);assert.equal(pending.length,0);
 assert.equal(released.length,1);
 speak('fios');reader.stop();pending.pop()();await next();assert.equal(spoken.length,2);
 speak('flor');on=false;pending.pop()();await next();assert.equal(spoken.length,2);
 assert.equal(events.length,2);
});
test('Narração • falha de rede devolve a instrução ao leitor uma vez e o banco pode carregar depois',async()=>{
 let reads=0,fallback=0;
 const voice=Locucao39.create({ctx:()=>({decodeAudioData(){},createBufferSource(){}}),enabled:()=>true,fetchFile:async()=>{reads++;return {ok:false}}});
 for(let i=1;i<=2;i++){
  voice.play('inicio',()=>fallback++,()=>{});
  await new Promise(r=>setImmediate(r));assert.equal(fallback,i);assert.equal(reads,i);
 }
});
test('Banho • todas as dicas têm uma gravação apropriada para cada etapa',()=>{
 const Banho42=vm.runInNewContext(fs.readFileSync('js/banho42.js','utf8')+';Banho42');
 for(let i=1;i<=5;i++){
   const g=Banho42.create(i);
   for(const cue of ['torneira42','brinquedo','esponja42','ducha','secar','pente42']){
     if(g.step===1){
       for(const toy of g.needs){
         assert.equal(Locucao39.key(Banho42.prompt(g)),toy===0?'patinho42':'ajuda');
         g.toys.push(toy);
       }
     }else assert.equal(Locucao39.key(Banho42.prompt(g)),cue);
     g.step++;
   }
 }
 assert.equal(Locucao39.key('Vamos pôr a mesa? Escolha um lanche.'),'prato42');
 assert.equal(Locucao39.key('Cupcake na mesa!'),'mesa42');
 assert.equal(Locucao39.key('Passe a esponja nas manchas do Teslinha.'),'banhoPet');
});
test('Voz • a abertura original toca sem filtro e o tratamento de outra fala é desligado ao sair',async()=>{
 const live=new Set(),end=[],shelves=[],volume=[];
 function part(){return {connect(){live.add(this)},disconnect(){live.delete(this)}}}
 const audio={decodeAudioData:async()=>({duration:90}),destination:{},
   createBufferSource:()=>({...part(),start(){end.push(this.onended)},stop(){}}),
   createGain(){const gain={};volume.push(gain);return {...part(),gain}},
   createBiquadFilter(){const node={...part(),frequency:{},gain:{}};shelves.push(node);return node}
 };
 const voice=Locucao39.create({ctx:()=>audio,fetchFile:async()=>({ok:true,arrayBuffer:async()=>null}),enabled:()=>true,volume(){}});
 const done=[],speak=async id=>{
   voice.play(id,()=>assert.fail(id),()=>done.push(id));
   await new Promise(r=>setImmediate(r));
 };
 await speak('inicio');assert.equal(live.size,1);end.pop()();assert.equal(live.size,0);
 await speak('teslinha42');assert.equal(live.size,3);
 assert.equal(shelves[0].type,'highshelf');assert.equal(shelves[0].gain.value,Falas39.teslinha42[5]);
 assert.equal(volume[0].value,10**(Falas39.teslinha42[4]/20));
 voice.stop();assert.equal(live.size,0);end.pop()();assert.deepEqual(done,['inicio']);
 for(const [id,[,,,words,db,eq]] of Object.entries(Falas39)){
   assert.ok(words&&Math.abs(db)<=4&&Math.abs(eq)<=2.8,id);
 }
});
test('Guia falado • gestos específicos e misturas a partir do segundo nível',()=>{
 assert.equal(Locucao39.guide('pintar',1),'pintar');
 assert.equal(Locucao39.guide('pintar',2),'misturar43');
 for(const [line,id] of [
  ['Carimbe a carta para o Vovô. Toque ou arraste o carimbo.','selar43'],
  ['Toque no coração para fechar a pulseira.','fechar43'],
  ['Puxe o pente para baixo.','pentetear43'],
  ['Leve a chave até o parafuso aceso.','garagem43'],
  ['Toque na caminhonete para partir.','pronto43'],
  ['Esfregue a areia na estrela.','cavar43']
 ])assert.equal(Locucao39.key(line),id);
});

test('As 26 orientações da 4.4 chamam a gravação correta e a massa pronta começa pelo molde',()=>{
 const clips=Object.entries(Falas39).filter(([,v])=>v[0]==='guia44');
 assert.equal(clips.length,26);
 for(const [id,row] of clips)assert.equal(Locucao39.key(row[3]),id);
 for(let i=1;i<=5;i++)assert.equal(Locucao39.guide('rosquinhas',i),i<3?'furar':'farinha');
 const B=require('../js/bosque44'),g=B.make(()=>.29,5);
 const check=()=>assert.ok(Locucao39.key(B.prompt(g)),B.prompt(g));
 check();g.n++;check();g.n++;
 for(const p of g.queue){g.queue[0]=p;check()}
 for(const task of ['leaves','tent','bridge','chest','walk']){g.task=task;check()}
});
test('Passeio e brincadeiras • as 15 orientações novas usam a gravação correspondente',()=>{
 const ids='chuva45 sol45 neve45 bandeira45 agua45 sombra45 casa45 cortina45 velas45 roupa45 perfume45 passeio45 cheguei45 caminho45 troca45'.split(' ');
 for(const id of ids){
   const [file,,,text]=Falas39[id];
   assert.equal(file,'guia45');
   assert.equal(Locucao39.key(text),id);
 }
});
