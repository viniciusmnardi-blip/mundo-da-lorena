// Executa o próprio jogo em memória. O canvas simulado valida chamadas e colisões, não a aparência.
const suite=require('node:test');
const vm=require('vm'),fs=require('fs');
const noop=()=>{}, callbacks=[], intervals=[], timers=[], ids={};
class Elem{
  constructor(){
    this.classList={toggle:noop,contains:()=>false,add:noop,remove:noop};
    this.style={setProperty:noop};this.dataset={};this.children=[];
    this.height=100;this.width=200;this.isConnected=true;
    this.open=false;this.hidden=false;
  }
  set innerHTML(s){this.children=[];this.html=s}
  get innerHTML(){return this.html||""}
  insertAdjacentHTML(){}
  cloneNode(){return new Elem()}
  appendChild(el){this.children.push(el);return el}
  append(...els){this.children.push(...els)}
  prepend(el){this.children.unshift(el)}
  insertBefore(el){this.children.push(el)}
  getBoundingClientRect(){return {top:240,left:30,width:300,height:300}}
  getContext(){return c}
  addEventListener(){}
  showModal(){this.open=true}
  close(){this.open=false}
  querySelector(s){return ids[s]??=new Elem()}
  querySelectorAll(){return []}
  focus(){}
  setAttribute(k,v){this[k]=v}
  remove(){}
}
const c=new Proxy({measureText:()=>({width:14}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(a,b,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(self,k)=>self[k]??noop});
const document=new Elem();document.createElement=()=>new Elem();document.createElementNS=document.createElement;document.body=new Elem();document.head=new Elem();document.documentElement=new Elem();
const context={document,ImageData:Elem,devicePixelRatio:2.75,innerWidth:390,innerHeight:844,performance,crypto,TextEncoder,Image:Elem,navigator:{},localStorage:{setItem:noop,getItem:()=>null},setTimeout:(f,ms)=>timers.push({f,ms}),clearTimeout:noop,setInterval:f=>intervals.push(f),clearInterval:noop,requestAnimationFrame:f=>callbacks.push(f),addEventListener:noop,console};
context.window=context;
const read=n=>fs.readFileSync(n,'utf8');
vm.createContext(context);
for(const f of ['js/planta51.js','js/guia47.js','js/vida36.js','js/bairro.js','js/vila40.js','js/progresso.js','js/mesa42.js','js/tela48.js','js/polir51.js','js/sons52.js','js/paleta52.js','js/falas.js','js/locucao.js','js/volume.js','js/vilapoly.js','js/bonecos.js','js/objetos.js','js/cenas52.js','js/vale.js','js/fazenda.js','js/pilotos.js','js/motor52.js','js/cabine52.js','js/bancada.js','js/padaria.js','js/banho42.js','js/autos43.js','js/amigos43.js','js/drift46.js','js/garagem46.js','js/herois46.js','js/novos47.js','js/acervo52.js','js/mundos52.js','js/desafios48.js','js/partida48.js','js/diario47.js','js/cuidados.js','js/roupas52.js','js/historias.js','js/obra.js','js/gente52.js','js/bosque44.js','js/missoes.js','js/oficinas29.js','js/familia.js','js/passeios.js','js/arquitetura.js','js/estradas.js','js/parque.js','js/quintais.js','js/recantos51.js','js/ludoteca.js','js/pedidos51.js','js/aquario51.js','js/colecoes51.js','js/arte.js','js/palacio.js','js/orienta50.js','js/ceu.js','js/amigo50.js','js/noite50.js','js/fonte50.js','js/janelas.js','js/interiores.js','js/vila.js','js/paisagem.js','js/rotina.js','index.html']){
  const code=f.endsWith('html')?read(f).split('<script>')[1].split('</script>')[0].replace('routine=Rotina.mount({','window.test={Planta51,fishingZone,outing:()=>outing45,walkThere45,nextNew45,catalogo30,portrait43,npcPortrait,drawTitle,CAPA,Familia,venues,rotas43:{FORAGE,GBOX_SPOTS,RESERVED,BLOCK,SIGNS,TREES,treeIndex},say,pocket29,neighbors41,chooseFriend41,Estrada41,follow41,endRide41,watching:()=>watching41,Vila40,encomendas40,openSelection40,STATIC,drawNpc,wings38,queueSize38,trails37,progress37,tours37,trip37,nextTrip37,misturas36,preparar36,track36,vida36,dragTo,cancelDrag,moving:()=>dragPlaced,enterShop,startMusic,stopMusic,soften35,title:v=>{const old=titleOff;if(v!=null)titleOff=v;return old},resetAudio:()=>{song35=null},Bairro,agenda,sampleCastle,pocketTravel29,meet29,shopTalk,zone29,Ceu,fieldAct,Familia,Oficinas29,badTry,session:()=>G2,Progresso,progress,save,defaultState,GOODS,CROPS,SWEETS,ROOMS,DEFLOOK,PAINTS,MW,MH,Interiores,roomParts,roomPick,SHOPS,Vista,Quintais,fw,fh,snapInto,album25,earn25,trilha25,presentes25,openAlbum25,finishGame,REGIONS,street,streetTarget,Passeios,Vale,farmTarget,FENCE,gates23,Parque,swimming,swimmable,counterStaff42,placedAt,gardenFrame42,assignBoxes,drawItem,talkTarget,shore23,useTarget,speed,resize,closeModal,setZoom,openSky22,paintSky22,panes22,w2s,s2w,weather:()=>weather,cam:()=>[camX,camY,VW,VH,scene],brinquedos21,S,ITEMS,openDress,drawDressPreview,openBoutique,modelos19,vestir19,provar19,trajeAtual,pose18,occ,canPlace,keys,sky,update,Palacio,rotatePiece,SEATS,sitOn,standUp,lorena18,folhas18,openGame,exitInterior,updatePlayer,IM2,A2,icons17,BUILD,P,findPath,terrainPreview,NPCS,targetAt,handleTap,roomCv13,renderUI,render,sinais,updateCam,blocked,move:(sc,x,y,shop)=>{scene=sc;shopId=shop;P.fx=x+.5;P.fy=y+.5;setPix();updateCam()},Vila,restScene,openConfig,openGamesMenu,GAMES,loop,closeScreen,clearControls,tilePixels,goTo,goNear,cancelRoute,fishFromShore,pullFish,stopFishing,updateFish,fieldAct,findFront,treeCovers,recoverHeld,liftItem,dropCarry,numOpts,gameBack,setSide,changing:()=>changingRoom,fish:()=>FISH};routine=Rotina.mount({'):read(f);
  vm.runInContext(code,context,{filename:f});
}
vm.runInContext('globalThis.__retratos=Retratos48;globalThis.__partida=Partida48;globalThis.__bairro=Bairro',context);
const {test,__lorena:game}=context;
const {S,IM2,A2,icons17,BUILD,P,findPath,terrainPreview,NPCS,targetAt,handleTap,roomCv13,renderUI,render,sinais,updateCam,blocked,move,Vila,restScene}=test;
for(const [cols,w,h,img] of Object.values(test.folhas18))img.naturalWidth=img.width=cols*w;
for(const k in IM2){
 const im=IM2[k];if(!fs.existsSync(im.src))continue;
 im.ok=1;[im.width,im.height]=A2[k];im.onload();
}
icons17.naturalWidth=896;ids['#play'].onclick(); S.tut=2;
const assert=require('node:assert/strict');
const runTimer=ms=>{const i=timers.findIndex(o=>o.ms===ms);assert.ok(i>=0, 'timer '+ms);timers.splice(i,1)[0].f()};
suite('As 24 entradas podem ser usadas pelas setas, em ambos os sentidos',()=>{
assert.equal(BUILD.length,24);
for(const b of BUILD){
 let [x,y]=b.door;
 move('world',x,y+1);
 assert.equal(blocked(x,y),false,b.id);
 assert.ok(findPath(42,13,(u,v)=>u===x&&v===y),b.id);
 assert.equal(targetAt((x+.5)*16,(y+.5)*16,x,y,false)?.lbl,'ENTRAR',b.id);
 test.keys.ArrowUp=true;
 for(let i=0;i<45;i++)test.updatePlayer(.02);
 assert.equal(timers.filter(e=>e.ms===205).length,1,b.id);
 runTimer(205);runTimer(80);
 assert.equal(P.fy,b.id==='castelo'?19.5:b.id==='autos'?7.5:6.5,b.id+' in');
 render();test.keys.ArrowDown=true;
 for(let i=0;i<45;i++)test.updatePlayer(.02);
 runTimer(205);runTimer(80);assert.equal(Math.floor(P.fx),x,b.id+' out');
 assert.ok(P.fy>y,b.id+' out');
}
});
suite('Os quatro ambientes têm caminhos a partir da entrada',()=>{
move('castle',18,19);
for(const room of test.Palacio.rooms){
 const path=findPath(18,19,(x,y)=>x>=room.x&&x<room.x+12&&y>=room.y0&&y<=room.y1);
 assert.ok(path,room.id);move('castle',room.x+5,room.y+7);render();
}
// O salão liga a entrada ao trono. Entre os cômodos da frente e do fundo há parede.
for(const x of [2,5,8,30,33,36])assert.equal(blocked(x,12),true,x+',12');
assert.ok(findPath(18,19,(x,y)=>x>=17&&x<=20&&y===6));
for(let y=6;y<=20;y++)assert.equal(blocked(17,y)&&blocked(20,y),false,'passadeira livre em '+y);
});
suite('Câmera da vila • o toque volta ao mesmo lugar e as 24 portas recebem o toque na folha',()=>{
 for(const b of BUILD){
   const [x,y]=b.door;move('world',x,y+1);
   const foot=test.w2s((x+.5)*16,y*16);
   const floor=test.s2w(foot.x,foot.y);
   assert.ok(Math.abs(floor.x-(x+.5)*16)+Math.abs(floor.y-y*16)<1e-7,b.id);
   const door=test.w2s((x+.5)*16,y*16,10);
   const q=test.s2w(door.x,door.y);
   const action=targetAt(q.x,q.y,Math.floor(q.x/16),Math.floor(q.y/16),false);
   assert.deepEqual(action?.door,b.door,b.id);
 }
});
suite('Todos os cômodos têm porta para o salão, nos dois sentidos',()=>{
 const p=test.Palacio;
 assert.equal(p.rooms.length,5);
 assert.deepEqual([...p.openings].map(o=>o[2]).sort(),['banho','casal','cozinha','quarto']);
 for(const [x,y,id] of p.openings){assert.equal(p.room(Math.floor(x)+(x<20?-1:1),y).id,id);assert.equal(p.room(Math.floor(x)+(x<20?1:-1),y).id,'trono')}
 for(const id of ['biblioteca','brinquedos','quintal','piscina'])assert.equal(p.index[id],undefined);
 for(const [x,y]of [[12,7],[12,8],[25,7],[25,8],[12,17],[12,18],[25,17],[25,18]])for(const s of [-1,1]){
   move('castle',x+s,y);test.cancelRoute();
   const a=targetAt(x*16+8,y*16+8,x,y,false);assert.equal(a.lbl,'PASSAR');a.run();
   for(let i=0;i<85&&P.path.length;i++)test.updatePlayer(.04);
   assert.equal(Math.floor(P.fx),x-s,x+','+y);
 }
});
suite('Móveis antigos, caixas e quantidades sobrevivem à mudança da planta',()=>{
 const state={castleItems:[{id:'cadeira',gx:5,gy:2},{id:'pufe',gx:17,gy:15}],boxes:[{scope:'casa',gx:1,gy:5}],inv:{}};
 const migrate=()=>test.Palacio.relocate(state,test.ITEMS,test.occ,test.fw,test.fh);
 migrate();assert.equal(state.boxes[0].gy,16);assert.equal(state.castleItems.length,1);
 assert.equal(state.inv.pufe,1);
 const novo=()=>test.Palacio.salao(state,test.ITEMS,test.occ,test.fw,test.fh);assert.equal(novo(),true);
 for(const it of state.castleItems)assert.equal(test.Palacio.reserved(it.gx,it.gy),false,it.id);
 assert.equal(state.castleItems.filter(i=>i.id==='cadeira').length,1);assert.equal(novo(),false);
 const snapshot=JSON.stringify(state);migrate();assert.equal(JSON.stringify(state),snapshot);
});
suite('Quintais • as atividades têm minijogo, alvo e acesso desde a praça',()=>{
 move('world',42,13);
 for(const [x,y,id,game,label]of test.Quintais.activities){
   assert.ok(test.GAMES[game],id);assert.equal(blocked(x,y),true,id);
   assert.equal(targetAt(x*16+8,y*16+10,x,y,false)?.lbl,label,id);
   assert.ok(findPath(42,13,(u,v)=>Math.abs(x-u)+Math.abs(y-v)===1),id);
 }
});

suite('Giros preservam os móveis e orientam a personagem sentada',()=>{
move('castle',18,19);
for(const it of S.castleItems.filter(it=>test.SEATS[it.id]||it.id==='cama')){
 const {gx,gy,rot}=it;
 for(let i=0;i<4;i++){
  assert.ok(test.rotatePiece(S.castleItems,it),it.id);
  if(test.SEATS[it.id]){test.sitOn(it,it.gx);assert.equal(test.pose18(0,false,null,0),[15,16,17,16][it.rot]);render();test.standUp()}
 }
 Object.assign(it,{gx,gy,rot});
}
assert.equal(test.canPlace('cadeira',18,20),false);
assert.equal(test.canPlace('sofa',31,12),false);
assert.equal(test.canPlace('cadeira',44,5),false);
});
suite('As 75 atividades iniciam, com no máximo duas rodadas ou três pares',()=>{
 assert.equal(Object.keys(test.GAMES).length,75);
 for(const [id,g] of Object.entries(test.GAMES)){
   assert.ok(g.rounds>0&&g.rounds<=(id==='memoria'?3:2),id);
   test.openGame(id);test.closeScreen();
 }
});
suite('O ritual usa as novas poses em todas as etapas',()=>{
 for(const i of [0,2,3,5,6,7])restScene(c,i,null);
});
suite('O clima volta ao sol antes de outro evento e não se repete em seguida',()=>{
 const sky=require('../js/ceu').create(()=>0);
 assert.equal(sky.update(239).event,'sol');
 assert.equal(sky.update(1).event,'chuva');
 assert.equal(sky.update(6).mix,1);
 assert.equal(sky.update(49).event,'sol');
 assert.equal(sky.update(299).event,'sol');
 assert.equal(sky.update(1).event,'petalas');
});

suite('Provador sem débito, compra única com moedas e os 21 modelos do guarda-roupa',()=>{
 const L=S.looks.lorena,old={...L},stars=S.stars;
 const owned={...S.owned};
 S.char='lorena';
 test.openDress();
 assert.equal(ids['#dopts'].children[0].children.length,1);
 test.closeScreen();move('shop',4,6,'boutique');test.openBoutique();
 ids['#sgrid'].children[2].onclick();assert.equal(S.stars,stars);assert.notEqual(L.traje,'lua');
 ids['#back32'].onclick();assert.notEqual(L.traje,'lua');
 ids['#sgrid'].children[2].onclick();const buy=ids['#buy32'].onclick;buy();buy();
 assert.equal(S.stars,stars-5);assert.equal(L.traje,'lua');assert.ok(S.owned['traje:lua']);
 ids['#sgrid'].children[2].onclick();ids['#buy32'].onclick();assert.equal(S.stars,stars-5);
 for(const [k,v] of test.modelos19())S.owned[k+':'+v]=true;
 S.owned['dressColor:rosa']=true;S.stars=stars;L.dressColor='rosa';
 test.openDress();
 const looks=test.modelos19();
 assert.equal(looks.length,21);
 const frames=new Set();
 for(const [i,[key,id,price]] of looks.entries()){
   assert.equal(price>0,i!==0);
   ids['#dopts'].children[0].children[i].onclick();
   assert.equal(test.trajeAtual(L),id);
   assert.equal(S.stars,stars);
   assert.equal(L.dressColor,'rosa');
   const sheet=test.folhas18[id];
   if(i>=7){assert.ok(vm.runInContext("Bonecos.person('lorena',window.test.S.looks.lorena)",context).w>5);continue}
   const buf=fs.readFileSync(sheet[3].src);
   assert.equal(buf.toString('ascii',8,12),'WEBP');
   assert.equal(buf.toString('ascii',12,16),'VP8X');
   assert.equal(buf.readUIntLE(24,3)+1,5*112);
   assert.equal(buf.readUIntLE(27,3)+1,5*108);
   for(let p=0;p<25;p++)frames.add(test.lorena18(L,p+100,0));
   test.drawDressPreview();
 }
 assert.equal(frames.size,175);
 assert.equal(test.provar19(L,'dressColor','branco').traje,'lorena');
 assert.equal(L.traje,'capa');
 ids['#dtabs'].children[1].onclick();ids['#dopts'].children[0].children[1].onclick();
 assert.equal(test.trajeAtual(L),'lorena');
 assert.equal(test.trajeAtual({traje:'inexistente'}),'lorena');
 test.closeScreen();move('shop',4,6,'boutique');test.openBoutique();ids['#sgrid'].children[2].onclick();
 ids['#buy32'].onclick();assert.equal(L.traje,'lua');assert.equal(S.stars,stars);
 S.looks.lorena=old;S.owned=owned;
});
suite('Mobília e tapetes extras têm acesso, atividades válidas e espaço livre nas passagens',()=>{
 move('castle',18,19);
 const p=test.Palacio;
 for(const [id,d] of Object.entries(p.details)){
  const it=S.castleItems.find(o=>o.id===id);
  if(d.game)assert.ok(test.GAMES[d.game],d.game);
  if(!it){assert.ok(S.inv[id]>0,id);continue}
  for(let x=it.gx;x<it.gx+test.fw(it);x++)for(let y=it.gy;y>it.gy-test.fh(it);y--){
   assert.equal(p.reserved(x,y),false,id);
   assert.equal(blocked(x,y),!d.rug,id);
  }
  if(!d.rug){
    assert.ok(findPath(18,19,(x,y)=>Math.abs(x-it.gx)+Math.abs(y-it.gy)===1),id);
    const action=targetAt(it.gx*16+8,it.gy*16+8,it.gx,it.gy,true);
    assert.equal(action?.lbl,id==='penteadeira'?'ROUPAS':'JOGAR',id);
  }
 }
});
suite('Móveis do castelo olham para dentro do cômodo e todos podem ser alcançados',()=>{
 move('castle',18,19);
 for(const it of S.castleItems){
  const o=test.ITEMS[it.id],r=test.Palacio.room(it.gx,it.gy);if(o.flat)continue;
  const w=test.fw(it),h=test.fh(it);
  assert.ok(it.gx>=r.x&&it.gx+w<=r.x+12&&it.gy<=r.y1&&it.gy-h+1>=r.y0,it.id+' dentro do cômodo');
  assert.ok(findPath(18,19,(x,y)=>x>=it.gx-1&&x<=it.gx+w&&y>=it.gy-h&&y<=it.gy+1),it.id+' com acesso');
  for(const q of S.castleItems)if(q!==it&&!test.ITEMS[q.id].flat)
   for(let x=it.gx;x<it.gx+w;x++)for(let y=it.gy;y>it.gy-h;y--)assert.equal(test.occ(q,x,y),false,it.id+' x '+q.id);
 }
 const ids=(id,sala)=>S.castleItems.filter(i=>i.id===id&&test.Palacio.room(i.gx,i.gy).id===sala);
 for(const [id,sala] of [['fogao','cozinha'],['pia','cozinha'],['geladeira','cozinha'],['banheira','banho'],['vaso','banho'],['lavadora','banho'],['estante','quarto']])
  for(const it of ids(id,sala))assert.ok(it.rot===1&&it.gx===test.Palacio.index[sala].x||!it.rot&&it.gy-test.fh(it)+1===test.Palacio.index[sala].y0,id+' encostado na parede');
});
suite('A ampliação de uma casa salva mantém móveis e caixas e é aplicada uma única vez',()=>{
 const s={castleItems:[{id:'cadeira',gx:9,gy:5}],boxes:[{scope:'casa',gx:1,gy:19}],inv:{},palace18:true};
 test.Palacio.decorate(s,test.ITEMS,test.occ,true);
 assert.equal(s.castleItems[0].id,'cadeira');
 assert.equal(s.inv.penteadeira,1);
 assert.equal(s.inv.telescopio,1);
 const before=JSON.stringify(s);
 test.Palacio.decorate(s,test.ITEMS,test.occ,true);
 assert.equal(JSON.stringify(s),before);
});

suite('Cinco níveis de zoom distintos e previsíveis com tela em pé, deitada e em alta densidade',()=>{
 for(const [w,h] of [[320,640],[640,320],[390,844],[844,390],[1920,1080]]){
  for(const d of [1,1.5,2,2.75]){
   const steps=[0,1,2,3,4].map(i=>test.tilePixels(w,h,d,i,true));
   assert.ok(steps.every((p,i)=>Number.isInteger(p)&&(!i||p>steps[i-1])));
   assert.ok(steps[2]/d<=Math.min(w,h)/8);
   assert.ok(steps.at(-1)/d<=Math.min(w,h)/6);
  }
 }
});
suite('Andar na brinquedoteca na coluna da porta do trono não dispara a saída',()=>{
 move('castle',18,4);test.keys.ArrowDown=true;
 for(let i=0;i<10;i++)test.updatePlayer(.03);
 assert.equal(test.changing(),false);test.clearControls();
});
suite('Um caminho inválido não teleporta, não interage de longe e cancela a conversa antiga',()=>{
 move('world',42,13);let fired=0;
 test.goTo(42,15,()=>fired++);
 assert.ok(P.path.length);NPCS[0].talk=999;
 test.goNear(-5,-5,()=>fired++);
 assert.equal(fired,0);assert.equal(P.path.length,0);assert.equal(P.cb,null);
 assert.ok(NPCS[0].talk<1);
 assert.match(ids['#toast'].textContent,/caminho/);
 test.goTo(42,15,()=>fired++);test.setSide(true);test.setSide(false);
 for(let i=0;i<40;i++)test.updatePlayer(.03);
 assert.equal(fired,0);assert.equal(P.fy,13.5);
});
suite('Analógico filtra o repouso e o desvio lateral e mantém a caminhada até perder o toque',()=>{
 move('world',42,13);const joy=ids['#joy'];joy.setPointerCapture=noop;
 const touch=(x,y,pointerId=1)=>({clientX:x,clientY:y,pointerId,preventDefault:noop});
 joy.onpointerdown(touch(181,392));test.updatePlayer(.04);assert.equal(P.fy,13.5);
 joy.onpointermove(touch(203,523));for(let i=0;i<7;i++)test.update(.04);const dx=P.fx-42.5,dy=P.fy-13.5;
 assert.ok(Math.abs(dx*Math.cos(test.Vista.angle)-dy*Math.sin(test.Vista.angle))<.001,'analógico vertical deve andar para baixo na tela');
 assert.ok(Math.hypot(dx,dy)>.55&&Math.hypot(dx,dy)<=.95);
 const prev=P.fy;joy.onpointerup(touch(200,523,2));test.update(.04);assert.ok(P.fy>prev+.105&&P.fy<=prev+.12);
 joy.onlostpointercapture(touch(200,523));const y=P.fy;test.updatePlayer(.04);assert.equal(P.fy,y);
});
suite('Uma árvore que encobre Lorena deixa a personagem visível',()=>{
 move('world',30,15);
 assert.equal(test.treeCovers({x:30,y:17},{w:48,h:64}),true);
 assert.equal(test.treeCovers({x:30,y:13},{w:48,h:64}),false);
});
suite('Tocar em água funda leva até a margem antes de pescar e permite aguardar outra mordida',()=>{
 const [x,y]=test.Planta51.pesqueiros[0];
 move('world',42,13);test.fishFromShore(52,53);assert.equal(test.fish(),null);assert.equal(P.path.length,0);
 assert.notEqual(targetAt(52.5*16,55.5*16,52,55,false)?.lbl,'PESCAR');
 assert.equal(targetAt(46.5*16,41.5*16,46,41,false)?.lbl,'NADAR');
 move('world',42,13);test.fishFromShore(x,y);assert.ok(P.path.length);assert.equal(test.fish(),null);
 for(let i=0;i<1200&&P.path.length;i++)test.updatePlayer(.04);
 const f=test.fish();assert.ok(f);
 assert.notEqual(game.G[Math.floor(P.fy)][Math.floor(P.fx)],'w');
 assert.equal(Math.hypot(f.x/16-P.fx,f.y/16-P.fy),1);
 test.pullFish();assert.equal(test.fish(),f);
 test.updateFish(.6);test.updateFish(5.1);assert.match(ids['#fishPull'].textContent,/PUXAR/);
 test.updateFish(3);assert.equal(f.phase,'bite');
 test.updateFish(.6);assert.match(ids['#fishPull'].textContent,/ESPERE/);
 test.updateFish(6);const count=S.fish;test.pullFish();assert.equal(S.fish,count+1);assert.equal(test.fish(),null);
});
suite('A horta mostra a ação da planta aos pés e confirma a colheita na mochila',()=>{
 const y=game.G.findIndex(row=>row.includes('f')),x=game.G[y].indexOf('f'),k=x+','+y;
 move('world',x,y);S.seed='morango';S.bag['s:morango']=1;test.fieldAct(x,y);
 assert.equal(test.findFront().lbl,'REGAR');
 for(let i=0;i<3;i++){
  game.interact();assert.equal(test.findFront().lbl,'ESPERAR');
  S.field[k].t-=11000;test.update(.02);assert.equal(S.field[k].st,i+1);
 }
 assert.equal(test.findFront().lbl,'COLHER');
 const count=S.bag['c:morango']||0;game.interact();assert.equal(S.bag['c:morango'],count+1);
 assert.match(ids['#toast'].textContent,/MOCHILA/);
});
suite('Cancelar o arraste preserva a posição e o inventário recupera o item uma vez',()=>{
 move('castle',18,19);const it=S.castleItems.find(i=>i.id==='penteadeira');
 const before={...it};test.liftItem({arr:S.castleItems,it});it.gx=42;test.clearControls();
 assert.deepEqual({...it},before);
 const snapshot={inv:{penteadeira:1},held20:'penteadeira'};
 test.recoverHeld(snapshot);test.recoverHeld(snapshot);assert.equal(snapshot.inv.penteadeira,2);
});
suite('Alternativas numéricas não repetem nem travam em intervalos pequenos',()=>{
 for(let n=1;n<=3;n++)assert.equal(new Set(test.numOpts(n,2)).size,3);
});
suite('O botão de ação segue o balão próximo sem executar a atividade à distância',()=>{
 test.clearControls();move('world',42,13);P.dir='down';let visits=0;
 sinais.length=0;
 sinais.push({wx:42.5*16,wy:16.5*16,d:3,title:'JOGAR',act:()=>({tx:42,ty:16,run:()=>visits++})});
 assert.equal(test.findFront()?.lbl,'JOGAR');
 game.interact();assert.equal(visits,0);assert.ok(P.path.length);
 for(let i=0;i<60;i++)test.updatePlayer(.04);
 assert.equal(visits,1);assert.ok(P.fy>=15);
 sinais.length=0;
});
suite('O Empório anuncia a venda e pede confirmação sem consumir os itens',()=>{
 move('shop',4,4,'venda');P.dir='up';const stars=S.stars;
 S.bag.ovo=1;assert.equal(test.findFront()?.lbl,'VENDER');game.interact();
 assert.match(ids['#modal'].innerHTML,/VENDER TUDO/);
 ids['#sellCancel'].onclick();assert.equal(S.bag.ovo,1);assert.equal(S.stars,stars);
});

suite('As fachadas exibem profundidade, abrem aos poucos e fecham quando Lorena se afasta',()=>{
 const villa=vm.runInContext('VilaPoly',context);
 for(const b of BUILD){
   const [x,y]=b.door,ref={id:b.id,door:b.door},perto={fx:x+.5,fy:y+1.5};
   const dia=villa.frame(b.id),noite=villa.frame(b.id,true);
   assert.ok(dia.w>40&&dia.h>40&&dia.oy>30,b.id);
   assert.notEqual(dia,noite);
   villa.draw(c,ref,0,perto,false);
   assert.ok(ref.swing>0&&ref.swing<1);
   const abertos=villa.parts(b.id,10).tris;
   assert.notDeepEqual(abertos[0],villa.parts(b.id,0).tris[0]);
   for(let i=1;i<6;i++)villa.draw(c,ref,i/10,perto,false);
   assert.equal(ref.swing,1);
   for(let i=6;i<14;i++)villa.draw(c,ref,i/10,{fx:x,fy:y+4},false);
   assert.equal(ref.swing,0);
 }
});
suite('Cada novo brinquedo abre uma atividade e as três peças iniciais estão na mochila',()=>{
 const toys=test.brinquedos21;
 assert.equal(toys.length,8);
 for(const [id,,game] of toys){
   assert.ok(test.GAMES[game]);
   assert.equal(test.Palacio.actions[id],game);
   assert.equal(test.ITEMS[id].s,'casa');
 }
 for(const id of ['robo','torre','balanca'])assert.ok(S.inv[id]>=1);
});
suite('O mapa e as capas são reconstruídos sem mudar o estado das portas',()=>{
 const swings=BUILD.map(b=>b.swing);
 move('world',42,13);
 game.openMap();assert.deepEqual(BUILD.map(b=>b.swing),swings);
 assert.equal(ids['#viagens21'].children.length,15);
 test.openGamesMenu();assert.equal((ids['#modal'].innerHTML.match(/capa21/g)||[]).length,75);
});

suite('O rosto e os pés permanecem no quadro nos cinco níveis, na vila e nas duas alas',()=>{
 const restore=[context.innerWidth,context.innerHeight,S.zoom,S.pad18];
 try{
  for(const [w,h] of [[320,568],[568,320],[360,720],[844,390],[390,844],[768,1024],[1280,720],[1920,1080],[2560,1080]]){
   context.innerWidth=w;context.innerHeight=h;test.resize();
   for(const zoom of [0,1,2,3,4]){
    S.zoom=zoom;
    for(const [sc,x,y] of [
      ['world',0,0],['world',83,53],['world',0,53],['world',83,0],['world',42,13],
      ['shop',4,6],['shop',0,2],['shop',9,7],
      ...test.Palacio.rooms.flatMap(r=>[[r.x,r.y+2],[r.x+11,r.y+9],[r.x+5,r.y+6]].map(v=>['castle',...v]))
    ]){
     move(sc,x,y,'boutique');
     const at=test.w2s(P.fx*16,P.fy*16),face=test.w2s(P.fx*16,P.fy*16,30);
     const why=[sc,x,y,zoom,w,h,face.y,at.y].join(' ');
     assert.ok(at.x>=17&&at.x<=w-17&&face.y>=59&&at.y<h-12,why);
     const hit=test.s2w(at.x,at.y);
     assert.ok(Math.abs(hit.x-P.fx*16)<.001&&Math.abs(hit.y-P.fy*16)<.001);
     if(zoom===1&&sc==='shop'&&x===4){
       const a=test.w2s(0,0),b=test.w2s(160,128);
       assert.ok(a.x>0&&a.y>=59&&b.x<w&&b.y<h-18,why);
     }
    }
   }
  }
 }finally{[context.innerWidth,context.innerHeight,S.zoom,S.pad18]=restore;test.resize()}
});
suite('As 52 janelas das lojas e do castelo mostram a paisagem e respondem ao toque',()=>{
 S.zoom=1;
 for(const b of BUILD){
   const castle=b.id==='castelo';
   move(castle?'castle':'shop',4,6,b.id);
   const panes=test.panes22();
   assert.equal(panes.length,castle?6:2);
   for(const pane of panes){
     const r=test.Palacio.index[pane.id];
     if(pane.id==='trono')assert.ok(pane.x-21>=15*16&&pane.x+21<23*16);
     if(castle)move('castle',r.x+5,r.y+6);
     assert.equal(pane.house,undefined);
     const at=test.w2s(pane.x,pane.y,pane.lift);
     assert.ok(at.x>0&&at.y>60&&at.x<context.innerWidth&&at.y<context.innerHeight);
     sinais.length=0;handleTap(at.x,at.y);
     assert.match(ids['#modal'].innerHTML,/id="sky22"/);
     test.closeModal();
   }
 }
});
suite('Chuva dentro da loja acompanha a saída, rega uma vez e respeita o relógio da horta',()=>{
 const previous=S.field,now=Date.now();
 try{
   S.field={'4,5':{st:1,w:false,t:0},'5,5':{st:1,w:true,t:now-1000},'6,5':{st:3,w:false,t:0}};
   move('shop',4,6,'boutique');
   test.sky.preview('chuva');test.update(.02);
   assert.equal(test.weather().event,'chuva');
   assert.ok(S.field['4,5'].w);assert.equal(S.field['5,5'].t,now-1000);
   assert.ok(!S.field['6,5'].w);
   S.field['4,5'].t-=11000;
   move('castle',18,18);test.update(.03);test.update(.03);
   assert.equal(S.field['4,5'].st,2);assert.equal(S.field['4,5'].w,false);
   move('world',42,13);test.update(.01);
   assert.equal(test.weather().event,'chuva');
   move('shop',4,6,'escola');
   test.sky.update(59.4);test.update(.04);
   assert.ok(test.weather().mix<.25);
   test.sky.update(.6);test.update(.01);
   assert.equal(test.sky.current(),'auto');
 }finally{S.field=previous;test.sky.preview('auto')}
});
suite('O álbum oferece três figuras, dá uma dica e só registra a resposta certa uma vez',()=>{
 move('castle',18,18);S.room='trono';S.skyStamps=[];
 const panel=ids['#answers22'];
 const old=panel.querySelectorAll;
 let buttons=[];
 panel.querySelectorAll=()=>buttons=Array.from(panel.innerHTML.matchAll(/data-weather="([a-z]+)"/g),m=>{
    const b=new Elem();b.dataset.weather=m[1];return b;
 });
 try{
  for(const key of ['sol','chuva','neve','petalas','brisa','neve']){
   test.sky.preview(key);test.update(.02);test.openSky22();
   assert.equal(new Set(buttons.map(b=>b.dataset.weather)).size,3);
   assert.match(panel.innerHTML,/aria-label="Resposta: /);
   const wrong=buttons.find(b=>b.dataset.weather!==key);
   wrong.onclick();assert.ok(wrong.disabled);
   const right=buttons.find(b=>b.dataset.weather===key);
   const before=S.skyStamps.length;right.onclick();assert.equal(S.skyStamps.length,before);
   runTimer(1150);right.onclick();right.onclick();
   assert.equal(S.skyStamps.filter(v=>v===key).length,1);
   test.closeModal();
  }
  assert.equal(S.skyStamps.length,5);
 }finally{panel.querySelectorAll=old;test.sky.preview('auto')}
});
suite('Tocar fora da loja usa o caminho da saída e volta à porta correspondente',()=>{
 test.clearControls();test.cancelRoute();test.closeModal();
 const [bx,by]=test.Planta51.portas.boutique;move('world',bx,by+1);test.keys.ArrowUp=true;
 for(let i=0;i<45;i++)test.updatePlayer(.02);
 runTimer(205);runTimer(80);test.clearControls();
 assert.equal(test.cam()[4],'shop');
 const a=test.w2s(80,142);
 handleTap(a.x,a.y);
 for(let i=0;i<45;i++)test.updatePlayer(.02);
 runTimer(205);runTimer(80);
 assert.equal(test.cam()[4],'world');assert.equal(Math.floor(P.fx),bx);
});

function arrive23(){
 for(let i=0;i<2000&&P.path.length;i++)test.updatePlayer(.04);
 assert.equal(P.path.length,0);
}
suite('Os portões dos três quintais e as calçadas levam à rua sem entrar na água',()=>{
 test.clearControls();move('world',42,13);
 assert.equal(test.Parque.yards.length,3);
 for(const [l,r,t,b,gate] of test.Parque.yards){
   for(const gx of [gate,gate+1]){
     for(const y of [t,b])assert.ok(test.gates23.has(gx+','+y),'portão em '+[gx,y]);
     const path=findPath(42,13,(x,y)=>x===gx&&y===t+1);
     assert.ok(path&&path.every(([x,y])=>game.G[y][x]!=='w'));
   }
 }
 for(const b of BUILD){
   const [x,y]=b.door;
   for(let v=y;v<=y+({galinheiro:6,castelo:4}[b.id]||1);v++){
     assert.ok('ps'.includes(game.G[v][x]),b.id+' '+[x,v]);
     assert.ok(!game.BLOCK.has(x+','+v)&&!test.FENCE.has(x+','+v),b.id);
   }
 }
 for(let y=17;y<52;y++)for(const x of ['18','79'])assert.ok(!game.BLOCK.has(x+','+y),'avenida '+x+','+y);
});
suite('Nadar no lago, mudar o destino, voltar à margem e pescar sem molhar os pés',()=>{
 test.clearControls();move('world',42,32);
 const tap=(x,y)=>targetAt((x+.5)*16,(y+.5)*16,x,y,false);
 const entry=tap(39,36);assert.equal(entry.lbl,'LAGO');
 entry.run();ids['#nadar23'].onclick();arrive23();
 assert.equal(test.swimming(),true);render();
 const farther=tap(39,37);assert.equal(farther.lbl,'NADAR');
 farther.run();arrive23();assert.equal(P.fy,37.5);
 test.shore23();arrive23();assert.equal(test.swimming(),false);
 tap(39,36).run();ids['#pescar23'].onclick();arrive23();
 assert.ok(test.fish());assert.equal(test.swimming(),false);
 test.stopFishing();assert.equal(test.swimmable(52,56),false);
 assert.equal(blocked(52,56,true),true);
});
suite('O toque e as setas permitem entrar e sair da água sem abrir outro jogo',()=>{
 test.clearControls();move('world',43,35);
 const t=targetAt(44.5*16,35.5*16,44,35,false);
 assert.ok(t);
 move('world',43,35);test.keys.ArrowRight=true;
 for(let i=0;i<25;i++)test.updatePlayer(.04);
 test.clearControls();assert.equal(test.swimming(),true);
 test.goTo(42,32);arrive23();assert.equal(test.swimming(),false);
});
suite('Cães • Teslinha e seus amigos esperam o carinho e voltam a passear',()=>{
 test.clearControls();move('world',42,13);
 test.update(.03);
 for(const stop of test.Planta51.caes.teslinha.map(p=>p[0]+':'+p[1])){
   const path=test.vida36.cache.get('teslinha:'+stop);
   assert.ok(path?.length>1);
   for(const [x,y] of path)assert.ok(!game.BLOCK.has(Math.floor(x)+','+Math.floor(y)));
 }
 const dogs=NPCS.filter(a=>a.ani);
 assert.deepEqual(Array.from(dogs,a=>a.id).sort(),['aila','joe','otto','teslinha','una']);
 assert.deepEqual(Array.from(test.Familia.dogs).sort(),['aila','joe','kurt','otto','teslinha','una']);
 for(const a of dogs){
   const t=test.talkTarget(a);
   test.useTarget(t,t.tx,t.ty);
   assert.ok(a.talk>100,a.id);
   test.cancelRoute();test.closeModal();assert.ok(a.talk<100);
   test.useTarget(t,t.tx,t.ty);arrive23();
   assert.ok(ids['#modal'].innerHTML.includes(a.name),a.id);
   assert.ok(Math.hypot(a.fx-P.fx,a.fy-P.fy)<=2.2);
   ids['#pet29'].onclick();assert.equal(a.talk,2);
 }
});
suite('Celeiro • três ovos disponíveis para as receitas, sem duplicar uma posição',()=>{
 const eggs=S.eggs,last=S.lastEgg;
 test.clearControls();move('world',6,12);
 try{
   S.eggs=[];
   for(let i=0;i<4;i++){S.lastEgg=0;test.update(.02)}
   assert.equal(S.eggs.length,3);
   assert.equal(new Set(S.eggs.map(e=>[e.x,e.y].join(','))).size,3);
   for(const {x,y} of S.eggs){
     assert.equal(game.BLOCK.has(x+','+y),false);
     assert.equal(targetAt(x*16+8,y*16+8,x,y,false)?.lbl,'PEGAR');
   }
 }finally{S.eggs=eggs;S.lastEgg=last}
});
suite('Balcões • os 17 comércios têm placa e atendimento, sem duplicar familiares',()=>{
 const old=S.light,bag=S.bag;
 try{
   S.bag={ovo:1};
   S.light='dia';test.agenda.sync();
   const stores=BUILD.filter(b=>b.sign);
   assert.equal(stores.length,17);
   assert.equal(test.SHOPS.doceria.label,'Padaria da Vovó Jô');
   assert.equal(stores.filter(b=>test.SHOPS[b.id].keeper.attendant).length,11);
   const names=new Set();
   for(const b of stores){
     const s=test.SHOPS[b.id],staff=test.counterStaff42(b.id);
     assert.equal(s.label,b.sign);assert.ok(staff?.look,b.id);
     assert.ok(!names.has(b.sign));names.add(b.sign);
     if(!s.keeper.family)assert.ok(s.keeper.attendant);
     if(s.keeper.family)assert.ok(b.sign.includes(s.keeper.name));
     move('shop',4,5,b.id);render();
     assert.ok(targetAt(72,56,4,3,true)?.run,b.id);
     if(staff.attendant){
       test.shopTalk(b.id);
       assert.match(ids['#modal'].innerHTML,b.id==='venda'?/VENDER/:s.keeper.attendant&&s.keeper.games?/gcard/:b.id==='autos'?/shophead/:s.game?/data-level/:/shophead/,b.id);
       test.closeModal();
     }
   }
   S.light='noite';test.agenda.sync();
   for(const b of stores)assert.ok(test.counterStaff42(b.id)?.attendant,b.id);
 }finally{S.bag=bag;S.light=old;test.closeModal();test.agenda.sync();move('world',42,13)}
});
suite('Conversar com Vovô Airton interrompe o passeio e a conversa pode ser fechada',()=>{
 test.clearControls();move('world',53,12);
 const n=NPCS.find(n=>n.id==='airton'),t=test.talkTarget(n);
 test.useTarget(t,t.tx,t.ty);assert.ok(P.path.length);
 arrive23();assert.ok(n.talk>100);assert.ok(Math.hypot(n.fx-P.fx,n.fy-P.fy)<2.2);
 test.closeModal();assert.ok(n.talk<100);
});

function farm24(id,index=0){
 const spot=test.Vale.spots.filter(p=>p.id===id)[index];
 const target=test.farmTarget(spot);
 test.useTarget(target,target.tx,target.ty);
 arrive23();
 assert.equal(Math.floor(P.fx),spot.x,id);
 assert.equal(Math.floor(P.fy),spot.face,id);
 return spot;
}
const choose24=i=>ids['#choice24_'+i].onclick();
suite('Vale • os três destinos e todas as estações têm acesso a pé pelo castelo',()=>{
 test.closeModal();test.clearControls();move('world',42,13);
 for(const {go:[a,b]} of test.Vale.regions){
   assert.ok(findPath(42,13,(x,y)=>a===x&&b===y));
 }
 for(const p of test.Vale.spots){
   assert.equal(blocked(p.x,p.face),false,p.key);
   assert.equal(blocked(p.x,p.y),true,p.key);
   const way=findPath(42,13,(x,y)=>x===p.x&&y===p.face);
   assert.ok(way?.length,p.key);
   const target=targetAt(p.x*16+8,p.y*16+7,p.x,p.y,false);
   assert.equal(target?.farm,true,p.key);
   assert.equal(target.ty,p.face,p.key);
 }
});
suite('Horta • a placa leva até as sementes, o poço rega sem reiniciar o crescimento',()=>{
 S.field={};S.bag={};delete S.vale;
 move('world',12,17);farm24('guia');choose24(1);arrive23();
 assert.match(ids['#modal'].innerHTML,/Sementeira/);choose24(1);
 assert.equal(S.bag['s:cenoura'],3);
 test.fieldAct(6,20);test.fieldAct(6,21);
 assert.equal(S.bag['s:cenoura'],1);
 assert.equal(S.field['6,21'].w,false);
 farm24('poco');
 assert.equal(S.field['6,20'].w,true);assert.equal(S.field['6,21'].w,true);
 S.field['6,20'].t=1;farm24('poco');assert.equal(S.field['6,20'].t,1);
});
suite('Curral • tentar de novo, cuidar dos dois bichos e impedir recompensa duplicada',()=>{
 S.bag={};delete S.vale;move('world',8,12);
 farm24('cocho');choose24(0);choose24(0);
 assert.equal(S.bag['g:leite'],undefined);
 choose24(1);assert.equal(S.bag['g:leite'],undefined);runTimer(1150);choose24(1);choose24(1);assert.equal(S.bag['g:leite'],1);
 farm24('cocho');choose24(1);choose24(0);assert.equal(S.bag.ovo,1);
 farm24('cocho');choose24(0);assert.equal(ids['#modal'].innerHTML,'');assert.equal(S.bag['g:leite'],1);
});
suite('Padaria • da colheita ao pedido, com forno salvo e sem perda de ingrediente',()=>{
 S.bag={};delete S.vale;move('world',39,59);
 const plant=farm24('trigo');farm24('trigo');
 assert.equal(S.bag['g:trigo'],2);
 assert.ok(test.Vale.wait(S,plant.key)>0);
 farm24('moinho');choose24(0);assert.equal(S.bag['g:farinha'],1);
 farm24('forno');choose24(1);
 assert.equal(S.bag['g:farinha'],1);assert.equal(S.vale.baked,null);
 choose24(0);assert.equal(S.vale.baked.kind,'pao');
 S.vale=JSON.parse(JSON.stringify(S.vale));farm24('forno');assert.equal(S.bag['g:pao'],undefined);
 S.vale.baked.at=0;farm24('forno');assert.equal(S.bag['g:pao'],1);
 const n=S.stars;farm24('cesta');choose24(1);choose24(0);choose24(0);
 assert.equal(S.stars,n+6);assert.equal(S.vale.order,1);assert.equal(S.bag['g:pao'],undefined);
 S.bag['g:maca']=1;farm24('moinho');choose24(0);farm24('forno');choose24(1);
 assert.equal(S.vale.baked.kind,'torta');S.vale.baked.at=0;farm24('forno');
 assert.equal(S.bag['g:torta'],1);assert.equal(Object.keys(S.bag).length,1);
});
suite('Pomar e apiário • contagem, suco, flores e partilha de um lanche',()=>{
 S.bag={};delete S.vale;move('world',13,59);
 farm24('fruta',1);
 const n=ids['#modal'].innerHTML.split('<img').length-1;
 choose24(n%3);assert.equal(S.bag['g:pera'],undefined);runTimer(1150);choose24(n-1);
 assert.equal(S.bag['g:pera'],n);
 farm24('suco');choose24(0);choose24(1);
 assert.equal(S.bag['g:suco'],1);
 move('world',66,59);farm24('colmeia');
 choose24(ids['#modal'].innerHTML.includes('GIRASSOL')?2:0);
 assert.equal(S.bag['g:mel'],1);
 const score=S.stars;farm24('toalha');choose24(0);
 const people=ids['#modal'].innerHTML.split('<img').length-1;
 choose24(0);assert.equal(S.stars,score);
 runTimer(1150);choose24(people-1);assert.equal(S.stars,score+4);assert.equal(S.bag['g:suco'],undefined);
});
suite('Tia Debs e Kurt percorrem o passeio juntos, param e voltam sem bloquear portas',()=>{
 const st=test.Passeios.create(),n=st.actors[0];move('world',42,13);
 assert.equal(n.id,'debs');assert.equal(st.actors.length,1);
 let min=Infinity,max=0,pause=false;
 for(let i=0;i<3200;i++){
   st.update(.04,P);min=Math.min(min,n.fx);max=Math.max(max,n.fx);
   if(n.job==='cheirar'&&!n.walk)pause=true;
   assert.equal(test.BUILD.some(b=>Math.floor(n.fx)===b.door[0]&&Math.floor(n.fy)===b.door[1]),false);
   assert.ok(Math.hypot(n.fx-n.dog.fx,n.fy-n.dog.fy)<1.45);
 }
 assert.ok(max-min>13&&pause);
});
suite('Interromper um encontro libera o passeio e as três caixas ainda permitem ler o jornal',()=>{
 const n=test.street.actors[0];move('world',42,13);
 const t=test.streetTarget(n,true);test.useTarget(t,t.tx,t.ty);
 assert.ok(P.path.length);test.cancelRoute();assert.ok(n.talk<1);
 for(const b of test.street.mail){
  const j=targetAt(b.x*16,b.y*16,Math.floor(b.x),Math.floor(b.y),false);
  assert.equal(j.lbl,'LER');j.run();assert.match(ids['#modal'].innerHTML,/Jornal da Vila/);test.closeModal();
 }
});
suite('As placas e os balões usam modelos e acompanham o estado do forno e da safra',()=>{
 const {Vale}=test,local={};
 for(const p of Vale.spots){
   const a=Vale.action(p,local);
   assert.ok(Vale.image(a.icon),p.key);
 }
 const oven=Vale.spots.find(p=>p.id==='forno'),fruit=Vale.spots.find(p=>p.id==='fruta');
 Vale.state(local).baked={at:Date.now()+10000,kind:'torta'};
 assert.equal(Vale.action(oven,local).label,'ASSANDO');
 local.vale.baked.at=0;
 assert.equal(Vale.action(oven,local).label,'RETIRAR');
 assert.equal(Vale.action(oven,local).icon,'torta');
 Vale.harvest(local,fruit.key,30);
 assert.equal(Vale.action(fruit,local).label,'ESPERAR');
});
suite('Ao perder quadros no trajeto, a caminhada mantém as colisões e a chegada dispara uma só vez',()=>{
 test.clearControls();move('world',39,59);
 const layer=ids["#screen"],vis=layer.classList.contains;layer.classList.contains=()=>true;
 let n=0;test.goTo(46,57,()=>n++);
 const before=P.path.length;
 test.loop(1000000);test.loop(1000520);layer.classList.contains=vis;
 assert.ok(P.path.length<=before-2);
 arrive23();test.updatePlayer(.04);assert.equal(n,1);
});

suite('Atalho do trono, saída e laterais dos móveis usam destinos diferentes',()=>{
 test.clearControls();move('castle',23,14);
 assert.ok(findPath(23,14,(x,y)=>x===18&&y===6),'do meio do salão até o trono');
 for(const [x,y] of [[11,7],[13,8],[24,17],[26,18]]){assert.ok(test.Palacio.reserved(x,y));assert.equal(test.canPlace('cadeira',x,y),false)}
 for(const [x,y] of [[12,5],[12,13],[25,10],[25,20],[4,12],[30,12]])assert.equal(blocked(x,y),true,'parede em '+x+','+y);
 const bed=S.castleItems.find(it=>it.id==='cama');
 const x=bed.gx+2,y=bed.gy;
 move('castle',x,y);
 const t=targetAt((x-.5)*16,(y+.5)*16,x-1,y,false);
 assert.equal(t.lbl,'DORMIR');
 let reached=0;
 test.useTarget({...t,run:()=>reached++},x-1,y);
 assert.equal(P.path.length,0);assert.equal(reached,1);
 assert.equal(targetAt(19*16,20.5*16,19,20,false).lbl,'SAIR');
});
suite('Os 75 jogos contam uma vez e preservam os presentes entre dias e partidas',()=>{
 const old={done:{outraCoisa:'ontem'},inv:{ursinho:1}};
 assert.deepEqual([...test.trilha25].sort(),Object.keys(test.GAMES).sort());
 assert.equal(test.album25(old).count,0);
 for(const id of test.trilha25){
   assert.equal(test.album25(old).next,id);
   old.done[id]='ontem';test.earn25(old);
   const reloaded=JSON.parse(JSON.stringify(old));
   reloaded.done[id]='hoje';assert.equal(test.earn25(reloaded).length,0);
 }
 assert.equal(test.album25(old).next,undefined);
 assert.equal(old.inv.ursinho,2);
 assert.equal(Object.keys(old.inv).length,13);
 for(const [n,id] of test.presentes25){
   assert.equal(test.ITEMS[id].s,'casa');assert.ok(old.inv[id]);
   delete old.inv[id];test.earn25(old);assert.equal(old.inv[id],undefined);
 }
 test.openAlbum25();assert.match(ids['#modal'].innerHTML,/MEUS PRESENTES/);test.closeModal();
 test.openGame('formas');test.finishGame();
 const stars=S.stars;test.finishGame();assert.equal(S.stars,stars);
 test.closeScreen();
});
suite('Percurso contínuo pelas portas, áreas do mapa e Vale com os moradores andando',()=>{
 test.clearControls();move('world',42,13);
 function walk(){
   let count=0;
   while(P.path.length&&count++<2200){
     test.update(.04);
     assert.equal(blocked(Math.floor(P.fx),Math.floor(P.fy),true),false,'bloqueio em '+P.fx+','+P.fy);
   }
   assert.equal(P.path.length,0);
 }
 const transition=(x,y,label)=>{
   const t=targetAt((x+.5)*16,(y+.5)*16,x,y,false);assert.equal(t.lbl,label);
   test.useTarget(t,x,y);walk();runTimer(205);runTimer(80);
 };
 for(const b of BUILD){
   transition(...b.door,'ENTRAR');
   if(b.id==='castelo'){
     for(const [x,y]of [[23,17],[6,18],[19,7],[6,9],[32,9],[31,18],[18,19]]){
       assert.ok(test.goTo(x,y));walk();
     }
     transition(18,20,'SAIR');
   }else{
     assert.ok(test.goTo(4,4));walk();transition(...(b.id==='autos'?[5,8]:[4,7]),'SAIR');
   }
 }
 for(const {go}of test.REGIONS){assert.ok(test.goTo(...go));walk()}
 for(const spot of test.Vale.spots){assert.ok(test.goTo(spot.x,spot.face));walk()}
});
suite('As formas mantêm o centro e o tamanho do encaixe quando a tela gira',()=>{
 const shape=new Elem(),target=new Elem();
 target.style.left='70%';target.style.top='32%';
 target.classList.contains=k=>k==='hole';
 test.snapInto(shape,target);
 assert.equal(shape.style.left,target.style.left);
 assert.equal(shape.style.top,target.style.top);
 assert.equal(shape.style.transform,'translate(-50%,-50%) scale(1)');
});

suite('Alamedas • as pontes atravessam o rio e a horta mantém uma faixa de passagem',()=>{
 test.clearControls();move('world',42,13);
 for(const [x0,y,n]of test.Planta51.pontes.slice(1)){
   for(let x=x0;x<x0+n;x++)for(const row of [y,y+1]){
     assert.equal(game.G[row][x],'b');assert.equal(blocked(x,row),false);
   }
   const cross=findPath(x0-1,y,(i,j)=>i===x0+n&&j===y);
   assert.equal(cross.length,n+1);
 }
 for(const [a,b,x,y]of [[12,17,18,34],[18,25,42,24],[42,31,64,40],[79,39,67,59],[42,47,55,45]]){
   const p=findPath(a,b,(u,v)=>u===x&&v===y);
   assert.ok(p?.length);
   assert.ok(p.every(([u,v])=>!['f','w'].includes(game.G[v][u])));
 }
});

suite('A porta mantém prioridade sobre um balão da rainha do quadro anterior',()=>{
 const restore=[context.innerWidth,context.innerHeight,S.zoom];test.clearControls();test.cancelRoute();
 try{
   context.innerWidth=360;context.innerHeight=720;test.resize();S.zoom=1;
   move('world',42,13);
   const point=test.w2s(42.5*16,12*16,16);
   sinais.length=0;let tea=false;
   sinais.push({x:point.x,y:point.y,half:25,top:25,act:()=>({self:true,run:()=>tea=true})});
   handleTap(point.x,point.y);assert.equal(tea,false);
   assert.equal(P.path.at(-1).join(','),'42,12');
 }finally{
   sinais.length=0;test.cancelRoute();
   [context.innerWidth,context.innerHeight,S.zoom]=restore;test.resize();
 }
});

suite('Passeio em 3/4 • 10 passagens, nos dois sentidos, com as pistas de toque ativas',()=>{
 const saved=[context.innerWidth,context.innerHeight,S.zoom];
 try{
  test.clearControls();test.closeModal();test.standUp();
  for(const [w,h] of [[360,720],[780,380],[1366,768]]){
   context.innerWidth=w;context.innerHeight=h;test.resize();S.zoom=1;
   for(const [x,y] of test.Palacio.openings)for(const side of [-1,1]){
    const ns=y===11.5,sx=Math.floor(x)+(ns?0:side),sy=Math.floor(y)+(ns?side*2:0);
    const dest=[Math.floor(x)-(ns?0:side),Math.floor(y)-(ns?side*2:0)];
    move('castle',sx,sy);test.cancelRoute();test.update(.02);renderUI(3);
    const aim=test.w2s(x*16,y*16);
    assert.ok(aim.x>0&&aim.x<w&&aim.y>55&&aim.y<h);
    handleTap(aim.x,aim.y);
    assert.deepEqual(Array.from(P.path.at(-1)||[]),dest,[x,y,w,h,side].join(','));
    for(let i=0;P.path.length&&i<100;i++)test.update(.033);
    assert.equal(P.fx,dest[0]+.5);assert.equal(P.fy,dest[1]+.5);
    assert.equal(S.room,test.Palacio.room(P.fx,P.fy).id);
   }
  }
 }finally{[context.innerWidth,context.innerHeight,S.zoom]=saved;test.resize()}
});
suite('Passeio a pé pelos cinco ambientes sem trocar de cena nem atravessar um móvel',()=>{
 test.clearControls();test.standUp();move('castle',18,19);
 const seen=new Set(),walk=(x,y)=>{
   assert.ok(!blocked(x,y,true),[x,y].join(','));
   assert.ok(test.goTo(x,y));
   for(let i=0;i<600&&P.path.length;i++){
     test.update(.04);seen.add(S.room);
     assert.ok(!blocked(Math.floor(P.fx),Math.floor(P.fy),true),[P.fx,P.fy].join(','));
     assert.equal(test.cam()[4],'castle');assert.equal(test.changing(),false);
   }
   assert.equal(P.fx,x+.5);assert.equal(P.fy,y+.5);
 };
 for(const pt of [[5,18],[19,17],[32,17],[19,14],[5,9],[19,7],[32,8],[19,19]])walk(...pt);
 assert.equal(seen.size,5);
});
suite('Nos 23 prédios, andar pelas duas laterais, chegar ao atendimento e voltar ao capacho',()=>{
 test.clearControls();test.closeModal();
 for(const b of BUILD.filter(b=>b.id!=='castelo')){
   move('shop',4,6,b.id);
   for(const [x,y] of [[2,4],[4,4],[7,4],[6,6],[5,7]]){
     assert.ok(test.goTo(x,y),b.id);
     for(let i=0;i<240&&P.path.length;i++)test.update(.033);
     assert.equal(P.fx,x+.5,b.id);assert.equal(P.fy,y+.5,b.id);
   }
   const parts=test.roomParts(1);
   const def=test.SHOPS[b.id];
   if(def.home){
     assert.equal(parts.length,def.props.length);
     assert.equal(parts.filter(a=>a.id==='cama').length,def.home.ids.length);
     continue;
   }
   assert.equal(parts.length,def.props.length+1,b.id);
   const at=test.w2s(80,56,5);
   assert.equal(test.roomPick(at.x,at.y)?.kind,'counter',b.id);
 }
});
suite('Orientação • nos 23 interiores cada móvel tem as costas na parede, sem sobrepor, e pode ser alcançado e tocado',()=>{
 test.clearControls();test.closeModal();
 for(const b of BUILD.filter(b=>b.id!=='castelo')){
   move('shop',4,6,b.id);
   const def=test.SHOPS[b.id],W=b.id==='autos'?12:10,H=b.id==='autos'?9:8,axis=W/2,seen=new Set();
   const parts=test.roomParts(0);
   for(const p of def.props){
     const [id,x,y,w=1,d=1,,rot]=p,nome=b.id+' '+id;
     assert.ok(rot>=0&&rot<4,nome);
     if(rot===1&&id!=='telescopio'&&!['cadeira','pufe'].includes(id))assert.equal(x,0,nome);
     if(rot===3&&!['cadeira','pufe'].includes(id))assert.equal(x+w,W,nome);
     for(let i=x;i<x+w;i++)for(let j=y;j>y-d;j--){
       const k=i+','+j;
       assert.ok(i>=0&&i<W&&j>=2&&j<H&&!seen.has(k),nome);seen.add(k);
       assert.ok(blocked(i,j),nome);
       assert.ok(def.home||!(j<=3&&i>=axis-2&&i<axis+2),nome+' no balcão');
     }
     const a=parts.find(q=>q.source===p);
     assert.ok(Math.abs(a.angle-(test.Vista?.angle??.493)+rot*Math.PI/2)<1e-9,nome);
     assert.equal(a.width,w);assert.equal(a.depth,d);
     assert.ok(findPath(axis-1,H-2,(u,v)=>u>=x-1&&u<=x+w&&v>=y-d&&v<=y+1),nome);
     if(id!=='planta'||def.home||b.id!=='autos')assert.ok(targetAt(x*16+8,y*16+8,x,y,false)?.lbl,nome);
   }
 }
});
suite('Móveis • pegar na parte elevada da peça nas quatro orientações',()=>{
 test.clearControls();test.standUp();move('castle',6,8);
 const it=S.castleItems.find(o=>o.id==='cama'),copy={...it};
 try{
  for(let rot=0;rot<4;rot++){
   it.rot=rot;
   const part=test.roomParts(0).find(a=>a.source===it);
   assert.ok(part);
   const p=test.w2s(part.X,part.Y,11);
   assert.equal(test.roomPick(p.x,p.y)?.source,it);
   const tile=test.s2w(...Object.values(test.w2s(part.X,part.Y)));
   assert.ok(Math.abs(tile.x-part.X)+Math.abs(tile.y-part.Y)<.001);
  }
 }finally{Object.assign(it,copy)}
});

const fresh28=JSON.stringify(S);
const catalog28={items:test.ITEMS,goods:test.GOODS,crops:test.CROPS,sweets:test.SWEETS,rooms:test.ROOMS,looks:test.DEFLOOK,colors:test.PAINTS,w:test.MW,h:test.MH};
function storage28(){
 const entries=new Map();
 const db={getItem:k=>entries.get(k)??null,setItem:(k,v)=>entries.set(k,v)};
 return {entries,db,start:()=>test.Progresso.create(()=>db)};
}
suite('A partida recupera o perfil 3.6 e persiste o álbum, a horta e a mobília mesmo depois de fechar',()=>{
 const {start,entries}=storage28();
 entries.set('mundoLorena_v36',fresh28);
 const first=start(),s=first.load(test.defaultState);
 assert.equal(s.planta26,true);
 s.stars=39;s.skyStamps=['chuva'];s.field['6,19'].st=1;
 s.boxes[0].opening=200;s.castleItems[0].rot=1;
 assert.ok(first.save(s));
 const next=start().load(test.defaultState);
 assert.equal(next.stars,39);assert.equal(next.skyStamps[0],'chuva');
 assert.equal(next.field['6,19'].st,1);assert.equal(next.castleItems[0].rot,1);
 assert.ok(!next.boxes[0].opening);
});
suite('Cópia no Android e na web • conserva itens, roupas, estrelas e conquistas sem alterar a rotina local',()=>{
 const {start,entries}=storage28(),s=JSON.parse(fresh28),other=JSON.parse(fresh28);
 const p=start();p.save(other);
 entries.set('lorena.rotina.v1','horário do aparelho');
 s.stars=42;s.looks.lorena.traje='mar';s.owned['traje:mar']=true;s.music=!other.music;
 s.done.palavras='2026-11-23';s.bag['g:pao']=2;s.bag['c:morango']=1;s.bag['f:siri']=1;
 s.vale={ready:{moinho:1798025000000},order:3,baked:{kind:'pao',at:1798025000000}};
 s.skyStamps=['sol','petalas'];s.held20='cadeira';s.boxes[0].opening=42;
 const file=test.Progresso.pack(s),next=test.Progresso.unpack(file,other,catalog28);
 assert.ok(p.restore(next.state));assert.equal(p.save(other),false);
 const restored=start().load(test.defaultState);
 assert.equal(restored.stars,42);assert.equal(restored.looks.lorena.traje,'mar');
 assert.equal(restored.music,other.music);assert.equal(restored.vale.order,3);
 assert.equal(restored.skyStamps.length,2);assert.equal(restored.done.palavras,s.done.palavras);
 assert.equal(restored.held20,'cadeira');assert.equal(restored.bag['g:pao'],2);
 assert.equal(restored.bag['s:morango'],5);assert.equal(restored.bag['d:cupcake'],1);
 assert.equal(entries.get('lorena.rotina.v1'),'horário do aparelho');
 assert.deepEqual(JSON.parse(JSON.stringify(restored.castleItems)),s.castleItems);
});
suite('Uma cópia incompleta ou incompatível não substitui a partida',()=>{
 const app=test.Progresso,s=JSON.parse(fresh28);
 for(const bad of ['{}','', 'x'.repeat(app.limit+1),app.pack({...s,stars:-1}),app.pack({...s,boxes:[{id:'x'}]}),
   app.pack({...s,bag:{'s:desconhecida':2}}),app.pack({...s,looks:null}),app.pack({...s,castleItems:[{id:'cadeira',gx:100,gy:4}]})]){
   assert.throws(()=>app.unpack(bad,s,catalog28));
 }
 assert.equal(JSON.stringify(s),fresh28);
});
suite('Cópia de segurança automática • rejeita gravação indisponível e recupera a reserva em caso de leitura inválida',()=>{
 const {start,entries,db}=storage28(),s=JSON.parse(fresh28),p=start();
 s.stars=60;assert.ok(p.save(s));s.stars++;assert.ok(p.save(s));
 entries.set('mundoLorena_v36','{');
 const second=start();assert.equal(second.load(test.defaultState).stars,60);
 db.setItem=()=>{throw Error('cheio')};
 assert.equal(second.save(s),false);
 assert.equal(second.failed,true);
});
suite('Calçada e porta • o passeio toca o centro dos 23 capachos e só a entrada dispara a saída',()=>{
 const restore=[context.innerWidth,context.innerHeight,S.zoom];
 try{
   context.innerWidth=390;context.innerHeight=844;test.resize();S.zoom=1;
   test.clearControls();test.standUp();test.closeModal();
   for(const b of BUILD){
     const castle=b.id==='castelo';
     const {x,h}=test.Interiores.lot(castle,b.id);
     move(castle?'castle':'shop',x/16-1,h/16-2,b.id);sinais.length=0;
     const tap=(u,v)=>{const p=test.w2s(u,v);handleTap(p.x,p.y)};
     tap(x+39,h+16);assert.equal(test.changing(),false);assert.equal(P.path.length,0);
     tap(x,h+77);assert.equal(test.changing(),false);assert.equal(P.path.length,0);
     tap(x,h+21);
     for(let i=0;P.path.length&&i<120;i++)test.update(.03);
     assert.ok(test.changing(),b.id);runTimer(205);runTimer(80);
     assert.equal(test.cam()[4],'world');
   }
 }finally{[context.innerWidth,context.innerHeight,S.zoom]=restore;test.resize()}
});

suite('Família • há caminho para os encontros, lojas e ações sem personagens ausentes',()=>{
 test.closeModal();test.clearControls();move('world',42,13);
 assert.equal(Object.keys(test.Familia.profiles).length,17);
 for(const n of [...NPCS,...test.street.actors]){
   assert.ok(n.family,n.id);
   assert.ok(findPath(42,13,(x,y)=>Math.hypot(x+.5-n.fx,y+.5-n.fy)<1.5)?.length,n.name);
   for(const id of n.games)assert.ok(test.GAMES[id],n.name+' '+id);
   test.meet29(n);assert.ok(ids['#modal'].innerHTML.includes(n.name));test.closeModal();
   assert.ok(n.talk<=1);
 }
 for(const [id,[name]] of Object.entries(test.Familia.stores)){
   move('shop',4,3,id);
   const keeper=test.SHOPS[id].keeper;
   assert.equal(keeper.id,name);
   for(const game of keeper.games)assert.ok(test.GAMES[game],game);
   test.shopTalk(id);assert.match(ids['#modal'].innerHTML,/gcard|shophead/);test.closeModal();
 }
});
suite('Horta • Juh vai ao canteiro, espera crescer e volta sem consumir sementes',()=>{
 const {Familia:f}=test,n=NPCS.find(a=>a.id==='juh'),stages=new Set();
 move('world',10,17);test.meet29(n);const bag=JSON.stringify(S.bag);
 ids['#garden29'].onclick();
 assert.equal(f.lesson.step,0);
 let low=n.fx;
 for(let i=0;i<650;i++){
   f.update(n,.04,noop,noop);stages.add(f.lesson.stage);low=Math.min(low,n.fx);
   if(i===255)assert.ok(f.lesson.stage<3);
 }
 assert.deepEqual([...stages],[-1,0,1,2,3]);assert.ok(low<9.5);assert.equal(n.fx,11.5);
 assert.equal(f.lesson.step,-1);assert.equal(JSON.stringify(S.bag),bag);
});
suite('Mochila • sementes, viagem, ingrediente, banho e cópia restaurável',()=>{
 const bag=S.bag,seed=S.seed;S.bag={'s:cenoura':4,'g:trigo':3,'h:shampoo':2};
 move('world',10,20);
 game.openBag();assert.match(ids['#use29'].innerHTML,/regue/);
 ids['#use29'].children[1].onclick();assert.equal(S.seed,'cenoura');assert.equal(S.bag['s:cenoura'],4);
 game.openBag();ids['#pockets29'].children[1].onclick();assert.match(ids['#use29'].innerHTML,/moinho/);
 ids['#use29'].children[1].onclick();assert.equal(S.inHand,'g:trigo');assert.equal(S.bag['g:trigo'],3);
 game.openBag();ids['#pockets29'].children[2].onclick();
 ids['#use29'].children[1].onclick();assert.equal(S.bag['h:shampoo'],1);
 const local=JSON.parse(fresh28),copy=JSON.parse(fresh28);copy.bag=S.bag;copy.inHand=S.inHand;
 const next=test.Progresso.unpack(test.Progresso.pack(copy),local,catalog28).state;
 assert.equal(next.inHand,'g:trigo');assert.equal(next.bag['h:shampoo'],1);
 assert.ok(test.Vale.take(S,[['g:trigo',3]]));assert.equal(S.inHand,undefined);
 S.bag=bag;S.seed=seed;
});
suite('Músicas • a caminhada troca de tema sem precisar reabrir a partida',()=>{
 for(const [sc,x,y,id,result] of [
  ['world',73,46,null,'festa'],['world',7,32,null,'estrada'],
  ['castle',18,18,null,'castelo'],['shop',4,4,'bombons','padaria'],['shop',4,4,'casinha','atelie']
 ]){
   move(sc,x,y,id);assert.equal(test.zone29(),result);
 }
});
suite('Pausa • não deixa dois dedos pontuarem nem reabre uma partida encerrada',()=>{
 test.openGame('tijolos');
 const cv=ids['.touch29'],tap=(x,y,num)=>({pointerId:num,button:0,preventDefault:noop,clientX:30+x*300/720,clientY:240+y*300/480});
 const first=tap(280,168,1),second=tap(204,268,2);
 const turn=test.session(),stars=S.stars;
 cv.onpointerdown(first);cv.onpointerdown(second);cv.onpointerup(second);cv.onpointerup(first);
 assert.ok(turn.retry);assert.ok(turn.lock);
 cv.onpointerdown(second);cv.onpointerup(second);assert.equal(S.stars,stars);
 const retry=timers.filter(e=>e.ms===520).at(-1);retry.f();assert.equal(turn.lock,false);
 cv.onpointerdown(tap(360,405,2));cv.onpointercancel(tap(360,405,2));
 for(const [x,y] of [[204,274],[360,274],[516,274],[165,183],[282,183],[438,183],[555,183]]){
    cv.onpointerdown(tap(360,405,4));cv.onpointermove(tap(x,y,4));cv.onpointerup(tap(x,y,4));
 }
 assert.equal(S.stars,stars);
 for(const word of [/cimento/,/reboco/,/rolo/]){
   assert.match(ids['#sayLine'].textContent,word);
   for(const y of [183,274]){
     cv.onpointerdown(tap(155,y,5));cv.onpointermove(tap(567,y,5));cv.onpointerup(tap(567,y,5));
   }
 }
 assert.equal(S.stars,stars+1);assert.equal(turn.round,1);
 test.closeScreen();retry.f();assert.equal(test.session(),null);
});
suite('Mochila cheia • cada categoria tem dicas, e os atalhos já oferecem a ação certa',()=>{
 const keys=[...Object.keys(test.CROPS).map(k=>'s:'+k),...Object.keys(test.GOODS),...Object.keys(test.SWEETS).map(k=>'d:'+k)];
 S.bag=Object.fromEntries(keys.map(k=>[k,3]));
 S.inv=Object.fromEntries(Object.keys(test.ITEMS).map(k=>[k,3]));
 const list=test.pocket29().flatMap(t=>t.list);
 for(const k of [...keys,...Object.keys(S.inv)]){
   const entries=list.filter(it=>it.k===k);
   assert.equal(entries.length,1,k);
   const [it]=entries;
   assert.ok(it.hint&&it.label&&it.name&&it.count===3,k);
 }
 const actions={horta:'PLANTAR',suco:'FAZER SUCO',moinho:'MOER',forno:'ASSAR',toalha:'PIQUENIQUE',cesta:'ENCOMENDAS',venda:'ENTRAR',castelo:'ENTRAR',sementes:'SEMENTES',fruta:'COLHER'};
 for(const place of new Set([...list.map(t=>t.place).filter(Boolean),'sementes','fruta'])){
   move('shop',4,5,'boutique');
   test.pocketTravel29(place);runTimer(205);runTimer(80);
   assert.equal(test.cam()[4],'world');
   assert.equal(blocked(Math.floor(P.fx),Math.floor(P.fy)),false,place);
   assert.equal(test.findFront()?.lbl,actions[place],place);
 }
});
suite('Mochila • a semente chega à terra, o leite aparece primeiro e o empório vende só uma unidade',()=>{
 S.seed='cenoura';S.field={};
 S.bag=Object.fromEntries(['s:cenoura','f:peixe','g:pao','g:torta','g:suco','g:maca','g:laranja','g:pera','g:leite'].map(k=>[k,3]));
 test.pocketTravel29('horta');runTimer(205);runTimer(80);
 assert.equal(test.findFront()?.lbl,'PLANTAR');game.interact();
 assert.equal(S.bag['s:cenoura'],2);assert.equal(test.findFront()?.lbl,'REGAR');
 S.inHand='g:leite';
 test.pocketTravel29('toalha');runTimer(205);runTimer(80);
 farm24('toalha');
 assert.match(ids['#modal'].innerHTML,/choice24_0[^]*?<b>LEITE<\/b>/);
 assert.ok(ids['#modal'].innerHTML.indexOf('LEITE')<ids['#modal'].innerHTML.indexOf('choice24_1'));
 test.closeModal();
 S.inHand='f:peixe';move('shop',4,4,'venda');P.dir='up';
 const stars=S.stars;
 game.interact();ids['#sellCancel'].onclick();assert.equal(S.bag['f:peixe'],3);
 game.interact();const sell=ids['#sellOne'].onclick;sell();sell();
 assert.equal(S.stars,stars+1);assert.equal(S.bag['f:peixe'],2);
 assert.equal(S.inHand,undefined);assert.equal(S.bag['g:leite'],3);
});
suite('Mochila • balão e ação acompanham o mesmo canteiro até a colheita',()=>{
 const [w,h]=[context.innerWidth,context.innerHeight];
 for(const [width,height] of [[800,1280],[1280,800],[390,844],[844,390],[360,720],[720,360]]){
  context.innerWidth=width;context.innerHeight=height;
  for(let z=0;z<5;z++){
   S.zoom=z;test.resize();S.seed='morango';S.bag['s:morango']=2;
   S.field={'12,24':{c:'morango',st:3,w:false}};
   move('world',13,25);P.dir='up';test.cancelRoute();updateCam();
   for(const title of ['PLANTAR','REGAR','ESPERAR','COLHER']){
    renderUI(2);
    const a=sinais[0],id=[width,height,z,title].join(' / ');
    assert.equal(test.findFront()?.lbl,title,id);
    assert.equal(a?.title,title,id);
    assert.equal(a.act().tx,13);assert.equal(a.act().ty,24);
    handleTap(a.x,a.y);
    if(title==='ESPERAR'){
      assert.ok(S.field['13,24'].w);S.field['13,24'].st=3;
    }
   }
   assert.equal(S.bag['s:morango'],1);assert.ok(S.field['12,24']);assert.ok(!S.field['13,24']);
  }
 }
 context.innerWidth=w;context.innerHeight=h;test.resize();
});
suite('Pista • acesso pelo parque e pés imóveis durante gestos e controles',()=>{
 const V=vm.runInContext('Volume',context),mesh=V.mesh;
 const feet=[];
 V.mesh=(...args)=>{
   const m=mesh(...args),ball=m.ball;
   m.ball=(...p)=>{if(p[3]===1.65&&p[4]===2.12)feet.push(p.slice(0,3));return ball(...p)};
   return m;
 };
 try{
   const B=vm.runInNewContext(read('js/bonecos.js')+';Bonecos',{Volume:V});
   move('world',42,13);
   for(const [id,pose] of [['alexandre','pilot'],['max','pilot'],['japa','dj'],['vitorio','dance'],['vi','wave'],['juh','act'],['debs','']]){
    const n=test.Familia.profiles[id];
    if(pose==='pilot'){
      assert.ok(n.hx>=58&&n.hx<=66&&n.hy===45);
      assert.ok(findPath(42,13,(x,y)=>x===n.hx&&y===46)?.length);
    }
    feet.length=0;
    for(let i=1;i<=4;i++)B.person(id,n.look,.0662,i,pose);
    assert.equal(feet.length,8);
    if(!pose)assert.notDeepEqual(feet.slice(0,2),feet.slice(4,6));
    else for(let i=1;i<=3;i++)assert.deepEqual(feet.slice(0,2),feet.slice(2*i,2*i+2),id);
   }
 }finally{V.mesh=mesh}
});
suite('Pista • alavanca e pedais reais, segundo dedo, pausa e saída antes de pontuar',()=>{
 const P=vm.runInContext('Pilotos',context),create=P.create;
 let g;
 P.create=(...args)=>(g=create(...args));
 const caixa=(sel,left,top,w)=>{(ids[sel]??=new Elem()).getBoundingClientRect=()=>({left,top,width:w,height:w})};
 const ponto=(pointerId,clientX,clientY)=>({pointerId,clientX,clientY,preventDefault:noop});
 try{
   for(const id of ['pista','voo']){
     test.openGame(id);
     caixa('.alavanca52',0,200,130);caixa('.acel52',700,280,100);caixa('.re52',710,190,80);
     const alav=ids['.alavanca52'],pedais=ids['.pedais52'],turn=test.session(),points=S.stars;
     let now=1000;
     function tick(){const frame=callbacks.pop();assert.equal(frame.name,'tick');frame(now+=40)}
     alav.onpointerdown(ponto(11,120,265));assert.equal(g.cmd.x,0,'no preparo os controles esperam');
     P.partir(g);tick();
     const x=g.x,y=g.y;
     alav.onpointerdown(ponto(11,65+50*Math.cos(g.angle),265+50*Math.sin(g.angle)));pedais.onpointerdown(ponto(12,750,330));
     assert.ok(Math.hypot(g.cmd.x,g.cmd.y)>.9&&g.cmd.acel);
     for(let j=0;j<22;j++)tick();
     assert.ok(Math.hypot(g.x-x,g.y-y)>20);
     // O polegar escorrega do acelerador para a ré sem levantar (no voo, SOLTAR ainda não existe).
     pedais.onpointermove(ponto(12,750,230));assert.equal(g.cmd.re,g.car);assert.equal(g.cmd.acel,!g.car);
     pedais.onpointerup(ponto(12,750,230));alav.onpointercancel(ponto(11,0,0));
     assert.deepEqual({...g.cmd},{x:0,y:0,acel:false,re:false});
     pedais.onpointerdown(ponto(13,750,330));document.hidden=true;tick();assert.equal(g.cmd.acel,false,'pausa solta o pedal');document.hidden=false;tick();
     pedais.onpointerup(ponto(13,750,330));
     test.closeScreen();tick();assert.equal(g.base,null);assert.equal(S.stars,points);assert.equal(turn.earned,0);
   }
 }finally{P.create=create;for(const k of ['.alavanca52','.acel52','.re52'])delete ids[k]}
});
suite('As capas e os 75 jogos têm mapeamento um a um',()=>{
 const ids30=vm.runInContext('Object.keys(window.test.GAMES)',context);
 test.openGamesMenu();
 const html=ids['#modal'].innerHTML;
 assert.equal(ids30.length,75);
 for(const id of ids30)assert.ok(html.includes('data-g="'+id+'"'));
 assert.equal(new Set([...html.matchAll(/tab30" style="background-image:url\('([^']+)'/g)].map(m=>m[1])).size,73,'pátio e pneus usam a capa inteira');
 const list=test.catalogo30;
 assert.deepEqual([...list].sort(),[...ids30].sort());
 test.closeModal();
});
suite('O relógio da horta segue o tempo visível, com ou sem quadros lentos',()=>{
 test.openGame('hortinha');
 const cv=ids['.touch29'],tap=(x,y,u=x,v=y)=>{
   const e={pointerId:3,button:0,preventDefault:noop,clientX:30+x*300/720,clientY:240+y*300/480};
   cv.onpointerdown(e);const dest={...e,clientX:30+u*300/720,clientY:240+v*300/480};cv.onpointermove(dest);cv.onpointerup(dest);
 };
 tap(120,274,360,294);tap(608,277,360,264);
 const turn=test.session(),start=performance.now();
 const tick=t=>{const f=callbacks.pop();assert.equal(f.name,'waitStep');f(start+t)};
 assert.match(ids['#sayLine'].textContent,/Espere/);
 tick(1500);document.hidden=true;tick(1900);document.hidden=false;tick(8000);
 tick(10000);assert.match(ids['#sayLine'].textContent,/Espere/);
 tick(10950);assert.match(ids['#sayLine'].textContent,/Puxe/);assert.equal(turn.stopWait,null);
 test.closeScreen();
});
suite('O que entra na mochila é o que foi colhido no jogo do pomar',()=>{
 const bag=S.bag;S.bag={};
 try{
  for(const [kind,key] of ['g:maca','g:laranja','g:pera'].entries()){
   test.openGame('frutas');test.session().harvest={kind,qty:4-kind};
   test.finishGame();test.finishGame();assert.equal(S.bag[key],4-kind);
   test.closeScreen();
  }
 }finally{S.bag=bag}
});

suite('Olhares individuais, atenção à Lolo e prioridade da caminhada e da aula',()=>{
 const F=test.Familia,far={fx:-12,fy:-12};
 const at=(id,t=1)=>F.gaze({id,fx:4,fy:4},t,far);
 const poses=Object.keys(F.profiles).map(id=>at(id));
 assert.ok(new Set(poses.map(q=>q.body)).size>10);
 assert.ok(at('alexandre').lift>at('max').lift);
 assert.ok(at('ro').body<0&&at('vini').body>0);
 assert.equal(F.gaze({id:'debs',walk:true},4,far),null);
 const step=F.lesson.step;
 try{
   F.lesson.step=3;assert.equal(F.gaze({id:'juh'},0,far),null);
 }finally{F.lesson.step=step}
 const n={id:'vi',fx:23,fy:22};
 assert.ok(F.gaze(n,0,{fx:24,fy:22}).body<0);
 assert.ok(F.gaze(n,0,{fx:22,fy:22}).body>0);
 const fixed=new Set(Array.from({length:900},(_,j)=>JSON.stringify(at('airton',j/30))));
 assert.equal(fixed.size,2);
});
suite('O nível desbloqueado acompanha cada atividade, a cópia e a restauração',()=>{
 const app=test.Progresso,state=JSON.parse(fresh28);
 state.levels={voo:4,pista:2};
 const unpack=()=>app.unpack(app.pack(state),JSON.parse(fresh28),catalog28).state.levels;
 assert.equal(unpack().voo,4);assert.equal(unpack().pista,2);
 state.levels.voo=6;assert.throws(unpack);
 delete state.levels;assert.equal(Object.keys(unpack()).length,0);
});
suite('Subir nível mantém o jogo, de novo conserva a escolha e a voz não repete a cada curva',()=>{
 const pilots=vm.runInContext('Pilotos',context),create=pilots.create;
 const saved={voice:S.voice,levels:S.levels},lines=[];
 let g,now=2000,lido=false;
 S.levels={};S.voice=true;
 const old=context.LorenaVoz;
 context.LorenaVoz={say:s=>lines.push(s),cancel:noop};
 pilots.create=(...args)=>(g=create(...args));S.curta48=true;
 try{
   test.openGame('voo');
   for(let level=1;level<=5;level++){
     assert.equal(test.session().id,'voo');assert.equal(test.session().level,level);
     assert.ok(ids['#prog'].innerHTML.includes('NÍVEL '+level));
     assert.equal(g.pts.length,level+4);
     for(let j=0;j<4000&&!g.won;j++){
       // Preparo de um aperto por vez; depois a alavanca segue o rumo e SOLTAR entrega.
       if(g.fase==='preparo')pilots.apertar(g);
       else{
         const m=g.mission44,d=m?.stage==='flight'?m.targetX-m.wind-m.x:0,a=m?0:pilots.rumo(g).a;
         pilots.comandar(g,m?{x:Math.abs(d)>16?Math.sign(d):0,y:0,re:m.stage==='flight'&&Math.abs(d)<=16}:{x:Math.cos(a),y:Math.sin(a),re:false});
       }
       const tick=callbacks.pop();assert.equal(tick.name,'tick');tick(now+=50);
       if(level===1&&g.n===2&&!lido){lido=true;assert.match(ids['#sayLine'].textContent,/arco 3/);const n=lines.length;ids['#sayLine'].onclick();assert.equal(lines.length,n+1);assert.match(lines.at(-1),/arco 3/)}
     }
     assert.equal(g.won,true);
     timers.filter(t=>t.ms===2200).at(-1).f();
     assert.equal(S.levels.voo,level);assert.equal(S.levels.pista,undefined);
     assert.equal(ids['#gbody'].innerHTML.includes('SUBIR NÍVEL'),level!==5);
     if(level===2){
       ids['#again'].onclick();assert.equal(test.session().level,2);
       test.closeScreen();test.openGame('voo');
     }else if(level<5)ids['#more'].onclick();
   }
   // Uma fala por assunto: o número do arco muda na tela, a voz não repete a cada arco.
   const doArco=lines.filter(t=>t.includes('arco'));assert.ok(lido&&doArco.length>=2&&doArco.length<=3,doArco.join('|'));
   assert.ok(lines.some(t=>/alavanca/.test(t))&&lines.some(t=>/SOLTAR/.test(t))&&!lines.some(t=>/botão vermelho/.test(t)));
   test.closeScreen();test.openGame('voo',1);test.finishGame();
   assert.equal(S.levels.voo,5);
   ids['#home'].onclick();assert.equal(test.session(),null);
 }finally{
   S.curta48=false;test.closeScreen();Object.assign(S,saved);context.LorenaVoz=old;pilots.create=create;
 }
});
suite('A voz não relê a instrução ao errar, mas avisa quando muda a ação',()=>{
 const old=context.LorenaVoz,voice=S.voice,lines=[];
 context.LorenaVoz={say:s=>lines.push(s),cancel:noop};S.voice=true;
 try{
   test.openGame('hortinha',1);
   const cv=ids['.touch29'],tap=(x,y,u=x,v=y)=>{
     const e={pointerId:4,button:0,preventDefault:noop,clientX:30+x*300/720,clientY:240+y*300/480};
     cv.onpointerdown(e);const dest={...e,clientX:30+u*300/720,clientY:240+v*300/480};cv.onpointermove(dest);cv.onpointerup(dest);
   };
   tap(571,278);assert.ok(test.session().retry);
   timers.filter(t=>t.ms===520).at(-1).f();
   tap(141,278,360,294);tap(571,278,360,264);
   assert.deepEqual(lines,['Arraste a semente até a terra.','Leve o regador até a semente.','Espere brotar. Toque na terra!']);
 }finally{test.closeScreen();context.LorenaVoz=old;S.voice=voice}
});
suite('Banho no tablet • segue a Una, ignora o segundo dedo e encerra a animação ao sair',()=>{
 const C=vm.runInContext('Cuidados',context),create=C.create;
 let g;
 C.create=(...args)=>g=create(...args);
 try{
   test.openGame('banhoPet',1,'una');
   const cv=ids['.touch29'],points=S.stars;
   const tap=(x,y,num=1)=>({pointerId:num,button:0,preventDefault:noop,clientX:30+x*300/720,clientY:240+y*300/480});
   assert.match(ids['#sayLine'].textContent,/Una/);
   assert.equal(g.pet,'una');
   const first=tap(122,110),other=tap(...g.spots[0],2);
   cv.onpointerdown(first);cv.onpointerdown(other);cv.onpointerup(other);
   cv.onpointercancel(first);assert.equal(g.marked.size,0);
   for(const word of [/esponja/,/chuveirinho/,/toalha/]){
     assert.match(ids['#sayLine'].textContent,word);
     cv.onpointerdown(tap(...g.spots[0]));
     for(const p of g.spots.slice(1))cv.onpointermove(tap(...p));
     cv.onpointerup(tap(...g.spots.at(-1)));
   }
   assert.match(ids['#sayLine'].textContent,/enfeite/);assert.equal(S.stars,points);
   const laco=tap(...C.gesto(g)[0]);cv.onpointerdown(laco);cv.onpointerup(laco);
   assert.equal(test.session().earned,1);assert.equal(S.stars,points+1);
   cv.onpointerdown(first);cv.onpointerup(first);assert.equal(S.stars,points+1);
   const callback=callbacks.findLast(f=>f.name==='animateBoard');
   test.closeScreen();const n=callbacks.length;callback(performance.now());
   assert.equal(callbacks.length,n);
 }finally{C.create=create;test.closeScreen()}
});

suite('Uma volta do sol leva 3.600 segundos, inclusive a passagem pela meia-noite',()=>{
 const B=test.Bairro,s={};
 B.advance(s,0);assert.equal(B.clock(s),'08:00');
 B.advance(s,1500);assert.equal(B.clock(s),'18:00');
 B.advance(s,900);assert.equal(B.clock(s),'00:00');
 assert.equal(B.dark(s),1);
 B.advance(s,1200);assert.equal(B.clock(s),'08:00');assert.equal(B.dark(s),0);
 s.light='noite';B.advance(s,270);assert.equal(B.clock(s),'23:00');
 s.light='auto';assert.equal(B.clock(s),'08:00');
});
suite('Família • ida e volta sem cruzar água ou construções, cada morador na sua cama',()=>{
 const {Bairro:B,agenda:a}=test,old=S.day34,mode=S.light;
 try{
   assert.deepEqual(Array.from(B.homes,h=>h.ids.join('+')),['juh+vi','jo+airton','japa+eduarda','alexandre+mariana+max','vitorio','le+debs']);
   S.light='auto';
   for(const [t,back] of [[2749,true],[949,false]]){
     S.day34=t;a.sync();assert.equal(a.routes.size,18);
     for(const [id,path] of a.routes){
       const h=B.of[id];
       assert.ok(path.length>1,id);
       assert.deepEqual([...path.at(back?-1:0)],[h.x+.5,h.y+.5],id);
       for(const [i,[x,y]] of path.entries()){
         const u=Math.floor(x),v=Math.floor(y);
         assert.notEqual(game.G[v][u],'w',id+' '+u+','+v);
         if(i!==(back?0:path.length-1))assert.equal(game.BLOCK.has(u+','+v),false,id+' '+u+','+v);
         if(i)assert.equal(Math.abs(x-path[i-1][0])+Math.abs(y-path[i-1][1]),1);
       }
     }
     move('world',39,79);render();
     if(!back)continue;
     const home=B.of.juh,path=a.routes.get('juh');
     const house=BUILD.find(b=>b.id===home.id);
     S.day34=2700+(path.length-1-.35)/Math.max(1.63,path.length/102);
     a.sync();assert.ok(a.entrances.has(home.id));
     const actor=a.walkers.find(n=>n.id==='juh');assert.ok(actor.threshold&&Math.abs(actor.alpha-.5)<.001);
     move('world',home.x+2,home.y+1);
     const before=house.swing||0;
     test.update(.1);render();assert.ok(house.swing>before||house.swing===1);
     S.day34=3225;a.sync();assert.ok(a.walkers.length>0&&a.walkers.every(n=>n.night));assert.equal(a.entrances.size,0);
     assert.equal(a.sleep.size+a.walkers.length,19);assert.ok(a.sleep.has('kurt'));
     for(const h of B.homes){
       move('shop',4,6,h.id);render();
       for(const b of h.beds){
         if(b.id==='japa')continue; // Na 4.6 o Tio Japa passou a ficar na pista de drift.
         assert.ok((a.sleep.has(b.id)||a.walkers.some(n=>n.id===b.id))&&!a.work(b.id),b.id);
         assert.equal(targetAt(b.x*16+8,56,b.x,3,false)?.lbl,'OLHAR');
       }
       for(const [,x,y] of h.extras)assert.equal(targetAt(x*16+8,y*16+8,x,y,false)?.lbl,'JOGAR',h.id);
     }
   }
   S.day34=1200;a.sync();
   assert.equal(a.sleep.size,0);assert.equal(a.walkers.length,0);
   for(const id of Object.keys(B.of))assert.ok(a.work(id),id);
 }finally{S.day34=old;S.light=mode;a.sync();move('world',42,13)}
});
suite('Tablet • só o cenário do castelo reduz resolução, a interface e o toque se mantêm',()=>{
 const prev=[context.navigator.maxTouchPoints,context.innerWidth,context.innerHeight,S.video29];
 try{
   context.navigator.maxTouchPoints=5;context.innerWidth=1280;context.innerHeight=800;S.video29='auto';
   test.resize();move('castle',18,19);render();
   const c=ids['#game'],ui=ids['#ui'],before=c.width;
   assert.ok(c.width*c.height<=672000&&ui.width>=1280&&ui.width>before);
   for(let j=0;j<82;j++)test.sampleCastle(50000+j*42);
   assert.ok(c.width<before);
   const s=test.w2s(294,312),q=test.s2w(s.x,s.y);
   assert.ok(Math.hypot(q.x-294,q.y-312)<1e-6);
   move('world',42,13);assert.equal(c.width,ui.width);
   S.video29='nitido';test.resize();move('castle',18,19);assert.equal(c.width,ui.width);
 }finally{
   [context.navigator.maxTouchPoints,context.innerWidth,context.innerHeight,S.video29]=prev;
   move('world',42,13);test.resize();
 }
});

suite('Passeios • os bilhetes aparecem e a loja reabre no retorno',()=>{
 const a=test.agenda,old=S.day34,light=S.light;
 const at=sec=>{S.day34=1200+sec;a.sync()};
 try{
   S.light='auto';move('world',6,32);at(69);
   assert.equal(a.work('vitorio'),false);
   const x=a.trips.truck.x;
   at(77);assert.ok(a.trips.truck.x<x);
   const note=targetAt(6.5*16,30.5*16,6,30,false);
   assert.equal(note.lbl,'LER');note.run();assert.match(ids['#modal'].innerHTML,/Já volto/);
   test.closeModal();at(138);assert.equal(a.work('vitorio'),true);assert.equal(a.trips.truck,null);
   move('world',74,12);at(219);
   assert.equal(a.work('le'),false);
   const [debs,le]=a.trips.group;
   assert.ok(debs.dog&&a.trips.pair===le&&Math.abs(debs.fx-le.fx)<1.5&&le.fy===debs.fy);
   test.enterShop('bombons');
   assert.match(ids['#modal'].innerHTML,/LOJA FECHADA.*Kurt/);assert.equal(test.cam()[4],'world');
   test.closeModal();at(276);assert.ok(a.work('le')&&!a.trips.closed);
   at(320);assert.ok(a.trips.atShop&&!a.trips.group.length);
   S.light='noite';at(220);assert.ok(!a.trips.closed&&!a.trips.truck&&!a.trips.pair);
 }finally{test.closeModal();S.day34=old;S.light=light;a.sync();move('world',42,13)}
});

suite('Música • arquivo incluído, uma reprodução em loop, pausa e volume de fala',()=>{
 const old=S.music,hidden=document.hidden,previous=test.title(true);
 let count=0,track;
 context.Audio=class{
   constructor(){this.paused=true;track=this}
   play(){this.paused=false;count++;return Promise.resolve()}
   pause(){this.paused=true}
 };
 try{
   S.music=true;document.hidden=false;
   test.startMusic();test.startMusic();
   assert.equal(count,1);assert.equal(track.loop,true);
   assert.equal(track.src,'assets/sons/vila.mp3');assert.ok(fs.statSync(track.src).size>0);
   const volume=track.volume;
   test.soften35('Oi Lorena');
   assert.ok(track.volume<volume);timers.at(-1).f();assert.equal(track.volume,volume);
   S.music=false;test.stopMusic();test.startMusic();
   assert.equal(track.paused,true);S.music=true;document.hidden=true;
   test.startMusic();assert.equal(count,1);
   document.hidden=false;test.startMusic();assert.equal(count,2);
 }finally{S.music=old;document.hidden=hidden;delete context.Audio;test.resetAudio();test.title(previous)}
});
suite('Clima • a intensidade pode variar com o piso já molhado ou nevado',()=>{
 for(const kind of ['neve','chuva']){
   const weather=test.Ceu.create();const start=weather.preview(kind),later=weather.update(12);
   assert.equal(start.mix,1);assert.equal(later.mix,1);assert.ok(start.power-later.power>.42);
 }
});

suite('Vila • visitas, lago, garagem e abrigos acompanham o mesmo relógio',()=>{
 const day=S.day34,light=S.light,a=test.agenda,life=test.vida36;
 const actor=id=>NPCS.find(n=>n.id===id);
 function at(t,event='sol'){
   S.day34=1200+t;a.sync();life.sync(.04,t,{event,mix:1});
 }
 try{
   S.light='auto';move('world',42,15);
   for(const n of NPCS){n.talk=0;n.pause=0}
   at(0);
   const dogs=NPCS.filter(n=>n.ani),initial=dogs.map(n=>n.fx+','+n.fy);
   assert.equal(dogs.length,5);
   assert.ok(a.trips.path.length>30&&a.trips.atShop);
   dogs[0].talk=.75;at(.03);assert.equal(initial[0],dogs[0].fx+','+dogs[0].fy);
   dogs[0].talk=0;
   at(57);assert.ok(actor('airton').chat&&actor('vini').chat);
   dogs.forEach((n,i)=>assert.notEqual(initial[i],n.fx+','+n.fy));
   at(168);assert.ok(actor('ro').chat&&actor('airton').chat&&actor('vitorio').chat&&actor('vi').chat);
   at(300);assert.ok(actor('vini').swim);
   at(825);assert.ok(actor('ro').swim);
   for(const n of NPCS.filter(n=>n.swim))assert.equal(game.G[Math.floor(n.fy)][Math.floor(n.fx)],'w');
   at(825,'chuva');
   assert.ok(actor('alexandre').cover&&actor('max').cover&&actor('vi').cover);
   assert.ok(Math.abs(actor('alexandre').fx-actor('max').fx)<1.1);
   assert.equal(actor('juh').fx,13.5);
   assert.equal(life.indoors.length,2);assert.ok(!NPCS.some(n=>n.swim));
   at(370);assert.equal(life.indoors.length,0);assert.ok(!NPCS.some(n=>n.cover));
   for(const way of life.cache.values())assert.ok(way.length>1);
   for(const [x,y] of a.trips.path)assert.ok(!game.BLOCK.has(Math.floor(x)+','+Math.floor(y)));
   move('world',73,47);assert.equal(test.track36(),'festa');
   move('world',42,32);assert.equal(test.track36(),'lago');
   move('castle',19,19);assert.equal(test.track36(),'castelo');
   move('world',42,14);assert.equal(test.track36(),'vila');
   S.day34=3300;a.sync();assert.ok(a.walkers.some(n=>n.night&&!a.sleep.has(n.id)));
 }finally{S.light=light;S.day34=day;a.sync();life.sync(.04,0,{event:'sol'});move('world',42,13)}
});
suite('Mochila • não gasta sem farinha e separa sementes sem duplicar a colheita',()=>{
 const old=S.bag,hand=S.inHand;
 try{
   S.bag={'c:tomate':1};S.inHand='c:tomate';
   const pizza=test.misturas36.find(q=>q[3]==='g:pizza');
   assert.equal(test.preparar36(pizza),false);assert.equal(S.bag['c:tomate'],1);
   S.bag['g:farinha']=1;assert.equal(test.preparar36(pizza),true);
   assert.equal(S.inHand,undefined);assert.equal(S.bag['g:pizza'],1);
   assert.equal(test.preparar36(pizza),false);
   S.bag['c:milho']=1;
   assert.ok(test.preparar36(test.misturas36.find(r=>r[3]==='s:milho')));
   assert.equal(S.bag['s:milho'],2);assert.ok(!S.bag['c:milho']);
   for(const recipe of test.misturas36)for(const k of recipe[2])assert.ok(test.GOODS[k],k);
   ids['#bag36'].onclick();assert.match(ids['#modal'].innerHTML,/MOCHILA DA LOLO/);
 }finally{test.closeModal();S.bag=old;S.inHand=hand}
});
suite('Jardim • o canteiro do primeiro presente gira no próprio lugar, sem crescer',()=>{
 const {garden,boxes,inv}=S;
 try{
   test.clearControls();move('world',37,21);S.garden=[];S.inv={};
   S.boxes=test.defaultState().boxes;test.assignBoxes();
   const gift=S.boxes.find(b=>b.scope==='jardim'),{gx,gy}=gift;
   assert.equal(gift.id,'canteiro');assert.deepEqual([gx,gy],[...test.Planta51.presentes[0]]);
   assert.equal(test.canPlace('canteiro',gx,gy),false);
   test.update(.04);
   const box=targetAt(gx*16+8,gy*16+8,gx,gy,true);
   assert.equal(box.lbl,'ABRIR');box.run();
   for(let k=0;k<34;k++)test.update(.04);
   const it=S.garden[0];assert.equal(it.id,gift.id);
   const front=test.gardenFrame42(it);
   test.liftItem({arr:S.garden,it});
   for(let r=1;r<=4;r++){
     ids['#rotate36'].onclick();
     assert.deepEqual([it.gx,it.gy,it.rot],[gx,gy,r%4]);
     assert.ok(blocked(gx,gy));assert.ok(!blocked(gx,gy+1));
     const frame=test.gardenFrame42(it),{x,y,im,size}=frame;
     assert.equal(size,front.size);assert.equal(x,front.x);assert.equal(y,front.y);
     let drawn;
     const ctx=Object.create(c);
     ctx.drawImage=(image,l,t,w,h)=>{drawn={image,l,t,w,h}};
     test.drawItem(ctx,it.id,gx,gy,0,0,it,true);
     assert.equal(drawn.image,im);
     assert.equal(drawn.w,im.w*front.size);assert.equal(drawn.h,im.h*front.size);
     // O botão do controle atua no chão. O toque alcança também a flor
     // mais alta no desenho projetado, acima do quadrado de colisão.
     const pixel=im.w/im.width;
     let point;
     for(let v=pixel/2;!point&&v<im.h;v+=pixel)for(let u=pixel/2;u<im.w;u+=pixel){
       if(!im.hit(u,v))continue;
       const p=test.Vista.inverse((u-im.ox)*size,(v-im.oy)*size);
       point=[x+p.x,y+p.y];break;
     }
     assert.ok(point);assert.equal(test.placedAt(...point)?.it,it);
     const [tx,ty]=point.map(n=>Math.floor(n/16));
     assert.equal(test.occ(it,tx,ty),false);
     assert.equal(targetAt(...point,tx,ty,false)?.furniture,it);
     assert.equal(targetAt(x,y,gx,gy,true)?.furniture,it);
   }
   ids['#apply36'].onclick();
   S.boxes.push({id:'canteiro',scope:'jardim'});test.assignBoxes();
   assert.notDeepEqual([S.boxes.at(-1).gx,S.boxes.at(-1).gy],[gx,gy]);
 }finally{test.cancelDrag();Object.assign(S,{garden,boxes,inv});move('world',42,13)}
});
suite('Decoração • as peças 3D do jardim e do castelo mantêm a escala nos quatro lados',()=>{
 const {garden,castleItems,boxes}=S;
 try{
   S.boxes=[];
   for(const [id,def] of Object.entries(test.ITEMS)){
     if(def.flat)continue;
     const yard=def.s==='jardim',it={id,gx:19,gy:17};
     if(yard)S.garden=[it];else S.castleItems=[it];
     move(yard?'world':'castle',19,18);
     let front;
     for(let r=0;r<4;r++){
       it.rot=r;
       const part=yard?test.gardenFrame42(it):test.roomParts(0).find(o=>o.source===it);
       assert.ok(part?.size>0,id);front??=part.size;
       assert.equal(part.size,front,id+' • giro '+r);
       const w=r%2?def.h||1:def.w||1,h=r%2?def.w||1:def.h||1;
       assert.equal(test.fw(it),w,id);assert.equal(test.fh(it),h,id);
       for(let x=0;x<=w;x++)for(let y=0;y<=h;y++)
         assert.equal(test.occ(it,it.gx+x,it.gy-y),x<w&&y<h,id);
     }
   }
 }finally{Object.assign(S,{garden,castleItems,boxes});move('world',42,13)}
});
suite('Decoração • selecionar, girar, desfazer e confirmar uma nova posição',()=>{
 const arr=S.castleItems,it=arr.find(q=>q.id==='cadeira'),before={...it};
 try{
   move('castle',30,18);test.liftItem({arr,it});
   ids['#rotate36'].onclick();assert.equal(it.rot,((before.rot||0)+1)%4);
   ids['#undo36'].onclick();assert.deepEqual({...it},before);assert.equal(test.moving(),null);
   test.liftItem({arr,it});const pos=test.w2s(29.5*16,18.5*16);test.dragTo(pos.x,pos.y);
   assert.equal(test.moving().it,it);assert.equal(it.gx,29);
   ids['#apply36'].onclick();assert.equal(test.moving(),null);assert.equal(it.gy,18);
 }finally{test.cancelDrag();Object.assign(it,before);move('world',42,13)}
});

suite('Garagem • a loja exibe os dois veículos e entrega o escolhido para o jardim',()=>{
 const stars=S.stars,boxes=S.boxes;
 try{
   S.stars=10;S.boxes=[];move('shop',4,6,'autos');
   ids['#sgrid']=new Elem(); // A troca do modal cria uma grade nova no navegador.
   game.openShopUI('autos');
   for(const id of ['patio43','pneus43'])assert.ok(ids['#modal'].innerHTML.includes('data-auto43="'+id+'"'));
   assert.equal(ids['#sgrid'].children.length,2);
   ids['#sgrid'].children[0].onclick();
   assert.equal(S.stars,10,'tocar só mostra a prévia');ids['#back32'].onclick();assert.equal(S.boxes.length,0);
   ids['#sgrid'].children[0].onclick();ids['#buy32'].onclick();
   assert.equal(S.stars,4);assert.equal(S.boxes[0].id,'sedan');
   assert.equal(S.boxes[0].scope,'jardim');
   ids['#sgrid'].children[1].onclick();assert.ok(ids['#buy32'].disabled);ids['#buy32'].onclick();assert.equal(S.boxes.length,1);
   S.stars=6;ids['#sgrid'].children[1].onclick();ids['#buy32'].onclick();
   assert.equal(S.boxes[1].id,'hatch');assert.equal(S.stars,0);
 }finally{S.stars=stars;S.boxes=boxes;test.closeModal();move('world',42,13)}
});

suite('Aventuras • cada passeio tem três jogos, retoma os que faltam e respeita o álbum salvo',()=>{
 const oldDone=S.done,oldLevels=S.levels;
 try{
   S.done={};S.levels={};
   test.openGamesMenu();
   ids['#tours37'].onclick();
   assert.equal((ids['#modal'].innerHTML.match(/data-trip=/g)||[]).length,25);
   assert.equal((ids['#modal'].innerHTML.match(/(tab30[ "]|class="(?!trip37)[^"]*capa)/g)||[]).length>=73,true);
   const seen=new Set();
   for(let i=0;i<test.trails37.length;i++){
     const {steps,next}=test.progress37(i);
     assert.equal(next,0);assert.equal(steps.length,3);
     for(const id of steps){
       assert.ok(test.trilha25.includes(id),id);
       assert.ok(!seen.has(id),id);seen.add(id);
     }
     S.done[steps[1]]='ontem';
     assert.equal(test.nextTrip37({i,at:0}),2);
     S.done[steps[0]]='ontem';
     assert.equal(test.progress37(i).next,2);
     S.done[steps[2]]='ontem';
     assert.equal(test.progress37(i).next,-1);
     assert.equal(test.nextTrip37({i,at:2}),-1);
     assert.equal(test.nextTrip37({i,at:0,replay:true}),1);
   }
   assert.equal(seen.size,75);delete S.done.vias43;
   test.openGamesMenu();ids['#new37'].onclick();
   assert.equal((ids['#modal'].innerHTML.match(/data-g=/g)||[]).length,1);
   ids['#new37'].onclick();
   assert.equal((ids['#modal'].innerHTML.match(/data-g=/g)||[]).length,75);
 }finally{S.done=oldDone;S.levels=oldLevels;test.closeModal()}
});
suite('Passeio da obra • jogar, subir nível, seguir e repetir sem mudar a partida livre',()=>{
 const old=structuredClone(S);
 try{
   S.done={};S.levels={};
   test.trip37(0);
   for(const id of ['tijolos','encaixe','parede']){
     ids['#go18'].onclick();
     assert.equal(test.session().id,id);
     test.finishGame();
     if(id==='tijolos'){
       ids['#more'].onclick();
       assert.equal(test.session().level,2);
       assert.equal(test.session().trip.i,0);
       test.finishGame();
     }
     ids['#again'].onclick();
   }
   assert.match(ids['#modal'].innerHTML,/★ 3\/3/);
   test.trip37(0);ids['#go18'].onclick();
   assert.equal(test.session().trip.replay,true);
   test.closeScreen();
   test.openGame('tijolos');
   assert.equal(test.session().trip,null);
   test.finishGame();ids['#again'].onclick();assert.equal(test.session().id,'tijolos');
 }finally{test.closeScreen();test.closeModal();Object.assign(S,old)}
});

suite('Sem piscar • resize repetido não reescreve nem apaga as superfícies',()=>{
 const saved=[context.navigator.maxTouchPoints,context.innerWidth,context.innerHeight,S.video29,S.zoom];
 const writes=[];
 const screens=['#game','#ui','#fx'].map(id=>ids[id]);
 try{
   context.navigator.maxTouchPoints=5;context.innerWidth=1280;context.innerHeight=800;S.video29='auto';
   test.resize();
   for(const screen of screens)for(const key of ['width','height']){
     let val=screen[key];
     Object.defineProperty(screen,key,{configurable:true,get(){return val},set(v){writes.push([key,v]);val=v}});
   }
   for(const place of ['world','castle','shop']){
     move(place,place==='shop'?4:25,place==='shop'?5:16,'autos');render();writes.length=0;
     for(let i=0;i<20;i++)test.resize();
     assert.deepEqual(writes,[],place);
     context.innerWidth=0;context.innerHeight=0;test.resize();
     assert.deepEqual(writes,[],place);
     context.innerWidth=1280;context.innerHeight=800;
   }
   for(let i=0;i<10;i++)test.queueSize38();
   assert.deepEqual(writes,[]);
 }finally{
   for(const screen of screens)for(const key of ['width','height']){
     const v=screen[key];delete screen[key];screen[key]=v;
   }
   [context.navigator.maxTouchPoints,context.innerWidth,context.innerHeight,S.video29,S.zoom]=saved;
   move('world',42,13);test.resize();
 }
});
suite('Câmera • um ponto fixo nunca volta para trás com a Lolo caminhando em linha reta',()=>{
 const saved=[context.innerWidth,context.innerHeight,S.zoom];
 try{
   move('world',28,15);
   for(const [w,h] of [[1280,800],[360,720]])for(const z of [0,1,4]){
     context.innerWidth=w;context.innerHeight=h;S.zoom=z;test.resize();
     for(const speed of [.16,.43,1,2,3])for(const [x,y] of [[1,0],[0,1],[.5,.866],[-.866,.5]]){
       const d=test.Vista.point(x,y);let prev;
       for(let j=0;j<120;j++){
         P.fx=28.5+j*x*speed/60;P.fy=15.5+j*y*speed/60;updateCam();
         const p=test.w2s(456,248);
         if(prev)assert.ok((p.x-prev.x)*d.x+(p.y-prev.y)*d.y<=1e-7);
         prev=p;
       }
     }
   }
 }finally{[context.innerWidth,context.innerHeight,S.zoom]=saved;move('world',42,13);test.resize()}
});
suite('Álbum • seis passeios no mapa, uma recompensa por cor e escolha de companhia',()=>{
 const old=structuredClone(S),size=[context.innerWidth,context.innerHeight];const wings=test.wings38;
 Object.assign(S,JSON.parse(fresh28));delete S.vale;
 try{
   test.clearControls();test.closeModal();test.closeScreen();test.standUp();test.cancelRoute();
   context.innerWidth=360;context.innerHeight=720;S.zoom=1;test.resize();
   move('world',42,13);
   S.wings38=[];S.friend38=-1;
   const coins=S.stars;
   wings.album();assert.equal((ids['#modal'].innerHTML.match(/data-wing=/g)||[]).length,6);
   for(const b of wings.all){
     wings.visit(b);runTimer(205);runTimer(80);
     const [x,y]=wings.position(b,0),[left,top,width,height]=test.cam();
     const sx=(x-left)*360/width,sy=(y-top)*720/height;
     assert.ok(sx>22&&sx<338&&sy>66&&sy<660,b.place);
     handleTap(sx,sy);arrive23();
     assert.equal(S.friend38,b.i,b.place);
     assert.ok(S.wings38.includes(b.i),b.place);
   }
   assert.equal(S.stars,coins+12);
   wings.visit(wings.all[5]);assert.equal(S.friend38,-1);
   wings.visit(wings.all[0]);assert.equal(S.friend38,0);assert.equal(S.stars,coins+12);
   const restored=test.Progresso.unpack(test.Progresso.pack(S),JSON.parse(fresh28),catalog28).state;
   assert.deepEqual([...restored.wings38],[0,1,2,3,4,5]);assert.equal(restored.friend38,0);
   const copy=test.Progresso.pack;
   const unpack=o=>test.Progresso.unpack(copy(o),S,catalog28).state;
   const prior=JSON.parse(fresh28);delete prior.wings38;delete prior.friend38;
   assert.equal(unpack(prior).wings38.length,0);
   assert.throws(()=>unpack({...prior,wings38:[2,2]}));
   assert.throws(()=>unpack({...prior,wings38:[4],friend38:3}));
 }finally{
   Object.assign(S,old);[context.innerWidth,context.innerHeight]=size;move('world',42,13);test.resize();
 }
});

suite('Cópia • a posição de cada colheita do vale volta sem perder o tempo de espera',()=>{
 const s=JSON.parse(fresh28);
 const read=()=>test.Progresso.unpack(test.Progresso.pack(s),JSON.parse(fresh28),catalog28).state;
 for(const p of test.Vale.spots)test.Vale.harvest(s,p.key,60,1234);
 const back=read();
 assert.deepEqual({...back.vale.ready},{...s.vale.ready});
 for(const p of test.Vale.spots)assert.equal(test.Vale.wait(back,p.key,2234),59);
 s.vale.ready['trigo@99,99']=1;assert.throws(read);
 delete s.vale.ready['trigo@99,99'];s.vale.ready['@']=1;assert.throws(read);
});

suite('Fachadas • ida e volta à direita do castelo não apagam telhados inteiros',()=>{
 const village=vm.runInContext('VilaPoly',context);
 for(const id of ['boutique','moveis','doceria','casinha','escola','sucos']){
   const {door}=BUILD.find(b=>b.id===id),[x,y]=door;
   const ref={id,door},house=village.frame(id,false,null);
   const opacity=[];
   const canvas=Object.create(c);
   canvas.drawImage=image=>{if(image===house)opacity.push(canvas.globalAlpha)};
   let t=0;
   for(const dir of [1,-1])for(let i=-48;i<=48;i++){
     canvas.globalAlpha=1;
     village.draw(canvas,ref,t+=1/30,{fx:x+.5+dir*i/8,fy:y-4.5},false,null);
   }
   assert.equal(opacity.length,194,id);
   assert.ok(opacity.every(v=>v===1),id);
 }
});
suite('Vila • o recorte acompanha só a Lolo e a câmera não reordena prédios e jardins',()=>{
 const village=vm.runInContext('VilaPoly',context);
 const saved=[context.innerWidth,context.innerHeight,S.zoom,S.light];
 const layers=village.layers,image=c.drawImage,photo=[],depths=new Map();
 const oldClip=c.clip;let cuts=0;
 let repeated=0;
 try{
   test.clearControls();test.closeModal();test.closeScreen();test.standUp();test.cancelRoute();
   context.innerWidth=1280;context.innerHeight=800;S.zoom=1;S.light='dia';test.resize();
   village.layers=queue=>{
     layers(queue);
     for(const q of queue){
       const o=q.object;
       if(!o?.building&&!o?.tree&&!o?.model)continue;
       if(!depths.has(o))depths.set(o,q.z);
       else{assert.equal(q.z,depths.get(o),o.building?.id||'jardim');repeated++}
     }
   };
   c.clip=rule=>{if(rule==='evenodd')cuts++};
   c.drawImage=(im,...args)=>{
     assert.notEqual(im,ids['#game'],'não sincronizar o quadro da vila');
     if(args.length===2&&im instanceof Elem&&im.width===im.height&&im.width>0)
       photo.push([...args,im.width,im.height]);
   };
   for(const x of [35,38,41,45,48,49,51,54,51,49,48,45,41,38,35]){
     move('world',x,20);render();
   }
   assert.ok(repeated>50);
   assert.ok(photo.length>=2);assert.equal(photo.length,cuts);
   for(const [x,y,w,h] of photo){
     assert.equal(w,h);
     assert.ok(w<ids['#game'].width*.24&&h<ids['#game'].height*.36);
     assert.ok(Math.abs(x+w/2-ids['#game'].width/2)<2);
   }
 }finally{
   c.drawImage=image;c.clip=oldClip;village.layers=layers;
   [context.innerWidth,context.innerHeight,S.zoom,S.light]=saved;
   move('world',42,13);test.resize();
 }
});

suite('Vila • a fonte e as ondas dos banhistas desenham até o fim no Canvas do navegador',()=>{
 const {drawNpc,STATIC}=test;
 const fountain=STATIC.find(s=>s.base===test.Parque.fountain.y&&s.x0===test.Parque.fountain.x-20);
 const swimmer={...NPCS.find(n=>n.id==='vini'),swim:true,cover:false,ani:null};
 assert.ok(swimmer.family);
 // Alguns renderizadores de teste aceitam a omissão do ângulo final. Chrome e WebView lançam TypeError.
 const circles=[];
 const strict=Object.create(c);
 strict.ellipse=(...args)=>{
   assert.ok(args.length>=7,'ellipse exige sete argumentos no navegador');
   if(args[4]===0&&args[5]===0&&args[6]===Math.PI*2)circles.push(args);
 };
 for(const t of [0,.5,1.25]){
   circles.length=0;fountain.draw(strict,t);
   assert.equal(circles.filter(a=>Math.abs(a[0])===12&&a[1]===1).length,2);
   circles.length=0;drawNpc(strict,swimmer,t);
   assert.equal(circles.filter(a=>a[0]===0&&a[1]===-1&&a[2]>=10).length,2);
 }
});

suite('Catálogo • os temas cobrem os 75 jogos e voltar preserva o filtro e a rolagem',()=>{
 const {Vila40}=test,modal=ids['#modal'],query=modal.querySelectorAll;
 const games=Vila40.themes.flatMap(t=>Array.from(t[3]));
 assert.equal(games.length,75);
 assert.deepEqual(Array.from(games).sort(),Object.keys(test.GAMES).sort());
 const old=[S.done,S.lastGame40,S.levels];
 const card=new Elem();card.dataset.g='vitral';
 const tab=new Elem();tab.dataset.tema='arte';
 modal.querySelectorAll=s=>s==='[data-g]'?[card]:s==='[data-tema]'?[tab]:[];
 try{
   S.done={};S.levels={};S.lastGame40='vitral';
   test.openGamesMenu();
   assert.match(modal.innerHTML,/id="last40"/);
   tab.onclick();
   assert.match(modal.innerHTML,/data-tema="arte" aria-pressed="true"/);
   assert.doesNotMatch(modal.innerHTML,/id="last40"/);
   assert.deepEqual(Array.from(modal.innerHTML.matchAll(/data-g="([^"]+)"/g),m=>m[1]),Array.from(Vila40.group('arte')[3]));
   const pane=ids['#modal .g15all'];
   pane.scrollTop=75;card.onclick();
   assert.match(modal.innerHTML,/id="go18"/);
   pane.scrollTop=0;ids['#mx'].onclick();
   assert.match(modal.innerHTML,/data-tema="arte" aria-pressed="true"/);
   assert.equal(pane.scrollTop,75);
   S.done.vitral='hoje';
   test.openGamesMenu(true,'arte');
   assert.doesNotMatch(modal.innerHTML,/data-g="vitral"/);
   assert.match(modal.innerHTML,/data-g="pintar"/);
 }finally{
   [S.done,S.lastGame40,S.levels]=old;
   modal.querySelectorAll=query;test.closeModal();
 }
});

suite('Entregas • interromper a caminhada e completar as três rotas por gesto, sem repetir prêmios',()=>{
 const {Vila40,encomendas40}=test,old=structuredClone(S),modal=ids['#modal'];
 const query=modal.querySelectorAll,cursor=timers.length,options=Vila40.shops.map(p=>{
   const el=new Elem();el.dataset.box40=p.key;return el;
 });
 modal.querySelectorAll=s=>s==='[data-box40]'?options:[];
 const after=ms=>{
   const i=timers.findIndex((t,j)=>j>=cursor&&t.ms===ms);
   assert.ok(i>=0,'temporizador de '+ms+' ms');timers.splice(i,1)[0].f();
 };
 const gesture=(el,type='pointerup',y=320)=>{
   const e={pointerId:2,clientX:150,clientY:700,type:'pointerdown',preventDefault:noop};
   el.onpointerdown(e);
   el.onpointermove({...e,type:'pointermove',clientY:y});
   el['on'+type]({...e,type,clientY:y});
 };
 try{
   test.clearControls();test.closeScreen();test.closeModal();test.standUp();
   move('world',42,13);S.entregas40=0;S.stars=8;S.inv.baloes=1;
   test.tours37();ids['#post40'].onclick();ids['#start40'].onclick();
   assert.ok(P.mail40&&P.path.length);
   test.updatePlayer(.04);ids['#route40'].onclick();
   assert.ok(!P.mail40&&!P.path.length&&!P.cb);
   assert.equal(S.entregas40,0);
   for(let lap=0;lap<2;lap++)for(const [i,shop] of Vila40.shops.entries()){
     ids['#start40'].onclick();
     assert.ok(P.path.length,shop.id);
     for(let k=0;k<1200&&P.path.length;k++)test.updatePlayer(.04);
     assert.ok(!P.path.length&&!P.mail40&&!P.cb,shop.id);
     const [x,y]=BUILD.find(b=>b.id===shop.id).door;
     assert.ok(Math.hypot(P.fx-x-.5,P.fy-y-.5)<2.4);
     assert.ok(modal.innerHTML.includes(shop.ask));
     const basket=ids['#basket40'];
     basket.getBoundingClientRect=()=>({top:240,bottom:540,left:30,right:330,width:300,height:300});
     const el=options[i];
     const before=S.stars;
     if(!lap){
       gesture(el,'pointercancel');
       gesture(el,'pointerup',700);
       assert.equal(encomendas40.step(),i);
       gesture(el);assert.equal(S.stars,before);after(820);
       gesture(options[(i+1)%3]);
       assert.equal(ids['#hint40'].textContent,shop.hint);
       assert.equal(encomendas40.step(),i);
       assert.equal(S.stars,before);after(820);
     }
     gesture(el);gesture(el);
     assert.equal(encomendas40.step(),i+1);
     assert.equal(S.entregas40,lap?3:i+1);
     assert.equal(S.stars,before+(lap?0:2));
     assert.equal(S.inv.baloes,lap||i===2?2:1);
     after(860);
   }
   assert.match(modal.innerHTML,/REPETIR/);
 }finally{
   timers.splice(cursor);modal.querySelectorAll=query;
   test.cancelRoute();test.closeModal();Object.assign(S,old);move('world',42,13);
 }
});

suite('Cópia • entregas incompletas e último jogo são restaurados, inclusive em cópias antigas',()=>{
 const old=JSON.parse(fresh28);
 const restore=o=>test.Progresso.unpack(test.Progresso.pack(o),JSON.parse(fresh28),catalog28).state;
 delete old.entregas40;delete old.lastGame40;
 assert.equal(restore(old).entregas40,0);assert.equal(restore(old).lastGame40,null);
 const back=restore({...old,entregas40:2,lastGame40:'vitral'});
 assert.equal(back.entregas40,2);assert.equal(back.lastGame40,'vitral');
 for(const n of [-1,.5,4])assert.throws(()=>restore({...old,entregas40:n}));
});

suite('Viagem • a câmera segue a entrega e volta sem mudar a posição da Lorena',()=>{
 test.clearControls();test.closeScreen();test.closeModal();move('world',6,32);
 const light=S.light,agenda=test.agenda,a=agenda.trips,wet=a.wet;
 S.light='dia';a.wet=false;agenda.sync(0);
 test.follow41();
 assert.ok(test.watching());assert.equal(a.hasNote,false);
 const d=a.dispatch;
 // O portão abre inteiro exatamente quando a caminhonete passa por ele, na ida e na volta.
 const E=test.Estrada41,cruza=[...Array(72).keys()].filter(t=>{const p=E.frame(t);return p&&p.x<2.7&&Math.abs(p.y-E.gate.y)<1.6});
 assert.ok(cruza.some(t=>t<36)&&cruza.some(t=>t>37));
 for(const t of [8,12,36,61,66,...cruza]){
   agenda.sync(d+t);test.updateCam();render();
   assert.ok(a.hasNote);assert.equal(a.gate,cruza.includes(t)?1:0);
   assert.equal(P.fx,6.5);assert.equal(P.fy,32.5);
 }
 test.endRide41();assert.equal(test.watching(),false);
 assert.equal(a.travel,true);agenda.sync(d+73);assert.equal(a.hasNote,false);
 a.dispatch=null;S.light=light;a.wet=wet;agenda.sync();
});

suite('Conversa • toque ambíguo permite escolher entre dois retratos',()=>{
 test.closeModal();move('world',42,18);
 const people=['vini','ro'].map(id=>NPCS.find(n=>n.id===id));
 const light=S.light,save=people.map(n=>({...n}));S.light='dia';test.agenda.sync(0);
 people.forEach((n,i)=>Object.assign(n,{inside:false,fx:42.4+.2*i,fy:17.5}));
 const p=test.w2s(42.5*16,17.5*16,15),matches=test.neighbors41(p.x,p.y);
 for(const n of people)assert.ok(matches.some(m=>m.n===n),n.name);
 test.chooseFriend41(matches);
 assert.equal(ids['#friends41'].children.length,matches.length);
 test.closeModal();people.forEach((n,i)=>Object.assign(n,save[i]));S.light=light;test.agenda.sync();
});

suite('Banheira • abrir pelo móvel e completar a sequência com mudança de tamanho',()=>{
 const before={stars:S.stars,looks:JSON.stringify(S.looks),level:S.levels.banho42,day:S.done?.banho42};
 const tub=S.castleItems.find(a=>a.id==='banheira');
 move('castle',tub.gx,tub.gy+1);
 const target=targetAt((tub.gx+.5)*16,(tub.gy+.5)*16,tub.gx,tub.gy,false);
 target.run();assert.match(ids['#modal'].innerHTML,/BANHO DA LOLO/);
 ids['#go18'].onclick();
 const canvas=ids['.bath42'],rect=canvas.getBoundingClientRect;
 const loop=callbacks.at(-1);
 let time=0;
 const step=()=>loop(time+=80);
 const expect=phrase=>{step();assert.match(ids['#sayLine'].textContent,phrase)};
 const touch=(x,y,id=1)=>{
    const {width,height,left,top}=canvas.getBoundingClientRect();
    return {button:0,preventDefault:noop,clientX:left+width*x/720,clientY:top+height*y/480,pointerId:id};
 };
 const drag=(x,y,u,v)=>{canvas.onpointerdown(touch(x,y));canvas.onpointerup(touch(u,v))};
 try{
   expect(/torneira/);drag(120,184,120,184);
   for(let j=0;j<18;j++)step();
   expect(/patinho/);
   canvas.getBoundingClientRect=()=>({width:312,height:208,left:24,top:210});
   drag(360,410,210,281);expect(/esponja/);
   canvas.onpointerdown(touch(280,110));canvas.onpointermove(touch(433,110,2));canvas.onpointercancel(touch(433,110));
   expect(/esponja/);
   drag(277,112,443,112);expect(/ducha/);
   canvas.getBoundingClientRect=()=>({width:510,height:340,left:194,top:77});
   drag(445,112,277,112);expect(/toalha/);
   drag(277,112,443,112);expect(/pente/);
   drag(280,115,440,115);step();assert.equal(test.session().earned,1);
   drag(280,115,440,115);step();assert.equal(S.stars,before.stars+1);
   assert.equal(JSON.stringify(S.looks),before.looks);
   test.finishGame();assert.equal(S.levels.banho42,1);assert.ok(S.done.banho42);
   assert.equal(S.stars,before.stars+3);
   ids['#more'].onclick();assert.equal(test.session().level,2);
   test.closeScreen();const n=callbacks.length;step();assert.equal(callbacks.length,n);
 }finally{
   canvas.getBoundingClientRect=rect;test.closeScreen();S.stars=before.stars;
   if(before.level)S.levels.banho42=before.level;else delete S.levels.banho42;
   if(before.day)S.done.banho42=before.day;else delete S.done.banho42;
 }
});

suite('Cozinha • servir, comprar, comer sentado, lavar e guardar nos móveis do castelo',()=>{
 const before={bag:S.bag,castleItems:S.castleItems,stars:S.stars,inHand:S.inHand,room:S.room};
 const table={id:'mesa',gx:31,gy:16},chair={id:'cadeira',gx:30,gy:16,rot:0};
 const sink={id:'pia',gx:32,gy:13},stove={id:'fogao',gx:29,gy:13},fridge={id:'geladeira',gx:26,gy:13};
 function open(it){
   const target=targetAt(it.gx*16+8,it.gy*16+8,it.gx,it.gy,true);
   assert.equal(target.furniture,it);target.run();
   const panel=ids['#meal42'];panel.contains=()=>true;
   return panel;
 }
 function tap(panel,dataset){
   const b={dataset,classList:{contains:()=>false}};
   panel.onclick({target:{closest:()=>b}});
 }
 try{
   test.standUp();test.cancelRoute();move('castle',32,18);S.room='cozinha';
   S.castleItems=[table,chair,sink,stove,fridge];S.stars=8;S.inHand='g:pao';S.bag={'g:pao':1};
   let panel=open(table);assert.match(panel.innerHTML,/data-serve="g:pao"/);
   tap(panel,{serve:'g:pao'});assert.equal(S.inHand,undefined);assert.equal(S.bag['g:pao'],undefined);
   assert.equal(table.plates42[0],'g:pao');
   panel=open(fridge);assert.match(panel.innerHTML,/data-buy="g:maca"/);
   tap(panel,{buy:'g:maca'});assert.equal(S.stars,7);assert.equal(table.plates42[1],'g:maca');
   tap(panel,{remove:'0'});assert.equal(S.bag['g:pao'],1);
   tap(panel,{eat:'1'});assert.ok(P.path.length);test.cancelRoute();
   assert.equal(table.plates42[1],'g:maca');
   panel=open(table);tap(panel,{eat:'1'});
   for(let i=0;i<130&&P.path.length;i++)test.updatePlayer(.03);
   assert.equal(P.pose?.it,chair);assert.equal(P.pose.dining42,1);assert.equal(chair.rot,0);
   assert.equal(P.act.k,3);assert.equal(table.plates42[1],'lavar');render();
   panel=open(sink);assert.match(panel.innerHTML,/data-wash="1"/);tap(panel,{wash:'1'});
   assert.equal(table.plates42[1],null);
   panel=open(stove);assert.match(panel.innerHTML,/data-cook="0"/);
   tap(panel,{cook:'0'});tap(panel,{buy:'c:tomate',ingredient:'0'});tap(panel,{buy:'g:farinha',ingredient:'0'});
   assert.equal(S.stars,3);assert.equal(S.bag['c:tomate'],1);assert.equal(table.plates42[0],null);
   tap(panel,{cook:'0'});assert.equal(table.plates42[0],'g:pizza');
   assert.equal(S.bag['g:pizza'],undefined);assert.equal(S.bag['c:tomate'],undefined);
   const placed=test.roomParts(0).find(a=>a.source===table),pt=test.w2s(placed.X,placed.Y,12);
   assert.equal(test.roomPick(pt.x,pt.y)?.source,table);
   test.closeModal();render();
 }finally{
   test.closeModal();test.standUp();test.cancelRoute();Object.assign(S,before);P.act=null;
   move('world',42,13);
 }
});
suite('Cozinha • cópias preservam pratos válidos, recusam dados estranhos e aceitam mesas antigas',()=>{
 const s=JSON.parse(fresh28),it={id:'mesa',gx:31,gy:16},read=()=>test.Progresso.unpack(test.Progresso.pack(s),S,catalog28).state.castleItems[0];
 s.castleItems=[it];assert.equal(read().plates42,undefined);
 it.plates42=['g:suco','lavar'];assert.equal(read().plates42[0],'g:suco');assert.equal(read().plates42[1],'lavar');
 for(const plates of [['g:pao'],['g:pao',null,'g:pao'],['s:cenoura',null],['d:desconhecido',null],{},null]){
   it.plates42=plates;assert.throws(read);
 }
 it.id='cadeira';it.plates42=['d:cupcake',null];assert.throws(read);
});

suite('Níveis • aviso de liberação, cadeados e repetição de uma etapa já vencida',()=>{
 const modal=ids['#modal'],query=modal.querySelectorAll;
 const saved=[S.levels,S.done,S.lastGame40,S.stars,S.inv,S.presentes25,S.voice];
 const buttons=Array.from({length:5},(_,j)=>{const el=new Elem();el.dataset.level=String(j+1);return el});
 modal.querySelectorAll=sel=>sel==='[data-level]'?buttons:[];
 try{
   S.done={};S.levels={};S.inv={};S.presentes25={};S.voice=false;
   const select=()=>test.openSelection40('tijolos',noop);
   select();
   assert.match(modal.innerHTML,/Passe do nível 1 para liberar o 2/);
   assert.equal((modal.innerHTML.match(/ data-locked42/g)||[]).length,4);
   buttons[4].onclick();assert.match(ids['#guide42'].textContent,/nível 4 para abrir o 5/);ids['#go18'].onclick();
   assert.equal(test.session().level,1);
   test.finishGame();
   assert.match(ids['#gbody'].innerHTML,/NÍVEL 2 LIBERADO/);
   test.closeScreen();select();
   assert.match(modal.innerHTML,/Nível 1, concluído/);
   assert.match(modal.innerHTML,/Nível 2, liberado/);
   assert.equal((modal.innerHTML.match(/ data-locked42/g)||[]).length,3);
   buttons[0].onclick();
   assert.match(ids['#start42'].textContent,/REPETIR/);
   ids['#go18'].onclick();test.finishGame();
   assert.doesNotMatch(ids['#gbody'].innerHTML,/LIBERADO/);
   assert.equal(S.levels.tijolos,1);
   test.closeScreen();S.levels.tijolos=5;select();
   assert.match(modal.innerHTML,/completou os cinco níveis/);
   assert.doesNotMatch(modal.innerHTML,/ data-locked42/);
 }finally{
   modal.querySelectorAll=query;
   [S.levels,S.done,S.lastGame40,S.stars,S.inv,S.presentes25,S.voice]=saved;
   test.closeModal();test.closeScreen();
 }
});

suite('Toque • curva agrupada no tablet respeita a ordem das estrelas e ignora o outro dedo',()=>{
 const H=vm.runInContext('Historias',context),create=H.create;
 const saved=[S.stars,S.lastGame40,S.voice];
 let g;
 H.create=(...args)=>g=create(...args);
 try{
   S.voice=false;test.openGame('estrelas',1);
   const cv=ids['.touch29'];
   const point=(j,pointerId=7)=>{
     const [x,y]=g.points[g.seq.indexOf(j)];
     return {clientX:30+x*300/720,clientY:240+y*300/480,pointerId,preventDefault:noop};
   };
   cv.onpointerdown(point(0));
   cv.onpointermove({...point(3),getCoalescedEvents:()=>[point(1),point(2,4)]});
   assert.ok(g.n>=2);assert.ok(!g.won);
   cv.onpointercancel(point(3));
   cv.onpointerdown(point(g.n-1));
   const toGo=g.points.slice(g.n).map((_,j)=>point(j+g.n));
   cv.onpointermove({...point(4),getCoalescedEvents:()=>toGo});
   cv.onpointerup(point(4));
   assert.ok(g.won);assert.equal(S.stars,saved[0]+1);
 }finally{
   H.create=create;[S.stars,S.lastGame40,S.voice]=saved;test.closeScreen();
 }
});
suite('Cozinha • arrastar até o segundo prato respeita cancelamento, outro dedo e mudança de tamanho',()=>{
 const before={bag:S.bag,castleItems:S.castleItems,room:S.room};
 const table={id:'mesa',gx:31,gy:16};let panel,previous;
 try{
   S.castleItems=[table];S.bag={'d:cupcake':2};S.room='cozinha';
   test.cancelRoute();test.standUp();move('castle',32,17);
   targetAt(504,264,31,16,true).run();panel=ids['#meal42'];
   const button=new Elem(),blank=new Elem();
   button.dataset.serve='d:cupcake';blank.dataset.slot='1';
   previous=panel.querySelectorAll;panel.querySelectorAll=()=>[blank];
   const gesture=(type,x,y,pointerId=4)=>panel['on'+type]({type,pointerId,button:0,clientX:x,clientY:y,target:{closest:()=>button}});
   gesture('pointerdown',120,503);gesture('pointermove',180,318);gesture('pointerup',180,318,6);
   assert.equal(table.plates42,undefined);
   gesture('pointercancel',180,318);assert.equal(S.bag['d:cupcake'],2);
   gesture('pointerdown',113,514);gesture('pointermove',180,318);gesture('pointerup',4,8);
   assert.equal(table.plates42,undefined);assert.equal(S.bag['d:cupcake'],2);
   gesture('pointerdown',113,514);gesture('pointermove',180,318);
   blank.getBoundingClientRect=()=>({left:365,top:44,width:202,height:96});
   gesture('pointerup',440,101);assert.equal(table.plates42[1],'d:cupcake');assert.equal(table.plates42[0],null);
   assert.equal(S.bag['d:cupcake'],1);gesture('lostpointercapture',440,101);
   assert.equal(S.bag['d:cupcake'],1);
 }finally{
   if(panel)panel.querySelectorAll=previous;
   test.closeModal();Object.assign(S,before);move('world',42,13);
 }
});

suite('As 75 atividades têm uma dica inicial gravada e as contas usam o leitor só quando solicitado',()=>{
 const {say}=test,{Locucao39,Falas39}=vm.runInContext('({Locucao39,Falas39})',context);
 assert.equal(test.trilha25.length,75);
 // Carrinho e drone mudaram de controle, formas e contas mudaram de cenário: a dica nova usa a voz do aparelho.
 for(const id of test.trilha25)if(!['voo','pista','formas','contas','balanca'].includes(id))assert.ok(Falas39[Locucao39.guide(id)],id);
 const old=context.LorenaVoz,voice=S.voice,reader=S.reader42,lines=[];
 context.LorenaVoz={say:t=>lines.push(t),cancel:noop};S.voice=true;delete S.reader42;
 try{
   const line='Quanto é 6 mais 3?';
   say(line,true);assert.equal(lines.length,0);
   say(line,true,null,true);assert.deepEqual(lines,[line]);
   test.openConfig();ids['#autoRead42'].onclick();assert.equal(S.reader42,true);
   say(line,true);assert.equal(lines.length,2);
   ids['#tapRead42'].onclick();say(line,true);assert.equal(lines.length,2);
   S.voice=false;say(line,true,null,true);assert.equal(lines.length,2);
 }finally{
   test.closeModal();S.voice=voice;S.reader42=reader;context.LorenaVoz=old;
 }
});

suite('Vila • caminhada contínua por todas as casas de terreno livre, sem bolsões isolados',t=>{
 const {garden,boxes}=S,inside=NPCS.map(n=>n.inside);
 const {FORAGE,GBOX_SPOTS,RESERVED,BLOCK,SIGNS,TREES,treeIndex}=test.rotas43;
 try{
   test.clearControls();test.standUp();move('world',42,13);
   // Isolar o terreno. O percurso com personagens em movimento já é
   // verificado no teste de portas e estações do Vale.
   for(const n of NPCS)n.inside=true;
   S.garden=[];S.boxes=test.defaultState().boxes;test.assignBoxes();
   const seen=new Set(['42,13']),stack=[[42,13]];
   let steps=0;
   function walk([x,y]){
     assert.ok(test.goTo(x,y),x+','+y);
     assert.equal(P.path.length,1);
     for(let i=0;i<48&&P.path.length;i++)test.updatePlayer(.04);
     assert.equal(P.fx,x+.5);assert.equal(P.fy,y+.5);
     assert.ok(!blocked(x,y));steps++;
   }
   while(stack.length){
     const [x,y]=stack.at(-1);
     const next=[[x-1,y],[x,y+1],[x+1,y],[x,y-1]].find(([a,b])=>!seen.has(a+','+b)&&!blocked(a,b));
     if(next){
       seen.add(next.join(','));stack.push(next);walk(next);
     }else{
       stack.pop();if(stack.length)walk(stack.at(-1));
     }
   }
   assert.ok(seen.size>4800);
   for(let y=2;y<test.MH-2;y++)for(let x=2;x<test.MW-2;x++)
     if(!blocked(x,y))assert.ok(seen.has(x+','+y),'clareira isolada em '+x+','+y);
   for(const k of test.gates23)assert.ok(seen.has(k),'portão '+k);
   for(const [x,y] of GBOX_SPOTS)assert.ok([[x-1,y],[x+1,y],[x,y-1],[x,y+1]].some(p=>seen.has(p.join(','))));
   for(const [x,y] of SIGNS)assert.ok(!test.Estrada41.lanes.has(x+','+y),'placa sobre a estrada');
   for(const {x,y} of FORAGE)assert.ok(!BLOCK.has(x+','+y),'coleta sob um objeto');
   for(const o of test.STATIC)if(o.herb){
     const k=o.herb.join(',');
     assert.ok(!RESERVED.has(k)&&!BLOCK.has(k)&&!test.Estrada41.lanes.has(k));
   }
   assert.ok(new Set(TREES.map(tr=>tr.style)).size>=14);
   for(const tr of TREES)if(treeIndex(tr)<2)assert.equal(tr.style,treeIndex(tr));
   t.diagnostic(seen.size+' casas livres e '+steps+' deslocamentos a pé');
 }finally{
   NPCS.forEach((n,i)=>n.inside=inside[i]);
   Object.assign(S,{garden,boxes});test.clearControls();move('world',42,13);
 }
});

suite('Vila • uma nova obstrução desvia o passeio sem atravessar a quina nem acionar o destino à distância',()=>{
 const {garden,boxes}=S;
 try{
   test.clearControls();S.garden=[];S.boxes=[];move('world',56,64);
   let arrived=0;
   assert.ok(test.goTo(61,64,()=>arrived++));
   assert.ok(P.path.some(([x,y])=>x===58&&y===64));
   test.updatePlayer(.04);
   S.garden.push({id:'canteiro',gx:58,gy:64});
   let deviation=false;
   for(let i=0;i<128&&P.path.length;i++){
     test.updatePlayer(.04);
     assert.ok(!blocked(Math.floor(P.fx),Math.floor(P.fy)));
     if(Math.floor(P.fy)!==64)deviation=true;
   }
   assert.ok(deviation);assert.equal(arrived,1);
   assert.deepEqual([P.fx,P.fy],[61.5,64.5]);
   assert.ok(test.goTo(59,64,()=>arrived++));
   S.garden.push({id:'canteiro',gx:59,gy:64});
   for(let i=0;i<24&&P.path.length;i++)test.updatePlayer(.04);
   assert.equal(arrived,1);assert.ok(!P.path.length);assert.equal(P.cb,null);
 }finally{
   Object.assign(S,{garden,boxes});test.clearControls();move('world',42,13);
 }
});

suite('Vila • rotação conserva o centro possível e o arraste de presentes permite voltar à origem',()=>{
 const {garden,boxes}=S;
 try{
   test.clearControls();S.garden=[];S.boxes=[];move('world',56,64);
   const id=Object.keys(test.ITEMS).find(id=>test.ITEMS[id].s==='jardim'&&test.ITEMS[id].w===3&&test.ITEMS[id].h===2);
   assert.ok(id);
   const car={id,gx:58,gy:65};S.garden.push(car);
   const center=()=>[car.gx+test.fw(car)/2,car.gy+1-test.fh(car)/2];
   const original=center();
   for(let i=0;i<4;i++){
     assert.ok(test.rotatePiece(S.garden,car));
     for(const [n,p] of center().entries())assert.ok(Math.abs(original[n]-p)<=.5);
   }
   assert.deepEqual(center(),original);
   // O vaso atrás do veículo força um ajuste de meia casa no primeiro giro.
   S.garden.push({id:'canteiro',gx:58,gy:63});
   for(let i=0;i<4;i++){
     assert.ok(test.rotatePiece(S.garden,car));
     assert.ok(!test.occ(car,58,63));
   }
   assert.deepEqual(center(),original);S.garden.pop();
   test.liftItem({arr:S.garden,it:car});
   const point=test.w2s(60.5*16,64*16);test.dragTo(point.x,point.y);
   assert.deepEqual(center(),[60.5,64]);
   test.cancelDrag();assert.deepEqual(center(),original);
   move('world',37,20);
   const gift={id:'canteiro',gx:36,gy:19};S.garden=[gift];
   test.liftItem({arr:S.garden,it:gift});
   for(const y of [20,19]){
     const p=test.w2s(36.5*16,(y+.5)*16);test.dragTo(p.x,p.y);assert.equal(gift.gy,y);
   }
   test.cancelDrag();
 }finally{
   test.cancelDrag();Object.assign(S,{garden,boxes});test.clearControls();move('world',42,13);
 }
});

suite('Vila • convites exclusivos dos familiares, cães e atendentes',()=>{
 const {Familia,venues}=test,assigned=new Map();
 function add(game,person){
   assert.ok(test.GAMES[game],game);
   assert.ok(!assigned.has(game),game+' aparece com '+person+' e '+assigned.get(game));
   assigned.set(game,person);
 }
 for(const n of Object.values(Familia.profiles))for(const id of n.games)add(id,n.id);
 for(const pet of Familia.dogs){
   for(const id of Familia.petGames[pet])add(id,pet);
   if(pet!=='kurt')assert.deepEqual(NPCS.find(n=>n.id===pet).games,Familia.petGames[pet]);
 }
 for(const n of [...Object.values(Familia.staff).filter(n=>n.games),Familia.lolo])for(const id of n.games)add(id,n.id);
 assert.equal(assigned.size,75,'todo jogo tem quem convide');
 for(const [shop,,id] of venues)if(test.GAMES[id]){
   // O jogo da loja é de quem atende ou vem com o recado de quem cuida daquilo.
   const quem=Familia.stores[shop]?.[0]||(Familia.staff[shop].games?.includes(id)?Familia.staff[shop].id:null);
   if(quem)assert.equal(assigned.get(id),quem);else assert.ok(Familia.convites[shop].includes(Familia.profiles[assigned.get(id)].name),shop);
 }
 assert.deepEqual([...Familia.profiles.debs.games],['garagem','patio43','pneus43']);
});
suite('Retratos • todos os convites da família têm uma ilustração diferente',()=>{
 const {Familia,npcPortrait}=test,seen=new Set();
 const people=[...Object.values(Familia.profiles),...Familia.dogs.map(id=>({id,ani:id})),{id:'lorena'}];
 for(const n of people){
   const img=npcPortrait(n);
   assert.equal(img.className,'rosto43',n.id);
   assert.equal(img['aria-label'],n.name||n.id);
   seen.add(context.__retratos.caminho(n.ani||n.id));
 }
 assert.equal(seen.size,24);
 for(const f of seen)assert.ok(fs.statSync(f).size>7000,f);
});
suite('Abertura • a espera pela imagem não dispara o desenho antigo',()=>{
 const {CAPA,drawTitle}=test,w=ids['#tcan'].width,prior=CAPA.complete;
 try{CAPA.complete=false;drawTitle();assert.equal(ids['#tcan'].width,w)}
 finally{CAPA.complete=prior}
 const html=fs.readFileSync('index.html','utf8');
 assert.equal(html.includes('_drawTitle'),false);
 assert.ok(html.includes('id="title" class="boot43"'));
});

suite('Mapa • os 13 destinos e as 24 portas a pé, parada e troca de percurso',()=>{
 const speech=S.voice,oldTitle=test.title(true);
 S.voice=false;test.closeScreen();test.closeModal();test.clearControls();move('world',42,13);
 const start=()=>{
   game.openMap();
   assert.match(ids['#modal'].innerHTML,/id="foot45"/);
   ids['#foot45'].onclick();
   assert.equal(ids['#foot45']['aria-pressed'],'true');
 };
 const finish=name=>{
   if(P.path.length){
     assert.ok(test.outing(),name);
     assert.equal(ids['#dest45'].textContent,name);
     render();
   }
   for(let k=0;k<1000&&P.path.length;k++)test.update(.08);
   assert.equal(P.path.length,0,name);
   assert.equal(test.outing(),null,name);
   assert.ok(!blocked(Math.floor(P.fx),Math.floor(P.fy)),name);
 };
 try{
   start();ids['#viagens21'].children.at(-1).onclick();
   assert.ok(P.path.length);test.update(.3);ids['#walk45'].onclick();
   assert.equal(test.outing(),null);assert.equal(P.path.length,0);
   start();ids['#viagens21'].children.at(-1).onclick();
   test.keys.ArrowLeft=true;test.update(.1);test.keys.ArrowLeft=false;
   assert.equal(test.outing(),null);assert.equal(P.path.length,0);
   for(const [i,r]of test.REGIONS.entries()){
     start();ids['#viagens21'].children.at(i-test.REGIONS.length).onclick();
     finish(r.n);
     assert.ok(Math.hypot(P.fx-r.go[0]-.5,P.fy-r.go[1]-.5)<3.5,r.n);
   }
   for(const building of BUILD){
     const [x,y]=building.door;
     start();
     const map=ids['#mapw'].children.at(-1);
     map.onclick({clientX:30+300*(x+.5)/test.MW,clientY:240+300*(y-.5)/test.MH});
     finish(building.id==='castelo'?'CASTELO':test.SHOPS[building.id]?.n||'CASA');
     assert.ok(Math.hypot(P.fx-x-.5,P.fy-y-1.5)<3.5,building.id);
   }
   game.openMap();ids['#viagens21'].children.at(-15).onclick();runTimer(205);runTimer(80);
   assert.equal(P.path.length,0);assert.ok(Math.hypot(P.fx-42.5,P.fy-13.5)<3.5);
 }finally{
   test.keys.ArrowLeft=false;test.closeModal();test.clearControls();test.title(oldTitle);
   S.voice=speech;move('world',42,13);
 }
});
suite('Catálogo • manter o tema ao subir de nível, experimentar uma novidade e voltar',()=>{
 const modal=ids['#modal'],query=modal.querySelectorAll;
 const old=[S.done,S.lastGame40,S.levels,S.voice,S.coins];
 const card=new Elem();card.dataset.g='vitral';
 modal.querySelectorAll=s=>s==='[data-g]'?[card]:[];
 try{
   S.done={};S.levels={};S.voice=false;
   test.openGamesMenu(false,'arte');
   const pane=ids['#modal .g15all'];
   pane.scrollTop=123;card.onclick();ids['#go18'].onclick();
   assert.equal(test.session().id,'vitral');
   test.finishGame();
   assert.match(ids['#gbody'].innerHTML,/id="other45"/);
   assert.equal(test.nextNew45('vitral','arte'),'colorir47','primeiro, outro jogo da Tia Mariana');
   ids['#more'].onclick();
   assert.equal(test.session().level,2);
   pane.scrollTop=0;ids['#gx'].onclick();
   assert.equal(test.session(),null);
   assert.match(modal.innerHTML,/data-tema="arte" aria-pressed="true"/);
   assert.equal(pane.scrollTop,123);
   card.onclick();ids['#go18'].onclick();test.finishGame();
   ids['#other45'].onclick();ids['#go18'].onclick();
   assert.equal(test.session().id,'colorir47');
   S.done=Object.fromEntries(test.trilha25.map(id=>[id,true]));
   assert.equal(test.nextNew45('pintar','arte'),undefined);
   test.finishGame();
   assert.doesNotMatch(ids['#gbody'].innerHTML,/id="other45"/);
   ids['#gx'].onclick();assert.equal(pane.scrollTop,123);
 }finally{
   [S.done,S.lastGame40,S.levels,S.voice,S.coins]=old;
   modal.querySelectorAll=query;test.closeScreen();test.closeModal();
 }
});
suite('Início das partidas • as 315 fases abrem com o título e retornam ao catálogo',()=>{
 const old=[S.done,S.levels,S.lastGame40,S.voice],tried=new Set();
 try{
   S.done={};S.voice=false;
   S.levels=Object.fromEntries(test.catalogo30.map(id=>[id,5]));
   const back=()=>test.openGamesMenu(false,'todos',82,true);
   for(const id of test.catalogo30){
     for(let level=1;level<=5;level++){
       S.levels[id]=level-1;
       test.openSelection40(id,back);
       assert.match(ids['#modal'].innerHTML,/id="go18"/);
       ids['#go18'].onclick();
       assert.equal(test.session().id,id);
       assert.equal(test.session().level,level);
       assert.ok(ids['#screen'].innerHTML.includes(test.GAMES[id].name),id);
       assert.ok(ids['#gbody'].innerHTML.length>0,id);
       const host=Object.values(test.Familia.profiles).find(p=>p.games.includes(id));
       if(host&&ids['#gbody'].innerHTML.includes('touch29'))assert.ok(ids['#gbody'].innerHTML.includes(host.name),id);
       ids['#gx'].onclick();
       assert.equal(test.session(),null);
       assert.equal(ids['#modal .g15all'].scrollTop,82);
       tried.add(id+':'+level);
     }
   }
   assert.equal(tried.size,375);
 }finally{
   [S.done,S.levels,S.lastGame40,S.voice]=old;
   test.closeScreen();test.closeModal();
 }
});
suite('Lanterna do Airton • gestos no tabuleiro em pé e deitado, ajuda, pausa e cinco vitórias',()=>{
 const B=vm.runInContext('Bosque44',context),make=B.make;
 const data={levels:S.levels,voice:S.voice,stars:S.stars};
 const hidden=context.document.hidden,begin=callbacks.length;
 let g,now=5000;
 B.make=(...args)=>g=make(...args);S.levels={};S.voice=false;
 S.curta48=true;
 try{
   test.openGame('luz',1);
   for(let level=1;level<=5;level++){
     assert.equal(test.session().level,level);
     assert.match(ids['#gbody'].innerHTML,/Vovô Airton/);
     const cv=ids['.touch29'],rect=cv.getBoundingClientRect;
     const w=level%2===1?312:543,h=w*2/3;
     cv.getBoundingClientRect=()=>({top:142,left:21,width:w,height:h});
     const pt=([x,y],pointerId=1)=>({pointerId,button:0,preventDefault:noop,clientX:21+x*w/720,clientY:142+y*h/480});
     const swipe=(a,b)=>{cv.onpointerdown(pt(a));cv.onpointermove(pt(b));cv.onpointerup(pt(b))};
     const tick=()=>{
       const i=callbacks.findLastIndex(f=>f.name==='animateBoard');
       assert.ok(i>=begin);callbacks.splice(i,1)[0](now+=50);
     };
     tick();ids['#see44'].onclick();assert.equal(g.help,g.clock);
     swipe([145+215*g.order.indexOf(1),394],[350,161]);
     assert.match(ids['#sayLine'].textContent,/Deslize o botão/);
     swipe([230,322],[492,322]);
     for(const p of g.queue){
       const pos=[p.x,p.y];
       assert.match(ids['#sayLine'].textContent,/Ilumine/);
       cv.onpointerdown(pt(pos));tick();tick();cv.onpointerdown(pt([40,8],3));
       cv.onpointermove(pt([44,12],3));assert.ok(g.progress>0);
       context.document.hidden=true;tick();context.document.hidden=false;
       assert.equal(g.progress,0);assert.equal(g.drag,null);cv.onpointerup(pt(pos));
       cv.onpointerdown(pt(pos));
       for(let j=0;j<12&&g.drag;j++)tick();
       cv.onpointerup(pt(pos));
       if(g.task==='leaves')swipe([360,237],[540,237]);
       if(g.task==='tent')swipe([360,160],[360,325]);
       if(g.task==='bridge'){
         const circle=Array.from({length:17},(_,j)=>pt([368+78*Math.cos(j*.36),324+78*Math.sin(j*.36)]));
         cv.onpointerdown(circle[0]);cv.onpointermove({...circle.at(-1),getCoalescedEvents:()=>circle});cv.onpointerup(circle.at(-1));
       }
       if(g.task==='chest')swipe([162,335],[460,294]);
     }
     if(level>1){
       assert.match(ids['#sayLine'].textContent,/estrela pelo caminho/);
       cv.onpointerdown(pt(g.journey[0]));for(const xy of g.journey)cv.onpointermove(pt(xy));
       cv.onpointerup(pt(g.journey.at(-1)));
     }
     assert.equal(g.won,true);assert.equal(test.session().earned,1);cv.getBoundingClientRect=rect;
     timers.filter(t=>t.ms===1450).at(-1).f();
     assert.equal(S.levels.luz,level);
     if(level<5)ids['#more'].onclick();
   }
 }finally{
   S.curta48=false;B.make=make;test.closeScreen();callbacks.splice(begin);Object.assign(S,data);context.document.hidden=hidden;
 }
});

suite('Noite no castelo • Papai Vini e Mamãe Ro dividem a cama e dormir traz a manhã',()=>{
 const B=context.__bairro,bed=S.castleItems.filter(i=>i.id==='camaCasal');
 assert.equal(bed.length,1);assert.deepEqual([test.fw(bed[0]),test.fh(bed[0])],[3,3]);
 for(let x=bed[0].gx;x<bed[0].gx+3;x++)for(let y=bed[0].gy;y>bed[0].gy-3;y--){
   assert.equal(test.Palacio.reserved(x,y),false);
   assert.ok(!S.castleItems.some(i=>i!==bed[0]&&!test.ITEMS[i.id]?.flat&&test.occ(i,x,y)),'cama sobre outro móvel');
 }
 move('castle',18,19);
 for(const room of test.Palacio.rooms)assert.ok(findPath(18,19,(x,y)=>x>=room.x&&x<room.x+12&&y>=room.y0&&y<=room.y1),room.id);
 assert.equal(test.Palacio.room(bed[0].gx,bed[0].gy).id,'casal','a cama do casal fica no quarto deles');
 for(const id of ['castical','poltrona','penteadeira','guardaroupa'])assert.ok(S.castleItems.some(i=>i.id===id&&test.Palacio.room(i.gx,i.gy).id==='casal'),id);
 const antes=JSON.stringify(S.castleItems);assert.equal(test.Palacio.suite(S,test.ITEMS,test.occ),false);assert.equal(JSON.stringify(S.castleItems),antes);
 const lolo=S.castleItems.find(i=>i.id==='cama');
 assert.ok(findPath(18,19,(x,y)=>Math.abs(x-lolo.gx)+Math.abs(y-lolo.gy)<=2),'a cama da Lorena continua acessível');
 const old=[S.day34,S.light];
 try{
   for(const [de,luz] of [[3150,'auto'],[300,'auto'],[2100,'auto'],[1200,'noite']]){
     S.day34=de;S.light=luz;const p=B.wake(S);assert.equal(B.clock(S),'07:30');assert.equal(S.light,'auto');assert.ok(p>0&&p<=3600);
   }
   S.day34=1200;assert.equal(B.wake(S),3525);
 }finally{[S.day34,S.light]=old}
});
suite('Partida • sobe de dificuldade, fecha com um desafio e guarda até três estrelas',()=>{
 const P48=context.__partida;
 for(const id of Object.keys(test.GAMES))for(let n=1;n<=5;n++)for(let vez=0;vez<6;vez++){
   const p=P48.plano(id,n,vez),core=p.filter(r=>!r.desafio);
   assert.ok(core.length>=1&&core.length<=4,id);assert.ok(core.every((r,i)=>r.level>=n&&r.level<=5&&(!i||r.level>=core[i-1].level)),id+n);
   assert.equal(core[0].level,n);if(id!=='colorir47')assert.ok(p.at(-1).desafio,id);
   assert.deepEqual([...P48.plano(id,n,vez,false)].map(r=>r.level),[n]);
 }
 assert.deepEqual([0,1,3,4].map(P48.estrelas),[3,2,2,1]);
 const s={};assert.equal(P48.guardar(s,'formas',2,2),true);assert.equal(P48.guardar(s,'formas',2,1),false);assert.equal(s.estrelas48.formas[1],2);
 assert.deepEqual(Object.keys(P48.validar({formas:[1,2,3,0,0],x:[1],memoria:[9,0,0,0,0]})),['formas']);
});
suite('Vida 5.0 • o poço e a árvore contam nas missões, e a fonte atende o toque e o botão',()=>{
 test.closeModal();test.standUp();test.cancelRoute();S.light='auto';S.day34=1200;test.agenda.sync();
 const jogos=S.hoje47.m.slice(0,2),missao=k=>{S.hoje47={...S.hoje47,m:[...jogos,['vila',k,0]],n:[0,0,0]}};
 const poco=test.Vale.spots.find(p=>p.id==='poco');move('world',poco.x,poco.face);
 missao(3);S.field['6,19']={c:'milho',st:0,w:false,t:0};test.farmTarget(poco).run();assert.equal(S.hoje47.n[2],1);
 test.closeModal();missao(0);
 const tr=test.rotas43.TREES.find(t=>test.rotas43.treeIndex(t)===0);S.treeT={};
 for(let i=0;i<2;i++){S.treeT={};move('world',tr.x,tr.y+1);targetAt(tr.x*16+8,tr.y*16+8,tr.x,tr.y,true).run();runTimer(300)}
 assert.equal(S.hoje47.n[2],2);
 move('world',40,25);assert.equal(targetAt(42.5*16,26*16,42,26,false)?.lbl,'DESEJO');assert.equal(targetAt(41*16+8,26*16+8,41,26,true)?.lbl,'DESEJO');
 // O toque precisa mesmo levar a Lolo até a borda e gastar a moeda.
 for(const [x,y] of [[40,28]]){
  move('world',x,y);S.stars=5;targetAt(42.5*16,26*16,42,26,false).run();
  for(let i=0;i<400&&S.stars===5;i++)test.updatePlayer?.(.05);
  assert.ok(S.stars===4||P.path.length||P.cb,'fonte de '+x+','+y);
 }
 test.clearControls();
 render();
});
