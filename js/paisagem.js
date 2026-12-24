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
  const edges=[
    [3,16,81,18,.6],[57,17,59,40,.8],[57,25,81,28,.82],
    [79,17,81,39,.65],[60,37,81,40,1],[56,38,63,40,.7],
    [67,39,69,47,.8],[10,45,69,47,.9],[10,32,12,47,.68],
    [10,32,19,34,.7],[17,28,19,34,.65],[44,30,46,46,.55],[41,24,45,26,.4],
    [6,9,7,17,.3],[27.5,14,29.5,19,.4],[28,18,30,31.3,.4],[17,17,19,29,.51],[8,10.5,9,17,.35],[8,10.5,11.8,11.7,.37],
    [16,11,17,17,.35],[44,18,46,31,.54],[45,25,53,26,.38],
    // O vale se liga à trilha antiga pelo pomar, pelo moinho e pelo apiário.
    [10,46,12,60,.72],[34,45,36,60,.88],[67,45,69,60,.8],
    [5,58,78,60,.94],[10,59,12,66,.75],[10,65,24,67,.81],[22,59,24,67,.79],
    [6,55,7,59,.41],[14,55,15,59,.41],[19,55,20,59,.41],[23,56,24,59,.41],
    [7,59,8,64,.36],[14,59,15,64,.36],[19,59,20,64,.36],
    [29,56,30,63,.43],[38.7,56,40.3,59,.5],[46,56,47,59,.41],[42,59,43,64,.41],
    [63,56,64,59,.4],[73,56,74,59,.4],[67,58,69,64,.75],
    [5,79,76,81,.92],[15,65,17,80,.64],[39,58,41,80,.68],[63,58,65,80,.68],
    ...(typeof Bairro==='undefined'?require('./bairro'):Bairro).homes.map(h=>[h.x-.13,76.8,h.x+1.13,80,.5]),
    [10,17,11,27,.42],[4,17,5,21,.42],[3,21,5,22,.45],[3,21,4,25,.41]
  ];
  // As mesmas linhas centrais alimentam o atlas, a pintura e a malha de passos.
  // As curvas terminam em ruas, pontes e portões, inclusive no lado sul do lago.
  const trails=[
    [1.72,[[3.5,24],[3.6,25.8],[4.4,26.5],[6,27],[14,27],[16,26.3],[18,25],[29,25],[38,25],[45,25]]],
    [1.54,[[10.5,25],[10.5,27],[10,29.4],[11,33]]],
    [1.64,[[11,33],[11,36],[12,38],[15,39.2],[17.8,38.6],[19.4,35],[20,29],[21.1,27],[25,25]]],
    [1.78,[[18,38.5],[20,41.2],[24,42.5],[29.5,43.1],[36.8,43],[40.6,41.5],[43,39.4],[45,38.5],[50,38.5],[57.8,39]]],
    [1.43,[[29,43],[29,46]]],
    [1.68,[[29,30],[33,29],[36,28.7],[36,25]]],
    [1.57,[[45,25],[51,25.7],[58,26.5]]],
    [1.68,[[45,30.5],[47,30.5],[53,30.5],[55,30.5],[58,30.5],[60,31]]],
    [1.56,[[50,30.5],[50,34],[51,35.5],[51.4,38.5]]],
    [1.5,[[66,27],[66,31]]],
    [1.78,[[68,46],[74,46],[77,45.25],[79.5,43.6],[80,39]]],
    [1.74,[[20.5,16.7],[20.5,12.5],[20.65,8.8],[21.8,6],[24,4.9],[36,4.9],[38,5],[42,5],[53,5],[57,5],[57.5,7],[57.5,11.7]]],
    [1.48,[[35.8,5],[36,7.8],[36,11],[35.6,13.7],[35,16.7]]],
    [1.62,[[57.5,5],[72,5],[77,6],[79,8],[79.7,17]]],
    [1.46,[[22.8,59],[25,62],[27,65.5],[30,65.5],[40,65.5],[45.5,64],[47,62],[47,59]]],
    [1.6,[[47,59],[50,56],[54,55],[58,56],[61,59]]],
    [1.6,[[58,59],[60,63],[63,66],[69,67],[74,66],[77,63],[77,59]]],
    [1.64,[[11,54],[17,51],[27,50],[34.8,52],[45,51],[56,51],[62,52],[68,54]]]
  ];
  const bridges=[[37,4,2,false],[37,16,2,false],[37,24,2,false],[28,31,5,true]];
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

  const plaza=[22,11.8,35,16,.6],village=[40,10.85,79,19,.64];
  function box(x,y,b){
    const u=Math.max(b[0]-x,x-b[2])+b[4],v=Math.max(b[1]-y,y-b[3])+b[4];
    return (u>0&&v>0?Math.sqrt(u*u+v*v):Math.max(u,v))-b[4];
  }
  function union(a,b,r){
    const h=Math.max(0,r-Math.abs(a-b));
    return Math.min(a,b)-h*h/(4*r);
  }
  function lake(x,y){
    const u=(x-31)/10.5,v=(y-36)/5.2;
    const r=Math.sqrt(u*u+v*v);
    return (r-1)*r/Math.max(.0001,Math.sqrt(u*u/110.25+v*v/27.04))-(r===0?5.2:0);
  }
  function water(x,y){
    return union(lake(x,y),Math.max(Math.abs(x-38)-1, y-34),.95);
  }
  function route(x,y){
    let d=10;
    for(let i=0;i<edges.length;i++)d=union(d,box(x,y,edges[i]),.56);
    return d;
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
    if(y>28*TILE&&x>27*TILE&&x<31*TILE&&way<.48&&sand<.45){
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
        if(sand||d<0||(X>27&&X<31&&Y>28&&union(d,lake(X,Y)-1.12,.68)<0)){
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
      if(endX>20&&cx<42*UNIT&&(endY>29||endX>36))waterArt(c,cx,cy,endX*UNIT,endY*UNIT,time);
      return true;
    }
    return {paint,chunk};
  }
  // A posição dos reflexos é estável. Só o brilho e a ondulação mudam.
  const reflections=[];
  function waterRow(y){
    const row=[];
    for(let x=20;x<42;x++){
      const id=seed(x,y),X=x+.18+((id>>8)&127)/203,Y=y/2+.12+(id%100)/400;
      if(id%3!==0||water(X,Y)>-.31||bridges.some(([a,b,n,v])=>X>=a&&Y>=b&&X<=a+(v?2:n)&&Y<=b+(v?n:2)))continue;
      row.push({id,X,Y});
    }
    return row;
  }
  // Flores ancoradas fora das pontes e do corredor de nado. Só o talo oscila.
  const lilies=[[23.6,35.4],[30.4,39.9],[39.4,36.4],[38.5,36.8],[37.9,22.4],[37.8,6.7],[33.7,32.1]];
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
    const x=31*16+side*(phase-5)*14,y=37*16+Math.cos(phase*1.3)*6;
    c.save();c.translate(x,y);c.scale(side,1);c.rotate(-.51*Math.sin(phase*1.3));
    c.globalAlpha=.42*visibility*Math.sin(Math.PI*phase/10);
    const wag=Math.sin(t*10);
    c.beginPath();c.ellipse(0,0,4.45,1.86,0,0,Math.PI*2);
    c.moveTo(-2.78,0);c.lineTo(-6.5,1.99+wag);c.lineTo(-6.5,-1.99+wag);
    c.fillStyle='#176c8b';c.fill();
    c.restore();
  }
  function waterArt(c,x0,y0,x1,y1,t,dark=0,rain=0){
    if(x1<19*16||x0>43*16||y0>42*16)return;
    c.save();
    const start=(x0-6)/16,end=(x1+6)/16,stop=Math.min(85,y1/8+1);
    const clear=1-clamp(rain),day=1-clamp(dark);
    if(x1>26*16&&x0<36*16&&y1>36*16&&y0<38*16)shoal(c,t,clear*day);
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
