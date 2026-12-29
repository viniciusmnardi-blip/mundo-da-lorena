// Receitas em etapas. O tabuleiro mostra o próprio utensílio que a criança movimenta.
// O relógio pertence à sessão do minijogo (inclusive pausa e saída da janela).
const Padaria=(()=>{
 const has=id=>id==='pao'||id==='rosquinhas';
 const pi=Math.PI,tau=2*pi,iv='#fffbee',ink='#633a46',mint='#218e82',berry='#ed587e';
 const shades=['#ff759d','#83402e','#9671dd'],light=['#ffc3d6','#c78057','#d3b3ff'];
 const labels={
   dobrar:['Dobrar','Dobre a massa seguindo a seta.'],
   painel:['Forno','Deslize o botão do forno até a estrela.'],
   enfeites:['Enfeites','Leve cada enfeite até o desenho igual.'],
   farinha:['Farinha','Arraste a farinha até a tigela.'],agua:['Água','Leve a água até a tigela.'],
   ovo:['Ovo','Leve o ovo até a tigela.'],fermento:['Fermento','Leve o fermento até a tigela.'],
   mexer:['Misturar','Faça uma volta com a colher.'],abrir:['Rolo','Passe o rolo de baixo para cima.'],
   crescer:['Descansar','Toque no relógio e veja a massa crescer.'],cortar:['Cortar','Corte de cima para baixo nas duas linhas.'],
   furar:['Cortar','Leve o molde até o meio da massa.'],assar:['Assar','Toque no forno de brinquedo.'],
   graos:['Sementes','Passe as sementes pelos três pães.'],calda:['Cobertura','Arraste uma cobertura ao redor da rosquinha.'],
   confeitos:['Granulado','Passe o granulado em volta da rosquinha.'],fios:['Chocolate','Desenhe com o chocolate em volta da rosquinha.'],
   fruta:['Cerejas','Arraste uma cereja para cada bolinha.'],servir:['Servir','Arraste até o pratinho para servir!'],
   manteiga:['Manteiga','Passe a manteiga nos três pães.'],recheio:['Queijo','Arraste o queijo até a massa.']
 };
 const flavorNames=['morango','chocolate','uva'];
 const shapeNames=['Círculo','Flor','Coração'];
 const toppingNames=['Estrela','Folha','Flor'];
 const toppingColors=['#ffbc2a','#45ad78','#f46491'];
 const recipeItems=['farinha','agua','fermento','ovo'];
 const cap01=t=>Math.min(1,Math.max(0,t));
 const nearPos=(x,y,p,r)=>Math.hypot(x-p[0],y-p[1])<=r;
 function create(id,random=Math.random,level=1){
   const ring=id==='rosquinhas';
   // Os primeiros pedidos da Lê já vêm com a massa pronta. A progressão
   // ensina a moldar, decorar, preparar a massa e por fim seguir uma encomenda.
   const base=['farinha','agua',level>=2&&(ring?'ovo':'fermento'),'mexer','abrir'];
   const steps=(ring?[
     ...(level<=2?[]:base),'furar','assar','calda',level>=3&&'fios',
     (level===1||level>=4)&&'confeitos',level>=2&&'enfeites',level>=4&&'fruta','servir'
   ]:[
     ...base,level>=4&&'recheio','dobrar','crescer','cortar',level>=3&&'graos',
     level>=2&&'painel','assar',level>=5&&'manteiga','servir'
   ]).filter(Boolean);
   const dice=()=>Math.floor(random()*3);
   const orderColor=dice(),shape=level===1?0:dice(),start=dice();
   const supplies=['farinha','agua',ring?'ovo':'fermento'];
   const pantry=[...supplies.slice(start),...supplies.slice(0,start)];
   const sides=[-1,1,0];
   if(random()>.5)sides.reverse();
   const targets=[356,470,573],heat=targets[dice()];
   const decor=Array.from({length:Math.min(3,level-1)},(_,i)=>(start+i)%3);
   return {id,level,ring,steps,orderColor,shape,pantry,decor,heat,n:0,grow:0,drag:null,flavor:0,
     folds:sides.slice(0,level>=4?3:level>=2?2:1),fold:0,placed:0,won:false,clock:0,touchTime:0,err:-10};
 }
 function prompt(g){
   const k=g.steps[g.n];
   if(g.won)return 'Muito bem!';
   if(k==='calda'&&g.level===5)return 'Cubra a rosquinha com a calda de '+flavorNames[g.orderColor]+'.';
   if(k==='furar'&&g.level>=3)return 'Escolha o molde do pedido e leve até a massa.';
   return labels[k][1];
 }
 const hit=(x,y)=>Math.hypot((x-360)/211,(y-211)/130)<1;
 const pantryStep=(g,k)=>g.level>=3&&recipeItems.includes(k);
 const ingredient=(g,k,i)=>pantryStep(g,k)?g.pantry[i]:k;
 const three=(g,k)=>k==='calda'||k==='enfeites'||k==='furar'&&g.level>1||pantryStep(g,k);
 const requested=(g,k)=>k==='calda'&&g.level===5?g.orderColor:
   k==='furar'&&g.level>=3?g.shape:pantryStep(g,k)?g.pantry.indexOf(k):-1;
 const matches=(g,k,i)=>i>=0&&(requested(g,k)<0||i===requested(g,k));
 function option(g,k,x,y){
   if(y<345||y>478)return -1;
   if(three(g,k))return x>=81&&x<639?Math.floor((x-81)/186):-1;
   return Math.abs(x-360)<153?0:-1;
 }
 const miss=g=>{g.err=g.clock;return 'miss'};
 // A faixa do forno registra a posição ao soltar. Nenhuma contagem regressiva.
 const slider=[144,384];
 const foldPoints=side=>side===0?[[360,273],[360,168]]:
   [[360+side*137,204],[360-side*35,204]];
 const decoration=i=>{
   const a=tau*(i+.5)/3;
   return [360+93*Math.sin(a),206+67*Math.cos(a)];
 };
 function specialty(g,k,x,y,kind){
   const up=kind==='end';
   if(kind==='start'){
     let pick;
     if(k==='painel')pick=nearPos(x,y,slider,71)?0:-1;
     if(k==='dobrar')pick=nearPos(x,y,foldPoints(g.folds[g.fold])[0],76)?0:-1;
     if(k==='enfeites')pick=option(g,k,x,y);
     g.drag={x,y,ox:x,oy:y,pick,progress:0};
     return;
   }
   const d=g.drag;
   if(!d)return;
   d.x=x;d.y=y;
   if(up)g.drag=null;
   if(d.pick<0)return up?miss(g):undefined;
   const moved=Math.hypot(x-d.ox,y-d.oy)>=38;
   if(k==='dobrar'){
     const [a,b]=foldPoints(g.folds[g.fold]);
     const u=b[0]-a[0],v=b[1]-a[1];
     d.progress=cap01(((x-a[0])*u+(y-a[1])*v)/(u*u+v*v));
     if(!up)return;
     if(!moved||d.progress<.65||(u?Math.abs(y-a[1])>92:Math.abs(x-a[0])>116))return miss(g);
     if(++g.fold<g.folds.length)return 'mark';
   }else if(k==='painel'){
     d.progress=cap01((x-slider[0])/(575-slider[0]));
     if(!up)return;
     if(!moved||Math.abs(y-slider[1])>99||Math.abs(144+431*d.progress-g.heat)>49)return miss(g);
   }else{
     if(!up)return;
     const i=g.decor.findIndex((type,j)=>type===d.pick&&!seen(g.placed,j)&&nearPos(x,y,decoration(j),64));
     if(!moved||i<0)return miss(g);
     g.placed|=1<<i;
     if(g.placed!==(1<<g.decor.length)-1)return 'mark';
   }
   g.duration=k==='dobrar'?460:610;g.startAt=g.grow=0;return 'wait';
 }
 // Pontos no plano da rosquinha. O traço segue o dedo, inclusive quando
 // o tablet agrupa vários movimentos de arrasto em um único evento.
 function trace(d,x,y){
   const marks=d.marks??=[],dx=x-d.x,dy=y-d.y;
   const steps=Math.min(90,Math.ceil(Math.hypot(dx,dy)/7)||1);
   for(let i=1;i<=steps&&marks.length<144;i++){
     const a=d.x+dx*i/steps-360,b=(d.y+dy*i/steps-206)/.73;
     const r=Math.hypot(a,b);
     if(r<60||r>127)continue;
     const prev=marks.at(-1);
     if(!prev||Math.hypot(a-prev[0],b-prev[1])>6)marks.push([a,b]);
   }
 }
 const ringTask=k=>['calda','confeitos','fios'].includes(k);
 const brush=k=>k==='graos'||k==='manteiga';
 const mixing=k=>k==='mexer';
 const button=k=>k==='assar'||k==='crescer';
 const fruit=i=>[360+89*Math.sin(i*tau/3),206+.73*88*Math.cos(i*tau/3)];
 const axis=i=>[360+95*Math.cos(i*pi/2),206+.73*95*Math.sin(i*pi/2)];
 const bread=i=>[239+i*121,205];
 const seen=(mask,i)=>!!(mask&(1<<i));
 const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
 // O movimento pode ser feito em partes. O estado confirmado permanece ao
 // levantar o dedo, mas cancelar o toque descarta a passada ainda em curso.
 function act(g,x,y,kind){
   if(g.wait||g.won)return;
   const k=g.steps[g.n];
   if(kind==='cancel'){g.drag=null;return}
   if(kind==='start'&&g.drag)return;
   g.touchTime=g.clock;
   if(k==='dobrar'||k==='painel'||k==='enfeites')return specialty(g,k,x,y,kind);
   const glaze=ringTask(k),paint=brush(k),stir=mixing(k),cut=k==='cortar',roll=k==='abrir';
   const fingerTool=glaze||paint||stir||cut||roll;
   if(kind==='start'){
     let pick=option(g,k,x,y);
     if(pick<0&&fingerTool&&hit(x,y)&&(k!=='calda'||g.partial))pick=g.partial?.pick??0;
     const dish=k==='servir'&&hit(x,y);
     if(dish)pick=0;
     const last=pick===g.partial?.pick?g.partial:null;
     g.drag={x,y,ox:x,oy:y,pick,dish,stroke:last?.stroke||0,mask:last?.mask||0,
       progress:last?.progress||0,marks:last?.marks?.slice()||[],rolling:false};
     return;
   }
   const d=g.drag;if(!d)return;
   const up=kind==='end';
   if(up)g.drag=null;
   if(d.pick<0||!matches(g,k,d.pick)){d.x=x;d.y=y;return up?miss(g):undefined}
   const dx=x-d.x,dy=y-d.y,dist=Math.hypot(x-d.ox,y-d.oy);
   const startY=d.y,startX=d.x;
   const near=([u,v],r)=>Math.hypot(x-u,y-v)<=r;
   if(!d.moving&&dist>=24)d.moving=true;
   if(!d.moving&&fingerTool&&!up)return;
   if(d.moving&&fingerTool){
     if(glaze)trace(d,x,y);
     // Dividir movimentos longos garante que um gesto rápido conte no tablet.
     const steps=Math.min(72,Math.max(1,Math.ceil(Math.hypot(dx,dy)/10)));
     for(let j=1;j<=steps;j++){
       const a=startX+dx*j/steps,b=startY+dy*j/steps;
       if(glaze||paint){
         const point=glaze?axis:bread;
         for(let i=0;i<(glaze?4:3);i++){
           const [u,v]=point(i);
           if(Math.hypot(a-u,b-v)<(glaze?51:65))d.mask|=1<<i;
         }
       }else if(cut){
         if(d.slice==null&&b<191&&b>91){
           const i=a<360?0:1;
           if(!seen(d.mask,i)&&Math.abs(a-(306+108*i))<51)d.slice=i;
         }
         if(d.slice!=null){
           if(Math.abs(a-(306+108*d.slice))>61)d.slice=null;
           else if(b>=241){d.mask|=1<<d.slice;d.slice=null}
         }
       }else if(roll){
         if(Math.abs(a-360)>154)d.rolling=false;
         else if(b>=245&&b<=307)d.rolling=true;
         else if(d.rolling&&b<245)d.progress=Math.min(1,Math.max(d.progress,(245-b)/89));
       }else if(stir){
         const r=Math.hypot(a-360,(b-187)*1.32),ang=Math.atan2((b-187)*1.32,a-360);
         if(r<26||r>187){d.angle=null;continue}
         if(d.angle!=null)d.progress=Math.min(1,d.progress+Math.abs(wrap(ang-d.angle))/(tau*.85));
         d.angle=ang;
       }
     }
     if(glaze||paint||cut){
       const count=glaze?4:cut?2:3;
       d.progress=0;for(let i=0;i<count;i++)if(seen(d.mask,i))d.progress+=1/count;
     }
     d.stroke=.82*d.progress;
   }
   d.x=x;d.y=y;if(!up)return;
   if(button(k)){
     if(option(g,k,x,y)<0)return miss(g);
   }else if(!d.moving)return miss(g);
   else if(fingerTool){
     if(d.progress<.999){
       if(!d.progress)return miss(g);
       g.partial=d;return 'mark';
     }
     if(glaze)(g.drawing??={})[k]=d.marks;
     if(k==='calda')g.flavor=d.pick;
   }else if(k==='fruta'){
     const i=[0,1,2].find(i=>!seen(d.mask,i)&&near(fruit(i),59));
     if(i==null)return miss(g);
     d.mask|=1<<i;g.cherries=d.mask;
     if(d.mask!==7){g.partial=d;return 'mark'}
   }else if(k==='servir'){
     // A receita vai do centro da mesa até o prato indicado na bandeja.
     if(!d.dish||option(g,k,x,y)<0||y-d.oy<79)return miss(g);
     g.won=true;return 'win';
   }else if(d.oy-y<70||!hit(x,y)||k==='furar'&&!near([360,206],88))return miss(g);
   if(k==='furar')g.shape=d.pick;
   g.partial=null;
   g.duration=({assar:1500,crescer:1550,calda:1350,cortar:1180,confeitos:1200,mexer:1080})[k]||890;
   g.startAt=d.stroke;
   g.duration=Math.round(g.duration*(1-.59*d.stroke));
   g.grow=0;return 'wait';
 }
 function resume(g){
   g.n++;g.grow=g.startAt=0;g.partial=null;g.touchTime=g.clock;g.err=-10;
 }
 // Geometria própria da padaria. O volume é rasterizado pela mesma câmera
 // ortográfica da vila. Cada peça é reutilizada em todas as etapas e tamanhos.
 const edge=(a,r,z=0)=>[r*Math.cos(a),r*Math.sin(a)*1.217,z];
 function cutter(i,a){
   if(i===0)return 43;
   if(i===1)return 43+9*Math.cos(a*6);
   const u=Math.sin(a);
   return u<0?49+8*Math.sin(2*a)**2-32*Math.exp(-15*(1+u)):49-13*Math.sin(2*a)**2+12*u**8;
 }
 function geometry(name,variant){
   const m=Volume.mesh(),{box,rod,ball,post,cone,face,group}=m,white=0xfff5da;
   const wood=0xd9904e,dark=0x903a2d;
   function strip(a,b,color,steps=42){
     for(let j=0;j<steps;j++){
       const p=j*tau/steps,q=(j+1)*tau/steps;
       face([a(p),a(q),b(q),b(p)],color);
     }
   }
   const radius=(r,z=0)=>a=>edge(a,typeof r==='function'?r(a):r,z);
   if(name==='toro'){
     // A cavidade tem faces internas visíveis, inclusive por baixo da calda.
     const style=variant%3,icing=Math.floor(variant/3)-2;
     const hole=a=>cutter(style,a);
     const outer=a=>145+2*Math.sin(a*5);
     const crust=variant<3?0xffda8a:0xe38a39;
     const middle=variant<3?0xffe49d:0xffb754;
     strip(radius(outer,-11),radius(outer,7),crust);
     strip(radius(outer,7),radius(127,25),middle);
     strip(radius(a=>hole(a)+10,25),radius(127,25),middle);
     strip(radius(hole,6),radius(a=>hole(a)+10,25),crust);
     strip(radius(hole,-10),radius(hole,6),0xb7592b);
     if(icing>=0){
       const sugar=Volume.shade(shades[icing],-.08);
       const lip=a=>edge(a,143+3*Math.cos(7*a),19);
       const drip=a=>edge(a,148+2*Math.sin(a*5),13-18*Math.max(0,Math.cos(11*a-.4))**2);
       strip(radius(a=>hole(a)-1,9),radius(a=>hole(a)+9,29),sugar);
       strip(radius(a=>hole(a)+9,29),radius(120,29),sugar);
       strip(radius(120,29),lip,sugar);
       strip(lip,drip,sugar,84);
       strip(radius(a=>hole(a)+8,29.5),radius(a=>hole(a)+12,29.5),light[icing]);
       for(let j=0;j<8;j++){
         const a=tau*j/8;
         ball(...edge(a,106,29),3+j%3,4,2,light[icing]);
       }
     }
   }else if(name==='furar'){
     const hue=[0x19999e,0x9b66db,0xe74b73][variant];
     const r=a=>.77*cutter(variant,a),boxR=a=>r(a)+9;
     strip(radius(r,-15),radius(r,13),0xacc1cf);
     strip(radius(boxR,-15),radius(boxR,13),hue);
     strip(radius(r,13),radius(boxR,13),Volume.shade(hue,.38));
   }else if(name==='pao'){
     // Superfície oval, base assada e três cortes oblíquos no filão.
     const baked=variant>0;
     ball(0,0,0,55,116,64,baked?0xe9862c:0xffcb7e,16,10);
     ball(0,-1,8,54,112,61,baked?0xffaf40:0xffe5a3,16,9);
     for(const row of [-48,0,48]){
       let last;
       for(let j=-4;j<=4;j++){
         const x=j*6,y=row-3*j,z=8+61*Math.sqrt(1-(x/54)**2-(y/112)**2);
         if(last){
           rod(last,[x,y,z],8,baked?0xab4f27:0xe3a352,7);
           rod([last[0],last[1]+4,last[2]+3],[x,y+4,z+3],5,baked?0xffdd88:0xfff0c4,6);
         }last=[x,y,z];
       }
     }
   }else if(name==='tigela'){
     const body=variant?0xf46c91:0x4ebeb1;
     cone(0,0,-91,91,130,38,body,22,.91);
     cone(0,0,-53,130,169,67,body,22,.91);
     post(0,0,14,170,12,white,22,.91);
     post(0,0,26,157,2,Volume.shade(body,-.25),22,.91);
     post(0,1,28,141,2,Volume.shade(body,.25),22,.91);
     for(let j=0;j<=8;j++){
       const a=.62+j*.24;
       ball(145*Math.cos(a),136*Math.sin(a),-24,7,7,7,white);
     }
   }else if(name==='farinha'){
     box(0,0,-38,66,46,82,0xffecbb,10);
     box(0,0,43,57,26,11,0xf7677c,4);
     ball(0,23,4,24,4,24,0xf66579,12);
     rod([0,29,-10],[0,29,19],2,white,6);
     for(const side of [-1,1])for(let j=0;j<3;j++)rod([0,29,-3+j*7],[11*side,29,4+j*7],2.8,white,6);
   }else if(name==='agua'){
     cone(0,0,-37,29,36,76,0x80cde0,12);
     post(0,0,39,38,6,white,12);
     post(0,0,45,32,1.8,0x44a2d4,12);
     for(const z of [-19,28])rod([25,0,z],[48,0,z],5,0x48a7c8);
     rod([48,0,28],[48,0,-19],5,0x48a7c8);
     for(const z of [0,-12,12])rod([-15,31,z],[0,34,z],2,white,8);
   }else if(name==='fermento'){
     post(0,0,-33,31,68,0xfd7a46,14);
     post(0,0,-21,32,38,white,14);post(0,0,35,34,10,0xd54455,14);
     rod([0,33,-15],[0,33,7],3.8,0x239e8f);
     for(const sign of [-1,1])rod([0,33,10],[11*sign,33,-1],3.8,0x239e8f);
   }else if(name==='ovo'){
     ball(0,0,0,34,33,48,0xffc084,12,8);
     ball(-9,-1,42,7,8,3,white);
   }else if(name==='abrir'){
     rod([-90,0,0],[90,0,0],9,dark,10);
     rod([-56,0,0],[56,0,0],24,wood,12);
     for(const side of [-1,1])rod([side*39,0,0],[side*44,0,0],24.3,0xf1b863,12);
   }else if(name==='mexer'){
     rod([-3,14,-17],[26,-22,36],7,wood,9);
     ball(-7,20,-19,19,9,21,wood,11,6);
     ball(-7,19,-10,14,8,12,0xffc97b,9,6);
   }else if(name==='cortar'){
     box(0,0,-36,88,17,53,0xcadbe4,6);
     box(0,0,15,98,30,27,0x199b9e,9);
     box(0,0,40,84,15,4,0x55cbbe,3);
   }else if(name==='recheio'){
     box(0,0,-27,75,53,42,0xffb437,6,0xffdf79);
     for(const j of [-1,0,1])ball(21*j,27,j===0?-18:0,6,1.9,6,0xe8902e);
     ball(8,4,15,9,9,1.3,0xfcb330);
   }else if(name==='calda'||name==='fios'){
     cone(0,0,-35,7,34,68,name==='calda'?shades[variant]:white,12);
     post(0,0,33,35,9,0x854a57,12);post(0,0,-46,8,14,0xa4c4cb,10);
   }else if(name==='adorno'){
     if(variant===0){
       for(let j=0;j<10;j++){
         const ray=i=>[Math.sin(pi*i/5)*(i%2?14:27),-Math.cos(pi*i/5)*(i%2?22:40)];
         face([[...ray(j),0],[...ray(j+1),0],[0,0,17]],0xffc839);
         face([[...ray(j),-5],[...ray(j+1),-5],[...ray(j+1),0],[...ray(j),0]],0xdd741b);
       }
     }else if(variant===1){
       group(0,0,0,-.65,()=>{
         ball(0,0,1,14,35,10,0x40ae70,8,5);
         rod([0,-23,7],[0,31,9],2,0xbcef7e);
       });
     }else{
       for(let j=0;j<5;j++)ball(16*Math.sin(tau*j/5),25*Math.cos(tau*j/5),2,12,15,9,0xfa6792,8,5);
       ball(0,0,8,11,12,9,0xffdc40);
     }
   }
   return m;
 }
 function put(c,name,x,y,variant=0,scale=1){
   const im=Volume.get('p44/'+name+'/'+variant,()=>geometry(name,variant),name==='toro'?1.95:2.15);
   Volume.put(c,im,x,y,scale);
 }

 function draw(c,g,cover){
   const {dot,box,path,line,text,star}=Pilotos.paint(c),n=cover?g.steps.length-1:g.n,k=g.steps[n],d=g.drag;
   const current=d||g.partial,preview=current?.stroke||0,start=g.startAt||0,active=!!g.wait,ring=g.ring;
   const t=preview||start+(1-start)*(g.grow||0),f=k==='calda'&&preview?current.pick:g.flavor;
   const clock=g.clock||0,wave=(Math.sin(clock*4)+1)*.5;
   const guide=!d&&!active&&(clock-g.touchTime>2.5||clock-g.err<3.2);
   const done=a=>{const j=g.steps.indexOf(a);return j>=0&&j<n?1:k===a?t:0};
   const cap=x=>Math.min(1,Math.max(0,x)),s=t*t*(3-2*t),w=Math.sin(pi*t);
   const mix=(a,b,u)=>a+(b-a)*u;
   function local(x,y,r,scale,fn){c.save();c.translate(x,y);c.rotate(r);c.scale(scale,scale);fn();c.restore()}
   function grad(y,h,...cols){
     const a=c.createLinearGradient(0,y,0,y+h);cols.forEach((col,i)=>a.addColorStop(i/(cols.length-1),col));return a;
   }
   function arc(x,y,r,a,b,col,size){
     c.beginPath();c.arc(x,y,r,a,Math.min(b,a+tau-.0001));c.strokeStyle=col;c.lineCap='round';c.lineWidth=size;c.stroke();
   }
   function cherry(x,y,r){
     line(x,y,x+r*.8,y-r*1.6,r*.22,'#508456');dot(x,y,r,'#ac2349');dot(x-1,y-2,r*.88,'#ee4162');dot(x-r*.35,y-r*.45,r*.22,iv);
   }
   function tool(a,x,y,scale=1,angle=0,i=f){
    local(x,y,angle,scale,()=>{
     if(['farinha','agua','ovo','fermento','recheio','abrir','furar','mexer','cortar','calda','fios'].includes(a)){
       put(c,a,0,0,a==='furar'||a==='calda'?i:0);return;
     }
     if(a==='assar'){
       box(-46,-39,92,82,12,'#963d43');box(-46,-43,92,79,12,'#f57968');
       for(const X of [-28,0,28])dot(X,-29,7,iv);
       box(-38,-15,76,45,8,ink);box(-31,-10,62,34,6,'#fbae4b');line(-24,13,24,13,5,iv);return;
     }
     if(a==='servir'){dot(0,8,48,'#6bc4ad',28);dot(0,1,46,iv,27);path([[-19,-3],[-3,10],[22,-18]],mint,9);return}
     if(a==='crescer'){dot(0,2,40,mint);dot(0,-2,34,iv);path([[0,-25],[0,0],[19,7]],ink,6);return}
     if(a==='fruta'){cherry(-13,9,21);cherry(19,11,18);return}
     if(a==='manteiga'){box(-10,-50,20,62,10,berry);box(-31,0,62,35,6,'#ffa434');box(-32,-3,64,12,4,mint);return}
     box(-30,-35,60,74,12,ink);box(-27,-33,54,68,10,'#fff2ed');box(-34,-41,68,16,7,berry);
     for(let j=0;j<13;j++){
       const X=j*17%39-21,Y=j*31%51-19;line(X,Y,X+6,Y+4,5,a==='graos'?'#a4632e':[mint,berry,'#ffb145'][j%3]);
     }
    });
   }
   // Uma bancada por cozinha. Os acessórios ficam fora da área manipulável.
   box(0,0,720,480,0,grad(0,190,ring?'#ebadd0':'#69c8c3',ring?'#ffeae2':'#e6f6d8'));
   for(let x=0;x<760;x+=72)line(x,0,x,183,3,'#ffffff54');
   for(let y=48;y<185;y+=54)line(0,y,720,y,3,'#ffffff54');
   for(let j=0;j<15;j++){
     const x=j*52,col=j%2?iv:ring?'#f65d8b':'#36a897';
     dot(x,12,26,'#65335429');dot(x,8,26,col);box(x-26,0,52,9,0,col);
   }
   box(0,163,720,317,0,ring?'#ffddb9':'#bc6953');
   for(let j=0;j<6;j++)box(0,171+j*54,720,49,4,j%2?'#f4ba86':'#fac890');
   if(ring){
     box(0,167,720,313,0,'#ffe2ce');
     for(let j=0;j<13;j++)box(60*j,167,30,313,0,'#f3639154');
     for(let j=0;j<6;j++)box(0,167+60*j,720,30,0,'#f3639154');
   }
   for(const side of [-1,1]){
     const x=360+side*317;
     box(x-36,161,72,12,6,'#985947');box(x-38,156,76,10,5,'#f4d9b2');
     if(ring){
       box(x-26,86,52,71,12,'#fffbefad');box(x-29,79,58,13,6,mint);dot(x,76,8,iv);
       for(let j=0;j<12;j++)dot(x-15+j%3*15,148-Math.floor(j/3)*14,7,['#ff8295','#ad7fea','#eab536',mint][(j+side+2)%4]);
     }else{
       for(const q of [-1,0,1])local(x,152,q*.32,1,()=>{
         line(0,0,0,-67,3,'#ab632d');
         for(const b of [-1,1])for(let l=0;l<4;l++)line(0,-36-10*l,b*7,-43-10*l,6,'#ffba38');
       });
       box(x-22,121,44,35,10,'#dc5839');box(x-25,117,50,10,4,'#ff9954');star(x,140,10,iv);
     }
   }
   box(80,78,560,272,55,ring?'#ac6384':'#af5943');
   box(80,62,560,279,55,ring?iv:'#ffdc9f');
   box(89,70,542,262,49,ring?'#62c9bd':'#df9254');
   box(94,75,532,252,45,ring?'#fffaee':grad(85,235,'#ffeba9','#f8bd73'));
   for(let j=0;j<28;j++){
     const x=122+j*117%470,y=103+j*79%199;
     if(ring)star(x,y,3+j%5,'#f5ca873f');
     else line(x,y,x+5+j%6*3,y,2+j%4,'#cc78431b');
   }
   if(!cover){
     const count = g.steps.length;
     box(356-17*count,7,34*count+8,43,21,'#76433944');box(356-17*count,4,34*count+8,42,21,iv);
     for(let j=0;j<count;j++){
       const x=360+(j-(count-1)/2)*34;
       dot(x,25,j===n?16:10,j<n?mint:j===n?berry:'#ecdfd2');
       if(j<n)path([[x-5,25],[x-1,29],[x+5,21]],iv,3);
       if(j===n)text(n+1,x,26,17,iv);
     }
   }
   // Exemplo do gesto para quem ainda não lê. A ponta do indicador
   // acompanha o trajeto, e a mão some no primeiro toque da criança.
   function finger(x,y){
     local(x,y,-.22,.91,()=>{
       arc(0,0,15+wave*4,0,tau,iv,8);arc(0,0,15+wave*4,0,tau,mint,4);
       for(const [size,col] of [[17,ink],[11,iv]]){
         line(0,0,0,41,size,col);line(-14,24,0,43,size,col);
         for(let i=1;i<=3;i++)line(i*10,9+i*4,i*9,42,size,col);
         box(-size/2,24,27+size,31,10,col);
       }
       box(-2,48,31,13,5,mint);dot(22,54,3,iv);
     });
   }
   function halo(x,y,r){
     arc(x,y,r+4*wave,0,tau,iv,9);arc(x,y,r+4*wave,0,tau,'#ffb223',5);
   }
   function thermostat(){
     const pos=active?g.heat:d?.pick===0?144+431*d.progress:144;
     const ready=Math.abs(pos-g.heat)<=49;
     box(114,62,492,275,32,'#aa414b');box(114,56,492,268,32,'#fa7167');
     for(const x of [160,194,228])dot(x,84,10,ready?'#9bff9c':iv);
     for(let x=475;x<571;x+=20)line(x,77,x,91,7,'#b5404f');
     box(141,110,438,193,26,ink);
     box(157,127,406,161,16,grad(127,168,'#642e47',ready?'#ffad34':'#bb6550'));
     line(265,81,455,81,19,'#ab4453');line(265,76,455,76,16,iv);
     line(174,255,546,255,10,'#c4dfe6');
     for(let j=-1;j<=1;j++)put(c,'pao',360+115*j,204,0,.71);
     box(79,342,562,101,45,'#9d544a');box(79,337,562,98,45,iv);
     line(144,384,575,384,24,ink);line(144,384,pos,384,14,mint);
     for(const mark of [356,470,573])if(mark>g.heat)dot(mark,384,6,iv);
     halo(g.heat,384,34);dot(g.heat,384,31,'#fff3b8');star(g.heat,384,28,'#ffac14');
     if(guide)finger(mix(144,g.heat,clock*.64%1),384);
     if(pos+76<g.heat)for(let x=pos+55;x<g.heat-46;x+=32)path([[x-5,378],[x,384],[x-5,390]],iv,4);
     dot(pos,389,35,'#8f3355');dot(pos,382,35,ready?mint:berry);
     dot(pos,376,26,ready?'#40bfb1':'#ff8c95');
     if(ready)path([[pos-14,379],[pos-3,390],[pos+15,367]],iv,7);
     else path([[pos-6,364],[pos+8,378],[pos-6,392]],iv,7);
   }
   function specialtyTray(){
     if(k==='dobrar'){
       if(!active&&g.fold<g.folds.length){
         const [a,b]=foldPoints(g.folds[g.fold]);
         const p=d?.pick===0?d.progress:0;
         const u=mix(a[0],b[0],p),v=mix(a[1],b[1],p);
         local(b[0],b[1],Math.atan2(b[1]-a[1],b[0]-a[0]),1,()=>{
           const len=Math.hypot(b[0]-u,b[1]-v);
           if(len>40){
             line(-len,0,-7,0,18,iv);line(-len,0,-7,0,10,mint);
             path([[-27,-18],[0,0],[-27,18]],mint);
           }
         });
         halo(u,v,23);dot(u,v,20,mint);dot(u-3,v-4,8,iv);
         if(guide){
           const h=clock*.85%1;
           finger(mix(a[0],b[0],h),mix(a[1],b[1],h));
         }
       }
       box(214,358,292,97,40,iv);
       for(let j=0;j<g.folds.length;j++){
         const x=360+(j-(g.folds.length-1)/2)*83;
         dot(x,406,30,j<g.fold?mint:j===g.fold?berry:'#dfd4c4');
         if(j<g.fold)path([[x-11,406],[x-4,414],[x+11,398]],iv,6);
         else local(x,406,g.folds[j]===0?-pi/2:g.folds[j]===1?pi:0,1,()=>{
           line(-15,0,12,0,6,iv);path([[3,-11],[14,0],[3,11]],iv,6);
         });
       }
       return;
     }
     const next=g.decor.findIndex((_,j)=>!seen(g.placed,j));
     g.decor.forEach((type,j)=>{
       if(seen(g.placed,j))return;
       const [x,y]=decoration(j);
       dot(x,y,31,iv);arc(x,y,29,0,tau,toppingColors[type],4);
       c.save();c.globalAlpha=.59;put(c,'adorno',x,y,type,.84);c.restore();
       if(d?.pick===type||!d&&j===next)halo(x,y,33);
     });
     for(let i=0;i<3;i++){
       const x=174+i*186,used=seen(g.placed,g.decor.indexOf(i));
       slot(x,85,!used&&g.decor[next]===i,d?.pick===i);
       put(c,'adorno',x,391,i,1.12);
       text(toppingNames[i],x,442,23,ink);
       if(used){dot(x+49,380,14,mint);path([[x+43,380],[x+48,385],[x+56,375]],iv,4)}
     }
     if(guide&&next>=0){
       const [x,y]=decoration(next),z=clock*.69%1;
       finger(mix(174+g.decor[next]*186,x,z),mix(392,y,z));
     }
     if(d&&d.pick>=0)put(c,'adorno',d.x,d.y-28,d.pick,1.26);
   }
   const baking=k==='assar'&&active,served=k==='servir'||cover;
   if(baking){
     box(115,47,490,290,36,'#cf5251');box(134,61,452,256,28,ink);
     box(150,78,420,219,22,grad(78,220,'#813846','#ef7e39','#ffcd67'));
     for(let j=0;j<4;j++)line(197+91*j,96,249+91*j,96,9,'#ffe28e');
     line(162,266,558,266,9,'#dae6e7');
   }
   if(!baking)Volume.shadow(c,360,ring?270:267,served?197:156,ring?54:46,.22);
   if(served){
     dot(360,223,216,'#508d94',111);dot(360,214,216,iv,111);dot(360,213,199,'#84cec6',99);dot(360,212,191,'#fffbec',92);
   }
   if(k==='painel'){
     thermostat();
     return;
   }
   if(n<=g.steps.indexOf('mexer')){
     const X=360+6*Math.sin(t*21);
     put(c,'tigela',X,181,ring?1:0);
     if(done('farinha'))dot(X,188,113*done('farinha'),'#fff6dc',48*done('farinha'));
     if(done('agua'))dot(X+33,180,59*done('agua'),'#ffe2aa',24);
     if(done('ovo')){
       const q=cap(done('ovo')*2.25-.72);
       if(q>0){
         const y=91+q*q*94;
         dot(X-34,y,21+25*q,'#fffcee',20);dot(X-34,y-3,19,'#ff9224',17);
         dot(X-36,y-5,16,'#ffbc32',14);dot(X-42,y-10,4,iv);
       }
     }
     if(done('fermento'))for(let i=0;i<27;i++){
       const q=cap(done('fermento')*2-i/27);
       if(q>0)dot(283+q*(22+i*17%64),102+q*q*(64+i*31%40),3,'#c38646');
     }
     if((active||preview)&&k==='mexer'){
       dot(X,185,124,grad(128,110,'#fff1c4','#e6a359'),49);
       for(let j=0;j<3;j++)arc(X,183,26+j*9,t*17+j,t*17+j+2,iv,5);
       if(active)tool(k,X+78*Math.cos(t*16),128+32*Math.sin(t*16),1.55,-.42*Math.cos(t*16));
     }else if(active&&k==='ovo'){
       for(const side of [-1,1]){
         local(360+side*(28+83*s),95-17*s,.73*side*s,1,()=>{
           dot(0,0,34,'#c97755',31);dot(0,-3,32,'#ffd0a1',29);
           path([[-27,-13],[-20,0],[-9,-9],[0,6],[10,-8],[24,1],[28,-13]],iv,6);
         });
       }
     }else if(active&&k==='fermento'){
       tool(k,258,78,1.18,2.31);
       for(let i=0;i<9;i++)dot(320+i*12,152+Math.sin(i*2)*12-50*t,2+7*w,'#fff9');
     }else if(active){
       tool(k,254,90,1.3,2.04);
       for(let j=0;j<23;j++){const q=(j/23+3*t)%1;dot(297+q*57+j%4*6,113+q*q*72,5+j%3,k==='agua'?'#78cef9':iv)}
     }

   }else{
     const baked=done('assar'),roll=ring&&g.level<3?1:done('abrir'),rise=done('crescer');

     local(360,baking?190:served?209:206,0,baking?.82:served?.85:1,()=>{
       if(!ring){
         const slice=done('cortar');
         const cuts=k==='cortar'&&!active?current?.mask||0:slice?3:0;
         const r=84+roll*78,h=69+roll*4+rise*20;
         const dough=grad(-h,2*h,'#fffbcb','#ffe2a0','#e29b4d');
         if(cuts!==3){
           // A primeira passada separa só a lateral que recebeu o corte.
           const left=seen(cuts,0)?-54:-r,right=seen(cuts,1)?54:r;
           dot((left+right)*.5,13,(right-left)*.5,'#bb6732',h);
           dot((left+right)*.5,0,(right-left)*.5,dough,h);
           if(!rise){
             if(done('recheio'))for(let j=0;j<9;j++){
               const x=(j%3-1)*44,y=Math.floor(j/3)*29-28-(1-done('recheio'))*(99+10*j);
               put(c,'recheio',x,y,0,.39);
             }
             // A borda enrola de acordo com a distância percorrida pelo dedo.
             const folded=k==='dobrar'?g.fold:n>g.steps.indexOf('dobrar')?g.folds.length:0;
             g.folds.forEach((side,j)=>{
               const amount=j<folded?1:j===folded&&d?.pick===0?d.progress:0;
               if(!amount)return;
               c.save();
               if(side===0){c.scale(1.74,.62);c.rotate(-pi/2)}else c.scale(-side,1);
               const width=18+77*amount,q=-153+95*amount;
               dot(q,9,width,'#ae592f77',70);
               dot(q,1,width,grad(-74,145,'#ffffdf','#ffdf96','#d69346'),72);
               arc(q,2,width*.67,-.61,.56,'#ffe9b2',6);
               c.restore();
             });
           }
           if(k==='crescer'&&active)for(let j=0;j<13;j++){
             const a=cap(t*1.7-j*.06),x=130*Math.sin(j*24),y=-17-a*a*88;
             if(a>0)arc(x,y,4+9*a,0,tau,iv,3);
           }
         }
         for(let j=0;j<3;j++){
           if(cuts!==3&&!(j===0&&seen(cuts,0)||j===2&&seen(cuts,1)))continue;
           const x=(j-1)*121;
           const brushed=a=>n>g.steps.indexOf(a)&&g.steps.includes(a)||k===a&&(active||seen(current?.mask,j));
           dot(x,62,56,'#9e47343a',26);
           if(baked<1)put(c,'pao',x,2,0,.96+baked*.04);
           if(baked){
             c.save();c.globalAlpha=cap(baked*1.3);put(c,'pao',x,2,1,.96+baked*.04);c.restore();
           }
           if(brushed('graos'))for(let q=0;q<15;q++){
             const u=x+Math.sin(q*1.6+j)*28,v=q*29%107-52;
             dot(u,v,4,q%3?'#fff4cc':'#865443',2.5);
           }
           if(brushed('manteiga')){
             line(x-12,-45,x-12,43,33,'#ffef9077');
             line(x-17,-32,x-17,-14,6,'#fff9c6b8');
           }
           if(baked&&!baking)for(let q=0;q<2;q++){
             const t0=(clock*.55+j*.26+q*.5)%1,y=-61-t0*60;
             const x0=x-7+17*q+4*Math.sin(clock*3+j);
             c.save();c.globalAlpha=.75*(1-t0);path([[x0,y],[x0-3,y-9],[x0+3,y-18]],iv,5);c.restore();
           }
         }
         if(k==='cortar'&&active)tool(k,54,-114+174*t,1.24,pi/2);
         if(k==='manteiga'&&active)tool(k,-165+330*s,-66+27*Math.sin(t*16),1.6,.25);
       }else{
         const hole=done('furar'),radius=80+roll*66;
         if(hole<.4){
           dot(0,15,radius,'#c06e37',70+roll*32);
           dot(0,0,radius,grad(-100,207,'#fffad6','#ffe29b','#efa34a'),70+roll*32);
           for(let j=0;j<12;j++)dot(63*Math.cos(j*5),40*Math.sin(j*5),3,'#fff4c5',2);
         }else{
           if(baked<1)put(c,'toro',0,18,g.shape);
           if(baked){
             c.save();c.globalAlpha=cap(baked*1.4);put(c,'toro',0,18,3+g.shape);c.restore();
           }
           const frost=()=>put(c,'toro',0,18,6+f*3+g.shape);
           if(k==='calda'&&current?.marks?.length){
             // Só a região já coberta pela mão revela as gotas e o brilho.
             const bins=new Set(current.marks.map(([a,b])=>Math.floor(Math.atan2(b,a)*32/tau)));
             c.save();c.beginPath();
             for(const bin of bins){
               c.moveTo(0,0);c.arc(0,0,215,(bin-.68)*tau/32,(bin+1.68)*tau/32);c.closePath();
             }
             c.clip();frost();c.restore();
           }else if(done('calda'))frost();
         }
         c.save();c.scale(1,.73);
         const strokes=step=>(k===step&&current?.marks)||g.drawing?.[step]||[];
         const lace=done('fios'),creamLine=strokes('fios');
         if(creamLine.length>=4){
           for(let i=0;i<creamLine.length;i++){
             const [x,y]=creamLine[i], [a,b]=creamLine[i-1]||[x,y];
             if(Math.hypot(x-a,y-b)<=20)line(a,b,x,y,9,iv);else dot(x,y,4.5,iv);
           }
         }else for(let j=0;j<14*lace;j++){
           const u=j*tau/14;line(63*Math.cos(u),63*Math.sin(u),128*Math.cos(u+.22),128*Math.sin(u+.22),8,iv);
         }
         const rain=done('confeitos'),sprinkles=strokes('confeitos');
         const candy=(x,y,j)=>{
           const a=j*2.4;
           line(x,y,x+10*Math.cos(a),y+10*Math.sin(a),6,[iv,'#ffdf46','#11bab3','#62324b','#fa3f4d'][j%5]);
         };
         sprinkles.forEach(([x,y],j)=>candy(x+4*Math.sin(j*42),y+5*Math.cos(j*29),j));
         if(rain&&sprinkles.length<8)for(let j=0;j<60;j++){
           const u=j*2.39996,r=64+j*23%63;
           candy(r*Math.cos(u),r*Math.sin(u)-cap((1-rain)*2-j%12/12)*290,j);
         }
         for(let j=0;j<3;j++)if(done('fruta')||seen(g.cherries,j)){
           const u=j*tau/3;
           cherry(89*Math.sin(u),88*Math.cos(u)-(active&&k==='fruta'?8*w:0),19);
         }
         c.restore();
         g.decor.forEach((type,j)=>{
           if(!seen(g.placed,j)&&!(g.steps.includes('enfeites')&&n>g.steps.indexOf('enfeites')))return;
           const [x,y]=decoration(j);
           put(c,'adorno',x-360,y-206,type,.94);
         });
         if(k==='furar'&&active)tool(k,0,-93+89*w,1.3,0,g.shape);
       }
       if(k==='fios'&&active){
         const tip=g.drawing?.fios?.at(-1);
         tool(k,(tip?.[0]??100*Math.cos(t*tau))+14,(tip?tip[1]*.73:65*Math.sin(t*tau))-43-41*s,1.3,.25);
       }
       if(k==='abrir'&&active)tool(k,0,-69+130*w,1.92);
       if(['graos','confeitos'].includes(k)&&active)tool(k,128*Math.cos(3*pi*t),-119,.93,pi+.33*Math.sin(23*t));
       if(served)for(const side of [-1,1])for(const j of [0,1]){
         const x=side*(162-37*j),y=-55-j*41;line(x-8,y,x+8,y,5,iv);line(x,y-11,x,y+11,5,iv);
       }
     });
   }
   if(cover)return;
   if(['dobrar','enfeites'].includes(k)){
     specialtyTray();
     return;
   }
   if(!active){
     const mask=current?.mask||0;
     function cue(x,y,done){
       dot(x,y,17,iv);dot(x,y,13,done?mint:'#e69b33');
       if(done)path([[x-7,y],[x-2,y+5],[x+7,y-6]],iv,4);
       else dot(x,y,7,iv);
     }
     function arrow(x,y,dy){
       line(x,y,x,y+dy,11,iv);
       line(x,y,x,y+dy,6,mint);
       const z=y+dy,v=Math.sign(dy);
       path([[x-15,z-2*v],[x+15,z-2*v],[x,z+18*v]],mint);
     }
     if(ringTask(k)){
       for(let i=0;i<4;i++)cue(...axis(i),seen(mask,i));
     }else if(k==='fruta'){
       for(let i=0;i<3;i++)if(!seen(mask,i))cue(...fruit(i),false);
     }else if(brush(k)){
       for(let i=0;i<3;i++)cue(...bread(i),seen(mask,i));
     }else if(k==='cortar'){
       for(const i of [0,1]){
         const x=306+108*i;
         if(!seen(mask,i))arrow(x,143,102);
         else cue(x,156,true);
       }
     }else if(k==='mexer'){
       local(360,184,0,1,()=>{
         c.scale(1,.59);arc(0,0,92,-2.93,2.9,iv,12);
         arc(0,0,92,-2.93,2.9,mint,6);
         path([[-64,17],[-104,11],[-95,55]],mint);
       });
     }else if(k==='abrir')arrow(360,264,-109);
     else if(k==='furar')cue(360,206,false);
     else if(k==='servir'&&!g.won)arrow(360,292,34);
     else if(!button(k)&&!d)arrow(360,334,-23);
     if((ringTask(k)||mixing(k)||brush(k)||k==='abrir'||k==='cortar')&&preview){
       box(171,317,378,20,10,iv);box(175,321,Math.max(4,370*current.progress),12,6,mint);
     }
   }
   function slot(x,r,highlight,held){
     const offset=held?4:0,bg=highlight?'#ffae32':mint;
     if(highlight)box(x-r-4-wave*3,345-wave*3,2*r+8+wave*6,125+wave*6,30,'#ffed8a');
     box(x-r,354,2*r,113,27,bg);
     box(x-r+3,350+offset,2*r-6,107,25,highlight?'#fff4c8':iv);
     if(highlight)star(x-r+18,369,12,'#ffac21');
   }
   if(active){
     box(172,378,376,59,28,iv);box(181,387,Math.max(2,358*s),41,21,mint);
     return;
   }
   const choices=three(g,k),needed=requested(g,k);
   if(needed>=0){
     box(102,85,93,113,21,'#a3534544');box(102,80,93,113,21,iv);
     box(111,87,75,23,10,mint);text('Pedido',149,99,16,iv);
     tool(k,148,151,.75,0,needed);
   }
   for(let i=0;i<(choices?3:1);i++){
     const x=choices?174+i*186:360,a=ingredient(g,k,i);
     slot(x,choices?85:147,i===needed,d?.pick===i);
     if(choices){
       tool(a,x,390,.74,k==='calda'?.24:0,i);
       const name=k==='calda'?['Morango','Chocolate','Uva'][i]:k==='furar'?shapeNames[i]:labels[a][0];
       text(name,x,440,23,ink);
     }else if(k==='servir'){
       dot(x-76,405,57,'#5cb0b4',31);dot(x-76,401,54,'#fff',29);dot(x-76,401,44,'#91ded5',23);
       text('Servir',x+54,405,28,ink);
     }else{tool(k,x-82,405,.85);text(labels[k][0],x+47,405,28,ink)}
   }
   if(guide){
     const p=clock*.74%1,h=p*p*(3-2*p),a=choices?174+Math.max(0,needed)*186:278;
     let x=mix(a,360,h),y=396-196*h;
     if(ringTask(k)||k==='mexer'){
       const lift=k==='calda'&&!g.partial;
       const u=lift?(p-.25)/.75:p;
       x=360+95*Math.cos(tau*u);y=(k==='mexer'?187:206)+68*Math.sin(tau*u);
       if(lift&&p<.25){x=mix(a,455,4*p);y=390-184*4*p}
     }else if(button(k)){x=282;y=399}
     else if(k==='abrir'){x=360;y=280-148*h}
     else if(k==='cortar'){x=seen(current?.mask,0)?414:306;y=138+131*h}
     else if(brush(k)){x=230+260*h;y=205}
     else if(k==='fruta'){
       const b=fruit([0,1,2].find(i=>!seen(g.cherries,i))??0);
       x=mix(a,b[0],h);y=mix(390,b[1],h);
     }else if(k==='servir'){x=mix(360,284,h);y=206+190*h}
     finger(x,y);
   }
   if(d?.dish){
     // A miniatura acompanha a mão sem esconder o alvo sob o dedo.
     dot(d.x,d.y-43,62,iv,28);
     if(ring)put(c,'toro',d.x,d.y-44,6+f*3+g.shape,.32);
     else for(const j of [-1,0,1]){
       const x=d.x+j*33,y=d.y-53;
       dot(x,y,18,'#c87531',27);dot(x-2,y-3,14,'#f9b544',23);
       for(let i=-1;i<=1;i++)line(x-8,y+i*12+4,x+7,y+i*12-4,3,'#995136');
     }
   }else if(d&&d.pick>=0&&k!=='servir'&&!button(k)){
     if(hit(d.x,d.y)){
       const ok=matches(g,k,d.pick);
       arc(d.x,d.y,35,0,tau,iv,8);arc(d.x,d.y,35,0,tau*(current.progress||1),ok?mint:berry,5);
     }
     const movingK=ingredient(g,k,d.pick);
     tool(movingK,d.x,d.y-(k==='furar'?24:44),1.22,k==='furar'?0:.22,d.pick);
     if(!matches(g,k,d.pick)){
       dot(d.x+31,d.y-68,18,berry);
       line(d.x+23,d.y-76,d.x+39,d.y-60,5,iv);line(d.x+23,d.y-60,d.x+39,d.y-76,5,iv);
     }
   }
 }

 const caixa=(g,k,i)=>three(g,k)?[174+186*i,411]:[360,411];
 function gesto(g){
   if(g.won||g.wait)return null;
   const k=g.steps[g.n],quer=Math.max(0,requested(g,k)),centro=[360,206];
   const feito=i=>g.partial&&seen(g.partial.mask,i);
   switch(k){
     case 'mexer':return Guia47.arco(360,187,102,78,1.15);
     case 'abrir':return [[360,288],[360,138]];
     case 'crescer':case 'assar':return [[360,411]];
     case 'cortar':return [0,1].filter(i=>!feito(i)).flatMap(i=>[[306+108*i,118],[306+108*i,266]]);
     case 'graos':case 'manteiga':return [[360,411],...[0,1,2].filter(i=>!feito(i)).map(bread)];
     case 'calda':case 'confeitos':case 'fios':return [caixa(g,k,quer),axis(1),axis(2),axis(3),axis(0),axis(1)];
     case 'fruta':return [[360,411],fruit([0,1,2].find(i=>!feito(i)))];
     case 'servir':return [centro,[360,411]];
     case 'dobrar':return foldPoints(g.folds[g.fold]);
     case 'painel':return [slider,[g.heat,slider[1]]];
     case 'enfeites':{const i=g.decor.findIndex((_,j)=>!seen(g.placed,j));return [caixa(g,k,g.decor[i]),decoration(i)]}
     default:return [caixa(g,k,quer),centro];
   }
 }
 return {has,create,act,prompt,resume,draw,gesto};
})();
