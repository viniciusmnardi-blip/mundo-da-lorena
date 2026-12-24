// As mesmas miniaturas que aparecem no mapa são as peças das brincadeiras.
function Ludoteca({GAMES,G15,session,body,shuffle,setLine,goodRound,badTry,SFX,paused}){
 const {model,fit,url}=Objetos;
 const deck=new Map(),skins=new Map(),trips=[];
 // A capa é uma partida demonstrativa sem tocar no sorteio do jogador.
 const demos={};
 function cover(id,level=1){
   const key=id+level;
   if(!skins.has(key)){
     const cv=document.createElement('canvas');cv.width=760;cv.height=390;
     demos[id](cv,level);
     if(skins.size>=3)skins.delete(skins.keys().next().value);
     skins.set(key,'<img class="cena18 capa21" alt="" src="'+(cv.toDataURL?.()||'')+'">');
   }
   return skins.get(key);
 }
 function drawBag(key,list){
   if(!deck.get(key)?.length)deck.set(key,shuffle(list));
   return deck.get(key).pop();
 }
 function surprise(exclude){
   if(!trips.length)trips.push(...shuffle(Object.keys(GAMES)));
   if(trips.at(-1)===exclude&&trips.length>1)trips.unshift(trips.pop());
   return trips.pop();
 }
 const figuras=['robo','trem','aviao','bola','convidado_coelho','convidado_gato','convidado_pato','ursinho'];
 const nomes=['robô','trem','avião','bola','coelho','gato','pato','ursinho'];
 function nome(id){return nomes[figuras.indexOf(id)]||id}
 function game(id,name,desc,ico,build){
  G15[id]=[name,desc,4];
  GAMES[id]={name,icon:ico,rounds:1,thanks:'Ótimo trabalho, Lorena!',next(){
    const g=session(),area=body();
    area.innerHTML='<button class="say" id="sayLine"></button><section class="mini21"><div class="stage21"></div><div class="picks21"></div></section>';
    const stage=area.querySelector('.stage21'),panel=area.querySelector('.picks21');
    if(['trilha','ritmo','balanca','metade'].includes(id))area.querySelector('.mini21').classList?.add('robot35');
    const active=()=>session()===g&&!g.lock&&!paused()&&area.isConnected;
    const art=document.createElement('canvas');art.width=1140;art.height=585;art.setAttribute('aria-hidden','true');stage.appendChild(art);
    play(art,g,area,panel,active,false);
  }};
  demos[id]=(art,level=1)=>play(art,{level},null,null,()=>false,true);
  function play(art,g,area,panel,active,demo){
    const c=art.getContext('2d');if(!demo)c.scale(1.5,1.5);
    const controls=[];
    const boardOnly=['ritmo','balanca','metade'].includes(id);
    const carry=id==='torre'||id==='ponte';
    let touch=null,origin,landing;
    const place=(x,y)=>id==='torre'?x>=147&&x<=613&&y>=0&&y<=343:id==='ponte'&&touch?.(x,y,null,null)===1;
    function board(handle){touch=handle}
    // Usa um só dedo por vez e limita o redesenho do gesto à cadência da tela.
    let preview,queued=false;
    function dragPreview(draw){
      preview=draw;
      art.onpointermove=e=>{
        if(!origin||origin[2]!==e.pointerId||!active())return;
        const [x,y]=coords(e);
        origin[3]=x;origin[4]=y;
        if(queued)return;
        queued=true;
        requestAnimationFrame(()=>{
          queued=false;
          if(!origin||origin.length<5||!active())return;
          const [ox,oy,,px,py]=origin;
          if(Math.hypot(ox-px,oy-py)>8){motion++;draw(px,py,ox,oy)}
        });
      };
    }
    function coords(e){
      const r=art.getBoundingClientRect();
      return [(e.clientX-r.left)*760/r.width,(e.clientY-r.top)*390/r.height];
    }
    art.onpointerdown=e=>{
      if(!active()||origin)return;
      origin=[...coords(e),e.pointerId];art.setPointerCapture?.(e.pointerId);
    };
    art.onlostpointercapture=art.onpointercancel=e=>{
      if(origin?.[2]!==e.pointerId)return;
      origin=null;if(preview&&active())preview();
    };
    art.onpointerup=e=>{
      if(!origin||origin[2]!==e.pointerId)return;
      const [u,v]=origin;origin=null;
      if(preview&&active())preview();
      if(!active()||!touch)return;
      const [x,y]=coords(e),j=touch(x,y,x-u,y-v);
      if(j>=0)controls[j]?.play();
    };
    function rect(x,y,w,h,r,col){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
    function base(sky='#a4dfff',field='#8bd497'){
      const gr=c.createLinearGradient(0,0,0,300);gr.addColorStop(0,sky);gr.addColorStop(1,'#ffefd5');
      c.fillStyle=gr;c.fillRect(0,0,760,390);
      for(let x of [30,590]){rect(x,60,128,26,13,'#ffffffb0');rect(x+30,33,67,40,20,'#ffffffb0')}
      c.fillStyle=field;
      for(let x of [140,620]){c.beginPath();c.ellipse(x,390,560,154,0,0,7);c.fill()}
      for(let i=0;i<36;i++)rect(i*71%760,275+i*37%110,8+(i%3)*6,5,2,'#fffad278');
    }
    function toy(key,x,y,w,h=w,shade=false,yaw=.14){
      c.save();if(shade)c.filter='brightness(0.06)';
      fit(c,model(key,yaw),x,y,w,h);c.restore();
    }
    function label(s,x,y,size=45){
      c.font='900 '+size+'px sans-serif';c.textAlign='center';c.fillStyle='#612e50';c.fillText(String(s),x,y);
    }
    function button(text,key,click,extra=''){
      if(demo)return {};
      const b=document.createElement('button');b.type='button';controls.push(b);
      // Somente perguntas e comandos aceitam um toque. As peças precisam
      // percorrer o trajeto até a cena, sem duplicar a jogada no clique nativo.
      b.play=()=>{if(active()&&!b.disabled)click(b)};
      if(boardOnly)b.tabIndex=-1;
      let drag;
      b.onpointerdown=e=>{
        if(!active()||b.disabled||drag||boardOnly||origin||e.isPrimary===false)return;
        drag={id:e.pointerId,x:e.clientX,y:e.clientY};b.setPointerCapture?.(e.pointerId);
      };
      b.onpointermove=e=>{
        if(drag?.id!==e.pointerId)return;
        const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
        if(dx*dx+dy*dy>144){
          if(carry){
            const target=place(...coords(e));
            if(landing!==target){
              landing=target;b.style.filter=target?'drop-shadow(0 0 7px #0ead86)':'';
            }
          }
          drag.moved=true;b.style.transform='translate('+dx+'px,'+dy+'px) scale(1.04)';b.style.zIndex=3;
        }
      };
      const reset=()=>{drag=null;landing=null;b.style.transform='';b.style.zIndex='';b.style.filter=''};
      b.onlostpointercapture=b.onpointercancel=e=>{if(drag?.id===e.pointerId)reset()};
      b.onpointerup=e=>{
        if(drag?.id!==e.pointerId)return;
        const moved=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>14;reset();
        if(!moved||!active()||b.disabled)return;
        const [x,y]=coords(e);
        b.block=true;setTimeout(()=>b.block=false,320);
        if(carry){
          if(place(x,y))b.play();
        }else if(x>=-18&&x<=778&&y>=-18&&y<=408)b.play();
      };b.setAttribute('aria-label',text);
      b.innerHTML=(key?'<img src="'+url(key)+'" alt="" draggable="false">':'')+extra;
      b.onclick=()=>{
        if(b.block||boardOnly||!active()||b.disabled)return;
        if(carry){
          b.animate?.([{transform:'translateY(0)'},{transform:'translateY(-14px)'},{transform:'translateY(0)'}],{duration:370});
        }else b.play();
      };
      panel.appendChild(b);return b;
    }
    const level=g?.level||1;
    const hint=s=>{if(!demo)setLine(s,s,id==='visita'?s:id)};
    const miss=(b,s)=>{badTry(b,s);setLine(s,s,false)};
    const win=(s,b)=>goodRound(s,b);
    const choose=list=>demo?list[0]:drawBag(id+':'+level,list);
    // Uma única transição por tabuleiro. Outro toque já inicia o próximo movimento.
    let motion=0;
    function animate(paint,ms=430){
      if(demo)return paint(1);
      const seq=++motion;
      let start,last;
      function glide(now){
        if(seq!==motion||session()!==g||!art.isConnected)return;
        start??=now;
        const u=paused()||document.hidden?1:Math.min(1,(now-start)/ms);
        if(last===undefined||now-last>=31||u===1){paint(u*(2-u));last=now}
        if(u<1)requestAnimationFrame(glide);
      }
      paint(0);requestAnimationFrame(glide);
    }
    build({level,animate,dragPreview,art,active,controls,c,base,rect,toy,label,hint,miss,win,button,choose,panel,board,demo});
  }
 }
 game('torre','TORRE','Monte do maior para o menor.','torre',({level,animate,base,rect,hint,miss,win,button,choose,demo,toy})=>{
   const sizes=level>1?Array.from({length:Math.min(6,level+2)},(_,i)=>i+1):choose([[1,3,4],[2,3,5],[1,2,5],[2,4,5]]),colors=shuffle(['#ea5e7a','#6356ba','#3289cc']);
   const count=sizes.length,h=Math.min(73,248/count);
   let n=demo?count:0;
   function draw(u=1){
    base();toy('carrinho',79,282,142);toy('trem',669,256,153);rect(150,305,460,35,16,'#b06954');rect(369,54,22,257,11,'#945238');
    for(let j=0;j<count;j++){
     const w=80+sizes[count-1-j]*55,y=315-(j+1)*h-(j===n-1?116*(1-u):0);
     if(j>=n){
       if(level<5)rect(380-w/2,y,w,h-4,16,'#fff8');
       if(j===n)for(let i=-2;i<=2;i++)rect(374+i*20,y+h/2-6,12,12,6,'#ffbb48');
       continue;
     }
     rect(380-w/2,y,w,h+1,16,colors[j%3]);rect(388-w/2,y+6,w-16,10,6,'#ffffff75')
    }
   }
   draw();hint('Arraste a peça maior até a torre.');
   for(const v of shuffle(sizes)){
     const b=button('Peça de tamanho '+v,'',el=>{
       if(v!==sizes[count-1-n])return miss(el,'Qual é a mais comprida que sobrou?');
       el.disabled=true;n++;SFX.pop();animate(draw);
       if(n===count)win('Do maior para o menor!',el);else hint(n===count-1?'Falta a pequenininha.':'Agora, a maior que sobrou.');
     },'<i class="peca21" style="width:'+(14+v*14)+'%;background:'+colors[(count-1-sizes.indexOf(v))%3]+'"></i>');
     b.className='stack21';
   }
 });
 game('balanca','BALANÇA','Deixe a mesma quantidade dos dois lados.','balanca',({level,animate,dragPreview,board,c,base,toy,label,rect,choose,button,hint,miss,win})=>{
   const [n,a]=level===1?choose([[2,0],[3,1],[3,2]]):[level+2,choose([1,2])],fruit=shuffle(['maca','pera','laranja'])[0];
   const groups=shuffle(Array.from({length:Math.max(3,level+1)},(_,i)=>i+1));
   const spacing=Math.min(198,731/groups.length),groupX=i=>380+(i-(groups.length-1)/2)*spacing;
   const find=(x,y)=>y>=272&&y<404?groups.findIndex((_,j)=>Math.abs(groupX(j)-x)<spacing/2):-1;
   const plate=(x,y)=>x>=442&&x<=756&&y<=211&&y>=0;
   function lot(x,y,q,w){
     const cols=Math.min(q,3),gap=Math.min(w/cols,38),h=q>3?15:0;
     for(let i=0;i<q;i++){
       const len=Math.min(3,q-3*Math.floor(i/3));
       toy(fruit,x+((i%3)-(len-1)*.5)*gap,y+(i>=3?-h:h),Math.min(gap,36));
     }
   }
   function draw(b=a,u=1,selected=-1,hand=null){
    base('#ffe2ac','#eca474');rect(266,234,228,25,12,'#824956');rect(345,145,70,98,17,'#92475b');
    const angle=(Math.sign(a-n)*(1-u)+Math.sign(b-n)*u)*.175+.026*Math.sin(u*2*Math.PI);
    const cos=Math.cos(angle),sin=Math.sin(angle);
    rect(313,14,134,65,21,b===n?'#a5f6cb':'#fff6dd');label(b===n?'=':n>b?'>':'<',380,64,55);
    c.save();c.translate(380,146);c.rotate(angle);
    rect(-251,-9,502,20,10,'#854c48');rect(-244,-8,488,4,2,'#efa589');
    c.restore();
    for(const k of [-1,1]){
      const x=380+k*220*cos,y=146+k*220*sin,q=k<0?n:b;
      rect(x-139,y-13,278,25,14,'#854c48');
      rect(x-139,y-17,278,20,10,k>0&&hand&&plate(hand.x,hand.y)?'#69dfa8':'#ffe598');
      for(let i=0;i<q;i++){
        const start=k===1&&i>=a&&selected>=0;
        const X=x+(i-(q-1)/2)*Math.min(66,250/q),w=Math.min(65,254/q);
        const Y=y-16-w*.49;
        const t=start?u:1,sx=hand?.x??groupX(selected),sy=hand?hand.y-25:321;
        toy(fruit,sx+(X-sx)*t,sy+(Y-sy)*t-57*Math.sin(t*Math.PI),31+(w-31)*t);
      }
      rect(x-36,y+17,72,52,19,'#fff7de');label(q,x,y+56,38);
    }
    toy('estrela',380,146,58);
    groups.forEach((q,i)=>{
      const x=groupX(i),width=spacing-10;
      rect(x-width/2,286,width,97,19,'#9c5940');rect(x-width/2,278,width,97,19,'#fff5d3');
      if(i===selected&&hand)return;
      lot(x,312,q,width-9);label(q,x,369,25);
    });
    if(hand)lot(hand.x,hand.y-25,groups[selected],136);
   }
   let dropped;
   dragPreview((x,y,ox,oy)=>{
     const i=find(ox,oy);
     if(i<0)draw();else draw(a,1,i,{x,y});
   });
   board((x,y,dx,dy)=>{
     const i=find(x-dx,y-dy);dropped=null;
     if(i<0)return -1;
     if(Math.hypot(dx,dy)<=35||!plate(x,y)){
       animate(u=>draw(a,1,i,{x:groupX(i)+(585-groupX(i))*.26*Math.sin(Math.PI*u),y:349-70*Math.sin(Math.PI*u)}),490);
       return -1;
     }
     dropped={x,y};
     return i;
   });
   draw();hint('Arraste o grupo que falta para o prato da direita.');
   groups.forEach((j,i)=>button(j===1?'1 fruta':j+' frutas','',b=>{
    const from=dropped;dropped=null;
    const amount=a+j,correct=amount===n;
    if(correct){
      animate(u=>draw(amount,u,i,from),560);
      win('Equilíbrio! Os dois lados têm '+n+'.',b);
    }else{
      // Volta ao peso inicial dentro do intervalo de tentativa, sem timer atrasado.
      animate(u=>{
        const phase=Math.min(1,u*2.8,(1-u)*6);
        if(!phase)draw();else draw(amount,phase,i,from);
      },1050);
      miss(b,amount>n?'Ficou pesado. Escolha um grupo menor.':'Faltou um pouco. Escolha um grupo maior.');
    }
   },'<div class="lote21">'+('<img alt="" src="'+url(fruit)+'">').repeat(j)+'</div><b>'+j+'</b>'));
 });
 game('trilha','ROBÔ','Puxe a alavanca azul ou deslize o dedo pelo caminho.','robo',({level,animate,c,art,active,controls,demo,base,toy,rect,hint,miss,win,button,choose,board})=>{
   // As pedras nunca separam o começo e o fim.
   const [start,end,rocks]=level===1?choose([[6,2,[4,8]],[8,0,[5,1]],[0,8,[3,4]],[2,6,[1,7]],[3,5,[4,8]],[7,1,[4,5]]]):
     [null,null,[8,6,[7,4]],[12,3,[4,5,9,10]],[12,0,[4,5,6,10]],[20,0,[5,6,7,8,16,17,18,19]]][level];
   const width=level<=2?3:level===5?5:4;
   const size=width*width,step=366/width;
   const left=267-(width-1)*step/2,top=195-(width-1)*step/2;
   let pos=start,leverX=0,leverY=0,moving=false;
   const visited=new Set([start]);
   function draw(u=1,from=pos){
    base('#b9bfff','#7fcbbd');
    for(let j=0;j<size;j++){
      const x=left+j%width*step,y=top+Math.floor(j/width)*step,r=step/2-3;
      rect(x-r,y-r+5,2*r,2*r,step*.18,'#6b947e');
      rect(x-r,y-r,2*r,2*r,step*.18,j===pos?'#fff1a0':visited.has(j)?'#b7eede':'#fff9e2');
      const obj=j===end&&pos!==end?'presente':rocks.includes(j)?'pedra':null;
      if(obj)toy(obj,x,y-3,step*.78);else{
        const dx=j%width-pos%width,dy=Math.floor(j/width)-Math.floor(pos/width);
        if(Math.abs(dx)+Math.abs(dy)===1&&pos!==end){
          c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
          c.lineWidth=7;c.lineCap=c.lineJoin='round';c.strokeStyle='#189c85';c.beginPath();
          c.moveTo(-5,-11);c.lineTo(7,0);c.lineTo(-5,11);c.stroke();c.restore();
        }else if(j!==pos){
          for(let k of [-1,1])rect(x+k*7-4,y+k*3-7,8,14,4,visited.has(j)?'#62c9a9':'#ecdabf');
        }
      }
    }
    const x=left+step*(from%width*(1-u)+pos%width*u);
    const y=top+step*(Math.floor(from/width)*(1-u)+Math.floor(pos/width)*u);
    rect(x-step*.28,y+step*.23,step*.56,step*.12,9,'#523d5633');
    toy('robo',x,y-3-29*Math.sin(Math.PI*u),step*.78);
    if(pos===end){
      for(let k=0;k<9;k++){
        const angle=k*2*Math.PI/9,r=step*(.32+.39*u);
        rect(x-5+r*Math.cos(angle),y-5+r*Math.sin(angle),10,10,5,k%2?'#fd6491':'#ffb139');
      }
      toy('presente',x+step*.18,y+step*.12,step*.45);
    }
    toy('tree1',31,161,113,194);toy('flor',42,297,66);
    const disc=(x,y,r,k)=>rect(x-r,y-r,2*r,2*r,r,k);
    disc(602,204,131,'#343e61');disc(602,193,130,'#6a6e98');disc(602,193,112,'#393757');
    for(let i=0;i<4;i++){
      c.save();c.translate(602,193);c.rotate(Math.PI*i/2);
      c.lineWidth=10;c.lineCap=c.lineJoin='round';c.strokeStyle='#fff8d9';c.beginPath();
      c.moveTo(78,-14);c.lineTo(92,0);c.lineTo(78,14);c.stroke();c.restore();
    }
    disc(602+leverX,201+leverY,53,'#1c3653');disc(602+leverX,193+leverY,52,'#21a8cf');
    disc(602+leverX,186+leverY,45,'#69e7f0');disc(587+leverX,167+leverY,12,'#d7ffff');
   }
   draw();hint('Mova a alavanca ou deslize pelo caminho.');
   if(!demo){
     const tap=art.onpointerdown,up=art.onpointerup,cancel=art.onpointercancel;
     let finger=null,dir=-1,repeat,anchor;
     const point=e=>{const r=art.getBoundingClientRect();return [(e.clientX-r.left)*760/r.width-602,(e.clientY-r.top)*390/r.height-193]};
     const pulse=()=>{if(finger===null||dir<0||!active()||document.hidden)return;
       controls[dir].onclick();repeat=setTimeout(pulse,425)};
     const steer=e=>{
       if(e.pointerId!==finger)return;
       const [px,py]=point(e),x=px-anchor[0],y=py-anchor[1],r=Math.hypot(x,y),s=54/Math.max(54,r);
       leverX=x*s;leverY=y*s;
       const next=r<21?-1:Math.abs(x)>Math.abs(y)?x<0?0:3:y<0?1:2;
       if(next===dir)return;
       dir=next;clearTimeout(repeat);if(dir>=0)pulse();else draw();
     };
     art.onpointerdown=e=>{
       if(!active()||finger!==null||e.isPrimary===false)return;
       if(Math.hypot(...point(e))>147)return tap(e);
       e.preventDefault();finger=e.pointerId;anchor=point(e);art.setPointerCapture?.(finger);
     };
     art.onpointermove=steer;
     const release=(e,fn)=>{
       if(finger!==e.pointerId)return fn(e);
       clearTimeout(repeat);finger=null;dir=-1;leverX=leverY=0;if(!moving)draw();
     };
     art.onpointerup=e=>release(e,up);
     art.onlostpointercapture=art.onpointercancel=e=>release(e,cancel);
   }
   board((x,y,dx,dy)=>{
     if(Math.hypot(dx,dy)>48)return Math.abs(dx)>Math.abs(dy)?dx<0?0:3:dy<0?1:2;
     return -1;
   });
   for(const [d,arrow,text] of [[-1,'←','Esquerda'],[-width,'↑','Cima'],[width,'↓','Baixo'],[1,'→','Direita']]){
     button(text,'',el=>{
       const q=pos+d;
       if(q<0||q>=size||Math.abs(q%width-pos%width)>1)return miss(el,'Esse é o fim da trilha. Tente outra seta.');
       if(rocks.includes(q))return miss(el,'Tem uma pedra. Vamos dar a volta.');
       const from=pos;pos=q;visited.add(q);SFX.pop();moving=true;
       animate(u=>{moving=u<1;draw(u,from)},330);
       if(pos===end)win('Chegou ao presente!',el);else hint('Guie o robô até o presente.');
     },'<b class="seta21">'+arrow+'</b>');
   }
 });
 game('ponte','PONTE','Complete o caminho sem deixar buracos.','ponte',({level,animate,dragPreview,base,toy,rect,label,hint,miss,win,button,board})=>{
   const n=level+1,span=Math.max(5,n),unit=435/span;let falta=n;
   function draw(u=1,added=0,preview=0){
    base('#ace2f9','#8bd492');rect(162,0,436,390,0,'#40bed7');
    for(let j=0;j<18;j++)rect(175+j*141%346,12+j*131%359,62,5,3,'#c7f9ff');
    for(let side of [27,682]){toy('flor',side,61,67);toy('pedra',side,335,75)}
    for(let k of [119,288])rect(132,k,496,9,5,'#996345');
    for(let x of [138,603])for(let y of [100,262]){rect(x-14,y,29,60,8,'#824937');rect(x-14,y,29,17,7,'#ffc681')}
    toy('peixe',212+(n-falta-added+added*u)*288/n,60-12*Math.sin(Math.PI*u),87);
    for(let i=0;i<span;i++){
      const x=165+unit*i;
      const index=i-(span-falta),placed=index<0,selected=index>=0&&index<preview;
      const dy=placed&&index>=-added?-96*Math.max(0,1-u*2+(index+added)*.12):0;
      rect(x,145+dy,unit-5,129,10,placed?'#b76643':'#2a8daf');
      rect(x,138+dy,unit-5,121,10,placed?'#ffbc72':selected?'#ffe68c':'#92dcef');
      if(placed){
        for(let y of [152,235])rect(x+unit/2-8,y+dy,11,11,5,'#74474e');
        for(let j=0;j<3;j++)rect(x+11+j*(unit-26)/3,177+j*8+dy,5,39-j*2,3,'#ef9959');
      }else label(index+1,x+(unit-5)/2,211,36);
    }
    const across=falta?0:Math.max(0,(u-.36)/.64);
    toy('convidado_coelho',80+546*across,182-44*Math.abs(Math.sin(3*Math.PI*across)),139);toy('cenoura',704,200,66);
   }
   draw();hint('Arraste as tábuas para os espaços azuis.');
   function planks(x,y,ox,oy){
     const hole=(x,y)=>x>=165+unit*(span-falta)&&x<600&&y>115&&y<292;
     if(!hole(ox,oy)||Math.abs(x-ox)<33)return 0;
     if(y<100||y>311)return 0;
     return Math.min(3,falta,1+Math.floor(Math.abs(x-ox)/unit+.37));
   }
   dragPreview((x,y,ox,oy)=>draw(1,0,planks(x,y,ox,oy)));
   board((x,y,dx,dy)=>{
     if(dx===null)return x>=147+unit*(span-falta)&&x<629&&y>97&&y<321?1:-1;
     return planks(x,y,x-dx,y-dy)-1;
   });
   for(let i of [1,2,3])button(i===1?'1 tábua':i+' tábuas','',el=>{
     if(i>falta)return miss(el,'É comprida demais. Conte os espaços azuis.');
     falta-=i;animate(u=>draw(u,i),falta?380:960);SFX.pop();
     if(!falta)win('O coelho atravessou!',el);else hint('Falta completar '+falta+(falta===1?' espaço.':' espaços.'));
   },'<div class="ponte21">'+'<i></i>'.repeat(i)+'</div>');
 });

 game('sombras','SOMBRAS','Observe o contorno e descubra o brinquedo.','aviao',({level,animate,base,toy,rect,hint,miss,win,button,choose})=>{
   const answer=choose(figuras),options=shuffle([answer,...shuffle(figuras.filter(v=>v!==answer)).slice(0,Math.min(5,level+1))]);
   function draw(done,u=1){
     base('#695397','#b36195');rect(171,24,418,340,50,'#fff6df');
     for(let j=0;j<12;j++){const x=j<6?0:603;rect(x+j%6*21,0,33,370,16,j%2?'#d3597e':'#b74770');rect(x+j%6*21,185,33,25,9,'#f9b64b')}
     const w=311*(1+.14*Math.sin(u*Math.PI));toy(answer,380,191,w,w,!done,(level===5?-.84:.14)+Math.round((1-u)*6)*.3);
   }
   draw(false);hint('Qual peça tem esta sombra?');
   for(const fig of options)button(nome(fig),fig,b=>{
    if(fig!==answer)return miss(b,'Olhe o contorno por fora.');
    animate(u=>draw(true,u));win('Você encontrou! '+nome(answer)+'!',b);
   });
 });
 game('visita','ESCONDEU','Veja em qual casinha o bichinho entrou.','casinha',({level,animate,c,base,toy,rect,label,hint,miss,win,button,choose,panel,board})=>{
   const count=level+2,ans=choose(Array.from({length:count},(_,i)=>i)),animal=shuffle(figuras.slice(4,7))[0],homes=shuffle(['boutique','gelato','estufa','doceria','casinha','moveis','floricultura']).slice(0,count);
   const checked=new Set();
   function draw(show,u=1){
    base();rect(0,301,760,61,20,'#f6d08b');
    for(let j=0;j<count;j++){
     const x=760*(j+.5)/count;
     Objetos.fit(c,VilaPoly.frame(homes[j]),x,150,706/count,220);
     const revealing=show&&j===ans;
     if(!revealing||u<.3){
       rect(x-29,253,58,59,21,checked.has(j)?'#d9c3a5':'#fff9d2');
       label(j+1,x,298);
       if(checked.has(j))rect(x-18,305,36,5,2,'#b07059');
     }
     if(revealing&&u>0){
       toy(animal,x,178+90*u-50*Math.sin(u*Math.PI),Math.min(133,690/count)*(.35+.65*u));
       rect(x-22,323,44,42,15,'#ffe78c');label(j+1,x,355,32);
     }
    }
   }

   draw(true);hint('Onde está o '+nome(animal)+'? Guarde bem.');
   button('Esconder','',()=>{
    animate(u=>draw(u<1,1-u),530);panel.innerHTML='';hint('Em qual casa ele entrou?');board(x=>1+Math.min(count-1,Math.max(0,Math.floor(x*count/760))));
    for(let j=0;j<count;j++)button('Casa '+(j+1),'',b=>{
     if(j!==ans){
       checked.add(j);b.disabled=true;draw(false);
       return miss(b,'Essa casa está vazia. Tente outro telhado.');
     }
     animate(u=>draw(true,u));win('Achou o '+nome(animal)+'!',b);
    },'<b>'+(j+1)+'</b>');
   },'<b>ESCONDER</b>');
 });
 game('metade','PIQUENIQUE','Reparta o lanche igualmente entre os amigos.','biscoito',({level,animate,dragPreview,base,toy,label,hint,miss,win,button,rect,board})=>{
   const total=2*level,snack=shuffle(['biscoito','maca','morango'])[0];
   const friends=shuffle(['convidado_coelho','convidado_pato','convidado_gato','convidado_unicornio']).slice(0,2),count=[0,0];
   const plate=(x,y)=>y>=132&&y<=348&&x>=30&&x<=730?(x<308?0:x>452?1:-1):-1;
   function tray(x,y){
     if(!(x>=307&&x<=453&&y>=5&&y<=365))return false;
     for(let j=0;j<left();j++){
       const [a,b]=source(j);
       if(Math.hypot(a-x,b-y)<74)return true;
     }
     return false;
   }
   const left=()=>total-count[0]-count[1];
   const source=j=>[380+(total>6?j%2*52-26:0),56+57*(total>6?Math.floor(j/2):j)];
   let dropped;
   function draw(u=1,who=-1,hand=null,from=source(left())){
    base('#ffe9b5','#ea928c');
    for(let i=0;i<13;i++)rect(i*61,190,30,200,0,'#fff4');
    for(let j=0;j<4;j++)rect(0,190+55*j,760,25,0,'#ffffff55');
    for(let k of [0,1]){
      const x=k?581:179,lift=who===k?Math.sin(u*Math.PI):0;
      toy(friends[k],x,102-14*lift,165);
      if(hand&&plate(...hand)===k)rect(x-119,187,238,119,52,'#ffda62');
      toy('prato',x,257,246,183);
      for(let j=0;j<count[k];j++){
        const q=k===who&&j===count[k]-1?u:1,dx=x+(j-(count[k]-1)/2)*Math.min(59,215/count[k]);
        toy(snack,from[0]+(dx-from[0])*q,from[1]+(245-from[1])*q-54*Math.sin(Math.PI*q),Math.min(58,215/count[k]));
      }
      rect(x-37,306,74,67,22,count[k]===level?'#91efd5':count[k]<count[1-k]?'#ffe472':'#fff8e2');
      label(count[k],x,356);
    }
    rect(310,15,140,361,39,'#b9684d');rect(310,10,140,357,39,'#ffe3ac');
    rect(319,21,122,335,32,'#fff3cf');
    for(let j=0;j<left()-(hand?1:0);j++)toy(snack,...source(j),55);
    if(!left())label('=',380,213,80);
    if(hand)toy(snack,hand[0],hand[1]-27,79);
   }
   dragPreview((x,y,ox,oy)=>draw(1,-1,x!=null&&tray(ox,oy)?[x,y]:null));
   board((x,y,dx,dy)=>{
     if(!tray(x-dx,y-dy))return -1;
     dropped=plate(x,y)!==-1&&Math.abs(dx)>43?[x,y-27]:null;
     if(!dropped){
       const [a,b]=source(left()-1);
       animate(u=>draw(1,-1,[a+(count[0]>count[1]?56:-56)*Math.sin(Math.PI*u),b+27]),520);
       return -1;
     }
     return plate(x,y);
   });
   draw();hint('Arraste o lanche do meio até o prato de cada amigo.');
   friends.forEach((id,k)=>button('Dar para o '+nome(id),id,b=>{
    const from=dropped||source(left()-1);dropped=null;
    if(count[k]>count[1-k])return miss(b,'Agora é a vez do outro amigo.');
    count[k]++;animate(u=>draw(u,k,null,from));SFX.pop();
    if(!left())win('Cada amigo ganhou '+count[0]+'!',b);
   }));
 });
 game('ritmo','JARDIM','Colha os itens iguais ao modelo e leve à cesta.','flor',({level,animate,dragPreview,board,base,toy,label,rect,choose,hint,miss,win,button,panel,demo})=>{
   const garden=['flor','girassol','cogumelo','morango','folhinha'];
   const names=['flor','girassol','cogumelo','morango','folha'];
   const target=choose(garden.slice(0,Math.min(5,level+2))),qty=level+1;
   const others=shuffle(garden.filter(k=>k!==target)).slice(0,Math.min(4,9-qty));
   const sample=[...Array(qty).fill(target),...others];
   const list=demo?sample:shuffle(sample),taken=new Set();
   const rows=Math.ceil(list.length/3),step=324/rows;
   const at=i=>[231+115*(i%3),26+step*(.5+Math.floor(i/3))];
   const find=(x,y)=>list.findIndex((_,i)=>{
     const [a,b]=at(i);return !taken.has(i)&&Math.abs(x-a)<=57&&Math.abs(y-b)<=step/2;
   });
   const basket=(x,y)=>x>519&&y>112&&y<346;
   let dropped;
   function draw(u=1,last=-1,hand=null,from=null){
     base('#90dcf5','#80c56b');
     // Pedido à esquerda, canteiro no meio, cesta à direita.
     rect(71,230,24,111,12,'#925338');
     rect(8,72,151,190,31,'#a4623e');rect(14,78,139,174,29,'#fffae8');
     toy(target,84,168,128);
     rect(169,22,354,340,38,'#a76348');rect(169,14,354,339,38,'#d89056');
     for(let j=0;j<list.length;j++){
       const [x,y]=at(j);
       rect(x-52,y-step*.45+3,104,step*.9,26,'#875545');
       rect(x-52,y-step*.45,104,step*.9,26,'#aa714e');
       for(let i=0;i<5;i++)rect(x-36+(i*29)%67,y-32+i*17,10,5,2,'#75453666');
       if(taken.has(j)||hand?.i===j){
         rect(x-20,y-1,40,13,6,'#6f453b');rect(x-5,y-10,10,20,4,'#5eaf63');
         rect(x-17,y-17,18,11,5,'#93df78');rect(x+1,y-20,17,12,6,'#7ed567');
       }else toy(list[j],x,y-2,97);
     }
     const swing=17*Math.sin(Math.PI*u),n=taken.size;
     if(hand&&basket(hand.x,hand.y))rect(530,109,219,203,70,'#ffe487');
     toy('cesta',638,209+swing*.45,211);
     for(let j=0;j<n;j++){
       const progress=j===n-1&&last>=0?u:1,x=590+47*(j%3),y=194-42*Math.floor(j/3);
       const [a,b]=progress<1?from||at(last):[x,y];
       toy(target,a+(x-a)*progress,b+(y-b)*progress-61*Math.sin(Math.PI*progress),89-25*progress);
     }
     rect(560,307,151,59,23,n===qty?'#9beac7':'#fff8dd');label(n+' / '+qty,635,348,38);
     if(hand)toy(list[hand.i],hand.x,hand.y-24,103);
   }
   // Se voltar para o canteiro, a peça mostra o começo do caminho e permanece lá.
   dragPreview((x,y,ox,oy)=>{
     const i=find(ox,oy);
     draw(1,-1,i>=0?{i,x,y}:null);
   });
   board((x,y,dx,dy)=>{
     const i=find(x-dx,y-dy);dropped=null;
     if(i<0)return -1;
     if(Math.hypot(dx,dy)<=41||!basket(x,y)){
       const [a,b]=at(i);
       animate(u=>draw(1,-1,{i,x:a+54*Math.sin(Math.PI*u),y:b+24-15*Math.sin(Math.PI*u)}),510);
       return -1;
     }
     dropped=[x,y-24];
     return i;
   });
   draw();hint('Arraste para a cesta o que combina com a placa.');
   if(!demo)panel.classList.add('flores21');
   list.forEach((id,j)=>{
     button(names[garden.indexOf(id)],id,b=>{
       const from=dropped;dropped=null;
       if(id!==target)return miss(b,'Compare com o desenho da placa.');
       taken.add(j);b.disabled=true;animate(u=>draw(u,j,null,from));SFX.pop();
       if(taken.size===qty)win('Que colheita linda!',b);
     });
   });
 });
 return {cover,surprise,demos};
}
