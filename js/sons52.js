// Efeitos sonoros dos minijogos, feitos por conta: nenhum arquivo de áudio.
// Cada som é calculado uma única vez (madeira, água, bichos, sinos…) e guardado
// num buffer. Tocar custa só uma leitura de buffer, leve até em celular simples.
const fabrica52=function(){
 const R=32000,TAU=Math.PI*2,VOZES=12,LACOS=3,REPETE=.04,GUARDA=72;
 // Sorteio com semente. O mesmo som sai igual em todo aparelho e nos testes.
 let semente=1;
 const acaso=()=>{semente^=semente<<13;semente^=semente>>>17;semente^=semente<<5;return (semente>>>0)/4294967296};
 const chiado=()=>acaso()*2-1;
 const lim=(x,a,b)=>x<a?a:x>b?b:x;
 const db=x=>Math.pow(10,x/20);
 // Seno por tabela: x em voltas (1 = um ciclo). Muito mais rápido no celular.
 const TAB=new Float32Array(8192);for(let i=0;i<8192;i++)TAB[i]=Math.sin(TAU*i/8192);
 const sen=x=>TAB[(x*8192)&8191];
 // Envelope: ataque curto e queda natural, ou uma onda que nasce e some (forma 'onda').
 function envelope(o){
   const a=o.a??.003,h=o.h||0,dur=o.dur,cai=Math.max(.004,dur-a-h);
   if(o.forma==='onda')return t=>Math.sin(Math.PI*lim(t/dur,0,1))**(o.p||1.4);
   if(o.forma==='reta')return t=>t<a?t/a:t>dur-.02?Math.max(0,(dur-t)/.02):1;
   return t=>t<a?t/a:t<a+h?1:Math.exp(-6.2*(t-a-h)/cai);
 }

 // ------------------------------------------------------------ geradores
 // Um corpo que vibra: soma de senos que se apagam (madeira, vidro, metal, sino).
 function modos(d,t,base,lista,v=1){
   for(const [m,a,q]of lista){
     const f=base*m;if(f>R*.46)continue;
     const w=TAU*f/R,r=Math.exp(-6.9/(q*R)),k=2*r*Math.cos(w),r2=r*r;
     let y1=0,y2=-Math.sin(w)*a*v/r;const i0=Math.floor(t*R),n=Math.min(d.length,i0+Math.floor(q*1.1*R));
     for(let i=i0;i<n;i++){const y=k*y1-r2*y2;y2=y1;y1=y;d[i]+=y}
   }
 }
 // Ruído passado por um filtro que pode deslizar de f até f1.
 function ruido(d,t,o){
   const env=envelope(o),i0=Math.floor(t*R),n=Math.floor(o.dur*R),f0=o.f||1000,f1=o.f1||f0,q=1/(o.q||.8),tipo=o.tipo||'banda';
   let b=0,l=0,g=0,h=0,a1=0;const v=o.v??1;
   for(let i=0;i<n&&i0+i<d.length;i++){
     if(i%16===0){const u=i/n;g=Math.tan(Math.PI*Math.min(.45,f0*Math.pow(f1/f0,u**(o.curva||1))/R));a1=1/(1+g*(g+q))}
     let x=chiado();if(o.grao)x=acaso()<o.grao/R?x*(o.forca||9):0;
     h=(x-(g+q)*b-l)*a1;const bp=g*h+b;b=g*h+bp;const lp=g*bp+l;l=g*bp+lp;
     d[i0+i]+=(tipo==='baixa'?lp:tipo==='alta'?h:bp*q)*env(i/R)*v*(o.ritmo?.5-.5*sen(o.ritmo*i/R+.25):1);
   }
 }
 // Oscilador com deslize, vibrato e ondas macias.
 function tom(d,t,o){
   const env=envelope(o),i0=Math.floor(t*R),n=Math.floor(o.dur*R),v=o.v??1,f0=o.f,f1=o.f1||f0,on=o.onda||'seno';let p=0,f=f0;
   for(let i=0;i<n&&i0+i<d.length;i++){
     const s=i/R;
     if(!(i&7)){f=f1===f0?f0:f0*Math.pow(f1/f0,(i/n)**(o.curva||1));if(o.vib)f*=1+(o.vf||.02)*sen(o.vib*s)*Math.min(1,s*6)}
     p+=f/R;if(p>=1)p-=1;
     let y=sen(p);
     if(on==='tri')y=y-sen(3*p)/9+sen(5*p)/25;
     else if(on==='cheia')y=y*.7+sen(2*p)*.32+sen(3*p)*.2+sen(4*p)*.1;
     else if(on==='palheta')y=y*.5+sen(2*p)*.45+sen(3*p)*.4+sen(4*p)*.28+sen(5*p)*.2+sen(6*p)*.12;
     else if(on==='oca')y=y+sen(3*p)*.28+sen(5*p)*.1;
     d[i0+i]+=y*env(s)*v*(o.trem?1-(o.tp||.5)*(.5-.5*sen(o.trem*s+.25)):1);
   }
 }
 // Corda dedilhada (Karplus-Strong): harpa e elástico.
 function corda(d,t,o){
   const N=Math.max(2,Math.round(R/o.f)),l=new Float32Array(N),i0=Math.floor(t*R),n=Math.floor(o.dur*R),v=o.v??1,br=o.brilho??.5;
   let z=0;for(let i=0;i<N;i++){z+=(chiado()-z)*(.25+br*.7);l[i]=z}
   const perda=Math.pow(.001,N/R/o.dur);
   for(let i=0;i<n&&i0+i<d.length;i++){const k=i%N,y=l[k];l[k]=(y*(1-.5*(1-br*.5))+l[(k+1)%N]*.5*(1-br*.5))*perda;d[i0+i]+=y*v*Math.min(1,i/40)}
 }
 // Voz de bicho: pulsos de garganta passando por três ressonâncias que se mexem.
 function voz(d,t,o){
   const env=o.env||(u=>Math.sin(Math.PI*Math.min(1,u*1.02))**.6),i0=Math.floor(t*R),n=Math.floor(o.dur*R),v=o.v??1;
   const em=(pts,u)=>{if(typeof pts==='number')return pts;for(let i=1;i<pts.length;i++)if(u<=pts[i][0]){const [a,b]=pts[i-1],[c,e]=pts[i];return b+(e-b)*(u-a)/(c-a||1)}return pts.at(-1)[1]};
   const K=o.form.length,z=new Float64Array(K*2),q=new Float64Array(K*3);let p=0,ant=0,e=0,passo=0;
   for(let i=0;i<n&&i0+i<d.length;i++){
     if(!(i&15)){
       const u=i/n;e=env(u)*v;passo=em(o.f,u)*(1+(o.vf||0)*sen((o.vib||6)*i/R))/R;
       for(let k=0;k<K;k++){const [f,bw]=o.form[k],F=Math.min(R*.45,em(f,u)),r=Math.exp(-Math.PI*bw/R);q[k*3]=2*r*Math.cos(TAU*F/R);q[k*3+1]=r*r;q[k*3+2]=(1-r)*16*o.form[k][2]}
     }
     p+=o.rouca?passo*(1+o.rouca*chiado()):passo;if(p>=1)p-=1;
     const g=p<.42?.5+.5*sen(p*1.19048-.25):p<.56?1-((p-.42)*7.143)**2:0,fonte=(g-ant)*5+chiado()*(o.ar||.02);ant=g;
     let y=0;for(let k=0;k<K;k++){const w=fonte*q[k*3+2]+q[k*3]*z[k*2]-q[k*3+1]*z[k*2+1];z[k*2+1]=z[k*2];z[k*2]=w;y+=w}
     d[i0+i]+=y*e;
   }
 }
 // Sala pequena e curta: tira o som "seco" sem embolar um toque no outro.
 function sala(d,mix=.16,tam=1){
   if(!mix)return;const w=new Float32Array(d.length);
   for(const [ms,g]of [[23.7,.62],[29.3,.58],[34.9,.54]]){
     const N=Math.floor(ms*tam*R/1000),l=new Float32Array(N);let z=0;
     for(let i=0;i<d.length;i++){const k=i%N,y=l[k];z+=(y-z)*.45;l[k]=d[i]+z*g;w[i]+=y/3}
   }
   const N=Math.floor(.0061*R),l=new Float32Array(N);
   for(let i=0;i<w.length;i++){const k=i%N,b=l[k],y=b-w[i]*.6;l[k]=w[i]+y*.6;d[i]+=y*mix}
 }
 function semGrave(d){
   let x1=0,y1=0;const k=Math.exp(-TAU*75/R);
   for(let i=0;i<d.length;i++){const y=d[i]-x1+k*y1;x1=d[i];y1=y;d[i]=y}
 }
 // Acabamento: tira o grave que o alto-falante não toca, iguala o volume e apara as pontas.
 function acaba(d,o={}){
   if(!o.laco)semGrave(d);
   let pico=1e-9;for(const x of d){const a=x<0?-x:x;if(a>pico)pico=a}
   let fim=d.length;if(!o.laco){const m=pico*.0016;while(fim>800&&Math.abs(d[fim-1])<m)fim--}
   const s=o.laco?d:d.slice(0,Math.min(d.length,fim+200));
   // Volume percebido: a janela de 50 ms mais forte de cada som fica parecida.
   const J=Math.floor(.05*R);let som=0,max=0;for(let i=0;i<s.length;i++){som+=s[i]*s[i];if(i>=J)som-=s[i-J]*s[i-J];if(som>max)max=som}
   const rms=Math.sqrt(max/Math.min(J,s.length)),alvo=(o.laco?-22:-17.5)+(o.db||0);
   const g=lim(db(alvo)/rms,db(o.laco?-24:-11.6)/pico,db(o.laco?-10.5:-7.6)/pico);
   if(!o.laco){
     const a=Math.min(48,s.length),z=Math.min(Math.floor(.014*R),s.length);
     for(let i=0;i<a;i++)s[i]*=i/a;
     for(let i=0;i<z;i++)s[s.length-1-i]*=i/z;
   }
   for(let i=0;i<s.length;i++)s[i]*=g;
   return s;
 }
 // Som contínuo: o fim se mistura no começo e a volta não faz clique.
 // Motor e abelha são afinados: a mistura reta evita um calombo a cada volta.
 function emenda(d,seg,afinado){
   semGrave(d);
   const n=Math.floor(seg*R),x=d.length-n,s=d.slice(0,n);
   for(let i=0;i<x;i++){const u=i/x;s[i]=afinado?d[i]*u+d[n+i]*(1-u):d[i]*Math.sqrt(u)+d[n+i]*Math.sqrt(1-u)}
   return s;
 }

 // ------------------------------------------------------------ receitas
 const M={ // proporções dos modos de cada material
   madeira:[[1,1,.09],[2.57,.55,.06],[4.95,.3,.035],[7.1,.14,.02]],
   bloco:[[1,1,.16],[2.1,.35,.09],[3.9,.28,.05]],
   pedra:[[1,.8,.05],[1.83,.7,.045],[2.71,.6,.035],[4.2,.45,.025],[6.3,.3,.018]],
   vidro:[[1,1,.5],[2.32,.55,.34],[4.25,.4,.2],[6.63,.22,.12]],
   metal:[[1,.8,.42],[1.52,.5,.33],[2.41,.6,.3],[3.67,.4,.22],[5.2,.3,.15]],
   sino:[[.5,.25,1.2],[1,1,1.1],[1.19,.4,.8],[2,.5,.7],[2.76,.35,.45],[4.07,.2,.25]],
   xilo:[[1,1,.5],[3.93,.3,.14],[9.5,.12,.05]],
   kalimba:[[1,1,.75],[2.01,.12,.4],[5.4,.16,.1],[8.9,.05,.05]]
 };
 const golpe=(d,t,f,m,v=1,at=.5)=>{modos(d,t,f,M[m],v);if(at)ruido(d,t,{dur:.012,f:f*3.4,q:.7,v:at*v})};
 const pingo=(d,t,f,v=1)=>tom(d,t,{dur:.085,f,f1:f*2.1,curva:.7,v,a:.004});
 const nota5=523.25;
 const S={
  // toques gerais
  pega:[.14,d=>{tom(d,0,{dur:.09,f:430,f1:760,curva:.6,v:.7});modos(d,.004,900,M.bloco,.25)}],
  solta:[.2,d=>{tom(d,0,{dur:.1,f:360,f1:190,curva:.5,v:.8});modos(d,0,420,M.bloco,.45)}],
  vazio:[.1,d=>{tom(d,0,{dur:.07,f:300,f1:230,v:.6});ruido(d,0,{dur:.03,f:900,v:.3})},{db:-7}],
  etapa:[.8,d=>{[659.25,987.77].forEach((f,i)=>modos(d,i*.1,f,M.kalimba,.8))},{sala:.22}],
  acerto:[1.1,d=>{[587.33,739.99,880,1174.66].forEach((f,i)=>modos(d,i*.068,f,M.kalimba,.62+i*.1));tom(d,0,{dur:.6,f:293.66,a:.02,v:.22,onda:'tri'})},{sala:.24}],
  vitoria:[2.3,d=>{[523.25,659.25,783.99,1046.5,783.99,1046.5,1318.5].forEach((f,i)=>{modos(d,i*.115,f,M.kalimba,.6);tom(d,i*.115,{dur:i===6?1.1:.2,f:f/2,a:.012,h:i===6?.25:.04,v:.2,onda:'cheia'})});[523.25,659.25,783.99].forEach(f=>tom(d,.69,{dur:1.3,f,a:.03,h:.3,v:.12,onda:'cheia'}))},{sala:.26}],
  moeda:[.7,d=>{modos(d,0,1318.5,[[1,1,.12],[2.7,.3,.06]],.7);modos(d,.075,1975.5,[[1,1,.55],[2.7,.35,.25],[5.1,.12,.1]],.8)},{sala:.14}],
  ops:[.55,d=>{tom(d,0,{dur:.2,f:392,f1:370,a:.012,h:.05,v:.7,onda:'oca'});tom(d,.17,{dur:.32,f:311,f1:262,a:.015,h:.06,v:.75,onda:'oca',vib:7,vf:.02})},{db:-2,sala:.12}],
  brilho:[.9,d=>{[1568,1975.5,2349.3,3136,3951].forEach((f,i)=>modos(d,i*.045+acaso()*.01,f,[[1,.6,.32],[2.76,.16,.1]],.6))},{sala:.3}],
  estrela:[.9,d=>{[1046.5,1568,2093].forEach((f,i)=>modos(d,i*.06,f,[[1,.8,.5],[3.01,.18,.16]],.7));ruido(d,0,{dur:.35,f:5000,f1:9000,q:2,v:.12,forma:'onda'})},{sala:.3}],
  coracao:[.75,d=>{for(const [t,f]of [[0,659.25],[.13,880]])tom(d,t,{dur:.42,f,a:.02,h:.05,v:.6,onda:'tri',vib:6,vf:.012})},{sala:.22}],
  volta:[.36,d=>tom(d,0,{dur:.32,f:520,f1:250,curva:.8,v:.7,onda:'tri',vib:17,vf:.07})],
  surpresa:[1.2,d=>{for(let i=0;i<9;i++)modos(d,i*.05,nota5*2**([0,4,7,12,16,19,24,28,31][i]/12),M.kalimba,.35+i*.05);ruido(d,.05,{dur:.6,f:1500,f1:7000,q:1,v:.1,forma:'onda'})},{sala:.3}],
  aplauso:[1.5,d=>{for(let i=0;i<52;i++){const t=.02+acaso()*1.1,v=(.35+acaso()*.65)*(1-t*.45);ruido(d,t,{dur:.028+acaso()*.02,f:950+acaso()*1500,q:1.3,a:.0008,v})}},{sala:.3,db:-3}],
  // construção
  madeira:[.24,d=>golpe(d,0,390,'madeira',1,.7),{sala:.12}],
  bloco:[.3,d=>golpe(d,0,640,'bloco',1,.4),{sala:.14}],
  tabua:[.42,d=>{golpe(d,0,235,'madeira',1,.8);golpe(d,.055,300,'madeira',.5,.5);ruido(d,0,{dur:.09,f:600,v:.4})},{sala:.16}],
  tijolo:[.3,d=>{golpe(d,0,720,'pedra',.9,.9);ruido(d,.004,{dur:.13,f:2300,f1:900,q:.6,v:.55});golpe(d,.05,560,'pedra',.35,.4)},{sala:.08}],
  pedra:[.28,d=>{golpe(d,0,430,'pedra',1,1);ruido(d,0,{dur:.07,f:1300,q:.7,v:.6})},{sala:.1}],
  martelo:[.34,d=>{golpe(d,0,1180,'metal',.45,1.1);golpe(d,.002,300,'madeira',1,.8)},{sala:.14}],
  serrote:[.5,d=>{ruido(d,0,{dur:.22,f:1700,f1:3400,q:1.6,v:1,forma:'onda',ritmo:42});ruido(d,.24,{dur:.22,f:3000,f1:1500,q:1.6,v:.8,forma:'onda',ritmo:42})}],
  massa_reboco:[.32,d=>{ruido(d,0,{dur:.24,f:800,f1:380,q:1.1,v:1,a:.012});ruido(d,.02,{dur:.18,f:2600,f1:1400,q:.8,v:.3,a:.02})}],
  parafuso:[.42,d=>{for(let i=0;i<7;i++){const t=i*.044;modos(d,t,1900+i*70,[[1,.6,.03],[1.7,.45,.025]],.8);ruido(d,t,{dur:.012,f:3200,q:1,v:.5,a:.0008})}golpe(d,.32,820,'metal',.35,.3)},{sala:.08}],
  chave:[.4,d=>{for(let i=0;i<5;i++){golpe(d,i*.05,1500+acaso()*900,'metal',.22,.35)}golpe(d,.27,980,'metal',.35,.7)},{sala:.12}],
  engrenagem:[.4,d=>{for(let i=0;i<5;i++)golpe(d,i*.07,i%2?760:900,'madeira',.7,.6)}],
  clique:[.13,d=>{ruido(d,0,{dur:.012,f:2600,q:1.4,v:1,a:.0006});modos(d,.002,1500,[[1,.5,.035],[2.3,.3,.02]],.7);modos(d,.034,980,[[1,.6,.05],[2.1,.3,.03]],.8)}],
  ima:[.24,d=>{tom(d,0,{dur:.06,f:240,f1:900,curva:1.8,v:.35});golpe(d,.055,1250,'metal',.32,.9);golpe(d,.057,520,'bloco',.7,.3)}],
  interruptor:[.12,d=>{ruido(d,0,{dur:.009,f:3400,q:1.2,v:.9,a:.0005});golpe(d,.001,1700,'madeira',.5,0);ruido(d,.045,{dur:.01,f:2000,q:1.2,v:.7,a:.0005});golpe(d,.045,950,'madeira',.6,0)}],
  luz:[.7,d=>{golpe(d,0,1500,'madeira',.4,.5);tom(d,.03,{dur:.55,f:523.25,f1:1046.5,curva:.35,a:.05,v:.35,onda:'tri'});modos(d,.09,2093,M.kalimba,.25)},{sala:.2}],
  porta:[.5,d=>{tom(d,0,{dur:.2,f:310,f1:420,a:.03,v:.18,onda:'palheta',vib:23,vf:.05});golpe(d,.2,180,'madeira',1,.8);golpe(d,.24,820,'metal',.14,.3)},{sala:.18}],
  carimbo:[.3,d=>{golpe(d,0,210,'madeira',1,.7);ruido(d,.005,{dur:.1,f:900,f1:400,v:.6});ruido(d,.13,{dur:.09,f:1900,q:.7,v:.25,a:.02})}],
  // papel, pano e linha
  papel:[.34,d=>{ruido(d,0,{dur:.3,f:3600,f1:5600,q:.6,v:.7,forma:'onda',p:1});ruido(d,.02,{dur:.26,f:4200,q:.7,v:.9,grao:900,forca:8,forma:'reta'})}],
  carta:[.24,d=>{ruido(d,0,{dur:.13,f:2100,f1:5200,q:.9,v:.8,forma:'onda'});ruido(d,.115,{dur:.03,f:2300,q:.8,v:1,a:.001});golpe(d,.116,620,'bloco',.25,0)}],
  tesoura:[.36,d=>{for(const t of [0,.17]){ruido(d,t,{dur:.1,f:3800,f1:6800,q:2.2,v:.7,a:.02});modos(d,t+.085,3900,[[1,.35,.05],[1.43,.3,.04]],.7);ruido(d,t+.085,{dur:.012,f:5200,q:1,v:.7,a:.0006})}}],
  tecido:[.3,d=>{ruido(d,0,{dur:.27,f:1100,f1:1900,q:.7,v:.9,forma:'onda',p:1.2});ruido(d,.06,{dur:.14,f:3200,q:.7,v:.18,forma:'onda'})}],
  ponto:[.26,d=>{modos(d,0,2600,[[1,.35,.03]],.7);ruido(d,.012,{dur:.17,f:1300,f1:3000,q:2.4,v:.8,a:.03})}],
  ziper:[.44,d=>{for(let i=0;i<34;i++){const t=.4*Math.pow(i/34,.85);ruido(d,t,{dur:.011,f:1900+i*85,q:2.5,v:.55+.45*i/34,a:.0006})}golpe(d,.405,2100,'metal',.12,.4)}],
  conta:[.28,d=>{modos(d,0,1450,[[1,.8,.06],[2.6,.45,.04],[4.4,.2,.02]],.9);modos(d,.052,1720,[[1,.5,.05],[2.6,.25,.03]],.8)},{sala:.12}],
  lapis:[.24,d=>ruido(d,0,{dur:.22,f:2900,f1:3700,q:1.3,v:.8,forma:'onda',ritmo:26})],
  pincel:[.3,d=>{ruido(d,0,{dur:.27,f:1800,f1:2900,q:1.1,v:.8,forma:'onda',ritmo:11});tom(d,.02,{dur:.1,f:330,f1:520,v:.2})}],
  tinta:[.34,d=>{tom(d,0,{dur:.11,f:300,f1:620,curva:.6,v:.7});tom(d,.09,{dur:.1,f:420,f1:780,curva:.6,v:.45});ruido(d,0,{dur:.13,f:900,f1:1800,q:1,v:.25})},{sala:.1}],
  spray:[.42,d=>{ruido(d,0,{dur:.38,f:5400,f1:4300,q:.7,v:.8,a:.012,h:.2});ruido(d,0,{dur:.38,f:2400,q:1,v:.25,a:.012,h:.2})}],
  adesivo:[.36,d=>{ruido(d,0,{dur:.2,f:1900,f1:4600,q:1.6,v:.7,forma:'onda',ritmo:70});ruido(d,.22,{dur:.07,f:900,q:.8,v:.9,a:.002});golpe(d,.22,330,'bloco',.5,0)}],
  // água e banho
  gota:[.26,d=>{pingo(d,0,780,1);pingo(d,.075,1180,.35)},{sala:.22}],
  splash:[.6,d=>{ruido(d,0,{dur:.42,f:2200,f1:900,q:.6,v:.8,a:.006});for(let i=0;i<9;i++)pingo(d,.05+acaso()*.35,600+acaso()*900,.3)},{sala:.16}],
  bolha:[.16,d=>{tom(d,0,{dur:.06,f:520,f1:1500,curva:1.4,v:.8,a:.002});ruido(d,.045,{dur:.03,f:4200,q:.8,v:.55,a:.0006})},{sala:.12}],
  bolhinhas:[.5,d=>{for(let i=0;i<8;i++)tom(d,i*.05+acaso()*.02,{dur:.05,f:700+acaso()*900,f1:1500+acaso()*900,v:.55})},{sala:.16}],
  espuma:[.36,d=>{ruido(d,0,{dur:.3,f:3200,q:.8,v:.35,forma:'onda'});for(let i=0;i<12;i++)tom(d,acaso()*.26,{dur:.025,f:1300+acaso()*1500,f1:2700,v:.3})}],
  sabonete:[.32,d=>{tom(d,0,{dur:.24,f:560,f1:980,curva:1.3,a:.03,v:.4,onda:'tri',vib:29,vf:.06});ruido(d,0,{dur:.22,f:1700,q:1.2,v:.3,forma:'onda'})}],
  torneira:[.42,d=>{tom(d,0,{dur:.13,f:900,f1:1150,a:.02,v:.16,onda:'palheta',vib:31,vf:.05});ruido(d,.1,{dur:.3,f:2600,f1:3300,q:.5,v:.7,a:.05})}],
  regar:[.5,d=>{ruido(d,0,{dur:.44,f:3600,q:.6,v:.45,forma:'onda',p:.8});for(let i=0;i<14;i++)pingo(d,acaso()*.38,1100+acaso()*1200,.2)}],
  // vidro, louça e cozinha
  vidro:[.75,d=>golpe(d,0,1760,'vidro',.7,.25),{sala:.2}],
  frasco:[.5,d=>{golpe(d,0,1180,'vidro',.45,.4);golpe(d,.004,540,'bloco',.45,.3)},{sala:.14}],
  perfume:[.6,d=>{golpe(d,0,2300,'madeira',.3,.3);ruido(d,.03,{dur:.4,f:6200,f1:4800,q:.6,v:.6,a:.02});modos(d,.12,2637,M.kalimba,.16)},{sala:.2}],
  xicara:[.55,d=>{golpe(d,0,2050,'vidro',.4,.4);golpe(d,.07,2480,'vidro',.2,.2)},{sala:.14}],
  talher:[.5,d=>{golpe(d,0,2750,'metal',.3,.4);golpe(d,.065,3150,'metal',.24,.3)},{sala:.14}],
  panela:[.75,d=>{golpe(d,0,470,'metal',.8,.8);golpe(d,.004,1310,'metal',.25,0)},{sala:.18}],
  tigela:[.5,d=>{golpe(d,0,830,'vidro',.6,.5);golpe(d,.02,390,'bloco',.35,.3)},{sala:.14}],
  farinha:[.36,d=>{ruido(d,0,{dur:.3,f:2600,f1:1100,q:.5,v:.7,a:.03});ruido(d,.02,{dur:.1,f:350,tipo:'baixa',v:.9,a:.01})}],
  ovo:[.4,d=>{ruido(d,0,{dur:.02,f:2900,q:1,v:3,a:.0006});ruido(d,.035,{dur:.018,f:3700,q:1,v:2.2,a:.0006});ruido(d,.07,{dur:.02,f:2500,q:1,v:1.8,a:.0006});tom(d,.16,{dur:.16,f:420,f1:170,curva:.7,v:.3});ruido(d,.17,{dur:.1,f:700,v:.2})}],
  leite:[.55,d=>{for(let i=0;i<7;i++)tom(d,i*.06,{dur:.085,f:330+i*42,f1:560+i*50,curva:.6,v:.6});ruido(d,0,{dur:.46,f:1300,q:.8,v:.16,forma:'onda'})}],
  bater:[.3,d=>{ruido(d,0,{dur:.25,f:650,f1:1250,q:1.1,v:.8,forma:'onda'});golpe(d,.1,900,'vidro',.12,.1)}],
  massa:[.28,d=>{tom(d,0,{dur:.13,f:210,f1:120,curva:.5,v:.7,onda:'cheia'});ruido(d,0,{dur:.14,f:750,f1:300,q:.8,v:.8,a:.006})}],
  corte:[.24,d=>{ruido(d,0,{dur:.08,f:3300,f1:1500,q:1.1,v:.6,a:.006});golpe(d,.075,520,'madeira',.9,.7)},{sala:.1}],
  creme:[.34,d=>{ruido(d,0,{dur:.28,f:520,f1:1500,q:2.2,v:.9,forma:'onda',ritmo:33});tom(d,.03,{dur:.2,f:230,f1:420,v:.3})}],
  confeito:[.34,d=>{for(let i=0;i<16;i++)modos(d,.27*acaso(),3200+acaso()*2600,[[1,.4,.025]],.6);ruido(d,0,{dur:.28,f:5200,q:1,v:.14,forma:'onda'})}],
  forno:[.9,d=>{golpe(d,0,250,'madeira',.55,.6);modos(d,.11,1568,M.sino,.6)},{sala:.2}],
  pronto:[1,d=>{modos(d,0,1318.5,M.sino,.7);modos(d,.17,1318.5,M.sino,.6)},{sala:.22}],
  fritura:[.6,d=>{ruido(d,0,{dur:.55,f:4600,q:.6,v:.4,a:.03,h:.25});ruido(d,0,{dur:.55,f:3000,q:1.2,v:.9,grao:260,forca:14,a:.02,h:.3})}],
  mordida:[.3,d=>{for(const [t,v]of [[0,1],[.035,.7],[.09,.45],[.13,.3]])ruido(d,t,{dur:.035,f:1500+acaso()*1200,q:.8,v,a:.001});tom(d,0,{dur:.06,f:260,f1:180,v:.35})}],
  suco:[.62,d=>{for(let i=0;i<4;i++){const t=i*.13;tom(d,t,{dur:.1,f:260+i*24,f1:520+i*30,curva:.7,v:.7});ruido(d,t,{dur:.07,f:900,q:1.4,v:.3,forma:'onda'})}}],
  espremer:[.42,d=>{ruido(d,0,{dur:.36,f:600,f1:1900,q:1.8,v:.8,forma:'onda',ritmo:24});for(let i=0;i<5;i++)pingo(d,.18+i*.04,900+acaso()*500,.25)}],
  fruta:[.26,d=>{ruido(d,0,{dur:.02,f:2200,q:1,v:.7,a:.0008});tom(d,.012,{dur:.13,f:520,f1:270,curva:.5,v:.8});golpe(d,.012,430,'bloco',.35,0)}],
  // jardim e tempo
  sementes:[.34,d=>{for(let i=0;i<13;i++)modos(d,.01+acaso()*.27,1700+acaso()*1500,[[1,.6,.018],[2.3,.3,.012]],.8);ruido(d,0,{dur:.26,f:4000,q:.9,v:.1,forma:'onda'})}],
  terra:[.34,d=>{ruido(d,0,{dur:.2,f:520,f1:260,q:.7,v:.9,a:.008});ruido(d,.03,{dur:.27,f:1900,q:.9,v:1,grao:260,forca:13,forma:'onda'})}],
  folha:[.34,d=>{ruido(d,0,{dur:.3,f:4600,f1:3200,q:.7,v:.35,forma:'onda'});ruido(d,.02,{dur:.26,f:3600,q:1,v:.9,grao:300,forca:11,forma:'reta'})}],
  broto:[.6,d=>{tom(d,0,{dur:.42,f:280,f1:1050,curva:1.2,a:.03,v:.45,onda:'tri',vib:11,vf:.05});modos(d,.4,1568,M.kalimba,.35)},{sala:.2}],
  colher:[.32,d=>{ruido(d,0,{dur:.13,f:700,f1:1500,q:1,v:.7,forma:'onda'});tom(d,.1,{dur:.12,f:300,f1:880,curva:.6,v:.8})}],
  vento:[.75,d=>ruido(d,0,{dur:.72,f:500,f1:1300,q:1.6,v:1,forma:'onda',p:1.6}),{db:-2}],
  voo:[.4,d=>ruido(d,0,{dur:.38,f:700,f1:2800,q:1.4,v:1,forma:'onda',p:1.5})],
  neve:[.3,d=>{for(let i=0;i<3;i++)ruido(d,i*.05,{dur:.08,f:2500-i*300,q:1.4,v:.7,a:.008});ruido(d,0,{dur:.22,f:900,q:.8,v:.3})}],
  guardachuva:[.42,d=>{ruido(d,0,{dur:.2,f:800,f1:2400,q:1,v:.7,forma:'onda'});golpe(d,.19,300,'madeira',.6,.7);ruido(d,.19,{dur:.14,f:700,q:.6,v:.7,a:.002})}],
  // festa e fogos
  balao:[.42,d=>tom(d,0,{dur:.38,f:480,f1:760,a:.03,h:.1,v:.4,onda:'palheta',vib:26,vf:.05})],
  estouro:[.24,d=>{ruido(d,0,{dur:.09,f:1500,f1:700,q:.5,v:1,a:.0006});tom(d,0,{dur:.08,f:420,f1:160,v:.5})},{sala:.16}],
  fogo_sobe:[.8,d=>{tom(d,0,{dur:.74,f:700,f1:2500,curva:.8,a:.04,h:.4,v:.32,vib:19,vf:.018});ruido(d,0,{dur:.74,f:1500,f1:4200,q:1.2,v:.45,a:.03,h:.35})},{sala:.12}],
  fogo_estoura:[1.5,d=>{ruido(d,0,{dur:.42,f:900,f1:260,q:.5,v:1,a:.001});tom(d,0,{dur:.26,f:190,f1:85,v:.8,onda:'cheia'});ruido(d,.16,{dur:1.1,f:4300,q:1,v:1.1,grao:200,forca:14,a:.05});for(let i=0;i<9;i++)modos(d,.2+acaso()*.7,1800+acaso()*2200,[[1,.12,.14]],.8)},{sala:.34}],
  fogo_falha:[.4,d=>{ruido(d,0,{dur:.3,f:1500,f1:500,q:1,v:.6});tom(d,0,{dur:.2,f:300,f1:140,v:.4})}],
  caixa:[.8,d=>{ruido(d,0,{dur:.14,f:1200,f1:2600,q:.8,v:.5,forma:'onda'});golpe(d,.1,330,'madeira',.6,.4);[784,988,1175,1568].forEach((f,i)=>modos(d,.16+i*.055,f,M.kalimba,.4))},{sala:.24}],
  fita:[.4,d=>{ruido(d,0,{dur:.26,f:2200,f1:5200,q:1.5,v:.7,forma:'onda'});tom(d,.2,{dur:.12,f:620,f1:1240,curva:.6,v:.35})}],
  guizo:[.5,d=>{for(let i=0;i<4;i++)modos(d,i*.055,4100+i*130,[[1,.3,.16],[1.33,.25,.13],[1.71,.2,.1]],.7)},{sala:.18}],
  moldura:[.4,d=>{golpe(d,0,1980,'vidro',.32,.3);golpe(d,.012,500,'madeira',.7,.4)},{sala:.18}],
  // carros, trilhos e máquinas
  buzina:[.5,d=>{for(const t of [0,.2])for(const f of [415,523])tom(d,t,{dur:t?.26:.14,f,a:.012,h:t?.15:.07,v:.35,onda:'palheta'})},{db:-2,sala:.1}],
  motor_liga:[.9,d=>{for(let i=0;i<4;i++)ruido(d,i*.075,{dur:.06,f:700,q:1.4,v:.6,forma:'onda'});tom(d,.3,{dur:.55,f:95,f1:190,curva:.6,a:.05,h:.2,v:.6,onda:'palheta',trem:26,tp:.5});ruido(d,.3,{dur:.5,f:500,q:.8,v:.25,a:.05})}],
  rodinhas:[.4,d=>{ruido(d,0,{dur:.36,f:620,f1:900,q:1.2,v:.8,forma:'onda',ritmo:17});ruido(d,0,{dur:.3,f:2400,q:1,v:.15,forma:'onda'})}],
  pneu:[.34,d=>{tom(d,0,{dur:.2,f:170,f1:120,v:.9,onda:'cheia',vib:14,vf:.06});ruido(d,0,{dur:.06,f:900,q:.7,v:.6});golpe(d,0,350,'bloco',.35,0)}],
  bomba:[.42,d=>{ruido(d,0,{dur:.3,f:1300,f1:2600,q:1.2,v:.8,forma:'onda',p:.9});golpe(d,.27,420,'madeira',.4,.4)}],
  ar_sai:[.42,d=>ruido(d,0,{dur:.4,f:4800,f1:2600,q:.8,v:.8,a:.004})],
  trem:[.8,d=>{for(const f of [622,740,932])tom(d,0,{dur:.7,f,a:.05,h:.35,v:.24,onda:'oca'});ruido(d,0,{dur:.7,f:2600,q:.7,v:.14,a:.04,h:.35})},{sala:.2}],
  robo:[.36,d=>{[440,660,550].forEach((f,i)=>tom(d,i*.09,{dur:.1,f,f1:f*1.12,a:.006,h:.03,v:.5,onda:'oca'}))}],
  sonar:[.9,d=>tom(d,0,{dur:.8,f:1240,f1:1180,a:.006,v:.6}),{sala:.4}],
  alavanca:[.36,d=>{for(let i=0;i<3;i++)golpe(d,i*.045,560+i*60,'madeira',.4,.5);golpe(d,.17,300,'metal',.35,.6)}],
  corrente:[.4,d=>{for(let i=0;i<7;i++)golpe(d,i*.045+acaso()*.012,1900+acaso()*900,'metal',.16,.3)}],
  // esporte
  bola:[.26,d=>{tom(d,0,{dur:.15,f:260,f1:150,curva:.5,v:.9,onda:'cheia'});ruido(d,0,{dur:.03,f:1200,v:.6,a:.001})}],
  chute:[.3,d=>{tom(d,0,{dur:.13,f:200,f1:95,v:1,onda:'cheia'});ruido(d,0,{dur:.05,f:1700,q:.6,v:.8,a:.001})}],
  rede:[.4,d=>{ruido(d,0,{dur:.32,f:2700,f1:1700,q:1,v:.8,forma:'onda',ritmo:15});tom(d,.02,{dur:.12,f:230,f1:150,v:.3})}],
  pulo:[.4,d=>{tom(d,0,{dur:.26,f:300,f1:760,curva:.7,a:.008,v:.6,onda:'tri'});ruido(d,.25,{dur:.1,f:600,q:.7,v:.5})}],
  mola:[.5,d=>tom(d,0,{dur:.44,f:190,f1:420,a:.006,v:.6,onda:'cheia',vib:21,vf:.18})],
  apito:[.6,d=>{for(const [t,q]of [[0,.12],[.18,.34]]){tom(d,t,{dur:q,f:2350,a:.012,h:q*.6,v:.5,vib:34,vf:.035});ruido(d,t,{dur:q,f:2500,q:3,v:.25,a:.01,h:q*.6})}},{db:-4,sala:.14}],
  passo:[.12,d=>{ruido(d,0,{dur:.07,f:900,f1:500,q:.8,v:.8});tom(d,0,{dur:.05,f:190,f1:120,v:.5})},{db:-4}],
  areia:[.34,d=>{ruido(d,0,{dur:.3,f:3000,f1:1700,q:.6,v:.7,forma:'onda',p:.9});ruido(d,0,{dur:.28,f:4200,q:1,v:.5,grao:700,forca:7,forma:'reta'})}],
  tesouro:[1,d=>{golpe(d,0,230,'madeira',.5,.6);for(let i=0;i<10;i++)modos(d,.1+i*.04+acaso()*.02,1500+acaso()*1700,[[1,.4,.2],[2.7,.15,.08]],.6)},{sala:.26}],
  // bichos e pessoas
  latido:[.36,d=>{for(const t of [0])voz(d,t,{dur:.17,f:[[0,330],[.25,520],[1,250]],form:[[[[0,700],[.3,1150],[1,650]],160,1],[1900,260,.45],[3100,400,.2]],ar:.22,rouca:.05});ruido(d,0,{dur:.05,f:1500,q:.8,v:.12})},{sala:.16}],
  latidos:[.62,d=>{for(const t of [0,.25])voz(d,t,{dur:.16,f:[[0,360],[.25,560],[1,270]],form:[[[[0,750],[.3,1200],[1,700]],160,1],[2000,260,.45],[3200,400,.2]],ar:.2,rouca:.05})},{sala:.16}],
  miado:[.8,d=>voz(d,0,{dur:.7,f:[[0,520],[.25,720],[.6,680],[1,430]],form:[[[[0,480],[.35,1050],[.7,900],[1,480]],110,1],[[[0,2300],[.35,1700],[1,1100]],180,.6],[3300,300,.2]],ar:.04,vib:6,vf:.012}),{sala:.18}],
  galinha:[.75,d=>{for(const [t,q]of [[0,.07],[.14,.07],[.28,.3]])voz(d,t,{dur:q,f:q>.1?[[0,430],[.35,760],[1,470]]:[[0,420],[1,480]],form:[[950,170,1],[1900,240,.6],[2900,350,.3]],ar:.1,rouca:.04})}],
  passaro:[.6,d=>{for(const [t,a,b]of [[0,2700,3900],[.13,3900,2900],[.26,2800,4300],[.34,4200,3300]])tom(d,t,{dur:.085,f:a,f1:b,a:.01,h:.02,v:.55})},{sala:.3,db:-3}],
  vaca:[1.1,d=>voz(d,0,{dur:1,f:[[0,150],[.2,196],[.75,185],[1,140]],form:[[[[0,320],[.35,620],[1,420]],90,1],[[[0,900],[.35,1150],[1,900]],140,.6],[2300,300,.25]],ar:.03,vib:5,vf:.01}),{sala:.2}],
  coelho:[.42,d=>{for(const t of [0,.12,.24])voz(d,t,{dur:.085,f:[[0,900],[.4,1180],[1,960]],form:[[1400,220,1],[2700,300,.5]],ar:.07})},{db:-3}],
  pato:[.5,d=>{for(const t of [0,.2])voz(d,t,{dur:.15,f:[[0,300],[.3,330],[1,230]],form:[[1050,120,1],[1750,150,.9],[2800,260,.4]],ar:.08,rouca:.06})}],
  relincho:[.75,d=>voz(d,0,{dur:.66,f:[[0,620],[.15,980],[1,420]],form:[[[[0,800],[.2,1300],[1,750]],150,1],[[[0,2400],[1,1700]],220,.6],[3300,350,.25]],ar:.08,vib:13,vf:.11}),{sala:.18}],
  abelha:[.5,d=>{tom(d,0,{dur:.46,f:225,f1:250,a:.05,h:.25,v:.4,onda:'palheta',vib:9,vf:.05,trem:24,tp:.3})}],
  beijo:[.24,d=>{ruido(d,0,{dur:.09,f:1700,f1:3600,q:3,v:.7,forma:'onda'});tom(d,.085,{dur:.05,f:900,f1:1900,v:.6,a:.001});ruido(d,.085,{dur:.03,f:2900,v:.7,a:.0006})},{sala:.12}],
  viva:[.7,d=>{for(const [f,v]of [[349,1],[440,.8]])voz(d,0,{dur:.6,f:[[0,f],[.35,f*1.28],[1,f*1.12]],form:[[[[0,380],[.3,820],[1,900]],120,1],[[[0,2100],[.3,1350],[1,1300]],160,.5],[2800,260,.2]],ar:.05,vib:6,vf:.014,v})},{sala:.3,db:-3}],
  bocejo:[1,d=>{voz(d,0,{dur:.85,f:[[0,330],[.4,390],[1,230]],form:[[[[0,420],[.4,760],[1,380]],110,1],[1100,170,.4]],ar:.12})},{sala:.2,db:-4}],
  // instrumentos afinados em dó 523,25 Hz (o tom muda a altura)
  xilofone:[.7,d=>golpe(d,0,nota5,'xilo',1,.18),{sala:.16}],
  kalimba:[1,d=>modos(d,0,nota5,M.kalimba,1),{sala:.2}],
  sininho:[1.5,d=>golpe(d,0,nota5*2,'sino',.8,.1),{sala:.22}],
  piano:[1.3,d=>{for(let k=1;k<9;k++)modos(d,0,nota5*k*Math.sqrt(1+.0004*k*k),[[1,.8/k**1.25,1.15/(1+k*.28)]],1);ruido(d,0,{dur:.02,f:1500,v:.25})},{sala:.18}],
  harpa:[1.4,d=>corda(d,0,{f:nota5,dur:1.3,brilho:.35}),{sala:.24}],
  flauta:[.8,d=>{tom(d,0,{dur:.7,f:nota5,a:.05,h:.35,v:.7,vib:5.4,vf:.008});tom(d,0,{dur:.7,f:nota5*2,a:.06,h:.3,v:.14});ruido(d,0,{dur:.6,f:nota5*2,q:2,v:.1,a:.02,h:.2})},{sala:.24}],
  tambor:[.5,d=>{tom(d,0,{dur:.34,f:nota5*.42,f1:nota5*.25,curva:.35,v:1,onda:'cheia'});ruido(d,0,{dur:.06,f:700,q:.6,v:.8,a:.001});modos(d,0,nota5,[[1,.35,.16],[1.6,.2,.1]],1)},{sala:.16}],
  prato:[1.1,d=>{ruido(d,0,{dur:.95,f:7200,q:.5,v:.6,a:.001});modos(d,0,2810,[[1,.14,.7],[1.34,.13,.6],[1.72,.12,.55],[2.13,.1,.4]],1);modos(d,0,nota5*2,[[1,.3,.5]],1)},{sala:.16,db:-2}],
  sino:[1.6,d=>golpe(d,0,nota5,'sino',1,.15),{sala:.24}],
  palma:[.2,d=>{for(const t of [0,.009,.019])ruido(d,t,{dur:.05,f:1300,q:1.1,v:t?.7:1,a:.0006})},{sala:.24}],
  // materiais dos mundos: peça de montar, capacete, papelão, cesto de vime, vaso, lata, giz
  peca:[.18,d=>{ruido(d,0,{dur:.014,f:3000,q:1.2,v:.8,a:.0005});modos(d,.001,1180,[[1,.6,.035],[1.9,.35,.022]],.8);ruido(d,.05,{dur:.012,f:1900,q:1,v:1,a:.0005});modos(d,.05,760,[[1,.8,.06],[2.4,.3,.03]],1)}],
  oco:[.34,d=>{modos(d,0,265,[[1,1,.15],[1.62,.6,.1],[2.9,.3,.05]],1);ruido(d,0,{dur:.02,f:1300,q:.9,v:.6,a:.001})},{sala:.18}],
  papelao:[.3,d=>{ruido(d,0,{dur:.13,f:420,f1:250,q:1.1,v:1,a:.002});ruido(d,.02,{dur:.2,f:1300,q:.7,v:.35,forma:'onda'});tom(d,0,{dur:.08,f:190,f1:130,v:.5})}],
  cesto:[.32,d=>{for(let i=0;i<8;i++)ruido(d,i*.03+acaso()*.012,{dur:.02,f:1500+acaso()*900,q:3,v:.8,a:.001});golpe(d,.05,330,'madeira',.3,.2)}],
  barro:[.42,d=>{golpe(d,0,610,'pedra',.5,.6);modos(d,0,540,[[1,.6,.22],[2.3,.35,.13],[3.7,.2,.07]],1)},{sala:.14}],
  lata:[.45,d=>{golpe(d,0,760,'metal',.35,.8);ruido(d,0,{dur:.05,f:1900,q:1.2,v:.5,a:.001})},{sala:.1}],
  giz:[.3,d=>{for(const [t,q]of [[0,.1],[.13,.13]]){ruido(d,t,{dur:q,f:3400,f1:4300,q:2.4,v:.7,forma:'onda',ritmo:60});modos(d,t,2100,[[1,.25,.02]],.8)}}],
  escudo:[.7,d=>{golpe(d,0,1040,'metal',.55,.4);tom(d,0,{dur:.4,f:520,f1:1040,curva:.4,a:.02,v:.25,onda:'tri'})},{sala:.24}],
  trovao:[1.1,d=>{ruido(d,0,{dur:.95,f:420,f1:130,q:.6,v:1,a:.012,h:.06});ruido(d,.02,{dur:.7,f:900,f1:260,q:.7,v:.7,grao:240,forca:12});tom(d,0,{dur:.5,f:170,f1:90,v:.4,onda:'cheia'})},{sala:.24,db:-2}],
  tunel:[.5,d=>{ruido(d,0,{dur:.44,f:380,f1:900,q:2.6,v:1,forma:'onda',p:1.2});ruido(d,.08,{dur:.3,f:1500,f1:600,q:1.6,v:.3,forma:'onda'})},{sala:.34}],
  bipe:[.16,d=>{tom(d,0,{dur:.12,f:523.25,a:.004,h:.05,v:.7,onda:'oca'})}],
  tecla:[.5,d=>{tom(d,0,{dur:.42,f:nota5,a:.004,h:.06,v:.6,onda:'oca'});tom(d,0,{dur:.3,f:nota5*2,a:.004,v:.16})},{sala:.16}],
  grilo:[.62,d=>{for(const t of [0,.2,.4])for(let i=0;i<4;i++)tom(d,t+i*.032,{dur:.026,f:4350,a:.004,v:.6})},{sala:.1,db:-4}],
  // passos da Lolo na vila
  passo_pedra:[.12,d=>{golpe(d,0,520,'pedra',.6,.6);ruido(d,0,{dur:.04,f:1700,q:.8,v:.5})},{db:-5}],
  passo_terra:[.16,d=>{ruido(d,0,{dur:.1,f:640,f1:360,q:.7,v:.9,a:.004});ruido(d,.01,{dur:.1,f:2300,q:.9,v:.5,grao:350,forca:9})},{db:-5}],
  passo_grama:[.18,d=>{ruido(d,0,{dur:.15,f:2700,f1:1900,q:.6,v:.8,forma:'onda'});tom(d,.02,{dur:.05,f:170,f1:120,v:.3})},{db:-5}],
  passo_madeira:[.2,d=>{golpe(d,0,205,'madeira',1,.4);golpe(d,.004,430,'bloco',.3,0)},{sala:.14,db:-4}],
  passo_areia:[.2,d=>ruido(d,0,{dur:.17,f:3300,f1:2000,q:.6,v:.8,forma:'onda',p:.9,grao:2600,forca:4}),{db:-5}],
  // ---------- contínuos: soam enquanto o dedo se mexe ----------
  l_esfregar:[1,d=>{ruido(d,0,{dur:1.12,f:1500,q:.9,v:1,forma:'reta',a:.001,ritmo:5});ruido(d,0,{dur:1.12,f:3400,q:1.2,v:.35,forma:'reta',a:.001,ritmo:10})},{laco:1}],
  l_escova:[1,d=>ruido(d,0,{dur:1.12,f:3300,q:1.1,v:1,forma:'reta',a:.001,ritmo:7}),{laco:1}],
  l_toalha:[1,d=>ruido(d,0,{dur:1.12,f:850,q:.7,v:1,forma:'reta',a:.001,ritmo:4}),{laco:1}],
  l_agua:[1.6,d=>{ruido(d,0,{dur:1.72,f:2400,q:.45,v:.5,forma:'reta',a:.001});for(let i=0;i<46;i++)pingo(d,acaso()*1.55,420+acaso()*1200,.16)},{laco:1}],
  l_chuveiro:[1.3,d=>{ruido(d,0,{dur:1.42,f:4800,q:.45,v:.6,forma:'reta',a:.001});ruido(d,0,{dur:1.42,f:1900,q:.8,v:.25,forma:'reta',a:.001})},{laco:1}],
  l_despejar:[1.4,d=>{ruido(d,0,{dur:1.52,f:1100,q:.9,v:.3,forma:'reta',a:.001});for(let i=0;i<40;i++)tom(d,i*.035+acaso()*.01,{dur:.075,f:330+acaso()*320,f1:620+acaso()*420,v:.32})},{laco:1}],
  l_serra:[.8,d=>{ruido(d,0,{dur:.92,f:2300,q:1.8,v:1,forma:'reta',a:.001,ritmo:2.5});ruido(d,0,{dur:.92,f:1200,q:3,v:.4,forma:'reta',a:.001,ritmo:45})},{laco:1}],
  l_rolo:[1,d=>{ruido(d,0,{dur:1.12,f:1050,q:.8,v:.9,forma:'reta',a:.001,ritmo:9});ruido(d,0,{dur:1.12,f:2800,q:1.4,v:.3,grao:500,forca:7,forma:'reta',a:.001})},{laco:1}],
  l_reboco:[1,d=>{ruido(d,0,{dur:1.12,f:700,q:.7,v:.8,forma:'reta',a:.001});ruido(d,0,{dur:1.12,f:2500,q:.9,v:.5,grao:900,forca:6,forma:'reta',a:.001})},{laco:1}],
  l_pincel:[1,d=>ruido(d,0,{dur:1.12,f:2000,q:.7,v:1,forma:'reta',a:.001,ritmo:6}),{laco:1}],
  l_areia:[1,d=>{ruido(d,0,{dur:1.12,f:2700,q:.6,v:.6,forma:'reta',a:.001,ritmo:4});ruido(d,0,{dur:1.12,f:4300,q:1,v:.6,grao:1100,forca:6,forma:'reta',a:.001})},{laco:1}],
  l_peneira:[.8,d=>{for(let i=0;i<5;i++)ruido(d,i*.2,{dur:.17,f:4800,q:.8,v:.8,forma:'onda'});ruido(d,0,{dur:.92,f:3600,q:1,v:.4,grao:500,forca:8,forma:'reta',a:.001})},{laco:1}],
  l_mexer:[1,d=>{for(let i=0;i<4;i++)ruido(d,i/3,{dur:.33,f:480,f1:950,q:1.3,v:.9,forma:'onda'});for(let i=0;i<4;i++)golpe(d,.1+i/3,1050+i%3*90,'vidro',.05,.05)},{laco:1}],
  l_pano:[1,d=>ruido(d,0,{dur:1.12,f:1250,q:.6,v:1,forma:'reta',a:.001}),{laco:1}],
  l_arrasta:[1,d=>{ruido(d,0,{dur:1.12,f:480,q:.9,v:1,forma:'reta',a:.001,ritmo:13});ruido(d,0,{dur:1.12,f:1700,q:1,v:.25,forma:'reta',a:.001})},{laco:1}],
  l_papel:[1,d=>{ruido(d,0,{dur:1.12,f:3900,q:.6,v:.6,forma:'reta',a:.001});ruido(d,0,{dur:1.12,f:4200,q:1,v:.6,grao:500,forca:8,forma:'reta',a:.001})},{laco:1}],
  l_linha:[1,d=>ruido(d,0,{dur:1.12,f:2100,q:3.2,v:1,forma:'reta',a:.001,ritmo:24}),{laco:1}],
  l_catraca:[.8,d=>{for(let i=0;i<12;i++){modos(d,i*.08,1350,[[1,.6,.03],[1.8,.4,.02]],.8);ruido(d,i*.08,{dur:.012,f:2900,q:1,v:.5,a:.0006})}},{laco:1}],
  l_ziper:[.6,d=>{for(let i=0;i<36;i++)ruido(d,i*.02,{dur:.011,f:2700,q:2.4,v:.8,a:.0006})},{laco:1}],
  l_ar:[1.2,d=>ruido(d,0,{dur:1.32,f:820,q:1.3,v:1,forma:'reta',a:.001}),{laco:1}],
  l_roda:[.8,d=>{ruido(d,0,{dur:.92,f:560,q:1.1,v:.9,forma:'reta',a:.001,ritmo:10});ruido(d,0,{dur:.92,f:1500,q:1.2,v:.2,forma:'reta',a:.001,ritmo:20})},{laco:1}],
  l_brilho:[1.4,d=>{for(let i=0;i<17;i++)modos(d,i*.08,1568*2**([0,2,4,7,9,12][Math.floor(acaso()*6)]/12),[[1,.28,.2]],.8)},{laco:1,db:-3}],
  l_abelha:[1,d=>{tom(d,0,{dur:1.12,f:230,v:.5,a:.001,forma:'reta',onda:'palheta',vib:7,vf:.03,trem:23,tp:.25})},{laco:1,afinado:1,db:-2}],
  l_disco:[1.2,d=>{ruido(d,0,{dur:1.32,f:900,q:2,v:.7,forma:'reta',a:.001,ritmo:5});tom(d,0,{dur:1.32,f:260,v:.18,a:.001,forma:'reta',vib:5,vf:.3})},{laco:1,afinado:1}],
  l_forno:[1.5,d=>{for(let i=0;i<7;i++)golpe(d,.02+i*.25,i%2?1500:1900,'madeira',.6,.3);ruido(d,0,{dur:1.62,f:330,q:.8,v:.12,forma:'reta',a:.001})},{laco:1,db:-3}],
  l_ferve:[1.4,d=>{for(let i=0;i<34;i++)tom(d,acaso()*1.4,{dur:.06,f:260+acaso()*300,f1:600+acaso()*300,v:.4});ruido(d,0,{dur:1.52,f:700,q:.8,v:.12,forma:'reta',a:.001})},{laco:1}],
  l_spray:[1,d=>{ruido(d,0,{dur:1.12,f:5000,q:.7,v:.8,forma:'reta',a:.001});ruido(d,0,{dur:1.12,f:2300,q:1,v:.2,forma:'reta',a:.001})},{laco:1}],
  l_helice:[1,d=>{tom(d,0,{dur:1.12,f:210,v:.34,a:.001,forma:'reta',onda:'palheta',trem:31,tp:.35});ruido(d,0,{dur:1.12,f:1700,q:.7,v:.35,forma:'reta',a:.001,ritmo:31})},{laco:1,afinado:1}],
  l_esteira:[1,d=>{ruido(d,0,{dur:1.12,f:430,q:1.2,v:.8,forma:'reta',a:.001,ritmo:8});for(let i=0;i<5;i++)golpe(d,i*.25,520,'madeira',.12,.1)},{laco:1}],
  l_motor:[1,d=>{tom(d,0,{dur:1.12,f:110,v:.6,a:.001,forma:'reta',onda:'palheta',trem:22,tp:.4});ruido(d,0,{dur:1.12,f:600,q:.9,v:.2,forma:'reta',a:.001})},{laco:1,afinado:1}]
 };
 const nomes=Object.keys(S);
 // Calcula as amostras de um som. Serve ao jogo, às medidas e aos testes.
 function amostras(nome){
   const r=S[nome];if(!r)return null;
   const [seg,faz,o={}]=r;let h=2166136261;for(const ch of nome)h=Math.imul(h^ch.charCodeAt(0),16777619);semente=h|1;
   const d=new Float32Array(Math.ceil((seg+(o.laco?.12:o.sala?.16:.02))*R));faz(d);
   if(o.laco)return acaba(emenda(d,seg,o.afinado),o);
   sala(d,o.sala||.06);return acaba(d,o);
 }

 // ------------------------------------------------------------ tocador
 // As contas dos sons rodam fora da linha da tela, quando o aparelho deixa.
 // O ajudante recebe um nome e devolve as amostras prontas.
 let ajudante;
 function oficina(){
   if(ajudante!==undefined)return ajudante;
   try{
     const url=URL.createObjectURL(new Blob(['const s=('+fabrica52+')();onmessage=e=>{const d=s.amostras(e.data);postMessage([e.data,d],[d.buffer])}'],{type:'text/javascript'}));
     ajudante=new Worker(url);ajudante.onerror=()=>{ajudante=null};
   }catch{ajudante=null}
   return ajudante;
 }
 function create({ac,bus,ligado=()=>true,abafado=()=>false,vozes=VOZES}){
   const buffers=new Map(),ultimo=new Map(),vivas=[],lacos=new Map();
   let mesa=null,fila=[],agendado=false,abafa=false,pedindo=false;
   function saida(a){
     if(mesa?.ctx===a)return mesa.no;
     buffers.clear();ultimo.clear();vivas.length=0;lacos.clear();
     const no=a.createGain();no.gain.value=1;no.connect(bus(a));mesa={ctx:a,no};abafa=false;return no;
   }
   function buffer(a,nome){
     let b=buffers.get(nome);
     if(b){buffers.delete(nome);buffers.set(nome,b);return b}
     const s=amostras(nome);if(!s)return null;
     return guarda(a,nome,s);
   }
   function guarda(a,nome,s){
     const b=a.createBuffer(1,s.length,R);b.getChannelData(0).set(s);buffers.set(nome,b);
     if(buffers.size>GUARDA)buffers.delete(buffers.keys().next().value);
     return b;
   }
   function limpa(t){for(let i=vivas.length-1;i>=0;i--)if(vivas[i].fim<=t)vivas.splice(i,1)}
   function corta(v,t,seg=.012){
     const i=vivas.indexOf(v);if(i>=0)vivas.splice(i,1);
     try{v.g.gain.cancelScheduledValues?.(t);v.g.gain.setTargetAtTime(0,t,seg/3);v.src.stop(t+seg*2)}catch{}
   }
   function liga(a,nome,{tom=1,pan=0},laco){
     const b=buffer(a,nome);if(!b)return null;
     const src=a.createBufferSource(),g=a.createGain();src.buffer=b;src.playbackRate.value=lim(tom,.25,4);src.loop=!!laco;src.connect(g);
     let fim=g;
     if(pan&&a.createStereoPanner){fim=a.createStereoPanner();fim.pan.value=lim(pan,-.7,.7);g.connect(fim)}
     fim.connect(saida(a));return {src,g,b,nome};
   }
   // A voz das dicas manda: enquanto ela fala, os efeitos ficam mais baixos.
   function mede(a){const v=!!abafado();if(v!==abafa){abafa=v;mesa.no.gain.setTargetAtTime(v?.42:1,a.currentTime,.05)}}
   function toca(nome,{vol=1,tom=1,pan=0,quando=0,livre=false}={}){
     if(!ligado()||!S[nome])return false;
     const a=ac();if(!a)return false;saida(a);mede(a);
     const t=a.currentTime+Math.max(0,quando);
     if(!livre&&Math.abs(t-(ultimo.get(nome)??-9))<REPETE)return false;
     limpa(a.currentTime);
     // Cheio: a voz mais antiga dá lugar à nova. Os contínuos não são cortados.
     while(vivas.length+lacos.size>=vozes&&vivas.length)corta(vivas[0],a.currentTime);
     const v=liga(a,nome,{tom,pan});if(!v)return false;
     ultimo.set(nome,t);v.g.gain.value=lim(vol,0,1.3);v.fim=t+v.b.length/R/lim(tom,.25,4)+.03;
     v.src.start(t);vivas.push(v);return true;
   }
   // Som contínuo. Sem um novo ajusta() ele emudece sozinho em meio segundo,
   // mesmo que o jogo esqueça de parar ou o celular engasgue.
   function laco(nome,{pan=0}={}){
     const velho=lacos.get(nome);if(velho)return velho;
     const nada={ajusta(){},para(){},nome,vivo:false};
     if(!ligado()||!S[nome]?.[2]?.laco)return nada;
     const a=ac();if(!a)return nada;saida(a);limpa(a.currentTime);
     while(lacos.size>=LACOS)lacos.values().next().value.para();
     while(vivas.length+lacos.size>=vozes&&vivas.length)corta(vivas[0],a.currentTime);
     const v=liga(a,nome,{pan},true);if(!v)return nada;
     v.g.gain.value=0;v.src.start(a.currentTime,acaso()*.3);
     const h={nome,vivo:true,
       ajusta(x,tom){
         if(!h.vivo)return;if(!ligado())return h.para();
         mede(a);const t=a.currentTime,p=v.g.gain;
         p.cancelScheduledValues?.(t);p.setTargetAtTime(lim(x,0,1),t,x>.02?.03:.05);p.setTargetAtTime(0,t+.45,.06);
         if(tom)v.src.playbackRate.setTargetAtTime(lim(tom,.4,2.5),t,.05);
       },
       para(){if(!h.vivo)return;h.vivo=false;if(lacos.get(nome)===h)lacos.delete(nome);corta(v,a.currentTime,.07)}};
     lacos.set(nome,h);return h;
   }
   function paraTudo(){
     fila=[];for(const h of [...lacos.values()])h.para();
     if(mesa)for(const v of [...vivas])corta(v,mesa.ctx.currentTime,.03);
   }
   // Deixa prontos os sons de um jogo aos poucos, um por vez, sem travar a tela.
   function prepara(lista,espera=f=>setTimeout(f,24)){
     fila=[...new Set(lista)].filter(n=>S[n]&&!buffers.has(n));
     if(!fila.length)return;
     const longe=oficina();
     if(longe){
       // Um pedido por vez, com folga: a brincadeira tem prioridade no processador.
       const pede=()=>{while(fila.length&&buffers.has(fila[0]))fila.shift();if(fila.length)longe.postMessage(fila.shift());else pedindo=false};
       longe.onmessage=e=>{const a=mesa?.ctx;if(a&&!buffers.has(e.data[0]))guarda(a,...e.data);setTimeout(pede,50)};
       const a=ac();if(a)saida(a);
       if(!pedindo){pedindo=true;pede()}
       return;
     }
     if(agendado)return;agendado=true;
     const passo=()=>{
       agendado=false;const a=mesa?.ctx||ac();if(!a||!fila.length)return;
       saida(a);buffer(a,fila.shift());if(fila.length){agendado=true;espera(passo)}
     };
     espera(passo);
   }
   return {toca,laco,paraTudo,prepara,tem:n=>!!S[n],get vozes(){if(mesa)limpa(mesa.ctx.currentTime);return vivas.length},get lacos(){return lacos.size},get guardados(){return buffers.size}};
 }

 return {create,amostras,nomes,taxa:R,ehLaco:n=>!!S[n]?.[2]?.laco,nota:nota5,VOZES};
};
const Sons52=fabrica52();
if(typeof module!=='undefined')module.exports=Sons52;
