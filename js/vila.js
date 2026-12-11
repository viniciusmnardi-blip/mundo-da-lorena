/* Arte em 3/4. Os pés e soleiras são os pontos de apoio das imagens.
   O jogo mede 16 unidades por casa, com 4 pixels por unidade. */
const Vila = (()=>{
  const houses={
    castelo:['castelo_lorena',686,718,.70,.902,.143],
    boutique:['boutique',320,402,.626,.88,.157],
    moveis:['loja_moveis',320,398,.624,.88,.158],
    doceria:['confeitaria',320,398,.598,.884,.157],
    floricultura:['floricultura',320,392,.586,.883,.151],
    escola:['escola',384,421,.744,.915,.145],
    casinha:['casinha_pintor',256,292,.62,.89,.16],
    galinheiro:['galinheiro',254,267,.626,.887,.26]
  };
  const residents=['rainha','fazendeira','jardineiro','fada','carteiro','pintor','modista','marceneiro','florista','confeiteira'];
  const carts=[];
  const newDoors={pomar:[.605,.895,.144],bombons:[.6,.90,.15],estufa:[.59,.89,.16],sucos:[.61,.9,.15],gelato:[.6,.9,.147],venda:[.61,.9,.16],cogumelo:[.62,.908,.19],arvore:[.632,.91,.177],conservatorio:[.625,.92,.173]};
  const keys={},files={};
  for(const [name,[id,w,h]] of Object.entries(houses)){
    keys[name]='predios/'+id;
    files[keys[name]]=[name,w,h,1];
  }
  for(const name of residents)files['personagens/npcs/'+name]=[name,104,120,6];
  for(const [name] of carts)files['rua/'+name]=[name.split('_')[1],172,172,1];

  files['moveis/cama_princesa']=['cama',133,215,1];
  function register(meta,hd){
    const src={};
    for(const [key,[file,w,h,n]] of Object.entries(files)){
      hd.add(key);
      meta[key]=[w*n,h,w,h,w/2,h,-1,-1];
      src[key]='assets/v4/'+file+'.png';
    }
    src[keys.castelo]='assets/v5/castelo.webp';
    return src;
  }
  const windows=new Map();
  // Não confundir as telhas turquesa com os vitrais das águas-furtadas.
  function hasGlass(id,u,v){
    const offset=Math.abs(.5-u);
    if(v>.86||offset>.445)return false;
    if(id==='moveis')return (v>.63&&offset<.08)||
      (v>.402&&v<.467&&Math.abs(offset-.28)<.038)||(v>.126&&v<.18&&offset<.032);
    if(id==='escola')return (v>.714&&offset<.38)||
      (v>.47&&v<.532&&Math.abs(offset-.289)<.027)||(v>.23&&v<.301&&offset<.035);
    if(id==='casinha')return (v>.625&&v<.766)||(v>.29&&v<.386&&offset<.055);
    if(id==='floricultura')return v>.56;
    return v>.32;
  }
  function lightMask(id,s){
    if(windows.has(id))return windows.get(id);
    const out=document.createElement('canvas');
    const w=out.width=s.width,h=out.height=s.height;
    const c=out.getContext('2d');
    c.drawImage(s,0,0);
    const img=c.getImageData(0,0,w,h),a=img.data;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=4*(w*y+x),u=x/w,v=y/h;
      const r=a[i],g=a[i+1],b=a[i+2];
      const glass=(b>r+19&&g>r&&b>105&&g>84);
      if(!glass||!hasGlass(id,u,v)){
        a[i+3]=0;continue;
      }
      a[i]=255;a[i+1]=Math.min(255,133+g*.56);a[i+2]=30+b*.55;
    }
    c.putImageData(img,0,0);
    windows.set(id,out);
    return out;
  }
  // O telhado recua na vertical da tela. Desenhar em resolução da arte e reutilizar
  // a projeção evita inclinar a fachada ou aumentar o tamanho da porta.
  const roofs=new Map();
  const roofColors={
    boutique:['#712d51','#b7436c','#d45178','#ed7896','#ffb393'],
    moveis:['#303453','#25505b','#35717a','#459495','#8ac3ad'],
    escola:['#393452','#364c81','#4566a1','#578bbc','#9ecce1'],
    estufa:['#456163','#459990','#78bfb1','#9cddd2','#e6ffff'],
    sucos:['#914443','#cf7638','#e89a3e','#ffbd50','#ffeb96'],
    gelato:['#57376b','#7f50a7','#9d78c8','#b490e2','#e9c6f0']
  };
  function roof(name,w,h){
    if(roofs.has(name))return roofs.get(name);
    const el=document.createElement('canvas'),c=el.getContext('2d');
    el.width=w;el.height=h;
    const p=roofColors[name]||(['bombons','floricultura','doceria','pomar'].includes(name)?roofColors.boutique:
      name==='venda'?roofColors.moveis:name==='conservatorio'?roofColors.gelato:name==='arvore'?roofColors.escola:
      ['#67334b','#a34644','#ce5740','#eb7754','#ffb56b']);
    const unit=w/320;
    c.scale(unit,unit);
    const rect=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)};
    // Águas com telhas intercaladas, cumeeira e a linha de sombra sob o beiral.
    const rise=name==='casinha'?103:name==='estufa'?75:60;
    for(let j=0;j<2;j++){
      c.save();c.translate(160,8);if(j)c.scale(-1,1);
      for(let x=0;x<141;x+=2){
        const y=Math.round(x*rise/141),top=y+Math.floor(x*.08);
        rect(x,top-3,2,180,p[0]);rect(x,top,2,178,p[2-j]);rect(x,top,2,3,p[4-j]);
        for(let r=0;r<11;r++){
          const a=top+5+r*13,col=Math.floor((x+(r%2)*9)/18);
          const d=(x+(r%2)*9)%18,t=Math.floor(Math.abs(d-9)/4);
          rect(x,a-t,2,12,p[3-j-(col+r*3)%2]);
          rect(x,a+10-t,2,3,p[1-j]);
          rect(x,a+1-t,2,2,p[4-j]);
          if(d<2)rect(x,a-2,2,11,p[1-j]);
        }
      }
      c.restore();
    }
    rect(154,3,13,144,p[0]);
    for(let y=6;y<138;y+=12){
      rect(155,y,11,10,p[3]);rect(157,y,4,10,p[4]);rect(163,y,3,9,p[1]);
    }
    if(!['estufa','arvore','cogumelo'].includes(name)){
      rect(86,7,29,48,p[0]);rect(89,8,23,44,'#e38f68');rect(105,8,7,44,'#ac5749');
      for(let i=0;i<4;i++){
        rect(89,13+i*10,23,2,'#ffcb92');rect(94+(i%2)*8,15+i*10,2,8,'#b56454');
      }
      rect(82,1,37,14,p[0]);rect(85,3,31,8,'#d67c61');rect(85,3,30,3,'#ffdfab');
    }
    roofs.set(name,el);return el;
  }
  function volume(c,b,s,x,y){
    if(b.id==='castelo'||!b._v9)return;
    const d=s.w*(b.id==='estufa'?.12:b.id==='casinha'?.28:.21);
    c.save();
    c.fillStyle='#5b344636';c.beginPath();c.moveTo(x+s.w*.76,y+s.h*.22-d);
    c.lineTo(x+s.w+4,b.base-12);c.lineTo(x+s.w+8,b.base+3);
    c.lineTo(x+s.w*.35,b.base+3);c.closePath();c.fill();
    const roofImg=roof(b.id,s.width,s.height);
    c.drawImage(roofImg,x,y-d,s.w,s.h);c.restore();
  }

  function building(c,b,s,open,night,dt){
    const x=b.x+(b.w-s.w)*.5,y=b.base-s.h;
    volume(c,b,s,x,y);
    c.drawImage(s,x,y,s.w,s.h);
    if(!b._v9)return;
    if(night>.08){
      c.save();c.globalAlpha=Math.min(1,night*1.8);
      c.drawImage(lightMask(b.id,s),x,y,s.w,s.h);c.restore();
    }
    // Revela o interior entre as duas folhas, preservando os batentes.
    b.gap=Math.max(0,Math.min(1,(b.gap||0)+(open?1:-1)*dt*4));
    if(b.gap===0)return;
    const [top,bottom,width]=newDoors[b.id]||houses[b.id].slice(3);
    const center=x+(b.id==='galinheiro'?.466:.5)*s.w;
    const X=center-s.w*width/2,Y=y+s.h*top,W=s.w*width,H=s.h*(bottom-top);
    const r=b.id==='galinheiro'?0:Math.min(W/2,H/3),side=W/2*b.gap;
    c.save();c.beginPath();c.rect(center-side,Y,side*2,H);c.clip();
    c.beginPath();c.moveTo(X,Y+H);c.lineTo(X,Y+r);c.quadraticCurveTo(X,Y,X+r,Y);
    c.lineTo(X+W-r,Y);c.quadraticCurveTo(X+W,Y,X+W,Y+r);c.lineTo(X+W,Y+H);c.closePath();
    c.clip();
    const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
    rect(X,Y,W,H,'#3d2540');
    // Batentes internos, soalho e uma passadeira que recua até o salão.
    for(const sign of [-1,1]){
      const jamb=center+sign*W*.36;
      rect(jamb-W*.065,Y+H*.12,W*.13,H*.7,'#643245');
      rect(jamb-W*.04,Y+H*.18,W*.08,H*.6,'#884350');
      rect(jamb-W*.045,Y+H*.28,W*.09,.5,'#b06350');
      rect(jamb-W*.055,Y+H*.7,W*.11,1,'#a45553');
      rect(jamb-W*.01,Y+H*.33,W*.02,H*.28,'#c37154');
    }
    for(let j=0;j<12;j++){
      const y=Y+H*(.66+.34*j/12);
      const run=W*(.11+j*.022),h=H*.34/12+.04;
      rect(X,y,W,h,['#6c3849','#975154','#cb775c','#e1946e'][Math.floor(j/3)]);
      rect(center-run,y,run*2,h,j<4?'#9b3c50':'#c34a59');
      for(const sign of [-1,1])rect(center+sign*run-.25,y,.5,h,j<4?'#bb795a':'#ffbd70');
    }
    rect(X,Y+H-1,W,1,'#ffcf87');
    for(const u of [center-side,center+side-.75]){
      rect(u,Y,.75,H,'#bc7354');
      rect(u,Y+H*.25,.25,H*.65,'#f9c079');
    }
    c.restore();
  }
  function blanket(c,bed,x,y){
    if(bed)c.drawImage(bed,0,74,133,141,x-16.625,y-35.25,33.25,35.25);
  }
  function floor(c,w,h,style,seed){
    let state=(seed+1)*9871;
    const next=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return (state>>>8)%n};
    const rect=(x,y,a,b,k)=>{c.fillStyle=k;c.fillRect(x,y,a,b)};
    const wood=style===0||style===3;
    if(wood){
      const p=style===0?['#e9ae78','#eab17c','#e5a773','#edb782','#bd805e','#ffda9c']:
        ['#f4d5af','#f6dab4','#f1cfa8','#f4d3b0','#ca9c82','#ffe8c6'];
      for(let y=64;y<h;y+=22){
        for(let x=-next(78);x<w;){
          const len=76+next(40);
          rect(x,y,len,22,p[next(4)]);
          rect(x,y,len,1,p[4]);rect(x,y,1,22,p[4]);
          rect(x+1,y+1,len-2,1,p[5]);rect(x+1,y+2,1,17,p[5]);
          for(let k=0;k<8;k++){
            const xx=x+4+next(len-35),yy=y+3+next(17);
            const width=8+next(18);
            rect(xx,yy,width,1,k%2?'#fff6c533':'#9d4d3521');
            if(k%3===0)rect(xx+width,yy+1,5,1,'#9d4d3521');
          }
          if(next(3)===1){
            const xx=x+14+next(len-36),yy=y+6+next(9);
            rect(xx-4,yy,8,2,'#b9614138');rect(xx-2,yy-1,5,1,'#b9614138');
            rect(xx-1,yy,3,1,'#fffcd475');rect(xx-8,yy+2,15,1,'#fffcd455');
          }
          x+=len;
        }
      }
    }else if(style===5){
      // Os veios atravessam toda a sala, sem reiniciar a cada ladrilho.
      rect(0,64,w,h-64,'#fff3e5');
      for(let x=-h;x<w;x+=28+next(42)){
        let offset=x;
        for(let y=64;y<h;y+=2){
          offset+=next(5)-1;
          rect(offset,y,24+next(4),2,'#f9e6dd');rect(offset+2,y,2,2,'#f2dcd7');
          if(next(5)===0)rect(offset+4,y,4,2,'#fff8ee');
        }
      }
      for(let y=64;y<h;y+=48){
        rect(0,y,w,1,'#c67a6536');
        for(let x=0;x<w;x+=48){rect(x,y,1,48,'#c67a6536');rect(x-1,y-1,3,3,'#e2b487')}
      }
    }else{
      const a=['','#ffb9bd','#b9dbf6','','#d6c2ef'][style]||'#ffd1e6';
      for(let y=64;y<h;y+=32)for(let x=0;x<w;x+=32){
        const accent=((x+y)/32)%2;
        rect(x,y,32,32,accent?a:'#fff1db');
        rect(x,y,32,1,'#fff9e887');rect(x,y,1,32,'#fff9e873');
        rect(x+31,y,1,32,'#ac687624');rect(x,y+31,32,1,'#ac687624');
        if(accent){
          rect(x+3,y+3,5,1,'#fff8e592');rect(x+3,y+4,1,4,'#fff8e592');
          rect(x+24,y+28,5,1,'#fff8e559');rect(x+28,y+24,1,4,'#fff8e559');
        }
      }
    }
  }
  // As duas extremidades do piso ficam abertas. Só as laterais têm guarda-corpo.
  function bridge(c,x,y,len,vertical){
    const back='#804352',wood='#ab6052',honey='#ebb272',light='#ffe19a';
    c.save();c.translate(x,y);
    const stroke=(a,b,w,h,col)=>{
      c.fillStyle=col;
      if(vertical)c.fillRect(b,a,h,w);else c.fillRect(a,b,w,h);
    };
    stroke(1,1,len,32,'#46294f45');
    stroke(0,2,len,28,back);
    const count=Math.round(len/4);
    for(let i=0;i<count;i++){
      const a=Math.round(i*len/count*4)/4,w=Math.round((i+1)*len/count*4)/4-a;
      stroke(a,3,w-.25,26,wood);
      stroke(a+.25,3,w-.75,25,i%3===1?'#dc945f':honey);
      stroke(a+.25,4,.5,24,'#ffd388');
      stroke(a+.75+i%3*.5,6+i*7%13,.25,5,'#bc7557');
      stroke(a+1.25,8+i*11%9,.25,3,'#ffdd97');
      for(const b of [5,26]){
        stroke(a+1.25,b,1,1,back);stroke(a+1.25,b,.75,.5,light);
      }
    }
    for(const b of [1,30]){
      stroke(.5,b-1,len-1,3,back);
      stroke(.5,b-.75,len-1,2,wood);
      stroke(.5,b-.75,len-1,.75,light);
      for(let i=0;i<=4;i++){
        const a=1.5+Math.round((len-3)*i/4);
        stroke(a-1.75,b-2,3.5,4.5,back);stroke(a-2,b-1,4,2.5,back);
        stroke(a-1.5,b-1.5,3,3,honey);stroke(a-1.25,b-1.25,2.5,.75,light);
        stroke(a-1.25,b+.75,2.5,.75,wood);
      }
    }
    c.restore();
  }
  return {newDoors,hasGlass,bridge,keys,files,register,residents,carts,building,blanket,floor};
})();
if(typeof module!=='undefined')module.exports=Vila;
