// O percurso e o controle usam as mesmas coordenadas lógicas, seja qual for o tablet.
const Pilotos=(()=>{
 const pi=Math.PI,tau=pi*2,ink='#393553',iv='#fff9e2',gold='#ffbf34',red='#f45157';
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 const dist=(x,y,p)=>Math.hypot(x-p[0],y-p[1]);
 // Voltas contínuas. As duas meias-luas têm o mesmo raio e a mesma
 // tangente das retas. A paisagem deforma a volta toda sem criar quinas.
 function course(car,level,reverse,flip){
   const gates=level+3,r=car?73:76,half=[89,128,158,186,207][level-1],
     arc=pi*r,full=2*arc+4*half,parts=40;
   const sample=t=>{
     const d=((t+(car?0:.045))*full+arc/2)%full;
     let x,y;
     if(d<arc){
       const a=d/r;x=-half-r*Math.sin(a);y=r*Math.cos(a);
     }else if(d<arc+2*half){x=-half+d-arc;y=-r}
     else if(d<2*arc+2*half){
       const a=(d-arc-2*half)/r;x=half+r*Math.sin(a);y=-r*Math.cos(a);
     }else{x=half-(d-2*arc-2*half);y=r}
     const v=x/(half+r);
     if(level===1)y*=1-.15*v*v;
     if(level===2)y+=14*Math.sin(v*2);
     if(level===3)y+=14*Math.cos(v*3.4)*(car?1:-1);
     if(level===4)y+=16*Math.sin(4.7*v)*(car?1:-1);
     if(level===5)y*=1-.20*Math.cos(v*5.8)*(car?1:-1)*(1-v**6);
     return [360+(flip?-x:x),155+y];
   };
   const track=Array.from({length:gates*parts},(_,i)=>sample(i/(gates*parts)));
   if(reverse)track.push(...track.splice(1).reverse());
   track.push(track[0]);
   const lanes=Array.from({length:gates},(_,i)=>track.slice(i*parts,i*parts+parts+1));
   return {lanes,pts:track.filter((p,i)=>i%parts===0)};
 }
 // O centro do percurso fica livre para o controle assistido. Nas laterais,
 // tocar um obstáculo amortece o movimento e inclina o objeto por um instante.
 function playground(g){
   const items=[];
   function at(j,type,side=0,part=.5){
     const lane=g.lanes[j],i=Math.round((lane.length-1)*part);
     const [u,v]=lane[i-1],[p,q]=lane[i+1],a=Math.atan2(q-v,p-u);
     const x=lane[i][0]-side*Math.sin(a);
     let y=lane[i][1]+side*Math.cos(a);
     if(!g.car&&type==='post')y=clamp(y,31,276);
     items.push({x,y,a,type,t:-10,contact:false});
   }
   if(g.level>=2)at(0,'lift',0,.48);
   if(g.level>=3)at(2,'post',31);
   if(g.level>=4){
     at(3,'lift',0,.4);at(5,'post',-31);
   }
   if(g.level>=5){
     at(1,'post',-31);at(6,'post',31);at(6,'post',-31);
     at(4,'lift',0,.41);
   }
   return items;
 }
 const stick=[103,393],turbo=[625,393];
 function create(id,random=Math.random,level=1){
   const car=id==='pista';
   const {pts,lanes}=course(car,level,random()<.5,random()<.5);
   const [x,y]=pts[0],[p,q]=lanes[0][1];
   const g={id,level,car,x,y,pts,n:0,t:0,speed:0,angle:Math.atan2(q-y,p-x),won:false,
    steer:null,power:null,pedal:false,aim:null,field:null,arrow:false,dx:0,dy:0,lanes,path:null,pulse:0,progress:0,release:null,
    jump:-10,bump:-10,bank:0,rotor:0,height:0,compress:0,off:false};
   g.props=playground(g);
   return g;
 }
 function lift(g){
   const air=g.car?.52:.74,phase=(g.t-g.jump)/air;
   g.height=phase<1?4*phase*(1-phase)*(g.car?15:22):0;
   g.compress=phase>=1&&phase<1.32?Math.sin((phase-1)*pi/.32):0;
 }
 function touchProps(g){
   for(const o of g.props){
     const distance=Math.hypot(g.x-o.x,g.y-o.y);
     const ramp=o.type==='lift';
     if(distance>(ramp?34:32))o.contact=false;
     if(o.contact||distance>(ramp?19:23)||!g.speed)continue;
     o.contact=true;
     if(!ramp&&g.height>8)continue;
     o.t=g.t;
     if(ramp)g.jump=g.t;
     else{
       g.bump=g.t;
       g.speed*=.45;
     }
   }
 }
 function stop(g){
   g.release=g.aim=g.path=g.field=g.steer=g.power=null;g.arrow=g.pedal=false;g.dx=g.dy=g.speed=0;
 }
 function point(g,x,y){
   const end=g.pts[g.n+1];
   // Inclui a ponta da bandeira ao vento no alvo de toque.
   const flag=g.car&&x>=end[0]&&x<=end[0]+39&&y>=end[1]-53&&y<end[1];
   if(dist(x,y,end)>54&&!flag&&!g.lanes[g.n].some(p=>dist(x,y,p)<19)){
     g.path=null;g.aim=[clamp(x,41,679),clamp(y,48,275)];return;
   }
   g.aim=end;
   // Ao tocar no número, entre na curva pelo ponto mais próximo. Um toque
   // fora da pista continua dando à criança um destino livre para explorar.
   const lane=g.lanes[g.n];
   let k=0;
   for(let i=1;i<lane.length;i++)if(dist(g.x,g.y,lane[i])<dist(g.x,g.y,lane[k]))k=i;
   g.path={lane,k};
 }
 function input(g,x,y,kind,finger=1){
   if(g.won)return;
   if(kind==='end'||kind==='cancel'){
     if(finger===g.release)g.release=null;
     if(finger===g.steer){g.steer=null;g.dx=g.dy=g.speed=0}
     if(finger===g.power){
       g.power=null;
       if(g.pedal){g.pedal=false;g.aim=g.path=null;g.speed=0}
     }
     if(finger===g.field){
       g.field=null;g.arrow=false;
       g.aim=g.path=null;g.speed=0;
     }
     return;
   }
   // Evita que o mesmo dedo parado ou escorregando dispare a próxima curva.
   if(g.release!==null)return;
   if(kind==='start'){
     if(dist(x,y,turbo)<=81&&g.power==null){
       g.power=finger;
       // Um dedo percorre uma curva por vez. Tocar no volante assume a direção.
       if(g.steer===null&&g.field===null&&!g.aim){
         point(g,...g.pts[g.n+1]);g.pedal=true;
       }
       return;
     }
     if(g.steer!=null||g.field!=null)return;
     if(y<311){g.pedal=false;g.field=finger;point(g,x,y);return}
     // A seta maior oferece uma alternativa ao toque em um alvo pequeno.
     if(y>=370&&y<=463&&Math.abs(x-360)<=111){
       g.pedal=false;g.field=finger;g.arrow=true;point(g,...g.pts[g.n+1]);return;
     }
     if(dist(x,y,stick)>98)return;
     g.pedal=false;g.steer=finger;g.aim=g.path=null;
   }
   if(g.field===finger){if(!g.arrow&&y<310)point(g,x,y);return}
   if(g.steer!==finger)return;
   const a=x-stick[0],b=y-stick[1],m=Math.hypot(a,b);
   const s=m<8?0:Math.min(1,m/54)/m;
   g.dx=a*s;g.dy=b*s;
 }
 // O percurso assistido só avança enquanto a criança mantém o dedo no controle.
 function step(g,dt){
   if(g.won)return;
   dt=clamp(dt,0,.05);g.t+=dt;
   g.pulse=Math.max(0,g.pulse-dt);
   lift(g);
   if(!g.car)g.rotor=(g.rotor+dt*(g.height*.36+g.speed*.022+13))%tau;
   if(!g.aim&&!g.dx&&!g.dy)g.bank*=Math.exp(-dt*8);
   // Soltar a poucos pixels do arco não pode ativar a tolerância de direção
   // livre. Sem movimento intencional não há avanço nem crédito de passagem.
   if(dt===0)return;
   if(!g.aim&&!g.dx&&!g.dy){g.speed=0;return}
   let x=g.dx,y=g.dy,assist=Infinity;
   // Soltar o pedal ou alcançar a bandeira estaciona o veículo.
   const fast=g.power!==null&&(g.steer!==null||!!g.aim);
   if(g.aim){
     assist=dist(g.x,g.y,g.aim);
     if(assist<.01&&!g.path){g.aim=g.path=null;g.speed=0;return}
     else {
       let target=g.aim;
       if(g.path){
         const {lane}=g.path;
         while(g.path.k<lane.length-1&&dist(g.x,g.y,lane[g.path.k])<(fast?27:21))g.path.k++;
         target=lane[g.path.k];
       }
       const length=dist(g.x,g.y,target)||1;
       x=(target[0]-g.x)/length;y=(target[1]-g.y)/length;
     }
   }
   const force=Math.hypot(x,y);
   const desired=force?Math.atan2(y,x):g.angle;
   const turn=Math.atan2(Math.sin(desired-g.angle),Math.cos(desired-g.angle));
   const rate=g.car?7:10;
   g.bank+=(clamp(turn*9,-1,1)-g.bank)*(1-Math.exp(-dt*6));
   g.angle+=clamp(turn,-dt*rate,dt*rate);
   // Freio suave ao se aproximar do alvo. Fora do asfalto, a grama
   // oferece resistência e deixa a criança recuperar o volante.
   const drag=g.t-g.bump<.32 ? .42 : (!g.path&&g.off&&g.car ? .72 : 1);
   const speed=(fast?218:151)*(fast?1:force)*(g.car?Math.max(0,Math.cos(turn)):1)
      *drag*(g.path?clamp((assist+19)/60,.55,1):1);
   g.speed+=(speed-g.speed)*(1-Math.exp(-dt*(speed===0?22:11)));
   let d=Math.min(assist,g.speed*dt);
   if(g.car&&Math.abs(turn)>1)d=0;
   const angle=g.car?g.angle:desired;
   g.x=clamp(g.x+Math.cos(angle)*d,41,679);g.y=clamp(g.y+Math.sin(angle)*d,48,275);
   touchProps(g);
   if(d===0)return;
   const gate=g.pts[g.n+1];
   // Mede a posição real na curva, e não a amostra futura para onde o
   // piloto automático aponta. O indicador não some quando a criança pausa.
   const lane=g.lanes[g.n];
   let nearest=Infinity,fraction=0;
   for(let j=1;j<lane.length;j++){
     const [a,b]=lane[j-1],dx=lane[j][0]-a,dy=lane[j][1]-b;
     const v=clamp(((g.x-a)*dx+(g.y-b)*dy)/(dx*dx+dy*dy),0,1);
     const d2=(g.x-a-v*dx)**2+(g.y-b-v*dy)**2;
     if(d2<nearest){nearest=d2;fraction=(j-1+v)/(lane.length-1)}
   }
   g.progress=Math.min(.97,fraction);
   // Histerese evita a seta piscando quando o carro segue rente à borda.
   const limit=g.off?39:47;
   g.off=nearest>limit*limit&&!g.lanes.some(curve=>curve.some(p=>
      (g.x-p[0])**2+(g.y-p[1])**2<limit*limit));
   if(dist(g.x,g.y,gate)<(g.path?3:g.car?42:46)){
     if(g.path){
       g.release=g.pedal?g.power:g.field;
       g.pedal=false;g.aim=g.path=null;g.speed=0;
     }
     if(g.release!==null){
       g.x=gate[0];g.y=gate[1];
     }
     g.n++;g.reached=g.t;g.pulse=.74;g.progress=0;
     if(g.n===g.pts.length-1){stop(g);g.won=true;return 'win'}
     return 'ok';
   }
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
 function terrain(c,g){
   const {dot,line,box,path,star}=paint(c);
   const points=g.pts;
   // A fita e a assistência compartilham exatamente os mesmos nós.
   // Um só traçado fechado, sem emenda visível na primeira curva.
   function track(w,col,dy=0){
     c.beginPath();c.moveTo(points[0][0],points[0][1]+dy);
     for(const lane of g.lanes)for(let j=1;j<lane.length;j++){
       const [x,y]=lane[j];
       c.lineTo(x,y+dy);
     }
     c.closePath();c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.stroke();
   }
   const night=g.level===5,cold=g.level===4,fall=g.level===3,beach=g.level===2;
   const [grass,grass2,day,day2,leaf]=[
     ['#62c191','#caea92','#6dc6f7','#e2f6ed','#399d6e'],
     ['#249fc2','#a1e8d6','#70c9ea','#ffe4ab','#57b672'],
     ['#efaa5d','#ffe7a6','#ff956f','#ffe2ac','#ce6e41'],
     ['#9dcfdf','#edf8ff','#75aade','#daf7ff','#418fa0'],
     ['#202856','#405585','#37346e','#c386b0','#385887']
   ][g.level-1];
   c.fillStyle=wash(c,0,306,g.car?grass:day,g.car?grass2:day2);c.fillRect(0,0,720,480);
   const shade=night?'#10254e66':'#07435e26';
   if(!g.car){
     // Montanhas em planos sucessivos, recortadas pelo gramado.
     const sx=night?606:92;
     dot(sx,44,45,'#fff9d526');dot(sx,44,26,night?iv:'#ffe996');
     if(night)dot(sx+12,35,25,'#574578');
     for(const x of [201,488]){
       dot(x,40,45,'#fffcf789',6);dot(x-6,35,18,'#fffcf789',12);
     }
     const ridge=night?['#755c93','#4c497d','#313c69']:cold?['#b7d7ee','#84b1d6','#5088ac']:fall?['#efa787','#c18175','#8b6579']:['#a6dbce','#68b6b6','#488b9d'];
     for(const [i,col] of ridge.entries())for(let j=0;j<6;j++){
       const x=j*177+((i*43)%120)-90,y=41+27*i+(j%3)*12;
       path([[x-131,169],[x,y],[x+128,169]],col);
       path([[x-131,169],[x,y],[x-10,169]],'#ffffff2b');
       if(cold&&y<130)path([[x-26,y+.2*(169-y)],[x,y],[x+26,y+.2*(169-y)],[x+4,y+11],[x,y+16],[x-11,y+12]],iv);
     }
     c.fillStyle=wash(c,122,310,grass,grass2);
     c.beginPath();c.moveTo(0,158);c.quadraticCurveTo(352,90,720,158);
     c.lineTo(720,324);c.lineTo(0,324);c.fill();
     // A pista de voo é uma só fita, com sombra projetada no terreno.
     track(13,shade,22);track(5,night?'#adcfff9f':'#26789780',2);track(4,'#fffff6bf');
   }else{
     if(beach){
       dot(360,149,118,'#71dacf',64);dot(360,149,105,'#54c9ce',56);
       track(163,'#c3ffefbb');track(148,'#fff5d1');track(140,'#ffd996');
     }else if(night){
       for(let i=0;i<11;i++){
         const x=(83+i*97)%720,y=22+i*47%248;
         dot(x,y,5,'#ccf0ff20');dot(x,y,1.7,'#9ddfff');
       }
     }
     const road=78;
     track(road+12,shade,6);track(road+6,night?'#89efee':'#f8f0d1');
     track(road-2,night?'#485985':'#626e89');track(road-12,night?'#515d8d':'#727f96');
     // Apenas um risco acetinado no centro. A direção fica no painel.
     track(3,'#fffbe431');
     const [x,y]=points.at(-1),[a,b]=g.lanes[0][1];
     c.save();c.translate(x,y);c.rotate(Math.atan2(b-y,a-x));
     for(let i=-1;i<=0;i++)for(let j=-4;j<4;j++)box(i*8,j*8,8.4,8.4,0,(i+j)%2?'#33405e':iv);
     c.restore();
   }
   // Folhagem nas bordas, sempre distante dos controles e dos alvos.
   function tree(x,y,r){
     const wide=g.car?1:.64;
     c.save();c.translate(x,y);c.scale(r/23,r/23);
     dot(7,10,25,shade,wide*20);
     if(!g.car)box(-4,-12,8,22,2,'#875446');
     dot(0,g.car?0:-17,22,night?'#1c3459':fall?'#bf6237':cold?'#4d93ae':'#2f8666',21);
     dot(-3,g.car?-4:-22,18,leaf,18);
     dot(-6,g.car?-8:-26,13,night?'#5187ac':cold?iv:fall?'#ffac44':'#95db77',13);
     dot(-12,g.car?-11:-29,5,'#ffffff49',4);c.restore();
   }
   if(!beach||!g.car){
     for(const [x,y,r] of [[28,268,24],[51,284,16],[682,269,28],[707,245,15]])tree(x,y,r);
     if(g.car)for(const [x,y,r] of [[28,38,27],[57,22,14],[678,29,19],[702,44,24]])tree(x,y,r);
   }else{
     for(const [x,y] of [[46,54],[580,286],[705,116]]){
       line(x-30,y,x+22,y,3,'#fff7');line(x,y-8,x+32,y-8,3,'#fff6');
     }
   }
   if(!g.car){
     const [x,y]=g.pts[0];
     dot(x,y+23,34,shade,11);dot(x,y+20,31,iv,11);dot(x,y+20,26,'#27798b',8);
     for(const dx of [-6,6])line(x+dx,y+16,x+dx,y+24,3,iv);
     line(x-6,y+20,x+6,y+20,2,iv);
   }
   if(g.car){
    // As figuras centrais ajudam a reconhecer o nível sem ler o nome.
    const x0=360,y0=cold?161:151;
    if(g.level===1){
      // Troféu no gramado central, fora da área que o carro precisa cruzar.
      dot(x0+2,y0+22,33,'#164e5542',8);
      for(const side of [-1,1]){
        const x=x0+19*side;
        dot(x,y0-4,11,'#c67735');dot(x,y0-5,11,'#fff2af');dot(x,y0-5,6,'#8fd584');
      }
      box(x0-5,y0+5,10,13,2,'#db7a29');
      box(x0-15,y0+15,30,8,3,ink);box(x0-10,y0+14,20,6,2,gold);
      box(x0-18,y0-17,36,30,14,'#c96623');box(x0-18,y0-18,36,28,14,gold);
      box(x0-20,y0-20,40,6,3,'#ffef99');star(x0,y0-4,9,iv);
    }
    if(beach){
      for(let j=0;j<3;j++)line(337+j%2*30,y0+j*9,363+j%2*30,y0+j*9,3,'#fff9');
      path([[x0-27,y0-2],[x0+27,y0-2],[x0+14,y0+9],[x0-14,y0+9]],'#c56043');
      line(x0-3,y0-35,x0-3,y0-1,3,ink);
      path([[x0,y0-36],[x0,y0-6],[x0+23,y0-6]],iv);
      path([[x0-6,y0-26],[x0-6,y0-6],[x0-22,y0-6]],red);
    }
    if(fall){
      for(let i=0;i<3;i++){
        const x=x0-42+i*42,y=y0+6*(i%2);
        line(x,y,x+2,y-20,6,'#815243');dot(x,y,19,'#bc4a26',15);
        for(let k=-1;k<=1;k++)dot(x+k*9,y,7,k?'#ed772c':'#ff9d28',14);
      }
    }
    if(cold){
      dot(x0,y0+17,26,'#5baab255',9);dot(x0,y0+3,18,iv);
      dot(x0,y0-18,14,iv);line(x0-16,y0-6,x0+16,y0-6,7,red);
      for(const k of [-1,1])dot(x0+k*6,y0-20,2.5,ink);
      path([[x0,y0-16],[x0,y0-12],[x0+11,y0-14]],'#f9973a');
    }
    if(night)for(let i=0;i<3;i++){
       const x=x0+(i-1)*41,y=y0-(i===1?10:0);
       dot(x,y,17,'#fff2');star(x,y,13,i===1?gold:iv);
    }
     c.restore();
   }
   // Console baixo, sem grades ou marcações repetidas do trajeto.
   box(-2,310,724,192,27,'#303451');
   box(-2,314,724,184,27,wash(c,315,478,'#817db0','#464c79'));
   box(199,331,322,138,33,'#9d9ac3');
   box(199,327,322,138,33,'#292e50');
   box(204,333,312,127,28,'#3b4168');
 }
 function gift(x,y,{box,line}){
   box(x-11,y-8,22,18,3,'#9d4733');box(x-10,y-8,20,15,2,'#ffb23a');
   box(x-12,y-11,24,6,2,'#ffdb74');line(x,y-10,x,y+6,4,red);
   for(const a of [-1,1])line(x,y-10,x+a*6,y-15,4,red);
 }
 function props(c,g,{line,box,path,dot}){
   for(const o of g.props){
     const age=Math.max(0,1-(g.t-o.t)/.6);
     c.save();c.translate(o.x,o.y);
     if(o.type==='lift'){
       if(g.car){
         c.rotate(o.a);
         // Visto de cima, o bordo elevado projeta uma sombra mais longa.
         path([[-21,-25],[32,-31],[32,31],[-21,25]],'#25264870');
         box(14,-30,9,60,3,'#a34937');box(18,-27,3,54,1,'#ef8060');
         path([[-21,-24],[16,-30],[16,30],[-21,24]],iv);
         const orange=c.createLinearGradient(-21,0,16,0);
         orange.addColorStop(0,'#eb6242');orange.addColorStop(1,'#ffbd53');
         path([[-21,-20],[13,-25],[13,25],[-21,20]],orange);
         path([[-9,-11],[4,0],[-9,11]],iv,6);
         if(age>0){c.globalAlpha=age;line(16,-29,16,29,6,iv)}
       }else{
         dot(0,17,27,'#2e547641',10);
         dot(0,11,23,'#247c8f',10);dot(0,6,23,iv,10);dot(0,6,19,'#33c3ca',8);
         if(age>0)dot(0,6-14*age,16,'#ffffff9c',6);
         const rise=2*Math.sin(4*g.t)-13*age;
         path([[-11,-2+rise],[0,-13+rise],[11,-2+rise]],'#1b7892',9);
         path([[-11,-3+rise],[0,-14+rise],[11,-3+rise]],iv,5);
       }
     }else{
       if(!g.car)c.translate(0,15+1.5*Math.sin(g.t*2+o.x));
       dot(4,6,15,'#38245345',7);
       c.rotate(age*Math.sin(age*16)*.62);
       if(g.car){
         c.rotate(o.a);
         box(-11,-11,22,22,5,'#98414c');
         dot(0,0,11,'#ff6f31');dot(0,0,8,iv);dot(0,0,5,'#ff782f');dot(-2,-2,2,'#ffd47a');
       }else{
         // Balão atracado. A corda prende sua sombra ao gramado.
         line(0,6,0,-15,2,'#795465');box(-6,0,12,8,3,'#ac593e');
         dot(0,-16,13,'#c04154',15);dot(-1,-18,12,'#fc6252',12);
         dot(-1,-16,5,'#fff1c4',14);dot(-6,-23,3,'#fff9');
       }
     }
     c.restore();
   }
 }
 function drawCar(c,g,{dot,line,box,path,star}){
   c.save();c.translate(g.x+3+g.height*.5,g.y+6+g.height*.28);
   c.rotate(g.angle);box(-32,-18,65,36,13,g.height>3?'#26344e43':'#22314779');c.restore();
   c.save();c.translate(g.x,g.y-g.height);
   c.rotate(g.angle);const scale=1+g.height*.009-g.compress*.05;c.scale(scale,scale);
   if(g.level===5){
     const beam=c.createLinearGradient(23,0,93,0);
     beam.addColorStop(0,'#ffeab9ce');beam.addColorStop(1,'#fffed200');
     for(const d of [-10,10])path([[25,d-3],[93,d-20],[93,d+20],[25,d+3]],beam);
   }
   // Rodas independentes, eixo dianteiro acompanha o volante.
   for(const x of [-19,18])for(const y of [-17,17]){
     c.save();c.translate(x,y);if(x>0)c.rotate(g.bank*.29);
     box(-8,-4,16,8,3,'#202640');box(-6,-3,12,2,1,'#556079');c.restore();
   }
   box(-32,-16,64,32,11,'#92284c');
   box(-30,-15,60,30,10,wash(c,-15,16,'#ff9b67','#f43048'));
   for(const d of [-1,1]){
     box(-28,d*14-2,52,4,2,'#f64346');
     box(21,d*10-3,8,6,3,'#fff9bb');
     box(-30,d*10-3,4,6,2,g.speed<15?'#ffda84':'#ae3243');
     line(5,d*13,4,d*19,4,'#df3750');
   }
   box(-17,-13,33,26,7,'#342e49');
   path([[7,-11],[12,-8],[14,0],[12,8],[7,11]],'#82dbf2');
   line(9,-6,11,-3,2,'#d5f2ff');
   box(-14,-9,6,18,3,'#5888ad');
   box(-10,-11,17,22,4,'#fc4d48');star(-1,0,7,iv);
   box(17,-3,13,6,2,iv);box(-27,-3,9,6,1,iv);
   box(-33,-17,6,34,2,'#30324c');box(-32,-14,2,28,1,'#8384a1');
   c.restore();
 }
 function copter(c,g,tools){
   const {dot,line,path,box}=tools;
   // Eixos locais do drone. Projeção ortográfica inclinada com arfagem e
   // rolagem proporcionais à velocidade e à mudança de direção.
   const x=clamp(g.x,56,664),y=clamp(g.y-g.height+(g.won?10:1.7*Math.sin(g.t*3.8)),48,270),speed=g.speed/220;
   const yaw=Math.sin(g.angle)*.23+.31,co=Math.cos(yaw),si=Math.sin(yaw);
   const roll=g.bank*.14+Math.cos(g.angle)*speed*.14,pitch=Math.sin(g.angle)*speed*.16;
   const project=(a,b,z)=>[co*a-si*b,(si*a+co*b)*.52-z+a*roll+b*pitch];
   c.save();c.translate(x,y);
   dot(4,g.height+32,32-.33*g.height,g.height>9?'#192d512f':'#192d5151',8);
   if(!g.won&&g.pulse<.31){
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
 function gesture(c,{box,path,dot,line},x,y,lift,t){
   // Ponta do dedo e anéis de contato separados da mão real da criança.
   const travel=lift?Math.sin(t*5)*4:Math.max(0,Math.sin(t*4))*6;
   c.save();c.translate(x,y+travel);
   if(!lift){dot(0,-13,15,'#fff7');dot(0,-13,10,'#ffd365')}
   for(const edge of [true,false]){
     const d=edge?2.5:0,col=edge?ink:iv;
     box(-5-d,-15-d,10+2*d,32+2*d,6,col);
     box(-5-d,0-d,29+2*d,25+2*d,9,col);
     line(-12,8,0,20,10+2*d,col);
   }
   line(5,4,5,9,2,'#d9b499');line(14,5,14,10,2,'#d9b499');
   if(lift){
     line(-34,12,-34,-11,6,iv);
     path([[-44,-3],[-34,-14],[-24,-3]],iv,6);
   }
   c.restore();
 }
 function draw(c,g,cover=false){
   const tools=paint(c),{box,dot,line,path,text,star}=tools;
   // O fundo estático é desenhado só uma vez por partida.
   // A superfície auxiliar pode ser descartada quando o Android recupera a tela.
   if(g.base&&(g.base.width!==c.canvas.width||g.base.height!==c.canvas.height))g.base=null;
   if(!cover&&!g.base){
     const layer=document.createElement('canvas');layer.width=c.canvas.width;layer.height=c.canvas.height;
     const a=layer.getContext('2d');a.scale(layer.width/720,layer.height/480);terrain(a,g);g.base=layer;
     layer.addEventListener?.('contextrestored',()=>{if(g.base===layer)g.base=null},{once:true});
   }
   if(g.base)c.drawImage(g.base,0,0,720,480);else terrain(c,g);
   if(!g.won){
     // Só a próxima parada pede atenção. A cor da pista percorrida se
     // recolhe junto com o veículo. Nenhuma seta repetida nas curvas.
     const lane=g.lanes[g.n],i=Math.floor(g.progress*(lane.length-1));
     c.beginPath();c.moveTo(...lane[i]);
     for(let j=i+1;j<lane.length;j++)c.lineTo(...lane[j]);
     c.lineCap='round';c.lineJoin='round';c.lineWidth=g.car?7:6;
     c.strokeStyle=g.car?'#ffdd8b':'#ffe490';c.stroke();
   }
   props(c,g,tools);
   if(!g.won){
     const [a,b]=g.pts[g.n+1];
     c.save();c.translate(a,b);
     c.globalAlpha=clamp((Math.hypot(a-g.x,b-g.y)-11)/41,0,1);
     if(g.car){
       line(1,0,1,-44,5,'#353456');
       const wave=Math.sin(g.t*4)*3;
       path([[2,-47],[35,-47+wave],[29,-36+wave],[35,-25+wave],[2,-25]],'#fff3be');
       path([[6,-43],[28,-43+wave],[23,-36+wave],[28,-29+wave],[6,-29]],'#ef6f3d');
     }else{
       dot(3,37,34,'#2b507a55',6);
       for(const [r,k] of [[37,'#22638c'],[33,gold],[28,iv]]){
         c.strokeStyle=k;c.lineWidth=6;c.beginPath();c.ellipse(0,0,r*.89,r,0,0,tau);c.stroke();
       }
     }
     dot(0,3,26,ink);dot(0,0,25,iv);dot(0,0,22,gold);
     text(g.n+1,0,1,30,ink);
     c.restore();
     // Se a criança se perder, a indicação aponta para dentro da tela.
     if(g.off&&!g.path){
       const arc=Math.atan2(b-g.y,a-g.x);
       c.save();c.translate(clamp(g.x+70*Math.cos(arc),18,702),clamp(g.y+62*Math.sin(arc),20,290));
       c.rotate(arc);dot(0,0,15,ink);path([[-4,-7],[4,0],[-4,7]],gold,5);c.restore();
     }
   }
   if(g.pulse>0){
     const [x,y]=g.pts[g.n],u=1-g.pulse/.74;
     for(let j=0;j<4;j++)star(x+Math.cos(j*pi/2)*(27+u*28),y+Math.sin(j*pi/2)*(25+u*18),9*(1-u),iv);
   }
   if(g.aim&&!g.path)dot(...g.aim,9,'#fff9');
   if(g.car)drawCar(c,g,tools);else copter(c,g,tools);
   // Em cada arco o drone solta uma encomenda. Os presentes recebidos
   // aparecem um a um no controle, no lugar das bandeiras da pista.
   if(!g.car&&!g.won&&g.pulse>0){
     const [x,y]=g.pts[g.n],u=1-g.pulse/.74;
     c.save();c.translate(x,y+21-g.height+u*u*Math.min(46,278-y));c.scale(1-u*.6,1-u*.6);c.globalAlpha=1-u*u;
     gift(0,0,tools);c.restore();
   }
   const [x,y]=stick;
   dot(x,y+5,76,ink);dot(x,y,72,'#a9a2cd');dot(x,y,65,'#352f57');
   for(let a=0;a<tau;a+=pi/2){c.save();c.translate(x,y);c.rotate(a);path([[49,-7],[57,0],[49,7]],iv,4);c.restore()}
   const cx=x+g.dx*44,cy=y+g.dy*44;
   dot(cx,cy+5,35,'#235474');dot(cx,cy,35,'#45c8db');dot(cx-1,cy-3,30,'#96f6ed');
   if(g.car){
     c.save();c.translate(cx,cy);c.rotate(g.dx*.95);
     dot(0,0,23,ink);dot(0,0,18,iv);line(-20,0,20,0,5,ink);line(0,0,0,18,6,ink);dot(0,0,8,red);
     c.restore();
   }
   else {
     dot(cx,cy,21,'#3198bb');dot(cx,cy-3,18,'#5dbacc');
     line(cx-9,cy-4,cx+9,cy-4,3,iv);line(cx,cy-13,cx,cy+5,3,iv);
   }
   const lift=g.release!==null,down=g.power!==null,py=down?399:389;
   dot(625,402,67,ink);dot(625,396,65,'#fa9894');
   dot(625,py+5,60,'#a73456');dot(625,py,60,down?'#c73657':red);
   c.strokeStyle='#ff9994';c.lineWidth=6;c.beginPath();c.arc(625,py,51,-2.48,-1.45);c.stroke();
   for(const w of [-12,12])path([[608+w,py-19],[630+w,py+2],[608+w,py+23]],iv,10);
   if(!g.won){
     const z=lift?1:g.progress;
     c.lineWidth=6;c.strokeStyle=z?'#ffe287':'#ffebaf';c.beginPath();
     c.arc(625,395,72,-pi/2,tau*(z||1)-pi/2);c.stroke();

     if(!cover&&!lift&&g.steer===null&&!down&&g.field===null&&g.speed===0&&(g.n===0||g.t-g.reached>4))gesture(c,tools,654,413,false,g.t);
   }
   const total=g.pts.length-1,spacing=184/total;
   for(let j=0;j<total;j++){
     const x=360+(j-(total-1)/2)*spacing;
     if(g.car)star(x,353,Math.min(14,spacing*.40),j<g.n?gold:'#6b648c');
     else if(j<g.n)gift(x,355,tools);
     else box(x-9,343,18,20,4,'#6b648c');
   }
   if(!g.won){
     box(255,378,212,76,36,'#262541');box(255,374,212,74,36,lift||g.path?'#10877f':'#524d7a');
     if(lift){
       gesture(c,tools,330,405,true,g.t);dot(425,417,25,iv);
       path([[412,419],[422,429],[438,409]],'#12896f',6);return;
     }
     dot(425,411,25,gold);text(g.n+1,425,413,31,ink);
     const [a,b]=g.pts[g.n+1];c.save();c.translate(317,411);c.rotate(Math.atan2(b-g.y,a-g.x));
     path([[-31,-9],[6,-9],[6,-22],[34,0],[6,22],[6,9],[-31,9]],iv);c.restore();
   }else text(total+' / '+total,360,422,29,iv);
 }
 return {create,step,input,stop,draw,paint};
})();
