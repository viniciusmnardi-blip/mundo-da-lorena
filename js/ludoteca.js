// As mesmas miniaturas que aparecem no mapa são as peças das brincadeiras.
function Ludoteca({GAMES,G15,session,body,shuffle,setLine,goodRound,badTry,SFX,paused}){
 const {model,fit,url}=Objetos;
 const deck=new Map(),skins=new Map(),trips=[];
 const elenco={
  frutas:['tree0','maca','cesta'],estrelas:['estrela','estrela','estrela'],correio:['envelope','caixa_correio','convidado_coelho'],
  palavras:['S','O','L'],pintar:['tinta_vermelha','pincel','casinha'],formas:['triangulo','circulo','quadrado'],
  memoria:['trem','?','trem'],bichos:['cenoura','convidado_coelho','flor'],mover:['urso','cama','lua'],
  arrumar:['bola','bau','robo'],cha:['convidado_gato','bule','xicara'],cozinhar:['ovo','bolo','colher'],
  silabas:['BO','bola','LA'],contas:['maca','+','maca'],guardar:['pera','cesta','maca'],cultivar:['agua','flor','vaso'],
  musica:['bolaR','piano','bolaA'],lavar:['agua','sabonete','toalhas'],sequencia:['bolaA','bolaR','?'],
  tempo:['sol','ombrelone','flores'],bolhas:['1','agua','3'],torre:['quadrado','torre','circulo'],balanca:['maca','balanca','maca'],
  trilha:['robo','→','presente'],ponte:['convidado_coelho','ponte','cenoura'],sombras:['carrinho','?','aviao'],
  visita:['convidado_gato','casinha','convidado_pato'],metade:['biscoito','prato','biscoito'],ritmo:['flor','girassol','cesta']
 };
 function cover(id){
   if(!skins.has(id)){
    const el=document.createElement('canvas');el.width=400;el.height=238;
    const c=el.getContext('2d'),k=G15[id][2];
    const grad=c.createLinearGradient(0,0,0,238);
    grad.addColorStop(0,['#9ad7fc','#d4b3f3','#ffb69b','#8ce0cf','#98cbfa'][k]);grad.addColorStop(1,'#fff3d8');
    c.fillStyle=grad;c.fillRect(0,0,400,238);
    c.fillStyle='#ffffff8a';
    for(const x of [12,331])for(let i=0;i<3;i++){c.beginPath();c.arc(x+21*i,48-Math.sin(i*3.14/2)*7,14+(i%2)*8,0,7);c.fill()}
    c.fillStyle=['#f9c671','#bda3ee','#ef9378','#7fc69b','#6fbbdc'][k];
    c.beginPath();c.ellipse(200,237,310,89,0,0,7);c.fill();
    for(const i of [0,2,1]){
     const key=elenco[id][i],x=68+i*132,y=i===1?112:139,w=i===1?166:112;
     Volume.shadow(c,x,y+w*.42,w*.4,w*.094);
     if(key.length<=2){
       c.fillStyle='#fff9e9';c.beginPath();c.roundRect(x-45,y-44,90,92,20);c.fill();
       c.fillStyle='#813760';c.font='900 62px sans-serif';c.textAlign='center';c.fillText(key,x,y+21);
     }else fit(c,model(key==='urso'?'ursinho':key,i===2?-.24:.16),x,y,w,w);
    }
    skins.set(id,'<img class="cena18 capa21" alt="" src="'+(el.toDataURL?.()||'')+'">');
   }
   return skins.get(id);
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
    const active=()=>session()===g&&!g.lock&&!paused()&&area.isConnected;
    const art=document.createElement('canvas');art.width=760;art.height=390;art.setAttribute('aria-hidden','true');stage.appendChild(art);
    const c=art.getContext('2d');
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
      const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',text);
      b.innerHTML=(key?'<img src="'+url(key)+'" alt="" draggable="false">':'')+extra;
      b.onclick=()=>{if(active()&&!b.disabled)click(b)};
      panel.appendChild(b);return b;
    }
    const hint=s=>setLine(s,s),miss=(b,s)=>{badTry(b,s);const el=area.querySelector('#sayLine');el.textContent=s;el.onclick=()=>setLine(s,s)};
    const win=(s,b)=>goodRound(s,b);
    const choose=list=>drawBag(id,list);
    build({c,base,rect,toy,label,hint,miss,win,button,choose,panel});
  }};
 }
 game('torre','TORRE','Monte do maior para o menor.','torre',({base,rect,hint,miss,win,button,choose})=>{
   const sizes=choose([[1,3,4],[2,3,5],[1,2,5],[2,4,5]]),colors=shuffle(['#ea5e7a','#6356ba','#3289cc']);
   let n=0;
   function draw(){
    base();rect(150,305,460,35,16,'#b06954');rect(369,54,22,257,11,'#945238');
    for(let j=0;j<n;j++){const w=80+sizes[2-j]*64;
     rect(380-w/2,242-j*73,w,75,21,colors[j]);rect(388-w/2,248-j*73,w-16,18,9,'#ffffff75')}
   }
   draw();hint('Comece pela peça maior.');
   for(const v of shuffle(sizes)){
     const b=button('Peça de tamanho '+v,'',el=>{
       if(v!==sizes[2-n])return miss(el,'Qual é a mais comprida que sobrou?');
       el.disabled=true;n++;SFX.pop();draw();
       if(n===3)win('Do maior para o menor!',el);else hint(n===1?'Agora, a maior das duas.':'Falta a pequenininha.');
     },'<i class="peca21" style="width:'+(15+v*16)+'%;background:'+colors[2-sizes.indexOf(v)]+'"></i>');
     b.className='stack21';
   }
 });
 game('balanca','BALANÇA','Deixe a mesma quantidade dos dois lados.','balanca',({c,base,toy,label,rect,choose,button,hint,miss,win})=>{
   const [n,a]=choose([[2,0],[3,1],[3,2],[3,0],[4,2],[4,1]]),fruit=shuffle(['maca','pera','laranja'])[0];
   function draw(b){
    base('#ffe2ac','#eca474');rect(345,190,70,156,24,'#92475b');
    c.save();c.translate(380,200);c.rotate(Math.sign(b-n)*.17);rect(-257,-12,514,28,12,'#854c48');
    for(const k of [-1,1]){
      const x=k*203,q=k<0?n:b;
      rect(x-124,-34,248,24,12,'#ffe598');
      for(let i=0;i<q;i++)toy(fruit,x+(i-(q-1)/2)*Math.min(66,233/q),-69,Math.min(72,230/q));
      label(q,x,69);
    }
    c.restore();toy('estrela',380,204,56);
   }
   let repor;draw(a);hint('Quantas frutas faltam à direita?');
   for(let j of shuffle([1,2,3]))button(j===1?'1 fruta':j+' frutas','',b=>{
    draw(a+j);
    clearTimeout(repor);
    if(a+j===n)win('Equilíbrio! Os dois lados têm '+n+'.',b);
    else{
     miss(b,a+j>n?'Ficou pesado. Escolha um grupo menor.':'Faltou um pouco. Escolha um grupo maior.');
     repor=setTimeout(()=>draw(a),1300);
    }
   },'<div class="lote21">'+('<img alt="" src="'+url(fruit)+'">').repeat(j)+'</div><b>'+j+'</b>');
 });
 game('trilha','ROBÔ','Use as setas para chegar ao presente.','robo',({base,toy,rect,hint,miss,win,button,choose})=>{
   // As pedras nunca separam o começo e o fim.
   const [start,end,rocks]=choose([[6,2,[4,8]],[8,0,[5,1]],[0,8,[3,4]],[2,6,[1,7]],[3,5,[4,8]],[7,1,[4,5]]]);
   let pos=start;
   function draw(){
    base('#b9bfff','#7fcbbd');
    for(let j=0;j<9;j++){
      const x=248+j%3*132,y=74+Math.floor(j/3)*122;
      rect(x-61,y-55,122,113,23,'#6b947e');rect(x-61,y-60,122,113,23,j===pos?'#fff1a0':'#fff9e2');
      const obj=j===pos?'robo':j===end?'presente':rocks.includes(j)?'pedra':null;
      if(obj)toy(obj,x,y-3,94);
    }
    toy('tree1',98,204,166,239);toy('tree2',668,173,145,255);toy('flor',637,315,66);
   }
   draw();hint('Guie o robô até o presente.');
   for(const [d,arrow,text] of [[-1,'←','Esquerda'],[-3,'↑','Cima'],[3,'↓','Baixo'],[1,'→','Direita']]){
     button(text,'',el=>{
       const q=pos+d;
       if(q<0||q>8||Math.abs(q%3-pos%3)>1)return miss(el,'Esse é o fim da trilha. Tente outra seta.');
       if(rocks.includes(q))return miss(el,'Tem uma pedra. Vamos dar a volta.');
       pos=q;SFX.pop();draw();
       if(pos===end)win('Chegou ao presente!',el);else hint(text+'!');
     },'<b class="seta21">'+arrow+'</b>');
   }
 });
 game('ponte','PONTE','Complete o caminho sem deixar buracos.','ponte',({base,toy,rect,hint,miss,win,button,choose})=>{
   const n=choose([2,3,4,5]);let falta=n;
   function draw(){
    base('#ace2f9','#8bd492');rect(162,0,436,390,0,'#40bed7');
    for(let j=0;j<18;j++)rect(175+j*141%346,12+j*131%359,62,5,3,'#c7f9ff');
    for(let i=0;i<5;i++){
      const x=165+87*i;
      rect(x,145,82,129,10,i<5-falta?'#b76643':'#2a8daf');
      rect(x,138,82,121,10,i<5-falta?'#ffbc72':'#92dcef');
      for(let y of [152,235])rect(x+35,y,11,11,5,'#74474e');
    }
    toy('convidado_coelho',falta?80:626,182,139);toy('cenoura',704,200,66);
   }
   draw();hint('Escolha peças que caibam na ponte.');
   for(let i of [1,2,3])button(i===1?'1 tábua':i+' tábuas','',el=>{
     if(i>falta)return miss(el,'É comprida demais. Conte os espaços azuis.');
     falta-=i;draw();SFX.pop();
     if(!falta)win('O coelho atravessou!',el);else hint('Falta completar '+falta+(falta===1?' espaço.':' espaços.'));
   },'<div class="ponte21">'+'<i></i>'.repeat(i)+'</div>');
 });

 game('sombras','SOMBRAS','Observe o contorno e descubra o brinquedo.','aviao',({base,toy,rect,hint,miss,win,button,choose})=>{
   const answer=choose(figuras),options=shuffle([answer,...shuffle(figuras.filter(v=>v!==answer)).slice(0,2)]);
   function draw(done){
     base('#d2b9f6','#c48ad9');rect(171,24,418,340,50,'#fff6df');
     toy(answer,380,191,311,311,!done);
   }
   draw(false);hint('Qual peça tem esta sombra?');
   for(const fig of options)button(nome(fig),fig,b=>{
    if(fig!==answer)return miss(b,'Olhe o contorno por fora.');
    draw(true);win('Você encontrou! '+nome(answer)+'!',b);
   });
 });
 game('visita','ESCONDEU','Veja em qual casinha o bichinho entrou.','casinha',({c,base,toy,rect,label,hint,miss,win,button,choose,panel})=>{
   const ans=choose([0,1,2]),animal=shuffle(figuras.slice(4,7))[0],homes=shuffle(['boutique','gelato','estufa','doceria','casinha']).slice(0,3);
   function draw(show){
    base();
    for(let j=0;j<3;j++){
     const x=130+j*250;
     Objetos.fit(c,VilaPoly.frame(homes[j]),x,150,232,220);
     if(show&&j===ans)toy(animal,x,268,133);else{rect(x-29,253,58,59,21,'#fff9d2');label(j+1,x,298)}
    }
   }

   draw(true);hint('Onde está o '+nome(animal)+'? Guarde bem.');
   button('Esconder','',()=>{
    draw(false);panel.innerHTML='';hint('Em qual casa ele entrou?');
    for(let j=0;j<3;j++)button('Casa '+(j+1),'',b=>{
     if(j!==ans)return miss(b,'Pense em qual telhado você viu.');
     draw(true);win('Achou o '+nome(animal)+'!',b);
    },'<b>'+(j+1)+'</b>');
   },'<b>ESCONDER</b>');
 });
 game('metade','PIQUENIQUE','Reparta o lanche igualmente entre os amigos.','biscoito',({base,toy,label,hint,miss,win,button,choose})=>{
   const total=choose([4,6,2]),snack=shuffle(['biscoito','maca','morango'])[0];
   const friends=shuffle(['convidado_coelho','convidado_pato','convidado_gato','convidado_unicornio']).slice(0,2),count=[0,0];
   function draw(){
    base('#ffe9b5','#ea928c');
    for(let k of [0,1]){
      const x=k?581:179;
      toy(friends[k],x,102,165);toy('prato',x,257,246,183);
      for(let j=0;j<count[k];j++)toy(snack,x+59*(j-(count[k]-1)/2),245,58);
      label(count[k],x,361);
    }
    for(let j=0;j<total-count[0]-count[1];j++)toy(snack,380,55+57*j,55);
   }
   draw();hint('Dê a mesma quantidade para cada amigo.');
   friends.forEach((id,k)=>button('Dar para o '+nome(id),id,b=>{
    if(count[k]>count[1-k])return miss(b,'Agora é a vez do outro amigo.');
    count[k]++;draw();SFX.pop();
    if(count[0]+count[1]===total)win('Cada amigo ganhou '+count[0]+'!',b);
   }));
 });
 game('ritmo','JARDIM','Colha só as flores iguais ao modelo.','flor',({base,toy,label,rect,choose,hint,miss,win,button,panel})=>{
   const alvo=choose(['flor','girassol','cogumelo']),qty=shuffle([2,3])[0];
   let n=0;
   const others=['flor','girassol','cogumelo','morango','folhinha'].filter(k=>k!==alvo);
   function draw(){
    base();rect(92,52,232,282,38,'#fff5d5');toy(alvo,208,194,162);toy('cesta',516,207,233);
    for(let j=0;j<n;j++)toy(alvo,467+48*j,136,77);
    label(n+' / '+qty,514,349,39);
   }
   draw();hint('Pegue só o que é igual ao modelo.');
   panel.classList.add('flores21');
   for(const id of shuffle([...Array(qty).fill(alvo),...shuffle(others).slice(0,6-qty)])){
    button(id,id,b=>{
      if(id!==alvo)return miss(b,'Olhe a cor e a forma do modelo.');
      n++;b.disabled=true;draw();SFX.pop();if(n===qty)win('A cesta ficou linda!',b);
    });
   }
 });
 return {cover,surprise};
}
