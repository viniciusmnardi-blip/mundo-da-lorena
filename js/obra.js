// Obra do Tio Vi. O desenho e a detecção de toque compartilham as mesmas fiadas.
const Obra=(()=>{
 const ink='#4a405a',ivory='#fff8e3',mint='#078e83',yellow='#ffbc35';
 const paints=['#ed7691','#4ea6e4','#32bca7','#a480df'];
 function create(level,value){
   const rows=[2,3,3,4,4][level-1],cols=[3,3,4,4,5][level-1];
   const w=468/cols,h=rows===2?91:248/rows,top=320-rows*h;
   const wall=[],sizes=[],bands=[];
   for(let row=0;row<rows;row++){
     let x=126;
     const count=cols+row%2;
     for(let j=0;j<count;j++){
       const width=row%2&&(j===0||j===cols)?w/2:w;
       wall.push([x+width/2,320-(row+.5)*h]);sizes.push(width);bands.push(row);x+=width;
     }
   }
   const nx=level>3?5:4,ny=level===1?2:3;
   const spots=Array.from({length:nx*ny},(_,i)=>{
     const r=Math.floor(i/nx),j=r%2?nx-1-i%nx:i%nx;
     return [126+(j+.5)*468/nx,top+(r+.5)*(320-top)/ny];
   });
   return {id:'tijolos',n:0,phase:0,level,rows,cols,h,w,top,wall,bands,sizes,spots,covered:new Set(),
     marked:new Set(),value,colors:[],swipes:[],drag:null,won:false,clock:0,touch:0};
 }
 function prompt(g){
   if(!g.phase)return g.bands[g.n]===0?'Complete a fileira de baixo. Arraste os tijolos.':g.level===5?'Arraste os tijolos na ordem dos números.':
     'Arraste cada tijolo até a fileira acesa.';
   return ['','Passe cimento sobre os tijolos.','Alise o reboco com a desempenadeira.','Escolha uma cor e passe o rolo.','Parede pronta!'][g.phase];
 }
 function act(g,x,y,kind){
   if(g.won)return;
   if(kind==='cancel'){g.drag=null;return}
   if(kind==='start'){
     if(g.phase===3&&y>=359){
       const i=paints.findIndex((_,i)=>Math.abs(x-(443+i*68))<34);
       if(i>=0){g.value=i;g.drag=null;return 'pick'}
     }
     if(!g.phase&&(Math.abs(x-360)>116||y<337||y>478)){
       g.touch=-4;g.drag=null;return 'miss';
     }
     g.drag={x,y,ox:x,oy:y};
   }
   const d=g.drag;if(!d)return;
   let px=d.x,py=d.y;d.x=x;d.y=y;g.touch=g.clock;
   if(kind==='end')g.drag=null;
   if(!g.phase){
     if(kind!=='end')return;
     const row=g.bands[g.n],base=320-(row+.5)*g.h;
     if(d.oy-y<54){g.touch=-4;return 'miss'}
     if(Math.abs(y-base)>g.h*.62||x<101||x>619)return 'miss';
     const j=g.wall.findIndex(([u],i)=>g.bands[i]===row&&Math.abs(u-x)<=g.sizes[i]/2);
     const i=j<0?g.bands.indexOf(row)+(x<126?0:g.cols-1+row%2):j;
     if(g.marked.has(i))return;
     if(g.level===5&&i!==g.n)return 'miss';
     g.marked.add(i);g.n++;
     g.snap={i,t:g.clock,from:[x,y]};
     if(g.n===g.wall.length){g.phase=1;g.touch=g.clock}
     return 'ok';
   }
   if(!d.moving){
     if(Math.hypot(x-d.ox,y-d.oy)<24){
       if(kind==='end')g.touch=-4;
       else {d.x=d.ox;d.y=d.oy}
       return;
     }
     d.moving=true;
   }
   const dx=x-px,dy=y-py,ox=g.covered.size,dist=dx*dx+dy*dy;
   const radius=g.level>3?55:66;
   for(const [i,[u,v]] of g.spots.entries()){
     const t=Math.max(0,Math.min(1,((u-px)*dx+(v-py)*dy)/(dist||1)));
     if(Math.hypot(u-px-t*dx,v-py-t*dy)<radius){
       g.covered.add(i);
       if(g.phase===3)g.colors[i]=g.value;
     }
   }
   if(g.covered.size>ox||Math.abs(x-360)<278&&y>g.top-30&&y<352&&(dist>6||kind==='start')){
     if(g.swipes.length>=150)g.swipes.shift();
     g.swipes.push([px,py,x,y,g.value]);
   }
   if(g.covered.size===g.spots.length){
     g.phase++;g.drag=null;g.covered.clear();
     if(g.phase<4)g.swipes.length=0;
     if(g.phase===4){g.won=true;return 'win'}
     return 'ok';
   }
   if(g.covered.size>ox)return 'mark';
 }
 function draw(c,g,cover){
   const {dot,box,line,path,text,star}=Pilotos.paint(c);
   const {phase:p,clock:t,drag:d,top,h}=g;
   const sky=c.createLinearGradient(0,0,0,289);sky.addColorStop(0,'#78d2f6');sky.addColorStop(1,'#fff3cb');
   box(0,0,720,480,0,sky);dot(640,60,38,'#ffde76');
   for(const x of [40,175,549,709]){
     const y=64+32*Math.cos(x);
     dot(x,y,47,'#fffcf1',13);dot(x+9,y-10,21,'#fffcf1');dot(x-17,y-5,15,'#fffcf1');
   }
   for(let i=0;i<9;i++)dot(i*101,308,129,i%2?'#82c598':'#61b49a',120+40*Math.sin(i));
   box(0,286,720,194,0,'#a9d968');
   for(const x of [48,670]){
     box(x-7,174,14,141,6,'#966349');
     for(let j=-1;j<=1;j++){
       const y=159+Math.abs(j)*41;
       dot(x+j*27,y,41,'#378e72',57);dot(x+j*27-4,y-9,38,'#62b864',52);dot(x+j*27-11,y-32,21,'#9bd74a');
     }
   }
   box(0,339,720,141,0,'#f3cb91');
   for(let i=0;i<33;i++)dot(29*i%720,346+109*Math.abs(Math.sin(i)),7,'#d49e7166',3);
   if(!g.won)for(let x of [83,637]){
     box(x-9,top-25,18,345-top,4,'#945240');box(x-7,top-24,9,345-top,3,'#cf9058');
     for(let j=0;j<6;j++)line(x-8,top+j*32,x+7,top+j*32,3,ivory);
   }
   dot(360,333,295,'#664a5e44',23);
   box(99,316,522,24,7,'#53526a');box(97,312,525,17,5,'#9a9fa4');line(103,314,616,314,4,'#e4e2d8');
   function brick(x,y,w,h,i){
     const l=x-w/2,b=y-h/2;
     box(l,b,w,h,3,'#efdbc0');box(l+1,b+1,w-2,h-2,3,'#913f3f');
     box(l+1,b+1,w-3,h-7,3,['#e76a43','#d85c3c','#ef7947','#e86c41'][i%4]);
     line(l+5,b+5,l+w-6,b+5,4,'#ffa069');
     for(let k=0;k<5;k++)dot(l+8+(w-16)*Math.abs(Math.sin(17*i+k*43)),y+Math.cos(i+7*k)*h*.26,1.8+k%3,'#96373842',1.55);
   }
   if(p<2){
     const band=g.bands[g.n],first=g.wall.findIndex((_,i)=>g.bands[i]===band&&!g.marked.has(i));
     const snap=g.snap,fall=snap?Math.max(0,1-(t-snap.t)/.29):0;
     const show=cover?1:band;
     if(!p){
       const yy=320-h*show;
       line(82,yy-h,638,yy-h,3,ivory);
       for(const x of [82,638])dot(x,yy-h,6,ink);
     }
     g.wall.forEach(([x,y],i)=>{
       const w=g.sizes[i];
       if(g.marked.has(i)||cover&&i<g.cols+1){
         if(i!==snap?.i||fall===0)brick(x,y,w,h,i);
       }else if(g.bands[i]===show){
         box(x-w/2+1,y-h/2+1,w-2,h-2,4,'#fff4cfbe');
         c.strokeStyle=first===i?'#d48921':'#b58b57';c.lineWidth=3;c.setLineDash([7,5]);c.strokeRect(x-w/2+4,y-h/2+4,w-8,h-8);c.setLineDash([]);
         if(g.level===5)text(i+1,x,y,24,first===i?ink:'#987542');
         else if(first===i||cover&&i===g.cols+1){
           dot(x,y,19+Math.sin(t*5)*2,mint);path([[x-8,y-4],[x,y+5],[x+8,y-4]],ivory,5);
         }
       }
     });
     if(fall){
       const {i,from:[a,b]}=snap,[x,y]=g.wall[i];
       brick(x+(a-x)*fall*fall,y+(b-y)*fall*fall-Math.sin(fall*Math.PI)*30,g.sizes[i],h,i);
     }
     if(!p){
       const hovered=d?g.wall.findIndex(([a,b],i)=>g.bands[i]===band&&!g.marked.has(i)&&
         Math.abs(d.y-b)<g.h*.62&&Math.abs(d.x-a)<=g.sizes[i]/2):-1;
       const cur=g.level===5?g.n:hovered>=0?hovered:first;
       if(d&&hovered===cur){
         const [u,v]=g.wall[cur];
         box(u-g.sizes[cur]/2,v-h/2,g.sizes[cur],h,6,'#30be90');
       }
       if(!d&&!cover&&t-g.touch>1.8){
         const [u,v]=g.wall[cur],f=(t*.72)%1;
         c.save();c.globalAlpha=.32;
         brick(360+(u-360)*f,405+(v-405)*f-32*Math.sin(f*Math.PI),g.sizes[cur],Math.min(h,67),cur);
         c.restore();
       }
       const x=d?.x??360,y=d?d.y-18:404;
       dot(360,443,94,'#81493144',14);
       brick(x,y,g.sizes[cur],Math.min(h,67),cur);
       if(g.level===5)text(g.n+1,x,y,28,ivory);
       if(!d)for(const k of [-1,1]){const a=360+k*117;dot(a,409,21,ivory);path([[a-8,412],[a,403],[a+8,412]],mint,5)}
     }
   }
   if(p>0){
     const base=['','','#949ca5','#ffe6c5',paints[g.value]][p],col=['','#949ca5','#ffe6c5',paints[g.value]][p];
     c.save();c.beginPath();c.rect(126,top,468,320-top);c.clip();
     if(base)box(126,top,468,320-top,0,base);
     if(p===2)for(let j=0;j<68;j++)dot(132+j*47%461,top+((j*33)%(320-top)),3,'#58687a47',1.9);
     // Os pontos guardam sua própria tinta, mesmo depois que o rolo troca
     // de cor. Trechos da mesma cor compartilham uma única chamada de traço.
     const colored=p>=3;
     const areas=g.won?g.spots.keys():g.covered;
     for(const i of areas)dot(...g.spots[i],69,colored?paints[g.colors[i]??g.value]:col,58);
     let paint;
     c.lineCap='round';c.lineWidth=104;
     for(const [x,y,u,v,color] of g.swipes){
       const next=colored?paints[color]:col;
       if(next!==paint){
         if(paint)c.stroke();
         c.beginPath();c.strokeStyle=paint=next;
       }
       c.moveTo(x,y);c.lineTo(u+.01,v);
     }
     if(paint)c.stroke();
     if(!g.won){
       for(const [j,[x,y]] of g.spots.entries())if(!g.covered.has(j)){
         dot(x,y,14,ivory);dot(x,y,10,mint);dot(x,y,5,ivory);
       }
     }
     c.restore();
     line(126,top,593,top,5,'#fff4d5');line(126,318,593,318,5,'#81435849');
     if(!g.won){
       const first=g.spots.find((_,i)=>!g.covered.has(i));
       const guide=!d&&t-g.touch>2.3;
       const x=d?.x??(guide?first[0]+19*Math.sin(t*5):p===3?280:360);
       const y=d?.y??(guide?first[1]:409);
       if(p===3)paints.forEach((color,i)=>{
         const u=443+i*68;dot(u,407,32,g.value===i?ink:ivory);dot(u,407,26,color);
         if(g.value===i)path([[u-11,407],[u-2,416],[u+12,399]],ivory,6);
       });
       else{
         box(165,383,72,60,12,'#42556b');box(168,381,66,52,9,'#64889d');
         dot(201,384,37,ivory,12);dot(201,383,32,col,9);line(185,399,185,420,5,'#95c7d6');
       }
       c.save();c.translate(x,y-12);c.rotate(p===3?-.075:p===1?-.41:.22);
       if(guide)c.globalAlpha=.65;
       if(p===1){
         path([[-62,-45],[40,-19],[23,32],[-53,9]],ink);
         path([[-58,-40],[36,-17],[20,26],[-49,6]],'#d9e1e7');
         dot(-14,-8,26,col,14);line(8,0,65,38,11,ink);line(30,15,65,38,20,'#dc6636');line(29,12,62,33,6,'#ffb454');
       }else if(p===2){
         box(-71,-28,142,70,8,ink);box(-70,-29,139,61,8,'#c0d5e0');box(-64,-23,127,49,6,'#e3eff4');
         box(-42,-17,84,32,11,'#8e4a39');box(-42,-20,84,27,9,'#ef8a4b');line(-32,-14,32,-14,4,ivory);
       }else{
         path([[0,-9],[61,-9],[61,27],[0,27],[0,61]],ink,9);line(0,47,0,71,19,mint);
         box(-55,-31,110,48,12,ink);box(-52,-29,104,41,11,col);box(-45,-25+Math.abs(y%16),89,8,4,'#ffffff94');
       }
       c.restore();
     }else{
       // A casa pronta conserva a pintura feita pela criança. A fachada se
       // encaixa no tamanho da parede (duas, três ou quatro fiadas).
       const u=Math.min(1,(t-g.touch)/.48),pop=Math.sin(u*Math.PI);
       const mid=top+(320-top)*.55;
       box(126,top,468,31,0,'#4b325533');
       for(const x of [224,496]){
         box(x-59,mid-54,118,112,19,'#50335a44');
         box(x-57,mid-59,114,110,17,ivory);
         box(x-47,mid-50,94,88,9,'#56bddb');
         path([[x-43,mid+5],[x-43,mid-14],[x-9,mid-47],[x+9,mid-47]],'#b6f0fa');
         line(x-47,mid-9,x+47,mid-9,7,ivory);line(x,mid-50,x,mid+38,7,ivory);
         box(x-65,mid+39,130,16,8,'#a25840');box(x-65,mid+35,130,13,6,'#ffc964');
         for(let k=-2;k<=2;k++){
           dot(x+k*20,mid+26,12,'#42aa73');dot(x+k*20,mid+20,8,k%2?ivory:'#ee4974');
           dot(x+k*20,mid+20,3,yellow);
         }
       }
       box(301,mid-76,118,394-mid,25,ivory);
       box(313,mid-65,94,388-mid,19,'#a84748');box(313,mid-57,94,376-mid,18,'#ce6450');
       dot(360,mid-24,25,'#ffd273');dot(360,mid-24,18,'#7ed5ec');
       star(360,mid-24,13,ivory);dot(388,mid+21,9,'#8e4137');dot(387,mid+19,8,yellow);
       const ridge=top-8-5*pop,eave=ridge+36;
       path([[93,eave],[138,ridge],[582,ridge],[627,eave]],'#a84857');
       for(let i=0;i<13;i++){
         const x=101+i*40,upper=144+i*33;
         path([[x,eave-1],[upper,ridge+1],[upper+33,ridge+1],[x+40,eave-1]],i%2?'#ef7966':'#f39465');
         dot(x+20,eave-1,20,'#cc5652',9);
       }
       box(299,333,122,16,7,ivory);box(279,349,162,15,7,'#f9ede6');
       for(let j=0;j<9;j++)star(97+65*j,399+27*Math.sin(j*2+t*6),14+j%3*3,ivory);
       dot(360,417,49,ivory);dot(360,417,42,mint);path([[336,416],[354,433],[384,400]],ivory,11);
     }
   }
   for(let i=0;i<4;i++){
     const x=258+68*i;
     dot(x,31,26,ivory);dot(x,31,22,i<p?mint:i===p?yellow:'#d9dfde');
     if(i<p)path([[x-10,31],[x-2,38],[x+10,24]],ivory,5);
     else text(i+1,x,31,24,ink);
   }
 }
 return {create,act,draw,prompt};
})();
