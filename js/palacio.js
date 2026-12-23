/* Cada cômodo usa coordenadas fixas. A ala original mantém a posição dos itens salvos. */
const Palacio=(()=>{
  const rooms=[
    ['quarto','QUARTO','🛏️',0,0,0,0],['trono','TRONO','👑',13,0,1,5],
    ['cozinha','COZINHA','🍰',26,0,3,1],['banho','BANHEIRO','🫧',39,0,4,2],
    ['biblioteca','BIBLIOTECA','📚',0,11,2,3],['brinquedos','BRINQUEDOS','🧸',13,11,5,4],
    ['quintal','QUINTAL','🌳',26,11,4,0],['piscina','PISCINA','🛟',39,11,2,2]
  ].map(([id,n,i,x,y,wall,floor])=>({id,n,i,x,y,wall,floor}));
  const index=Object.fromEntries(rooms.map(r=>[r.id,r]));
  // A porta principal abre para o sul. A primeira fileira da planta é o fundo.
  for(const r of rooms)r.y=11-r.y;
  function room(x,y){return rooms[(y<10.5?4:0)+Math.min(3,Math.max(0,Math.floor((x+.5)/13)))];}
  function inWater(x,y){return ((x-44.5)/4.4)**2+((y-5.45)/2.55)**2<1;}
  const passages=[5,13,23,31,44];
  const openings=[...passages.map(x=>[x+1,11.5]),[12.5,7],[25.5,7],[12.5,18],[25.5,18],[38.5,18]];
  function guide(x,y,dx,dy,sp){
    const nudge=v=>Math.max(-sp*.85,Math.min(sp*.85,v));
    for(const [cx,cy]of openings){
      const u=cx-x,v=cy-y;
      if(cy===11.5&&Math.abs(u)<1.35&&Math.abs(v)<2.32&&Math.abs(dy)>.7&&(dy*v>0||Math.abs(v)<1.5))return {x:nudge(u),y:0};
      if(cy!==11.5&&Math.abs(v)<1.35&&Math.abs(u)<1.39&&Math.abs(dx)>.7&&(dx*u>0||Math.abs(u)<.5))return {x:0,y:nudge(v)};
    }
    return {x:0,y:0};
  }
  function passage(x){return passages.some(n=>x===n||x===n+1)}
  function wall(x,y){
    if(y>=10&&y<=12)return !passage(x);
    if(x===12||x===25||x===38&&y>12)return ![6,7,17,18].includes(y);
    return false;
  }
  function reserved(x,y){
    return wall(x,y)||inWater(x+.5,y+.5)||y<2||y>=10&&y<=12||passage(x)&&(y===9||y===13)||
      ((x%13===0||x%13>=11)&&[6,7,17,18].includes(y))||
      x===8&&y===18||((x===18||x===19)&&y>=19);
  }
  // O toque no vão continua até o outro lado, sem carregar uma nova cena.
  function doorway(x,y,px,py){
    if(passage(x)&&y>=10&&y<=12)return [x,py<10.5?13:9];
    if((x===12||x===25||x===38&&y>12)&&[6,7,17,18].includes(y))return [px<x+.5?x+1:x-1,y];
    return null;
  }
  // A geometria de uma peça é mantida. Ao mudar de ala uma peça só
  // muda de lugar dentro da sala se cobrir uma nova passagem.
  function relocate(S,items,occ,fw,fh){
    if(S.planta26)return;
    const shift=y=>y+(y>=11?-11:11);
    const list=S.castleItems,boxes=S.boxes.filter(b=>b.scope==='casa'&&b.gx!=null);
    for(const obj of [...list,...boxes])obj.gy=shift(obj.gy);
    for(const b of boxes)if(reserved(b.gx,b.gy))b.gx=b.gy=null;
    for(const it of list.slice()){
      if(!items[it.id])continue;
      const w=fw(it),h=fh(it);
      function free(x,y,check){
        for(let i=x;i<x+w;i++)for(let j=y;j>y-h;j--){
          if(reserved(i,j))return false;
          if(check&&(list.some(o=>o!==it&&!!items[o.id]?.flat===!!items[it.id].flat&&occ(o,i,j))||
            boxes.some(b=>b.gx===i&&b.gy===j)))return false;
        }
        return true;
      }
      if(free(it.gx,it.gy,false))continue;
      const r=room(it.gx,it.gy);let best;
      for(let y=r.y+1+h;y<r.y+10;y++)for(let x=r.x;x<=r.x+12-w;x++){
        const score=Math.abs(x-it.gx)+2*Math.abs(y-it.gy);
        if((!best||score<best.score)&&free(x,y,true))best={x,y,score};
      }
      if(best){it.gx=best.x;it.gy=best.y}
      else{list.splice(list.indexOf(it),1);S.inv[it.id]=(S.inv[it.id]||0)+1}
    }
    S.planta26=true;
  }

  const furnishings=[
    ['geladeira','GELADEIRA',1,'guardar'],['fogao','FOGÃO',2,'cozinhar'],['pia','PIA',2,'lavar'],['bancada','BANCADA',2,'cozinhar'],['louceiro','LOUCEIRO',2,'cha'],
    ['banheira','BANHEIRA',2,'lavar'],['lavabo','LAVATÓRIO',1,'lavar'],['vaso','VASO SANITÁRIO',1],['toalhas','TOALHAS',1,'guardar'],['cesto','CESTO',1,'arrumar'],
    ['piano','PIANO',2,'musica'],['harpa','HARPA',1,'musica'],['cavalete','CAVALETE',1,'pintar'],['livros','BIBLIOTECA',2,'palavras'],['globo','GLOBO',1,'tempo'],
    ['trem','TRENZINHO',2,'sequencia'],['casinhaD','CASA DE BONECA',2,'mover'],['pufe','PUFE',1],['caixaT','BRINQUEDOS',2,'arrumar'],['fliper','FLIPERAMA',1,'memoria'],
    ['ombrelone','GUARDA-SOL',2,'tempo'],['espreguicadeira','ESPREGUIÇADEIRA',2],['jardineira','JARDINEIRA',2,'cultivar'],['boia','BOIA',1,'bolhas'],['pergolado','BALANÇO DE FLORES',2],
    ['poltrona','POLTRONA',1]
  ];
  const actions=Object.fromEntries(furnishings.filter(a=>a[3]).map(([k,,,game])=>[k,game]));
  // ID, nome, largura no chão, tamanho da ilustração, atividade por toque.
  const details=Object.fromEntries([
    ['penteadeira','PENTEADEIRA',2,33],
    ['joias','PORTA-JOIAS',1,21,'sequencia'],
    ['fruteiraReal','FRUTEIRA',2,31,'frutas'],
    ['lavadora','LAVADORA',1,23,'guardar'],
    ['telescopio','TELESCÓPIO',1,26,'estrelas'],
    ['cavalinho','CAVALINHO',2,28,'bichos'],
    ['teatrinho','TEATRINHO',2,32,'silabas'],
    ['ninho','CASINHA DE PÁSSAROS',1,29,'bichos'],
    ['piquenique','PIQUENIQUE',1,19,'contas'],
    ['cestaPiscina','CESTA DE PRAIA',1,19,'bolhas'],
    ['coroaReal','TAPETE REAL',3,47],
    ['lunar','TAPETE DA LUA',3,46],
    ['paleta','TAPETE DE TINTAS',3,44],
    ['madreperola','TAPETE DE CONCHA',2,32],
    ['folhinha','TAPETE DE FOLHA',2,32]
  ].map(([id,n,w,size,game],i)=>[id,{n,w,size,game,frame:i+10,rug:i>=10}]));
  const dressing=id=>id==='guardaroupa'||id==='penteadeira';
  function decorate(S,items,occ,from18){
    for(const [id,o] of Object.entries(details)){
      items[id]={n:o.n,w:o.w,h:o.rug?o.w:1,b:o.rug?0:1,flat:o.rug,s:'casa',p:o.rug?2:3};
      if(o.game)actions[id]=o.game;
    }
    if(S.decor19)return;
    // Não deslocar objetos nem cobrir passagens ou caixas de quem já jogava.
    const grant=id=>S.inv[id]=(S.inv[id]||0)+1;
    const places=[
      ['penteadeira',9,5],['joias',15,3],['joias',22,3],
      ['coroaReal',14,7],['coroaReal',21,7],
      ['fruteiraReal',27,5],['folhinha',35,5],
      ['lavadora',49,6],['madreperola',46,6],
      ['telescopio',1,19],['lunar',4,18],
      ['cavalinho',15,20],['teatrinho',22,17],['paleta',18,19],
      ['ninho',36,16],['piquenique',29,19],['folhinha',30,20],
      ['cestaPiscina',49,18],['madreperola',40,20]
    ];
    for(const [id,gx,gy] of places){
      const {w,h,flat}=items[id];
      let open=true;
      for(let x=gx;x<gx+w;x++)for(let y=gy;y>gy-h;y--){
        if(reserved(x,y+(y>=11?-11:11))||S.castleItems.some(o=>occ(o,x,y))||
           S.boxes.some(b=>b.scope==='casa'&&b.gx===x&&b.gy===y))open=false;
        // Numa casa salva, não fechar um vão entre outros móveis.
        if(!flat&&from18&&S.castleItems.some(o=>items[o.id]?.b&&
          (occ(o,x-1,y)||occ(o,x+1,y)||occ(o,x,y-1)||occ(o,x,y+1))))open=false;
      }
      if(open)S.castleItems.push({id,gx,gy,rot:0});
      else grant(id);
    }
    for(const id of ['madreperola','coroaReal','paleta','lunar','folhinha'])grant(id);
    S.decor19=true;
  }

  // Os enfeites fixos são compostos junto com a textura do ambiente.
  const walls={
    quarto:[7,0,8,1,8,0,7],trono:[8,0,2,0,8],cozinha:[7,3,0,9,1],
    banho:[8,0,4,0,7],biblioteca:[7,8,5,8,7],brinquedos:[8,0,6,0,8],
    boutique:[7,8,2,8,0],moveis:[1,8,0,7,8],floricultura:[7,7,0,7,7],
    doceria:[9,8,1,8,9],pomar:[7,0,3,0,7],bombons:[9,0,2,0,9],
    estufa:[7,4,0,4,7],sucos:[3,7,0,7,3],gelato:[9,4,6,4,9],
    venda:[3,8,1,8,3],cogumelo:[7,8,5,8,7],arvore:[0,7,6,7,0],
    conservatorio:[8,5,2,5,8],casinha:[7,4,6,5,7],escola:[5,0,1,0,5],galinheiro:[7,3,1,3,7]
  };
  const runners={boutique:20,moveis:24,floricultura:24,doceria:23,estufa:24,
    bombons:20,pomar:24,sucos:22,gelato:23,casinha:22,escola:21,conservatorio:21,
    venda:20,cogumelo:21,arvore:24,galinheiro:24};
  function finishRoom(c,id,width,stamp){
    const wall=walls[id];
    if(!wall)return;
    c.save();c.scale(2,2);
    // Boiserie com filetes de luz e sombra junto ao rodapé.
    c.fillStyle='#73374738';c.fillRect(0,31,width,2);
    c.fillStyle='#fffbcb9c';c.fillRect(0,30,width,.7);
    const sizes=[27,15,23,19,17,19,19,16,13,20];
    const xs=id==='trono'?[16,58,96,134,176]:null;
    wall.forEach((frame,i)=>{
      const x=xs?xs[i]:16+(width-32)*i/(wall.length-1),s=sizes[frame];
      if(frame===8||frame===2){
        const light=c.createRadialGradient(x,12,1,x,12,16);
        light.addColorStop(0,'#fff1a2bb');light.addColorStop(1,'#ffdd8c00');
        c.fillStyle=light;c.fillRect(x-16,0,32,30);
      }
      stamp(c,'detalhes',frame,Math.round(x),frame===0?29:frame===7||frame===2||frame===6?3+s:15+s/2,s,s,i>=wall.length/2);
    });
    if(runners[id])stamp(c,'detalhes',runners[id],width/2,103,53,41);
    c.restore();
  }
  function water(c,t){
    for(const x of [756,767]){
      c.fillStyle='#688599';c.fillRect(x,219,3,22);
      c.fillStyle='#f9ffff';c.fillRect(x+.5,219,1,20);
      c.fillStyle='#bdedff';c.fillRect(x-1,218,4,2);
    }
    for(const y of [226,231,236]){
      c.fillStyle='#699bac';c.fillRect(758,y,10,2.5);
      c.fillStyle='#d8ffff';c.fillRect(758,y,10,1);
    }
    for(let i=0;i<8;i++){
      const u=(t*.38+i*.127)%1;
      c.strokeStyle='rgba(241,255,255,'+(1-u)*.9+')';
      c.lineWidth=.6;c.beginPath();
      c.ellipse(668+Math.sin(i*6.9)*9,275-u*24,1+u*1.5,1+u*1.5,0,0,7);c.stroke();
    }
  }
  const initial=[
    ['geladeira',26,2],['fogao',29,2],['pia',32,2],['louceiro',34,2],['bancada',35,8],
    ['banheira',40,3],['lavabo',43,2],['toalhas',46,2],['vaso',49,3],['cesto',48,7],['planta',40,8],['tapeteazul',43,5],
    ['livros',1,13],['livros',3,13],['livros',8,13],['globo',10,14],['poltrona',2,16,1],['piano',7,16],['harpa',10,19],
    ['fliper',14,13],['casinhaD',16,13],['caixaT',19,14],['tenda',22,14],['cavalete',15,17],['trem',21,19],['pufe',17,18],['ursinho',23,19],
    ['pergolado',27,15],['jardineira',34,14],['ombrelone',30,17],['espreguicadeira',34,18],['jardineira',27,20],
    ['boia',39,17],['espreguicadeira',42,20],['espreguicadeira',46,20],['jardineira',48,13]
  ];
  function furnish(S,items,occ){
    furnishings.forEach(([id,n,w],i)=>{items[id]={...items[id],n,w,b:1,s:'casa',p:2+i%4}});
    for(const r of rooms)if(!S.rooms[r.id])S.rooms[r.id]={wall:r.wall,floor:r.floor};
    if(S.palace18)return;
    S.palace18=true;
    for(const [id,gx,gy,rot=0] of initial){
      const busy=Array.from({length:items[id].w||1},(_,q)=>gx+q).some(x=>
        S.castleItems.some(o=>occ(o,x,gy))||S.boxes.some(o=>o.scope==='casa'&&o.gx===x&&o.gy===gy));
      if(!busy)S.castleItems.push({id,gx,gy,rot});
      else S.inv[id]=(S.inv[id]||0)+1;
    }
    for(const id of ['poltrona','pufe','cadeira','jardineira','globo','cavalete','harpa'])S.inv[id]=(S.inv[id]||0)+1;
  }
  function draw(c,getRoom,stamp,t,view){
    Arquitetura.palace(c,rooms,getRoom,stamp,t,view,water,passages);
  }
  return {water,guide,openings,passage,passages,doorway,relocate,details,dressing,decorate,finishRoom,rooms,index,room,wall,reserved,inWater,furnish,furnishings,actions,draw};
})();
if(typeof module!=='undefined')module.exports=Palacio;
