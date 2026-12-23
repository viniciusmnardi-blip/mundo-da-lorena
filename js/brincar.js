/* Cada jogo tem uma cena de referência, uma instrução falada e tentativas livres. */
function instalarBrincadeiras({GAMES,G15,body,shuffle,say,setLine,goodRound,badTry,tone,SFX,session,paused,sound}){
 const fig=(id,alt='')=>typeof Objetos==='undefined'?alt:'<img class="fig21" src="'+Objetos.url(id)+'" alt="'+alt+'">';
 const ordem='frutas estrelas correio palavras pintar formas memoria bichos mover arrumar cha cozinhar silabas contas guardar cultivar musica lavar sequencia tempo'.split(' ');
 function capa(id){
   const i=ordem.indexOf(id);
   if(id==='bolhas')return '<span class="cena18 piscina18"><i></i></span>';
   return '<span class="cena18" style="background-position:'+((i%4)*100/3)+'% '+(Math.floor(i/4)*25)+'%"></span>';
 }
 function jogo(id,nome,ajuda,icone,fn){
  G15[id]=[nome,ajuda,3];
  GAMES[id]={name:nome,icon:icone,rounds:1,thanks:'Que legal, Lorena!',next(){
   const g=session(),area=body();
   area.innerHTML='<div class="say" id="sayLine"></div><div class="brincar18"><div class="amostra18"></div><div class="opcoes18"></div></div>';
   const sample=area.querySelector('.amostra18'),panel=area.querySelector('.opcoes18');
   const active=()=>session()===g&&!g.lock&&area.isConnected&&!paused();
   function escolha(nome,html,click){
    const b=document.createElement('button');b.innerHTML=html;b.setAttribute('aria-label',nome);
    b.onclick=()=>{if(active())click(b)};panel.appendChild(b);return b;
   }
   if(id!=='lavar'&&id!=='tempo')setLine(ajuda,ajuda);
   fn({sample,panel,active,escolha});
  }};
 }
 jogo('musica','MELODIA','Escute e repita as duas notas.','estrela_1_acesa',({sample,active,escolha})=>{
  const seq=shuffle([0,1,2]).slice(0,2),labels=['Dó','Mi','Sol'];
  let busy=false,step=0;
  sample.innerHTML='<button class="cbtn" aria-label="Ouvir de novo">OUVIR</button>';
  const notes=labels.map((n,i)=>escolha(n,fig(['bolaR','bolaO','bolaA'][i])+'<b>'+n+'</b>',b=>{
   if(busy)return;
   ring(i);
   if(i!==seq[step]){badTry(b,'Vamos ouvir de novo?');return}
   if(++step===seq.length)goodRound('Você tocou a melodia!',b);
  }));
  function ring(i){
   if(sound())tone([523.25,659.25,784][i],.38,'triangle',.12);
   notes[i].classList.add('toca');setTimeout(()=>notes[i].classList.remove('toca'),440);
  }
  function listen(){
   if(!active()||busy)return;busy=true;step=0;
   seq.forEach((n,i)=>setTimeout(()=>{if(active())ring(n)},250+750*i));
   setTimeout(()=>busy=false,1520);
  }
  sample.querySelector('button').onclick=listen;listen();
 });
 jogo('lavar','MÃOS LIMPAS','Primeiro, molhe as mãos.','agua',({sample,escolha})=>{
  const list=[['🚰','Molhar'],['🧼','Ensaboar e esfregar'],['💧','Enxaguar'],['🧺','Secar']];
  const help=['Molhe as mãos.','Use o sabão e esfregue.','Enxágue com água limpa.','Seque com a toalha.'];
  let n=0;
  function hint(){sample.innerHTML=fig(['torneira','sabonete','agua','toalhas'][n])+' 👐';setLine(help[n],help[n])}
  hint();
  for(const i of shuffle([0,1,2,3]))escolha(list[i][1],fig(['torneira','sabonete','agua','toalhas'][i]),b=>{
    if(i!==n)return badTry(b,help[n]);
    SFX.water();b.disabled=true;
    if(++n===4){sample.textContent='🙌';goodRound('Mãos limpinhas!',b)}else hint();
  });
 });
 jogo('sequencia','COLAR','Qual cor vem depois?','brinquedo_bola',({sample,escolha})=>{
  const [a,b]=shuffle(['🔴','🔵','🟡']);
  const bead=c=>fig({'🔴':'bolaR','🔵':'bolaA','🟡':'bolaO'}[c]);
  sample.innerHTML=bead(a)+bead(b)+bead(a)+bead(b)+'？';
  for(const cor of shuffle([a,b]))escolha({'🔴':'Vermelho','🔵':'Azul','🟡':'Amarelo'}[cor],bead(cor),el=>{
    if(cor!==a)return badTry(el,'Olhe as duas primeiras cores.');
    sample.innerHTML=bead(a)+bead(b)+bead(a)+bead(b)+bead(a);goodRound('Você descobriu a sequência!',el);
  });
 });
 jogo('tempo','OLHE O CÉU','Escolha o que usar lá fora.','flor',({sample,escolha})=>{
  const itens=[['🌧️','☂️','guarda-chuva','Está chovendo!'],['☀️','👒','chapéu','Que sol forte!'],['❄️','🧣','cachecol','Que frio!']];
  const certo=shuffle(itens)[0];sample.innerHTML=fig(['chuva','sol','neve'][itens.indexOf(certo)]);setLine(certo[3],certo[3]+' O que vamos usar?');
  for(const item of shuffle(itens))escolha(item[2],fig(item[2]),el=>{
   if(item!==certo)return badTry(el,certo[3]+' Vamos tentar de novo?');
   goodRound('Isso, '+item[2]+'!',el);
  });
 });
 jogo('bolhas','BOLHAS','Estoure as bolhas na ordem.','agua',({sample,escolha})=>{
  let n=1;
  const hint=()=>{sample.innerHTML=fig('agua')+'<b>'+n+'</b>';say('Toque no número '+n)};
  for(const i of shuffle([1,2,3,4]))escolha('Bolha '+i,String(i),el=>{
   if(i!==n)return badTry(el,'Procure o número '+n);
   el.disabled=true;SFX.pop();if(++n>4){sample.textContent='★';goodRound('Uma, duas, três, quatro!')}else hint();
  });
  hint();
 });
 for(const [id,g] of Object.entries(GAMES)){
  g.rounds=id==='memoria'?3:['silabas','contas','guardar','frutas','correio','pintar','mover','estrelas'].includes(id)?2:1;
 }
 return capa;
}
