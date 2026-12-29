// Rode na raiz com @napi-rs/canvas instalado. As cenas vêm do próprio jogo.
// Reutiliza a inicialização sem DOM da suíte para desenhar também no terminal.
const {createCanvas,ImageData:ID}=require('@napi-rs/canvas');
const fs0=require('node:fs');
function can(){
 const e=createCanvas(4,4);
 return Object.assign(e,{isConnected:true,style:{},classList:{add(){},toggle(){},contains:()=>false},
  addEventListener(){},setAttribute(){},getBoundingClientRect:()=>({top:0,left:0,width:1000,height:600})});
}
let src=fs0.readFileSync('tests/mundo.test.js','utf8').split('for(const [cols,w')[0]
.replace('document.createElement=()=>new Elem();',"document.createElement=k=>k==='canvas'?can():new Elem();for(let k of ['game','ui','fx','tcan'])ids['#'+k]=can();")
.replace('ImageData:Elem','ImageData:ID')
.replace('window.test={','window.test={catalogo30,inventores30,Amigos43,Autos43,Banho42,');
function build(test,context){
 const {catalogo30:list,inventores30:demos,Oficinas29:family}=test;
 if(list.length!==63||new Set(list).size!==63)throw Error('Verifique as dimensões do catálogo');
 const sheet=createCanvas(2016,1728),pen=sheet.getContext('2d');
 const levels=createCanvas(1800,3840),z=levels.getContext('2d');
 let seed=3001;context.random=()=>((seed=seed*16807%2147483647)/2147483647);
 require('node:vm').runInContext('Math.random=random',context);
 list.forEach((key,i)=>{
   const demo=demos[key],cv=demo?can():createCanvas(864,576);
   const {Amigos43,Autos43,Banho42}=test;
   const extra=key==='banho42'||Amigos43.keys.includes(key)||Autos43.keys.includes(key);
   const scene=lev=>{
     const c=cv.getContext('2d');
     if(key==='banho42'){
       const g=Banho42.create(lev);g.step=3;g.water=1;g.toys=g.needs.slice();g.time=1.48;
       Banho42.paint(c,g,test.S.looks.lorena);
     }else if(Amigos43.keys.includes(key)){
       const g=Amigos43.create(key,lev,()=>.46);g.time=3;
       if(key==='tear43')g.n=2;
       if(key==='lacos43'){g.mode='stamp';g.placed.add(0)}
       if(key==='gol43'){g.fly=.3;g.play=true}
       Amigos43.draw(c,g);
     }else{
       const g=Autos43.create(key,lev);g.t=1.5;
       if(key==='pneus43')g.phase=lev<3?0:lev===3?1:2;
       Autos43.draw(c,g,true);
     }
   };
   if(extra)scene(1);
   else if(demo){cv.width=760;cv.height=390;demo(cv,1)}
   else family.draw(cv.getContext('2d'),family.create(key,()=>.51,1),true);
   const x=i%7*288,y=Math.floor(i/7)*192;
   pen.fillStyle='#ffefd6';pen.fillRect(x,y,288,192);
   const h=demo?148:192;pen.drawImage(cv,x,y+(192-h)/2,288,h);
   for(let lev=1;lev<=5;lev++){
     if(!demo||lev!==1){
       if(extra)scene(lev);
       else if(demo)demo(cv,lev);
       else family.preview(cv.getContext('2d'),key,lev);
     }
     const pos=i*5+lev-1;
     z.drawImage(cv,(pos%10)*180,Math.floor(pos/10)*120,180,120);
   }
 });
 // Desde a 5.1 cada jogo tem os seus arquivos: a capa e uma tira com os cinco níveis.
 list.forEach((key,i)=>{
   const tira=createCanvas(900,120),capa=createCanvas(288,192);
   tira.getContext('2d').drawImage(levels,(i%2)*900,Math.floor(i/2)*120,900,120,0,0,900,120);
   capa.getContext('2d').drawImage(sheet,i%7*288,Math.floor(i/7)*192,288,192,0,0,288,192);
   fs0.writeFileSync('assets/ui/niveis/'+key+'.webp',tira.toBuffer('image/webp',84));
   fs0.writeFileSync('assets/ui/jogos/'+key+'.webp',capa.toBuffer('image/webp',91));
 });
}
eval(src+'\nbuild(test,context)');
