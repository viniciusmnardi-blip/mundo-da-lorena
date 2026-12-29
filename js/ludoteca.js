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
    if(['trilha','ritmo','balanca','metade','vitral'].includes(id))area.querySelector('.mini21').classList?.add('robot35');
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
    let touch=null,origin,landing,picked=null;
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
      if(!active()||origin||picked||e.isPrimary===false||e.button>0)return;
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
        if(!active()||b.disabled||drag||boardOnly||origin||picked||e.isPrimary===false||e.button>0)return;
        picked=b;
        drag={id:e.pointerId,x:e.clientX,y:e.clientY};b.setPointerCapture?.(e.pointerId);
      };
      b.onpointermove=e=>{
        if(drag?.id!==e.pointerId||!active())return;
        const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
        if(dx*dx+dy*dy>144){
          if(carry){
            const target=place(...coords(e));
            if(landing!==target){
              // Só redesenha quando a peça entra ou sai da área de encaixe.
              if(target||landing){motion++;b.preview?.(target)}
              landing=target;b.style.filter=target?'drop-shadow(0 0 7px #0ead86)':'';
            }
          }
          drag.moved=true;
          b.style.transform='translate('+dx+'px,'+(dy-(carry?14:0))+'px) scale('+(carry?.88:1.04)+')';
          b.style.zIndex=3;
          if(carry){b.style.background='transparent';b.style.borderColor='transparent';b.style.boxShadow='none'}
        }
      };
      const reset=(snapBack=false)=>{
        if(snapBack&&drag?.moved)b.animate?.([{transform:b.style.transform,opacity:.55},{transform:'none',opacity:1}],{duration:240,easing:'ease-out'});
        if(landing&&active())b.preview?.(false);
        drag=null;landing=null;picked=null;
        for(const key of ['transform','zIndex','filter','background','borderColor','boxShadow'])b.style[key]='';
      };
      b.onlostpointercapture=b.onpointercancel=e=>{if(drag?.id===e.pointerId)reset()};
      b.onpointerup=e=>{
        if(drag?.id!==e.pointerId)return;
        const moved=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>14;
        if(!moved||!active()||b.disabled){reset();return}
        const [x,y]=coords(e),valid=carry?place(x,y):b.accept?b.accept(x,y):x>=-18&&x<=778&&y>=-18&&y<=408;
        reset(!valid);
        b.block=true;setTimeout(()=>b.block=false,320);
        if(valid)b.play();
      };b.setAttribute('aria-label',text);
      b.innerHTML=(key?'<img src="'+url(key)+'" alt="" draggable="false">':'')+extra;
      b.onclick=()=>{
        if(b.block||boardOnly||!active()||b.disabled||origin||picked)return;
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
        if(last===undefined||now-last>=Ritmo47.intervalo(true)||u===1){paint(u*(2-u));last=now}
        if(u<1)requestAnimationFrame(glide);
      }
      paint(0);requestAnimationFrame(glide);
    }
    // A mãozinha usa as mesmas peças e as mesmas medidas da brincadeira.
    const meio=b=>{const r=b.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]};
    const cena=(x,y)=>{const r=art.getBoundingClientRect();return [r.left+x*r.width/760,r.top+y*r.height/390]};
    const ensinar=fn=>{if(!demo&&g)g.gesto=()=>{const p=fn({meio,cena});return p&&{cliente:true,p}}};
    build({ensinar,level,animate,dragPreview,art,active,controls,c,base,rect,toy,label,hint,miss,win,button,choose,panel,board,demo});
  }
 }
 game('torre','TORRE','Monte do maior para o menor.','torre',({ensinar,level,animate,c,base,rect,hint,miss,win,button,choose,demo,toy})=>{
   const sizes=level>1?Array.from({length:Math.min(6,level+2)},(_,i)=>i+1):choose([[1,3,4],[2,3,5],[1,2,5],[2,4,5]]),colors=shuffle(['#ea5e7a','#6356ba','#3289cc']);
   const count=sizes.length,h=Math.min(73,248/count);
   let n=demo?count:0;
   function draw(u=1,held=0){
    base();
    for(const [x,y,w] of [[79,326,71],[669,313,75],[380,341,237]]){
      c.beginPath();c.ellipse(x,y,w,16,0,0,Math.PI*2);c.fillStyle='#40735556';c.fill();
    }
    toy('carrinho',79,273,142);toy('trem',669,256,153);
    rect(150,306,460,39,16,'#994b42');rect(150,301,460,32,16,'#d28359');
    rect(162,306,436,8,4,'#ffd999');rect(367,53,26,257,12,'#945238');rect(372,57,7,251,4,'#e7985d');
    for(let j=0;j<count;j++){
     const w=80+sizes[count-1-j]*55,baseY=315-(j+1)*h;
     const y=baseY-(j===n-1?Math.min(108,baseY-8)*(1-u):0),x=380-w/2;
     if(j>=n){
       if(level<5||j===n)rect(x,y,w,h-4,16,j===n?'#fffde9cd':'#fff7');
       if(j===n){
         if(held){
           const width=80+held*55;
           rect(380-width/2,y+2,width,h-8,14,'#2cbabeb3');
         }
         for(let i=-2;i<=2;i++)rect(374+i*20,y+h/2-8,12,12,6,held?'#fff9c2':'#fbad2e');
       }
       continue;
     }
     rect(x,y,w,h+1,16,colors[j%3]);rect(x,y,w,h+1,16,'#4324514d');
     rect(x,y,w,h-7,15,colors[j%3]);rect(x+9,y+5,w-18,10,6,'#ffffff75');
     rect(x+17,y+17,16,h-29,8,'#ffffff30');
    }
    if(n===count&&u>.6)guideStar(c,380,39,26*(u-.6)/.4);
   }
   draw();hint('Arraste a peça maior até a torre.');
   const pecas=new Map();
   ensinar(({meio,cena})=>n<count&&[meio(pecas.get(sizes[count-1-n])),cena(380,220)]);
   for(const v of shuffle(sizes)){
     const b=button('Peça de tamanho '+v,'',el=>{
       if(v!==sizes[count-1-n])return miss(el,'Qual é a mais comprida que sobrou?');
       el.disabled=true;n++;SFX.pop();animate(draw);
       if(n===count)win('Do maior para o menor!',el);else hint(n===count-1?'Falta a pequenininha.':'Agora, a maior que sobrou.');
     },'<i class="peca21" style="width:'+(14+v*14)+'%;background:'+colors[(count-1-sizes.indexOf(v))%3]+'"></i>');
     pecas.set(v,b);b.className='stack21';b.preview=over=>draw(1,over?v:0);
   }
 });
 game('balanca','BALANÇA','Deixe a mesma quantidade dos dois lados.','balanca',({ensinar,level,animate,dragPreview,board,c,base,toy,label,rect,choose,button,hint,miss,win})=>{
   const [n,a]=choose([[[2,0],[3,1],[2,1],[4,2],[3,2]],[[4,1],[5,2],[3,1],[4,2]],[[5,1],[6,3],[6,2],[5,2]],[[6,1],[7,3],[7,4],[6,2]],[[7,1],[8,3],[8,5],[9,4],[7,2]]][level-1]),fruit=shuffle(['maca','pera','laranja'])[0];
   // A partir do nível 3 não existe um grupo exato: é preciso somar dois ou mais.
   const somar=level>=3&&n-a>=2;let cur=a;
   const groups=shuffle(Array.from({length:Math.max(3,level+1)},(_,i)=>i+1).filter(k=>!somar||k!==n-a).slice(0,5));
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
   function draw(b=cur,u=1,selected=-1,hand=null,de=cur){
    base('#ffe2ac','#eca474');rect(266,234,228,25,12,'#824956');rect(345,145,70,98,17,'#92475b');
    const angle=(Math.sign(de-n)*(1-u)+Math.sign(b-n)*u)*.175+.026*Math.sin(u*2*Math.PI);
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
        const start=k===1&&i>=de&&selected>=0;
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
    if(hand&&b===de)lot(hand.x,hand.y-25,groups[selected],136);
   }
   let dropped;
   dragPreview((x,y,ox,oy)=>{
     const i=find(ox,oy);
     if(i<0)draw();else draw(cur,1,i,{x,y});
   });
   board((x,y,dx,dy)=>{
     const i=find(x-dx,y-dy);dropped=null;
     if(i<0)return -1;
     if(Math.hypot(dx,dy)<=35||!plate(x,y)){
       animate(u=>draw(cur,1,i,{x:groupX(i)+(585-groupX(i))*.26*Math.sin(Math.PI*u),y:349-70*Math.sin(Math.PI*u)}),490);
       return -1;
     }
     dropped={x,y};
     return i;
   });
   draw();hint(somar?'Junte dois ou mais grupos até ficar igual.':'Arraste o grupo que falta para o prato da direita.');
   ensinar(({cena})=>{
     const falta=n-cur,q=groups.includes(falta)?falta:Math.max(...groups.filter(k=>k<falta));
     return falta>0&&[cena(groupX(groups.indexOf(q)),320),cena(600,150)];
   });
   groups.forEach((j,i)=>button(j===1?'1 fruta':j+' frutas','',b=>{
    const from=dropped;dropped=null;
    const de=cur,amount=de+j,correct=amount===n;
    if(correct){
      cur=amount;animate(u=>draw(amount,u,i,from,de),560);
      win('Equilíbrio! Os dois lados têm '+n+'.',b);
    }else if(somar&&amount<n){
      cur=amount;animate(u=>draw(amount,u,i,from,de),560);
      hint(n-amount===1?'Falta 1! Escolha mais um grupo.':'Faltam '+(n-amount)+'! Escolha mais um grupo.');
    }else{
      // Volta ao peso inicial dentro do intervalo de tentativa, sem timer atrasado.
      animate(u=>{
        const phase=Math.min(1,u*2.8,(1-u)*6);
        if(!phase)draw();else draw(amount,phase,i,from,de);
      },1050);
      miss(b,amount>n?'Ficou pesado. Escolha um grupo menor.':'Faltou um pouco. Escolha um grupo maior.');
    }
   },'<div class="lote21">'+('<img alt="" src="'+url(fruit)+'">').repeat(j)+'</div><b>'+j+'</b>'));
 });
 game('trilha','ROBÔ','Puxe a alavanca azul ou deslize o dedo pelo caminho.','robo',({ensinar,level,animate,c,art,active,controls,demo,base,toy,rect,hint,miss,win,button,choose,board})=>{
   // As pedras nunca separam o começo e o fim.
   const [start,end,rocks]=level===1?choose([[6,2,[4,8]],[8,0,[5,1]],[0,8,[3,4]],[2,6,[1,7]],[3,5,[4,8]],[7,1,[4,5]]]):
     [null,null,[8,6,[7,4]],[12,3,[4,5,9,10]],[12,0,[4,5,6,10]],[20,0,[5,6,7,8,16,17,18,19]]][level];
   const width=level<=2?3:level===5?5:4;
   const size=width*width,step=366/width;
   const left=267-(width-1)*step/2,top=195-(width-1)*step/2;
   let pos=start,leverX=0,leverY=0,moving=false,bump=null;
   const visited=new Set([start]);
   function draw(u=1,from=pos){
    base('#b9bfff','#7fcbbd');
    for(let j=0;j<size;j++){
      const x=left+j%width*step,y=top+Math.floor(j/width)*step,r=step/2-3;
      rect(x-r,y-r+5,2*r,2*r,step*.18,'#6b947e');
      rect(x-r,y-r,2*r,2*r,step*.18,j===pos?'#fff1a0':visited.has(j)?'#b7eede':'#fff9e2');
      const obj=j===end&&pos!==end?'presente':rocks.includes(j)?'pedra':null;
      if(obj){
        const shake=bump?.rock===j?Math.sin(bump.t*Math.PI):0;
        toy(obj,x,y-3-8*shake,step*(.78+.07*shake));
      }else{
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
    const x=left+step*(from%width*(1-u)+pos%width*u)+(bump?.dx||0);
    const y=top+step*(Math.floor(from/width)*(1-u)+Math.floor(pos/width)*u)+(bump?.dy||0);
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
   // Busca em largura. A mão mostra só o próximo passo do caminho mais curto.
   ensinar(({cena})=>{
     if(moving||pos===end)return null;
     const de=new Map([[end,end]]),fila=[end];
     for(const q of fila)for(const d of [-1,-width,width,1]){
       const k=q+d;
       if(k<0||k>=size||Math.abs(k%width-q%width)>1||rocks.includes(k)||de.has(k))continue;
       de.set(k,q);fila.push(k);
     }
     const vai=de.get(pos),ponto=j=>cena(left+j%width*step,top+Math.floor(j/width)*step);
     return [ponto(pos),ponto(vai)];
   });
   if(!demo){
     let finger=null,dir=-1,repeat,anchor,lever=false,advanced=false;
     const point=e=>{const r=art.getBoundingClientRect();return [(e.clientX-r.left)*760/r.width-602,(e.clientY-r.top)*390/r.height-193]};
     const direction=(x,y)=>Math.abs(x)>Math.abs(y)?x<0?0:3:y<0?1:2;
     const pulse=()=>{
       if(finger===null||dir<0||!active()||document.hidden)return;
       const old=pos;
       controls[dir].play();
       if(old!==pos&&active())repeat=setTimeout(pulse,425);
     };
     // No caminho, o dedo pode virar a esquina sem ser levantado.
     // Na alavanca, basta manter a direção para continuar andando.
     const steer=e=>{
       if(e.pointerId!==finger||!active())return;
       const [px,py]=point(e),x=px-anchor[0],y=py-anchor[1],r=Math.hypot(x,y);
       if(!lever){
         for(let j=0;j<width&&active()&&pos!==end;j++){
           const dx=px-anchor[0],dy=py-anchor[1],distance=Math.max(Math.abs(dx),Math.abs(dy));
           if(distance<step*.62)break;
           const old=pos,axis=Number(Math.abs(dy)>=Math.abs(dx));
           controls[direction(dx,dy)].play();
           advanced=true;
           if(old===pos){anchor=[px,py];break}
           anchor[axis]+=Math.sign(axis?dy:dx)*step;
         }
         return;
       }
       const s=54/Math.max(54,r);
       leverX=x*s;leverY=y*s;
       const next=r<(dir<0?24:16)?-1:direction(x,y);
       if(next===dir){if(!moving)draw();return}
       dir=next;clearTimeout(repeat);if(dir>=0)pulse();else draw();
     };
     art.onpointerdown=e=>{
       if(!active()||finger!==null||e.isPrimary===false||e.button>0)return;
       e.preventDefault?.();finger=e.pointerId;anchor=point(e);art.setPointerCapture?.(finger);
       advanced=false;lever=Math.hypot(...anchor)<=147;
     };
     art.onpointermove=steer;
     const release=(e,accept)=>{
       if(finger!==e.pointerId)return;
       if(accept&&!lever&&active()){
         steer(e);
         const [px,py]=point(e),dx=px-anchor[0],dy=py-anchor[1];
         if(!advanced&&Math.hypot(dx,dy)>48)controls[direction(dx,dy)].play();
       }
       clearTimeout(repeat);finger=null;dir=-1;leverX=leverY=0;if(!moving)draw();
     };
     art.onpointerup=e=>release(e,true);
     art.onlostpointercapture=art.onpointercancel=e=>release(e,false);
   }
   for(const [d,arrow,text] of [[-1,'←','Esquerda'],[-width,'↑','Cima'],[width,'↓','Baixo'],[1,'→','Direita']]){
     button(text,'',el=>{
       const q=pos+d;
       const outside=q<0||q>=size||Math.abs(q%width-pos%width)>1;
       if(outside||rocks.includes(q)){
         const horizontal=Math.abs(d)===1;
         animate(u=>{
           const delta=Math.sin(2*Math.PI*u)*step*.14*Math.sign(d)*(1-u);
           bump=u===1?null:{t:u,rock:outside?null:q,dx:horizontal?delta:0,dy:horizontal?0:delta};
           draw();
         },470);
         return miss(el,outside?'Esse é o fim da trilha. Tente outra seta.':'Tem uma pedra. Vamos dar a volta.');
       }
       const from=pos;pos=q;bump=null;visited.add(q);SFX.pop();moving=true;
       animate(u=>{moving=u<1;draw(u,from)},330);
       if(pos===end)win('Chegou ao presente!',el);else hint('Guie o robô até o presente.');
     },'<b class="seta21">'+arrow+'</b>');
   }
 });
 game('ponte','PONTE','Complete o caminho sem deixar buracos.','ponte',({ensinar,choose,level,animate,dragPreview,base,toy,rect,label,hint,miss,win,button,board})=>{
   const n=level+1+choose([0,1,level>1?2:1,0]),span=Math.max(5,n),unit=435/span;let falta=n;
   function draw(u=1,added=0,preview=0){
    base('#ace2f9','#8bd492');rect(162,0,436,390,0,'#40bed7');
    for(let j=0;j<18;j++)rect(175+j*141%346,12+j*131%359,62,5,3,'#c7f9ff');
    for(let side of [54,690]){toy('flor',side,61,67);toy('pedra',side,335,75)}
    for(let k of [119,288])rect(132,k,496,9,5,'#996345');
    for(let x of [138,603])for(let y of [100,262]){rect(x-14,y,29,60,8,'#824937');rect(x-14,y,29,17,7,'#ffc681')}
    toy('peixe',212+(n-falta-added+added*u)*288/n,60-12*Math.sin(Math.PI*u),87);
    for(let i=0;i<span;i++){
      const x=165+unit*i;
      const index=i-(span-falta),placed=index<0,selected=index>=0&&index<preview;
      const dy=placed&&index>=-added?-96*Math.max(0,1-u*2+(index+added)*.12):0;
      rect(x,145+dy,unit-5,129,10,placed?'#b76643':'#2a8daf');
      rect(x,138+dy,unit-5,121,10,placed?'#ffbc72':selected?(preview>falta?'#ff9a92':'#ffe68c'):'#92dcef');
      if(placed){
        for(let y of [152,235])rect(x+unit/2-8,y+dy,11,11,5,'#74474e');
        for(let j=0;j<3;j++)rect(x+11+j*(unit-26)/3,177+j*8+dy,5,39-j*2,3,'#ef9959');
      }else label(index+1,x+(unit-5)/2,211,36);
    }
    const across=falta?0:Math.max(0,(u-.36)/.64);
    toy('convidado_coelho',80+546*across,182-44*Math.abs(Math.sin(3*Math.PI*across)),139);toy('cenoura',704,200,66);
   }
   draw();hint('Arraste as tábuas para os espaços azuis.');
   const pranchas=[];
   ensinar(({meio,cena})=>falta&&[meio(pranchas[Math.min(3,falta)-1]),cena(165+unit*(span-falta+Math.min(3,falta)/2),205)]);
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
   for(let i of [1,2,3]){
     const plank=button(i===1?'1 tábua':i+' tábuas','',el=>{
       if(i>falta)return miss(el,'É comprida demais. Conte os espaços azuis.');
       falta-=i;animate(u=>draw(u,i),falta?380:960);SFX.pop();
       if(!falta)win('O coelho atravessou!',el);else hint('Falta completar '+falta+(falta===1?' espaço.':' espaços.'));
     },'<div class="ponte21">'+'<i></i>'.repeat(i)+'</div>');
     pranchas.push(plank);plank.preview=over=>draw(1,0,over?i:0);
   }
 });

 // As estrelas têm a mesma posição no teatro e no cartão do esconde-esconde.
 function guideStar(c,x,y,r){
   c.save();c.translate(x,y);c.lineJoin='round';c.beginPath();
   for(let i=0;i<10;i++){
     const a=i*Math.PI/5-Math.PI/2,d=i%2?r*.51:r;
     c.lineTo(d*Math.cos(a),d*Math.sin(a));
   }
   c.closePath();c.lineWidth=8;c.strokeStyle='#fff6d4';c.stroke();
   c.lineWidth=3;c.strokeStyle='#d57c22';c.stroke();c.fillStyle='#ffc638';c.fill();
   c.restore();
 }
 game('sombras','SOMBRAS','Observe o contorno e descubra o brinquedo.','aviao',({ensinar,level,c,animate,toy,rect,hint,miss,win,button,choose,demo})=>{
   const answer=choose(figuras),total=[1,2,2,3,3][level-1];
   const choices=[answer,...shuffle(figuras.filter(v=>v!==answer)).slice(0,Math.min(5,level+1))];
   // Embaralhamentos independentes para a ordem da estrela, o palco e a bandeja.
   const actors=choices.slice(0,total),stage=demo?actors.slice():shuffle(actors.slice()),options=shuffle(choices.slice());
   const width=total===1?424:total===2?271:200,space=width+9;
   const size=total===1?256:total===2?200:168;
   const line=total===1?'Qual peça tem esta sombra?':'Ache a sombra que está com a estrela.';
   let n=0;
   function draw(u=1,arrived=-1){
     rect(0,0,760,390,0,'#4d365e');
     // Cortinas e luzes ficam atrás dos nichos, inclusive em telas pequenas.
     for(let i=0;i<24;i++){
       const x=32*i-4;rect(x,0,34,371,13,i%2?'#b33766':'#d75871');
       rect(x+4,0,4,367,2,'#ff93ab4c');
     }
     rect(0,319,760,71,0,'#7e4142');
     rect(0,318,760,27,0,'#e6934e');rect(0,316,760,7,1,'#ffe297');
     for(let i=0;i<17;i++)rect(17+i*45,357,12,12,6,i%2?'#ffe292':'#fff7dc');
     for(let j=0;j<total;j++){
       const key=stage[j],index=actors.indexOf(key),x=380+space*(j-(total-1)/2);
       const done=index<n,focus=index===n,lit=arrived===index;
       const y=total===1?169:202;
       const tile=x-width/2;
       rect(tile,30,width,296,35,'#602f4e');rect(tile,22,width,294,35,done?'#43b69d':focus?'#ffbf49':'#865282');
       rect(tile+7,29,width-14,280,30,done?'#cbf4df':focus?'#fff6d8':'#ffe9df');
       if(total>1){
         if(focus)guideStar(c,x,68,30);
         else if(done){
           rect(x-23,44,46,46,23,'#228875');c.save();c.strokeStyle='#fff';c.lineWidth=7;c.lineCap=c.lineJoin='round';
           c.beginPath();c.moveTo(x-10,67);c.lineTo(x-2,75);c.lineTo(x+12,58);c.stroke();c.restore();
         }else rect(x-7,61,14,14,7,'#c68c9c');
       }
       // Mesmo ângulo do botão no final da rotação. Só a figura descoberta se move.
       const angle=level===5?(j%2?-.72:.82):level>=3?(j%2?.49:-.36):.14;
       const rot=!done?angle:lit?angle+(.14-angle)*Math.round(u*6)/6:.14;
       const z=(lit?1+.09*Math.sin(Math.PI*u):1)*size;
       toy(key,x,y-(lit?18*Math.sin(Math.PI*u):0),z,z,!done,rot);
       if(lit&&u<1)for(let k=0;k<7;k++){
         const a=k*2*Math.PI/7,r=size*.49;
         guideStar(c,x+r*Math.cos(a),y+.81*r*Math.sin(a),6+4*Math.sin(Math.PI*u));
       }
     }
   }
   draw();hint(line);
   const fotos={};
   ensinar(({meio,cena})=>n<total&&[meio(fotos[actors[n]]),cena(380+space*(stage.indexOf(actors[n])-(total-1)/2),190)]);
   for(const fig of options){
     const pick=button(nome(fig),fig,b=>{
       if(fig!==actors[n])return miss(b,'Olhe o contorno por fora.');
       b.disabled=true;const at=n++;SFX.pop();
       animate(u=>draw(u,at),540);
       if(n===total)win('Você encontrou! '+nome(fig)+'!',b);
       else hint(line);
     });
     fotos[fig]=pick;
     // Ao arrastar, solte sobre o nicho aceso. Também funciona por toque.
     pick.accept=(x,y)=>y>=0&&y<349&&Math.abs(x-380-space*(stage.indexOf(actors[n])-(total-1)/2))<=width/2+18;
   }
 });
 game('visita','ESCONDEU','Veja em qual casinha o bichinho entrou.','casinha',({ensinar,level,animate,c,base,toy,rect,label,hint,miss,win,button,choose,panel,board,demo})=>{
   const count=level+2,total=[1,2,2,3,3][level-1],lots=Array.from({length:count},(_,i)=>i);
   const first=choose(lots.slice()),houses=[first,...shuffle(lots.filter(k=>k!==first)).slice(0,total-1)];
   const animals=shuffle(figuras.slice(4,7)).slice(0,total);
   const homes=shuffle(['boutique','gelato','estufa','doceria','casinha','moveis','floricultura']).slice(0,count);
   const checked=new Set(),buttons=[];
   const xHouse=j=>760*(j+.5)/count,numberY=334;
   const looking=total>1?'Toque na casa do bichinho da figura.':'Em qual casa ele entrou?';
   let n=0,tries=0;
   function draw(remember=false,u=1){
     base('#9edbff','#7ed08b');
     rect(0,290,760,88,0,'#e9ac6d');rect(0,286,760,81,0,'#ffdea0');
     for(let j=0;j<11;j++)rect(20+j*72,358,23,4,2,'#e3ac73');
     const ready=n===total;
     for(let j=0;j<count;j++){
       const x=xHouse(j),index=houses.indexOf(j),found=index>=0&&index<n;
       const side=Math.min(708/count,183);
       c.save();c.beginPath();c.ellipse(x,262,side*.47,side*.087,0,0,Math.PI*2);c.fillStyle='#5c665630';c.fill();c.restore();
       Objetos.fit(c,VilaPoly.frame(homes[j]),x,259-side*.44,side,side);
       if(index>=0&&(found||remember)){
         const a=found?(index===n-1&&!remember?u:1):u;
         if(a>.01)toy(animals[index],x,191+73*a-26*Math.sin(a*Math.PI),Math.min(97,637/count)*(.35+.65*a));
       }
       rect(x-30,numberY-29,60,56,20,found?'#17876f':checked.has(j)?'#c9a289':'#af6849');
       rect(x-30,numberY-34,60,56,20,found?'#b9fce0':checked.has(j)?'#dec6ac':'#fff9d2');
       label(j+1,x,numberY+7,37);
       if(checked.has(j))rect(x-16,numberY+13,32,5,2,'#af725c');
       if(tries>=2&&j===houses[n]&&!remember)guideStar(c,x,277,19);
     }
     if(!remember&&!ready){
       rect(279,11,202,92,31,'#875780');rect(279,6,202,91,31,'#fffcdf');
       guideStar(c,313,51,20);toy(animals[n],379,50,83);
       label('?',447,65,41);
     }
     if(ready)for(let i=0;i<total;i++)guideStar(c,380+(i-(total-1)/2)*60,56,25);
   }
   draw(true);hint(total>1?'Guarde a casa de cada bichinho.':'Onde está o '+nome(animals[0])+'? Guarde bem.');
   const hide=()=>animate(u=>u<1?draw(true,1-u):draw(),550);
   let escondido=false;
   const esconder=button('Esconder','',()=>{
     escondido=true;
     hide();panel.innerHTML='';hint(looking);
     board((x,y,dx,dy)=>{
       if(Math.hypot(dx,dy)>65||x<0||x>=760||y<0||y>390)return -1;
       if(y<=103&&x>=270&&x<=490){
         // Toque no retrato para rever as casinhas, sem apagar os acertos.
         animate(t=>t<1?draw(true,Math.min(1,t*5,(1-t)*9)):draw(),2200);
         return -1;
       }
       if(y<104)return -1;
       return 1+Math.floor(x*count/760);
     });
     for(let j=0;j<count;j++)buttons[j]=button('Casa '+(j+1),'',b=>{
       if(j!==houses[n]){
         checked.add(j);tries++;b.disabled=true;animate(()=>draw(),1);
         return miss(b,total>1?'Procure o bichinho da figura em outra casa.':'Essa casa está vazia. Tente outro telhado.');
       }
       n++;tries=0;checked.clear();SFX.pop();
       // Uma casa descartada para o primeiro amigo pode ser a do próximo.
       buttons.forEach((el,i)=>el.disabled=houses.slice(0,n).includes(i));
       animate(u=>draw(false,u),450);
       if(n===total)win('Achou o '+nome(animals[n-1])+'!',b);
       else hint(looking);
     },'<b>'+(j+1)+'</b>');
   },'<b>ESCONDER</b>');
   ensinar(({meio,cena})=>n<total&&[escondido?cena(xHouse(houses[n]),230):meio(esconder)]);
 });
 game('metade','PIQUENIQUE','Reparta o lanche igualmente entre os amigos.','biscoito',({ensinar,level,animate,dragPreview,base,toy,label,hint,miss,win,button,rect,board})=>{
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
   ensinar(({cena})=>left()&&[cena(...source(left()-1)),cena(count[0]<=count[1]?179:581,245)]);
   friends.forEach((id,k)=>button('Dar para o '+nome(id),id,b=>{
    const from=dropped||source(left()-1);dropped=null;
    if(count[k]>count[1-k])return miss(b,'Agora é a vez do outro amigo.');
    count[k]++;animate(u=>draw(u,k,null,from));SFX.pop();
    if(!left())win('Cada amigo ganhou '+count[0]+'!',b);
   }));
 });
 game('ritmo','JARDIM','Colha os itens iguais ao modelo e leve à cesta.','flor',({ensinar,level,animate,dragPreview,board,base,toy,label,rect,choose,hint,miss,win,button,panel,demo})=>{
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
   ensinar(({cena})=>taken.size<qty&&[cena(...at(list.findIndex((k,i)=>k===target&&!taken.has(i)))),cena(638,220)]);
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
 // Vitral • cada contorno define ao mesmo tempo o molde, a peça e o encaixe.
 game('vitral','JANELA MÁGICA','Segure a peça, arraste e solte no lugar.','janela',({ensinar,level,c,art,rect,animate,dragPreview,hint,miss,win,board,demo})=>{
   const pink=['#ff98cb','#e63582'],sun=['#fff69b','#ff9628'],sky=['#6ce9ff','#2986df'],
     mint=['#8ff3c6','#0ab2a0'],violet=['#dfbaff','#9957de'],peach=['#ffbf7d','#fb6b59'];
   // As peças têm o mesmo sentido na bandeja e no vidro. O reflexo nunca
   // é a única pista — os contornos permitem jogar sem distinguir as cores.
   const heart=s=>[225,229,225+s*82,174,225+s*104,130,225+s*93,89,225+s*64,71,225+s*29,72,225,100];
   const wing=(s,upper)=>upper?[225+s*14,186,225+s*120,172,225+s*144,107,225+s*128,79,225+s*92,82,225+s*47,107]:
     [225+s*14,189,225+s*114,178,225+s*125,217,225+s*109,257,225+s*73,276,225+s*35,251];
   const scenes=[
    [[pink,heart(-1)],[peach,heart(1)],[sun,[181,249,269,249,258,299,192,299]]],
    [[mint,[99,238,218,107,218,238]],[sun,[231,139,336,238,231,238]],
      [peach,[80,249,367,249,315,296,144,296]],[pink,[230,64,313,89,230,115]]],
    [[violet,[90,123,159,190,90,258]],[sky,[147,190,232,121,270,191,232,259]],
      [sun,[236,121,303,130,365,190,303,250,236,259,274,190]],
      [pink,[166,166,179,89,231,116]],[peach,[189,229,235,264,174,293]]],
    [[pink,wing(-1,true)],[violet,wing(1,true)],[sky,wing(-1,false)],[mint,wing(1,false)],
      [sun,[225,113,242,153,237,229,225,265,213,229,208,153]]],
    [[pink,[165,129,227,56,289,129]],[peach,[179,130,275,130,275,292,179,292]],
      [violet,[79,180,133,113,187,180]],[sky,[92,182,177,182,177,292,92,292]],
      [mint,[266,180,321,113,375,180]],[sun,[277,182,362,182,362,292,277,292]]]
   ];
   const parts=scenes[level-1].map(([colors,points],i)=>{
     const xs=points.filter((_,j)=>!(j%2)),ys=points.filter((_,j)=>j%2);
     const w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys);
     const x=Math.min(...xs)+w/2,y=Math.min(...ys)+h/2;
     const vertices=xs.map((a,j)=>[a-x,ys[j]-y]);
     return {colors,i,x,y,vertices,w,h,zoom:Math.min(99/w,81/h,1.14)};
   });
   const tray=demo?parts:shuffle(parts);
   const rows=Math.ceil(parts.length/2);
   tray.forEach((p,i)=>{
     p.tx=(parts.length%2&&i===parts.length-1)?605:i%2?672:538;
     p.ty=195+(Math.floor(i/2)-(rows-1)*.5)*(rows===2?142:110);
   });
   const inside=(p,x,y)=>Math.abs(x-p.tx)<65&&Math.abs(y-p.ty)<(rows===2?64:54);
   const pick=(x,y)=>parts.find(p=>!p.done&&inside(p,x,y));
   function fits(p,x,y){
     // Aceita tanto o interior real do polígono como uma margem para dedos pequenos.
     const dx=x-p.x,dy=y-p.y,v=p.vertices;
     if(Math.hypot(dx,dy)<(level<=2?55:43))return true;
     let within=false;
     for(let i=0,j=v.length-1;i<v.length;j=i++){
       const [a,b]=v[i],[u,w]=v[j];
       if((b>dy)!==(w>dy)&&dx<a+(u-a)*(dy-b)/(w-b))within=!within;
     }
     return within;
   }
   function line(x,y,u,v,color,width){
     c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
   }
   function star(x,y,r,color){
     c.fillStyle=color;c.beginPath();
     for(let i=0;i<8;i++){
       const a=i*Math.PI/4,s=i%2?r*.33:r;c.lineTo(x+s*Math.cos(a),y+s*Math.sin(a));
     }
     c.closePath();c.fill();
   }
   function gradient(a,b,y,h){
     const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g;
   }
   function shape(p,x,y,z=1,hole=false,lit=false){
     c.save();c.translate(x,y);c.scale(z,z);c.lineJoin='round';
     const {vertices,w,h,colors:[a,b]}=p;
     c.beginPath();for(const [u,v] of vertices)c.lineTo(u,v);c.closePath();
     c.lineWidth=(lit?12:6)/z;c.strokeStyle=lit?'#fff890':'#593e68';c.stroke();
     c.fillStyle=hole?(lit?'#fffdcd':'#fefaff'):gradient(a,b,-h/2,h);c.fill();
     c.clip();
     if(hole){
       c.strokeStyle=lit?'#009777':b;c.lineWidth=9/z;c.setLineDash([10/z,6/z]);c.stroke();
       c.globalAlpha=.17;c.fillStyle=b;c.fillRect(-w,-h,w*2,h*2);
     }else{
       c.strokeStyle='#fff9';c.lineWidth=5/z;c.stroke();
       line(-w*.37,h*.7,w*.39,-h*.75,'#ffffff47',w*.19);
       line(-w*.18,h*.7,w*.58,-h*.75,'#ffffff5e',w*.055);
       const [u,v]=vertices[0];c.fillStyle='#63244a15';c.beginPath();c.moveTo(u,v);
       c.lineTo(w*.3,h*.55);c.lineTo(-w,h*.55);c.closePath();c.fill();
     }
     c.restore();
   }
   const stroke='#674664';
   function landscape(){
     rect(0,0,760,390,0,gradient('#ffd7cb','#fff2d5',0,390));
     for(let x=-50;x<760;x+=76)rect(x,0,35,390,0,'#e9909a30');
     rect(30,16,396,354,[162,162,35,35],'#ad6555');
     rect(30,8,396,354,[162,162,35,35],'#eb9e58');
     rect(38,15,380,339,[155,155,31,31],'#ffe28e');
     rect(49,24,358,317,[148,148,19,19],stroke);
     c.save();rect(57,32,342,303,[141,141,12,12],gradient('#70caf1','#fff9d7',32,287));c.clip();
     for(let x=57;x<=399;x+=57)line(x,0,x,335,'#ffffff4a',3);
     for(let y=88;y<320;y+=61)line(57,y,399,y,'#ffffff4a',3);
     for(let [x,y] of [[64,127],[302,99]]){
       rect(x,y,84,21,11,'#ffffffc2');rect(x+20,y-14,39,32,17,'#ffffffc2');
     }
     for(let j=0;j<2;j++){
       c.fillStyle=level===2||level===3?['#67e2eb','#399bd6'][j]:['#b7eb92','#63c49a'][j];
       c.beginPath();c.ellipse(j?358:102,348,242,80,0,0,7);c.fill();
     }
     for(let i=0;i<10;i++)rect(64+i*36,298+i*11%24,15,6,3,'#fffbe7b5');
     if(level===1)for(const s of [-1,1])line(225+s*60,175,225+s*27,266,stroke,4);
     if(level===2)rect(220,61,8,207,4,stroke);
     if(level===3)for(const [x,y,r]of [[346,125,11],[322,88,8],[344,73,5]])rect(x-r,y-r,2*r,2*r,r,'#ffffffe0');
     if(level===4)for(const s of [-1,1]){
       line(225,139,225+s*33,81,stroke,5);rect(217+s*33,74,16,16,8,stroke);
     }
     c.restore();
     rect(16,349,424,28,12,'#b46450');rect(12,341,432,25,12,'#efaa5a');rect(18,343,420,7,4,'#fff1b1');
     rect(460,16,290,363,39,'#b96c50');rect(460,9,290,361,39,'#edac69');rect(466,15,278,345,34,'#fff1cc');
   }
   function finish(){
     if(level===1){
       for(const x of [209,241])rect(x-4,266,9,19,4,'#be6647');
     }else if(level===2){
       for(const x of [175,225,275]){
         rect(x-12,260,24,24,12,stroke);rect(x-8,263,16,16,8,'#fff8c4');
       }
     }else if(level===3){
       rect(292,165,28,31,14,'#fff');rect(301,168,16,22,8,stroke);rect(308,171,6,7,3,'#fff');
       rect(288,201,23,10,5,'#ff8892');c.beginPath();c.arc(335,197,11,.2,2.9);c.lineWidth=4;c.strokeStyle=stroke;c.stroke();
     }else if(level===4){
       for(const x of [141,309])for(const y of [126,226]){
         rect(x-16,y-16,32,32,16,'#ffface');rect(x-9,y-9,18,18,9,'#ffbc51');
       }
     }else{
       for(const [x,y] of [[133,208],[321,208],[227,157]]){
         rect(x-15,y,30,45,[15,15,2,2],stroke);rect(x-11,y+4,22,36,[11,11,1,1],'#fff7b0');
         line(x,y+4,x,y+44,stroke,3);line(x-15,y+24,x+15,y+24,stroke,3);
       }
       rect(198,225,58,69,[29,29,2,2],stroke);rect(203,230,48,63,[25,25,2,2],'#ba4a6c');star(227,258,14,'#ffd765');
     }
   }
   function draw(moving=null,x=0,y=0,z=1,glow=0){
     c.save();landscape();
     const ready=parts.every(p=>p.done);
     for(const p of parts){
       const here=moving===p;
       if(!p.done||here)shape(p,p.x,p.y,1,true,here);
       else shape(p,p.x,p.y);
       if(demo)continue;
       rect(p.tx-60,p.ty-49,120,100,20,'#d9986c');
       rect(p.tx-60,p.ty-53,120,99,20,p.done?'#ace4cd':'#fffdf7');
       if(p.done){
         line(p.tx-15,p.ty,p.tx-4,p.ty+11,'#167e76',8);line(p.tx-4,p.ty+11,p.tx+16,p.ty-12,'#167e76',8);
       }else if(!here)shape(p,p.tx,p.ty,p.zoom);
     }
     if(moving)shape(moving,x,y,z,false,fits(moving,x,y));
     if(ready&&!moving)finish();
     if(glow>0)for(let i=0;i<7;i++){
       const a=i*2*Math.PI/7;
       const dx=ready?225:moving.x,dy=ready?186:moving.y;
       star(dx+Math.cos(a)*(ready?136:53),dy+Math.sin(a)*(ready?124:41),glow*(ready?19:12),'#fffde1');
     }
     c.restore();
   }
   if(demo){
     // O desenho montado na capa serve de modelo para a criança.
     parts.forEach(p=>p.done=true);
     draw(null,0,0,1,.88);
     for(const p of parts){
       rect(p.tx-60,p.ty-53,120,99,20,'#fffdf7');shape(p,p.tx,p.ty,p.zoom);
     }
     return;
   }
   art.setAttribute('aria-hidden','false');art.setAttribute('role','img');
   art.setAttribute('aria-label','Monte o vitral. Arraste as peças da bandeja até os contornos na janela.');
   dragPreview((x,y,ox,oy)=>{
     const p=pick(ox,oy);
     if(p)draw(p,x,y,Math.min(1,p.zoom+.28));else draw();
   });
   board((x,y,dx,dy)=>{
     const p=pick(x-dx,y-dy);
     if(!p)return -1;
     if(Math.hypot(dx,dy)<35){
       animate(t=>{const k=Math.sin(Math.PI*t);if(t===1)draw();else draw(p,p.tx-54*k,p.ty-5*k,p.zoom)},440);
     }else if(fits(p,x,y)){
       p.done=true;SFX.pop();
       const complete=parts.every(q=>q.done);
       animate(t=>{
         const u=Math.min(1,t*2);
         if(t===1)draw();
         else if(u<1)draw(p,x+(p.x-x)*u,y+(p.y-y)*u,.85+u*.15);
         else if(complete)draw(null,0,0,1,Math.sin(Math.PI*(t-.5)*2));
         else draw(p,p.x,p.y,1,Math.sin(Math.PI*(t-.5)*2));
       },complete?860:390);
       if(complete)win('Conseguiu!');
       else hint('Segure a peça, arraste e solte no lugar.');
     }else{
       if(x<430)miss(null,'Procure o mesmo contorno.');
       animate(t=>t===1?draw():draw(p,x+(p.tx-x)*t,y+(p.ty-y)*t,1-(1-p.zoom)*t),410);
     }
     return -1;
   });
   draw();hint('Segure a peça, arraste e solte no lugar.');
   ensinar(({cena})=>{const p=parts.find(p=>!p.done);return p&&[cena(p.tx,p.ty),cena(p.x,p.y)]});
 });
 return {cover,surprise,demos};
}
