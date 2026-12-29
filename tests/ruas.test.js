const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const Planta51=require('../js/planta51');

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
 const code=['planta51','volume','bairro','arquitetura','estradas','paisagem','parque','vilapoly'].map(f=>fs.readFileSync('js/'+f+'.js','utf8')).join('\n');
 return {...vm.runInNewContext(code+';({Parque,Ruas,Estradas,Arquitetura,Paisagem})',{document:doc}),feitos};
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

// Um traçado qualquer, diferente do da vila: a pintura não conhece coordenadas.
const outro={W:40,H:40,edges:[[2,8,38,10,.8,'pedra'],[18,9,20,24,.6,'pedra'],[2,23,38,25,.6,'terra'],[6,24,8,36,.5,'terra']],
 trails:[[1.6,[[7,34],[14,32],[22,35],[34,24]]]],clearings:[[7,30,1.9]],passeio:{x:28,y:16,rx:6,ry:3.4,w:1.8}};

test('Ruas • a pedra recua até a beira da terra e acaba reta nela',()=>{
 const {Ruas,Estradas}=vila(),p=Ruas.planta(outro);
 // A rua em pé terminava dentro da estrada de terra; agora para na beira.
 assert.ok(Estradas.le(p.rua,19,22.8)<0);assert.ok(Estradas.le(p.rua,19,23.3)>0);
 for(const x of [18.15,19.85])assert.ok(Estradas.le(p.rua,x,22.85)<.02,'canto reto');
 assert.ok(Estradas.le(p.chao,19,24)<-.8,'a terra segue inteira');
 assert.equal(Ruas.tipo([2,8,38,10,.8,'terra']),'terra');
});

test('Ruas • todo o chão é pintado em qualquer traçado, com rio e praia',()=>{
 const {Ruas,Estradas}=vila(),agua=(x,y)=>Math.abs(x-31)-.8,praia=(x,y)=>Math.hypot(x-28,y-16)-2;
 for(const extra of [{},{agua,praia},{agua,praia,estrada:{linhas:[[[2,30],[12,30],[20,38]]],largura:2,patio:[1,28,5,31,.5]}}]){
   const c=tela(),p=Ruas.planta({...outro,...extra});
   Ruas.chaoDeTerra(c,p);Estradas.areia(c,p,praia);Ruas.chaoDePedra(c,p);Ruas.beiradas(c,()=>false,p);
   Estradas.cabeceira(c,[29,23,4,false],extra.agua);
   assert.ok(p.borda.length&&p.leito.length&&p.bocas.length&&p.guias.length);assert.ok(c.log.length>500);
   // Soleira só na boca da terra; guia nunca atravessa uma delas.
   for(const g of p.guias)for(const [x,y,tx,ty] of g.slice(1,-1))assert.ok(Estradas.le(p.chao,x-ty*.36,y+tx*.36)>-.25);
   if(extra.agua)for(const l of p.leito)for(const [x,y] of l)assert.ok(agua(x,y)>-.1,'pedra não entra no rio');
 }
});

test('Ruas • na vila, toda rua da malha de passos está pintada',()=>{
 const {Ruas,Estradas,Paisagem,Parque}=vila();
 const p=Ruas.planta({W:84,H:85,edges:Paisagem.edges,trails:Paisagem.trails,clearings:Parque.clearings,yards:Parque.yards,agua:Paisagem.water});
 for(const [x,y,u,v] of Paisagem.edges){const a=(x+u)/2,b=(y+v)/2;if(Paisagem.water(a,b)>0)assert.ok(Estradas.le(p.chao,a,b)<0,[a,b].join())}
 for(const [,pts] of Paisagem.trails)for(const [a,b] of pts)if(Paisagem.water(a,b)>.2)assert.ok(Estradas.le(p.chao,a,b)<.1,[a,b].join());
});

test('Ruas • avenidas de terra têm todas a mesma largura e os caminhos de jardim são mais finos',()=>{
 const {Ruas,Estradas,Paisagem,Parque}=vila();
 const p=Ruas.planta({W:84,H:85,edges:Paisagem.edges,trails:Paisagem.trails,clearings:Parque.clearings,yards:Parque.yards,passeio:Planta51.passeio,agua:Paisagem.water});
 const mede=(x,y,dx,dy)=>{let n=0;for(let s=-3;s<3;s+=.01)if(Estradas.le(p.chao,x+dx*s,y+dy*s)<0)n+=.01;return n};
 for(const [x,y] of [[18,33],[18,46],[79,34],[79,46],[42.5,55],[16,72],[40,72],[64,66],[64,74]])assert.ok(Math.abs(mede(x,y,1,0)-2)<.14,'descida '+x+','+y+' '+mede(x,y,1,0));
 for(const [x,y] of [[24,40],[70,52],[34,52],[58,59]])assert.ok(Math.abs(mede(x,y,0,1)-2)<.14,'avenida '+x+','+y);
 for(const [x,y] of [[24,65.6],[35,65.6],[68,69.1]])assert.ok(mede(x,y,0,1)<1.4,'caminho '+x+','+y);
 // O calçadão emenda com a alameda no norte e no sul, sem grama no meio.
 for(let y=31;y<33;y+=.1)assert.ok(Estradas.le(p.chao,42.5,y)<0);
 for(let y=47.2;y<51;y+=.1)assert.ok(Estradas.le(p.chao,42.5,y)<0,'sul '+y);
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
 Ruas.luz(longe,40*16,38*16,64,64,1);assert.equal(longe.log.filter(([k])=>k==='drawImage').length,0);
 Ruas.luz(noite,0,0,84*16,90*16,1);
 assert.equal(noite.log.filter(([k])=>k==='drawImage').length,Ruas.postes.length);
});

test('Ruas • o varal cobre os vãos sem buraco e clareia quando a Lolo passa atrás',()=>{
 const {Ruas}=vila(),lista=[],p={fx:20,fy:20};
 Ruas.varais(lista,()=>p);
 assert.equal(lista.length,15);
 for(let i=1;i<15;i++)if(i%3)assert.equal(lista[i].x0,lista[i-1].x1);
 const [vx,vy]=Planta51.varais[0];
 const a=tela();lista[0].draw(a);assert.equal(a.globalAlpha,1);
 p.fx=vx+2;p.fy=vy;
 const b=tela();lista[0].draw(b);assert.ok(b.globalAlpha<.5);
});
