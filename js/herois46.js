// O resgate usa os mesmos bonequinhos 3D que o Romeuzinho leva na mão.
const Herois46=(()=>{
 const id='herois46',keys=[id],title='RESGATE NO CÉU',desc='Leve o herói até o cachorrinho e volte para casa.';
 const home=[95,314],pets=['teslinha','joe','una','otto','aila'];
 // Um caminho para chegar, outro para voltar, com o cachorro nos braços.
 // Nuvens de chuva fora do caminho pontilhado. Quem corta caminho leva um susto e volta.
 const chuva=[[],[],[[405,240]],[[430,250]],[]];
 const maps=[
  [[609,216,'dog']],
  [[273,148],[445,239],[609,158,'dog']],
  [[231,245],[386,107],[607,176,'dog'],[489,319],[312,386]],
  [[234,156,'shield'],[420,143,'cloud'],[606,233,'dog'],[415,365],[253,306]],
  [[208,181],[330,97,'shield'],[481,165,'cloud'],[602,284,'dog'],[464,356,'shield'],[308,320,'cloud'],[204,401]]
 ];
 function create(level=1){
   const nodes=maps[level-1].map(([x,y,kind])=>({x,y,kind:kind||'star'}));
   nodes.push({x:home[0],y:home[1],kind:'home'});
   return {level,nodes,i:0,x:home[0],y:home[1],time:0,at:-3,holding:null,dog:false,shield:false,win:false,flash:null,trail:[],erros:0,susto:-9,chama:-9,chuva:chuva[level-1]};
 }
 function hint(g){
   if(g.win)return 'Chegamos!';
   if(g.time-g.susto<2.4)return 'Desvie das nuvens escuras!';
   const k=g.nodes[g.i].kind;
   if(k==='shield')return 'Pegue o escudo para atravessar a nuvem.';
   if(k==='home')return 'Agora, leve o cachorrinho para casa.';
   if(k==='star')return 'Voe pelas estrelas que estão brilhando.';
   if(k==='cloud')return 'Passe pelo meio da nuvem com o escudo.';
   return desc;
 }
 // Ao soltar, o herói volta voando (no tick) até o último ponto alcançado.
 const base=g=>g.i?[g.nodes[g.i-1].x,g.nodes[g.i-1].y]:home;
 function cancel(g){g.holding=null}
 function trovao(g){
   const nuvens=g.nodes.slice(g.i).filter(n=>n.kind==='cloud'&&!(g.shield&&n===g.nodes[g.i])).map(n=>[n.x,n.y]).concat(g.chuva);
   return nuvens.find(([x,y])=>Math.hypot(g.x-x,g.y-y)<44);
 }
 // Detecta cruzamentos mesmo quando o tablet junta dois movimentos.
 function hit(ax,ay,bx,by,node){
   const dx=bx-ax,dy=by-ay;
   const p=Math.max(0,Math.min(1,((node.x-ax)*dx+(node.y-ay)*dy)/(dx*dx+dy*dy||1)));
   return Math.hypot(ax+dx*p-node.x,ay+dy*p-node.y)<(node.kind==='star'?41:53);
 }
 function act(g,x,y,mode,pointer=1){
   if(g.win)return;
   if(mode==='down'){
     if(g.holding!==null)return;
     // Tocou longe: um anel mostra onde o herói está.
     if(Math.hypot(x-g.x,y-g.y)>73){g.cade=g.time;return}
     g.holding=pointer;return 'take';
   }
   if(g.holding!==pointer)return;
   if(mode==='cancel'){cancel(g);return}
   const ax=g.x,ay=g.y,n=g.nodes[g.i];
   g.x=Math.max(40,Math.min(680,x));g.y=Math.max(52,Math.min(423,y));
   let result;
   if(hit(ax,ay,g.x,g.y,n)&&(n.kind!=='cloud'||g.shield)){
     if(n.kind==='shield')g.shield=true;
     if(n.kind==='cloud')g.shield=false;
     if(n.kind==='dog')g.dog=true;
     g.i++;g.at=g.time;g.flash=n;result='got';
     if(g.i===g.nodes.length){g.win=true;cancel(g);return 'win'}
   }
   if(!result){
     const [bx,by]=base(g),n=trovao(g);
     if(n&&Math.hypot(n[0]-bx,n[1]-by)>60){g.susto=g.time;g.erros++;cancel(g);return 'ops'}
     // Passou direto por outro amigo ou estrela: o alvo certo chama de novo.
     if(g.time-g.chama>1&&g.nodes.slice(g.i+1).some(q=>q.kind!=='cloud'&&Math.hypot(g.x-q.x,g.y-q.y)<40))g.chama=g.time;
   }
   if(mode==='up')cancel(g);
   return result;
 }
 function tick(g,dt){
   g.time+=dt;
   if(g.holding===null&&!g.win){
     const [bx,by]=base(g),d=Math.hypot(bx-g.x,by-g.y),k=Math.max(d*(1-Math.exp(-dt*7)),240*dt);
     if(d<=k){g.x=bx;g.y=by}else{g.x+=(bx-g.x)/d*k;g.y+=(by-g.y)/d*k}
   }
   if(g.holding!==null)g.trail.push({x:g.x,y:g.y,t:g.time});
   while(g.trail.length&&(g.time-g.trail[0].t>.38||g.trail.length>14))g.trail.shift();
 }
 function draw(c,g){
   c.save();
   const size=c.canvas?.width||720,t=g.time,L=g.level,period=2*Math.PI;
   c.scale(size/720,size/720);
   const fill=color=>{c.fillStyle=color;c.fill()};
   const ring=(col,n)=>{c.strokeStyle=col;c.lineWidth=n;c.stroke()};
   const ball=(x,y,r,col,edge,width=3)=>{c.beginPath();c.arc(x,y,r,0,period);fill(col);if(edge)ring(edge,width)};
   const box=(x,y,w,h,r,col)=>{c.beginPath();c.roundRect(x,y,w,h,r);fill(col)};
   function star(x,y,r,col,edge){
     c.beginPath();
     for(let j=0;j<10;j++){
       const a=j*Math.PI/5,d=r*(j%2?.52:1);
       c.lineTo(x+d*Math.sin(a),y-d*Math.cos(a));
     }
     c.closePath();if(edge)ring(edge,6);fill(col);
   }
   function cloud(x,y,r,col){
     for(const [u,v,k]of [[-1,0,.68],[.94,-.04,.73],[.37,-.37,.8],[-.38,-.6,.95],[0,0,.79]])ball(x+u*r,y+v*r,k*r,col);
   }
   c.lineJoin=c.lineCap='round';
   const grad=c.createLinearGradient(0,0,0,455);
   const late=L>=4;
   grad.addColorStop(0,['','#3e9bea','#409cca','#8a75da','#6253ad','#32286b'][L]);
   grad.addColorStop(.62,late?'#cd99cc':'#96e5fc');
   grad.addColorStop(1,late?'#ffc390':'#ffefce');c.fillStyle=grad;c.fillRect(0,0,720,480);
   ball(596,75,61,'#fffce534');ball(596,75,46,late?'#fff9d9':'#ffedab');
   if(late)for(let j=0;j<22;j++)star(j*163%720,(j*71)%225,2.5+Math.sin(t+j),'#fff7cc');
   for(let j=0;j<7;j++)cloud((j*173+13*t+14)%917-98,75+(j*73)%251,22+4*(j%4),'#fff7fe56');
   for(let i=0;i<19;i++){
     const x=i*42-22,y=306+(i*91+L*13)%116;
     box(x,y,40,200,6,late?'#8875b6':'#78b7da');
     for(let j=0;j<6;j++)for(let k=0;k<2;k++)box(x+7+16*k,y+9+17*j,9,9,2,(j+i+k)%3?'#ffffff50':'#ffedb5');
   }
   for(let k=0;k<2;k++){
     const x=k?601:91,y=k?g.nodes.find(p=>p.kind==='dog').y+60:381;
     const wall=k?'#cf6374':'#287f9d';
     box(x-69,y,138,480-y+9,6,wall);
     for(let i=0;i<4;i++)for(let j=0;j<6;j++){
       box(x-57+30*i,y+14+37*j,21,27,4,'#532e595c');
       box(x-54+30*i,y+17+37*j,15,19,2,(i+j+L)%3?'#abefef':'#ffdb8b');
     }
     box(x-83,y-8,166,17,6,k?'#933f79':'#226780');
     box(x-83,y-15,166,16,7,'#fff2d8');
     box(x-76,y-14,152,8,4,'#f3bc8e');
   }
   for(let j=0;j<8;j++)cloud(j*109-20,500+4*Math.sin(.6*t+j),44,'#fff9ef');
   const target=g.nodes[g.i],fly=g.holding!==null;
   if(!g.win){
     // Só o próximo destino pulsa. O arco pontilhado acompanha a mão.
     const x=g.x,y=g.y;
     c.save();c.setLineDash([3,13]);c.lineDashOffset=-t*21;
     c.beginPath();c.moveTo(x,y);c.lineTo(target.x,target.y);ring('#69447560',9);ring('#fffdef',5);c.restore();
   }
   if(!g.win){
     const q=(t-g.chama)/.8;
     if(q>=0&&q<1){c.save();c.globalAlpha=1-q;c.beginPath();c.arc(target.x,target.y,50+58*q,0,period);ring('#fff9de',9);c.restore()}
     const e=(t-(g.cade??-9))/.8;
     if(e<1){c.save();c.globalAlpha=1-e;c.beginPath();c.arc(g.x,g.y,64+34*Math.sin(e*Math.PI),0,period);ring('#ffe14b',10);c.restore()}
   }
   function raio(x,y){
     cloud(x,y,29,'#655990');cloud(x,y-6,27,'#847ac0');
     c.beginPath();c.moveTo(x+5,y-18);c.lineTo(x-13,y+9);c.lineTo(x+1,y+9);c.lineTo(x-5,y+29);c.lineTo(x+17,y);c.lineTo(x+6,y);c.lineTo(x+13,y-18);fill('#ffef72');
   }
   if(!g.win)for(const [x,y]of g.chuva)raio(x+5*Math.sin(t*1.4),y+4*Math.sin(t*2));
   const dog=g.nodes.find(n=>n.kind==='dog');
   const fit=Objetos.fit;
   // Liberar a silhueta do herói na partida. A casinha é o destino da volta.
   if(Math.hypot(g.x-home[0],g.y-home[1])>94||g.dog&&!g.win)
     fit(c,Objetos.model('casinha',0),home[0],319,151,120);
   else if(!g.win&&!fly){
     const pulse=2*Math.sin(t*5);
     ball(home[0],home[1],65+pulse,'#fff9d34a','#fffbe6',4);
   }
   if(!g.dog)fit(c,Bonecos.pet(pets[L-1],-.42,Math.floor(t*2)%2),dog.x,dog.y+3,116,96);
   for(let i=g.nodes.length-1;i>=g.i;i--){
     const n=g.nodes[i],{x,y,kind}=n,on=n===target,u=3*Math.sin(5*t);
     if(on){
       const r=(kind==='dog'||kind==='home'?62:41)+u;
       ball(x,y,r,'#fff3ad33','#96486675',8);ring('#fff9de',5);
       for(let j=-1;j<=1;j+=2)star(x+j*r,y,10,'#ffe053','#fff');
     }
     if(kind==='star'){
       ball(x,y,26,on?'#fa9521':'#8095b2','#fffbe3',4);
       star(x,y,on?22+u:17,on?'#fff734':'#fff5c9');
     }else if(kind==='shield'){
       c.beginPath();c.moveTo(x-27,y-18);c.lineTo(x,y-30);c.lineTo(x+27,y-18);c.quadraticCurveTo(x+28,y+12,x,y+30);c.quadraticCurveTo(x-28,y+12,x-27,y-18);
       fill('#1a90b6');ring('#ffed9a',5);star(x,y-2,16,'#ffdc3d');
     }else if(kind==='cloud'){
       raio(x,y);
     }
   }
   for(const p of g.trail)ball(p.x,p.y,Math.max(1,13-(t-p.t)*29),'#fff2a878');
   const medo=t-g.susto,ops=medo<.7?1-medo/.7:0;
   const X=g.x+Math.sin(medo*46)*7*ops,Y=g.y+(fly?-22:4*Math.sin(t*3));
   // Quem voa é o próprio Romeuzinho, com a capa e a máscara dele.
   const romeu=typeof Familia!=='undefined'&&Bonecos.person&&Familia.profiles.romeu?.look;
   const hero=romeu?Bonecos.person('romeu',romeu,g.dog?-.5:.5,fly?1:0,fly||g.win?'wave':''):Bonecos.heroi46((L-1)%4,g.dog?.42:-.42,fly?1:0);
   if(g.shield){ball(X,Y,63,'#a2ffff69','#ecffff',4);ball(X+32,Y-41,7,'#fff')}
   c.save();c.translate(X,Y);c.rotate(ops?Math.sin(medo*20)*.5*ops:fly?(g.dog?-.39:.39):.04*Math.sin(t*3));fit(c,hero,0,0,101,118);c.restore();
   if(ops)for(let i=0;i<5;i++)star(X+Math.cos(i*period/5+medo*6)*52,Y-34+Math.sin(i*period/5+medo*6)*17,8*ops+3,'#fff27a','#fff');
   if(g.dog)fit(c,Bonecos.pet(pets[L-1],.23),X+32,Y+22,62,58);
   if(g.flash&&t-g.at<.71){
     const p=(t-g.at)/.71;
     for(let i=0;i<9;i++){
       const r=30+p*54,theta=i*period/9;
       star(g.flash.x+Math.cos(theta)*r,g.flash.y+Math.sin(theta)*r,10*(1-p),'#ffffa6','#fff');
     }
   }
   box(15,14,23+26*g.nodes.length,38,19,'#3e387ac9');
   for(const [i,n]of g.nodes.entries())star(39+i*26,34,11,i<g.i?'#ffe14b':'#a0a8c7',i===g.i?'white':null);
   c.restore();
 }
 function preview(c,id,level){const g=create(level);g.time=.45;draw(c,g)}
 function cover(id,level){
   const cv=document.createElement('canvas');cv.width=810;cv.height=540;
   preview(cv.getContext('2d'),id,level);
   return '<img class="cena18 capa21" alt="Resgate no céu" src="'+(cv.toDataURL?.('image/webp',.88)||'')+'">';
 }
 function install({GAMES,G15,body,current,setLine,success,paused}){
   G15[id]=[title,desc,5];
   GAMES[id]={name:title,rounds:1,icon:'estrela',next(){
     const turn=current(),g=create(turn.level),area=body();
     area.innerHTML='<button class="say" id="sayLine"></button><canvas class="bath42 rescue46" aria-label="'+desc+'"></canvas><div class="bathStep42"></div>';
     const cv=area.querySelector('.rescue46'),label=area.querySelector('.bathStep42');
     turn.gesto=()=>({el:cv,p:gesto(g)});
     turn.tabuleiro=g;
     cv.width=1080;cv.height=720;const ctx=cv.getContext('2d');
     let done=false,last=null,prev='';
     const live=()=>!done&&turn===current()&&area.isConnected;
     function refresh(){
       const line=hint(g);if(prev!==line&&!g.win){prev=line;setLine(line,line,line)}
       label.textContent=g.win?'Resgate completo!':(g.dog?'De volta ao lar':'Missão de resgate')+'  '+g.i+' / '+g.nodes.length;
       Ritmo47.medir(()=>draw(ctx,g));
       if(g.win){done=true;success('Conseguiu!',cv)}
     }
     function input(mode,e){
       if(!live()||turn.lock||paused()||e.isPrimary===false||e.button>0)return;
       const r=cv.getBoundingClientRect();
       if(!r.width||!r.height){cancel(g);return}
       e.preventDefault();
       const result=act(g,(e.clientX-r.left)*720/r.width,(e.clientY-r.top)*480/r.height,mode,e.pointerId);
       if(result==='take')cv.setPointerCapture?.(e.pointerId);
       if(g.erros){turn.erros=(turn.erros||0)+g.erros;g.erros=0}
       if(result==='got'||result==='win'||result==='ops')refresh();
     }
     for(const action of ['down','move','up','cancel'])cv['onpointer'+action]=e=>input(action,e);
     cv.onlostpointercapture=e=>{if(g.holding===e.pointerId)cancel(g)};
     turn.stopWait=()=>{cancel(g);done=true};
     function frame(t){
       if(!live())return;
       if(paused()||document.hidden){last=null;cancel(g)}
       else if(last===null||t-last>=Ritmo47.intervalo(g.holding!==null)){
         tick(g,last===null?0:Math.min(.1,(t-last)/1000));last=t;refresh();
       }
       if(live())requestAnimationFrame(frame);
     }
     refresh();requestAnimationFrame(frame);
   }};
 }
 const gesto=g=>g.win?null:[[g.x,g.y],[g.nodes[g.i].x,g.nodes[g.i].y]];
 return {gesto,keys,create,act,tick,draw,preview,cover,hint,install};
})();
if(typeof module!=='undefined')module.exports=Herois46;
