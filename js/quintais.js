/* Paisagismo com a mesma câmera e a mesma luz das fachadas. */
const Quintais=(()=>{
 const {get,put,mesh,shade,tau}=Volume;
 const ivory=0xfff4dd,wood=0xa75029,blue=0x2579be,gold=0xffbc20;
 const activities=[
   [18,6,'roseira','ritmo','FLORES'],[48,29,'lousa','contas','CONTAR'],
   [70,30,'xilofone','musica','TOCAR'],[12,6,'caixa','cultivar','REGAR']
 ];
 function prop(name){
   return get('quintal26'+name,()=>{
     const m=mesh(Vista.angle),{box,ball,rod,post,cone}=m;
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

 function landscape(objects,blocked,reserve,terrain){
   const add=(x,y,id,obstacle=true)=>{
     if(obstacle&&(blocked.has(x+','+y)||terrain(x,y)!=='g'))return;
     const X=x*16+8,Y=y*16+10,model=()=>prop(id);
     if(obstacle)reserve(x,y);
     objects.push({base:Y,x0:X-17,y0:Y-58,x1:X+17,y1:Y+3,model,
       draw:c=>put(c,model(),X,Y)});
   };
   for(const [x,y,id]of activities)add(x,y,id);
   for(const x of [23,24,25,26,30,31,32,33])add(x,12,'real',false);
   for(const x of [21,35])for(const y of [6,9,12])add(x,y,'cedro');
   for(const x of [41,44,47,50,53,56,59,62,65,68,71,74]){
     add(x,6,'muro');add(x-1,6,'muro');
   }
   for(const x of [39,45,51,63,69,75])for(let y=7;y<=10;y++)
     add(x,y,y===7?'cedro':y===10?'real':'muro');
   for(const [l,r,t] of Parque.yards){
     for(let x=l+1;x<r;x++)if(terrain(x,t)==='g'&&blocked.has(x+','+t))
       add(x,t+1,x%4===0?'cedro':'muro');
     for(const x of [l+1,r-1])add(x,t+4,'real');
   }
   for(const args of [[53,31,'parque'],[47,31,'banco'],[15,7,'banco'],[64,32,'banco'],[61,30,'cedro'],
     [69,32,'banco'],[75,30,'parque'],[72,32,'roseira'],[11,12,'muro'],[12,12,'muro'],
     [43,21,'muro'],[40,21,'real'],[46,21,'cedro'],[55,22,'cedro']])add(...args);
   // Desenhar as fileiras como grupos, sem ocupar as faixas de circulação.
   for(const y of [2,3])for(let x=3;x<=12;x++)add(x,y,'trigo',false);
   for(const [x,y]of [[21,21],[26,22],[30,21],[33,22],[41,29],[41,31],[19,30],[12,36],
        [15,36],[25,40],[37,42],[43,37],[46,34],[55,33],[66,43],[75,41],[50,42],[19,55],[30,60],[52,62]]){
     if(terrain(x,y)==='g'&&!blocked.has(x+','+y))add(x,y,'muro',false);
   }
   for(const [x,y,id] of [[32,27,'banco'],[24,29,'real'],[23,29,'real'],[47,37,'banco'],
     [55,36,'cedro'],[13,34,'banco'],[41,42,'banco'],[42,42,'cedro'],[64,43,'cedro'],[77,43,'real'],
     [77,42,'real'],[53,53,'cedro'],[51,54,'banco']])add(x,y,id);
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
 return {landscape,meadows,prop,activities};
})();
