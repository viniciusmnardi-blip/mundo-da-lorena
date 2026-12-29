const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');

function tela(){
 const log=[];
 return new Proxy({log,globalAlpha:1},{get(alvo,k){
   if(k in alvo)return alvo[k];
   return (...args)=>{
     if(/Gradient$/.test(k))return {addColorStop(){}};
     for(const v of args)if(typeof v==='number')assert.ok(Number.isFinite(v),k);
     log.push([k,...args]);
   };
 }});
}
function vila(){
 const feitos=[];
 const doc={createElement:()=>{const g=tela(),cv={getContext:()=>g,g};feitos.push(cv);return cv}};
 const code=['volume','bairro','arquitetura','paisagem','parque','vilapoly'].map(f=>fs.readFileSync('js/'+f+'.js','utf8')).join('\n');
 return {...vm.runInNewContext(code+';({Parque,Ruas,Arquitetura,Paisagem})',{document:doc}),feitos};
}

test('Ruas • cada calçamento é pintado uma vez e emenda com ele mesmo',()=>{
 const {Ruas}=vila();
 for(const nome of ['mel','rosa','laje']){
   const a=Ruas.azulejo(nome);
   assert.equal(a,Ruas.azulejo(nome));
   assert.deepEqual([a.width,a.height],[256,256]);
   // Toda pedra que passa da borda direita reaparece inteira na esquerda.
   const pedras=a.g.log.filter(([k])=>k==='roundRect').slice(1);
   for(const [,x,y,w,h] of pedras){
     assert.ok(y>=0&&y+h<=256.01,nome);
     if(x+w>256.01)assert.ok(pedras.some(([,u,v,q])=>Math.abs(u-(x-256))<1e-6&&v===y&&q===w),nome);
   }
 }
});

test('Ruas • faixas ficam no calçamento e longe da água',()=>{
 const {Ruas,Paisagem}=vila();
 for(const [x,y,w,h] of Ruas.faixas){
   const u=x+w/2,v=y+h/2;
   assert.ok(Paisagem.route(u,v)<0,[u,v].join());assert.ok(Paisagem.water(u,v)>.5);
 }
});

test('Ruas • a luz dos postes só aparece ao anoitecer e só perto da tela',()=>{
 const {Ruas}=vila(),dia=tela(),longe=tela(),noite=tela();
 Ruas.luz(dia,0,0,84*16,84*16,0);assert.equal(dia.log.length,0);
 Ruas.luz(longe,30*16,40*16,64,64,1);assert.equal(longe.log.filter(([k])=>k==='drawImage').length,0);
 Ruas.luz(noite,0,0,84*16,90*16,1);
 assert.equal(noite.log.filter(([k])=>k==='drawImage').length,Ruas.postes.length);
});

test('Ruas • o varal cobre os vãos sem buraco e clareia quando a Lolo passa atrás',()=>{
 const {Ruas}=vila(),lista=[],p={fx:20,fy:20};
 Ruas.varais(lista,()=>p);
 assert.equal(lista.length,9);
 for(let i=1;i<9;i++)assert.equal(lista[i].x0,lista[i-1].x1);
 const a=tela();lista[0].draw(a);assert.equal(a.globalAlpha,1);
 p.fx=61;p.fy=18;
 const b=tela();lista[0].draw(b);assert.ok(b.globalAlpha<.5);
});
