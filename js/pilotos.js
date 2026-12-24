// O percurso e o controle usam as mesmas coordenadas lógicas, seja qual for o tablet.
const Pilotos=(()=>{
 const pi=Math.PI,tau=pi*2,ink='#393553',iv='#fff9e2',gold='#ffbf34',red='#f45157',mint='#30bd93',sky='#39bde6';
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 const dist=(x,y,p)=>Math.hypot(x-p[0],y-p[1]);
 // Cada volta tem uma largada compartilhada com a chegada. Os dois
 // pontos de controle vizinhos da emenda deixam a curva contínua.
 const routes={
   pista:[
    [[177,160],[341,83],[529,160],[341,234]],
    [[160,216],[200,89],[413,68],[568,162],[418,239]],
    [[116,153],[226,67],[495,67],[606,153],[490,236],[222,236]],
    [[97,153],[190,65],[359,97],[542,65],[627,162],[482,239],[225,239]],
    [[78,154],[160,68],[328,66],[557,71],[642,162],[532,244],[360,210],[171,244]]
   ],
   voo:[
    [[165,151],[297,65],[527,150],[306,242]],
    [[150,149],[290,70],[541,81],[551,215],[272,239]],
    [[108,177],[235,64],[438,83],[599,142],[491,232],[222,247]],
    [[91,162],[176,76],[434,64],[628,94],[610,230],[362,216],[202,245]],
    [[75,209],[141,70],[352,95],[566,65],[646,155],[582,243],[375,219],[213,248]]
   ]
 };
 // A mesma curva fecha a pista, guia as luzes e orienta o toque assistido.
 // As amostras ficam na partida, sem recalcular a curva a cada quadro.
 function circuit(pts){
   return pts.slice(1).map((b,i)=>{
     const a=pts[i],p=pts[i-1]||pts.at(-2),q=pts[i+2]||pts[1];
     return Array.from({length:25},(_,j)=>{
       const t=j/24;
       return a.map((v,k)=>v+.5*t*((b[k]-p[k])+t*(2*p[k]-5*v+4*b[k]-q[k]+t*(3*(v-b[k])+q[k]-p[k]))));
     });
   });
 }
 const stick=[103,393],turbo=[625,393];
 function create(id,random=Math.random,level=1){
   const car=id==='pista';
   const pts=routes[id][level-1].map(p=>p.slice());
   if(random()<.5)pts.reverse();
   if(random()<.5)pts.forEach(p=>p[0]=720-p[0]);
   pts.push(pts[0].slice());
   const [x,y]=pts[0];
   return {id,level,car,x,y,pts,n:0,t:0,speed:0,angle:Math.atan2(pts[1][1]-y,pts[1][0]-x),won:false,
    steer:null,power:null,pedal:false,aim:null,field:null,arrow:false,dx:0,dy:0,lanes:circuit(pts),path:null,trail:[],pulse:0,progress:0,release:null};
 }
 function stop(g){
   g.release=g.aim=g.path=g.field=g.steer=g.power=null;g.arrow=g.pedal=false;g.dx=g.dy=g.speed=0;
 }
 function point(g,x,y){
   const end=g.pts[g.n+1];
   // Inclui a ponta da bandeira ao vento no alvo de toque.
   const flag=g.car&&x>=end[0]&&x<=end[0]+39&&y>=end[1]-53&&y<end[1];
   if(dist(x,y,end)>54&&!flag){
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
     if(y>=377&&y<=465&&Math.abs(x-360)<=108){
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
   while(g.trail.length&&g.t-g.trail[0][3]>.68)g.trail.shift();
   // Soltar a poucos pixels do arco não pode ativar a tolerância de direção
   // livre. Sem movimento intencional não há avanço nem crédito de passagem.
   if(dt===0)return;
   if(!g.aim&&!g.dx&&!g.dy){g.speed=0;return}
   let x=g.dx,y=g.dy,assist=Infinity;
   // Soltar o pedal ou alcançar a bandeira estaciona o veículo.
   const fast=g.power!==null&&(g.steer!==null||!!g.aim);
   if(g.aim){
     assist=dist(g.x,g.y,g.aim);
     if(assist<3){g.aim=g.path=null;g.speed=0;return}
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
   g.angle+=clamp(turn,-dt*rate,dt*rate);
   const speed=(fast?228:151)*(fast?1:force)*(g.car?Math.max(0,Math.cos(turn)):1);
   g.speed+=(speed-g.speed)*(1-Math.exp(-dt*(speed===0?22:11)));
   let d=Math.min(assist,g.speed*dt);
   if(g.car&&Math.abs(turn)>1)d=0;
   const angle=g.car?g.angle:desired;
   g.x=clamp(g.x+Math.cos(angle)*d,41,679);g.y=clamp(g.y+Math.sin(angle)*d,48,275);
   if(d>.5&&(!g.trail.length||dist(g.x,g.y,g.trail.at(-1))>11)){
     g.trail.push([g.x,g.y,g.angle,g.t]);if(g.trail.length>9)g.trail.shift();
   }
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
   if(dist(g.x,g.y,gate)<(g.path?8:g.car?42:46)){
     if(g.path){
       g.release=g.pedal?g.power:g.field;
       g.pedal=false;g.aim=g.path=null;g.speed=0;
     }
     g.n++;g.pulse=.74;g.progress=0;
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
 function terrain(c,g){
   const {dot,line,box,path,star}=paint(c);
    const points=g.pts;
    function track(w,col,dash=[]){
      c.setLineDash(dash);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';
      c.beginPath();c.moveTo(...points[0]);
      for(let i=1;i<points.length;i++){
       const [x,y]=points[i-1],[u,v]=points[i],prev=points[i-2]||points.at(-2),next=points[i+1]||points[1];
       c.bezierCurveTo(x+(u-prev[0])/6,y+(v-prev[1])/6,u-(next[0]-x)/6,v-(next[1]-y)/6,u,v);
      }
      c.stroke();c.setLineDash([]);
    }
   const skyfill=c.createLinearGradient(0,0,0,340);
   const night=g.level===5,cold=g.level===4,fall=g.level===3,beach=g.level===2;
   const [grass,grass2,day,day2,leaf]=[
     ['#70c896','#bbe480','#65c8f8','#c7f2fd','#63bd5e'],
     ['#47bfd0','#9ce9cd','#67ccec','#ffe1a5','#58bb6f'],
     ['#dda758','#ffe491','#ff956f','#ffe2ac','#e8843d'],
     ['#b0dae8','#f6ffff','#83b4e3','#ecfaff','#5ea7a9'],
     ['#24396e','#35687d','#353674','#675ba2','#21707a']
   ][g.level-1];
   skyfill.addColorStop(0,g.car?grass:day);skyfill.addColorStop(1,g.car?grass2:day2);
   c.fillStyle=skyfill;c.fillRect(0,0,720,480);
   if(g.car&&beach){
     track(160,'#b3f1e5');track(140,'#fff3c5');track(132,'#fbd596');
   }
   if(night)for(let i=0;i<46;i++){
     const x=(i*213+54)%720,y=12+(i*47%276);dot(x,y,i%5?1.7:3,iv);
     if(i%5===0)line(x,y-5,x,y+5,2,iv);
   }
   if(!g.car){
     const x=night?419:369;
     dot(x,145,52,'#fff7d533');dot(x,145,42,night?iv:'#ffda68');
     if(night)dot(x+18,135,36,'#4d4588');
   }
   for(let j=0;j<23;j++){
     const x=(j*257+30)%721,y=(j*79+21)%294;
     if(g.car){
      if(!night){
        dot(x,y,22,cold?'#94c8e688':fall?'#fa9c4244':'#33989144',11);
        for(let u=0;u<3;u++)dot(x+u*7,y-u%2*6,cold?4:3,fall?'#eb773c':u===2?gold:iv);
      }
     }else if(!night&&j<7){
      const a=x-33;
      dot(a,y,54,'#f1ffff88',12);dot(a+5,y-10,24,'#f1ffffaa',17);dot(a-19,y-6,17,'#f1ffffaa',12);
     }
   }
   if(!g.car){
     const ridge=night?['#554891','#383065','#24244e']:cold?['#c0e8fd','#93b9dc','#6088b6']:fall?['#dda484','#a26876','#70557a']:['#84ccba','#60b7ac','#428f93'];
     for(const [i,col] of ridge.entries()){
       const y=240+31*i;
       for(let j=0;j<6;j++){
         const x=j*164+(y%40)*3-120;
         path([[x-122,327],[x,y-(j%3)*21],[x+135,327]],col);
         const z=y-(j%3)*21;
         path([[x-122,327],[x,z],[x+8,327]],'#ffffff1d');
         if(cold&&z<296)path([[x-24,z+(327-z)*.20],[x,z],[x+27,z+(327-z)*.20],[x+7,z+11],[x,z+16],[x-10,z+10]],iv);
       }
     }
     // Leitura do objetivo mesmo sem texto. Balão de observação e caixa de entrega.
     const x=beach?378:g.level===1?262:286,y=159;
     line(x-10,y+5,x-6,y+34,2,ink);line(x+10,y+5,x+6,y+34,2,ink);
     box(x-10,y+30,20,13,3,'#915845');box(x-11,y+27,22,6,2,gold);
     dot(x,y-16,28,red,31);dot(x,y-16,16,iv,31);dot(x,y-16,8,red,31);
     box(x-9,y+11,18,5,2,ink);
     track(9,'#327ea736');track(5,'#fffde7',[5,12]);
   }else{
    const road=Math.min(99,462/(points.length-1));
    track(road+9,'#20264441');track(road,night?'#94fff4':iv);track(road-2,night?'#aa7bfd':red,[7,47]);
    track(road-12,'#3d415e');track(road-17,'#676784');track(road-30,'#75778e');
    track(4,'#fdf1c6',[14,14]);
    for(const [x,y] of [[13,21],[216,16],[471,302],[702,284],[707,18],[42,300]]){
      dot(x+5,y+8,26,'#366f5f66',14);dot(x,y,21,fall?'#b4453b':'#28775c');dot(x-6,y-6,16,leaf);dot(x-11,y-13,10,cold?iv:fall?gold:night?'#3ca8a0':'#99d556');
    }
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
       dot(x,y,20,'#fff2');star(x,y,15,i===1?gold:iv);
    }
    const [x,y]=points.at(-1);
    const [a,b]=g.lanes[0][1];
    c.save();c.translate(x,y);c.rotate(Math.atan2(b-y,a-x));
    const tile=(road-10)/8;
    for(let i=-1;i<=1;i++)for(let j=-4;j<4;j++)box((i-.5)*tile,j*tile,tile+.4,tile+.4,0,(i+j)%2?ink:iv);
    c.restore();
   }
   const panel=c.createLinearGradient(0,315,0,480);
   panel.addColorStop(0,'#9488bd');panel.addColorStop(.32,'#655b8e');panel.addColorStop(1,'#504574');
   box(-1,309,722,181,24,'#373457');box(-2,315,724,176,22,panel);box(190,327,340,148,29,'#4a446c');
   box(197,334,326,134,26,'#383454');
   for(let k=0;k<5;k++)for(const x of [216,484]){
     line(x,365+17*k,x+20,365+17*k,6,'#655f8d');line(x,363+17*k,x+20,363+17*k,6,'#25243d');
   }
 }
 function gift(x,y,{box,line}){
   box(x-11,y-8,22,18,3,'#9d4733');box(x-10,y-8,20,15,2,'#ffb23a');
   box(x-12,y-11,24,6,2,'#ffdb74');line(x,y-10,x,y+6,4,red);
   for(const a of [-1,1])line(x,y-10,x+a*6,y-15,4,red);
 }
 // A faixa segue a curva amostrada pelo controle. Atrás do veículo,
 // a parte já percorrida permanece verde mesmo depois de levantar o dedo.
 function trace(c,g,{path}){
   const lane=g.lanes[g.n],last=lane.length-1,cut=g.progress*last;
   const k=Math.floor(cut),v=cut-k,a=lane[k],b=lane[k+1];
   const px=a[0]+(b[0]-a[0])*v,py=a[1]+(b[1]-a[1])*v,width=g.car?22:15;
   c.lineCap='round';c.lineJoin='round';
   c.beginPath();c.moveTo(px,py);
   for(let i=k+1;i<=last;i++)c.lineTo(lane[i][0],lane[i][1]);
   c.strokeStyle=g.car?'#40335266':'#346fae96';c.lineWidth=width+5;c.stroke();
   c.strokeStyle=g.car?'#ffba40':'#ffdf82';c.lineWidth=width;c.stroke();
   if(cut>0){
     c.beginPath();c.moveTo(px,py);
     for(let i=k;i>=0;i--)c.lineTo(lane[i][0],lane[i][1]);
     c.strokeStyle='#146b70';c.lineWidth=10;c.stroke();
     c.strokeStyle='#60ecc7';c.lineWidth=6;c.stroke();
   }
   // A mão pode cobrir o alvo. A fileira de setas continua indicando o sentido.
   for(let j=0;j<3;j++){
     const t=(g.t*.52+j/3)%1;
     if(t<g.progress+.1||t>.87)continue;
     const n=Math.floor(t*last),u=t*last-n,[x,y]=lane[n],dx=lane[n+1][0]-x,dy=lane[n+1][1]-y;
     c.save();c.translate(x+u*dx,y+u*dy);c.rotate(Math.atan2(dy,dx));
     path([[-4,-6],[3,0],[-4,6]],ink,4);c.restore();
   }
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
   if(!cover&&!g.base){
     const layer=document.createElement('canvas');layer.width=c.canvas.width;layer.height=c.canvas.height;
     const a=layer.getContext('2d');a.scale(layer.width/720,layer.height/480);terrain(a,g);g.base=layer;
   }
   if(g.base)c.drawImage(g.base,0,0,720,480);else terrain(c,g);
   if(!g.won)trace(c,g,tools);
   if(g.level===4)for(let i=0;i<18;i++){
     dot((i*79+25*Math.sin(g.t+i)+720)%720,(i*113+g.t*39)%301,i%2?3:2,iv);
   }
   for(const [i,[x,y]] of g.pts.entries()){
     if(!i)continue;
     const done=i<=g.n,active=i===g.n+1,col=done?mint:active?gold:iv;
     // A linha de largada reaparece gradualmente depois da saída.
     // Assim o veículo não se confunde com o último número do circuito.
     const opacity=active?1:clamp((Math.hypot(x-g.x,y-g.y)-28)/45,0,1);
     if(opacity<=0)continue;
     c.save();c.translate(x,y);c.globalAlpha=opacity;
     const scale=active?1:done?.68:.8;
     c.scale(scale,scale);c.translate(-x,-y);
     if(g.car){
       const wave=active?4*Math.sin(g.t*6):0;
       line(x,y,x,y-40,5,ink);path([[x-1,y-46],[x+34,y-46+wave],[x+26,y-35+wave],[x+34,y-24+wave],[x-1,y-24]],col);
     }else{
       dot(x+4,y+46,29,'#32537e44',6);
       for(const [r,k] of [[43,'#306795'],[40,col],[32,'#5daed6']]){
         c.strokeStyle=k;c.lineWidth=r===43?7:6;c.beginPath();c.arc(x,y,r,0,tau);c.stroke();
       }
       if(active)star(x+33,y-31,10,iv);
     }
     if(active){
       const r=(g.car?35:49)+3*Math.sin(g.t*4);
       c.strokeStyle='#fffe';c.lineWidth=4;c.beginPath();c.arc(x,y,r,0,tau);c.stroke();
     }
     dot(x,y+4,active?29:24,active?'#965132':ink);
     if(active)dot(x,y,29,iv);
     dot(x,y,active?26:22,done?'#118566':active?gold:'#49476b');
     if(done)path([[x-9,y],[x-1,y+7],[x+11,y-8]],iv,5);
     else text(i,x,y+1,active?33:27,active?ink:iv);
     c.restore();
   }
   if(g.pulse>0){
     const [x,y]=g.pts[g.n],u=1-g.pulse/.74;
     for(let j=0;j<8;j++)star(x+Math.cos(j*pi/4)*(27+u*38),y+Math.sin(j*pi/4)*(27+u*35),11*(1-u),iv);
   }
   if(g.aim&&!g.path)dot(...g.aim,9,'#fff9');
   g.trail.forEach(([x,y,a,born],i)=>{c.globalAlpha=.35*(1-(g.t-born)/.68);
     if(g.car){c.save();c.translate(x,y);c.rotate(a);for(const s of [-1,1])box(-10,s*13,13,5,2,ink);c.restore()}
     else dot(x,y,4,iv);c.globalAlpha=1;
   });
   const X=g.x,Y=g.y;
   // Fora da pista, a seta do painel também aparece perto do veículo.
   if(!g.won&&!g.path&&g.release===null){
     const [x,y]=g.pts[g.n+1];
     if(Math.hypot(x-X,y-Y)>125&&!g.lanes[g.n].some(pt=>dist(X,Y,pt)<55)){
       c.save();c.translate(X,Y);c.rotate(Math.atan2(y-Y,x-X));
       c.translate(58,0);dot(0,0,16,ink);path([[-4,-8],[5,0],[-4,8]],gold,6);c.restore();
     }
   }
   c.save();c.translate(X,Y);dot(4,g.car?5:31,31,'#39446d4f',g.car?19:10);
   if(g.car){
     c.rotate(g.angle);
     if(g.level===5)for(const v of [-10,10]){
       const beam=c.createLinearGradient(24,0,105,0);
       beam.addColorStop(0,'#fff996d0');beam.addColorStop(1,'#fffed200');
       path([[25,v-4],[105,v-20],[105,v+20],[25,v+4]],beam);
     }
     if(g.speed>155)for(const v of [-8,8])line(-31,v,-44-5*Math.sin(g.t*27),v,6,gold);
     for(const x of [-19,13])for(const y of [-19,13])box(x,y,13,7,2,ink);
     box(-28,-16,57,33,9,'#9e3248');box(-28,-17,57,31,8,red);
     box(-13,-15,28,27,7,ink);box(-8,-12,22,21,5,'#74cae6');box(-10,-13,13,24,3,'#ff7252');
     box(15,-5,14,7,2,iv);box(-29,-19,5,35,2,ink);star(-4,-2,6,iv);
     for(const y of [-12,5])box(23,y,7,6,2,'#fff6a5');
   }else{
     c.translate(0,Math.sin(g.t*5)*2.2);
     c.rotate(.095*Math.cos(g.angle)*g.speed/150);
     if(!g.won&&g.pulse<.25){
       line(-9,8,-5,24,2,ink);line(9,8,5,24,2,ink);
       gift(0,26,tools);
     }
     for(const a of [-1,1])for(const b of [-1,1]){
       const x=a*26,y=b*16;line(0,0,x,y,7,ink);dot(x,y,14,'#fff9',8);
       const phase=g.t*21*a*b;line(x+13*Math.sin(phase),y+7*Math.cos(phase),x-13*Math.sin(phase),y-7*Math.cos(phase),4,ink);dot(x,y,4,red);
     }
     box(-19,-10,38,25,11,'#5787ad');box(-19,-14,38,22,9,iv);dot(0,6,9,ink);dot(-1,5,5,sky);dot(-2,3,2,iv);
     line(-7,-12,6,-12,3,red);
   }
   c.restore();
   // Em cada arco o drone solta uma encomenda. Os presentes recebidos
   // aparecem um a um no controle, no lugar das bandeiras da pista.
   if(!g.car&&g.pulse>0){
     const [x,y]=g.pts[g.n],u=1-g.pulse/.74;
     c.save();c.translate(x,y+21+u*u*46);c.scale(1-u*.6,1-u*.6);c.globalAlpha=1-u*u;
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
     box(261,326,198,9,5,'#2d2846');
     if(z)box(261,326,Math.max(9,198*z),9,5,'#51dac5');
     if(!cover&&!lift&&g.steer===null&&!down&&g.field===null&&g.speed===0)gesture(c,tools,654,413,false,g.t);
   }
   const total=g.pts.length-1,spacing=184/total;
   for(let j=0;j<total;j++){
     const x=360+(j-(total-1)/2)*spacing;
     if(g.car)star(x,359,spacing*.40,j<g.n?gold:'#6b648c');
     else if(j<g.n)gift(x,361,tools);
     else box(x-9,351,18,20,4,'#6b648c');
   }
   if(!g.won){
     box(255,384,212,76,36,'#262541');box(255,381,212,74,36,lift||g.path?'#10877f':'#524d7a');
     if(lift){
       gesture(c,tools,330,413,true,g.t);dot(425,419,25,iv);
       path([[412,419],[422,429],[438,409]],'#12896f',6);return;
     }
     dot(425,419,25,gold);text(g.n+1,425,421,31,ink);
     const [a,b]=g.pts[g.n+1];c.save();c.translate(317,419);c.rotate(Math.atan2(b-g.y,a-g.x));
     path([[-31,-9],[6,-9],[6,-22],[34,0],[6,22],[6,9],[-31,9]],iv);c.restore();
   }else text(total+' / '+total,360,422,29,iv);
 }
 return {create,step,input,stop,draw,paint};
})();
