/* O relógio só avança durante a exploração. Não há tempestades nem clarões. */
const Ceu=(()=>{
  const kinds=['chuva','petalas','neve','brisa'];
  function create(rand=Math.random){
    let due=240+rand()*180,last=-1,clock=0,duration=0;
    let trial=null;
    function preview(event){
      trial=kinds.includes(event)||event==='sol'?{event,left:60}:null;
      return update(0);
    }
    function climate(event,mix,age){
      // O volume que cai não altera a neve já acumulada nem reinicia a rega.
      const power=.62+.29*Math.cos(age*.255)+.09*Math.sin(age*.51);
      return {event,mix,power:event==='chuva'||event==='neve'?power:1};
    }
    function update(dt){
      if(trial){
        trial.left-=dt;
        if(trial.left>0)return climate(trial.event,trial.event==='sol'?0:Math.min(1,trial.left/3),60-trial.left);
        trial=null;
      }
      clock+=dt;
      if(clock>=due){
        last=(last+1+Math.floor(rand()*(kinds.length-1)))%kinds.length;
        duration=55+rand()*45;clock=0;due=duration+300+rand()*300;
      }
      return climate(clock<duration?kinds[last]:'sol',Math.max(0,Math.min(1,clock/6,(duration-clock)/9)),clock);
    }
    return {update,preview,current:()=>trial?.event||'auto'};
  }
  const frac=n=>n-Math.floor(n);
  let cloud;
  function clouds(c,x,y,w,h,t){
    if(!cloud){
      cloud=document.createElement('canvas');cloud.width=312;cloud.height=144;
      const g=cloud.getContext('2d');
      for(const [X,Y,r] of [[60,85,55],[123,69,68],[186,80,59],[241,82,48]]){
        const fill=g.createRadialGradient(X,Y,r*.2,X,Y,r);
        fill.addColorStop(0,'#443264b0');fill.addColorStop(.64,'#46396672');fill.addColorStop(1,'#4b3b6900');
        g.fillStyle=fill;g.fillRect(X-r,Y-r,r*2,r*2);
      }
    }
    c.save();c.globalAlpha=.14;
    for(let j=0;j<3;j++){
      const u=frac((t*4-x*.42+j*187)/(w+320))*(w+320)-302;
      const v=frac((t*.91-y*.52+j*131)/(h+154))*(h+154)-144;
      c.drawImage(cloud,x+u,y+v,300,126);
    }
    c.restore();
  }
  function bird(c,x,y,t){
    c.save();c.translate(Math.round(x*2)/2,Math.round(y*2)/2);
    const d=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x*.5,y*.5,w*.5,h*.5)};
    const ink='#52364e',belly='#fff0cf',blue='#5983b1';
    const wing=Math.round(Math.sin(t*12)*4);
    d(-10,0,12,6,ink);d(-7,5,7,2,ink);d(0,-4,7,8,ink);
    d(-13,-2,4,3,ink);d(-13,2,4,2,ink);d(-11,0,5,3,ink);
    d(-9,1,11,3,blue);d(-7,4,8,2,belly);d(1,-3,5,6,blue);
    d(3,-2,2,2,ink);d(6,0,3,2,'#ffb950');d(2,2,4,2,belly);
    // Três penas sobrepostas acompanham o ombro sem separar o contorno.
    for(let i=0;i<3;i++){
      const y=Math.round(wing*(i+1)*.66);
      d(-6-i*2,y-2,7-i,5,ink);
      d(-5-i*2,y-1,5-i,3,i===2?'#a0ddea':'#6da4d2');
    }
    c.restore();
  }
  function draw(c,x,y,w,h,t,state,birds=true,outdoor=null){
    if(!birds&&(!state.mix||!['chuva','neve'].includes(state.event)))return;
    c.save();c.beginPath();c.rect(x,y,w,h);c.clip();if(birds)clouds(c,x,y,w,h,t);
    const {event,mix}=state;
    const pass=(t+46)%96;
    if(birds&&pass<9&&mix<.2)for(let j=0;j<3;j++)bird(c,x+(w+62)*pass/9-14-j*16,y+h*.28+Math.sin(pass*.75+j)*6+j*8,t+j);
    if(mix>0){
      const rain=event==='chuva',snow=event==='neve';
      const power=state.power??1;
      if(birds){c.globalAlpha=mix*(rain?.14+.17*power:.06);c.fillStyle=rain?'#3d5384':snow?'#cbecff':'#ffdebb';c.fillRect(x,y,w,h)}
      const count=Math.ceil(Math.min(birds?138:76,w*h/(rain?420:670))*(.18+.82*power));
      for(let i=1;i<=count;i++){
        const r=frac(i*.75487766),s=frac(i*.562393);
        const a=t*(rain?90:snow?11:13)*(r+.8);
        const px=x+frac(s+(t*(rain?-13:8)+Math.sin(t+r*90)*5+x*.25)/w)*w;
        const py=y+frac(r+(a+y*.3)/h)*h;
        if(outdoor&&!outdoor(px,py))continue;
        c.globalAlpha=mix*(.32+.6*s);
        if(rain){
          c.fillStyle='#cbeeff';c.fillRect(px,py,.45,2+power*3);c.fillRect(px-.45,py+2+power*3,.45,1.25);
          if(birds&&i%7===0){const u=(t*3+s)%1;c.globalAlpha*=1-u;c.strokeStyle='#effaff';c.lineWidth=.32;c.beginPath();c.ellipse(x+r*w,y+s*h,3*u,1.15*u,0,0,7);c.stroke()}
        }else{
          c.fillStyle=snow?'#fff':event==='petalas'?(i%2?'#ffe1ef':'#ff9cbd'):'#e1e981';
          c.fillRect(px,py,1.6,.85);c.fillRect(px+.45,py-.55,.78,snow?1.95:1.25);
        }
      }
    }
    c.restore();
  }
  // Sementes fixas por trecho. A poça permanece na mesma rua quando a câmera anda.
  function ground(c,x,y,w,h,t,state,valid=()=>true){
    if(!state||state.mix<.02||state.event==='sol')return;
    const {event,mix}=state,rain=event==='chuva',snow=event==='neve',petal=event==='petalas';
    const gap=rain?51:snow?31:39;
    const oval=(x,y,w,h,k,col)=>{
      c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,k,0,7);c.fill();
    };
    c.save();
    for(let i=Math.floor((x-22)/gap);i*gap<x+w+22;i++)for(let j=Math.floor((y-20)/gap);j*gap<y+h+20;j++){
      const raw=Math.imul(i+173,74621)^Math.imul(j+51,19717);
      const seed=Math.imul(raw^(raw>>>13),0x45d9f3b);
      if(rain&&(seed>>>26)<18)continue;
      const a=(seed&255)/256,b=((seed>>8)&255)/256;
      const u=gap*(i+.15+.7*a),v=gap*(j+.15+.7*b);
      if(!valid(u,v))continue;
      c.globalAlpha=mix;
      if(rain){
        const r=4+8*a;
        oval(u,v,r,3+2*b,0,'#41648c74');oval(u,v-.75,r-.4,2.65+2*b,0,'#a6dcf2c2');
        oval(u+r*.62,v+1,r*.66,1.2+2*b,.2,'#a6dcf2ad');
        oval(u-2,v-2,3,.56,0,'#f9ffffcc');
        const z=frac(t*1.2+b);c.globalAlpha=mix*(1-z);c.strokeStyle='#ffffff';c.lineWidth=.48;
        c.beginPath();c.ellipse(u+2,v,4*z,2.2*z,0,0,7);c.stroke();
      }else if(snow){
        const r=6+12*a;
        oval(u,v+1,r,6+4*b,a-.5,'#aac9e999');oval(u,v,r,6+4*b,a-.5,'#f6fbffed');
        oval(u+5,v-2,5+6*b,5,.2,'#f8fdff');if(a>.39)oval(u-10,v+7,3,2,.4,'#edfaff');
      }else for(let k=0;k<3;k++){
        const X=u+k*(3+b),Y=v+Math.sin(4*k+a)*4,angle=(a-.5)*5+k;
        oval(X,Y+.6,2.36,1.2,angle,'#59375338');
        oval(X,Y,2.4,1.2,angle,petal?(k?'#ffacd6':'#fff0ee'):['#de6e39','#ffbd38','#9caa33'][k]);
        oval(X,Y,1.6,.21,angle,'#fff0a6');
      }
    }
    c.restore();
  }
  // O atlas meteorológico acompanha a câmera com folga. Quando mudam
  // apenas intensidade e horário, reaproveitamos a superfície pronta.
  let patch;
  function surface(c,x,y,w,h,state,valid){
    if(state.mix<.02||state.event==='sol')return;
    const margin=82,k=1.5;
    if(!patch||patch.event!==state.event||patch.w!==w||patch.h!==h||
       Math.abs(x-patch.x)>=margin-2||Math.abs(y-patch.y)>=margin-2){
      const cv=patch?.cv||document.createElement('canvas');
      const a=Math.floor(x)-margin,b=Math.floor(y)-margin;
      const W=Math.ceil(w+2*margin),H=Math.ceil(h+2*margin);
      cv.width=Math.ceil(W*k);cv.height=Math.ceil(H*k);
      const g=cv.getContext('2d');g.setTransform(k,0,0,k,-a*k,-b*k);
      // Clareia os gramados, preservando os limites de cada rua e as margens.
      const snow=state.event==='neve',rain=state.event==='chuva';
      if(snow||rain){
        g.fillStyle=snow?'#eaf6ff9b':'#25497338';
        for(let i=Math.floor(a/16);i*16<a+W;i++){
          let first=null;
          for(let j=Math.floor(b/16);j*16<b+H+16;j++){
            const ok=j*16<b+H&&valid(i*16+8,j*16+8);
            if(ok&&first===null)first=j;
            if(!ok&&first!==null){g.fillRect(i*16,first*16,16,(j-first)*16);first=null}
          }
        }
      }
      ground(g,a,b,W,H,0,{event:state.event,mix:1},valid);
      patch={cv,a,b,x,y,w,h,event:state.event};
    }
    c.save();c.globalAlpha=state.mix;
    c.drawImage(patch.cv,(x-patch.a)*k,(y-patch.b)*k,w*k,h*k,x,y,w,h);c.restore();
  }
  return {create,draw,ground,surface};
})();
if(typeof module!=='undefined')module.exports=Ceu;
