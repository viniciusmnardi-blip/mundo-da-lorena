// Receitas em etapas. O tabuleiro mostra o próprio utensílio que a criança movimenta.
// O relógio pertence à sessão do minijogo (inclusive pausa e saída da janela).
const Padaria=(()=>{
 const has=id=>id==='pao'||id==='rosquinhas';
 const pi=Math.PI,tau=2*pi,iv='#fffbee',ink='#633a46',mint='#218e82',berry='#ed587e';
 const shades=['#ff759d','#83402e','#9671dd'],light=['#ffc3d6','#c78057','#d3b3ff'];
 const labels={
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
 function create(id,random,level){
   const ring=id==='rosquinhas';
   const steps=['farinha','agua',level>=2&&(ring?'ovo':'fermento'),'mexer','abrir',!ring&&level>=4&&'recheio',
    ...(ring?['furar','assar','calda',level>=3&&'fios','confeitos',level>=4&&'fruta']:
     ['crescer','cortar',level>=3&&'graos','assar',level>=5&&'manteiga']),'servir'].filter(Boolean);
   // No último pedido, a confeiteira pede um sabor específico.
   return {id,level,ring,steps,n:0,grow:0,drag:null,flavor:0,orderColor:Math.floor(3*random()),won:false};
 }
 function prompt(g){
   const k=g.steps[g.n];
   if(k==='calda'&&g.level===5)return 'Cubra a rosquinha com a calda de '+['morango','chocolate','uva'][g.orderColor]+'.';
   return labels[k][1];
 }
 const hit=(x,y)=>Math.hypot((x-360)/211,(y-211)/130)<1;
 function option(k,x,y){
   if(y<345||y>478)return -1;
   if(k==='calda')return x>=81&&x<639?Math.floor((x-81)/186):-1;
   return Math.abs(x-360)<153?0:-1;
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
   const glaze=ringTask(k),paint=brush(k),stir=mixing(k),cut=k==='cortar',roll=k==='abrir';
   const fingerTool=glaze||paint||stir||cut||roll;
   if(kind==='start'){
     let pick=option(k,x,y);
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
   if(d.pick<0||k==='calda'&&g.level===5&&d.pick!==g.orderColor)return up?'miss':undefined;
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
     if(option(k,x,y)<0)return 'miss';
   }else if(!d.moving)return 'miss';
   else if(fingerTool){
     if(d.progress<.999){
       if(!d.progress)return 'miss';
       g.partial=d;return 'mark';
     }
     if(glaze)(g.drawing??={})[k]=d.marks;
     if(k==='calda')g.flavor=d.pick;
   }else if(k==='fruta'){
     const i=[0,1,2].find(i=>!seen(d.mask,i)&&near(fruit(i),59));
     if(i==null)return 'miss';
     d.mask|=1<<i;g.cherries=d.mask;
     if(d.mask!==7){g.partial=d;return 'mark'}
   }else if(k==='servir'){
     // A receita vai do centro da mesa até o prato indicado na bandeja.
     if(!d.dish||option(k,x,y)<0||y-d.oy<79)return 'miss';
     g.won=true;return 'win';
   }else if(d.oy-y<70||!hit(x,y)||k==='furar'&&!near([360,206],75))return 'miss';
   g.partial=null;
   g.duration=({assar:1500,crescer:1550,calda:1350,cortar:1180,confeitos:1200,mexer:1080})[k]||890;
   g.startAt=d.stroke;
   g.duration=Math.round(g.duration*(1-.59*d.stroke));
   g.grow=0;return 'wait';
 }
 function resume(g){g.n++;g.grow=g.startAt=0;g.partial=null}
 function draw(c,g,cover){
   const {dot,box,path,line,text}=Pilotos.paint(c),n=cover?g.steps.length-1:g.n,k=g.steps[n],d=g.drag;
   const current=d||g.partial,preview=current?.stroke||0,start=g.startAt||0,active=!!g.wait,ring=g.ring;
   const t=preview||start+(1-start)*(g.grow||0),f=k==='calda'&&preview?current.pick:g.flavor;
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
     if(a==='ovo'){
       dot(0,2,33,'#ba6145',42);dot(-2,-2,30,'#ffce9f',38);dot(-12,-16,7,iv,11);return;
     }
     if(a==='fermento'){
       box(-31,-36,62,74,6,'#b14b42');box(-31,-39,62,72,6,'#f77551');
       box(-31,-22,62,42,2,iv);path([[-14,-1],[0,-14],[14,-1]],mint,6);line(0,-9,0,10,6,mint);return;
     }
     if(a==='assar'){
       box(-46,-39,92,82,12,'#963d43');box(-46,-43,92,79,12,'#f57968');
       for(const X of [-28,0,28])dot(X,-29,7,iv);
       box(-38,-15,76,45,8,ink);box(-31,-10,62,34,6,'#fbae4b');line(-24,13,24,13,5,iv);return;
     }
     if(a==='abrir'||a==='cortar'){
       if(a==='abrir'){line(-81,0,81,0,16,ink);box(-52,-20,104,40,10,grad(-20,40,'#cb7439','#ffdb93','#c57036'));line(-44,-10,44,-10,4,iv)}
       else{box(-41,-12,82,54,11,'#a69db3');box(-41,-16,82,52,11,'#d6f0ef');box(-47,-32,94,25,11,mint);line(-31,-25,27,-25,4,'#7edcc7')}
       return;
     }
     if(a==='mexer'){line(0,19,28,-42,13,ink);line(-2,18,26,-42,10,'#db8847');dot(-5,21,20,'#ab5f36',26);dot(-7,18,17,'#f1ae5b',23);return}
     if(a==='furar'){dot(0,9,45,'#4490a4',25);dot(0,3,45,'#a3e3ea',25);dot(0,0,35,'#477488',19);dot(0,5,31,iv,15);return}
     if(a==='servir'){dot(0,8,48,'#6bc4ad',28);dot(0,1,46,iv,27);path([[-19,-3],[-3,10],[22,-18]],mint,9);return}
     if(a==='crescer'){dot(0,2,40,mint);dot(0,-2,34,iv);path([[0,-25],[0,0],[19,7]],ink,6);return}
     if(a==='fruta'){cherry(-13,9,21);cherry(19,11,18);return}
     if(a==='recheio'){path([[-40,9],[10,-35],[43,-6],[43,31],[-40,31]],'#eca02b');path([[-40,9],[10,-35],[43,-6]],'#ffe88b');for(const X of [-19,21])dot(X,17,7,'#ce7c23');return}
     if(a==='manteiga'){box(-10,-50,20,62,10,berry);box(-31,0,62,35,6,'#ffa434');box(-32,-3,64,12,4,mint);return}
     if(a==='calda'||a==='fios'){
       const col=a==='fios'?'#fff7da':shades[i];
       path([[-30,-34],[30,-34],[4,35],[-4,35]],col);
       path([[-20,-27],[-8,-27],[-5,13]],'#ffffff88');box(-25,-44,50,12,6,ink);box(-8,19,16,17,5,'#88a9b9');return;
     }
     const col=a==='agua'?'#65ccf4':a==='farinha'?'#ffeac6':'#fff2ed';
     box(-30,-35,60,74,12,ink);box(-27,-33,54,68,10,col);box(-34,-41,68,16,7,a==='agua'?mint:berry);
     if(a==='graos'||a==='confeitos')for(let j=0;j<13;j++){
       const X=j*18%39-20,Y=j*23%51-19;line(X,Y,X+6,Y+4,5,a==='graos'?'#a4632e':[mint,berry,'#ffb145'][j%3]);
     }else if(a==='farinha'){
       line(0,-17,0,24,3,'#c68433');
       for(let j=0;j<3;j++)for(const side of [-1,1])line(0,j*10-3,side*10,j*10-12,5,'#dc932d');
     }else {line(-14,-16,-14,16,6,iv);dot(2,14,5,iv)}
    });
   }
   box(0,0,720,480,0,grad(0,320,'#bee6e4','#fff3db'));
   for(let x=0;x<760;x+=68)line(x,0,x,182,3,'#ffffff67');
   for(let y=44;y<185;y+=50)line(0,y,720,y,3,'#ffffff67');
   box(0,163,720,317,0,'#db9268');
   for(let j=0;j<6;j++)box(0,171+j*54,720,49,4,j%2?'#f4ba86':'#f9c892');
   for(const [x,a] of [[43,'farinha'],[677,'confeitos']]){
     box(x-36,161,72,12,6,'#985947');box(x-38,156,76,10,5,'#f4d9b2');
     tool(a,x,127,.77);
   }
   box(81,76,558,277,60,'#b26b4b');box(81,65,558,276,60,'#ffdc9f');box(92,74,536,255,52,'#f7bc79');
   box(97,79,526,245,48,'#ffd899');
   for(let j=0;j<27;j++)dot(145+j*113%428,105+j*79%193,3+j%5,'#fff5d8aa',2+j%3);
   const baking=k==='assar'&&active,served=k==='servir'||cover;
   if(baking){
     box(115,47,490,290,36,'#cf5251');box(134,61,452,256,28,ink);
     box(150,78,420,219,22,grad(78,220,'#813846','#ef7e39','#ffcd67'));
     for(let j=0;j<4;j++)line(197+91*j,96,249+91*j,96,9,'#ffe28e');
     line(162,266,558,266,9,'#dae6e7');
   }
   dot(360,271,194,'#933d2b43',40);
   if(served){
     dot(360,223,216,'#508d94',111);dot(360,214,216,iv,111);dot(360,213,199,'#84cec6',99);dot(360,212,191,'#fffbec',92);
   }
   if(n<=g.steps.indexOf('mexer')){
     const X=360+6*Math.sin(t*21);
     dot(X,222,160,'#1c8088',95);dot(X,209,160,'#46c2b8',95);
     dot(X,181,167,iv,74);dot(X,181,153,'#307f8e',63);dot(X,185,142,'#87dfcf',56);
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
     arc(X,204,84,1.21,1.9,'#99eee2',7);
   }else{
     const baked=done('assar'),roll=done('abrir'),rise=done('crescer');
     const crust=grad(-91,180,'#fff1bf','#ffc763','#e38530','#95411d');
     local(360,baking?200:206,0,baking?.84:1,()=>{
       if(!ring){
         const slice=done('cortar'),cuts=k==='cortar'&&current?.mask;
         const a=cuts?Number(seen(cuts,0)):cap(slice*2),b=cuts?Number(seen(cuts,1)):cap(slice*2-1);
         // As duas metades externas se afastam ao passar a espátula.
         const h=60-roll*23+rise*43+baked*12,r=88+roll*61+rise*9;
         for(let j=-1;j<=1;j++){
           const gap=j<0?a:j>0?b:0;
           local(j*(r*.65+21*gap),0,0,1,()=>{
             const rx=r*(.37-.055*gap);
             dot(0,14,rx,'#be7133',h);
             dot(0,4,rx,grad(-h,h*2,'#fff7d8','#ffe39f','#dd9041'),h);
             c.save();c.globalAlpha=baked;dot(0,1,rx,crust,h);c.restore();
             if(slice)for(const y of [-32,4,39]){
               line(-22,y+9,19,y-9,13,'#bf662c');line(-21,y+6,18,y-12,8,'#ffdb90');
             }
             if(done('graos'))for(let q=0;q<14;q++){
               const x=Math.sin(q*1.6+j)*27,y=q*29%107-52;
               dot(x,y-(1-done('graos'))*(100+q*9),4,q%3?iv:ink,2.5);
             }
             if(done('manteiga'))dot(-22,-4,11,'#fff2ad99',55*done('manteiga'));
           });
         }
         if(!slice)dot(0,0,r,grad(-h,h*2,'#fff8d9','#ffe2a0','#e9a551'),h);
         if(k==='recheio'&&active)for(let j=0;j<7;j++)tool(k,j*39-118,(-100+j%2*31)*(1-t),.38);
         if(k==='cortar'&&active){const u=t*2%1;tool(k,t<.5?-54:54,-130+175*u,1.4,pi/2)}
         if(k==='manteiga'&&active)tool(k,-165+330*s,-66+27*Math.sin(t*16),1.6,.25);
         if(k==='crescer'&&active)for(let i=0;i<3;i++)text('↑',-93+93*i,-71-t*49,42,mint);
       }else{
         c.save();c.scale(1,.73);
         const hole=done('furar'),r=96+roll*52;
         // Anéis concêntricos, com o centro realmente vazado.
         const band=(y,outer,inner,color)=>arc(0,y,(outer+inner)/2,0,tau,color,outer-inner);
         band(21,r,36*hole,'#ac522a');band(11,r,39*hole,'#df8131');
         band(0,r,43*hole,grad(-130,270,'#fff8d2','#ffdd8b','#efac5e'));
         c.save();c.globalAlpha=baked;band(0,r,43*hole,grad(-146,285,'#ffdb82','#ffb544','#d06b24'));c.restore();
         const glaze=done('calda');
         if(k==='calda'&&current?.marks?.length){
           const points=current.marks;
           for(let j=0;j<points.length;j++){
             const [a,b]=points[j],u=Math.atan2(b,a);
             arc(0,0,95,u-.094,u+.094,shades[f],79);
             if(j%3===0)arc(0,0,110,u-.048,u+.048,light[f],7);
           }
         }else if(glaze){
           const end=-pi/2+tau*glaze;
           arc(0,0,95,-pi/2,end,shades[f],83);
           for(let j=0;j<24*glaze;j++){
             const u=j*tau/24-pi/2;dot(125*Math.cos(u),125*Math.sin(u),13+5*Math.sin(5*u),shades[f]);
           }
           if(glaze>.06)arc(0,0,113,-pi/2,Math.min(end,4.56),light[f],7);
           if(active&&glaze<1)tool(k,95*Math.cos(end)+20,95*Math.sin(end)-64,1.7,.28);
         }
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
         if(k==='furar'&&active)tool(k,0,-100+93*w,1.65);
       }
       if(k==='fios'&&active){
         const tip=g.drawing?.fios?.at(-1);
         tool(k,(tip?.[0]??100*Math.cos(t*tau))+14,(tip?tip[1]*.73:65*Math.sin(t*tau))-43-41*s,1.3,.25);
       }
       if(k==='abrir'&&active)tool(k,0,-69+130*w,2.22);
       if(['graos','confeitos'].includes(k)&&active)tool(k,128*Math.cos(3*pi*t),-119,.93,pi+.33*Math.sin(23*t));
       if(served)for(const side of [-1,1])for(const j of [0,1]){
         const x=side*(162-37*j),y=-55-j*41;line(x-8,y,x+8,y,5,iv);line(x,y-11,x,y+11,5,iv);
       }
     });
   }
   if(cover)return;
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
     else if(k==='servir'&&!g.won)arrow(360,279,48);
     else if(!button(k)&&!d)arrow(360,334,-23);
     if((ringTask(k)||mixing(k)||brush(k)||k==='abrir'||k==='cortar')&&preview){
       box(171,317,378,20,10,iv);box(175,321,Math.max(4,370*current.progress),12,6,mint);
     }
   }
   const count=g.steps.length;
   box(360-17*count,8,34*count,40,19,iv);
   for(let j=0;j<count;j++){const x=360+(j-(count-1)/2)*34;dot(x,28,j===n?14:10,j<n?mint:j===n?berry:'#e3d7cd');if(j===n)text(n+1,x,29,17,iv)}
   if(active){
     box(172,378,376,59,28,iv);box(181,387,Math.max(2,358*s),41,21,mint);
     return;
   }
   for(let i=0;i<(k==='calda'?3:1);i++){
     const x=k==='calda'?174+i*186:360,r=k==='calda'?86:147;
     const bg=g.level===5&&k==='calda'&&i===g.orderColor?'#ffcf47':mint;
     box(x-r,355,r*2,111,27,bg);box(x-r+3,351,r*2-6,107,25,iv);
     if(k==='calda'){tool(k,x,390,.74,.29,i);text(['Morango','Chocolate','Uva'][i],x,438,23,ink)}
     else if(k==='servir'&&!g.won){
       dot(x-76,405,57,'#5cb0b4',31);dot(x-76,401,54,'#fff',29);dot(x-76,401,44,'#91ded5',23);
       text('Servir',x+54,405,28,ink);
     }else{tool(k,x-88,405,.87);text(labels[k][0],x+47,405,28,ink)}
   }
   if(d?.dish){
     // A miniatura acompanha a mão sem esconder o alvo sob o dedo.
     dot(d.x,d.y-43,62,iv,28);
     if(ring){arc(d.x,d.y-48,34,0,tau,shades[f],27);for(let i=0;i<8;i++)dot(d.x+33*Math.cos(i*.78),d.y-48+33*Math.sin(i*.78),3,iv)}
     else for(const j of [-1,0,1]){
       const x=d.x+j*33,y=d.y-53;
       dot(x,y,18,'#c87531',27);dot(x-2,y-3,14,'#f9b544',23);
       for(let i=-1;i<=1;i++)line(x-8,y+i*12+4,x+7,y+i*12-4,3,'#995136');
     }
   }else if(d&&d.pick>=0&&k!=='servir'&&!button(k)){
     if(hit(d.x,d.y)){
       const ok=k!=='calda'||g.level!==5||d.pick===g.orderColor;
       arc(d.x,d.y,35,0,tau,iv,8);arc(d.x,d.y,35,0,tau*(current.progress||1),ok?mint:berry,5);
     }
     tool(k,d.x,d.y-44,1.22,.22,Math.max(0,d.pick));
   }
 }
 return {has,create,act,prompt,resume,draw};
})();
