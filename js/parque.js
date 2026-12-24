// Uma maquete única serve de piso e de mapa. As estradas e o lago usam as
// coordenadas da lógica de caminhada. As juntas das pontes ficam transitáveis.
const Parque=(()=>{
 // A base do pedestal, e não a borda da imagem, encosta no centro da rosa.
 const fountain=Arquitetura.fountain;
 function fountainModel(){
   return Volume.get('fonte41',()=>{
     const m=Volume.mesh(),{post,cone,ball}=m;
     const stone=0xffe5c9,copper=0xc8806f,gold=0xe2a553,water=0x53cfdd;
     post(0,0,0,16.2,1.6,copper,24);
     cone(0,0,1.5,16.2,15.7,1.1,stone,24);
     post(0,0,2.55,15.6,2.84,0xe4ab94,24);
     post(0,0,4,15.81,.6,gold,24);
     cone(0,0,5.26,15.67,16.63,1,stone,24);
     post(0,0,6.23,16.47,.73,0xffefd6,24);
     post(0,0,6.97,14.64,.28,0x38a8ba,24);
     post(0,0,7.27,13.75,.15,water,24);
     post(0,0,7.42,5,1.2,0x4eb4bc,16);
     post(0,0,8,4.2,1.33,stone,16);
     cone(0,0,9.3,3.34,2,5.4,0xedb683,16);
     post(0,0,13.5,2.65,1,gold,16);
     cone(0,0,14.45,2.2,7.5,2.6,stone,18);
     post(0,0,16.97,7.9,1.18,gold,18);
     post(0,0,18.12,8,.68,0xfff6df,18);
     post(0,0,18.84,6.99,.28,water,18);
     post(0,0,19,1.2,2.47,0xe8a151,10);
     ball(0,0,22.5,2.64,2.64,2.92,0xffc458,8,5);
     return m;
   },4);
 }
 function drawFountain(c,t,p,night){
   const {x,y}=fountain;
   const near=Math.min(1,Math.max(0,(5-Math.hypot(p.fx-x/16,p.fy-y/16))*.5));
   c.save();c.translate(x,y);
   Volume.shadow(c,0,0,16.2,9.68,.23);
   Volume.put(c,fountainModel(),0,0);
   c.translate(0,-5.95);c.lineCap='round';
   // Duas bicas, com cada queda terminando exatamente na crista da onda.
   for(const sign of [-1,1]){
     const h=1.6+near*(2.9+.68*Math.sin(t*2.1+sign));
     const x0=sign*7.22,y0=-8.84,x1=sign*12,mid=sign*11.62;
     c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(mid,y0-h,x1,1);
     c.strokeStyle='#69d0e0';c.lineWidth=1.08;c.stroke();
     c.strokeStyle=night?'#fff1b8':'#ccffff';c.lineWidth=.45;c.stroke();
     const u=(t*1.38+.29*sign+1)%1,v=1-u;
     c.fillStyle=night?'#fff1bd':'#faffff';
     c.beginPath();c.ellipse(v*v*x0+2*u*v*mid+u*u*x1,v*v*y0+2*u*v*(y0-h)+u*u,.5,.85,-sign*.28,0,Math.PI*2);c.fill();
     const r=(u+.1)%1;
     c.globalAlpha=(1-r)*.82;c.lineWidth=.42;c.strokeStyle='#f4ffff';
     c.beginPath();c.ellipse(x1,1,.54+1.88*r,.39+1.04*r,0,0,Math.PI*2);c.stroke();c.globalAlpha=1;
   }
   c.restore();
 }
 let fundo;
 // Limites das cercas no mapa. O chão e as colisões usam o mesmo cadastro.
 const yards=[[14,20,3,11,16],[46,54,27,32,51],[59,78,28,36,65]];
 const clearings=[[45,38.5,1.86],[35,46,2.1],[58,26.5,1.69],[11,33,1.86]];
 function terrain(){
  if(fundo)return fundo;
  const el=document.createElement('canvas');el.width=Vale.W*32;el.height=Vale.H*32;
  const c=el.getContext('2d');c.scale(32,32);
  let seed=316;
  const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  function fill(col){c.fillStyle=col;c.fill()}
  function rect(x,y,w,h,r,col){c.beginPath();c.roundRect(x,y,w,h,r);fill(col)}
  function oval(x,y,w,h,col){c.beginPath();c.ellipse(x,y,w,h,0,0,7);fill(col)}
  function facets(x,y,w,h,step,alpha){
    for(let j=0;j<h;j+=step)for(let i=0;i<w;i+=step){
      const a=x+i,b=y+j;
      c.beginPath();c.moveTo(a,b+step*rnd());c.lineTo(a+step*rnd(),b);c.lineTo(a+step,b+step);c.closePath();
      c.globalAlpha=rnd()*alpha;fill(rnd()<.45?'#fff9c6':'#427e8d');
    }
    c.globalAlpha=1;
  }
  function flower(x,y,s,color){
    for(let i=0;i<5;i++)oval(x+s*Math.cos(i*1.257),y+s*.76*Math.sin(i*1.257),s*.8,s*.7,color);
    oval(x,y,s*.63,s*.56,'#ffbe37');
  }
  const grass=c.createLinearGradient(0,0,27,Vale.H);
  grass.addColorStop(0,'#82c353');grass.addColorStop(.34,'#a4d851');grass.addColorStop(.68,'#97ce55');grass.addColorStop(1,'#69b84c');
  rect(0,0,Vale.W,Vale.H,0,grass);
  for(let i=0;i<96;i++)oval(Vale.W*rnd(),Vale.H*rnd(),1+6*rnd(),1+3*rnd(),i%2?'#ccea8a52':'#7ec87e3b');
  facets(0,0,Vale.W,Vale.H,2.18,.034);
  for(let i=0;i<1100;i++){
   const x=rnd()*Vale.W,y=rnd()*Vale.H;
   for(let j=0;j<3;j++){
    const a=x+j*.13;
    c.beginPath();c.moveTo(a,y);c.lineTo(a-.09+j*.08,y-rnd()*.18-.07);c.lineTo(a+.11,y);fill(i%3?'#73ad625c':'#eafb977b');
   }
   if(i%17===0){
     flower(x,y-.16,.073,i%5?'#fffde3':'#ff979e');
     flower(x+.23,y+.02,.059,i%4?'#fff3b7':'#bd9ef4');
   }
  }
  // Pequenos grupos de folhas, trevos e flores. A variação tem semente
  // própria para preservar o desenho dos outros elementos do terreno.
  {
    let state=11443;
    const next=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
    const palette=['#fff6d1','#ffe65e','#f4daff','#fffdec','#ffabaa'];
    for(let i=0;i<1890;i++){
      const x=next()*Vale.W,y=next()*Vale.H;
      const shade=next(),scale=.53+next()*.87;
      const color=shade<.3?'#66a541':shade<.65?'#76b94b':'#b8e768';
      const bloom=palette[i%palette.length];
      for(let j=0;j<3+(i%3);j++){
        const u=x+.48*scale*Math.cos(j*1.57)*next(),v=y+.26*scale*Math.sin(j*1.57);
        const r=(.072+next()*.086)*scale;
        c.beginPath();c.ellipse(u,v,r,r*.43,j*2.4,0,7);fill(color+'c8');
        if(!j||j===3){
          if(i%6===0)flower(u,v-r*.32,r*.68,bloom);
          else oval(u-r*.28,v-r*.3,r*.55,r*.28,'#e5f77b95');
        }
      }
    }
  }
  for(const [l,r,t,b,gate] of yards){
    const mid=t+3;
    rect(l+.11,t+.12,r-l+.78,b-t+.55,.83,'#78b244');
    rect(l+.31,t+.36,r-l+.38,b-t+.07,.7,'#abda5c');
    // Eixo central, alamedas entre os portões e um pátio diferente por lote.
    for(const [color,g]of [['#c89655',.08],['#ffe4a7',0]]){
      rect(l-.3,mid-.51+g,r-l+1.6,1.16,.56,color);
      rect(gate+.26,t-.27+g,1.47,mid-t+.86,.56,color);
      if(l===46)rect(49.25,mid-.33+g,1.5,b-mid+1.7,.57,color);
      if(l===59)for(const x of [61,68,74])rect(x-.5,mid-.4+g,1.32,4,.52,color);
      oval(gate+1,mid+g,1.62,1.53,color);
    }
    oval(gate+1,mid,.91,.92,'#f2b674');oval(gate+1,mid,.79,.8,'#fff1cb');
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3;
      oval(gate+1+Math.cos(a)*.49,mid+Math.sin(a)*.49,.145,.145,'#efa15d');
    }
    if(l===46){
      for(let i=0;i<5;i++)rect(50.87+i%2*.6,mid+.86+i*.42,.59,.41,.08,['#f77872','#fbb24d','#96ca55','#62c9d5','#df89bc'][i]);
    }
    for(const x of [l+.77,r+.23])for(const y of [t+1,t+1.54,t+4.57,t+5]){
      oval(x,y,.48,.36,'#589647');flower(x,y,.146,y%1?'#ffae66':'#fff4bb');
    }
  }
  oval(31,36,11.69,6.34,'#eebe72');oval(31,36,11.55,6.24,'#ffe2a4');
  for(let i=0;i<82;i++){
    const a=rnd()*Math.PI*2;
    oval(31+11*Math.cos(a),36+5.85*Math.sin(a),.16,.08,i%2?'#ebb87e':'#fff5bd');
  }
  // Faixa de areia úmida e água rasa antes do canal mais fundo.
  for(const [d,k]of [[.32,'#f2c481'],[.15,'#dcad75'],[.07,'#fff5d4'],[0,'#a0ead8'],[-.17,'#74daca'],[-.46,'#52c7d3'],[-.72,'#43b7d6']]){
   c.beginPath();
   c.moveTo(37-d,0);c.lineTo(37-d,30.92-d);
   c.quadraticCurveTo(37-d,32.02,35.7-d,31.46-d);
   c.ellipse(31,36,10.5+d,5.2+d,0,5.17,5.65,true);
   c.quadraticCurveTo(39+d,32.7,39+d,31.7);
   c.lineTo(39+d,0);c.closePath();fill(k);
  }
  c.save();c.clip();
  const deep=c.createRadialGradient(31,36,.9,31,36,7);
  deep.addColorStop(0,'#327cb670');deep.addColorStop(1,'#3585b700');
  rect(20,30,22,12,0,deep);
  facets(20,0,23,42,1.6,.059);
  for(let i=0;i<124;i++){
    const x=rnd()*22+20,y=rnd()*12+30;
    rect(x,y,.09+rnd()*.46,.037,.018,'#affffe5c');
  }
  c.restore();
  for(let i=0;i<49;i++){
    const a=rnd()*Math.PI*2,x=31+10.8*Math.cos(a),y=36+5.47*Math.sin(a);
    if(x>36&&x<39.6&&y<33||x>27.8&&x<30.2&&y<32)continue;
    oval(x,y,.1+rnd()*.075,.053,i%3?'#fff1bf':'#da9f6f');
  }
  // Faixas de lavanda no apiário, hortas de trigo e pátio de terracota.
  for(const [x,y,w,h] of [[59,53,2.4,4],[65,53,1.4,4],[70,53,1.4,4],[75.6,53,2.4,4],[63,61,2,5],[71,61,2,5]]){
    rect(x,y,w,h,.49,'#81b267');
    for(let u=.3;u<w;u+=.48)for(let v=.21;v<h;v+=.39){
      const a=x+u+rnd()*.14,b=y+v+rnd()*.18;
      oval(a,b,.245,.17,'#559662');
      for(let i=-1;i<=1;i++){
        const dx=a+i*.108,dy=b-.09-rnd()*.19;
        oval(dx,dy,.068,.21,i?'#8560ae':'#a97ccc');
        oval(dx-.014,dy-.088,.059,.1,rnd()<.35?'#f2dffe':'#d0aafa');
      }
    }
  }
  for(const y of [55,63]){
    rect(27.55,y-.63,3.9,2.22,.49,'#bc7950');
    for(let x=28;x<=31;x++)for(let i=0;i<9;i++)oval(x+rnd()*.54,y+rnd(),.08,.046,'#e39a5d');
  }
  for(const x of [6,14,19])for(const y of [55,63]){
    oval(x+.5+(x===6&&y===63?1:0),y+.48,1.79,1.42,'#8dbd5e');
  }
  oval(68.5,64.33,3.77,2.5,'#c8e697');
  for(let i=0;i<25;i++){
    const a=rnd()*Math.PI*2;
    if(Math.sin(a)<-.84)continue;
    flower(68.5+3.51*Math.cos(a),64.3+2.18*Math.sin(a),.079,i%2?'#ffe477':'#fff9d7');
  }
  // Concordâncias de curva nos encontros de vias ortogonais. Uma curva
  // interna arredonda a transição entre as duas bordas de cada rua.
  const joins=[];
  for(const [l,t,r,b,ry] of Paisagem.edges){
    for(const [u,v,w,h,rx] of Paisagem.edges){
      if(b-t<=r-l||w-u<=h-v)continue;
      for(const [x,sx] of [[l,-1],[r,1]])for(const [y,sy] of [[v,-1],[h,1]]){
        if(x<u||x>w||y<t||y>b)continue;
        const radius=Math.min(.89,(sx<0?x-u:w-x)-rx,(sy<0?y-t:b-y)-ry);
        if(radius>.23)joins.push({x,y,sx,sy,radius});
      }
    }
  }
  for(const [d,k] of [[.1,'#93ba65'],[.04,'#dcaa69'],[0,'#f6cd8a']]){
    c.save();c.strokeStyle=k;c.lineJoin='round';c.lineCap='round';
    for(const [w,line]of Paisagem.trails){
      c.lineWidth=w+2*d;c.beginPath();
      for(const [i,[x,y]]of line.entries())if(i)c.lineTo(x,y);else c.moveTo(x,y);
      c.stroke();
    }
    c.restore();
    for(const [x,y,X,Y,r] of Paisagem.edges)rect(x-d,y-d,X-x+2*d,Y-y+2*d,r,k);
    for(const {x,y,sx,sy,radius} of joins){
      const u=x+sx*d,v=y+sy*d;
      c.beginPath();c.moveTo(u-.075*sx,v-.075*sy);
      c.lineTo(x+sx*radius,v-.035*sy);
      c.quadraticCurveTo(u,v,u-.035*sx,y+sy*radius);
      c.closePath();fill(k);
    }
  }
  // A pintura é feita uma única vez no atlas. As juntas param nos
  // cruzamentos e nas pontes, sem transformar a borda em obstáculo.
  function sidewalks(){
    let patch=421;
    const noise=()=>((patch=Math.imul(patch,1664525)+1013904223>>>0)/4294967296);
    const dry=['#ffe6b0','#f6d597','#ffe2a5','#efc17f'];
    for(const [x,y,u,v,r] of Paisagem.edges){
      const along=u-x>v-y,len=along?u-x:v-y,width=along?v-y:u-x;
      if(len<3)continue;
      const city=y<21||y>=70||x>42&&y<45,village=city&&width>=1.8;
      const pavers=city?['#ffe5bf','#ffefcf','#f7d6ae','#ffe2be']:['#f9dba4','#efc48a','#ffe0a8','#efc593'];
      const count=Math.ceil((len-2*r)/(.74+(village?.13:0))),step=(len-2*r)/count;
      // Paralelepípedos alternados nas vias da vila. Interromper antes das
      // esquinas deixa a transição para as faixas de pedestres contínua.
      if(village){
        c.save();c.translate(x,y);if(!along)c.transform(0,1,1,0,0,0);
        const depth=(width-.44)/3;
        for(let i=0;i<count-1;i++){
          const a=r+i*step,t=a+.75*step;
          const free=side=>{
            const out=side<0?-.15:width+.15;
            const px=x+(along?t:out),py=y+(along?out:t);
            return Paisagem.route(px,py)>.02&&!Paisagem.onTrail(px,py)&&Paisagem.water(px,py)>.16;
          };
          if(!along&&!free(-1)&&!free(1))continue;
          if(along&&Paisagem.water(x+t,y+width*.5)<.16)continue;
          for(let j=0;j<3;j++){
            const left=a+(j%2)*step*.5,top=.205+j*depth;
            rect(left,top,step-.008,depth-.012,.065,'#c88e5442');
            rect(left+.009,top-.006,step-.032,depth-.039,.06,['#ffdb99','#fdd492','#ffd894','#fbd597'][(i*7+j*3+i*j)%4]);
            rect(left+.072,top+.016,step*.67,.032,.011,'#ffefb57a');
          }
        }
        c.restore();
      }
      for(const side of [-1,1]){
        c.save();c.translate(x,y);if(!along)c.transform(0,1,1,0,0,0);
        if(side>0){c.translate(0,width);c.scale(1,-1)}
        for(let i=0;i<count;i++){
          const a=r+i*step,t=a+.5*step,out=(side>0?width:0)+side*.15;
          const px=x+(along?t:out),py=y+(along?out:t);
          if(Paisagem.route(px,py)<.055||Paisagem.onTrail(px,py)||Paisagem.water(px,py)<.28)continue;
          const tone=pavers[Math.floor(4*noise())];
          if(village){
            // Passeio em pedra clara com um meio-fio estreito e abaulado.
            rect(a-.015,-.31,step+.03,.51,.03,'#916c48ab');
            rect(a,-.33,step-.023,.46,.052,tone);
            rect(a+.038,-.32,step-.102,.044,.021,'#fff7d1');
            rect(a,.129,step-.015,.085,.024,'#f8dfa4');
          }else{
            const z=.165+noise()*.065;
            rect(a,.034,step-.024,z,.053,'#ca995c');
            rect(a,-.025,step-.024,z,.054,tone);
          }
          if(noise()<.25){
            oval(t,.34,.113,.048,'#cd965e75');
            oval(t-.18,.38,.045,.044,'#fff4c0ad');
          }
        }
        c.restore();
      }
    }
    // As trilhas do bosque têm seixos soltos. Nas do vale, lajes largas
    // alternam com terra batida. O veio acompanha as curvas em vez da grade.
    for(const [width,line] of Paisagem.trails){
      const vale=line[0][1]>=54,forest=line[0][1]>=29&&line[0][0]<=20;
      if(!vale&&!forest&&line[0][1]>=20)continue;
      let t=.28;
      for(let j=1;j<line.length;j++){
        const [x,y]=line[j-1],[u,v]=line[j],len=Math.hypot(u-x,v-y);
        c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
        for(;t<len;t+=.36+noise()*.59){
          const px=x+(u-x)*t/len,py=y+(v-y)*t/len;
          if(Paisagem.route(px,py)<.05||Paisagem.water(px,py)<.06)continue;
          const side=noise()>.5?1:-1;
          const a=.12+.2*noise(),b=side*(width*.5-.164);
          oval(t,b+.03,a,.09,'#cb8f547e');
          oval(t,b,a,.085,dry[Math.floor(4*noise())]);
          if(noise()<.75)oval(t-.18,-b,.117,.055,'#e4b178');
          if(vale||forest){
            const s=.13+noise()*.17,k=(noise()-.5)*.38;
            oval(t,k+.06,s,s*1.16,'#cf965e85');
            oval(t,k,s,s*1.14,vale?'#ffe1a6':'#ffd99b');
            oval(t-.06,k-.13,s*.58,.043,'#ffebbc');
          }
        }
        t-=len;c.restore();
      }
    }
  }
  sidewalks();
  // Jardim individual, caminho até a porta e canteiros de cada família.
  for(const [iHome,{x,y}] of Bairro.homes.entries()){
    rect(x-3.97,71.8,8.96,6.87,.96,'#77b75b');
    rect(x-3.81,72,8.64,6.49,.8,'#b2da70');
    rect(x-.39,y-1,1.78,3.33,.35,'#d8a06c');
    rect(x-.33,y-1,1.66,3.28,.34,'#ffebc6');
    for(let j=0;j<5;j++)rect(x-.27,y+j*.58,1.54,.52,.1,'#f7d496');
    for(const k of [-1,1]){
      const u=x+.5+k*2.55;
      rect(u-1.24,y+.46,2.48,.82,.37,'#49945b');
      const accent=['#fa9f91','#fff8df','#fbb44d','#b898ef','#fad477','#ff9cc6'][iHome%6];
      for(let i=0;i<6;i++)flower(u-.95+i*.38,y+.86+.13*Math.sin(i*5),.119,i%3===0?'#fff4c8':accent);
    }
  }
  // Lajes baixas de travessia, sempre fora da água.
  for(const [x,y]of [[29,25],[11,27],[45,30.5],[68,46],[11,51.6],[68,54]]){
    for(const a of [-.62,0,.62]){
      rect(x+a-.19,y-.74,.38,1.48,.115,'#daab69');
      rect(x+a-.19,y-.79,.38,1.48,.115,'#ffedbb');
    }
  }
  for(let i=0;i<1550;i++){const x=rnd()*81,y=rnd()*69;if(Paisagem.route(x,y)<-.14)oval(x,y,.06+rnd()*.18,.065,i%2?'#ffe5ab':'#eaba79')}
  // Ampliar as clareiras onde os caminhos se encontram.
  for(const [x,y,r] of clearings){
    for(const [f,color] of [[1,'#f6cd8a'],[.88,'#ffde9f'],[.74,'#dc9958'],[.695,'#fff0be']])oval(x,y,r*f,r*f,color);
    flower(x,y,.37,'#e8b47b');
  }
  Arquitetura.streetscape(c);
  rect(4.9,18.9,11.2,6.25,.47,'#88b647');
  for(let j=0;j<6;j++)for(const x of [5,11]){
    const y=19+j;
    rect(x,y+.1,5,.91,.42,'#793f2e');
    rect(x,y+.06,5,.82,.41,'#ad6039');
    rect(x+.08,y+.09,4.8,.36,.18,'#c37a48');
    for(let i=0;i<28;i++)oval(x+.27+rnd()*4.5,y+.17+rnd()*.53,rnd()*.08+.03,.047,i%2?'#693d293b':'#ffbb694d');
  }
  for(const [x,y,n,h] of Paisagem.bridges){
   c.save();c.translate(x,y);if(h){c.translate(2,0);c.rotate(Math.PI/2)}
   // A sombra passa por baixo do tabuleiro. Os batentes ficam fora da faixa de passagem.
   rect(-.04,.04,n+.11,2.26,.17,'#3f576649');
   rect(-.13,0,n+.26,2,.08,'#915b48');
   for(let i=0;i<n*3+1;i++){
     const x=i/3-.14;
     rect(x,.06,.302,1.88,.05,i%2?'#d99456':'#e0a05e');
     rect(x+.014,.1,.042,1.8,.02,'#ffe0a0');
     rect(x+.16,.34+i%4*.16,.031,.71,.015,'#ac653e80');
     for(const v of [.24,1.76])oval(x+.15,v,.045,.042,'#854632');
   }
   for(let j of [.04,1.96]){
     rect(-.1,j-.06,n+.2,.12,.045,'#925436');
     for(let i=0;i<=n;i++){
       if(i!==0&&i!==n&&i%2)continue;
       oval(i,j,.17,.17,'#764530');oval(i,j-.08,.14,.12,'#ffd08c');
     }
   }c.restore();
  }
  fundo=el;return el;
 }
 // A entrada da casa e a soleira da rua compartilham a mesma coordenada.
 const walkways=Arquitetura.stoops;
 function map(P,build,trees,objects=[],field={}){
   const el=document.createElement('canvas');el.width=Vale.W*13;el.height=Vale.H*13;
   const c=el.getContext('2d');c.scale(13/16,13/16);c.drawImage(terrain(),0,0,Vale.W*16,Vale.H*16);
   if(typeof Estrada41!=='undefined')Estrada41.road(c);
   walkways(c,build);
   for(const k in field){
     const [x,y]=k.split(',').map(Number),p=field[k];
     Volume.put(c,Objetos.plant(p.c,p.st),x*16+8,y*16+11,.91);
   }
   for(const o of objects){
     if(o.model)Volume.put(c,o.model(),(o.x0+o.x1)/2,o.base,.82);
     else if(o.rail){
       const [x,y,dirs,wood]=o.rail;c.fillStyle=wood?'#a65b34':'#fffbea';
       for(const [i,[a,b]]of [[-1,0],[1,0],[0,-1],[0,1]].entries())
         if(dirs[i])c.fillRect(x-1.3+Math.min(0,a)*8,y-1.3+Math.min(0,b)*8,2.6+8*Math.abs(a),2.6+8*Math.abs(b));
     }
   }
   for(const tr of trees){
     const im=Quintais.tree(tr);
     Volume.put(c,im,tr.x*16+8,tr.y*16+14,.63);
   }
   for(const p of Vale.spots)Vale.draw(c,p,0,null,true);
   Volume.put(c,fountainModel(),fountain.x,fountain.y);
   for(const b of build)VilaPoly.draw(c,{...b,swing:0},b.polyTime||0,{fx:-20,fy:-20},false);
   const x=P.fx*16,y=P.fy*16;
   c.beginPath();c.arc(x,y,26,0,7);c.fillStyle='#9c3156';c.fill();c.strokeStyle='white';c.lineWidth=6;c.stroke();
   Objetos.fit(c,Bonecos.person('lorena',{hairColor:'mel'}),x,y-6,50,56);
   return el;
 }
 return {terrain,map,yards,clearings,walkways,fountain,drawFountain};
})();
