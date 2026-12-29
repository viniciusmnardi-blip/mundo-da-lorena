// Aquário da pesca. Os sete achados do lago ganham vida numa caixa de vidro:
// quem já foi pescado nada, quem falta aparece só como sombra.
const Aquario51=(()=>{
 const LISTA=['peixe','peixinho','baiacu','siri','polvo','camarao','bota'],TODOS=LISTA.length;
 const tau=Math.PI*2,tinta='#4b2f58',L=160,A=128,QUADROS=4;
 // Lugar de cada um no vidro (fração da largura e da altura), tamanho e passeio.
 const CASA={
  peixe:[.17,.33,1,.075],peixinho:[.4,.2,.84,.08],baiacu:[.63,.36,1,.045],polvo:[.86,.42,1.08,.02],
  camarao:[.4,.6,.8,.06],siri:[.2,.83,.95,.05],bota:[.66,.8,.92,0]
 };
 /* ----- desenho das sete figuras, sempre olhando para a direita ----- */
 function pintor(c){
   const cor=(f,l=3.2)=>{c.fillStyle=f;c.fill();if(l){c.lineWidth=l;c.strokeStyle=tinta;c.stroke()}};
   const oval=(x,y,a,b,f,l,g=0)=>{c.beginPath();c.ellipse(x,y,a,b,g,0,tau);cor(f,l)};
   const forma=(f,l,x,y,...p)=>{c.beginPath();c.moveTo(x,y);for(let i=0;i<p.length;i+=4)c.quadraticCurveTo(p[i],p[i+1],p[i+2],p[i+3]);c.closePath();cor(f,l)};
   const olho=(x,y,r=6)=>{
     oval(x,y,r,r*1.12,'#fff',2.4);oval(x+r*.2,y+r*.08,r*.56,r*.68,tinta,0);oval(x+r*.36,y-r*.24,r*.2,r*.22,'#fff',0);
   };
   const boca=(x,y,r=5)=>{c.beginPath();c.arc(x,y,r,.25,Math.PI-.25);c.lineWidth=2.6;c.strokeStyle=tinta;c.stroke()};
   const rosto=(x,y)=>oval(x,y,5,3,'#ff7f9a88',0);
   // Pinta o corpo, põe as manchas por dentro e só depois passa o contorno.
   const corpo=(traco,f,dentro)=>{c.beginPath();traco();c.closePath();c.fillStyle=f;c.fill();c.save();c.clip();dentro();c.restore();c.beginPath();traco();c.closePath();c.lineWidth=3.2;c.lineJoin='round';c.strokeStyle=tinta;c.stroke()};
   return {cor,oval,forma,olho,boca,rosto,corpo};
 }
 const figuras={
  peixe(c,q){
    const {oval,forma,olho,boca,rosto,corpo}=pintor(c);
    forma('#2f86c9',3.2,-30,0,-44,-10,-56,-20+q*5,-50,q*4,-56,20+q*5,-44,10,-30,0);
    forma('#3f9bdc',3.2,-14,-20,0,-40,16,-23,2,-20,-14,-20);
    corpo(()=>{c.moveTo(-36,0);c.bezierCurveTo(-18,-32,28,-32,45,0);c.bezierCurveTo(28,30,-18,30,-36,0)},'#5cb8f0',()=>{
    oval(8,20,42,17,'#d9f4ff',0);
    c.lineWidth=5;c.strokeStyle='#3a97d8';for(const x of [-22,-8]){c.beginPath();c.arc(x-14,0,18,-.9,.9);c.stroke()}
    oval(4,-19,20,5,'#a8e0ff',0,-.1)});
    forma('#2f86c9',2.8,0,8,-14,12+q*3,-12,22+q*4,2,20,8,11);
    olho(26,-6,7);boca(34,5,5);rosto(20,7);
  },
  peixinho(c,q){
    const {oval,forma,olho,boca,rosto,corpo}=pintor(c);
    forma('#ff8f2e',3.2,-24,0,-36,-18,-50,-22+q*5,-42,q*4,-50,22+q*5,-36,18,-24,0);
    forma('#ffc83a',3.2,-18,-20,-6,-44,18,-30,14,-22,16,-18);forma('#ffc83a',3.2,-10,20,-4,38,12,30,10,24,10,19);
    corpo(()=>c.ellipse(4,0,34,25,0,0,tau),'#ffa63d',()=>{
    c.fillStyle='#fff6e4';for(const x of [-16,8]){c.beginPath();c.ellipse(x,0,6,30,.08,0,tau);c.fill()}
    c.fillStyle='#ff6f91';c.beginPath();c.ellipse(-30,0,9,30,0,0,tau);c.fill();
    oval(4,-17,20,4,'#ffe0a0',0)});
    forma('#ff8f2e',2.8,-4,6,-18,8+q*4,-16,18+q*5,-4,18,2,10);
    olho(23,-5,6.6);boca(30,5,4.4);rosto(19,8);
  },
  baiacu(c,q){
    const {oval,forma,olho,boca,rosto,corpo}=pintor(c);
    for(let i=0;i<18;i++){
      const a=i*tau/18,x=Math.cos(a),y=Math.sin(a);if(x<-.92)continue;
      forma('#f0b93b',2.6,2+x*34-y*5,y*30+x*5,2+x*40,y*35,2+x*44,y*39,2+x*40,y*35,2+x*34+y*5,y*30-x*5);
    }
    forma('#f2a02f',3,-32,0,-42,-8,-50,-13+q*4,-46,q*3,-50,13+q*4,-42,8,-32,0);
    corpo(()=>c.ellipse(2,0,36,32,0,0,tau),'#ffd85c',()=>{
    oval(6,24,40,20,'#fff8df',0);for(const [x,y,r] of [[-18,-14,5],[-4,-22,4],[-22,2,3.4],[10,-24,3]])oval(x,y,r,r,'#dc8f36',0)});
    forma('#f2a02f',2.8,-6,4,-22,2+q*5,-20,14+q*5,-8,16,-2,10);
    olho(10,-7,8);olho(28,-7,6.4);oval(22,8,5,4,'#e2587a',2.4);rosto(6,7);
  },
  siri(c,q){
    const {oval,forma,olho,boca,rosto,corpo}=pintor(c);
    c.lineCap='round';
    for(const s of [-1,1])for(let i=0;i<3;i++){
      for(const [w,k] of [[8,tinta],[4,'#e8553f']]){c.lineWidth=w;c.strokeStyle=k;c.beginPath();c.moveTo(s*(18+i*5),10+i*2);c.lineTo(s*(34+i*4),14+i*7+(i%2?q:-q)*2);c.lineTo(s*(36+i*3),25+i*6);c.stroke()}
    }
    for(const s of [-1,1]){
      for(const [w,k] of [[11,tinta],[6,'#f26a4c']]){c.lineWidth=w;c.strokeStyle=k;c.beginPath();c.moveTo(s*26,-2);c.lineTo(s*41,-12);c.stroke()}
      const y=-27+q*s*3;
      oval(s*45,y,13,14,'#f26a4c',3.2,s*.3);forma('#fff2da',2.4,s*45,y-2,s*40,y-12,s*42,y-20,s*48,y-12,s*52,y-17,s*52,y-8,s*45,y-2);
    }
    for(const s of [-1,1]){for(const [w,k] of [[8,tinta],[4,'#f26a4c']]){c.lineWidth=w;c.strokeStyle=k;c.beginPath();c.moveTo(s*9,-8);c.lineTo(s*10,-22);c.stroke()}}
    corpo(()=>c.ellipse(0,6,33,22,0,0,tau),'#f26a4c',()=>{
    oval(0,24,30,12,'#ffb590',0);oval(-6,-9,19,5,'#ff9c78',0)});
    olho(-10,-24,7);olho(10,-24,7);boca(0,6,7);rosto(-17,8);rosto(17,8);
  },
  polvo(c,q){
    const {oval,olho,boca,rosto,corpo}=pintor(c);
    c.lineCap='round';
    for(let i=0;i<5;i++){
      const x=-28+i*14,s=i<2?-1:i>2?1:q*.5,k=i%2?q:-q;
      for(const [w,f] of [[15,tinta],[9.4,i%2?'#a764cf':'#b878dd']]){
        c.lineWidth=w;c.strokeStyle=f;c.beginPath();c.moveTo(x*.8,12);c.bezierCurveTo(x,26,x+s*3+k*4,34,x+s*10+k*4,42-Math.abs(i-2));c.stroke();
      }
      oval(x+s*8+k*3,38,2.2,2.2,'#f7d2f5',0);
    }
    corpo(()=>{c.moveTo(-32,14);c.bezierCurveTo(-40,-50,40,-50,32,14);c.bezierCurveTo(20,24,-20,24,-32,14)},'#b878dd',()=>{oval(-10,-27,14,6,'#dcb0f2',0,-.5);oval(0,24,34,9,'#9a58c2',0)});
    olho(-11,-6,8.4);olho(12,-6,8.4);boca(1,5,6);rosto(-22,6);rosto(23,6);
  },
  camarao(c,q){
    const {oval,forma,olho,boca,rosto,corpo}=pintor(c);
    c.lineCap='round';c.lineWidth=2.8;c.strokeStyle=tinta;
    for(const s of [0,1]){c.beginPath();c.moveTo(30,-16);c.quadraticCurveTo(52,-34-s*8+q*2,20-s*26,-42+q*2);c.stroke()}
    for(let i=0;i<4;i++){c.lineWidth=4;c.beginPath();c.moveTo(18-i*11,12-i*1.5);c.lineTo(20-i*13+q*3,24-i);c.stroke()}
    forma('#ff6f61',3,-34,22,-50,22+q*4,-54,34+q*3,-42,36,-34,42+q*3,-26,34,-28,26);
    for(const [x,y,a,b,g] of [[-31,17,12,13,.7],[-24,4,14,15,.45],[-11,-5,16,16,.15],[5,-8,18,17,0]])oval(x,y,a,b,'#ff9a86',3,g);
    corpo(()=>c.ellipse(21,-7,22,17,.12,0,tau),'#ff8573',()=>{oval(20,-17,16,5,'#ffc0ae',0,.1);oval(22,8,20,6,'#ffd2c2',0)});
    olho(28,-11,6.8);boca(33,0,4.4);rosto(21,1);
  },
  bota(c,q){
    const {oval,forma,olho,boca,rosto,corpo}=pintor(c);
    corpo(()=>{c.moveTo(-26,-34);c.lineTo(8,-34);c.lineTo(9,2);c.bezierCurveTo(28,0,44,8,43,24);c.lineTo(-27,24)},'#8d6ac2',()=>{
    oval(-16,-6,6,28,'#b496e0',0);oval(30,8,14,4,'#b496e0',0,.3)});
    c.beginPath();c.roundRect(-30,22,76,10,5);c.fillStyle='#5b4386';c.fill();c.stroke();
    c.beginPath();c.roundRect(-31,-42,44,12,6);c.fillStyle='#ffd15c';c.fill();c.stroke();
    // Um raminho e uma flor: a bota virou casa.
    c.lineCap='round';c.lineWidth=4;c.strokeStyle='#3f9c5d';c.beginPath();c.moveTo(-9,-42);c.quadraticCurveTo(-12+q*2,-50,-8+q*3,-54);c.stroke();
    for(let i=0;i<5;i++)oval(-8+q*3+6*Math.cos(i*tau/5-.3),-54+6*Math.sin(i*tau/5-.3),4,4,'#ff8fb8',0);oval(-8+q*3,-54,3.4,3.4,'#ffe169',0);
    olho(-14,-10,6.6);olho(1,-10,6.6);boca(-6,0,5);rosto(-20,0);rosto(8,1);
  }
 };
 const guardadas=new Map();
 function folha(fn,w=L,h=A){const cv=document.createElement('canvas');cv.width=w;cv.height=h;fn(cv.getContext('2d'));return cv}
 function arte(k,quadro=0){
   const id=k+quadro;
   if(!guardadas.has(id))guardadas.set(id,folha(c=>{c.translate(L/2,A/2+(k==='bota'?9:k==='polvo'?2:k==='siri'?4:0));c.scale(1.12,1.12);figuras[k](c,Math.sin(quadro/QUADROS*tau))}));
   return guardadas.get(id);
 }
 // A mesma figura num azul só: mostra quem falta sem contar o nome.
 function sombra(k){
   const id='~'+k;
   if(!guardadas.has(id))guardadas.set(id,folha(c=>{c.drawImage(arte(k),0,0);c.globalCompositeOperation='source-in';c.fillStyle='#0d4f83';c.fillRect(0,0,L,A)}));
   return guardadas.get(id);
 }
 const urls=new Map();
 function url(k){if(!urls.has(k))urls.set(k,arte(k).toDataURL?.('image/png')||'');return urls.get(k)}
 /* ----- regras ----- */
 const lista=v=>Array.isArray(v)?[...new Set(v.filter(n=>Number.isInteger(n)&&n>=0&&n<TODOS))]:[];
 // Partida de antes do aquário: começa com o que estiver na mochila.
 function validar(v,s){
   if(Array.isArray(v))return lista(v);
   return s?.fish>0?LISTA.map((k,i)=>s.bag?.['f:'+k]>0?i:-1).filter(i=>i>=0):[];
 }
 // Depois de três repetidos seguidos, o próximo é sempre um que falta.
 function escolher(tem,repetidos,r=Math.random){
   const falta=LISTA.map((_,i)=>i).filter(i=>!tem.includes(i));
   const de=falta.length&&repetidos>=3?falta:LISTA.map((_,i)=>i);
   return de[Math.min(de.length-1,Math.floor(r()*de.length))];
 }
 /* ----- o vidro ----- */
 let vivo=null;
 function cenario(w,h){
   return folha(c=>{
     const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#b9f1fb');g.addColorStop(.5,'#62c8ea');g.addColorStop(1,'#3a93d0');
     c.fillStyle=g;c.fillRect(0,0,w,h);
     c.fillStyle='#ffffff26';for(const [x,a] of [[.1,.09],[.34,.14],[.66,.1]]){c.beginPath();c.moveTo(w*x,0);c.lineTo(w*(x+a),0);c.lineTo(w*(x+a-.13),h);c.lineTo(w*(x-.2),h);c.closePath();c.fill()}
     const k=h/300,areia=(y,cor)=>{c.fillStyle=cor;c.beginPath();c.moveTo(0,h);c.lineTo(0,y);c.bezierCurveTo(w*.25,y-22*k,w*.4,y+18*k,w*.62,y-4*k);c.bezierCurveTo(w*.8,y-20*k,w*.92,y+8*k,w,y-8*k);c.lineTo(w,h);c.closePath();c.fill()};
     areia(h*.84,'#e8bd77');areia(h*.875,'#ffe0a0');
     // Pedras, corais e um castelinho de areia no fundo.
     const oval=(x,y,a,b,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,tau);c.fill()};
     for(const [x,y,r,f] of [[.035,.9,26,'#8f86b8'],[.075,.93,17,'#a89fcd'],[.955,.92,28,'#8f86b8'],[.915,.95,16,'#b3aad6']]){oval(w*x,h*y,r*k*1.25,r*k,f);oval(w*x-r*.3*k,h*y-r*.34*k,r*.6*k,r*.36*k,'#ffffff40')}
     c.lineCap='round';
     for(const [x,f] of [[.115,'#ff7f9d'],[.885,'#ff9f5a']])for(const [a,b] of [[0,-58],[-20,-40],[19,-44],[-9,-52],[10,-54]]){c.strokeStyle=f;c.lineWidth=9*k;c.beginPath();c.moveTo(w*x,h*.92);c.quadraticCurveTo(w*x+a*.2*k,h*.92+b*.5*k,w*x+a*k,h*.92+b*k);c.stroke();oval(w*x+a*k,h*.92+b*k,6.4*k,6.4*k,'#fff2')}
     for(const [x,y] of [[.33,.95],[.46,.93],[.55,.97],[.79,.96]]){oval(w*x,h*y,7*k,5*k,'#fff4d6');oval(w*x,h*y+1.5*k,4*k,2*k,'#f3c98a')}
   },w,h);
 }
 // tem(): achados. novo: índice de quem acabou de chegar. toque(k,tem): resposta ao dedo.
 function montar(cv,{tem,novo=-1,toque}){
   vivo={cv,tem,novo,inicio:null,antes:-99,giro:{},onde:{}};
   cv.onclick=e=>{
     const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
     let melhor=null,d=.02;
     LISTA.forEach((k,i)=>{const p=vivo?.onde[k];if(!p)return;const q=(p[0]-x)**2+((p[1]-y)*r.height/r.width)**2;if(q<d){d=q;melhor=i}});
     if(melhor==null)return;
     const ok=tem().includes(melhor);if(ok&&vivo)vivo.giro[LISTA[melhor]]=vivo.hora;
     toque?.(melhor,ok);
   };
   return cv;
 }
 // Chamado pelo laço do jogo. Sem janela aberta não custa nada.
 function quadro(agora){
   const o=vivo;if(!o||agora-o.antes<32)return;
   if(o.cv.isConnected===false){vivo=null;return}
   o.antes=agora;
   const w0=o.cv.clientWidth,h0=o.cv.clientHeight;if(!w0||!h0)return;
   const dpr=Math.min(2,globalThis.devicePixelRatio||1),w=Math.round(w0*dpr),h=Math.round(h0*dpr);
   if(!o.fundo||o.cv.width!==w||o.cv.height!==h){o.cv.width=w;o.cv.height=h;o.fundo=cenario(w,h)}
   o.inicio??=agora;const t=o.hora=(agora-o.inicio)/1000,c=o.cv.getContext('2d'),k=h/300;
   c.drawImage(o.fundo,0,0);
   // Algas balançam devagar.
   c.lineCap='round';
   for(const [x,n,f] of [[.29,3,'#2f9b6b'],[.525,2,'#4db56f'],[.78,3,'#2f9b6b']])for(let i=0;i<n;i++){
     const X=w*x+(i-(n-1)/2)*13*k,H=(74+i%2*22)*k,s=Math.sin(t*1.2+x*9+i)*9*k;
     c.strokeStyle=f;c.lineWidth=8*k;c.beginPath();c.moveTo(X,h*.93);c.bezierCurveTo(X-s,h*.93-H*.4,X+s,h*.93-H*.7,X+s*1.3,h*.93-H);c.stroke();
   }
   const tenho=o.tem(),u=Math.min(w*.2/L,h*.36/A);
   LISTA.forEach((id,i)=>{
     const [x,y,m,passeio]=CASA[id],f=.42+i*.045,fase=t*f+i*2.1,quieto=!tenho.includes(i);
     const chegada=i===o.novo?t:9;
     let X=x+(quieto?0:Math.sin(fase)*passeio),Y=y+(quieto?0:Math.sin(t*1.3+i*1.7)*(id==='bota'||id==='siri'?0:.018)),e=m*u,gira=0;
     const lado=passeio>.03&&id!=='siri'&&!quieto&&Math.cos(fase)<0?-1:1;
     if(chegada<1.5){
       // Mergulha do alto e cresce por um instante.
       const v=Math.min(1,chegada/1.05),q=1-(1-v)**3;Y=-.2+(Y+.2)*q;X=.5+(X-.5)*q;e*=1.75-.75*Math.min(1,chegada/1.5);gira=(1-q)*-1.1;
     }
     o.onde[id]=[X,Y];
     const g=t-(o.giro[id]??-9);if(g<.7){gira+=g/.7*tau;Y-=Math.sin(g/.7*Math.PI)*.05}
     c.save();c.translate(X*w,Y*h);
     if(quieto){c.globalAlpha=.3;c.scale(e,e);c.drawImage(sombra(id),-L/2,-A/2);c.restore();
       c.save();c.globalAlpha=.86;c.font='900 '+Math.round(34*k)+'px "Baloo 2",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#e8f8ff';c.fillText('?',X*w,Y*h+2*k);c.restore();return}
     if(chegada<4){c.save();c.rotate(t*.5);c.globalAlpha=Math.min(.75,(4-chegada)*.6);c.fillStyle='#fff6b8';for(let j=0;j<8;j++){c.rotate(tau/8);c.beginPath();c.moveTo(0,0);c.lineTo(-9*k,-74*k*m);c.lineTo(9*k,-74*k*m);c.closePath();c.fill()}c.restore()}
     c.rotate(gira+Math.sin(t*2+i)*.05);c.scale(e*lado,e);
     c.drawImage(arte(id,Math.floor(t*(id==='bota'?2:5.4)+i)%QUADROS),-L/2,-A/2);c.restore();
     // Bolhinhas saem de quem nada; da bota, mais ainda.
     const b=(t*.34+i*.29)%1;if(b<.9){c.strokeStyle='#ffffffbb';c.lineWidth=1.8*k;c.beginPath();c.arc((X+.035*lado)*w+Math.sin(b*9+i)*5*k,Y*h-24*k-b*h*.34,(2.4+b*4)*k,0,tau);c.stroke()}
   });
   if(o.novo>=0&&t<1.6){
     // Respingos na superfície quando o novo morador entra.
     c.fillStyle='#ffffffd8';for(let j=0;j<12;j++){const v=t-.12;if(v<0||v>.8)break;const a=(j-5.5)*.24;c.beginPath();c.arc(w*.5+Math.sin(a)*v*230*k,h*.06-(Math.cos(a)*v*150-v*v*260)*k,(5-v*5)*k,0,tau);c.fill()}
   }
   // Linha d'água e brilho do vidro.
   c.fillStyle='#ffffff8c';c.beginPath();c.moveTo(0,0);c.lineTo(w,0);for(let j=8;j>=0;j--)c.lineTo(w*j/8,(9+Math.sin(t*2+j*1.4)*3)*k);c.closePath();c.fill();
 }
 // Um vulto nada até a boia antes da fisgada. q: 0 longe, 1 na isca. [dx,dy]: de onde vem.
 function vulto(c,x,y,dx,dy,q,t){
   const e=1-(1-q)**2,v=(1-e)*30,balanco=Math.sin(t*5)*(1-e)*3;
   const X=x+dx*v-dy*balanco,Y=y+dy*v*.62+dx*balanco+2.6,a=Math.atan2(-dy*.62,-dx);
   c.save();c.globalAlpha*=.12+.3*e;c.translate(X,Y);c.rotate(a);c.fillStyle='#0c3f6b';
   c.beginPath();c.ellipse(-4,0,7.2,3.1,0,0,tau);c.fill();
   c.beginPath();c.moveTo(-10,0);c.lineTo(-15.5,-3.4+Math.sin(t*9)*1.3);c.lineTo(-15.5,3.4+Math.sin(t*9)*1.3);c.closePath();c.fill();c.restore();
 }
 return {LISTA,arte,sombra,url,validar,escolher,montar,quadro,vulto};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Aquario51;
