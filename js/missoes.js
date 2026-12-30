// A criança aponta a lanterna com qualquer distância de arrasto.
// Os alvos têm ângulos diferentes mesmo em telas muito estreitas.
const Missoes=(()=>{
 const ivory='#fff6dd',ink='#423853',sun='#ffbe3d',mint='#16ae94',coral='#ee6379',blue='#4884d2';
 const palette=[coral,blue,'#f6ae26',mint,'#9871cf'];
 const clamp=v=>Math.max(0,Math.min(1,v));
 const choose=i=>[145+i*215,394];
 const stamp=[567,366],seal=[391,376],clasp=[360,127];
 const near=(x,y,p,r)=>Math.hypot(x-p[0],y-p[1])<r;
 const onStamp=(x,y)=>near(x,y,stamp,86)||(Math.abs(x-stamp[0])<92&&y>=423&&y<=473);
 const onLetter=(x,y)=>x>=137&&x<=476&&y>=285&&y<=470;
 const onClasp=(x,y)=>near(x,y,clasp,93);
 const onClaspButton=(x,y)=>Math.abs(x-360)<178&&Math.abs(y-393)<55;
 function make(id,rand,level){
   if(id==='luz')return Bosque44.make(rand,level);
   const offset=Math.floor(rand()*3);
   const order=Array.from({length:3},(_,i)=>(i+offset)%3);
   const g={id,level,order,mission:true,n:0,clock:0,change:-2,touchTime:-3,won:false,drag:null,
     progress:0,dir:0,targets:[],selected:false,found:new Set()};
   if(id==='fios'){
     g.plugs=Array.from({length:Math.min(5,level+1)},(_,i)=>i);
     g.slots=g.plugs.slice();
     for(let i=g.slots.length-1;i>0;i--){const j=Math.floor(rand()*i);[g.slots[j],g.slots[i]]=[g.slots[i],g.slots[j]]}
     g.bulb=Math.floor(rand()*g.plugs.length);g.count=g.plugs.length+2;g.pin=-1;g.reverse=false;
   }else if(id==='garagem'){
     g.dirt=[[235,212],[448,236],[330,145],[545,217],[178,246],[406,142],[334,251]].slice(0,level+2);
     g.tyres=[[218,287],[492,287]];g.count=g.dirt.length+3;
     g.suja=g.dirt.map(()=>0);
     // Do nível 3 em diante cada roda tem o seu miolo e só serve no eixo igual.
     if(level>=3){g.miolos=[order[0],order[1]];g.fila=level%2?[1,0]:[0,1]}
   }else if(id==='pulseira'){
     const rules=[[0,1],[0,1,2],[0,0,2],[0,1,2,1],[0,1,1,2]][level-1];
     g.sequence=Array.from({length:10},(_,i)=>order[rules[i%rules.length]]);
     g.count=level+1;g.start=10-g.count;
   }else{
     // As caixas dos níveis mais altos vêm sem cor: vale só o desenho.
     g.cinza=level>=3;
     g.count=level+1;
     g.sequence=Array.from({length:g.count},(_,i)=>order[(i+Math.floor(i/3)+(level%3))%3]);
     g.houses=order.slice().reverse();
   }
   return g;
 }
 function prompt(g){
   if(g.id==='luz')return Bosque44.prompt(g);
   if(g.won)return 'Muito bem!';
   if(g.id==='fios')return g.n<g.count-2?'Arraste o fio até o desenho igual.':g.n===g.count-2?'Aperte o botão para acender a luz.':'Qual peça tem a cor da luz?';
   if(g.id==='garagem')return g.n<g.dirt.length?'Passe a esponja na lama.':g.n<g.count-1?g.miolos?'Arraste uma roda até o desenho igual.':'Arraste uma roda até cada encaixe.':'Toque no farol para testar a luz.';
   if(g.n===g.count)return g.id==='pulseira'?'Toque no coração para fechar a pulseira.':'Carimbe a carta! Toque no carimbo.';
   return g.id==='pulseira'?'Arraste a próxima peça até o ponto verde.':'Leve a caixa até a casa com o mesmo símbolo.';
 }
 function beadPos(i){
   const a=(i-4.5)*.279;
   return [360+277*Math.sin(a),48+205*Math.cos(a)];
 }
 // Miolo da roda que está na mão da criança.
 const daVez=g=>g.miolos?.[g.fila[g.n-g.dirt.length]];
 const housePos=i=>[134+226*i,201];
 function done(g){
   g.n++;g.change=g.clock;g.drag=null;g.selected=false;
   if(g.n===g.count+Number(['entregas','pulseira'].includes(g.id))){g.won=true;return 'win'}
   return 'ok';
 }
 const port=(g,i)=>236+(i-(g.plugs.length-1)*.5)*86;
 // Nas duas pontas, a peça é identificada pelo desenho e não pelo número da linha.
 function contact(g,x,y){
   if(x>175&&x<543)return;
   const right=x>=543,row=Math.round((y-236)/86+(g.plugs.length-1)*.5);
   if(row<0||row>=g.plugs.length||Math.hypot((right?608:111)-x,port(g,row)-y)>50)return;
   return {id:right?g.slots[row]:row,right};
 }
 function act(g,x,y,kind){
   if(g.id==='luz')return Bosque44.act(g,x,y,kind);
   if(g.won)return;
   if(kind==='cancel'){g.drag=null;g.selected=false;g.progress=0;if(g.id==='fios')g.pin=-1;return}
   if(kind==='start'){
     g.drag={x,y,ox:x,oy:y};

     if(g.id==='garagem'&&g.n>=g.dirt.length&&g.n<g.count-1&&Math.hypot(x-355,y-408)>83){g.drag=null;return}
   }
   const d=g.drag;if(!d)return;
   const px=d.x,py=d.y;
   d.x=x;d.y=y;g.touchTime=g.clock;
   if(g.id==='garagem'&&g.n<g.dirt.length){
     // Em telas com poucos eventos de movimento, limpe o caminho inteiro
     // que a esponja percorreu, sem pular manchas entre dois eventos.
     const ux=x-px,uy=y-py,len=ux*ux+uy*uy;
     let r;
     if(!d.scrub&&Math.hypot(x-d.ox,y-d.oy)<20){
       d.x=d.ox;d.y=d.oy;
       if(kind==='end')g.drag=null;
       return;
     }
     d.scrub=true;
     for(let i=0;i<g.dirt.length;i++){
       if(g.found.has(i))continue;
       const [a,b]=g.dirt[i],u=len?clamp(((a-px)*ux+(b-py)*uy)/len):0;
       if(Math.hypot(a-px-u*ux,b-py-u*uy)>49)continue;
       // A lama vai sumindo enquanto a esponja esfrega: uma encostada não limpa tudo.
       g.suja[i]+=Math.min(42,Math.sqrt(len));
       if(g.suja[i]<42)continue;
       g.found.add(i);(g.splashes??=[])[i]=g.clock;
       r=done(g);
     }
     g.drag=kind==='end'||g.n>=g.dirt.length?null:d;
     return r;
   }
   if(g.id==='fios'&&kind==='start'&&g.n<g.count-2){
     const source=contact(g,x,y);
     if(!source||g.found.has(source.id)){g.drag=null;g.pin=-1;return}
     g.pin=source.id;g.reverse=source.right;
   }
   if(kind!=='end')return;
   g.drag=null;
   const pick=[0,1,2].find(i=>near(d.ox,d.oy,choose(i),87));
   const moved=Math.hypot(x-d.ox,y-d.oy)>44;
   if(g.id==='fios'){
     if(g.n===g.count-2)return near(x,y,[360,332],73)?done(g):'miss';
     const target=contact(g,x,y);
     if(g.n===g.count-1)return target?.id===g.bulb?done(g):'miss';
     const pin=g.pin;g.pin=-1;
     if(!moved||pin<0)return;
     if(!target||target.right===g.reverse||g.found.has(target.id)||target.id!==pin)return 'miss';
     g.found.add(pin);g.lastWire=pin;return done(g);
   }
   if(g.id==='garagem'){
     if(g.n===g.count-1)return near(x,y,[571,226],69)?done(g):'miss';
     const k=g.tyres.findIndex((p,i)=>near(x,y,p,63)&&!g.found.has('r'+i));
     if(!moved)return;
     if(k===-1||!near(d.ox,d.oy,[355,408],83)||g.miolos&&g.miolos[k]!==daVez(g))return 'miss';
     g.found.add('r'+k);g.wheel=k;return done(g);
   }
   if(g.n===g.count){
     if(g.id==='pulseira'){
       const press=onClasp(d.ox,d.oy)&&onClasp(x,y);
       const button=onClaspButton(d.ox,d.oy)&&onClaspButton(x,y);
       return press||button?done(g):'miss';
     }
     // O carimbo pode ser levado à carta ou acionado com um toque.
     // Mantém o atalho de tocar na própria carta, mesmo longe do selo.
     const tool=onStamp(d.ox,d.oy),letter=onLetter(d.ox,d.oy);
     const tap=!moved&&(tool&&onStamp(x,y)||letter&&onLetter(x,y));
     if(tap||tool&&onLetter(x,y)){
       g.stampFrom=tool&&moved?[x,y-45]:stamp;return done(g);
     }
     return 'miss';
   }
   if(!moved)return;
   if(g.id==='pulseira'){
     if(pick==null)return;
     const slot=g.start+g.n;
     if(g.sequence[slot]!==pick||!near(x,y,beadPos(slot),92))return 'miss';
     g.from=[x,y];return done(g);
   }
   const j=[0,1,2].find(i=>near(x,y,housePos(i),110));
   if(j==null)return;
   if(!near(d.ox,d.oy,[360,386],115))return;
   if(g.houses[j]!==g.sequence[g.n])return 'miss';
   g.from=[x,y];return done(g);
 }
 function step(g,dt){
   if(g.id==='luz')return Bosque44.step(g,dt);
   g.clock+=dt;
 }
 function draw(c,g,cover){
   if(g.id==='luz')return Bosque44.draw(c,g,cover);
   const {dot,box,line,path,text,star}=Pilotos.paint(c);
   const {clock:t,n,drag:d}=g,e=clamp((t-g.change)/.43),bright=g.won;
   const place=(x,y,s,fn,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);fn();c.restore()};
   function back(a,b){
     const wash=c.createLinearGradient(0,0,0,480);wash.addColorStop(0,a);wash.addColorStop(1,b);
     box(0,0,720,480,0,wash);
   }
   function gem(i,x,y,s=1,cinza=false){
     const [coral,blue,ouro,claro]=cinza?['#8b6f62','#8b6f62','#8b6f62','#a78a7b']:[palette[0],palette[1],'#ffad24','#ffe986'];
     place(x,y,s,()=>{
       if(i!==2)dot(0,6,33,'#653e5533');else star(0,6,39,'#653e5533');
       if(i===0){dot(0,0,34,ivory);dot(0,0,29,coral);dot(-8,-9,8,'#fff9')}
       if(i===1){box(-31,-31,62,62,12,ivory);box(-26,-26,52,52,9,blue);line(-13,-14,10,-14,6,'#fff9')}
       if(i===2){star(0,0,39,ivory);star(0,0,31,ouro);star(-4,-5,11,claro)}
     });
   }
   function reward(x,y){
     for(let i=0;i<9;i++)star(x+Math.cos(i*.698)*e*77,y+Math.sin(i*.698)*e*67,12*(1-e),ivory);
   }
   const pulse=(1+Math.sin(4.5*t))/2;
   function halo(x,y,r){
     c.save();
     c.strokeStyle='#fffdf4c9';c.lineWidth=4;
     c.beginPath();c.arc(x,y,r+6+7*pulse,0,Math.PI*2);c.stroke();
     c.strokeStyle=sun;c.lineWidth=6;
     c.beginPath();c.arc(x,y,r+3*pulse,0,Math.PI*2);c.stroke();
     c.restore();
   }
   function arrow(x,y,rot=0){
     place(x,y,1,()=>{
       const a=6*pulse;
       for(const [w,col] of [[16,ink],[8,sun]]){
         line(a-19,0,a+14,0,w,col);
         path([[a+2,-13],[a+16,0],[a+2,13]],col,w);
       }
     },rot);
   }
   function check(x,y,s=1){
     place(x,y,s,()=>{
       dot(0,0,23,ivory);dot(0,0,20,mint);
       path([[-10,0],[-3,7],[11,-8]],ivory,5);
     });
   }
   if(g.id==='fios'){
     back('#80e1df','#c2eaf7');
     box(32,9,656,466,49,'#3c4672');box(32,6,656,459,49,'#526299');
     box(53,24,614,420,42,'#2d3457');
     const socket=(x,y,i,r=1)=>place(x,y,r,()=>{
       dot(0,3,40,'#191c39');dot(0,0,37,ivory);dot(0,0,30,palette[i]);
       if(i===0)dot(0,0,12,ivory);
       if(i===1)box(-12,-12,24,24,3,ivory);
       if(i===2)star(0,0,17,ivory);
       if(i===3)path([[-15,11],[0,-15],[15,11]],ivory);
       if(i===4){line(-12,0,12,0,7,ivory);line(0,-12,0,12,7,ivory)}
     });
     // A lâmpada do poste espera no meio, apagada. Cada fio ligado acende um pontinho em volta dela.
     if(n<g.plugs.length&&!cover){
       // O poste da rua, com o Vovô Airton esperando a luz voltar.
       dot(360,430,168,'#3d4778',13);box(352,300,16,128,6,'#565f8f');box(338,412,44,17,6,'#46507e');box(330,300,60,9,4,'#565f8f');
       Gente52.pessoa(c,g,'airton',276,432,126,{yaw:.5,acao:'carry',olha:.8});
       c.save();c.globalAlpha=.75;
       box(334,262,52,46,10,'#b9c6e6');for(let k=0;k<2;k++)line(336,274+k*12,384,274+k*12,4,'#2d3457');
       dot(360,214,58,'#7f8fbd');dot(360,214,52,'#5a6a9e');dot(340,193,11,'#ffffff66');
       if(Math.sin(t*2.2)>.86){line(340,214,350,214,4,'#dfe7ff');line(370,214,380,214,4,'#dfe7ff')}
       else for(const x of [345,375]){c.beginPath();c.arc(x,212,7,.2,Math.PI-.2);c.strokeStyle='#dfe7ff';c.lineWidth=4;c.stroke()}
       c.restore();
       g.plugs.forEach((_,k)=>{const a=-Math.PI/2+(k-(g.plugs.length-1)/2)*.5;star(360+88*Math.cos(a),214+88*Math.sin(a),13,k<n?sun:'#46548a')});
     }
     for(const i of g.plugs){
       const connected=g.found.has(i),pick=g.pin===i;
       const y=port(g,i),target=port(g,g.slots.indexOf(i));
       if(connected||pick||cover&&i===0){
         const fromRight=pick&&g.reverse;
         const head=fromRight?608:111,start=fromRight?target:y;
         const dest=fromRight?111:608,goal=fromRight?y:target;
         const a=pick?d?.x??head+(fromRight?-51:51):dest,b=pick?d?.y??start:goal;
         const p=head+(a-head)*.47,q=head+(a-head)*.53;
         for(const [w,col]of [[20,'#1c2442'],[12,palette[i]]]){
           c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(head,start);
           c.bezierCurveTo(p,start,q,b,a,b);c.stroke();
         }
         // Um ponto percorre o fio recém-conectado na direção da mão.
         if(connected&&g.lastWire===i&&e<1&&n<=g.plugs.length){
           const f=g.reverse?1-e:e,r=1-f;
           const u=r*r*r*head+3*r*r*f*p+3*r*f*f*q+f*f*f*a;
           const v=r*r*(r+3*f)*start+f*f*(3*r+f)*b;
           dot(u,v,10,palette[i]);dot(u,v,6,ivory);
         }
         if(pick){dot(a,b,14,ink);dot(a,b,9,ivory)}
       }
     }
     for(const i of g.plugs){
       const z=g.slots[i],expand=1.08+.05*Math.sin(t*3);
       socket(111,port(g,i),i,g.pin===i?expand:1);
       socket(608,port(g,i),z,g.pin===z?expand:1);
       if(g.found.has(z))star(660,port(g,i),12,sun);
     }
     if(n>=g.count-2||cover){
       Gente52.pessoa(c,g,'airton',207,462,136,{yaw:.5,acao:'wave',olha:.7,capa:cover});
       const on=n===g.count-1||bright||cover;
       box(243,44,234,395,57,'#53679d');box(255,52,210,376,49,'#364477');
       if(on)dot(360,153,90+4*Math.sin(t*5),palette[g.bulb]+'50');
       box(326,180,68,60,13,ivory);for(let k=0;k<3;k++)line(325,209+k*10,394,209+k*10,5,ink);
       dot(360,145,70,on?palette[g.bulb]:'#c9dbec');dot(334,117,16,'#ffffff94');
       if(on)socket(360,145,g.bulb,.82);
       if(!on)halo(360,332,69);
       dot(360,341,58,ink);dot(360,332,57,on?mint:coral);dot(360,332,33,ivory);dot(360,332,24,on?mint:coral);
       line(360,292,360,328,16,on?mint:coral);line(360,295,360,328,8,ivory);
       if(on&&!cover){
         check(360,332,1.4);
         if(!bright&&t-g.change>3){
           const left=port(g,g.bulb),right=port(g,g.slots.indexOf(g.bulb));
           halo(111,left,41);halo(608,right,41);
           arrow(208,left,Math.PI);arrow(512,right);
         }
       }
     }
   }else if(g.id==='garagem'){
     back('#bceaf9','#ffefd9');
     for(let j=0;j<6;j++)box(86,28+j*42,548,36,9,'#f7faff');
     for(const x of [44,630])box(x,10,45,319,12,'#339ca5');
     box(0,288,720,192,0,'#79b6c9');
     const lamp=n===g.count-1||bright;
     // Farol testado, o carro treme, recua um tiquinho e sai da garagem.
     const saindo=bright?clamp((t-g.change-.3)/.95):0,vai=saindo<.22?-16*Math.sin(Math.PI*saindo/.22):900*((saindo-.22)/.78)**2;
     c.save();c.translate(vai,bright&&saindo<.3?2*Math.sin(t*60):0);
     if(saindo>.2)for(let j=0;j<6;j++)dot(80-j*26,300-j%3*13,(20-j*2)*Math.sin(Math.PI*saindo),'#ffffffb0');
     dot(349,318,270,'#39537456',25);
     box(193,83,298,174,71,'#6b89a5');box(200,81,284,169,64,'#ffffff');
     box(217,100,248,126,51,'#467297');
     for(const x of [237,375])line(x,151,x+37,114,10,'#8ac9e3');
     box(331,93,19,97,8,'white');
     box(113,182,491,116,39,'#4c6991');box(111,175,491,109,35,'#fffdf8');
     box(111,249,491,30,11,'#cce6ef');box(118,198,33,25,9,coral);
     for(let x of [265,407])box(x,195,32,9,4,'#39557f');
     line(340,183,340,266,4,'#b9d8e0');
     if(lamp)path([[561,219],[718,150],[718,305],[561,230]],bright?'#fff58d':'#ffffff88');
     dot(571,226,26,ink);dot(571,226,21,bright?'#fffb8e':'#ffc95b');
     if(lamp){
       star(571,226,20+Math.sin(t*5)*5,ivory);
       if(!bright){halo(571,226,36);arrow(571,145,Math.PI/2)}
     }
     const giro=Math.max(0,vai)/52;
     // A Tia Debs lava e aperta parafusos. O Kurt espera o carro sair.
     Gente52.pessoa(c,g,'debs',54,384,190,{yaw:.5,acao:'dj',capa:cover});
     Gente52.pessoa(c,g,'kurt',664,384,112,{yaw:-.5,capa:cover});
     function wheel(x,y,m){
       dot(x,y,52,'#282e4b');dot(x,y,38,'#49536e');dot(x,y,29,'#dce6e9');
       if(m!=null)return gem(m,x,y,.72);
       for(let j=0;j<5;j++)dot(x+18*Math.cos(j*1.257),y+18*Math.sin(j*1.257),5,'#7793ad');
       dot(x,y,9,blue);
     }
     g.tyres.forEach(([x,y],i)=>{
       dot(x,y,55,'#6d849b');dot(x,y,31,'#cddfe4');
       if(g.found.has('r'+i)||cover){
         const spin=g.wheel===i&&!bright?1-e:0;
         place(x,y-12*Math.sin(spin*Math.PI),1+.12*Math.sin(spin*Math.PI),()=>wheel(0,0,g.miolos?.[i]),spin*2.8+giro);
       }else if(n>=g.dirt.length){
         dot(x,y,42+3*Math.sin(t*4),sun);dot(x,y,32,ivory);if(g.miolos)gem(g.miolos[i],x,y,.72);else dot(x,y,15,blue);
       }else if(g.miolos)gem(g.miolos[i],x,y,.6);
     });
     c.restore();
     if(n<g.dirt.length||e<1&&n===g.dirt.length){
       g.dirt.forEach(([x,y],k)=>{
         if(!g.found.has(k)){const z=1-.55*(g.suja?.[k]||0)/42;for(let j=0;j<6;j++)dot(x+15*z*Math.cos(2*j),y+13*z*Math.sin(2*j),(11+j*2)*z,'#ac7047');if(z<1)for(let j=0;j<5;j++)dot(x+30*Math.cos(j*1.3),y+22*Math.sin(j*1.3),8+j%3*3,'#f3fdffcc')}
         else if(g.splashes?.[k]!=null){
           const q=clamp((g.clock-g.splashes[k])/.5);
           if(q<1)for(let j=0;j<7;j++){
             const a=x+49*q*Math.cos(j),b=y+40*q*Math.sin(j)-18*q;
             dot(a,b,13*(1-q),'#edfbff');dot(a-1,b,10*(1-q),'#98e3f6');
           }
           else star(x,y,6+2*Math.sin(t*4+k),'#a0e2ee');
         }
       });
       place(d?.x||355,d?.y||401,1,()=>{box(-57,-25,114,59,16,'#d48732');box(-57,-33,114,55,16,sun);for(let k=0;k<5;k++)dot(k*18-36,8-7*(k%3),6,'#ffe294');for(let k=0;k<4;k++)dot(k*25-35,-26,15,'#fff9')},-.13);
     }else if(!lamp)wheel(d?.x||355,d?.y||408,daVez(g));
   }else if(g.id==='pulseira'){
     back('#fbccdb','#e3bcff');
     // Mesa do ateliê da Tia Mariana: botões e novelos em volta da pulseira.
     const K=Gente52.coisas(c);
     for(let j=0;j<8;j++)K.botao([20,24,18,22,700,698,702,697][j],[40,120,200,280,60,140,220,296][j],15,palette[j%5]);
     K.novelo(42,452,.9,coral);K.novelo(684,452,.9,blue);
     box(42,18,636,304,57,'#b474a3');box(42,12,636,301,57,ivory);
     dot(360,159,178,'#fbe5da',75);
     const row=Array.from({length:10},(_,i)=>beadPos(i)),closing=n>=g.count;
     if(closing){
       const join=bright?1:e;
       for(const i of [0,9]){
         const [x,y]=row[i],dir=i===0?1:-1;
         const endX=x+(360-x)*join;
         c.beginPath();c.moveTo(x,y);
         c.quadraticCurveTo(x+dir*94*join,y+(34-y)*join,endX,y+join*(127-y));
         c.strokeStyle='#c2843a';c.lineWidth=13;c.stroke();
         c.strokeStyle='#ffe18c';c.lineWidth=7;c.stroke();
       }
     }
     // Ela abre espaço para o coração quando chega a hora de fechar.
     Gente52.pessoa(c,g,'mariana',closing?218:360,closing?196:200,closing?142:160,{yaw:closing?.4:0,acao:'dj',capa:cover});
     path(row,'#e19e5b',9);
     const here=Math.min(10,g.start+n);
     for(const [i,[x,y]] of row.entries()){
       if(i<here){
         const k=g.sequence[i],u=!bright&&i===here-1?1-e:0,a=g.from||choose(k);
         gem(k,x+u*(a[0]-x),y+u*(a[1]-y)-55*Math.sin(u*Math.PI),.83);
       }else{
         if(i===here)halo(x,y,34);
         dot(x,y,29,i===here?'#54c2ab':'#c7aad0');dot(x,y,23,ivory);
         if(i===here)text('?',x,y,34);
       }
     }
     const i=here-1;if(i>=0&&!bright)reward(...row[i]);
     if(!closing){
       for(let j=0;j<3;j++){
         const [x,y]=choose(j);
         if(!cover&&!d&&j===g.sequence[here]&&t-Math.max(g.touchTime,g.change,0)>4)halo(x,y,68);
         dot(x,y+9,65,'#ab6bae',58);dot(x,y,65,ivory,58);gem(j,x,y,1.19);
       }
       if(d){const k=[0,1,2].find(j=>near(d.ox,d.oy,choose(j),87));if(k!=null)gem(k,d.x,d.y)}
     }else{
       const [X,Y]=clasp,pressed=d&&onClasp(d.ox,d.oy);
       if(!bright)halo(X,Y,72);
       const s=bright?1+.17*Math.sin(Math.PI*e):(pressed ? .92 : 1+.045*pulse);
       place(X,Y,s,()=>{
         dot(0,5,65,'#aa5075');dot(0,0,64,sun);dot(0,0,56,ivory);
         // O fecho é uma peça de joia, sem depender de glifos da fonte.
         c.beginPath();c.moveTo(0,41);
         c.bezierCurveTo(-83,-11,-29,-65,0,-29);
         c.bezierCurveTo(29,-65,83,-11,0,41);
         c.fillStyle=bright?mint:'#ef356a';c.fill();
         if(bright)path([[-19,-3],[-6,10],[18,-15]],ivory,9);
         else dot(-20,-22,9,'#ff9cc2',6);
       });
       if(bright)reward(X,Y);
       else arrow(487,132,Math.PI);
       box(190,356,340,88,31,'#8d527d');box(190,347,340,88,31,bright?mint:ink);
       text(bright?'FECHOU!':'FECHAR PULSEIRA',360,392,bright?36:26,ivory);
     }
   }else{
     back('#81d5f5','#fff8dc');
     for(let j=0;j<7;j++)dot(j*117,265,100,'#6ebc8f',80);
     box(0,250,720,230,0,'#9ed578');box(0,338,720,115,0,'#efbf8d');
     for(let i=0;i<3;i++){
       const [x,y]=housePos(i),k=g.houses[i],z=g.sequence[n-1]===k?(1-e)*Math.sin(Math.PI*e)*30:0;
       place(x,y-z,1,()=>{
         box(-78,-72,156,134,11,'#ba7e60');box(-78,-79,156,132,10,ivory);
         box(40,-120,22,64,4,'#bc604f');path([[-101,-63],[0,-144],[101,-63],[101,-48],[-101,-48]],ink);
         path([[-101,-73],[0,-151],[101,-73],[101,-55],[-101,-55]],palette[k]);
         box(-34,-33,68,92,14,'#9f6651');box(-29,-27,58,80,13,'#da9761');
         for(let j of [-1,1]){box(j*55-14,-26,28,37,5,'#8bcaeb');line(j*55,-26,j*55,11,3,ivory);line(j*55-14,-8,j*55+14,-8,3,ivory)}
         // Quem mora ali abre a porta e agradece com um pulinho.
         const abre=g.sequence[n-1]===k&&n>0&&t-g.change<1.5&&!cover?Math.sin(Math.PI*clamp((t-g.change-.25)/1.2)):0;
         if(abre>0){
           const u=Math.min(1,abre*1.7);
           c.save();c.beginPath();c.roundRect(-29,-27,58,80,13);c.clip();
           box(-29,-27,58,80,0,'#5d3a45');
           if(typeof Bonecos!=='undefined')Objetos.fit(c,Bonecos.pet(['joe','una','teslinha'][k],.15,Number(Math.sin(t*14)>0)),0,20+44*(1-u)-6*Math.abs(Math.sin(t*9)),72,72);
           c.restore();
           box(-29,-27,58*(1-u)+5,80,8,'#c98653');
         }else gem(k,0,2,.78);
         box(-49,54,98,10,4,'#ffe8b4');
       });
     }
     const parcel=(x,y,k,scale)=>place(x,y,scale,()=>{
       box(-67,-40,134,94,7,'#9b5543');box(-67,-44,134,90,7,'#e69e5c');box(-71,-50,142,20,6,'#ffc681');box(-12,-50,24,96,4,'#fff1b0');gem(k,0,4,.85,g.cinza&&!cover);
     });
     // As caixas saem da caçamba. Na hora da carta a caminhonete dá a vez para a mesa.
     const partiu=n>=g.count?clamp((t-g.change-.35)/.9)**2:0;
     if(partiu<1){
       const im=Familia.prop('pickup',0),k=6.7,X=273-720*partiu,Y=440;
       const fig=im.large?.(480)||im;
       dot(X,Y+4,190,'#7a4b3b44',15);c.drawImage(fig,X-fig.ox*k,Y-fig.oy*k,fig.w*k,fig.h*k);
     }
     Gente52.pessoa(c,g,'vitorio',66,462,172,{yaw:.5,acao:'carry',capa:cover});
     for(let i=0;i<g.count;i++)star(360+(i-(g.count-1)/2)*49,29,19,i<n?sun:'#5086ae');
     if(n&&n<=g.count&&e<1){
       const k=g.sequence[n-1],[x,y]=housePos(g.houses.indexOf(k));
       const [a,b]=g.from||[360,386];
       parcel(a+(x-a)*e,b+(y-b)*e-31*Math.sin(e*Math.PI),k,1-.84*e);reward(x,y);
     }
     if(n>=g.count){
       const [X,Y]=seal,[A,B]=stamp;
       const held=d&&onStamp(d.ox,d.oy),hover=held&&onLetter(d.x,d.y);
       const stampTool=(x,y,s,tilt)=>place(x,y,s,()=>{
         // Cabo de madeira, base e almofada de tinta.
         box(-53,34,106,19,7,ink);box(-58,19,116,25,9,'#74394b');
         box(-55,16,110,20,7,'#d37238');box(-50,19,100,6,3,'#ffb76e');
         box(-18,-32,36,51,10,'#922a50');box(-11,-28,20,42,9,'#ec3f62');
         dot(0,-27,37,'#85294f',33);dot(0,-32,34,'#ed3052',30);
         dot(-14,-47,8,'#ffafaa',4);star(0,-31,18,ivory);
       },tilt);
       box(145,303,320,160,21,'#94614f');box(145,295,320,160,21,'#fffdf0');
       for(let i=0;i<11;i++){
         const x=170+i*26;
         for(const y of [307,443])line(x,y,x+5,y-4,6,i%2?blue:coral);
       }
       text('VOVÔ',238,351,32,ink);
       line(188,384,298,384,8,'#c4977c');line(188,405,271,405,8,'#e6c0a5');
       dot(X,Y,57,hover?'#93f2be':'#ffead0');
       if(!bright){
         for(let i=0;i<18;i++){
           const a=i*Math.PI/9;
           dot(X+53*Math.cos(a),Y+53*Math.sin(a),4.4,hover?'#14735e':'#b45839');
         }
         star(X,Y,32,hover?'#178466':'#c57a4c');
         if(!held){
           dot(A,B,76,ivory);halo(A,B,78);
           arrow(472,375,Math.PI);
           stampTool(A,B-5*pulse,1,-.08);
         }else{
           dot(A,B,61,'#ffffff52');
           stampTool(d.x,d.y-45,1.05,hover?0:-.1);
         }
         box(A-88,422,176,47,18,ink);text('CARIMBO',A,445,26,ivory);
       }else{
         // Leve o carimbo até o alvo, pressione e revele o selo.
         const [a,b]=g.stampFrom||stamp,h=clamp(e/.48),lift=clamp((e-.56)/.44);
         if(h>=.96){
           place(X,Y,1+.1*Math.sin(lift*Math.PI),()=>{
             for(let i=0;i<16;i++)dot(47*Math.sin(i*Math.PI/8),47*Math.cos(i*Math.PI/8),9,'#a42b4c');
             dot(0,0,51,'#ec4163');dot(0,0,43,ivory);dot(0,0,38,'#e22c53');
             star(0,0,31,ivory);
           },-.17);
           check(A,B,2.1);reward(X,Y);
         }
         if(lift<1)stampTool(a+(X-a)*h,b+(Y-48-b)*h-61*Math.sin(h*Math.PI)-68*lift,1-lift,-.12*(1-h));
       }
     }else{
       const held=d&&Math.hypot(d.ox-360,d.oy-386)<115;
       if(!cover&&!held&&t-Math.max(g.change,0)>3.8){
         const [x,y]=housePos(g.houses.indexOf(g.sequence[n]));
         halo(x,y,38);
       }
       parcel(held?d.x:360,held?d.y:384+Math.sin(t*3)*4,g.sequence[n],held?1.08:1);
     }
   }
 }

 function gesto(g){
   if(g.won)return null;
   if(g.id==='luz')return Bosque44.gesto(g);
   const {n}=g;
   if(g.id==='fios'){
     if(n===g.count-2)return [[360,332]];
     if(n===g.count-1)return [[111,port(g,g.bulb)]];
     const i=g.plugs.find(i=>!g.found.has(i));
     return [[111,port(g,i)],[608,port(g,g.slots.indexOf(i))]];
   }
   if(g.id==='garagem'){
     if(n<g.dirt.length){const [x,y]=g.dirt.find((_,i)=>!g.found.has(i));return Guia47.esfregar([x,y],30,3)}
     if(n===g.count-1)return [[571,226]];
     return [[355,408],g.tyres.find((_,i)=>!g.found.has('r'+i)&&(!g.miolos||g.miolos[i]===daVez(g)))];
   }
   if(n===g.count)return [g.id==='pulseira'?clasp:stamp];
   if(g.id==='pulseira')return [choose(g.sequence[g.start+n]),beadPos(g.start+n)];
   return [[360,386],housePos(g.houses.indexOf(g.sequence[n]))];
 }
 return {make,prompt,act,step,draw,beadPos,housePos,gesto};
})();
