// A criança aponta a lanterna com qualquer distância de arrasto.
// Os alvos têm ângulos diferentes mesmo em telas muito estreitas.
const Missoes=(()=>{
 const ivory='#fff6dd',ink='#423853',sun='#ffbe3d',mint='#16ae94',coral='#ee6379',blue='#4884d2';
 const palette=[coral,blue,'#f6ae26',mint,'#9871cf'];
 const initials=['ursinho','coelhinho','gatinho','corujinha','cachorrinho'];
 const arc=[[80,289],[201,170],[360,118],[519,170],[640,289]];
 const clamp=v=>Math.max(0,Math.min(1,v));
 const angle=(x,y)=>Math.atan2(x-360,407-y);
 const choose=i=>[145+i*215,394];
 function make(id,rand,level){
   const offset=Math.floor(rand()*3);
   const order=Array.from({length:3},(_,i)=>(i+offset)%3);
   const g={id,level,order,mission:true,n:0,clock:0,change:-2,touchTime:-3,won:false,drag:null,
     progress:0,dir:0,targets:[],selected:false,found:new Set()};
   if(id==='luz'){
     const indexes=[[2,0,4],[1,3,0,4],[0,1,2,3,4],[0,1,2,3,4],[0,1,2,3,4]][level-1];
     g.targets=indexes.map((j,k)=>({x:arc[j][0],y:arc[j][1],type:(k+level-1+offset)%5}));
     g.queue=[...g.targets];
     for(let i=g.queue.length-1;i;i--){const j=Math.floor(rand()*(i+1));[g.queue[i],g.queue[j]]=[g.queue[j],g.queue[i]]}
     g.queue.length=level;
   }else if(id==='pulseira'){
     const rules=[[0,1],[0,1,2],[0,0,2],[0,1,2,1],[0,1,1,2]][level-1];
     g.sequence=Array.from({length:10},(_,i)=>order[rules[i%rules.length]]);
     g.count=level+1;g.start=10-g.count;
   }else{
     g.count=level+1;
     g.sequence=Array.from({length:g.count},(_,i)=>order[(i+Math.floor(i/3)+(level%3))%3]);
     g.houses=order.slice().reverse();
   }
   return g;
 }
 function prompt(g){
   if(g.won)return 'Muito bem!';
   if(g.id==='luz'){
     if(g.n===0)return 'Qual é a pilha de brinquedo?';
     if(g.n===1)return 'Deslize o botão até a estrela.';
     const obj=g.queue[g.n-2];
     return 'Segure e ilumine '+([1,3].includes(obj.type)?'a ':'o ')+initials[obj.type]+'.';
   }
   return g.id==='pulseira'?'Qual peça vem agora? Continue o desenho.':'Leve a caixa até a casa com o mesmo símbolo.';
 }
 function beadPos(i){
   const a=(i-4.5)*.279;
   return [360+277*Math.sin(a),48+205*Math.cos(a)];
 }
 const housePos=i=>[134+226*i,201];
 function done(g){
   g.n++;g.change=g.clock;g.drag=null;g.selected=false;
   if(g.n===(g.id==='luz'?g.queue.length+2:g.count)){g.won=true;return 'win'}
   return 'ok';
 }
 function act(g,x,y,kind){
   if(g.won)return;
   if(kind==='cancel'){g.drag=null;g.progress=0;return}
   if(kind==='start')g.drag={x,y,ox:x,oy:y};
   const d=g.drag;if(!d)return;
   d.x=x;d.y=y;g.touchTime=g.clock;
   if(g.id==='luz'&&g.n>=2){
     if(Math.hypot(x-360,y-407)>24)g.dir=Math.min(1.41,Math.max(-1.41,angle(x,y)));
     if(kind==='end'){g.drag=null;g.progress=0}
     return;
   }
   if(kind!=='end')return;
   g.drag=null;
   const near=(x,y,p,r)=>Math.hypot(x-p[0],y-p[1])<r;
   const pick=[0,1,2].find(i=>near(d.ox,d.oy,choose(i),87));
   const moved=Math.hypot(x-d.ox,y-d.oy)>44;
   if(g.id==='luz'){
     if(!g.n){
       if(pick==null)return;
       if(g.order[pick]!==1||moved&&!near(x,y,[357,162],125))return 'miss';
     }else if(!near(x,y,[492,322],78)||moved&&!near(d.ox,d.oy,[230,322],89))return 'miss';
     return done(g);
   }
   if(g.id==='pulseira'){
     if(pick==null)return;
     const slot=g.start+g.n;
     if(g.sequence[slot]!==pick||moved&&!near(x,y,beadPos(slot),92))return 'miss';
     return done(g);
   }
   if(near(x,y,[360,386],99)){g.selected=true;return 'pick'}
   const j=[0,1,2].find(i=>near(x,y,housePos(i),110));
   if(j==null)return;
   if(moved&&!near(d.ox,d.oy,[360,386],115))return;
   if(g.houses[j]!==g.sequence[g.n])return 'miss';
   g.from=[x,y];return done(g);
 }
 function step(g,dt){
   g.clock+=dt;
   if(g.id!=='luz'||g.n<2||g.won||!g.drag)return;
   const goal=g.queue[g.n-2];
   if(Math.abs(angle(goal.x,goal.y)-g.dir)>.218){g.progress=0;return}
   g.progress+=Math.min(.1,dt);
   if(g.progress<.4)return;
   g.progress=0;g.found.add(goal.type);g.last=goal;
   const d=g.drag,r=done(g);
   if(!g.won)g.drag=d;
   return r;
 }
 function draw(c,g,cover){
   const {dot,box,line,path,text,star}=Pilotos.paint(c);
   const {clock:t,n,drag:d}=g,e=clamp((t-g.change)/.43),bright=g.won;
   const place=(x,y,s,fn,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);fn();c.restore()};
   function back(a,b){
     const wash=c.createLinearGradient(0,0,0,480);wash.addColorStop(0,a);wash.addColorStop(1,b);
     box(0,0,720,480,0,wash);
   }
   function gem(i,x,y,s=1){
     place(x,y,s,()=>{
       dot(0,6,33,'#653e5533');
       if(i===0){dot(0,0,34,ivory);dot(0,0,29,coral);dot(-8,-9,8,'#fff9')}
       if(i===1){box(-31,-31,62,62,12,ivory);box(-26,-26,52,52,9,blue);line(-13,-14,10,-14,6,'#fff9')}
       if(i===2){star(0,0,39,ivory);star(0,0,31,'#ffad24');star(-4,-5,11,'#ffe986')}
     });
   }
   function animal(type,x,y,s=1){
     const fur=['#d6945b','#f6eafb','#f48956','#a596e3','#b6c0d1'][type];
     place(x,y,s,()=>{
       for(const side of [-1,1]){
         if(type===1){dot(16*side,-29,10,fur,27);dot(16*side,-31,5,'#ffb4ce',17)}
         else if(type===0){dot(25*side,-21,15,fur);dot(25*side,-21,9,'#85474b')}
         else if(type===4)dot(30*side,-9,13,'#6a6785',26);
         else path([[side*32,-5],[side*29,-38],[side*7,-23]],fur);
       }
       dot(0,1,34,fur,29);
       if(type===3)for(const k of [-1,1])dot(k*14,0,16,ivory);
       else dot(0,12,18,ivory,13);
       for(const k of [-1,1]){
         dot(k*15,0,5.5,ink,7);dot(k*15-1.1,-2.4,2,'#fff');
         dot(k*22,10,5,'#fa82a4',3);
       }
       if(type===3)path([[-6,5],[0,14],[6,5]],sun);
       else{dot(0,8,5,ink,3.5);line(0,10,0,14,2,ink);line(-4,15,4,15,2,ink)}
     });
   }
   function lamp(x,y,s,rot,lit){
     place(x,y,s,()=>{
       box(-24,-4,48,69,12,'#704870');box(-20,-8,40,69,12,'#ec7762');
       for(let i=0;i<3;i++)line(-13,33+i*8,13,33+i*8,4,'#bd4d59');
       path([[-23,7],[-43,-27],[43,-27],[23,7]],'#ea8e2e');
       box(-44,-42,88,21,7,'#884662');box(-40,-42,80,16,5,lit?'#fff99c':ivory);
       line(-22,-16,-13,0,5,'#ffdc85');dot(0,15,9,ink);dot(0,13,7,lit?mint:sun);
     },rot);
   }
   function battery(x,y,s=1){
     place(x,y,s,()=>{
       box(-55,-25,108,50,9,'#343651');box(49,-11,12,22,4,ivory);box(5,-25,48,50,4,sun);
       text('−',-28,0,32,ivory);text('+',31,0,32);line(-42,-16,0,-16,5,'#ffffff82');
     });
   }
   function reward(x,y){
     for(let i=0;i<9;i++)star(x+Math.cos(i*.698)*e*77,y+Math.sin(i*.698)*e*67,12*(1-e),ivory);
   }
   if(g.id==='luz'){
     back('#272653','#584e95');
     for(let i=0;i<41;i++)star(i*107%721,i*61%282,2+i%5,'#ffffff88');
     if(n<2&&!cover){
       for(let i=0;i<6;i++)dot(80+i*133,445,111,'#373768',150);
       lamp(361,163,3,Math.PI/2,n===1&&d?.x>419);
       box(239,107,199,114,23,ink);box(249,116,178,95,13,'#585679');
       if(!n){
         text('?',340,167,69,ivory);
         for(const [i,k] of g.order.entries()){
           let [x,y]=choose(i);dot(x,y+3,76,'#272653');dot(x,y-3,73,'#827ac2');
           if(d&&Math.hypot(d.ox-x,d.oy-y)<87){x=d.x;y=d.y}
           if(k===1)battery(x,y);
           if(k===0){dot(x,y,49,coral);dot(x-16,y-18,12,'#fff8');star(x+3,y,25,ivory)}
           if(k===2)gem(2,x,y,1.44);
         }
       }else{
         const a=choose(g.order.indexOf(1)),z=1-e;
         battery(345+z*(a[0]-345),164+z*(a[1]-164),1.19);
         line(230,322,492,322,62,'#222044');line(230,322,492,322,39,'#68659b');star(492,322,47,sun);
         path([[338,305],[361,322],[338,339]],ivory,9);
         dot(d?Math.min(492,Math.max(230,d.x)):230,322,48,ivory);dot(d?Math.min(492,Math.max(230,d.x)):230,317,37,mint);
       }
       return;
     }
     const goal=g.queue[Math.max(0,n-2)]||g.last;
     const dir=cover?angle(goal.x,goal.y):g.dir;
     dot(630,65,38,'#fff5bd');dot(647,52,34,'#302b5b');
     for(let j=0;j<12;j++){
       const x=15+j*67,y=193+62*Math.cos(j*3.2);
       path([[x-94,333],[x,y-62],[x+94,333]],'#333360');
       path([[x-66,285],[x,y-42],[x+66,285]],'#383c70');
     }
     dot(360,465,589,'#252b50',182);
     const on=!!d||cover;
     if(on){
       const beam=c.createRadialGradient(360,407,16,360,407,364);beam.addColorStop(0,'#fffbea');beam.addColorStop(.84,'#ffe98880');beam.addColorStop(1,'#ffe78b00');
       place(360,407,1,()=>path([[-26,-22],[-109,-372],[109,-372],[26,-22]],beam),dir);
     }
     for(const p of g.targets){
       const {x,y,type}=p,done=g.found.has(type),lit=on&&Math.abs(angle(x,y)-dir)<.218;
       if(lit||done){dot(x,y,57,'#ffec7e48');dot(x,y,50,'#ffec7e33')}
       else{dot(x,y,47,'#22224477');c.globalAlpha=p===goal?.64:.32}
       animal(type,x,y+Math.sin(t*3+type)*2);c.globalAlpha=1;
       for(let j=-1;j<=1;j++)dot(x+j*26,y+39+Math.abs(j)*5,26,done?'#38ac93':'#33667a',20);
       if(done)star(x,y+40,14,ivory);
       if(p===goal&&!done){
         c.lineWidth=6;c.strokeStyle='#ffdb71';c.beginPath();c.arc(x,y,55,-Math.PI/2,-Math.PI/2+Math.PI*2*(g.progress/.4||.025));c.stroke();
         if(!on&&t-g.touchTime>3)star(x,y-57,10+4*Math.sin(5*t),sun);
       }
     }
     box(16,14,123,110,34,'#fff4dc');animal(goal.type,76,73,1.1);
     for(let j=0;j<g.level;j++)star(290+(j-(g.level-1)/2)*38,37,16,j<n-2?sun:'#79719a');
     if(!on&&!bright)path([[287,363],[309,337],[320,333]],'#ffffff99',6);
     lamp(360,407,1.03,dir,on||bright);
     if(g.last)reward(g.last.x,g.last.y);
   }else if(g.id==='pulseira'){
     back('#fbccdb','#e3bcff');
     for(let j=0;j<8;j++)star(j*101+9,44+j%2*239,13,'#fff6');
     box(42,18,636,304,57,'#b474a3');box(42,12,636,301,57,ivory);
     dot(360,159,178,'#fbe5da',75);
     const row=Array.from({length:10},(_,i)=>beadPos(i));path(row,'#e19e5b',9);
     const here=g.start+n;
     for(const [i,[x,y]] of row.entries()){
       if(i<here){
         const k=g.sequence[i],u=i===here-1?1-e:0,a=choose(k);
         gem(k,x+u*(a[0]-x),y+u*(a[1]-y)-55*Math.sin(u*Math.PI),.83);
       }else{
         dot(x,y,29,i===here?'#54c2ab':'#c7aad0');dot(x,y,23,ivory);
         if(i===here)text('?',x,y,34);
       }
     }
     const i=here-1;if(i>=0)reward(...row[i]);
     for(let j=0;j<3;j++){const [x,y]=choose(j);dot(x,y+9,65,'#ab6bae',58);dot(x,y,65,ivory,58);gem(j,x,y,1.19)}
     if(d){const k=[0,1,2].find(j=>Math.hypot(d.ox-choose(j)[0],d.oy-394)<87);if(k!=null)gem(k,d.x,d.y)}
     if(bright)star(360,126,39,sun);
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
         gem(k,0,2,.78);box(-49,54,98,10,4,'#ffe8b4');
       });
     }
     const parcel=(x,y,k,scale)=>place(x,y,scale,()=>{
       box(-67,-40,134,94,7,'#9b5543');box(-67,-44,134,90,7,'#e69e5c');box(-71,-50,142,20,6,'#ffc681');box(-12,-50,24,96,4,'#fff1b0');gem(k,0,4,.85);
     });
     for(let i=0;i<g.count;i++)star(360+(i-(g.count-1)/2)*49,29,19,i<n?sun:'#5086ae');
     if(n&&e<1){
       const k=g.sequence[n-1],[x,y]=housePos(g.houses.indexOf(k));
       parcel(360+(x-360)*e,386+(y-386)*e-59*Math.sin(e*Math.PI),k,1-.84*e);reward(x,y);
     }
     if(!bright){
       dot(360,436,96,'#93513f45',14);
       const held=d&&Math.hypot(d.ox-360,d.oy-386)<115;
       parcel(held?d.x:360,held?d.y:384+Math.sin(t*3)*4,g.sequence[n],g.selected?1.12:1);
     }
   }
 }
 return {make,prompt,act,step,draw,beadPos,housePos};
})();
