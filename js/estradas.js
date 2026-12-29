// Desenho das ruas a partir de um só campo de distâncias. Terra, pedra,
// rotatória, estrada da caminhonete e passeio entram como formas soltas e saem
// unidas: contorno único, largura fiel e curva de concordância em todo encontro.
// Nada aqui conhece coordenada da vila. Mudou o traçado, muda o desenho.
// Medidas em casas do mapa. Tudo é pintado uma vez, no atlas do terreno.
const Estradas=(()=>{
 const tau=Math.PI*2,Q=5,MARGEM=1,RAIO=.72,LONGE=9;
 const limite=(n,a,b)=>n<a?a:n>b?b:n;
 function sorteio(n){return ()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296)}
 // Quatro tipos de forma: retângulo r, linha l com largura, disco o e anel e.
 const caixa=([x,y,u,v,r=0])=>({r:[x,y,u,v,Math.min(r,(u-x)/2,(v-y)/2)]});
 const linha=(pts,w)=>({l:pts,w});
 const disco=(x,y,r)=>({o:[x,y,r]});
 const anel=({x,y,rx,ry,w})=>({e:[x,y,rx,ry,w/2]});
 // Arredonda cada joelho da linha sem se afastar dela mais que um palmo.
 function macia(pts,corte=1){
   const out=[pts[0]];
   for(let i=1;i<pts.length-1;i++){
     const [x,y]=pts[i],lado=([u,v])=>{const n=Math.hypot(u-x,v-y)||1,k=Math.min(corte,n*.45)/n;return [x+(u-x)*k,y+(v-y)*k]};
     const a=lado(pts[i-1]),b=lado(pts[i+1]);
     for(let j=0;j<=6;j++){const t=j/6,w=1-t;out.push([w*w*a[0]+2*w*t*x+t*t*b[0],w*w*a[1]+2*w*t*y+t*t*b[1]])}
   }
   out.push(pts[pts.length-1]);return out;
 }
 function grade(W,H){
   const nx=(W+2*MARGEM)*Q+1,ny=(H+2*MARGEM)*Q+1;
   return {W,H,nx,ny,f:new Float32Array(nx*ny).fill(LONGE)};
 }
 const ALCANCE=RAIO+.35;
 // Só os nós que a forma alcança são visitados. Laços abertos, sem função por
 // nó: esta conta roda na abertura do jogo, com o código ainda frio.
 function forma(g,p){
   const {nx,ny,f}=g,m=ALCANCE;
   if(p.l){
     for(let i=1;i<p.l.length;i++)trecho(p.l[i-1],p.l[i],p.w/2);
     return;
   }
   let x0,y0,x1,y1;
   if(p.r)[x0,y0,x1,y1]=p.r;
   else if(p.o){const [x,y,r]=p.o;x0=x-r;x1=x+r;y0=y-r;y1=y+r}
   else{const [x,y,a,b,h]=p.e;x0=x-a-h;x1=x+a+h;y0=y-b-h;y1=y+b+h}
   const i0=Math.max(0,Math.floor((x0-m+MARGEM)*Q)),i1=Math.min(nx-1,Math.ceil((x1+m+MARGEM)*Q));
   const j0=Math.max(0,Math.floor((y0-m+MARGEM)*Q)),j1=Math.min(ny-1,Math.ceil((y1+m+MARGEM)*Q));
   const cx=(x0+x1)/2,cy=(y0+y1)/2,q=p.r?p.r[4]:0,a=(x1-x0)/2-q,b=(y1-y0)/2-q;
   for(let j=j0;j<=j1;j++)for(let i=i0,k=j*nx+i0;i<=i1;i++,k++){
     const X=i/Q-MARGEM-cx,Y=j/Q-MARGEM-cy;let v;
     if(p.r){const s=Math.abs(X)-a,t=Math.abs(Y)-b;v=(s>0&&t>0?Math.sqrt(s*s+t*t):s>t?s:t)-q}
     else if(p.o)v=Math.sqrt(X*X+Y*Y)-a;
     else v=Math.abs(elipse(X,Y,p.e[2],p.e[3]))-p.e[4];
     if(v<f[k])f[k]=v;
   }
   function trecho([x,y],[u,v],h){
     const dx=u-x,dy=v-y,n=dx*dx+dy*dy||1,z=h+m;
     const i0=Math.max(0,Math.floor((Math.min(x,u)-z+MARGEM)*Q)),i1=Math.min(nx-1,Math.ceil((Math.max(x,u)+z+MARGEM)*Q));
     const j0=Math.max(0,Math.floor((Math.min(y,v)-z+MARGEM)*Q)),j1=Math.min(ny-1,Math.ceil((Math.max(y,v)+z+MARGEM)*Q));
     for(let j=j0;j<=j1;j++)for(let i=i0,k=j*nx+i0;i<=i1;i++,k++){
       const X=i/Q-MARGEM-x,Y=j/Q-MARGEM-y;let t=(X*dx+Y*dy)/n;t=t<0?0:t>1?1:t;
       const a=X-t*dx,b=Y-t*dy,w=Math.sqrt(a*a+b*b)-h;if(w<f[k])f[k]=w;
     }
   }
 }
 // Distância com sinal até a elipse: o erro some perto da linha, onde se pinta.
 function elipse(u,v,rx,ry){
   const a=u/rx,b=v/ry,r=Math.sqrt(a*a+b*b),n=Math.sqrt((a/rx)**2+(b/ry)**2);
   return n<1e-6?-Math.min(rx,ry):r*(r-1)/n;
 }
 // Contorno em qualquer nível, em laços fechados, com o lado de dentro à
 // esquerda de quem anda. A moldura da grade fica sempre do lado de fora.
 const LADOS=[[],[3,0],[0,1],[3,1],[1,2],[3,0,1,2],[0,2],[3,2],[2,3],[2,0],[0,1,2,3],[2,1],[1,3],[1,0],[0,3],[]];
 // Cada lado da casinha tem um número único: 2k deitado, 2k+1 em pé.
 const aresta=(l,k,nx)=>l===0?2*k:l===1?2*(k+1)+1:l===2?2*(k+nx):2*k+1;
 function ponto(g,e,nivel){
   const k=e>>1,{nx,f}=g,o=e&1?k+nx:k+1,t=(nivel-f[k])/(f[o]-f[k]),i=k%nx,j=(k-i)/nx;
   return e&1?[i/Q-MARGEM,(j+t)/Q-MARGEM]:[(i+t)/Q-MARGEM,j/Q-MARGEM];
 }
 let elos;
 function contornos(g,nivel=0){
   const n=2*g.f.length,inicio=[],lacos=[];
   if(!elos||elos.length<n)elos=new Int32Array(n);
   const {nx,ny,f}=g,resto=ALCANCE-nivel;
   for(let j=0;j<ny-1;j++){
     const fim=j*nx+nx-1;let k=j*nx,a=f[k]<nivel,d=f[k+nx]<nivel;
     for(;k<fim;k++){
       // Longe do nível não há linha: a própria distância diz quanto pular.
       // A moldura do mapa é um degrau, então ali se anda nó por nó.
       const v=Math.abs(f[k]-nivel),pula=((v>resto?resto:v)*Q|0)-2;
       if(pula>0&&j>0&&j<ny-2&&k>fim-nx+1){k=Math.min(k+pula,fim-1);a=f[k]<nivel;d=f[k+nx]<nivel}
       const b=f[k+1]<nivel,c=f[k+nx+1]<nivel;
       if(a!==b||b!==c||c!==d){
         const L=LADOS[(a?1:0)|(b?2:0)|(c?4:0)|(d?8:0)];
         for(let s=0;s<L.length;s+=2){const e=aresta(L[s],k,nx);elos[e]=aresta(L[s+1],k,nx)+1;inicio.push(e)}
       }
       a=b;d=c;
     }
   }
   for(const ini of inicio){
     if(!elos[ini])continue;
     const pts=[];let e=ini;
     while(elos[e]){pts.push(ponto(g,e,nivel));const n=elos[e]-1;elos[e]=0;e=n}
     const l=enxuga(pts);if(l.length>3)lacos.push(l);
   }
   return lacos;
 }
 // Pontos alinhados não ajudam em nada e custam na hora de pintar.
 function enxuga(pts,aberto=false){
   const out=[];
   for(let i=0;i<pts.length;i++){
     const a=out[out.length-1],b=pts[i],c=pts[(i+1)%pts.length];
     if(a&&!(aberto&&i===pts.length-1)){
       const u=c[0]-a[0],v=c[1]-a[1],n=Math.hypot(u,v);
       if(n<3&&Math.abs((b[0]-a[0])*v-(b[1]-a[1])*u)<.009*n)continue;
     }
     out.push(b);
   }
   return out;
 }
 // Fecha os cantos de dentro com um arco de raio fixo, como quem encosta uma
 // roda na quina. Retas, pontas e faixas sobrepostas ficam como estavam.
 function concorda(g,raio=RAIO){
   const {nx,ny,f}=g,z=raio+.1,D=new Float32Array(f.length).fill(z);
   for(const l of contornos(g,raio))for(let q=0;q<l.length;q++){
     const [x,y]=l[q],[u,v]=l[(q+1)%l.length],dx=u-x,dy=v-y,n=dx*dx+dy*dy||1;
     const i0=Math.max(0,Math.ceil((Math.min(x,u)-z+MARGEM)*Q)),i1=Math.min(nx-1,Math.floor((Math.max(x,u)+z+MARGEM)*Q));
     const j0=Math.max(0,Math.ceil((Math.min(y,v)-z+MARGEM)*Q)),j1=Math.min(ny-1,Math.floor((Math.max(y,v)+z+MARGEM)*Q));
     for(let j=j0;j<=j1;j++)for(let i=i0,k=j*nx+i0;i<=i1;i++,k++){
       if(f[k]>=raio||f[k]<0)continue;
       const X=i/Q-MARGEM,Y=j/Q-MARGEM,t=limite(((X-x)*dx+(Y-y)*dy)/n,0,1);
       const a=X-x-t*dx,b=Y-y-t*dy,d=a*a+b*b;
       if(d<D[k]*D[k])D[k]=Math.sqrt(d);
     }
   }
   for(let k=0;k<f.length;k++)if(f[k]<raio&&f[k]>=0)f[k]=Math.min(f[k],raio-D[k]);
   return g;
 }
 function campo(W,H,formas,raio=RAIO){
   const g=grade(W,H);for(const p of formas)forma(g,p);
   return raio?concorda(g,raio):g;
 }
 function le(g,x,y){
   const {nx,ny,f}=g,a=(x+MARGEM)*Q,b=(y+MARGEM)*Q,i=Math.floor(a),j=Math.floor(b);
   if(i<0||j<0||i>=nx-1||j>=ny-1)return LONGE;
   const u=a-i,v=b-j,k=j*nx+i;
   return (f[k]*(1-u)+f[k+1]*u)*(1-v)+(f[k+nx]*(1-u)+f[k+nx+1]*u)*v;
 }
 // O mesmo laço empurrado para fora (ou para dentro, com sinal negativo).
 function afasta(l,d){
   const n=l.length;
   return l.map(([x,y],i)=>{
     const a=l[(i+n-1)%n],b=l[(i+1)%n];let p=x-a[0],q=y-a[1],u=b[0]-x,v=b[1]-y;
     const m=Math.hypot(p,q)||1,o=Math.hypot(u,v)||1;p=p/m+u/o;q=q/m+v/o;
     const t=Math.hypot(p,q)||1;return [x-q/t*d,y+p/t*d];
   });
 }
 // Anda pelo laço em passos iguais: posição e direção (dentro à esquerda).
 function passos(pts,passo){
   const out=[];let falta=0;
   for(let i=0;i<pts.length;i++){
     const [x,y]=pts[i],[u,v]=pts[(i+1)%pts.length],n=Math.hypot(u-x,v-y);if(!n)continue;
     const tx=(u-x)/n,ty=(v-y)/n;
     for(;falta<n;falta+=passo)out.push([x+tx*falta,y+ty*falta,tx,ty]);
     falta-=n;
   }
   return out;
 }
 function trilha(c,lacos){
   c.beginPath();
   for(const l of lacos){c.moveTo(l[0][0],l[0][1]);for(let i=1;i<l.length;i++)c.lineTo(l[i][0],l[i][1]);c.closePath()}
 }
 function tinta(c){
   return (x,y,a,b,k,g=0)=>{c.beginPath();c.ellipse(x,y,a,b,g,0,tau);c.fillStyle=k;c.fill()};
 }
 // --- Terra batida: um azulejo de 8x8 casas em tons de mel, sem emenda.
 const PX=32,LADO=8,MEL={corpo:'#f6cc8e',borda:'#c89459'};
 let barro;
 function azulejo(){
   if(barro)return barro;
   const cv=document.createElement('canvas'),n=cv.width=cv.height=LADO*PX,c=cv.getContext('2d'),oval=tinta(c),rnd=sorteio(7741);
   c.fillStyle=MEL.corpo;c.fillRect(0,0,n,n);
   // O que passa de um lado reaparece no outro.
   const volta=(x,y,r,f)=>{for(const X of [x,x-n,x+n])for(const Y of [y,y-n,y+n])if(X>-r&&X<n+r&&Y>-r&&Y<n+r)f(X,Y)};
   for(let i=0;i<70;i++){
     // Sol e terra úmida em camadas finas: o olho lê uma mancha macia.
     const x=rnd()*n,y=rnd()*n,r=12+rnd()*30,k=['#ffeec024','#dc9a5816','#fff0c624','#e2a26214'][i%4],g=rnd()*3;
     volta(x,y,r,(X,Y)=>{for(const f of [1,.7,.4])oval(X,Y,r*f,r*.6*f,k,g)});
   }
   // Riscos curtos de vassoura e de chuva, quase da cor do chão.
   c.lineCap='round';
   for(let i=0;i<120;i++){
     const x=rnd()*n,y=rnd()*n,l=2+rnd()*6,g=(rnd()-.5)*.9;
     volta(x,y,10,(X,Y)=>{c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(X+l*.5,Y+g*2,X+l,Y+g*3);c.strokeStyle=i%2?'#cf935252':'#ffe6b670';c.lineWidth=.8;c.stroke()});
   }
   for(let i=0;i<1000;i++){
     c.fillStyle=['#c98b4c55','#ffeac088','#d99f6060','#fff2d066','#b97c4540'][i%5];
     const s=rnd()<.8?1:1.7;c.fillRect(rnd()*n,rnd()*n,s,s);
   }
   for(let i=0;i<74;i++){
     const x=rnd()*n,y=rnd()*n,r=.8+rnd()*rnd()*2.1,g=(rnd()-.5)*.8;
     volta(x,y,4,(X,Y)=>{
       oval(X+.5,Y+.8,r*1.12,r*.8,'#a86f3d66',g);oval(X,Y,r,r*.7,['#ffe3b2','#e5b483','#f8d6a4','#d9b498'][i%4],g);
       if(r>1.5)oval(X-r*.25,Y-r*.25,r*.45,r*.22,'#fff8e4b0',g);
     });
   }
   return barro=cv;
 }
 // `casa` é quantas unidades do desenho atual valem uma casa do mapa.
 function terra(c,casa=1){
   const p=c.createPattern(azulejo(),'repeat');
   if(typeof DOMMatrix!=='undefined')p?.setTransform?.(new DOMMatrix().scale(casa/PX));
   return p;
 }
 // Nuvens de tom: dois pontinhos por casa, esticados macios. Dão vida ao
 // gramado e à terra pelo preço de uma única cópia. `cor(n,m,i,j,d,k)` escreve.
 function nuvens(W,H,semente,cor){
   const cv=document.createElement('canvas'),w=cv.width=W*2,h=cv.height=H*2,c=cv.getContext('2d');
   const im=c.createImageData(w,h),d=im.data,sorte=sorteio(semente*7919+5),acaso=new Float32Array(4096);
   for(let i=0;i<4096;i++)acaso[i]=sorte();
   const ruido=(x,y)=>{
     const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,u=a*a*(3-2*a),v=b*b*(3-2*b),k=j*61+i;
     return (acaso[k&4095]*(1-u)+acaso[k+1&4095]*u)*(1-v)+(acaso[k+61&4095]*(1-u)+acaso[k+62&4095]*u)*v;
   };
   for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++,k+=4)cor(ruido(i/13,j/11)*1.24+ruido(i/5+20,j/4)*.76-1,ruido(i/17+30,j/15+20),i,j,d,k);
   c.putImageData(im,0,0);return cv;
 }
 // O gramado inteiro numa cópia só: a cor de base desce do claro ao fundo do
 // vale, com sol amarelado, trevo fresco e um azul leve na sombra.
 function gramado(c,W,H){
   const P=[0,.34,.68,1.01],R=[130,164,151,105],G=[195,216,206,184],B=[83,81,85,76],soma=2*(27*27+H*H);
   c.drawImage(nuvens(W,H,3,(t,m,i,j,d,k)=>{
     const p=limite((i*27+j*H)/soma,0,1),q=p<.34?0:p<.68?1:2,u=(p-P[q])/(P[q+1]-P[q]);
     // Some na moldura, onde o gramado de fora continua sem mancha.
     const z=Math.min(1,Math.min(i,j,W*2-1-i,H*2-1-j)/7)*Math.min(.34,Math.abs(t)*.52);
     const r=R[q]+(R[q+1]-R[q])*u,g=G[q]+(G[q+1]-G[q])*u,b=B[q]+(B[q+1]-B[q])*u,sol=t>0,frio=m>.5;
     d[k]=r+((sol?232:frio?72:78)-r)*z;d[k+1]=g+((sol?246:frio?164:176)-g)*z;d[k+2]=b+((sol?122:frio?78:116)-b)*z;d[k+3]=255;
   }),0,0,W,H);
 }
 // Canteirinhos soltos de margaridas. Vão antes de tudo: o que cair no
 // caminho de uma rua ou do lago fica debaixo dela.
 function floradas(c,W,H,flor){
   const rnd=sorteio(60411),oval=tinta(c),cores=['#fffdf0','#ffd9e4','#fff0a8','#e3d2ff','#ffc3b4'],flores=[];
   for(let i=0;i<70;i++){
     const x=2+rnd()*(W-4),y=2+rnd()*(H-4),n=4+Math.floor(rnd()*5),r=.4+rnd()*.7;
     for(let k=0;k<n;k++){
       const a=rnd()*tau,q=Math.sqrt(rnd())*r,u=x+q*Math.cos(a),v=y+q*.55*Math.sin(a);
       oval(u+.05,v+.07,.1,.045,'#4f9a3e80');flores.push([u,v,.05+rnd()*.026,k%4===3?'#fffdf0':cores[i%5]]);
     }
   }
   for(const f of flores)flor(...f);
 }
 // A pedra para antes da água. Só interessa perto e dentro das ruas.
 function represa({f,nx},seco){
   // Uma consulta por casa basta para saber que não há água por perto.
   const longe=new Map();
   for(let k=0;k<f.length;k++)if(f[k]<.2){
     const i=k%nx,j=(k-i)/nx,casa=(j/Q|0)*999+(i/Q|0);
     let seca=longe.get(casa);
     if(seca===undefined)longe.set(casa,seca=seco((i/Q|0)+.5-MARGEM,(j/Q|0)+.5-MARGEM)>1.4);
     if(seca)continue;
     const v=-seco(i/Q-MARGEM,j/Q-MARGEM);if(v>f[k])f[k]=v;
   }
 }
 // A praia entra na conta só para a rua chegar nela em curva, sem lasca de
 // grama no meio. Uma sondagem rápida acha onde ela está.
 function orla({W,H,f,nx,ny},praia){
   let x0=W,y0=H,x1=0,y1=0;
   for(let y=0;y<=H;y+=2)for(let x=0;x<=W;x+=2)if(praia(x,y)<2.6){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
   for(let j=(y0+MARGEM)*Q;j<=(y1+MARGEM)*Q;j++)for(let i=(x0+MARGEM)*Q,k=j*nx+i;i<=(x1+MARGEM)*Q;i++,k++){
     const v=praia(i/Q-MARGEM,j/Q-MARGEM);if(v<f[k])f[k]=v;
   }
 }
 // A beira da terra treme de leve, sem mudar a largura da rua.
 function treme({f,nx}){
   for(let k=0;k<f.length;k++){
     const v=f[k];if(v>.25||v<-.25)continue;
     const i=k%nx,j=(k-i)/nx;
     f[k]=v+.026*Math.sin(i*.97+Math.sin(j*.59)*2.1)+.022*Math.sin(j*1.16+i*.47);
   }
 }
 // Moldura de fora: fecha o contorno além da borda do mapa.
 function moldura({f,nx,ny}){
   f.fill(LONGE,0,nx);f.fill(LONGE,(ny-1)*nx);
   for(let j=0;j<ny;j++)f[j*nx]=f[j*nx+nx-1]=LONGE;
 }
 // --- Plano: junta as formas e guarda os campos já prontos.
 // `solta` é o campo só da terra e dos passeios; `pedra`, a lista de formas. `seco(x,y)` < 0 onde a pedra deve
 // parar (água). `portas` são chãos de outro desenho que abrem a guia.
 function plano({W,H,solta,pedra=[],passeios=[],portas=[],seco,praia}){
   const chao={...solta,f:solta.f.slice()};
   for(const q of pedra)forma(chao,q);
   if(praia)orla(chao,praia);
   concorda(chao);
   const rua=campo(W,H,pedra);
   if(seco)represa(rua,seco);
   treme(chao);moldura(chao);moldura(rua);
   return {W,H,chao,rua,praia,porta:(x,y)=>portas.some(({r:[a,b,u,v]})=>x>a&&x<u&&y>b&&y<v),passeios};
 }
 // --- Pintura da terra: sombra na grama, barranco, beira e miolo.
 function pintaTerra(c,p,trilhos=[]){
   const {chao,rua,W,H}=p,oval=tinta(c),rnd=sorteio(5519);
   const borda=contornos(chao,0);
   c.save();
   // Do gramado para o meio: capim pisado, barranco, beira e miolo.
   for(const [nivel,k] of [[.15,'#7fb04b'],[.055,MEL.borda]]){trilha(c,borda.map(l=>afasta(l,nivel)));c.fillStyle=k;c.fill()}
   trilha(c,borda.map(l=>afasta(l,-.045)));c.fillStyle=terra(c);c.fill();
   c.restore();
   rodas(c,p,trilhos);
   // Pedriscos: grandes e juntos na beirada, raros no meio.
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){
     if(le(chao,x+.5,y+.5)>.6||le(rua,x+.5,y+.5)<-.8)continue;
     for(let i=0;i<2;i++){
       const u=x+rnd(),v=y+rnd(),z=rnd(),t=rnd(),d=le(chao,u,v);
       if(d>-.1||d<-.5&&i||le(rua,u,v)<.36)continue;
       const r=.032+z*z*.075;
       oval(u+.02,v+.035,r*1.15,r*.8,'#9a6236'+'70');
       oval(u,v,r,r*.72,['#ffe7bb','#e2b98f','#d3b7a2','#f6d5a6','#c9a28a'][Math.floor(t*5)]);
       if(r>.055)oval(u-r*.25,v-r*.24,r*.45,r*.24,'#fffaeab8');
     }
   }
   return borda;
 }
 // Trilho das rodas: duas faixas gastas que somem dentro dos cruzamentos, onde
 // o campo é mais fundo que o de uma rua sozinha. Assim nunca se atropelam.
 function rodas(c,p,trilhos){
   const {chao,rua,W,H}=p,rnd=sorteio(907),bit=.44,dono=new Uint8Array(W*4*H*4);
   c.save();c.lineCap='round';c.lineJoin='round';
   const riscos=[];
   trilhos.forEach(({l,w},n)=>{
     const fundo=-(w/2-bit);
     for(const s of [-1,1]){
       let atual=[],resta=1+rnd()*3,s0=0;
       const fecha=()=>{if(atual.length>3)riscos.push(enxuga(atual,true));atual=[]};
       for(let i=1;i<l.length;i++){
         const [x,y]=l[i-1],[u,v]=l[i],len=Math.hypot(u-x,v-y);if(!len)continue;
         const tx=(u-x)/len,ty=(v-y)/len;
         for(;s0<len;s0+=.2){
           const X=x+tx*s0-ty*s*bit,Y=y+ty*s0+tx*s*bit,d=le(chao,X,Y),k=Math.floor(Y*4)*W*4+Math.floor(X*4);
           const ok=X>0&&Y>0&&X<W&&Y<H&&Math.abs(d-fundo)<.13&&le(rua,X,Y)>.45&&(!dono[k]||dono[k]===n%250+1);
           resta-=.2;
           if(!ok||resta<0){fecha();if(resta<0)resta=1.4+rnd()*4;if(!ok)continue;resta-=.1;if(rnd()<.6)s0+=.25;continue}
           dono[k]=n%250+1;atual.push([X,Y]);
         }
         s0-=len;
       }
       fecha();
     }
   });
   const corre=(lista,dy,k,w)=>{
     c.beginPath();for(const l of lista)l.forEach(([x,y],i)=>i?c.lineTo(x,y+dy):c.moveTo(x,y+dy));
     c.strokeStyle=k;c.lineWidth=w;c.stroke();
   };
   corre(riscos,0,'#c98b4a4c',.28);corre(riscos,.12,'#fff3cf80',.06);
   c.restore();
 }
 // --- Pedra: pista no azulejo pedido, guia contínua e soleira nas bocas de terra.
 function curva(c,g,k,w,dx=0,dy=0){
   c.beginPath();for(const l of g)l.forEach(([x,y],i)=>i?c.lineTo(x+dx,y+dy):c.moveTo(x+dx,y+dy));
   c.strokeStyle=k;c.lineWidth=w;c.stroke();
 }
 // Corta o contorno em trechos do mesmo tipo de vizinho.
 function vizinhos(p,laco,agua){
   const pts=passos(laco,.1),n=pts.length;if(n<4)return [];
   const tipo=pts.map(([x,y,tx,ty])=>{
     const u=x-ty*.36,v=y+tx*.36,w=x-ty*.7,z=y+tx*.7;
     if(agua&&agua(u,v)<.2)return 'nada';
     if(p.praia&&p.praia(u,v)<0)return 'guia';
     return le(p.chao,u,v)<.02||p.porta(w,z)?'soleira':'guia';
   });
   // Fiapos de um ou dois passos são ruído do canto, não uma boca de rua.
   for(let i=0;i<n;i++){
     const a=tipo[(i+n-1)%n];if(tipo[i]===a)continue;
     let k=1;while(k<5&&tipo[(i+k)%n]===tipo[i])k++;
     if(k<5&&tipo[(i+k)%n]===a)for(let j=0;j<k;j++)tipo[(i+j)%n]=a;
   }
   let ini=tipo.findIndex((t,i)=>t!==tipo[(i+n-1)%n]);const out=[];
   if(ini<0)return [{tipo:tipo[0],pts:[...pts,pts[0]]}];
   for(let i=0;i<n;){
     const t=tipo[(ini+i)%n],lista=[];
     while(i<n&&tipo[(ini+i)%n]===t)lista.push(pts[(ini+i++)%n]);
     lista.push(pts[(ini+i)%n]);out.push({tipo:t,pts:lista});
   }
   return out;
 }
 const pecas=(pts,alvo)=>{
   const m=pts.length-1,n=Math.max(1,Math.round(m*.1/alvo)),out=[];
   for(let i=0;i<n;i++)out.push(pts.slice(Math.round(i*m/n),Math.round((i+1)*m/n)+1));
   return out;
 };
 function pintaPedra(c,p,{piso,agua,tons=['#ffe5bf','#ffefcf','#f7d6ae','#ffe2be']}={}){
   const {rua}=p,rnd=sorteio(421),oval=tinta(c),leito=contornos(rua,0),meio=leito.map(l=>afasta(l,.1));
   if(!leito.length)return {leito,meio};
   c.save();c.lineCap='butt';c.lineJoin='round';
   trilha(c,leito);c.fillStyle=piso;c.fill();
   const trechos=meio.flatMap(l=>vizinhos(p,l,agua)),guias=trechos.filter(t=>t.tipo==='guia').map(t=>t.pts);
   const bocas=trechos.filter(t=>t.tipo==='soleira').map(t=>t.pts);
   // Sarjeta e sombra da guia. A linha recuada fica toda dentro da pista, sem
   // precisar de recorte; a guia vem depois e cobre a emenda.
   const recuo=(l,k)=>l.map(g=>g.map(([x,y,tx,ty])=>[x+ty*k,y-tx*k]));
   curva(c,recuo(guias,.24),'#a9704138',.3);curva(c,recuo(guias,.17),'#8a55404d',.24,.05,.1);
   curva(c,recuo(bocas,.34),'#fff1cf59',.26);
   // Uma guia só, sem quina: a pedra é clara em cima e mostra a face embaixo.
   curva(c,guias,'#5e7a3a66',.5,.03,.1);curva(c,guias,'#a97a5c',.44,.01,.055);
   const lotes=new Map(tons.map(t=>[t,[]])),juntas=[],ralos=[];let antes='';
   for(const g of guias)for(const [i,q] of pecas(g,.86).entries()){
     if(q.length<2)continue;
     let tom=tons[Math.floor(rnd()*tons.length)];if(tom===antes)tom=tons[(tons.indexOf(tom)+1)%tons.length];antes=tom;
     lotes.get(tom).push(q);juntas.push(q[0]);
     const m=q[q.length>>1],a=q[0],b=q[q.length-1];
     if(i%11===5&&Math.abs(a[2]-b[2])+Math.abs(a[3]-b[3])<.02)ralos.push(m);
   }
   for(const [tom,l] of lotes)curva(c,l,tom,.42);
   curva(c,guias,'#fffdf0b0',.05,-.03,-.15);
   c.beginPath();for(const [x,y,tx,ty] of juntas){c.moveTo(x-ty*.2,y+tx*.2);c.lineTo(x+ty*.2,y-tx*.2)}
   c.strokeStyle='#b98a688c';c.lineWidth=.035;c.stroke();
   for(const [x,y,tx,ty] of ralos){
     c.save();c.translate(x+ty*.32,y-tx*.32);c.rotate(Math.atan2(ty,tx));
     c.fillStyle='#6f5a5c';c.beginPath();c.roundRect(-.2,-.08,.4,.16,.05);c.fill();
     c.fillStyle='#3f3743';for(let i=0;i<4;i++)c.fillRect(-.155+i*.09,-.06,.045,.12);
     c.restore();
   }
   soleira(c,bocas,rnd);
   // Uma pedra redonda arremata cada ponta de guia.
   for(const g of [...guias].filter(g=>g.length>3))for(const [x,y] of [g[0],g[g.length-1]]){
     if(agua&&agua(x,y)<.1||Math.hypot(g[0][0]-g[g.length-1][0],g[0][1]-g[g.length-1][1])<.15)continue;
     oval(x+.05,y+.09,.27,.24,'#7c4c3a55');oval(x,y+.045,.25,.22,'#a97a5c');oval(x,y-.01,.25,.215,'#fff0d2');oval(x-.05,y-.06,.13,.09,'#fffdf2');
   }
   c.restore();return {leito,meio,bocas,guias};
 }
 // Soleira: fiada de pedras atravessada, um degrau baixinho sobre a terra.
 function soleira(c,bocas,rnd=sorteio(33),larga=.44,passo=.4){
   const tons=['#f7dcb8','#eac59c','#fbe8cb','#e4b992','#f1cdb0'],lotes=tons.map(()=>[]),juntas=[],oval=tinta(c);
   c.save();c.lineCap='butt';c.lineJoin='round';
   curva(c,bocas,'#8a553659',larga+.2,.03,.13);curva(c,bocas,'#a5724f',larga+.06,.01,.06);
   let k=0;
   for(const b of bocas)for(const q of pecas(b,passo)){if(q.length<2)continue;k=(k+1+Math.floor(rnd()*3))%5;lotes[k].push(q);juntas.push(q[0]);
     // Pedrinhas que se soltaram da fiada e ficaram na terra encostada.
     if(rnd()<.55){const [x,y,tx,ty]=q[q.length>>1],o=.36+rnd()*.32,r=.045+rnd()*.05,u=x-ty*o,v=y+tx*o;oval(u+.02,v+.04,r*1.15,r*.8,'#9a623670');oval(u,v,r,r*.72,tons[(k+2)%5])}
   }
   lotes.forEach((l,i)=>curva(c,l,tons[i],larga-.03));
   curva(c,bocas,'#fffaea9c',.05,-.03,-larga*.33);
   c.beginPath();for(const [x,y,tx,ty] of juntas){c.moveTo(x-ty*larga*.5,y+tx*larga*.5);c.lineTo(x+ty*larga*.5,y-tx*larga*.5)}
   c.strokeStyle='#a5724fc0';c.lineWidth=.055;c.stroke();
   c.restore();
 }
 // A areia sopra por cima da terra: some a linha dura entre rua e praia.
 function areia(c,p,praia,tom='255,226,164'){
   const {chao,rua,W,H}=p,rnd=sorteio(811),oval=tinta(c);
   const cv=document.createElement('canvas');cv.width=cv.height=48;
   const g=cv.getContext('2d'),a=g.createRadialGradient(24,24,0,24,24,24);
   a.addColorStop(0,`rgba(${tom},.9)`);a.addColorStop(.5,`rgba(${tom},.5)`);a.addColorStop(1,`rgba(${tom},0)`);
   g.fillStyle=a;g.fillRect(0,0,48,48);
   for(let y=.15;y<H;y+=.3)for(let x=.15;x<W;x+=.3){
     if(le(chao,x,y)>-.12)continue;
     const d=praia(x,y);if(d<-.3||d>.62||le(rua,x,y)<.3||p.agua&&p.agua(x,y)<.6)continue;
     const u=x+(rnd()-.5)*.3,v=y+(rnd()-.5)*.3,r=.34+rnd()*.3;
     c.globalAlpha=limite(.95-d*1.5,.1,.9);c.drawImage(cv,u-r,v-r*.7,2*r,1.4*r);c.globalAlpha=1;
     if(rnd()<.3)oval(u,v,.05+rnd()*.05,.04,rnd()<.5?'#fff5d0':'#dba468');
   }
 }
 // --- Passeio oval: calçadinha clara, três fiadas em leque entre duas guias.
 // rx e ry medem a linha do meio; w é a largura constante de fora a fora.
 function oval(o,d,a){
   const co=Math.cos(a),si=Math.sin(a),n=Math.hypot(co/o.rx,si/o.ry)||1;
   return [o.x+o.rx*co+d*co/o.rx/n,o.y+o.ry*si+d*si/o.ry/n];
 }
 function passeio(c,o,p){
   const {w}=o,rnd=sorteio(2917),pinga=tinta(c),h=w/2;
   // Ângulos em passos iguais de caminho, para as pedras terem o mesmo tamanho.
   const arco=[0],M=720;let [x0,y0]=oval(o,0,0);
   for(let i=1;i<=M;i++){const [x,y]=oval(o,0,i*tau/M);arco.push(arco[i-1]+Math.hypot(x-x0,y-y0));x0=x;y0=y}
   const L=arco[M],angulo=s=>{s=((s%L)+L)%L;let a=0,b=M;while(b-a>1){const m=(a+b)>>1;if(arco[m]<=s)a=m;else b=m}return (a+(s-arco[a])/(arco[b]-arco[a]))*tau/M};
   const setor=(a,b,d0,d1)=>{const m=(a+b)/2;c.moveTo(...oval(o,d1,a));c.quadraticCurveTo(...dobra(d1,a,m,b),...oval(o,d1,b));c.lineTo(...oval(o,d0,b));c.quadraticCurveTo(...dobra(d0,a,m,b),...oval(o,d0,a));c.closePath()};
   const dobra=(d,a,m,b)=>{const p=oval(o,d,a),q=oval(o,d,m),r=oval(o,d,b);return [2*q[0]-(p[0]+r[0])/2,2*q[1]-(p[1]+r[1])/2]};
   // Pedaços secos da linha a uma distância d do meio.
   function arcos(d){
     const out=[];let l=[];
     for(let i=0;i<=240;i++){const a=i*tau/240;if(molhado(a)){if(l.length>1)out.push(l);l=[]}else l.push(oval(o,d,a))}
     if(l.length>1)out.push(l);return out;
   }
   function pontilhao(){
     const vigas=[[],[]],pes=[];
     for(let i=0;i<N;i++){
       const antes=mole[(i+N-1)%N],depois=mole[(i+1)%N];
       if(!mole[i]&&!antes&&!depois)continue;
       const a=angulo(i*L/N+.012);let b=angulo((i+1)*L/N-.012);if(b<a)b+=tau;
       c.beginPath();setor(a,b,-h-.02,h+.02);c.save();c.translate(.02,.09);c.fillStyle='#5b3b3070';c.fill();c.restore();
       c.fillStyle=i%2?'#d99456':'#e4a662';c.fill();
       c.beginPath();c.moveTo(...oval(o,-h+.12,a+.2*(b-a)));c.lineTo(...oval(o,h-.12,a+.2*(b-a)));c.strokeStyle='#ffe0a0c0';c.lineWidth=.045;c.stroke();
       for(const d of [-h+.2,h-.2])pinga(...oval(o,d,(a+b)/2),.045,.042,'#854632');
       for(const [k,d] of [-h,h].entries())vigas[k].push([oval(o,d,a),oval(o,d,b)]);
       if(!mole[i])for(const d of [-h,h])pes.push(oval(o,d,(a+b)/2));
     }
     for(const v of vigas){curva(c,v,'#8b4f33',.17,.01,.04);curva(c,v,'#c98350',.12)}
     for(const [x,y] of pes){pinga(x+.03,y+.06,.2,.19,'#5b3b3080');pinga(x,y,.18,.17,'#764530');pinga(x,y-.07,.145,.125,'#ffd08c')}
   }
   c.save();c.lineJoin='round';c.lineCap='butt';
   // Berço de areia, com sombra curta na grama.
   // Onde um rio passa por baixo, a calçadinha vira pontilhão de tábuas.
   const agua=p&&p.agua,N=Math.round(L/.31),mole=[];
   for(let i=0;i<N;i++){const a=i*L/N,seca=q=>!agua||agua(...oval(o,q*h*.9,angulo(a)))>=.1;mole.push(!seca(0)||!seca(1)||!seca(-1))}
   const molhado=a=>{const i=Math.floor(a/tau*M+.5)%M;return mole[Math.floor(arco[i]/L*N)%N]};
   const chao=arcos(0);
   curva(c,chao,'#6b5a3a3d',w+.3,.04,.12);curva(c,chao,'#c08f5c',w+.1,.01,.07);curva(c,chao,'#e9c48e',w);
   const guia=.3,util=w-2*guia-.1,fiadas=Math.max(1,Math.round(util/.46)),alto=util/fiadas;
   const tons=['#fdeccb','#f8dfba','#fff4dc','#f4d6b2','#fbe3d0','#f9e6c0'],lotes=tons.map(()=>[]),luzes=[];
   for(let f=0;f<fiadas;f++){
     const d0=-h+guia+.05+f*alto,n=Math.round(L/(.72+.1*(f%2))),q=L/n;let k=0;
     for(let i=0;i<n;i++){
       k=(k+1+Math.floor(rnd()*4))%6;
       const s=(i+f*.5)*q+(rnd()-.5)*.08,a=angulo(s+.025);let b=angulo(s+q-.025);if(b<a)b+=tau;
       if(molhado(a+(b-a)/2))continue;
       lotes[k].push([a,b,d0+.025,d0+alto-.03]);if(rnd()<.6)luzes.push([a,b,d0]);
     }
   }
   c.beginPath();for(const l of lotes)for(const [a,b,d,e] of l)setor(a,b,d,e);
   c.save();c.translate(.015,.035);c.fillStyle='#c4925f';c.fill();c.restore();
   lotes.forEach((l,i)=>{c.beginPath();for(const [a,b,d,e] of l)setor(a,b,d,e);c.fillStyle=tons[i];c.fill()});
   // Areia clara que o vento deixou por cima das juntas.
   for(let i=0;i<L*1.6;i++){
     const a=rnd()*tau,[x,y]=oval(o,(rnd()-.5)*(w-.7),a);
     if(molhado(a))continue;
     if(i%4)pinga(x,y,.025+rnd()*.03,.022,i%3?'#fffaf0b0':'#cf9f6c80');else pinga(x,y,.3+rnd()*.35,.14+rnd()*.12,'#ffe9bb38',a);
   }
   // Guias de pedra roliça nas duas beiras. A de fora abaixa nas chegadas.
   for(const lado of [-1,1]){
     const d=lado*(h-guia/2),n=Math.round(L/.62),l=[[],[],[]],bocas=[];
     curva(c,arcos(d),'#a87a56',guia+.02,.012,.055);
     for(let i=0;i<n;i++){
       if(molhado(angulo((i+.5)*L/n)))continue;
       const a=angulo(i*L/n+.02);let b=angulo((i+1)*L/n-.02);if(b<a)b+=tau;
       const [u,v]=oval(o,lado*(h+.35),(a+b)/2);
       const boca=lado>0&&p&&le(p.chao,u,v)<-.04;
       (boca?bocas:l[(i*2+(i%5===0))%3]).push([a,b,d-guia/2+.01,d+guia/2-.02]);
     }
     l.forEach((g,i)=>{c.beginPath();for(const s of g)setor(...s);c.fillStyle=['#fff3da','#ffe6c4','#f9d8bb'][i];c.fill()});
     c.beginPath();for(const s of bocas)setor(...s);c.fillStyle='#f1cda3';c.fill();
     c.beginPath();for(const g of l)for(const [a,b] of g){const q=oval(o,d-.06,a+.12*(b-a)),z=oval(o,d-.06,b-.12*(b-a));c.moveTo(q[0]-.02,q[1]-.04);c.lineTo(z[0]-.02,z[1]-.04)}
     c.strokeStyle='#fffef6b8';c.lineWidth=.045;c.lineCap='round';c.stroke();c.lineCap='butt';
   }
   pontilhao();
   c.restore();
 }
 // --- Rotatória de terra: roda de pedrinhas, piso em leque e a estrela no meio.
 function rotatoria(c,x,y,r){
   const pinga=tinta(c),rnd=sorteio(Math.round(x*97+y*61)),R=r*.8;
   c.save();c.translate(x,y);
   pinga(.04,.08,R+.12,R+.11,'#a86f3d4d');pinga(0,0,R+.06,R+.06,'#dba466');
   const roda=(d0,d1,n,tons,folga,giro=0)=>{
     for(let i=0;i<n;i++){
       const a=giro+i*tau/n+folga/d1,b=giro+(i+1)*tau/n-folga/d1;
       for(const [e,k] of [[.03,'#bd8656'],[0,tons[(i*3+(i%4===1?1:0))%tons.length]]]){
         c.beginPath();c.arc(0,e,d1,a,b);c.arc(0,e,d0,b,a,true);c.closePath();c.fillStyle=k;c.fill();
       }
     }
   };
   pinga(0,0,R*.82,R*.82,'#d9a36c');
   roda(R*.58,R*.79,Math.round(R*10),['#fff0cd','#fbdfb4','#ffe8c2','#f6d3a6'],.02);
   pinga(0,0,R*.57,R*.57,'#e4ae78');pinga(0,0,R*.545,R*.545,'#fff3d6');
   // Estrela de cinco pontas gordinhas, com facetas de luz.
   const ponta=(i,k)=>{const a=-Math.PI/2+i*tau/10,d=i%2?R*.235:R*.5;return [Math.cos(a)*d*k,Math.sin(a)*d*k]};
   for(const [k,cor,dy] of [[1.1,'#d08a4e66',.05],[1.06,'#e59a4c',0],[.92,'#ffc85a',0]]){
     c.beginPath();for(let i=0;i<10;i++){const [u,v]=ponta(i,k);i?c.lineTo(u,v+dy):c.moveTo(u,v+dy)}
     c.closePath();c.fillStyle=cor;c.strokeStyle=cor;c.lineWidth=.12;c.lineJoin='round';c.fill();c.stroke();
   }
   for(let i=0;i<10;i+=2){c.beginPath();c.moveTo(0,0);c.lineTo(...ponta(i,.86));c.lineTo(...ponta((i+9)%10,.86));c.closePath();c.fillStyle='#ffe08a';c.fill()}
   pinga(0,0,R*.1,R*.1,'#fff6d6');
   // Pedras roliças, uma a uma, em volta de tudo.
   const n=Math.round(tau*R*.9/.31);
   for(let i=0;i<n;i++){
     const a=i*tau/n,u=Math.cos(a)*R*.92,v=Math.sin(a)*R*.92,s=.125+rnd()*.022;
     pinga(u+.02,v+.05,s*1.1,s,'#9a623680');pinga(u,v,s,s*.88,['#fff1d8','#f4cdb8','#ffe3b8','#e9c7b0'][i%4]);pinga(u-.03,v-.04,s*.45,s*.3,'#fffdf4c0');
   }
   c.restore();
 }
 // Cabeceira: laje larga, fiada de pedras e dois matacões em cada margem.
 function cabeceira(c,[x,y,n,emPe,largo=2],agua){
   const pinga=tinta(c),rnd=sorteio(Math.round(x*31+y*17)+5);
   for(const ponta of [0,1]){
     const s=ponta?1:-1,o=ponta?n:0,ponto=(a,b)=>emPe?[x+b,y+o+s*a]:[x+o+s*a,y+b];
     if(agua&&agua(...ponto(.55,largo/2))<.08)continue;
     for(const [a,larg,q] of [[.62,.34,.42],[.24,.42,.66]]){
       const m=Math.round((largo+.1)/q),passo=(largo+.1)/m;
       for(let i=0;i<m;i++){
         const b0=-.05+i*passo,[u,v]=ponto(a-larg/2,b0+.02),[U,V]=ponto(a+larg/2,b0+passo-.02);
         const l=Math.min(u,U),t=Math.min(v,V),L=Math.abs(U-u),T=Math.abs(V-v);
         c.beginPath();c.roundRect(l+.01,t+.05,L,T,.08);c.fillStyle='#9a6a4c';c.fill();
         c.beginPath();c.roundRect(l,t,L,T,.08);c.fillStyle=['#f8dfbd','#ecc8a2','#fdebcd','#e6bf9c'][Math.floor(rnd()*4)];c.fill();
         c.beginPath();c.roundRect(l+.05,t+.035,L-.1,.045,.02);c.fillStyle='#fffaeab0';c.fill();
       }
     }
     for(const b of [-.2,largo+.2])for(const [a,r] of [[.3,.27],[.68,.17],[-.02,.16]]){
       const [u,v]=ponto(a,b+(b<0?-1:1)*(r-.2)*.6);
       pinga(u+.04,v+.09,r*1.1,r*.92,'#5e4a3a55');pinga(u,v+.03,r,r*.84,'#a68a7c');pinga(u-.01,v-.02,r*.94,r*.76,['#e2cbb4','#d3b9a8','#efdcc3'][Math.floor(rnd()*3)]);pinga(u-r*.25,v-r*.3,r*.42,r*.24,'#fff9ea');
     }
   }
 }
 // Um trecho reto fora do atlas, com a mesma terra e as mesmas beiras.
 function reta(c,x,y0,y1,w,casa){
   c.save();c.lineCap='butt';
   for(const [k,q] of [['#7fb04b',.3],[MEL.borda,.11]]){c.fillStyle=k;c.fillRect((x-w/2-q/2)*casa,y0*casa,(w+q)*casa,(y1-y0)*casa)}
   c.fillStyle=terra(c,casa);c.fillRect((x-w/2+.045)*casa,y0*casa,(w-.09)*casa,(y1-y0)*casa);
   for(const s of [-.44,.44]){c.fillStyle='#c98b4a38';c.fillRect((x+s-.15)*casa,y0*casa,.3*casa,(y1-y0)*casa);c.fillStyle='#fff0c66b';c.fillRect((x+s+.13)*casa,y0*casa,.05*casa,(y1-y0)*casa)}
   c.restore();
 }
 return {afasta,caixa,linha,macia,disco,anel,campo,concorda,contornos,le,passos,plano,terra,azulejo,gramado,floradas,
   pintaTerra,pintaPedra,soleira,areia,passeio,rotatoria,cabeceira,reta,RAIO};
})();
if(typeof module!=='undefined')module.exports=Estradas;
