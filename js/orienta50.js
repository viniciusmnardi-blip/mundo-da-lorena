/* Para que lado cada móvel olha. Só contas: sem desenho, sem salvar e sem conhecer
   o castelo. rot 0 olha para a frente da sala (+y), 1 para +x, 2 para o fundo, 3 para -x.
   peca={id,gx,gy,w,h,rot?}: gy é a linha da FRENTE e a peça ocupa gy-h+1..gy.
   sala={x0,y0,x1,y1}: casas úteis, inclusivas. */
const Orienta50=(()=>{
 const lista=s=>new Set(s.split(' '));
 // Redondos, soltos ou com o mesmo desenho por todos os lados.
 const REDONDOS=lista('planta vasos vasinho flores flor girassol canteiro arbusto arvore arvorerosa pinheiro cogumelo pedra cerca fonte '+
   'regador cesto cesta cestaPiscina luminaria lanterna abajur lustre poste castical vela bola boia globo lua balao baloes bolo cupcake '+
   'presente pilha_caixas bagunca manequim ombrelone piquenique ninho trofeu43 barquinho42 casinhaD castelinho arcoiris '+
   'coroaReal lunar paleta madreperola folhinha sedan hatch pickup album51 cao51 borboletario51 globo51 carrossel51');
 // De costas para a câmera perdem a graça: só interessa a face da frente.
 const FACE=lista('espelho tv televisao quadro lousa cavalete vitrine vitrine_bolos potes_doces prateleira prateleira_sementes livros estante '+
   'louceiro toalhas guardaroupa armario geladeira fliper penteadeira teatrinho piano provador arara tenda relogio');
 const ASSENTOS=lista('cadeira poltrona banco pufe');
 const SALAS=lista('sofa sofa_vitrine poltrona espreguicadeira');
 const MESAS=lista('mesa mesa_cha mesinha escrivaninha penteadeira piano');
 const FOCOS=lista('tv televisao lareira');
 const tapete=id=>id.startsWith('tapete')||['coroaReal','lunar','paleta','madreperola','folhinha'].includes(id);
 const gira=id=>!REDONDOS.has(id)&&!tapete(id);
 const caixa=p=>{const w=p.w||1,h=p.h||1;return {x0:p.gx,x1:p.gx+w-1,y0:p.gy-h+1,y1:p.gy,cx:p.gx+w/2,cy:p.gy+1-h/2}};
 // Direção com o maior afastamento. No empate vale a que mostra o rosto do móvel.
 function rumo(dx,dy){
   if(Math.abs(dx)<.01&&Math.abs(dy)<.01)return 0;
   if(Math.abs(dy)>=Math.abs(dx))return dy>0?0:Math.abs(dy)>Math.abs(dx)?2:dx>0?1:3;
   return dx>0?1:3;
 }
 function contato(p,s){
   const a=caixa(p),esq=a.x0<=s.x0,dir=a.x1>=s.x1;
   return {fundo:a.y0<=s.y0,frente:a.y1>=s.y1,esq:esq&&!dir,dir:dir&&!esq};
 }
 // Mesa encostada na cadeira. Quinas não contam. Ganha a de maior lado em comum.
 function mesaAoLado(p,vizinhos){
   const a=caixa(p);let melhor=null;
   for(const v of vizinhos){
     if(!MESAS.has(v.id))continue;
     const b=caixa(v),x=Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0)+1,y=Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0)+1;
     let rot=null,n=0;
     if(x>0&&y===0){rot=b.y0>a.y1?0:2;n=x}
     else if(y>0&&x===0){rot=b.x0>a.x1?1:3;n=y}
     if(rot===null)continue;
     // Na mesma medida, a mesa centrada na cadeira é a dela.
     const nota=n*10-Math.abs(rot%2?a.cy-b.cy:a.cx-b.cx);
     if(!melhor||nota>melhor.nota)melhor={rot,nota};
   }
   return melhor&&melhor.rot;
 }
 function convivio(p,s,vizinhos){
   const a=caixa(p),perto=teste=>vizinhos.filter(v=>teste(v.id)).map(v=>caixa(v))
     .sort((b,c)=>Math.hypot(b.cx-a.cx,b.cy-a.cy)-Math.hypot(c.cx-a.cx,c.cy-a.cy))[0];
   const alvo=perto(id=>FOCOS.has(id))||perto(tapete)||{cx:(s.x0+s.x1+1)/2,cy:(s.y0+s.y1+1)/2};
   const dx=alvo.cx-a.cx,dy=alvo.cy-a.cy;
   // Em cima do próprio tapete ou no meio da sala não há para onde virar.
   return Math.max(Math.abs(dx),Math.abs(dy))<1?0:rumo(dx,dy);
 }
 function lado(peca,sala,vizinhos=[]){
   const {id}=peca,atual=((peca.rot||0)%4+4)%4;
   if(!gira(id))return atual;
   if(ASSENTOS.has(id)){
     const mesa=mesaAoLado(peca,vizinhos);
     if(mesa!=null)return mesa;
   }
   const c=contato(peca,sala);
   // A luneta espia para fora da sala, e o cano dela aponta para +x em rot 0.
   if(id==='telescopio')return c.fundo?1:c.esq?2:c.dir?0:c.frente?3:atual;
   if(c.fundo)return 0;
   if(c.esq)return 1;
   if(c.dir)return 3;
   if(c.frente)return FACE.has(id)?0:2;
   if(SALAS.has(id))return convivio(peca,sala,vizinhos);
   return atual;
 }
 // Gira e mantém a peça junto da parede. livre(x,y) já deve descontar a própria peça.
 function ajustar(peca,sala,vizinhos=[],livre=()=>true){
   const {gx,gy}=peca,w=peca.w||1,h=peca.h||1,antes=((peca.rot||0)%4+4)%4;
   const rot=lado(peca,sala,vizinhos),fica={gx,gy,rot:antes};
   // Meia-volta ou peça quadrada: ocupa as mesmas casas.
   if((rot-antes)%2===0||w===h)return {gx,gy,rot};
   const nw=h,nh=w,c=contato(peca,sala),a=caixa(peca);
   const vagas=[];
   for(let x=gx-2;x<=gx+w+1;x++)for(let y=gy-h-1;y<=gy+2;y++){
     const q={...peca,gx:x,gy:y,w:nw,h:nh,rot},b=caixa(q);
     if(b.x0<sala.x0||b.x1>sala.x1||b.y0<sala.y0||b.y1>sala.y1)continue;
     const dx=Math.abs(b.cx-a.cx),dy=Math.abs(b.cy-a.cy);
     if(dx>2||dy>2)continue;
     // Continuar na mesma parede é obrigatório.
     const d=contato(q,sala);
     if(c.fundo&&!d.fundo||!c.fundo&&(c.esq&&!d.esq||c.dir&&!d.dir))continue;
     if(!c.fundo&&!c.esq&&!c.dir&&c.frente&&!d.frente)continue;
     // Prefira o lugar em que a regra continua dando a mesma resposta.
     vagas.push({gx:x,gy:y,nota:dx+dy+(b.y1!==a.y1?.1:0)+(lado(q,sala,vizinhos)===rot?0:10)});
   }
   vagas.sort((p,q)=>p.nota-q.nota);
   for(const v of vagas){
     let cabe=true;
     for(let x=v.gx;cabe&&x<v.gx+nw;x++)for(let y=v.gy;y>v.gy-nh;y--)if(!livre(x,y)){cabe=false;break}
     if(cabe)return {gx:v.gx,gy:v.gy,rot};
   }
   return fica;
 }
 // Banco de praça: o caminho (ou o lago) mais próximo, com preferência pelo que está bem em frente.
 function caminho(x,y,passa,alcance=7){
   let melhor=null;
   for(let dy=-alcance;dy<=alcance;dy++)for(let dx=-alcance;dx<=alcance;dx++){
     const a=Math.abs(dx),b=Math.abs(dy);
     if(a===b||!passa(x+dx,y+dy))continue;
     const rot=rumo(dx,dy),nota=Math.max(a,b)+1.5*Math.min(a,b)+[0,.1,.3,.2][rot];
     if(!melhor||nota<melhor.nota)melhor={rot,nota};
   }
   return melhor?melhor.rot:0;
 }
 // Um móvel do castelo, dentro do cômodo em que está. Só ele muda; portas, caixas e os outros ficam livres.
 function peca50(it,lista,{items,fw,fh,occ,room,reserved,caixas=[]}){
   if(!items[it.id]||it.id==='trono'||it.id==='camaCasal'||it.compact||it.plates42!==undefined||items[it.id].flat)return false;
   const r=room(it.gx,it.gy);if(!r)return false;
   const caixa=o=>({id:o.id,gx:o.gx,gy:o.gy,w:fw(o),h:fh(o),rot:o.rot||0});
   const outros=lista.filter(o=>o!==it&&items[o.id]&&room(o.gx,o.gy)===r);
   const livre=(x,y)=>!reserved(x,y)&&!(r.id==='trono'&&x>=17&&x<=20)&&!caixas.some(b=>b.gx===x&&b.gy===y)&&
     !outros.some(o=>!items[o.id].flat&&occ(o,x,y));
   const novo=ajustar(caixa(it),{x0:r.x,x1:r.x+11,y0:r.y0,y1:r.y1},outros.map(caixa),livre);
   if(novo.rot===(it.rot||0)&&novo.gx===it.gx&&novo.gy===it.gy)return false;
   Object.assign(it,novo);return true;
 }
 // Uma única vez, só os que ainda olham para a frente: o que a criança girou fica como está.
 // Mesas primeiro, porque as cadeiras olham para elas.
 function castelo(lista,ctx){
   const vez=[...lista].sort((a,b)=>ASSENTOS.has(a.id)-ASSENTOS.has(b.id));
   let n=0;
   for(const it of vez)if(!(it.rot||0)&&(encostar(it,lista,ctx)||peca50(it,lista,ctx)))n++;
   return n;
 }
 // Peça que ficou solta a poucos passos da parede vai para junto dela. O que mostra a frente
 // (espelho, fogão, lavadora) procura o fundo ou a esquerda, onde a frente aparece.
 const MOSTRA=lista('lavadora fogao lavabo vaso toalhas banheira caixaT casinhaD bau forno');
 function encostar(it,todos,{items,fw,fh,occ,room,reserved,caixas=[]}){
   const {id}=it;
   if(!items[id]||id==='trono'||id==='camaCasal'||it.compact||it.plates42!==undefined||items[id].flat||!gira(id)||ASSENTOS.has(id)||SALAS.has(id))return false;
   const r=room(it.gx,it.gy);if(!r)return false;
   const s={x0:r.x,x1:r.x+11,y0:r.y0,y1:r.y1},w=fw(it),h=fh(it);
   const outros=todos.filter(o=>o!==it&&items[o.id]&&room(o.gx,o.gy)===r);
   const a=caixa({gx:it.gx,gy:it.gy,w,h}),c=contato({gx:it.gx,gy:it.gy,w,h},s),mostra=FACE.has(id)||MOSTRA.has(id);
   if(c.fundo||c.esq)return false;
   // Mesa com cadeira ao lado fica no meio, como mesa de jantar.
   if(MESAS.has(id)&&outros.some(o=>{const b=caixa({gx:o.gx,gy:o.gy,w:fw(o),h:fh(o)});
     return ASSENTOS.has(o.id)&&b.x0<=a.x1+1&&b.x1>=a.x0-1&&b.y0<=a.y1+1&&b.y1>=a.y0-1}))return false;
   const livre=(x,y)=>!reserved(x,y)&&!(r.id==='trono'&&x>=17&&x<=20)&&!caixas.some(b=>b.gx===x&&b.gy===y)&&
     !outros.some(o=>!items[o.id].flat&&occ(o,x,y));
   let best=null;
   for(const rot of [0,1,3]){
     if(rot===3&&mostra)continue;
     const nw=rot%2?h:w,nh=rot%2?w:h;
     for(let x=s.x0;x+nw-1<=s.x1;x++)for(let y=s.y0+nh-1;y<=s.y1;y++){
       const q=caixa({gx:x,gy:y,w:nw,h:nh});
       if(rot===0?q.y0!==s.y0:rot===1?q.x0!==s.x0:q.x1!==s.x1)continue;
       if(rot&&q.y0===s.y0)continue;
       let d=Math.hypot(q.cx-a.cx,q.cy-a.cy);
       if(d>(mostra?13:3.6))continue;
       // Se der, uma folga entre um móvel e o outro.
       if(rot===0?!livre(x-1,y)&&x>s.x0||!livre(x+nw,y)&&x+nw<=s.x1:!livre(x,y+1)&&y<s.y1||!livre(x,y-nh)&&y-nh>=s.y0)d+=1.5;
       if(best&&best.d<=d)continue;
       let cabe=true;
       for(let i=x;cabe&&i<x+nw;i++)for(let j=y;j>y-nh;j--)if(!livre(i,j)){cabe=false;break}
       if(cabe)best={gx:x,gy:y,rot,d};
     }
   }
   if(!best)return false;
   it.gx=best.gx;it.gy=best.gy;it.rot=best.rot;return true;
 }
 return {lado,ajustar,caminho,gira,contato,peca:peca50,castelo};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Orienta50;
