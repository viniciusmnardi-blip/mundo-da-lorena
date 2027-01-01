// Uma volta inteira em 3.600 segundos ativos. O horário dos responsáveis
// permanece separado e é verificado pela Rotina com o relógio do aparelho.
const Bairro=(()=>{
 const planta=typeof Planta51==='undefined'?require('./planta51'):Planta51;
 const homes=[
   // Os dois últimos móveis são [id, x, y da frente, largura, profundidade]: o que tem
   // frente bonita fica no fundo ou à esquerda; na beira direita, o que olha para dentro.
   ['hortela','Hortelã',['juh','vi'],4,0,['planta',0,5],['cavalete',9,2],'hortinha','tijolos'],
   ['canela','Canela',['jo','airton'],3,3,['louceiro',0,5,1,2],['luminaria',8,2],'pao','luz'],
   ['melodia','Melodia',['japa','eduarda'],1,1,['caixaT',0,5,1,2],['espelho',9,2],'pintura46','perfumaria'],
   ['cometa','Cometa',['alexandre','mariana','max'],2,4,['caixaT',0,5,1,2],['trem',9,6,1,2],'voo','pista'],
   ['cedro','Cedro',['vitorio','tiajo'],5,0,['estante',0,5,1,2],['poltrona',9,5],'carga','vias43'],
   ['amora','Amora',['le','debs'],0,2,['vasos',9,5],['ursinho',0,5],'rosquinhas','garagem']
 ].map(([id,name,ids,wall,floor,a,b,first,second])=>({
   id,x:planta.casas[id],y:planta.casaY,name,ids,wall,floor,first,second,
   beds:ids.map((id,j)=>({id,x:ids.length===1?5:ids.length===2?3+4*j:2+3*j})),
   extras:[a,b]
 }));
 const of=Object.fromEntries(homes.flatMap(h=>h.ids.map(id=>[id,h])));
 const palace={id:'castelo',x:planta.portas.castelo[0],y:planta.portas.castelo[1],name:'Castelo'};
 for(const id of ['ro','vini','joe','una','otto','aila','teslinha'])of[id]=palace;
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
   const members=Object.keys(of).filter(id=>id!=='kurt'&&id!=='japa'),routes=new Map();
   const walkers=[],away=new Set(),sleep=new Set(),entrances=new Set();
   const stores=new Map(Object.entries(Familia.stores).map(([shop,[id]])=>[id,shop]));
   const trips=Passeios.outings(street);
   const debsPath=doors.autos?route(G,block,doors.autos,planta.vitrine.encontro):[];
   trips.path=debsPath;
   const nightly=planta.noturnos.map(([id,x,y],i)=>({
     id,x,y,phase:i*137.5,actor:{...Familia.profiles[id],alpha:1,night:true,action:''}
   }));
   function stroll(h,time){
     if(trips.wet)return;
     // Quatro ciclos de três passeios nas onze horas da noite. O último
     // termina na própria porta às seis da manhã, sem saltar para a cama.
     const manual=state.light==='noite',clock=manual?time+73:((h+5)%24)*150;
     for(const trip of nightly){
       const {id,x,y,phase,actor}=trip;
       const dt=clock-trip.last;
       trip.last=clock;
       if(!(dt>=0&&dt<=1)){
         actor.talk=trip.delay=0;
       }else if(actor.talk>0){
         actor.talk=Math.max(0,actor.talk-dt);
         trip.delay+=dt;
       }else trip.delay=Math.max(0,trip.delay-.25*dt);
       const minute=(clock-phase+412.5)%412.5;
       const span=manual?157:Math.min(157,1650-clock+minute);
       if(minute>=span||!manual&&clock<phase){actor.talk=trip.delay=0;continue}
       const home=of[id];
       if(!routes.has(id))routes.set(id,route(G,block,[home.x,home.y],[x,y]));
       const way=routes.get(id);
       if(way.length<2)continue;
       // Conservar o lugar até a Lolo alcançar o visitante. Ao se despedir
       // ele retoma o passeio, recuperando aos poucos o tempo de espera.
       const local=Math.max(0,minute-trip.delay);
       const d=Math.min(local,span-local)*Math.max(1.45,way.length/(span/2-4));
       Vida36.along(actor,way,d,local>span/2,d>=way.length-1);
       if(actor.talk>0)actor.walk=false;
       actor.threshold=d<1.4;actor.alpha=Math.min(1,d/.7);
       if(actor.threshold)entrances.add(home.id);
       walkers.push(actor);sleep.delete(id);
     }
   }
   // Mantém os bonecos dos deslocamentos separados dos que atendem nas
   // lojas. Só as coordenadas e a pose mudam a cada quadro.
   const commuters=new Map(members.map(id=>{
     const p=Familia.profiles[id]||residents.find(n=>n.id===id);
     const actor={...p,alpha:1,walk:true,action:''};
     if(p?.look)actor.look={...p.look,pad:false,fone:false};
     if(id==='debs')actor.dog={id:'kurt',ani:'kurt',family:true,walk:true};
     return [id,actor];
   }));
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
     if(key==='dia'){
       entrances.delete('autos');entrances.delete('bombons');
       if(!trips.atShop&&Math.min(trips.time-158,318-trips.time)<1.6)entrances.add('autos');
       if(trips.closed&&Math.min(trips.time-200,276-trips.time)<1.6)entrances.add('bombons');
       if(stage===key)return;
     }
     if(stage===key&&key==='sono'){
       for(const actor of walkers)sleep.add(actor.id);
       walkers.length=0;entrances.clear();stroll(h,elapsed);return;
     }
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
       const k=Math.floor(along);
       if(k>=path.length-1){
         if(back){away.add(id);sleep.add(id)}
         continue;
       }
       away.add(id);
       const actor=commuters.get(id);
       actor.alpha=1;actor.threshold=false;
       Vida36.along(actor,path,along);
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
         // Kurt se aproxima da porta antes que a Debs desapareça.
         const slack=Math.min(1,along,distance);
         Vida36.along(actor.dog,path,Math.max(0,along-slack));
         if(along<1)actor.dog.walk=false;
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
   if(h.id==='cedro')props.push(['planta',0,2]);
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
 // Papai Vini e Mamãe Ro, lado a lado na cama do castelo, sob o mesmo cobertor.
 const CASAL=['vini','ro'];
 function couple(c,part,asleep,t){
   const a=part.angle,s=part.size,lx=[Math.cos(a),.6*Math.sin(a)],ly=[-Math.sin(a),.6*Math.cos(a)];
   const deitados=CASAL.filter(id=>asleep.has(id));
   // Quem está mais ao fundo é desenhado primeiro.
   const lugares=deitados.map(id=>{const k=id==='vini'?-8.6:8.6;return {id,u:part.u+(lx[0]*k+ly[0]*9)*s,v:part.v+(lx[1]*k+ly[1]*9)*s}}).sort((p,q)=>p.v-q.v);
   for(const {id,u,v} of lugares){
     const p=Familia.profiles[id];
     Volume.put(c,Bonecos.person(id,{...p.look,pad:false,fone:false,traje:'pijama'},a,0,'lie'),u,v-8.6*s+Math.sin(t*2+(id==='ro'?1.6:0))*.22,s*.84);
   }
   Volume.put(c,Interiores.model(deitados.length?'cobertorCasal':'camaCasalFeita',a),part.u,part.v,s);
   if(!deitados.length)return;
   c.save();c.textAlign='center';c.lineWidth=1.5;
   for(let i=0;i<4;i++){
     const z=(t*.42+i*.25)%1,l=lugares[i%lugares.length];
     c.globalAlpha=Math.sin(z*Math.PI);
     const x=l.u+4*Math.sin(5*z+i)-ly[0]*18*s,y=l.v-ly[1]*18*s-17-z*15;
     c.font='bold '+(5+4*z)+'px sans-serif';c.fillStyle=i===3?'#e4507f':'#664080';c.strokeStyle='#fff6d7';
     c.strokeText(i===3?'♥':'z',x,y);c.fillText(i===3?'♥':'z',x,y);
   }
   c.restore();
 }
 // A cama vai para o quarto do casal. Sem espaço, procura outro cômodo.
 function bedSpot(occupied,salas){
   const livre=(x,y)=>{for(let i=x;i<x+3;i++)for(let j=y;j>y-3;j--)if(occupied(i,j))return false;return true};
   const junto=(x,y)=>{let n=0;for(let i=x-1;i<x+4;i++)for(let j=y-3;j<y+2;j++)if((i<x||i>x+2||j<y-2||j>y)&&occupied(i,j,true))n++;return n};
   let best=null;
   for(const r of salas){
     for(let y=r.y0+2;y<=r.y1;y++)for(let x=r.x;x<=r.x+9;x++){
       if(!livre(x,y))continue;
       const fundo=y===r.y0+2;
       const nota=(fundo?Math.abs(x-r.x-4)*.3:(r.y1-y)*2+(x-r.x)*.8)+junto(x,y)*.25;
       if(!best||nota<best.nota)best={gx:x,gy:y,rot:0,nota};
     }
     if(best)break;
   }
   return best&&{gx:best.gx,gy:best.gy,rot:best.rot};
 }
 // Dormir leva o relógio da vila para as sete e meia da próxima manhã.
 const MANHA=7.5*150;
 function wake(s){
   const passou=wrap(MANHA-(s.light&&s.light!=='auto'?hour(s)*150:s.day34??1200))||3600;
   s.day34=MANHA;s.light='auto';
   return passou;
 }
 return {homes,of,advance,dark,hour,clock,route,schedule,interior,sleeper,couple,bedSpot,wake,CASAL};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Bairro;
