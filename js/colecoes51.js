// Coleções. Uma janela só, toda em desenhos: cada fileira completa solta fogos e
// dá uma peça de decoração que não se compra.
const Colecoes51=(()=>{
 // id, nome, quantos, prêmio. A ordem é a das abas.
 const FILEIRAS=[
  ['figurinhas','FIGURINHAS',30,'album51'],['peixes','AQUÁRIO',7,'aquario51'],['tesouros','TESOUROS',8,'cao51'],
  ['borboletas','BORBOLETAS',6,'borboletario51'],['climas','CÉU',5,'globo51'],['jogos','JOGOS',75,'carrossel51']
 ];
 const IDS=FILEIRAS.map(f=>f[0]);
 // Prêmios únicos: ficam fora da loja (mesma marca dos móveis que saíram dela).
 const itens={
  album51:{n:'LIVRO DE FIGURINHAS',s:'casa',p:4,b:1,retired43:true},aquario51:{n:'AQUÁRIO',s:'casa',p:6,b:1,w:2,h:1,retired43:true},
  cao51:{n:'CÃOZINHO DE OURO',s:'casa',p:6,b:1,retired43:true},borboletario51:{n:'JARDIM DE BORBOLETAS',s:'casa',p:6,b:1,retired43:true},
  globo51:{n:'GLOBO DO ARCO-ÍRIS',s:'casa',p:6,b:1,retired43:true},carrossel51:{n:'CARROSSEL',s:'casa',p:12,b:1,w:2,h:2,retired43:true}
 };
 const lista=v=>Array.isArray(v)?[...new Set(v.filter(id=>IDS.includes(id)))]:[];
 /* ----- as seis peças ----- */
 function peca(m,id){
   if(!itens[id])return false;
   const {box,ball,rod,post,cone,group}=m,tau=Math.PI*2,lados=[-1,1];
   const ouro=0xffbc38,luz=0xffdc65,madeira=0x9a5638,creme=0xffefd2,rosa=0xe65783,roxo=0xa174d5,azul=0x5895dc,verde=0x4caa72,agua=0x8fdcf2;
   const roda=(n,r,fn)=>{for(let j=0;j<n;j++)fn(r*Math.cos(tau*j/n),r*Math.sin(tau*j/n),j)};
   const asa=(x,y,z,c,e=1)=>{for(const s of lados){ball(x+s*1.9*e,y,z+.9*e,1.75*e,.45,1.6*e,c,7,4);ball(x+s*1.5*e,y,z-1.1*e,1.2*e,.4,1.05*e,creme,6,3)}rod([x,y+.2,z-1.7*e],[x,y+.2,z+1.7*e],.38*e,0x473654)};
   if(id==='album51'){
     cone(0,0,0,5.6,2.2,3,madeira,8);post(0,0,3,1.5,9,madeira,8);
     group(0,1.4,14,0,()=>{
       box(0,0,-1.2,19,13,1.4,rosa,.8);
       for(const s of lados){box(s*4.5,0,0,8.4,11.4,1.5,creme,.5,0xfffaf0);for(const [u,v,k] of [[-1.9,-2.8,ouro],[1.9,-2.8,azul],[-1.9,2.6,verde],[1.9,2.6,roxo]])box(s*4.5+u,v,1.5,2.9,4,.35,k,.3)}
       box(0,0,.2,.8,11.8,1.6,ouro,.2);ball(0,-7.2,.6,1.9,1.5,1.4,luz);for(const s of lados)ball(s*3,-6.9,.4,1.1,1,1,roxo);box(0,6.6,-1,14,1.4,3.4,madeira,.4);
     },1.12,-.82);
   }else if(id==='aquario51'){
     box(0,0,0,30,12,5.4,madeira,.8);box(0,0,5.4,31.4,13,1.5,ouro,.5);
     box(0,-.4,6.9,28,10.6,15,agua,.7,0xc8f4ff);box(0,0,6.9,28.4,11.2,2.2,0xffe0a0,.4);
     for(const s of lados)for(const y of lados)rod([s*14.2,y*5.3,6.9],[s*14.2,y*5.3,22.4],.7,ouro);
     for(const y of lados)rod([-14.2,y*5.3,22.2],[14.2,y*5.3,22.2],.8,ouro);for(const s of lados)rod([s*14.2,-5.3,22.2],[s*14.2,5.3,22.2],.8,ouro);
     const peixe=(x,z,c,s,e=1)=>{ball(x,5.4,z,2.7*e,.9,2*e,c,8,5);cone(x-s*3.6*e,5.4,z-1.5*e,.3,1.3*e,3*e,c,4,.4);ball(x+s*1.5*e,6.2,z+.5*e,.42*e,.3,.42*e,0x3c2438,6,4)};
     peixe(-7.4,17,0x4fa8ea,1);peixe(3,13.4,0xff9433,-1);peixe(9.4,18.2,rosa,1,.85);
     for(const [x,h] of [[-11.6,6],[-10,8.4],[12,7],[.6,5]])rod([x,5.1,8.6],[x+.8,5.3,8.6+h],.62,verde,5,.25);
     ball(6,5.5,9.8,1.5,.8,1.1,roxo);for(const [x,z] of [[-3,18.6],[-2.2,20.2],[6.6,20.4]])ball(x,5.4,z,.5,.4,.5,0xffffff);
   }else if(id==='cao51'){
     post(0,0,0,8,2.4,0x704267,12);post(0,0,2.4,7.2,1.2,ouro,12);post(0,0,3.6,6.4,1.6,0x8d5b86,12);
     // Sentado, com a língua de fora e um osso aos pés.
     ball(0,-1.4,9.2,4.1,4.2,4.8,ouro,9,6);ball(0,1.8,9.4,2.7,1.6,3.3,luz,8,5);
     for(const s of lados){rod([s*2.3,2.6,9.4],[s*2.4,3.6,5.8],1.2,ouro);ball(s*2.4,4.3,5.9,1.5,1.7,.95,luz);ball(s*3.6,-.6,6.9,2,2.8,1.9,ouro)}
     ball(0,.8,16,4.5,4,3.9,ouro,9,6);ball(0,4.2,14.9,2.3,1.9,1.7,luz,8,5);ball(0,6,15.7,.95,.7,.7,0x4b2f3f);
     for(const s of lados){ball(s*1.8,4,17,.62,.5,.72,0x4b2f3f);ball(s*4.5,.4,15.2,1.35,1.9,3,0xdf9824)}
     box(0,5.6,12.7,1.2,.6,1.6,rosa,.4);post(0,.6,11.9,3.2,1,rosa,12);ball(0,4,11.8,.9,.6,.9,0x5895dc);
     rod([-2.4,6,5.6],[2.4,6,5.6],.62,creme);for(const s of lados)for(const z of [5,6.2])ball(s*2.8,6,z,.85,.7,.75,creme);
     rod([0,-5,7.4],[1.6,-6.4,11.4],.9,ouro,6,.6);
   }else if(id==='borboletario51'){
     post(0,0,0,8,2,madeira,14);post(0,0,2,7.6,1.6,0x72b34c,14);
     rod([0,0,3.6],[.6,0,13],1.1,0x8a5a3c,6,.7);rod([.4,0,9],[4,0,12.4],.6,0x8a5a3c);rod([.2,0,7.6],[-3.6,0,11],.6,0x8a5a3c);
     for(const [x,z] of [[.8,14],[4.2,13],[-3.8,11.6],[2,11.4],[-1.4,13]])ball(x,-.6,z,2,1.6,1.6,0x6bbd62,7,4);
     roda(9,5.8,(x,y,j)=>ball(x,y,4.2,1,1,1,[rosa,luz,creme][j%3],6,4));
     asa(-4,4,9,0xf35e98,1.15);asa(3.9,4,8.2,0x4fc8f8,1.1);asa(.2,3.8,17,0xff943b,1.2);asa(-4.6,2.4,15.6,0xb791f4,.95);asa(5,2.6,15.4,0xffda3b,.95);
     // Gaiola aberta: só varetas, nada tapa as borboletas.
     roda(8,7.4,(x,y)=>{rod([x,y,3],[x,y,16.6],.32,ouro,5);rod([x,y,16.6],[x*.62,y*.62,21.4],.32,ouro,5);rod([x*.62,y*.62,21.4],[0,0,23.6],.32,ouro,5)});
     for(const z of [3.4,16.6])roda(16,7.4,(x,y,j)=>{const a=tau*(j+1)/16;rod([x,y,z],[7.4*Math.cos(a),7.4*Math.sin(a),z],.36,ouro,5)});
     ball(0,0,24.6,1.2,1.2,1.2,rosa);
   }else if(id==='globo51'){
     cone(0,0,0,7.4,5.6,3.6,0x7a57b8,12);post(0,0,3.6,6,1.2,ouro,12);
     ball(0,0,12.6,8.4,8.4,8.4,0xa9e3fa,14,10);
     // Tudo encostado no vidro, na face da frente: morro, casinha, arco, nuvens e sol.
     const no=(x,z,r=8.5)=>[x,Math.sqrt(Math.max(1,r*r-x*x-(z-12.6)**2)),z],em=(x,z,a,b,c,k)=>{const [u,v,w]=no(x,z,8);ball(u,v,w,a,b,c,k,8,5)};
     for(const [x,z,r] of [[-3.6,8,2.6],[0,7.4,3],[3.6,8,2.6]])em(x,z,r,1.5,1.7,0x8ed67a);
     [0xff6f7f,0xffb056,0xffe36e,0x6fd188,0x67b7f3].forEach((k,i)=>{const r=6.2-i*.86,p=q=>no(r*Math.cos(q),9.4+r*Math.sin(q));for(let j=0;j<12;j++)rod(p(Math.PI*j/12),p(Math.PI*(j+1)/12),.56,k,5)});
     for(const [x,z,r] of [[-5.8,9.6,1.6],[-4.3,9.1,1.4],[5.8,9.6,1.6],[4.3,9.1,1.4]])em(x,z,r,1.1,r*.85,0xffffff);
     em(-4.2,17.2,1.8,1.2,1.8,luz);em(4.4,17.6,1.7,1,1,0xffffff);em(3,17.2,1.2,1,.8,0xffffff);
     {const [,y]=no(0,8.6,8.6);box(0,y,7.8,2.4,1.4,2,creme,.2);cone(0,y,9.8,2.1,.3,1.6,rosa,4)}
   }else{
     // Carrossel: três cavalinhos à vista, toldo listrado e bandeirinha.
     cone(0,0,0,15,14.4,2,0x8d4f86,16);post(0,0,2,14,1.4,creme,16);roda(16,14.1,(x,y,j)=>ball(x,y,2.6,.8,.8,.8,j%2?luz:rosa,6,4));
     post(0,0,3.4,3.4,20,rosa,10);roda(6,3.5,(x,y)=>ball(x,y,12,.9,.9,1.6,luz,6,4));
     roda(8,9.8,(x,y,j)=>{
       const z=8.4+(j%2)*2.2,cor=[0xffffff,0xffc3da,0xbfe3ff,0xffe39a][j%4],crina=[rosa,roxo,azul,0xe8793f][j%4];
       rod([x,y,3],[x,y,25],.46,ouro,6);
       group(x,y,z,tau*j/8+Math.PI/2,()=>{
         ball(0,0,0,3.3,1.55,1.8,cor,8,5);rod([2.3,0,.6],[3.7,0,3.6],1.05,cor,6,.8);ball(4.5,0,4,1.5,.85,.95,cor,7,4);
         ball(2.7,0,3.4,.8,.5,1.7,crina,6,4);ball(-3.5,0,.2,.6,.5,1.5,crina,6,4);box(0,0,1.4,1.9,2.4,.7,crina,.3);
         for(const s of lados)for(const t of lados)rod([s*2,t*.7,-1],[s*2.7,t*.7,-3.7],.44,cor);
       });
     });
     for(let j=0;j<16;j++){
       const a=tau*j/16,b=tau*(j+1)/16,p=(r,q,z)=>[r*Math.cos(q),r*Math.sin(q),z],k=j%2?creme:rosa;
       m.face([p(15.2,a,25),p(15.2,b,25),p(0,b,34.5),p(0,a,34.5)],k);m.face([p(15.2,a,25),p(15.2,b,25),p(15.2,b,22.6),p(15.2,a,22.6)],k,-.06);
       ball(...p(15.2,(a+b)/2,22.4),1.1,1.1,1.1,j%2?luz:azul,6,4);
     }
     post(0,0,34,.5,5,madeira);ball(0,0,34.6,1.5,1.5,1.3,luz);m.face([[0,0,39],[6,0,37.4],[0,0,35.8]],ouro);
   }
   return true;
 }
 /* ----- fogos por cima da janela ----- */
 let fogos=null;
 function soltar(raiz){
   const cv=document.createElement('canvas');cv.className='fogos51';raiz.appendChild(cv);
   fogos={cv,t0:null,antes:0,p:[],falta:[.05,.45,.8,1.2,1.65,2.1]};
 }
 function quadroFogos(agora){
   const f=fogos;if(!f||agora-f.antes<30)return;
   if(f.cv.isConnected===false){fogos=null;return}
   const w=f.cv.clientWidth,h=f.cv.clientHeight;if(!w)return;
   if(f.cv.width!==w){f.cv.width=w;f.cv.height=h}
   f.t0??=agora;const dt=Math.min(.05,(agora-(f.antes||agora))/1000),t=(agora-f.t0)/1000,c=f.cv.getContext('2d');f.antes=agora;
   while(f.falta.length&&t>f.falta[0]){
     const i=6-f.falta.length;f.falta.shift();
     const x=w*[.2,.78,.5,.3,.7,.5][i],y=h*[.3,.26,.2,.42,.4,.3][i],cor=['#ff5c93','#ffd34d','#6fd9ff','#8fe388','#c79bff','#ff9f4d'][i];
     for(let j=0;j<34;j++){const a=j*.1848,v=(j%2?.34:.52)*Math.min(w,h);f.p.push({x,y,u:Math.cos(a)*v,v:Math.sin(a)*v,t:0,cor:j%5?cor:'#fff'})}
   }
   c.clearRect(0,0,w,h);
   f.p=f.p.filter(p=>(p.t+=dt)<1.25);
   for(const p of f.p){p.u*=1-1.9*dt;p.v=p.v*(1-1.9*dt)+70*dt;p.x+=p.u*dt;p.y+=p.v*dt;c.globalAlpha=Math.min(1,(1.25-p.t)*1.8);c.fillStyle=p.cor;c.beginPath();c.arc(p.x,p.y,4.6-2.6*p.t,0,7);c.fill()}
   c.globalAlpha=1;
   if(!f.falta.length&&!f.p.length){f.cv.remove?.();fogos=null}
 }
 /* ----- janela ----- */
 function create(d){
   const {S}=d;let aba='figurinhas',avisados=null,relogio=-9999;
   const tem=id=>d.fileiras[id].tem();
   const conta=id=>Math.min(FILEIRAS.find(f=>f[0]===id)[2],tem(id).length);
   const cheia=id=>conta(id)>=FILEIRAS.find(f=>f[0]===id)[2];
   const espera=id=>cheia(id)&&!S.premios51.includes(id);
   const pendentes=()=>IDS.filter(espera);
   function premiar(id){
     if(!espera(id))return null;
     const item=FILEIRAS.find(f=>f[0]===id)[3];
     S.premios51.push(id);S.inv[item]=(S.inv[item]||0)+1;d.save();return item;
   }
   const barra=(n,t)=>'<span class="barra51"><u style="width:'+Math.round(n/t*100)+'%"></u></span>';
   function abrir(qual=aba,calado){
     aba=IDS.includes(qual)?qual:'figurinhas';
     const [,nome,total,item]=FILEIRAS.find(f=>f[0]===aba),n=conta(aba),pronto=espera(aba),ganhou=S.premios51.includes(aba);
     d.showModal('<div class="abas51" role="tablist">'+FILEIRAS.map(([id,rotulo,t])=>'<button data-a51="'+id+'" role="tab" aria-selected="'+(id===aba)+'" aria-label="'+rotulo+', '+conta(id)+' de '+t+'" class="'+(espera(id)?'tem51':cheia(id)?'cheia51':'')+'"><span class="cara51"></span>'+barra(conta(id),t)+(espera(id)?'<i>🎁</i>':cheia(id)?'<i>✓</i>':'')+'</button>').join('')+'</div>'+
       '<div class="topo51"><b>'+nome+'</b><span class="n51">'+n+'/'+total+'</span>'+barra(n,total)+
       '<button id="premio51" class="premio51'+(pronto?' pegar51':ganhou?' dado51':'')+'" aria-label="'+(pronto?'Pegar o presente':ganhou?'Presente ganho':'Presente da coleção')+'"><span id="arte51"></span>'+(pronto?'<b>PEGAR!</b>':ganhou?'<i>✓</i>':'<i>🔒</i>')+'</button></div>'+
       '<div class="fila51 f51-'+aba+'" id="fila51"></div>','wide colecoes51');
     const $=d.$;
     $('#modal').querySelectorAll('[data-a51]').forEach(b=>{
       b.querySelector('.cara51')?.appendChild(d.cara(b.dataset.a51));
       b.onclick=()=>{d.SFX.pop();abrir(b.dataset.a51,true)};
     });
     $('#arte51').appendChild(d.item(item,52));
     $('#premio51').onclick=()=>{
       if(espera(aba))return festejar(aba);
       d.SFX.pop();d.toast(S.premios51.includes(aba)?itens[item].n+' · NA MOCHILA':'COMPLETE A FILEIRA!');
     };
     d.fileiras[aba].montar($('#fila51'),new Set(tem(aba)));
     if(!calado)d.SFX.pop();
   }
   function festejar(id){
     const item=premiar(id);if(!item)return;
     d.showModal('<div class="ganhou51"><div class="luz51"></div><div id="ganho51"></div><b>'+itens[item].n+'!</b><div class="cfg"><button class="cbtn" id="ver51" aria-label="Ver na mochila">🎒 VER</button><button class="cbtn green" id="ok51" aria-label="Voltar às coleções">👍</button></div></div>','colecoes51 festa51');
     d.$('#ganho51').appendChild(d.item(item,150));
     d.$('#ver51').onclick=()=>{d.SFX.pop();d.mochila(item)};d.$('#ok51').onclick=()=>abrir(id);
     soltar(d.$('#modal'));d.SFX.win();d.say('Olha! Você ganhou um presente pro castelo!',true,'presente');
     return item;
   }
   // Uma célula: colorida e tocável quando já é dela, sombra quando falta.
   function celula(raiz,{arte,ok,nome,dica,toque}){
     const b=document.createElement('button');b.className='cel51'+(ok?' ok51':'');b.setAttribute('aria-label',ok?nome:nome&&dica?'Falta: '+dica:'Falta');
     if(typeof arte==='string')b.innerHTML=arte;else b.appendChild(arte);
     b.onclick=()=>{
       d.SFX[ok?'coin':'pop']();b.classList.remove('pula51');void b.offsetWidth;b.classList.add('pula51');
       if(toque)return toque();
       d.toast(ok?nome:dica);
     };
     raiz.appendChild(b);return b;
   }
   // Pelo laço do jogo: anima a janela e, de vez em quando, avisa que há presente esperando.
   function quadro(agora){
     quadroFogos(agora);
     if(agora-relogio<1500)return;relogio=agora;
     const p=pendentes();d.sinal(p.length>0);
     if(!d.calmo())return;
     const novo=p.find(id=>!avisados?.includes(id));avisados=p;
     if(novo){aba=novo;d.toast('🎁 COLEÇÃO COMPLETA!');d.SFX.win()}
   }
   return {abrir,festejar,premiar,pendentes,conta,cheia,celula,quadro,FILEIRAS};
 }
 return {create,FILEIRAS,IDS,itens,peca,lista};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Colecoes51;
