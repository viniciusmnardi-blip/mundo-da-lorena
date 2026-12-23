// A mesma posição guia o desenho, o toque e o último passo de cada passeio.
const Vale=(()=>{
 const W=84,H=72;
 const regions=[
  {n:'POMAR',e:'🍎',r:[2,52,24,69],go:[13,59],icon:'maca'},
  {n:'MOINHO',e:'🌾',r:[25,52,54,69],go:[39,59],icon:'moinho'},
  {n:'APIÁRIO',e:'🍯',r:[55,52,81,69],go:[66,59],icon:'mel'}
 ];
 const spots=[];
 function site(id,x,y,label,rise,radius=0,face=y+1,fruit){
   spots.push({id,x,y,label,rise,radius,face,fruit,key:id+'@'+x+','+y});
 }
 site('poco',4,20,'REGAR',30,0,21);
 site('sementes',3,22,'SEMENTES',21);
 site('cocho',11,10,'ALIMENTAR',15,1);
 for(const [x,y,f] of [[6,55,'maca'],[14,55,'pera'],[19,55,'laranja'],[7,63,'laranja'],[14,63,'maca'],[19,63,'pera']])
   site('fruta',x,y,'COLHER',43,0,y+1,f);
 site('suco',23,56,'FAZER SUCO',34,1);
 site('trigo',29,55,'COLHER',24,1,57);
 site('trigo',29,63,'COLHER',24,1,64);
 site('moinho',39,56,'MOER',75,2);
 site('forno',46,56,'ASSAR',44,1);
 site('cesta',42,63,'ENCOMENDAS',30,1);
 site('colmeia',63,56,'ABELHAS',31,1);
 site('colmeia',73,56,'ABELHAS',31,1);
 site('toalha',68,64,'PIQUENIQUE',22,1,65);
 // As placas ficam nos entroncamentos, fora das faixas de circulação.
 for(const [x,y,guide] of [
   [10,15,['cocho','sementes','poco']],[12,57,['fruta','suco']],
   [41,61,['trigo','moinho','forno','cesta']],[66,57,['colmeia','toalha']]
 ]){
   site('guia',x,y,'PASSEAR',22);
   spots[spots.length-1].guide=guide;
 }
 const decor=[
  [7,51,'tree0'],[17,51,'tree1'],[23,51,'tree2'],[31,51,'tree7'],[42,51,'tree0'],[50,51,'tree3'],
  [55,52,'tree1'],[59,52,'tree7'],[74,51,'tree1'],[79,53,'tree2'],
  [4,61,'tree7'],[9,67,'tree2'],[16,68,'tree1'],[23,66,'tree7'],[32,67,'tree2'],
  [36,62,'tree7'],[48,62,'tree0'],[49,66,'tree2'],[54,68,'tree7'],[58,63,'tree1'],[62,67,'tree2'],
  [72,67,'tree1'],[78,62,'tree7'],[76,66,'tree0'],[61,60,'banco'],[76,59,'banco'],
  [26,54,'espantalho'],[32,62,'espantalho'],[37,57,'feno'],[49,56,'feno'],[38,63,'banco'],[45,63,'flores'],
  [16,57,'cesta'],[25,61,'feno'],[4,54,'cesta'],[51,58,'placa'],[12,52,'flores'],[36,50,'flores'],[66,51,'flores'],
  [20,56,'flores'],[75,57,'flores'],[59,61,'flores'],[54,59,'tree7'],[53,63,'tree1']
 ];
 const goods={
  'g:pera':['🍐','PERA',1],'g:laranja':['🍊','LARANJA',1],'g:trigo':['🌾','TRIGO',1],
  'g:farinha':['🌾','FARINHA',2],'g:mel':['🍯','MEL',3],'g:leite':['🥛','LEITE',2],
  'g:suco':['🧃','SUCO',3],'g:torta':['🥧','TORTA',6]
 };
 function state(s){
   if(!s.vale)s.vale={ready:{},order:0,baked:null};
   return s.vale;
 }
 const wait=(s,key,now=Date.now())=>Math.max(0,Math.ceil(((state(s).ready[key]||0)-now)/1000));
 function take(s,req){
   if(req.some(([k,n])=>!(s.bag[k]>=n)))return false;
   for(const [k,n] of req)if(!(s.bag[k]-=n)){delete s.bag[k];if(s.inHand===k)delete s.inHand}
   return true;
 }
 function harvest(s,key,sec,now=Date.now()){
   if(wait(s,key,now))return false;
   state(s).ready[key]=now+sec*1000;return true;
 }
 function water(s,now=Date.now()){
   let count=0;
   for(const p of Object.values(s.field))if(!p.w&&p.st<3){p.w=true;p.t=now;count++}
   return count;
 }
 function at(wx,wy,gx,gy,button){
   return spots.find(p=>gx===p.x&&gy===p.y)||spots.find(p=>{
     if(button)return gy===p.y&&Math.abs(gx-p.x)<=p.radius;
     const v=Vista.point(wx-(p.x+.5)*16,wy-(p.y+.75)*16);
     return Math.abs(v.x)<Math.max(p.radius*15+9,p.id==='fruta'?19:12)&&v.y<=5&&v.y>=-p.rise;
   });
 }
 const cream=0xffedcc,wood=0x965337,dark=0x683b49,apricot=0xf7ad6c,
  sky=0x63b9c4,ruby=0xd55656,green=0x72b34c,gold=0xf7be36;
 const {mesh,get,put,shade,tau}=Volume;
 function shape(id){
   return get('vale24/'+id,()=>{
     const m=mesh(Vista.angle),{box,rod,ball,cone,post,arch,group}=m;
     m.sun=true;
     const pair=[-1,1];
     function bloom(x,y,z,col){
       for(let j=0;j<5;j++)ball(x+1.8*Math.sin(tau*j/5),y,z+1.8*Math.cos(tau*j/5),1.4,1,1.4,col);
       ball(x,y+1,z,1.1,.85,1.1,gold);
     }
     function awning(w,z,color){
       for(const side of pair)post(side*(w/2-2),-3,0,.96,z+1,wood);
       for(let j=0;j<9;j++){
         const x=w*(j-4)/9,k=j%2?cream:color;
         rod([x,-8,z+3],[x,6,z],w/18+.22,k,8);
         ball(x,6,z-1.1,w/18+.3,1.6,1.85,k);
       }
     }
     function window(x,y,z){
       arch(x,y,z,9,12,1.3,wood);arch(x,y+.8,z+.55,7.5,10.6,1.1,cream);
       arch(x,y+1.37,z+1,5.7,8.8,1.1,sky);
       box(x,y+2,z+1,.86,1,8.6,cream);box(x,y+2,z+4.6,6,1,.85,cream);
       box(x,y+3,z-1,11,4,2,apricot,.4);
       for(const i of [-3,0,3])bloom(x+i,y+3,z+1,0xf26576);
     }
     function wheat(x,y,z){
       rod([x,y,0],[x,y,z],.39,0xb67d29);
       for(let j=0;j<3;j++)for(const k of pair)
         rod([x,y,z+j*1.95],[x+k*1.4,y,z+2.15+j*1.95],.94,j===2?0xffdf75:gold,6,.55);
     }
     if(id==='moinho'){
       for(const [z,r,t,h,k] of [[0,22,21,5,0xb36a52],[4,21,15,42,cream],[7,22,22,1.6,apricot],[27,19,19,2,wood],[45,17,17,3,apricot],[47,20,21,2,wood],[49,21,15,8,0xbb4050],[57,16,9,9,ruby],[66,9.4,.3,9,0xee7560]])cone(0,-13,z,r,t,h,k,16);
       ball(0,-13,75,2,2,2,gold);
       for(const k of pair)window(k*12,3,10);
       arch(0,8,1,15,21,2,wood);arch(0,9,1.2,12,19.6,2,0x448f92);
       for(let j=-2;j<3;j++)box(j*2.15,10,2,1.83,1,13.25,0x60b4ad,.26);
       ball(3.4,11,9,1,1,1,gold);box(0,11,0,20,6,2,0xf2cc9b,.56);
       for(const j of [-1,1]){
         box(j*9,4,29,18,7,2,wood,.35);
         for(let k=0;k<5;k++)post(j*(3+k*3.5),7,30,.61,5,cream);
         box(j*9,7,35,18,1,1,cream);
       }
     }else if(id==='poco'){
       post(0,0,0,8.7,7,0xc38164);post(0,0,6,9.6,2,cream);post(0,0,8,7,.4,sky);
       for(const side of pair){
         post(side*7,0,7,1,13,wood);
         group(0,0,24,0,()=>box(side*5.5,0,-1,12.8,15,2,0x4596a0,.6),1,0,-side*.45);
       }
       rod([-8,0,15],[10,0,15],.95,wood);rod([.7,1,15],[.7,1,9],.27,dark);
       cone(1,2,9,2.6,3.2,4,apricot);post(1,2,12,3.35,.61,wood);
     }else if(id==='forno'){
       box(0,-4,0,38,26,12,0xc47550,2);box(0,-4,10,41,28,3,cream,1);
       ball(0,-5,13,19.2,15,20,0xe68050,12,8);
       post(9,-9,24,3.7,15,0xad5442);post(9,-9,38,4.6,2,cream);
       arch(0,10,13,21,16,2,cream);arch(0,11.2,13,16,13.4,2,dark);
       for(let j=-1;j<=1;j++)ball(j*4,12,15,3.6,2,2.2,gold);
       for(let k of pair)bloom(k*13,9,15,cream);
       box(0,9,2,21,1.2,6,wood,.8);
       for(let i=-2;i<=2;i++)ball(i*3.6,10,5,1.54,1.25,1.67,apricot);
     }else if(id==='suco'||id==='cesta'){
       const w=36;
       box(0,0,3,w,14,9,apricot,1);box(0,0,11,w+2,16,1.8,cream,.6);
       for(const a of pair){
         rod([12*a,5,4],[12*a,8,4],4.45,wood,12);
         rod([12*a,8,4],[12*a,9,4],1.9,cream);
       }
       awning(w,25,id==='suco'?0xf58b41:0x469b8a);
       for(let i=-2;i<=2;i++)ball(i*5,2,14.2,2.9,3,2.6,[ruby,gold,green,0xed7451,ruby][i+2]);
       if(id==='suco'){
         post(-8,3,13,3.55,7,0xffdf72);post(-8,3,20,4,.83,cream);
         rod([-8,3,20],[-6,3,24],.52,ruby);
       }
       bloom(0,8,7,cream);
     }else if(id==='sementes'||id==='cocho'){
       box(0,0,0,24,10,6,wood,.8);box(0,0,5,25,11,1.4,apricot,.45);
       for(let j=-2;j<=2;j++){
         ball(j*4.2,0,7,2.7,3,1.8,gold);
         if(id==='sementes'){
           rod([j*4.3,0,8],[j*4.3,0,12],.53,green);
           for(const k of pair)ball(j*4.3+k*1.3,0,11,1.73,1.5,.94,k<0?0x418e62:green);
         }
       }
     }else if(id==='colmeia'){
       for(let k of pair)post(k*7,0,0,1,6,wood);
       box(0,0,5,23,14,2,wood,.35);
       for(let i=0;i<4;i++)box(0,0,7+3.5*i,19,13,3.36,i%2?0xef9b3c:0xffc954,.65);
       box(0,7,10,6,1.2,1.65,dark,.42);box(0,8,9,10,4,1,apricot);
       box(0,0,21,21,15,1.4,cream);
       for(let k of pair)group(0,0,27,0,()=>box(k*5.58,0,-1,13,17,2,0x599f98,.65),1,0,-k*.45);
       bloom(0,7,17,cream);
     }else if(id==='feno'){
       for(const [x,z] of [[-6,1],[6,1],[0,8]]){
         box(x,0,z,12,10,7,0xf1b834,1.2);
         for(let k of pair)box(x+k*3,0,z-.2,.95,10.4,7.45,wood,.2);
       }
     }else if(id==='espiga'){
       for(let j=-1;j<=1;j++)wheat(4*j,0,9-Math.abs(j)*2);
     }else if(id==='trigo'||id==='palha'){
       for(let j=0;j<4;j++)for(let i=-4;i<=4;i++){
         const x=i*4.35+(j%2)*1.9,y=j*4-8;
         if(id==='trigo')wheat(x,y,6+(j*3+i*2+12)%5);
         else box(x,y,0,1.23,1.4,2.8,0xd29c3c);
       }
     }else if(id==='guia'){
       post(0,0,0,1.43,17,wood);post(0,0,16,2,2,gold);
       box(0,0,10,17,2.6,6.6,sky,1);box(0,0,4,14,2.6,5.8,apricot,.8);
       for(const k of pair){
         const z=k===1?13:7;
         rod([-k*4,1.7,z],[k*4,1.7,z],.63,cream);
         for(const j of pair)rod([2*k,1.7,z+1.72*j],[4*k,1.7,z],.63,cream);
       }
     }else if(id==='torta'){
       post(0,0,0,10,1.9,sky);cone(0,0,1.5,7.5,9,3,apricot);post(0,0,4.4,8,1,ruby);
       for(let i=0;i<12;i++)ball(8.35*Math.cos(i*tau/12),8.35*Math.sin(i*tau/12),5,2,2,1.24,0xffc36e);
       for(let i=-1;i<=1;i++)rod([i*4,-6,5.6],[i*4,6,5.6],.68,apricot);
       for(let i=-1;i<=1;i++)rod([-6,i*4,5.8],[6,i*4,5.8],.77,gold);
     }else if(id==='copo'){
       cone(0,0,0,4.9,6.3,13,0xffab44);post(0,0,12.75,6.5,1,cream);
       post(0,0,13.75,5.8,.32,gold);rod([1,0,13],[5,0,21],.71,ruby);
       ball(-5,1,13,3.6,.96,3.6,apricot);ball(-5,1.35,13,3.15,.96,3.15,0xffdf79);
       rod([-2.9,4,4],[-3.4,4.67,10],.47,cream);
     }else if(id==='toalha'){
       for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++)box(i*6,j*6,0,6.1,6.1,.64,(i+j)%2?0xffc294:cream);
       for(let k of pair){
         post(k*11,-2,1,5.1,1,0xa3dccc);
         post(k*11,-2,2,4.21,1,cream);
         ball(k*11,-2,3,3.22,1.88,1.5,0xe08342);
       }
       box(0,3,1,10,7,5,apricot,1);
       for(let j=0;j<7;j++)ball(4*Math.cos(Math.PI*j/6),3,6+4*Math.sin(Math.PI*j/6),.9,.9,.9,wood);
     }else if(id==='fruta'){
       post(0,0,0,2.46,20,wood);
       for(const k of pair)rod([0,0,8],[k*8,2,17],1.5,wood);
       for(const [x,y,z,r,col]of [[0,-1,31,11,0x91c749],[9,-2,22,11,0x75ae47],[-9,1,22,11,0x96c949],[0,3,22,12,0x629d49],[3,4,32,9,0xa4ce53]])
          ball(x,y,z,r,r,r*.94,col,9,6);
     }
     return m;
   },4);
 }
 // Na miniatura estática também aparecem as quatro pás do moinho.
 let millIcon;
 function image(id){
   if(id==='moinho'){
     if(!millIcon){
       const cv=document.createElement('canvas');cv.width=256;cv.height=288;
       const c=cv.getContext('2d');c.scale(4,4);
       put(c,shape(id),32,64);blades(c,32,32,0);
       cv.w=64;cv.h=72;millIcon=cv;
     }
     return millIcon;
   }
   if(['trigo','moinho','colmeia','forno','suco','poco','cocho','sementes','toalha','espiga','feno'].includes(id))
     return shape(id==='trigo'?'espiga':id);
   if(['torta','copo','guia'].includes(id))return shape(id);
   return Objetos.model(id);
 }
 const badges={guia:'guia',trigo:'trigo',poco:'regador',cocho:'convidado_vaca',sementes:'sementes',suco:'copo',cesta:'cesta',colmeia:'mel',moinho:'farinha',toalha:'prato',forno:'pao'};
 function action(p,s){
   if(p.id==='forno'&&state(s).baked){
     const {at,kind}=state(s).baked;
     return {label:Date.now()>=at?'RETIRAR':'ASSANDO',icon:kind};
   }
   if(wait(s,p.key))return {label:'ESPERAR',icon:'folhinha'};
   return {label:p.label,icon:p.fruit||badges[p.id]};
 }
 const icons=new Map();
 function url(id){
   if(!icons.has(id))icons.set(id,image(id)?.toDataURL?.('image/png')||'');
   return icons.get(id);
 }
 function blades(c,x,y,t,s=1){
   c.save();c.translate(x,y);c.scale(s,s);
   const axis=Vista.point(1,0),hub=Vista.point(0,10);
   c.translate(hub.x,hub.y);c.transform(axis.x,axis.y,0,.8,0,0);c.rotate(t*.42+.68);
   for(let i=0;i<4;i++){
     c.rotate(Math.PI/2);
     c.fillStyle='#965337';c.fillRect(-.88,0,1.76,29);
     c.fillStyle='#fff3d4';c.fillRect(.6,8,6.9,20);
     c.strokeStyle='#b47653';c.lineWidth=.57;c.strokeRect(.65,8,6.95,20);
     c.fillStyle='#af6948';
     for(let j=0;j<5;j++)c.fillRect(-.81,8+4.87*j,8.5,.6);
   }
   for(let [r,k]of [[4,'#884430'],[3.1,'#f3a74d'],[1.7,'#fff1b0']]){
     c.fillStyle=k;c.beginPath();c.arc(0,0,r,0,tau);c.fill();
   }
   c.restore();
 }
 function scenery(p,s){
   return shape(p.id==='trigo'&&s&&wait(s,p.key)>0?'palha':p.id);
 }
 function draw(c,p,t,s,map=false,cover=false){
   const x=p.x*16+8,y=p.y*16+11,k=p.id,busy=!map&&wait(s,p.key)>0;
   const size=map?1:k==='moinho'?1.18:k==='fruta'?1.11:1;
   const im=scenery(p,map?null:s);
   Volume.shadow(c,x+1,y,Math.min(32,im.w*size*.52),k==='moinho'?8:4,.21);
   c.save();if(cover)c.globalAlpha=.32;
   put(c,im,x,y,size);
   if(k==='moinho')blades(c,x,y-32*size,t,size);
   if(k==='fruta'&&!busy){
     const fruit=Objetos.model(p.fruit);
     for(let [i,j] of [[-13,-21],[2,-32],[-5,-15],[11,-24],[6,-12]])
       Objetos.fit(c,fruit,x+i,y+j,6.1,6.5);
   }
   if(k==='colmeia'&&!map){
     for(let i=0;i<3;i++){
       const u=t*1.3+i*2.1,bx=x+Math.cos(u)*16,by=y-16+Math.sin(u*2)*5;
       c.fillStyle='#704032';c.beginPath();c.ellipse(bx,by,1.8,.94,0,0,tau);c.fill();
       c.fillStyle='#ffcb42';c.fillRect(bx-.5,by-1,.94,2.1);
       c.fillStyle='#fffbe9';c.fillRect(bx-.6,by-1.77,1.07,1.12);
     }
   }
   if(k==='forno'&&!map&&state(s).baked){
     const ready=state(s).baked.at<=Date.now();
     if(ready)Objetos.fit(c,image(state(s).baked.kind),x,y-28+Math.sin(t*2),15,14);
     else for(let i=0;i<3;i++){
       const u=(t*.5+i*.33)%1;
       c.fillStyle='#fffde3';c.globalAlpha=.5*(1-u);
       c.beginPath();c.arc(x+9+Math.sin(u*6)*3,y-35-u*13,1+u*3,0,tau);c.fill();
     }
   }
   c.restore();
 }
 return {W,H,regions,spots,decor,goods,state,wait,take,harvest,water,at,draw,image,url,action,scenery};
})();
