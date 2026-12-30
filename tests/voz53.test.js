const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const Voz53=require('../js/voz53.js');
const raiz=path.join(__dirname,'..'),Falas53=new Function(fs.readFileSync(raiz+'/js/falas53.js','utf8')+';return Falas53')();
const tem=k=>Object.hasOwn(Falas53.i,k),faltam=t=>Voz53.roteiro(t,tem).faltam;
test('Voz • uma narradora só: o jogo nunca chama a voz do aparelho nem as gravações antigas',()=>{
 const codigo=[fs.readFileSync(raiz+'/index.html','utf8'),...fs.readdirSync(raiz+'/js').filter(f=>f.endsWith('.js')).map(f=>fs.readFileSync(raiz+'/js/'+f,'utf8'))].join('\n');
 assert.doesNotMatch(codigo,/speechSynthesis|SpeechSynthesisUtterance|LorenaVoz\.say|Falas39|Locucao39/);
 const sons=fs.readdirSync(raiz+'/assets/sons').filter(f=>f.startsWith('voz'));
 assert.deepEqual(sons.map(f=>f.replace('.mp3','')).sort(),[...Falas53.b].sort());
});
test('Voz • cada gravação ocupa um trecho próprio do banco e começa num quadro de MP3',()=>{
 const usados=Falas53.b.map(()=>[]);
 for(const [k,[b,i,n]] of Object.entries(Falas53.i)){assert.ok(n>400,k);usados[b].push([i,i+n])}
 usados.forEach((lista,b)=>{
   const d=fs.readFileSync(raiz+'/assets/sons/'+Falas53.b[b]+'.mp3');let fim=0;
   assert.ok(d.length<700*1024,Falas53.b[b]);
   for(const [i,f] of [...new Map(lista.map(x=>[x[0],x])).values()].sort((a,c)=>a[0]-c[0])){assert.equal(i,fim);assert.equal(d[i],0xff);assert.equal(d[i+1]&0xe0,0xe0);fim=f}
   assert.equal(fim,d.length);
 });
});
test('Voz • o texto da tela vira fala sem figurinhas, placar nem setas',()=>{
 assert.equal(Voz53.limpo('🌙 Hora de dormir • 2/3'),'Hora de dormir. 2 de 3');
 assert.equal(Voz53.aviso('⭐ Figurinha nova: Bolo · +5 🪙'),'Figurinha nova: Bolo.');
 assert.equal(Voz53.limpo('No empório, cada unidade vale 1 🪙.'),'No empório, cada unidade vale 1 moeda.');
 assert.deepEqual(Voz53.frases('Oi, Lorena! Vamos brincar?'),['Oi, Lorena!','Vamos brincar?']);
 assert.equal(Voz53.chave('OLÁ,  Lorena!'),'olá lorena');assert.equal(Voz53.chave('Vamos?'),'vamos?');
});
test('Voz • um ou uma: vale a primeira palavra do nome',()=>{
 for(const [n,q] of [['TAPETE ROSA','um tapete rosa'],['CAMA','uma cama'],['GUARDA-ROUPA','um guarda-roupa'],['ÁRVORE','uma árvore'],['FLORES','flores']])assert.equal(Voz53.um(n),q);
});
test('Voz • frase com número junta trechos e frase desconhecida fica muda',()=>{
 const t=new Set(['você tem','37 moedas','oi lorena']),q=k=>t.has(k);
 assert.deepEqual(Voz53.juntar('você tem 37 moedas',q),['você tem','37 moedas']);
 const r=Voz53.roteiro('Oi, Lorena! Frase que ninguém gravou.',q);
 assert.deepEqual(r.partes.map(p=>p[0]),['oi lorena']);assert.deepEqual(r.faltam,['Frase que ninguém gravou.']);
});
function aparelho(){
 const log=[],pend=[],nos=[];
 const ac={currentTime:0,destination:{},decodeAudioData:async b=>({duration:b.byteLength/1000}),
  createBufferSource(){const n={connect(){},disconnect(){n.solto=true},start(t){log.push(+t.toFixed(2))},stop(){n.parou=true}};nos.push(n);return n}};
 return {log,pend,nos,ac,buscar:src=>new Promise(r=>pend.push(()=>r({ok:true,arrayBuffer:async()=>new ArrayBuffer(9000)})))};
}
const respira=()=>new Promise(r=>setTimeout(r,5));
test('Voz • não sobrepõe falas, cancela ao fechar e o comentário espera a instrução',async()=>{
 const a=aparelho(),falas={b:['x','y'],i:{'um dois três':[0,0,1000],'quatro cinco seis':[1,0,2000]}};let on=true,fim=0;
 const v=Voz53.criar({falas,ctx:()=>a.ac,buscar:a.buscar,ligada:()=>on,volume(){},fim:()=>fim++});
 v.falar('Um dois três.');v.falar('Quatro cinco seis.');assert.equal(a.pend.length,2);
 a.pend.forEach(f=>f());await respira();
 assert.equal(a.nos.length,1,'só a última fala toca');assert.ok(v.falando());
 v.depois('Um dois três.');await respira();assert.equal(a.nos.length,1,'espera a vez');
 a.nos[0].onended();await respira();assert.equal(a.nos.length,2);
 v.calar();assert.ok(a.nos[1].parou&&!v.falando());
 v.falar('Um dois três. Quatro cinco seis.');await respira();
 assert.deepEqual(a.log.slice(-2),[.02,1.18],'as frases tocam em sequência');
 v.calar();on=false;assert.equal(v.falar('Um dois três.'),false);
});
test('Voz • falha de leitura não trava e o banco pode ser lido de novo',async()=>{
 let n=0,fim=0;const v=Voz53.criar({falas:{b:['x'],i:{'oi lorena':[0,0,10]}},ctx:()=>({decodeAudioData(){}}),ligada:()=>true,buscar:async()=>{n++;return {ok:false}},fim:()=>fim++});
 for(let i=1;i<=2;i++){v.falar('Oi, Lorena!');await respira();assert.equal(n,i);assert.equal(fim,i);assert.equal(v.falando(),false)}
});
test('Voz • abertura, nomes dos jogos, instruções e agradecimentos estão gravados',()=>{
 for(const t of ['Oi, Lorena! Toque no chão pra andar. Para entrar, vá até a porta.','Oi, Lorena! Vamos brincar?','Quem você quer visitar?','Você ganhou 7 moedas!','Você tem 58 moedas!','Desafio surpresa!','Quase! Vamos tentar de novo?','Monte BOLA. Procure BO.','Quanto é 6 mais 3?','Arraste a carta até a letra M.','Boa noite, Lorena! zzz','Vamos fazer as missões de hoje?'])assert.deepEqual(faltam(t),[],t);
});
