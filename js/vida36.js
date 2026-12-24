// O relógio da vila determina os passeios. A posição pode ser reconstituída
// ao voltar de um minijogo sem simular os quadros que passaram.
const Vida36=(()=>{
 const clamp=v=>Math.max(0,Math.min(1,v));
 const ease=v=>v*v*(2-v);
 function along(n,path,d,back=false,rest=false){
   if(path.length<2)return;
   const i=Math.max(0,Math.min(Math.floor(d),path.length-2)),u=clamp(d-i);
   const [x,y]=path[i],[a,b]=path[i+1];
   n.fx=x+(a-x)*u;n.fy=y+(b-y)*u;n.walk=!rest;
   n.dir=x!==a?'side':(b<y)!==back?'up':'down';n.flip=(a<x)!==back;
   // Cortar só a pontinha de uma curva. Os pés ficam no quadrado livre.
   if(rest)return;
   const k=u<.5?i:i+1;
   if(k<1||k>=path.length-1)return;
   const [px,py]=path[k-1],[cx,cy]=path[k],[nx,ny]=path[k+1];
   if(px===nx||py===ny)return;
   const blend=(u<.5?.5-u:u-.5)**2*.5;
   n.fx+=(px+nx-2*cx)*blend;n.fy+=(py+ny-2*cy)*blend;
 }
 const dogs={
   una:[[7,17],[11,17,'juh']],joe:[[56,16],[40,14,'airton']],
   otto:[[28,28],[20,23,'vi']],aila:[[42,25],[32,23,'vitorio']],
   teslinha:[[46,16],[25,15,'ro']]
 };
 // Origem, anfitrião, início, fim, destino e, quando houver, turno (0/1).
 const visits=[
   // Dois passos entre adultos. O lado oeste da obra deixa os operários livres.
   ['vini','airton',28,99,42,13],['ro','vi',122,184,18,22],
   ['vini',null,235,339,31,30,0],['ro','juh',384,465,13,18,0],
   ['ro',null,239,356,31,30,1],['vini','vi',386,457,18,22,1],
   ['vitorio','airton',185,242,42,13,0],['vitorio','vi',333,380,18,22,0],
   ['vi','juh',208,273,13,18,1],['airton','vini',305,368,33,14,1],
   ['vini','vitorio',396,468,30,22,0],['ro','airton',387,463,42,13,1]
 ];
 const shelters={vini:[28,12],ro:[28,12],juh:[13,16],max:[51,43],alexandre:[50,43]};
 // Alinhamento da dupla sob o guarda-chuva na projeção da Vila.
 const under={juh:[13.5,16.04],max:[51.40,43.15],alexandre:[50.32,43.81]};
 function create(grid,block,actors,state,agenda){
   const who=Object.fromEntries(actors.map(n=>[n.id,n])),cache=new Map();
   // Evitar passar por dentro de quem está trabalhando, mesmo se for um atalho.
   const lanes=new Set(block);
   for(const n of actors)if(!n.ani)lanes.add(n.hx+','+n.hy);
   function path(n,x,y,water=false){
     const key=[n.id,x,y].join(':');
     if(!cache.has(key)){
       const a=Bairro.route(grid,lanes,[n.hx,n.hy],[x,y]);
       if(water&&a.length)a.push([31.5,31.5],[31.5,32.5],[31.5,33.5],[32.5,33.5],[33.5,33.5],[33.5,34.5]);
       cache.set(key,a);
     }
     return cache.get(key);
   }
   // Um passeio longo e uma visita curta para cada cão. Esperas de durações
   // diferentes evitam que os cães virem ao mesmo tempo.
   const plans=new Map();
   function dogWalk(n,elapsed,dt){
     if(n.talk>0){
       n.talk=Math.max(0,n.talk-dt);n.walk=false;n.pause=(n.pause||0)+dt;
       n.happy=true;n.sniff=n.resting=false;return;
     }
     let plan=plans.get(n);
     if(!plan){
       plan=dogs[n.id].map(([x,y,host],i)=>{
         const way=path(n,x,y),len=way.length-1;
         return {way,len,host,wait:i?11:8,period:len*2+(i?15:12)};
       });
       plans.set(n,plan);
     }
     n.roaming=true;n.happy=false;
     const total=plan[0].period+plan[1].period;
     // Voltas inteiras entre as sete da manhã e as seis da tarde.
     // Quem parou para brincar recupera o ritmo aos poucos.
     const auto=!state.light||state.light==='auto';
     const speed={una:1.41,joe:1.53,otto:1.44,aila:1.61,teslinha:1.48}[n.id];
     const pace=auto?total*Math.round(1650*speed/total)/1650:speed;
     if(n.pause>0)n.pause=Math.max(0,n.pause-dt*Math.max(.14,n.pause/Math.max(.1,1500-elapsed)));
     const clock=elapsed+150-(n.pause||0);
     let phase=((clock*pace)%total+total)%total;
     const second=phase>=plan[0].period;
     const {way,len,wait,host}=plan[+second];
     if(second)phase-=plan[0].period;
     const d=Math.min(phase,2*len+wait-phase);
     n.sniff=d>len;
     // Cães descansam na praça na volta. Parados, olham na direção em que chegaram.
     n.resting=d<0;
     along(n,way,d,d<phase,d<0||d>len);
     if(n.sniff&&host&&who[host]){
       const friend=who[host];
       if(!friend.walk&&!friend.chat&&!friend.cover&&Math.hypot(friend.fx-n.fx,friend.fy-n.fy)<1.58&&agenda.work(host)){
         n.happy=true;n.dir=friend.fx===n.fx?friend.fy<n.fy?'up':'down':'side';
         n.flip=friend.fx<n.fx;
       }
     }
   }
   const indoors=[],parents=new Map();
   for(const id of ['vini','ro'])if(who[id])parents.set(id,{...who[id],inside:true,walk:false,cover:true,fx:id==='ro'?16.5:21.5,fy:17.5});
   const sheltersInUse=new Map();
   // Em uma mudança gradual, sair da água pela margem e buscar a porta.
   // Na seleção instantânea pela janela, mostrar o destino imediatamente.
   function moveToCover(n,into){
     const home=shelters[n.id],parent=parents.has(n.id);
     const goal=into?home:[n.hx,n.hy];
     const origin=parent&&!into?[home[0]+.5,home[1]+.5]:[n.fx,n.fy];
     const way=[origin];
     if(n.swim&&into){
       const end=origin[1]>34?34:Math.floor(origin[1]);
       way.push([31.5,end+.5],[31.5,30.5]);
     }
     const p=way.at(-1);
     const road=Bairro.route(grid,block,[Math.floor(p[0]),Math.floor(p[1])],goal);
     if(!road.length)return;
     for(let i=1;i<road.length;i++)way.push(road[i]);
     if(way.length===1)way.push(road[0]);
     if(into&&under[n.id])way[way.length-1]=under[n.id];
     // Reamostrar segmentos maiores da parte livre do lago para manter a
     // velocidade ao sair da água, com a mesma boia até alcançar a areia.
     const full=[way[0]];
     for(let i=1;i<way.length;i++){
       const [x,y]=way[i-1],[u,v]=way[i],count=Math.ceil(Math.hypot(x-u,y-v));
       for(let k=1;k<=count;k++)full.push([x+(u-x)*k/count,y+(v-y)*k/count]);
     }
     if(full.length>1)sheltersInUse.set(n,{full,d:0,into});
   }
   function seeking(n,dt){
     const step=sheltersInUse.get(n);
     if(!step)return false;
     if(n.talk>0)n.talk=Math.max(0,n.talk-dt);
     else step.d+=dt*(parents.has(n.id)?2.2:1.6);
     if(step.d>=step.full.length-1){sheltersInUse.delete(n);return false}
     along(n,step.full,step.d,false,n.talk>0);
     n.roaming=true;n.action='';n.cover=step.into;
     n.swim=grid[Math.floor(n.fy)]?.[Math.floor(n.fx)]==='w';
     if(parents.has(n.id)&&Math.hypot(n.fx-28.5,n.fy-12.5)<1.4)agenda.entrances.add('castelo');
     return true;
   }
   // O relógio do visitante para enquanto Lorena se aproxima para conversar.
   // Recuperar o passo devagar, sem pular da calçada para o destino.
   const delays=new Map();
   function visitClock(n,t,dt,end){
     let delay=delays.get(n)||0;
     if(n.talk>0){
       delay+=dt;n.talk=Math.max(0,n.talk-dt);
     }else if(delay>0)delay=Math.max(0,delay-dt*Math.max(.2,delay/Math.max(.1,end-t)));
     if(delay)delays.set(n,delay);
     else if(delays.size)delays.delete(n);
     return t-delay;
   }
   let wet=false,lastTime=null,quietUntil=-Infinity;
   function sync(dt,time,climate){
     const storm=climate.mix>(wet?.095:.15)&&(climate.event==='chuva'||climate.event==='neve');
     const day=agenda.stage==='dia',elapsed=state.light&&state.light!=='auto'?time:state.day34-1200;
     const t=(elapsed+525)%525,alternate=Math.floor(elapsed/525)&1;
     const jump=lastTime===null||Math.abs(elapsed-lastTime)>1;
     lastTime=elapsed;
     if(!day||jump){delays.clear();sheltersInUse.clear();quietUntil=-Infinity}
     if(day)agenda.entrances.delete('castelo');
     if(storm!==wet){
       wet=agenda.trips.wet=storm;agenda.sync(time);delays.clear();
       sheltersInUse.clear();
       if(day&&!jump&&(storm?climate.mix<.95:climate.mix>0)){
         for(const n of actors)if(shelters[n.id])moveToCover(n,storm);
         // Nada de entrar no lago a meio de um mergulho se o céu abriu.
         quietUntil=elapsed;
       }
       if(storm)Object.assign(Familia.lesson,{step:-1,stage:-1,time:0,idle:0});
     }
     indoors.length=0;
     for(const n of actors){
       if(n.ani&&day&&agenda.work(n.id)){dogWalk(n,elapsed,dt);continue}
       if(n.roaming||n.cover||n.chat||n.inside){
         n.roaming=n.cover=n.chat=n.inside=n.swim=n.happy=n.sniff=n.resting=false;
         n.fx=n.hx+.5;n.fy=n.hy+.5;n.walk=false;n.dir='down';n.flip=false;
       }
       if(!day||n.ani||!agenda.work(n.id))continue;
       if(seeking(n,dt)||!wet)continue;
       n.cover=true;n.action='';n.walk=false;
       if(parents.has(n.id)){
         n.inside=true;indoors.push(parents.get(n.id));
       }
       if(under[n.id])[n.fx,n.fy]=under[n.id];
     }
     if(!day||wet)return;
     for(const [id,other,start,stop,x,y,turn] of visits){
       const end=(!state.light||state.light==='auto')?Math.min(stop,1500-(elapsed-t)):stop;
       if(t<start||t>=end||turn!=null&&alternate!==turn||elapsed-t+start<=quietUntil)continue;
       const n=who[id],friend=who[other];
       if(!n||!agenda.work(id)||other&&!agenda.work(other)||sheltersInUse.has(n)||sheltersInUse.has(friend))continue;
       const way=path(n,x,y,!other),len=way.length-1;
       if(len<1)continue;
       const local=Math.max(start,visitClock(n,t,dt,end));
       const back=local>(start+end)*.5,remaining=Math.min(local-start,end-local)*1.56;
       // Meio passo para acelerar ou frear. O banho conserva o relógio da boia.
       const d=other&&remaining<1?ease(remaining):other&&remaining>len-1&&remaining<len?len-ease(len-remaining):remaining;
       n.roaming=true;along(n,way,d,back,d>=len);
       if(n.talk>0)n.walk=false;
       if(!friend&&d>len-5.5){
         n.swim=true;
         if(d>=len){
           const a=2*Math.PI*(local-start-len/1.56)/(end-start-2*len/1.56);
           n.fx+=1.6*Math.sin(2*a);n.fy+=1.12*(1-Math.cos(2*a));
           n.flip=Math.cos(2*a)<0;n.dir='side';
         }
       }else if(friend){
         // A projeção desloca para baixo a pessoa à direita. Terminar o
         // último passo um pouco para o fundo deixa os rostos lado a lado.
         const sign=x>friend.hx?1:-1,approach=clamp(d-len+1);
         n.fy-=sign*.36*approach*approach*(3-2*approach);
         if(d<len||friend.walk||friend.id==='juh'&&Familia.lesson.step>=0)continue;
         if(n.talk>0||friend.talk>0){
           n.dir='side';n.flip=sign>0;continue;
         }
         n.chat=friend.chat=true;n.dir=friend.dir='side';n.flip=friend.fx<n.fx;friend.flip=!n.flip;
       }
     }
   }
   return {sync,indoors,cache,get wet(){return wet}};
 }
 function heart(c,x,y,r){
   c.fillStyle='#ee5c82';c.beginPath();c.moveTo(x,y+r);
   c.bezierCurveTo(x-2*r,y-r*.35,x-r*.5,y-1.6*r,x,y-r*.54);
   c.bezierCurveTo(x+r*.5,y-1.6*r,x+2*r,y-r*.35,x,y+r);c.fill();
 }
 function petMotion(c,n,t){
   if(n.happy){
     const phase=(t+n.hx)%5.5;
     if(phase<1.15){
       c.save();c.globalAlpha*=Math.sin(phase*2.73);heart(c,2*Math.sin(phase*4),-14-5*phase,2.4);c.restore();
     }
     if(phase<1.35)c.translate(0,-Math.abs(Math.sin(phase*Math.PI*2/1.35))*.92);
   }else if(n.sniff){
     const step=(n.hx+t)%3.7;
     if(step<2.2)c.rotate((n.flip?-1:1)*(.09+.07*Math.sin(step*5))*Math.sin(step*Math.PI/2.2));
   }else if(n.resting)c.translate(0,Math.sin(t*2+n.hx)*.22);
   else if(n.walk)c.translate(0,-Math.abs(Math.sin(t*9))*.62);
 }
 function bubble(c,t,n){
   const cycle=Math.floor(t/3.4),u=t%3.4;
   if((cycle%2===0)!==n.flip||u>1.62)return;
   c.save();c.translate(n.flip?2:-2,-34+Math.sin(t*3)*.43);
   c.globalAlpha*=clamp(Math.min(u,1.62-u)*5)*.91;
   const scale=.75+.13*clamp(u*6);c.scale(scale,scale);
   c.fillStyle='#fffdf0';c.beginPath();c.ellipse(0,0,6.5,4.5,0,0,Math.PI*2);c.fill();
   c.beginPath();c.moveTo(-2,3);c.lineTo(0,6);c.lineTo(1,3);c.fill();
   if(cycle%5===1)heart(c,0,0,2.8);
   else if(cycle%5===3){
     c.fillStyle='#f79d32';c.beginPath();c.arc(0,0,2.45,0,7);c.fill();
     for(let i=0;i<6;i++){
       c.fillStyle='#ffd355';c.beginPath();c.arc(3.2*Math.cos(1.047*i),3.2*Math.sin(1.047*i),.76,0,7);c.fill();
     }
   }else{
     c.fillStyle='#b74d77';
     for(let i=-1;i<=1;i++){c.beginPath();c.arc(i*3,Math.sin(t*6+i)*.52,.94,0,Math.PI*2);c.fill()}
   }
   c.restore();
 }
 return {create,along,bubble,petMotion};
})();
