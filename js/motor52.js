// Som do carrinho e do drone, feito na hora. O motor sobe de tom com a velocidade.
// Cada quadro renova o volume por um instante: se o jogo parar, o motor se cala sozinho.
const Motor52=(()=>{
 const FOLEGO=.24,FORCA=1.9; // avisos na altura dos sons dos outros jogos (js/sons52.js)
 // {contexto, barramento, ligado}: o áudio e o canal de efeitos são os do jogo.
 function criar({contexto,barramento,ligado}){
   let no=null;
   const canal=()=>{
     if(!ligado())return null;
     const ctx=contexto();if(!ctx)return null;
     const b=barramento();return b?{ctx:b.ctx||ctx,sfx:b.sfx,ruido:b.noise}:null;
   };
   function montar(b,carro){
     const {ctx}=b,t=ctx.currentTime,ganho=ctx.createGain(),filtro=ctx.createBiquadFilter();
     // value=0, e não setValueAtTime: manter() cancela o que foi marcado para agora e o ganho partiria de 1 (estouro).
     ganho.gain.value=0;filtro.type='lowpass';filtro.frequency.value=carro?420:1500;filtro.Q.value=carro?1.4:.6;
     filtro.connect(ganho);ganho.connect(b.sfx);
     const vozes=(carro?[['sawtooth',1,.5],['square',.5,.32],['triangle',2.01,.22]]:[['triangle',1,.6],['sawtooth',1.013,.16],['triangle',2.02,.3]]).map(([tipo,k,v])=>{
       const o=ctx.createOscillator(),g=ctx.createGain();o.type=tipo;o.frequency.value=60;g.gain.value=v;o.connect(g);g.connect(filtro);o.start(t);return {o,k};
     });
     // Um chiado só: vento da hélice, terra debaixo da roda ou pneu cantando.
     const s=ctx.createBufferSource(),ff=ctx.createBiquadFilter(),fg=ctx.createGain();
     s.buffer=b.ruido;s.loop=true;ff.type='bandpass';ff.frequency.value=900;ff.Q.value=.8;fg.gain.value=0;
     s.connect(ff);ff.connect(fg);fg.connect(b.sfx);s.start(t);
     return no={ctx,carro,ganho,filtro,vozes,s,ff,fg};
   }
   // Sobe até o valor e, sem um novo quadro, volta a zero.
   function manter(p,v,t){p.cancelScheduledValues(t);p.setTargetAtTime(v,t,.045);p.setTargetAtTime(0,t+FOLEGO,.05)}
   function quadro(g){
     const b=canal();
     if(!b||g.won||g.fase==='preparo'){if(no)calar();return}
     if(no&&(no.carro!==g.car||no.ctx!==b.ctx))calar();
     const n=no||montar(b,g.car),t=n.ctx.currentTime,v=g.speed||0,k=g.cmd,pisa=g.car?k.acel||k.re:k.acel;
     const f=g.car?46+v*.62+(pisa?12:0)+(k.re&&v>4?14:0):128+v*.42+(pisa?46:0);
     for(const {o,k:m} of n.vozes)o.frequency.setTargetAtTime(f*m,t,.06);
     n.filtro.frequency.setTargetAtTime(g.car?320+v*7+(pisa?240:0):900+v*6,t,.07);
     manter(n.ganho.gain,g.fase==='festa'?.006:g.car?.018+Math.min(.05,v*.00024)+(pisa?.016:0):.016+v*.00007+(pisa?.012:0),t);
     const chiado=!g.car?[900+v*5,.005+v*.00008+(pisa?.014:0)]:g.derrapa?[g.gelo?3200:1500,.034*g.derrapa]:g.off&&v>14?[430,.05*Math.min(1,v/60)]:[700,v*.00004];
     n.ff.frequency.setTargetAtTime(chiado[0],t,.05);manter(n.fg.gain,chiado[1],t);
   }
   function calar(){
     const n=no;no=null;if(!n)return;
     const t=n.ctx.currentTime;
     for(const p of [n.ganho.gain,n.fg.gain]){p.cancelScheduledValues(t);p.setTargetAtTime(0,t,.02)}
     for(const s of [...n.vozes.map(v=>v.o),n.s])try{s.stop(t+.14)}catch(_){}
   }
   function nota(f,{d=.18,v=.08,w=0,t:tipo='triangle',para}={}){
     const b=canal();if(!b)return;
     const {ctx}=b,t=ctx.currentTime+w,o=ctx.createOscillator(),g=ctx.createGain();
     v*=FORCA;o.type=tipo;o.frequency.setValueAtTime(f,t);if(para)o.frequency.exponentialRampToValueAtTime(para,t+d);
     g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0006,t+d);
     o.connect(g);g.connect(b.sfx);o.start(t);o.stop(t+d+.05);
   }
   function ruido(f,{d=.12,v=.08,w=0,para,q=.8}={}){
     const b=canal();if(!b)return;
     const {ctx}=b,t=ctx.currentTime+w,s=ctx.createBufferSource(),ff=ctx.createBiquadFilter(),g=ctx.createGain();
     v*=FORCA;s.buffer=b.ruido;s.loop=true;ff.type='bandpass';ff.Q.value=q;ff.frequency.setValueAtTime(f,t);if(para)ff.frequency.exponentialRampToValueAtTime(para,t+d);
     g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0006,t+d);
     s.connect(ff);ff.connect(g);g.connect(b.sfx);s.start(t);s.stop(t+d+.05);
   }
   const latido=w=>{nota(330,{d:.09,v:.06,w,t:'sawtooth',para:520});nota(300,{d:.1,v:.05,w:w+.13,t:'sawtooth',para:470})};
   const PENTA=[523,587,659,784,880,1047];
   const sons={
     pega(){nota(420,{d:.08,v:.06,para:620})},
     encaixe(){ruido(1800,{d:.05,v:.1});nota(180,{d:.12,v:.1,para:110});nota(780,{d:.16,v:.05,w:.05})},
     nao(){nota(330,{d:.16,v:.07,para:262,t:'sine'})},
     catraca(u=0){ruido(2400,{d:.03,v:.05,q:2});nota(200+u*420,{d:.07,v:.05,t:'square'})},
     cheia(){[523,659,784,1047].forEach((f,i)=>nota(f,{w:i*.08,d:.3,v:.07}))},
     cancela(){ruido(500,{d:.3,v:.07,para:1400});nota(220,{d:.3,v:.06,para:440})},
     largada(){[440,440,880].forEach((f,i)=>nota(f,{w:i*.16,d:i===2?.42:.12,v:.08,t:'square'}))},
     bandeira(n=1){[659,784,988,1319].forEach((f,i)=>nota(f*2**(Math.min(6,n-1)/12),{w:i*.07,d:.3,v:.08}));latido(.22)},
     arco(n=1){ruido(700,{d:.28,v:.08,para:3000});[587,740,880].forEach((f,i)=>nota(f*2**(Math.min(7,n-1)/12),{w:.05+i*.075,d:.4,v:.075,t:'sine'}))},
     estrela(i=0){nota(PENTA[i%6]*(1+Math.floor(i/6)%2),{d:.16,v:.055,t:'sine'});nota(PENTA[i%6]*2,{w:.03,d:.12,v:.022,t:'sine'})},
     batida(f=.6){ruido(260,{d:.16,v:.16*f+.04,q:.5});nota(130,{d:.18,v:.14*f+.03,para:58,t:'sine'})},
     cone(){nota(310,{d:.07,v:.09,para:190,t:'square'});nota(470,{d:.06,v:.05,w:.13,para:300,t:'square'});nota(390,{d:.05,v:.03,w:.24,para:260,t:'square'})},
     balao(){nota(210,{d:.2,v:.08,para:420,t:'sine'})},
     rampa(){nota(260,{d:.36,v:.07,para:880});ruido(600,{d:.32,v:.05,para:2200})},
     pouso(){nota(120,{d:.13,v:.11,para:62,t:'sine'});ruido(320,{d:.08,v:.07})},
     bipe(){nota(880,{d:.2,v:.045,t:'square'})},
     buzina(){for(const w of [0,.17]){nota(392,{w,d:.13,v:.05,t:'square'});nota(494,{w,d:.13,v:.05,t:'square'})}},
     alo(){nota(988,{d:.1,v:.05,t:'sine'});nota(1319,{w:.09,d:.16,v:.05,t:'sine'})},
     turbo(){ruido(500,{d:.4,v:.09,para:2600});nota(180,{d:.35,v:.05,para:420})},
     vaga(){[523,659,784,1047,1319].forEach((f,i)=>nota(f,{w:i*.09,d:.4,v:.08}));latido(.5);latido(.85)},
     desce(){nota(520,{d:.3,v:.05,para:260,t:'sine'})},
     entrega(){nota(130,{d:.14,v:.1,para:70,t:'sine'});[659,784,1047,1319].forEach((f,i)=>nota(f,{w:.08+i*.08,d:.4,v:.075}))}
   };
   function evento(nome,...a){sons[nome]?.(...a)}
   // Toca o que a física anotou desde o último quadro.
   function tocar(g){for(const [nome,...a] of g.sons.splice(0))evento(nome,...a)}
   return {quadro,tocar,evento,calar,nomes:Object.keys(sons),get ativo(){return !!no}};
 }
 return {criar};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Motor52;
