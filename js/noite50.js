// À noite, vaga-lumes piscam pela vila. Cinco no pote viram uma lanterna até de manhã.
// Tudo o que brilha é desenhado depois da penumbra, com halos prontos em canvas.
const Noite50=(()=>{
 const CHEIO=5,MAXIMO=8;
 const contar=v=>Number.isInteger(v)&&v>=0&&v<=CHEIO?v:0;
 const total=v=>Number.isSafeInteger(v)&&v>=0?v:0;
 const halos=new Map();
 // [distância do centro, opacidade]. A cor entra uma vez só, no canvas guardado.
 function halo(cor,passos=[[0,1],[1,0]],lado=128){
   const k=cor+'|'+passos+lado;
   if(!halos.has(k)){
     const cv=document.createElement('canvas');cv.width=cv.height=lado;
     const g=cv.getContext('2d'),r=lado/2,f=g.createRadialGradient(r,r,0,r,r,r);
     for(const [p,a] of passos)f.addColorStop(p,`rgba(${cor},${a})`);
     g.fillStyle=f;g.fillRect(0,0,lado,lado);halos.set(k,cv);
   }
   return halos.get(k);
 }
 const perto=(x,y,campos)=>campos.some(([a,b,c,d])=>x>=a&&x<=c&&y>=b&&y<=d);
 // Lago, floresta, campo e bosque têm a noite mais cheia.
 const CAMPOS=(typeof Planta51==='undefined'?require('./planta51'):Planta51).campos;

 function create(d){
   const {S,P}=d,rand=d.rand||Math.random;
   S.vagalumes50=contar(S.vagalumes50);S.noites50=total(S.noites50);
   const soltos=[],voando=[],brilhos=[];
   let espera=0,estrela=null,proxima=16+rand()*14,pulo=-9,agora=0,acesa=-9;
   const ativo=()=>d.mundo()&&!d.quieto()&&d.escuro()>.55&&d.chuva()<.3;
   const pote=()=>({x:36,y:142});
   const cheio=()=>S.vagalumes50>=CHEIO;
   const lugar=v=>[v.x+Math.sin(agora*.55+v.f)*.8+Math.sin(agora*1.3+v.f*2)*.25,v.y+Math.cos(agora*.47+v.f*1.7)*.7];
   const na=v=>{const [x,y]=lugar(v);return d.w2s(x*16,y*16,15+3*Math.sin(agora*1.9+v.f))};
   function nascer(){
     const a=rand()*Math.PI*2,r=2.9+rand()*5.6;
     soltos.push({x:P.fx+Math.cos(a)*r,y:P.fy+Math.sin(a)*r,f:rand()*6.28,t:0});
   }
   function amanhecer(){
     soltos.length=voando.length=0;estrela=null;
     if(!S.vagalumes50)return false;
     S.vagalumes50=0;d.save();return true;
   }
   function pegar(v){
     const i=soltos.indexOf(v);if(i<0)return false;
     const p=na(v);soltos.splice(i,1);espera=2.2;
     d.vaga(cheio()?CHEIO:S.vagalumes50+1);
     if(cheio()){soltar(p.x,p.y,7);return true}
     S.vagalumes50++;
     voando.push({x:p.x,y:p.y,t:0,n:S.vagalumes50});
     if(cheio())S.noites50++;
     d.save();return true;
   }
   function guardado(n){
     pulo=agora;
     if(n<CHEIO)return d.toast('✨ '+n+'/'+CHEIO);
     acesa=agora;d.burst(40);d.SFX.magic();d.setAct(4,1.4);
     d.toast('🏮 LANTERNA ACESA!');d.say('Você acendeu a lanterna!',true,'legal');
   }
   function soltar(x,y,n=10){
     for(let i=0;i<n;i++){const a=rand()*6.28,f=30+rand()*90;brilhos.push({x,y,vx:Math.cos(a)*f,vy:Math.sin(a)*f-20,t:0,m:.6+rand()*.6,r:3+rand()*4})}
   }
   function riscar(){
     const [W,H]=d.tela(),v=rand()<.5;
     // Atravessa o alto da tela devagar, entre as moedas e o menu.
     const e=W*.26,f=W*.86;
     estrela={t:0,dur:3.4,x0:v?f:e,y0:Math.max(64,H*.17),x1:v?e:f,y1:H*.4};
   }
   const ponto=e=>{const u=e.t/e.dur;return [e.x0+(e.x1-e.x0)*u,e.y0+(e.y1-e.y0)*u]};
   function tick(dt,t){
     agora=t;
     const luz=d.escuro();
     if(luz<.4&&(S.vagalumes50||soltos.length))amanhecer();
     for(let i=voando.length-1;i>=0;i--){const v=voando[i];if((v.t+=dt/.85)>=1){voando.splice(i,1);guardado(v.n)}}
     for(let i=brilhos.length-1;i>=0;i--){const b=brilhos[i];b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=60*dt;if(b.t>b.m)brilhos.splice(i,1)}
     if(!ativo()){soltos.length=0;estrela=null;return}
     const fim=cheio()?4:perto(P.fx,P.fy,CAMPOS)?MAXIMO:5;
     espera-=dt;
     if(soltos.length<fim&&espera<=0){nascer();espera=soltos.length<3?.15:.9}
     for(let i=soltos.length-1;i>=0;i--){
       const v=soltos[i],[x,y]=lugar(v),k=Math.hypot(x-P.fx,y-P.fy);v.t+=dt;
       if(k>12)soltos.splice(i,1);
       else if(k<.95&&v.t>.6)pegar(v);
     }
     if(estrela){if((estrela.t+=dt)>estrela.dur)estrela=null}
     else if((proxima-=dt)<=0){riscar();proxima=45+rand()*45}
   }
   function tap(sx,sy){
     if(!d.mundo()||d.quieto())return false;
     if(estrela){
       const [x,y]=ponto(estrela);
       if(Math.hypot(sx-x,sy-y)<50){
         estrela=null;soltar(x,y,22);d.SFX.magic();d.addStars(1,x,y);
         d.toast('🌠 +1 🪙');d.say('Uma estrela cadente!',true,'isso48');return true;
       }
     }
     let melhor=null,k=32;
     for(const v of soltos){const p=na(v),q=Math.hypot(sx-p.x,sy-p.y);if(q<k){k=q;melhor=v}}
     if(melhor)return pegar(melhor);
     const p=pote();
     if(mostra()&&Math.hypot(sx-p.x,sy-p.y)<30){
       pulo=agora;d.SFX.pop();d.toast(cheio()?'🏮 LANTERNA ACESA!':'✨ '+S.vagalumes50+'/'+CHEIO);return true;
     }
     return false;
   }
   const mostra=()=>d.mundo()&&!d.quieto()&&d.escuro()>.55&&(S.vagalumes50>0||voando.length>0||soltos.length>0);
   // A luz em volta da Lolo, na lista de luminárias da vila.
   const luz=()=>cheio()&&d.escuro()>.4?{r:92+18*Math.max(0,1-(agora-acesa)),cor:'255,208,112',a:.36}:null;
   const OURO='255,214,84';
   function bicho(c,x,y,k,t,f){
     const pisca=.42+.58*Math.max(0,Math.sin(t*2.1+f))**.7,r=33*k*(.7+.4*pisca);
     // Sobre a água, somar cores deixava o dourado esverdeado.
     c.globalAlpha=pisca*.9;
     c.drawImage(halo(OURO,[[0,.95],[.22,.6],[.5,.2],[1,0]]),x-r,y-r,2*r,2*r);
     c.globalAlpha=.8;c.fillStyle='#fffbe8';
     const a=Math.abs(Math.sin(t*17+f));
     for(const s of [-1,1]){c.beginPath();c.ellipse(x+s*3.4*k,y-3.6*k,(1.6+1.8*a)*k,4*k,s*.7,0,7);c.fill()}
     c.globalAlpha=1;c.fillStyle='#5b3b52';c.beginPath();c.ellipse(x,y-2.6*k,2.3*k,3*k,0,0,7);c.fill();
     c.fillStyle=pisca>.7?'#fffbd0':'#ffe272';c.beginPath();c.ellipse(x,y+1.6*k,3*k,3.5*k,0,0,7);c.fill();
   }
   // No canvas da vila, em pontos de tela multiplicados pela nitidez da cena.
   function draw(c,dpr,t){
     if(!d.mundo())return;
     const na0=cheio()&&d.escuro()>.4&&!d.ocupada();
     if(!soltos.length&&!estrela&&!na0)return;
     c.save();c.setTransform(dpr,0,0,dpr,0,0);c.imageSmoothingEnabled=true;
     if(na0){
       const k=d.Z()/2.6,s=d.w2s(P.fx*16,P.fy*16,8);
       vidro(c,s.x+(P.flip?-1:1)*20*k,s.y+3*k+Math.sin(t*2.3)*1.2,.4*k,t,CHEIO,true);
     }
     for(const v of soltos){const p=na(v);c.save();c.globalAlpha=1;bicho(c,p.x,p.y,1.2*Math.min(1,v.t*2),t,v.f);c.restore()}
     if(estrela){
       const e=estrela,[x,y]=ponto(e),u=e.t/e.dur,a=Math.min(1,u*8,(1-u)*6),g=Math.atan2(e.y1-e.y0,e.x1-e.x0);
       c.globalCompositeOperation='lighter';c.translate(x,y);
       c.save();c.rotate(g);c.globalAlpha=a*.95;c.drawImage(halo('190,222,255',[[0,.95],[.3,.5],[1,0]]),-150,-7,164,14);c.restore();
       c.globalAlpha=a;c.drawImage(halo(OURO,[[0,.95],[.22,.6],[.5,.2],[1,0]]),-40,-40,80,80);
       c.globalCompositeOperation='source-over';c.rotate(t*2.4);
       d.star5(c,0,0,17,'#fff3a0');d.star5(c,0,0,11,'#fffdf0');
     }
     c.restore();
   }
   function vidro(c,x,y,k,t,n,luz){
     c.save();c.translate(x,y);c.scale(k,k);c.lineJoin='round';
     if(luz){
       const r=52+4*Math.sin(t*3);
       c.save();c.globalCompositeOperation='lighter';c.globalAlpha=k<.7?.3:.8;c.drawImage(halo(OURO,[[0,.9],[.4,.42],[1,0]]),-r,-r,2*r,2*r);c.restore();
       c.strokeStyle='#8a5a34';c.lineWidth=3.4;c.beginPath();c.arc(0,-24,13,Math.PI,0);c.stroke();
     }
     c.beginPath();c.moveTo(-13,-20);c.quadraticCurveTo(-21,-15,-21,-6);c.lineTo(-21,18);c.quadraticCurveTo(-21,27,-12,27);
     c.lineTo(12,27);c.quadraticCurveTo(21,27,21,18);c.lineTo(21,-6);c.quadraticCurveTo(21,-15,13,-20);c.closePath();
     c.fillStyle=luz?'#ffe9a0d9':'#e2f4ffb8';c.fill();
     for(let i=0;i<n;i++){
       const a=t*(.7+i*.13)+i*2.3,u=11*Math.sin(a),v=5+13*Math.cos(a*.8+i);
       const r=11;c.save();c.globalAlpha=.6+.4*Math.sin(t*3+i*1.9);c.drawImage(halo('255,196,40',[[0,1],[.3,.7],[1,0]],64),u-r,v-r,2*r,2*r);c.restore();
       c.fillStyle='#fffbd4';c.strokeStyle='#d98e1f';c.lineWidth=1;c.beginPath();c.arc(u,v,3.2,0,7);c.fill();c.stroke();
     }
     c.strokeStyle='#7a4a5e';c.lineWidth=3;
     c.beginPath();c.moveTo(-13,-20);c.quadraticCurveTo(-21,-15,-21,-6);c.lineTo(-21,18);c.quadraticCurveTo(-21,27,-12,27);
     c.lineTo(12,27);c.quadraticCurveTo(21,27,21,18);c.lineTo(21,-6);c.quadraticCurveTo(21,-15,13,-20);c.closePath();c.stroke();
     c.strokeStyle='#ffffffd9';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(-14.5,-5);c.lineTo(-14.5,11);c.stroke();
     c.fillStyle='#d99a5b';c.strokeStyle='#7a4a5e';c.lineWidth=2.6;c.beginPath();c.roundRect(-15,-28,30,10,4);c.fill();c.stroke();
     c.restore();
   }
   function ui(c,t){
     for(const b of brilhos){c.globalAlpha=Math.max(0,1-b.t/b.m);d.star5(c,b.x,b.y,b.r,b.r>5?'#fff3a0':'#ffd35c')}
     c.globalAlpha=1;
     if(!mostra())return;
     const p=pote(),u=Math.max(0,1-(t-pulo)/.5),k=1+.16*Math.sin(u*Math.PI*2)*u;
     const n=S.vagalumes50-voando.length;
     vidro(c,p.x,p.y,k,t,Math.max(0,n),cheio()&&!voando.length);
     c.save();c.textAlign='center';c.textBaseline='middle';c.font='800 13px "Baloo 2", sans-serif';
     c.fillStyle='#7a57b8';c.strokeStyle='#fff8e8';c.lineWidth=2;c.beginPath();c.roundRect(p.x-17,p.y+20,34,18,9);c.fill();c.stroke();
     c.fillStyle='#fff';c.fillText(Math.max(0,n)+'/'+CHEIO,p.x,p.y+30);c.restore();
     for(const v of voando){
       const u=v.t,q=u*u*(3-2*u),x=v.x+(p.x-v.x)*q,y=v.y+(p.y-v.y)*q-Math.sin(Math.PI*u)*70;
       c.save();bicho(c,x,y,1.1,t,0);c.restore();
     }
   }
   return {tick,tap,draw,ui,luz,amanhecer,pegar,soltos,voando,ativo,mostra,pote,na,riscar,
     get estrela(){return estrela&&ponto(estrela)}};
 }
 return {create,halo,contar,total,CHEIO,MAXIMO};
})();
if(typeof module!=='undefined')module.exports=Noite50;
