// Cabine do carrinho e do drone: alavanca para o polegar esquerdo, pedais para o direito.
// Ficam fora do desenho, nos cantos da tela, e não cobrem a pista. Teclado e controle de
// videogame usam os mesmos comandos.
const Cabine52=(()=>{
 const S=(d,k='currentColor')=>'<path d="'+d+'" fill="none" stroke="'+k+'" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
 const icone=d=>'<svg viewBox="0 0 64 64" aria-hidden="true">'+d+'</svg>';
 const ICONES={
   acelera:icone(S('M16 32 32 16 48 32')+S('M16 50 32 34 48 50')),
   turbo:icone('<path d="M35 5 14 36h14l-5 23 27-33H35z" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>'),
   re:icone(S('M32 10V50')+S('M15 34 32 51 49 34')),
   soltar:icone('<path d="M16 8h32v20H16z" fill="currentColor"/>'+S('M32 30V52')+S('M20 42 32 54 44 42'))
 };
 function html(car){
   const seta='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16 12 8l7 8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
   const b=(cls,ic,nome,fala)=>'<button type="button" class="pedal52 '+cls+'" tabindex="-1" aria-label="'+fala+'"><i>'+ICONES[ic]+'<b>'+nome+'</b></i></button>';
   return '<div class="alavanca52" role="group" aria-label="Alavanca de direção"><span>'+seta+'</span><span>'+seta+'</span><span>'+seta+'</span><span>'+seta+'</span><i class="bola52">'+(car?'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="21" fill="none" stroke="#fff9e2" stroke-width="8"/><path d="M12 32h40M32 33v18" stroke="#fff9e2" stroke-width="7"/><circle cx="32" cy="32" r="8" fill="#f45157"/></svg>':'')+'</i></div>'+
     '<div class="pedais52">'+(car?b('re52','re','RÉ','Ré, anda para trás'):b('re52 solta52','soltar','SOLTAR','Soltar o presente'))+
     b('acel52',car?'acelera':'turbo',car?'ACELERA':'TURBO',car?'Acelerar':'Turbo, voar mais rápido')+'</div><div class="placar52" aria-hidden="true"></div>';
 }
 const TECLAS={ArrowUp:'c',w:'c',ArrowDown:'b',s:'b',ArrowLeft:'e',a:'e',ArrowRight:'d',d:'d',' ':'acel',x:'acel',Enter:'acel',r:'re',z:'re',Shift:'re'};
 function ligar({g,cv,c,cabine,turn,ativo,atual,frase,falar,vencer,motor}){
   const P=Pilotos,alav=cabine.querySelector('.alavanca52'),bola=cabine.querySelector('.bola52'),pedais=cabine.querySelector('.pedais52'),
     acel=cabine.querySelector('.acel52'),re=cabine.querySelector('.re52'),placar=cabine.querySelector('.placar52');
   const dedo={x:0,y:0},pe=new Map(),tecla=new Set(),joga={x:0,y:0,acel:false,re:false};
   let dono=null,antes='',vivo=true,ultimo=0;
   function mandar(){
     let x=dedo.x,y=dedo.y;
     if(dono===null){x=(tecla.has('d')?1:0)-(tecla.has('e')?1:0)||joga.x;y=(tecla.has('b')?1:0)-(tecla.has('c')?1:0)||joga.y}
     const p=[...pe.values()],q={x,y,acel:p.includes('acel')||tecla.has('acel')||joga.acel,re:p.includes('re')||tecla.has('re')||joga.re};
     P.comandar(g,q);
     // O desenho responde no mesmo instante do toque.
     const m=Math.max(1,Math.hypot(x,y));
     bola.style.transform='translate('+(x/m*46).toFixed(1)+'%,'+(y/m*46).toFixed(1)+'%)'+(g.car?' rotate('+(x/m*70).toFixed(0)+'deg)':'');
     alav.classList.toggle('usa52',!!(x||y));acel.classList.toggle('usa52',q.acel);re.classList.toggle('usa52',q.re);
   }
   function largar(){dono=null;dedo.x=dedo.y=0;pe.clear();tecla.clear();joga.x=joga.y=0;joga.acel=joga.re=false;mandar()}
   const dirige=()=>g.fase!=='preparo'&&g.fase!=='festa'&&!g.won;
   // ---- alavanca
   function puxa(e){
     const r=alav.getBoundingClientRect(),R=Math.max(1,r.width/2);
     let x=(e.clientX-r.left-r.width/2)/(R*.68),y=(e.clientY-r.top-r.height/2)/(R*.68);const m=Math.hypot(x,y);
     if(m>1){x/=m;y/=m}if(m<.16)x=y=0;
     dedo.x=x;dedo.y=y;mandar();
   }
   alav.onpointerdown=e=>{e.preventDefault?.();if(!ativo()||!dirige()||dono!==null)return;dono=e.pointerId;alav.setPointerCapture?.(dono);puxa(e)};
   alav.onpointermove=e=>{if(e.pointerId===dono&&ativo())puxa(e)};
   alav.onpointerup=alav.onpointercancel=alav.onlostpointercapture=e=>{if(e.pointerId===dono){dono=null;dedo.x=dedo.y=0;mandar()}};
   // ---- pedais: o polegar pode escorregar de um para o outro
   function qual(e){
     let melhor=null,d=1.3;
     for(const [nome,b] of [['acel',acel],['re',re]]){
       if(nome==='re'&&!g.car&&g.fase!=='entrega')continue;
       const r=b.getBoundingClientRect(),q=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)/Math.max(1,r.width/2);
       if(q<d){d=q;melhor=nome}
     }
     return melhor;
   }
   pedais.onpointerdown=e=>{e.preventDefault?.();if(!ativo()||!dirige())return;const q=qual(e);if(!q)return;pe.set(e.pointerId,q);pedais.setPointerCapture?.(e.pointerId);mandar()};
   pedais.onpointermove=e=>{if(!pe.has(e.pointerId))return;const q=qual(e);if(q&&q!==pe.get(e.pointerId)){pe.set(e.pointerId,q);mandar()}};
   pedais.onpointerup=pedais.onpointercancel=pedais.onlostpointercapture=e=>{if(pe.delete(e.pointerId))mandar()};
   cabine.oncontextmenu=e=>e.preventDefault?.();
   // ---- desenho: preparo antes de sair; na pista, só uma buzina
   function toque(e,tipo){
     if(!ativo()||g.won)return;
     e.preventDefault();if(tipo==='start')cv.setPointerCapture?.(e.pointerId);
     const r=cv.getBoundingClientRect();
     P.input(g,(e.clientX-r.left)*720/r.width,(e.clientY-r.top)*480/r.height,tipo,e.pointerId);
     motor.tocar(g);dica();
   }
   cv.onpointerdown=e=>toque(e,'start');cv.onpointermove=e=>toque(e,'move');cv.onpointerup=e=>toque(e,'end');
   cv.onlostpointercapture=cv.onpointercancel=e=>{if(ativo())P.input(g,0,0,'cancel',e.pointerId)};
   // ---- teclado e controle de videogame
   function desceTecla(e){
     const k=TECLAS[e.key.length===1?e.key.toLowerCase():e.key];
     if(!k||!vivo||!ativo())return;
     e.preventDefault();if(e.repeat)return;
     if(g.fase==='preparo'){if(k==='acel'){P.apertar(g);motor.tocar(g);dica()}return}
     tecla.add(k);mandar();
   }
   function sobeTecla(e){const k=TECLAS[e.key.length===1?e.key.toLowerCase():e.key];if(!k||!vivo)return;if(ativo())e.preventDefault();if(tecla.delete(k))mandar()}
   function videogame(){
     const p=Array.from((typeof navigator!=='undefined'&&navigator.getGamepads?.())||[]).find(Boolean);
     if(!p){if(joga.x||joga.y||joga.acel||joga.re){joga.x=joga.y=0;joga.acel=joga.re=false;mandar()}return}
     const on=(...l)=>l.some(i=>p.buttons[i]?.pressed);
     let x=p.axes[0]||0,y=p.axes[1]||0;if(on(14,15))x=on(15)-on(14);if(on(12,13))y=on(13)-on(12);
     if(Math.hypot(x,y)<.24)x=y=0;
     const a=on(0,7),r=on(2,6);
     if(g.fase==='preparo'){if(a&&!joga.acel){P.apertar(g);motor.tocar(g);dica()}joga.acel=a;return}
     if(x!==joga.x||y!==joga.y||a!==joga.acel||r!==joga.re){Object.assign(joga,{x,y,acel:a,re:r});mandar()}
   }
   if(typeof addEventListener==='function'){addEventListener('keydown',desceTecla,true);addEventListener('keyup',sobeTecla,true)}
   // Aba escondida ou aviso por cima: solta tudo e cala o motor na hora, sem esperar o quadro.
   function some(){if(vivo){largar();P.stop(g);motor.calar();ultimo=0}}
   const some2=()=>{if(document.hidden)some()};
   document.addEventListener?.('visibilitychange',some2);
   if(typeof addEventListener==='function')addEventListener('blur',some);
   function fechar(){
     if(!vivo)return;vivo=false;motor.calar();g.base=null;
     if(typeof removeEventListener==='function'){removeEventListener('keydown',desceTecla,true);removeEventListener('keyup',sobeTecla,true);removeEventListener('blur',some)}
     document.removeEventListener?.('visibilitychange',some2);
   }
   // ---- texto, voz e destaque do controle da vez
   function dica(){
     const msg=P.prompt(g),k=P.chave(g),estado=msg+k+g.fase+g.n;
     if(estado===antes)return;antes=estado;
     frase(msg,msg,false);falar(msg,k);
     cabine.dataset.fase=g.fase;
     const chama=!dirige()?'':g.dica==='re'||g.fase==='vaga'||g.fase==='entrega'&&P.sobreCasa(g)?'re':g.dica==='anda'||g.aula===1&&g.car?'acel':g.dica==='vira'||g.aula===0||g.fase==='entrega'?'alav':'';
     alav.classList.toggle('chama52',chama==='alav');acel.classList.toggle('chama52',chama==='acel');re.classList.toggle('chama52',chama==='re');
     turn.pressa52=g.fase==='preparo'||g.fase==='entrega'||g.aula<2||!!g.dica||g.fase==='vaga';
     const total=g.pts.length-1;
     placar.textContent=g.fase==='preparo'?'':Math.min(g.n,total)+' / '+total;
   }
   turn.gesto=()=>{
     const q=g.cmd.x||g.cmd.y||g.cmd.acel||g.cmd.re?null:P.gesto(g);
     if(!q)return null;
     if(Array.isArray(q))return {el:cv,p:q};
     const r=(q.alvo==='alavanca'?alav:q.alvo==='re'?re:acel).getBoundingClientRect(),z=q.alvo==='alavanca'?r.width*.33:0;
     return {el:cv,cliente:true,p:Object.assign([[r.left+r.width/2+(q.x||0)*z,r.top+r.height/2+(q.y||0)*z]],{segurar:Math.round(q.ms),seguir:true})};
   };
   let sobre=false;
   const pinta=()=>{if(cv.isConnected&&atual()===turn)Ritmo47.medir(()=>{c.save();c.scale(cv.width/720,cv.height/480);P.draw(c,g);c.restore()})};
   function tick(agora){
     if(atual()!==turn||!cv.isConnected||turn.finished||g.won)return fechar();
     if(!ativo()||document.hidden){if(ultimo)some()}
     else{
       videogame();
       const k=g.cmd,anda=k.x||k.y||k.acel||k.re||g.speed>1||g.po.length||g.pulse>0||g.fase==='festa'||g.mission44?.pointer||['charged','preso','landed'].includes(g.mission44?.stage);
       if(!ultimo||agora-ultimo>=(anda?1000/60-1:Ritmo47.intervalo(true))){
         // Subpassos mantêm a direção igual em telas lentas.
         const dt=ultimo?Math.min(200,agora-ultimo)/1000:0,n=Math.max(1,Math.ceil(dt/.034));
         let r;for(let j=0;j<n&&!g.won;j++)r=P.step(g,dt/n)||r;
         ultimo=agora;motor.tocar(g);motor.quadro(g);
         if(r==='fase'){g.base=null;mandar()} // quem já segura a alavanca continua no comando
         const s=g.fase==='entrega'&&P.sobreCasa(g);if(s!==sobre){sobre=s;antes=''}
         pinta();dica();
         if(r==='win'){fechar();vencer(g.car?'Chegou!':'Conseguiu!',cv);return}
       }
     }
     requestAnimationFrame(tick);
   }
   pinta();dica();requestAnimationFrame(tick);
   return {largar,fechar};
 }
 return {html,ligar,TECLAS};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Cabine52;
