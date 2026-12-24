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
 for(const [text,id] of [['Toque na borboleta lilás.','Lilás'],['Passe a esponja nas manchas da Una.','banhoPet'],['Segure o botão vermelho até o arco 1.','voo'],['Arraste a semente até a terra.','hortinha'],['Olhe lá fora. Como está o tempo?','tempo']]){
   assert.equal(Locucao39.key(text),id);
 }
 assert.equal(Locucao39.key('Quanto é 3 mais 2?'),undefined);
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
