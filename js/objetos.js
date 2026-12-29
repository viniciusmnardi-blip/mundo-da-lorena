// Pequenas naturezas-mortas para a vila, a mochila e as oficinas.
const Objetos=(()=>{
 const {pi,tau,shade,get,mesh}=Volume;
 const mel=0xe69957,cedro=0x985339,uva=0x704267,creme=0xffefd2,ouro=0xffbc38,ros=0xe65783,azul=0x5895dc,folha=0x4caa72,roxo=0xa174d5,menta=0x57d5bb;
 const cores=[ros,ouro,menta,azul,roxo,creme];
 const houses=new Map();
 const cat={casinhaBrinca:'casinha',cestaLan:'cesta',girassolVaso:'girassol',cesto_roupas:'cesto',bagunca:'trem',brinquedo_pato:'convidado_pato',arvore:'tree7',arvorerosa:'tree1',bandeja:'prato',cestaPiscina:'cesta',mesa_cha:'mesa',caixa_brinquedos:'bau',L_mesa:'mesa',L_sofa:'sofa',L_espelho:'espelho',L_luminaria:'lanterna',L_regador:'regador',L_vasos:'flores',L_caixas:'presente',L_sementes:'estante',L_forno:'fogao',L_potes:'joias',L_vitrine:'louceiro',L_provador:'guardaroupa',L_manequim:'manequim',L_arara:'arara',forno:'fogao',lunar:'lua',caixaT:'bau',cozinha:'fogao',coroaReal:'coroa',piquenique:'cesta',casa:'casinha',potes_doces:'joias',cesta_frutas:'cesta',estrela_forma:'estrela',enfeite:'morango'};
 const frutas={maca:0xe13c45,laranja:0xff8826,pera:0xa6cb40,pessego:0xff965f,cereja:0xd02442,tomate:0xe44534,morango:0xed3658,amora:0x744195,abobora:0xee7826,uva:0x8251b6,milho:ouro};
 function model(key,yaw=0){
   let id=cat[key]||key;
   if(id.startsWith('convidado_'))return Bonecos.pet(id.slice(10),yaw);
   if(id==='brinquedo_boneca')return Bonecos.person('rosa',{hairColor:'loiro',dressColor:'rosa',crown:'laco'},yaw);
   if(id==='casinha'||id==='casinhaD'||id==='castelinho'){
     if(houses.has(id))return houses.get(id);
     const house=id==='castelinho'?'castelo':'casinha',im=VilaPoly.frame(house);
     const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;
     cv.w=im.w;cv.h=im.h;cv.ox=im.ox;cv.oy=im.oy;
     const ctx=cv.getContext('2d');ctx.drawImage(im,0,0);ctx.scale(cv.width/cv.w,cv.height/cv.h);
     Volume.put(ctx,get('eixo'+house+0,()=>VilaPoly.parts(house,0)),im.ox,im.oy);
     houses.set(id,cv);return cv;
   }
   id=id.replace('brinquedo_','');
   return get('coisa:'+id+':'+yaw,()=>{
    const m=mesh(yaw),{ball,box,rod,post,cone,group,face}=m;
    m.pick=true;
    const lados=[-1,1],roda=(n,r,fn)=>{for(let j=0;j<n;j++)fn(r*Math.cos(tau*j/n),r*Math.sin(tau*j/n),j)};
    const flor=(x,y,z,c,n=5,r=1)=>{roda(n,r,(a,b)=>ball(x+a,y+b*.6,z+b*.78,.77*r,.8*r,.87*r,c,6,4));ball(x,y+.52*r,z+.57*r,.8*r,.81*r,.8*r,ouro)};
    const broto=(x,y,z)=>{for(let k of lados)rod([x,y,z],[x+3*k,y,z+2],1.56,folha,6,.25)};
    const placa=(z,w=17,d=9,c=mel)=>box(0,0,z,w,d,1.6,cedro,.46,c);
    const pes=(w,d,h)=>{for(let k of lados)for(let j of lados)post(k*w,j*d,0,1,h,cedro,7)};
    const cabo=(x,z,c)=>{for(let j=0;j<10;j++){const p=j*pi/10,q=p+pi/10;rod([x+3*Math.sin(p),0,z+3*Math.cos(p)],[x+3*Math.sin(q),0,z+3*Math.cos(q)],.83,c)}};
    if(id==='trofeu43'){
      post(0,0,0,6.2,2.7,uva,10);
      post(0,0,2.7,5.7,1,ouro,10);
      cone(0,0,3.7,3.6,1.35,3,ouro,10);
      cone(0,0,6.7,1.35,5.6,5.8,ouro,12);
      post(0,0,12.5,5.9,1.15,0xffdc65,12);
      post(0,0,13.65,4.9,.2,0xc17e27,12);
      for(const k of lados){
        for(const j of lados)rod([k*4,0,10+j*2.4],[k*8,0,11+j*1.4],.8,ouro);
        post(k*8,0,9.6,.8,2.8,ouro);
        ball(0,k*4.47,10.64,1.4,.8,1.4,ros);
      }
    }else if(id==='barquinho42'){
      cone(0,0,0,4.7,8.2,4,0x467acd,12,.53);
      post(0,0,3.89,8.28,.96,ouro,12,.54);
      post(0,0,4.8,.42,12,cedro);
      face([[-.55,0,5.6],[-6.8,0,5.6],[-.55,0,15.68]],0xfa627c,.14);
      face([[.52,0,5.6],[6.84,0,5.6],[.52,0,13.3]],creme,.14);
      for(const k of lados)for(const x of [-3.2,0,3.2])ball(x,k*(x?2.99:3.42),2.45,.79,.53,.8,creme);
    }else if(id.startsWith('rosquinha')){
      const icing=({rosquinhaCacau:0x91472e,rosquinhaLimao:0xa1d657,rosquinhaMorango:0xfa5d79})[id]||0xff8eab;
      roda(16,5.3,(x,y,i)=>{
        ball(x,y,2.65,3.12,3.12,2.72,mel,8,5);ball(x,y,4.38,3.06,3.06,1.85,icing,8,5);
        if(i%2)rod([x-.65,y,6.2],[x+.7,y+.65,6.2],.33,i%3?creme:ouro);
      });
    }else if(id==='sorvete'){
      cone(0,0,0,.47,4.6,10,mel,10);
      ball(0,0,11,5.3,5.3,4.6,0xff8eb3);ball(0,0,15,3.85,3.85,3.47,creme);
      ball(1,0,18,1.47,1.47,1.47,0xd02442);
    }else if(id==='pirulito'||id==='algodao'){
      post(0,0,0,.66,11,mel);
      if(id==='algodao'){
        roda(7,3.46,(x,y,j)=>ball(x,y*.58,12+j%2*3,4,3.8,4.6,j%2?0xffb4d7:0xff85ac));
        ball(0,0,17,4,3.8,4,0xffbddd);
      }else{
        ball(0,0,12,6.28,2,6.28,ros);
        for(let j=0;j<38;j++){const a=j*.32,r=.27+j*.13;ball(Math.cos(a)*r,1.95,12+Math.sin(a)*r,.8,.5,.82,creme)}
      }
    }else if(id==='shampoo'||id==='creme'){
      const tall=id==='shampoo',h=tall?13:7;
      box(0,0,0,tall?9:13,8,h,tall?azul:ros,1.74);
      box(0,0,h,tall?4:13,7.5,2.82,tall?ouro:creme,.45);
      flor(0,4.28,h*.49,creme,5,tall?1.68:1.27);
    }else if(id==='almofada'){
      box(0,0,0,17,16,6,roxo,2.92);box(0,0,5,14,14,2,0xcf9ae4,1);flor(0,0,7,creme,5,2);
    }else if(id==='sabonete'){
      box(0,0,1,14,9,5,ros,2.3,0xff93bb);for(let j=0;j<3;j++)ball(j*3.4-4,1,7+j%2,1.5,1.5,1.6,creme);
    }else if(id==='chapéu'){
      post(0,0,0,9,1,ouro);cone(0,0,1,6,4,6,ouro);post(0,0,2,6,1.6,ros);
    }else if(id==='cachecol'){
      post(0,0,8,7,4,ros);box(-3,5,0,4,2,10,ros,.6);box(-3,5,.8,4.2,2.4,1.7,creme);
    }else if(id==='chuva'||id==='neve'){
      for(let j=-1;j<=1;j++)ball(j*5,0,10,5,4,5-j*j,id==='chuva'?0x8490bc:0xe0f1ff);
      for(let j=-1;j<=1;j++)ball(j*5,0,2,1.38,1.38,id==='chuva'?2.54:1.52,id==='chuva'?azul:creme);
    }else if(id==='torneira'){
      post(-5,0,0,2,9,azul);box(0,0,8,14,4,3,azul,1);ball(5,0,4,1.54,1.54,2.3,menta);post(-5,0,10,2,3,ros);
    }else if(id==='guarda-chuva'){
      post(0,0,0,.59,12,cedro);cone(0,0,10,10,1.11,6,[ros,ouro],12);
    }else if(id==='vestido'){
      cone(0,0,0,7,3,9,ros,10,.58);box(0,0,8,6,3,5,ros,.5);
      for(const k of lados)ball(k*3,0,12,2,2,1.8,ros);
      box(0,0,8,7,4,1.6,ouro);
    }else if(id.startsWith('tree')){
      m.sun=true;
      const j=+id.slice(4),pine=j===2||j===6,c=[0x71b733,0xfe81a8,0x288650,0x489f42,0x9ac238,0xf5a451,0x268870,0x75bc34][j]||folha;
      cone(0,0,0,4.33,1.94,22,cedro,8);
      roda(5,5,(x,y)=>rod([x,y,.3],[0,0,5],1.12,cedro,5,2));
      if(pine)for(let i=0;i<4;i++){
        cone(0,0,8+i*9,16-i*2.5,.48,17,shade(c,i*.075),9);
        roda(8,12-i*2,(x,y,k)=>cone(x,y,7+i*9+k%2,4.39-i*.56,.36,7,shade(c,i*.066-.09+k%3*.055),6));
      }
      else{
        roda(5,10,(x,y,i)=>{rod([0,0,8],[x,y,21],1.8,cedro);ball(x,y,23+i%3*3,10.5,10.5,11.5,shade(c,(i-2)*.072),7,4)});
        ball(-3,-1,35,14,13,13,shade(c,.15),8,5);
        ball(6,5,34,10.6,10.6,10.6,c,7,4);
        for(let l=0;l<4;l++)roda(12-l,17-l*2.4,(x,y,i)=>{
          const r=3.69-l*.22;
          ball(x+l%2,y,21+l*6.7+i%3,r,r,4.76,shade(c,(i*7%5-2)*.04+l*.064),6,3);
        });
        if(j<2)for(let i=0;i<9;i++){const x=(i*11%29)-13,z=22+i*7%17,y=18-Math.abs(x)*.34-(z-23)*.3;if(j)flor(x,y,z,0xffc5d4,5,1.3);else{ball(x,y,z,2.43,2.48,2.48,0xed3344);rod([x,y,z+2],[x+1,y,z+4],.48,cedro)}}
      }
    }else if(id==='pedra'||id==='arbusto'){
      const c=id==='pedra'?0x9594ab:0x6ab04b;
      for(let k=-1;k<2;k++)ball(k*5.4,k*k*2,3.55,5,5,6.83-k*k*2,shade(c,k*.16),6,4);
      if(id==='arbusto')flor(3,4,7,creme);
    }else if(id==='cogumelo'){
      cone(0,0,0,3.3,2,7,creme);ball(0,0,7,6,6,4,0xed494b,9,5);
      roda(5,4,(x,y)=>ball(x,y,9.56,1.29,1.24,1,creme));
    }else if(id==='fonte'){
      post(0,0,0,16,4,0xc9a5a7,16);post(0,0,3.3,15.1,1.35,creme,16);post(0,0,4.6,13.7,.49,0x4bc6df,16);
      cone(0,0,4,4,2,10,0xffc783);cone(0,0,13,2,8,3,creme,14);post(0,0,16,7,.55,0x51dfea);
      roda(7,7,(x,y)=>rod([x,y,16],[x*1.52,y*1.52,5],.6,0x74deef,6,.94));
      post(0,0,16,1.35,5,0x5abcec);ball(0,0,21,2.86,2.88,3,ouro);
    }else if(['planta','vaso','flores','canteiro','jardineira','girassol','flor','capim','folhinha'].includes(id)||id.startsWith('broto')){
      const pot=['planta','vaso','flores'].includes(id),b=id==='canteiro'||id==='jardineira',z=pot?8:b?4:0;
      if(pot){cone(0,0,0,4,5.4,7,ros);post(0,0,6,6,2,creme);post(0,0,8,4.9,.3,cedro)}
      if(b){box(0,0,0,22,9,4,mel,1,cedro)}
      if(id!=='vaso')for(let i=b?-2:pot?-1:0;i<=(b?2:pot?1:0);i++){
        const x=i*(b?4:3),h=z+(id.startsWith('broto')?3+Number(id[5])*3:10)-Math.abs(i%2)*2;
        rod([x,0,z],[x,0,h],.48,folha);broto(x,0,h-3.5);
        if(!['capim','folhinha','planta'].includes(id)&&!id.startsWith('broto'))flor(x,0,h,id==='girassol'?ouro:cores[i+2===2?0:i+2],id==='girassol'?9:5,b||pot?1.52:2.83);
      }
    }else if(id in frutas){
      const c=frutas[id],p=id==='pera',a=id==='morango',l=id==='milho';
      if(['amora','uva','abobora'].includes(id))roda(7,3,(x,y,j)=>ball(x,y,6,3.18,3.18,5+j%2,c));
      else if(id==='cereja'){for(let k of lados){ball(k*3.5,0,4,3.5,3.5,3.5,c);rod([k*3.5,0,7],[0,0,14],.34,cedro)}}
      else if(l){for(let i=0;i<6;i++)roda(8,2.74,(x,y)=>ball(x,y,2+i*1.87,1.27,1.27,1.39,c));broto(0,0,0)}
      else if(a){cone(0,0,0,.9,6,8,c);ball(0,0,8,6,6,2.88,c);roda(8,4.5,(x,y)=>ball(x,y,5.7,.48,.48,.58,creme))}
      else{ball(0,0,5.8,6,6,p?5.75:6.16,c,10,7);if(p)cone(0,0,7,5.72,2,7,c)}
      if(!l){const z=p||id==='cereja'?13:10.7;rod([0,0,z],[.8,0,z+3],.46,cedro);rod([0,0,z+1],[4.7,0,z+3],1.92,folha,6,.23)}
    }else if(id==='cenoura'||id==='banana'){
      if(id==='banana'){for(let i=-1;i<=1;i++){rod([-5,i*2,6],[0,i*2,2],1.25,ouro,7,2.31);rod([0,i*2,2],[6,i*2,6],2.31,ouro,7,1.44)}}
      else{cone(0,0,0,.25,3.62,11,0xff8223);broto(0,0,11)}
    }else if(id==='peixe'){
      ball(0,0,5,7,3,4,0x4badbb);rod([-4,0,5],[-9,0,5],.7,azul,5,3.47);ball(4,2.45,6,.75,.7,.7,uva);
    }else if(['ovo','bola','lua','agua','boia','sol','bolaR','bolaA','bolaO','globo'].includes(id)){
      const c={ovo:creme,agua:0x44b5ee,sol:ouro,bolaA:azul,bolaO:ouro,globo:azul,lua:0xf9eabe}[id]||ros;
      if(id==='boia')roda(16,6,(x,y,i)=>ball(x,y,2,2.6,2.6,2.23,(i>>1)%2?creme:ros));
      else{ball(0,0,7,6,6,id==='ovo'?8:6,c,12,8);
       if(id==='agua')cone(0,0,9,5.6,.08,7,c);
       if(id==='bola')post(0,0,6,6.16,2,creme);
       if(id==='globo'){ball(-2,4,10,3,2,2,folha);post(0,0,0,4,1,cedro)}
       if(id==='sol')roda(10,7,(x,y)=>rod([x,0,y+8],[x*1.38,0,y*1.38+8],1.4,ouro,5,.1));
       if(id==='lua')for(let k of lados)ball(k*2.4,5.6,7,.6,.46,.88,uva);
      }
    }else if(['quadrado','circulo','estrela','triangulo','coracao','estrela_1_acesa','concha'].includes(id)){
      const n={quadrado:4,circulo:20,triangulo:3,coracao:32,concha:15}[id]||10,c={quadrado:azul,circulo:menta,triangulo:roxo,coracao:ros,concha:0xffb39a}[id]||ouro;
      const p=[];
      group(0,0,8,0,()=>{
       for(let i=0;i<n;i++){
        const a=tau*i/n+(n===4?pi/4:0),r=n===10&&i%2?4:n===4?9:8;
        p.push(id==='coracao'?[8*Math.sin(a)**3,0,(13*Math.cos(a)-5*Math.cos(a*2)-2*Math.cos(3*a)-Math.cos(4*a))*.48]:[r*Math.sin(a),0,r*Math.cos(a)]);
       }
       p.forEach((v,i)=>{const w=p[(i+1)%n];face([v,w,[0,2.27,0]],c);face([v,w,[w[0],-2,w[2]],[v[0],-2,v[2]]],shade(c,-.2))});
      },1,.52);
    }else if(['bule','xicara','tigela','prato','cesta','fruteiraReal','cesto','ninho','regador'].includes(id)){
      const prato=id==='prato',pot=id==='bule'||id==='regador',basket=['cesta','ninho','cesto'].includes(id),c=basket?mel:pot?menta:creme,z=prato?1.5:7;
      cone(0,0,0,5,7,z,c,12);post(0,0,z,7.2,1,basket?cedro:ouro,12);post(0,0,z+.93,6.28,.24,prato?creme:id==='xicara'?0x96472e:shade(c,-.18));
      if(pot||id==='xicara')cabo(6,4,c);
      if(pot){rod([-4,0,3],[-11,0,10],2.36,c,8,1.18);ball(0,0,8,5,5,1.58,c);ball(0,0,10,1.46,1.46,1.4,ouro)}
      if(id==='cesta')group(0,0,6,0,()=>cabo(0,0,cedro),2.2,0,pi/2);
      if(id==='fruteiraReal'||id==='ninho')roda(3,3,(x,y,j)=>ball(x,y,9,3,3,3.52,id==='ninho'?creme:cores[j]));
    }else if(['bolo','cupcake','pao','biscoito','pizza','queijo','manteiga','chocolate'].includes(id)){
      if(id==='bolo'||id==='cupcake'){
        for(let i=0;i<(id==='bolo'?2:1);i++){cone(0,0,i*5,6-i,7-i*2,5,ros);post(0,0,i*5+4.3,7.23-2*i,1.2,creme);roda(6,5-i*2,(x,y)=>ball(x,y,i*5+5.9,1,1,1,0xe83551))}
      }else if(['queijo','manteiga','chocolate'].includes(id)){
        box(0,0,0,12,8,4,id==='chocolate'?0x77402d:ouro,.9);
        if(id==='chocolate')for(let k of lados)for(let j=-1;j<=1;j++)box(j*4,k*2,4,3.7,3.7,.84,cedro,.34);
        if(id==='queijo')roda(3,3,(x,y)=>ball(x,y,4,.83,.83,.2,mel));
      }else{ball(0,0,3,8,6,id==='pao'?4:1.69,mel);if(id!=='pao')roda(6,4,(x,y)=>ball(x,y,4.35,1.12,1,.6,id==='pizza'?ros:cedro))}
    }else if(['colher','osso','pincel','paleta'].includes(id)){
      rod([0,0,2],[0,0,12],1.1,id==='pincel'?cedro:creme);
      ball(0,0,13,2.6,1.53,3.64,id==='pincel'?ros:creme);
      if(id==='osso')ball(0,0,2,2.66,1.7,2.31,creme);
      if(id==='paleta'){ball(0,0,4,9,6,1.48,mel);roda(6,5,(x,y,j)=>ball(x,y*.83,5.48,1.64,1.4,.86,cores[j]))}
    }else if(['leite','sal','farinha','acucar','mel'].includes(id)||id.startsWith('tinta_')){
      const c={tinta_vermelha:0xd72d42,tinta_azul:azul,tinta_amarela:ouro,leite:azul,farinha:mel,acucar:ros,mel:ouro,sal:menta}[id]||creme;
      post(0,0,0,4.67,10,creme);post(0,0,2.4,4.78,4,c);post(0,0,10,5,1.55,c);
      if(id==='leite')post(0,0,11,3,3,azul);
    }else if(id==='piao'){cone(0,0,0,.4,6,7,azul);cone(0,0,7,6,2,3,ros);post(0,0,10,1,3,ouro)
    }else if(id==='trem'||id==='carrinho'||id==='aviao'){
      box(0,0,2,17,7,4,ros,1);
      if(id==='aviao'){box(1,0,4,4,24,1.7,ouro,.6);box(-7,0,4,3,1.26,5,azul,.45)}
      else {box(-2,0,6,9,6,5,azul,1,ouro);box(-2,3,7,6,.4,3,creme);if(id==='trem')post(5,0,6,1.79,5,uva);
        for(let k of lados)for(let j of lados){ball(5*k,3.4*j,2,2.63,1.2,2.66,uva);ball(5*k,4.41*j,2,1.45,.48,1.49,ouro)}}
    }else if(id==='robo'||id==='ursinho'||id==='cavalinho'||id==='espantalho'){
      const bot=id==='robo',c=bot?azul:mel;
      for(const k of lados){ball(k*3,1,2,2.1,2.6,2.2,c);ball(k*5,0,7,1.9,2.3,3,c);ball(k*4,0,17,2.2,1.7,2.2,c)}
      ball(0,0,6,5,4,5,c);
      if(bot){box(0,0,11,13,9,8,menta,1.7);box(0,4.44,12,10,.76,5,uva,.3);post(0,0,18,.41,4,uva);ball(0,0,22,1.2,1.2,1.2,ros)}
      else{ball(0,0,14,6,5,5.6,c);ball(0,4.5,12,2.6,1.26,2.24,creme);ball(0,5.7,12,.81,.49,.76,uva)}
      for(const k of lados)ball(k*2.25,4.86,14.65,.76,.5,1,bot?creme:uva);
      if(id==='espantalho'){post(0,0,18,8,1.2,ouro);cone(0,0,19,4,2,4,mel)}
      if(id==='cavalinho'){for(let k of lados)rod([-8,k*3,0],[8,k*3,0],1,cedro)}
    }else return mobilia(m,id,{flor,placa,pes,roda});
    return m;
   },id.startsWith("tree")?5:8);
 }

 function mobilia(m,id,{flor,placa,pes,roda}){
  const {box,rod,cone,post,ball,group}=m;
  const k2=[-1,1],c={trono:0xb62d52,banco:mel,pufe:menta,sofa:roxo,poltrona:azul}[id]||ros;
  if(['sofa','cadeira','banco','trono','pufe','poltrona','espreguicadeira'].includes(id)){
    const w=id==='sofa'||id==='banco'?26:id==='trono'?20:15,l=id==='espreguicadeira'?20:12;
    pes(w/2-2,l/2-2,5);
    box(0,0,4,w,l,3,cedro,1);
    box(0,0,6,w,l,3,c,1.4);
    if(id!=='pufe'){
      const h=id==='trono'?20:10;
      box(0,-l/2,6,w,3,h,mel,1);
      box(0,-l/2+1,8,w-2.2,3,h-2,c,1.4);
      for(let k of k2){box(k*(w/2-1),0,6,2.7,l,5,mel,.95);ball(k*(w/2-1),-l/2,h+6,1.5,1.49,1.58,ouro)}
      if(id==='trono'){
        ball(0,-6,25,10,1.98,5,ouro);
        ball(0,-5.35,24,8.3,1.98,4.9,c);
        for(const s of [-1,1]){
          post(s*9,-6,8,1,18,ouro);ball(s*9,-6,26,1.58,1.58,1.92,ouro);
          box(s*8.6,0,11,3.5,13,1.77,ouro,.8);
          ball(s*8.6,5,13,1.83,1.8,1.86,ouro);
          ball(s*8.6,6.4,13,.83,.73,1,ros);
        }
        flor(0,-4,29,ouro,6,2.4);
        for(const a of k2)for(const z of [11,16,20])ball(3*a,-3.3,z,.55,.55,.52,ouro,6,3);
      }
    }
  }else if(id==='cama'){
    pes(9,18,6);box(0,0,3,22,39,5,cedro,1);box(0,0,7,22,39,4,creme,1.7);
    box(0,-19,6,23,3,15,mel,1.4);box(0,-17.4,9,20,2,11,ros,.8);
    for(let k of k2){post(k*10,-19,0,1.54,22,mel);ball(k*10,-19,22,1.9,2,2,ouro);box(k*4.78,-12,10,9.5,8,3.1,creme,1.4)}
    box(0,6,8,22.7,25,4.5,ros,2);box(0,-5,9,23,5,4.2,0xffaab5,1.76);
    for(let j=0;j<3;j++)for(let i=-1;i<=1;i++)ball(i*7,j*6,12.5,.8,1,.24,creme);
    flor(0,-17,21,ouro,6,1.8);
    for(const a of k2)box(a*10.1,6,11.9,1,19,.8,0xffc9b5,.2);
    box(0,16,11.9,20,1,.81,0xffcf8a,.23);
    for(const a of k2)ball(a*1.8,-16,18,2.3,1,1.48,0xba3254,6,4);
    ball(0,-15,18,1.1,1,1.1,ouro);
  }else if(id==='cerca'){
    for(let k of [4,9])box(0,0,k,16.2,1.2,2,creme);
    for(let k of k2){box(k*4,1,0,3,2,12,creme,.46);cone(k*4,1,12,2,.1,2,creme,4)}
  }else if(id==='lanterna'||id==='castical'||id==='vela'||id==='poste'){
    const h=id==='poste'?21:id==='vela'?1:10;
    post(0,0,0,4,2,cedro);post(0,0,0,1.2,h,mel);post(0,0,h,3.7,1,cedro);
    if(['castical','vela'].includes(id)){post(0,0,h+1,1.78,6,creme);ball(0,0,h+9,1.2,1.1,2.4,ouro)}
    else{cone(0,0,h+1,3.3,4.5,7,0xffdd7c,6);cone(0,0,h+8,6,1,4,uva,6);ball(0,0,h+12,1.2,1.2,1.2,ouro)}
  }else if(id==='placa'||id==='placa_esq'){
    const face=id==='placa'?1:-1;
    box(0,0,0,2.65,2.65,17.8,cedro,.38);
    box(0,0,0,3.9,3.35,2.2,0xcf8b58,.28);
    box(0,0,8.2,17,2.86,9.2,0x965237,.71);
    box(0,1.41,9.2,15.8,.56,7.26,0xc97a44,.26);
    box(0,0,17,17.82,3.42,1.14,0xf0bb76,.32);
    for(const k of k2){
      rod([4.77*face,1.96,12.85],[2.13*face,1.96,12.85+2.06*k],.87,creme,7);
      ball(k*6.72,1.76,12.86,.43,.4,.43,ouro,6,4);
    }
    rod([-4.69*face,1.96,12.85],[4.77*face,1.96,12.85],.85,creme,7);
  }else if(id==='caixa_correio'){
    post(0,0,0,1.42,13,cedro);box(0,0,8,15,4,8,mel,1);
    box(0,0,14,16,6,3,ros,1);box(0,2,11,9,1,1,uva);
  }else if(['mesa','bancada','balcao','penteadeira','lavabo','pia','piano'].includes(id)){
    pes(9,4,10);placa(9,22,11,creme);
    if(id!=='mesa')box(0,0,1,21,10,8,id==='piano'?uva:mel,.73);
    if(id==='piano'){box(0,-3,8,21,5,11,uva,.76);for(let i=-7;i<=7;i++)if(i%3)box(i*1.34,1,10.64,.97,3,.52,uva)}
    if(id==='penteadeira')ball(0,-4,17,7,1,8,0x83cfe3);
    if(id==='pia'||id==='lavabo'){post(0,0,10,5,1.2,azul,10,.69);post(0,-4,11,1.1,4,ouro)}
    if(id==='balcao')for(let k of k2)box(k*5,5,2,8,.7,6,creme);
  }else if(['harpa','tenda','pergolado','teatrinho','balanco','arara','cavalete','ombrelone','telescopio'].includes(id)){
    for(let k of k2)rod([k*10,0,0],[k*(['tenda','cavalete','telescopio','ombrelone'].includes(id)?0:10),0,23],1.2,mel);
    if(id==='tenda'||id==='ombrelone')cone(0,0,id==='tenda'?0:17,16,1.35,id==='tenda'?26:7,[ros,creme],10,.7);
    else if(id==='telescopio')rod([-8,0,14],[9,0,25],1.55,azul,10,4);
    else if(id==='cavalete')box(0,1,6,17,1,14,mel,.4,creme);
    else{
     box(0,0,22,23,3,2,cedro);if(id==='balanco'){for(let k of k2)post(k*6,0,6,.55,16,ouro);placa(5,15,9)}
     if(id==='harpa'){for(let j=-4;j<=4;j++)post(j*2,0,0,.24,22,ouro);placa(0)}
     if(id==='arara')for(let i=-1;i<=1;i++)cone(i*6,0,7,4,1,15,cores[i+1]);
     if(['teatrinho','pergolado'].includes(id))for(let k of k2)box(k*8,1,3,5,3,20,id==='teatrinho'?ros:folha,1);
    }
  }else if(['estante','guardaroupa','louceiro','geladeira','lavadora','fogao','fliper','toalhas','teatrinho'].includes(id)){
    const h=['lavadora','fogao','toalhas'].includes(id)?15:23,w=id==='guardaroupa'||id==='estante'?22:16;
    box(0,0,0,w,10,h,mel,1);placa(h,w+2,11);
    box(0,5,1,w-2,1,h-2,creme);
    if(id==='estante'||id==='louceiro'||id==='toalhas'){
      for(let j=0;j<3;j++){const z=j*h/3+1;placa(z,w,13);for(let i=-2;i<=2;i++)box(i*(w-2.4)/5,5.8,z+1.55,(w-3)/5,3.4,h/3-1.8-(i%2)*.36,cores[(i+2+j)%6],.37)}
    }else if(id==='lavadora')ball(0,5.33,7,5.4,2,5,azul);
    else if(id==='fogao'||id==='fliper'){box(0,5.4,3,11,2,h-6,uva,.88);box(0,6.6,h-6,9,.56,1,menta)}
    else{box(0,5.4,1,1,1,h-2,cedro);for(let k of k2)ball(k*2,6,10,1,1,1,ouro)}
  }else if(['banheira','vasoSanitario'].includes(id)){box(0,0,0,24,14,8,creme,3,menta);post(9,0,6,.83,5,ouro)}
  else if(id==='espelho'){ball(0,0,12,8,2,12,mel);ball(0,1.3,12,7,1.53,10,0x94dfed);placa(0);ball(0,-.9,12,6.5,1.4,10,creme);ball(0,-2,12,2,.6,2.6,ros)}
  else if(id==='livros'||id==='torre'||id==='ponte'){for(let i=0;i<4;i++)box(0,0,i*3.23,20-i*3,9,3.23,cores[i],.72)}
  else if(id==='balanca'){post(0,0,0,4,1.4,cedro);post(0,0,1,1,13,ouro);box(0,0,13,18,1,1,mel);for(let k of k2){post(7*k,0,7,.43,6,cedro);cone(k*7,0,5,2,4,2,ouro)}}
  else if(id==='coroa'||id==='manequim'){post(0,0,0,6,3,ouro);roda(6,5,(x,y,j)=>cone(x,y,3,1.8,.12,4,ouro));if(id==='manequim'){cone(0,0,3,7,2,14,ros);post(0,0,16,2,4,creme)}}
  else if(id==='arcoiris'||id==='baloes'){for(let i=0;i<5;i++){const x=i*4.6-9.2,z=13-Math.abs(i-2)*3;rod([0,0,0],[x,0,z],.26,mel);ball(x,0,z,3.1,3.2,4,cores[i])}}
  else if(id==='envelope'){box(0,0,0,18,3,12,creme,.8);for(let k of k2)rod([0,2,5],[k*8,2,11],.49,mel);ball(0,2,5,1.8,1,1.85,ros)}
  else if(id==='joias'){
    post(0,0,0,7,2,cedro);post(0,0,1,6.4,2,ouro);
    post(0,0,2,4.8,9,creme,10,.78);post(0,0,10,6,1,ouro);
    box(0,0,11,13,10,3,uva,1);box(0,0,13,13,10,1,ouro,.4);
    box(0,-4,14,12,2,6,0xb62d52,.68);
    for(const i of [-1,0,1]){ball(3.55*i,1,15,2.2,2.1,i?2.4:3.6,[menta,ros,azul][i+1],6,4);ball(3.55*i-.7,2.5,i?16:17,.53,.5,.54,creme)}
  }
  else if(id==='presente'||id==='bau'){
    const cor=id==='bau'?cedro:ros;box(0,0,0,16,12,10,cor,.89);box(0,0,8,17,13,3,shade(cor,.23),.94);
    box(0,0,0,3,13.5,11.3,ouro);if(id==='presente')for(let k of k2)ball(k*2,0,12,2.5,1.8,1.6,ouro);
  }else return null;
  return m;
 }
 const urls=new Map();
 function url(id){
   if(!urls.has(id)&&/^(letra_|estrela_[0-9])/.test(id)){
     const el=document.createElement('canvas');el.width=el.height=300;
     const c=el.getContext('2d'),letter=id.startsWith('letra_');
     c.scale(2,2);if(letter){
       c.fillStyle='#b66541';c.beginPath();c.roundRect(6,11,138,135,28);c.fill();
       c.fillStyle='#ffdb8c';c.beginPath();c.roundRect(6,4,138,131,27);c.fill();
     }else{
       if(id.endsWith('apagada'))c.filter='saturate(.22) brightness(1.45)';
       fit(c,model('estrela',0),75,75,149,149);c.filter='none';
     }
     c.font='900 '+(letter?90:58)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#753350';
     c.fillText(id.split('_')[1].toUpperCase(),75,letter?76:85);
     urls.set(id,el.toDataURL?.()||'');
   }
   if(!urls.has(id)){
    const im=model(id);
    const sprite=im?.large&&Math.max(im.width,im.height)<218?im.large(256):im;
    urls.set(id,sprite?.toDataURL?.('image/png')||'');
   }
   return urls.get(id);
 }
 function fit(c,im,x,y,w,h){
   if(!im)return;
   if(im.large&&Math.max(w,h)>54){
     const a=c.getTransform?.();
     const target=Math.min(w/im.w,h/im.h)*Math.max(im.w,im.h)*(a?Math.hypot(a.a,a.b):1);
     if(target>Math.max(im.width,im.height)*1.04)im=im.large(target);
   }
   const k=Math.min(w/im.w,h/im.h);
   c.drawImage(im,x-im.w*k/2,y-im.h*k/2,im.w*k,im.h*k);
 }
 // Cada muda é renderizada uma vez por fase. A fruta nasce no pé.
 function plant(kind,stage){
   return get('horta26'+kind+stage,()=>{
     const m=mesh(Vista.angle),{rod,ball,cone,post}=m;
     m.sun=true;
     const greens=[0x28733c,0x549b30,0x7bc53a];
     const high=kind==='milho'||kind==='girassol',h=(high?1.9:1.23)*(1+stage*2.4);
     cone(0,0,0,5.25,3.5,1.64,0x91452a,8,.66);
     if(!stage){ball(0,0,1.74,1.56,1.3,.83,0xf3d681);return m}
     post(0,0,0,.72,h,greens[0],7);
     for(let j=0;j<stage*2+2;j++){
       const a=j*2.38,r=3+stage-.24*j,u=r*Math.cos(a),v=r*Math.sin(a),z=1.4+j*.55*h/(2*stage+2);
       rod([0,0,z],[u,v,z+2],1.78,greens[j%3],6,.54);
       ball(u*.75,v*.75,z+1.7,1.55,1.47,1.3,greens[j%3],6,3);
     }
     if(stage===3){
       if(kind==='girassol'){
         for(let j=0;j<11;j++){
           const u=3.76*Math.cos(j*tau/11),v=3.76*Math.sin(j*tau/11);
           ball(u,v*.45,h+v*.9,1.55,1.46,1.56,j%2?0xffda19:0xffb800,6,3);
         }
         ball(0,.85,h+.7,2.99,2.48,2.79,0x68391c);
       }else if(kind==='abobora'){
         for(let j=0;j<8;j++)ball(2.88*Math.cos(j*pi/4),2.88*Math.sin(j*pi/4),4,2.88,2.9,4.1,j%2?0xfc7f09:0xff9211,7,4);
         rod([0,0,6],[1,.2,10],.89,0x668537);
       }else if(kind==='cenoura'){
         for(const s of [-1,1]){
           cone(2.06*s,2.15,.3,1.22,2.27,4,0xff7d0b,7);
           for(let j=-1;j<=1;j++)rod([s*2,2,4],[s*2+j*2,2+j%2,9-j*j],1.19,greens[j+1],6,.46);
         }
       }else if(kind==='milho'){
         for(const s of [-1,1])rod([0,0,5],[s*3,1,12],1.99,0xffcc12,7,.89);
         for(const s of [-1,0,1])rod([0,0,14],[s*2,0,18-s*s],.55,0xffec80);
       }else for(let j=-1;j<=1;j++){
         const x=j*3.7,y=j?1.77:3.55,z=j===1?4:j===0?5.5:6.5;
         if(kind==='tomate')ball(x,y,z,2.52,2.46,2.35,0xf33524,7,4);
         else cone(x,y,z-2.45,.4,2.34,4.4,0xe61132,8);
         cone(x,y,z+1.87,1.77,.33,1,0x69ba2f,6);
       }
     }
     return m;
   },3);
 }

 return {model,url,fit,plant};
})();
