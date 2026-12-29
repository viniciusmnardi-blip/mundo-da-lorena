/* Paisagem contínua. Uma coordenada no mundo sempre dá o mesmo pixel,
   independentemente da câmera, do zoom ou do bloco usado pelo cache. */
const Paisagem = (()=>{
  const TILE=64, SIDE=6, SIZE=TILE*SIDE, UNIT=16;
  const clamp=x=>Math.min(1,Math.max(0,x));
  const ink=s=>{const n=parseInt(s,16);return (0xff000000|n>>16|(n&0xff00)|((n&255)<<16))>>>0};
  const colors=s=>s.split(' ').map(ink);
  function seed(x,y){
    let h=Math.imul(x,0x1f1f1f1f)^Math.imul(y,0x4d5a2d39);
    h=Math.imul(h^(h>>>15),0x45d9f3b);
    return (h^(h>>>14))>>>0;
  }
  const rand=(x,y)=>(seed(x,y)&65535)/65535;
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=x=>x*x*(3-2*x);
  function noise(x,y){
    const i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j);
    return mix(mix(rand(i,j),rand(i+1,j),u),mix(rand(i,j+1),rand(i+1,j+1),u),v);
  }
  // Toda a geometria vem da planta. Aqui ficam só os campos de distância e a pintura.
  const planta=typeof Planta51==='undefined'?require('./planta51'):Planta51;
  const edges=planta.ruas,trails=planta.curvas,bridges=planta.pontes,oval=planta.lago;
  function onTrail(x,y){
    for(const [w,points]of trails){
      const r=w*.5;
      for(let j=1;j<points.length;j++){
        const [a,b]=points[j-1],[u,v]=points[j];
        if(x<Math.min(a,u)-r||x>Math.max(a,u)+r||y<Math.min(b,v)-r||y>Math.max(b,v)+r)continue;
        const dx=u-a,dy=v-b,t=clamp(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy));
        if((x-a-t*dx)**2+(y-b-t*dy)**2<=r*r)return true;
      }
    }
    return false;
  }

  const plaza=[...planta.praca,.6],village=[50,10.85,80,18,.64];
  function box(x,y,b){
    const u=Math.max(b[0]-x,x-b[2])+b[4],v=Math.max(b[1]-y,y-b[3])+b[4];
    return (u>0&&v>0?Math.sqrt(u*u+v*v):Math.max(u,v))-b[4];
  }
  function union(a,b,r){
    const h=Math.max(0,r-Math.abs(a-b));
    return Math.min(a,b)-h*h/(4*r);
  }
  function lake(x,y){
    return planta.elipse(x,y,oval);
  }
  function water(x,y){
    return union(lake(x,y),planta.noRio(x,y),.7);
  }
  function route(x,y){
    let d=10;
    for(let i=0;i<edges.length;i++)d=union(d,box(x,y,edges[i]),.56);
    // O calçadão do lago e a rotatória da fonte também são rua.
    return Math.min(d,planta.noPasseio(x,y),planta.noLargo(x,y));
  }
  // Bordas de pedra, trilhas de terra e margem são campos distintos.
  function fields(x,y){
    const fall=(noise(x*2.9+81,y*3.3)-.5)*.09+(noise(x*9,y*10)-.5)*.044;
    const ebb=Math.sin(x*3+y)*.042+Math.sin(y*3.4-x*1.4)*.035;
    return [water(x,y)+ebb+fall*.38,lake(x,y)-1.12+.15*Math.sin(x*1.8-y)+fall,
      route(x,y)+fall,box(x,y,plaza),box(x,y,village),
      noise(x*.75,y*.75)*.44+noise(x*2.3,y*2.3)*.35+noise(x*6,y*6)*.21,
      noise(x*2+y*1.3,y*4-x*.43)];
  }
  const grass=colors('78b577 86c077 94c872 9dcf76 a8d677 b1da7c bde388 c9e98c');
  const trail=colors('c38b60 db9d6c e9ad77 edb77d f1bf83 f7c78a fad194 ffdca6');
  const beach=colors('ca895c e2a16c efb67a f6c584 fbd093 ffda9f ffe1ae ffe9bf');
  const lagoon=colors('2577ae 2889bb 309cc6 3db0ce 4cc0d4 66d3da 82deda a1e6d9 bcecd6 d6f4dc fffbe0');
  const turf=colors('528755 69a459 7cb855 9dcf5f c2e67e dcef95');
  const shore=colors('8e6361 b58161 d6a16d facb8f dbb37c 74bfba b4e5cb edfcde');
  const masonry=[
    colors('ac6374 b9707e c77b89 d58490 dd9099 e5989b eca3a6 eca9a7 f4b4ac ffcdbc ffded1'),
    colors('928292 a3919a b29fa0 bda9a4 c7b2a7 d3bda9 ddc7b1 e4cdb7 e8d4c0 f3dfc7 f9ebd1')
  ];
  const floor=(n)=>Math.floor(n);
  const limit=(n,m)=>n<0?0:n>m?m:n;
  function paver(x,y,d,type,n){
    const palette=masonry[type],border=d>-.27;
    // A continuous stretcher bond, including bricks crossing chunk boundaries.
    const h=type?17:15,w=type?26:34;
    const j=floor(y/h);
    const xx=x+(j%2)*floor(w/2)+(type?(seed(j,7)%6):0);
    const i=floor(xx/w),id=seed(i,j);
    const u=xx%w,v=y%h,s=Math.min(u,w-1-u),t=Math.min(v,h-1-v);
    if(d>-.04)return palette[0];
    if(d>-.082)return palette[10];
    if(d>-.113)return palette[8];
    if(d>-.229)return palette[5+(floor((x+y)/13)%2)];
    if(border)return palette[1];
    const rr=type?5:3,corner=Math.max(rr-s,0)**2+Math.max(rr-t,0)**2;
    if(corner>rr*rr||s===0||t===0)return palette[type?1:2];
    if(v===1||u===1&&v<h-3)return palette[9];
    if(v===h-2||u===w-2)return palette[type?2:1];
    const base=4+(id%3)+(n>.71?1:n<.28?-1:0);
    return palette[base+((v===2&&u<8+id%14)?2:v===h-3?-1:0)];
  }
  function blend(a,b,t){
    const ch=k=>Math.round(mix((a>>>k)&255,(b>>>k)&255,t));
    return (0xff000000|ch(0)|ch(8)<<8|ch(16)<<16)>>>0;
  }
  function landscapePixel(x,y,sea,sand,path,pink,stone,cloud,glint){
    const fine=seed(x>>1,y>>1), jitter=((fine%11)-5)*.0022;
    const level=limit(floor(cloud*7)+(fine%9===0?1:0),7);
    const coast=sea+jitter;
    if(coast<0){
      const depth=-coast;
      if(depth<.035)return shore[4];
      if(depth<.087)return shore[5];
      if(depth<.134&&glint<.82)return shore[7];
      if(depth<.23&&glint<.46)return shore[6];
      const z=8-Math.min(7.7,Math.sqrt(depth)*4.1)+(glint-.5)*2+(cloud-.5)*1.3;
      return lagoon[limit(floor(z),8)];
    }
    const sandHere=sand<0;
    const bank=coast+Math.min(.04,jitter*2);
    if(bank<.042)return shore[0];
    if(bank<.083)return shore[1];
    if(bank<.134)return shore[sandHere?2:1];
    if(bank<.163)return shore[3];
    if(!sandHere && bank<.245)return turf[bank<.19?0:1];
    if(pink<0)return paver(x,y,pink,0,cloud);
    if(stone<0)return paver(x,y,stone,1,cloud);
    const way=path+jitter;
    // A trilha vai ficando arenosa antes do píer. A borda de grama faz
    // uma curva nos dois encontros, em vez de cortar a praia em ângulo reto.
    if(y>30*TILE&&y<34*TILE&&x>40*TILE&&x<45*TILE&&way<.48&&sand<.45){
      const cur=union(way,sand,.68);
      if(cur<0){
        const fade=clamp(.44+(.22-sand)*.75+way*.34+(glint-.5)*.48+(fine%9-4)*.026);
        const beachTone=coast<.25+glint*.1?2:3+floor(level*.55);
        const base=trail[limit(2+floor(level*.59),7)];
        if(cur>-.042)return beach[1];
        return blend(base,beach[beachTone],smooth(fade));
      }
    }
    if(way<0){
      if(!sandHere&&Math.min(pink,stone)>.06&&way>-.049)return trail[way>-.02?0:1];
      return trail[limit(2+floor(level*.59)+(fine%83===0?1:0),7)];
    }
    if(sandHere){
      if(sand>-.04)return beach[1];
      if(coast<.28+glint*.12)return beach[2];
      if(coast<.36+glint*.15)return beach[3];
      return beach[3+floor(level*.55)];
    }
    const edge=Math.min(way,sand,pink,stone);
    if(edge<.048+jitter)return turf[edge<.024?1:2];
    if(edge<.078&&fine%4!==0)return turf[4];
    return grass[level];
  }
  // Sample slow-changing fields at 1/8 of a tile, then interpolate within
  // each group. Pixel coordinates and grain are always in world space.
  function raster(x0,y0,width,height){
    const out=new Uint32Array(width*height);
    const stride=8, values=new Float64Array(7);
    const row=y=>Array.from({length:Math.ceil(width/stride)+1},(_,i)=>fields((x0+i*stride)/TILE,y/TILE));
    let first=row(y0);
    for(let y=0;y<height;y+=stride){
      const next=row(y0+y+stride);
      for(let x=0;x<width;x+=stride){
        const i=x/stride, a=first[i],b=first[i+1],c=next[i],d=next[i+1];
        for(let j=0;j<stride&&j+y<height;j++){
          const v=(j+.5)/stride;
          for(let k=0;k<stride&&k+x<width;k++){
            const u=(k+.5)/stride;
            for(let q=0;q<7;q++)values[q]=mix(mix(a[q],b[q],u),mix(c[q],d[q],u),v);
            out[(y+j)*width+x+k]=landscapePixel(x0+x+k,y0+y+j,values[0],values[1],values[2],values[3],values[4],values[5],values[6]);
          }
        }
      }
      first=next;
    }
    detail(out,x0,y0,width,height);
    return out;
  }
  const petals=colors('fffbe3 f9a9bb fde183 ece0ff');
  const pebbles=colors('ae7858 c08b64 cd915c dc9f6d e6b77e ffe0a3');
  function detail(data,x0,y0,w,h){
    const dot=(x,y,col)=>{
      if(x>=x0&&x<x0+w&&y>=y0&&y<y0+h)data[(y-y0)*w+x-x0]=col;
    };
    // Probe beyond each border so strokes crossing the cache edge continue.
    for(let j=floor(y0/11)-1;j<=floor((y0+h)/11)+1;j++)
      for(let i=floor(x0/13)-1;i<=floor((x0+w)/13)+1;i++){
        const id=seed(i+47,j-31),x=i*13+id%13,y=j*11+(id>>8&255)%11;
        const X=x/TILE,Y=y/TILE;
        const waterline=water(X,Y);
        if(waterline<.19)continue;
        const d=route(X,Y),sand=lake(X,Y)<1.12;
        if(box(X,Y,plaza)<.04||box(X,Y,village)<.04)continue;
        if(sand||d<0||(X>40&&X<45&&Y>30&&Y<34&&union(d,lake(X,Y)-1.12,.68)<0)){
          if(id%9>2)continue;
          const k=id%3,r=id%6===0?3:1;
          for(let a=-r;a<=r;a++){
            dot(x+a,y+1,pebbles[k+1]);dot(x+a,y,pebbles[4]);
          }
          dot(x,y-1,pebbles[5]);dot(x+4,y-2,pebbles[3]);
          continue;
        }
        if(id%7===0)continue;
        const tall=(id%4===0?2:0);
        for(let a=0;a<3;a++){
          const m=x+(a-1)*3,n=y+((id>>a)&1),len=2+((id>>(a+2))&1)+tall;
          for(let k=0;k<len;k++){
            const offset=m+Math.floor((a-1)*k*.52);
            dot(offset,n-k,turf[k?2:1]);dot(offset-1,n-k,turf[k===len-1?5:4]);
          }
        }
        if(id%47===0){
          for(const [a,b] of [[0,-2],[0,2],[2,0],[-2,0]]){
            for(let u=0;u<2;u++)for(let v=0;v<2;v++)dot(x+a+u,y-5+b+v,petals[(id>>5)&3]);
          }
          dot(x,y-5,petals[2]);dot(x+1,y-5,petals[2]);
        }
      }
  }
  function create(){
    const cache=new Map();
    let limit=32;
    function chunk(i,j){
      const k=i+32*j;
      if(cache.has(k)){
        const cv=cache.get(k);cache.delete(k);cache.set(k,cv);return cv;
      }
      const cv=document.createElement('canvas');cv.width=cv.height=SIZE;
      const c=cv.getContext('2d');
      const pixels=raster(i*SIZE,j*SIZE,SIZE,SIZE);
      c.putImageData(new ImageData(new Uint8ClampedArray(pixels.buffer),SIZE,SIZE),0,0);
      if(cache.size>=limit)cache.delete(cache.keys().next().value);
      cache.set(k,cv);
      return cv;
    }
    function paint(c,cx,cy,width,height,time){
      const endX=Math.min(84,(cx+width)/UNIT),endY=Math.min(54,(cy+height)/UNIT);
      // Até no zoom distante o cache deve conter toda a área visível.
      const cols=Math.ceil(endX/SIDE)-Math.max(0,floor(cx/UNIT/SIDE));
      const rows=Math.ceil(endY/SIDE)-Math.max(0,floor(cy/UNIT/SIDE));
      limit=Math.max(32,cols*rows+Math.max(cols,rows));
      while(cache.size>limit)cache.delete(cache.keys().next().value);
      for(let j=Math.max(0,floor(cy/UNIT/SIDE));j*SIDE<endY;j++)
        for(let i=Math.max(0,floor(cx/UNIT/SIDE));i*SIDE<endX;i++)
          c.drawImage(chunk(i,j),i*SIDE*UNIT,j*SIDE*UNIT,SIDE*UNIT,SIDE*UNIT);
      if(endX>30&&cx<56*UNIT&&endY>32)waterArt(c,cx,cy,endX*UNIT,endY*UNIT,time);
      return true;
    }
    return {paint,chunk};
  }
  // A posição dos reflexos é estável. Só o brilho e a ondulação mudam.
  const reflections=[];
  function waterRow(y){
    const row=[];
    for(let x=30;x<56;x++){
      const id=seed(x,y),X=x+.18+((id>>8)&127)/203,Y=y/2+.12+(id%100)/400;
      if(id%3!==0||water(X,Y)>-.31||planta.naPonte(X,Y))continue;
      row.push({id,X,Y});
    }
    return row;
  }
  // Flores ancoradas fora das pontes e do corredor de nado. Só o talo oscila.
  const lilies=planta.vitorias;
  function blossom(c,x,y,t,opening){
    const a=x*16,b=y*16+Math.sin(.9*t+x)*.54;
    c.save();c.translate(a,b);c.rotate((x%1-.5)*1.5);
    // Folhas recortadas e sombra abaixo da superfície.
    for(const [u,v,r] of [[3.5,.7,2.55],[-2.7,2,2.96],[0,-.7,3.2]]){
      c.beginPath();c.ellipse(u+.34,v+.74,r,r*.82,0,0,Math.PI*2);c.fillStyle='#198c9d';c.fill();
      c.beginPath();c.moveTo(u,v);c.arc(u,v,r,.4+u,Math.PI*1.94+u);
      c.fillStyle=u===0?'#a3cf5d':'#64b772';c.fill();
    }
    c.scale(.44+.56*opening,1);
    for(const [i,k] of [[-1,'#dc608b'],[1,'#eb7392'],[0,'#fff1eb']]){
      c.beginPath();c.ellipse(i*1.36,-1.27-Math.abs(i)*.2,1.2,i?2.36:2.69,i*.84,0,Math.PI*2);
      c.fillStyle=k;c.fill();
    }
    if(opening>.35){
     c.beginPath();c.arc(0,-.72,.76*opening,0,Math.PI*2);c.fillStyle='#fcb52b';c.fill();
    }
    c.restore();
  }
  // Um peixinho cruza o fundo do lago de vez em quando. Não é coletável.
  function shoal(c,t,visibility){
    const phase=t%32;
    if(phase>10||visibility<=0)return;
    const side=Math.floor(t/32)%2?1:-1;
    const x=oval.x*16+side*(phase-5)*14,y=(oval.y+1)*16+Math.cos(phase*1.3)*6;
    c.save();c.translate(x,y);c.scale(side,1);c.rotate(-.51*Math.sin(phase*1.3));
    c.globalAlpha=.42*visibility*Math.sin(Math.PI*phase/10);
    const wag=Math.sin(t*10);
    c.beginPath();c.ellipse(0,0,4.45,1.86,0,0,Math.PI*2);
    c.moveTo(-2.78,0);c.lineTo(-6.5,1.99+wag);c.lineTo(-6.5,-1.99+wag);
    c.fillStyle='#176c8b';c.fill();
    c.restore();
  }
  function waterArt(c,x0,y0,x1,y1,t,dark=0,rain=0){
    if(x1<30*16||x0>56*16||y1<33*16)return;
    c.save();
    const start=(x0-6)/16,end=(x1+6)/16,stop=Math.min(170,y1/8+1);
    const clear=1-clamp(rain),day=1-clamp(dark);
    if(x1>37*16&&x0<48*16&&y1>40*16&&y0<42*16)shoal(c,t,clear*day);
    if(clear>.15){
      // Um traço por quadro em vez de repintar cada reflexo separadamente.
      c.beginPath();
      for(let y=Math.max(0,floor(y0/8)-1);y<stop;y++){
        for(const {id,X,Y} of reflections[y]||(reflections[y]=waterRow(y))){
          if(X<start||X>end)continue;
          const phase=t*1.34+id%71,s=Math.sin(phase);
          const a=X*16+s*.73,b=Y*16+Math.cos(phase)*.46;
          const len=(s+1)*.98;
          c.moveTo(a-len,b+.4*len);c.quadraticCurveTo(a,b-.36,a+len,b-.53*len);
        }
      }
      c.strokeStyle=dark>.45?'#e0e6ff':'#c3fcf6';
      c.lineWidth=.52;c.globalAlpha=clear*(.29+day*.21);c.lineCap='round';c.stroke();
      c.globalAlpha=1;
    }
    for(const [x,y] of lilies){
      if(x*16<x0-10||x*16>x1+10||y*16<y0-10||y*16>y1+10)continue;
      blossom(c,x,y,t,day);
    }
    c.restore();
  }
  return {create,water,lake,route,raster,fields,edges,onTrail,trails,bridges,plaza,village,waterArt};
})();
if(typeof module!=='undefined')module.exports=Paisagem;
