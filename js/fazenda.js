// Cada estação usa o inventário da partida. Uma escolha só pode ser confirmada uma vez.
const Fazenda=(()=>{
 const frutas=['maca','pera','laranja'];
 const pedidos=[
  ['pao','Moa trigo e asse um pão no forno.'],
  ['suco','Leve uma fruta ao carrinho do pomar.'],
  ['mel','Ajude as abelhas no apiário.'],
  ['leite','Dê capim à vaquinha da fazenda.'],
  ['torta','Leve farinha e maçã ao forno.'],
  ['cenoura','Plante uma cenoura na horta e regue.']
 ];
 function open(p,{S,GOODS,CROPS,save,bagAdd,addStars,showModal,closeModal,say,toast,SFX,finish,select,visit}){
  const v=Vale.state(S),id=p.id;
  const key=k=>k==='ovo'?k:CROPS[k]?'c:'+k:'g:'+k;
  const name=k=>GOODS[key(k)][1],count=k=>S.bag[key(k)]||0;
  const art=k=>'<img src="'+Vale.url(k==='suco'?'copo':k)+'" alt="">';
  function panel(title,msg,items,choices,voice=msg){
    const cards=choices.map(([k,text,fn],i)=>'<button id="choice24_'+i+'">'+(k?art(k):'')+'<b>'+text+'</b></button>').join('');
    showModal('<div class="mtitle">'+title+'</div><div class="sample24">'+items.map(art).join('')+'</div><p id="help24" aria-live="polite">'+msg+'</p><div class="choices24" style="--cols:'+ (choices.length===4?2:Math.min(3,choices.length))+'">'+cards+'</div>','vale24');
    let done=false;
    choices.forEach(([,label,fn],i)=>select('#choice24_'+i).onclick=()=>{
      if(done)return;
      done=true;
      const hint=fn();
      if(typeof hint==='string'){
        const retry=['cocho','fruta','colmeia','toalha'].includes(id);
        const area=select('#help24');
        area.textContent=(retry?'Tente de novo! ':'')+hint;say(hint);
        if(!retry){done=false;SFX.pop();return}
        SFX.no();area.classList.add('retry29');
        setTimeout(()=>{done=false;area.classList.remove('retry29')},1150);
      }
    });
    say(voice);
  }
  function end(text,act=1,sound='ok'){
    closeModal();save();finish(act);SFX[sound]();say(text);toast(text);
  }
  function collect(k,n=1){
    bagAdd(key(k),n);
    const word=name(k).toLowerCase();
    end(n===1?word.charAt(0).toUpperCase()+word.slice(1)+' na mochila!':k==='trigo'?'Dois feixes de trigo na mochila!':n+' '+word+'s na mochila!');
  }
  function waiting(key=p.key){
    const left=Vale.wait(S,key);
    if(!left)return false;
    closeModal();SFX.pop();toast('Volte em '+left+' s');say('Vamos explorar e voltar daqui a pouco?');return true;
  }
  if(waiting())return;
  if(p.guide){
    const cards=p.guide.map(k=>{
      const dist=s=>Math.hypot(s.x-p.x,s.face-p.face)+(Vale.wait(S,s.key)?100:0);
      const target=Vale.spots.filter(s=>s.id===k).sort((a,b)=>dist(a)-dist(b))[0];
      const icon=({cocho:'convidado_vaca',fruta:'maca',cesta:'cesta',suco:'copo'})[k]||k;
      return [icon,target.label,()=>{closeModal();visit(target)}];
    });
    panel('Passeio','O que vamos fazer?',[],cards);
  }else if(id==='poco'){
    const n=Vale.water(S);
    if(n)end('Horta regada! Agora é só esperar.',0,'water');
    else end('Plante na terra e volte para regar.',6,'pop');
  }else if(id==='sementes'){
    panel('Sementeira','O que vamos plantar?',[],Object.keys(CROPS).map(k=>[k,CROPS[k][1],()=>{
      const n=Math.max(0,3-(S.bag['s:'+k]||0));if(n)bagAdd('s:'+k,n);
      S.seed=k;end(name(k)+'. Toque na terra para plantar!');
    }]));
  }else if(id==='cocho'){
    const feed=cow=>{
      const animal=cow?'vaca':'galinha',slot=p.key+animal;
      if(waiting(slot))return;
      const food=cow?'capim':'milho';
      panel(cow?'Vaquinha':'Galinha','Qual é a comida favorita?',['convidado_'+animal],['milho','capim'].map(k=>[k,k.toUpperCase(),()=>{
        if(k!==food)return cow?'Ela adora capim verde!':'Ela adora grãos de milho!';
        if(!Vale.harvest(S,slot,55))return;
        bagAdd(key(cow?'leite':'ovo'));end(cow?'Que delícia! Você ganhou leite.':'Que delícia! Você ganhou um ovo.',4,'eat');
      }]));
    };
    panel('Hora de comer','Quem vamos alimentar?',[],[['convidado_vaca','VACA',()=>feed(true)],['convidado_galinha','GALINHA',()=>feed(false)]]);
  }else if(id==='fruta'){
    const n=1+Math.floor(Math.random()*3);
    panel('Colheita','Quantas frutas você vê?',Array(n).fill(p.fruit),[1,2,3].map(i=>[null,i,()=>{
      if(i!==n)return 'Conte mais uma vez, bem devagar.';
      if(Vale.harvest(S,p.key,45))collect(p.fruit,n);
    }]));
  }else if(id==='trigo'){
    if(Vale.harvest(S,p.key,35))collect('trigo',2);
  }else if(id==='moinho'){
    panel('Do trigo à farinha','Um feixe de trigo rende um saco de farinha.',['trigo'],[['farinha','MOER',()=>{
      if(!Vale.take(S,[['g:trigo',1]]))return 'Colha o trigo dourado à esquerda do moinho.';
      collect('farinha');
    }]]);
  }else if(id==='forno'){
    if(v.baked){
      const left=Math.ceil((v.baked.at-Date.now())/1000);
      if(left>0){toast('Assando • '+left+' s');say('Ainda está assando. Espere um pouquinho.');return}
      const kind=v.baked.kind;v.baked=null;collect(kind);return;
    }
    const bake=kind=>{
      const pie=kind==='torta',need=[['g:farinha',1]];
      if(pie)need.push(['g:maca',1]);
      if(!Vale.take(S,need))return !count('farinha')?'Faça a farinha no moinho.':'Busque uma maçã no pomar.';
      v.baked={kind,at:Date.now()+10000};end('Assando! Volte em 10 segundos.',6,'magic');
    };
    panel('Padaria','Farinha para o pão. Junte maçã para a torta.',['farinha','maca'],[['pao','PÃO',()=>bake('pao')],['torta','TORTA',()=>bake('torta')]]);
  }else if(id==='suco'){
    panel('Suco fresquinho','Escolha uma fruta da mochila.',[],frutas.map(k=>[k,name(k)+' × '+count(k),()=>{
      if(!Vale.take(S,[[key(k),1]]))return 'Colha uma fruta nas árvores do pomar.';
      collect('suco');
    }]));
  }else if(id==='colmeia'){
    const yellow=Math.random()<.5;
    const answers=yellow?['folhinha','morango','girassol']:['flor','maca','capim'];
    panel('Abelhinhas','Onde há néctar para fazer mel?',['colmeia'],answers.map(k=>[k,({folhinha:'FOLHA',morango:'MORANGO',girassol:'GIRASSOL',flor:'FLOR',maca:'MAÇÃ',capim:'CAPIM'})[k],()=>{
      if(k!=='girassol'&&k!=='flor')return 'As abelhas procuram flores. Vamos achar uma?';
      if(Vale.harvest(S,p.key,60))collect('mel');
    }]));
  }else if(id==='cesta'){
    const [k,tip]=pedidos[v.order%pedidos.length],stars=GOODS[key(k)][2]+3;
    panel('Encomenda','Entregue '+name(k).toLowerCase()+' e ganhe '+stars+' estrelas.',[k],[[null,'ENTREGAR',()=>{
      if(!Vale.take(S,[[key(k),1]]))return tip;
      v.order++;addStars(stars);end('Encomenda entregue! +'+stars+' estrelas',4,'magic');
    }],[null,'DICA',()=>tip]]);
  }else if(id==='toalha'){
    const food=['pao','torta','suco',...frutas,'morango','bolo','mel','leite'].filter(count);
    if(!food.length){end('Traga frutas ou um lanche para dividir.',6,'pop');return}
    // O lanche que veio na mão nunca fica fora das seis opções.
    const held=food.findIndex(k=>key(k)===S.inHand);
    if(held>0)food.unshift(...food.splice(held,1));
    panel('Piquenique','Qual lanche vamos dividir?',[],food.slice(0,6).map(k=>[k,name(k),()=>{
      const n=2+Math.floor(Math.random()*2);
      panel('Para todos','Um prato por amigo. Quantos pratos?',Array.from({length:n},(_,i)=>'convidado_'+['coelho','gato','pato'][i]),[1,2,3].map(i=>[null,i,()=>{
        if(i!==n)return 'Conte os amigos. Um prato para cada um.';
        if(!Vale.take(S,[[key(k),1]]))return 'Traga mais um lanche.';
        const stars=GOODS[key(k)][2]+1;addStars(stars);end('Todos ganharam um pouco! +'+stars+' estrelas',3,'eat');
      }]));
    }]));
  }
 }
 return {open};
})();
