const {test}=require('node:test');
const assert=require('node:assert/strict');
const E=require('../js/estradas');
const perto=(a,b,m=.03,t='')=>assert.ok(Math.abs(a-b)<=m,`${t} ${a} x ${b}`);

// Mede a rua pintada de través, de beira a beira.
function largura(g,x,y,dx,dy){
 let a=0,b=0;
 while(E.le(g,x+dx*a,y+dy*a)<0&&a<9)a+=.01;
 while(E.le(g,x-dx*b,y-dy*b)<0&&b<9)b+=.01;
 return a+b;
}

test('Estradas • a largura pedida é a pintada, reta, inclinada ou sobreposta',()=>{
 const reta=E.linha([[2,10],[28,10]],1.8);
 for(const formas of [[reta],[reta,reta],[reta,E.caixa([2,9.1,28,10.9,.4])]]){
   const g=E.campo(30,20,formas);
   for(let x=4;x<27;x+=1.7)perto(largura(g,x,10,0,1),1.8);
 }
 const g=E.campo(30,30,[E.linha([[3,3],[25,25]],1.6)]);
 perto(largura(g,14,14,Math.SQRT1_2,-Math.SQRT1_2),1.6);
});

test('Estradas • encontro em T e em cruz ganha curva de raio fixo e não engorda a rua',()=>{
 const g=E.campo(30,30,[E.caixa([2,9,28,11,.3]),E.caixa([14,3,16,27,.3])]);
 const R=E.RAIO,canto=[16+R,11+R];
 // O canto de dentro da quina fica a um raio do centro da concordância.
 const d=canto.map(v=>v-R*Math.SQRT1_2);
 perto(E.le(g,...d),0,.08,'arco');
 assert.ok(E.le(g,16+.12,11+.12)<0,'a quina foi preenchida');
 assert.ok(E.le(g,16+R,11+R)>.5,'o gramado do outro lado continua');
 perto(largura(g,5,10,0,1),2);perto(largura(g,15,22,1,0),2);
});

test('Estradas • contornos fechados, com o lado de dentro à esquerda de quem anda',()=>{
 const g=E.campo(20,20,[E.disco(10,10,3)]),lacos=E.contornos(g,0);
 assert.equal(lacos.length,1);
 let area=0;const l=lacos[0];
 l.forEach(([x,y],i)=>{const [u,v]=l[(i+1)%l.length];area+=x*v-u*y;perto(Math.hypot(x-10,y-10),3,.03)});
 perto(Math.abs(area/2),Math.PI*9,.4);
 for(const [x,y,tx,ty] of E.passos(l,.5)){
   assert.ok(E.le(g,x+ty*.3,y-tx*.3)<0);assert.ok(E.le(g,x-ty*.3,y+tx*.3)>0);
 }
 // Anel tem duas beiras; e nada escapa da moldura do mapa.
 assert.equal(E.contornos(E.campo(40,30,[E.anel({x:20,y:15,rx:10,ry:6,w:2})]),0).length,2);
});

test('Estradas • passeio oval mantém a largura em toda a volta',()=>{
 const o={x:20,y:15,rx:12,ry:7,w:2},g=E.campo(40,30,[E.anel(o)]);
 for(let i=0;i<24;i++){
   const a=i*Math.PI/12,x=o.x+o.rx*Math.cos(a),y=o.y+o.ry*Math.sin(a);
   const n=Math.hypot(Math.cos(a)/o.rx,Math.sin(a)/o.ry);
   perto(largura(g,x,y,Math.cos(a)/o.rx/n,Math.sin(a)/o.ry/n),2,.12);
 }
});
