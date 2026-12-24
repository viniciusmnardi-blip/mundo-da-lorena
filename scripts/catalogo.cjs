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
.replace('window.test={pocket29','window.test={catalogo30,inventores30,pocket29');
function build(test,context){
 const {catalogo30:list,inventores30:demos,Oficinas29:family}=test;
 if(list.length!==52||new Set(list).size!==52)throw Error('Verifique as dimensões do catálogo');
 const sheet=createCanvas(1728,1728),pen=sheet.getContext('2d');
 const levels=createCanvas(1800,3120),z=levels.getContext('2d');
 let seed=3001;context.random=()=>((seed=seed*16807%2147483647)/2147483647);
 require('node:vm').runInContext('Math.random=random',context);
 list.forEach((key,i)=>{
   const demo=demos[key],cv=demo?can():createCanvas(864,576);
   if(demo){cv.width=760;cv.height=390;demo(cv,1)}
   else family.draw(cv.getContext('2d'),family.create(key,()=>.51,1),true);
   const x=i%6*288,y=Math.floor(i/6)*192;
   pen.fillStyle='#ffefd6';pen.fillRect(x,y,288,192);
   const h=demo?148:192;pen.drawImage(cv,x,y+(192-h)/2,288,h);
   for(let lev=1;lev<=5;lev++){
     if(!demo||lev!==1){
       if(demo)demo(cv,lev);
       else family.preview(cv.getContext('2d'),key,lev);
     }
     const pos=i*5+lev-1;
     z.drawImage(cv,(pos%10)*180,Math.floor(pos/10)*120,180,120);
   }
 });
 fs0.writeFileSync('assets/ui/niveis.webp',levels.toBuffer('image/webp',84));
 fs0.writeFileSync('assets/ui/catalogo.webp',sheet.toBuffer('image/webp',91));
}
eval(src+'\nbuild(test,context)');
