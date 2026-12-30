// Cadência dos tabuleiros. Aparelhos rápidos desenham a cada quadro da tela;
// os lentos voltam sozinhos para um intervalo maior, sem engasgar o toque.
const Ritmo47=(()=>{
 let custo=5;
 const relogio=()=>typeof performance==='undefined'?0:performance.now();
 const intervalo=(ativo=true)=>custo<8?(ativo?12:28):custo<15?(ativo?28:44):ativo?40:78;
 function medir(fn){const a=relogio();fn();const d=relogio()-a;custo+=(Math.min(d,60)-custo)*.08}
 return {intervalo,medir,get custo(){return custo}};
})();
if(typeof globalThis!=='undefined')globalThis.Ritmo47??=Ritmo47;
// Mãozinha. Cada jogo informa qual é o próximo gesto (uma lista de pontos no
// espaço do próprio tabuleiro) e esta camada desenha a mão fazendo o movimento.
// Os testes usam os mesmos gestos para jogar todos os níveis até o fim, assim a
// dica nunca ensina um movimento que o jogo não aceita.
const Guia47=(()=>{
 const tau=Math.PI*2;
 // Um arco com passos curtos. voltas>0 gira no sentido dos ponteiros.
 function arco(cx,cy,rx,ry=rx,voltas=1,inicio=-Math.PI/2){
   const n=Math.max(2,Math.ceil(Math.abs(voltas)*18));
   return Array.from({length:n+1},(_,i)=>{
     const a=inicio+voltas*tau*i/n;
     return [cx+rx*Math.cos(a),cy+ry*Math.sin(a)];
   });
 }
 // Percorre marcas. Uma marca sozinha vira uma passada curta sobre ela.
 function passar(pontos,folga=34){
   if(!pontos.length)return null;
   if(pontos.length>1)return pontos;
   const [x,y]=pontos[0];
   return [[x-folga,y],[x,y],[x+folga,y]];
 }
 function esfregar([x,y],r=36,vezes=6){
   return Array.from({length:vezes+1},(_,i)=>[x+(i%2?r:-r),y+(i%2?5:-5)]);
 }
 const segurar=(p,ms=700)=>Object.assign([p],{segurar:ms});
 // Converte pontos do tabuleiro em posições da tela.
 function naTela({el,w=720,h=480},[x,y]){
   const r=el.getBoundingClientRect();
   return [r.left+x*r.width/w,r.top+y*r.height/h];
 }
 const comprimento=p=>p.reduce((s,q,i)=>i?s+Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1]):0,0);
 function posicao(p,u){
   if(p.length===1)return p[0];
   let falta=u*comprimento(p);
   for(let i=1;i<p.length;i++){
     const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);
     if(falta<=d||i===p.length-1){
       const f=d?Math.min(1,falta/d):1;
       return [p[i-1][0]+(p[i][0]-p[i-1][0])*f,p[i-1][1]+(p[i][1]-p[i-1][1])*f];
     }
     falta-=d;
   }
 }
 const mao='<svg viewBox="0 0 64 72" aria-hidden="true"><path d="M24 8c0-7 10-7 10 0v22l3-1c0-6 9-6 9 0v2c1-5 9-5 9 1v2c2-4 8-3 8 2v14c0 12-8 20-20 20h-4c-8 0-12-3-16-9L10 44c-4-6 3-12 8-7l6 6Z" fill="#fff" stroke="#5b2a4f" stroke-width="4" stroke-linejoin="round"/></svg>';
 // A mão é um elemento só, reaproveitado. Não recebe toque nenhum.
 function criar({tela,sessao,pausado,falar,fps}){
   let no=null,rastro=null,inicio=0,gesto=null,ultimo=0,turno=null,vez=0,visto=null,pedido=false;
   const espera=()=>pedido?0:turno?.pressa52?(vez?3200:1500):vez?9000:turno?.level===1&&!turno.earned?3600:6500;
   function apagar(){if(no)no.hidden=true;gesto=null;visto=null;pedido=false}
   function mexeu(){ultimo=performance.now();apagar()}
   tela.addEventListener('pointerdown',e=>{
     if(e.target.closest?.('#dica47'))return;
     vez=0;mexeu();
   },true);
   tela.addEventListener('pointermove',e=>{if(e.buttons)ultimo=performance.now()},true);
   function montar(){
     if(no?.isConnected)return;
     no=document.createElement('div');no.id='mao47';no.hidden=true;
     no.innerHTML='<i></i>'+mao;tela.appendChild(no);
   }
   function pedir(){
     const g=sessao();
     if(!g||g.lock||g.finished)return;
     apagar();pedido=true;ultimo=-1e9;
     falar?.(g.line);
   }
   function quadro(agora){
     const g=sessao();
     if(g!==turno){turno=g;vez=0;ultimo=agora;apagar()}
     if(!g||g.finished||g.lock||pausado()||document.hidden){if(!g?.lock)ultimo=agora;if(no&&!no.hidden)apagar();return}
     if(!g.gesto){return}
     if(!gesto){
       if(agora-ultimo<espera())return;
       const novo=g.gesto();
       if(!novo?.p?.length)return;
       montar();gesto=novo;inicio=agora;no.hidden=false;visto=JSON.stringify(novo.p[0]);
     }
     const pts=gesto.p.map(p=>gesto.cliente?p:naTela(gesto,p));
     const so=pts.length===1,dur=so?(gesto.p.segurar?1500:1000):Math.min(2600,Math.max(900,comprimento(pts)*3.4));
     const ciclo=dur+620,t=agora-inicio,volta=Math.floor(t/ciclo);
     if(volta>=(so?4:3)){vez++;ultimo=agora;apagar();return}
     const q=t%ciclo,u=Math.max(0,Math.min(1,(q-260)/dur)),suave=u*u*(3-2*u);
     const [x,y]=posicao(pts,so?0:suave);
     const aperta=so?(gesto.p.segurar?u>.05&&u<.95:Math.sin(u*Math.PI*2)>.1):u>0&&u<1;
     const some=q<200?q/200:q>dur+400?Math.max(0,(ciclo-q)/220):1;
     no.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';
     no.style.opacity=some.toFixed(2);
     no.classList.toggle('aperta47',aperta);
   }
   return {quadro,pedir,mexeu};
 }
 return {arco,passar,esfregar,segurar,naTela,posicao,criar};
})();
if(typeof module!=='undefined')module.exports=Guia47;
