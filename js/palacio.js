/* Cada cômodo usa coordenadas fixas. A ala original mantém a posição dos itens salvos. */
const Palacio=(()=>{
  const rooms=[
    ['quarto','QUARTO','🛏️',0,0,0,0],['trono','TRONO','👑',13,0,1,5],
    ['cozinha','COZINHA','🍰',26,0,3,1],['banho','BANHEIRO','🫧',39,0,4,2],
    ['biblioteca','BIBLIOTECA','📚',0,11,2,3],['brinquedos','BRINQUEDOS','🧸',13,11,5,4],
    ['quintal','QUINTAL','🌳',26,11,4,0],['piscina','PISCINA','🛟',39,11,2,2]
  ].map(([id,n,i,x,y,wall,floor])=>({id,n,i,x,y,wall,floor}));
  const index=Object.fromEntries(rooms.map(r=>[r.id,r]));
  function room(x,y){return rooms[(y>=10.5?4:0)+Math.min(3,Math.max(0,Math.floor((x+.5)/13)))];}
  function inWater(x,y){return ((x-44.5)/4.4)**2+((y-16.45)/2.55)**2<1;}
  function passage(x){return [5,6,31,32,44,45].includes(x)}
  function wall(x,y){
    if(y>=10&&y<=12)return !passage(x);
    if(y>12&&inWater(x+.5,y+.5))return true;
    if(x===12||x===25||x===38&&y<10)return ![6,7,17,18].includes(y);
    return false;
  }
  function reserved(x,y){
    return wall(x,y)||y<2||y>=10&&y<=12||passage(x)&&(y===9||y===13)||
      ((x%13===0||x%13>=11)&&[6,7,17,18].includes(y))||
      x===8&&y===7||((x===18||x===19)&&y===8);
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
  function draw(c,getRoom,stamp,t){
    const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
    const pill=(x,y,w,h,r,col)=>{
      c.fillStyle=col;c.beginPath();
      if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);
      c.fill();
    };
    const line=(x,y,rx,ry,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()};
    const outline=(x,y,w,h,r)=>{
      pill(x-4,y-2,w+8,h+9,r+3,'#482d47');pill(x-3,y-3,w+6,h+7,r+2,'#a76a65');
      pill(x-2,y-2,w+4,h+4,r+1,'#ffda99');pill(x-1,y-1,w+2,h+2,r,'#8c5158');
    };
    // Moldura de carvalho, colunas e vãos em arco para as alas do palácio.
    for(const r of rooms.slice(0,6)){
      const x=r.x*16,y=r.y*16;
      c.save();c.translate(x,y);outline(0,0,192,160,13);
      c.beginPath();if(c.roundRect)c.roundRect(0,0,192,160,12);else c.rect(0,0,192,160);c.clip();
      c.drawImage(getRoom(r.id),0,0,192,160);
      rect(0,0,192,3,'#a96b64');rect(0,1,192,1,'#ffdc96');
      for(const u of [4,180]){
        rect(u,2,8,32,'#925367');rect(u+1,3,6,29,'#ffe5c3');rect(u+2,4,2,27,'#fff7dc');
        for(const v of [3,29]){rect(u-1,v,10,3,'#bf7853');rect(u-1,v+.5,10,1,'#ffe7a3')}
      }
      if(r.id==='trono'){
        for(const k of [30,159]){
          rect(k-9,3,18,24,'#974260');rect(k-8,3,16,23,'#ca526a');
          for(let u=-8;u<9;u++)rect(k+u,26,1,7-Math.abs(u)*.7,'#ebb867');
          c.fillStyle='#ffe8a8';c.font='bold 13px serif';c.textAlign='center';c.fillText('♛',k,20);
        }
      }
      c.restore();
    }
    const X=26*16,Y=11*16;
    outline(X,Y,400,160,26);
    pill(X,Y,400,160,25,'#86bb79');pill(X+3,Y+3,394,154,23,'#b8dc89');
    for(let i=0;i<260;i++){
      const x=X+11+(i*137%375),y=Y+10+(i*61%138);
      rect(x,y,2,.75,i%3?'#93c678':'#e4ef98');
      if(i%8===0){rect(x,y-1,1,2,'#fff3bb');rect(x-1,y,3,1,'#fff4f8')}
    }
    for(let j=0;j<11;j++)pill(X+86+j*15,Y+91+Math.sin(j*.6)*5,14,10,4,j%2?'#f1d5aa':'#ffe5bf');
    for(let j=0;j<7;j++)pill(X+86,Y+11+j*12,14,10,4,'#ffe0b8');
    const cx=44.5*16,cy=16.45*16;
    for(const [d,col]of [[9,'#78aa70'],[7,'#b67763'],[6,'#fff2cb'],[2,'#ddaa8a'],[1,'#59acad'],[0,'#9df4ed'],[-4,'#66dbe5'],[-9,'#47bcd6']]){
      line(cx,cy,70+d,41+d,col);
    }
    for(let i=0;i<33;i++){
      const a=i*6.283/33;rect(cx+74*Math.cos(a),cy+45*Math.sin(a),1.5,1.5,'#da997f');
      const u=Math.sin(i*51)*51,v=Math.cos(i*31)*31;
      if((u/60)**2+(v/37)**2<1){
        const xx=cx+u+Math.sin(t+i)*2;
        rect(xx,cy+v,4+i%5,.6,i%2?'#baffff':'#77e6f3');rect(xx+1,cy+v-.5,2,.5,'#ebfffd');
      }
    }
    stamp(c,'moveis',23,cx+22+Math.sin(t)*3,cy+7+Math.sin(t*2)*1.3,19,19);
    for(const k of [421,479,536,608,781])stamp(c,'natureza',3,k+9,194,34,44);
    for(const x of [12,25,38])for(const y of x===38?[0]:[0,11]){
      const u=x*16,v=y*16;
      pill(u-1,v-3,18,163,5,'#693e4c');pill(u+1,v-2,14,160,4,'#ffce9b');
      rect(u+4,v,7,156,'#f4b585');rect(u+5,v,2,153,'#fff2cf');
      rect(u-2,v+96,20,32,'#c38a66');
      for(let j=0;j<6;j++)rect(u-2,v+96+j*5,20,1,'#ffdb9e');
      for(const dy of [0,90,128,153]){pill(u-2,v+dy,20,7,2,'#8f5145');pill(u-1,v+dy,18,5,2,'#ffd38f')}
    }
    for(const x of [5,31,44]){
      const u=x*16;
      rect(u-1,156,34,54,'#895056');rect(u,156,32,54,'#e3b788');
      rect(u+3,156,26,54,'#a44269');rect(u+5,156,22,54,'#e9ae63');rect(u+6,156,20,54,'#ce5774');
      for(const v of [u-5,u+32]){pill(v,157,5,52,2,'#8f5155');rect(v+1,158,2,50,'#ffda99')}
      stamp(c,'natureza',14,u+16,205,43,42);
    }
  }
  return {rooms,index,room,wall,reserved,inWater,furnish,furnishings,actions,draw};
})();
if(typeof module!=='undefined')module.exports=Palacio;
