// Somente frases fixas são gravadas. Quantidades, nomes e pistas de leitura
// que variam durante a rodada continuam sendo lidos por inteiro pelo aparelho.
const Locucao39=(()=>{
 const labels=new Map(Object.keys(Falas39).map(key=>[Falas39[key][3],key]));
 const phrases=[
  [/^Oi, Lorena!$/,'volta'],[/^Pronto! Agora é a sua vez\./,'acabou'],
  [/^Passe o regador sobre/,'regar'],[/^Arraste cada tijolo até a fileira acesa/,'cima'],
  [/^Oi, Lorena! Vamos brincar/,'volta'],
  [/^Qual jogo você quer jogar/,'jogos'],[/^Escolha uma aventura/,'aventura'],
  [/^Escolha uma borboleta/,'amiga'],[/^A borboleta .+ vai passear/,'encontrei'],
  [/^Olhe lá fora\. Como/,'tempo'],[/^Para onde você/,'mapa'],[/^Toque em uma casa/,'casa'],
  [/^Guarda-roupa!|^Escolha uma roupa nova/,'roupa'],[/^Essa tem na Boutique/,'roupas'],
  [/^Isso! Agora fale/,'antes'],[/^Conseguiu!$|^Chegou!$/,'legal'],
  [/^Passe a esponja nas manchas/,'banhoPet'],[/^Passe o chuveirinho/,'ducha'],[/^Passe a toalha onde/,'toalha'],
  [/^Complete a fileira de baixo/,'tijolos'],[/^Passe cimento/,'cimento'],[/^Alise o reboco/,'reboco'],
  [/^Escolha uma cor e passe/,'pintura'],[/^Arraste a porta/,'encaixe'],[/^Espere brotar/,'broto'],
  [/^Puxe a cenoura/,'cenoura'],[/^Arraste a maior camada/,'camadas'],[/^Arraste o frasco mais baixo/,'perfumaria'],
  [/^Arraste o fio/,'fios'],[/^Arraste a pilha/,'luz'],[/^Arraste a próxima peça/,'pulseira'],
  [/^Leve a caixa até a casa/,'entregas'],[/^Gire para a direita/,'direita'],[/^Gire para a esquerda/,'esquerda'],
  [/^Segure o botão vermelho até o arco 1\./,'voo'],[/^Segure o botão vermelho até a bandeira 1\./,'pista'],
  [/^Arraste a forma para o círculo/,'circuito'],[/^Deslize da estrela 1/,'estrelas'],
  [/^Encaixe as peças no submarino/,'formas'],[/^Vire uma carta/,'memoria'],[/^Ache o par dela/,'par'],
  [/^Leve cada comida/,'bichos'],[/^Arraste o ursinho pelos números/,'mover'],[/^Arraste a xícara/,'cha'],
  [/^Coloque a muda no vaso/,'cultivar'],[/^Abra a torneira/,'lavar'],[/^Estoure a bolha 1\./,'bolhas'],
  [/^Guarde a roupa/,'organizar'],[/^Guarde primeiro o item dourado/,'dourado'],[/^Escolha uma receita/,'cozinhar'],
  [/^Arraste o grupo que falta/,'balanca'],[/^Mova a alavanca/,'trilha'],[/^Arraste o lanche/,'metade'],
  [/^Arraste para a cesta/,'ritmo'],[/^Passe o rolo de baixo/,'abrir'],[/^Corte de cima/,'cortar'],
  [/^Arraste uma cobertura/,'calda'],[/^Desenhe com o chocolate/,'choc'],[/^Arraste até o pratinho/,'servir'],
  [/^Arraste uma roda/,'rodas'],[/^Arraste o leite/,'leite'],[/^Leve o menor frasco/,'frasco'],
  [/^Passe a toalha nas gotinhas/,'secar'],[/^Espere abrir/,'abrirFlor'],[/^Toque na cesta/,'pegar'],
  [/^Arraste os morangos/,'morango'],[/^Arraste as caixas para a caçamba/,'carga']
 ];
 function key(text){
   const id=labels.get(text);
   if(id)return id;
   const m=/^Toque na borboleta (rosa|azul|laranja|amarela|verde|lilás)\./i.exec(text);
   if(m)return m[1][0].toUpperCase()+m[1].slice(1);
   return phrases.find(([pattern])=>pattern.test(text))?.[1];
 }
 function create({ctx,fetchFile,enabled,volume}){
   // Um banco mono de 24 kHz custa cerca de 6 MB antes da conversão para
   // a taxa do aparelho. Retemos só os dois mais recentes, inclusive no APK.
   const banks=new Map();
   let token=0,source=null;
   function stop(){
     ++token;
     if(source){
       source.onended=null;
       try{source.stop()}catch(_){}
       source.disconnect();source=null;
     }
   }
   function buffer(ac,id){
     let file=banks.get(id);
     if(file)banks.delete(id);
     else{
       file=fetchFile('assets/sons/voz-'+id+'.mp3')
        .then(r=>{if(!r.ok)throw Error('voz');return r.arrayBuffer()})
        .then(bytes=>ac.decodeAudioData(bytes));
       file.catch(()=>{if(banks.get(id)===file)banks.delete(id)});
     }
     banks.set(id,file);
     if(banks.size>2)banks.delete(banks.keys().next().value);
     return file;
   }
   function play(cue,fallback,done){
     stop();
     const turn=token,ac=ctx();
     if(!enabled())return;
     if(!ac?.decodeAudioData||!ac?.createBufferSource||!Falas39[cue])return fallback();
     const [id,start,len]=Falas39[cue];
     const valid=()=>turn===token&&enabled();
     buffer(ac,id).then(b=>{
       if(!valid())return;
       if(start+len>b.duration+.04)throw Error('trecho incompleto');
       const node=ac.createBufferSource();source=node;node.buffer=b;node.connect(ac.destination);
       node.onended=()=>{if(source===node){source=null;node.disconnect();done()}};
       volume(len);node.start(0,start,len);
     }).catch(()=>{if(valid()){stop();fallback()}});
   }
   return {play,stop};
 }
 return {key,create};
})();
