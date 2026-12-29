// A fonte da praça atende um desejo por vez. Uma moeda voa e volta uma surpresa.
// Sem moeda a fonte também responde: ninguém fica de fora.
const Fonte50=(()=>{
 const SURPRESAS=['petalas','coracoes','flutuar','arcoiris','passarinhos'],ESPERA=6;
 // Nunca uma das duas últimas, para as cinco aparecerem logo.
 function sortear(antes=[],r=Math.random){
   const de=SURPRESAS.filter(k=>!antes.includes(k));
   return de[Math.min(de.length-1,Math.floor(r()*de.length))];
 }
 function create(d){
   const {S,P}=d,rand=d.rand||Math.random;
   const [X,Y]=d.lugar;
   let antes=[],livre=-99,agora=0,moeda=null,festa=null,brilho=-9;
   const topo=()=>d.w2s(X*16,Y*16,20);
   function pedir(){
     if(!d.mundo())return false;
     // Um toque repetido só respinga. Não gasta outra moeda.
     if(agora<livre){d.SFX.water();d.addParts(X*16,Y*16-10,'💦',2,{size:13,up:30});return false}
     livre=agora+ESPERA;d.faceTo(X-.5,Y-.5);
     if(S.stars>0){
       S.stars--;d.save();d.updateHUD();d.setAct(1,.6);
       const s=d.w2s(P.fx*16,P.fy*16,16);
       moeda={x:s.x,y:s.y,t:0};
     }else{
       d.toast('⛲ A FONTE DEU UM PRESENTE!');brilho=agora;d.SFX.water();surpresa();
     }
     return true;
   }
   function surpresa(){
     const k=sortear(antes,rand);antes=[k,antes[0]];
     festa={k,t:agora};brilho=agora;
     d.addParts(X*16,Y*16-14,'💦',3,{size:14,up:46});
     d.setAct(4,1.2);d.SFX.magic();
     const nome={petalas:'🌸 PÉTALAS!',coracoes:'💗 CORAÇÕES!',flutuar:'✨ VOCÊ FLUTUA!',arcoiris:'🌈 ARCO-ÍRIS!',passarinhos:'🐦 PASSARINHOS!'}[k];
     d.toast(nome);d.say('Seu desejo!',true,'legal');
     if(k==='petalas')d.petalas();
     else if(k==='coracoes')d.efeito('hearts',18);
     else if(k==='flutuar')d.efeito('float',18);
     else if(k==='arcoiris')d.efeito('rainbow',18);
     return k;
   }
   function tick(dt,t){
     agora=t;
     if(moeda&&(moeda.t+=dt/.75)>=1){moeda=null;d.SFX.coin();if(d.mundo())surpresa()}
     if(festa&&t-festa.t>7)festa=null;
   }
   // Vai até o lado mais perto da borda.
   function ir(){
     // Na quina de quatro casas, qualquer uma delas. No meio de uma casa, uma das quatro vizinhas, que também são da fonte.
     const c=(X%1?[[0,-1],[-1,0],[1,0],[0,1]].map(([a,b])=>[Math.floor(X)+a,Math.floor(Y)+b]):[[X-1,Y-1],[X,Y-1],[X-1,Y],[X,Y]]).sort((a,b)=>Math.hypot(a[0]+.5-P.fx,a[1]+.5-P.fy)-Math.hypot(b[0]+.5-P.fx,b[1]+.5-P.fy))[0];
     d.goNear(c[0],c[1],pedir);
   }
   const alvo=()=>({self:1,lbl:'DESEJO',run:ir});
   const arco=['#ff7b8a','#ffb056','#ffe36e','#7fdc8b','#74c4fb','#b79bf5'];
   function ave(c,x,y,k,t,cor){
     c.save();c.translate(x,y);c.scale(k,Math.abs(k));c.lineJoin='round';c.strokeStyle='#5a3a55';c.lineWidth=1.25;
     const a=Math.sin(t*15);
     c.fillStyle=cor;c.beginPath();c.moveTo(-8,0);c.lineTo(-16,-4);c.lineTo(-15,3);c.closePath();c.fill();c.stroke();
     c.beginPath();c.ellipse(0,0,10,7.4,0,0,7);c.fill();c.stroke();
     c.beginPath();c.arc(8,-5,5.8,0,7);c.fill();c.stroke();
     c.fillStyle='#fff6df';c.beginPath();c.ellipse(1.5,3,6,3.3,0,0,7);c.fill();
     c.fillStyle='#ffb340';c.beginPath();c.moveTo(13.2,-6.5);c.lineTo(19,-4.4);c.lineTo(13.2,-2.6);c.closePath();c.fill();c.stroke();
     c.fillStyle='#3c2438';c.beginPath();c.arc(9.8,-6,1.4,0,7);c.fill();
     // A asa é da cor do corpo, clareada por cima.
     c.beginPath();c.moveTo(-6,-2);c.quadraticCurveTo(-13,-3-13*a,-7,-5-15*a);c.quadraticCurveTo(5,-5-11*a,4,-1);c.quadraticCurveTo(-1,3,-6,-2);c.closePath();
     c.fillStyle=cor;c.fill();c.fillStyle='#ffffff66';c.fill();c.stroke();
     c.restore();
   }
   function ui(c,t){
     if(!d.mundo())return;
     const s=topo(),z=d.Z()/2.6;
     if(moeda){
       const u=moeda.t,x=moeda.x+(s.x-moeda.x)*u,y=moeda.y+(s.y-moeda.y)*u-Math.sin(Math.PI*u)*78,k=Math.cos(t*16);
       c.save();c.translate(x,y);c.scale(Math.max(.18,Math.abs(k)),1);
       c.fillStyle='#c57d1f';c.beginPath();c.arc(0,1.5,13,0,7);c.fill();c.fillStyle='#ffd34d';c.beginPath();c.arc(0,0,12,0,7);c.fill();
       c.strokeStyle='#fff2b0';c.lineWidth=2;c.beginPath();c.arc(0,0,8.6,0,7);c.stroke();d.star5(c,0,0,6,'#fff6c8');c.restore();
     }
     const b=t-brilho;
     if(b>=0&&b<1){
       c.save();c.strokeStyle='#fff3a8';
       for(const j of [0,.22]){const u=b-j;if(u<=0)continue;c.globalAlpha=Math.max(0,1-u*1.2);c.lineWidth=4*(1-u)+.5;c.beginPath();c.ellipse(s.x,s.y+8,(16+u*74)*z,(9+u*42)*z,0,0,7);c.stroke()}
       c.restore();
     }
     if(!festa)return;
     const u=t-festa.t,a=Math.max(0,Math.min(1,u*1.6,(7-u)*1.2));
     if(festa.k==='arcoiris'){
       c.save();c.globalAlpha=a*.86;c.lineWidth=9*z;
       const cresce=Math.min(1,u/1.1);
       arco.forEach((cor,i)=>{c.strokeStyle=cor;c.beginPath();c.arc(s.x,s.y+36*z,(142-i*8.4)*z,Math.PI,Math.PI+Math.PI*cresce);c.stroke()});
       c.restore();
     }else if(festa.k==='passarinhos'){
       const [W]=d.tela();
       c.save();c.globalAlpha=a;
       for(let i=0;i<7;i++){
         const v=Math.max(0,u-i*.16),lado=i%2?1:-1,g=v*1.5+i;
         const x=s.x+lado*(Math.sin(g)*46+v*v*10+v*(18+i*5))*z,y=s.y-(v*30+Math.cos(g*1.3)*20-10)*z;
         if(x<-30||x>W+30||!v)continue;
         ave(c,x,y,(Math.cos(g)*46*1.5+v*20>0?lado:-lado)*.95,t+i,['#7cc7f2','#ffb0cf','#ffdc79','#a7e0a0'][i%4]);
       }
       c.restore();
     }
   }
   return {pedir,surpresa,ir,alvo,tick,ui,get ultima(){return antes[0]||''},get festa(){return festa?.k||''},get moeda(){return !!moeda},get pronta(){return agora>=livre}};
 }
 return {create,sortear,SURPRESAS,ESPERA};
})();
if(typeof module!=='undefined')module.exports=Fonte50;
