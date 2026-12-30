// Banho e higiene. Todas as coordenadas, inclusive a trajetória da água, usam
// a mesma área lógica de 720 × 480 que o controle por toque.
const Cuidados=(()=>{
 const pets={otto:['Otto',1,'#1289a4'],aila:['Aila',.99,'#e85991'],una:['Una',.91,'#ee578e'],joe:['Joe',.96,'#259dd4'],kurt:['Kurt',1.04,'#28496a'],teslinha:['Teslinha',.96,'#0b9b93']};
 const LACOS=['#ee578e','#259dd4','#ffb52e','#8d63cf'];
 const lugarLaco=i=>[180+i*120,422];
 const petOf=n=>n?.id==='debs'?'kurt':Object.hasOwn(pets,n?.ani)?n.ani:Object.hasOwn(pets,n?.id)?n.id:null;
 const tau=2*Math.PI,ice='#fffcf1',navy='#32516a',sky='#39b5ea',green='#158e83';
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
 const zones=[[312,281],[399,213],[501,238],[493,324],[392,290],[552,275],[330,351],[476,188]];
 function create(level,pet=null){
   const hands=!pet,scale=hands?1:pets[pet][1];
   const spots=hands?[[252,243],[468,243],[248,164],[475,165],[294,294],[427,295]].slice(0,level+1):
     zones.slice(0,3+level).map(([x,y])=>[359+(x-359)*scale,370+(y-370)*scale]);
   // Uma mancha é formada por vários pontos. O pano pode pegar apenas uma borda.
   const patches=spots.map(([x,y],j)=>Array.from({length:9},(_,i)=>{
     const a=i*tau/8+j*1.3,r=i?(24+i%3*4)*scale:0;
     return [x+r*Math.cos(a),y+r*.8*Math.sin(a)];
   }));
   return {id:hands?'lavar':'banhoPet',care:true,hands,level,pet,scale,spots,patches,
    n:0,tapAction:null,clock:0,touchTime:-9,change:-9,drag:null,won:false,marked:new Set(),trail:[],bits:spots.map(()=>0)};
 }
 const phase=g=>g.n-(g.hands?2:0);
 function prompt(g){
   if(g.tapAction==='pause')return 'Feche a torneira para economizar água.';
   if(g.tapAction==='resume')return 'Abra a torneira para tirar a espuma.';
   if(g.tapAction==='close')return 'Feche a torneira antes de secar.';
   if(g.hands)return ['Abra a torneira.','Pegue o sabonete.','Esfregue o sabão nas mãos.','Passe água nas duas mãos.','Passe a toalha nas gotinhas.','Mãos limpinhas!'][g.n];
   const [name]=pets[g.pet];
   return ['Passe a esponja nas manchas '+(g.pet==='una'||g.pet==='aila'?'da ':'do ')+name+'.',
     'Passe o chuveirinho na espuma.','Passe a toalha onde está molhado.','Escolha um enfeite bem bonito.',name+' está de banho tomado!'][g.n];
 }
 // A distância até o segmento cobre também movimentos rápidos entre dois eventos.
 function sweep(ax,ay,bx,by,x,y){
   const dx=bx-ax,dy=by-ay,t=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1),0,1);
   return Math.hypot(ax+t*dx-x,ay+t*dy-y);
 }
 // Tocar nas mãos antes da hora não é erro, só chama a atenção para o próximo passo.
 // Erro é trocar a ordem: pegar o sabonete ou a toalha quando ainda não é a vez.
 const forade=(g,x,y)=>!g.hands||Math.hypot(x-105,y-382)<80||Math.hypot(x-608,y-382)<80?'miss':'chosen';
 function act(g,x,y,kind){
   if(g.won||g.wait)return;
   if(kind==='cancel'){g.drag=null;return}
   if(kind==='start')g.drag={x,y,ox:x,oy:y};
   const d=g.drag;if(!d)return;
   const p=phase(g),ax=d.x,ay=d.y;
   d.x=x;d.y=y;
   if(kind==='end')g.drag=null;
   // O cãozinho sai do banho com o enfeite que a criança escolher.
   if(!g.hands&&p===3){
     if(kind!=='end')return;
     const i=LACOS.findIndex((_,i)=>Math.hypot(x-lugarLaco(i)[0],y-lugarLaco(i)[1])<60);
     if(i<0)return y>360?'miss':undefined;
     g.laco=LACOS[i];g.n++;g.change=g.clock;g.won=true;return 'win';
   }
   // Nos últimos níveis a criança controla a água também durante a ensaboada.
   if(g.tapAction){
     if(kind!=='end')return;
     if(Math.hypot(d.ox-360,d.oy-69)>92||Math.hypot(x-360,y-69)>92)return forade(g,x,y);
     g.tapAction=null;g.change=g.clock;return 'ok';
   }
   if(p<0){
     if(kind!=='end')return;
     const [X,Y]=p===-2?[360,69]:[105,382];
     if(Math.hypot(d.ox-X,d.oy-Y)>97)return forade(g,x,y);
     if(p===-2&&g.level>=4)g.tapAction='pause';
     g.n++;g.change=g.clock;return 'ok';
   }
   // A espuma surge só com movimento. Preserve a origem mesmo nos aparelhos
   // que enviam muitos deslocamentos curtos logo depois de tocar o vidro.
   if(!d.moving){
     if(Math.hypot(x-d.ox,y-d.oy)<23){
       if(kind==='end')g.hintAt=g.clock;
       else {d.x=d.ox;d.y=d.oy}
       return;
     }
     d.moving=true;
   }
   const radius=(g.hands?60:68)-4*g.level;
   const was=g.marked.size;
   let changed=false;
   g.patches.forEach((cluster,j)=>{
     if(g.marked.has(j))return;
     let count=0;
     for(let i=0;i<cluster.length;i++){
       if(!(g.bits[j]&(1<<i))&&sweep(ax,ay,x,y,...cluster[i])<radius){
         g.bits[j]|=1<<i;changed=true;
       }
       if(g.bits[j]&(1<<i))count++;
     }
     // Um restinho invisível nunca obriga a procurar um pixel.
     if(count>=6){g.bits[j]=511;g.marked.add(j)}
   });
   const recent=g.touchTime>g.clock-.105;
   if(changed||g.spots.some(([u,v])=>Math.hypot(x-u,y-v)<radius+32)){
     d.used=true;g.touchTime=g.clock;
     g.target={x,y,p};
     if(!recent||changed||Math.hypot(ax-x,ay-y)>12){
       if(g.trail.length===16)g.trail.shift();
       g.trail.push([x,y,g.clock,p]);
     }
   }
   if(g.marked.size===g.spots.length){
     g.n++;g.change=g.clock;g.drag=null;g.bits.fill(0);g.marked.clear();
     if(p===2){if(!g.hands)return 'ok';g.won=true;return 'win'}
     if(g.hands){
       if(!p&&g.level>=4)g.tapAction='resume';
       if(p===1&&g.level>=2)g.tapAction='close';
     }
     return 'ok';
   }
   if(g.marked.size>was)return 'mark';
   if(kind==='end'&&!d.used&&Math.hypot(x-d.ox,y-d.oy)<24){
     // Tocar a ferramenta indica a primeira região que ainda pede cuidado.
     g.hintAt=g.clock;
   }
 }
 function draw(c,g,cover=false,backgroundOnly=false){
   const {dot,box,line,path,text,star}=Pilotos.paint(c);
   const t=g.clock,p=phase(g),d=g.drag,hands=g.hands,elapsed=t-g.change;
   const happy=g.won?Math.sin(Math.PI*clamp(elapsed/1.17,0,1)):0;
   const rubbing=!!d&&d.used,action=rubbing?1:clamp(1-(t-g.touchTime)*2.8,0,1);
   const shake=g.won?happy:p===2&&elapsed<.55?Math.sin(elapsed*5.7):0;
   const tool=g.target&&g.target.p===p&&action?g.target:null;
   function local(x,y,angle,s,fn){
     c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);fn();c.restore();
   }
   function grad(y,h,...cols){
     const a=c.createLinearGradient(0,y,0,y+h);
     cols.forEach((v,j)=>a.addColorStop(j/(cols.length-1),v));return a;
   }
   function curve(points,w,col){
     c.beginPath();c.moveTo(...points[0]);
     for(let i=1;i<points.length;i++)c.bezierCurveTo(...points[i]);
     if(w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke()}
     else{c.fillStyle=col;c.fill()}
   }
   function shine(x,y,r,col=ice){
     path([[x,y-r],[x+r*.26,y-r*.26],[x+r*.8,y],[x+r*.26,y+r*.26],[x,y+r],[x-r*.26,y+r*.26],[x-r*.8,y],[x-r*.26,y-r*.26]],col);
   }
   function bubble(x,y,r){
     dot(x,y,r,'#f7ffff');dot(x,y-1,r*.84,'#a4ebfa');dot(x,y-2,r*.73,'#e0f9ff');dot(x-r*.33,y-r*.46,r*.24,'#ffffff');
   }
   function drop(x,y,r){
     path([[x-r,y],[x,y-r*1.94],[x+r,y]],'#199cd8');dot(x,y,r,'#199cd8');dot(x-1,y-1,r*.76,'#72e2ff');dot(x-r*.36,y-r*.36,r*.25,ice);
   }
   function heart(x,y,s,color){
     local(x,y,0,s,()=>{curve([[0,12],[-36,-9,-8,-24,0,-9],[8,-24,36,-9,0,12]],0,color);dot(-8,-8,3,'#fff9')});
   }
   function sponge(x,y,s,a){
     local(x,y,a,s,()=>{
       box(-54,-27,108,70,21,'#bd671e');box(-54,-34,108,67,20,'#f2a123');
       box(-54,-39,108,60,19,grad(-39,62,'#fff285','#ffcd45'));
       for(const [X,Y,r] of [[-31,-18,9],[6,-23,6],[31,-5,10],[-13,1,6],[-35,9,4],[34,-26,3]]){
         dot(X,Y+2,r,'#ffeb7b');dot(X,Y,r,'#eaaa29');dot(X,Y-2,r*.65,'#dc8b23');
       }
       bubble(-38,-36,13);bubble(-17,-39,9);bubble(40,19,10);
     });
   }
   function towel(x,y,s,a){
     local(x,y,a,s,()=>{
       box(-60,-34,120,79,17,'#6746a2');box(-60,-37,120,73,17,'#a580e5');
       box(-60,-46,120,68,18,grad(-46,65,'#dfc5ff','#a880e8'));
       for(const X of [-43,39]){line(X,-42,X,19,7,ice);line(X+7,-42,X+7,19,2,ice)}
       for(let j=-4;j<=4;j++)line(j*12,38,j*12+2,46,5,'#caa2ff');
       heart(2,-10,.89,ice);
     });
   }
   function shower(x,y,s,a){
     local(x,y,a,s,()=>{
       line(13,-25,76,19,30,'#315779');line(13,-29,76,15,23,'#32acd1');
       line(33,-19,69,6,5,'#b1faff');
       dot(0,-20,43,'#2f7193',30);dot(-1,-23,42,'#66dbed',27);dot(-9,-32,22,'#ccfeff',11);
       box(-55,-17,110,25,11,'#2a5e88');box(-54,-19,108,19,10,ice);
       dot(0,2,48,'#5fa8bd',8);
       for(let i=-2;i<=2;i++)dot(i*17,2,3,'#26587a');
     });
   }
   function soap(x,y,s,a){
     local(x,y,a,s,()=>{
       box(-48,-24,96,64,24,'#c84469');box(-48,-32,96,59,23,'#f5799c');box(-44,-34,88,45,21,'#ffb3c0');
       heart(0,-9,.85,ice);bubble(-37,-23,14);bubble(-16,-35,8);
     });
   }
   function jets(x,y,height){
     for(let i=-2;i<=2;i++){
       const X=x+i*16;
       line(X,y,X+i*7,y+height,8,'#ffffff9e');
       for(let j=0;j<3;j++){
         const u=(t*2.7+j/3+.23*i+1)%1;
         line(X+i*7*u,y+u*height,X+i*7*u,y+u*height+8,5,j===2?'#f5ffff':'#3ac7f9');
       }
     }
   }
   function background(){
     box(0,0,720,480,0,'#e8ffff');
     for(let j=0;j<5;j++)for(let i=0;i<9;i++)
       box(i*84-16,j*84-9,81,81,7,(i+j)%3===0?'#bdeae4':(i+j)%3===1?'#a7dfdf':'#b2e2e8');
     box(0,349,720,131,0,grad(349,140,'#f4b284','#ffe0ad'));
     for(let j=0;j<7;j++)line(j*117+20,351,j*129-15,480,3,'#e49b72');
     if(hands)return typeof Roupas52==='undefined'?undefined:Roupas52.cenario(c,'pia');
     box(391,-72,205,211,21,'#72b4c3');box(387,-77,205,207,20,ice);
     box(400,-68,179,184,10,grad(0,121,'#71cbff','#f6f5bd'));
     dot(541,34,23,'#ffdc60');dot(449,52,35,ice,10);dot(450,42,18,ice);
     for(const x of [435,493,559])dot(x,113,41,'#7ec999',x===559?34:25);
     box(400,112,179,9,3,ice);line(490,-5,490,120,10,ice);box(377,121,223,14,6,'#fff4d4');
     box(2,240,130,15,6,'#b76b4d');box(-5,235,140,13,6,'#ffe4b7');
     for(const [x,y,col] of [[36,190,'#ee6d89'],[93,201,'#298faa']]){
       box(x-12,y-28,24,36,6,ice);line(x,y-35,x+19,y-35,8,navy);line(x,y-35,x,y-28,6,navy);
       box(x-22,y-13,44,249-y,13,col);dot(x,y+11,13,ice);heart(x,y+11,.5,col);
     }
     box(643,132,77,14,5,'#e69569');
     for(let j=-2;j<3;j++)local(680,94,j*.61,1,()=>{dot(0,-26,13,j%2?'#299975':'#62bc70',34);line(0,0,0,-38,3,'#a1da79')});
     box(652,86,56,47,12,'#f48765');box(647,84,66,13,5,'#fff5c0');
     box(68,292,593,131,63,'#50aabb');box(62,282,593,129,63,ice);
     dot(360,332,277,'#77d7ee',45);
     for(let i=0;i<14;i++)bubble(129+34*i,313+12*Math.sin(i*4),19+6*Math.cos(i));
   }
   function dog(){
     const una=g.pet==='una',kurt=g.pet==='kurt',joe=g.pet==='joe',corgi=g.pet==='teslinha';
     const [name,size,fita]=pets[g.pet],ribbon=g.laco||fita;
     const bully=g.pet==='otto'||g.pet==='aila',otto=g.pet==='otto';
     const dark=corgi?'#d17925':bully?(otto?'#67778b':'#313849'):kurt?'#c67836':joe?'#472629':'#e1ccb7',tan=corgi?'#eea134':bully?(otto?'#8998ac':'#585e70'):kurt?'#efa84e':joe?'#603630':'#f4e8d7';
     const fur=corgi?'#ffc03f':bully?(otto?'#bac5d0':'#535e70'):kurt?'#ffc86d':joe?'#855235':'#fffef8',shadow=corgi?'#e5942c':bully?dark:kurt?'#da873e':joe?'#562e27':'#e7d9c9',honey=corgi?'#ffdc73':bully?(otto?'#d5dfec':'#8992a4'):kurt?'#ffe399':joe?'#ba8057':'#fffdf4';
     const eye='#452b33';
     const swish=tau*t*(action?3.4:1.75),wag=Math.sin(swish)*(.17+action*.3+happy*.32);
     local(359+shake*Math.sin(37*t)*7,370-happy*15,0,size,()=>{
       c.translate(-359,-370);
       local(535,237,wag+Math.sin(t*35)*shake*.26,1,()=>{
         if(corgi){
           line(1,20,59,-19,47,shadow);line(0,11,57,-27,41,fur);
           dot(67,-35,21,ice,25);return;
         }
         curve([[0,0],[46,9,93,-69,59,-117],[142,-101,108,35,16,42]],0,shadow);
         curve([[0,-2],[64,-15,84,-79,62,-116],[128,-72,89,31,8,34]],0,fur);
         curve([[52,-46],[93,-105,46,-119,75,-134],[122,-119,93,-60,52,-46]],0,honey);
       });
       for(const x of [371,541]){
         box(x-28,259,56,111,24,shadow);dot(x-6,350,38,shadow,26);
       }
       box(254,166,317,161,73,grad(166,156,honey,fur,shadow));
       dot(507,243,72,fur,78);
       if(joe){dot(438,191,52,'#ae7754',29);dot(539,229,33,'#b58362',48)}
       if(una)dot(516,199,41,'#f9edde',28);
       if(!bully&&!joe&&!corgi)for(let j=0;j<7;j++)dot(313+j*32,304+4*Math.cos(j*1.6),24,kurt?'#ecac52':'#f3e7cf',21);
       for(const x of [315,492]){
         box(x-34,259,68,104,27,grad(259,87,fur,honey));
         if(corgi)box(x-34,314,68,54,19,ice);
         dot(x-8,353,44,shadow,26);dot(x-9,349,43,corgi?ice:honey,24);
         for(let j=-1;j<2;j++)dot(x-16+j*19,356,12,corgi?ice:honey,18);
         for(const j of [-1,1])line(x-16+j*10,357,x-16+j*10,368,3,shadow);
       }
       dot(308,265,65,fur,69);
       if(corgi){
         dot(304,268,67,ice,68);
         for(let j=0;j<4;j++)dot(280+j*36,292+6*Math.cos(j),25,ice,23);
         curve([[277,201],[366,175,339,245,410,253],[393,294,316,310,267,288]],0,ice);
       }
       if(bully){dot(296,250,51,'#edf3fa',66);box(225,215,130,28,13,ribbon);dot(297,246,16,'#ffcc5d')}
       if(g.won){
         path([[239,225],[368,224],[286,321]],ribbon);
         for(let i=0;i<5;i++)dot(271+15*i,257,3,ice);
         heart(290,284,.84,ice);
       }
       // A cabeça se inclina para acompanhar o gesto. As áreas de banho ficam abaixo dela.
       local(234,160,.045*Math.sin(t*3)+shake*Math.sin(35*t)*.18-.055*action,(kurt||corgi)?0.93:1,()=>{
         for(const k of [-1,1]){
           if(corgi){
             local(k*84,-61,k*(.25+wag*.21+.1*happy),1,()=>{
               curve([[-52,20],[-52,-22,-20,-100,0,-102],[24,-100,55,-20,51,16],[48,47,-45,53,-52,20]],0,dark);
               curve([[-49,7],[-46,-30,-16,-100,0,-102],[19,-100,53,-25,48,12],[41,39,-46,41,-49,7]],0,fur);
               curve([[-31,5],[-30,-24,-12,-78,0,-79],[12,-78,34,-20,31,2],[30,28,-30,28,-31,5]],0,'#fb8d78');
               curve([[1,-65],[10,-53,16,-30,17,-23]],5,'#ffc5aa');
             });
             continue;
           }
           local(k*107,-21,k*(.19+wag*.3+.5*happy),1,()=>{
             if(bully){
               path([[-25,-54],[-12,-91],[28,-66],[47,-23],[31,-4],[-20,-6]],dark);
               dot(1,-38,31,tan,30);return;
             }
             dot(0,29,kurt?44:51,dark,78);
             for(let j=-1;j<=1;j++)dot(j*22,67-Math.abs(j)*8,24,dark,37);
             dot(-5,19,40,joe?'#6b473e':tan,65);
             curve([[-21,-19],[-35,18,-22,62,-15,70]],6,'#fff3');
           });
         }
         dot(0,8,117,shadow,108);dot(0,-1,117,grad(-100,193,honey,fur,bully||joe||corgi?shadow:kurt?'#fdb559':'#ffeacf'),105);
         for(let j=-2;j<=2;j++)dot(j*34,68-j*j*5,34,fur,33);
         if(bully){
           path([[-23,-99],[14,-101],[10,-59],[-1,-22],[27,39],[-31,39],[-12,-12]],'#f4f7ff');
           for(const k of [-1,1])dot(57*k,-34,23,tan,9);
         }else if(corgi){
           curve([[-17,-103],[6,-110,12,-104,21,-103],[17,-77,3,-35,20,-4],[35,20,79,39,111,27],[112,63,97,98,50,102],[13,119,-97,105,-111,31],[-61,40,-33,9,-18,-18],[-6,-43,-25,-78,-17,-103]],0,ice);
           for(const k of [-1,1])local(k*58,-35,.19*k,1,()=>dot(0,0,20,ice,10));
         }else if(!kurt){
           for(const k of [-1,1]){
             dot(65*k,-38,44,tan,47);
             if(joe)dot(62*k,-6,40,'#976241',42);
           }
           for(let j=-1;j<=1;j++)dot(j*21,-93+Math.abs(j)*5,24,fur,32);
           dot(12,-86,33,honey,25);
           for(const j of [-1,1])local(28+j*22,-95,j*-.28,1,()=>{
             box(-19,-16,38,34,11,ribbon);line(-9,-9,8,-9,4,'#fff7');
           });
           dot(28,-95,13,'#fbb833');dot(25,-99,5,ice);
         }else{
           path([[-37,-90],[-6,-126],[9,-101],[38,-110],[52,-84],[-14,-66]],fur);
           for(const j of [-1,1])dot(51*j,-35,21,'#ffeab2',10);
         }
         for(const k of [-1,1]){
           const ex=52*k-7,blink=t%3.4>3.22||shake>.3||happy>.16;
           if(blink)curve([[ex-16,9],[ex-10,-7,ex+10,-7,ex+16,9]],8,eye);
           else{
             // O olhar acompanha a esponja e a toalha sem deslocar a área de toque.
             const focus=d||tool;
             const X=ex+(focus?clamp((focus.x-234)/38,-5,5):0);
             dot(ex,5,23,ice,26);
             dot(X,4,19,eye,24);dot(X,12,14,'#895233',12);dot(X,3,15,'#302132',18);
             dot(X-6,-5,7,'#fff');dot(X+7,10,3,ice);
           }
           dot(ex+2*k,37,18,'#ff908183',9);
         }
         dot(-8,63,39,eye,33);dot(-8,79+3*Math.sin(swish),22,'#ed6c87',20);
         line(-8,68,-8,80,3,'#c5436b');
         for(const k of [-1,1]){dot(k*23-8,46,39,'#f4d3ad',31);dot(k*23-8,41,39,bully||joe||corgi?ice:honey,30)}
         dot(-9,32,24,eye,16);dot(-16,27,9,'#a37b71',5);
         for(let i=0;i<6;i++)dot(-50+i%3*9+(i>2?67:0),42+i%2*8,2.7,'#bc855f');
       });
     });
     c.save();if(corgi)c.translate(489,0);
     box(15,15,corgi?186:133,47,21,ice);dot(41,39,16,ribbon);
     for(const j of [-1,0,1])dot(41+j*7,32+Math.abs(j)*3,3,ice);
     dot(41,44,7,ice,5);text(name,corgi?127:94,40,corgi?24:27,navy);c.restore();
   }
   function sink(){
     dot(360,267,292,navy,199);dot(360,257,293,ice,199);
     dot(360,259,265,'#77c4d6',172);dot(360,269,255,'#abe6ee',159);
     dot(360,331,41,'#54869b',24);dot(360,326,35,'#cedeef',20);
     for(const j of [-1,0,1])dot(360+15*j,326,4,navy);
     const open=g.tapAction==='pause'||g.tapAction==='close'||p===1&&!g.tapAction||p===-1&&g.level<4;
     if(p===-2||g.tapAction){
       dot(360,67,64+4*Math.sin(t*5),'#ffcb49');dot(360,67,55,ice);
       const x=open?446:274,dir=open?1:-1;
       line(x-dir*17,38,x+dir*33,38,11,'#158e83');
       path([[x+dir*18,19],[x+dir*18,57],[x+dir*42,38]],green);
     }
     box(325,12,70,83,19,'#5496b1');box(329,10,60,76,19,'#b9ebef');
     box(315,58,90,41,17,navy);box(315,55,90,31,15,'#f1fffe');
     line(360,32,open?302:416,31,20,'#2578a7');dot(open?302:416,31,16,sky);
     if(open)jets(360,98,187);
     for(const k of [-1,1])local(360+k*110,242,action*k*.05*Math.sin(t*18),1,()=>{
       const peach='#ffba8c',shade='#d98968';
       line(0,20,k*23,132,79,shade);line(0,14,k*23,131,73,peach);
       for(let j=0;j<4;j++){
         const x=j*31-46,y=-111+Math.abs(j-1.5)*19;
         line(x,5,x,y,33,shade);line(x,3,x,y,29,peach);
         line(x-7,y,x-7,y+17,4,'#ffdbb1');
       }
       line(0,36,-75*k,-28,38,shade);line(0,31,-75*k,-28,34,peach);
       box(-64,-41,128,125,48,peach);
       curve([[-34,15],[-15,6,9,6,34,15]],4,'#e99d73');
       line(-28,41,22,41,3,'#f6a477');
       box(-24+k*20-25,116,98,40,15,k===1?'#9875ce':'#2ba99a');
     });
     if(p===-1&&!g.tapAction)dot(105,382,69,'#ffcb49');
     if(p===2&&!g.tapAction)dot(608,382,69,'#ffcb49');
     soap(105,382,.96,-.15);towel(608,382,.92,.12);
   }
   function duck(x,y){
     local(x,y,.09*Math.sin(4*t),1,()=>{
       dot(1,-3,42,'#ed8b2f',21);dot(0,-7,41,'#ffcf42',21);dot(-14,-30,25,'#ffdd49');
       dot(-21,-34,5,navy);dot(-22,-36,2,ice);dot(-38,-22,15,'#ff8734',7);
       dot(10,-9,20,'#ffb521',11);dot(8,-12,12,'#ffda60',6);
     });
   }
   if(backgroundOnly){background();return}
   // Azulejos, banheira, prateleiras e janela não mudam durante o banho.
   // Guarde só a camada da partida ativa. As miniaturas não alocam outra tela.
   if(!cover&&c.canvas&&typeof document!=='undefined'){
     if(!g.base){
       const layer=document.createElement('canvas');layer.width=c.canvas.width;layer.height=c.canvas.height;
       const a=layer.getContext('2d');a.scale(layer.width/720,layer.height/480);
       draw(a,g,false,true);g.base=layer;
     }
     c.drawImage(g.base,0,0,720,480);
   }else background();
   if(hands)sink();else dog();
   g.patches.forEach((cluster,j)=>{
     const [X,Y]=g.spots[j];
     const layer=cover?(j%2?1:0):Math.max(0,p);
     if(!layer&&!g.bits[j]){
       local(X,Y,Math.sin(j*31)*.85,.86+Math.cos(11*j)*.13,()=>{
         curve([[-34,-4],[-44,-25,-20,-14,-7,-24],[5,-38,14,-8,28,-10],[49,-12,26,18,9,19],[-8,19,-10,30,-22,17],[-27,11,-40,12,-34,-4]],0,'#aa6844');
         curve([[-27,-4],[-24,-14,-16,-7,-6,-18]],5,'#df9e66');
         dot(-35,21,5,'#a25b39');dot(22,-26,6,'#aa6844');dot(3,27,3,'#925133');
       });
       return;
     }
     cluster.forEach(([x,y],i)=>{
       const state=layer+(g.bits[j]>>i&1);
       if(state===0){
         dot(x,y,11+i%3,'#aa6844',8+i%3);
       }else if(state===1){
         bubble(x,y+1.8*Math.sin(i*1.8+t*6),12+((i*3+j*4)%7)*1.7);
       }else if(state===2){
         dot(x,y,15,'#a9e4ff50',12);if(i%3===1){dot(x,y,5,'#46b4ec',4);dot(x-1,y-1,3,'#e6fbff',2)}
         if(i===0||i===3+j%3)drop(x,y+4*Math.sin(i+t*6),i?8:13);
       }
     });
     if(!cover&&p===2&&g.marked.has(j))shine(X,Y,9+2*Math.sin(t*4+j));
   });
   if(!hands){
     box(46,374,633,94,43,'#347ea7');box(46,369,633,89,41,grad(369,94,'#91e7f1','#51b5d2'));
     box(26,367,669,32,16,'#bfedf4');box(26,362,669,27,14,ice);
     duck(98,348+3*Math.sin(t*4));
     if(p===3&&!cover)LACOS.forEach((cor,i)=>{
       const [x,y]=lugarLaco(i),z=1+.05*Math.sin(t*4+i);
       box(x-50,383,100,84,22,navy);box(x-50,378,100,84,22,ice);
       local(x,y,0,z,()=>{path([[-4,0],[-36,-22],[-36,22]],cor);path([[4,0],[36,-22],[36,22]],cor);dot(0,0,11,cor);dot(0,0,6,'#ffd96a');dot(-24,-6,4,'#ffffffa0');dot(24,-6,4,'#ffffffa0')});
     });
     else for(let i=0;i<3;i++){
       const x=208+i*150,col=p===i?'#ffce3e':i<p?'#72e5ae':'#8bbccc';
       box(x-66,384,132,84,22,navy);box(x-66,379,132,84,22,col);box(x-60,385,120,71,17,ice);
       const y=422-(p===i?4*Math.sin(5*t):0);
       if(!i)sponge(x,y,.62,-.13);
       if(i===1){shower(x-12,y-2,.63,.06);for(const j of [-1,0,1])drop(x-12+j*15,y+18,4)}
       if(i===2)towel(x,y,.59,.13);
       if(i<p){dot(x+44,394,17,green);path([[x+35,393],[x+42,401],[x+53,388]],ice,5)}
       else if(i>p)box(x-60,385,120,71,17,'#edf4fc99');
     }
     if(!cover){
       const k=g.spots.length;
       for(let i=0;i<k;i++)dot(688,245+(i-(k-1)/2)*22,8,i<g.marked.size||g.won?green:ice);
     }
   }
   if(g.won){
     for(let j=0;j<10;j++){
       const x=70+j*65+17*Math.sin(11*j+t*4),y=314-j*41%164-122*clamp(elapsed,0,1);
       if(j%2)heart(x,y,.86,'#fb6489');else shine(x,y,22,'#fff9be');
     }
   }else if(p>=0&&!g.tapAction){
     for(const [x,y,at,k] of g.trail){
       const u=(t-at)/.53;
       if(u>1)continue;
       c.save();c.globalAlpha=1-u;
       if(k===0)bubble(x-22+19*Math.sin(y),y-26-72*u,10+6*u);
       if(k===1)drop(x+35*Math.sin(x),y+56*u,7*(1-u));
       if(k===2)shine(x+27,y-30-u*34,21*(1-u));
       c.restore();
     }
     const first=g.spots.findIndex((_,i)=>!g.marked.has(i));
     const guide=cover||(!d&&!tool&&first>=0&&(g.hintAt!=null&&t-g.hintAt<1.3||t-g.touchTime>2.4));
     let target=d&&d.y<389?d:tool;
     if(guide){
       const [X,Y]=g.spots[Math.max(0,first)];
       target=cover?{x:X+45,y:Y}:{x:X+42*Math.sin(t*4),y:Y-2};
       if(!cover){
         line(X-42,Y+12,X+42,Y+12,9,ice);line(X-42,Y+12,X+42,Y+12,4,green);
         for(const sign of [-1,1])path([[X+31*sign,Y+3],[X+42*sign,Y+12],[X+31*sign,Y+21]],green,5);
       }
     }
     if(target){
       const x=clamp(target.x,52,665),y=clamp(target.y,44,373);
       c.save();if(guide&&!cover)c.globalAlpha=.46+.17*Math.cos(4*t);
       const angle=.17*Math.sin(t*16);
       if(!p)(hands?soap:sponge)(x+15,y-32,.89,angle-.21);
       if(p===1){
         // A água não cai nos olhos, mesmo se o dedo tocar o rosto.
         const safe=hands||x>344||y>302;
         const h=clamp(y-(hands||x>344?53:246),12,92);
         if(safe||x>=290&&y>258)jets(x,y-h,h);
         shower(x,y-h,.89,angle*.35);
       }
       if(p===2)towel(x+14,y-24,.9,angle+.15);
       c.restore();
     }
   }
 }

 function gesto(g){
   if(g.won||g.wait)return null;
   const p=phase(g);
   if(!g.hands&&p===3)return [lugarLaco((g.level+g.spots.length)%4)];
   if(g.tapAction||p===-2)return [[360,69]];
   if(p===-1)return [[105,382]];
   return Guia47.passar(g.spots.filter((_,i)=>!g.marked.has(i)));
 }
 return {act,create,draw,prompt,petOf,gesto};
})();
