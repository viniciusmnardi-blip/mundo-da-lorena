// Bonecos articulados. Uma pose é compartilhada por todos os quadros iguais.
const Bonecos=(()=>{
 const {mesh,get,pi,shade}=Volume,iv=0xfff1da,ouro=0xffc453,olho=0x422536;
 const cabelo={mel:0x88512f,loiro:0xe9ad54,preto:0x332038,castanho:0x5a342b,ruivo:0xc54c2c,rosa:0xf784a8,azul:0x5599ed,lilas:0xa17adc};
 const cores={vermelho:0xb32951,rosa:0xf67db0,lilas:0x9d77eb,azul:0x499eee,amarelo:0xffbd35,verde:0x47c49e,branco:iv,dourado:ouro,noite:0x404493,marrom:0x885239,prata:0xa7bada};
 function person(id,l={},yaw=0,f=0,a=''){
  const t=l.traje||'lorena',d=({pijama:0x9287e4,conchas:0xffe5bf,mar:0x309cb0,lua:0x6760c1,rosas:0xf05293,jardineira:0x3b80bd})[t]||cores[l.dressColor]||0xbf447b,h=cabelo[l.hairColor]||0x63372d;
  return get('boneco'+JSON.stringify([id,l,yaw,f,a]),()=>{
    const m=mesh(yaw),{group,ball,rod,box,cone,post}=m;
    const pele=[0xffc092,0xf5ad7c,0xd4855f,0xa8644a,0x834436][l.skin]||0xffbc90;
    const s=cores[l.shoes]||0x9b3255,cor=shade(d,.39),preto=0x393351;
    const menino=['nilo','teo','lino','jardineiro','carteiro','maestro','pintor','marceneiro'].includes(id),rainha=id==='rainha',tranca=l.hair==='trancas',pijama=t==='pijama',sentada=a==='sit',dorme=a==='lie',anda=[0,1,.35,-1,-.35][f]||0;
    const luxo=['rosas','lua','mar'].includes(t)||rainha,vestido=!(menino||l.dress==='macacao'||pijama||t==='jardineira'||a==='swim');
    const abaixa=a==='act'?1.2+Math.abs(anda)*2:0;
    function laco(x,y,z,r,c){
      for(const k of [-1,1])rod([x,y,z],[x+k*r,y,z+.22*r],r*.26,c,7,r*.68);
      ball(x,y+.44*r,z,r*.42,r*.32,r*.45,ouro);
    }
    group(0,0,dorme?6:(sentada?-3:0),0,()=>{
      for(const k of [-1,1]){
        const v=k*anda,end=[k*1.95,sentada?6:v*2.35,sentada?4.6:1+Math.max(v,0)*1.5];
        rod([k*1.65,0,8.2],end,1.3,vestido?iv:pijama?cor:preto);
        ball(end[0],end[1]+.56,end[2],1.65,2.12,1.24,s);
        if(!menino)ball(end[0],end[1]+1.65,end[2]+.65,.7,.6,.45,ouro);
      }
      group(0,sentada?1:0,(sentada||dorme?7:8.45)-abaixa,0,()=>{
        if(vestido){
          const r=luxo||l.dress==='longo'?7.7:l.dress==='curto'?5.55:6.2,colors=l.dressColor==='arcoiris'?[0xfa6e90,ouro,0x80d787,0x41c5fa,0xb487ff]:[d,shade(d,.13)];
          cone(0,0,-3.2,r,r-.45,1,iv,14,.83);
          cone(0,0,-2.65,r+.12,3,5.9,colors,14,.85);
          cone(0,0,-2.45,r+.1,r-.22,.48,ouro,14,.85);
          if(luxo||l.dress==='babado')cone(0,0,-1,r-.66,3.3,3.7,cor,14,.88);
        }
        cone(0,0,.1,3.8,3.25,6.1,d,10,.84);
        post(0,0,1.9,3.78,1,menino?preto:ouro,10,.86);
        if(!menino)laco(0,3.27,2.5,1.72,cor);
        if(t==='conchas'||luxo)for(let j=-2;j<=2;j++){
          const a=j*.52;
          ball(Math.sin(a)*5.6,Math.cos(a)*4.87,-.8,.65,.55,.78,t==='conchas'?0xd48447:ouro);
        }
        if(l.acc==='colar'||rainha)ball(0,3.05,4.45,.8,.55,.9,ouro);
        if(l.acc==='bolsa'||id==='carteiro'){
          rod([-3,2,6],[3,3,.7],.38,0x8d493b);
          box(3.5,3,-1.9,4.3,2,3.8,0xb55c3b,.6,ouro);
        }
        if(id==='fada'||l.acc==='asas')for(const k of [-1,1])ball(k*5,-4,6,4,1.3,6,0x9de9ff);
        for(const k of [-1,1]){
          const ativo=a==='act'||a==='carry'||a==='fish'||a==='swim';
          const mao=[k*(ativo?3.7:5.55),ativo?6:sentada?3:.45-k*anda*2.45,ativo?3+anda:sentada?1.3:.08];
          rod([k*3,0,5],mao,1.22,pele);
          ball(k*3.8,ativo?1.4:0,5,1.95,2,1.98,cor);
          ball(...mao,1.42,1.46,1.55,pele);
        }
        if(l.acc==='mochila')box(0,-4,-1,9,4,7,0x577aba,1.5);
        if(l.acc==='capa')cone(0,-4,-5,6,3,10,0x99204a,8,.53);
        if(l.acc==='varinha'){rod([5.4,0,0],[9,2,9],.4,ouro);ball(9,2,9,1.7,1.7,1.7,ouro)}
        if(a==='fish')rod([3,5,2],[4,16,14],.54,0x9d6041,6,.2);
        if(a==='act'){rod([4,5,4],[4,9,-3],.53,0x854631);box(4,9,-5,3,1,3,0x87adc3,.4)}
        // A cabeça, o cabelo e os acessórios compartilham o pivô do pescoço.
        const infantil=['lorena','rosa','lua','bia','lino'].includes(id);
        const cabeca=infantil ? .79 : .75;
        post(0,0,5,1.79,3.56,pele,9);
        if(vestido)for(const k of [-1,1])ball(k*1.6,2.6,5.4,1.8,.88,1.32,iv,7,4);
        group(0,0,11.87,0,()=>{
          ball(0,-1.75,.7,8.6,7.68,8.55,h,14,9);
          ball(0,1.2,-.4,7.71,6.98,7.55,pele,16,10);
          if(l.hair==='coque')ball(0,-4,7,5.3,5.3,5.6,h);
          if(l.hair==='longo')for(let k of [-1,1])ball(k*6,-3,-4,2.8,3.7,8.2,h);
          if(l.hair==='rabo')ball(1,-4,6,4.3,4.8,5,h);
          if(!menino&&!tranca&&l.hair!=='curto'){
            ball(0,-6,2,5.85,4.48,5.2,h);
            if(l.hair!=='coque')ball(0,-7.5,-3.4,5.2,4.7,6.6,h);
            if(l.hair!=='coque')ball(.6+anda,-7.9,-7,4,3.45,3.8,shade(h,.09));
          }
          for(const k of [-1,1]){
            ball(k*7.44,1.55,-1.9,1.28,1.26,1.76,pele);
            ball(k*7,2.8,1.7,1.38,2.16,menino?2.5:4.3,h);
            if(tranca)for(let j=0;j<4;j++)ball(k*(7.5+.34*(j%2)),0,-3-j*2.35,1.9,2,2.2,j===3?d:h);
            if(!menino)ball(k*7.8,2.55,-3,.65,.52,.7,ouro);
            if(l.acc==='oculos'){
              for(let j=0;j<12;j++){
               const pt=n=>[k*3+2.56*Math.cos(n*pi/6),8.24,-.7+2.55*Math.sin(n*pi/6)];
               rod(pt(j),pt(j+1),.23,preto);
              }
              rod([0,8.2,0],[k*.68,8.2,0],.25,preto);
            }
            if(dorme||a==='blink'){
              rod([k*2.05,7.9,-1],[k*4.25,7.05,-1.16],.28,olho);
            }else{
              ball(k*3,7.48,-.84,1.25,.77,1.8,olho,10,7);
              ball(k*3-.26,8.16,-.16,.44,.32,.5,0xfffdf5);
              ball(k*3+.2,8.04,-1.65,.49,.27,.29,0xbd7952);
            }
            ball(k*4.7,6.12,-2.56,1.24,.5,.64,0xf5857c);
            rod([0,7.74,-3.42],[k*1.32,7.7,-2.91],.27,0x9c3a46);
          }
          for(let j=-3;j<=3;j++){
            const x=j*1.91;
            ball(x,5.3-j*j*.22,4.39+Math.abs(j)*.01,2.08,2.43,menino?2.4:3.6-(j%2)*.2,j%2?h:shade(h,.055),8,6);
          }
          ball(0,.2,6.1,7.36,6.8,3.4,h,12,6);
          if(l.crown==='chapeu'||['fazendeira','jardineiro','carteiro','pintor','confeiteira'].includes(id)){
            const cap=id==='carteiro'?0x4985cb:id==='confeiteira'?iv:id==='pintor'?0xcd4054:0xedb558;
            post(0,0,6.9,9.98,1,cap,14);cone(0,0,7.7,7.7,5,3.55,cap);
            post(0,0,8.32,7.38,.85,d);
          }else if(l.crown==='unicornio'){cone(0,3,8,1.79,.05,5.83,ouro)}else if(rainha||luxo||l.crown==='coroa'||l.crown==='tiara'){
            post(0,1,8,4.54,1.6,ouro);
            for(let j=0;j<6;j++)cone(Math.cos(j*pi/3)*3.92,1+Math.sin(j*pi/3)*3.92,9,1.15,.23,2.76,ouro);
            ball(0,5.21,9,1,.6,1,d);
          }else if(l.crown==='flores'){
            for(let j=-2;j<=2;j++)ball(j*2.74,5,7-j*j*.32,1.57,1.38,1.46,j%2?iv:0xff829c);
          }else if(!menino&&l.crown!=='nada')laco(4,2,8.33,l.crown==='laco'?3.54:2.74,d);
        },cabeca,.38);
      },1,a==='act'?-.38:0);
    },1,dorme?pi/2:0);
    return m;
  },6);
 }

 function pet(id,yaw=0,f=0){
  return get('pet'+id+yaw+':'+f,()=>{
   const m=mesh(yaw),{ball,cone,rod,group}=m,dog=id==='cachorro',fox=id==='raposa',deer=id==='cervo',cat=id==='gato',cow=id==='vaca',uni=id==='unicornio',bunny=id==='coelho',owl=id==='coruja',bird=owl||id==='pato'||id==='galinha',gold=0xff9c32;
   const c=dog?0xf5b05d:cat||fox?0xee803d:deer||owl?0xaf714e:iv,b=dog?0x99532f:uni?0xef7cbb:fox||cow?olho:shade(c,-.36);
   group(0,0,0,0,()=>{
    ball(0,-1.5,5,4.55,6.8,4,c);
    if(dog)ball(0,2,6,4.47,1.7,3.95,0xdf3b48);
    if(cow)ball(2,-3,7.1,2.68,3.24,2.1,b);
    if(!bird)rod([0,-6,6],[f?2:-2,-9,9],1.34,c,6,fox||uni?2.5:.9);
    for(const k of [-1,1]){
      if(bird)ball(k*3.9,-2,5.5+f,1.45,3.32,2.55,shade(c,-.09));
      else ball(k*2.6,-4+(f?k:-k),2,1.4,1.54,2,b);
      ball(k*2.55,1+(f?-k:k),1.76,1.38,1.59,1.72,bird?gold:b);
    }
    group(0,bird?2.5:4,9+f*.4,0,()=>{
     ball(0,0,0,5.65,4.73,5.1,c,10,6);
     for(const k of [-1,1]){
      if(!bird||owl){
       if(bunny||deer)ball(k*3.14,-.8,5,1.57,1.43,bunny?5.18:2.64,c);
       else if(dog)ball(k*5.17,.9,.4,1.94,2.9,4.52,b);
       else cone(k*3.54,0,2,2.33,.16,4.63,b,6);
       if(bunny)ball(k*3.14,.34,6,.83,.5,3.13,0xffa2ab);
       if(deer)rod([k*2,-1,3],[k*2.5,-1,8.58],.52,b);
      }
      if(owl)ball(k*2.3,3.7,.2,2.35,1,2.49,iv);
      ball(k*2.31,owl?4.53:4.12,.2,.87,.61,1.29,olho);
      ball(k*2.31-.1,owl?5.08:4.65,.74,.28,.19,.31,iv);
     }
     if(uni){cone(0,1,4,1.36,.03,5,ouro);ball(0,-1,4.16,3.44,2.45,1.5,b)}
     if(id==='galinha')for(let j=-1;j<=1;j++)ball(j*1.15,0,4.85,1,1,1.22,0xe34848);
     if(dog){ball(0,4.74,-1.47,2.72,1.99,1.85,iv);ball(0,6.5,-.83,1.22,.88,.89,olho)}
     else ball(0,4.67,-1.3,cow||uni?3:bird?1.93:.91,bird?2:1.13,cow||uni?1.65:.82,bird?gold:cow||uni?0xf597a0:olho);
     if(cow||uni)for(const k of [-1,1])ball(k*1.4,5.6,-1.42,.36,.22,.42,b);
    },1,.44);
   },cow||uni||deer?1.32:bird?.79:.88);
   return m;
  },8);
 }
 return {person,pet};
})();
