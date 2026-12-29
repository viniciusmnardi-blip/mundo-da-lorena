// O que a família quer. Três parentes por dia mostram num balão o desenho de um
// presente simples. Cada entrega enche o coração de quem recebeu.
const Pedidos51=(()=>{
 const PESSOAS=['vini','ro','juh','vi','jo','airton','matheus','barbara','romeu','japa','alexandre','max','mariana','eduarda','le','debs','vitorio'];
 const FRUTAS=['g:maca','g:pera','g:laranja'],CHAO=['g:flor','g:cogumelo','g:amora','g:concha'],PLANTAS=['c:cenoura','c:morango','c:tomate','c:milho'];
 // Para o pedido de peixe vale qualquer bicho do lago. A bota não.
 const PEIXES=['f:peixe','f:peixinho','f:baiacu','f:siri','f:polvo','f:camarao'];
 const ITENS=[...FRUTAS,...CHAO,'g:cereja','ovo','g:leite','g:mel','g:suco','g:pao','f:peixe',...PLANTAS];
 const PRESENTES=['lanterna','arvorerosa','banco','balanco','cogumelo','fonte','girassol','tenda','espantalho','canteiro'];
 const POR_CAIXA=5,CHEIO=5;
 const tem=(S,k)=>S.bag[k]>0;
 // Qual unidade sai da mochila. Do lago, a que ela tem mais.
 function serve(S,k){
   if(k!=='f:peixe')return tem(S,k)?k:null;
   return PEIXES.filter(p=>tem(S,p)).sort((a,b)=>S.bag[b]-S.bag[a])[0]||null;
 }
 // Quantos passos faltam, o desenho de onde buscar e o lugar da próxima parada.
 function caminho(S,k){
   if(serve(S,k))return {n:0};
   const fruta=()=>({n:1,de:'tree0',ir:['vale','fruta','maca']});
   if(FRUTAS.includes(k))return {n:1,de:'tree0',ir:['vale','fruta',k.slice(2)]};
   if(CHAO.includes(k))return {n:1,de:'cesta',ir:['chao',k.slice(2)]};
   if(k==='g:cereja')return {n:1,de:'tree1',ir:['arvore','cherry']};
   if(k==='ovo')return {n:1,de:'convidado_galinha',ir:['ovo']};
   if(k==='g:leite')return {n:1,de:'convidado_vaca',ir:['vale','cocho']};
   if(k==='g:mel')return {n:1,de:'colmeia',ir:['vale','colmeia']};
   if(k==='f:peixe')return {n:1,de:'🎣',ir:['lago']};
   if(k==='g:suco')return FRUTAS.some(f=>tem(S,f))?{n:1,de:'suco',ir:['vale','suco']}:{...fruta(),n:2,meio:'suco'};
   if(k==='g:pao')return tem(S,'g:farinha')?{n:1,de:'forno',ir:['vale','forno']}:
     tem(S,'g:trigo')?{n:2,de:'moinho',meio:'forno',ir:['vale','moinho']}:{n:3,de:'trigo',meio:'moinho',ir:['vale','trigo']};
   const madura=Object.values(S.field||{}).some(p=>'c:'+p.c===k&&p.st>=3);
   return {n:madura?1:4,de:'regador',ir:['horta',k.slice(2)]};
 }
 function semente(texto){let h=2166136261;for(const c of texto){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return ()=>{h=Math.imul(h^(h>>>15),2246822507);h^=h>>>13;return (h>>>0)/4294967296}}
 function embaralhar(l,r){l=l.slice();for(let i=l.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l}
 // Primeiro algo que já está na mochila, depois coisas perto. No máximo um com dois passos.
 function sortear(dia,S,acordado=()=>true){
   const r=semente('familia'+dia),ontem=(S.pedidos51?.l||[]).map(p=>p[0]);
   const gente=embaralhar(PESSOAS,r),nota=id=>(acordado(id)?0:2)+(ontem.includes(id)?1:0);
   const quem=gente.map((id,i)=>[id,nota(id)*100+i]).sort((a,b)=>a[1]-b[1]).slice(0,3).map(p=>p[0]);
   const itens=embaralhar(ITENS,r).map(k=>[k,caminho(S,k).n]).filter(p=>p[1]<=2),usados=[];
   const pegar=f=>{const p=itens.find(p=>!usados.includes(p)&&f(p[1]));if(p)usados.push(p);return !!p};
   pegar(n=>n===0);pegar(n=>n===1);
   if(!pegar(n=>n===2))pegar(n=>n<2);
   while(usados.length<3&&pegar(()=>true));
   return quem.map((id,i)=>[id,usados[i][0],0]);
 }
 function hoje(S,dia,acordado){
   if(S.pedidos51?.dia!==dia)S.pedidos51={dia,l:sortear(dia,S,acordado)};
   // Vendeu a farinha ou a horta ficou vazia: troca por algo que dá para buscar agora.
   for(const p of S.pedidos51.l)if(!p[2]&&caminho(S,p[1]).n>2)
     p[1]=embaralhar(ITENS,semente(dia+p[0])).find(k=>caminho(S,k).n<=1&&!S.pedidos51.l.some(q=>q[1]===k));
   return S.pedidos51;
 }
 const total=S=>Object.values(S.carinho51||{}).reduce((a,n)=>a+n,0);
 // Quanto do coração está cheio, de 0 a 1. Depois de cheio ele não esvazia.
 const enche=n=>Math.min(1,(n||0)/CHEIO);
 function entregar(S,id){
   const p=S.pedidos51?.l.find(p=>p[0]===id&&!p[2]),k=p&&serve(S,p[1]);
   if(!k||!Vale.take(S,[[k,1]]))return null;
   p[2]=1;S.carinho51??={};S.carinho51[id]=(S.carinho51[id]||0)+1;
   const n=total(S);
   return {k,coracao:S.carinho51[id],presente:n%POR_CAIXA===0?PRESENTES[(n/POR_CAIXA-1)%PRESENTES.length]:null};
 }
 function validar(p,c){
   const out={pedidos51:null,carinho51:{}};
   if(p&&typeof p==='object'&&typeof p.dia==='string'&&p.dia.length<16&&Array.isArray(p.l)&&p.l.length===3&&
     p.l.every(q=>Array.isArray(q)&&PESSOAS.includes(q[0])&&ITENS.includes(q[1]))&&new Set(p.l.map(q=>q[0])).size===3)
     out.pedidos51={dia:p.dia,l:p.l.map(q=>[q[0],q[1],q[2]?1:0])};
   if(c&&typeof c==='object')for(const id of PESSOAS)if(Number.isInteger(c[id])&&c[id]>0&&c[id]<100000)out.carinho51[id]=c[id];
   return out;
 }
 const forma='M16 28C7 21 2 16 2 10 2 4 11 0 16 7 21 0 30 4 30 10 30 16 25 21 16 28Z';
 function svg(f,id){
   const v=Math.round(f*100),g='cor51'+id;
   return '<svg class="cora51" viewBox="0 0 32 30" aria-hidden="true"><defs><linearGradient id="'+g+'" x1="0" x2="0" y1="1" y2="0"><stop offset="'+v+'%" stop-color="#ff4f84"/><stop offset="'+v+'%" stop-color="#fff"/></linearGradient></defs><path d="'+forma+'" fill="url(#'+g+')" stroke="#a02e5c" stroke-width="2.6" stroke-linejoin="round"/></svg>';
 }
 const cinco=()=>'<div class="cinco51">'+Array.from({length:POR_CAIXA},(_,i)=>svg(1,'c'+i)).join('')+'</div>';
 function create(d){
   const {S}=d;
   let dia='',conferir=-99,agora=0,visiveis=[],festa=null;
   const pulos={},baloes=new Map();
   const lista=()=>{
     if(agora-conferir>4||dia!==S.pedidos51?.dia){conferir=agora;const antes=S.pedidos51?.dia;dia=d.dia();hoje(S,dia,d.acordado);if(antes!==dia)d.save()}
     return S.pedidos51.l;
   };
   const pedido=id=>lista().find(p=>p[0]===id&&!p[2]);
   const pulo=id=>{const t=d.hora()-(pulos[id]??-9);return t<0||t>1.35?0:Math.abs(Math.sin(t/.45*Math.PI))*8*(1-t/1.7)};
   /* ----- balão de pensamento ----- */
   function balao(k){
     if(!baloes.has(k)){
       const cv=document.createElement('canvas');cv.width=192;cv.height=168;const c=cv.getContext('2d');c.scale(2,2);
       const bolas=[[27,36,17],[42,24,18],[60,26,18],[70,40,16],[56,50,17],[36,50,16]];
       for(const [cor,e,y] of [['#47244c33',2.4,3],['#8a5a83',2.4,0],['#fffdf7',0,0]]){c.fillStyle=cor;for(const [x,v,r] of bolas){c.beginPath();c.arc(x,v+y,r+e,0,7);c.fill()}}
       c.beginPath();c.arc(48,38,22,0,7);c.fill();
       d.pintar(c,k,48,38,41);baloes.set(k,cv);
     }
     return baloes.get(k);
   }
   function lugar(q,t){
     const s=d.w2s(q.x*16,q.y*16,q.alto),[W,H]=d.tela(),r=d.w2s(d.P.fx*16,d.P.fy*16,13);
     // Do lado oposto ao rosto da Lolo, para não tapar ninguém.
     let lado=r.x<s.x-4?1:-1;
     if(s.x+lado*70>W-64||s.x+lado*70<30)lado=-lado;
     const x=Math.max(46,Math.min(W-112,s.x+lado*27)),y=Math.max(62,Math.min(H-60,s.y-43));
     return {x,y,px:s.x+lado*6,py:s.y-4,sx:s.x,sy:s.y,lado,sobe:Math.sin(t*2.1+q.x)*2};
   }
   // Antes das outras pistas: reserva o lugar do balão e evita repetir o FALAR.
   function medir(t){
     agora=t;visiveis=[];
     if(!d.livre())return;
     const ids=lista().filter(p=>!p[2]).map(p=>p[0]);
     if(!ids.length)return;
     const [W,H]=d.tela(),longe=d.poucas()?6.2:9.5;
     for(const q of d.pessoas(ids)){
       if(Math.hypot(q.x-d.P.fx,q.y-d.P.fy)>longe||visiveis.some(v=>v.id===q.id))continue;
       const s=d.w2s(q.x*16,q.y*16,q.alto);
       if(s.x<10||s.x>W-40||s.y<24||s.y>H+6)continue;
       const p=lugar(q,t);
       if(visiveis.some(v=>Math.abs(v.x-p.x)<78&&Math.abs(v.y-p.y)<64))continue;
       visiveis.push({...q,...p,k:pedido(q.id)[1]});
     }
   }
   const mostra=id=>visiveis.some(v=>v.id===id)||festa?.id===id;
   const cobre=(x,y,meia,alto)=>visiveis.some(v=>Math.abs(v.x-x)<meia+40&&y-alto<v.y+38&&y+26>v.y-36);
   const tap=(x,y)=>visiveis.find(v=>Math.abs(v.x-x)<42&&Math.abs(v.y+v.sobe-y)<38);
   function traco(c,x,y,e){c.beginPath();c.moveTo(x,y+12*e);c.bezierCurveTo(x-9*e,y+5*e,x-14*e,y,x-14*e,y-6*e);c.bezierCurveTo(x-14*e,y-12*e,x-5*e,y-16*e,x,y-9*e);c.bezierCurveTo(x+5*e,y-16*e,x+14*e,y-12*e,x+14*e,y-6*e);c.bezierCurveTo(x+14*e,y,x+9*e,y+5*e,x,y+12*e);c.closePath()}
   function ui(c,t){
     agora=t;
     for(const v of visiveis){
       const y=v.y+v.sobe,e=1+.03*Math.sin(t*4+v.x);
       for(const [q,r] of [[.32,3.2],[.66,5]]){
         const X=v.px+(v.x-v.px)*q,Y=v.py+(y+30-v.py)*q+2;
         c.fillStyle='#8a5a83';c.beginPath();c.arc(X,Y,r+1.4,0,7);c.fill();c.fillStyle='#fffdf7';c.beginPath();c.arc(X,Y,r,0,7);c.fill();
       }
       c.save();c.translate(v.x,y);c.scale(e,e);c.drawImage(balao(v.k),-48,-40,96,84);
       // Já está na mochila: um coraçãozinho avisa que dá para entregar.
       if(serve(S,v.k)){const b=1+.12*Math.sin(t*5);traco(c,26,18,.72*b);c.fillStyle='#ff4f84';c.fill();c.lineWidth=2;c.strokeStyle='#fff';c.stroke()}
       c.restore();
     }
     if(!festa)return;
     const u=t-festa.t;if(u>2.9){festa=null;return}
     const q=d.pessoas([festa.id])[0]||festa.q;if(!q)return;festa.q=q;
     const s=d.w2s(q.x*16,q.y*16,q.alto),l=d.w2s(d.P.fx*16,d.P.fy*16,16),y=Math.max(70,s.y-34);
     c.save();c.globalAlpha=Math.min(1,u*5,(2.9-u)*2.5);
     const chega=Math.max(0,Math.min(1,(u-.65)/.5)),f=festa.de+(festa.para-festa.de)*chega,bate=u>.65&&u<1.2?1+.22*Math.sin((u-.65)/.55*Math.PI):1,e=1.75*bate;
     traco(c,s.x,y,e);c.fillStyle='#fff';c.fill();
     c.save();c.clip();c.fillStyle='#ff4f84';const alto=29*e;c.fillRect(s.x-16*e,y+13*e-alto*f,32*e,alto);c.fillStyle='#ffffff66';c.beginPath();c.ellipse(s.x-7*e,y-6*e,3.4*e,2.2*e,-.6,0,7);c.fill();c.restore();
     traco(c,s.x,y,e);c.lineWidth=3;c.strokeStyle='#a02e5c';c.stroke();
     if(u<.72){
       const v=u/.72,x=l.x+(s.x-l.x)*v,h=l.y-20+(y-l.y+20)*v-Math.sin(v*Math.PI)*46;
       traco(c,x,h,.95+.2*Math.sin(u*18));c.fillStyle='#ff4f84';c.fill();c.lineWidth=2.4;c.strokeStyle='#fff';c.stroke();
     }
     if(festa.para===1&&u>1.1)for(let i=0;i<8;i++){const a=i*.785+u,r=36+Math.sin(u*6+i)*5;d.star5(c,s.x+Math.cos(a)*r,y+Math.sin(a)*r*.8,4.4,'#ffd34d')}
     c.restore();
   }
   /* ----- na conversa ----- */
   const img=k=>/^[a-z0-9_]+$/i.test(k)?'<img alt="" src="'+d.url(k)+'">':'<span class="emo51">'+k+'</span>';
   function botao(n){
     const p=!n.ani&&pedido(n.id);if(!p)return '';
     const c=caminho(S,p[1]),nome=d.nome(p[1]),coracao=svg(enche(S.carinho51?.[n.id]),'b');
     return c.n===0?'<button class="dar51" id="dar51" aria-label="Dar '+nome+'"><span class="item51" data-i51="'+p[1]+'"></span><b>DAR</b>'+coracao+'</button>':
       '<button class="dar51 falta51" id="falta51" aria-label="Buscar '+nome+'"><span class="item51" data-i51="'+p[1]+'"></span><span class="rumo51">'+img(c.de)+(c.meio?'<i>➜</i>'+img(c.meio):'')+'<i>➜</i><span class="mini51" data-i51="'+p[1]+'"></span></span><b>BUSCAR</b></button>';
   }
   function figuras(raiz){
     raiz.querySelectorAll('[data-i51]').forEach(el=>{
       const cv=document.createElement('canvas');cv.width=cv.height=144;d.pintar(cv.getContext('2d'),el.dataset.i51,72,72,132);el.appendChild(cv);
     });
   }
   function ligar(n,modal){
     const dar=modal.querySelector('#dar51'),falta=modal.querySelector('#falta51');
     if(!pedido(n.id))return;
     figuras(modal);
     if(caminho(S,pedido(n.id)[1]).n===0){if(dar)dar.onclick=()=>dando(n)}
     else if(falta)falta.onclick=()=>{d.SFX.pop();const p=pedido(n.id);d.fechar();if(p)d.levar(caminho(S,p[1]).ir,p[1])};
   }
   function dando(n){
     const de=enche(S.carinho51?.[n.id]),r=entregar(S,n.id);
     d.fechar();if(!r)return;
     d.save();const t=d.hora();
     pulos[n.id]=t+.1;festa={id:n.id,t,de,para:enche(r.coracao)};
     if(n.fx!=null)n.talk=2.8;
     d.setAct(6);d.SFX.ok();d.say('Muito bem, Lorena!',true,'muito');
     d.toast('💗 '+n.name.toUpperCase()+' ADOROU!');
     if(r.presente)d.presente(r.presente);
     return r;
   }
   /* ----- na lista da família ----- */
   const ordem=id=>{const l=lista(),i=l.findIndex(p=>p[0]===id);return i<0?9:l[i][2]?5+i:i};
   function marcar(b,id,dorme){
     if(!PESSOAS.includes(id))return;
     b.classList.add('gente51');
     b.insertAdjacentHTML('beforeend','<span class="amor51">'+svg(enche(S.carinho51?.[id]),id)+'</span>');
     const p=lista().find(p=>p[0]===id);if(!p)return;
     b.classList.add(p[2]?'feito51':'quer51');
     b.insertAdjacentHTML('beforeend','<span class="pede51'+(dorme?' dorme51':'')+'"><span data-i51="'+p[1]+'"></span>'+(p[2]?'<i>✓</i>':dorme?'<i>🌙</i>':'')+'</span>');
     figuras(b);
   }
   const rumo=()=>{const n=total(S)%POR_CAIXA;return '<span class="caixa51" role="img" aria-label="'+n+' de 5 corações para a caixa de presente">'+Array.from({length:POR_CAIXA},(_,i)=>svg(i<n?1:0,'r'+i)).join('')+img('presente')+'</span>'};
   return {lista,pedido,pulo,medir,mostra,cobre,tap,ui,botao,ligar,dando,ordem,marcar,rumo,get visiveis(){return visiveis},get festa(){return !!festa}};
 }
 return {create,cinco,PESSOAS,ITENS,PRESENTES,PEIXES,sortear,hoje,caminho,serve,entregar,validar,total,enche};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Pedidos51;
