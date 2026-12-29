// Uma mesma planta para o piso, os cortes das paredes e as áreas de toque.
// A gravidade aponta para baixo na tela. As duas direções do chão usam Vista.
const Interiores=(()=>{
 const {point}=Vista, A=point(1,0), B=point(0,1);
 const ivory='#fff2d4',light='#fffaf2',timber='#9f5744',gold='#d79445';
 const tint=(v,t)=>Volume.css(Volume.shade(v,t));
 const themes={quarto:'#ca497d',trono:'#b02752',cozinha:'#cf764a',banho:'#2b9a98',
   casal:'#5566bd',brinquedos:'#9653b5',biblioteca:'#5270ab'};
 const color=id=>themes[id]||Arquitetura.displays[id]?.[2]||'#5da475';
 function plane(c,fn){c.save();Vista.ground(c,0,0);fn();c.restore()}
 function face(c,x,y,h,col,axis=A){
   const p=point(x,y);
   c.save();c.transform(axis.x,axis.y,0,1,p.x,p.y-h);col();c.restore();
 }
 // Um friso baixo mostra a espessura sem criar uma barreira em frente à boneca.
 function block(c,x,y,w,d,h,accent=gold){
   const {rect}=Arquitetura.kit(c);
   face(c,x,y+d,h,()=>{
     rect(0,0,w,h,0,'#ac6451');rect(0,.5,w,h*.58,0,'#ffc78c');
     rect(0,1,w,h*.31,0,ivory);
   });
   face(c,x+w,y,h,()=>{
     rect(0,0,d,h,0,'#864357');rect(0,.5,d,h*.58,0,'#d28866');rect(0,1,d,h*.31,0,'#f1ba87');
   },B);
   c.save();c.translate(0,-h);plane(c,()=>{
     rect(x,y,w,d,.4,accent);rect(x+.56,y+.56,w-1.12,d-1.12,.36,ivory);
     rect(x+1,y+1,w-2,d-2,.29,light);
   });c.restore();
 }
 // O lote e o piso compartilham a cota zero, o eixo da porta e a câmera.
 function lot(castle,id){
   if(!castle&&id==='autos')return Autos43.showroom;
   return castle?{w:608,h:336,x:304}:{w:160,h:128,x:80};
 }
 // Só o jardim imóvel vai para o cache. A margem permite andar sem redesenhar a cada passo.
 const terrain=document.createElement('canvas');
 let crop;
 terrain.addEventListener?.('contextrestored',()=>{crop=null});
 function garden(c,id,left,top,width,height,scale,neighbours,night,weather={event:'sol',mix:0}){
   const climate=weather.mix>.24?weather.event:'sol',snow=climate==='neve';
   const k=Math.min(scale,1.08,910/(Math.max(width,height)+240)),pad=120;
   if(crop&&crop.id===id&&crop.climate===climate&&crop.night===night&&crop.k===k&&crop.w===width&&crop.h===height&&
      Math.abs(left-crop.x)<pad-2&&Math.abs(top-crop.y)<pad-2){
     c.drawImage(terrain,crop.x-pad,crop.y-pad,terrain.width/k,terrain.height/k);return;
   }
   const x0=left-pad,y0=top-pad,sw=width+2*pad,sh=height+2*pad;
   terrain.width=Math.ceil(sw*k);terrain.height=Math.ceil(sh*k);
   const g=terrain.getContext('2d');
   g.setTransform(k,0,0,k,-x0*k,-y0*k);
   const [l,t,dw,dh]=Vista.bounds(x0,y0,sw,sh,0,0);
   const castle=id==='castelo',{x:X,w:W,h:H}=lot(castle,id);
   const farm=['galinheiro','venda','pomar','estufa'].includes(id);
   const forest=['arvore','cogumelo'].includes(id);
   const seed=id.charCodeAt(0)+id.length*7;
   const {rect,border,oval,flower,compass}=Arquitetura.kit(g);
   const mix=(i,j)=>Math.abs(Math.sin(i*44.4+j*1.73+seed)*3632)%1;
   const gardenGreen=snow?'#def4ff':climate==='chuva'?'#729d77':forest?'#83bc61':farm?'#b3d970':'#9dd776';
   const pavement=farm?['#f3d395','#efc78a','#f3ce92']:castle?['#ffd9c1','#ffe1c9','#f9d2b9']:['#f7ceae','#ffd9b5','#f6d3b2'];
   const roadY=H+44;
   // Vizinhos da mesma rua no limite do lote. Os fundos da casa ficam livres.
   const lots=neighbours.map(b=>({b,x:b.side>0?W+93:-93,y:H-5}));
   g.fillStyle=gardenGreen;g.fillRect(x0,y0,sw+1,sh+1);
   plane(g,()=>{
     // O gramado continua nos quatro lados do lote.
     for(let i=Math.floor(l/22);i<(l+dw)/22;i++)for(let j=Math.floor(t/23);j<(t+dh)/23;j++){
       const u=(i+mix(i,j))*22,v=(j+mix(j,i))*23,m=mix(i+1,j);
       if(u>0&&v>28&&u<W&&v<H)continue;
       oval(u,v,4+m*5,2+m*3,m>.54?'#eaff932d':'#4c9e5224');
       if(m<.28)flower(u,v,1.22,m<.09?'#ffac9a':'#fff6db');
       else if(m<.66)for(let n=-1;n<=1;n++)oval(u+1.7*n,v-Math.abs(n),.68,1.5,'#55994565');
     }
     function path(x,y,w,h,b){
       g.save();rect(x,y,w,h,b,farm?'#ce9d67':'#cb977b');g.clip();
       for(let j=Math.max(0,Math.floor((t-y)/10));j<h/10&&y+j*10<t+dh;j++){
         for(let i=Math.max(-1,Math.floor((l-x)/15)-1);i<w/15&&x+i*15<l+dw;i++){
           const u=x+i*15+j%2*7.5,v=y+j*10;
           rect(u+.15,v+.16,14.7,9.68,.9,pavement[Math.floor(mix(Math.round(u/15),j)*3)]);
           rect(u+1,v+.25,12.5,.48,.2,'#fff9dc90');
         }
       }
       g.restore();
     }
     // Calçada única até a rua. O término das juntas fica sob a soleira.
     path(Math.floor(l/60)*60-60,roadY,Math.ceil(dw+180),42,0);
     for(const v of [roadY-1,roadY+40]){
       rect(l,v,dw,3,0,'#ae846a');rect(l,v+.4,dw,1.86,0,'#fff1d4');
     }
     path(X-20,H-1,40,roadY-H+5,0);
     for(const sign of [-1,1]){
       const edge=X+19*sign;
       rect(edge-1,H,2,46,0,'#fff0ce');
       rect(edge-.3,H,.6,46,0,castle?'#dc8677':'#ba865c');
     }
     if(castle&&t+dh>roadY-2)compass(X,roadY+21,18,1);
     for(const a of lots)path(a.x-13,a.y-4,26,roadY-a.y+6,0);
     // Jardins externos e sombra de contato. Nunca há uma outra cidade sob o piso.
     const y=castle?40:24;
     for(const i of [7,4,1])rect(-3-i,y-i,W+6+i*2,H-y+i+1,4+i,'#224e4133');
     for(const sign of [-1,1]){
       const a=sign<0?0:X+30,b=sign<0?X-30:W;
       rect(a,H+5,b-a,25,8,'#639e4c');rect(a+1,H+6,b-a-2,22,7,'#83bc52');
       border(a+1,H+6,b-a-2,22,7,'#e2eea2',1.3);
     }
     // Poças e folhas são parte do chão. Desenhá-las depois das árvores cobriria as copas.
     if(climate!=='sol')Ceu.ground(g,l,t,dw,dh,0,{event:climate,mix:1},
       (u,v)=>u<-11||u>W+11||v<(castle?16:0)||v>H+8);
     const shade=g.createLinearGradient(0,H,0,H+8);
     shade.addColorStop(0,'#70393654');shade.addColorStop(1,'#48284100');
     rect(0,H,X-17,8,0,shade);rect(X+17,H,W-X-17,8,0,shade);
   });
   const props=[];
   function plant(x,y,kind,s=1){
     const p=point(x,y);
     if(p.x<x0-72||p.x>x0+sw+36||p.y<y0-18||p.y>y0+sh+68)return;
     // O banco fica do outro lado da rua, olhando para ela.
     const im=Objetos.model(kind,kind.startsWith('tree')?0:Vista.angle-(kind==='banco'?Math.PI:0));
     props.push({...p,im,s});
   }
   for(const sign of [-1,1]){
     const len=(sign<0?X:W-X)-30,n=Math.max(1,Math.round(len/21));
     for(let i=0;i<n;i++){
       const x=X+sign*(30+(i+.5)*len/n);
       plant(x,H+17,i%3===1?'jardineira':'arbusto',i%3===1?.85:1);
     }
     plant(X+sign*26,H+34,castle?'lanterna':farm?'girassol':'flores',1.1);
     for(let v=36;v<H-12;v+=26)plant(sign<0?-15:W+15,v,'arbusto',1.14);
   }
   // Árvores deixam a entrada livre e não se sobrepõem à casa.
   const trees=forest?[2,3,6,7]:farm?[0,4,7,0]:[1,7,3,1,4];
   for(let j=Math.floor((t-80)/52);j<(t+dh+90)/52;j++)for(let i=Math.floor((l-52)/58);i<(l+dw+58)/58;i++){
     const x=i*58+mix(i,j)*25,y=j*52+mix(j,i)*23;
     if(y>H-5&&y<H+149||x>-39&&x<W+41&&y>(castle?4:-13)&&y<H+103)continue;
     if(lots.some(a=>Math.abs(a.x-x)<67&&y>a.y-89&&y<roadY))continue;
     const r=mix(i,j+31);
     plant(x,y,r<.21?'arbusto':'tree'+trees[Math.floor(r*trees.length)],.78+.39*mix(i+7,j));
   }
   for(const a of lots){
     const p=point(a.x,a.y);
     if(p.x+100<x0||p.x-100>x0+sw||p.y+32<y0||p.y-124>y0+sh)continue;
     const im=VilaPoly.frame(a.b.id,night,null,snow);
     const door=Volume.get('eixo'+a.b.id+0,()=>VilaPoly.parts(a.b.id,0),4);
     props.push({...p,im,s:1,door});
   }
   for(let i=Math.floor(l/88)-1;i<(l+dw)/88+1;i++){
     plant(88*i+31,roadY+69,i%3?'banco':'arbusto',.93);
     plant(88*i+61,roadY+74,i%2?'poste':'arbusto',1);
   }
   props.sort((a,b)=>a.y-b.y);
   for(const {im,x,y,s} of props){
     Volume.shadow(g,x,y,im.w*s*.44,im.w*s*.14,.24);
     if(im.sun){g.globalAlpha=.23;Volume.put(g,im.sun,x,y,s);g.globalAlpha=1}
   }
   for(const {im,x,y,s,door} of props){
     Volume.put(g,im,x,y,s);
     if(door)Volume.put(g,door,x,y,s);
   }
   if(climate==='chuva'){
     g.fillStyle='#35588838';g.fillRect(x0,y0,sw+1,sh+1);
   }
   crop={id,night,climate,k,x:left,y:top,w:width,h:height};
   c.drawImage(terrain,x0,y0,terrain.width/k,terrain.height/k);
 }
 function floor(c,rooms,castle,getRoom,flat,t,visible,panes,night){
   const {w:W,h:H,x:X}=lot(castle,rooms[0]?.id);
   const {rect,poly}=Arquitetura.kit(c);
   plane(c,()=>{
     const edgeY=castle?45:29;rect(-2,edgeY,W+4,H-edgeY,1,'#d59d76');
     for(const r of rooms){
       const x=r.x*16,y=r.y*16,w=castle?192:W,h=castle?r.h:H;
       if(!visible(x,y,w,h))continue;
       const im=getRoom(r.id),sy=im.height*32/h;
       c.drawImage(im,0,sy,im.width,im.height-sy,x,y+32,w,h-32);
       // Ambientação junto ao rodapé, sem escurecer as soleiras.
       const shade=c.createLinearGradient(0,y+32,0,y+48);
       shade.addColorStop(0,'#71203a44');shade.addColorStop(1,'#71203a00');
       rect(x,y+32,w,16,0,shade);
       const edge=c.createLinearGradient(x,0,x+14,0);
       edge.addColorStop(0,'#62335138');edge.addColorStop(1,'#62335100');
       rect(x,y+32,14,h-32,0,edge);
     }
     for(const p of panes){
       if(!visible(p.x-26,p.y,68,60))continue;
       const g=c.createLinearGradient(p.x,p.y,p.x+14,p.y+61);
       g.addColorStop(0,night>.5?'#b6e4ff44':'#fffad161');g.addColorStop(1,'#fff9e800');
       for(const dx of [-14,1])poly(g,p.x+dx,p.y,p.x+dx+13,p.y,p.x+dx+32,p.y+66,p.x+dx+19,p.y+66);
     }
     if(castle){
       for(const x of [200,408])rect(x-8,48,16,H-48,0,'#e2b48f');
       for(const [x,y,id] of portas)threshold(c,x-8,y-16,16,32,false,color(id));
     }
     flat();Arquitetura.mat(c,X-16,H-16);
   });
 }
 // Meio de cada porta do salão, em medidas do piso.
 const portas=typeof Palacio==='undefined'?[]:Palacio.openings.map(([x,y,id])=>[x*16,y*16,id]);
 function threshold(c,x,y,w,h,vertical,col){
   const {rect,poly,gem}=Arquitetura.kit(c);
   c.save();c.translate(x+w/2,y+h/2);
   if(!vertical){c.rotate(Math.PI/2);[w,h]=[h,w]}
   rect(-w/2,-h/2,w,h,0,'#b97c60');
   for(let j=0;j<h;j+=8)rect(-w/2+1,j-h/2+.18,w-2,7.66,.31,j%16?ivory:'#ffedd7');
   for(const i of [-1,1]){
     rect(i*14-1,-h/2,2,h,0,gold);
     rect(i*13-.54,-h/2,1.08,h,0,col);
     c.save();c.scale(1,i);
     const v=h*.5-3;
     poly(col,-4,v-1,0,v+1,4,v-1,4,v+.52,0,v+3,-4,v+.52);c.restore();
   }
   if(vertical){gem(0,0,6,7,col);gem(0,0,4.7,5.4,ivory);gem(0,0,2.34,2.7,gold)}
   c.restore();
 }
 function doors(c,castle,id){
   const {w:W,h:H,x:X}=lot(castle,id);
   const jamb=(x,y,k)=>{
     block(c,x-3.6,y-3.6,7.2,7.2,10,k);
     const p=point(x,y);
     const {oval}=Arquitetura.kit(c);
     oval(p.x,p.y-11,2.42,2.42,gold);oval(p.x-.6,p.y-11.8,1.54,1.54,ivory);
   };
   // O capacho se abre diretamente no passeio, sem degraus ou laje suspensa.
   block(c,-1,H-1.8,X-17,2.6,1.65);block(c,X+18,H-1.8,W-X-17,2.6,1.65);
   for(const i of [-1,1])jamb(X+i*19,H,gold);
   if(castle){
     // Paredes baixas dos dois lados do salão. A abertura de cada porta fica livre.
     for(const x of [200,408])for(const [de,ate] of [[44,112],[144,272],[304,336]])block(c,x-6,de,12,ate-de,8);
   }
 }
 // Portal com a placa do cômodo. É desenhado junto com as pessoas: quem passa fica embaixo dele.
 const placas={quarto:'lua',cozinha:'cupcake',banho:'banheira'};
 function portal(c,x,y,id){
   const {oval,rect,gem}=Arquitetura.kit(c),k=color(id),L=48,A=54,meio=point(x,y);
   for(const s of [-1,1]){const p=point(x,y+s*20);oval(p.x,p.y,6.4,3.3,'#6b3a4430')}
   // Moldura em arco no plano da parede. O vão é recortado com a regra par-ímpar.
   const arco=(l,h,r,t)=>{c.moveTo(L/2-l,h);c.lineTo(L/2-l,r);c.bezierCurveTo(L/2-l,t+2,L/2-l*.55,t,L/2,t);c.bezierCurveTo(L/2+l*.55,t,L/2+l,t+2,L/2+l,r);c.lineTo(L/2+l,h);c.closePath()};
   const anel=(l,r,t,cor,l2,r2,t2)=>{c.beginPath();arco(l,A,r,t);arco(l2,A,r2,t2);c.fillStyle=cor;c.fill('evenodd')};
   for(const [dx,claro] of [[-3.4,false],[0,true]])face(c,x+dx,y-L/2,A,()=>{
     anel(23.6,20,1,claro?'#b9735c':'#9c5a4b',15.4,24,10);
     if(!claro)return;
     anel(22.8,20.2,1.8,ivory,16.2,23.6,9.2);
     anel(20.6,21.4,4.2,k,18.2,22.6,6.8);
     anel(16.9,23.4,8.6,gold,15.9,23.8,9.8);
     for(const u of [0,40.6]){rect(u,A-6,7.6,6,1.2,'#b9735c');rect(u+.5,A-5.6,6.6,4.6,1,light);rect(u+.4,24,6.8,2.3,.8,gold)}
     for(const u of [3.7,44.3])for(const v of [31,40])gem(u,v,1.3,2,k);
   },B);
   // A placa olha para a tela, para o desenho não ficar torto.
   const X=meio.x,Y=meio.y-A+3;
   oval(X,Y+1.2,10,10,'#7a3d3a50');oval(X,Y,9.8,9.8,timber);oval(X,Y,9,9,ivory);oval(X,Y,7.7,7.7,tint(k,.74));
   if(id==='casal'){
     c.fillStyle='#e4507f';c.beginPath();c.moveTo(X,Y+5);c.bezierCurveTo(X-9,Y-1.5,X-3.2,Y-7,X,Y-2.6);c.bezierCurveTo(X+3.2,Y-7,X+9,Y-1.5,X,Y+5);c.fill();
     return;
   }
   const lolo=id==='quarto'&&typeof Retratos48!=='undefined'&&Retratos48.imagem('lorena');
   if(lolo){c.save();c.beginPath();c.arc(X,Y,8.2,0,Math.PI*2);c.clip();c.drawImage(lolo,X-8.4,Y-8.4,16.8,16.8);c.restore()}
   else Objetos.fit(c,Objetos.model(placas[id]),X,Y,12.6,12.6);
 }
 function walls(c,rooms,castle,getRoom,panes,t,state,dark,py,visible,rear=false,alto=false){
   const {w:W,h:H}=lot(castle,rooms[0]?.id);
   const {rect,border,gem,oval,poly}=Arquitetura.kit(c);
   const back=44;
   for(const r of rooms){
     // Cozinha e banheiro ficam na frente: a parede deles só sobe para quem está lá dentro.
     const frente=castle&&r.y===11;
     if(castle&&frente!==rear)continue;
     const x=r.x*16,y=r.y*16+32,w=castle?192:W,id=r.id;
     if(!visible(x,y-44,w,70))continue;
     const im=getRoom(id),h=frente&&!alto?9:back;
     let start=x;
     const open=r.y?Palacio.passages.filter(a=>16*a>=x&&16*a<x+w):[];
     for(const end of [...open.map(a=>a*16),x+w]){
       const len=end-start;
       if(len>0){
         block(c,start,y-6,len,6,h,color(id));
         face(c,start,y,h,()=>{
           const off=start-x;
           c.beginPath();c.rect(0,0,len,h);c.clip();
           c.translate(-off,0);
           c.drawImage(im,0,0,im.width,im.height*31/(castle?r.h:H),0,0,w,44);
           if(h>36){
             for(const p of panes)if(p.id===id&&p.x>x+off&&p.x<end){
               const X=p.x-x;
               c.save();c.translate(X,h-p.lift);Janelas.draw(c,{...p,x:0,y:0},t,state,dark,false);c.restore();
             }
             const a=color(id);
             if(frente)[['cozinha','bolo','bule'],['banho','barquinho42','sabonete']].filter(q=>q[0]===id).forEach(([,...q])=>q.forEach((o,i)=>{
               const X=i?w-46:46;
               rect(X-12,6,24,20,3,timber);rect(X-11,6.8,22,18.2,2.4,ivory);rect(X-9.6,8,19.2,15.8,1.8,tint(a,.62));
               Objetos.fit(c,Objetos.model(o),X,16,14,13);
             }));
             if(r.label){
               const emblem=Arquitetura.displays[id][0];
               rect(w/2-8,1.5,16,10.8,2.5,timber);rect(w/2-7.3,2.2,14.6,9.4,1.9,ivory);
               Objetos.fit(c,id==='autos'?Autos43.model('hatch',0):Objetos.model(emblem),w/2,6.4,12,8.4);
               VilaPoly.nameplate(c,id,r.label,w/2,14.8,38.8);
             }else if(id==='casal'){
               // Os retratos dos donos do quarto, lado a lado.
               rect(w/2-23,1.6,46,23,5,timber);rect(w/2-22,2.4,44,21.2,4.4,ivory);
               ['vini','ro'].forEach((quem,i)=>{
                 const X=w/2+(i?10.6:-10.6);
                 oval(X,13.1,9.6,9.6,gold);oval(X,13.1,8.9,8.9,'#fff6e6');
                 c.save();c.beginPath();c.arc(X,13.1,8.5,0,Math.PI*2);c.clip();
                 const f=typeof Retratos48!=='undefined'&&Retratos48.imagem(quem);
                 if(f)c.drawImage(f,X-8.5,4.6,17,17);
                 else Objetos.fit(c,Bonecos.person(quem,Familia.profiles[quem].look),X,17,17,24);
                 c.restore();
               });
               c.fillStyle='#e4507f';c.beginPath();c.moveTo(w/2,7.7);c.bezierCurveTo(w/2-5,3.5,w/2-1.6,1.3,w/2,3.7);c.bezierCurveTo(w/2+1.6,1.3,w/2+5,3.5,w/2,7.7);c.fill();
             }else if(id!=='trono'){
               const X=w/2;
               rect(X-14,6,28,21,4,timber);rect(X-13,6.8,26,19.2,3.6,ivory);
               rect(X-12,7.7,24,17.4,3.2,tint(a,.68));border(X-11,8.5,22,15.55,2.6,a,.52);
               const emblem=Arquitetura.displays[id]?.[0]||({quarto:'lua',biblioteca:'livros',cozinha:'cupcake',banho:'concha',brinquedos:'ursinho'})[id];
               Objetos.fit(c,Objetos.model(emblem),X,16.6,15,14);
             }else Arquitetura.crown(c,96,8,1.11);
             if(id==='escola'&&!r.label){
               rect(60,3,40,21,1.7,timber);rect(61,4,38,19,1.6,'#32645c');
               c.fillStyle=ivory;c.font='bold 8px sans-serif';c.textAlign='center';c.fillText('A  B  C',80,13);c.fillText('1 + 1',80,21);
             }
             for(const X of [6,w-6])for(const j of [-1,1])gem(X,18+j*5,1.5,1.9,a);
           }
           rect(0,0,w,1.56,0,ivory);rect(0,h-1,w,1,0,timber);
         });
       }
       start=end+32;
     }
     // Retorno da parede à esquerda e pilastras. Sem verga sobre a passagem.
     if(id==='trono'||!castle&&!studios.includes(id)){
       const k=color(id);
       for(const a of [-1,1]){
         const X=x+w*.5+a*(castle?20:24);
         face(c,X,y,h,()=>{
           if(h<34)return;
           poly(k,-5,2,5,2,5,21,0,26,-5,21);rect(-6,1.6,12,1.75,.4,gold);
           if(castle)Arquitetura.crown(c,0,15,.65);else gem(0,14,3,5,ivory);
         });
       }
     }
     if(castle&&r.x)continue;
     const d=castle?r.h-32:H-32,cap=castle?24:Math.min(h,38);
     block(c,x-4,y-4,4,d+4,cap,color(id));
     face(c,x,y,cap,()=>{
       rect(0,0,d,cap,0,tint(color(id),.37));
       for(let i=1;i<d;i+=16){
         rect(i,2,14,cap-3,1,tint(color(id),.57));
         if(cap>15){border(i+1,3,12,cap-7,1,ivory,.75);gem(i+7,cap/2,2,3,ivory)}
       }
       rect(0,cap-3,d,2,0,ivory);rect(0,0,d,1,0,gold);
     },B);
     if(studios.includes(id)){
       face(c,x,y,cap,()=>{
         const k=color(id);
         for(let i=0;i<3;i++){
           const x=15+i*31;
           rect(x-10,6,20,20,2,timber);rect(x-9,7,18,18,1.6,ivory);
           rect(x-8,8,16,16,1.2,i%2?tint(k,.4):'#addbea');
           oval(x+4,12,2.5,2.5,'#ffe288');
           poly(i%2?k:'#6daf80',x-8,23,x-8,19,x-3,14,x+1,19,x+4,16,x+8,21,x+8,23);
         }
       },B);
     }
   }
   if(rear)return;
   const edgeY=castle?48:32;block(c,W-1,edgeY,4,H-edgeY,4);
 }
 function rug(c,it,w,d,list){
   const {rect,border,gem,oval}=Arquitetura.kit(c);
   const hue=({tapeteazul:'#679eca',tapetelilas:'#a080cf',tapeteverde:'#58b186',tapetereal:'#b03158'})[it.id]||'#e37399';
   const same=(x,y)=>list.some(o=>o.id===it.id&&o.gx===x&&o.gy===y&&o.rot===it.rot);
   const W=w*16,H=d*16,x=it.gx,y=it.gy;
   c.save();c.translate(x*16,(y+1-d)*16);
   rect(0,0,W+.3,H+.3,0,hue);
   for(const [i,a,b]of [[0,0,-d],[1,w,0],[2,0,d],[3,-w,0]]){
     if(same(x+a,y+b))continue;
     c.save();c.translate(i===1||i===2?W:0,i>1?H:0);c.rotate(i*Math.PI/2);
     const len=i%2?H:W;
     rect(0,.4,len,1.1,0,ivory);rect(0,2,len,.7,0,'#ffcf84');
     for(let j=4;j<len;j+=8)gem(j,2,1.3,1.6,ivory);c.restore();
   }
   for(let x=8;x<W;x+=16)for(let y=8;y<H;y+=16)gem(x,y,2,2.4,tint(hue,.56));
   c.restore();
 }
 const wood=0x9d553e,edge=0xe19b58,white=0xfff3dc,brass=0xffbe47,rose=0xd3456a,
   mint=0x54b69e,blue=0x6295d2,berry=0x832a56,ink=0x513552,pink=0xf791a9;
 const pi4=Math.PI/4,pair=[-1,1],paints=[rose,brass,mint,blue,pink,0xac74c1];
 // As mesas de atividade preservam o corredor livre nas duas laterais.
 const studios=['escola','casinha','cogumelo','arvore','conservatorio'];
 function workshop(m,id){
   const {box,ball,rod,post,cone}=m;
   const music=id==='conservatorio',art=id==='casinha',woods=id==='cogumelo';
   const paint=music?ink:art?mint:woods?rose:id==='arvore'?0x45836b:blue;
   for(const d of pair){
     for(const b of pair)cone(d*22,b*4.4,0,.85,1.42,10,wood,8);
     box(22*d,0,3,2,10,1.43,edge,.41);
   }
   box(0,0,6.3,50,11,3.3,paint,.52);
   box(0,0,9,53,13,2.2,wood,.51,edge);
   if(music){
     box(0,-2,11,50,6,3.45,ink,.32);
     for(let i=-14;i<=14;i++){
       box(1.63*i,3,11.1,1.57,6,.74,white);
       if(i%3)box(1.63*i+.35,1.75,11.79,.9,3,1.26,ink);
     }
     for(const x of pair){
       box(x*27,0,1,8,11,16,ink,.77);
       for(const z of [5,12]){
         ball(x*27,5.4,z,3,.43,3,brass,12);
         ball(x*27,5.9,z,2.49,.44,2.52,berry,12);
         ball(x*27,6.15,z,1,.46,1,pink);
       }
     }
   }else if(art){
     box(-1,0,11,20,10,1.72,white,.7);box(-4,3,12.7,11,9,.46,pink);
     box(5,-1,12.7,5,6,10.7,mint,1);box(0,-1,20,15,6,4.5,mint,.9);
     box(-6,-1,17,3.34,4,5,white,.63);post(-6,0,13,.31,5,ink);
     post(4,-1,24,1.38,3,rose);ball(8.3,-1,21,1.24,3.45,3.45,brass);
     for(let i=0;i<3;i++){
       box(-18,-1,11.2+i*1.7,11,8,1.65,paints[i],.42);
       const x=13+i*4.3;post(x,2,11,1.94,5,paints[4-i]);post(x,2,16,2.09,.78,white);
     }
   }else if(woods){
     for(const k of pair){
       const x=k*25;
       cone(x,0,0,4.53,3.23,10,white,10);cone(x,0,10,7.53,2,6,rose,12);post(x,0,15.78,2.21,.58,pink);
       for(let i=0;i<7;i++)ball(x+4.7*Math.cos(i),4.7*Math.sin(i),12.9,1,.91,.64,white);
     }
     post(0,1,11,7,1.2,brass);ball(0,1,16.78,5.42,5.42,5.42,0x73c5ec,12,8);
     ball(-2.3,4,19.2,1.8,1.31,1.64,white);
     for(const x of [-12,11,15]){post(x,0,11,1.92,4,white);ball(x,0,15.71,.76,.76,1.53,brass)}
   }else{
     for(const i of [-1,1]){
       if(id==='arvore'){
         for(let j=0;j<3;j++)box(i*(20-j*5),0,11,4.81,5,4.87,paints[2+j+i],.64);
         cone(20*i,0,16,3.5,0,5,rose,4);post(15*i,0,16,2,2,brass);
       }else{
         for(let j=0;j<3;j++)box(i*17,0,11+j*1.76,9,6,1.72,paints[2+j+i],.15);
         box(i*4,0,11.3,7.66,8,.4,white);
         for(let j=0;j<4;j++)box(i*4,j*1.45-2,11.7,6,.24,.22,blue);
       }
     }
     if(id==='arvore'){
       box(0,0,11.1,9,7,8,white,.24);box(0,4,11.2,3,1,5,wood);
       cone(0,0,19,8,1,6,0x68b97b,4);
     }
   }
 }
 function desk(id){
   return Volume.get('mesa27/'+id,()=>{
     const m=Volume.mesh(Vista.angle),{box,post,ball}=m;
     m.pick=m.sun=true;const k=Arquitetura.displays[id][2];
     if(studios.includes(id)){workshop(m,id);return m}
     if(id==='galinheiro'){
       for(const x of [-22,22]){
         box(x,0,0,17,12,6,0xe49c39,1.4);
         for(let i=-3;i<=3;i++)box(x+i*2,0,6,1.5,12,1,0xffd258);
       }
       for(const z of [2,6])box(0,5,z,64,1,1.5,wood);
       for(let x=-30;x<=30;x+=6)box(x,6,0,2.6,1.4,9,white,.4);
     }else{
       box(0,0,0,60,13,11,k,1.2);box(0,0,0,61,13.6,2.1,wood,.4);
       for(const x of [-19,0,19]){
         box(x,6.6,2.5,17,.6,7.5,white,.25);box(x,7,3,16,.41,6.45,Volume.shade(k,.32));
         for(const d of pair)ball(x+1.1*d,7.41,6.6,1.3,.6,1.3,brass,6,4);
         ball(x,7.5,5.46,1.4,.6,1.24,brass);
       }
       box(0,0,10.8,63,15,2.55,brass,.68);box(0,0,11.8,63.5,15.7,1.94,white,.63);
       box(15,1,13.67,8,5.5,3,ink,.62);box(15,-.4,16.4,8,2.3,3.8,k,.46);
       box(15,.86,17,6,.4,2,0xb1eef4);
       if(id==='gelato')for(let j=0;j<5;j++){
         const x=j*7-23,h=6+(j%3)*2;
         box(x,1,13.6,5.3,5,h,paints[j],.97);post(x,1,13.6+h,1.42,2,brass);
         box(x,3.6,15,3.7,.3,3.23,white,.3);
       }
       if(id==='bombons')for(let j=0;j<3;j++){
         const x=j*11-22;post(x,1,13.6,5.43,.64,edge);
         for(let i=0;i<10;i++){
           const u=x+Math.cos(i*.6283)*2.98,v=1+Math.sin(i*.6283)*2.98;
           ball(u,v,15.76,1.91,1.91,1.56,wood,6,4);ball(u,v,16.63,1.83,1.83,1.12,[rose,brass,pink][j],6,4);
           if(i%2)ball(u,v,17.72,.37,.4,.4,white);
         }
       }
       for(let i=0;i<3;i++)box(12.8+i*2.16,2.1,16.73,1.43,1.38,.52,white,.11);
     }
     return m;
   });
 }
 function goods(c,id,t,x,y){
   if(studios.includes(id)||id==='bombons'||id==='gelato')return;
   const [a,b]=Arquitetura.displays[id];
   for(const k of pair){
     const barn=id==='galinheiro',v=point(barn?k*22:k<0?-20:25,2);
     const im=id==='autos'?Autos43.model(k===-1?'sedan':'hatch',Vista.angle):Objetos.model(k===-1?a:b,Vista.angle);
     Objetos.fit(c,im,x+v.x,y+v.y-(barn?11:15.5)+Math.sin(t*2+k)*.24,barn?13:10,barn?12:10);
   }
 }
 const alias={luminaria:'lanterna',sofa_vitrine:'sofa',vasos:'flores',pilha_caixas:'presente',provador:'guardaroupa',prateleira_sementes:'estante',vitrine_bolos:'louceiro',forno:'fogao'};
 const standard=new Set();
 function model(id,angle){
   if(id==='sedan'||id==='hatch')return Autos43.model(id,angle);
   if(id==='pickup')return Familia.prop(id,angle);
   if(standard.has(id))return Objetos.model(alias[id]||id,angle);
   const custom=Volume.get('int27/'+id+'/'+angle,()=>{
     const m=Volume.mesh(angle);
     if(!detail(m,id))return null;
     m.pick=m.sun=true;return m;
   },5);
   if(!custom)standard.add(id);
   return custom||Objetos.model(alias[id]||id,angle);
 }
 function detail(m,id){
   if(Colecoes51.peca(m,id))return true;
   const {box,ball,rod,post,cone,group,face}=m;
   const btn=(x,y,z,k=brass)=>ball(x,y,z,.72,.62,.74,k,7,3);
   const foot=(w,h=4)=>{for(const x of pair)for(const y of pair)cone(x*w,y*4,0,.72,1.12,h,wood,7)};
   const mug=(x,y,z,k)=>{
     cone(x,y,z,1.23,1.58,2.1,k,10);post(x,y,z+2.1,1.27,.12,wood,10);
     ball(x+1.42,y,z+1,.71,.39,.74,edge,6,3);
   };
   const fruit=(x,y,z,k)=>{ball(x,y,z,1.6,1.42,1.57,k);rod([x,y,z+1],[x+1,y,z+2.45],.5,mint)};
   // Costas forradas: quem fica na beira da sala mostra este lado para a câmera.
   const costas=(y,z,w,h,k,joia=brass)=>{
     box(0,y,z,w,.5,h,k,.2);box(0,y-.28,z+1,w-2,.4,h-2,Volume.shade(k,.3),.16);
     for(const s of pair)ball(s*w*.27,y-.5,z+h/2,.7,.35,.7,joia,6,3);
     group(0,y-.46,z+h/2,0,()=>box(0,0,-1.5,3,.5,3,joia,.2),Math.min(1,h/7),0,pi4);
   };
   const handle=(x,y,z)=>{post(x,y,z,.28,4,brass);btn(x,y,z);btn(x,y,z+4)};
   if(['livros','estante','louceiro','prateleira_sementes','toalhas'].includes(id)){
     const w=id==='toalhas'?14:25;
     box(0,-4.3,0,w,2,24,wood,.44);
     for(const k of pair){box(k*(w-1)*.5,0,0,1.6,11,24,edge,.37);post(k*(w-1)*.5,5.5,0,.69,24,white)}
     for(let j=0;j<4;j++){
       const z=j*7.6+.65;
       box(0,0,z,w+1.5,11.2,1.2,edge,.29);box(0,5.7,z,w+1.45,.57,.92,white);
       if(j===3)continue;
       if(id==='toalhas'){
         for(let a=0;a<3;a++)box(0,0,z+1.1+a*1.8,10,8,1.8,[white,blue,mint][(a+j)%3],.71);
       }else if(id==='louceiro'){
         for(let a=-2;a<=2;a++)mug(a*4,2,z+1.3,white);
         for(let a=-1;a<=1;a++)ball(a*6.3,-2,z+4,3.1,.74,3.1,white);
       }else if(id==='prateleira_sementes'){
         for(let a=-2;a<=2;a++){cone(a*4.4,1,z+1,1.41,2,3,wood);fruit(a*4.4,1,z+5,paints[(a+j+2)%5])}
       }else for(let a=0;a<9;a++){
         const X=(a-4)*2.46,h=4.25+((j*3+7*a)%6)*.32;
         box(X,1,z+1,2.26,7.5,h,paints[(a+2*j)%6],.14);
         for(const d of [1,h-.75])box(X,4.85,z+1+d,1.92,.24,.32,white);
       }
     }
     box(0,0,24,w+2.25,12,1.37,wood,.44,edge);
     costas(-5.8,2,w-2.6,20.6,edge,id==='toalhas'||id==='louceiro'?mint:rose);
   }else if(['mesa','bancada','fruteiraReal','pia','lavabo','penteadeira','piano','fogao','forno'].includes(id)){
     const piano=id==='piano',oven=['fogao','forno'].includes(id),desk=id==='penteadeira';
     const w=id==='lavabo'?16:24,k=piano?ink:oven?rose:desk?pink:mint;
     foot(w/2-2,10);if(!['mesa','fruteiraReal'].includes(id)){
       box(0,0,1,w-1,11,10,k,.58);
       for(const i of pair){
         box(i*(w-2)/4,5.6,2,w*.5-1.7,.5,7.9,white,.22);box(i*(w-2)/4,6,2.5,w*.5-2.7,.6,6.9,piano?ink:Volume.shade(k,.35),.2);
         btn(i*1.8,6.54,7);
         box(i*(w-2)/4,-5.6,2.2,w*.5-2.2,.5,6.6,Volume.shade(k,.24),.2);
       }
     }
     box(0,0,9.2,w+1,13,2,edge,.5);box(0,0,10.7,w+1.6,13.4,1.44,piano?ink:white,.52);
     if(id==='mesa'){
       box(0,0,12.17,8,13.5,.21,rose);
       for(const a of pair){
         box(3.34*a,0,12.36,.35,13.5,.15,brass);
         post(7.7*a,1,12.18,3.48,.47,blue,12);post(7.7*a,1,12.6,3.1,.26,white,12);
       }
       ball(0,-1,14.43,3.1,2.7,2.65,mint);post(0,-1,16.8,2,.53,white);btn(0,-1,17.63);
       rod([1,-1,14],[5,-1,16.3],1.4,mint,7,.75);
     }else if(piano){
       costas(-6.15,12,21,8,berry);
       box(0,-3,11,24,6,10,ink,.64);box(0,-3,21,25,6.7,1,wood,.29);
       for(let i=-8;i<=8;i++){
         box(i*1.3,3,12.11,1.19,5,.65,white,.1);
         if(i%4)box(i*1.3+.43,1.8,12.68,.73,2.6,.78,ink,.08);
       }
       for(const d of pair){box(d*2.9,.13,15,5.6,.58,5.3,white);for(let j=0;j<3;j++)box(d*2.9,.51,16+j,4,.16,.25,ink)}
     }else if(oven){
       box(0,6.44,1.7,19,1,7.6,ink,.4);box(0,7,2.4,16,.31,4.72,0x725572,.15);box(0,7.5,8,17,1.34,1,white,.4);
       for(let i=-2;i<=2;i++)btn(i*4,6.65,10);
       for(const i of pair)for(const j of pair)post(i*6,j*3,12.2,2.55,.5,ink,12);
       post(-5,0,12.6,4.2,4.2,rose,10);post(-5,0,16.8,4.36,.6,white,10);btn(-5,0,17.8);
       for(const i of pair)box(-5+i*4,0,15,3,1.5,1,wood,.3);
     }else if(desk){
       for(const [r,k,y]of [[9.5,edge,-4],[8.6,white,-3.4],[7.7,0x80d2dc,-2.9]])ball(0,y,21,r,1,r*1.1,k,18,9);
       ball(0,-4.6,21,8,.8,8.8,white,18,9);ball(0,-5.2,21,2.2,.5,2.6,rose,8,5);
       for(const a of pair){post(a*9,1,12,1.5,2.7,rose);btn(a*9,1,15);for(const z of [17,21,25])btn(a*8.45,-2.65,z,white)}
       rod([-5,-1.71,21],[-.5,-1.71,27],.44,white);
     }else if(id==='lavabo'||id==='pia'){
       box(0,0,12.1,13,8,1.5,0xa9d8db,.64);box(0,0,13.43,11,6,.43,blue,.2);
       post(0,-5,12,.65,5,brass);rod([0,-5,17],[0,-.5,17],.63,brass);btn(0,-.5,16.6);
       for(const d of pair)btn(d*3,-5,13,d<0?rose:blue);
     }else{
       cone(0,0,12,5,7.4,3,edge,12,.71);
       for(let i=0;i<7;i++)fruit(4*Math.cos(i),2*Math.sin(i),15.45,paints[i%3]);
       fruit(0,0,16.6,rose);mug(9,1,12,white);
     }
   }else if(id==='vitrine_bolos'||id==='potes_doces'){
     const jars=id==='potes_doces',w=jars?20:32;
     box(0,0,.3,w,12,4,rose,.73);box(0,0,3,w+.6,13,2,white,.6);
     box(0,-5.4,5,w,1.2,14,0x86cbd5,.37);
     for(const s of pair)post(s*(w/2-1),4.5,5,.63,14,brass);
     for(let j=0;j<2;j++){
       const z=5+j*7;box(0,0,z,w,12,1,0xb5edec,.3);
       for(let a=-1;a<=1;a++){
         const X=a*w*.294,k=paints[(j+1)*2+a];
         if(jars){
           post(X,1,z+1,2.39,4,k,9);post(X,1,z+4.8,2.52,1,white,10);
           ball(X,3.2,z+3,1,.48,1,white);
         }else{
           post(X,0,z+1,4,.49,white,12);
           post(X,0,z+1.4,3.32,2.57,j?wood:rose,12);
           post(X,0,z+2.6,3.34,.5,white,12);
           post(X,0,z+3.8,3.46,.67,j?pink:white,12);
           for(const s of pair)ball(X+s*1.43,0,z+4.72,1,1,.92,rose);
         }
       }
     }
     box(0,0,18.85,w+1.1,13,1.5,edge,.33,white);
     for(let i=0;i<8;i++)box((i-3.5)*w/8,5.6,17,w/8,1.76,3.5,i%2?rose:white,.57);
   }else if(['geladeira','guardaroupa','lavadora'].includes(id)){
     const tall=id!=='lavadora',closet=id==='guardaroupa',h=closet?26:tall?23:15,w=closet?25:15;
     const paint=closet?pink:tall?mint:0x83ccc9;
     costas(-6.05,2.4,w-3,h-5,closet?pink:Volume.shade(paint,-.12),closet?rose:white);
     box(0,0,0,w,12,h,closet?edge:paint,1.2);box(0,0,0,w+.44,12.2,1.65,closet?wood:blue,.36);
     if(closet){
       for(const a of pair){
         box(a*6,6,2,11.7,1,h-3,white,.3);box(a*6,6.62,6,9,.7,16,0xffd5c1,.3);
         box(a*6,6.7,3,9,.7,2.4,pink,.22);handle(a*1.82,7,10);
         for(const s of pair)ball(a*6+s*1.19,7,17,1.63,.69,1.67,rose);
         cone(a*6,7,13.8,.24,2.63,3.16,rose,6,.33);
       }
       box(0,0,h-1,w+1.82,13,2,wood,.61,edge);
       ball(0,-.4,h,9,5,4.6,edge);ball(0,3,h,6.7,2.3,3.75,pink);
       for(const s of pair)ball(s*2.25,6,h+1,2.23,.63,1.6,rose);
       btn(0,6.8,h+1);
     }else if(tall){
       box(0,6,1,14.7,2,14.1,0xbbe8ca,.95);box(0,6,15.45,14.7,2,7.55,white,.9);
       handle(-5,7.56,9);handle(-5,7.56,17);
       for(const s of pair)btn(2.7+s*1.27,7.21,19+s,s>0?rose:blue);
       box(2,7.4,10,4.2,.4,5.3,white);btn(2,7.7,15,rose);
     }else{
       box(0,6,1,14,.8,13.43,white,.39);
       for(const [r,k,y]of [[5.1,blue,6.31],[4.32,ink,6.98],[3.61,0x66b1cd,7.2]])ball(0,y,6.69,r,1.1,r,k,15,8);
       for(const i of [-2,0,2])btn(i,8.19,5.79+Math.sin(i),white);
       for(let i=0;i<3;i++)btn(1+i*2,6.76,13,paints[i]);
       box(0,-1,15,9,6,1.2,pink,.44);box(0,-1,16.2,8,6,1.5,blue,.68);
     }
   }else if(id==='banheira'||id==='vasoSanitario'){
     const bath=id==='banheira',r=bath?12:6;
     if(bath){
       foot(9);cone(0,0,2,10,12,6,white,14,.54);
       post(0,0,8,13,1.5,white,16,.58);post(0,0,9.4,11.6,.2,0x69d5df,16,.51);
       for(let i=0;i<14;i++)ball(Math.sin(i*4)*3-4,Math.cos(i*5)*3,9.6,1.51,1.52,1.1,i%2?0xb7f1eb:white);
       ball(4,1,10,2.25,1.85,1.49,brass);ball(5,1,11.81,1.4,1.4,1.33,brass);btn(5,2.24,11.7,0xf67927);
       post(10,-4,6,.62,8,brass);rod([10,-4,14],[7,-2,14],.61,brass);btn(7,-2,13.56);
     }else{
       box(0,-5.3,1,11,5,13,white,1.1);btn(3,-5,14,brass);
       cone(0,1,0,4,r,7,white,14,1.18);post(0,1,7,6.3,1.34,mint,14,1.22);
       post(0,1,8.34,6.16,.6,white,14,1.19);
     }
   }else if(['trono','poltrona','sofa','sofa_vitrine','cadeira','espreguicadeira'].includes(id)){
     const throne=id==='trono',lounge=id==='espreguicadeira',single=id==='cadeira'||id==='poltrona';
     const w=single?14:throne?21:26,h=throne?26:lounge?12:16,k=throne?0xb4244c:lounge?0x40acaf:single?pink:0x8f70c8;
     foot(w/2-2,5);box(0,0,3,w,13,4,wood,.82);
     box(0,-5.7,6,w,3,h-5,throne?brass:edge,.97);
     box(0,-4.73,6,w-2,3,h-6,k,1.28);
     costas(-7.25,7.4,w-3.4,h-8.2,k,throne?brass:white);
     if(throne){
       ball(0,-5.68,h,10.4,1.79,5,brass,14,7);ball(0,-4.75,h,9,1.74,4,k,14,7);
       for(const i of [-1,0,1]){
         const z=33-Math.abs(i)*1.05;
         cone(i*3,-5.4,29,2,.27,z-29,brass,6);btn(i*3,-5.4,z,white);
       }
       ball(0,-3,27,1.62,.63,1.82,brass);btn(0,-2.31,27,blue);
     }
     for(let a=-1;a<=1;a++)for(let z=12;z<h;z+=5)ball(a*w*.23,-3.1,z,.53,.5,.58,throne?brass:white,6,3);
     box(0,.61,6,w-1,12.5,3,k,1.26);
     for(const a of pair){
       const x=a*(w/2-1);
       if(id!=='cadeira'){
         box(x,0,6,2.5,13,5,k,1);box(x,0,10,3.15,13,1.3,throne?brass:edge,.55);
         ball(x,5.7,11,1.58,1.58,1.58,brass);
       }
       post(x,-5.75,4,1.03,h-3,throne?brass:edge);ball(x,-5.75,h+1,1.61,1.61,1.68,brass);
       if(!single&&!throne&&!lounge)box(a*8,-1,9,5,4,5,a<0?pink:white,1.62);
     }
     if(lounge)for(let i=-2;i<=2;i++)box(i*4.62,.78,8.93,2.1,11.4,.17,white);
   }else if(id==='pergolado'||id==='teatrinho'||id==='balanco'){
     const theatre=id==='teatrinho';
     for(const a of pair){
       for(const b of pair)rod([a*11,b*5,0],[a*11,0,22],1.12,edge);
       if(theatre){
         box(0,-1.8,4,20,1,17,ink);if(a>0)costas(-2.5,4.4,19,15.4,rose);
         for(let i=0;i<3;i++)post((7+i*1.82)*a,.21,4,1.42,17,i%2?rose:berry);
         ball(a*4,.25,10,2.31,2.4,2.3,a>0?brass:pink);
         for(const j of pair)btn(a*4+j*1.4,.26,11.8);
         box(0,1.5,1,23,4,7,rose,.57);box(0,1.6,7.1,24,4,1.1,brass,.26);
       }else{
         post(a*7,0,5,.36,17,brass);
         box(0,-2.5,5,16,1.67,5,mint,.74);box(0,0,4,16,8,1.76,edge,.58,white);
       }
     }
     box(0,0,21,26,4,2,edge,.4);
     for(let i=-5;i<=5;i++){
       ball(i*2.44,0,23,2.43,2.33,2.37,theatre?rose:mint);
       if(i%2===0)ball(i*2.44,1.7,23,1.35,1.4,1.44,theatre?brass:i%4?pink:white);
     }
   }else if(id==='arara'||id==='manequim'||id==='provador'){
     if(id==='provador'){
       post(0,0,0,10,1.2,edge,14,.62);post(0,0,1,8.22,21,berry,14,.59);
       for(let i=-4;i<=4;i++)if(i)post(i*2,4,1,1.63,20,i%2?rose:pink);
       post(0,0,21,11,2,brass,12,.69);cone(0,0,23,11,1,5,pink,12,.67);btn(0,0,28);
     }else{
       const one=id==='manequim';
       if(one){post(0,0,0,5,1.5,edge);post(0,0,0,.69,21,wood);btn(0,0,21)}
       else{
         for(const i of pair){post(i*15,0,0,.83,23,edge);post(i*15,0,0,3,1,wood)}
         box(0,0,22,33,1.44,1.4,brass);
       }
       for(const i of one?[0]:[-1,0,1]){
         const x=i*9.4,k=i===0?rose:i<0?blue:mint;
         if(!one)post(x,0,16,.48,6,wood);
         cone(x,0,5,one?7:5,2,8,k,10,.66);post(x,0,5,one?7:5,1,white,10,.66);
         cone(x,0,12,2,3.8,6,k,8,.68);post(x,0,12.8,2.44,1.27,white,8,.78);
         for(const d of pair)ball(x+3*d,0,16,1.76,1.92,2.15,Volume.shade(k,.27));
         btn(x,2,13.65);
       }
     }
   }else if(id==='fliper'||id==='cavalete'){
     if(id==='fliper'){
       costas(-6.05,3,12,17,blue);
       box(0,-1,0,15,10,23,ink,.91);box(0,4,10,14,2,11,blue,.4);
       box(0,5.2,11,12,.46,9,ink);box(0,4,21,14,4,3,rose,.57);
       box(0,5,8,15,5,2,pink,.55);post(-4,5,10,.44,2,brass);btn(-4,5,12,rose);
       for(let i=-1;i<=1;i++){btn(3+i*1.78,6,10,paints[i+1]);btn(i*3,5.55,16-Math.abs(i),brass)}
     }else{
       for(const k of pair)rod([k*7,1,0],[0,0,20],.83,wood);
       rod([0,-5,0],[0,0,20],.89,edge);box(0,1,5,15,1,13,edge);box(0,1.65,6,14,.4,11,0x87d9ff);
       box(0,2,6,14,.34,4,mint);ball(4,2,14,2,.51,2,brass);
       for(const i of [-4,-1,3])ball(i,2.4,9,1.94,.47,2.92,0x64a255);
       box(0,1.5,5,16,3,1,edge);
     }
   }else if(id==='cama'){
     for(const x of pair)for(const y of pair){
       post(10*x,18*y,0,1.12,y<0?24:9,edge);
       ball(10*x,18*y,y<0?24:9,1.46,1.46,1.58,brass);
     }
     box(0,0,3,22.5,39,4,wood,1.12);box(0,0,5,23.3,39.7,2,edge,.55);
     box(0,0,7,22.5,39,4.6,white,1.98);
     box(0,-18.5,5,22,2.3,14,edge,.74);costas(-19.75,6.4,18,9.6,pink,white);
     ball(0,-18.5,18,10,1.3,5.63,brass,14,7);
     ball(0,-17.9,17,9.54,1.7,5.42,rose,14,7);
     for(const k of pair){
       box(4.75*k,-11,10.6,9.4,8.7,3,pink,1.42);
       box(4.75*k,-10.55,11.35,8.4,7.2,2.82,white,1.31);
       ball(k*2.17,-16.4,22.2,2.4,1.45,1.85,pink);btn(0,-15.43,22.2);
     }
     box(0,6.42,8.1,23.6,25.6,4.75,rose,1.47);
     for(let i=-1;i<=1;i++)for(let j=0;j<3;j++){
       box(i*6.41,j*6.1+1.54,12.6,6.3,6,.72,(i+j)%2?0xf17796:0xdd527c,.35);
       for(const k of pair)ball(i*6.41+k*.54,j*6.1+1.24,13.29,.76,.73,.21,white,7,3);
       ball(i*6.41,j*6.1+1.97,13.29,.76,.7,.24,white);
     }
     for(const s of pair)box(10.1*s,6.4,12.63,.68,22,.59,brass,.23);
     box(0,-4,9.1,23.9,5.2,4.7,pink,1.46);
     box(0,-1.84,12.65,23,1.35,.96,white,.35);
     for(let i=-5;i<=5;i++)ball(2*i,18.8,10.96,1.1,.56,.94,white);
   }else if(id==='camaCasal'){
     // Cama larga do Papai Vini e da Mamãe Ro. Cada um tem o seu travesseiro.
     for(const x of pair)for(const y of pair){
       post(17.4*x,18*y,0,1.3,y<0?26:9,edge);ball(17.4*x,18*y,y<0?26:9,1.6,1.6,1.7,brass);
     }
     box(0,0,3,36.6,39,4,wood,1.12);box(0,0,5,37.4,39.7,2,edge,.55);
     box(0,0,7,36.6,39,4.6,white,1.98);
     box(0,-18.5,5,35,2.3,15,edge,.74);costas(-19.75,6.4,31,10,blue,white);
     for(const k of pair){ball(k*8.6,-18.3,19,8.4,1.5,5.2,brass,14,7);ball(k*8.6,-17.7,18.4,7.9,1.8,4.9,blue,14,7)}
     for(const k of pair)ball(k*1.7,-16.6,23,2.3,1.4,1.9,rose);cone(0,-16.6,18.6,.2,3.6,3.6,rose,4);
     for(const k of pair){
       box(8.7*k,-11.4,10.8,14.6,8.4,3,k<0?blue:pink,1.42);
       box(8.7*k,-11,11.55,13.4,7,2.8,white,1.31);
     }
   }else if(id==='cobertorCasal'||id==='camaCasalFeita'){
     const up=id==='cobertorCasal'?2.6:0;
     box(0,6.42,8.1,37.6,25.6,4.75+up,0x5b6fc4,1.67);
     for(let i=-2;i<=2;i++)for(let j=0;j<3;j++)
       ball(i*7,j*7+.6,12.95+up,1.15,1.1,.3,(i+j)%2?0xffd86b:0xaebcf5,7,3);
     box(0,-4.6,9.1,37.9,4.4,4.9+up,0xc9d3ff,1.46);
     for(let i=-8;i<=8;i++)ball(2.1*i,18.8,10.96,1.1,.56,.94,white);
   }else if(id==='cavalinho'){
     for(const a of pair){
       for(let i=-2;i<2;i++)rod([i*5,a*3,.56+i*i*.57],[(i+1)*5,a*3,.56+(i+1)**2*.57],.86,wood);
       for(const d of pair)rod([d*5,a*3,1],[d*4,a*2,7],.91,edge);
       cone(5,a*1.54,15,1.23,.22,3,edge,6);
       btn(6.3,a*2.6,14,ink);
     }
     ball(0,0,8,7,3.68,3.61,edge);ball(-1,0,10.4,4,3.68,1.45,rose);
     rod([4,0,8],[5,0,14],2.7,edge);ball(6,0,14,3.9,2.92,3,edge);ball(9,0,13,2.75,2.41,2.34,white);
     for(let i=0;i<5;i++)ball(2+i*.35,0,10+i*1.42,1.45,2,1.35,wood);
     rod([-5,0,9],[-10,0,6],1.8,wood,7,.4);
   }else if(id==='ninho'){
     post(0,0,0,4,1.3,wood);post(0,0,1,1,15,edge);box(0,0,14,10,8,9,edge,.52);
     for(const a of pair)group(a*3.1,0,24.2,0,()=>box(0,0,0,8,11,1.42,rose,.29),1,0,-a*.55);
     ball(0,4,19,2.43,.57,2.43,ink);rod([0,4,15.5],[0,7,15.5],.63,wood);
   }else if(id==='tenda'){
     for(const a of pair){
       rod([a*13,6,0],[-a*2,6,22],.8,wood);
       face([[a*13,-6,0],[a*13,6,0],[0,6,20],[0,-6,20]],a<0?rose:pink);
       face([[a*13,6,0],[a*8,6,0],[0,6,20]],rose);
       face([[a*13,-6,0],[a*13,6,0],[a*11,6,3],[a*11,-6,3]],white);
       for(let j=-2;j<=2;j++)ball(a*7,j*2.44,10,.86,.83,.9,white);
     }
     // O pano do fundo fecha a cabana: de qualquer lado ela parece abrigar alguém.
     face([[-13,-6,0],[13,-6,0],[0,-6,20]],berry);
     box(0,0,0,24,12,1.5,blue,.63);box(0,0,1.5,10,8,2.55,pink,1.1);
     rod([0,-6,20],[0,7,20],.8,brass);
   }else if(id==='bagunca'||id==='caixaT'||id==='pilha_caixas'){
     if(id==='bagunca'){
       for(let i=-1;i<=1;i++)box(i*5,4*Math.sin(i*3+1),0,4,4,4,paints[i+1],.43);
       ball(3,-4,3.2,3.23,3.27,3.2,blue);box(-4,-3,0,4,4,6,pink,.36);btn(-4,-1,3,white);
     }else if(id==='pilha_caixas'){
       for(let i=0;i<3;i++){
         const w=14-i*2;
         box(0,0,6*i,w,11,5.77,paints[i],.32);box(0,0,6*i+4,w+.61,11.63,2,white,.34);
         box(0,0,6*i,2.3,11.8,6,brass,.21);
       }
     }else{
       box(0,0,1,22,11,9,mint,.87);box(0,0,9,23,12,2,edge,.5);
       box(0,0,11,20.2,9.6,.3,ink);box(0,-5.4,10,22,1,7,edge,.58);costas(-6,11,18.6,5,white,rose);
       for(let i=-1;i<=1;i++){ball(i*5.7,0,12.6,3.18,3.1,3.12,paints[i+1]);btn(i*6,5.56,5,white)}
       for(const a of pair)btn(a*1.9,0,15,brass);
     }
   }else return false;
   return true;
 }
 // A sombra acompanha os móveis, inclusive durante um arrasto. As três
 // elipses têm sempre o mesmo tamanho para o mesmo modelo e escala. Guarde
 // apenas o contato com o chão, sem copiar a imagem inteira do móvel.
 const shadows=new WeakMap();
 function shadow(c,im,x,y,size){
   let copies=shadows.get(im);
   if(!copies)shadows.set(im,copies=new Map());
   let q=copies.get(size);
   if(!q){
     const w=im.w*size*.41,d=Math.min(6,im.w*size*.144);
     const a=Math.ceil(w*1.16+2),b=Math.ceil(d*1.22+1);
     const cv=document.createElement('canvas');
     cv.width=a*8;cv.height=b*8;
     const g=cv.getContext('2d');g.scale(4,4);
     Volume.shadow(g,a,b,w,d,.24);
     if(copies.size>=3)copies.delete(copies.keys().next().value);
     copies.set(size,q={cv,a,b});
     cv.addEventListener?.('contextrestored',()=>{if(copies.get(size)===q)copies.delete(size)});
   }
   c.drawImage(q.cv,x-q.a,y-q.b,q.a*2,q.b*2);
   if(im.sun){c.save();c.globalAlpha=.13;Volume.put(c,im.sun,x,y,size);c.restore()}
 }
 // Uma janela deslizante por plano, compartilhada entre todas as casas.
 // A borda cobre as translações pequenas, inclusive com a câmera em diagonal.
 const layers=[];
 function layer(c,i,key,x,y,w,h,scale,draw){
   const pad=i===0?48:64,k=Math.min(scale,Math.sqrt(1600000/((w+2*pad)*(h+2*pad))));
   let q=layers[i];
   if(!q||q.key!==key||Math.abs(x-q.x)>=pad-1||Math.abs(y-q.y)>=pad-1){
     const cv=q?.cv||document.createElement('canvas'),u=x-pad,v=y-pad;
     if(!q)cv.addEventListener?.('contextrestored',()=>{if(layers[i]?.cv===cv)layers[i]=null});
     const width=Math.ceil((w+2*pad)*k),height=Math.ceil((h+2*pad)*k);
     const resize=cv.width!==width||cv.height!==height;
     if(resize){cv.width=width;cv.height=height}
     const g=cv.getContext('2d');
     if(!resize){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,width,height)}
     g.setTransform(k,0,0,k,-u*k,-v*k);g.lineCap=g.lineJoin='round';
     const [l,t,a,b]=Vista.bounds(u,v,cv.width/k,cv.height/k,0,0);
     draw(g,(x,y,w,h)=>x+w>=l-60&&x<=l+a+60&&y+h>=t-60&&y<=t+b+120,u,v,cv.width/k,cv.height/k);
     layers[i]=q={key,cv,x,y};
   }
   // Copie só a região visível, pixel a pixel sempre que as densidades coincidirem.
   const left=(x-q.x+pad)*k,top=(y-q.y+pad)*k;
   if(k===scale){
     c.drawImage(q.cv,Math.floor(left),Math.floor(top),Math.ceil(w*k)+1,Math.ceil(h*k)+1,
       x-(left%1)/k,y-(top%1)/k,(Math.ceil(w*k)+1)/k,(Math.ceil(h*k)+1)/k);
   }else c.drawImage(q.cv,left,top,w*k,h*k,x,y,w,h);
 }
 return {portal,portas,layer,lot,garden,shadow,floor,walls,doors,face,plane,color,model,desk,goods,rug};
})();
