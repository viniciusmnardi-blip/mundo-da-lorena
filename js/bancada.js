// Desenhos em escala da atividade. Os objetos do mapa continuam leves.
const Bancada=(()=>{
 const pi=Math.PI,ink='#45344d',iv='#fff3d7',yellow='#ffbd38',red='#eb5f58',teal='#279e93';
 const slots=[[344,148],[474,148],[593,148],[362,214],[508,214]];
 const parcels=[[100,391],[247,391],[394,391]];
 function inBed(x,y){return y>=83&&y<=238&&x>=272+(y-83)*.16&&x<=638+(y-83)*.21}
 function cargo(g,x,y,kind){
   const index=(list,x,y,r)=>list.findIndex(([u,v])=>Math.abs(x-u)<r&&Math.abs(y-v)<r);
   const src=index(parcels,x,y,65),placed=index(slots.slice(0,g.n),x,y,43);
   const tap=(u,v)=>Math.hypot(u-x,v-y)<59;
   if(kind==='start'){
     g.drag={ox:x,oy:y,x,y,src,placed};
     if(src>=0)g.selected=src;
     return 'pick';
   }
   const d=g.drag;if(!d)return;
   d.x=x;d.y=y;
   if(kind!=='end')return;
   g.drag=null;
   const near=Math.hypot(d.ox-x,d.oy-y)<28;
   function remove(j){if(j>=0&&g.n){g.boxes.splice(j,1);g.n--;g.selected=-1;return 'mark'}}
   if(d.src>=0&&near)return 'chosen';
   if(d.src===-1&&d.placed>=0&&g.selected<0&&(near||y>=285))return remove(d.placed);
   if(near&&tap(524,395))return remove(g.n-1);
   if(near&&tap(641,395)){
     if(g.n!==g.value+2)return 'miss';
     g.won=true;return 'win';
   }
   if(g.selected>=0&&inBed(x,y)&&g.n<slots.length){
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
   // Cabine, rodas e caixa aberta em perspectiva.
   dot(374,290,307,'#75464947',32);
   for(const x of [177,555]){
    dot(x,261,53,'#353147');dot(x,262,40,'#554d64');dot(x,260,27,'#f7e4cd');dot(x,260,17,'#7289a3');
    for(let a=0;a<6;a++)dot(x+11*Math.cos(a*pi/3),260+11*Math.sin(a*pi/3),2.6,iv);
   }
   path([[54,231],[69,166],[111,147],[158,64],[263,64],[300,188],[672,198],[674,259],[613,265],[597,227],[572,207],[535,207],[506,232],[499,265],[235,265],[224,229],[196,205],[158,205],[131,224],[118,265],[53,258]],'#d3dcea');
   path([[59,220],[70,166],[119,147],[277,147],[306,212],[658,211],[672,245],[614,245],[600,217],[560,196],[526,202],[493,229],[490,249],[244,249],[219,211],[178,196],[131,211],[113,244],[57,239]],'#fffaf2');
   path([[119,146],[162,75],[250,75],[269,146]],'#365578');
   path([[127,141],[165,81],[192,81],[182,141]],'#83d2e4');
   path([[195,141],[203,81],[245,81],[261,141]],'#60abc7');
   path([[212,82],[230,82],[201,125],[195,125]],'#aee7ee');
   box(154,54,120,21,9,iv);box(153,59,122,8,4,'#fffdf2');box(162,142,42,17,6,ink);box(235,162,30,7,3,ink);
   box(50,224,63,19,8,'#907f93');box(69,184,34,17,6,yellow);line(285,161,302,242,4,'#c4cddd');
   path([[254,68],[636,68],[676,213],[290,213]],iv);
   path([[268,78],[625,78],[656,200],[299,200]],highlight?'#348d7d':'#506580');
   path([[285,106],[621,106],[647,200],[306,200]],highlight?'#6acb9d':'#8093a2');
   for(let i=0;i<11;i++)line(297+i*30,108,320+i*31,198,5,'#ffffff45');
   if(highlight){c.setLineDash([12,10]);path([[278,84],[616,84],[644,190],[306,190]],'#fff7af',5,true);c.setLineDash([])}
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
   for(let j=0;j<n;j++)parcel(...slots[j],cover?j:g.boxes[j],.94);
   box(291,203,382,14,6,iv);line(300,222,490,222,5,'#eee3d9');box(652,221,19,26,6,red);
   box(19,12,116,62,27,iv);text(n+' / '+want,77,44,32);
   box(282,14,375,37,17,ink);
   for(let i=0;i<want;i++){
     const x=470+(i-(want-1)*.5)*63;
     if(g.manifest&&i>=n){
       if(i===n)box(x-25,9,50,46,9,yellow);
       parcel(x,33,g.manifest[i],.43);
     }else star(x,32,15,i<n?yellow:'#897998');
   }
   for(const [i,[x,y]] of parcels.entries()){
     box(x-67,y-57,134,120,22,g.selected===i?'#abffe2':iv);parcel(x,y,i);
   }
   for(const x of [524,641]){dot(x,401,50,ink);dot(x,394,50,x===524?'#e89350':teal)}
   path([[618,393],[634,411],[665,374]],iv,11);
   c.lineWidth=8;c.strokeStyle=iv;c.beginPath();c.arc(524,396,21,-2.38,1.84);c.stroke();
   path([[498,365],[498,390],[523,390]],iv);
   if(d&&d.src>=0)parcel(d.x,d.y-24,d.src,1.06);
   else if(d&&d.placed>=0&&d.y>267)parcel(d.x,d.y-24,g.boxes[d.placed]);
 }
 function garden(c,g,cover){
   const {dot,box,path,line,text}=Pilotos.paint(c);
   const d=g.drag,progress=cover||g.n>=3?1:g.n===2?.19+.78*(g.grow||0):0;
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
     const lift=g.won?66:g.n===3&&d?Math.min(90,Math.max(0,d.oy-d.y)):0;
     c.save();
     if(lift<40){c.beginPath();c.rect(0,0,720,285);c.clip()}
     carrot(360,263-76*progress,.16+.82*progress,lift);c.restore();
     if(lift<40)dot(360,283,53,'#834530',12);
   }else if(g.n)seed(360,261,1.08);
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
       dot(x,373,20,iv);dot(x,373,15,j<g.water?skyBlue:'#b9947f');
     }
   }
   const hints=cover?-1:g.n;
   for(const [x,i] of [[119,0],[606,1]]){
     dot(x,280,74,ink);dot(x,274,74,hints===i?'#ffe26c':iv);
     if(hints===i){dot(x,274,65,iv);path([[x-17,168],[x+17,168],[x,190]],'#e57c22')}
   }
   box(80,225,78,101,9,'#e7ac59');box(81,234,76,73,4,'#fff4b0');
   carrot(119,266,.28);for(const x of [99,119,139])seed(x,315,.42);
   can(609,278,.77,0);
   if(d&&g.n===0)seed(d.x,d.y,1.1);
   if(d&&g.n===1)can(d.x,d.y-35,.75,-.48);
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
