// Cada atividade começa com uma dica gravada. As frases variáveis têm
// leitura sob demanda ou automática, conforme a escolha em Ajustes.
const Locucao39=(()=>{
 const labels=new Map(Object.keys(Falas39).map(key=>[Falas39[key][3],key]));
 const intro={
   vitral:'janela40',banho42:'torneira42',arrumar:'cama43',pao:'farinha',
   batedeira:'farinha',rosquinhas:'farinha',discos:'disco42'
 };
 // A gravação destes ainda fala do cenário antigo (submarino, frutas). A voz do aparelho lê a frase nova.
 const VESTIDOS=['formas','contas','balanca'];
 function guide(id,level=1){
   if(VESTIDOS.includes(id))return;
   if(id==='rosquinhas'&&level<=2)return 'furar';
   if(id==='pintar'&&level>1)return 'misturar43';
   if(id==='arrumar'&&level===1)return 'ajuda';
   // O controle novo não combina com as gravações antigas: fala a voz do aparelho.
   if(id==='voo'||id==='pista')return;
   const key=intro[id]||id;
   if(Object.hasOwn(Falas39,key))return key;
 }
 const phrases=[
  [/^Faltam? \d+! Escolha mais um grupo/,'maisGrupo48'],[/^Muito bem! Fic(aram|ou) /,'isso48'],[/^Boa noite, Lorena!/,'dormir48'],[/^Bom dia! Um novo dia começou/,'bomDia48'],
  [/^Segure o foguete /,'segurarFogo47'],[/^Desvie das nuvens/,'voaNuvem47'],[/^Olha o céu/,'legal'],[/^Pegue .+ com a cesta\./,'cesta47'],
  [/^Toque na torneira para encher/,'torneira42'],[/^Leve o patinho até a água/,'patinho42'],
  [/^Leve (o barco|a bola|a estrela) até a água/,'ajuda'],
  [/^Passe a esponja nas estrelinhas/,'esponja42'],[/^Deslize a ducha/,'ducha'],
  [/^Seque as gotinhas/,'secar'],[/^Deslize o pente/,'pente42'],
  [/^Vamos pôr a mesa|^Leve até o prato vazio/,'prato42'],[/ na mesa!$/i,'mesa42'],
  [/^Pratinho limpo!|^Ficou lindo!/,'capricho'],[/^Muito bem!|^Mãos limpinhas!| está de banho tomado!/,'muito'],
  [/^Você vendeu .+ e ganhou /,'ganhou'],[/^Está crescendo!|^A horta está crescendo|^Espere o relógio/,'espera'],
  [/^Passe o rolo nas partes claras/,'parede'],[/^Leve a maior camada que sobrou/,'resto'],
  [/^Você desenhou |^Todas as bolhas!/,'legal'],[/^Arraste e toque no botão verde/,'ajuda'],
  [/^Bem-vinda ao seu castelo/,'castelo40'],[/^Uau! Um(a)? .+! Use pegar/,'legal'],
  [/^Solte na abertura/,'abertura'],[/^Mexa a massa em círculos/,'mexer'],
  [/^Espere aparecer [Pp]uxar/,'espera'],[/^Você pescou /,'legal'],
  [/^Coloque na tigela o que falta/,'cozinha'],[/^Leve o ovo até a tigela/,'ovo'],
  [/^Aperte o botão para acender/,'botao'],[/^Toque no farol/,'farol'],
  [/^Toque no coração para fechar/,'fechar43'],[/^Carimbe a carta/,'selar43'],
  [/^Puxe o pente para baixo/,'pentetear43'],[/^Esfregue a areia na estrela/,'cavar43'],
  [/^Toque na caminhonete para partir/,'pronto43'],[/^Gire o pincel na tigela/,'circulos'],
  [/^Leve a chave até o parafuso/,'garagem43'],[/^Abaixe a bomba até/,'pressao43'],
  [/^Leve o brinquedo da cama/,'cama43'],[/^Leve o pneu com o mesmo desenho/,'pneus43'],
  [/^Arraste a bola até o aro/,'busca43'],[/^Deslize a lupa seguindo/,'tesouro43'],
  [/^Deslize os carros para abrir/,'patio43'],[/^Escolha a cor do lenço do modelo/,'lacos43'],
  [/^Gire as peças até ligar/,'vias43'],[/^Passe o fio .+ até a seta/,'tear43'],
  [/^Leve o Otto até a marca|^Arraste o Otto para/,'gol43'],
  [/^Toque no lanche para levar/,'legal'],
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
   function release(node){
     for(const part of node.route42||[node])part.disconnect();
   }
   function mix(ac,node,gainDb,trebleDb){
     // Correções de volume e brilho medidas a partir da fala de abertura.
     // O áudio continua na velocidade natural, sem alterar o tom da voz.
     const chain=node.route42=[node];
     if(trebleDb&&ac.createBiquadFilter){
       const eq=ac.createBiquadFilter();
       eq.type='highshelf';eq.frequency.value=2350;eq.gain.value=trebleDb;
       chain.push(eq);
     }
     if(gainDb&&ac.createGain){
       const amp=ac.createGain();amp.gain.value=10**(gainDb/20);chain.push(amp);
     }
     for(let i=0;i<chain.length;i++)chain[i].connect(chain[i+1]||ac.destination);
   }
   function stop(){
     ++token;
     if(source){
       source.onended=null;
       try{source.stop()}catch(_){}
       release(source);source=null;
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
     const [id,start,len,,gain,treble]=Falas39[cue];
     const valid=()=>turn===token&&enabled();
     buffer(ac,id).then(b=>{
       if(!valid())return;
       if(start+len>b.duration+.04)throw Error('trecho incompleto');
       const node=ac.createBufferSource();source=node;node.buffer=b;mix(ac,node,gain,treble);
       node.onended=()=>{if(source===node){source=null;release(node);done()}};
       volume(len);node.start(0,start,len);
     }).catch(()=>{if(valid()){stop();fallback()}});
   }
   return {play,stop};
 }
 return {key,guide,create};
})();
