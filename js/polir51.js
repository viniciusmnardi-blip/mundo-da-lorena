// Acabamento 5.1: bolsa nova, prévia nas lojas, canteiro lembrado, descanso de dia,
// Mamãe Ro num lugar só e preparo das imagens nos momentos livres.
const Polir51=(()=>{
 // Uma tira por jogo no lugar de duas folhas que ocupavam 50 MB abertas.
 const tira51=(pasta,id)=>'assets/ui/'+pasta+'/'+id+'.webp';
 const capa=id=>'<span class="cena18 capa21 tab30" style="background-image:url(\''+tira51('jogos',id)+'\')"></span>';
 const nivel=(id,k)=>'<span class="scene42" style="background-image:url(\''+tira51('niveis',id)+'\');background-position:'+k*25+'% 0"></span>';

 // O canteiro tocado por último continua sendo o assunto por alguns segundos,
 // mesmo na diagonal. Se a Lolo anda, vale de novo o que está na frente dela.
 function canteiro(validade=9){
   let k=null;
   return {
     tocar(x,y,t,px,py){k={x,y,t,px,py}},
     esquecer(){k=null},
     atual(t,px,py){
       if(!k)return null;
       if(t-k.t>validade||Math.hypot(px-k.px,py-k.py)>.42||Math.hypot(k.x+.5-px,k.y+.5-py)>2.1)return k=null;
       return [k.x,k.y];
     }
   };
 }

 // De dia a cama é para descansar. À noite dorme sozinha, como sempre.
 const descansa=h=>h>=7&&h<18;

 // Trechos do dia (em segundos desde as 8h) em que a Mamãe Ro atende na Boutique.
 // Ficam entre os passeios dela em vida36.js e já contam a ida e a volta a pé.
 const EXPEDIENTE=[[210,378],[470,642],[994,1168],[1260,1428]];
 function mamae({S,NPCS,agenda,vida,rota,porta,naBoutique,passo=2.1}){
   const ro=NPCS.find(n=>n.id==='ro');
   let via=null,d=0,antes=null,loja=false,abriu=false;
   function fora(){
     d=0;loja=false;
     if(abriu){agenda.entrances.delete('boutique');abriu=false}
   }
   function sync(dt,time){
     const auto=!S.light||S.light==='auto',e=auto?S.day34-1200:time%1050;
     const salto=antes===null||Math.abs(e-antes)>1.5;antes=e;
     const pode=ro&&agenda.stage==='dia'&&!vida.wet&&agenda.work('ro')&&!ro.roaming&&!ro.chat&&!ro.inside;
     // Quem já está sendo atendida não vê a Mamãe sumir do balcão.
     if(!pode){
       if(naBoutique()&&loja&&agenda.stage==='dia'&&!vida.wet)return;
       return fora();
     }
     via??=rota([ro.hx,ro.hy],porta());
     const fim=via.length-1;if(fim<2)return;
     const turno=EXPEDIENTE.find(([a,b])=>e>=a&&e<b),trabalha=!!turno&&turno[1]-e>d/passo+1;
     const fica=trabalha||loja&&naBoutique();
     if(salto)d=trabalha?fim:0;
     else if(ro.talk>0&&d>0&&d<fim)ro.talk=Math.max(0,ro.talk-dt);
     else d=Math.max(0,Math.min(fim,d+(fica?1:-1)*dt*passo));
     loja=d>=fim-.05;
     if(!d)return fora();
     ro.roaming=true;ro.action='';
     if(loja){ro.inside=true;ro.walk=false}
     else{Vida36.along(ro,via,d,!fica);if(ro.talk>0)ro.walk=false}
     const perto=!loja&&fim-d<1.9;
     if(perto!==abriu){agenda.entrances[perto?'add':'delete']('boutique');abriu=perto}
   }
   return {sync,get naLoja(){return loja}};
 }

 // Fila de preparo: uma coisa por vez, só enquanto sobra tempo no quadro.
 function fila({ocioso,agora=()=>performance.now(),fatia=6}){
   const q=[],nomes=new Set();let marcada=false;
   function marcar(){if(!marcada&&q.length){marcada=true;ocioso(rodar)}}
   function rodar(prazo){
     marcada=false;const t0=agora();
     do{
       const [nome,fn]=q.shift();nomes.delete(nome);
       try{fn()}catch{}
     }while(q.length&&agora()-t0<fatia&&(prazo?.timeRemaining?.()??fatia)>2);
     marcar();
   }
   return {
     add(nome,fn){if(nomes.has(nome))return;nomes.add(nome);q.push([nome,fn]);marcar()},
     limpar(){q.length=0;nomes.clear()},
     get resta(){return q.length}
   };
 }
 // O navegador diz quando está à toa. Num aparelho lento isso quase não acontece:
 // depois de um respiro entra um item só. Na capa não há jogo para atrapalhar.
 const ocioso=(fn,capa)=>capa||!window.requestIdleCallback?setTimeout(()=>fn(),capa?14:120):requestIdleCallback(fn,{timeout:170});

 const calmo=()=>!!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
 // O que foi pego voa em arco até a bolsa, e ela dá um pulinho.
 let voando=0;
 function voar(html,de){
   const alvo=document.querySelector('#bag36');
   if(!alvo?.animate||!html||voando>3)return;
   const r=alvo.getBoundingClientRect();
   if(!r.width||calmo())return;
   const el=document.createElement('div');el.className='voa51';el.setAttribute('aria-hidden','true');el.innerHTML='<i>'+html+'</i>';
   document.body.appendChild(el);voando++;
   const x=r.left+r.width/2-de.x,y=r.top+r.height/2-de.y;
   el.style.left=de.x+'px';el.style.top=de.y+'px';
   el.animate([{transform:'translateX(0)'},{transform:'translateX('+x+'px)'}],{duration:720,easing:'cubic-bezier(.45,0,.6,1)',fill:'forwards'});
   const fim=el.firstChild.animate([
     {transform:'translateY(0) scale(.5)'},{transform:'translateY(-34px) scale(1.25)',offset:.28,easing:'cubic-bezier(.5,0,.8,.6)'},
     {transform:'translateY('+y+'px) scale(.55)'}],{duration:720,easing:'ease-out',fill:'forwards'});
   const chegou=()=>{
     el.remove();voando--;
     alvo.classList.remove('pulo51');void alvo.offsetWidth;alvo.classList.add('pulo51');
   };
   fim.onfinish=chegou;fim.oncancel=()=>{el.remove();voando--};
 }

 // Desenho grande que gira devagar. Cada ângulo é feito uma vez, no próprio passo.
 function girar(cv,modelo,parado,encaixe){
   const c=cv.getContext('2d'),VOLTA=20;let n=0;
   function quadro(){
     const im=modelo(n*Math.PI*2/VOLTA);
     c.clearRect(0,0,cv.width,cv.height);
     encaixe(c,im,cv.width/2,cv.height*.49,cv.width*.84,cv.height*.9);
   }
   quadro();
   if(parado||calmo())return;
   const passo=setInterval(()=>{
     if(!cv.isConnected)return clearInterval(passo);
     if(document.hidden)return;
     n=(n+1)%VOLTA;quadro();
   },115);
 }

 // A mesma prévia da roupa para tudo que se compra: olhar, escolher e só então pagar.
 function previa({nome,preco,saldo,desenhar,quantas,cada,comprar,voltar,showModal,som}){
   let n=1;
   const $=s=>document.querySelector(s);
   showModal('<div class="mtitle">'+nome+'</div><div id="mirror32"></div>'+
     (quantas?'<div class="quantas51" role="group" aria-label="Quantos pacotinhos">'+quantas.map(q=>'<button type="button" data-q="'+q+'" aria-pressed="'+(q===1)+'"><b>'+q+'</b><small>'+q*cada+' sementes</small></button>').join('')+'</div>':'')+
     '<div class="saldo32">🪙 '+saldo()+(saldo()===1?' moeda':' moedas')+'</div><div class="cfg"><button class="cbtn" id="back32">VOLTAR</button>'+
     '<button id="buy32" class="cbtn green"></button></div>','fitting32 previa51');
   const buy=$('#buy32');
   function mostrar(){
     const total=preco*n,falta=total-saldo();
     buy.disabled=falta>0;
     buy.textContent=falta>0?(falta===1?'FALTA':'FALTAM')+' 🪙 '+falta:'COMPRAR · 🪙 '+total;
     document.querySelectorAll('#modal [data-q]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.q===n)));
   }
   desenhar($('#mirror32'));mostrar();
   document.querySelectorAll('#modal [data-q]').forEach(b=>b.onclick=()=>{n=+b.dataset.q;som();mostrar()});
   $('#back32').onclick=$('#mx').onclick=()=>{som();voltar()};
   let pago=false;
   buy.onclick=()=>{
     if(pago||saldo()<preco*n)return;
     pago=buy.disabled=true;comprar(n);
   };
 }

 // Dois botões grandes enquanto a Lolo está deitada de dia.
 function descanso({deitada,levantar,dormir}){
   document.querySelector('#descanso51')?.remove();
   const el=document.createElement('div');el.id='descanso51';
   el.innerHTML='<button type="button" class="cbtn green" id="levanta51">LEVANTAR</button><button type="button" class="cbtn" id="noite51"><i aria-hidden="true">🌙</i>DORMIR ATÉ DE MANHÃ</button>';
   document.body.appendChild(el);
   const vigia=setInterval(()=>{if(!deitada())tirar()},150);
   function tirar(){clearInterval(vigia);el.remove()}
   el.querySelector('#levanta51').onclick=()=>{tirar();levantar()};
   el.querySelector('#noite51').onclick=()=>{tirar();dormir()};
   return tirar;
 }
 return {tira51,capa,nivel,canteiro,descansa,EXPEDIENTE,mamae,fila,ocioso,voar,girar,previa,descanso};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Polir51;
