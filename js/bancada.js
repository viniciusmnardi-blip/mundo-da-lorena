// Desenhos em escala da atividade. Os objetos do mapa continuam leves.
const Bancada=(()=>{
 const pi=Math.PI,ink='#45344d',iv='#fff3d7',yellow='#ffbd38',red='#eb5f58',teal='#279e93';
 const slots=[[360,132],[246,132],[474,132],[291,205],[429,205]];
 const parcels=[[100,391],[247,391],[394,391]];
 function inBed(x,y){return y>=92&&y<=250&&Math.abs(x-360)<=169+(y-92)*.22}
 function cargo(g,x,y,kind){
   const index=(list,x,y,r)=>list.findIndex(([u,v])=>Math.abs(x-u)<r&&Math.abs(y-v)<r);
   const src=index(parcels,x,y,65),placed=index(slots.slice(0,g.n),x,y,43);
   const tap=(u,v)=>Math.hypot(u-x,v-y)<59;
   if(kind==='cancel'){g.drag=null;g.selected=-1;return}
   if(kind==='start'){
     g.guideBox=-1;g.drag={ox:x,oy:y,x,y,src,placed};
     g.selected=src;
     return 'pick';
   }
   const d=g.drag;if(!d)return;
   d.x=x;d.y=y;
   if(kind!=='end')return;
   g.drag=null;
   const near=Math.hypot(d.ox-x,d.oy-y)<28;
   function remove(j){if(j>=0&&g.n){g.boxes.splice(j,1);g.n--;g.selected=-1;return 'mark'}}
   if(d.src>=0&&near){g.selected=-1;g.guideBox=d.src;return 'chosen'}
   if(d.src===-1&&d.placed>=0&&g.selected<0&&(near||y>=285))return remove(d.placed);
   if(near&&tap(524,395))return remove(g.n-1);
   if(near&&tap(641,395)){
     if(g.n!==g.value+2)return 'miss';
     g.won=true;return 'win';
   }
   if(d.src>=0&&inBed(x,y)&&g.n<slots.length){
     if(g.manifest&&g.selected!==g.manifest[g.n]){g.selected=-1;return 'miss'}
     g.boxes.push(g.selected);g.selected=-1;g.n++;
     return 'mark';
   }
   if(d.src>=0||g.selected>=0){g.selected=-1;return 'miss'}
 }
 function truck(c,g,cover){
   const {dot,box,path,line,text,star}=Pilotos.paint(c);
   const want=g.value+2,n=cover?2:g.n,d=g.drag;
   const highlight=g.selected>=0;
   // Tampa rebatida para quem joga. As duas correntes acompanham as laterais.
   box(0,0,720,192,0,'#bde6ee');
   for(let i=0;i<12;i++)dot(i*71,126,52+i%3*10,'#82bf85');
   box(0,149,720,331,0,'#c8de99');box(0,247,720,233,0,'#eac89b');
   dot(360,302,290,'#78545350',24);
   for(const x of [144,576]){
     box(x-31,204,62,111,17,'#342e44');
     for(let i=-2;i<3;i++)line(x+10*i,272,x+10*i,306,5,'#494457');
     const m=x<360?96:579;box(x-40,62,80,14,6,ink);box(m,40,45,44,10,ink);box(m+3,44,38,26,8,iv);
   }
   path([[139,163],[181,26],[201,9],[519,9],[539,26],[581,163]],'#faf8ee');
   path([[173,100],[197,28],[523,28],[548,100]],ink);
   path([[188,90],[206,36],[514,36],[533,90]],'#54819b');
   for(const x of [231,412])path([[x,86],[x+34,36],[x+72,36],[x+38,86]],'#8acadd');
   box(297,32,126,66,7,ink);box(304,38,112,60,4,'#7db1c7');box(315,11,90,10,5,red);
   box(112,209,496,80,16,'#98a3b8');box(113,214,494,55,9,'#fcfaf1');
   path([[119,226],[163,86],[557,86],[601,226]],'#fffef7');
   path([[146,230],[181,94],[539,94],[574,230]],'#35445d');
   path([[155,233],[205,123],[515,123],[565,233]],highlight?'#3eaf97':'#6d859b');
   for(let i=-6;i<=6;i++)line(360+i*25,125,360+i*32,232,6,'#ffffff38');
   if(highlight){c.setLineDash([11,9]);path([[167,224],[195,105],[525,105],[553,224]],'#ffef90',5,true);c.setLineDash([])}
   for(const x of [126,594]){
     box(x-24,145,48,99,12,'#dfe1e8');box(x-18,151,36,87,10,'#a83553');
     box(x-14,154,28,33,6,'#ff6557');box(x-14,192,28,14,5,iv);box(x-14,211,28,20,6,'#ffa334');
   }
   const parcel=(x,y,j,s=1)=>{
     c.save();c.translate(x,y);c.scale(s,s);
     const a=[['#dc8250','#ffcb77','#ae573d'],['#d45977','#f7989a','#ab3a5f'],['#328d98','#7ee4c4','#266d81']][j];
     dot(4,30,54,'#4b354342',10);
     path([[-50,-23],[24,-23],[24,35],[-50,35]],a[0]);
     path([[24,-23],[48,-41],[48,17],[24,35]],a[2]);
     path([[-50,-23],[-26,-41],[48,-41],[24,-23]],a[1]);
     path([[-22,35],[-22,-23],[2,-41],[17,-41],[-6,-23],[-6,35]],'#fff0b1');
     box(-42,-6,26,26,5,iv);star(-29,7,11,a[2]);line(6,24,15,24,3,iv);
     c.restore();
   };
   for(let j=0;j<n;j++){
     const [x,y]=slots[j],f=j===n-1&&g.fx?.add?g.fx:null,t=f?1-(1-f.u)**3:1;
     parcel(f?f.x+(x-f.x)*t:x,f?f.y+(y-f.y)*t-48*Math.sin(pi*t):y,cover?j:g.boxes[j],j<3?.84:.96);
   }
   path([[151,234],[569,234],[600,296],[120,296]],iv);
   path([[164,239],[556,239],[581,287],[139,287]],'#99adc4');
   for(let i=-6;i<=6;i++)line(360+28*i,244,360+32*i,282,7,'#c7d5e2');
   box(120,292,480,15,6,'#e9e8e2');box(309,293,102,10,4,ink);
   for(const x of [135,585]){const u=x<300?144:576;line(x,165,u,280,7,ink);dot(u,280,5,iv)}
   box(9,9,100,53,22,iv);text(n+' / '+want,59,37,28);
   for(let i=0;i<want;i++){
     const y=36+i*55;
     dot(678,y,27,i===n?yellow:iv);
     if(g.manifest&&i>=n)parcel(678,y,g.manifest[i],.41);
     else if(i<n)path([[665,y],[676,y+9],[691,y-10]],teal,6);
     else text(i+1,678,y,23);
   }
   for(const [i,[x,y]] of parcels.entries()){
     box(x-67,y-57,134,120,22,g.selected===i?'#abffe2':iv);parcel(x,y,i);
   }
   for(const x of [524,641]){dot(x,401,50,ink);dot(x,394,50,x===524?'#e89350':teal)}
   path([[618,393],[634,411],[665,374]],iv,11);
   c.lineWidth=8;c.strokeStyle=iv;c.beginPath();c.arc(524,396,21,-2.38,1.84);c.stroke();
   path([[498,365],[498,390],[523,390]],iv);
   if(g.guideBox>=0){
     const [a,b]=parcels[g.guideBox],x=360,y=192;
     const steps=9;
     for(let j=1;j<=steps;j++){
       const q=j/steps;
       dot(a+(x-a)*q,b-45+(y-b+45)*q,8,ink);dot(a+(x-a)*q,b-45+(y-b+45)*q,6,yellow);
     }
     dot(x,y,22,ink);path([[x-10,y+5],[x,y-6],[x+10,y+5]],iv,5);
   }
   if(d&&d.src>=0)parcel(d.x,d.y-24,d.src,1.06);
   else if(d&&d.placed>=0&&d.y>267)parcel(d.x,d.y-24,g.boxes[d.placed]);
 }
 function garden(c,g,cover){
   const {dot,box,path,line,text}=Pilotos.paint(c);
   const d=g.drag,fx=g.fx,anim=fx?.u??1,bend=Math.sin(pi*anim),progress=cover||g.n>=3?1:g.n===2?.19+.78*(g.grow||0):0;
   const seed=(x,y,s)=>{
     c.save();c.translate(x,y);c.scale(s,s);
     dot(0,0,12,'#a46a44',17);dot(-2,-4,10,'#ffdb8e',14);line(-3,-11,-7,-3,3,iv);c.restore();
   };
   const carrot=(x,y,s,pull=0)=>{
     c.save();c.translate(x,y-pull);c.scale(s,s);
     for(let i=0;i<7;i++){
       c.save();c.rotate((i-3)*.35);
       const a=88+Math.cos(i*4)*16;
       line(0,6,0,-a,5,'#24904e');
       for(let k=0;k<3;k++){
         const z=-a+k*17,dir=k%2?1:-1;
         dot(dir*5,z,13-k,i%2?'#208a5b':'#42ae48',18);
         dot(dir*5-5,z-4,9-k,i%2?'#76ce56':'#b6df43',15);
       }
       c.restore();
     }
     c.beginPath();c.moveTo(-47,14);c.bezierCurveTo(-45,-10,49,-13,48,20);
     c.bezierCurveTo(45,62,15,123,3,129);c.bezierCurveTo(-11,127,-51,47,-47,14);c.fillStyle='#dc5525';c.fill();
     c.beginPath();c.moveTo(-45,16);c.bezierCurveTo(-35,-6,26,-7,31,18);
     c.quadraticCurveTo(31,48,1,119);c.quadraticCurveTo(-28,85,-45,16);c.fillStyle='#ff9025';c.fill();
     line(-31,14,-18,10,8,'#ffd366');
     for(let j=0;j<4;j++){let i=j%2?-1:1;line(i*(33-5*j),30+j*18,i*(14-4*j),30+j*18,5,'#e76424')}
     c.restore();
   };
   for(let i=0;i<9;i++){
     let x=13+i*88;box(x,196,23,137,7,'#fff4c9');path([[x,197],[x+11,182],[x+23,197]],iv);
   }
   for(const y of [219,270])box(0,y,720,19,5,'#ffeab7');
   dot(360,406,186,'#56375147',26);
   path([[197,283],[524,283],[491,409],[230,409]],'#ad4e3e');
   path([[207,283],[501,283],[475,399],[235,399]],'#dc7454');
   box(184,265,351,48,14,'#ba6042');box(182,259,351,38,12,'#f79e6b');
   dot(358,262,174,'#ffbc7e',39);dot(358,261,159,g.n>1?'#734234':'#94543a',31);
   for(let j=0;j<26;j++)dot(358+144*Math.sin(j*2.39)*Math.sqrt((j+1)/26),259+22*Math.cos(j*2.39),2+j%4,'#592d3466',2);
   dot(360,268,50,'#593033',13);
   if(progress){
     const lift=g.won?66+31*bend:g.n===3&&d&&!g.leaves.length&&!g.bugs.length?Math.min(90,Math.max(0,d.oy-d.y)):0;
     c.save();
     if(lift<40){c.beginPath();c.rect(0,0,720,285);c.clip()}
     carrot(360,263-76*progress,.16+.82*progress,lift);c.restore();
     if(lift<40)dot(360,283,53,'#834530',12);
   }else if(g.n){
     const t=fx?.n===0?anim:1;
     seed(119+241*t,267-135*Math.sin(t*pi),1.15);
   }
   function can(x,y,scale,tilt){
     c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(tilt);
     c.lineWidth=13;c.strokeStyle='#318896';c.beginPath();c.arc(38,-3,32,-pi/2,pi/2);c.stroke();
     path([[-17,21],[-73,-23],[-61,-33],[0,-12]],'#2c8f93');
     line(-78,-17,-57,-40,12,'#fdb746');box(-40,-34,86,77,18,'#248792');box(-39,-33,72,66,16,'#4ac8b4');
     dot(1,-33,43,'#98f0d1',13);dot(1,-34,35,'#246e85',8);
     dot(-8,1,14,iv);dot(-8,1,7,yellow);c.restore();
   }
   if(g.level>1&&g.n===1){
     for(let j=0;j<g.level;j++){
       const x=360+(j-(g.level-1)/2)*53;
       dot(x,373,20,iv);dot(x,373,15,g.wet.has(j)?skyBlue:'#b9947f');
       if(g.wet.has(j))dot(x,266,26,'#41283c80',11);
       else {path([[x,240],[x-9,256],[x+9,256]],iv);dot(x,256,9,iv);dot(x,256,6,skyBlue)}
     }
   }
   // O canteiro maduro dá lugar ao abrigo de joaninhas e à composteira.
   if(!cover&&g.n===3&&g.level>=3){
     const ladybug=(x,y,s)=>{
       c.save();c.translate(x,y);c.scale(s,s);c.rotate(-.4);
       dot(0,-21,15,ink);dot(0,2,24,ink,26);dot(0,1,21,'#ed474b',23);
       line(0,-19,0,23,4,ink);
       for(const i of [-1,1]){
         for(const h of [-7,9])dot(i*10,h,5,ink);
         dot(i*6,-24,4,iv);dot(i*6,-25,2,ink);
         line(i*7,-29,i*11,-38,3,ink);
       }
       c.restore();
     };
     const leaf=(x,y,s,fresh=false)=>{
       c.save();c.translate(x,y);c.scale(s,s);c.rotate(-.62);
       dot(-3,4,45,fresh?'#307a4c':'#91412b',24);
       dot(0,0,45,fresh?'#67c644':'#f5aa31',23);
       path([[31,-17],[57,0],[36,13]],fresh?'#67c644':'#f5aa31');
       const col=fresh?'#196b4c':'#ad5524';
       line(-57,0,34,0,5,col);
       for(const i of [-1,1])for(const X of [-25,0])line(X,0,X+15,i*14,4,col);
       c.restore();
     };
     const moving=d&&d.pick>=0;
     const [x,y]=g.compost,[X,Y]=g.refuge;
     if(g.level===5){
       if(g.bugs.length){dot(X,Y,82,yellow);dot(X,Y,74,iv)}
       leaf(X,Y,1.4,true);
       for(let i=g.bugs.length;i<2;i++)ladybug(X-20+i*41,Y+15-i*28,.64);
     }
     if(!g.bugs.length&&g.leaves.length){dot(x,y,90,yellow);dot(x,y,82,iv)}
     box(x-61,y-34,122,91,16,'#156e54');
     dot(x,y-34,61,'#289c68',17);dot(x,y-34,52,'#714526',12);
     for(let i=g.leaves.length;i<(g.level===3?1:2);i++)leaf(x+19-i*36,y-45,.55);
     box(x-56,y-22,112,65,12,'#3fb27c');text('ADUBO',x,y+10,24,iv);
     const hint=(x,y)=>{
       path([[x-17,y],[x+17,y],[x,y+24]],ink);
       path([[x-12,y+2],[x+12,y+2],[x,y+18]],yellow);
     };
     for(const [i,[x,y]] of g.leaves.entries()){
       if(!g.bugs.length&&moving&&d.pick===i)continue;
       if(!g.bugs.length)hint(x,y-69);
       leaf(x,y,.93);
     }
     for(const [i,[x,y]] of g.bugs.entries()){
       if(moving&&d.pick===i)continue;
       hint(x,y-75);ladybug(x,y,1);
     }
     if(moving)(g.bugs.length?ladybug:leaf)(d.x,d.y-28,1.13);
     if(!g.leaves.length&&!g.won){
       line(506,193,506,90,15,iv);
       path([[478,104],[534,104],[506,69]],iv);
     }
   }else{
     const hints=cover?-1:g.n;
     for(const [x,i] of [[119,0],[606,1]]){
       dot(x,280,74,ink);dot(x,274,74,hints===i?'#ffe26c':iv);
       if(hints===i){dot(x,274,65,iv);path([[x-17,168],[x+17,168],[x,190]],'#e57c22')}
     }
     box(80,225,78,101,9,'#e7ac59');box(81,234,76,73,4,'#fff4b0');
     carrot(119,266,.28);for(const x of [99,119,139])seed(x,315,.42);
     const movingCan=g.n===1&&d||fx?.n===1&&anim<1;
     if(!movingCan)can(609,278,.77,0);
     if(d&&g.n===0)seed(d.x,d.y,1.1);
     if(movingCan){
       const flow=d?Math.min(1,Math.abs(d.x-600)/100):Math.min(1,bend*2);
       const x=d?d.x:609-249*flow,y=d?Math.min(300,d.y):277;
       const h=flow*97+19;
       can(x+64*flow,y-h,.85,-.76*flow);
       if(flow>.4)for(let i=0;i<12;i++){
         const q=(i*.233+anim*2+Math.abs(x)*.006)%1;
         dot(x+Math.sin(i*5.1)*14-4,y-h+34+q*72,4,skyBlue,7);
       }
     }
   }
   if(g.won)for(let j=0;j<14;j++){
     const r=3+j%4;
     dot(360+(j-7)*17*anim,271-91*bend+37*anim+(j%4)*6,r,'#7c4b32');
   }
   if(g.n===2){
     const t=g.grow||0;
     if(t<.4)for(let j=0;j<9;j++)dot(297+(j*41)%125,109+((t*574+j*46)%145),5,skyBlue,9);
     box(245,352,230,18,8,'#843a35');box(246,352,228*t,17,8,'#b9e87c');
   }else{
     for(let i=0;i<4;i++)dot(294+i*44,357,11,i<=g.n?'#fff2ab':'#ad5845');
   }
 }
 const skyBlue='#51c4fd';
 return {garden,cargo,truck,inBed};
})();
