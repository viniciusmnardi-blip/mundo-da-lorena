/* Um detalhe com a cara de cada bairro. Tudo parado, em malha única por recanto e
   no mesmo cache dos objetos: uma vitrine inteira custa um desenho só. */
const Recantos51=(()=>{
 const {get,put,mesh,shade,tau}=Volume;
 const creme=0xfff4dd,madeira=0xa75029,mel=0xe69957,cedro=0x985339,ouro=0xffbc38,rosa=0xe65783,uva=0x704267,
   azul=0x5895dc,menta=0x57bfae,roxo=0xa174d5,verde=0x5fa53c,folha=0x82bd3e,terra=0x7d4630,palha=0xf1c14a,vermelho=0xe0474f,laranja=0xff8c33;
 const festa=[rosa,ouro,menta,azul,roxo,0xff8c5a];
 const lados=[-1,1];
 // Casas ocupadas a partir da casa dada: [largura para a direita, fundo para trás].
 const pes={tronco:[2,1],carroca:[2,1],barraca:[2,2],gangorra:[2,1],cerquinha:[2,1],floreira:[1,2],varal:[1,2],bicicleta:[1,2],lenha:[1,2],escorregador:[2,1],arco_baloes:[4,1]};
 // O arco só apoia as pontas: o meio é passagem.
 const vaos={arco_baloes:[1,2]};

 // Peças que podem esconder a Lolo: ganham a mesma janelinha das árvores.
 const altos=new Set(['barraca','arco_baloes','mesa_padaria','carrinho_rosquinha','banca_flores','carroca','lenha','estandarte','topiaria']);

 const forma={
   coracao:Array.from({length:26},(_,i)=>{const a=i*tau/26;return [8*Math.sin(a)**3,(13*Math.cos(a)-5*Math.cos(a*2)-2*Math.cos(3*a)-Math.cos(4*a))*.52]}),
   estrela:Array.from({length:10},(_,i)=>{const a=i*tau/10,r=i%2?4.7:10.6;return [r*Math.sin(a),r*Math.cos(a)]})
 };
 const desenhos={
   /* ---------- praça real e alameda ---------- */
   topiaria({box,ball,post,face,group},tipo){
     box(0,0,0,15,13,2,0xe8c9ac,.5);box(0,0,2,12.6,10.6,7,creme,.7);box(0,0,8.4,14.4,12.4,1.5,ouro,.4);
     for(const s of lados)ball(s*3.2,5.4,5.4,1,.5,1,rosa,6,3);ball(0,5.5,5.1,1.5,.6,1.5,ouro,6,3);
     post(0,0,9,1.2,6,cedro,6);
     for(let i=0;i<8;i++)ball(5*Math.cos(i*tau/8),4*Math.sin(i*tau/8),10.4,2,1.8,1.6,i%2?folha:verde,6,3);
     // A figura olha para a câmera, não para a frente do vaso.
     const p=forma[tipo],z=24,k=1.16,estrela=tipo==='estrela';
     group(0,0,0,-.42,()=>{
     // Miolo fofo: três fatias, a do meio mais larga, com folhas claras na frente.
     for(const [y,s,c] of [[-2.2,.9,0x3d8a37],[0,1.06,0x4c9b3b],[2.4,.95,estrela?0x9ad653:0x61ad40]]){
       p.forEach((v,i)=>{const w=p[(i+1)%p.length],q=s*k;
         face([[0,y+1.7,z],[v[0]*q,y+1.2,z+v[1]*q],[w[0]*q,y+1.2,z+w[1]*q]],c);
         face([[v[0]*q,y+1.2,z+v[1]*q],[w[0]*q,y+1.2,z+w[1]*q],[w[0]*q,y-1.2,z+w[1]*q],[v[0]*q,y-1.2,z+v[1]*q]],shade(c,-.08));
       });
     }
     p.forEach(([u,v],i)=>{
       const g=estrela?1.15:1.75;ball(u*k*.93,1.7,z+v*k*.93,g,g,g,shade(estrela?0x3f9239:0x5aa83f,i%3*.07),6,3);
       if(estrela?i%2===0:i%4===2)ball(u*k*.86,3.6,z+v*k*.86,1.15,.8,1.15,tipo==='estrela'?0xffe07a:0xff9db8,6,3);
     });
     if(tipo==='coracao')for(const [u,v] of [[-3,2.2],[3,2.2],[0,-2.4]])ball(u,4,z+v,1.1,.8,1.1,creme,6,3);
     else{ball(0,4.2,z,2,.9,2,0xffe07a,7,3);for(let i=0;i<5;i++){const a=i*tau/5;ball(5*Math.sin(a),4,z+5*Math.cos(a),1,.7,1,creme,6,3)}}
     });
   },
   floreira(m){
     const {box,ball,rod}=m;
     box(0,-8,0,12.5,29,3.4,creme,.8);box(0,-8,2.6,13.4,30,1.2,0xe5b39c,.5);box(0,-8,3.4,10.4,27,.9,terra,.3);
     for(let j=0;j<6;j++)for(const s of lados){
       const x=s*2.7,y=-19+j*4.5,h=8.4+(j*3+s)%2*1.3,c=[rosa,0xfff1f2,0xffc64f][(j+(s>0?1:0))%3];
       rod([x,y,3.6],[x,y,h],.45,0x3f8f46,5);ball(x,y,5,1.9,1.7,1.5,j%2?folha:verde,6,3);
       // Tulipa: copo com três pontinhas.
       ball(x,y,h+1,1.6,1.6,1.9,c,7,4);for(const u of lados)ball(x+u*.85,y,h+2.1,.7,.9,1.2,shade(c,.18),5,3);
     }
     for(const y of [-22.6,6.6])for(const s of lados)ball(s*5.5,y,4.3,1.3,1.3,1.3,ouro,6,3);
   },
   estandarte({post,box,ball,face,rod}){
     post(0,0,0,3.6,1.4,0xdcb79c,10);post(0,0,1.2,2.5,2,creme,10);post(0,0,3,.95,36,cedro,8);
     ball(0,0,40.4,1.7,1.7,1.9,ouro,8,5);rod([-6.6,.6,36.4],[6.6,.6,36.4],.7,ouro,6);
     for(const s of lados)ball(s*6.8,.6,36.4,1,1,1,ouro,6,3);
     // Pano com barra dourada e ponta em V.
     const pano=[[-5.4,36],[5.4,36],[5.4,17.4],[0,21],[-5.4,17.4]],y=1;
     face([[0,y,21],[-5.4,y,17.4],[-5.4,y,36],[5.4,y,36],[5.4,y,17.4]],0xc93f6d,.06);
     face([[-5.4,y+.1,18.9],[-5.4,y+.1,17.4],[0,y+.1,21],[0,y+.1,22.5]],ouro);face([[5.4,y+.1,18.9],[5.4,y+.1,17.4],[0,y+.1,21],[0,y+.1,22.5]],ouro);
     for(const s of lados)face([[s*5.4,y+.1,36],[s*4.7,y+.1,36],[s*4.7,y+.1,18.4],[s*5.4,y+.1,18]],0xe8769a);
     // Coroa de três pontas.
     face([[-3,y+.4,26.6],[3,y+.4,26.6],[3.4,y+.4,31],[1.4,y+.4,29],[0,y+.4,32.2],[-1.4,y+.4,29],[-3.4,y+.4,31]].slice(0,2).concat([[0,y+.4,32.2]]),0xffd76a);
     for(const s of lados)face([[0,y+.4,26.6],[s*3,y+.4,26.6],[s*3.4,y+.4,31.2],[s*.8,y+.4,28]],0xffd76a);
     for(const u of [-3.4,0,3.4])ball(u,y+.6,u?31.4:32.6,.75,.5,.75,creme,6,3);
   },

   /* ---------- uma vitrine por loja ---------- */
   banca_flores({box,rod,ball,cone}){
     for(const s of lados){rod([s*9,5,0],[s*9,-4,15],.9,cedro);box(s*9,-4,0,1.6,1.6,15,cedro,.2)}
     for(const [j,[y,z]] of [[4,3.4],[0,8],[-4,12.6]].entries()){
       box(0,y,z,21,4.4,1.3,mel,.3);
       for(let i=-1;i<=1;i++){
         const x=i*6.4+(j%2?1:-1)*.6,c=festa[(i+1+j*2)%6];
         cone(x,y,z+1.2,1.7,2.3,3,[0xfff1dc,0xe88f73,0x86c9c0][(i+j+3)%3],8);
         ball(x,y,z+5,2.7,2.2,1.9,verde,6,3);
         for(const [u,v] of [[-1.6,.2],[1.5,.6],[0,1.8]])ball(x+u,y+.9,z+6+v,1.35,1.2,1.35,c,6,3);
       }
     }
   },
   mudas({box,rod,ball,cone,post}){
     for(const s of lados)for(const y of [-3.4,3.4])box(s*8.6,y,0,1.7,1.7,9,cedro,.2);
     box(0,0,8.4,21,10,1.6,mel,.4);box(0,0,3,18,8,1,0xc98a56,.3);
     for(let i=-1;i<=1;i++){box(i*6.5,0,10,5.6,7.6,1.8,terra,.3);
       for(const [u,v] of [[-1.4,-2],[1.4,-2],[-1.4,1.8],[1.4,1.8]]){ball(i*6.5+u,v,12.6,1.5,1.4,1.4,i%2?folha:0x4fa04a,6,3);if(i)ball(i*6.5+u,v+.8,13.9,.7,.6,.7,i<0?0xffffff:0xffb1c6,5,3)}}
     // Regador na prateleira de baixo.
     cone(-3,1,4,2.9,2.4,4.6,menta,10);rod([-.6,1,5],[4,1,8.4],.8,menta,6,1.1);rod([-5.6,1,5],[-5.2,1,8],.6,0x3f9d92);
     cone(6,1,4,1.7,2.4,3,0xd98a62,8);cone(6,1,6.4,1.7,2.4,3,0xe39a70,8);
   },
   frutas({box,ball}){
     const caixa=(x,y,z,c,r,fn)=>{
       box(x,y,z,10.4,8.4,5,0xc98548,.3,terra);
       for(const h of [.5,2.8])box(x,y+4.1,z+h,10.9,.8,1.7,0xeab26c,.15);
       for(let i=0;i<4;i++)for(let j=0;j<3;j++)ball(x-3.6+i*2.4,y-2.4+j*2.4,z+5.2+(i+j)%2*.5,r,r,r,shade(c,(i*3+j)%4*.05-.05),7,4);
       fn?.(x,y,z);
     };
     caixa(-6,-1,0,vermelho,1.65);caixa(6,-1,0,laranja,1.65);caixa(0,-2.4,6.4,0xa7cf45,1.65);
     // Uma abóbora no chão, ao alcance da mão.
     for(let i=0;i<7;i++)ball(-1+2*Math.cos(i*tau/7),6.4+1.7*Math.sin(i*tau/7),2.4,1.8,1.8,2.4,i%2?0xf77f1f:0xff9b36,6,4);
     box(-1,6.4,4.4,.9,.9,1.5,0x5f8a37,.1);
   },
   manequim({post,cone,ball,box,rod}){
     post(0,0,0,5,1.2,cedro,12);post(0,0,1,.8,8,ouro,6);
     cone(0,0,6.4,7.4,2.6,9.6,0xff8fb3,12,.72);cone(0,0,6.2,7.7,7.2,1.4,creme,12,.72);
     cone(0,0,16,2.6,3.5,5,0xf0668f,12,.66);post(0,0,15.6,2.8,1.1,ouro,12,.7);
     ball(0,0,21,3.4,2.2,1.3,0xf0668f,8,4);post(0,0,21.6,1.1,2.4,creme,8);ball(0,0,25,1.6,1.6,1.4,creme,7,4);
     // Chapéu e fita.
     post(0,0,25.6,4.7,.7,0xffe3a0,12);cone(0,0,26.2,2.8,2.2,2.4,0xffd676,10);post(0,0,26.2,2.9,.9,rosa,10);
     ball(2,1.8,16.2,1.2,.8,1.1,rosa,6,3);
     box(9,2,0,6,5,3.4,0xc9a2ee,.4);box(9,2,3.2,6.6,5.6,1.1,creme,.3);rod([9,-.6,4.4],[9,4.6,4.4],.4,rosa);
   },
   balanco_cadeira({box,rod,ball}){
     for(const s of lados){
       for(let i=0;i<5;i++){const a=(i-2)*4.2,b=a+4.2,h=v=>.6+v*v*.028;rod([s*5,a,h(a)],[s*5,b,h(b)],.75,cedro)}
       rod([s*5,4,1.2],[s*5,4,10],.75,madeira);rod([s*5,-4,1.2],[s*5,-6.4,20],.8,madeira);
       rod([s*5,-5,11],[s*5,5,11],.85,mel);
     }
     box(0,0,6,10.6,9.4,1.4,mel,.4);box(0,.4,7.2,9.2,8.2,1.7,0x6ac0bd,.8);
     for(let i=-1;i<=1;i++)rod([i*3,-4.4,7],[i*3,-6.2,18.6],.6,mel);
     rod([-5.6,-6.4,19.6],[5.6,-6.4,19.6],1.2,mel);
     box(0,-4,9,8,1.8,6,0xff9fb8,.8);ball(0,-3,12,1.3,.6,1.3,creme,6,3);
   },
   mesa_padaria({post,cone,ball,box,rod}){
     post(0,0,0,3.6,1,cedro,10);post(0,0,.8,.95,29,creme,8);
     post(0,0,8,8.2,1.5,mel,16);cone(0,0,6.6,8.5,8.2,2.2,0xfff6ec,16);post(0,0,8.8,8.1,.8,0xfffaf2,16);
     // Guarda-sol de gomos rosa e creme.
     cone(0,0,25,13,1.2,7,[0xef7295,0xfff3e2],12);ball(0,0,32.6,1.2,1.2,1.4,ouro,6,4);
     for(let i=0;i<12;i++){const a=(i+.5)*tau/12+Math.PI/12-tau/24;ball(12.5*Math.cos(a),12.5*Math.sin(a),24.9,1.7,1.7,1.3,i%2?0xfff3e2:0xef7295,6,3)}
     // Bolo e xícara servidos.
     post(-3.4,2.6,9.6,2.7,.5,0x9fd8d6,10);post(-3.4,2.6,10,2.1,2,0xffd9e2,10);ball(-3.4,2.6,12.6,.8,.8,.8,vermelho,6,3);
     cone(3.6,3,9.6,1,1.5,2,menta,8);post(3.6,3,11.3,1.2,.2,0x8c4a2f,8);
     for(const [x,y] of [[-11,4],[10,7]]){post(x,y,4.6,3.2,1.2,0xf08aa5,10);for(let i=0;i<3;i++){const a=i*tau/3;rod([x+2.4*Math.cos(a),y+2.4*Math.sin(a),0],[x+1.4*Math.cos(a),y+1.4*Math.sin(a),4.8],.55,cedro)}}
   },
   carrinho_rosquinha({box,ball,rod,post}){
     box(0,0,3.4,19,10,8.6,0xffb7cb,.9);box(0,5,5,15,.6,5,creme,.4);box(0,0,11.6,21,12,1.5,creme,.5);
     for(const s of lados){rod([s*6,5,3.4],[s*6,6.4,3.4],3.4,cedro,12);rod([s*6,6.4,3.4],[s*6,6.9,3.4],1.2,ouro,8);post(s*8.6,-4,12,.7,13,mel,6)}
     for(let j=0;j<7;j++)rod([(j-3)*3.1,-6,26.4],[(j-3)*3.1,4.6,23.6],1.65,j%2?creme:0xf0688f,7);
     // Rosquinhas na bancada e a placa redonda em cima.
     const anel=(x,y,z,r,g,c,em)=>{for(let i=0;i<(em?16:12);i++){const a=i*tau/(em?16:12),u=x+r*Math.cos(a),v=r*Math.sin(a);
       if(em){ball(u,y,z+v,g,g*.8,g,mel,7,4);ball(u,y+g*.5,z+v,g*.8,g*.5,g*.8,c,7,4)}
       else{ball(u,y+v,z,g,g,g*.8,mel,6,3);ball(u,y+v,z+.5,g*.95,g*.95,g*.66,c,6,3)}}};
     for(const [i,c] of [0x8f4a35,0xff8eb0,0xfff1cf].entries())anel(-6.4+i*6.4,1.8,13.8,1.5,1,c);
     anel(0,-1,34,5.7,2.3,0xff7fa6,true);
     for(let i=0;i<9;i++){const a=i*tau/9+.2;ball(5.7*Math.cos(a),1.3,34+5.7*Math.sin(a),.5,.4,.8,[creme,ouro,menta][i%3],5,3)}
   },
   cavalete({rod,box,ball,cone}){
     for(const s of lados)rod([s*6.4,3,0],[s*2,-1,25],.8,mel);rod([0,-8,0],[0,-1,23],.8,mel);
     rod([-7,3,7.4],[7,3,7.4],1,cedro);
     box(0,2,8.2,15.4,1.2,13,cedro,.4);box(0,2.7,9.1,13.6,.9,11.2,0xbfe6ef,.2);
     // Um quadrinho da vila: morro, sol e casinha.
     ball(-3,3.3,10,5,.5,2.6,0x8fcb56,8,4);ball(4,3.3,9.9,4.2,.5,2,0x6fb84b,8,4);ball(3.7,3.4,17,1.7,.4,1.7,ouro,8,4);
     box(-2.4,3.7,12,3.6,.5,2.8,0xfff3e0,.1);rod([-4.6,3.9,14.7],[-2.4,3.9,17],.5,vermelho);rod([-.2,3.9,14.7],[-2.4,3.9,17],.5,vermelho);
     for(const [i,c] of [vermelho,ouro,azul].entries()){cone(6.6+i%2*3.8,6-i*2.8,0,1.9,1.9,3,creme,8);cone(6.6+i%2*3.8,6-i*2.8,2.8,1.7,1.7,.5,c,8)}
   },
   lapis({cone,post,box}){
     box(0,0,0,18,7,3,0xf3c68a,.7);
     for(const [i,[c,h]] of [[0xf05f6b,14],[0xffc23f,18],[0x4fa7de,12]].entries()){
       const x=-5.6+i*5.6;
       cone(x,0,2.6,2.5,2.5,h,c,6);cone(x,0,2.6+h,2.5,.75,4,0xffe2b8,6);cone(x,0,5.4+h,.98,.1,1.5,shade(c,-.25),6);
       post(x,0,2.8,2.64,1.4,creme,6);post(x,0,4.3,2.6,1,0xff9db2,6);
     }
   },
   suco({box,cone,post,rod,ball}){
     box(0,0,0,13,11,5,0xc98548,.4);for(const z of [.6,2.9])box(0,5.3,z,13.6,.8,1.6,0xeab26c,.15);
     cone(0,0,5,4.2,5.9,14,0xffa63d,14);cone(0,0,8.4,4.75,5.15,3.4,0xfff0d2,14);post(0,0,18.6,6.3,1.2,creme,14);post(0,0,19.7,5.4,.3,0xffc45f,14);
     rod([-1,0,19],[-4.4,0,29],.85,rosa,7);rod([-4.4,0,29],[-7.6,0,29.8],.85,creme,7);
     // Rodela de laranja na borda.
     rod([5.4,.4,20.6],[5.4,1.8,20.6],4,0xff8a1f,14);rod([5.4,1.7,20.6],[5.4,2.2,20.6],3.3,0xffd58a,14);
     for(let i=0;i<6;i++){const a=i*tau/6;rod([5.4,2.3,20.6],[5.4+2.9*Math.cos(a),2.3,20.6+2.9*Math.sin(a)],.32,0xff9c33,4)}
     ball(-8.6,4,2.2,2.2,2.2,2.2,laranja,8,5);ball(-7.4,7,1.9,1.9,1.9,1.9,0xffa24a,8,5);
   },
   frascos({box,post,cone,ball}){
     box(0,0,0,19,9,5.4,0xb79ae0,.7);box(0,0,5,20.4,10.4,1.4,creme,.5);box(0,0,6.2,12,7,2.6,0xd9c5f3,.5);
     box(0,0,8.8,6.6,4.4,7.4,0xffa9c3,1.3);post(0,0,16,1.2,1.4,ouro,8);ball(0,0,18.4,1.9,1.9,1.9,creme,8,5);ball(0,2.4,12,1.5,.5,1.5,creme,6,3);
     cone(-7,1,6.4,2.7,1.8,5.6,0x7fd0cf,10);post(-7,1,11.8,.9,1.2,ouro,6);cone(-7,1,12.8,1.7,.5,2.2,0x3f9f9f,8);
     ball(7,1,9,2.7,2.5,2.7,0xffcf6e,10,6);post(7,1,11.3,.9,1.2,ouro,6);ball(7,1,13.2,1.2,1.2,1.2,0xef7d8e,7,4);
   },
   barril({post,cone,ball,box,rod}){
     cone(-4.6,-1,0,4.6,5.6,6,madeira,12);cone(-4.6,-1,6,5.6,4.6,6,madeira,12);
     for(const [z,r] of [[1.2,5.05],[5.5,5.75],[10,5.05]])post(-4.6,-1,z,r,1.2,0x6e6676,12);post(-4.6,-1,11.6,3.9,.6,0xe6b173,12);
     for(let i=0;i<5;i++)ball(-4.6+2*Math.cos(i*tau/5),-1+2*Math.sin(i*tau/5),12.6,1.5,1.5,1.4,i%2?0xa7cf45:vermelho,6,4);
     // Saco de grãos aberto.
     ball(6,1,3.2,4.9,4.4,4.2,0xe9cfa0,9,5);cone(6,1,5.6,4,4.6,2.4,0xf6e3bd,10);post(6,1,7.4,3.7,.7,0xb9743f,10);
     ball(6,1,8,3.2,3,1.1,0xd58b46,8,4);rod([6,2.4,8.4],[8.4,3.6,12],.5,mel);
     box(6,5.2,2.4,3.4,.6,2.6,rosa,.3);
   },
   musica({post,rod,ball,box}){
     // Tambor com cordas cruzadas e uma nota dourada.
     post(-3.4,1,0,6.2,8.4,vermelho,16);for(const z of [0,7.4])post(-3.4,1,z,6.6,1.5,ouro,16);post(-3.4,1,8.7,5.9,.5,creme,16);
     for(let i=0;i<8;i++){const a=i*tau/8,b=a+tau/16,c=a+tau/8,q=(t,z)=>[-3.4+6.35*Math.cos(t),1+6.35*Math.sin(t),z];rod(q(a,1.6),q(b,7.4),.32,creme,4);rod(q(b,7.4),q(c,1.6),.32,creme,4)}
     for(const s of lados){rod([-5+s*2,3,9.8],[-1+s*1,-3,10.4],.5,mel);ball(-5+s*2,3,9.8,1,1,1,creme,6,3)}
     box(8.6,-2,0,5,4,1.4,cedro,.3);rod([8.6,-2,1],[8.6,-2,7],.6,cedro);
     for(const x of [6,12]){ball(x-1.2,-2,8.4+(x>6?1.4:0),2.5,1.5,1.9,0x8f66cc,8,4);rod([x+.9,-2,8.6],[x+.9,-2,21.6+(x>6?1.4:0)],.62,0x8f66cc)}
     rod([6.9,-2,21],[12.9,-2,22.6],1.3,0xa37bdc);
   },
   pneus({rod,cone,post,box}){
     for(const [z,x] of [[0,0],[4,.6],[8,-.4]]){post(x-3,-1,z,6,3.7,0x4c4a5c,14);post(x-3,-1,z+3.4,4.4,.5,0x6e6b80,14);post(x-3,-1,z+3.7,2.6,.3,z===8?0x3a3448:0x5a566c,12)}
     box(8,4,0,7,7,1,0xf0733a,.4);cone(8,4,1,2.8,.7,9.4,0xff8a45,10);cone(8,4,3.6,2.25,1.8,2,creme,10);cone(8,4,7.2,1.45,1.1,1.5,creme,10);
   },

   /* ---------- lago ---------- */
   barco({loft,box,rod,ball,group}){
     const contorno=(k,z,p=1)=>Array.from({length:18},(_,i)=>{const a=i*tau/18,s=Math.sin(a),c=Math.cos(a);return [7.6*k*Math.sign(c)*Math.abs(c)**.8,17.5*(k*.12+.88)*p*s,z+(Math.abs(s)**3)*2.2*(z>2?1:0)]});
     loft([contorno(.62,-1,.86),contorno(.93,2.6,.97)],0x3f97a5);loft([contorno(.93,2.6,.97),contorno(1,5,1)],0xf4695f);
     loft([contorno(1,5),contorno(1.04,6),contorno(.86,6,.95),contorno(.78,2.6,.9)],0xfff0d3,0xc98850);
     for(let i=-3;i<=3;i++)rod([i*1.6,-12+Math.abs(i)*1.6,2.8],[i*1.6,12-Math.abs(i)*1.6,2.8],.22,0x9a5a36,4);
     for(const y of [-6.5,5])box(0,y,4.4,12.4,3.4,1.1,0xe9ab69,.3);
     // Dois remos descansando dentro e um laço de corda na proa.
     for(const s of lados){rod([s*3.4,-10,6.2],[s*2.6,9,7.4],.5,mel,5);ball(s*2.4,11.6,7.6,1.5,3,.5,creme,7,3)}
     rod([0,-16.4,7.4],[-5,-14,8.4],.45,0xe8d0a0,5);rod([-5,-14,8.4],[-12,-9,8],.45,0xe8d0a0,5);
     box(2.4,5,5.6,4.6,3.2,2.2,0xffb9c9,.8);
   },
   regia({post,ball,face,cone}){
     for(const [x,y,r,a] of [[-5,0,6,.6],[5.4,-4,5,2.4],[4,5,4.2,4]]){
       const n=16,vao=1.3,pt=(q,k,z)=>[x+r*k*Math.cos(a+q),y+r*k*Math.sin(a+q),z];
       for(let i=0;i<n;i++){const p=vao/2+(tau-vao)*i/n,q=vao/2+(tau-vao)*(i+1)/n;
         face([[x,y,.5],pt(p,1,.5),pt(q,1,.5)],i%2?0x6dbb55:0x7cc75d);face([pt(p,1,.4),pt(q,1,.4),pt(q,1.06,1.5),pt(p,1.06,1.5)],0xa9da6c);}
     }
     for(const [x,y,s,c] of [[-5,0,1,0xffa5c4],[5.2,-4.2,.72,0xfff3f7]]){
       for(const [k,h,m] of [[1,.9,8],[.62,2.1,6]])for(let i=0;i<m;i++){const a=i*tau/m+k;ball(x+2.1*k*s*Math.cos(a),y+2.1*k*s*Math.sin(a),h*s+1,1.35*s,1.35*s,1.5*s,shade(c,k===1?-.03:.2),6,3)}
       ball(x,y,3.6*s,1*s,1*s,1*s,ouro,6,3);
     }
   },
   castelo_areia({cone,box,ball,post,rod,face}){
     const a=0xf0c178,b=0xf9d596;
     ball(0,0,.4,10,7,1.6,a,12,3);box(0,0,1,9,6,5,b,.6);
     for(const [x,y,h] of [[-5,2,7],[5,2,7],[0,-2.6,11]]){cone(x,y,.8,2.7,2.2,h,x?a:b,9);post(x,y,h+.6,2.7,1.2,b,9);cone(x,y,h+1.8,2.3,.2,3.6,x?0xf3c987:a,9)}
     box(0,3.1,1.4,2.4,.6,3,0xb8834c,.8);rod([0,-2.6,15.6],[0,-2.6,20],.3,cedro,4);face([[0,-2.6,20],[0,-2.6,17.4],[3.6,-2.6,18.7]],vermelho);
     cone(10,4,0,1.9,2.6,4,azul,10);post(10,4,3.8,2.8,.7,creme,10);rod([12.6,7,.6],[15.4,8.6,1.4],.6,vermelho);ball(-9,5,.9,1.5,1.1,.9,0xffb7a0,7,3);
   },
   salva_vidas({post,rod,ball,box}){
     post(0,0,0,1.3,22,creme,8);ball(0,0,22.4,1.7,1.7,1.7,vermelho,7,4);box(0,0,0,4,4,1.6,0xdcb79c,.4);
     for(let i=0;i<16;i++){const a=i*tau/16;ball(4.6*Math.cos(a),2.2,13.4+4.6*Math.sin(a),1.75,1.5,1.75,(i>>1)%2?creme:vermelho,7,4)}
     rod([0,1,17.6],[0,2.6,17.6],.6,cedro);
   },
   pato({ball,rod,cone}){
     ball(0,0,2.2,5,3.6,2.9,creme,9,5);ball(-4,0,3.7,2.3,1.9,1.7,creme,7,4);
     for(const s of lados)ball(-.6,s*3,2.9,3.2,1.1,1.9,0xf3dfc4,7,4);
     rod([3,0,3],[4.1,0,7],1.5,creme,8,1.3);ball(4.4,0,8,2.3,2,2.1,creme,8,5);
     rod([6,0,7.6],[8.4,0,7.2],1.2,0xff9b2f,7,.7);for(const s of lados)ball(5.3,s*1.5,8.7,.5,.4,.6,uva,6,3);
     for(let i=0;i<6;i++){const a=i*tau/6;ball(3.5+1.2*Math.cos(a),1.5*Math.sin(a),5,.7,.7,.6,0x62b8c7,5,3)}
   },
   patinho({ball,rod}){
     ball(0,0,1.5,2.8,2.1,1.9,0xffd84f,8,4);ball(-2.3,0,2.5,1.1,1,.9,0xffe27a,6,3);ball(1.9,0,4.1,1.8,1.6,1.7,0xffde5e,8,4);
     rod([3.2,0,3.9],[4.6,0,3.7],.75,0xff8d2a,6,.4);for(const s of lados)ball(2.7,s*1.2,4.6,.38,.3,.45,uva,5,3);
   },

   /* ---------- bosque ---------- */
   cogumelos({cone,ball,rod},cor){
     const c=[0xd98a4f,0xa88be0,0x5fb6bd][cor];
     for(const [x,y,h,r] of [[-1,-2,8.4,6.4],[6.4,2.4,4.6,4],[-6.6,3.6,3.2,3]]){
       cone(x,y,0,r*.42,r*.3,h,0xfff0d9,9);cone(x,y,h-r*.12,r*.96,r*1.02,r*.14,0xf5d9b8,11);
       ball(x,y,h,r,r,r*.78,c,11,6);
       for(let i=0;i<5;i++){const a=i*tau/5+x,q=r*(i%2?.58:.74);ball(x+q*Math.cos(a),y+q*Math.sin(a),h+r*(i%2?.64:.52),r*.17,r*.17,r*.12,0xfff3df,6,3)}
     }
     for(let i=0;i<5;i++)rod([-9+i*4.4,5.4+i%2,0],[-9.6+i*4.6,5.8+i%2,3],.6,folha,4,.1);
   },
   tronco({rod,ball,cone}){
     rod([-15,0,5],[13,0,4.6],5.2,0x8d5a3b,10,4.7);
     rod([13,0,4.6],[13.7,0,4.6],4.5,0xe7b982,12);rod([13.7,0,4.6],[14,0,4.6],3,0xcf9560,12);rod([14,0,4.6],[14.3,0,4.6],1.4,0xeec594,10);
     rod([-4,2,8],[-7,6,12.6],1.5,0x8d5a3b,7,1);
     for(const [x,y,r] of [[-10,0,3.6],[-6,1.4,2.9],[-2,-.6,3.7],[7,.4,2.8]])ball(x,y,9,r,r*.86,1.5,shade(0x71ae42,x%4*.03),8,3);
     for(const [x,h,r] of [[3,5,2.5],[6.6,3.6,1.8]]){cone(x,3.6,6.6,.8,.7,h*.6,0xfff0d9,7);ball(x,3.6,6.6+h*.6,r,r,r*.7,0xd98a4f,8,4)}
     for(let i=0;i<7;i++)rod([-14+i*4.4,5.4,0],[-14.6+i*4.5,6.2,3.2+i%2],.7,i%2?folha:verde,4,.1);
   },
   fogueira({ball,rod}){
     for(let i=0;i<9;i++){const a=i*tau/9;ball(8*Math.cos(a),7.2*Math.sin(a),1.5,2.6,2.3,2.2,[0xb3a9b2,0x9a95a8,0xc4b5ae][i%3],7,4)}
     ball(0,0,.3,5.8,5.2,.8,0x5d4a50,10,3);
     for(let i=0;i<5;i++){const a=i*tau/5+.3;rod([5.4*Math.cos(a),5*Math.sin(a),1],[-.8*Math.cos(a),-.7*Math.sin(a),8.6],1.15,i%2?0x9b6340:0xb0744a,7,.85)}
   },
   tora({rod,ball}){
     rod([-10,0,4],[10,0,4],4,0x9b6340,10);
     for(const s of lados){rod([s*10,0,4],[s*10.5,0,4],3.5,0xeec08a,11);rod([s*10.5,0,4],[s*10.8,0,4],1.7,0xd09a63,9)}
     ball(-4,-.4,7.6,3.4,2.2,.9,0x79b549,7,3);ball(5.4,.6,7.7,2,1.7,.8,0x8cc453,7,3);
   },
   barraca({face,rod,ball,box}){
     // Barraquinha de acampar: duas águas e a porta aberta.
     const w=13,h=22,a=11,b=-15,c=0xffb84a,d=0xf39a3c;
     for(const s of lados){
       face([[s*w,a,0],[0,a,h],[0,b,h],[s*w,b,0]],s>0?c:d);
       face([[s*w*.52,a+.1,h*.48],[0,a+.1,h],[0,b,h],[s*w*.52,b,h*.48]],s>0?0xffc968:0xf7ab4f,.03);
       face([[s*w,a,0],[0,a,h],[s*3,a,0]],creme);
       rod([s*3.4,a+.4,0],[0,a+.4,h],.5,0xd77d46,5);rod([s*w,a,0],[s*(w+3.6),a+3,0],.35,0xf6e6c4,4);
       rod([s*w,a,0],[0,a,h],.75,cedro,6);
     }
     face([[-3.2,a-.6,0],[3.2,a-.6,0],[0,a-.6,h-3]],0x77503f);
     face([[-w,b,0],[w,b,0],[0,b,h]],d);rod([0,a+1,h],[0,b-1,h],.85,cedro);
     rod([0,a,h],[0,a,h+5],.4,cedro,5);face([[0,a,h+5],[0,a,h+1.8],[4.4,a,h+3.4]],menta);
     box(0,a+3,0,8,4,1,0xef7d95,.4);
   },
   casa_passaro({post,box,face,rod,ball,group}){
     post(0,0,0,1.25,20,cedro,7);box(0,0,19,9,7,8,0x6bb7bd,.4);
     for(const s of lados)group(0,0,30.6,0,()=>box(s*3.4,0,-1,8.4,9.6,1.6,0xe06a6f,.4),1,0,-s*.72);
     face([[-4.4,3.6,26.8],[4.4,3.6,26.8],[0,3.6,31]],0x6bb7bd);
     rod([0,3.4,23.8],[0,3.9,23.8],1.75,0x5a3b48,10);rod([0,3.4,21],[0,6.2,21],.4,mel,5);
     // Um passarinho espia do telhado.
     ball(2.2,1,33,1.9,1.5,1.6,ouro,7,4);ball(3.3,1.5,34.4,1.2,1.1,1.1,ouro,7,4);rod([4.2,2,34.3],[5.2,2.4,34.1],.4,laranja,5,.1);ball(3.8,2.5,34.8,.3,.3,.35,uva,5,3);
     for(let i=0;i<5;i++)ball(3*Math.cos(i*tau/5),2.4*Math.sin(i*tau/5),1.2,1.6,1.5,1.4,i%2?folha:verde,6,3);
   },

   /* ---------- festa e parquinho ---------- */
   poste_festa({post,ball,cone}){
     post(0,0,0,3.6,2.4,0xf6d6a8,10);post(0,0,2,1,31,creme,8);
     for(let i=0;i<5;i++)cone(0,0,4+i*6,1.16,1.16,2.6,i%2?ouro:rosa,8);
     ball(0,0,33.6,2,2,2,ouro,8,5);
   },
   arco_baloes({ball,post,rod}){
     // Vão livre de duas casas: a Lolo passa por baixo.
     for(const s of lados)post(s*24,0,0,4,2,0xf6d6a8,10);
     for(let i=0;i<=22;i++){const a=Math.PI*i/22,x=24*Math.cos(a),z=6+32*Math.sin(a)**.86;
       for(const [k,r] of [[1,3.6],[-1,3.1]])ball(x+k*1.4*Math.cos(a+.6),k*1.9,z+k*1.3,r,r,r*1.12,festa[(i+(k>0?0:3))%6],8,5);}
     ball(-1.2,3.6,39.6,1.1,.8,1.1,0xffffff,6,3);
   },
   mesa_festa({box,post,ball,cone}){
     box(0,0,0,21,11,9,0xffc2d3,.6);box(0,0,8.4,23,13,1.4,creme,.5);
     for(let i=0;i<6;i++)ball(-9.4+i*3.75,6,7.4,1.9,.7,1.7,i%2?creme:0xf58fae,6,3);
     post(0,0,9.8,5,.8,0x9fd8d6,14);post(0,0,10.6,4.4,3.4,0xfff1e3,14);post(0,0,13.4,4.6,.9,rosa,14);post(0,0,14.2,2.9,3,0xffd9e2,12);post(0,0,16.6,3.1,.8,creme,12);
     for(let i=0;i<3;i++){post(-1.4+i*1.4,.4,17.3,.32,2.4,[menta,ouro,azul][i],5);ball(-1.4+i*1.4,.4,20.3,.45,.45,.8,0xffd55e,5,3)}
     for(const s of lados){cone(s*8,2,9.8,1.1,1.6,2.8,s>0?laranja:0x8bd0a0,8);cone(s*7.4,-3,9.8,1.7,2,1.8,s>0?azul:roxo,8);ball(s*7.4,-3,12,1.9,1.9,1.6,0xffd9e2,7,4);ball(s*7.4,-3,13.7,.6,.6,.6,vermelho,5,3)}
   },
   escorregador({box,rod,ball,loft}){
     for(const s of lados){for(const y of [-9,-4])rod([s*5,y,0],[s*5,y,s?25:18],.9,0xf2a33a);rod([s*5,-9,24.6],[s*5,-4,24.6],.9,0xf2a33a);}
     box(0,-6.5,15,11.6,7,1.5,menta,.4);
     for(let i=1;i<5;i++)rod([-5,-9,i*3.3],[5,-9,i*3.3],.7,creme);
     // Rampa com borda, chegando rente ao chão.
     const passo=[[-3.4,16.4],[1,13],[5.4,8],[9.4,3.6],[13,1.6],[16,1.5]];
     for(let i=1;i<passo.length;i++){
       const [a,b]=passo[i-1],[u,v]=passo[i];
       loft([[[-4,a,b-1],[4,a,b-1],[4,a,b],[-4,a,b]],[[-4,u,v-1],[4,u,v-1],[4,u,v],[-4,u,v]]],0xf4697f);
       for(const s of lados)rod([s*4.4,a,b+1.6],[s*4.4,u,v+1.6],1,0xffd0da,6);
     }
     for(const s of lados)ball(s*5,-4,25.4,1.5,1.5,1.5,ouro,7,4);
   },
   gangorra({box,rod,ball,cone}){
     for(const s of lados)rod([0,s*4,0],[0,0,8],1.3,0xf2a33a);
     rod([-19,0,12.6],[19,0,3.6],1.7,menta,8);
     for(const s of lados){const z=8.4-s*4;box(s*16,0,z,6,5.4,1.4,rosa,.5);rod([s*11.6,0,z],[s*11.6,0,z+6.4],.6,ouro);rod([s*11.6,-2.6,z+6.4],[s*11.6,2.6,z+6.4],.7,ouro)}
     ball(0,0,8.4,2,2.4,2,ouro,8,5);
   },

   /* ---------- vale ---------- */
   carroca({box,rod,ball,cone}){
     box(0,0,6,29,13,1.6,cedro,.3);
     for(const s of lados){box(0,s*6.4,7,29,1,3,mel,.3);box(0,s*6.6,10.4,30,1.2,1.4,0xf0b46f,.3);for(const x of [-14,0,14])box(x,s*6.8,5.6,1.6,1.2,7,cedro,.2)}
     // Feno fofo com um forcado.
     for(const [x,y,r,z] of [[-8,0,7,12],[1,0,8.4,13.4],[9,0,6,11.6]])ball(x,y,z,r,6.2,r*.66,shade(palha,x*.007),9,5);
     for(let i=0;i<22;i++){const x=-13+i*1.24,y=(i*7%11)-5;rod([x,y,13+i%4],[x+(i%3-1)*3,y+(i%2?2:-2),15.4+i%5],.4,i%2?0xffe08a:0xd99c2f,4,.2)}
     rod([8,3,12],[13,6,27],.6,madeira);for(const d of [-1.6,0,1.6])rod([13+d,6,27],[14.6+d,7,32],.32,0x8b8794,4);
     for(const x of [-9,9]){for(let i=0;i<12;i++){const a=i*tau/12,b=a+tau/12;rod([x+5.2*Math.cos(a),8.4,5.4+5.2*Math.sin(a)],[x+5.2*Math.cos(b),8.4,5.4+5.2*Math.sin(b)],.95,0x7d4630,5)}
       for(let i=0;i<3;i++){const a=i*tau/6;rod([x-5*Math.cos(a),8.4,5.4-5*Math.sin(a)],[x+5*Math.cos(a),8.4,5.4+5*Math.sin(a)],.5,mel,4)}ball(x,8.8,5.4,1.4,1,1.4,ouro,7,4)}
     for(const s of lados)rod([-14.6,s*4,7],[-24,s*3,2.4],.8,cedro);
   },
   espantalho({rod,ball,box,post,cone,group}){
     rod([0,-1,0],[0,-1,26],1,cedro);rod([-12,0,18.4],[12,0,18.4],.95,cedro);
     box(0,0,9,8.6,5,11,0x4f93c9,1);box(-1.8,2.7,11,2.8,.5,2.8,ouro,.2);box(2.4,2.6,15,2.6,.5,2.6,0xff8f6a,.2);
     for(const s of lados){rod([s*3.6,0,18.4],[s*9.4,0,18.2],2.4,0xf2796b,7,2.1);
       for(let i=0;i<4;i++)rod([s*9.4,0,18.2],[s*(12.4+i%2),-1.4+i,16.4+i*1.2],.45,palha,4,.2);
       for(let i=0;i<4;i++)rod([s*2.2,0,9.4],[s*(1+i),-1+i%3,5.4],.55,palha,4,.2)}
     ball(0,.4,24.4,4.7,4.2,4.6,0xf6d79a,10,6);for(const s of lados){ball(s*1.8,4.2,25,.6,.4,.75,uva,6,3);ball(s*3,3.5,23.4,.9,.5,.6,0xff9c8f,6,3)}
     rod([-1.4,4.4,22.7],[0,4.8,22.1],.28,uva,4);rod([0,4.8,22.1],[1.4,4.4,22.7],.28,uva,4);cone(0,4.4,23.6,.1,.75,.9,laranja,5);
     for(let i=0;i<7;i++){const a=i*tau/7;rod([3.8*Math.cos(a),3.4*Math.sin(a),27],[5.4*Math.cos(a),4.8*Math.sin(a),24],.5,palha,4,.2)}
     post(0,0,27,7.4,.9,0xd99b3e,14);cone(0,0,27.7,4.4,2.6,4.8,0xe9b252,12);post(0,0,27.8,4.6,1.3,rosa,12);ball(3.6,3.4,29.4,1.3,1,1.3,0xfff1c8,6,3);
     rod([-3.4,2,19.6],[3.4,2,19.6],1.5,0xffc23f,7);
   },
   cerquinha({box,rod,ball}){
     for(const x of [-14.6,0,14.6]){box(x,0,0,2.4,2.4,11,0xb97845,.4);box(x,0,10.6,3,3,1.1,0xe5b076,.3)}
     for(const z of [4,8.2])rod([-15.4,0,z],[15.4,0,z+.3],.95,0xd29657,6);
     // Trepadeira florida só num canto, para a cerca não virar muro.
     for(const [x,z] of [[-12,3],[-9,5.4],[-6,3.4],[-10.6,8.8],[8.4,2.6],[11,4.6]])ball(x,1.7,z,2.6,1.6,2,x%2?verde:folha,7,4);
     for(const [x,z,c] of [[-11.4,5,0xffffff],[-8,6.4,0xff9db8],[-6,4.6,0xffffff],[-10,9.8,0xffd35c],[9.4,4.2,0xff9db8],[11.4,5.6,0xffffff]])ball(x,3.1,z,1.05,.7,1.05,c,6,3);
   },
   buque({rod,ball},tipo){
     // Touceira solta, sem vaso: cor de cada estrada.
     const [flores,alto]=[[[0xffffff,0xfff6cf],7],[[0xff7f9f,0xffc64f,0xffe9ee],8.4],[[0x87aef0,0xb3c8ff,0xc3a4f0],6],[[0xb48ce8,0xd0b3f6],8.4]][tipo];
     for(let i=0;i<7;i++){const a=i*tau/6,r=i<6?5.6:0;ball(r*Math.cos(a),r*.78*Math.sin(a),2,3.1,2.7,2.3,shade(i%2?0x57a03e:0x74b843,i*.02),7,4)}
     for(let i=0;i<11;i++){
       const a=i*2.4,r=1.4+i*.6,x=r*Math.cos(a),y=r*.76*Math.sin(a),h=alto-(r*.32)+(i%3)*.8,c=flores[i%flores.length];
       if(tipo===3){for(let k=0;k<4;k++)ball(x*1.1,y*1.1,h-2+k*1.5,1.25-k*.17,1.2-k*.17,1.05,shade(c,k*.08),6,3)}
       else if(tipo===1){ball(x,y,h,1.55,1.5,1.9,c,7,4);ball(x,y,h+1.4,1,1.2,.8,shade(c,.2),6,3)}
       else if(tipo===2){ball(x,y,h-.6,2.4,2.2,2,c,7,4);ball(x-.5,y+.9,h+.4,1.2,.9,.9,shade(c,.3),6,3)}
       else{for(let k=0;k<5;k++)ball(x+1.3*Math.cos(k*tau/5),y+1*Math.sin(k*tau/5),h-.3+.4*Math.sin(k*tau/5),.95,.85,.6,c,5,3);ball(x,y,h+.2,.95,.85,.75,ouro,6,3)}
       rod([x,y,1],[x,y,h-1],.4,0x4d9642,4);
     }
   },
   mel({box,post,ball,rod}){
     for(const s of lados)for(const y of [-3,3])box(s*8,y,0,1.6,1.6,8,cedro,.2);box(0,0,7.6,20,9.6,1.5,mel,.4);box(0,4.6,5.6,20.4,.7,3,creme,.3);
     for(let i=0;i<5;i++)ball(-8+i*4,5,5.6,1.6,.5,1.2,i%2?ouro:creme,6,3);
     for(const [x,y,h] of [[-6,-1,5],[-.6,-2,6.4],[5.6,-1,5]]){post(x,y,9,2.4,h,0xffb229,10);post(x,y,9+h*.3,2.5,h*.38,creme,10);post(x,y,9+h,2.6,1.3,0xe0705f,10)}
     ball(1.8,2.6,9.8,1.7,1.4,1.1,0xffd267,7,4);rod([2,2.6,10.4],[5,3.4,14],.45,cedro);
   },
   farinha({ball,cone,post,rod}){
     for(const [x,y,s] of [[-6,-1,1],[5.4,-2,.92],[0,4,.8]]){ball(x,y,4*s,5.2*s,4.6*s,4.8*s,0xf4e3c2,10,6);cone(x,y,7.4*s,2.6*s,3.4*s,2.6*s,0xfff3da,9);post(x,y,7.4*s,2.7*s,.9,0xc0533f,9);ball(x,y+4.4*s,4.4*s,1.5*s,.5,1.9*s,palha,6,3)}
   },
   escada_pomar({rod,cone,ball,post}){
     for(const s of lados){rod([s*4.6-4,4,0],[s*2.8-4,-3,27],.85,mel);}
     for(let i=1;i<7;i++){const k=i/7,w=4.6-1.8*k;rod([-4-w,4-7*k,27*k],[-4+w,4-7*k,27*k],.65,cedro)}rod([-4,-10,0],[-4,-3,26],.7,cedro);
     cone(6.6,3,0,4.2,5.4,5,0xc98548,11);post(6.6,3,4.6,5.7,1,0xeab26c,11);
     for(let i=0;i<7;i++){const a=i*tau/6,r=i<6?2.9:0;ball(6.6+r*Math.cos(a),3+r*Math.sin(a),6.2+(i===6?1.6:0),1.75,1.75,1.7,i%3?vermelho:0xa7cf45,7,4)}
   },

   /* ---------- casas da família ---------- */
   correio({box,rod,post,ball},cor){
     const c=[0x3fa08c,0xe07850,0x8a72d8,0x4a94d8,0x4f8f5d,0xd84f87][cor];
     box(0,0,0,2.2,2.2,10,creme,.3);box(0,0,0,4.2,4.2,1.4,0xdcb79c,.3);
     box(0,0,9.6,6.4,9,4.6,c,.7);rod([0,-4.5,14],[0,4.5,14],3.2,c,12);rod([0,4.4,13.6],[0,4.9,13.6],2.4,shade(c,.45),10);
     box(3.6,-1,13,.7,1,5,cedro,.1);box(3.6,.6,16.4,.8,3.2,2.2,ouro,.2);
     for(let i=0;i<5;i++)ball(3*Math.cos(i*tau/5),2.6*Math.sin(i*tau/5),1.5,1.5,1.4,1.3,i%2?folha:verde,6,3);ball(2.4,2.4,2.8,1,.9,.9,shade(c,.35),6,3);
   },
   varal({post,rod,box,group}){
     // Um pouco de viés, para as roupas aparecerem de frente.
     group(0,-7.5,0,.36,()=>{group(0,7.5,0,0,()=>{
     for(const y of [-22,7]){post(0,y,0,1.2,22,cedro,7);rod([-4,y,21],[4,y,21],.8,cedro)}
     rod([0,-22,20.6],[0,7,20.6],.32,creme,4);
     const roupa=(y,w,h,c,barra)=>{box(0,y,20.4-h,.7,w,h,c,.25);box(.1,y,20.4-h,.9,w,1.4,barra,.2);for(const s of lados)box(0,y+s*w*.36,19.6,1.3,.8,2,ouro,.1)};
     roupa(-15.5,8,11,0xff9fb8,creme);roupa(-6,7,8,0xfff3df,0x6cc4c0);roupa(2,6,12,0x7fb6e8,creme);
     })});
     box(5,2,0,6.4,7,4,0xe3a765,.6);box(5,2,3.6,5.4,6,1.8,creme,.7);
   },
   bicicleta({rod,ball,box,group}){
     const roda=y=>{for(let i=0;i<14;i++){const a=i*tau/14,b=a+tau/14;rod([0,y+5.4*Math.cos(a),5.8+5.4*Math.sin(a)],[0,y+5.4*Math.cos(b),5.8+5.4*Math.sin(b)],.72,0x57506a,5)}
       for(let i=0;i<4;i++){const a=i*tau/8;rod([0,y-4.9*Math.cos(a),5.8-4.9*Math.sin(a)],[0,y+4.9*Math.cos(a),5.8+4.9*Math.sin(a)],.2,0xe9e4ea,4)}ball(0,y,5.8,1,1,1,ouro,6,3)};
     const c=0xef6b86,A=-15,B=1;roda(A);roda(B);
     for(const [p,q] of [[[0,B,5.8],[0,B-3,14.6]],[[0,B-3,13.4],[0,A+6.4,12.6]],[[0,A+6.4,14],[0,A+7.4,5.4]],[[0,A+7.4,5.4],[0,B-3,12]],[[0,A,5.8],[0,A+6.4,12]],[[0,A,5.8],[0,A+7.4,5.4]]])rod(p,q,.8,c,6);
     rod([0,B-3,14.4],[0,B-3.6,17.2],.6,0xe9e4ea);rod([-4.4,B-4.4,17.6],[4.4,B-4.4,17.6],.6,0x57506a);for(const s of lados)ball(s*4.6,B-4.4,17.6,1,1.2,1,creme,6,3);
     box(0,A+6,14.4,3.6,6,1.7,0x8d5236,.7);
     box(0,B+1.6,11.4,6.4,5.4,5,0xe2a35d,.6);for(const [x,y,k] of [[-1.6,1,0xffc64f],[1.6,2,0xff8fae],[0,3,creme]])ball(x,B+y,17,1.5,1.4,1.4,k,6,3);
     rod([0,-8,5],[3.4,-6,0],.5,0x57506a);
   },
   violao({box,rod,ball,group}){
     // Banquinho com o violão apoiado e a partitura no chão.
     for(const x of [-7,3])for(const y of [-6,0])box(x,y,0,1.7,1.7,8,cedro,.2);box(-2,-3,8,14,9,1.6,0xf6a64e,.5);box(-2,-3,9.4,12,7.4,1.2,0xff9fb8,.6);
     group(3.4,3.4,.6,0,()=>{
       ball(0,0,4.6,5.2,1.7,4.8,0xd77f3b,14,7);ball(0,0,11.4,4,1.6,3.8,0xd77f3b,14,7);ball(0,.5,4.6,4.5,1.5,4.1,0xf0a052,14,7);ball(0,.5,11.4,3.3,1.4,3.1,0xf0a052,14,7);
       rod([0,1.6,8.4],[0,2.2,8.4],1.8,0x6d3b2e,12);box(0,1.6,3.4,4,.8,1,cedro,.1);
       box(0,.7,14,1.7,1.2,12,cedro,.2);box(0,.5,25.6,3,1.3,4.2,0x6d3b2e,.4);for(const u of lados)for(const z of [26.6,28.4])ball(u*1.9,.5,z,.5,.5,.5,creme,5,3);
       for(const u of [-.45,.45])rod([u,2.1,3.8],[u,1.5,25.6],.16,creme,4);
     },1,-.16,.1);
     box(-9,5,0,6,5,.5,creme,.1);for(let i=0;i<3;i++)rod([-11,3.6+i*1.4,.7],[-7,3.6+i*1.4,.7],.2,uva,4);
   },
   foguete({cone,post,ball,face,rod,box}){
     box(0,0,0,13,13,1.6,0x9ea4bd,.6);box(0,0,1.4,10.6,10.6,.6,0xffd35c,.3);
     cone(0,0,4,3.4,5,4,creme,12);cone(0,0,8,5,4.6,9,creme,12);cone(0,0,17,4.6,2.9,5,creme,12);cone(0,0,22,2.95,.4,6.4,vermelho,12);
     post(0,0,9,5.05,1.4,azul,12);post(0,0,2,2.5,2.2,0x6e6676,10);
     const v=[.62,.785];const n=[Math.SQRT1_2,Math.SQRT1_2];
     ball(3.1,3.3,14.4,1.5,1.5,2,ouro,9,5);ball(3.7,3.9,14.4,1.1,1.1,1.4,0x7fd0ee,9,5);
     for(let i=0;i<4;i++){const a=i*tau/4+.1,c=Math.cos(a),s=Math.sin(a);face([[c*4,s*4,11],[c*4,s*4,4],[c*9,s*9,1.6],[c*8,s*8,6]],vermelho);face([[c*4,s*4,11],[c*8,s*8,6],[c*9,s*9,1.6]],0xf0666c)}
     ball(0,0,28.4,.8,.8,.8,ouro,6,3);
   },
   lenha({rod,box,post,cone,ball}){
     // Lenha empilhada, regador e um vaso de hortelã do Vovô.
     for(const y of [-21,-3]){box(0,y,0,8.6,1.6,1.6,cedro,.2);box(-3.6,y,0,1.6,1.6,15,cedro,.2);box(3.6,y,0,1.6,1.6,15,cedro,.2)}
     box(0,-12,15,11.4,22,1.4,0x4f8f7d,.4);
     for(let j=0;j<4;j++)for(let i=0;i<5-j%2;i++){const y=-18.4+i*3.4+(j%2)*1.7,z=3.2+j*3;rod([-4.4,y,z],[4.4,y,z],1.65,0x9b6340,8);rod([4.4,y,z],[4.8,y,z],1.35,(i+j)%2?0xf0c48e:0xe2ae74,8)}
     cone(0,4,0,3,4,5,0xe07b57,10);post(0,4,4.6,4.3,1.2,0xf09a74,10);for(let i=0;i<6;i++)ball(2.2*Math.cos(i*tau/5)*(i<5),4+2.2*Math.sin(i*tau/5)*(i<5),7+(i===5?1.6:0),1.9,1.8,1.8,i%2?0x6cc06a:0x4fa55a,6,4);
   },
   casa_cachorro({box,face,group,ball,rod,post}){
     box(-1,-1,0,11,13,9,0xffe1b8,.4);
     for(const s of lados)group(-1,-1,15.4,0,()=>box(s*4.2,0,-1.2,10,15.6,1.7,0xd84f87,.4),1,0,-s*.74);
     face([[-6.4,5.6,8.8],[4.4,5.6,8.8],[-1,5.6,14.6]],0xffe1b8);
     box(-1,5.4,0,5.4,.7,5,0x6d3b3f,.2);rod([-1,5.4,5],[-1,6.1,5],2.7,0x6d3b3f,12);
     // Ossinho na fachada e tigela na frente.
     rod([-2.6,6.2,11],[.6,6.2,11],.6,creme,6);for(const s of lados)for(const u of lados)ball(-1+s*1.8,6.2,11+u*.6,.75,.5,.75,creme,6,3);
     post(7.6,6,0,2.6,1.7,azul,10);post(7.6,6,1.6,2.1,.4,0x9b6340,10);
   },

   /* ---------- obra ---------- */
   cone({box,cone}){box(0,0,0,8,8,1.2,0xe8642f,.5);cone(0,0,1.1,3.2,.8,11,0xff8a45,12);cone(0,0,4.2,2.55,2,2.4,creme,12);cone(0,0,8.4,1.62,1.2,1.7,creme,12)},
   tijolos({box}){
     for(const y of [-4.6,0,4.6])box(0,y,0,15,1.9,1.4,0xc08a55,.2);box(0,0,1.3,15.4,12,.9,0xd9a468,.2);
     for(let j=0;j<4;j++)for(let i=0;i<3;i++)for(let k=0;k<(j===3?1:2);k++){
       const c=shade([0xd5633f,0xe07a50,0xc9573a][(i*2+j+k)%3],.04);
       if(j===3&&i===2)continue;
       box(-4.8+i*4.8+(j%2?.3:0),-2.7+k*5.4,2.2+j*2.9,4.5,5.1,2.7,c,.35);
     }
   },
   placa_obra({box,rod,face,ball}){
     for(const s of lados)rod([s*4.6,2,0],[s*4.6,-.4,18],.8,cedro);
     box(0,.4,8,17,1.3,11,0x4b4458,.6);box(0,.9,8.8,15.4,1,9.4,0xffca3a,.4);
     // Um tijolo e uma colher de pedreiro: aviso para quem ainda não lê.
     for(const [x,z] of [[-3,10.4],[1.6,10.4],[-.8,13.2]])box(x,1.6,z,4.2,.5,2.4,0xd5633f,.2);
     for(let i=-2;i<=2;i++)face([[i*3.4-1.4,1.1,18.4],[i*3.4+.6,1.1,18.4],[i*3.4+1.8,1.1,20.4],[i*3.4-.2,1.1,20.4]],i%2?0xffca3a:0x4b4458);
     rod([-8,.2,19.4],[8,.2,19.4],1.2,0xffca3a,6);for(const s of lados)ball(s*8,.2,19.6,1.3,1.3,1.3,vermelho,7,4);
   }
 };
 // Quem olha para o lado usa a mesma malha girada. rot segue a regra dos bancos.
 function modelo(id,rot=0){
   return get('recanto:'+id+(rot?':'+rot:''),()=>{
     const [nome,extra]=id.split('.'),m=mesh(Vista.angle-rot*Math.PI/2);m.sun=true;m.pick=altos.has(nome);
     desenhos[nome](m,extra===undefined?undefined:isNaN(extra)?extra:+extra);return m;
   },3);
 }
 const tem=id=>id.split('.')[0] in desenhos;
 // [largura, fundo] em casas, já com a rotação.
 const base=id=>pes[id.split('.')[0]]||[1,1];
 const casas=([x,y,id])=>{const [w,h]=base(id),r=[],vao=vaos[id]||[];for(let i=0;i<w;i++)if(!vao.includes(i))for(let j=0;j<h;j++)r.push([x+i,y-j]);return r};

 function peca(x,y,id,rot,dy=10){
   const [w]=base(id),X=(x+w/2)*16,Y=y*16+dy,model=()=>modelo(id,rot),r=Math.max(18,w*16);
   return {base:Y,x0:X-r,x1:X+r,y0:Y-62,y1:Y+6,alto:altos.has(id.split('.')[0]),model,draw:c=>put(c,model(),X,Y)};
 }

 /* ---------- luzinhas da festa: um varal de lâmpadas por direção ---------- */
 const fios=new Map();
 function fio(dx,dy){
   const k=dx+','+dy;if(fios.has(k))return fios.get(k);
   const A=Vista.point(dx*16,dy*16),S=2.5,cv=document.createElement('canvas'),larg=Math.abs(A.x),pad=5,alto=Math.abs(A.y)+22;
   cv.width=Math.ceil((larg+2*pad)*S);cv.height=Math.ceil(alto*S);cv.S=S;cv.A=A;cv.pad=pad;cv.larg=larg;cv.alto=alto;
   const c=cv.getContext('2d');c.scale(S,S);c.lineCap='round';
   const em=u=>[pad+(A.x<0?larg:0)+A.x*u,4+A.y*u+34*u*(1-u)];
   c.beginPath();for(let i=0;i<=28;i++)c[i?'lineTo':'moveTo'](...em(i/28));c.strokeStyle='#6d4560';c.lineWidth=.95;c.stroke();
   for(let i=0;i<11;i++){
     const [x,y]=em((i+.5)/11),cor=['#ffd76a','#ff9db8','#9fe3dc','#ffe9b0','#cdb2ff'][i%5];
     c.fillStyle=cor+'55';c.beginPath();c.arc(x,y+3.1,4.1,0,tau);c.fill();
     c.fillStyle='#6d4560';c.fillRect(x-.8,y-.1,1.6,1.7);
     c.fillStyle=cor;c.beginPath();c.ellipse(x,y+3.1,1.75,2.1,0,0,tau);c.fill();
     c.fillStyle='#fffbe8';c.beginPath();c.arc(x-.5,y+2.5,.75,0,tau);c.fill();
   }
   fios.set(k,cv);return cv;
 }
 function varal(objects,[x,y,dx,dy]){
   // Dois trechos, cada um na sua profundidade.
   const n=2,ux=dx/n,uy=dy/n;
   for(let k=0;k<n;k++){
     const X=(x+.5+ux*(k+.5))*16,Y=(y+uy*(k+.5))*16+10,r=Math.abs(ux)*8+6,s=Math.abs(uy)*8+6;
     objects.push({base:Y,x0:X-r,x1:X+r,y0:Y-s-52,y1:Y+s,fio:true,draw:c=>{
       const im=fio(dx,dy),{A,S,pad,larg,alto}=im,p=Vista.point(ux*(k+.5)*16,uy*(k+.5)*16);
       // Recorte vertical do trecho k dentro do desenho inteiro.
       const l=(A.x<0?larg*(1-(k+1)/n):larg*k/n)+pad,w=larg/n,a=k===(A.x<0?n-1:0)?pad:0,b=k===(A.x<0?0:n-1)?pad:0;
       const ox=X-p.x-pad-(A.x<0?larg:0),oy=Y-p.y-27-4;
       c.drawImage(im,(l-a)*S,0,(w+a+b)*S,im.height,ox+l-a,oy,w+a+b,alto);
     }});
   }
 }

 /* ---------- patos: poucas cópias, volta lenta e nenhuma conta de colisão ---------- */
 function patos(objects){
   for(const [cx,cy,rx,ry,vel,filhos] of Planta51.patos){
     const X=cx*16,Y=cy*16;
     objects.push({base:Y,x0:X-rx*16-10,x1:X+rx*16+10,y0:Y-ry*16-14,y1:Y+ry*16+6,pato:true,draw:(c,t)=>{
       const fila=[];
       for(let i=0;i<=filhos;i++){
         const a=t*vel-Math.sign(vel)*(i?.42+i*.3:0),x=rx*16*Math.cos(a),y=ry*16*Math.sin(a),
           giro=Math.atan2(ry*Math.cos(a)*Math.sign(vel),-rx*Math.sin(a)*Math.sign(vel));
         const v=Vista.point(x,y);fila.push([X+v.x,Y+v.y+Math.sin(t*2+i)*.35,((Math.round(giro*8/Math.PI)%16)+16)%16,i]);
       }
       fila.sort((a,b)=>a[1]-b[1]);c.save();c.lineWidth=.7;c.strokeStyle='#d9fbff88';
       for(const [x,y,g,i] of fila){
         if(!i){c.beginPath();c.ellipse(x,y,7.4,3.5,0,0,tau);c.stroke()}
         put(c,nadador(i?'patinho':'pato',g),x,y);
       }
       c.restore();
     }});
   }
 }
 const nadador=(id,g)=>get('recanto:'+id+':'+g,()=>{const m=mesh(Vista.angle+g*Math.PI/8);desenhos[id](m);return m},3);

 function montar(objects,blocked,reserve,terrain){
   const {recantos,luzinhas,agua51}=Planta51;
   for(const r of recantos){
     const lugar=casas(r);
     if(lugar.some(([x,y])=>blocked.has(x+','+y)||!'gsa'.includes(terrain(x,y))))continue;
     for(const p of lugar)reserve(...p);
     objects.push(peca(...r));
   }
   for(const h of Bairro.homes.entries()){
     const [i,{x,y,id}]=h;
     for(const r of [[x+1,y+1,'correio.'+i],[x+3,y-1,Planta51.quintal51[id],0]]){
       if(casas(r).some(([a,b])=>blocked.has(a+','+b)))continue;
       for(const p of casas(r))reserve(...p);objects.push(peca(...r));
     }
   }
   // Na água ninguém anda a pé: entram só como desenho.
   for(const [x,y,id,rot] of agua51)objects.push(peca(x-.5,y,id,rot,0));
   for(const v of luzinhas)varal(objects,v);
   patos(objects);
 }

 /* ---------- o que é rente ao chão ---------- */
 function chao(c,l=0,t=0,w=1e5,h=1e5){
   if(l>78*16||l+w<17*16||t>50*16||t+h<43*16)return;
   const {pistaDanca:[x,y,n,m],clareira:[a,b,r]}=Planta51;
   c.save();c.scale(16,16);
   const quadro=(u,v,w,h,k,q)=>{c.fillStyle=q;c.beginPath();c.roundRect(u,v,w,h,k);c.fill()};
   const bola=(u,v,w,h,q)=>{c.fillStyle=q;c.beginPath();c.ellipse(u,v,w,h,0,0,tau);c.fill()};
   // Pista de dança: placas de vidro colorido numa moldura clara.
   const p=.84,W=n*p,H=m*p;
   quadro(x-.2,y-.12,W+.4,H+.42,.24,'#7c4c4a66');quadro(x-.2,y-.2,W+.4,H+.4,.24,'#fff1d2');quadro(x-.08,y-.08,W+.16,H+.16,.14,'#7a4b72');
   for(let j=0;j<m;j++)for(let i=0;i<n;i++){
     const k=['#ff9dbd','#ffd873','#8fdcd6','#b9a2f0','#ffb58a','#9fd0ff'][(i*2+j*3)%6];
     quadro(x+i*p+.04,y+j*p+.04,p-.08,p-.08,.1,k);quadro(x+i*p+.1,y+j*p+.09,p-.34,.13,.06,'#ffffff8c');
     bola(x+(i+.5)*p,y+(j+.54)*p,.13,.13,'#ffffff55');
   }
   // Clareira: chão batido, folhas secas e pedras de passagem desde a estrada.
   bola(a,b,r+.12,r*.9+.12,'#5f9a3a55');bola(a,b,r,r*.9,'#d9b276');bola(a-.1,b-.08,r*.86,r*.76,'#e8c78e');bola(a,b,r*.44,r*.38,'#c79a63');
   for(let i=0;i<26;i++){const t=i*2.4,q=r*(.3+(i*7%11)/16);bola(a+q*Math.cos(t),b+q*.88*Math.sin(t),.09,.05,['#c5743c','#e0a03c','#b98a55','#8fae4a'][i%4])}
   for(let i=0;i<3;i++){const u=a-r-.45-i*.86,v=b+.1*Math.sin(i*2);bola(u+.03,v+.07,.34,.27,'#5d804088');bola(u,v,.34,.26,'#cfc0b4');bola(u-.05,v-.05,.23,.15,'#e6dacb')}
   c.restore();
 }
 return {modelo,tem,casas,peca,montar,chao,desenhos,fio};
})();
