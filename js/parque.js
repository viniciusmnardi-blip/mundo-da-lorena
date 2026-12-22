// Uma maquete única serve de piso e de mapa. As estradas e o lago usam as
// coordenadas da lógica de caminhada. As juntas das pontes ficam transitáveis.
const Parque=(()=>{
 let fundo;
 // Limites das cercas no mapa. O chão e as colisões usam o mesmo cadastro.
 const yards=[[14,20,3,11,16],[46,54,27,32,51],[59,78,28,36,65]];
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
  grass.addColorStop(0,'#93d18a');grass.addColorStop(.34,'#b6df88');grass.addColorStop(.68,'#a2d580');grass.addColorStop(1,'#74bc86');
  rect(0,0,Vale.W,Vale.H,0,grass);
  for(let i=0;i<96;i++)oval(Vale.W*rnd(),Vale.H*rnd(),1+6*rnd(),1+3*rnd(),i%2?'#ccea8a52':'#7ec87e3b');
  facets(0,0,Vale.W,Vale.H,1.55,.069);
  for(let i=0;i<3560;i++){
   const x=rnd()*Vale.W,y=rnd()*Vale.H;
   for(let j=0;j<3;j++){
    const a=x+j*.13;
    c.beginPath();c.moveTo(a,y);c.lineTo(a-.09+j*.08,y-rnd()*.18-.07);c.lineTo(a+.11,y);fill(i%3?'#73ad625c':'#eafb977b');
   }
   if(i%12===0){
     flower(x,y-.16,.073,i%5?'#fffde3':'#ff979e');
     flower(x+.23,y+.02,.059,i%4?'#fff3b7':'#bd9ef4');
   }
  }
  for(const [l,r,t,b,gate] of yards){
    rect(l+.1,t+.2,r-l+.8,b-t+.92,.69,'#88bb6c');
    rect(l+.26,t+.31,r-l+.48,b-t+.7,.57,'#c0e789');
    // Pequenas lajes de jardim apontam para as aberturas da cerca.
    for(const i of [gate,gate+1])for(let j=0;j<4;j++){
      oval(i+.5,t+j*.57+.34,.42,.248,'#cca27a');
      oval(i+.5,t+j*.57+.29,.42,.235,'#fce3b9');
    }
    for(const i of [l+1,r-1]){
      for(let j=t+1;j<b;j+=.41){
        if(j>=t+1.88&&j<t+4)continue;
        oval(i+.51,j+.16,.38,.28,'#5b9c68');
        oval(i+.51,j,.33,.23,j%1>.5?'#a1d46a':'#7cc669');
        flower(i+.41+rnd()*.2,j,.089,j%1>.4?'#ff95ad':'#fff7d2');
      }
    }
  }
  oval(31,36,11.69,6.34,'#eebe72');oval(31,36,11.55,6.24,'#ffe2a4');
  for(let i=0;i<200;i++){
    const a=rnd()*Math.PI*2;
    oval(31+11*Math.cos(a),36+5.85*Math.sin(a),.16,.08,i%2?'#ebb87e':'#fff5bd');
  }
  for(const [d,k]of [[.15,'#c69062'],[.07,'#fffbcc'],[0,'#7fe6de'],[-.27,'#50c9db'],[-.7,'#42b0d6']]){
   c.beginPath();
   c.moveTo(37-d,0);c.lineTo(37-d,30.92-d);
   c.quadraticCurveTo(37-d,32.02,35.7-d,31.46-d);
   c.ellipse(31,36,10.5+d,5.2+d,0,5.17,5.65,true);
   c.quadraticCurveTo(39+d,32.7,39+d,31.7);
   c.lineTo(39+d,0);c.closePath();fill(k);
  }
  c.save();c.clip();facets(20,0,23,42,1.3,.127);
  for(let i=0;i<430;i++){
    const x=rnd()*22+20,y=rnd()*12+30;
    rect(x,y,.09+rnd()*.46,.037,.018,'#affffe5c');
  }
  c.restore();
  for(let i=0;i<92;i++){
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
  for(const [d,k] of [[.1,'#93ba65'],[.04,'#dcaa69'],[0,'#f6cd8a']]){
    for(const [x,y,X,Y,r] of Paisagem.edges)rect(x-d,y-d,X-x+2*d,Y-y+2*d,r,k);
  }
  for(let i=0;i<3200;i++){const x=rnd()*81,y=rnd()*69;if(Paisagem.route(x,y)<-.14)oval(x,y,.06+rnd()*.18,.065,i%2?'#ffe5ab':'#eaba79')}
  for(const [x,y,X,Y,r]of [Paisagem.village,Paisagem.plaza,[59.6,24.81,79.44,27.82,.48],[59.9,36.83,78.88,39.75,.53],[40.2,23.93,54.25,26.92,.5],[37.1,56.91,48.4,60.77,.95]]){
    rect(x-.09,y-.06,X-x+.18,Y-y+.25,r,'#cd8879');
    rect(x-.06,y-.1,X-x+.12,Y-y+.14,r,'#fff1c4');
    const royal=x===22,market=x===40;
    rect(x,y,X-x,Y-y,r,royal?'#c47e81':market?'#dd9c87':'#b8958c');
    c.save();c.clip();
    const stone=royal?['#ed9ca0','#f9b1ad','#ffaeb3','#f7adb1']:market?['#ffc6a8','#ffdbaf','#ffcdac','#ffcead']:['#e9bca3','#f6d5ba','#f8cab0','#ffd6b7'];
    for(let j=0;j<(Y-y)*2;j++)for(let i=-1;i<X-x;i++){
      const l=x+i+j%2*.5,t=y+.5*j;
      rect(l,t,.974,.466,.081,stone[Math.floor(rnd()*4)]);
      rect(l+.063,t+.004,.83,.041,.02,'#fff9d975');
      rect(l+.086,t+.418,.82,.047,.02,'#a7515d35');
    }
    for(let k=0;k<4;k++){
      const pad=.045+k*.083;
      c.strokeStyle=['#ad6665','#fff1be','#f4bb8a','#fff3ce'][k];c.lineWidth=.09;
      c.beginPath();c.roundRect(x+pad,y+pad,X-x-2*pad,Y-y-2*pad,Math.max(.12,r-pad));c.stroke();
    }
    for(let j=x+1;j<X-.5;j+=1.25)for(const v of [y+.172,Y-.172]){
      c.save();c.translate(j,v);c.rotate(Math.PI/4);rect(-.087,-.087,.174,.174,.018,'#c37063');c.restore();
    }
    c.restore();
  }
  // Roseta da fonte e acesso contínuo entre as duas praças.
  for(const [r,col] of [[2.16,'#d88b80'],[2.05,'#fff1c7'],[1.9,'#f1aa93'],[1.72,'#ffe2b4'],[1.4,'#d4867d']])oval(49,15,r,r*.77,col);
  for(let i=0;i<16;i++){
    const a=Math.PI*i/8;
    oval(49+Math.cos(a)*1.82,15+Math.sin(a)*1.4,.076,.076,'#fff2bc');
  }
  for(const [x,y,n] of [[40,16,2],[57,18,2],[78,17,3],[27.5,15.59,2],[44,18,2],[57,25.37,3],[79,25.32,2],[79,37.26,2],[67,39,2]]){
   for(let j=0;j<2;j++)for(let k=0;k<n;k++)rect(x+k,y+j*.5,.98,.47,.065,j?'#ffcd9a':'#ffddae');
  }
  rect(4.94,18.95,11.12,6.19,.35,'#a5694e');
  for(let j=0;j<6;j++)for(let i=0;i<11;i++){
   const x=5+i,y=19+j;
   rect(x,y,.97,.87,.19,'#c78152');
   for(let m=0;m<3;m++){
     rect(x+.09,y+.12+m*.24,.8,.175,.086,'#af6c4c');
     rect(x+.08,y+.09+m*.24,.8,.094,.042,'#e9ad77');
   }
  }
  for(const [x,y,n,h] of [[37,16,2,false],[28,31,5,true]]){
   c.save();c.translate(x,y);if(h){c.translate(2,0);c.rotate(Math.PI/2)}
   rect(-.13,0,n+.26,2,.08,'#915b48');
   for(let i=0;i<n*3+1;i++){
     const x=i/3-.14;
     rect(x,.06,.302,1.88,.05,i%2?'#d48a4e':'#e6a962');
     rect(x+.014,.1,.042,1.8,.02,'#ffe0a0');
     rect(x+.16,.34+i%4*.16,.031,.71,.015,'#ac653e80');
     for(const v of [.24,1.76])oval(x+.15,v,.045,.042,'#854632');
   }
   for(let j of [.04,1.96]){
     rect(-.1,j-.06,n+.2,.12,.045,'#925436');
     for(let i=0;i<=n;i++){oval(i,j,.17,.17,'#764530');oval(i,j-.08,.14,.12,'#ffd08c')}
   }c.restore();
  }
  fundo=el;return el;
 }
 // A entrada da casa e a soleira da rua compartilham a mesma coordenada.
 function walkways(c,build){
   c.save();c.scale(16,16);
   for(const {id,door:[dx,dy]} of build){
     const x=dx+.5,royal=id==='castelo',r=royal?1.26:.78;
     const tile=(u,v,w,h,k,col)=>{c.beginPath();c.roundRect(u,v,w,h,k);c.fillStyle=col;c.fill()};
     const walk=id==='floricultura'?4:id==='galinheiro'?7:id==='escola'?2:royal?4:1.32;
     const width=royal?2:1;
     for(let j=0;j<walk*2;j++){
       const l=x-width*.5,y=dy+j*.5;
       tile(l-.035,y,width+.07,.5,.08,royal?'#bb686e':'#cc8d6e');
       tile(l,y,width,.43,.075,royal?'#ffcfac':'#ffe1b1');
       tile(l+.07,y+.015,width-.14,.053,.02,'#fff3d0');
     }
     tile(x-r,dy-.04,r*2,1,.15,'#95595c');
     tile(x-r+.04,dy-.09,r*2-.08,.97,.12,'#ffeac1');
     tile(x-r+.13,dy+.025,r*2-.26,.74,.08,royal?'#b8325a':'#b45a58');
     tile(x-r+.18,dy+.12,r*2-.36,.55,.065,royal?'#d4476a':'#de9076');
     c.save();c.translate(x,dy+.39);c.rotate(Math.PI/4);
     tile(-.15,-.15,.3,.3,.02,'#fff1b0');tile(-.087,-.087,.174,.174,.02,'#ea9f54');c.restore();
   }
   c.restore();
 }
 function map(P,build,trees){
   const el=document.createElement('canvas');el.width=Vale.W*13;el.height=Vale.H*13;
   const c=el.getContext('2d');c.scale(13/16,13/16);c.drawImage(terrain(),0,0,Vale.W*16,Vale.H*16);walkways(c,build);
   for(const tr of trees){
     const im=Objetos.model(tr.kind==='cherry'?'tree1':tr.kind==='pine'?'tree2':'tree0');
     Volume.put(c,im,tr.x*16+8,tr.y*16+14,.63);
   }
   for(const p of Vale.spots)Vale.draw(c,p,0,null,true);
   for(const b of build)VilaPoly.draw(c,{...b,swing:0},b.polyTime||0,{fx:-20,fy:-20},false);
   const x=P.fx*16,y=P.fy*16;
   c.beginPath();c.arc(x,y,26,0,7);c.fillStyle='#9c3156';c.fill();c.strokeStyle='white';c.lineWidth=6;c.stroke();
   Objetos.fit(c,Bonecos.person('lorena',{hairColor:'mel'}),x,y-6,50,56);
   return el;
 }
 return {terrain,map,yards,walkways};
})();
