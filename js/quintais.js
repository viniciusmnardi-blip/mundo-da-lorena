/* Paisagismo com a mesma câmera e a mesma luz das fachadas. */
const Quintais=(()=>{
 const {get,put,mesh,shade,tau}=Volume;
 const ivory=0xfff4dd,wood=0xa75029,blue=0x2579be,gold=0xffbc20;
 const activities=Planta51.atividades;

 function prop(name,rot=0){
   return get('quintal26'+name+(rot||''),()=>{
     const m=mesh(Vista.angle-rot*Math.PI/2),{box,ball,rod,post,cone,group}=m;
     m.sun=true;
     const pair=[-1,1];
     function hedge(x,y,z,r,i){
       ball(x,y,z,r,r*.83,r,shade(0x459637,i*.054),7,4);
       ball(x-1,y-.7,z+r*.54,r*.78,r*.67,r*.68,shade(0x81bd34,i*.039),6,4);
     }
     if(name==='caixa'){
       for(const a of pair)for(const b of pair){
         rod([a*8,b*8,0],[a*6,b*6,33],1.35,wood,6);
         rod([a*7,b*7,4],[-a*6,b*6,24],.73,wood,6);
       }
       box(0,0,27,22,22,2,wood,.39);
       post(0,0,29,9.6,14,blue,14);cone(0,0,43,10.9,2,5,0x93bfdf,14);
       for(const z of [29,36,43])post(0,0,z,10.1,1,ivory,14);
       rod([5,2,31],[13,2,31],1,ivory);post(13,2,4,1,28,ivory);
       rod([13,2,4],[13,6,4],1,blue);post(13,6,3,1,1.4,blue);
     }else if(name==='lousa'){
       for(const a of pair){
         for(const s of pair)rod([a*10,4*s,0],[a*10,0,23],1.05,wood);
         box(0,0,a===1?22:6,25,2.1,1.8,gold);
       }
       box(0,0,7.6,21,1.8,14,0x236358,.45);
       for(let i=0;i<3;i++){
         rod([-9,1.2,10+i*4],[9,1.2,10+i*4],.31,ivory);
         for(let j=0;j<3-i;j++)ball(-7+j*3,2,10+i*4,1.48,1.36,1.5,[0xff6e42,0xffe528,0x44ebd5][i],7,4);
       }
     }else if(name==='xilofone'){
       for(const a of pair)box(0,a*4,0,25,2,4,wood,.75);
       for(const [i,col]of [0xff4148,0xff9539,gold,0x7ac73d,0x17bfbf,blue,0xa957cb].entries()){
         const x=-11+i*3.7;
         box(x,0,4,3.4,17-i,2.76,col,.48);
         for(const a of pair)post(x,4*a,6.5,.42,.52,ivory);
       }
       rod([-11,-7,7],[-4,4,7],.64,wood);ball(-4,4,7,1.82,1.82,1.82,ivory);
     }else if(name==='parque'){
       for(const s of pair){
         for(const a of pair)rod([a*12,s*7,0],[a*12,0,24],1.42,0xe77834);
         rod([5*s,0,24],[5*s,3,6],.4,0x923633);
       }
       rod([-14,0,24],[14,0,24],1.44,0x48b0ae);
       box(0,3,5,13,5,2,blue,.62);
     }else if(name==='banco'){
       for(const a of pair){
         for(const x of [-9,9])box(x,a*3,0,2,1.8,5,wood);
         box(0,a*1.9,5,25,3.5,1.6,0xf6a64e,.29);
         box(a*9,-3.4,6,1.88,1.27,7,wood);
       }
       box(0,-3.52,9,25,1.16,5,0xffad52,.42);
     }else if(name==='cedro'){
       post(0,0,0,1.96,13,wood);
       for(let i=0;i<4;i++)hedge(0,0,8+i*5,7.5-.72*i,i);
     }else if(name==='trigo'){
       for(let i=0;i<9;i++){
         const x=i%3*4-4,y=Math.floor(i/3)*4-4,h=8+(i*53)%5;
         post(x,y,0,.64,h,0xc48711,5);
         ball(x,y,h,1.62,1.65,3.1,i%2?0xffed43:0xffba13,5,3);
       }
     }else if(name==='muro2'||name==='muro3'){
       // Sebe contínua: duas ou três casas numa imagem só.
       const n=+name[4];
       for(let j=0;j<n;j++)group((j-(n-1)/2)*16,0,0,0,()=>{for(let i=-1;i<=1;i++)hedge(i*5,0,3.2,4.8,2+i)});
     }else{
       const tall=name==='roseira',pink=name==='real'||tall;
       if(tall){
         for(const a of pair)post(a*9,0,0,.77,20,ivory);
         for(let i=0;i<3;i++)box(0,0,10+i*5,21,1,1,ivory);
       }
       if(pink)box(0,0,0,tall?24:16,7,3,ivory,.58);
       for(let i=-1;i<=1;i++){
         const x=i*(tall?7:5),h=tall?9+i%2*3:3.2;
         hedge(x,0,h,tall?6:4.8,2+i);
         if(pink&&(tall||i!==0))for(let j=-1;j<=1;j+=tall?1:2){
           const u=x+j*1.6,v=2+j%2,z=h+(tall?5:3)+Math.sin(i+j*3)*1.36;
           ball(u,v,z,1.56,1.61,1.5,[0xd72458,0xffebdc,0xff6187][j+1],6,4);
           ball(u,v+1,z+.85,.59,.58,.62,gold,5,3);
         }
       }
     }
     return m;
   },3.25);
 }

 // A espécie visual é sorteada uma vez por posição, nunca pelo estado do
 // gerador do mapa. Maçãs e cerejas mantêm o tronco, o lote e a colheita.
 function species(tr,index){
   const value=((tr.x*179+tr.y*71+tr.id*13)^tr.x*tr.y*29)>>>0;
   if(index<=1)return index;
   if(index===2)return value%3===1?2:value%3===2?'araucaria':'abeto';
   if(value%9<3)return index;
   return ['ipe','acacia','bétula','jacaranda','bétula','acacia'][value%9-3];
 }
 function tree(tr){
   const id=tr.style;
   if(typeof id!=='string')return Objetos.model('tree'+(id??(tr.kind==='pine'?2:tr.kind==='cherry'?1:0)));
   return get('arvore:'+id,()=>{
     const m=mesh(Vista.angle),{rod,ball,cone,group}=m;
     m.sun=m.pick=true;
     const bark=id==='bétula'?0xffe8b9:0x8b492e;
     for(let i=0;i<5;i++){
       const a=i*tau/5;
       rod([4.5*Math.cos(a),4.5*Math.sin(a),.4],[0,0,5],.8,bark,5,2.28);
     }
     if(id==='abeto'){
       cone(0,0,0,2.45,1.6,26,bark,7);
       for(let i=0;i<4;i++){
         const r=12-i*2.03,h=14-i*.75,z=5+7.37*i;
         const color=shade(0x238878,i*.091);
         group(0,0,z,i*.52,()=>{
           cone(0,0,0,r*.73,r,2.75,shade(color,-.16),9);
           cone(0,0,2.75,r,.18,h,color,9);
           for(let j=0;j<5;j++){
             const a=j*tau/5,t=r*.78;
             cone(Math.cos(a)*t,Math.sin(a)*t,1.4,r*.31,.2,h*.52,shade(color,j%2?.063:-.043),5);
           }
         });
       }
     }else if(id==='araucaria'){
       cone(0,0,0,2.22,1.25,32,bark,7);
       for(let i=0;i<11;i++){
         const a=i*2.4,r=i<5?11.3:i<9?8:4.5,z=15+1.7*i;
         const x=Math.cos(a)*r,y=Math.sin(a)*r;
         rod([0,0,z-3],[x*.7,y*.7,z-2],1.04,bark,5,.69);
         rod([x*.7,y*.7,z-2],[x,y,z+2],.78,bark,5,.61);
         ball(x,y,z+3,6.8,6.14,4.37,shade(0x267c49,i*.027),7,4);
         ball(x+.67,y,z+4.7,5.7,5.1,3.79,shade(0x4c9d48,i*.025),6,4);
       }
       ball(0,0,36,6.6,6.49,5.3,0x78ba52,7,4);
     }else{
       const birch=id==='bétula',blossom=id==='jacaranda'||id==='ipe';
       const palette={ipe:0xffb31d,jacaranda:0xac78d4,'bétula':0xb4cd37,acacia:0x6dbc47};
       const leaf=palette[id],lean=birch?-1.2:1.6;
       rod([0,0,0],[lean,0,12],2.6,bark,7,1.92);
       rod([lean,0,11],[0,1,27],2.05,bark,7,.96);
       if(birch)for(let i=0;i<6;i++){
         const u=i%2?1:-1;
         rod([-.9+u*.23,2,3+i*2.9],[u*1.65-1,1.65,3.39+i*2.9],.41,0x815846,5,.21);
       }
       for(let i=0;i<7;i++){
         const a=i*2.4+(birch?1.86:.42),r=i===6?0:(i<4?9.12:6.8)*(birch?.82:1.08);
         const x=r*Math.cos(a),y=r*Math.sin(a),z=(birch?21:17)+i*(birch?2.75:2.12);
         const t=birch?.8:1.03,h=birch?8.75:6.81;
         rod([lean,0,8+i*1.55],[x*.68,y*.68,z-5],1.61,bark,6,1);
         rod([x*.68,y*.68,z-5],[x,y,z],1.09,bark,6,.74);
         ball(x,y,z,t*7.8,t*7.43,h,shade(leaf,i*.049-.16),7,4);
         ball(x-1,y-.49,z+h*.48,t*6,t*6,h*.68,shade(leaf,i*.051+.026),6,4);
         if(blossom)for(let j=0;j<3;j++){
           const angle=a+j*1.82;
           ball(x+5.64*Math.cos(angle),y+5.76*Math.sin(angle),z+(j-1)*2.33,2.86,2.54,2.6,shade(leaf,j*.16),5,3);
         }
       }
     }
     return m;
   },3.5);
 }
 // Arbustos, seixos e pequenas plantas de beira de estrada compartilham
 // modelos no mesmo cache dos objetos; não há sorteio ou malha por quadro.
 function undergrowth(style){
   return get('orla:'+style,()=>{
     const m=mesh(Vista.angle),{face,rod,ball,group}=m;
     m.sun=true;
     const herb=(x,y,h,r,green)=>{
       for(let i=0;i<7;i++){
         const angle=i*tau/7,flank=i%2?1:.68;
         group(x,y,0,angle,()=>{
           const base=[0,0,.14],point=[r*flank,0,h*1.17/flank],spine=[r*.46,0,h*.87];
           for(const k of [-1,1])face([base,[r*.56,k*r*.27,h*.55],point,spine],shade(green,k*.085+i*.019));
         });
       }
     };
     if(style<3){
       const stone=[0x9c98a3,0xb79780,0x8293a9][style];
       ball(-1,-1,2.1,7,5.7,5.25+style*.53,stone,6+style,4);
       ball(4,2,.97,3.98,3.79,3.45,shade(stone,.17),6,3);
       ball(-3,4,.89,2.27,1.56,1.48,shade(stone,-.031),5,3);
       if(style===2)ball(-1,-1,6.5,4.72,4.39,2.39,0x6aa94a,6,4);
       herb(-5,2,2.8,3.36,0x59aa42);
     }else if(style<6){
       const green=[0x409651,0x5b9c30,0x27835f][style-3];
       for(const [x,y,h,r] of [[0,-1,5,6.21],[-5,1,3,4.57],[4,2,3.5,4.81]]){
         ball(x,y,h,r,r*.85,r*.97,green,7,4);
         ball(x-.47,y-.23,h+r*.44,r*.77,r*.69,r*.69,shade(green,.23),6,4);
       }
       herb(0,4,2.6,3.61,0x7aad3d);
       if(style!==4)for(let i=0;i<7;i++){
         const x=5.9*Math.cos(i),y=1.2+3.14*Math.sin(i),z=7.31+2.89*Math.sin(i*1.94)**2;
         ball(x,y,z,1.14,1.07,1.21,style===3?0xff6986:0xffdf5e,6,3);
       }
     }else{
       herb(-.6,0,2.14,3.54,style%2?0x539938:0x469d62);
       herb(3,-2,1.49,2.18,0x9ebb3a);
       if(style===6||style===9){
         for(const [x,y,s] of [[-2.8,1,1.47],[3,1.32,2.17],[.38,1.9,1.12]])
           ball(x,y,.32,s,s*.79,s*.72,style===6?0xb99d81:0x9fa6a1,5,3);
       }else if(style!==10){
         const petal=style===7?0xfffaf2:style===8?0xff8c56:0xb687fc;
         for(let i=0;i<3;i++){
           const x=-2+i*2.3,y=-.25+i%2*1.47,z=i===1?5.36:3.9;
           rod([x,y,.25],[x+.51,y,z],.19,0x579436,4);
           ball(x+.51,y,z,1.14,1,.95,petal,6,3);
           ball(x+.63,y+.46,z+.66,.58,.58,.49,gold,5,3);
         }
       }
     }
     return m;
   },3.5);
 }
 function tuft(x,y,style){
   const X=x*16+8,Y=y*16+10,model=()=>undergrowth(style);
   return {x0:X-12,x1:X+12,y0:Y-18,y1:Y+6,base:Y,model,draw:c=>put(c,model(),X,Y)};
 }
 function shore(style){
   return get('beira:'+style,()=>{
     const m=mesh(Vista.angle),{rod,face,group,ball}=m;
     m.sun=true;
     for(let j=0;j<3;j++){
       const x=j*2.85-2.8,y=j%2===0?.9:-1.4;
       ball(x,y,.18,2.55,1.9,1.27,j===1?0xd4ac7d:0x918778,6,3);
       const height=6+(style+2*j)%4;
       group(x,y,0,j*2.23+style,()=>{
         for(let i=0;i<4;i++){
           const length=3.17+i%2;
           group(0,0,0,1.57*i,()=>{
             face([[0,0,0],[1,-.87,3],[length,0,6+i%2],[1,.81,3]],i===2?0x549842:0x96bc37);
           });
         }
         if(style!==1||j===0){
           rod([0,0,.2],[1.06,0,height],.25,0x559d54,5);
           rod([1.03,0,height-.22],[1.47,0,height+2.68],.71,0xb26530,6,.61);
           ball(1.47,0,height+2.7,.59,.59,.53,0xffd58e,5,3);
         }
       });
     }
     return m;
   },3.5);
 }
 function shell(){
   return get('concha:orla',()=>{
     const m=mesh(-.09),{ball,rod}=m;
     // Estrias que partem da charneira e abrem em leque.
     ball(0,0,2.7,4.83,2.63,2.54,0xe49076,8,4);
     for(let i=-4;i<=4;i++){
       const a=i*.251,u=Math.sin(a),v=Math.cos(a);
       const edge=[u*5.57,-v*2.46,1.4+v*4.78],k=i%2?0xffaf91:0xffd5ac;
       rod([.79*u,2,.22],edge,.24,k,6,.96);
       ball(...edge,.97,1.09,.91,k,6,3);
     }
     ball(.54,1.9,1.03,1.64,1.17,1.25,0xfff2db,7,4);
     return m;
   },4);
 }
 function borders(objects,blocked,reserved,terrain){
   const occupied=new Set(objects.map(o=>Math.floor((o.x0+o.x1)/32)+','+Math.floor((o.base-.01)/16)));
   const path=(x,y)=>terrain(x,y)==='p'||terrain(x,y)==='s';
   for(let y=3;y<Vale.H-3;y++)for(let x=2;x<Vale.W-2;x++){
     const key=x+','+y;
     if(terrain(x,y)!=='g'||blocked.has(key)||reserved.has(key)||occupied.has(key))continue;
     if(Parque.clearings.some(([u,v,r])=>(x+.5-u)**2+(y+.5-v)**2<(r+.21)**2))continue;
     if(Paisagem.water(x+.5,y+.5)<.64)continue;
     const hash=(Math.imul(x,11213)^Math.imul(y,23749)^Math.imul(x*y,8191))>>>0;
     const edge=path(x+1,y)||path(x-1,y)||path(x,y+1)||path(x,y-1);
     if(hash%(edge?3:17)!==0||x<17&&y<5)continue;
     const o=tuft(x,y,6+Math.floor(hash/19)%6);
     o.herb=[x,y];objects.push(o);
   }
   // A margem usa a borda real da água. Sem touceiras na faixa dos
   // pescadores, na ponta do píer nem nos encaixes das pontes.
   const reeds=(x,y,i)=>{
     const X=x*16,Y=y*16,model=()=>shore(i%3);
     objects.push({x0:X-8,x1:X+8,y0:Y-16,y1:Y+4,base:Y,model,draw:c=>put(c,model(),X,Y)});
   };
   const {lago,juncos,rio}=Planta51;
   for(const [i,y] of juncos.rio.entries()){
     const k=rio.findIndex(p=>p[1]>y),[a,b,r]=rio[k-1],[u,v]=rio[k];
     reeds(a+(u-a)*(y-b)/(v-b)+(i%2?1:-1)*(r-.03),y,i);
   }
   for(const [i,a] of juncos.lago.entries())
     reeds(lago.x+(lago.rx-.08)*Math.cos(a),lago.y+(lago.ry-.06)*Math.sin(a),i);
 }
 // Quem senta no banco olha para a rua, a trilha ou a água mais próxima.
 const lados=new Map();
 function bench(x,y,terrain){
   const k=x+','+y;
   if(!lados.has(k))lados.set(k,Orienta50.caminho(x,y,(i,j)=>'psbaw'.includes(terrain(i,j))));
   return prop('banco',lados.get(k));
 }
 // Três girassóis numa imagem só: uma fileira inteira custa poucos desenhos.
 let ramo;
 function girassois(){
   if(ramo)return ramo;
   const im=Objetos.plant('girassol',3),k=.92,s=im.width/im.w||1,passo=Vista.point(16,0);
   const cv=document.createElement('canvas'),w=im.w*k+2*passo.x,h=im.h*k+2*passo.y;
   cv.width=Math.ceil(w*s);cv.height=Math.ceil(h*s);
   const c=cv.getContext('2d');c.scale(s,s);
   cv.w=cv.width/s;cv.h=cv.height/s;cv.ox=im.ox*k+passo.x;cv.oy=im.oy*k+passo.y;
   for(let i=-1;i<=1;i++)put(c,im,cv.ox+i*passo.x,cv.oy+i*passo.y,k);
   return ramo=cv;
 }
 function landscape(objects,blocked,reserve,terrain){
   const add=(x,y,id,obstacle=true)=>{
     if(obstacle&&(blocked.has(x+','+y)||terrain(x,y)!=='g'))return;
     const X=x*16+8,Y=y*16+10,model=id==='banco'?()=>bench(x,y,terrain):()=>prop(id);
     if(obstacle)reserve(x,y);
     objects.push({base:Y,x0:X-17,y0:Y-58,x1:X+17,y1:Y+3,model,
       draw:c=>put(c,model(),X,Y)});
   };
   for(const [x,y,id]of activities)add(x,y,id);
   // Sebe real da frente do castelo: a colisão dela já vem do mapa.
   for(const j of [2,3,4,5])for(const a of [-1,1])add(Planta51.EIXO+a*j,12,'real',false);
   // Sebes vizinhas na mesma linha viram uma peça de até três casas: menos desenhos por quadro.
   const livre=([x,y,id])=>id==='muro'&&!blocked.has(x+','+y)&&terrain(x,y)==='g',feitas=new Set();
   const sebes=new Map(Planta51.canteiros.filter(livre).map(a=>[a[0]+','+a[1],a]));
   for(const args of Planta51.canteiros){
     const [x,y,id]=args;
     if(feitas.has(x+','+y))continue;
     let n=1;
     if(sebes.has(x+','+y)){
       if(sebes.has((x-1)+','+y)&&!feitas.has((x-1)+','+y))continue;
       while(n<3&&sebes.has((x+n)+','+y))n++;
     }
     if(n===1){add(x,y,id);if(id==='muro')feitas.add(x+','+y);continue}
     // As que sobram à direita formam a peça seguinte.
     for(let u=x;sebes.has(u+','+y);){
       let k=1;while(k<3&&sebes.has((u+k)+','+y))k++;
       for(let i=0;i<k;i++){feitas.add((u+i)+','+y);reserve(u+i,y)}
       const X=(u+k/2)*16,Y=y*16+10,nome=k===1?'muro':'muro'+k,model=()=>prop(nome);
       objects.push({base:Y,x0:X-k*8-9,y0:Y-58,x1:X+k*8+9,y1:Y+3,model,draw:c=>put(c,model(),X,Y)});
       u+=k;
     }
   }
   for(const [x,y] of Planta51.girassois){
     for(let i=0;i<3;i++)reserve(x+i,y);
     const X=(x+1.5)*16,Y=y*16+11;
     objects.push({base:Y,x0:X-30,y0:Y-44,x1:X+30,y1:Y+14,model:girassois,draw:c=>put(c,girassois(),X,Y)});
   }
   // Desenhar as fileiras como grupos, sem ocupar as faixas de circulação.
   for(const y of [2,3])for(let x=3;x<=12;x++)add(x,y,'trigo',false);
 }
 // Campos de outras fazendas depois da última cerca. Sem espelhar a cidade.
 let vista;
 function meadows(c,left,top,width,height,w,h){
   if(left>=0&&top>=0&&left+width<=w&&top+height<=h)return;
   if(!vista){
     const v=vista=document.createElement('canvas');
     // O fundo distante usa 1/16 dos pixels, ampliados com interpolação.
     v.width=192;v.height=112;
     const g=v.getContext('2d');g.scale(.5,.5);
     g.fillStyle='#8cc353';g.fillRect(0,0,384,224);
     for(let j=0;j<2;j++)for(let i=0;i<2;i++){
       const x=12+i*192,y=12+j*112;
       g.fillStyle='#79b044';g.beginPath();g.roundRect(x,y,168,88,6);g.fill();
       for(let r=0;r<9;r++){
         g.fillStyle=i===j?'#e3a534':'#649333';
         g.beginPath();g.roundRect(x+4,y+r*9+5,160,8,4);g.fill();
         g.fillStyle=i===j?'#ebca69':'#bbd974';
         g.beginPath();g.roundRect(x+4,y+r*9+4,160,5,3);g.fill();
       }
     }
     for(const y of [0,112,224])for(let x=0;x<384;x+=8){
       g.fillStyle='#c1d261';g.fillRect(x,y-3,6,7);
     }
     g.fillStyle='#e5eac255';g.fillRect(0,0,384,224);
   }
   c.save();c.imageSmoothingEnabled=true;
   for(let a=Math.floor(left/384);a*384<left+width;a++)
     for(let b=Math.floor(top/224);b*224<top+height;b++)
       if(a<0||b<0||a*384+384>w||b*224+224>h)c.drawImage(vista,a*384,b*224,384,224);
   c.restore();
 }
 return {landscape,meadows,prop,bench,activities,tree,species,tuft,borders,shell};
})();
