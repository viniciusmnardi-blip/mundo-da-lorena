// Carrinho e drone. Quem dirige é a criança: a alavanca escolhe o lado, o botão
// vermelho acelera e a ré anda para trás. Nenhum botão faz o caminho sozinho.
const Pilotos=(()=>{
 const pi=Math.PI,tau=pi*2,ink='#393553',iv='#fff9e2',gold='#ffbf34',red='#f45157',verde='#35c98f';
 const W=720,H=480;
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 const dist=(x,y,p)=>Math.hypot(x-p[0],y-p[1]);
 const volta=a=>Math.atan2(Math.sin(a),Math.cos(a));
 const chega=(v,alvo,passo)=>v<alvo?Math.min(alvo,v+passo):Math.max(alvo,v-passo);
 // Linha do meio de cada percurso, no tabuleiro inteiro de 720 × 480. A pista fecha a
 // volta; o voo termina no último arco, de onde o drone segue para as casas.
 const ROTAS={
  pista:[
   [[230,98],[360,90],[490,98],[600,150],[628,240],[600,330],[490,384],[360,392],[230,384],[120,330],[94,240],[120,150]],
   [[300,392],[440,388],[570,362],[628,260],[606,140],[505,92],[360,148],[215,92],[114,140],[94,260],[150,362]],
   [[92,240],[94,160],[132,102],[205,86],[280,108],[360,138],[440,108],[515,86],[588,102],[626,160],[628,240],[626,320],[588,378],[515,394],[440,372],[360,342],[280,372],[205,394],[132,378],[94,320]],
   [[92,250],[94,160],[140,96],[240,84],[360,84],[480,84],[580,96],[626,160],[628,250],[628,325],[607,376],[556,396],[505,376],[484,325],[474,272],[430,238],[360,232],[290,238],[246,272],[236,325],[215,376],[164,396],[113,376],[92,325]],
   [[90,240],[98,148],[160,92],[262,94],[360,132],[458,94],[560,92],[622,148],[630,240],[628,320],[606,376],[556,396],[505,378],[470,330],[425,290],[360,274],[295,290],[250,330],[215,378],[164,396],[114,376],[92,320]]
  ],
  voo:[
   [[104,330],[122,160],[330,110],[560,130],[626,290],[420,368]],
   [[96,330],[120,150],[280,104],[400,205],[560,112],[632,250],[540,366],[330,345]],
   [[88,130],[150,310],[270,362],[362,240],[440,122],[570,118],[632,240],[560,362]],
   [[84,346],[100,130],[230,110],[278,315],[400,346],[440,135],[580,110],[634,310]],
   [[84,112],[350,92],[626,130],[626,335],[400,376],[122,345],[128,225],[330,205],[505,240]]
  ]
 };
 const MEIA=[50,48,45,43,43],PARTES=40;
 function curva(p,fechada){
   const out=[],n=p.length,q=i=>fechada?p[(i+n)%n]:p[clamp(i,0,n-1)];
   for(let i=0;i<(fechada?n:n-1);i++){
     const [a,b,c,d]=[q(i-1),q(i),q(i+1),q(i+2)];
     for(let k=0;k<20;k++){
       const t=k/20;
       out.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3)));
     }
   }
   out.push(fechada?out[0]:p[n-1]);return out;
 }
 // Pontos igualmente espaçados: bandeiras e estrelas ficam a distâncias iguais.
 function course(car,level,reverse,flip){
   let p=ROTAS[car?'pista':'voo'][level-1].map(([x,y])=>[flip?720-x:x,y]);
   if(reverse)p=car?[p[0],...p.slice(1).reverse()]:p.reverse();
   const fina=curva(p,car),gates=level+3,n=gates*PARTES,soma=[0];
   for(let i=1;i<fina.length;i++)soma.push(soma[i-1]+dist(...fina[i],fina[i-1]));
   const total=soma.at(-1),track=[];
   for(let i=0,k=1;i<=n;i++){
     const s=total*i/n;
     while(k<soma.length-1&&soma[k]<s)k++;
     const f=(s-soma[k-1])/(soma[k]-soma[k-1]||1),[a,b]=[fina[k-1],fina[k]];
     track.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]);
   }
   if(car)track[n]=track[0].slice();
   const lanes=Array.from({length:gates},(_,i)=>track.slice(i*PARTES,(i+1)*PARTES+1));
   return {lanes,track,passo:total/n,pts:track.filter((p,i)=>i%PARTES===0)};
 }
 // [trecho, posição no trecho, lado, tipo]. Cada nível acrescenta uma coisa que se vê.
 const COISAS={
  pista:[[],
   [[1,.5,0,'lift'],[0,.5,22,'cone'],[3,.5,-22,'cone']],
   [[0,.62,-20,'cone'],[1,.45,22,'pneus'],[2,.5,-20,'cone'],[3,.5,-22,'pneus'],[4,.4,18,'cone'],[4,.62,-18,'cone']],
   [[0,.5,0,'gelo'],[1,.5,20,'cone'],[2,.5,0,'lift'],[3,.5,0,'gelo'],[4,.45,-21,'pneus'],[5,.5,0,'gelo'],[6,.4,-18,'cone']],
   [[0,.5,20,'cone'],[1,.5,0,'lift'],[2,.45,-21,'pneus'],[3,.5,20,'cone'],[4,.5,0,'lift'],[5,.5,21,'pneus'],[6,.5,-18,'cone'],[6,.62,18,'cone']]],
  voo:[[],
   [[1,.5,0,'lift']],
   [[1,.5,30,'balao'],[3,.5,0,'lift'],[4,.5,-30,'balao']],
   [[1,.5,0,'vento'],[2,.5,30,'balao'],[3,.5,0,'lift'],[5,.5,0,'vento']],
   [[0,.5,-28,'balao'],[2,.5,0,'vento'],[3,.5,0,'lift'],[5,.5,28,'balao'],[6,.5,0,'vento']]]
 };
 function playground(g){
   return COISAS[g.id][g.level-1].map(([j,part,lado,type])=>{
     const lane=g.lanes[j],i=Math.round(PARTES*part),[u,v]=lane[i-1],[p,q]=lane[i+1],a=Math.atan2(q-v,p-u);
     return {x:lane[i][0]-lado*Math.sin(a),y:lane[i][1]+lado*Math.cos(a),a,type,t:-10,contact:false,vx:0,vy:0,giro:0,solto:false};
   });
 }
 // Migalhas de estrela mostram a curva inteira até o próximo marco.
 function migalhas(g){
   const k=Math.max(4,Math.round((g.car?47:50)/g.passo));
   g.lanes.forEach((lane,j)=>{
     for(let i=k;i<PARTES-2;i+=k)if(dist(...lane[i],lane.at(-1))>46)g.estrelas.push({x:lane[i][0],y:lane[i][1],j,t:null});
   });
 }
 const repouso=()=>({x:0,y:0,acel:false,re:false});
 function create(id,random=Math.random,level=1){
   const car=id==='pista',{pts,lanes,track,passo}=course(car,level,random()<.5,random()<.5);
   const [x,y]=pts[0],[p,q]=lanes[0][2],angle=Math.atan2(q-y,p-x);
   const g={id,level,car,x,y,pts,lanes,track,passo,n:0,t:0,vx:0,vy:0,speed:0,angle,won:false,cmd:repouso(),
    fase:'preparo',aula:0,aulaT:0,meia:MEIA[level-1],raio:car?[62,60,54,52,52][level-1]:[64,60,54,50,48][level-1],
    dx:0,dy:0,pulse:0,reached:0,progress:0,jump:-10,bump:-10,bank:0,rotor:0,height:0,compress:0,off:false,
    sons:[],marcas:[],po:[],estrelas:[],colhidas:0,vibra:-10,olhada:-10,dica:null,parado:0,quietoT:0,bipe:0,fim:null,lado:0};
   g.props=playground(g);migalhas(g);
   if(car&&level>=3){
     // A vaga fica logo atrás da última bandeira: a ré resolve em linha reta.
     const i=track.length-1-Math.round(92/passo),[a,b]=track[i-1],[u,v]=track[i+1];
     g.vaga={x:track[i][0],y:track[i][1],a:Math.atan2(v-b,u-a),t:0};
   }
   preparar(g);
   return g;
 }
 const toca=(g,...s)=>{if(g.sons.length<24)g.sons.push(s)};
 // ---------------------------------------------------------------- preparo e entrega
 const port44=[205,201],wheel44=[522,322],gancho52=[360,236];
 const sockets44=['#fe6171','#34b5c1','#9d77da'];
 const cable44=(m,j)=>[m.choices===1?333:324+(j-(m.choices-1)/2)*155,399];
 const caixa52=(m,j)=>[360+(j-(m.choices-1)/2)*190,392];
 const lot44=(m,i)=>360+(i-(m.lots-1)/2)*(m.lots===3?229:284);
 const sign44=(m,i)=>(m.seed+i)%3;
 const semente=g=>Number(g.pts[0][0]>360)+Number(g.pts[1][1]>g.pts[0][1])*2;
 // A bateria (ou o presente) fica pronta ANTES de sair. Depois é só dirigir.
 function preparar(g){
   const seed=semente(g),m=g.mission44={at:g.t,stage:g.car?'plug':'prende',seed,miss:-10,pointer:null};
   if(g.car){
     m.choices=g.level<3?1:g.level<5?2:3;
     m.correct=seed%m.choices;m.turn=0;m.energy=0;m.total=tau*[.7,.9,1,1.15,1.3][g.level-1];
   }else{
     m.choices=Math.min(3,g.level);const casa=entrega0(g,seed);
     m.icon=casa;m.correct=seed%m.choices;
     m.icones=Array.from({length:m.choices},(_,i)=>(casa+i-m.correct+3)%3);
   }
 }
 const casas=g=>Math.min(3,g.level);
 function entrega0(g,seed){return (seed+(seed+g.level)%casas(g))%3}
 function partir(g){g.mission44=null;g.fase='corrida';g.reached=g.t;g.base=null;toca(g,'largada')}
 function arrival44(g,m){
   m.house=(m.seed+m.delivered+g.level)%m.lots;
   m.targetX=lot44(m,m.house);m.icon=sign44(m,m.house);
   m.wind=g.level===5?(m.house===2?55:m.house===0?-55:m.delivered?55:-55):0;
   m.x=m.targetX<=360?579:141;
   m.rope=0;m.velocity=0;m.stage='flight';m.at=g.t;m.longe=false;
 }
 function entregar(g){
   stop(g);g.base=null;g.fase='entrega';
   const m=g.mission44={at:g.t,seed:semente(g),miss:-10,erro:null,lots:casas(g),total:g.level>=4?2:1,delivered:0,opened:[]};
   arrival44(g,m);
 }
 function prompt(g){
   if(g.won||g.fase==='festa')return g.car?'Chegou! Que corrida!':'Presentes entregues!';
   const m=g.mission44;
   if(m){
     if(m.stage==='flight'&&g.t-m.miss<2.6)return m.erro==='casa'?'Essa é outra casa. Procure o mesmo desenho.':'Voe até a casa e segure SOLTAR.';
     return {
       plug:'Leve o cabo até a tomada do carrinho.',spin:'Gire a manivela até encher a bateria.',
       latch:'Levante a cancela para sair.',charged:'Bateria cheia! Vamos correr!',
       prende:m.choices>1?'Leve ao drone o presente com o desenho do pedido.':'Leve o presente até o drone.',preso:'Presente preso! Vamos voar!',
       flight:'Voe até a casa com o mesmo desenho. Segure SOLTAR.',landed:'Presente entregue!'
     }[m.stage];
   }
   if(g.dica==='re')return 'Segure a RÉ para sair do canto.';
   if(g.dica==='vira')return g.car?'Use a alavanca para virar.':'Use a alavanca para voar.';
   if(g.dica==='anda')return 'Segure ACELERA para andar.';
   if(g.fase==='vaga')return 'Agora dê RÉ até a vaga P.';
   if(g.aula===0)return g.car?'Empurre a alavanca para virar o carrinho.':'Empurre a alavanca para voar.';
   if(g.aula===1)return g.car?'Agora segure ACELERA para andar.':'Segure TURBO para ir mais rápido.';
   return (g.car?'Siga as estrelas até a bandeira ':'Siga as estrelas até o arco ')+(g.n+1)+'.';
 }
 // Uma chave por assunto: a voz fala quando muda a tarefa, não a cada bandeira.
 function chave(g){
   const m=g.mission44;
   if(m)return m.stage==='flight'&&g.t-m.miss<2.6?'erro-'+m.erro:m.stage;
   return g.fase==='festa'?'festa':g.dica?'dica-'+g.dica:g.fase==='vaga'?'vaga':g.aula<2?'aula'+g.aula:g.id;
 }
 // Gestos do preparo, direto no desenho. No resto do jogo valem só os controles.
 function act44(g,x,y,kind,id){
   const m=g.mission44;
   const larga=()=>{if(m.pointer?.action==='spin'){m.turn=m.pointer.startTurn;m.energy=m.pointer.startEnergy}m.pointer=null};
   if(kind==='cancel'){if(m.pointer?.id===id)larga();return}
   if(kind==='start'){
     if(m.pointer||!['plug','spin','latch','prende'].includes(m.stage))return;
     const p={id,ox:x,oy:y,x,y};
     if(m.stage==='plug'||m.stage==='prende'){
       const onde=m.stage==='plug'?cable44:caixa52;
       p.plug=Array.from({length:m.choices},(_,i)=>i).find(i=>dist(x,y,onde(m,i))<78);
       if(p.plug===undefined){m.miss=g.t;return}
       p.action=m.stage;toca(g,'pega');
     }else if(m.stage==='spin'){
       const r=dist(x,y,wheel44);
       if(r>164||r<20){m.miss=g.t;return}
       p.action='spin';p.angle=Math.atan2(y-wheel44[1],x-wheel44[0]);
       p.startEnergy=m.energy;p.startTurn=m.turn;
     }else{
       if(y<196||y>365||x<270||x>690){m.miss=g.t;return}
       p.action='latch';
     }
     m.pointer=p;
   }
   const p=m.pointer;if(!p||p.id!==id)return;
   p.x=clamp(x,12,708);p.y=clamp(y,12,468);
   if(p.action==='spin'&&dist(x,y,wheel44)>24){
     const a=Math.atan2(y-wheel44[1],x-wheel44[0]),arc=volta(a-p.angle);
     p.angle=a;
     if(Math.abs(arc)<2.35){
       const dente=Math.floor(m.turn*4/pi);
       m.turn+=arc;if(Math.floor(m.turn*4/pi)!==dente)toca(g,'catraca',m.energy/m.total);
       // Girar em qualquer sentido é válido, tremer no mesmo ponto não é.
       m.energy=Math.min(m.total,Math.max(m.energy,p.startEnergy+Math.abs(m.turn-p.startTurn)));
       // Encheu: segue sozinho, sem pedir para levantar o dedo.
       if(m.energy>=m.total){m.pointer=null;depois(g,m);return 'ok'}
     }
   }
   if(p.action==='latch'&&p.oy-y>=96){m.pointer=null;depois(g,m);return 'ok'}
   if(kind!=='end')return;
   if(p.action==='plug'){
     m.pointer=null;
     if(dist(x,y,port44)<98&&p.plug===m.correct){depois(g,m);return 'ok'}
     m.miss=g.t;toca(g,'nao');
   }else if(p.action==='prende'){
     m.pointer=null;
     if(dist(x,y,gancho52)<108&&p.plug===m.correct){depois(g,m);return 'ok'}
     m.miss=g.t;toca(g,'nao');
   }else m.pointer=null;
 }
 function depois(g,m){
   m.at=g.t;
   if(m.stage==='plug'){m.stage='spin';toca(g,'encaixe')}
   else if(m.stage==='spin'){m.energy=m.total;m.stage=g.level>=3?'latch':'charged';toca(g,'cheia')}
   else if(m.stage==='latch'){m.stage='charged';toca(g,'cancela')}
   else if(m.stage==='prende'){m.stage='preso';toca(g,'encaixe');toca(g,'cheia')}
 }
 // Teclado e controle de videogame também preparam: um aperto por etapa, a manivela em cinco.
 function apertar(g){
   const m=g.mission44;
   if(!m||g.fase!=='preparo'||m.pointer)return;
   if(m.stage==='spin'){m.turn+=m.total/5;m.energy=Math.min(m.total,m.energy+m.total/5);toca(g,'catraca',m.energy/m.total);if(m.energy<m.total-.001)return}
   if(['plug','spin','latch','prende'].includes(m.stage)){depois(g,m);return 'ok'}
 }
 function update44(g,dt){
   const m=g.mission44,k=g.cmd;
   if((m.stage==='charged'||m.stage==='preso')&&g.t-m.at>.9){partir(g);return 'fase'}
   if(m.stage==='flight'){
     const desce=k.re,antes=m.x+m.wind;
     const alvo=(Math.abs(k.x)>.18?k.x:0)*(k.acel?360:250)*(m.rope>8?.35:1);
     m.velocity+=(alvo-m.velocity)*(1-Math.exp(-dt*5));
     m.x=clamp(m.x+m.velocity*dt,Math.max(76,60-m.wind),Math.min(644,660-m.wind));
     if(Math.abs(k.x)>.18)m.quieto=g.t;
     const caixa=m.x+m.wind,perto=Array.from({length:m.lots},(_,i)=>i).find(i=>!m.opened.includes(i)&&Math.abs(lot44(m,i)-caixa)<(g.level>3?54:66));
     if(desce){
       if(!m.descia)toca(g,'desce');
       const certa=perto===m.house,fundo=certa?236:84;
       m.rope=Math.min(fundo,m.rope+dt*(certa?185:150));
       if(certa)m.x+=(m.targetX-caixa)*(1-Math.exp(-dt*4));
       else if(m.rope>=fundo&&!m.avisou){m.avisou=true;m.miss=g.t;m.erro=perto===undefined?'longe':'casa';m.errada=perto;toca(g,'nao')}
     }else{m.rope=Math.max(0,m.rope-dt*210);m.avisou=false}
     m.descia=desce;
     if(m.rope>=234){m.stage='landed';m.rope=236;m.at=g.t;m.opened.push(m.house);m.delivered++;m.velocity=0;toca(g,'entrega');g.vibra=g.t;return 'ok'}
     g.bank+=(clamp(m.velocity/300,-1,1)-g.bank)*(1-Math.exp(-dt*6));g.speed=Math.abs(m.velocity);
   }
   if(m.stage==='landed'&&g.t-m.at>1.15){
     if(m.delivered===m.total){g.won=true;stop(g);g.base=null;return 'win'}
     arrival44(g,m);return 'ok';
   }
 }
 // A caixa está em cima da casa certa? Nos níveis 4 e 5 a criança confere sozinha.
 const sobreCasa=g=>{const m=g.mission44;return g.level<4&&m?.stage==='flight'&&Math.abs(m.targetX-m.x-m.wind)<60};
 // ---------------------------------------------------------------- comandos
 // Direção de -1 a 1 em cada eixo, pedal e ré (no drone: turbo e soltar).
 function comandar(g,c){
   const k=g.cmd,antes=k.re;
   Object.assign(k,c);
   const m=Math.hypot(k.x,k.y);if(m>1){k.x/=m;k.y/=m}
   g.dx=k.x;g.dy=k.y;
   if(g.car&&k.re&&!antes)g.bipe=0;
 }
 function stop(g){
   if(g.fase==='preparo'&&g.mission44?.pointer)act44(g,0,0,'cancel',g.mission44.pointer.id);
   comandar(g,repouso());g.vx=g.vy=g.speed=0;
   if(g.mission44?.stage==='flight'){g.mission44.velocity=0}
 }
 // Tocar na pista não dirige: o carrinho buzina e a seta mostra o caminho.
 function input(g,x,y,kind,finger=1){
   if(g.won)return;
   if(g.fase==='preparo')return act44(g,x,y,kind,finger);
   if(kind==='start'&&!g.mission44&&g.t-g.olhada>.35){g.olhada=g.t;toca(g,g.car?'buzina':'alo')}
 }
 // ---------------------------------------------------------------- física
 const naPista=(g,x,y,folga)=>{const r=(g.meia+folga)**2;return g.track.some(p=>(x-p[0])**2+(y-p[1])**2<r)};
 function pertoDaFaixa(g){
   const lane=g.lanes[Math.min(g.n,g.lanes.length-1)];
   let k=0,d=Infinity;
   for(let i=0;i<lane.length;i++){const e=dist(g.x,g.y,lane[i]);if(e<d){d=e;k=i}}
   return {lane,k,d};
 }
 // Para onde ir agora: um ponto da faixa pouco à frente, ou a vaga.
 function rumo(g,adiante=g.car?64:46){
   if(g.fase==='vaga')return {x:g.vaga.x,y:g.vaga.y,a:Math.atan2(g.vaga.y-g.y,g.vaga.x-g.x)};
   const {k}=pertoDaFaixa(g),i=Math.min(g.track.length-1,Math.min(g.n,g.lanes.length-1)*PARTES+k+Math.round(adiante/g.passo));
   const p=g.track[i];
   return {x:p[0],y:p[1],a:Math.atan2(p[1]-g.y,p[0]-g.x)};
 }
 function faisca(g,x,y,n,cor,v=70){
   for(let i=0;i<n&&g.po.length<60;i++){const a=i*2.4+g.t*7;g.po.push({x,y,vx:Math.cos(a)*v*(.5+i%3*.3),vy:Math.sin(a)*v*(.5+i%3*.3),t:0,ate:.38+.1*(i%3),r:3+i%3,cor})}
 }
 function poeira(g,cor,r=5){
   if(g.po.length<60){const a=g.angle+pi+Math.sin(g.t*31)*.6;g.po.push({x:g.x-22*Math.cos(g.angle),y:g.y-22*Math.sin(g.angle)+5,vx:Math.cos(a)*26,vy:Math.sin(a)*26-8,t:0,ate:.6,r,cor})}
 }
 function bateu(g,x,y,forca){
   if(g.t-g.bump>.22&&forca>26){toca(g,'batida',clamp(forca/170,.2,1));faisca(g,x,y,7,'#ffe08a',90);g.bump=g.t}
 }
 function obstaculos(g,f){
   for(const o of g.props){
     if(o.solto){o.x+=o.vx*g.dt;o.y+=o.vy*g.dt;o.giro+=o.vx*g.dt*.09;o.vx*=Math.exp(-g.dt*3);o.vy*=Math.exp(-g.dt*3);continue}
     const dx=g.x-o.x,dy=g.y-o.y,d=Math.hypot(dx,dy)||1;
     if(o.type==='lift'){
       if(d>36)o.contact=false;
       if(d<(g.car?26:30)&&!o.contact&&Math.abs(f)>45){
         o.contact=true;o.t=g.jump=g.t;toca(g,'rampa');
         const s=g.car?1.12:1.45;g.vx*=s;g.vy*=s;
       }
     }else if(o.type==='cone'){
       if(d<25&&g.height<8){
         // O cone voa longe e o carrinho perde um pouco de velocidade. Nada de castigo.
         const v=Math.hypot(g.vx,g.vy);
         if(v<8){g.x+=dx/d*(25-d);g.y+=dy/d*(25-d);continue}
         o.solto=true;o.t=g.t;o.vx=-dx/d*90+g.vx*1.2;o.vy=-dy/d*90+g.vy*1.2;g.vx*=.7;g.vy*=.7;toca(g,'cone');faisca(g,o.x,o.y,4,'#ffb27a',60);
       }
     }else if(o.type==='pneus'||o.type==='balao'){
       const r=o.type==='pneus'?34:36;
       if(d<r&&g.height<8){
         const nx=dx/d,ny=dy/d,vn=g.vx*nx+g.vy*ny;
         g.x+=nx*(r-d);g.y+=ny*(r-d);
         if(vn<0){g.vx-=nx*vn*(o.type==='pneus'?1.35:1.6);g.vy-=ny*vn*(o.type==='pneus'?1.35:1.6);
           if(o.type==='pneus')bateu(g,o.x+nx*18,o.y+ny*18,-vn);else if(-vn>20&&g.t-o.t>.3)toca(g,'balao')}
         if(!o.contact||-vn>26)o.t=g.t;o.contact=true;
         // Pilha pesada: empurrada com insistência, sai aos poucos do caminho.
         if(o.type==='pneus'&&g.cmd.acel){o.x-=nx*13*g.dt;o.y-=ny*13*g.dt}
       }else if(d>r+6)o.contact=false;
     }
   }
 }
 // A borda é uma mureta macia: devolve de leve e deixa deslizar.
 function mureta(g){
   const [a,b,c,d]=g.car?[48,44,672,436]:[56,62,664,396];
   let bateuN=0;
   if(g.x<a){g.x=a;if(g.vx<0){bateuN=-g.vx;g.vx*=-.32}}
   if(g.x>c){g.x=c;if(g.vx>0){bateuN=Math.max(bateuN,g.vx);g.vx*=-.32}}
   if(g.y<b){g.y=b;if(g.vy<0){bateuN=Math.max(bateuN,-g.vy);g.vy*=-.32}}
   if(g.y>d){g.y=d;if(g.vy>0){bateuN=Math.max(bateuN,g.vy);g.vy*=-.32}}
   if(bateuN&&g.car)bateu(g,g.x+22*Math.cos(g.angle),g.y+22*Math.sin(g.angle),bateuN);
   return bateuN>0;
 }
 function lift(g){
   const air=g.car?.52:.74,phase=(g.t-g.jump)/air,antes=g.height;
   g.height=phase<1?4*phase*(1-phase)*(g.car?17:22):0;
   if(antes>0&&!g.height)toca(g,'pouso');
   g.compress=phase>=1&&phase<1.32?Math.sin((phase-1)*pi/.32):0;
 }
 function dirigir(g,dt){
   const k=g.cmd,mag=Math.hypot(k.x,k.y),vira=mag>.22;
   let v=g.vx*Math.cos(g.angle)+g.vy*Math.sin(g.angle);
   // O carrinho aponta para onde ela empurra, com giro suave. Parado, gira devagar.
   let giro=0;
   if(vira){
     let d=volta(Math.atan2(k.y,k.x)-g.angle);
     if(k.re&&!k.acel){
       // De ré, empurrar para trás leva a traseira para lá.
       g.cauda=Math.abs(d)>pi*(g.cauda?.42:.5);if(g.cauda)d=volta(d+pi);
     }else g.cauda=false;
     if(Math.abs(d)>2.6){g.lado||=Math.sign(d)||1;d=g.lado*Math.abs(d)}else g.lado=0;
     const max=(g.level<3?3.7:3.5)*(.36+.64*Math.min(1,Math.abs(v)/75))*(.55+.45*Math.min(1,mag));
     giro=clamp(d*8,-max,max);
     if(Math.abs(giro*dt)>Math.abs(d))giro=d/dt;
     g.angle=volta(g.angle+giro*dt);
   }
   const ca=Math.cos(g.angle),sa=Math.sin(g.angle);
   let f=g.vx*ca+g.vy*sa,l=g.vy*ca-g.vx*sa;
   const gelo=!g.height&&g.props.some(o=>o.type==='gelo'&&dist(g.x,g.y,[o.x,o.y])<46);
   g.off=!g.height&&!naPista(g,g.x,g.y,g.off?2:8);
   const max=g.off?64:[150,160,168,172,176][g.level-1];
   if(k.acel&&k.re)f=chega(f,0,dt*(gelo?150:430));
   else if(k.acel)f=f<0?chega(f,0,dt*430):f>max?chega(f,max,dt*300):Math.min(max,f+dt*(gelo?95:150)*(1.25-.6*f/max));
   else if(k.re)f=f>0?chega(f,0,dt*(gelo?160:430)):chega(f,g.fase==='vaga'&&g.vaga.perto?-36:g.off?-52:-82,dt*(f<-40&&g.vaga?.perto?320:130));
   else f=chega(f,0,dt*(g.off?230:gelo?60:150));
   l*=Math.exp(-dt*(g.height?0:gelo?1.5:g.off?9:12));
   if(mag<.05&&!k.acel&&!k.re&&Math.abs(f)<2){f=0;if(Math.abs(l)<3)l=0}
   g.vx=ca*f-sa*l;g.vy=sa*f+ca*l;g.speed=Math.abs(f);g.f=f;g.gelo=gelo;
   // Empurrãozinho dos dois primeiros níveis: só quando ela já dirige no rumo certo.
   if(g.level<3&&vira&&k.acel&&!g.off&&f>30&&g.fase==='corrida'){
     const {lane,k:i}=pertoDaFaixa(g),a=lane[Math.max(0,i-1)],b=lane[Math.min(PARTES,i+1)],t=Math.atan2(b[1]-a[1],b[0]-a[0]);
     if(Math.abs(volta(g.angle-t))<.75){
       const lado=-(g.x-lane[i][0])*Math.sin(t)+(g.y-lane[i][1])*Math.cos(t),p=clamp(-lado*1.1,-24,24)*dt;
       g.x-=p*Math.sin(t);g.y+=p*Math.cos(t);
     }
   }
   g.bank+=(clamp(giro/3.4*Math.min(1,Math.abs(f)/70)-l/160,-1,1)-g.bank)*(1-Math.exp(-dt*9));
   g.roda=(g.roda||0)+f*dt/7;
   const x=g.x,y=g.y;
   g.x+=g.vx*dt;g.y+=g.vy*dt;g.dt=dt;
   obstaculos(g,f);const parede=mureta(g);
   // Marcas, poeira e som da derrapagem.
   g.derrapa=!g.height&&(Math.abs(l)>44||k.acel&&k.re&&Math.abs(f)>40)?clamp(Math.abs(l)/110,.35,1):0;
   if(g.derrapa||g.off&&Math.abs(f)>20){
     g.risco=(g.risco||0)+Math.hypot(g.x-x,g.y-y);
     if(g.risco>7){
       g.risco=0;
       if(g.marcas.length>110)g.marcas.splice(0,20);
       for(const s of [-9,9])g.marcas.push([g.x-16*ca-s*sa,g.y-16*sa+s*ca,g.angle,g.t,g.off]);
       poeira(g,g.off?(['#d8edaa','#f7dfa4','#f5c886','#ffffff','#8294c4'][g.level-1]):gelo?'#eafcff':'#e8e6f0',g.off?6:5);
     }
   }
   if(k.re&&!k.acel&&f<-4){g.bipe-=dt;if(g.bipe<=0){g.bipe=.52;toca(g,'bipe')}}else g.bipe=0;
   // Dicas só quando ela precisa: presa num canto, esqueceu a alavanca ou o pedal.
   const andou=Math.hypot(g.x-x,g.y-y)/dt;
   g.preso=k.acel&&!k.re&&andou<16?Math.min(1.1,(g.preso||0)+dt):k.re?0:Math.max(0,(g.preso||0)-dt*2);
   g.reto=k.acel&&!vira&&(g.off||parede)?(g.reto||0)+dt:0;
   if(k.acel||k.re||!vira)g.quietoT=0;else g.quietoT+=dt;
   if(g.preso>.9)g.dica='re';
   else if(g.reto>.9)g.dica='vira';
   else if(g.quietoT>1.6&&g.aula>1)g.dica='anda';
   else if(g.dica==='re'&&(k.re||f>60)||g.dica==='vira'&&vira||g.dica==='anda'&&(k.acel||k.re))g.dica=null;
   // Primeira vez: primeiro a alavanca, depois o pedal.
   if(g.aula===0&&vira&&(g.aulaT+=dt)>.4||g.aula===0&&k.acel&&f>90)g.aula=1;
   if(g.aula===1&&k.acel&&f>70)g.aula=2;
 }
 function voar(g,dt){
   const k=g.cmd,mag=Math.hypot(k.x,k.y),vai=mag>.16,max=k.acel?[205,212,218,224,226][g.level-1]:[134,138,140,140,142][g.level-1];
   let tx=vai?k.x*max:0,ty=vai?k.y*max:0;
   g.vento=null;
   for(const o of g.props)if(o.type==='vento'&&dist(g.x,g.y,[o.x,o.y])<78){
     g.vento=o;
     // O vento só pesa enquanto ela voa. Soltar continua sendo parar.
     if(vai){tx-=Math.cos(o.a)*62;ty-=Math.sin(o.a)*62}
   }
   const e=1-Math.exp(-dt*(vai?3.6:2.8));
   g.vx+=(tx-g.vx)*e;g.vy+=(ty-g.vy)*e;
   if(!vai&&Math.hypot(g.vx,g.vy)<2)g.vx=g.vy=0;
   g.speed=Math.hypot(g.vx,g.vy);
   if(g.speed>6)g.angle=volta(g.angle+volta(Math.atan2(g.vy,g.vx)-g.angle)*(1-Math.exp(-dt*7)));
   g.bank+=(clamp(g.vx/170,-1,1)-g.bank)*(1-Math.exp(-dt*7));
   if(g.level<3&&vai&&g.speed>40){
     // Ajuda leve: centraliza no arco quando ela já vai na direção dele.
     const [a,b]=g.pts[g.n+1],d=dist(g.x,g.y,[a,b]);
     if(d<130&&d>8&&(g.vx*(a-g.x)+g.vy*(b-g.y))/(d*g.speed)>.72){
       const ux=g.vx/g.speed,uy=g.vy/g.speed,lado=-(a-g.x)*uy+(b-g.y)*ux,p=clamp(lado*1.2,-26,26)*dt;
       g.x-=p*uy;g.y+=p*ux;
     }
   }
   g.x+=g.vx*dt;g.y+=g.vy*dt;g.dt=dt;
   obstaculos(g,g.speed);mureta(g);
   if(k.acel&&!g.turbo)toca(g,'turbo');g.turbo=k.acel;
   if(k.acel&&g.speed>120&&(g.risco=(g.risco||0)+g.speed*dt)>16){g.risco=0;if(g.po.length<60)g.po.push({x:g.x-g.vx*.12,y:g.y-g.vy*.12,vx:-g.vx*.15,vy:-g.vy*.15,t:0,ate:.4,r:5,cor:'#ffffff'})}
   g.reto=k.acel&&!vai?(g.reto||0)+dt:0;
   if(g.reto>1.1)g.dica='vira';else if(g.dica==='vira'&&vai)g.dica=null;
   if(g.aula===0&&vai&&(g.aulaT+=dt)>.4)g.aula=1;
   if(g.aula===1&&(k.acel&&vai||g.n>0))g.aula=2;
 }
 function step(g,dt){
   if(g.won)return;
   dt=clamp(dt,0,.05);if(!dt)return;
   g.t+=dt;g.pulse=Math.max(0,g.pulse-dt);lift(g);
   for(const p of g.po){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=Math.exp(-dt*3);p.vy*=Math.exp(-dt*3)}
   if(g.po.length&&g.po[0].t>g.po[0].ate)g.po=g.po.filter(p=>p.t<p.ate);
   if(!g.car)g.rotor=(g.rotor+dt*(13+g.speed*.03+(g.cmd.acel?14:0)))%tau;
   if(g.fase==='festa'){
     comandar(g,repouso());g.vx*=Math.exp(-dt*6);g.vy*=Math.exp(-dt*6);g.speed*=Math.exp(-dt*6);
     if(g.t-g.fim>1.25){g.won=true;stop(g);g.base=null;return 'win'}
     return;
   }
   if(g.mission44)return update44(g,dt);
   if(g.car)dirigir(g,dt);else voar(g,dt);
   for(const s of g.estrelas)if(s.t===null&&s.j<=g.n&&dist(g.x,g.y,[s.x,s.y])<(g.car?33:36)){s.t=g.t;toca(g,'estrela',g.colhidas++)}
   if(g.fase==='vaga'){
     const v=g.vaga,dentro=dist(g.x,g.y,[v.x,v.y])<38;
     // Dentro da vaga a ré fica mansa: dá tempo de soltar, e chegar devagar já vale.
     if(dentro&&!v.perto)toca(g,'encaixe');
     v.perto=dentro;v.t=dentro&&g.speed<44?v.t+dt:0;
     if(v.t>.35){g.fase='festa';g.fim=g.vibra=g.t;g.pulse=.74;toca(g,'vaga');return 'ok'}
     return;
   }
   const {k}=pertoDaFaixa(g);g.progress=Math.max(g.progress,Math.min(.97,k/PARTES));
   if(dist(g.x,g.y,g.pts[g.n+1])<g.raio){
     g.n++;g.reached=g.vibra=g.t;g.pulse=.74;g.progress=0;g.aula=2;g.dica=null;
     const ultimo=g.n===g.pts.length-1;
     toca(g,g.car?'bandeira':'arco',g.n);
     if(!ultimo)return 'ok';
     if(!g.car){entregar(g);return 'fase'}
     if(g.vaga){g.fase='vaga';return 'ok'}
     g.fase='festa';g.fim=g.t;return 'ok';
   }
 }
 // O gesto que a mãozinha ensina, um por vez. {alvo} é um controle; uma lista é o desenho.
 function gesto(g){
   if(g.won||g.fase==='festa')return null;
   const m=g.mission44;
   if(m)switch(m.stage){
     case 'plug':return [cable44(m,m.correct),port44];
     case 'spin':{const n=26,v=Math.max(.3,(m.total-m.energy)/tau+.12);return Array.from({length:n+1},(_,i)=>{const a=-pi/2+v*tau*i/n;return [wheel44[0]+94*Math.cos(a),wheel44[1]+94*Math.sin(a)]})}
     case 'latch':return [[483,290],[483,120]];
     case 'prende':return [caixa52(m,m.correct),gancho52];
     case 'flight':{
       const d=m.targetX-m.wind-m.x;
       if(Math.abs(d)>34)return {alvo:'alavanca',x:Math.sign(d),y:0,ms:clamp((Math.abs(d)-14)/250*1000,140,2600)};
       return Math.abs(m.velocity)>60?null:{alvo:'re',ms:1750};
     }
     default:return null;
   }
   const r=rumo(g),lim=(v,a,b)=>clamp(v,a,b);
   if(!g.car)return {alvo:'alavanca',x:Math.cos(r.a),y:Math.sin(r.a),ms:lim(dist(g.x,g.y,[r.x,r.y])/134*1000,160,480)};
   if(g.dica==='re'||g.preso>.6)return {alvo:'re',ms:650};
   if(g.fase==='vaga'){
     const d=dist(g.x,g.y,[r.x,r.y]);
     if(d<30)return null;
     const e=volta(r.a-g.angle),tras=Math.abs(e)>pi/2,q=tras?volta(e+pi):e,a=tras?r.a+pi:r.a;
     if(Math.abs(q)>.3)return {alvo:'alavanca',x:Math.cos(a),y:Math.sin(a),ms:lim(Math.abs(q)/1.3*1000,140,900)};
     return {alvo:tras?'re':'acelera',ms:lim(d*8,200,900)};
   }
   const e=volta(r.a-g.angle);
   if(g.aula===0||Math.abs(e)>.24)return {alvo:'alavanca',x:Math.cos(r.a),y:Math.sin(r.a),ms:lim(Math.abs(e)/(1.3+Math.min(1,g.speed/75)*1.6)*1000,g.aula?90:450,900)};
   // Quanto mais reta a frente, mais tempo no pedal.
   const longe=rumo(g,150),reta=Math.abs(volta(longe.a-g.angle))<.2;
   return {alvo:'acelera',ms:reta?620:360};
 }
 function paint(c){
  function dot(x,y,r,col,h=r){c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,h,0,0,tau);c.fill()}
  function box(x,y,w,h,r,col){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
  function path(pts,col,w,close=false){
    c.beginPath();c.moveTo(...pts[0]);for(const v of pts.slice(1))c.lineTo(...v);
    if(close)c.closePath();
    if(w){c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';c.lineWidth=w;c.stroke()}
    else{c.fillStyle=col;c.fill()}
  }
  function text(t,x,y,s,col=ink){c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.font='900 '+s+'px system-ui,sans-serif';c.fillText(t,x,y)}
  function line(x,y,u,v,w,col){path([[x,y],[u,v]],col,w)}
  function star(x,y,r,col){path(Array.from({length:10},(_,j)=>[x+Math.sin(j*pi/5)*r*(j%2?.54:1),y-Math.cos(j*pi/5)*r*(j%2?.54:1)]),col)}
  return {dot,box,line,path,text,star};
 }
 function wash(c,y,h,a,b){
   const fill=c.createLinearGradient(0,y,0,h);
   fill.addColorStop(0,a);fill.addColorStop(1,b);return fill;
 }
 function gift(x,y,{box,line}){
   box(x-11,y-8,22,18,3,'#9d4733');box(x-10,y-8,20,15,2,'#ffb23a');
   box(x-12,y-11,24,6,2,'#ffdb74');line(x,y-10,x,y+6,4,red);
   for(const a of [-1,1])line(x,y-10,x+a*6,y-15,4,red);
 }
 function copter(c,g,tools){
   const {dot,line,path,box}=tools;
   // Eixos locais do drone. Projeção ortográfica inclinada com arfagem e
   // rolagem proporcionais à velocidade e à mudança de direção.
   const x=g.x,y=g.y-g.height+1.7*Math.sin(g.t*3.8),speed=Math.min(1,g.speed/210);
   const yaw=Math.sin(g.angle)*.23+.31,co=Math.cos(yaw),si=Math.sin(yaw);
   const roll=g.bank*.2+Math.cos(g.angle)*speed*.12,pitch=Math.sin(g.angle)*speed*.16;
   const project=(a,b,z)=>[co*a-si*b,(si*a+co*b)*.52-z+a*roll+b*pitch];
   c.save();c.translate(x,y);
   // A sombra corre no chão, sempre na mesma distância: mostra onde o drone está.
   if(!g.mission44){
     dot(3,g.height+48,34-.33*g.height,'#192d5130',11);dot(3,g.height+48,24-.3*g.height,'#192d5145',7);
     const swing=-9*Math.cos(g.angle)*speed,gy=27;
     line(...project(-9,0,-3),swing-7,gy,2,ink);line(...project(9,0,-3),swing+7,gy,2,ink);
     gift(swing,gy,tools);
   }
   const arm=(a,b)=>{
     const [u,v]=project(a,b,0),[l,m]=project(a*.26,b*.26,1);
     line(l,m,u,v,8,'#20354e');line(l,m-2,u,v-2,4,'#9ec5d6');
     box(u-6,v-7,12,12,3,'#20354e');box(u-6,v-8,12,8,3,'#ff7259');
     dot(u,v-7,6,'#ffd9ac',3);
     const phase=g.rotor*Math.sign(a*b);
     c.save();c.translate(u,v-11);c.rotate(roll);c.scale(1,.43);
     dot(0,0,18,'#fffa');
     c.lineWidth=2;c.strokeStyle='#32456c89';c.beginPath();c.arc(0,0,18,0,tau);c.stroke();
     c.rotate(phase);
     line(-15,0,15,0,6,'#233651');dot(-14,0,3,'#ff9b62');dot(14,0,3,'#ff9b62');
     c.restore();dot(u,v-12,3,iv,2);
   };
   for(const a of [-30,30])arm(a,-23);
   for(const a of [-13,13]){
     line(...project(a,2,-2),...project(a,3,-11),4,'#213951');
     line(...project(a,-4,-11),...project(a,9,-11),4,'#29405c');
   }
   const rim=[[-13,-15],[13,-15],[21,-6],[18,9],[11,16],[-11,16],[-19,10],[-21,-5]];
   const ring=(z,r)=>rim.map(([a,b])=>project(a*r,b*r,z));
   const lo=ring(-5,.91),mid=ring(2,1),top=ring(10,.76);
   const face=(row,base,i,col)=>path([row[i],row[(i+1)%8],base[(i+1)%8],base[i]],col);
   for(const [j,k] of [2,3,4,5,6].entries())face(mid,lo,k,['#263d54','#385b76','#497591','#3b5675','#263d54'][j]);
   for(const a of [-30,30])arm(a,23);
   path(mid,'#c3e2ed');
   for(const [j,k] of [2,3,4,5,6].entries())face(top,mid,k,['#91b3d2','#c9e4f1','#e5f3ff','#b6d5e5','#9fbfd8'][j]);
   path(top,'#fffcf0');
   path([project(-9,-4,11),project(9,-4,11),project(9,3,11),project(-9,3,11)],'#fb6555');
   const [u,v]=project(0,15,-1);
   box(u-10,v-7,20,16,6,'#273149');dot(u,v+1,6,'#6384ac');
   dot(u,v+1,5,'#213965');dot(u-1,v-1,2.4,'#78edf9');dot(u-2,v-2,1.2,iv);
   c.restore();
 }
 // O carro da pista e o do box compartilham a mesma malha.
 function racer44(yaw,giro=0){
   const a=Volume.mesh(yaw),ruby=0xff383e,navy=0x273451,white=0xfff9d6;
   a.box(0,0,2,46,20,4,navy,1);
   a.box(0,0,5,44,22,6,ruby,2.4);
   a.box(0,0,6,45,4,5.15,white,.6);
   a.box(22,0,3,3,22,2,navy,.5);
   a.box(-22,0,12,5,27,2.2,ruby,.8);
   a.box(-22,0,12,5.2,4,2.35,white,.5);
   const ring=(x,w,d,z)=>[[x-w,-d,z],[x+w,-d,z],[x+w,d,z],[x-w,d,z]];
   a.loft([ring(-2,13,9,10),ring(-4,7,7,16)],[navy,0x84daea,0x426789,0x3a526e]);
   a.box(-4,0,15.8,15,15,2,ruby,1);
   a.box(-4,0,16,15,4,1.9,white,.3);
   for(const side of [-1,1]){
     a.box(21.5,side*6,7,2,5,2.6,0xffee98,.4);
     a.box(-21,side*8,9,1.7,1.8,4,navy);
     a.box(-22,side*6,6,1.5,4,2.3,0xff852e,.4);
     a.box(4,side*10,10,3.5,5,2,ruby,.6);
     a.box(-1,side*11,4,14,1,2,white,.3);
     for(const x of [-14,14]){
       const axle=(r,i,j,t)=>a.rod([x,side*i,5.5],[x,side*j,5.5],r,t,14);
       axle(5.5,7,13,0x22283a);axle(3.75,13,13.4,0x98acc1);
       axle(2.86,13.4,13.7,navy);axle(1.65,13.7,14,0xffc856);
       // Uma marca no pneu deixa ver a roda girar.
       a.ball(x+4.4*Math.cos(giro),side*11.6,5.5+4.4*Math.sin(giro),1.5,2.1,1.5,0xdfe6f2);
     }
   }
   return a;
 }
 function cottage44(j,open){
   const a=Volume.mesh([.19,-.13,-.23][j]),roof=[0xe45559,0x1c9f9c,0x825dc3][j],cream=0xfff2c7;
   a.box(0,0,0,33,24,2.6,0xb68679,.8);
   a.box(0,0,2,31,22,18,[0xffcc85,0xf9ad97,0xffcfbb][j],.4);
   for(const s of [-1,1]){
     a.box(s*14.4,11,2,1.7,1.6,18,cream,.3);
     a.box(9*s,11.3,8,6.3,1.4,8,cream,.3);
     a.box(9*s,12,9,5,.5,6,open?0xffc543:0x5086a3);
     a.box(9*s,12.3,8,.5,.4,8,cream);
     a.box(9*s,12.3,12,5,.4,.5,cream);
     a.box(9*s,12,7,7,3,1,roof);
     for(let k=0;k<3;k++)a.ball(9*s-2+k*2,13,8,1.15,1.15,1.15,k===1?0xff5765:0x83a944);
   }
   a.arch(0,12,2,9,14,2,cream);a.arch(0,12.3,2,7.4,13,.5,open?0x56395b:roof);
   if(!open)a.ball(2,12.6,7,.65,.5,.7,0xffd263);
   a.box(0,14,0,10,4,2.6,cream,.5);
   const ring=(w,d,z)=>[[-w,-d,z],[w,-d,z],[w,d,z],[-w,d,z]];
   a.loft([ring(18,14,19),ring(18,14,20.5),ring(10,1,31)],roof);
   a.box(0,0,30.5,22,3,1.6,roof,.5);
   a.box(-10,-1,23,4,5,11,0xb77261,.6);a.box(-10,-1,33,5,6,2,cream,.4);
   for(const s of [-1,1])for(let k=0;k<3;k++){
     const x=s*(16+k*1.7),y=6-6*k;
     a.ball(x,y,4,3.6,4.6,4.8+k*3,[0x75b44c,0x409968,0x2a795e][k]);
   }
   return a;
 }
 function badge44(t,x,y,j,r){
   const {dot,path,star}=t;
   dot(x,y+2,r+3,ink);dot(x,y,r+2,iv);dot(x,y,r-1,sockets44[j]);
   if(j===0){
     const pts=Array.from({length:36},(_,i)=>{
       const a=tau*i/36;
       return [x+r*.68*Math.sin(a)**3,y-r*.042*(13*Math.cos(a)-5*Math.cos(a*2)-2*Math.cos(3*a)-Math.cos(4*a))];
     });path(pts,iv);
   }else if(j===1){star(x,y,r*.77,iv)}
   else path([[x,y-r*.73],[x+r*.63,y],[x,y+r*.73],[x-r*.63,y]],iv);
 }
 function arrow44(c,t,x,y,u,v){
   const d=Math.hypot(x-u,y-v);if(d<29)return;
   c.save();c.translate(u,v);c.rotate(Math.atan2(v-y,u-x));
   for(const w of [15,8]){
     const color=w===15?ink:gold;
     t.line(-d,0,0,0,w,color);t.path([[-15,-14],[0,0],[-15,14]],color,w);
   }c.restore();
 }
 function sparkle44(t,x,y,time){
   const p=clamp(time,0,1);
   for(let j=0;j<15;j++){
     const a=j*tau/15,r=29+111*p;
     t.star(x+r*Math.cos(a),y+r*Math.sin(a)-49*p,14*(1-p),j%2?iv:gold);
   }
 }
 function pit44(c,g,t){
   const m=g.mission44,{dot,path,line,box}=t,p=m.pointer;
   const pulse=1+Math.sin(g.t*5),done=m.stage==='charged',gate=done||m.stage==='latch';
   box(0,0,720,480,0,wash(c,0,400,'#514c85','#292e55'));
   box(0,61,720,128,0,wash(c,61,200,'#9ae2ee','#fff6ca'));
   for(let i=0;i<12;i++){
     const x=i*71;
     path([[x-120,188],[x,99+30*Math.sin(i*5)],[x+132,188]],i%2?'#7ac87d':'#5dbb93');
   }
   for(let k=0;k<36;k++)for(let j=0;j<2;j++)box(20*k,139+j*20,20,20,0,(k+j)%2?iv:ink);
   box(0,179,720,301,0,wash(c,180,480,'#827eab','#cfc2d0'));
   for(let k=-4;k<5;k++)line(360+100*k,180,360+204*k,490,2,'#63588950');
   for(const y of [217,272,350,448])line(0,y,720,y,2,'#63588950');
   for(const x of [0,372,700]){
     box(x,0,22,189,3,ink);box(x+2,34,13,145,2,'#787faa');
     box(x-8,4,37,66,3,'#33375c');
   }
   for(let i=0;i<6;i++)box(38+i*111,22,88,13,6,iv);
   const carX=206+(done?560*(g.t-m.at)**2:0),carY=215+(carX-206)*.17;
   dot(carX,225+(carX-206)*.17,188,'#35314f56',62);
   if(typeof Volume!=='undefined')Volume.put(c,Volume.get('pit44',()=>racer44(.3),10),carX,carY,7.2);
   else drawCar(c,{...g,x:carX,y:carY,angle:.3},t);
   if(!gate){
     box(392,34,285,415,33,ink);box(399,40,271,398,28,'#6d739f');
     box(410,50,249,376,23,wash(c,50,420,'#b7c9df','#7676a6'));
     box(632,91,13,37,6,ink);box(436,74,199,70,13,ink);
     const power=m.energy/m.total;
     for(let i=0;i<5;i++)box(445+i*36,83,34,52,5,power>i*.2?'#65f1ad':'#585979');
     path([[543,78],[519,114],[533,114],[527,140],[552,105],[538,105]],gold);
     const [a,b]=port44;
     if(!p||p.action!=='plug')dot(a,b,42+pulse*5,'#fff2b576');
     else if(dist(p.x,p.y,port44)<92)dot(a,b,53,p.plug===m.correct?'#7dfab7':'#ffa67b');
     badge44(t,a,b,m.correct,32);
     const cable=(j,x,y,plugged)=>{
       const [u,v]=cable44(m,j);
       for(const w of [22,13]){
         c.beginPath();c.moveTo(u,494);c.bezierCurveTo(u-27,v+15,x+55,y+107,x,y);
         c.lineWidth=w;c.strokeStyle=w===22?ink:sockets44[j];c.stroke();
       }
       if(!plugged)for(const d of [-13,13]){
         line(x+d,y-18,x+d,y-48,12,ink);line(x+d,y-18,x+d,y-48,6,iv);
       }
       box(x-22,y+4,44,40,8,ink);box(x-17,y+5,34,32,5,sockets44[j]);
       badge44(t,x,y,j,34);
     };
     if(m.stage==='plug'){
       // As grades distinguem o carregador da tomada onde o cabo entra.
       for(let j=0;j<6;j++){
         const y=181+j*18;
         box(453,y,160,10,5,'#dce3e7');box(453,y-2,160,10,5,'#53567a');
       }
       for(const x of [430,640])for(const y of [165,317]){
         dot(x,y,7,'#646785');line(x-2,y+3,x+2,y-3,2,iv);
       }
       for(let j=0;j<m.choices;j++)if(p?.plug!==j)cable(j,...cable44(m,j),false);
       const [x,y]=cable44(m,m.correct);
       if(p)cable(p.plug,p.x,p.y,false);
       else if(m.choices===1||g.t-m.miss<3||g.t-m.at>4){
         const sign=Math.sign(a-x);
         arrow44(c,t,x+sign*14,y-62,a-sign*17,b+52);
       }else{
         for(let i=0;i<m.choices;i++){
           const [u,v]=cable44(m,i);
           arrow44(c,t,u,v-65,u,v-96-pulse*4);
         }
       }
     }else{
       cable(m.correct,a,b,true);
       const [x,y]=wheel44;
       dot(x,y,124,ink);dot(x,y,117,'#555d8c');dot(x,y,99,'#35395d');
       c.beginPath();c.arc(x,y,107,-pi/2,tau*power-pi/2);
       c.lineWidth=14;c.strokeStyle='#58fab8';c.stroke();
       const turn=m.turn-.83;
       for(let j=0;j<3;j++){
         const r=turn+j*tau/3;
         line(x,y,x+93*Math.cos(r),y+93*Math.sin(r),19,'#9dadd0');
       }
       dot(x,y,34,ink);dot(x,y-4,28,gold);t.star(x,y-4,21,iv);
       const u=x+94*Math.cos(turn),v=y+94*Math.sin(turn);
       dot(u,v,33,ink);dot(u,v-4,28,power===1?'#76fbbb':red);dot(u-8,v-14,9,'#fff8');
       if(!p){
         const r=g.t*2,a=x+71*Math.cos(r),b=y+71*Math.sin(r);
         arrow44(c,t,a,b,x+71*Math.cos(r+.75),y+71*Math.sin(r+.75));
       }
     }
   }else{
     const rotation=done?1.37:clamp(p?(p.oy-p.y)/119:0,0,1)*1.37;
     dot(640,403,66,'#35314f66',22);box(595,222,92,177,15,ink);
     box(602,228,78,163,11,gold);box(617,314,48,59,12,ink);dot(641,343,17,done?'#6dfbb2':red);
     c.save();c.translate(641,272);c.rotate(rotation);
     box(-345,-24,353,48,11,ink);box(-339,-19,346,38,8,iv);
     for(let i=0;i<6;i++){
       const x=-334+i*54;path([[x,-19],[x+29,-19],[x+44,19],[x+15,19]],red);
     }
     dot(0,0,31,ink);dot(0,0,22,gold);dot(0,0,10,ink);c.restore();
     if(!done&&!p){arrow44(c,t,483,221,483,102-pulse*7);}
     if(done)sparkle44(t,421,175,g.t-m.at);
   }
 }
 function landing44(c,g,t){
   const m=g.mission44,{dot,path,line,box,star}=t,night=g.level===5,fall=g.level===3,snow=g.level===4;
   const target=m.targetX,x=m.x+m.wind,y=155+m.rope,landed=m.stage==='landed',winch=m.stage==='flight'&&m.rope>0&&Math.abs(x-target)<70;
   const pulse=1+Math.sin(g.t*5);
   box(0,0,720,480,0,wash(c,0,270,night?'#373566':fall?'#f99476':snow?'#78a4d9':'#7ccbec',night?'#c887c7':'#fff5d5'));
   if(night){
     for(let k=0;k<39;k++)star(k*113%714+3,12+39*k%155,2+((k+1)%3),iv);
     dot(344,38,24,'#fff3');dot(344,38,18,iv);dot(350,33,16,'#5c4a82');
   }else{
     dot(348,35,32,'#fff4');dot(348,35,24,'#fff4b2');
     for(let k=0;k<5;k++){
       const u=(937+174*k+g.t*5)%928-112,v=58+(k%3)*25;
       dot(u,v,70,'#fffd',13);dot(u-19,v-8,27,'#fffd',19);dot(u+16,v-4,29,'#fffd',17);
     }
   }
   for(let k=-1;k<7;k++){
     const u=k*126,v=113+32*Math.sin(k*4431);
     path([[u-174,280],[u,v],[u+151,280]],night?'#66568d':'#6bb9ab');
     path([[u,v],[u+151,280],[u+57,280]],night?'#55497d':'#529e97');
     path([[u-43,v+37],[u,v],[u+36,v+39],[u+7,v+26],[u-3,v+39],[u-16,v+27]],night?'#cebbeb':'#f8ffeb');
   }
   for(let k=0;k<35;k++){
     const u=k*22,v=238+16*Math.sin(k*274);
     line(u,v,u,260,8,ink);
     path([[u-26,v+7],[u,v-60],[u+26,v+7]],night?'#364b6d':fall?'#b75e43':snow?'#528b9c':'#317f75');
     path([[u-26,v+7],[u,v-60],[u+5,v]],night?'#436582':fall?'#dc8145':snow?'#a4e1e6':'#44a071');
   }
   box(0,250,720,230,0,wash(c,250,480,night?'#558b8b':snow?'#fff':fall?'#f3c570':'#abe47e',night?'#294a69':snow?'#94ccdf':fall?'#cf764b':'#54af76'));
   for(let k=0;k<156;k++){
     const u=77*k%720,v=263+Math.floor((k*k*1.43)%231);
     path([[u-6,v-6],[u,v-2],[u+5,v-10],[u+4,v]],night?'#325e6c':fall?'#a64e5366':snow?'#63b1c755':'#478f6188');
     if(k%5===1)dot(u,v-6,2+k%3,k%2&&!snow?gold:iv);
   }
   if(g.level<3){
     // A cerca e o pomar deixam livre a vertical do ponto de entrega.
     for(const y of [268,281])line(0,y,720,y,6,'#fff2cd');
     for(let k=0;k<26;k++){
       const u=k*29;
       box(u-4,257,9,37,2,'#d8a277');box(u-4,257,6,37,2,'#fff9de');
     }
     for(const side of [-1,1]){
       const u=360+side*(g.level===1?237:306);
       dot(u,318,65,'#27565e49',15);
       if(typeof Volume!=='undefined'){
         const tree=Volume.get('orchard44',()=>{
           const a=Volume.mesh(.1);
           a.post(0,0,0,1.65,15,0x965440);
           for(const d of [-1,1])a.rod([0,0,6],[6*d,0,14],1,0x8d5748);
           a.ball(0,0,21,9,8,9,0x80bb56);
           a.ball(-6,0,15,6,7,7,0x5aa657);a.ball(6,0,14,6,6,6,0x469261);
           for(const [x,y,z] of [[-7,6,17],[1,8,19],[9,5,15],[3,6,26],[-4,5,26]])
             a.ball(x,y,z,1.42,1.42,1.51,0xff6942);
           a.ball(-5,1,2,4,4,3.8,0x439061);a.ball(4,0,2,4,3.8,3.5,0x8cc859);
           return a;
         },6);
         Volume.put(c,tree,u,316,4.6);
       }
     }
   }
   if(snow||fall)for(let i=0;i<25;i++){
     const x=(i*109+g.t*16)%730-5,y=(i*71+g.t*39)%480;
     if(snow)dot(x,y,1.6+i%3,'#fffe');
     else path([[x-6,y],[x,y-4],[x+5,y+4],[x,y+5]],i%2?'#e47e45':'#ffd560');
   }
   for(let j=0;j<m.lots;j++){
     const nega=m.erro==='casa'&&m.errada===j&&g.t-m.miss<.6?6*Math.sin(g.t*45):0,u=lot44(m,j)+nega,open=m.opened.includes(j);
     path([[u-24,315],[u+24,315],[u+48,480],[u-48,480]],night?'#7c819c':'#dac798');
     for(let k=0;k<4;k++)box(u-26-k*3,339+k*37,52+k*6,24,9,night?'#ad9eae':'#f6e1b0');
     for(let k=0;k<3;k++){
       const a=(g.t*.65+k/3)%1;
       dot(u-41+(night?m.wind*.44:10)*a,197-a*55,7+a*9,'rgba(255,255,255,'+(.62*(1-a))+')');
     }
     dot(u,320,94,'#2435514f',28);
     if(typeof Volume!=='undefined'){
       const im=Volume.get('cottage44:'+j+':'+open,()=>cottage44(j,open),6);
       Volume.put(c,im,u,309,4.35);
     }else box(u-78,224,156,90,8,iv);
     if(j===m.house&&!open&&(winch||m.lots===1||g.t-m.miss<2.6||g.t-m.at>6))
       dot(u,396,77+4*pulse,'#ffe57498',54+pulse*3);
     dot(u,403,71,ink,46);dot(u,396,71,iv,46);dot(u,396,64,open?'#65d6aa':sockets44[sign44(m,j)],39);
     if(open){
       path([[u-19,394],[u-5,407],[u+20,383]],iv,11);
     }else badge44(t,u,396,sign44(m,j),31);
   }
   const dw=m.wind,windSpeed=dw?Math.sign(dw):0;
   if(dw){
     for(let k=0;k<5;k++){
       const u=windSpeed*(g.t*117+k*157)%824+(dw<0?775:-55),v=18+29*k;
       line(u,v,u+windSpeed*29,v,3,'#fff9');
       line(u+windSpeed*29,v,u+windSpeed*23,v-5,3,'#fff9');
     }
   }
   if(!landed){
     dot(x,396,43,winch?'#25284030':'#25284066',18);
     if(!winch){
       for(let k=4;k<20;k++)dot(x,152+k*12,3,'#fffe');
     }
     const a=m.x,b=78;
     for(const d of [-1,1]){
       line(a+d*12,b,x+d*17,y-25,5,ink);line(a+d*12,b,x+d*17,y-25,1.5,iv);
     }
   }
   c.save();c.translate(m.x,72);c.scale(1.44,1.44);c.translate(-360,-100);
   copter(c,{...g,x:360,y:100,height:0,pulse:1,speed:m.velocity,bank:m.velocity/560,angle:0},t);c.restore();
   box(x-33,y-24,66,57,6,ink);box(x-30,y-22,60,51,4,'#ff9b44');
   box(x-35,y-28,70,18,5,ink);box(x-32,y-25,64,12,3,gold);
   for(const d of [-1,1]){
     line(x,y-27,x+d*16,y-34,12,ink);line(x,y-27,x+d*16,y-34,7,red);
   }
   badge44(t,x,y+4,m.icon,23);
   if(landed)sparkle44(t,x,y-28,g.t-m.at);
   if(m.stage==='flight'&&!m.rope){
     // A seta aponta o rumo no nível 1 ou quando ela fica parada procurando.
     const d=Math.sign(target-x),len=Math.abs(target-x);
     if(len>70&&(g.level===1||g.t-Math.max(m.at,m.quieto||0)>4))arrow44(c,t,x+d*58,y,x+d*(58+Math.min(96,len-50)+7*pulse),y);
     if(len<=(g.level>3?54:66))arrow44(c,t,x,y+66,x,y+112+pulse*9);
   }
 }
 // Antes de decolar: o presente certo vai até o gancho do drone.
 function prende52(c,g,t){
   const m=g.mission44,{dot,path,line,box,text}=t,p=m.pointer,night=g.level===5,snow=g.level===4,fall=g.level===3,foi=m.stage==='preso',u=foi?g.t-m.at:0;
   box(0,0,W,H,0,wash(c,0,330,night?'#373566':fall?'#f99476':'#7ccbec',night?'#c887c7':'#fff5d5'));
   for(let i=0;i<5;i++)dot((i*190+g.t*7)%900-90,44+(i%3)*30,62,night?'#ffffff22':'#ffffffcc',12);
   for(let i=-1;i<7;i++)path([[i*126-150,322],[i*126,190+28*Math.sin(i*4431)],[i*126+150,322]],night?'#55497d':'#6bb9ab');
   box(0,300,W,180,0,wash(c,300,480,night?'#558b8b':snow?'#fff':fall?'#f3c570':'#abe47e',night?'#294a69':snow?'#94ccdf':fall?'#cf764b':'#54af76'));
   // Bancada dos presentes e, em cima, o drone esperando.
   box(70,424,580,22,10,'#8a5138');box(70,416,580,20,10,'#d68a56');for(const x of [104,596])box(x,440,20,40,4,'#8a5138');
   const dy=150+4*Math.sin(g.t*3)-(u>.35?(u-.35)**2*520:0),[ax,ay]=gancho52;
   if(!foi){const q=1+.08*Math.sin(g.t*5);dot(ax,ay+6,46*q,'#fff6c866');c.lineWidth=4;c.strokeStyle='#fff';c.setLineDash([9,8]);c.beginPath();c.arc(ax,ay+6,44,0,tau);c.stroke();c.setLineDash([])}
   const pacote=(x,y,j,z=1)=>{
     c.save();c.translate(x,y);c.scale(z,z);
     box(-37,-24,74,62,7,ink);box(-33,-21,66,55,5,'#ff9b44');box(-39,-30,78,19,5,ink);box(-36,-27,72,13,3,gold);
     for(const d of [-1,1]){line(0,-29,d*17,-37,12,ink);line(0,-29,d*17,-37,7,red)}
     badge44(t,0,7,j,24);c.restore();
   };
   if(foi)pacote(ax,ay+(dy-150)+4,m.icon,.92);
   c.save();c.translate(ax,dy);c.scale(1.9,1.9);c.translate(-360,-100);
   copter(c,{...g,x:360,y:100,height:0,speed:0,bank:0,angle:0},t);c.restore();
   if(!foi){for(const d of [-1,1])line(ax+d*13,dy+22,ax+d*13,ay-14,5,ink)}
   if(m.choices>1){
     // O pedido fica à vista: o desenho da casa que espera o presente.
     box(540,62,146,132,24,'#4b2b5240');box(540,56,146,132,24,iv);path([[613,212],[592,186],[634,186]],iv);
     path([[568,104],[613,70],[658,104]],[ '#e45559','#1c9f9c','#825dc3'][m.icon]);box(579,102,68,64,6,'#ffd9a8');badge44(t,613,134,m.icon,23);
   }
   for(let i=0;i<m.choices;i++){
     if(foi&&i===m.correct||p?.plug===i)continue;
     const [x,y]=caixa52(m,i),erro=g.t-m.miss<.5?5*Math.sin(g.t*45):0;
     pacote(x+erro,y-6,m.icones[i]);
   }
   if(p)pacote(p.x,p.y,m.icones[p.plug],1.1);
   else if(!foi&&(m.choices===1||g.t-m.at>5||g.t-m.miss<3)){const [x,y]=caixa52(m,m.correct);arrow44(c,t,x+(ax-x)*.2,y-54,ax+(x-ax)*.12,ay+68)}
   if(foi)sparkle44(t,ax,ay,u);
 }
 // ---------------------------------------------------------------- desenho
 const sorteio=n=>{let s=n*7919+17;return ()=>(s=(s*16807)%2147483647)/2147483647};
 const longeDaPista=(g,x,y)=>Math.min(...g.track.map(p=>dist(x,y,p)));
 function arvore(c,g,t,x,y,r){
   const {dot,box}=t,night=g.level===5,cold=g.level===4,fall=g.level===3,shade=night?'#0b173f66':'#07435e2b';
   const leaf=['#399d6e','#57b672','#ce6e41','#418fa0','#385887'][g.level-1];
   c.save();c.translate(x,y);c.scale(r/23,r/23);
   dot(8,12,26,shade,g.car?20:12);
   if(!g.car)box(-4,-12,8,24,2,'#875446');
   dot(0,g.car?0:-17,22,night?'#1c3459':fall?'#bf6237':cold?'#4d93ae':'#2f8666',21);
   dot(-3,g.car?-4:-22,18,leaf,18);
   dot(-6,g.car?-8:-26,13,night?'#5187ac':cold?iv:fall?'#ffac44':'#95db77',13);
   dot(-12,g.car?-11:-29,5,'#ffffff49',4);c.restore();
 }
 function palmeira(c,t,x,y,r){
   const {dot,path}=t;
   c.save();c.translate(x,y);c.scale(r/24,r/24);dot(8,12,27,'#8a5a2f38',20);
   for(let i=0;i<7;i++){
     c.save();c.rotate(i*tau/7+.3);
     c.fillStyle=i%2?'#3fae72':'#5cc98a';c.beginPath();c.moveTo(0,-5);c.quadraticCurveTo(20,-13,31,3);c.quadraticCurveTo(17,4,0,5);c.fill();
     path([[3,0],[25,0]],'#2a8a5c88',1.5);c.restore();
   }
   dot(-3,-2,4,'#a5673f');dot(4,2,4,'#8d5233');c.restore();
 }
 // Um enfeite grande por estação ajuda a reconhecer o nível sem ler.
 function enfeite(c,g,t,x,y){
   const {dot,box,line,path,star}=t,k=g.level;
   c.save();c.translate(x,y);
   if(k===1){
     c.scale(1.5,1.5);dot(2,24,33,'#164e5542',8);
     for(const s of [-1,1]){dot(19*s,-4,11,'#c67735');dot(19*s,-5,11,'#fff2af');dot(19*s,-5,6,'#8fd584')}
     box(-5,5,10,13,2,'#db7a29');box(-15,15,30,8,3,ink);box(-10,14,20,6,2,gold);
     box(-18,-17,36,30,14,'#c96623');box(-18,-18,36,28,14,gold);box(-20,-20,40,6,3,'#ffef99');star(0,-4,9,iv);
   }else if(k===2){
     dot(0,4,104,'#71dacf',44);dot(0,4,94,'#54c9ce',37);dot(-30,-8,30,'#fff3',8);
     for(let j=0;j<4;j++)line(-60+j%2*66,-14+j*11,-30+j%2*66,-14+j*11,3,'#fff9');
     path([[-27,4],[27,4],[14,16],[-14,16]],'#c56043');line(-3,-32,-3,4,3,ink);
     path([[0,-33],[0,0],[23,0]],iv);path([[-6,-23],[-6,0],[-22,0]],red);
   }else if(k===3){
     for(let i=-1;i<=1;i++){
       const y=i?10:0;dot(i*30+3,y+13,20,'#7a3f1f40',7);dot(i*30,y,17,'#bc4a26',14);
       for(let q=-1;q<=1;q++)dot(i*30+q*8,y-1,7,q?'#ed772c':'#ff9d28',13);line(i*30,y-13,i*30+3,y-21,5,'#5f8a3a');
     }
   }else if(k===4){
     c.scale(1.25,1.25);dot(2,20,28,'#5baab266',9);dot(0,4,19,'#d6ecf7');dot(-1,2,18,iv);dot(0,-19,14,'#d6ecf7');dot(-1,-20,13,iv);
     line(-14,-7,14,-7,7,red);line(9,-6,13,7,6,red);
     for(const q of [-1,1])dot(q*5,-22,2.4,ink);path([[0,-18],[0,-14],[12,-16]],'#f9973a');
     box(-11,-44,22,14,3,ink);box(-17,-33,34,5,2,ink);box(-11,-36,22,4,1,red);
   }else{
     for(let i=-1;i<=1;i++){dot(i*36,i?6:-6,20,'#fff2');star(i*36,i?6:-6,15,i?iv:gold)}
   }
   c.restore();
 }
 // Lugar livre longe da pista para a torcida e o enfeite, achado uma vez por partida.
 function cantos(g){
   if(g.cantos)return g.cantos;
   const livres=[];
   for(let y=66;y<=420;y+=12)for(let x=70;x<=650;x+=12){const d=longeDaPista(g,x,y)-g.meia;if(d>24)livres.push([x,y,Math.min(d,92)])}
   const nota=(l,f)=>l.reduce((m,p)=>f(p)>f(m)?p:m,l[0]);
   const meio=nota(livres,([x,y,d])=>d*1.6-dist(x,y,[360,240])*.16)||[360,240,40];
   const outros=livres.filter(p=>dist(p[0],p[1],meio)>(g.level<3?132:112)&&p[2]>24);
   const torcida=outros.length?nota(outros,([x,y,d])=>Math.min(d,70)*2.4-dist(x,y,[360,300])*.08):[meio[0]+100,meio[1]+12,34];
   return g.cantos={meio,torcida};
 }
 function terrain(c,g){
   const t=paint(c),{dot,line,box,path}=t,night=g.level===5,cold=g.level===4,fall=g.level===3,beach=g.level===2,r=sorteio(g.level*13+(g.car?1:5));
   const [grass,grass2,day,day2]=[
     ['#7fcf8c','#b5e48c','#6dc6f7','#e2f6ed'],['#ffe3a4','#ffd58a','#70c9ea','#ffe4ab'],
     ['#f0b566','#ffd98f','#ff956f','#ffe2ac'],['#cfe9f7','#eef8ff','#75aade','#daf7ff'],['#2a3568','#3d5085','#37346e','#c386b0']
   ][g.level-1];
   const shade=night?'#0b173f66':'#07435e26';
   if(!g.car)return ceu(c,g,t,r,{grass:['#62c191','#f3d18a','#efaa5d','#c3e0ef','#28356a'][g.level-1],grass2:['#caea92','#ffedbd','#ffe7a6','#f4fbff','#48608f'][g.level-1],day,day2,shade});
   c.fillStyle=wash(c,0,480,grass,grass2);c.fillRect(0,0,W,H);
   // Faixas de grama cortada, ondas de areia ou de neve.
   for(let i=-2;i<14;i++)path([[i*72,0],[i*72+36,0],[i*72-60,480],[i*72-96,480]],night?'#ffffff08':cold?'#ffffff40':'#ffffff1f');
   for(let i=0;i<120;i++){
     const x=r()*W,y=r()*H,d=longeDaPista(g,x,y);if(d<g.meia+14)continue;
     if(night){dot(x,y,1.6,i%3?'#9ddfff88':'#ffe59a99')}
     else if(cold)dot(x,y,3+i%4,'#ffffffb0',2+i%2);
     else if(beach)i%6?dot(x,y,1.6,'#e8b56a'):(dot(x,y,4,'#ff9f8f',3),dot(x-1,y-1,2,'#ffd6c9'));
     else if(fall){c.save();c.translate(x,y);c.rotate(i);path([[-6,0],[0,-4],[6,0],[0,4]],['#e0672e','#ffb43b','#c94f34'][i%3]);c.restore()}
     else if(i%3)path([[x-4,y],[x-2,y-6],[x,y],[x+2,y-7],[x+4,y]],'#4fae6c66');
     else{for(let q=0;q<5;q++)dot(x+3*Math.cos(q*tau/5),y+3*Math.sin(q*tau/5),2,['#fff6fb','#ffb3cf','#fff0a0'][i%3+(i%2)]||'#fff');dot(x,y,1.8,gold)}
   }
   const {meio,torcida}=cantos(g);
   enfeite(c,g,t,meio[0],meio[1]);
   // Árvores só onde sobra espaço, longe da pista, do enfeite e da torcida.
   const plantas=[];
   for(let i=0;i<420&&plantas.length<18;i++){
     const x=16+r()*688,y=22+r()*444,s=15+r()*11;
     if(longeDaPista(g,x,y)<g.meia+s+12||dist(x,y,meio)<(beach?130:70)||dist(x,y,torcida)<74||plantas.some(p=>dist(x,y,p)<p[2]+s+4))continue;
     plantas.push([x,y,s]);
   }
   function track(w,col,dy=0,dash){
     c.beginPath();c.moveTo(g.track[0][0],g.track[0][1]+dy);
     for(const [x,y] of g.track)c.lineTo(x,y+dy);
     c.closePath();c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.lineCap='butt';c.setLineDash(dash||[]);c.stroke();c.setLineDash([]);
   }
   const road=g.meia*2;
   track(road+14,shade,7);
   // Zebrinha vermelha e branca: a borda é visível e mais larga que o traço antigo.
   track(road+10,night?'#c9f4ff':iv);track(road+10,night?'#5d7be0':'#f0606a',0,[13,13]);
   track(road-2,night?'#3f4a78':cold?'#7b8aa3':'#626e89');track(road-10,night?'#4b578a':cold?'#8c9ab2':'#727f96');
   track(2.5,'#fffbe47a',0,[12,16]);
   for(const o of g.props)if(o.type==='gelo'){
     c.save();c.translate(o.x,o.y);c.rotate(o.a);
     dot(0,0,50,'#bfeafd',g.meia-9);dot(-4,-4,42,'#e2f7ff',g.meia-17);line(-26,-8,-6,-14,4,'#fff');line(2,8,24,2,4,'#fff');line(-14,6,-6,3,3,'#ffffffb0');c.restore();
   }
   {
     const [x,y]=g.pts[0],[a,b]=g.track[2];
     c.save();c.translate(x,y);c.rotate(Math.atan2(b-y,a-x));const h=(road-10)/10;
     for(let i=-1;i<=0;i++)for(let j=0;j<10;j++)box(i*h,-road/2+5+j*h,h+.4,h+.4,0,(i+j)%2?'#33405e':iv);
     c.restore();
   }
   if(g.vaga){
     const v=g.vaga;c.save();c.translate(v.x,v.y);c.rotate(v.a);
     box(-44,-29,88,58,9,'#2f6fd2');c.lineWidth=5;c.strokeStyle=iv;c.setLineDash([12,8]);c.strokeRect(-41,-26,82,52);c.setLineDash([]);
     c.rotate(-v.a);c.restore();t.text('P',v.x,v.y+2,34,iv);
   }
   for(const [x,y,s] of plantas)beach?palmeira(c,t,x,y,s*1.15):arvore(c,g,t,x,y,s);
   if(night)for(let i=0;i<g.track.length;i+=Math.round(150/g.passo)){
     const [x,y]=g.track[i];dot(x,y,4,'#fff3b0');dot(x,y,9,'#fff3b02e');
   }
   mureiro(c,g,t);
 }
 // Mureta de pneus coloridos na borda: mostra até onde dá para ir.
 function mureiro(c,g,{dot,box}){
   const cor=g.level===5?['#6f86e6','#cfd9ff']:g.level===4?['#5fb4d6','#ffffff']:[red,iv];
   const peca=(x,y,w,h,i)=>{box(x,y+4,w,h,6,'#07304a30');box(x,y,w,h,6,cor[i%2]);box(x+2,y+2,w-4,3,2,'#ffffff70')};
   for(let i=0;i<20;i++){peca(i*36+1,5,34,12,i);peca(i*36+1,463,34,12,i+1)}
   for(let i=0;i<12;i++){peca(6,22+i*36.7,12,34,i+1);peca(702,22+i*36.7,12,34,i)}
 }
 function ceu(c,g,t,r,{grass,grass2,day,day2,shade}){
   const {dot,line,box,path}=t,night=g.level===5,cold=g.level===4,fall=g.level===3;
   c.fillStyle=wash(c,0,150,day,day2);c.fillRect(0,0,W,H);
   dot(night?606:92,40,45,'#fff9d526');dot(night?606:92,40,25,night?iv:'#ffe996');if(night)dot(618,32,24,'#574578');
   if(night)for(let i=0;i<34;i++)dot(r()*W,r()*78,1+i%3*.6,'#fff9d5cc');
   else for(const x of [210,488]){dot(x,34,45,'#fffcf7b0',7);dot(x-6,28,20,'#fffcf7b0',12)}
   const ridge=night?['#755c93','#4c497d','#313c69']:cold?['#b7d7ee','#84b1d6','#5f9ac0']:fall?['#efa787','#c18175','#8b6579']:['#a6dbce','#68b6b6','#4f98a4'];
   for(const [i,col] of ridge.entries())for(let j=0;j<6;j++){
     const x=j*177+((i*43)%120)-90,y=30+22*i+(j%3)*10;
     path([[x-131,150],[x,y],[x+128,150]],col);path([[x-131,150],[x,y],[x-10,150]],'#ffffff2b');
     if(cold)path([[x-22,y+20],[x,y],[x+22,y+20],[x+4,y+11],[x,y+16],[x-9,y+12]],iv);
   }
   // O campo é visto de cima e inclinado: a sombra do drone corre por ele.
   c.fillStyle=wash(c,112,480,grass,grass2);c.beginPath();c.moveTo(0,130);c.quadraticCurveTo(352,96,720,130);c.lineTo(720,480);c.lineTo(0,480);c.fill();
   for(const [x,y,w,h,k] of [[150,190,150,34,0],[470,176,170,30,1],[600,268,150,44,0],[250,300,190,52,1],[520,400,220,58,0],[90,420,170,52,1]])dot(x,y,w,['#ffffff17',night?'#0b173f22':g.level===2?'#d79a4622':'#2d8f5a1c'][k],h);
   // Riacho que nasce atrás do morro e atravessa o campo.
   c.save();c.beginPath();c.moveTo(0,130);c.quadraticCurveTo(352,96,720,130);c.lineTo(720,480);c.lineTo(0,480);c.clip();
   for(const [w,k] of [[g.level===2?92:36,night?'#1f3f7a':cold?'#a9d8ee':'#3fa9c6'],[g.level===2?78:27,night?'#3263a8':cold?'#d9f3ff':'#74d3e6']]){c.beginPath();c.moveTo(430,96);c.bezierCurveTo(330,190,520,250,390,330);c.bezierCurveTo(330,380,330,430,300,490);c.strokeStyle=k;c.lineWidth=w;c.lineCap='butt';c.stroke()}
   c.restore();
   for(let i=0;i<110;i++){
     const x=r()*W,y=142+r()*330;
     if(night)dot(x,y,1.5,'#ffe59a80');else if(cold)dot(x,y,3,'#ffffffc0',2);
     else if(fall&&i%2)path([[x-5,y],[x,y-3],[x+5,y],[x,y+3]],i%3?'#e0672e':'#ffb43b');
     else if(i%4)path([[x-4,y],[x-2,y-6],[x,y],[x+2,y-7],[x+4,y]],g.level===2?'#c98f3c66':'#2f8f6655');else{dot(x,y,3,'#fff');dot(x,y,1.5,gold)}
   }
   const plantas=[];
   for(let i=0;i<400&&plantas.length<15;i++){
     const x=20+r()*680,y=160+r()*300,s=13+y/26;
     // Nem na sombra do caminho nem no riacho.
     if(g.track.some(p=>dist(x,y,[p[0],p[1]+48])<34)||Math.abs(x-400)<(g.level===2?120:74)||dist(x,y,[g.pts[0][0],g.pts[0][1]+52])<66||plantas.some(p=>dist(x,y,p)<p[2]+s+14))continue;
     plantas.push([x,y,s]);
   }
   plantas.sort((a,b)=>a[1]-b[1]);for(const [a,b,s] of plantas)g.level===2?palmeira(c,t,a,b,s*1.25):arvore(c,g,t,a,b,s);
   const [x,y]=g.pts[0];
   dot(x,y+50,41,shade,17);dot(x,y+46,38,iv,15);dot(x,y+46,32,'#27798b',12);
   for(const d of [-8,8])line(x+d,y+40,x+d,y+52,4,iv);line(x-8,y+46,x+8,y+46,3,iv);
 }
 function estrelinhas(c,g,{star,dot}){
   const u=g.t*4;
   for(const [i,s] of g.estrelas.entries()){
     if(s.t!==null){const v=(g.t-s.t)/.4;if(v<1){star(s.x,s.y-26*v,12*(1-v)+3,iv);}continue}
     if(s.j!==g.n||g.fase!=='corrida'&&g.fase!=='preparo')continue;
     const p=1+.13*Math.sin(u-i*.7);
     dot(s.x,s.y+3,9,'#26345033',7);star(s.x,s.y,12*p,'#c97a12');star(s.x,s.y,9.4*p,'#ffd84f');
   }
 }
 function props(c,g,{line,box,path,dot}){
   for(const o of g.props){
     const age=clamp(1-(g.t-o.t)/.6,0,1);
     if(o.type==='gelo')continue;
     c.save();c.translate(o.x,o.y);
     if(o.type==='lift'){
       if(g.car){
         c.rotate(o.a);const h=g.meia-13;
         path([[-21,-h],[32,-h-6],[32,h+6],[-21,h]],'#25264860');
         box(14,-h-5,9,2*h+10,3,'#a34937');box(18,-h-2,3,2*h+4,1,'#ef8060');
         path([[-21,-h+1],[16,-h-5],[16,h+5],[-21,h-1]],iv);
         const orange=c.createLinearGradient(-21,0,16,0);orange.addColorStop(0,'#eb6242');orange.addColorStop(1,'#ffbd53');
         path([[-21,-h+5],[13,-h],[13,h],[-21,h-5]],orange);
         for(const y of [-14,14])path([[-9,y-9],[3,y],[-9,y+9]],iv,5);
         if(age>0){c.globalAlpha=age;line(16,-h,16,h,6,iv)}
       }else{
         dot(0,48,30,'#2e547633',10);
         for(let k=0;k<3;k++){const v=(g.t*.8+k/3)%1;c.globalAlpha=.75*Math.sin(v*pi);dot(0,42-64*v,26-7*v,'#c9fbff66',9);c.lineWidth=3;c.strokeStyle='#eaffff';c.beginPath();c.ellipse(0,42-64*v,26-7*v,9,0,0,tau);c.stroke()}
         c.globalAlpha=1;const rise=2*Math.sin(4*g.t)-13*age;
         path([[-13,2+rise],[0,-11+rise],[13,2+rise]],'#1b7892',10);path([[-13,1+rise],[0,-12+rise],[13,1+rise]],iv,5);
       }
     }else if(o.type==='vento'){
       // Riscos que correm contra quem voa: dá para ver de onde vem o vento.
       c.rotate(o.a+pi);
       for(let k=0;k<7;k++){
         const v=(g.t*.9+k*.29)%1,y=-54+k*18,x=-70+140*v,w=Math.sqrt(Math.max(0,1-(y/72)**2));
         c.globalAlpha=.85*Math.sin(v*pi)*w;line(x-22,y,x+10,y,4,'#ffffff');path([[x+3,y-6],[x+11,y],[x+3,y+6]],'#ffffff',4);
       }
       c.globalAlpha=1;
     }else if(o.type==='cone'){
       const some=o.solto?clamp(1-(g.t-o.t-1.4)/.6,0,1):1;
       if(some>0){
         const pulo=o.solto?26*Math.max(0,Math.sin(Math.min(1,(g.t-o.t)/.5)*pi)):0;c.globalAlpha=some;
         dot(3,6,14,'#38245340',7);c.translate(0,-pulo);c.rotate(o.giro);
         box(-12,3,24,8,3,'#c5532a');path([[-9,5],[-3,-17],[3,-17],[9,5]],'#ff7b2e');path([[-7,-1],[-5,-8],[5,-8],[7,-1]],iv);dot(0,-17,3,'#ffa463',2);
       }
     }else if(o.type==='pneus'){
       const b=age*Math.sin(age*18)*3;c.translate(b,0);dot(3,11,21,'#22304855',11);
       for(const [k,cor] of [[9,'#2c3350'],[1,red],[-7,'#2c3350']]){dot(0,k,18,ink,12);dot(0,k-2,17,cor,11);dot(0,k-3,9,k===-7?'#171c33':cor,5)}
       dot(-6,-14,4,'#ffffff40',2);
     }else{
       const b=age*Math.sin(age*14)*7+2*Math.sin(g.t*2+o.x);
       dot(0,50,17,'#38245333',7);line(0,48,b,8,2,'#795465');
       c.translate(b,1.5*Math.sin(g.t*2+o.x));
       path([[-5,18],[5,18],[0,11]],'#c04154');dot(0,-6,21,'#c04154',24);dot(-1,-8,19.5,'#fc6252',22);dot(-1,-8,8,'#ffe9b4',21);dot(-9,-16,4,'#fff9',6);
     }
     c.restore();
   }
 }
 // Marcas dos pneus, poeira e faíscas. Somem sozinhas.
 function rastro(c,g){
   c.lineCap='round';
   for(const [x,y,a,t,off] of g.marcas){
     const v=1-(g.t-t)/6;if(v<=0)continue;
     c.globalAlpha=v*(off?.3:.42);c.strokeStyle=off?'#7c5c3a':'#2c3350';c.lineWidth=5;
     c.beginPath();c.moveTo(x-5*Math.cos(a),y-5*Math.sin(a));c.lineTo(x+5*Math.cos(a),y+5*Math.sin(a));c.stroke();
   }
   c.globalAlpha=1;
 }
 function nuvens(c,g){
   for(const p of g.po){const u=p.t/p.ate;c.globalAlpha=.8*(1-u);c.fillStyle=p.cor;c.beginPath();c.arc(p.x,p.y,p.r*(.7+u*1.3),0,tau);c.fill()}
   c.globalAlpha=1;
 }
 // A torcida pula a cada bandeira.
 function torcida(c,g,t){
   if(typeof Bonecos==='undefined'||typeof Objetos==='undefined')return;
   const [x,y]=cantos(g).torcida,festa=clamp(1-(g.t-g.vibra)/1.5,0,1),z=clamp(cantos(g).torcida[2]/46,.8,1.3);
   for(const [i,id] of ['kurt','una'].entries()){
     const pulo=festa?-20*Math.abs(Math.sin((g.t-g.vibra)*9+i))*Math.min(1,festa*2):0,u=x+(i?17:-17)*z,olha=clamp((g.x-u)/260,-.9,.9);
     t.dot(u,y+16*z,16*z,'#1b2b3f30',6*z);
     Objetos.fit(c,Bonecos.pet(id,Math.round(olha*4)/4,festa?Math.floor(g.t*7)%2:0),u,y-6*z+pulo,52*z,52*z);
   }
   if(festa)for(let i=0;i<3;i++)t.star(x+34*Math.sin(i*2.1+g.t*3),y-46-18*(1-festa)-i*7,6*festa+1,[gold,iv,'#ff9ab5'][i]);
 }
 function drawCar(c,g,t){
   const {dot,box,path}=t,shake=g.t-g.bump<.18?2.4*Math.sin(g.t*90):0,treme=g.cmd.acel&&g.speed<30?.7*Math.sin(g.t*70):0;
   c.save();c.translate(g.x+3+g.height*.5,g.y+7+g.height*.35);
   c.rotate(g.angle);box(-35,-19,70,38,14,g.height>3?'#26344e40':'#22314770');c.restore();
   c.save();c.translate(g.x+shake,g.y-g.height+treme);
   const scale=1+g.height*.009-g.compress*.05,angle=Math.atan2(Math.sin(g.angle)/.6,Math.cos(g.angle));
   if(typeof Volume!=='undefined'){
     // Inclina a carroceria na curva e mostra as rodas girando.
     c.transform(1,0,-g.bank*.13,1,0,0);
     const q=Math.round(angle*32/tau),giro=Math.abs(g.speed)>4?((Math.floor((g.roda||0)*1.2)%3)+3)%3:0;
     const im=Volume.get('racer52:'+q+':'+giro,()=>racer44(q*tau/32,giro*.7),3);
     Volume.put(c,im,0,6,scale*1.66);
   }else{c.rotate(g.angle);c.scale(scale,scale);box(-30,-15,60,30,10,red);box(-14,-11,20,22,5,'#82dbf2')}
   c.restore();
   c.save();c.translate(g.x,g.y-g.height);c.rotate(g.angle);
   if(g.cmd.re||g.cmd.acel&&g.cmd.re)for(const s of [-10,10]){dot(-31,s,10,'#ffffff80');dot(-31,s,5,g.cmd.acel?'#ff4a4a':'#fffdf0')}
   else if(g.cmd.acel&&g.speed>20)for(const s of [-7,7]){const v=(g.t*6+s)%1;dot(-34-9*Math.abs(v),s,4,'#ffffff66')}
   c.restore();
 }
 // Seta colada no veículo: mostra a curva seguinte, e não o fim da pista.
 function seta(c,g,t){
   if(g.fase!=='corrida'&&g.fase!=='vaga')return;
   const r=rumo(g,g.car?86:70),olha=clamp(1-(g.t-g.olhada)/1,0,1),R=(g.car?54:58)+4*Math.sin(g.t*6)+14*olha;
   if(g.fase==='vaga'&&dist(g.x,g.y,[r.x,r.y])<44)return;
   c.save();c.translate(clamp(g.x+R*Math.cos(r.a),16,704),clamp(g.y-g.height+R*Math.sin(r.a),16,464));c.rotate(r.a);const z=1+.5*olha;c.scale(z,z);
   t.path([[-13,-15],[11,0],[-13,15],[-7,0]],ink,7,true);t.path([[-13,-15],[11,0],[-13,15],[-7,0]],g.fase==='vaga'?'#7ec4ff':gold);c.restore();
 }
 function marco(c,g,t,i){
   const [a,b]=g.pts[i],{dot,line,path,text}=t,feito=i<=g.n,agora=i===g.n+1&&g.fase!=='vaga';
   if(!feito&&!agora&&i!==g.n+2)return;
   c.save();c.translate(a,b);
   if(!feito&&!agora)c.globalAlpha=.42;
   if(g.car){
     const v=clamp((g.t-g.reached)*3,0,1),alto=feito?.8:1,y=g.meia-2,w=Math.sin(g.t*4+i)*3;
     if(agora){const p=1+.07*Math.sin(g.t*5);dot(0,0,34*p,'#fff6c855');dot(0,3,25,ink);dot(0,0,24,iv);dot(0,0,21,gold);text(i,0,1,27,ink)}
     // Um mastro de cada lado da pista forma o portal da bandeira.
     const [p,q]=g.track[clamp(i*PARTES-1,0,g.track.length-1)],n=Math.atan2(b-q,a-p)+pi/2;
     for(const s of [-1,1]){
       const u=s*y*Math.cos(n),z=s*y*Math.sin(n);
       dot(u+2,z+2,6,'#2634503d',4);line(u,z,u,z-34*alto,4,'#353456');
       path([[u+2,z-36*alto],[u+25,z-(31*alto)+w],[u+2,z-(19*alto)]],feito?verde:'#ef6f3d');
     }
     if(feito&&i===g.n&&v<1){c.globalAlpha=1-v;for(let j=0;j<8;j++)t.star(Math.cos(j*pi/4)*(26+v*44),Math.sin(j*pi/4)*(24+v*34),9*(1-v)+1,j%2?gold:iv)}
   }else if(!feito){
     dot(3,48,30,'#2b507a45',9);line(-32,10,-32,46,5,'#8a6a5a');line(32,10,32,46,5,'#8a6a5a');
     const p=agora?1+.04*Math.sin(g.t*5):1;
     for(const [k,w] of [['#22638c',12],[agora?gold:'#cfd8e6',8],[iv,2.5]]){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.ellipse(0,0,39*p,42*p,0,0,tau);c.stroke()}
     if(agora){dot(0,-50,16,ink);dot(0,-51,15,iv);dot(0,-51,13,gold);text(i,0,-50,20,ink)}
   }
   c.restore();
 }
 // Metade da frente do arco, desenhada por cima do drone: ele passa por dentro.
 function frenteArco(c,g,i){
   if(i>=g.pts.length)return;
   const [a,b]=g.pts[i],p=1+.04*Math.sin(g.t*5);
   for(const [k,w] of [['#22638c',12],[gold,8],[iv,2.5]]){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.ellipse(a,b,39*p,42*p,0,.15,pi-.15);c.stroke()}
 }
 // À noite o chão fica escuro uma vez só (escurecer) e o farol mostra pedaços do chão claro.
 // Recortes pequenos pesam muito menos do que uma camada de sombra na tela toda.
 function escurecer(g,layer){
   g.claro=layer;
   const e=document.createElement('canvas');e.width=layer.width;e.height=layer.height;
   const a=e.getContext('2d');a.drawImage(layer,0,0);a.fillStyle='rgba(13,16,54,.46)';a.fillRect(0,0,e.width,e.height);return e;
 }
 let facho=null;
 function luzes(c,g){
   const im=g.claro;if(!im)return;
   const k=im.width/W,mostra=(x,y,r,forma)=>{
     const l=Math.max(0,x-r),t=Math.max(0,y-r),w=Math.min(W,x+r)-l,h=Math.min(H,y+r)-t;if(w<2||h<2)return;
     for(const [f,al] of [[1,.4],[.84,.5],[.66,1]]){c.save();c.globalAlpha=al;c.beginPath();forma(x,y,r*f,f);c.clip();c.drawImage(im,l*k,t*k,w*k,h*k,l,t,w,h);c.restore()}
   };
   const roda=(x,y,r)=>c.arc(x,y,r,0,tau);
   mostra(...(g.fase==='vaga'?[g.vaga.x,g.vaga.y]:g.pts[Math.min(g.n+1,g.pts.length-1)]),70,roda);
   if(!g.car)return mostra(g.x,g.y+44,96,roda);
   mostra(...cantos(g).torcida.slice(0,2),58,roda);mostra(g.x,g.y,56,roda);
   const x=g.x+20*Math.cos(g.angle),y=g.y+20*Math.sin(g.angle);
   mostra(x,y,178,(x,y,r,f)=>{c.moveTo(x,y);c.arc(x,y,r,g.angle-.46*f,g.angle+.46*f);c.closePath()});
   if(!facho){
     facho=document.createElement('canvas');facho.width=facho.height=128;const b=facho.getContext('2d'),w=b.createRadialGradient(4,64,2,4,64,122);
     w.addColorStop(0,'#fff0b088');w.addColorStop(1,'#fff0b000');b.fillStyle=w;b.beginPath();b.moveTo(4,64);b.arc(4,64,122,-.42,.42);b.fill();
   }
   c.save();c.translate(x,y);c.rotate(g.angle);c.drawImage(facho,-4,-80,160,160);c.restore();
 }
 function confete(c,g){
   const u=g.t-g.fim;
   for(let i=0;i<46;i++){
     const x=(i*97+40*Math.sin(u*3+i))%720,y=-30-(i*53)%260+u*(300+i%5*46);
     c.save();c.translate(x,y);c.rotate(u*5+i);c.fillStyle=[red,gold,'#4cc3e8',verde,'#b48bf0'][i%5];c.fillRect(-5,-3,10,6);c.restore();
   }
 }
 function draw(c,g,cover=false){
   if(cover){
     // Capa: já na pista, no meio do primeiro trecho.
     const i=16;g.mission44=null;g.fase='corrida';[g.x,g.y]=g.track[i];const [a,b]=g.track[i+2];g.angle=Math.atan2(b-g.y,a-g.x);g.estrelas=g.estrelas.filter(s=>s.j||dist(s.x,s.y,g.track[i])>44);g.t=.4;g.reached=-9;
   }
   const t=paint(c);
   if(g.mission44)return (g.fase==='entrega'?landing44:g.car?pit44:prende52)(c,g,t);
   // O fundo estático é desenhado só uma vez por partida.
   // A superfície auxiliar pode ser descartada quando o Android recupera a tela.
   if(g.base&&(g.base.width!==c.canvas.width||g.base.height!==c.canvas.height))g.base=null;
   if(!cover&&!g.base){
     const layer=document.createElement('canvas');layer.width=c.canvas.width;layer.height=c.canvas.height;
     const a=layer.getContext('2d');a.scale(layer.width/W,layer.height/H);terrain(a,g);g.base=g.level===5?escurecer(g,layer):layer;
     layer.addEventListener?.('contextrestored',()=>{g.base=g.claro=null},{once:true});
   }
   if(g.base)c.drawImage(g.base,0,0,W,H);else terrain(c,g);
   if(g.level===5&&g.base)luzes(c,g);
   if(g.car)rastro(c,g);
   if(g.vaga){
     const v=g.vaga;
     if(g.fase==='vaga'){c.save();c.translate(v.x,v.y);const p=1+.06*Math.sin(g.t*6);c.rotate(v.a);c.scale(p,p);c.lineWidth=9;c.strokeStyle=v.perto?'#5df0a8':gold;c.beginPath();c.roundRect(-49,-34,98,68,13);c.stroke();c.restore()}
   }
   props(c,g,t);estrelinhas(c,g,t);
   for(let i=1;i<g.pts.length;i++)if(i===g.n+2||!(g.car?0:i<=g.n))marco(c,g,t,i);
   if(g.car)torcida(c,g,t);
   nuvens(c,g);
   if(g.car)drawCar(c,g,t);
   else{
     copter(c,g,t);
     if(g.fase==='corrida'&&!g.won)frenteArco(c,g,g.n+1);
     if(g.pulse>0&&g.n){const [x,y]=g.pts[g.n],u=1-g.pulse/.74;for(let j=0;j<8;j++)t.star(x+Math.cos(j*pi/4)*(34+u*40),y+Math.sin(j*pi/4)*(34+u*34),10*(1-u)+1,j%2?gold:iv)}
   }
   if(g.level===4)for(let i=0;i<26;i++)t.dot((i*109+g.t*22)%730-5,(i*71+g.t*44)%480,1.6+i%3,'#ffffffd8');
   if(g.level===3)for(let i=0;i<9;i++){const x=(i*131+g.t*20)%740-10,y=(i*97+g.t*36)%490-5;c.save();c.translate(x,y);c.rotate(g.t+i);t.path([[-6,0],[0,-4],[6,0],[0,4]],i%2?'#e47e45':'#ffd560');c.restore()}
   if(!cover)seta(c,g,t);
   if(g.fase==='festa'&&!g.won)confete(c,g);
 }
 return {create,step,prompt,chave,input,comandar,apertar,partir,entregar,stop,rumo,draw,paint,gesto,sobreCasa};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Pilotos;
