const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const Planta51=require('../js/planta51');

function screen(){
 const log=[];
 const c=new Proxy({log,globalAlpha:1},{
   get(target,k){
     if(k in target)return target[k];
     return (...args)=>{
       if(k==='ellipse')assert.ok(args.length>=7);
       if(k==='createImageData')return {data:new Uint8ClampedArray(args[0]*args[1]*4)};
       if(k==='createLinearGradient'||k==='createRadialGradient')return {addColorStop(){}};
       for(const v of args)if(typeof v==='number')assert.ok(Number.isFinite(v),k);
       log.push([k,...args]);
     };
   }
 });
 return c;
}

function village(){
 const doc={createElement:()=>({getContext:()=>screen()})};
 const code=['planta51','volume','bairro','arquitetura','estradas','paisagem','parque','vilapoly']
   .map(f=>fs.readFileSync('js/'+f+'.js','utf8')).join('\n');
 return vm.runInNewContext(code+';({Parque,Arquitetura,Paisagem,VilaPoly})',{document:doc});
}

test('Vila • o eixo da base coincide com a rosa de pedra redonda',()=>{
 const {Parque,Arquitetura}=village();
 const c=screen(),tile=screen(),{x,y}=Parque.fountain;
 assert.equal(Parque.fountain,Arquitetura.fountain);
 assert.deepEqual([x,y],[42.5*16,26.5*16]);
 Arquitetura.streetscape(tile);
 const i=tile.log.findIndex(([cmd,u,v])=>cmd==='translate'&&u===x&&v===y);
 assert.ok(i>0);
 const [op,r,s]=tile.log[i+1];
 assert.equal(op,'scale');assert.equal(r,s);
 Parque.drawFountain(c,1,{fx:42.5,fy:28},false);
 const [,im,u,v]=c.log.find(([cmd])=>cmd==='drawImage');
 assert.equal(u+im.ox,0);assert.equal(v+im.oy,0);
 assert.deepEqual(c.log.find(([cmd])=>cmd==='translate'),['translate',x,y]);
});

test('Água • os jatos sobem ao aproximar e a malha da fonte é reutilizada',()=>{
 const {Parque}=village();
 const data=(fy,night)=>{
   const c=screen();
   Parque.drawFountain(c,2.7,{fx:42.5,fy},night);
   return {
     im:c.log.find(v=>v[0]==='drawImage')[1],
     falls:c.log.filter(v=>v[0]==='quadraticCurveTo'),
     color:c.fillStyle
   };
 };
 const a=data(38,false),b=data(29,true);
 assert.equal(a.im,b.im);assert.notEqual(a.color,b.color);
 assert.equal(b.falls.length,2);
 for(const [i,line] of b.falls.entries()){
   assert.ok(line[2]<a.falls[i][2]);
   assert.equal(Math.abs(line[3]),12);
 }
});

test('Lago • reflexos agrupados, chuva forte e recorte da área visível',()=>{
 const {Paisagem}=village();
 const view=(x,t,rain)=>{
   const c=screen();
   Paisagem.waterArt(c,x*16,35*16,(x+13)*16,44*16,t,0,rain);
   return c.log;
 };
 const sunny=view(34,5,0),rainy=view(34,5,1);
 assert.equal(sunny.filter(v=>v[0]==='stroke').length,1);
 assert.equal(rainy.filter(v=>v[0]==='stroke').length,0);
 assert.ok(sunny.filter(v=>v[0]==='rotate').length>rainy.filter(v=>v[0]==='rotate').length);
 assert.equal(view(60,5,0).length,0);
 assert.deepEqual(view(34,5,0),sunny);
});

test('Lago • as flores fecham no escuro e não invadem as pontes',()=>{
 const {Paisagem}=village();
 for(const dark of [0,1]){
   const c=screen();
   Paisagem.waterArt(c,0,0,80*16,80*16,23,dark,0);
   const pads=c.log.filter(v=>v[0]==='translate');
   assert.ok(pads.length>=4);
   for(const [,x,y] of pads){
     assert.ok(Paisagem.water(x/16,y/16)<0);
     assert.ok(!Planta51.naPonte(x/16,y/16));
   }
   for(const [,w]of c.log.filter(v=>v[0]==='scale'))assert.ok(dark?w<.5:w===1);
 }
});

test('Vila • a porta não fica oscilando no limite e respeita a loja fechada',()=>{
 const {VilaPoly}=village(),b={id:'bombons',door:[68,11]},c=screen();
 for(let j=0;j<8;j++)VilaPoly.draw(c,b,j/10,{fx:68.5,fy:12.75},false);
 assert.equal(b.swing,1);
 for(let j=8;j<16;j++)VilaPoly.draw(c,b,j/10,{fx:68.5,fy:13.1},true);
 assert.equal(b.swing,1);
 b.closed=true;
 for(let j=16;j<24;j++)VilaPoly.draw(c,b,j/10,{fx:68.5,fy:12},false,null,false,true);
 assert.equal(b.swing,0);
});

test('Andorinhas • entrada livre e abrigo na noite ou na chuva',()=>{
 for(const [night,storm]of [[false,false],[false,true],[true,false]]){
   const {VilaPoly}=village(),positions=[];
   VilaPoly.flock(screen(),10,{fx:42.5,fy:20},(x,y)=>positions.push([x/16,y/16]),night,storm);
   if(night||storm)assert.equal(positions.length,0);
   else{
     assert.ok(positions.length);
     for(const [x,y]of positions)assert.ok(x<35||x>50||y<12||y>18);
   }
 }
});
