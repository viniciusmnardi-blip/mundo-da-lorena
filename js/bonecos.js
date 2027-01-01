// Bonecos articulados. Uma pose é compartilhada por todos os quadros iguais.
const Bonecos=(()=>{
 const {mesh,get,pi,shade}=Volume,iv=0xfff1da,ouro=0xffc453,olho=0x422536;
 const cabelo={cinza:0xc2b8ac,prata:0x766f73,cafe:0x382732,mel:0x88512f,loiro:0xe9ad54,dourado:0xcf9550,preto:0x332038,castanho:0x5a342b,ruivo:0xc54c2c,rosa:0xf784a8,azul:0x5599ed,lilas:0xa17adc};
 const cores={vermelho:0xb32951,rosa:0xf67db0,lilas:0x9d77eb,azul:0x499eee,amarelo:0xffbd35,verde:0x47c49e,branco:iv,dourado:ouro,noite:0x404493,marrom:0x885239,prata:0xa7bada};
 // A mesma coleção aparece nas mãos do Romeu e no tabuleiro.
 const tinies46=[[0x1f69bd,0xffbb31],[0x322c4e,0x46e1c1],[0xa061d1,0xff816e],[0x159da8,0xffdf55]];
 function mini46(m,i,pose){
   const {ball,cone,post,rod,box,face,group}=m;
   const [tint,trim]=tinies46[i],dark=shade(tint,-.42),light=0xfff9e6;
   // Capa aberta em gomos e capacetes diferentes para reconhecer pelo contorno.
   for(let j=-2;j<2;j++){
     const pt=(j,top)=>[j*(top?.48:1.01),top?-.68:-1.56-.15*Math.cos(j*2),top?5.02:1.97+.17*Math.sin(j*3)];
     face([pt(j,true),pt(j+1,true),pt(j+1,false),pt(j,false)],shade(trim,j%2?-.09:.05));
   }
   cone(0,0,2.3,1.04,1.41,2.72,tint,10,.63);
   post(0,0,2.81,1.21,.41,trim,10,.68);
   for(const k of [-1,1]){
     const raised=k===(i%2?1:-1),h=[k*(raised?2.3:1.79),.5,raised?5.9+.43*pose:3.29-.33*pose];
     rod([k*.63,0,2.46],[k*.74,0,.78],.49,dark);
     ball(k*.74,.23,.52,.64,.86,.55,trim);
     post(k*.74,0,.48,.58,.98,trim,8);
     rod([k*1.08,0,4.32],h,.47,tint);
     ball(...h,.57,.59,.62,trim);
     ball(k*1.18,0,4.6,.64,.73,.58,trim);
   }
   group(0,.86,4.1,0,()=>box(0,0,-.48,.96,.26,.96,trim,.09),1,0,pi/4);
   group(0,0,6.96,-.13*pose,()=>{
     ball(0,0,0,2.06,1.91,2.04,tint,12,7);
     if(i===0){
       for(let j=0;j<3;j++)rod([0,1.39-j*1.13,1.13],[0,.71-j*1.13,2.14+.42*j],.46,trim,6,.14);
     }
     if(i===3)post(0,0,.98,1.94,.45,trim,12);
     for(const k of [-1,1]){
       if(i===1)cone(k*1.12,-.34,.92,.78,.17,1.78,tint,7);
       if(i===2)ball(k*1.11,-.22,1.72,.51,.6,1.63,trim);
       if(i===3)for(let j=0;j<2;j++)rod([k*1.59,0,.18-.86*j],[k*2.73,-.42,1.27-.97*j],.51,trim,6,.06);
       ball(k*1.94,0,-.15,.32,.68,.75,trim);
     }
     ball(0,1.34,-.11,1.98,.78,1.19,trim,12,6);
     ball(0,1.52,-.13,1.76,.79,.96,0x292644,12,6);
     for(const k of [-1,1]){
       ball(k*.73,2.27,-.02,.33,.15,.53,light);
       ball(k*1.09,1.97,-.54,.25,.12,.13,0xffab87);
     }
   },1,.34);
 }
 function heroi46(i,yaw=0,pose=0){
   return get('mini46/'+i+'/'+yaw+'/'+pose,()=>{
     const m=mesh(yaw);mini46(m,i,pose);return m;
   },12);
 }
 function person(id,l={},yaw=0,f=0,a='',gaze=null){
  const conjuntos={coral:0xff765f,marinheira:0x2472b0,lima:0xbcd744,moletom:0xa685cc,jeans:0x499bd4,
   jardim:0xcf5675,simples:0xffdfab,poa:0xe45154,bailarina:0xee9ed4,gala:0x8b3881,
   aurora:0xffb330,nevasca:0x62d5f3,bosque:0x279b83,capa:0xffc339};
  const t=l.traje||'lorena',d=l.cor||conjuntos[t]||({pijama:0x9287e4,conchas:0xffe5bf,mar:0x309cb0,lua:0x6760c1,rosas:0xf05293,jardineira:0x3b80bd})[t]||cores[l.dressColor]||0xbf447b,h=cabelo[l.hairColor]||0x63372d;
  return get('boneco'+JSON.stringify([id,l,yaw,f,a,gaze?.turn,gaze?.lift]),()=>{
    const m=mesh(yaw),{group,ball,rod,box,cone,post}=m;
    const pele=[0xffc092,0xf5ad7c,0xd4855f,0xa8644a,0x834436][l.skin]||0xffbc90;
    const s=({tenis:0x2ebba9,botas:0xf7bf38,bota:0x7f4950})[l.shoes]||cores[l.shoes]||0x9b3255,cor=shade(d,.39),preto=0x393351;
    const menino=l.boy||['nilo','teo','lino','jardineiro','carteiro','maestro','pintor','marceneiro'].includes(id),rainha=id==='rainha',tranca=l.hair==='trancas',pijama=t==='pijama',sentada=a==='sit'||a==='eatSeat',dorme=a==='lie',anda=[0,1,.35,-1,-.35][f]||0;
    const vitrine=a==='peca',luxo=['rosas','lua','mar'].includes(t)||rainha;
    const banho=id==='lorena'&&t==='banho42'&&a==='swim',marinho=0x266b98;
    const vestido=!(menino||l.dress==='macacao'||a==='swim')&&['lorena','rosas','lua','mar','conchas','bailarina'].includes(t);
    const curto=['coral','marinheira','lima','poa','aurora','bosque'].includes(t);
    const casaco=['capa','nevasca','gala','moletom'].includes(t),alcas=['jardineira','jardim','bosque'].includes(t);
    const calca=({coral:0x39babb,marinheira:0x245690,lima:0x477491,jeans:0x315285,moletom:0x594390,
      pijama:0x7770be,simples:0xb17d59,aurora:0x8c2c48,bosque:0x8e6546,capa:0x426c8b,nevasca:0x344d81})[t]||d;
    // Mãos, cabeça e pés têm ciclos próprios. Uma ação em pé não inicia um passo.
    const passo=a||l.pad?0:anda;
    const eating=a==='eat'||a==='eatSeat',bite=eating?[0,.2,1,.84,0][f]||0:0;
    const romeu=id==='romeu',japa=id==='japa',dj=id==='matheus'||id==='barbara',onDeck=dj&&a==='dj',pit=japa&&a==='pit';
    const lime=0x95e958,violet=0x9d55e5,cobalt=0x183e91,turq=0x51eddb;
    const toddler=id==='max'||romeu,chef=id==='jo'||l.chef,pilot=id==='alexandre';
    const apron=l.apron||({jo:0xd96072,juh:0x56a081,le:0xca5686,mariana:0x367b87})[id];
    const abaixa=a==='act'?1.2+Math.abs(anda)*2:0;
    function laco(x,y,z,r,c){
      for(const k of [-1,1])rod([x,y,z],[x+k*r,y,z+.22*r],r*.26,c,7,r*.68);
      ball(x,y+.44*r,z,r*.42,r*.32,r*.45,ouro);
    }
    group(0,0,dorme?6:(sentada?-3:0),0,()=>{
      for(const k of [-1,1]){
        const v=k*passo,end=[k*(toddler?2.42:1.95),sentada?6:v*2.35,sentada?4.6:1+Math.max(v,0)*1.5];
        if(!vitrine&&dj){
          rod([k*1.67,0,7.52],end,1.27,pele);
          rod([k*1.64,0,9.04],[k*1.82,end[1]*.52,4.96],1.98,iv,10,1.81);
          rod([k*1.82,end[1]*.52,4.96],[k*1.78,end[1]*.48,5.69],1.88,0xffdebb,10);
        }else if(!vitrine&&(japa||romeu)){
          if(pit){
            end[0]=k===1?.95:-2.08;
            end[1]=k===1?2.85:1.47;
          }
          rod([k*1.61,0,9.1],end,1.88,romeu?cobalt:d,9,1.51);
          if(japa){
            rod([k*3.15,0,8.59],[end[0]+k*1.36,end[1],1.69],.46,violet);
            rod([k*2.75,1.15,8.51],[end[0]+k*1.05,end[1]+.98,4.83],.24,lime);
            post(end[0],end[1],1.35,1.61,.72,iv,10);
          }
        }else if(banho){
          rod([k*1.69,0,6],end,1.3,pele);
          rod([k*1.65,0,9.5],[k*1.89,0,4.9],1.97,marinho,10,1.94);
          post(k*1.89,0,4.9,2,.53,cor,10);
        }else if(!vestido&&id==='lorena'&&a!=='swim'){
          if(curto&&!vitrine)rod([k*1.65,0,8.2],end,1.25,pele);
          const cuff=curto?[k*1.89,end[1]*.6,5.1]:end;
          rod([k*1.65,0,8.62],cuff,1.88,calca,10,curto?1.91:1.46);
          rod(cuff,[cuff[0],cuff[1],cuff[2]+.7],curto?1.97:1.55,shade(calca,.35));
          if(t==='poa'||pijama)for(let j=0;j<3;j++)ball(k*(1.3+j%2*.93),1.86,6+j,.39,.32,.39,iv);
        }else if(!vitrine)rod([k*1.65,0,8.2],end,1.3,vestido?iv:preto);
        if(vitrine)continue;
        ball(end[0],end[1]+.56,end[2],1.65,2.12,1.24,japa?lime:s);
        if(japa){
          box(end[0],end[1]+.49,end[2]-.81,3.11,3.96,.69,violet,.35);
          for(const y of [1.11,1.72])box(end[0],end[1]+y,end[2]+.81,1.74,.35,.29,iv);
        }
        if(l.shoes==='tenis'){box(end[0],end[1]+.6,end[2]-.74,3.1,4.05,.78,iv,.3);
          for(const y of [.47,1.2])box(end[0],end[1]+y,end[2]+1.1,1.62,.35,.3,iv)}
        if(['botas','bota'].includes(l.shoes)){post(...end,1.47,2.94,s,9);post(end[0],end[1],end[2]+2.64,1.63,.67,iv,9)}

        if(!menino)ball(end[0],end[1]+1.65,end[2]+.65,.7,.6,.45,ouro);
      }
      group(0,sentada?1:0,(sentada||dorme?7:8.45)-abaixa,0,()=>{
        if(vestido){
          const r=t==='bailarina'?8.8:luxo||l.dress==='longo'?7.7:l.dress==='curto'?5.55:6.2,colors=t==='lorena'&&l.dressColor==='arcoiris'?[0xfa6e90,ouro,0x80d787,0x41c5fa,0xb487ff]:[d,shade(d,.13)];
          cone(0,0,-3.2,r,r-.45,1,iv,14,.83);
          cone(0,0,-2.65,r+.12,3,5.9,colors,14,.85);
          cone(0,0,-2.45,r+.1,r-.22,.48,ouro,14,.85);
          if(luxo||['bailarina','gala'].includes(t)||l.dress==='babado')cone(0,0,-1,r-.66,3.3,3.7,cor,14,.88);
        }
        const shirt=alcas||t==='jeans'||t==='poa'?iv:d;
        cone(0,0,.1,3.8,3.25,6.1,shirt,10,.84);
        if(banho){
          // Top esportivo largo sobreposto ao cós alto do short de banho.
          cone(0,0,-1.82,3.94,3.83,3.09,marinho,12,.87);
          post(0,0,1.12,3.88,.45,iv,12,.87);
          post(0,0,1.57,3.77,.4,cor,12,.87);
          for(let j=0;j<5;j++)ball(.68*Math.sin(j*1.26),3.11,4.52+.68*Math.cos(j*1.26),.45,.31,.46,iv);
          ball(0,3.35,4.52,.48,.32,.46,ouro);
        }
        if(romeu){
          // Capa com pregas e barra dourada. Só a ponta balança ao levantar as mãos.
          for(let j=-3;j<3;j++){
            const edge=(k,u)=>[k*(1.14+1.26*u)+.35*anda*u,-2.16-u*(3.72+.48*Math.cos(k*3)),5.73-u*(10.31-.2*k*k+.74*anda)];
            for(const [a,b,tone] of [[0,.93,j%2?0x2760ce:0x224497],[.93,1,ouro]]){
              m.face([edge(j,a),edge(j+1,a),edge(j+1,b),edge(j,b)],tone);
            }
          }
          post(0,0,.32,3.93,1.04,ouro,12,.92);
          box(0,3.48,.17,2.12,.9,1.4,iv,.17);
          for(const k of [-1,1])ball(k*3.01,2,5.36,.76,.89,.81,ouro);
          group(0,3.05,3.67,0,()=>{
            box(0,0,-1.68,3.36,.48,3.36,iv,.23);
            box(0,.21,-1.2,2.4,.58,2.4,ouro,.18);
          },1,.06,pi/4);
        }else if(japa){
          // Macacão com pala colorida, zíper e distintivo quadriculado.
          post(0,0,5.68,3.23,.9,lime,12,.9);
          post(0,0,.12,3.91,1.14,violet,12,.9);
          box(0,3.07,1,.51,.65,4.9,iv,.16);
          for(const k of [-1,1]){
            rod([k*2.99,1.42,5.7],[k*.32,3.31,3.8],.63,violet);
            rod([k*2.91,1.62,4.79],[k*.32,3.36,3.1],.27,lime);
          }
          for(let i=0;i<3;i++)for(let j=0;j<2;j++)box(-2.39+.64*i,3,1.47+.65*j,.66,.72,.67,(i+j)%2?iv:0x28263d);
        }else if(id==='matheus'){
          post(0,0,.1,3.8,.49,iv,12,.89);
          for(let j=0;j<3;j++)post(0,0,2.3+j*.67,3.79-.08*j,.52,[0xffb45b,0xffd485,iv][j],12,.89);
          box(-1.62,3.26,2.09,1.84,.61,2.1,0x2d6d75,.23);
          ball(-1.45,3.81,3.33,.43,.22,.45,turq);
        }else if(id==='barbara'){
          post(0,0,.25,3.88,.72,0xbd8054,12,.88);
          for(const k of [-1,1])rod([0,3.26,3.57],[k*2.07,2.18,5.61],.18,ouro);
          ball(0,3.46,3.53,.55,.39,.61,iv);
          box(0,3.32,.14,1.55,.54,1.01,ouro,.19);
        }else if(vestido||id!=='lorena')post(0,0,1.9,3.78,1,menino?preto:ouro,10,.86);
        if(!menino&&vestido)laco(0,3.27,2.5,1.72,cor);
        if(alcas){
          post(0,0,-.28,3.96,2.18,d,12,.89);
          box(0,2.68,2.23,5,1.3,3.6,d,.66);
          for(const k of [-1,1]){
            rod([k*2.52,1.4,6.24],[k*1.73,3,3.73],.64,d);
            ball(k*1.78,3.54,3.67,.46,.38,.44,ouro);
          }
          box(0,3.38,1.41,3.39,.78,1.85,cor,.5);
          if(t==='jardim')for(let j=0;j<5;j++)ball(.68*Math.cos(j*1.26),3.89,1.44+.68*Math.sin(j*1.26),.4,.32,.4,iv);
        }
        if(casaco){
          cone(0,0,t==='capa'?-2.5:-.7,t==='capa'?5.35:4.35,3.76,t==='capa'?8.5:6.9,d,12,.91);
          if(t==='nevasca'||t==='moletom')ball(0,-2.58,5.25,5.69,3.31,3.62,cor);
          if(t==='nevasca')for(const z of [0,1.68,3.36])post(0,0,z,4.37-z*.07,1.43,cor,12,.92);
          if(t!=='moletom')for(const z of [.5,2.2,3.9])ball(0,4.08-z*.1,z,.48,.44,.48,ouro);
          if(t==='gala')for(const k of [-1,1])rod([k*2.88,2.6,5.87],[0,3.95,1.95],1.02,iv,6,.18);
        }
        if(t==='aurora'||t==='jeans'||t==='poa'||t==='simples'||pijama){
          post(0,0,.18,3.94,.67,t==='aurora'?iv:calca,10,.9);
          if(t==='aurora')rod([-.6,3.1,4.4],[.2,3.36,1.66],.42,iv);
          else if(t==='poa')laco(0,3.13,3.84,1.95,d);
          else for(let j=0;j<3;j++)ball(0,3.2,1.58+j*1.44,.39,.33,.4,pijama?iv:ouro);
        }
        if(t==='conchas'||luxo)for(let j=-2;j<=2;j++){
          const a=j*.52;
          ball(Math.sin(a)*5.6,Math.cos(a)*4.87,-.8,.65,.55,.78,t==='conchas'?0xd48447:ouro);
        }
        if(['coral','marinheira','lima','moletom','capa'].includes(t)){
          for(let j=0;j<3;j++)post(0,0,2.88+j*1.16,3.75-.1*j,.52,t==='capa'?0xed8341:iv,12,.87);
          if(t==='moletom')box(0,3.89,1.16,4.98,.92,2.07,cor,.72);
        }
        if(luxo||t==='bailarina'){
          for(let j=0;j<12;j++){
            const an=j*pi/6,R=luxo?7.32:5.95,X=Math.cos(an)*R,Y=Math.sin(an)*R*.86;
            if(luxo)for(let i=0;i<4;i++)ball(X+.58*Math.cos(i*1.57),Y,-1.75+.55*Math.sin(i*1.57),.44,.48,.5,iv,5,3);
            if(t==='bailarina')laco(X,Y,-1.7,1.38,0xffafd0);
            else ball(X,Y,-1.78,.68,.68,.66,t==='poa'?iv:ouro,6,3);
          }
        }
        if(l.neck&&l.neck!=='nada'){
          for(let k=-3;k<=3;k++)ball(k*.87,3.16-.11*k*k,4.36+.13*k*k,.44,.45,.48,iv);
          ball(0,3.54,4.1,.96,.73,1.08,l.neck==='flor'?0xf75586:0x459eee);
        }
        if(apron){
          for(const k of [-1,1])rod([2.68*k,1.8,5.6],[1.82*k,3.45,2.14],.52,apron,6);
          box(0,3.06,.2,5.24,1.22,4.4,apron,.54);
          if(vestido)box(0,4.06,-2.9,7.1,1.28,4.3,apron,.5);
          ball(0,vestido?4.74:3.66,vestido?-1.32:1.91,1.64,.31,1.1,iv);
          if(id==='juh'){
            rod([0,4,.8],[-1,4,2.55],.38,0x72df7f,5);
            rod([0,4,.8],[1,4,2.07],.39,0x96dc50,5);
          }
        }
        if(id==='vi'||id==='airton'){
          for(const k of [-1,1]){
            box(k*2,2.41,.4,1.24,1.09,5.65,id==='vi'?ouro:0x5983b8,.28);
            box(k*2,2.6,1,1.29,1.1,.86,iv);
          }
        }
        if(pilot||id==='vini')for(const k of [-1,1])rod([k*2.55,2,5.77],[k*.88,3.4,4.7],.5,pilot?0x52cbd0:0xdbbf77,5);
        if(l.max)for(let j=0;j<4;j++)post(0,0,1+j*1.3,3.8-.1*j,.46,iv,12,.87);
        if(l.xadrez)for(const j of [-1,0,1]){
          box(j*1.79,2.99,1,1,.4,4.6,0x534161);
          box(0,3.09,1.22+j*1.5,5.37,.37,.85,0x534161);
        }
        if(l.acc==='colar'||rainha)ball(0,3.05,4.45,.8,.55,.9,ouro);
        if(l.acc==='bolsa'||id==='carteiro'){
          rod([-3,2,6],[3,3,.7],.38,0x8d493b);
          box(3.5,3,-1.9,4.3,2,3.8,0xb55c3b,.6,ouro);
        }
        if(id==='fada'||l.acc==='asas')for(const k of [-1,1])ball(k*5,-4,6,4,1.3,6,0x9de9ff);
        for(const k of [-1,1]){
          const ativo=l.pad||a==='dj'||a==='act'||a==='carry'||a==='fish'||a==='swim'||a==='wave'&&k===1;
          const mao=[k*(ativo?3.7:5.55),ativo?6:sentada?3:.45-k*passo*2.45,ativo?3+anda*(a==='dj'?k:1):sentada?1.3:.08];
          if(onDeck){
            const left=id==='matheus',inside=left?k===1:k===-1;
            if(inside)mao.splice(0,3,k*(3.13+.63*anda),7.25+anda,3.13+.43*anda);
            else mao.splice(0,3,k*(6.17+.48*anda),2.1,6.64+anda*1.22);
          }
          if(a==='herois'){
            const accel=k*anda;
            mao.splice(0,3,k*(8.38+.66*anda*anda),4.43+accel,5.89+2.76*accel);
            group(mao[0]+k*1.01,mao[1]+1.69,mao[2]-2.86,.17*k,()=>{
              mini46(m,k===-1?0:1,accel);
            },1.03,.14,-k*(.04+.19*accel));
          }
          if(eating){
            mao.splice(0,3,k*(3.3-bite),5.6+bite,2.7+bite*4.6);
            if(k===1){
              const z=mao[2]+.44,y=mao[1]+.52,food=l.food42;
              const fruit={'g:maca':0xea3f45,'g:pera':0xa8ce3a,'g:laranja':0xff8e28,'g:cereja':0xd92842,'g:amora':0x985484,'c:morango':0xff385b,'c:tomate':0xef3b2f}[food];
              if(fruit){
                ball(0,y,z,1.95,1.9,1.9,fruit);
                rod([0,y,z+1.48],[1.38,y,z+2.56],.58,0x75af54,6,.31);
              }else if(food==='g:suco'||food==='g:leite'){
                cone(0,y,z-2.4,1.22,1.63,3.71,food==='g:suco'?0xffa62a:iv);
                post(0,y,z+1.3,1.74,.5,0x6dd5d9);
                rod([0,y,z+1.65],[.64,y-1,z+3.16],.24,0xe85676);
              }else if(food==='d:cupcake'||food==='g:bolo'){
                cone(0,y,z-1.73,1.54,2.23,2.54,0xf36997);
                ball(0,y,z+.64,2.26,1.86,.76,iv);ball(0,y,z+1.58,.74,.68,.71,0xea4148);
              }else{
                ball(0,y,z,2.43,1.55,1.41,0xf8af46,9,5);
                rod([-1.18,y+.9,z],[1.15,y+.9,z],.29,iv,6);
              }
            }
          }
          if(a==='wave'&&k===1)mao.splice(0,3,6.65+anda*.83,3.4,7.7+anda);
          if(a==='speak'&&k===1)mao.splice(0,3,4.6,4.7,3.1+anda*1.27);
          if(a==='dance')mao.splice(0,3,k*(5.88+.38*anda),2,2+k*anda*1.4);
          if(!vitrine&&(japa||romeu||onDeck)){
            if(pit)mao.splice(0,3,-k*2.5,4.4,3+k*.94);
            const upper=[k*3.21,0,5.08],bend=pit?[k*5.02,2.14,1.17+k*.54]:
              onDeck?[k*5.31,3.67,3.18+.44*anda]:
              a==='herois'?[k*6.57,1.45,3.59+k*anda*2.15]:
              [k*4.83,.4-k*passo,2.58];
            rod(upper,bend,1.55,d,8,1.43);
            rod(bend,mao,1.48,dj?pele:japa?d:cobalt,8,1.25);
            const band=mao.map((x,i)=>x*.71+bend[i]*.29);
            const cuff=mao.map((x,i)=>x*.49+bend[i]*.51);
            if(!dj||k===-1)rod(cuff,band,1.48,japa?lime:dj?preto:ouro,8,1.43);
            if(japa)rod([k*3.19,0,5.06],[k*3.83,0,4.28],2.1,violet);
          }else if(!vitrine)rod([k*3,0,5],mao,1.22,pele);
          if(casaco||pijama||t==='simples')rod([k*3,0,5],mao,1.68,d,9,1.42);
          if(vitrine){ball(k*3.8,0,5,1.95,2,1.98,cor);continue}
          if(banho){
            rod([k*3,0,5],[k*3.35,2.84,4.54],1.69,d,10,1.57);
            rod([k*3.35,2.7,4.56],[k*3.39,3.18,4.47],1.62,iv,10);
          }else if(japa){
            ball(k*3.8,0,5,1.96,2.02,1.97,violet);
            for(let j=0;j<3;j++)for(let u=0;u<2;u++){
              const part=(j-1)*.81;
              box(k*3.8+part,.32+u*.8,6.63-.22*part*part-.31*u,.81,.85,.42,(u+j)%2?0x28263d:iv,.05);
            }
            rod([k*2.83,1.52,5.62],[k*4.8,1.67,5.13],.29,lime);
          }else ball(k*3.8,ativo?1.4:0,5,1.95,2,1.98,cor);
          ball(...mao,1.42,1.46,1.55,japa?iv:romeu?ouro:l.hands==='neve'?0xe04f72:l.hands==='uva'?0x936ad7:pele);
          if(l.pad){
            if(k===1)box(0,6,1.84+anda,7.2,3.45,2.44,toddler?0xda4051:preto,.63);
            ball(k*1.74,6.65,4.22+anda,.63,.62,.67,toddler?ouro:0x60ecda);
            if(k===1)rod([0,7,3.4+anda],[1,8,5.4+anda],.23,preto,5);
          }
          if(l.fone&&!dj)ball(5.1*k,0,6.9,1.91,1.73,2.54,preto);
          if(id==='ro')box(2.9,2.4,1.6,1,.58,5.1,ouro);
          if(id==='vini'&&k===1)rod([3.53,.5,4],[4.22,.61,2.4],.59,0x435b6b);

        }
        if(l.acc==='mochila')box(0,-4,-1,9,4,7,0x577aba,1.5);
        if(l.acc==='capa')cone(0,-4,-5,6,3,10,0x99204a,8,.53);
        if(l.acc==='varinha'){rod([5.4,0,0],[9,2,9],.4,ouro);ball(9,2,9,1.7,1.7,1.7,ouro)}
        if(a==='fish')rod([3,5,2],[4,16,14],.54,0x9d6041,6,.2);
        if(a==='act'){rod([4,5,4],[4,9,-3],.53,0x854631);box(4,9,-5,3,1,3,0x87adc3,.4)}
        // A cabeça, o cabelo e os acessórios compartilham o pivô do pescoço.
        const infantil=['max','lorena','rosa','lua','bia','lino'].includes(id);
        const cabeca=romeu?.94:l.max?.98:infantil?.82:.76;
        const bochecha=({romeu:1.08,matheus:.99,barbara:.95,vini:1.06,vi:1.09,max:1.09,debs:1.08,le:1.05,alexandre:.95,eduarda:.94})[id]||1;
        const anim=a==='dance'?.09*anda:a==='dj'?.056*anda:0;
        if(!vitrine)post(0,0,5,1.79,3.56,pele,9);
        if(vestido)for(const k of [-1,1])ball(k*1.6,2.6,5.4,1.8,.88,1.32,iv,7,4);
        if(vitrine)return;
        group(0,0,11.87,gaze?.turn||0,()=>{
          ball(0,-1.75,.7,8.6,7.68,8.55,h,14,9);
          ball(0,1.2,-.4,7.71*bochecha,6.98,toddler?7.22:7.55,pele,16,10);
          if(l.hair==='coque')ball(0,-4,7,5.3,5.3,5.6,h);
          if(l.hair==='longo')for(let k of [-1,1])ball(k*6,-3,-4,2.8,3.7,8.2,h);
          // Pontas mais escuras, como mechas que já cresceram.
          if(l.pontas)for(const k of [-1,1])ball(k*6.1,-2.6,-8.6,2.9,3.6,4.1,l.pontas);
          if(l.hair==='rabo')ball(1,-4,6,4.3,4.8,5,h);
          if(!menino&&!tranca&&l.hair!=='curto'){
            ball(0,-6,2,5.85,4.48,5.2,h);
            if(l.hair!=='coque')ball(0,-7.5,-3.4,5.2,4.7,6.6,h);
            if(l.hair!=='coque')ball(.6+anda,-7.9,-7,4,3.45,3.8,l.pontas||shade(h,.09));
          }
          for(const k of [-1,1]){
            ball(k*7.44,1.55,-1.9,1.28,1.26,1.76,pele);
            ball(k*7,2.8,1.7,1.38,2.16,menino?2.5:4.3,h);
            if(tranca)for(let j=0;j<4;j++)ball(k*(7.5+.34*(j%2)),0,-3-j*2.35,1.9,2,2.2,j===3?d:h);
            if(!menino&&l.ear!=='nada')ball(k*7.8,2.95,-3.16,l.ear?1:.65,.81,l.ear==='gota'?1.7:.88,l.ear==='gota'?0x368ed3:l.ear==='perola'?iv:l.ear==='argola'?0xdfe4ec:ouro);
            if(l.fone&&dj){
              const edge=id==='matheus'?turq:0xff9db2;
              const center=id==='matheus'?8.2:9.09;
              ball(k*center,.83,0,1.98,3.92,4.29,preto);
              rod([k*(center+1),.84,.16],[k*(center+2.41),.84,.16],3.41,edge,14);
              rod([k*(center+2.41),.84,.16],[k*(center+2.55),.84,.16],2.22,preto,12);
              ball(k*(center+2.64),.84,.14,.21,1.08,1.08,edge);
              for(let j=0;j<7;j++){
                const point=a=>[k*center*Math.sin(a*pi/14),-.24,10.62*Math.cos(a*pi/14)];
                rod(point(j),point(j+1),.95,preto);
              }
            }
            if(romeu){
              // A máscara acompanha a rotação do rosto. Aberturas preservam os olhos.
              const pt=(i,r)=>{
                const an=i*pi/8,x=k*(3+Math.cos(an)*r),z=-.82+Math.sin(an)*r;
                return [x,1.59+6.98*Math.sqrt(Math.max(.1,1-(x/8.36)**2-((z+.4)/7.22)**2)),z];
              };
              for(let j=0;j<16;j++)for(const [r,s,c]of [[2.17,2.88,cobalt],[2.88,3.15,ouro]]){
                m.face([pt(j,r),pt(j+1,r),pt(j+1,s),pt(j,s)],c);
              }
              rod([0,8.33,.24],[k*1.39,8.18,.6],.52,cobalt);
            }
            if(l.beard){
              rod([0,6.32,-6],[k*5.89,4.66,-4.47],l.beard,h);
              rod([0,7.76,-2.31],[k*1.98,7.41,-2.57],.32,h);
            }
            if(l.glass==='sun'){
              box(k*3.25,8.55,-2.32,5.55,1.1,4.05,0x26324a,1);
              rod([0,8.8,.3],[k*1.6,8.8,.3],.5,preto);rod([k*3.1,9.16,1.25],[k*3.95,9.16,.7],.28,0x9cd0de);
            }
            if(l.acc==='oculos'){
              for(let j=0;j<12;j++){
               const pt=n=>[k*3+2.56*Math.cos(n*pi/6),8.24,-.7+2.55*Math.sin(n*pi/6)];
               rod(pt(j),pt(j+1),.34,l.glass==='clear'?0xffdec4:preto);
              }
              rod([0,8.2,0],[k*.68,8.2,0],.25,preto);
            }
            const open=toddler||id==='lorena',size=open?1.2:l.glass?1:1.075;
            if(l.glass!=='sun'){
              rod([k*1.7,7.97,1.96],[k*3.36,7.5,2.33+(pilot?.47:0)],menino?.44:.3,h);
              rod([k*3.36,7.5,2.33+(pilot?.47:0)],[k*4.51,6.97,1.97],.27,h);
            }
            if(dorme||bite===1||a==='blink'||id==='japa'||id==='mariana'){
              rod([k*1.87,8.11,-1.13],[k*3,7.87,-.55],.33,olho);
              rod([k*3,7.87,-.55],[k*4.35,7.16,-1.16],.31,olho);
            }else{
              ball(k*3,7.48,-.84,1.34*size,.84,1.73*size,l.eye||olho,10,7);
              ball(k*3-.26,8.24,-.16,.53,.36,.58,0xfffdf5);
              ball(k*3+.2,8.04,-1.65,.49,.27,.29,0xbd7952);
            }
            ball(k*4.7,6.33,-2.56,1.33,.47,.69,0xff897d);
            if(!menino&&l.glass!=='sun')rod([k*3.46,7.64,.13],[k*4.7,7.13,.57],.24,olho);
            if(id==='vitorio'||id==='vini'){
              ball(k*1.56,8.18,-2.51,1.75,.51,id==='vitorio'?.82:.46,h);
              ball(0,6.5,-5.82,id==='vitorio'?3:1.63,1.03,1.55,h);
            }
            if(id==='debs')ball(.54*k,8.37,-1.86,.29,.23,.33,ouro);
            if(toddler||id==='japa'||id==='mariana')ball(0,7.95,-3.63,2.03,.57,1.11,0x952f43);
            rod([0,7.74,-3.42],[k*(l.smile?2:1.32),7.7,l.smile?-2.62:-2.91],.32,0x9c3a46);
            if(l.smile)ball(0,8.23,-3.16,l.glass==='sun'?2.18:toddler?1.5:1.78,.46,l.glass==='sun'?.77:.51,iv);
          }
          ball(0,.2,6.1,7.36,6.8,3.4,h,12,6);
          const fringe=id==='lorena'||toddler||id==='japa';
          if(fringe){
            for(let j=-3;j<=3;j++){
              const x=j*1.89;
              ball(x,5.56-j*j*.22,4.78+Math.abs(j)*.05,2.08,2.45,(toddler?3.16:3.58)-(j%2)*.28,j%2?h:shade(h,.08),9,6);
            }
          }else if(menino||id==='debs'){
            const quiff=pilot||id==='vini'||id==='debs'||id==='matheus';
            for(let j=-2;j<=2;j++){
              const height=quiff?6.41+Math.cos(j+.7)*1.1:5.14;
              ball(j*2.36,3.81-.41*j*j,height,3.38,3.21,quiff?3.98:2.95,shade(h,.035*(j+2)),10,6);
            }
            if(pilot||id==='debs')ball(-4.74,4.57,4.52,2.98,2.3,3.32,shade(h,.07));
          }else{
            for(const k of [-1,1]){
              ball(k*4.2,3.02,5.44,4.37,3.92,3.99,shade(h,k>0?.08:.03),11,7);
              if(l.hair!=='coque')for(let j=0;j<3;j++){
                const z=2.4-j*4;
                ball(k*(7.02+.52*Math.sin(j)),1.5,z,1.95,2.7,4.4,shade(h,j%2?.02:.09));
                if(id==='eduarda'||id==='ro'||id==='barbara')rod([k*7.32,4,z+1.73],[k*7.72,3.96,z-2.11],.46,0xeab578,5);
              }
            }
          }
          if(chef){
            post(0,0,6.7,8.19,3.24,iv,15);
            for(let i=0;i<6;i++)ball(4.9*Math.sin(i*pi/3),4.9*Math.cos(i*pi/3),11.33,4.47,4.64,4.51,0xfff6ec);
            ball(0,0,13.23,5.35,5.25,4.61,iv);
          }
          if(id==='le'){laco(-4,4,7.4,3.9,0xff799e);ball(0,-2.68,9.8,5.28,5,4,h)}
          if(id==='alexandre'||id==='airton'||id==='vini')ball(.08,8,-1.92,1.29,.57,.86,0xf2a678);
          if(l.crown==='bone'||l.crown==='gorro'||l.helmet){
            const k=l.helmet?ouro:l.crown==='bone'?0x408dd7:0xc45892;
            ball(0,-.55,6.6,8.65,8.56,5.65,k);
            post(0,0,6.18,8.96,1.81,l.crown==='gorro'?iv:k,14);
            if(l.crown==='gorro')ball(0,0,12.2,2.81,2.84,2.7,iv);else ball(0,7.6,6.41,6.25,4.9,.67,k);
          }else if(l.crown==='sol'||l.crown==='chapeu'||['fazendeira','jardineiro','carteiro','pintor','confeiteira'].includes(id)){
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
        },cabeca,(gaze?.lift??.38)-bite*.22+(a==='pilot'?.035*anda:a==='nod'?-Math.abs(anda)*.14:0),anim);
      },1,a==='act'?-.38:pit?.18:onDeck?-.13:0,a==='dance'?anda*.095:a==='dj'?anda*.04:pit?.079:a==='herois'?anda*.075:0);
    },1,dorme?pi/2:0);
    if(l.rain){
      const shade29=({sol:0xffab36,mar:0x318acd,arco:0x8f83e1})[l.umbrella]||0xe34280;
      const pal=l.umbrella==='arco'?[0xeb6482,0xffbb43,0x64cb9a,0x46aaeb,0x9275d6]:[shade29,shade(shade29,.37)];
      const radius=l.umbrella==='duplo'?21:14,h=radius>14?7:0;
      rod([5,1,7],[9,-5,31+h],.46,0x965142);cone(9,-5,28.5+h,radius+.1,1.55,5.43,pal,10);
      post(9,-5,33.72+h,1,1.3,ouro);
      for(let j=0;j<10;j++)ball(9+radius*Math.cos(j*pi/5),-5+radius*Math.sin(j*pi/5),28.54+h,.57,.57,.57,iv);
    }
    return m;
  },a==='peca'?11:id==='lorena'?5:4.5);
 }

 // Pernas curtinhas, lombo comprido e orelhas em pé. A mancha branca
 // da testa se une ao focinho e ao peito, inclusive quando o cão se vira.
 function corgi(yaw,f){
   const m=mesh(yaw),{ball,rod,group,loft}=m;
   const sun=0xffbe3e,honey=0xe88c24,white=0xfffdf1;
   const step=f?1:-1;
   ball(0,-2.28,4.16,4.36,8.25,3.87,sun,10);
   ball(0,-1.74,2.64,3.8,6.9,1.47,white);
   ball(0,2.45,4.67,4.6,3.56,4.1,white,10);
   ball(0,4.17,4.1,3.36,2.12,3.3,white);
   rod([0,-8.7,5.24],[2*step,-11.34,7.15],1.63,honey,8,1.18);
   ball(2*step,-11.35,7.18,1.35,1.31,1.28,white);
   for(const k of [-1,1]){
     ball(k*2.66,-6+k*step,2.68,1.77,2.05,2.41,honey);
     for(const y of [-6+k*step,2.53-k*step]){
       ball(k*2.65,y,1.51,1.38,1.74,1.53,white);
       ball(k*2.65,y+.83,.8,1.51,1.48,.87,white);
     }
   }
   group(0,4.94,8.2+f*.24,0,()=>{
     for(const k of [-1,1]){
       group(k*4.18,-.56,2,0,()=>{
         loft([[[-2.54,-1.25,0],[2.56,-1.25,0],[2.56,1.24,0],[-2.54,1.24,0]],
              [[-1.89,-.94,3.5],[1.93,-.94,3.5],[1.87,.93,3.5],[-1.88,.93,3.5]],
              [[-.53,-.46,6],[.58,-.46,6],[.57,.47,6],[-.54,.47,6]]],honey);
         m.face([[-1.73,1.34,1.4],[1.73,1.34,1.4],[.33,.85,5.16],[-.34,.85,5.16]],0xff9586,.08);
       },1,0,-k*.36);
     }
     ball(0,0,0,6.25,4.71,4.82,sun,12,7);
     ball(0,3.93,.96,.99,1.01,3.33,white);
     ball(0,2.12,3.67,.86,1.83,1,white);
     for(const k of [-1,1]){
       ball(k*2.71,3.93,-1.83,2.69,1.27,1.71,white);
       ball(k*2.72,4.13,.33,.97,.63,1.22,olho);
       ball(k*2.72-.28,4.68,.89,.31,.23,.32,white);
       ball(k*2.86,3.57,2.11,1.01,.59,.41,white);
     }
     ball(0,5.15,-2.67,1.1,.73,1.07,0xf36d81);
     for(const k of [-1,1])ball(k*.99,4.97,-1.34,1.87,1.62,1.47,white);
     ball(0,6.32,-.6,1.34,.89,.91,olho);
   },1,.45);
   return m;
 }
 function pet(id,yaw=0,f=0){
  return get('pet'+id+yaw+':'+f,()=>{
   if(id==='teslinha')return corgi(yaw,f);
   const m=mesh(yaw),{ball,cone,rod,group}=m,small=id==='una'||id==='joe',bully=id==='otto'||id==='aila',dog=small||bully||id==='kurt'||id==='cachorro',fox=id==='raposa',deer=id==='cervo',cat=id==='gato'||id==='gatinhoBosque',cow=id==='vaca',uni=id==='unicornio',bunny=id==='coelho',owl=id==='coruja',bird=owl||id==='pato'||id==='galinha',gold=0xff9c32;
   const c=bully?(id==='otto'?0xb4bbc9:0x505364):small?(id==='una'?0xfffdf6:0x784637):dog?0xedb66c:id==='gatinhoBosque'?0x9c9bb8:cat||fox?0xee803d:deer||owl?0xaf714e:iv,b=bully?shade(c,-.22):small?(id==='joe'?0x492f2c:0xf4e8d7):dog?0xd68c47:uni?0xef7cbb:fox||cow?olho:shade(c,-.36);
   group(0,0,0,0,()=>{
    ball(0,-1.5,5,bully?5.35:4.55,6.8,bully?4.34:4,c);
    if(bully){
      for(const k of [-1,1])ball(k*3.6,1,4.4,2.14,3.12,3.4,c);
      ball(0,2.76,4,2.6,1.7,2.6,iv);
      ball(0,2.9,6,5.32,1.77,3.8,id==='otto'?0x1289a4:0xe85991);
    }
    if(dog){
      ball(0,2,6,4.47,2,4.3,id==='joe'?0x26c5ed:id==='una'?0xe83771:iv);
      if(id==='kurt')for(let k of [-1,1])ball(k*2.25,5,4.47,2,.98,1.5,0x352937);
    }
    if(cow)ball(2,-3,7.1,2.68,3.24,2.1,b);
    if(!bird)rod([0,-6,6],[f?2:-2,-9,9],1.34,c,6,fox||uni?2.5:.9);
    for(const k of [-1,1]){
      if(bird)ball(k*3.9,-2,5.5+f,1.45,3.32,2.55,shade(c,-.09));
      else ball(k*2.6,-4+(f?k:-k),2,1.4,1.54,2,b);
      ball(k*2.55,1+(f?-k:k),1.76,1.38,1.59,1.72,bird?gold:b);
    }
    group(0,bird?2.5:4,9+f*.4,0,()=>{
     ball(0,0,0,bully?6.13:5.65,4.73,bully?4.69:5.1,c,10,6);
     if(bully){
       ball(0,4,.7,1.03,.82,2.7,iv);
       for(const k of [-1,1])ball(k*2.94,2.5,-.94,2.88,2.18,2.37,c);
     }
     for(const k of [-1,1]){
      if(!bird||owl){
       if(bunny||deer)ball(k*3.14,-.8,5,1.57,1.43,bunny?5.18:2.64,c);
       else if(bully){
         ball(k*4.89,.15,2.8,2.21,1.9,1.88,b);
         ball(k*5.24,1.5,2.08,1.61,1.2,1.55,shade(c,-.17));
       }
       else if(dog)ball(k*5.17,.9,.4,1.94,2.9,4.52,b);
       else cone(k*3.54,0,2,2.33,.16,4.63,b,6);
       if(bunny)ball(k*3.14,.34,6,.83,.5,3.13,0xffa2ab);
       if(deer)rod([k*2,-1,3],[k*2.5,-1,8.58],.52,b);
      }
      if(owl)ball(k*2.3,3.7,.2,2.35,1,2.49,iv);
      ball(k*2.31,owl?4.53:4.12,.2,.87,.61,1.29,olho);
      ball(k*2.31-.1,owl?5.08:4.65,.74,.28,.19,.31,iv);
     }
     if(id==='gatinhoBosque'){
       for(const k of [-1,1]){
         ball(k*1.24,4.1,-1.68,1.76,.99,1.42,iv);
         ball(k*3.61,1.12,4.28,.86,.64,1.39,0xf4a6b3);
         for(const i of [-1,1])rod([k*2,4.82,-1.5],[k*5.87,4.38,-1.6+i*.84],.17,iv,5);
       }
       ball(0,5.24,-.92,.86,.64,.6,0xf2879e);
     }
     if(fox){
       for(const k of [-1,1]){
         ball(k*2.19,3.43,-1.91,2.8,1.32,1.54,iv);
         ball(k*3.6,1.1,4.23,.81,.65,1.5,0xffb575);
       }
       ball(0,4.47,-1.79,1.88,1.75,1.47,iv);ball(0,5.95,-1.08,1.05,.83,.81,olho);
     }
     if(uni){cone(0,1,4,1.36,.03,5,ouro);ball(0,-1,4.16,3.44,2.45,1.5,b)}
     if(id==='galinha')for(let j=-1;j<=1;j++)ball(j*1.15,0,4.85,1,1,1.22,0xe34848);
     if(small){
       for(let k of [-1,1]){
         ball(k*2.2,3.72,-1.92,2.64,1.48,1.99,iv);
         ball(k,1.06,5.09,1.2,1,1.11,id==='una'?0xf55795:0x268bdc);
       }
      }
     if(bully){
       ball(0,5.4,-2.93,1.1,1.05,1.1,0xf78187);
       for(const k of [-1,1])ball(1.4*k,4.51,-1.53,2.1,1.84,1.65,iv);
       ball(0,6.01,-.88,1.51,.9,1,olho);
     }else if(dog){ball(0,4.74,-1.47,2.72,1.99,1.85,iv);ball(0,6.5,-.83,1.22,.88,.89,olho)}
     else ball(0,4.67,-1.3,cow||uni?3:bird?1.93:.91,bird?2:1.13,cow||uni?1.65:.82,bird?gold:cow||uni?0xf597a0:olho);
     if(cow||uni)for(const k of [-1,1])ball(k*1.4,5.6,-1.42,.36,.22,.42,b);
    },1,.44);
   },cow||uni||deer?1.32:id==='una'?.68:id==='joe'?.8:bully?1.06:id==='kurt'?1.15:bird?.79:.88);
   return m;
  },8);
 }
 return {person,pet,heroi46};
})();
