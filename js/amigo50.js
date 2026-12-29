// O cão escolhido passeia com a Lolo e fareja oito tesouros pela vila.
// Só o nome dele e os tesouros vão para a partida. O resto recomeça a cada visita.
const Amigo50=(()=>{
 // Kurt fica de fora porque já passeia com a Tia Debs.
 const CAES=['una','joe','otto','aila','teslinha'];
 const TESOUROS=['OSSO','CONCHA','MOEDA ANTIGA','BOLA','COROA','CHAVE','CRISTAL','BOTÃO'];
 const GOLPES=3,LONGE=11;
 const valido=id=>CAES.includes(id)?id:null;
 const lista=v=>Array.isArray(v)?[...new Set(v.filter(k=>Number.isInteger(k)&&k>=0&&k<TESOUROS.length))]:[];
 // Quem ainda procura quase sempre acha um novo. Um repetido de vez em quando vale moeda.
 function sortear(tem,r=Math.random){
   const falta=TESOUROS.map((_,k)=>k).filter(k=>!tem.includes(k));
   const de=falta.length&&(!tem.length||r()<.75)?falta:tem;
   return de[Math.min(de.length-1,Math.floor(r()*de.length))];
 }
 function arte(k){
   return Volume.get('tesouro50'+k,()=>{
     const m=Volume.mesh(-.12),{ball,box,rod,post,cone,group}=m,{tau,pi}=Volume;
     const ouro=0xffbc38,claro=0xffe08a,escuro=0xc9832b,creme=0xfff2d6,ros=0xf0588a,lados=[-1,1];
     const roda=(n,r,fn)=>{for(let j=0;j<n;j++)fn(r*Math.cos(tau*j/n),r*Math.sin(tau*j/n),j)};
     // Peças chatas ficam em pé, quase de frente para a câmera.
     const deFrente=(z,fn)=>group(0,0,z,0,fn,1,-1.16);
     if(k===0)group(0,0,7,0,()=>{
       rod([-5,0,0],[5,0,0],2.5,creme,10);
       for(const a of lados)for(const b of lados)ball(a*6.4,0,b*2.4,3.2,2.6,3,creme,12,8);
     },1.05,0,.42);
     else if(k===1){
       for(let j=-3;j<=3;j++){const a=j*.37;rod([Math.sin(a)*1.2,0,1.6],[Math.sin(a)*9.4,-.4*Math.abs(j),2+Math.cos(a)*10.6],.9,j%2?0xffd9c4:0xff9f94,8,2.35)}
       ball(-2.6,.4,1.7,2.4,1.5,1.4,0xffb9a4);ball(2.6,.4,1.7,2.4,1.5,1.4,0xffb9a4);ball(0,2.5,3,1.5,1.2,1.5,creme,10,6);
     }else if(k===2)deFrente(8,()=>{
       post(0,0,-1.2,8.2,2.2,escuro,22);post(0,0,1,8.2,.35,ouro,22);post(0,0,1.35,6.5,.2,0xe9a02e,22);
       roda(16,7.35,(x,y)=>ball(x,y,1.5,.6,.6,.45,claro,6,4));
       for(let j=0;j<5;j++){const a=pi/2+j*tau/5;rod([0,0,1.7],[Math.cos(a)*4.6,Math.sin(a)*4.6,1.7],1.9,claro,5,.2)}
     });
     else if(k===3){
       // Gomos de bola de praia: uma cor a cada três faces.
       group(0,0,7.6,.3,()=>ball(0,0,0,7.6,7.6,7.6,[0x4d9fe8,creme,ros,creme,ouro,creme].flatMap(c=>[c,c,c]),18,12),1,.5,.25);
     }else if(k===4){
       post(0,0,0,7.6,3.2,ouro,18);post(0,0,0,7.9,.9,escuro,18);post(0,0,2.7,7.9,.8,claro,18);
       roda(7,6.9,(x,y,j)=>{cone(x,y,3.3,2.4,.25,6.6,ouro,6);ball(x,y,10.3,1.25,1.25,1.25,j%2?0x6cc6f2:ros,8,6)});
       for(const j of [-1,0,1])ball(j*4.4,7.4-Math.abs(j)*1.4,2,1.15,.7,1.15,j?0x57d5bb:ros,8,6);
     }else if(k===5)group(0,0,8,0,()=>{
       for(let j=0;j<14;j++){const a=j*tau/14,b=a+tau/14;rod([-6+3.6*Math.cos(a),0,3.6*Math.sin(a)],[-6+3.6*Math.cos(b),0,3.6*Math.sin(b)],1.25,ouro,8)}
       rod([-2.2,0,0],[9.5,0,0],1.3,ouro,9);ball(-2,0,0,1.9,1.9,1.9,claro,9,6);
       for(const x of [5.6,8.9])rod([x,0,0],[x,0,-3.8],1.1,ouro,7);
       ball(-6,.6,5.4,1.5,1,1.5,ros,8,6);
     },1,0,.5);
     else if(k===6){
       const gema=(x,y,h,r,a,b)=>{cone(x,y,0,r*.75,r,h*.62,a,6);cone(x,y,h*.62,r,.12,h*.42,b,6)};
       gema(0,-.6,17,4.3,0xa58bf0,0xd3c4ff);gema(-5.2,.7,10.5,2.8,0x76c8f4,0xc2ecff);gema(5,1,9,2.6,0xf08bc6,0xffd0e8);
       for(let j=-2;j<=2;j++)ball(j*3,2.4,.7,2,1.7,1.4,0x8d83a8,7,5);
     }else deFrente(8,()=>{
       post(0,0,-1.2,8,2.2,0xc7386d,22);post(0,0,1,8,.5,ros,22);
       roda(22,7.1,(x,y)=>ball(x,y,1.6,1.2,1.2,.75,0xff8db4,6,4));
       for(const a of lados)for(const b of lados)ball(a*2.1,b*2.1,1.5,1.15,1.15,.35,0x74304f,8,5);
       rod([-2.1,-2.1,2],[2.1,2.1,2],.5,creme,6);rod([-2.1,2.1,2.2],[2.1,-2.1,2.2],.5,creme,6);
     });
     return m;
   },6);
 }
 // O montinho afunda um pouco a cada toque.
 function monte(n){
   return Volume.get('monte50'+n,()=>{
     const m=Volume.mesh(.3),{ball,post}=m,{tau}=Volume,t=[0xb4794a,0x9a6038,0xc68d5b];
     const r=7.6,h=[4.6,3.6,2.5,1.2][n];
     for(let j=0;j<11;j++){const a=j*tau/11;ball(Math.cos(a)*r,Math.sin(a)*r*.86,.5,2.6+j%3*.4,2.4,1.6+j%2*.6+n*.3,t[j%3],7,5)}
     if(n<2)ball(0,0,0,7.4-n,6.6-n,h+1.6,t[0],11,7);
     else{post(0,0,.2,6.7,.7,0x6d3f29,14);if(n===2)ball(0,0,.3,4.4,3.9,2.2,t[1],9,6)}
     if(n<3)for(const [x,y,z] of [[-3,3.5,3],[3.4,2.2,3.4],[.4,-2,5]])ball(x,y,z-n,1.3,1.2,1,t[2],6,4);
     return m;
   },5);
 }
 const pata='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 15c5 0 9 5 9 9 0 4-4 4-9 4s-9 0-9-4c0-4 4-9 9-9Z"/><ellipse cx="5.6" cy="14.4" rx="3.2" ry="4.2"/><ellipse cx="12" cy="7.6" rx="3.4" ry="4.6"/><ellipse cx="20" cy="7.6" rx="3.4" ry="4.6"/><ellipse cx="26.4" cy="14.4" rx="3.2" ry="4.2"/></svg>';
 const CORES=['#b4794a','#9a6038','#c68d5b'];

 function create(d){
   const {S,P,NPCS}=d,rand=d.rand||Math.random;
   S.amigo50=valido(S.amigo50);S.tesouros50=lista(S.tesouros50);
   let cao=null,trilha=[],ult=null,agora=0,parada=0,relogio=10;
   let fase='',cova=null,rumo=[],golpe=-9,buraco=null,premio=null,terra=0;
   const original=id=>NPCS.find(n=>n.id===id);
   const casa=n=>[Math.floor(n.fx),Math.floor(n.fy)];
   const longe=(x,y)=>Math.hypot(x-P.fx,y-P.fy);
   const livre=(x,y)=>!d.blocked(x,y);
   function olhar(x,y){
     const u=x-cao.fx,v=y-cao.fy;
     if(Math.abs(u)>=Math.abs(v)){cao.dir='side';cao.flip=u<0}else cao.dir=v<0?'up':'down';
   }
   function latir(){d.au();d.balao(cao.fx*16,cao.fy*16-24,'AU AU!')}
   function esquecer(espera){fase='';cova=null;rumo=[];relogio=espera}
   // Um lugar livre ao lado dela, de preferência à esquerda ou à direita na tela.
   function chegar(brilho){
     const [x,y]=casa(P);
     const vez=[[1,-1],[-1,1],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[0,0]].find(([a,b])=>livre(x+a,y+b)&&livre(x+a,y)&&livre(x,y+b));
     if(!vez)return false;
     cao.fx=x+vez[0]+.5;cao.fy=y+vez[1]+.5;cao.walk=false;cao.v=0;trilha=[];ult=[x,y];
     olhar(P.fx,P.fy);if(brilho)d.addParts(cao.fx*16,cao.fy*16-8,'✨',3);
     return true;
   }
   // Depois de um salto (nado, mapa, porta) procura o caminho ou aparece ao lado.
   function reencontrar(){
     const [x,y]=casa(P);
     const via=longe(cao.fx,cao.fy)<LONGE&&livre(x,y)?d.findPath(...casa(cao),(u,v)=>u===x&&v===y):null;
     if(via&&via.length<26){trilha=via;ult=[x,y]}else chegar(true);
   }
   function andar(via,passo){
     cao.walk=false;
     while(via.length&&passo>0){
       const [x,y]=via[0],u=x+.5-cao.fx,v=y+.5-cao.fy,k=Math.hypot(u,v);
       if(k>.02){
         if(Math.abs(u)>Math.abs(v)+.01){cao.dir='side';cao.flip=u<0}else if(Math.abs(v)>.01)cao.dir=v<0?'up':'down';
         cao.walk=true;
       }
       if(k>passo){cao.fx+=u/k*passo;cao.fy+=v/k*passo;return}
       cao.fx=x+.5;cao.fy=y+.5;via.shift();passo-=k;
     }
   }
   // Guarda por onde a Lolo passou. Assim o cão nunca atravessa uma parede.
   function pegadas(){
     const [x,y]=casa(P);
     if(!livre(x,y))return;
     if(!ult){ult=[x,y];return}
     if(ult[0]===x&&ult[1]===y)return;
     const [a,b]=ult;
     if(Math.max(Math.abs(x-a),Math.abs(y-b))>1)return reencontrar();
     if(!trilha.length&&(Math.floor(cao.fx)!==a||Math.floor(cao.fy)!==b))trilha.push([a,b]);
     if(x!==a&&y!==b){if(!livre(x,b))trilha.push([a,y]);else if(!livre(a,y))trilha.push([x,b])}
     trilha.push([x,y]);ult=[x,y];
     // Se ela deu meia-volta, corta o laço em vez de repetir a caminhada toda.
     const [u,v]=casa(cao);
     for(let i=trilha.length-1;i>0;i--){
       const [p,q]=trilha[i];
       if(Math.abs(p-u)+Math.abs(q-v)<=1){trilha.splice(0,i);break}
     }
   }
   function seguir(dt){
     pegadas();
     const falta=trilha.length;
     if(longe(cao.fx,cao.fy)>LONGE&&livre(...casa(P)))return chegar(true);
     const quer=falta>2?Math.min(6.2,1.7+(falta-2)*1.55):0;
     cao.v+=(quer-cao.v)*Math.min(1,dt*7);
     parada=P.walk?0:parada+dt;
     if(quer||cao.v>.5&&falta>1){andar(trilha,cao.v*dt);return}
     cao.walk=false;cao.v=0;
     // Se ela parou em cima dele, dá um passinho para o lado.
     if(cao.lado?.length){andar(cao.lado,2*dt);return}
     cao.lado=null;
     if(parada>.3&&longe(cao.fx,cao.fy)<.86){
       const [x,y]=casa(P);
       const vez=[[1,-1],[-1,1],[1,0],[-1,0],[0,1],[0,-1]].find(([a,b])=>livre(x+a,y+b)&&livre(x+a,y)&&livre(x,y+b));
       if(vez){
         const via=d.findPath(...casa(cao),(u,v)=>u===x+vez[0]&&v===y+vez[1]);
         if(via&&via.length&&via.length<4){cao.lado=via;trilha=[];ult=[x,y];return}
       }
       parada=-3;
     }
     if(parada>.2)olhar(P.fx,P.fy);
   }
   // Terra ou grama, à vista, com caminho a pé e longe das portas.
   function farejar(){
     const [x,y]=casa(cao),pontos=[];
     for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){
       const k=Math.hypot(i,j);
       if(k<3||k>6.3||longe(x+i+.5,y+j+.5)<1.6||!d.cavavel(x+i,y+j))continue;
       // Entre os possíveis, fica com um que não obrigue a Lolo a ir longe.
       pontos.push([x+i,y+j,rand()*4+longe(x+i+.5,y+j+.5)]);
     }
     pontos.sort((a,b)=>a[2]-b[2]);
     for(const [u,v] of pontos.slice(0,7)){
       const via=d.findPath(x,y,(p,q)=>p===u&&q===v);
       if(!via||via.length<3||via.length>9)continue;
       cova={x:u,y:v,n:0};rumo=via.slice(0,-1);fase='corre';cao.lado=null;latir();
       return true;
     }
     relogio=4;return false;
   }
   function bater(){
     if(fase!=='cava'||agora-golpe<.17)return false;
     golpe=agora;cova.n++;d.faceTo(cova.x,cova.y);d.setAct(1,.45);d.cavar(cova.n);
     const x=cova.x*16+8,y=cova.y*16+8;
     for(let i=0;i<9;i++){const a=rand()*6.28,f=18+rand()*34;d.pparts.push({x,y,vx:Math.cos(a)*f,vy:Math.sin(a)*f,life:0,max:.45+rand()*.3,col:CORES[i%3],s:2+i%2})}
     terras.push(...Array.from({length:8},()=>({x:0,y:0,vx:(rand()-.5)*170,vy:-90-rand()*120,t:0,r:3+rand()*4,c:CORES[Math.floor(rand()*3)]})));
     if(cova.n>=GOLPES)achar();
     return true;
   }
   function achar(){
     const k=sortear(S.tesouros50,rand),novo=!S.tesouros50.includes(k);
     if(novo)S.tesouros50.push(k);
     buraco={x:cova.x,y:cova.y,t:agora};premio={k,novo,t:agora,x:cova.x,y:cova.y};
     cao.happy=true;cao.festa=agora+4.5;
     esquecer(20+rand()*15);trilha=[];ult=null;
     d.evento('achar');
     const total=S.tesouros50.length;
     if(novo){
       d.save();d.burst(40);d.SFX.win();d.setAct(4,1.4);
       d.toast(total===TESOUROS.length?'👑 OS 8 TESOUROS!':'⭐ '+TESOUROS[k]+' · '+total+'/'+TESOUROS.length);
       d.say(total===TESOUROS.length?'Você achou todos os tesouros!':'Você achou um tesouro!',true,total===TESOUROS.length?'legal':'muito');
     }else{
       // addStars também grava a partida.
       d.addStars(1);d.toast(TESOUROS[k]+' DE NOVO · +1 🪙');d.say('Mais uma moeda!',true,'isso48');
     }
   }
   function sync(dt,t){
     agora=t;
     const id=S.amigo50;
     if(!id){cao=null;return}
     // O cão da vila sai de cena enquanto passeia. Só existe um de cada.
     const n=original(id);if(!n){S.amigo50=null;return}
     n.inside=true;
     const w=d.walkers();for(let i=w.length-1;i>=0;i--)if(w[i].id===id)w.splice(i,1);
     if(!cao||cao.id!==id){
       cao={id,ani:id,name:n.name,family:true,games:n.games,line:n.line,hx:n.hx,fx:n.fx,fy:n.fy,dir:'down',flip:false,walk:false,talk:0,v:0,fora:true,amigo50:true};
       trilha=[];ult=null;esquecer(10);
     }
     if(!d.mundo()){cao.fora=true;if(fase)esquecer(8);return}
     if(cao.fora){
       if(!chegar(false))return;
       cao.fora=false;
     }
     if(cao.talk>100&&d.calmo())cao.talk=.6;
     if(cao.talk>0){cao.talk-=dt;cao.walk=false;pegadas();return}
     if(cao.festa&&agora>cao.festa){cao.festa=0;cao.happy=false}
     if(fase&&longe(cova.x+.5,cova.y+.5)>12){esquecer(8);trilha=[];ult=null;reencontrar()}
     if(fase==='corre'){
       andar(rumo,4.7*dt);
       if(!rumo.length){fase='cava';cao.walk=false;olhar(cova.x+.5,cova.y+.5);d.SFX.pop()}
     }else if(fase==='cava'){
       olhar(cova.x+.5,cova.y+.5);
       if((terra-=dt)<0){
         terra=.13;
         d.pparts.push({x:cova.x*16+8,y:cova.y*16+8,vx:(cova.x+.5-cao.fx)*22+(rand()-.5)*26,vy:(cova.y+.5-cao.fy)*22+(rand()-.5)*26,life:0,max:.5,col:CORES[Math.floor(rand()*3)],s:2});
       }
     }else{
       if(cao.festa){cao.walk=false;olhar(P.fx,P.fy);if(longe(cao.fx,cao.fy)<5)return;cao.festa=0;cao.happy=false}
       if(!ult)reencontrar();
       seguir(dt);
       if(P.walk&&d.pode()){relogio-=dt;if(relogio<=0)farejar()}
     }
     cao.resting=!cao.walk&&!fase;
   }
   function chamar(id){
     if(!valido(id))return;
     const n=original(id);
     mandar(true);
     S.amigo50=id;cao=null;d.save();sync(0,agora);
     if(cao&&!cao.fora)d.addParts(cao.fx*16,cao.fy*16-10,'💕',3);
     d.au();d.toast('🐾 '+n.name.toUpperCase()+' VAI COM VOCÊ!');d.say('Vamos passear!',true,'isso48');
   }
   function mandar(calado){
     const id=S.amigo50;if(!id)return;
     const n=original(id);if(n)n.inside=false;
     if(cao&&!cao.fora&&d.mundo())d.addParts(cao.fx*16,cao.fy*16-8,'✨',3);
     S.amigo50=null;cao=null;trilha=[];ult=null;esquecer(10);
     if(calado)return;
     d.save();d.SFX.magic();d.toast('🏠 '+(n?.name||'').toUpperCase()+' FOI PARA CASA');
   }
   // Botões e coleção dentro do cartão do cão.
   function botoes(n){
     if(!valido(n.id))return '';
     return S.amigo50===n.id?'<button class="cbtn casa50" id="casa50">🏠 IR PARA CASA</button>':
       '<button class="cbtn green passear50" id="passear50">'+pata+'<b>PASSEAR</b></button>';
   }
   function estante(n){
     if(!valido(n.id))return '';
     return '<div class="tesouros50"><b>TESOUROS '+S.tesouros50.length+'/'+TESOUROS.length+'</b><div>'+TESOUROS.map((nome,k)=>{
       const tem=S.tesouros50.includes(k);
       return '<button type="button" data-t50="'+k+'" class="'+(tem?'tem50':'')+'" aria-label="'+(tem?nome:'Tesouro escondido')+'"></button>';
     }).join('')+'</div></div>';
   }
   function ligar(n,modal,fechar){
     if(!valido(n.id))return;
     const vai=modal.querySelector('#passear50'),volta=modal.querySelector('#casa50');
     if(S.amigo50===n.id)volta.onclick=()=>{fechar();mandar()};
     else vai.onclick=()=>{fechar();chamar(n.id)};
     modal.querySelectorAll('[data-t50]').forEach(b=>{
       const k=Number(b.dataset.t50),tem=S.tesouros50.includes(k),cv=document.createElement('canvas');
       cv.width=cv.height=132;Objetos.fit(cv.getContext('2d'),arte(k),66,66,116,116);b.appendChild(cv);
       b.onclick=()=>{
         d.SFX[tem?'coin':'pop']();
         b.classList.remove('pula50');void b.offsetWidth;b.classList.add('pula50');
         d.toast(tem?TESOUROS[k]:'🐾 PASSEIE E CAVE!');
       };
     });
   }
   /* ----- desenho e toque ----- */
   const terras=[];
   function layers(add,t){
     if(!cao||cao.fora||!d.mundo())return;
     if(cova&&fase==='cava')add(cova.x*16+8,cova.y*16+8,c=>{
       Volume.shadow(c,cova.x*16+8,cova.y*16+9,8,4,.2);
       Volume.put(c,monte(Math.min(3,cova.n)),cova.x*16+8,cova.y*16+9,.92);
     });
     if(buraco){
       const u=t-buraco.t;
       if(u>5)buraco=null;
       else{const b=buraco;add(b.x*16+8,b.y*16+8,c=>{c.save();c.globalAlpha*=Math.min(1,5-u);Volume.put(c,monte(3),b.x*16+8,b.y*16+9,.92);c.restore()})}
     }
     const n=cao;
     add(n.fx*16,n.fy*16,c=>{
       // Só quatro lados, para a memória guardar poucas figuras.
       const volta=n.dir==='side'?(n.flip?1.38:-1.38):n.dir==='up'?Math.PI:0;
       c.save();c.translate(n.fx*16,n.fy*16+1);
       Volume.shadow(c,0,0,5,2.66,.24);
       if(fase==='cava')c.translate(Math.sin(t*22)*.5,-Math.abs(Math.sin(t*11))*1.2);
       else Vida36.petMotion(c,n,t);
       Volume.put(c,Bonecos.pet(n.id,volta+Vista.angle,fase==='cava'?Math.floor(t*9)%2:n.walk?Math.floor(t*7)%2:0),0,0);
       c.restore();
     },1);
   }
   // Se o monte sai da tela, o balão fica na beirada e continua valendo como toque.
   function balao(){
     const s=d.w2s(cova.x*16+8,cova.y*16+8,13),[W,H]=d.tela();
     const b={x:Math.max(140,Math.min(W-180,s.x)),y:Math.max(92,Math.min(H-34,s.y-20)),s};
     // Ao lado do rosto dela, nunca em cima.
     const r=d.w2s(P.fx*16,P.fy*16,13),lado=26+8*d.Z();
     if(Math.abs(b.x-r.x)<lado&&Math.abs(b.y-r.y)<24+11*d.Z())b.x=r.x+(s.x<r.x?-lado:lado);
     return b;
   }
   function ui(c,t){
     if(!d.mundo())return;
     if(cao&&!cao.fora&&fase==='cava'){
       const b=balao(),y=b.y-Math.abs(Math.sin(t*4.2))*5,r=23;
       c.save();c.lineJoin='round';
       c.fillStyle='#47244c40';c.beginPath();c.arc(b.x,b.y+4,r,0,7);c.fill();
       c.fillStyle='#fff3b8';c.strokeStyle='#9a4d50';c.lineWidth=2.6;
       c.beginPath();c.moveTo(b.x+6,y+r-1);c.lineTo(b.x,y+r+7);c.lineTo(b.x-6,y+r-1);c.arc(b.x,y,r,Math.PI/2+.28,Math.PI*2.5-.28);c.closePath();c.fill();c.stroke();
       c.fillStyle='#a3572f';
       c.beginPath();c.ellipse(b.x,y+1,7.4,6,0,0,7);c.fill();
       for(const [u,v] of [[-8.6,-5],[-3.2,-9.6],[3.2,-9.6],[8.6,-5]]){c.beginPath();c.ellipse(b.x+u,y+v,2.6,3.5,0,0,7);c.fill()}
       // Três bolinhas mostram quantos toques faltam.
       for(let i=0;i<GOLPES;i++){c.beginPath();c.arc(b.x+(i-1)*9,y+13,3.2,0,7);c.fillStyle=i<cova.n?'#3fae74':'#fff';c.fill();c.strokeStyle='#9a4d50';c.lineWidth=1.4;c.stroke()}
       c.restore();
     }
     const foco=premio||cova||buraco;
     if(terras.length&&foco){
       const o=d.w2s(foco.x*16+8,foco.y*16+8);
       for(let i=terras.length-1;i>=0;i--){
         const p=terras[i],h=Math.min(.05,Math.max(0,t-(p.v??t-.016)));p.v=t;p.t+=h;p.vy+=420*h;p.x+=p.vx*h;p.y+=p.vy*h;
         if(p.t>.8){terras.splice(i,1);continue}
         c.fillStyle=p.c;c.beginPath();c.arc(o.x+p.x,o.y+p.y,p.r,0,7);c.fill();
       }
     }else terras.length=0;
     if(premio){
       const u=(t-premio.t)/2.7;
       if(u>=1||u<0){premio=null;return}
       const [W,H]=d.tela(),s=d.w2s(premio.x*16+8,premio.y*16+8,10);
       const sobe=1-(1-Math.min(1,u*3.2))**3,x=Math.max(150,Math.min(W-150,s.x)),y=Math.max(104,Math.min(H-60,s.y))-sobe*46;
       const k=Math.min(1,sobe*1.15)*(1+.05*Math.sin(t*8));
       c.save();c.globalAlpha=Math.min(1,(1-u)*5);c.translate(x,y);
       c.save();c.rotate(t*.7);c.fillStyle='#fff3a8';
       for(let i=0;i<10;i++){c.rotate(Math.PI/5);c.globalAlpha=Math.min(.75,(1-u)*4);c.beginPath();c.moveTo(-5,-30*k);c.lineTo(0,-62*k);c.lineTo(5,-30*k);c.fill()}
       c.restore();
       c.fillStyle='#fffbe6';c.strokeStyle=premio.novo?'#f0a72c':'#d9b48a';c.lineWidth=4;
       c.beginPath();c.arc(0,0,41*k,0,7);c.fill();c.stroke();
       Objetos.fit(c,arte(premio.k),0,0,60*k,60*k);
       c.restore();
     }
   }
   function agir(){
     if(longe(cova.x+.5,cova.y+.5)<1.95)bater();
     else d.goNear(cova.x,cova.y,()=>{});
   }
   function tap(sx,sy,so){
     if(!cao||cao.fora||!d.mundo())return false;
     if(so!=='cao'&&fase==='cava'){
       const b=balao();
       if(Math.hypot(sx-b.x,sy-b.y)<32||Math.hypot(sx-b.s.x,sy-b.s.y-10)<Math.max(28,10*d.Z())){agir();return true}
     }
     if(so==='cova')return false;
     const s=d.w2s(cao.fx*16,cao.fy*16,7);
     if(Math.hypot(sx-s.x,sy-s.y)>Math.max(23,8*d.Z()))return false;
     if(fase==='cava'){agir();return true}
     if(fase)return false;
     olhar(P.fx,P.fy);d.SFX.pop();d.ficha(cao);return true;
   }
   function frente(){
     if(!cao||cao.fora||fase!=='cava'||longe(cova.x+.5,cova.y+.5)>=4)return null;
     // O balão aparece a quatro casas: dali o botão leva até o montinho.
     return {lbl:'CAVAR',self:true,run:agir};
   }
   return {sync,layers,ui,tap,frente,chamar,mandar,botoes,estante,ligar,bater,farejar,
     get cao(){return cao&&!cao.fora?cao:null},get cova(){return fase==='cava'?cova:null},get fase(){return fase},
     junto:id=>S.amigo50===id,perto:()=>fase==='cava'&&longe(cova.x+.5,cova.y+.5)<4,pressa(s){relogio=s}};
 }
 return {create,CAES,TESOUROS,GOLPES,valido,lista,sortear,arte,monte};
})();
if(typeof module!=='undefined')module.exports=Amigo50;
