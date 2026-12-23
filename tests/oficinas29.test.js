// Exercita as coordenadas do tabuleiro lógico nas duas formas de interação.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const O=vm.runInNewContext(fs.readFileSync('js/oficinas29.js','utf8')+';Oficinas29',{Familia:{dogs:['una','joe','kurt']}});
for(const id of O.keys)test('Família • '+O.catalog[id][0]+' aceita toques e gestos e só termina uma vez',()=>{
 for(let variation=0;variation<12;variation++){
   let seed=(variation+1)*54377;
   const g=O.create(id,()=>((seed=seed*16807%2147483647)/2147483647));
   const drag=variation%2;
   let wins=0;
   function act(pt,phase){
     const r=O.act(g,...pt,phase);
     assert.notEqual(r,'miss',id+' '+phase+' '+pt+' '+O.prompt(g));
     if(r==='wait'){
       g.wait=true;const n=g.n;
       assert.equal(O.act(g,...pt,'start'),undefined);
       assert.equal(g.n,n);O.resume(g);
     }
     if(r==='win')wins++;
   }
   const tap=(p,q=p)=>{act(p,'start');if(p!==q)act(q,'move');act(q,'end')};
   const sweep=points=>{
     if(!drag){for(const p of points)tap(p);return}
     act(points[0],'start');for(const p of points.slice(1))act(p,'move');act(points.at(-1),'end');
   };
   const supply=i=>[141+219*i,394],from=k=>supply(g.order.indexOf(k));
   if(g.points)sweep(g.points);
   else switch(id){
     case 'tijolos':
       for(const p of [[204,268],[360,268],[516,268],[280,168],[436,168]])tap(drag?[360,405]:p,p);
       break;
     case 'encaixe':
       for(const [k,p] of [[0,[196,202]],[1,[357,245]],[2,[518,202]]]){
         if(drag)tap(from(k),p);else{tap(from(k));tap(p)}
       }break;
     case 'parede':sweep(Array.from({length:8},(_,i)=>[182+i%4*119,167+111*Math.floor(i/4)]));break;
     case 'hortinha':
       for(const x of [141,571])tap([x,278],drag?[360,296]:undefined);
       tap([358,225],drag?[358,31]:undefined);break;
     case 'pao':case 'discos':
       for(const x of [573,147,573])tap(drag?[340,240]:[x,241],[x,241]);
       if(id==='pao')tap([358,231]);break;
     case 'batedeira':case 'perfumaria':case 'camadas':
       for(let n=0;n<3;n++){
         const k=id==='camadas'?2-n:n;
         tap(from(k),drag?(id==='perfumaria'?[141+219*k,188]:[360,190]):undefined);
       }
       if(id==='batedeira'){
         if(drag)sweep(Array.from({length:33},(_,i)=>[359+84*Math.cos(i/4),238+84*Math.sin(i/4)]));
         else for(let i=0;i<3;i++)tap([360,238]);
       }break;
     case 'acucar':sweep([[186,237],[277,218],[360,241],[443,218],[531,237]]);break;
     case 'rosquinhas':tap(supply(g.value));tap(supply(g.next));break;
     case 'vestir':tap(supply(g.value));break;
     case 'circuito':for(const k of g.order)tap(supply(k));break;
     case 'banhoPet':sweep([[280,181],[425,182],[351,301]]);tap([587,175]);break;
     case 'luz':tap(from(1));tap(drag?[222,315]:[495,316],[495,316]);tap(supply(g.value));break;
     case 'carga':
       for(let i=0;i<g.value+2;i++)tap([133,386],drag?[446,167]:undefined);
       tap([586,386]);break;
     default:assert.fail(id);
   }
   assert.equal(g.won,true,id);assert.equal(wins,1,id);
   tap([360,238]);assert.equal(wins,1);
 }
});
