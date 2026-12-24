// Uma volta inteira em 3.600 segundos ativos. O horário dos responsáveis
// permanece separado e é verificado pela Rotina com o relógio do aparelho.
const Bairro=(()=>{
 const homes=[
   ['hortela',9,'Hortelã',['juh','vi'],4,0,'planta','cavalete','hortinha','tijolos'],
   ['canela',21,'Canela',['jo','airton'],3,3,'louceiro','luminaria','pao','luz'],
   ['melodia',33,'Melodia',['japa','eduarda'],1,1,'piano','espelho','discos','perfumaria'],
   ['cometa',45,'Cometa',['alexandre','mariana','max'],2,4,'caixaT','trem','voo','pista'],
   ['cedro',57,'Cedro',['vitorio'],5,0,'estante','poltrona','carga','ritmo'],
   ['amora',69,'Amora',['le','debs'],0,2,'vasos','ursinho','rosquinhas','banhoPet']
 ].map(([id,x,name,ids,wall,floor,a,b,first,second])=>({
   id,x,y:77,name,ids,wall,floor,first,second,
   beds:ids.map((id,j)=>({id,x:ids.length===1?5:ids.length===2?3+4*j:2+3*j})),
   extras:[[a,0,5],[b,8,6]]
 }));
 const of=Object.fromEntries(homes.flatMap(h=>h.ids.map(id=>[id,h])));
 const palace={id:'castelo',x:28,y:12,name:'Castelo'};
 for(const id of ['ro','vini','joe','una','otto','aila'])of[id]=palace;
 of.kurt=of.debs;
 const wrap=v=>(v%3600+3600)%3600;
 function advance(s,seconds){
   if(!Number.isFinite(s.day34))s.day34=1200;
   if(!s.light||s.light==='auto')s.day34=wrap(s.day34+seconds);
 }
 function hour(s){
   if(s.light==='dia')return 12;
   if(s.light==='tarde')return 17.8;
   if(s.light==='noite')return 23;
   return wrap(s.day34??1200)/150;
 }
 function dark(s){
   const h=hour(s);
   if(h<5||h>=20)return 1;
   const f=Math.max(0,Math.min(1,h<8?(8-h)/3:(h-16)/4));
   return f*f*(3-2*f);
 }
 function clock(s){
   const n=Math.floor(hour(s)*60+1e-9)%1440;
   return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
 }
 // O passeio usa a malha da cidade. Ruas, pontes e alamedas têm preferência.
 function route(G,blocked,start,end){
   const w=G[0].length,h=G.length,n=w*h,src=start[1]*w+start[0],dest=end[1]*w+end[0];
   const cost=new Int32Array(n).fill(1e8),prev=new Int32Array(n).fill(-1);
   const buckets=[[src]];cost[src]=0;
   for(let d=0;d<buckets.length;d++){
     const q=buckets[d];if(!q)continue;
     for(const v of q){
       if(cost[v]!==d)continue;
       if(v===dest){
         const points=[];
         for(let k=v;k!==-1;k=prev[k])points.push([k%w+.5,Math.floor(k/w)+.5]);
         return points.reverse();
       }
       for(const delta of [-1,1,-w,w]){
         const k=v+delta,x=k%w,y=Math.floor(k/w);
         if(k<0||k>=n||x<2||x>=w-2||G[y][x]==='w'||blocked.has(x+','+y))continue;
         const t=d+('psb'.includes(G[y][x])?2:G[y][x]==='f'?11:5);
         if(cost[k]<=t)continue;
         cost[k]=t;prev[k]=v;(buckets[t]??=[]).push(k);
       }
     }
   }
   return [];
 }
 function schedule(G,block,residents,street,doors,state,extra){
   const members=Object.keys(of).filter(id=>id!=='kurt'),routes=new Map();
   const walkers=[],away=new Set(),sleep=new Set(),entrances=new Set();
   const stores=new Map(Object.entries(Familia.stores).map(([shop,[id]])=>[id,shop]));
   const trips=Passeios.outings(street);
   const debsPath=doors.autos?route(G,block,doors.autos,[69,16]):[];
   trips.path=debsPath;
   const late=[['airton',42,16,0],['japa',28,16,140],['mariana',55,25,270]];
   function stroll(h,time){
     const clock=state.light==='noite'?time+73:((h+5)%24)*150;
     for(const [id,x,y,phase] of late){
       const minute=(clock-phase+400)%400;
       if(minute>=157||trips.wet||state.light!=='noite'&&(clock<phase||clock-minute+157>1649))continue;
       const home=of[id];
       if(!routes.has(id))routes.set(id,route(G,block,[home.x,home.y],[x,y]));
       const way=routes.get(id);
       if(way.length<2)continue;
       const actor={...Familia.profiles[id],alpha:1,night:true,action:''};
       const d=Math.min(minute,157-minute)*Math.max(1.45,way.length/74);
       Vida36.along(actor,way,d,minute>78.5,d>=way.length-1);
       if(d<1.4)entrances.add(home.id);
       walkers.push(actor);sleep.delete(id);
     }
   }
   const work=id=>!away.has(id==='kurt'?'debs':id)&&!(id==='le'&&trips.closed||id==='vitorio'&&trips.travel);
   let stage='';
   function origin(id){
     const store=stores.get(id);
     if(store&&id!=='ro'&&doors[store])return doors[store];
     const n=residents.find(n=>n.id===id)||street.actors[0];
     return [Math.floor(n.fx),Math.floor(n.fy)];
   }
   function sync(elapsed=0){
     const h=hour(state),key=h>=19||h<6?'sono':h>=18?'volta':h<7?'ida':'dia';
     trips.sync(state,key==='dia'&&!trips.wet,elapsed);
     if(stage===key&&key==='dia')return;
     const back=key==='volta',walking=back||key==='ida';
     if(stage!==key)routes.clear();
     stage=key;walkers.length=0;away.clear();sleep.clear();entrances.clear();
     if(key==='dia')return;
     for(const [i,id] of members.entries()){
       const home=of[id];
       const offset=i*2.6;
       const elapsed=(h-(back?18:6))*150-offset+1e-9;
       if(walking&&elapsed<0&&back)continue;
       if(!walking||elapsed<0){away.add(id);sleep.add(id);continue}
       if(!routes.has(id)){
         const goal=[home.x,home.y],from=origin(id);
         let path=route(G,extra?extra():block,from,goal);
         if(!path.length)path=route(G,block,from,goal);
         routes.set(id,back?path:path.reverse());
       }
       const path=routes.get(id),along=elapsed*Math.max(1.63,path.length/102);
       const k=Math.floor(along),u=along-k;
       if(k>=path.length-1){
         if(back){away.add(id);sleep.add(id)}
         continue;
       }
       away.add(id);
       const [x,y]=path[k],[a,b]=path[k+1];
       const person=Familia.profiles[id]||residents.find(n=>n.id===id);
       const actor={...person,alpha:1,fx:x+(a-x)*u,fy:y+(b-y)*u,walk:true,action:'',dir:x!==a?'side':b<y?'up':'down',flip:a<x};
       if(person.look)actor.look={...person.look,pad:false,fone:false};
       // A folha da porta se move antes da chegada. Só a última fração
       // do passo desaparece na soleira, com o corpo ainda à frente da fachada.
       const distance=back?path.length-1-along:along;
       const store=stores.get(id);
       const fromWork=path.length-1-distance;
       if(distance<1.45||store&&id!=='ro'&&fromWork<1.45){
         const homeEnd=distance<1.45;
         entrances.add(homeEnd?home.id:store);
         actor.threshold=true;
         actor.alpha=Math.min(1,(homeEnd?distance:fromWork)/.7);
       }
       walkers.push(actor);
       if(id==='debs'){
         const [bx,by]=path[Math.max(0,k-1)];
         actor.dog={id:'kurt',ani:'kurt',family:true,walk:true,fx:bx+(x-bx)*u,fy:by+(y-by)*u,dir:actor.dir,flip:actor.flip};
       }
     }
     if(key==='sono')stroll(h,elapsed);
     if(sleep.has('debs'))sleep.add('kurt');
   }
   return {sync,work,trips,sleep,walkers,routes,entrances,get stage(){return stage}};
 }
 function interior(h,WALLS,FLOORS){
   const props=h.beds.map(b=>['cama',b.x-1,3,2,2,b.id]);
   props.push(...h.extras);
   if(h.id==='amora')props.push(['pufe',6,5,1,1,'kurt']);
   if(h.id==='cedro')props.push(['planta',1,3]);
   return {home:h,props,n:'CASA '+h.name.toUpperCase(),greet:'Bem-vinda à Casa '+h.name+'!',wall:WALLS[h.wall],floor:FLOORS[h.floor],keeper:null};
 }
 function sleeper(c,obj,t){
   const id=obj.source[5],p=Familia.profiles[id];
   const {u,v}=obj,k=id==='max'?.72:.94;
   const im=p?Bonecos.person(id,{...p.look,pad:false,fone:false,traje:'pijama'},Vista.angle,0,'lie'):Bonecos.pet('kurt',Vista.angle,0);
   Volume.put(c,im,u,v-(p?8:4)+Math.sin(t*2+u)*.34,p?k:.9);
   c.save();c.fillStyle='#664080';c.strokeStyle='#fff6d7';c.lineWidth=1.5;c.textAlign='center';
   for(let i=0;i<2;i++){
     const z=(t*.53+.5*i)%1;c.globalAlpha=Math.sin(z*Math.PI);
     c.font='bold '+(5+4*z)+'px sans-serif';
     const x=u+6+3*Math.sin(5*z),y=v-17-z*15;
     c.strokeText('z',x,y);c.fillText('z',x,y);
   }
   c.restore();
 }
 return {homes,of,advance,dark,hour,clock,route,schedule,interior,sleeper};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Bairro;
