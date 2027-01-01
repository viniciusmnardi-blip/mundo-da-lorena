// Que som combina com cada brincadeira, e a ligação com os jogos.
// Quase tudo é observado de fora: o toque no tabuleiro, a frase da dica (que diz
// a etapa: "Passe a esponja…", "Deslize a ducha…") e os SFX que os jogos já chamam.
const Paleta52=(()=>{
 // pega: tocar na peça · arrasta: som contínuo do dedo · passo: soltar certo/um pedaço feito
 // errado: camada do material sob o "ops" · etapa: a tarefa mudou · certo: rodada vencida
 // premio: no quadro da vitória · nota: timbre das notas do jogo · espera: enquanto algo assa ou cresce
 // toque: jogo sem peça que "volta" · fixo: o contínuo soa parado também · por: ajustes quando a dica combina com a expressão
 const BICHOS=['coelho','pato','galinha','vaca']; // na ordem das figuras do celeiro
 const PALETA={
  formas:{pega:'bloco',arrasta:null,passo:'peca',errado:'volta',etapa:'etapa',certo:'motor_liga',premio:'buzina',por:[[/girar/i,{pega:'engrenagem'}]]},
  bichos:{pega:'folha',arrasta:null,passo:g=>BICHOS[g.list?.[g.a?.[[...(g.marked||[])].at(-1)]]]||'mordida',junto:'mordida',errado:'volta',etapa:'lata',certo:'galinha',premio:'vaca',
    por:[[/água/i,{pega:'lata',arrasta:'l_despejar',passo:'gota',junto:null}]]},
  arrumar:{pega:'tecido',arrasta:'l_pano',passo:'tecido',errado:'volta',etapa:'etapa',certo:'bocejo',premio:'kalimba',
    por:[[/baú/i,{pega:'madeira',passo:'tabua'}],[/travesseiro/i,{passo:'massa'}],[/cortina/i,{arrasta:'l_linha',passo:'fita'}],[/abajur|luz/i,{pega:'interruptor',passo:'interruptor'}]]},
  frutas:{pega:'folha',arrasta:'l_pano',passo:'fruta',errado:'volta',etapa:'etapa',certo:'suco',premio:'mordida',
    por:[[/alavanca/i,{pega:'alavanca',arrasta:'l_catraca',passo:'espremer'}],[/jarra|copo/i,{pega:'xicara',arrasta:'l_despejar',passo:'leite'}],[/cesta/i,{passo:'tabua'}]]},
  pintar:{pega:'tinta',arrasta:'l_pincel',passo:'tinta',errado:'gota',etapa:'etapa',certo:'pincel',premio:'broto',
    por:[[/Gire|mexa|misturar/i,{pega:'pincel',arrasta:'l_mexer',passo:'bater'}],[/pétala/i,{pega:'pincel',passo:'pincel'}]]},
  guardar:{pega:'tecido',arrasta:'l_pano',passo:'tabua',errado:'volta',etapa:'caixa',certo:'porta',premio:'caixa',por:[[/fita/i,{pega:'papel',arrasta:'l_papel',passo:'fita'}]]},
  memoria:{toque:1,pega:'carta',arrasta:null,passo:'frasco',errado:'papel',etapa:'etapa',certo:'perfume',premio:'perfume'},
  estrelas:{pega:'kalimba',arrasta:'l_brilho',passo:'estrela',errado:'volta',etapa:'etapa',certo:'brilho',premio:'balao'},
  lavar:{pega:'sabonete',arrasta:'l_esfregar',passo:'bolhinhas',errado:'gota',etapa:'etapa',certo:'brilho',premio:'bolhinhas',
    por:[[/torneira/i,{pega:'torneira',arrasta:null,passo:'torneira'}],[/sabonete/i,{passo:'sabonete'}],[/água|enx[aá]gu/i,{pega:'gota',arrasta:'l_agua',passo:'splash'}],[/toalha|sec/i,{pega:'tecido',arrasta:'l_toalha',passo:'tecido'}],[/sabão|esfregue/i,{passo:'espuma'}]]},
  correio:{pega:'papel',arrasta:'l_papel',passo:'porta',errado:'volta',etapa:'sininho',certo:'buzina',premio:'motor_liga',por:[[/bandeirinha/i,{pega:'alavanca',arrasta:'l_catraca',passo:'alavanca'}]]},
  cultivar:{pega:'folha',arrasta:null,passo:'terra',errado:'volta',etapa:'etapa',certo:'broto',premio:'passaro',espera:[/Espere/i,'l_brilho'],
    por:[[/abelha|flores|néctar/i,{pega:'abelha',arrasta:'l_abelha',passo:'coracao'}],[/regue/i,{pega:'gota',arrasta:'l_chuveiro',fixo:1,passo:'regar'}],[/muda|vaso/i,{pega:'barro',passo:'terra'}]]},
  cha:{pega:'xicara',arrasta:null,passo:'xicara',errado:'volta',etapa:'etapa',certo:'suco',premio:'talher',
    por:[[/bule sobre|incline/i,{pega:'tigela',corre:g=>g.drag?.sobre>=0&&'l_despejar',passo:'leite'}],[/fruta/i,{pega:'fruta',passo:'gota'}],[/lanche/i,{pega:'talher',passo:'mordida'}],[/quantas/i,{pega:'clique',passo:'clique'}]]},
  musica:{toque:1,pega:null,arrasta:null,passo:null,errado:null,etapa:null,certo:'xilofone',premio:'harpa',nota:'xilofone',soNota:1},
  mover:{pega:'coracao',arrasta:'l_pano',passo:'passo',errado:'volta',etapa:'etapa',certo:'tecido',premio:'bocejo'},
  tempo:{pega:'tecido',arrasta:'l_pano',passo:'tecido',errado:'volta',etapa:'vento',certo:'passaro',premio:'passaro',
    por:[[/guarda-chuva|abrir/i,{pega:'guardachuva',arrasta:'l_ziper',passo:'guardachuva'}],[/toldo|sol/i,{arrasta:'l_catraca',passo:'fita'}],[/neve|nevando|pescoço/i,{pega:'neve',arrasta:'l_areia',passo:'neve'}]]},
  torre:{pega:'bloco',arrasta:null,passo:'peca',errado:'bloco',etapa:'etapa',certo:'robo',premio:'robo'},
  cozinhar:{pega:'talher',arrasta:'l_pano',passo:'tigela',errado:'volta',etapa:'panela',certo:'pronto',premio:'mordida',espera:[/Espere o rel/i,'l_forno'],nota:'sininho',
    por:[[/botão do forno/i,{pega:'interruptor',arrasta:'l_catraca',passo:'forno'}],[/creme/i,{pega:'creme',arrasta:'l_pincel',passo:'creme'}],[/recheio/i,{pega:'corte',passo:'massa'}],[/mexa/i,{pega:'talher',arrasta:'l_mexer',passo:'bater'}],[/cortador/i,{pega:'talher',passo:'corte'}],[/leve a massa ao forno/i,{pega:'panela',passo:'forno'}],[/morango/i,{pega:'fruta',passo:'fruta'}],[/ingredientes|tigela/i,{pega:'farinha',passo:'farinha'}]]},
  sequencia:{pega:'conta',arrasta:null,passo:'conta',errado:'volta',etapa:'etapa',certo:'guizo',premio:'tesoura'},
  contas:{pega:'peca',arrasta:null,passo:'peca',errado:'volta',etapa:'etapa',certo:'robo',premio:'robo',por:[[/^Quanto/i,{pega:'interruptor',passo:'interruptor'}],[/caixa/i,{passo:'papelao'}]]},
  bolhas:{toque:1,pega:'gota',arrasta:null,passo:'bolha',errado:'gota',etapa:'etapa',certo:'bolhinhas',premio:'perfume'},
  sombras:{pega:'interruptor',arrasta:null,passo:'luz',errado:'volta',etapa:'etapa',certo:'luz',premio:'brilho'},
  silabas:{pega:'giz',arrasta:null,passo:'giz',errado:'bloco',etapa:'etapa',certo:'viva',premio:'aplauso',por:[[/Toque nas s/i,{pega:'palma',passo:'palma'}]]},
  balanca:{toque:1,pega:'papel',arrasta:null,passo:'massa',errado:'corrente',etapa:'etapa',certo:'alavanca',premio:'mordida'},
  ponte:{pega:'madeira',arrasta:'l_arrasta',passo:'martelo',errado:'madeira',etapa:'etapa',certo:'tabua',premio:'martelo'},
  ritmo:{pega:'folha',arrasta:null,passo:'colher',errado:'folha',etapa:'etapa',certo:'cesto',premio:'passaro',nota:'kalimba'},
  metade:{pega:'papel',arrasta:null,passo:'xicara',errado:'volta',etapa:'etapa',certo:'mordida',premio:'viva'},
  visita:{pega:'passo',arrasta:null,passo:'porta',junto:'latido',errado:'porta',etapa:'etapa',certo:'latidos',premio:'coracao'},
  palavras:{pega:'giz',arrasta:null,passo:'giz',errado:'bloco',etapa:'etapa',certo:'carimbo',premio:'sininho'},
  trilha:{pega:'interruptor',arrasta:'l_helice',passo:'robo',errado:'pedra',etapa:'etapa',certo:'sininho',premio:'caixa'},
  banhoPet:{pega:'sabonete',arrasta:'l_esfregar',passo:'espuma',errado:'gota',etapa:'latido',certo:'latidos',premio:'latidos',
    por:[[/torneira/i,{pega:'torneira',arrasta:null,passo:'torneira'}],[/chuveirinho|água/i,{pega:'gota',arrasta:'l_chuveiro',passo:'splash'}],[/toalha/i,{pega:'tecido',arrasta:'l_toalha',passo:'tecido'}],[/enfeite/i,{pega:'fita',passo:'fita'}]]},
  tijolos:{pega:'pedra',arrasta:null,passo:'tijolo',errado:'pedra',etapa:'martelo',certo:'martelo',premio:'martelo',
    por:[[/cimento/i,{pega:'terra',arrasta:'l_reboco',passo:'massa_reboco'}],[/reboco/i,{pega:'chave',arrasta:'l_reboco',passo:'massa_reboco'}],[/rolo|cor/i,{pega:'tinta',arrasta:'l_rolo',passo:'pincel'}]]},
  encaixe:{pega:'madeira',arrasta:'l_arrasta',passo:'porta',errado:'madeira',etapa:'martelo',certo:'martelo',premio:'porta',por:[[/cord|cortina/i,{pega:'tecido',arrasta:'l_linha',passo:'fita'}]]},
  parede:{pega:'tinta',arrasta:'l_rolo',passo:'pincel',errado:'gota',etapa:'etapa',certo:'tinta',premio:'brilho'},
  hortinha:{pega:'sementes',arrasta:null,passo:'sementes',errado:'terra',etapa:'etapa',certo:'colher',premio:'mordida',espera:[/Espere/i,'l_brilho'],
    por:[[/regador/i,{pega:'gota',arrasta:'l_chuveiro',passo:'regar'}],[/joaninha/i,{pega:'conta',passo:'coracao'}],[/folhas secas/i,{pega:'folha',arrasta:'l_papel',passo:'folha'}],[/Puxe/i,{pega:'terra',arrasta:'l_areia',passo:'colher'}]]},
  pao:{pega:'farinha',arrasta:'l_pano',passo:'massa',errado:'volta',etapa:'etapa',certo:'pronto',premio:'mordida',por:'cozinha'},
  batedeira:{pega:'talher',arrasta:'l_pano',passo:'farinha',errado:'volta',etapa:'tigela',certo:'pronto',premio:'mordida',por:'cozinha'},
  camadas:{pega:'tigela',arrasta:null,passo:'creme',errado:'volta',etapa:'etapa',certo:'creme',premio:'sininho',por:[[/velinha/i,{pega:'luz',passo:'luz'}]]},
  acucar:{pega:'confeito',arrasta:'l_peneira',passo:'confeito',errado:'volta',etapa:'etapa',certo:'confeito',premio:'mordida'},
  rosquinhas:{pega:'massa',arrasta:'l_pano',passo:'corte',errado:'volta',etapa:'etapa',certo:'pronto',premio:'mordida',por:'cozinha'},
  costura:{pega:'tesoura',arrasta:'l_linha',passo:'ponto',errado:'tecido',etapa:'tesoura',certo:'tesoura',premio:'brilho',por:[[/cora|flor|estrela|bot(ão|ões)/i,{pega:'conta',arrasta:null,passo:'clique'}]]},
  vestir:{pega:'tecido',arrasta:'l_pano',passo:'tecido',errado:'volta',etapa:'etapa',certo:'fita',premio:'viva',por:[[/zíper/i,{pega:'clique',arrasta:'l_ziper',passo:'ziper'}],[/cora|flor|estrela|acess/i,{pega:'conta',passo:'clique'}]]},
  perfumaria:{pega:'vidro',arrasta:null,passo:'frasco',errado:'vidro',etapa:'vidro',certo:'perfume',premio:'perfume',por:[[/borrif/i,{pega:'perfume',passo:'perfume'}]]},
  fios:{pega:'interruptor',arrasta:'l_linha',passo:'clique',errado:'volta',etapa:'luz',certo:'luz',premio:'luz',por:[[/Aperte|luz/i,{arrasta:null,passo:'luz'}]]},
  garagem:{pega:'gota',arrasta:'l_esfregar',passo:'espuma',errado:'volta',etapa:'chave',certo:'buzina',premio:'motor_liga',por:[[/roda/i,{pega:'pneu',arrasta:'l_roda',passo:'chave'}],[/farol/i,{pega:'interruptor',arrasta:null,passo:'luz'}]]},
  luz:{pega:'interruptor',arrasta:'l_brilho',passo:(g,t)=>bicho(t.line)||'luz',errado:'folha',etapa:'etapa',certo:'luz',premio:'passaro',
    por:[[/pilha/i,{pega:'conta',arrasta:null,passo:'clique'}],[/Deslize o botão/i,{arrasta:'l_catraca',passo:'interruptor'}],[/folhas/i,{pega:'folha',arrasta:'l_papel',passo:'folha'}],[/zíper/i,{arrasta:'l_ziper',passo:'ziper'}],[/roda/i,{pega:'engrenagem',arrasta:'l_catraca',passo:'alavanca'}],[/chave/i,{pega:'guizo',arrasta:null,passo:'chave'}],[/caminho/i,{pega:'estrela',passo:'passo'}]]},
  pulseira:{pega:'conta',arrasta:null,passo:'conta',errado:'volta',etapa:'guizo',certo:'guizo',premio:'coracao',por:[[/coração/i,{pega:'coracao',passo:'clique'}]]},
  entregas:{pega:'papel',arrasta:'l_arrasta',passo:'porta',errado:'volta',etapa:'sininho',certo:'carimbo',premio:'sininho',por:[[/carimb/i,{pega:'madeira',passo:'carimbo'}]]},
  discos:{pega:'carta',arrasta:'l_disco',passo:'palma',errado:'volta',etapa:'etapa',certo:'prato',premio:'aplauso',nota:'piano'},
  // O drone e a pista têm motor próprio (js/motor52.js). Aqui só acerto, erro e prêmio.
  voo:{comum:1,certo:null,errado:null,premio:null},
  pista:{comum:1,certo:null,errado:null,premio:null},
  carga:{pega:'papel',arrasta:'l_arrasta',passo:'tabua',errado:'madeira',etapa:'etapa',certo:'buzina',premio:'motor_liga'},
  circuito:{pega:'interruptor',arrasta:null,passo:'robo',errado:'volta',etapa:'etapa',certo:'robo',premio:'engrenagem',nota:'tecla'},
  vitral:{pega:'vidro',arrasta:null,passo:'moldura',errado:'vidro',etapa:'etapa',certo:'brilho',premio:'sininho'},
  banho42:{pega:'gota',arrasta:'l_esfregar',passo:'espuma',errado:'gota',etapa:'etapa',certo:'brilho',premio:'bolhinhas',
    por:[[/torneira/i,{pega:'torneira',arrasta:null,corre:g=>g.running&&'l_agua'}],[/até a água/i,{pega:'pato',arrasta:null,passo:'splash'}],[/ducha/i,{arrasta:'l_chuveiro',passo:'bolhinhas'}],[/toalha/i,{pega:'tecido',arrasta:'l_toalha',passo:'tecido'}],[/pente/i,{pega:'clique',arrasta:'l_escova',passo:'brilho'}]]},
  patio43:{pega:'interruptor',arrasta:'l_roda',passo:'rodinhas',errado:'pneu',etapa:'motor_liga',certo:'buzina',premio:'motor_liga'},
  pneus43:{pega:'pneu',arrasta:'l_roda',passo:'pneu',errado:'pneu',etapa:'chave',certo:'buzina',premio:'motor_liga',por:[[/chave/i,{pega:'chave',arrasta:'l_catraca',passo:'parafuso'}],[/bomba/i,{pega:'alavanca',arrasta:null,passo:'bomba'}],[/tirar ar/i,{pega:'interruptor',arrasta:null,passo:'ar_sai'}]]},
  tear43:{pega:'tecido',arrasta:'l_linha',passo:'ponto',errado:'tecido',etapa:null,certo:'tecido',premio:'fita',por:[[/pente/i,{pega:'madeira',arrasta:'l_catraca',passo:'tabua'}]]},
  vias43:{pega:'pedra',arrasta:null,passo:'engrenagem',errado:'pedra',etapa:'sininho',certo:'buzina',premio:'sininho',corre:g=>g.ready&&Math.abs((g.alvo||0)-(g.km||0))>.02&&'l_motor',por:[[/caminhonete/i,{pega:'buzina'}]]},
  busca43:{pega:'bola',arrasta:null,passo:'latido',errado:'volta',etapa:null,certo:'latidos',premio:'latidos',por:[[/Vai, Kurt/i,{pega:'vazio'}]]},
  gol43:{pega:'passo',arrasta:'l_ar',passo:'bola',junto:'latido',errado:'rede',etapa:null,certo:'apito',premio:'latidos'},
  agil43:{pega:'interruptor',arrasta:null,passo:'latido',errado:'madeira',etapa:null,certo:'apito',premio:'latidos'},
  tesouro43:{pega:'interruptor',arrasta:null,passo:'tesouro',errado:'areia',etapa:'estrela',certo:'tesouro',premio:'latidos',por:[[/Esfregue/i,{pega:'areia',arrasta:'l_areia'}],[/lupa|perto/i,{passo:'terra'}]]},
  lacos43:{pega:'tecido',arrasta:'l_pano',passo:'carimbo',errado:'volta',etapa:'fita',certo:'latido',premio:'coracao',por:[[/cor do lenço/i,{pega:'tinta',passo:'tinta'}],[/até o Joe/i,{passo:'fita'}]]},
  pintura46:{pega:'tinta',arrasta:'l_spray',passo:'spray',errado:'gota',etapa:'tinta',certo:'spray',premio:'buzina',por:[[/bandeira/i,{pega:'sininho',arrasta:null}]]},
  adesivos46:{pega:'papel',arrasta:'l_papel',passo:'adesivo',errado:'papel',etapa:'adesivo',certo:'adesivo',premio:'motor_liga',por:[[/bandeira/i,{pega:'sininho',arrasta:null}]]},
  lavagem46:{pega:'gota',arrasta:'l_spray',fixo:1,passo:'espuma',errado:'gota',etapa:'splash',certo:'brilho',premio:'buzina',
    por:[[/bandeira/i,{pega:'sininho',arrasta:null}],[/escov|esfreg/i,{pega:'sabonete',arrasta:'l_escova',fixo:0,passo:'espuma'}],[/água|enx[aá]gu|jato/i,{arrasta:'l_chuveiro',passo:'splash'}],[/sec|ar\b|vento/i,{pega:'vento',arrasta:'l_ar',passo:'vento'}],[/espuma|sab/i,{arrasta:'l_spray',passo:'espuma'}]]},
  herois46:{pega:'voo',arrasta:'l_ar',passo:'estrela',errado:'trovao',etapa:'etapa',certo:'latidos',premio:'latidos',por:[[/escudo para/i,{passo:'escudo'}],[/meio da nuvem/i,{passo:'vento'}],[/para casa/i,{passo:'latido'}],[/até o cachorrinho/i,{passo:'latidos'}]]},
  quebra47:{pega:'papel',arrasta:null,passo:'ima',errado:'papel',etapa:'etapa',certo:'brilho',premio:'viva',nota:'kalimba'},
  sorvete47:{pega:'talher',arrasta:null,passo:'creme',errado:'volta',etapa:null,certo:'mordida',premio:'moeda',nota:'kalimba',por:[[/casquinha|copinho/i,{pega:'papel',passo:'xicara'}],[/calda/i,{passo:'leite'}],[/granulado/i,{pega:'confeito',passo:'confeito'}],[/cereja/i,{pega:'fruta',passo:'fruta'}],[/até o cliente/i,{passo:'viva'}]]},
  voa47:{pega:'voo',arrasta:'l_ar',passo:null,errado:'vento',etapa:null,certo:'relincho',premio:'brilho',nota:'harpa'},
  fogos47:{pega:'papel',arrasta:null,passo:null,errado:'fogo_falha',etapa:null,certo:'fogo_estoura',premio:'fogo_estoura',nota:'sininho',soNota:1,
    tons:(f,tipo)=>tipo==='sine'&&f===300?['fogo_sobe',1]:f===200?['fogo_falha',1]:null},
  colorir47:{toque:1,pega:'pincel',arrasta:null,passo:'pincel',errado:'gota',etapa:'tinta',certo:'pincel',premio:'brilho',nota:'kalimba',soNota:1},
  cesta47:{toque:1,pega:'cesto',arrasta:null,passo:'fruta',errado:'bola',etapa:null,certo:'cesto',premio:'mordida',nota:'kalimba'},
  labirinto47:{pega:'latido',arrasta:null,passo:'mordida',errado:'folha',etapa:'etapa',certo:'tesouro',premio:'latidos',nota:'kalimba',corre:g=>g.andando&&'l_areia'},
  banda47:{toque:1,pega:null,arrasta:null,passo:null,errado:null,etapa:null,certo:'prato',premio:'aplauso',soNota:1,
    tons:(f,tipo,g)=>{const b=g?.bate||[],i=b.indexOf(Math.max(...b));return [['tambor','prato','sino','xilofone'][i]||'xilofone',i===1?1:f/523.25]}},
  // Jogos da 5.4
  baloes54:{pega:'bomba',arrasta:null,passo:'balao',errado:'estouro',etapa:null,certo:'balao',premio:'viva',nota:'kalimba',corre:g=>g.hold?.enche&&'l_ar'},
  espelhos54:{pega:'clique',arrasta:null,passo:'vidro',errado:'volta',etapa:null,certo:'brilho',premio:'viva',nota:'sininho',toque:1},
  escalada54:{pega:'pulo',arrasta:null,passo:'miado',errado:'volta',etapa:null,certo:'miado',premio:'viva',nota:'kalimba',toque:1},
  fotos54:{pega:'bipe',arrasta:null,passo:'clique',errado:'volta',etapa:null,certo:'clique',premio:'aplauso',nota:'sininho',corre:g=>!g.fim&&'l_helice',baixo:.16},
  trilhos54:{pega:'clique',arrasta:null,passo:'chave',errado:'volta',etapa:null,certo:'trem',premio:'trem',nota:'xilofone',toque:1,corre:g=>g.trem>=0&&!g.fim&&'l_roda'},
  passeio54:{pega:'latido',arrasta:'l_arrasta',passo:'passo',errado:'volta',etapa:null,certo:'latidos',premio:'latidos',nota:'kalimba'},
  look54:{pega:'tecido',arrasta:null,passo:'fita',errado:'volta',etapa:null,certo:'aplauso',premio:'latidos',nota:'sininho',toque:1},
  danca54:{pega:'clique',arrasta:null,passo:'palma',errado:'volta',etapa:null,certo:'latidos',premio:'aplauso',nota:'xilofone',toque:1,soNota:1},
  disco54:{pega:'mola',arrasta:null,passo:'latido',errado:'folha',etapa:null,certo:'latidos',premio:'latidos',nota:'kalimba'},
  lago54:{pega:'splash',arrasta:null,passo:'bolha',errado:'pato',etapa:null,certo:'splash',premio:'latidos',nota:'kalimba',toque:1,corre:g=>g.hold?.nada&&'l_agua'},
  penalti54:{pega:'bola',arrasta:null,passo:'rede',errado:'volta',etapa:null,certo:'rede',premio:'latidos',nota:'kalimba'},
  embaixada54:{pega:'bola',arrasta:null,passo:'bola',errado:'volta',etapa:null,certo:'apito',premio:'latidos',nota:'kalimba',toque:1},
  corrida54:{pega:'pulo',arrasta:null,passo:'passo_grama',errado:'bloco',etapa:null,certo:'latidos',premio:'latidos',nota:'kalimba',toque:1},
  slalom54:{pega:'passo_areia',arrasta:null,passo:'fita',errado:'volta',etapa:null,certo:'latidos',premio:'latidos',nota:'kalimba',toque:1,corre:g=>g.hold?.leva&&'l_areia',baixo:.22},
  setas54:{pega:'papel',arrasta:null,passo:'passo_areia',errado:'areia',etapa:null,certo:'tesouro',premio:'latidos',nota:'kalimba',toque:1},
  tracos54:{pega:'giz',arrasta:'l_linha',passo:'giz',errado:'volta',etapa:null,certo:'estrela',premio:'viva',nota:'sininho'},
  pastor54:{pega:'folha',arrasta:null,passo:'galinha',errado:'volta',etapa:null,certo:'galinha',premio:'vaca',nota:'kalimba',toque:1},
  vozes54:{pega:'carta',arrasta:null,passo:'porta',errado:'volta',etapa:null,certo:'porta',premio:'galinha',nota:'kalimba',toque:1},
  pegadas54:{pega:'folha',arrasta:'l_arrasta',passo:'passo_grama',errado:'folha',etapa:null,certo:'porta',premio:'passaro',nota:'flauta'},
  vagalumes54:{pega:'kalimba',arrasta:'l_brilho',passo:'brilho',errado:'volta',etapa:null,certo:'brilho',premio:'passaro',nota:'harpa'},
  quarto54:{pega:'clique',arrasta:null,passo:'estrela',errado:'volta',etapa:null,certo:'caixa',premio:'viva',nota:'sininho',toque:1},
  buque54:{pega:'folha',arrasta:null,passo:'folha',errado:'volta',etapa:null,certo:'perfume',premio:'viva',nota:'kalimba',por:[[/fita/i,{pega:'fita',passo:'fita'}],[/até o cliente/i,{passo:'viva'}]]},
  canteiro54:{pega:'folha',arrasta:null,passo:'terra',errado:'volta',etapa:null,certo:'broto',premio:'brilho',nota:'kalimba'},
  poda54:{pega:'tesoura',arrasta:null,passo:'folha',errado:'volta',etapa:null,certo:'passaro',premio:'viva',nota:'kalimba'}
 };
 const COZINHA=[
  [/farinha|fermento/i,{pega:'farinha',passo:'farinha'}],[/ovo/i,{pega:'bloco',passo:'ovo'}],[/leite|água/i,{pega:'tigela',arrasta:'l_despejar',passo:'leite'}],
  [/colher|círculos|mexa/i,{pega:'talher',arrasta:'l_mexer',passo:'bater'}],[/rolo/i,{pega:'madeira',arrasta:'l_rolo',passo:'massa'}],[/dobre/i,{pega:'massa',passo:'massa'}],
  [/relógio/i,{pega:'interruptor',passo:'pronto'}],[/corte|molde/i,{pega:'talher',arrasta:null,passo:'corte'}],[/forno/i,{pega:'interruptor',arrasta:'l_catraca',passo:'forno'}],
  [/sementes|granulado/i,{pega:'confeito',arrasta:'l_peneira',passo:'confeito'}],[/cobertura|calda|chocolate|manteiga/i,{pega:'creme',arrasta:'l_pincel',passo:'creme'}],
  [/cereja|queijo/i,{pega:'fruta',passo:'fruta'}],[/enfeite/i,{pega:'confeito',passo:'clique'}],[/servir|pratinho/i,{pega:'tigela',passo:'xicara'}]
 ];
 for(const p of Object.values(PALETA))if(p.por==='cozinha')p.por=COZINHA;
 // O pão e a rosquinha crescem e assam com o tique-taque do forninho.
 PALETA.pao.corre=PALETA.rosquinhas.corre=g=>g.wait&&/assar|crescer/.test(g.steps?.[g.n])&&'l_forno';
 // Desafio surpresa: cada mundo tem os seus materiais.
 // [pegar, soltar certo, soltar errado, recipiente mexendo, luz (timbre), esteira, vitória]
 const MUNDOS={
  vini:['peca','peca','bloco','oco','tecla','l_esteira','robo'],ro:['tecido','tabua','tecido','papelao','kalimba','l_pano','fita'],
  juh:['folha','cesto','terra','barro','harpa','l_areia','colher'],vi:['chave','lata','pedra','lata','bipe','l_esteira','martelo'],
  jo:['farinha','tigela','massa','tigela','xilofone','l_esteira','pronto'],airton:['interruptor','luz','clique','luz','sininho','l_esteira','luz'],
  matheus:['carta','clique','corrente','oco','piano','l_disco','prato'],barbara:['fita','estrela','estouro','papelao','sino','l_pano','brilho'],
  romeu:['voo','escudo','volta','oco','flauta','l_ar','escudo'],japa:['chave','pneu','lata','oco','bipe','l_roda','motor_liga'],
  alexandre:['papel','papelao','volta','papelao','flauta','l_helice','sininho'],max:['rodinhas','peca','pneu','porta','bipe','l_roda','buzina'],
  mariana:['conta','cesto','tecido','cesto','xilofone','l_pano','tesoura'],eduarda:['vidro','frasco','vidro','frasco','sininho','l_esteira','perfume'],
  le:['papel','xicara','massa','papelao','kalimba','l_esteira','mordida'],debs:['chave','corrente','pneu','oco','tecla','l_esteira','motor_liga'],
  vitorio:['papel','papelao','volta','papelao','bipe','l_motor','buzina'],una:['bolhinhas','tigela','volta','porta','xilofone','l_areia','latidos'],
  joe:['fita','cesto','tecido','lata','kalimba','l_areia','latido'],kurt:['bola','cesto','volta','lata','xilofone','l_areia','latidos'],
  otto:['bola','rede','volta','oco','flauta','l_pano','apito'],aila:['passo','guizo','volta','oco','xilofone','l_pano','latido'],
  teslinha:['areia','tesouro','areia','areia','harpa','l_areia','tesouro'],professora:['papel','giz','bloco','papelao','piano','l_papel','sininho'],
  fazendeira:['folha','cesto','folha','cesto','harpa','l_areia','galinha'],guia:['folha','broto','folha','broto','harpa','l_areia','passaro'],
  lorena:['bloco','tabua','volta','papelao','kalimba','l_pano','coracao'],
  tiajo:['folha','terra','folha','barro','kalimba','l_areia','perfume']
 };
 const DESAFIO={pega:'bloco',arrasta:null,passo:'tabua',errado:'volta',etapa:null,certo:'caixa',nota:'kalimba'};
 // O mesmo mundo em cada tipo de desafio: luzes, copos mexendo, contagem, esteira…
 const prontos=new Map();
 function vestir(g){
   const b=g.tabuleiro,k=b?.mundo?.id,tipo=/^d48(.+)/.exec(b?.id||'')?.[1],chave=k+tipo;
   if(!k||!tipo)return DESAFIO;
   if(prontos.has(chave))return prontos.get(chave);
   const [pega,certo,errado,copo,luz,anda,fim]=MUNDOS[k]||MUNDOS.lorena,m={pega,arrasta:null,passo:certo,errado,etapa:null,certo:fim,nota:luz,copo,luz,mundo:k,tipo};
   if(tipo==='ordem'){m.soNota=1;m.passo=null}
   if(tipo==='copos')Object.assign(m,{pega:copo,tons:(f,t,g)=>g?.fase==='mexe'?[copo,.94+(g.feitas||0)*.03,.55]:null,vira:copo});
   if(tipo==='conta')Object.assign(m,{pega:'clique',vira:'porta',tons:(f,t,g)=>g?.fase==='mostra'?f>=400?[certo,1+(g.som||0)*.025,.8,luz,f/523.25]:[pega,.8,.8,luz,f/523.25]:null});
   if(tipo==='esteira')Object.assign(m,{tons:(f,t)=>t==='square'?['volta',.8,.7]:null,corre:g=>!g.fim&&g.time-(g.chega||0)<.5&&anda,baixo:.2});
   prontos.set(chave,m);return m;
 }
 const PADRAO={pega:'pega',arrasta:null,passo:'solta',errado:null,etapa:'etapa',certo:null,premio:null};
 // A voz do bichinho citado numa frase.
 const VOZES=[[/coelh/i,'coelho'],[/gat(o|inho)/i,'miado'],[/pat(o|inho)\b/i,'pato'],[/coruj|passar/i,'passaro'],[/raposa|raposinha/i,'latido'],[/cachorr|cãozinho/i,'latidos'],[/galinh/i,'galinha'],[/vaca/i,'vaca'],[/unic|cavalo/i,'relincho']];
 function bicho(frase){for(const [re,som]of VOZES)if(re.test(frase||''))return som;return null}
 // Família da trilha de fundo. Só as quatro músicas que o jogo já tem, baixinhas.
 const FAMILIAS={
  cozinha:['vila','bichos cha cozinhar frutas pao batedeira camadas acucar rosquinhas sorvete47 metade cesta47'],
  obra:['festa','tijolos encaixe parede torre ponte carga garagem fios balanca trilhos54 espelhos54'],
  corrida:['festa','voo pista patio43 pneus43 pintura46 adesivos46 lavagem46 vias43 gol43 agil43 busca43 discos fogos47 herois46 escalada54 fotos54 disco54 penalti54 embaixada54 corrida54 slalom54 danca54 look54'],
  agua:['lago','lavar banhoPet banho42 bolhas formas hortinha cultivar ritmo tempo tesouro43 labirinto47 voa47 lago54 setas54 pastor54 passeio54 pegadas54'],
  calma:['castelo','estrelas mover arrumar memoria luz vitral costura vestir perfumaria pulseira tear43 lacos43 quebra47 colorir47 sombras visita baloes54 vagalumes54 quarto54 buque54 canteiro54 poda54 vozes54'],
  letras:['vila','silabas palavras correio contas sequencia guardar pintar trilha circuito entregas tracos54']
 };
 const trilha={};for(const [fam,[faixa,ids]]of Object.entries(FAMILIAS))for(const id of ids.split(' '))trilha[id]=[faixa,fam==='corrida'||fam==='obra'?.13:.15];
 // Nos jogos de tocar, a trilha cala: quem faz a música é a criança.
 trilha.musica=['vila',0];trilha.banda47=['festa',0];

 // ------------------------------------------------------------ estado
 // Retrato dos tabuleiros que não avisam nada: um número que cresce a cada passo
 // outro que cresce a cada tentativa errada e, se preciso, um valor que muda a cada jogada.
 const tam=x=>x?.size??x?.length??0;
 const RETRATO={
  banho42:g=>[g.step*100+tam(g.toys)*10+tam(g.done)],
  patio43:g=>[g.exiting?1:0,0,g.moves],pneus43:g=>[g.wheel*1000+g.phase*100+g.tight*10,g.reject||0,g.air],
  tear43:g=>[g.n*2+(g.mode==='beat'?1:0),g.wrong],vias43:g=>[g.ready?1:0,g.wrong,g.flash?.[2]],busca43:g=>[g.n,g.wrong],gol43:g=>[g.n+(g.mode==='pegou'?1:0),g.wrong],agil43:g=>[g.n,g.wrong],
  tesouro43:g=>[g.n*2+(g.mode==='dig'?1:0),g.wrong],lacos43:g=>[['color','stamp','gift'].indexOf(g.mode)*20+tam(g.placed),g.wrong],
  pintura46:g=>[g.stage*100+(g.choice>=0?1:0)+(g.values||[]).filter(v=>v>=1).length*2,g.warn],adesivos46:g=>[g.stage*2+(g.touchPass?1:0),g.warn],lavagem46:g=>[g.stage*100+(g.choice>=0?1:0)+(g.values||[]).filter(v=>v>=1).length*2,g.warn],
  herois46:g=>[g.i,g.susto>0?g.susto:0],pintar:g=>[0,g.tryAgain?1:0],memoria:g=>[tam(g.marked)]
 };
 // Momentos que só o tabuleiro sabe: chute, quique, pulo, buzina, bipe quente ou frio.
 // m guarda o que já tocou; som(nome,opções) toca.
 const virou=(m,k,v)=>{const antes=m[k];m[k]=v;return antes!==undefined&&antes!==v};
 const MOMENTOS={
  busca43(g,m,som){const t=g.time-g.at;if(virou(m,'modo',g.mode)&&g.mode==='fly'){som('voo');m.quica=true}if(m.quica&&g.mode==='fly'&&t>.77){m.quica=false;som('bola',{vol:.7})}},
  gol43(g,m,som){const chute=!!g.play&&(g.delay||0)>.44&&g.mode==='move';if(virou(m,'chute',chute)&&chute)som('chute',{vol:.8})},
  agil43(g,m,som,t){
    if(virou(m,'modo',g.mode)&&g.mode==='run')som(['pulo','tunel','voo'][g.motion]||'pulo');
    if(virou(m,'cedo',g.cedo||0)&&g.cedo>g.time)som('volta',{vol:.5});
    if((g.andando||g.mode==='run'&&g.motion===2)&&t-(m.pata||0)>(g.mode==='run'?150:230)){m.pata=t;som('passo_terra',{vol:.34})}
  },
  vias43(g,m,som){const leva=!!g.touch?.leva;if(virou(m,'leva',leva)&&leva)som('buzina',{vol:.55})},
  tesouro43(g,m,som,t){
    if(!g.touch||g.mode!=='move'||!Number.isFinite(g.distance))return;
    const quente=Math.max(0,Math.min(1,1-(g.distance-g.radius)/330));
    if(t-(m.bipe||0)>640-430*quente){m.bipe=t;som('bipe',{vol:.22+.3*quente,tom:.7+quente*.9})}
  },
  herois46(g,m,som){if(virou(m,'chama',g.chama)&&g.chama>0)som('coracao',{vol:.5})}
 };
 // Contínuos de quem carrega uma peça. Pincel, esponja e rolo não "devolvem" nada ao soltar.
 const LEVA=[null,'l_pano','l_arrasta','l_papel'];
 const seguro=g=>!!(g&&(g.hold||g.touch||g.drag||g.holding!=null&&g.holding!==undefined));

 // ------------------------------------------------------------ ligação
 function ligar({sons,sessao,pausado,SFX,tela,documento=document,janela=window,ligado,vibra=()=>true,agora=()=>performance.now()}){
   const orig={...SFX};
   let turno=null,rodada=-1,fase=null,linha='',retrato=null,laco=null,fundo=null,dedo=null,combo=0,esperava=false,ultimoPasso=-9e9,evento='',botao=false,respostas=0,largada=null,ultimaEtapa=0,relogio=0;
   const aberto=()=>{const g=sessao();return g&&!pausado()&&!documento.hidden?g:null};
   const desafio=g=>!!g.plano?.[g.round]?.desafio;
   const paleta=g=>desafio(g)?vestir(g):PALETA[g.id]||PADRAO;
   // A frase da dica escolhe a ferramenta da vez.
   function etapa(g){
     const p=paleta(g);let k=-1,m=p;
     if(p.por)for(let i=0;i<p.por.length;i++)if(p.por[i][0].test(g.line||'')){k=i;m={...p,...p.por[i][1]};break}
     return {k,m};
   }
   const resolve=(x,g)=>typeof x==='function'?x(g.tabuleiro||{},g):x;
   const pan=()=>dedo?dedo.pan:0;
   const toca=(nome,o={})=>nome?sons.toca(nome,{pan:pan(),...o,tom:(o.tom||1)*(o.exato?1:.97+Math.random()*.06)}):false;
   function treme(p){if(!vibra()||pausado())return;try{janela.navigator?.vibrate?.(p)}catch{}}
   // Cada acerto seguido sobe um degrau da escala; o erro recomeça do dó.
   const ESCALA=[0,2,4,7,9,12,14,16,19];
   const degrau=()=>2**(ESCALA[Math.min(combo,ESCALA.length-1)]/12);
   function passo(g,m,{mudo}={}){
     respostas++;const t=agora();if(t-ultimoPasso<45)return;ultimoPasso=t;
     const s=resolve(m.passo,g);toca(s,{vol:.95});if(m.junto)toca(m.junto,{vol:.5,quando:.03});
     if(!mudo&&!m.soNota&&s)toca('kalimba',{vol:.34,tom:degrau(),exato:1,quando:.02});
     combo++;treme(15);
   }
   function erro(g,m){respostas++;combo=0;if(m.errado)toca(m.errado,{vol:.6});toca('ops',{vol:.85,quando:m.errado?.05:0,exato:1});treme([30,20,30])}
   function para(){laco?.para();laco=null;fundo?.para();fundo=null}
   function troca(h,nome){if(h?.nome===nome&&h.vivo)return h;h?.para();return nome?sons.laco(nome,{pan:pan()}):null}

   // Os jogos continuam chamando SFX.pop(), ok(), no()… Com uma brincadeira aberta,
   // o mesmo pedido sai com o som dela. Botões da moldura mantêm o som de sempre.
   const novo={
     pop(g){const {m}=etapa(g);if(m.comum)return false;
       // No desafio, o tampo que fecha ou o pedido que vira não é um acerto da criança.
       if(m.mundo&&!seguro(g.tabuleiro)){toca(m.vira||'papel',{vol:.6});return true}
       const segura=evento==='pointerdown'||g.tabuleiro?.sons&&seguro(g.tabuleiro)&&!g.tabuleiro.win;
       if(segura){if(dedo)dedo.soou=true;toca(m.pega||'pega',{vol:.8});treme(8)}else passo(g,m);return true},
     ok(g){respostas++;const p=PALETA[g.id]||PADRAO,m=desafio(g)?vestir(g):p;para();toca(resolve(m.certo,g),{vol:.8});
       toca('acerto',{vol:p.comum&&!desafio(g)?.5:.8,quando:.09,exato:1,pan:0});combo=0;treme(15);return true},
     no(g){erro(g,etapa(g).m);return true},
     coin(){toca('moeda',{vol:.6,quando:.42,exato:1,pan:0});return true},
     win(g){const p=PALETA[g.id]||PADRAO;para();toca('vitoria',{vol:.9,exato:1,pan:0});toca(resolve(p.premio,g),{vol:.8,quando:.95,pan:0});
       toca('aplauso',{vol:.55,quando:1.15,exato:1,pan:0});treme([40,40,40,40,110]);return true},
     magic(){toca('surpresa',{vol:.8,exato:1,pan:0});return true},
     water(){toca('splash',{vol:.7});return true}
   };
   for(const [k,fn]of Object.entries(novo))SFX[k]=(...a)=>{
     const g=aberto();
     if(!g||botao||g.finished&&k!=='win'||!PALETA[g.id])return orig[k](...a);
     if(fn(g)===false)return orig[k](...a);
   };
   // As notas dos jogos ganham timbre de instrumento, na mesma altura.
   function tom(f,dur,tipo,vol=.15,quando=0){
     const g=aberto();if(!g||!PALETA[g.id]||PALETA[g.id].comum&&!desafio(g))return false;
     respostas++;const {m}=etapa(g),q=quando||0,v=Math.max(.3,Math.min(1,vol/.13));
     const e=m.tons?.(f,tipo,g.tabuleiro);
     if(e){toca(e[0],{tom:e[1],vol:e[2]||v,quando:q,exato:1});if(e[3])toca(e[3],{tom:e[4],vol:.4,quando:q,exato:1});if(m.mundo)return true}
     else toca(m.nota||'kalimba',{tom:f/523.25,vol:v*.8,quando:q,exato:1,livre:true});
     if(!m.soNota&&!q&&g.id!=='cozinhar')passo(g,m,{mudo:true});
     else if(m.soNota&&evento==='pointerdown'){if(dedo)dedo.soou=true;treme(8)}
     return true;
   }
   function estouro(){const g=aberto();if(!g||!PALETA[g.id])return false;toca('fogo_estoura',{vol:.9});treme(15);return true}

   const area=e=>e.target?.closest?.('#gbody');
   function desce(e){
     evento='pointerdown';botao=!area(e)||!!e.target.closest('#sayLine,.win,#see44');
     // O valor do evento vale só até os ouvintes dos jogos terminarem.
     const g=aberto();if(!g||g.finished||botao)return;
     if(dedo&&dedo.id!==e.pointerId&&e.isPrimary===false)return;
     dedo={id:e.pointerId,x:e.clientX,y:e.clientY,t:agora(),v:0,anda:0,soou:false,n:respostas,pan:Math.max(-.6,Math.min(.6,(e.clientX/(janela.innerWidth||1)-.5)*1.3)),travado:!!g.lock};
   }
   function desceu(e){
     const g=aberto();evento='';
     if(!g||g.finished||botao||!dedo||dedo.id!==e.pointerId){botao=false;return}
     const {m}=etapa(g),b=g.tabuleiro;
     dedo.pega=b?seguro(b):true;dedo.antes=b&&RETRATO[g.id]?.(b)+'';
     if(b?.sons?.length)dedo.soou=true;
     if(!m.comum&&!dedo.travado&&!dedo.soou){
       if(!dedo.pega&&b&&RETRATO[g.id]&&!desafio(g)||m.mundo&&!b?.hold?.pega)toca('vazio',{vol:.8});
       else{toca(m.pega,{vol:.7});treme(8)}
     }
     botao=false;
   }
   function mexe(e){
     if(!dedo||dedo.id!==e.pointerId)return;
     const t=agora(),d=Math.hypot(e.clientX-dedo.x,e.clientY-dedo.y),dt=Math.max(4,t-dedo.t);
     dedo.anda+=d;dedo.v+=(d/dt*1000-dedo.v)*.45;dedo.x=e.clientX;dedo.y=e.clientY;dedo.t=t;
   }
   function sobe(e){
     if(!dedo||dedo.id!==e.pointerId)return;
     laco?.para();laco=null;
     const g=aberto(),b=g?.tabuleiro;
     // Soltou no meio do caminho e nada mudou: a peça volta, com um som gentil.
     if(RETRATO[g?.id]&&b&&dedo.pega&&dedo.anda>40&&!g.lock&&!g.finished&&!b.win&&!desafio(g)&&dedo.antes===RETRATO[g.id]?.(b)+''){
       if(g.id==='patio43')erro(g,PALETA.patio43);
       else if(g.id==='herois46'||g.id==='banho42'&&b.step===1||g.id==='pneus43'&&!b.phase)toca('volta',{vol:.7});
     }
     // Peça carregada e largada fora do lugar, sem o jogo dizer nada: ela volta.
     else if(g&&!g.lock&&!g.finished&&dedo.pega&&!RETRATO[g.id]&&dedo.anda>45&&respostas===dedo.n){
       const m=etapa(g).m;if(!m.comum&&!m.toque&&LEVA.includes(m.arrasta)&&!m.corre)largada={t:agora(),n:respostas};
     }
     dedo=null;
   }
   // Antes e depois dos ouvintes dos jogos: captura na janela, bolha no documento.
   janela.addEventListener('pointerdown',desce,true);
   documento.addEventListener('pointerdown',desceu);
   janela.addEventListener('pointermove',mexe,{capture:true,passive:true});
   for(const n of ['pointerup','pointercancel']){janela.addEventListener(n,()=>{evento=n;botao=false},true);documento.addEventListener(n,e=>{observa();sobe(e);evento=''})}
   janela.addEventListener('click',e=>{botao=!!aberto()&&(!area(e)||!!e.target.closest('#sayLine,.win,#see44'));evento='click'},true);
   documento.addEventListener('click',()=>{botao=false;evento=''});
   documento.addEventListener('visibilitychange',()=>{if(documento.hidden){dedo=null;para();sons.paraTudo()}});

   let memoria={};
   // Compara o retrato do tabuleiro: passo novo, erro novo ou etapa nova.
   function observa(){
     const g=aberto();if(!g||g.finished)return;
     const b=g.tabuleiro,ler=!desafio(g)&&RETRATO[g.id];
     if(ler&&b&&b.sons===undefined){
       const r=ler(b),v=retrato;retrato=r;
       if(v&&v.b===b&&!g.lock){
         if((r[1]||0)>(v[1]||0)+.01)erro(g,etapa(g).m);
         else if(r[0]>v[0]||r[2]!==v[2])passo(g,fase?fase.m:etapa(g).m);
       }
       r.b=b;
     }
     // Ingrediente na tigela, semente regada: o jogo entra em espera sem avisar.
     const pausa=!!b?.wait;if(pausa&&!esperava&&!g.lock)passo(g,fase?.m||etapa(g).m);esperava=pausa;
     if(b&&!desafio(g)&&!g.lock)MOMENTOS[g.id]?.(b,memoria,(n,o)=>toca(n,{vol:.8,...o,exato:!!o?.tom}),agora());
     if(g.line!==linha){
       linha=g.line;const f=etapa(g);
       if(fase&&f.k!==fase.k&&f.k>=0&&f.m.etapa&&!g.lock&&agora()-ultimaEtapa>500){ultimaEtapa=agora();toca(f.m.etapa,{vol:.45,quando:.16,exato:1,pan:0})}
       fase=f;
     }
   }
   function inicio(g){
     turno=g;combo=0;para();sons.paraTudo();dedo=null;largada=null;retrato=null;fase=null;linha='';rodada=-1;esperava=false;
     const p=PALETA[g.id];if(!p)return;
     const lista=[],add=x=>{for(const k of ['pega','passo','junto','errado','arrasta','nota','certo'])if(typeof x[k]==='string')lista.push(x[k])};
     add(p);lista.push('acerto','ops','kalimba','moeda');for(const [,q]of p.por||[])add(q);
     if(p.espera)lista.push(p.espera[1]);if(typeof p.premio==='string')lista.push(p.premio);lista.push('etapa','vitoria','aplauso');
     sons.prepara(lista.filter(sons.tem));
   }
   // Chamado a cada quadro com um jogo aberto. Faz conta só 20 vezes por segundo.
   function quadro(t=agora()){
     const g=sessao();
     if(g!==turno){if(g)inicio(g);else{turno=null;dedo=null;para();sons.paraTudo()}}
     if(!g||t-relogio<48)return;relogio=t;
     if(!aberto()||g.finished){para();return}
     if(g.round!==rodada){rodada=g.round;fase=null;memoria={};retrato=null;linha=''}
     observa();
     const m=fase?.m||etapa(g).m;
     if(largada&&agora()-largada.t>75){if(largada.n===respostas&&!g.lock)toca('volta',{vol:.55});largada=null}
     if(m.comum){para();return}
     // Contínuo do dedo: a velocidade manda no volume; dedo parado cala.
     let nome=null,v=0;
     if(dedo&&!g.lock&&m.arrasta){
       const b=g.tabuleiro,pega=b?seguro(b):dedo.pega,parado=agora()-dedo.t>95;
       if(pega&&(dedo.anda>7||m.fixo)){nome=m.arrasta;v=m.fixo?.7:parado?0:Math.min(1,.18+dedo.v/620)}
     }
     if(nome||laco){laco=troca(laco,nome);laco?.ajusta(v*.8,.88+.28*Math.min(1,v))}
     // Água correndo, forno, motor: enquanto o próprio jogo anda.
     const b=g.tabuleiro,segue=!g.lock&&(b&&m.corre?.(b)||m.espera&&m.espera[0].test(g.line||'')&&m.espera[1])||null;
     if(segue||fundo){fundo=troca(fundo,segue);fundo?.ajusta(m.baixo||.42)}
   }
   // ---------------------------------------------------------- a vila
   // Passos com o chão da vez, água perto do lago e do rio, pássaros de dia, grilos à noite.
   const CHAO={s:'passo_pedra',p:'passo_terra',f:'passo_terra',g:'passo_grama',b:'passo_madeira',a:'passo_areia'};
   let margem=null,canto=0,pronta=false;
   const pisa=chao=>!!CHAO[chao]&&toca(CHAO[chao],{vol:.32,pan:0});
   const porta=()=>{const ok=toca('porta',{vol:.5,pan:0});if(ok)toca('sininho',{vol:.32,quando:.24,exato:1,pan:0});return ok};
   function vila(e){
     if(!e||sessao()||pausado()||documento.hidden){margem?.para();margem=null;return}
     if(!pronta){pronta=true;sons.prepara([...Object.values(CHAO),'l_agua','passaro','grilo','porta','sininho'])}
     const v=Math.max(0,1-Math.max(0,e.agua)/4.5),t=agora();
     if(v>.04||margem){margem=troca(margem,v>.04?'l_agua':null);margem?.ajusta(.04+.16*v*v,.82)}
     if(!canto)canto=t+3000;
     if(t>canto){
       canto=t+(e.noite?3200:7000)+Math.random()*(e.noite?4200:9000);
       if(!e.chuva)toca(e.noite?'grilo':'passaro',{vol:.1+Math.random()*.06,tom:.9+Math.random()*.25,pan:Math.random()*1.2-.6});
     }
   }
   return {quadro,tom,estouro,para:()=>{para();margem?.para();margem=null},vila,pisa,porta,etapa,originais:orig,get combo(){return combo},get lacos(){return +!!laco+ +!!fundo}};
 }
 return {PALETA,DESAFIO,MUNDOS,vestir,MOMENTOS,FAMILIAS,trilha,bicho,ligar,RETRATO};
})();
if(typeof module!=='undefined')module.exports=Paleta52;
