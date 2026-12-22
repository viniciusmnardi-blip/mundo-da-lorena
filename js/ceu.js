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
    function update(dt){
      if(trial){
        trial.left-=dt;
        if(trial.left>0)return {event:trial.event,mix:trial.event==='sol'?0:Math.min(1,trial.left/3)};
        trial=null;
      }
      clock+=dt;
      if(clock>=due){
        last=(last+1+Math.floor(rand()*(kinds.length-1)))%kinds.length;
        duration=55+rand()*45;clock=0;due=duration+300+rand()*300;
      }
      return {event:clock<duration?kinds[last]:'sol',mix:Math.max(0,Math.min(1,clock/6,(duration-clock)/9))};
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
  function draw(c,x,y,w,h,t,state,birds=true){
    c.save();c.beginPath();c.rect(x,y,w,h);c.clip();clouds(c,x,y,w,h,t);
    const {event,mix}=state;
    const pass=(t+46)%96;
    if(birds&&pass<9&&mix<.2)for(let j=0;j<3;j++)bird(c,x+(w+62)*pass/9-14-j*16,y+h*.28+Math.sin(pass*.75+j)*6+j*8,t+j);
    if(mix>0){
      const rain=event==='chuva',snow=event==='neve';
      c.globalAlpha=mix*(rain?.16:.08);c.fillStyle=rain?'#3d5384':snow?'#cbecff':'#ffdebb';c.fillRect(x,y,w,h);
      const count=Math.min(185,Math.round(w*h/(rain?500:920)));
      for(let i=1;i<=count;i++){
        const r=frac(i*.75487766),s=frac(i*.562393);
        const a=t*(rain?84:snow?9:13)*(r+.8);
        const px=x+frac(s+(t*(rain?-13:8)+Math.sin(t+r*90)*5+x*.25)/w)*w;
        const py=y+frac(r+(a+y*.3)/h)*h;
        c.globalAlpha=mix*(.34+.56*s);
        if(rain){
          c.fillStyle='#cbeeff';c.fillRect(px,py,.42,3);c.fillRect(px-.5,py+3,.42,1.5);
          if(i%7===0){const u=(t*3+s)%1;c.globalAlpha*=1-u;c.strokeStyle='#effaff';c.lineWidth=.32;c.beginPath();c.ellipse(x+r*w,y+s*h,3*u,1.15*u,0,0,7);c.stroke()}
        }else{
          c.fillStyle=snow?'#fff':event==='petalas'?(i%2?'#ffe1ef':'#ff9cbd'):'#e1e981';
          c.fillRect(px,py,1.6,.85);c.fillRect(px+.45,py-.55,.78,snow?1.95:1.25);
        }
      }
    }
    c.restore();
  }
  return {create,draw};
})();
if(typeof module!=='undefined')module.exports=Ceu;
