// Uma maquete única serve de piso e de mapa. As estradas e o lago usam as
// coordenadas da lógica de caminhada. As juntas das pontes ficam transitáveis.
const Parque=(()=>{
 let fundo;
 function terrain(){
  if(fundo)return fundo;
  const el=document.createElement('canvas');el.width=2688;el.height=1728;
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
  rect(0,0,84,54,0,'#b1db83');
  for(let i=0;i<96;i++)oval(84*rnd(),54*rnd(),1+6*rnd(),1+3*rnd(),i%2?'#ccea8a52':'#7ec87e3b');
  facets(0,0,84,54,1.75,.134);
  for(let i=0;i<2700;i++){
   const x=rnd()*84,y=rnd()*54;
   for(let j=0;j<3;j++){
    const a=x+j*.13;
    c.beginPath();c.moveTo(a,y);c.lineTo(a-.09+j*.08,y-rnd()*.18-.07);c.lineTo(a+.11,y);fill(i%3?'#73ad625c':'#eafb977b');
   }
   if(i%14===0){oval(x,y-.18,.14,.09,i%2?'#fff8d0':'#ffa4ab');oval(x+.23,y,.1,.09,'#fff7bc')}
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
  c.save();c.clip();facets(20,0,23,42,1.3,.23);c.restore();
  for(const [d,k] of [[.1,'#93ba65'],[.04,'#dcaa69'],[0,'#f6cd8a']]){
    for(const [x,y,X,Y,r] of Paisagem.edges)rect(x-d,y-d,X-x+2*d,Y-y+2*d,r,k);
  }
  for(let i=0;i<2400;i++){const x=rnd()*81,y=rnd()*48;if(Paisagem.route(x,y)<-.14)oval(x,y,.06+rnd()*.18,.065,i%2?'#ffe5ab':'#eaba79')}
  for(const [x,y,X,Y,r]of [Paisagem.village,Paisagem.plaza]){
    rect(x-.09,y-.06,X-x+.18,Y-y+.25,r,'#cd8879');
    rect(x-.06,y-.1,X-x+.12,Y-y+.14,r,'#fff1c4');
    rect(x,y,X-x,Y-y,r,'#edb391');
    c.save();c.clip();
    for(let j=0;j<(Y-y)*2;j++)for(let i=-1;i<X-x;i++)rect(x+i+j%2*.5,y+.5*j,.965,.46,.09,['#ffcfac','#ffd8b0','#f9c5a8','#fed0b3'][Math.floor(rnd()*4)]);
    c.restore();
  }
  rect(4.94,18.95,11.12,6.19,.35,'#a5694e');
  for(let j=0;j<6;j++)for(let i=0;i<11;i++)rect(5+i,19+j,.97,.87,.19,'#d28d55');
  for(const [x,y,n,h] of [[37,16,2,false],[28,31,5,true]]){
   c.save();c.translate(x,y);if(h){c.translate(2,0);c.rotate(Math.PI/2)}
   rect(-.13,0,n+.26,2,.08,'#915b48');
   for(let i=0;i<n*3+1;i++)rect(i/3-.14,.06,.302,1.88,.05,i%2?'#d48a4e':'#e6a962');
   for(let j of [.04,1.96]){
     rect(-.1,j-.06,n+.2,.12,.045,'#925436');
     for(let i=0;i<=n;i++){oval(i,j,.17,.17,'#764530');oval(i,j-.08,.14,.12,'#ffd08c')}
   }c.restore();
  }
  fundo=el;return el;
 }
 function map(P,build,trees){
   const el=document.createElement('canvas');el.width=1092;el.height=702;
   const c=el.getContext('2d');c.scale(13/16,13/16);c.drawImage(terrain(),0,0,1344,864);
   for(const tr of trees){
     const im=Objetos.model(tr.kind==='cherry'?'tree1':tr.kind==='pine'?'tree2':'tree0');
     Volume.put(c,im,tr.x*16+8,tr.y*16+14,.63);
   }
   for(const b of build)VilaPoly.draw(c,{...b,swing:0},b.polyTime||0,{fx:-20,fy:-20},false);
   const x=P.fx*16,y=P.fy*16;
   c.beginPath();c.arc(x,y,26,0,7);c.fillStyle='#9c3156';c.fill();c.strokeStyle='white';c.lineWidth=6;c.stroke();
   Objetos.fit(c,Bonecos.person('lorena',{hairColor:'mel'}),x,y-6,50,56);
   return el;
 }
 return {terrain,map};
})();
