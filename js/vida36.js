// Os percursos usam o mesmo mapa da Lorena. Um passeio parte e volta pelo
// mesmo caminho. A pausa no destino é parte do horário, inclusive ao reabrir.
const Vida36=(()=>{
 function along(n,path,d,back=false,rest=false){
   if(path.length<2)return;
   const i=Math.max(0,Math.min(Math.floor(d),path.length-2)),u=Math.max(0,Math.min(1,d-i));
   const [x,y]=path[i],[a,b]=path[i+1];
   n.fx=x+(a-x)*u;n.fy=y+(b-y)*u;n.walk=!rest;
   n.dir=x!==a?'side':(b<y)!==back?'up':'down';n.flip=(a<x)!==back;
 }
 function create(grid,block,actors,state,agenda){
   const who=Object.fromEntries(actors.map(n=>[n.id,n])),cache=new Map();
   const dogs={una:[7,17],joe:[56,16],otto:[28,28],aila:[42,25]};
   const visits=[
     ['vini','airton',28,99,41,13],['ro','vi',122,184,21,22],
     ['vini',null,235,339,31,30],['ro','juh',384,465,12,18],
     ['ro',null,239,356,31,30],['vini','vi',386,457,21,22]
   ];
   function path(n,x,y,water=false){
     const key=[n.id,x,y].join(':');
     if(!cache.has(key)){
       const a=Bairro.route(grid,block,[n.hx,n.hy],[x,y]);
       if(water&&a.length)a.push([31.5,31.5],[31.5,32.5],[31.5,33.5],[32.5,33.5],[33.5,33.5],[33.5,34.5]);
       cache.set(key,a);
     }
     return cache.get(key);
   }
   const indoors=[];
   let wet=false;
   function sync(dt,time,climate){
     const storm=climate.mix>.15&&['chuva','neve'].includes(climate.event);
     if(storm!==wet){
       wet=agenda.trips.wet=storm;agenda.sync(time);
     }
     indoors.length=0;
     const day=agenda.stage==='dia';
     const elapsed=state.light&&state.light!=='auto'?time:state.day34-1200;
     const t=(elapsed+525)%525;
     for(const n of actors){
       // Enquanto Lorena se aproxima, o cão espera onde foi chamado.
       if(n.ani&&day&&n.talk>0){
         n.talk=Math.max(0,n.talk-dt);n.walk=false;n.pause=(n.pause||0)+dt;continue;
       }
       if(n.roaming||n.cover||n.chat||n.inside){
         n.roaming=n.cover=n.chat=n.inside=n.swim=false;
         n.fx=n.hx+.5;n.fy=n.hy+.5;n.walk=false;n.dir='down';n.flip=false;
       }
       if(!day||!agenda.work(n.id))continue;
       if(dogs[n.id]){
         const way=path(n,...dogs[n.id]),len=way.length-1;
         if(len<1)continue;
         n.roaming=true;
         const period=2*len+15;
         const phase=(((elapsed-(n.pause||0))*1.55+7*n.hx+(n.id==='otto'?6:0))%period+period)%period;
         const d=Math.min(phase,2*len+8-phase);
         along(n,way,d,d<phase,d<0||d>len||n.talk>0);

       }
     }
     if(!day)return;
     if(wet){
       for(const n of actors)if(!n.ani){
         n.cover=true;n.action='';n.walk=false;
         if(n.id==='vini'||n.id==='ro'){
           n.inside=true;indoors.push({...n,fx:n.id==='ro'?16.5:21.5,fy:17.5});
         }
         if(n.id==='juh'){n.fx=13.5;n.fy=16.04}
         if(n.id==='max'){n.fx=51.34;n.fy=43.22}
         if(n.id==='alexandre'){n.fx=50.36;n.fy=43.64}
       }
       return;
     }
     const alternate=Math.floor(elapsed/525)&1;
     for(const [id,other,start,end,x,y] of visits){
       if(t<start||t>=end)continue;
       if(start>200&&alternate!==Number(start===239||start===386))continue;
       const n=who[id],friend=who[other],way=path(n,x,y,!other),len=way.length-1;
       if(len<1||friend&&friend.id==='juh'&&Familia.lesson.step>=0)continue;
       const back=t>(start+end)*.5,d=Math.min(t-start,end-t)*1.56;
       n.roaming=true;along(n,way,d,back,d>=len);
       if(!friend&&d>len-5.5){
         n.swim=true;
         if(d>=len){
           const a=2*Math.PI*(t-start-len/1.56)/(end-start-2*len/1.56);
           n.fx+=1.6*Math.sin(2*a);n.fy+=1.12*(1-Math.cos(2*a));
           n.flip=Math.cos(2*a)<0;n.dir='side';
         }
       }else if(friend&&d>=len){
         n.chat=friend.chat=true;n.dir=friend.dir='side';n.flip=friend.fx<n.fx;friend.flip=!n.flip;
       }
     }
   }
   return {sync,indoors,cache,get wet(){return wet}};
 }
 function bubble(c,t,n){
   if((Math.floor(t/2)%2===0)!==n.flip)return;
   c.save();c.translate(n.flip?3:-3,-33+Math.sin(t*3)*.65);
   c.fillStyle='#fffdf0';c.beginPath();c.ellipse(0,0,6.5,4,0,0,Math.PI*2);c.fill();
   c.fillStyle='#b74d77';
   for(let i=-1;i<=1;i++){c.beginPath();c.arc(i*3,Math.sin(t*6+i)*.52,.94,0,Math.PI*2);c.fill()}
   c.restore();
 }
 return {create,along,bubble};
})();
