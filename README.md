# O Maravilhoso Mundo da Lorena

Jogo infantil em low poly feito para a Lorena (5 anos), com exploração, decoração, falas e atividades ilustradas para ajudar na leitura.

## Versão 5.4 • Tia Jô e 24 jogos novos

- **Tia Jô.** Dona da Floricultura, com retrato, mundo próprio nos desafios e três jogos: Buquê da Tia Jô, Canteiro Colorido e Tesoura de Jardim. Mora na Casa Cedro. Não é a Vovó Jô, que segue na padaria.
- **Todo personagem com três jogos ou mais.** São 99 jogos e 33 aventuras. Os novos ficam em `js/jogos54.js`, com cinco níveis cada, no motor de `js/novos47.js`. `tests/jogos54.test.js` joga todos e confere que nenhum se vence sozinho.
- **Narração revista.** `scripts/narracao/fones.py` guarda a pronúncia do Brasil: o "l" de "sol" e "solte" soa como "u", e palavras como pera, piloto, rolo e boutique foram corrigidas. `validar.py` ouve cada gravação sozinha.

## Versão 5.3 • Uma narradora só

- **A mesma voz em tudo.** As gravações antigas (duas vozes diferentes) e a voz do aparelho saíram do jogo. Toda fala vem de `assets/sons/voz53-*.mp3`, gravadas com a mesma voz.
- **Tudo é narrado.** Instruções, erros, desafios surpresa, conversas, avisos, janelas e nomes. A narradora lê o texto que está na tela.
- **Sem atropelo.** A instrução começa na hora. Um comentário espera a fala atual terminar (`js/voz53.js`).
- **Frase nova.** Escreva o texto no código, rode os três passos de `scripts/narracao/LEIA.md` e publique. Os testes reprovam instrução de desafio sem gravação.

## Versão 5.2 • Ela dirige, tudo tem som e cada jogo tem dono

- **Carrinho e drone.** A alavanca dirige e o botão vermelho só acelera. O carrinho tem **ré**, freio com os dois pedais e uma vaga para estacionar a partir do nível 3. Bateria e presente são preparados antes de sair. O drone solta o presente em um botão próprio (`js/pilotos.js`, `js/cabine52.js`, `js/motor52.js`).
- **Nada joga sozinho.** Voo do Unicórnio e Chuva de Frutas venciam sem toque. Otto, Aila e a Estrada do Vovô pediam um toque só. Agora dependem da criança.
- **Sons.** 182 efeitos calculados no próprio jogo, sem arquivos de áudio (`js/sons52.js`), com um conjunto por minijogo e por desafio (`js/paleta52.js`). A vila ganhou passos por tipo de chão, água, pássaros e grilos. A vibração desliga em **Ajustes → Para os adultos**.
- **Cada jogo tem dono.** Cenário, objetos, título e dica são do mundo de quem convida, que aparece trabalhando na cena (`js/roupas52.js`, `js/gente52.js`, `js/cenas52.js`). Professora, Fazendeira e Guia do Bosque ganharam jogos.
- **Desafio surpresa no tema.** 27 cenários com 170 objetos novos (`js/mundos52.js`, `js/acervo52.js`).
- **Mais claro.** Peça solta volta para casa, o erro mostra o lugar certo, cartões respondem inteiros e a volta depois do erro ficou mais rápida.

## Versão 5.1 • Mapa novo da vila

- **Mapa.** Castelo no alto e no centro, lago no meio, alameda com a fonte ligando os dois, lojas dos dois lados, bosque a oeste, parque e festa a leste, vale e casas da família ao sul. Toda a geometria mora em `js/planta51.js`: água, ruas, pontes, prédios, moradores, placas, árvores e viagens. Para mudar a vila, mude ali.
- **Ruas.** Todas saem de um desenho só (`js/estradas.js`): terra em mel com encontros em curva, guia e soleira entre terra e pedra, calçadão em volta do lago, rotatórias e cabeceiras de ponte.
- **Bairros.** Vitrines nas lojas, clareira com fogueira, pista de dança, parquinho, patos e barco no lago, girassóis e um detalhe próprio em cada casa (`js/recantos51.js`).
- **Partida salva.** Na primeira abertura, os enfeites do jardim andam junto com o bairro ou voltam para a mochila. A horta não muda.
- **O que a família quer** (`js/pedidos51.js`). Três parentes por dia pedem uma coisa pelo desenho. Cinco corações dão uma caixa.
- **Aquário** (`js/aquario51.js`) e **Coleções** com prêmios (`js/colecoes51.js`).
- **Bolsa nova**, prévia antes de comprar nas lojas, descanso de dia na cama e a Mamãe Ro em um lugar só (`js/polir51.js`).
- **Fluidez.** Bonecos e casas são preparados na tela de abertura. As capas dos jogos viraram arquivos separados.

## Versão 5.0 • Castelo novo, ruas novas e um cãozinho

- **Castelo.** O salão do trono fica no meio, da entrada até o fundo, com arcos para o quarto da Lorena, o quarto do Papai e da Mamãe, a cozinha e o banheiro. A partida salva muda de planta uma única vez, com todos os móveis. O que não couber vai para a mochila (`js/palacio.js`).
- **Móveis para o lado certo.** Nas lojas, casas, escola e no castelo, cada peça encosta na parede e olha para dentro. Um móvel novo já chega virado. O que a criança girou fica como está. As regras ficam em `js/orienta50.js`.
- **Ruas.** Praça de pedra em volta da fonte, paralelepípedos, meio-fio, faixas de pedestre, desenhos de giz e bandeirinhas (`Ruas`, em `js/parque.js`).
- **Vila com vida.** Um cãozinho passeia junto e acha oito tesouros (`js/amigo50.js`). À noite há vaga-lumes e estrela cadente (`js/noite50.js`). A fonte da praça realiza desejos (`js/fonte50.js`).
- **Interface.** Mapa e destinos em uma tela só, missões em cartões, abas de roupa sempre à vista, ajustes da criança separados do em **Para os adultos** e molduras refeitas (`js/interface50.css`).
- **Correções.** Um toque não compra mais nada por acidente ao abrir a loja. Andar para o lado não puxa a Lolo para dentro das portas. A janela de girar não cobre mais o móvel. O mapa abre mais rápido.

## Versão 4.9 • O quarto do Papai e da Mamãe

- O castelo ganhou um quinto cômodo. A cama do casal muda para lá, com abajures, guarda-roupa, penteadeira, fliperama, tapete da lua e os retratos dos dois na parede. No menu de cômodos, toque em **Papai e Mamãe**.
- Os móveis chegam uma única vez e podem mudar de lugar como os outros. Partidas e cópias antigas continuam valendo.

## Versão 4.8 • Tela cheia, partidas completas e boa noite

- **Tela maior.** O tabuleiro vai de ponta a ponta. A lateral guarda só o essencial: sair, mãozinha, quem convida, a dica e o nível. O cenário continua além do tabuleiro (`js/tela48.js`, `js/tela48.css`). No Android, as barras do sistema somem e a tela deita sozinha durante os jogos. Dá para desligar em **Ajustes → Para os adultos → Minijogos**.
- **Partidas completas.** Cada partida tem de uma a quatro rodadas, cada vez mais difíceis, e fecha com um **desafio surpresa**: O Pedido, Copos Mágicos, Siga as Luzes, O Diferente, Esteira ou Quantos Ficaram?. As regras ficam em `js/partida48.js` e `js/desafios48.js`. **Ajustes → Para os adultos → Minijogos → Curtinha** volta à rodada única.
- **Três estrelas** por nível: terminar, errar pouco e fazer sem erro nenhum. Aparecem na vitória e na escolha do nível.
- **Mais fundo em alguns jogos.** Na Balança, a partir do nível 3, é preciso somar grupos. No Pintor da vila, cada fileira pede uma cor. O Banho dos cães termina com um enfeite escolhido pela criança e traz outro cãozinho a cada rodada.
- **Retratos.** Um arquivo por pessoa em `assets/ui/rosto`, lido na abertura, com novas tentativas. Enquanto a foto não chega, aparece o boneco.
- **Noite no castelo.** O Papai Vini e a Mamãe Ro dormem juntos na cama do quarto quando anoitece. Quando a Lorena dorme, o relógio da vila vai para as 7:30 e as plantas regadas crescem.

## Versão 4.7.1 • Atualizar sem instalar

- No Android, **Menu → Ajustes → Procurar atualização** baixa só o que mudou no jogo, sem instalar outro APK. A partida continua guardada. Se a versão nova não abrir, o aplicativo volta sozinho para a anterior.
- O pacote passa a ser fixo: `br.lorena.mundo.app`. Ele instala ao lado das versões de teste, então leve a partida uma última vez com **Guardar cópia** e **Abrir cópia**.
- Para publicar, veja `android/ATUALIZAR.md`.

## Versão 4.7 • Mãozinha, festa e missões

- **Oito jogos novos**, com cinco níveis e narração: Quebra-cabeça (com a capa da família), Sorveteria, Voo do Unicórnio, Fogos de Ano-Novo, Livro de Colorir, Chuva de Frutas, Labirinto e Bandinha. São 75 jogos e 25 aventuras de três etapas.
- **Mãozinha.** O botão roxo mostra o próximo gesto em qualquer jogo. Se a criança parar por alguns segundos, a mão aparece sozinha. Cada módulo exporta `gesto(g)`, e `js/guia47.js` desenha o movimento.
- **Missões de hoje.** A estrela embaixo da mochila abre três convites por dia. Cada um vale uma figurinha do álbum de 30. As três juntas dão cinco moedas. As regras estão em `js/diario47.js`.
- **Controles.** Segure ou arraste o dedo no chão e a Lolo segue. Um toque que escorrega até 22 px ainda conta como toque. A caminhada escorrega nas quinas e acelera quando a direção fica pressionada. Controle Bluetooth: direcional para andar, A para agir, B para pular ou voltar.
- **Tela e fluidez.** No celular deitado, a instrução vai para o lado e o tabuleiro ocupa a altura toda. Os tabuleiros desenham no ritmo da tela e reduzem sozinhos em aparelhos lentos (`Ritmo47`). A vila baixa a resolução só se os quadros caírem por alguns segundos.
- **Jogos mais completos.** Bolo e frascos chegam a cinco peças, a casa ganhou a janelinha do sótão, o aro do Kurt se move a partir do nível 3 e o Otto defende sem marca nos níveis 4 e 5. Brincadeiras de um gesto só ganharam rodadas com novo sorteio (`RODADAS47` no `index.html`).
- O pacote Android é `br.lorena.mundo.v47` e instala ao lado do 4.6. Use **Menu → Ajustes → Progresso → Guardar cópia** no antigo e **Abrir cópia** no novo.
- `scripts/catalogo.cjs` ainda cobre só os 63 jogos da 4.5. As miniaturas de todos os jogos ficam em `assets/ui/jogos/` (capa) e `assets/ui/niveis/` (tira de cinco níveis), um arquivo por jogo. Não rode o script sem adaptá-lo.

## Versão 4.5 • Passeio a pé

- No mapa da vila, escolha **A pé** e toque em um destino ou em uma casa. As pegadas mostram as próximas curvas e a barra acompanha a caminhada. Use o direcional ou o botão com o destino para parar. **Viajar** mantém a chegada direta.
- Ao fechar uma brincadeira aberta pelo catálogo, o jogo volta ao mesmo tema e ponto da lista. **Outro jogo** procura uma atividade ainda não concluída naquele tema, depois nas outras categorias. O botão desaparece ao completar o álbum. As aventuras mantêm a sequência das três etapas.
- Na lanterna do Vovô Airton, o retrato também mostra o tempo de iluminação. A estrela voa para o placar quando o bichinho é encontrado.
- Nos níveis seguintes à introdução, há cortinas para abrir, velas para acender, zíper para puxar e borrifadores para apertar. Siga o molde na Chuva de açúcar. Na Batedeira e no disco da festa, mova o dedo em círculo.
- Em Letras, leve a carta à inicial certa e levante a bandeira. Em Olhe o céu, abra o guarda-chuva, estenda o toldo ou termine o boneco de neve. Em Comidinha, sirva água depois da refeição a partir do nível 3. Bolhas alterna números e grupos de pontos.
- A estrela orienta a busca de sombras. Observe qual amigo entrou em cada casinha. A torre e a ponte mostram a posição de encaixe enquanto a peça está na mão. A balança deixa de mostrar a mesma fruta na bandeja e no prato.
- As 15 novas falas usam o arquivo de voz da versão 4.5. O jogo preserva os identificadores de atividades, as fases e o formato da partida salva.

Para testar as regras, execute `node --test`. Para atualizar o catálogo, instale `@napi-rs/canvas` e execute `node scripts/catalogo.cjs`. Para gerar o arquivo portátil, execute `python3 scripts/portatil.py`. O HTML fica em `build/Jogar-Lorena-4.5.html`.

## Versão 4.4 • A lanterna do Vovô Airton

A vila continua com 63 brincadeiras. Sete delas ganharam novas ações nos cinco níveis. As peças em 3D usam a câmera ortográfica e a iluminação da vila. A versão preserva os identificadores das partidas anteriores.

- Em **Jogos → Descobrir → Lanterna**, encaixe a pilha e ligue a lanterna. Segure a luz no animal do cartão até preencher o círculo. Nos próximos níveis, afaste as folhas, puxe o zíper, gire a roda da ponte e leve a chave ao cadeado. Conduza a estrela de um ponto ao outro. O grupo aguarda no último ponto alcançado se você levantar o dedo.
- Em **Jogos → Pilotar**, a Pista do Max ganhou uma parada no box. Conecte o cabo, dê carga na bateria e, a partir do segundo nível, levante a cancela. Na Entrega pelo ar com o Tio Alexandre, combine o símbolo da casa, alinhe o drone e baixe o presente. No último nível, observe o vento.
- Em **Jogos → Cozinha**, sirva o chá da Mamãe Ro e conte as xícaras. Na cozinha da Vovó Jô, ajuste o relógio do forno e decore o bolo ou a pizza. No pão, dobre a massa e regule o forno. Nas rosquinhas da Tia Lê, experimente os moldes e os enfeites.
- Toque no texto para ouvir a orientação de novo. Use **Ver gesto** ou **?** na lanterna para ver uma demonstração. Deite a tela para deixar as instruções ao lado do tabuleiro em celulares largos.

O catálogo usa as 315 miniaturas criadas por `node scripts/catalogo.cjs`. A versão portátil pode ser recriada com `python3 scripts/portatil.py` na raiz. Ela contém as imagens e o áudio do jogo. As fontes locais do aparelho são usadas sem rede. Os testes de regras e eventos de toque rodam com `node --test`.

## Versão 4.3 • Cada um tem sua brincadeira

- São 63 atividades com cinco níveis cada. Em **Aventuras**, há 21 passeios de três jogos, sem repetições. As brincadeiras oferecidas por personagens diferentes são exclusivas. Pelo catálogo e pelos brinquedos do cenário dá para voltar aos mesmos jogos.
- Em **Visitar a família**, procure a ilustração de cada parente e cão. Ao conversar, toque no retrato para repetir a fala. Há 21 retratos contando a Lorena.
- Na loja da Tia Debs, toque no hatch laranja para liberar a saída do pátio e no sedã azul para trocar e calibrar pneus. A loja mantém o lava-rápido e os carros antigos que já estiverem no jardim.
- O Vovô Vitório tem um quebra-cabeça de estradas. A Tia Mariana ensina a usar o tear. O Kurt busca a bola, o Otto defende o gol, a Aila passa pelos obstáculos, o Teslinha procura tesouros e o Joe ganha um lenço personalizado. A Una tem a brincadeira de banho.
- Em **Cores**, comece pelas tintas puras. Junte o azul e o amarelo, misture na tigela e pinte de verde. Depois experimente o laranja, o roxo e os tons claros. Há também novas etapas no quarto, na horta, no jardim, no preparo de suco, nas formas, nas sílabas, na memória, na organização e na lavagem das mãos.
- Em **Entrega do Vovô**, depois das caixas, toque no carimbo ou arraste-o até a carta. A pulseira, a lanterna, o painel de luz e o farol receberam indicações de onde tocar. O primeiro quadro da abertura espera pela capa atual.
- A vila ganhou calçadas, pedras, árvores e vegetação nas margens. Se houver um enfeite salvo onde agora fica a placa da floresta, ele volta ao inventário.
- As recompensas antigas continuam valendo. Complete os 63 jogos diferentes para ganhar o troféu da vila.
- O APK de teste tem o pacote separado `br.lorena.mundo.v43`. Use **Menu → Ajustes → Progresso → Guardar cópia** no anterior e **Abrir cópia** no novo. Confira a partida antes de remover a versão antiga.

Para conferir as regras de jogo, execute `node --test` na raiz. Para atualizar as miniaturas, instale `@napi-rs/canvas` e execute `node scripts/catalogo.cjs`.

## Revisão 4.2.1

- No banho, a Lolo usa um conjunto infantil de duas peças. Arraste a esponja sobre as estrelas de tinta. Os cinco níveis têm de dois a dez respingos no cabelo, nas bochechas e nos brinquedos. Enxágue, seque e penteie para terminar.
- Toque em um cadeado para ouvir como liberar o nível. As 54 telas de seleção têm uma dica de voz em **Ouvir**.
- A abertura foi preservada. As gravações do jogo receberam ajustes individuais de volume e agudos. Os timbres das gravações ainda variam. Em **Ajustes → Leitor do aparelho**, escolha **Só ao tocar** para ouvir palavras e contas ao tocar na frase, ou **Automático** para ler também os avisos sem gravação.
- O vaso do presente na saída do castelo conserva a escala e o centro ao girar. Para movê-lo, também dá para tocar na flor.

## Versão 4.2 • A hora do banho e do lanche

- A banheira do castelo e **Jogos → Cuidar → Banho da Lolo** abrem a nova atividade. Toque na torneira, arraste o brinquedo destacado até a água e siga as pistas para ensaboar, enxaguar, secar e pentear o cabelo. Há cinco níveis. Toque na frase para repetir a instrução.
- Complete as 54 atividades diferentes para ganhar o barquinho de banho. Coloque-o com **Decorar** e toque nele para brincar de novo. Os presentes anteriores continuam valendo.
- Na cozinha, toque na mesa, escolha um dos dois pratos e use um alimento da mochila, prepare uma receita ou faça uma compra com moedas do jogo. **Tirar** devolve a comida à mochila. Se houver uma cadeira junto à mesa, **Comer** faz a Lolo sentar de frente para o prato. Depois lave o pratinho.
- Encontre o Teslinha perto do castelo de dia. Os cães continuam na vila junto das borboletas e dos pássaros. As lojas da família têm letreiros e os demais balcões têm atendentes.
- Na tela da atividade, a marca verde indica o nível concluído. O cadeado sai depois que a criança vence a fase anterior. Dá para repetir níveis já concluídos. Na obra, monte as fiadas, espalhe o cimento com a colher de pedreiro, alise com a desempenadeira e pinte a fachada.
- No navegador, use o mesmo perfil. O APK de teste usa o pacote separado `br.lorena.mundo.v421`. Para trazer a partida, abra **Menu → Ajustes → Progresso → Guardar cópia** no aplicativo anterior e **Abrir cópia** no novo.

## Versão 4.1

Acompanhe o Vovô Vitório até a porteira do celeiro, pilote nos novos circuitos e visite a fonte da Vila. [Confira as 156 melhorias](MELHORIAS-4.1.md).

## Como jogar

Abra o `index.html` por um servidor local (o jogo carrega as imagens da pasta `assets/`):

```
python -m http.server 8000
```

Depois acesse http://localhost:8000. No celular, toque no destino para andar. No computador, use as setas ou WASD. A área dos responsáveis usa HTTPS ou localhost.

## Estrutura

- `index.html` — cenários, controles, personagens, áudio e minijogos originais
- `js/rotina.js`, `js/historias.js`, `estilo.css` — controle familiar, atividades e interface
- `android/` — aplicativo Android offline e scripts de compilação e teste
- `assets/v2/` — artes da etapa 2 (32 px por tile)
- `assets/v3/` — artes da etapa 3 em 2× (64 px por tile)
- `assets/ui/`, `assets/atividades/` — botões e ícones dos minijogos

## Versão 4.0 • Passeios pela Vila

- Em **Jogos**, escolha Criar, Cozinha, ABC e 123, Cuidar, Pilotar ou Descobrir. São 53 atividades com cinco níveis cada. Voltar da seleção de nível preserva o tema e a posição da lista. Em Todos, o atalho do último jogo abre a escolha de nível.
- Em **Criar → Janela Mágica**, procure os contornos e arraste as peças para montar um balão, um barco, um peixe, uma borboleta e o castelo. O desenho só se completa ao soltar a última peça no lugar certo.
- Em **Jogos → Aventuras → Entregas**, siga a trilha até a loja, ouça a pergunta e arraste o presente para a cesta. Também dá para iniciar no mapa, pelo botão de presente. Cada entrega vale duas moedas na primeira volta. Os balões vão para a decoração do castelo. Dá para interromper o passeio e continuar depois.
- Drone e carrinho têm pistas visuais para acelerar e soltar o controle. Uma tentativa incompleta de estacionar mantém a brincadeira na etapa atual.
- O salão reaproveita o desenho das sombras e dos vidros. Um recorte local mostra a Lorena quando ela passa atrás das fachadas. A narração em português do Brasil ganhou 16 trechos.
- O Android de teste usa o pacote `br.lorena.mundo.v40`. No aplicativo anterior, abra **Ajustes → Progresso → Guardar cópia**. Na versão 4.0, selecione **Abrir cópia** na mesma tela. No navegador, mantenha o perfil e os dados locais para continuar a partida.

## Versão 3.9 • Brincar com as mãos

- A escola e as outras casas ao lado do castelo mantêm as fachadas opacas quando a Lorena passa por trás. Um recorte suave acompanha a personagem. A ordem das construções e dos jardins fica estável ao andar.
- A vila, o lago e a horta, o castelo e a festa do Tio Japa têm quatro trilhas instrumentais originais. Os MP3 em `assets/sons/` substituem as gravações com canto. A narração em português do Brasil vem no aplicativo. A voz instalada no aparelho ainda lê frases variáveis, como uma conta ou uma letra sorteada. Toque na frase no alto de cada brincadeira para ouvir a pista novamente.
- Na obra, arraste cada tijolo desde a bandeja, depois espalhe cimento, alise o reboco e pinte. Na padaria, mova os ingredientes, misture e faça os cortes e a cobertura com o dedo. No banho, percorra o pelo com a esponja, a água e a toalha. Na horta, arraste a semente e regue antes de colher.
- No carrinho e no drone, a alavanca da esquerda escolhe a direção e o botão vermelho só acelera. O carrinho tem RÉ, o drone tem SOLTAR na entrega. A bateria e o presente são preparados antes de sair. No teclado: setas dirigem, espaço acelera e R dá ré ou solta. Com o robô, puxe a alavanca ou deslize o dedo pelo caminho. As perguntas, escolhas e botões continuam respondendo ao toque.
- No navegador, abra a versão nova no mesmo perfil. No Android, a versão de teste `br.lorena.mundo.v39` instala ao lado das anteriores. Use Ajustes → Progresso → Guardar cópia no antigo e Abrir cópia no novo.

## Versão 3.8 • As cores da vila

- **Jogos → Aventuras → Borboletas** abre o álbum de seis cores. Escolha uma cor, toque na borboleta e deixe a Lolo chegar perto. Você ganha duas moedas na primeira descoberta de cada cor. Escolha uma das que já encontrou para passear junto ou toque em **Descansar**. O álbum também abre pelo botão de borboleta do mapa.
- No **Jardim**, leve a colheita para a cesta. Na **Balança**, arraste as frutas para as bandejas. Experimente deslizar por várias bolhas, rodar o disco da festa, costurar e arrastar peças no ateliê. A memória corrige a animação do par errado e o coelho do controle do Papai avança pela fase.
- A câmera passa a usar coordenadas contínuas. O piso da vila é reaproveitado em coordenadas do mapa antes da projeção. Avisos de tamanho repetidos não apagam a cena nem soltam os controles. A resolução do castelo sobe de forma gradual.
- A versão de navegador continua a partida da 3.6 ou 3.7 no mesmo perfil. Na versão de teste do Android, use **Ajustes → Progresso → Guardar cópia** no aplicativo anterior e **Abrir cópia** no aplicativo novo. O APK de teste `br.lorena.mundo.v38` pode coexistir com o anterior. A restauração agora aceita os locais de colheita gravados pelo próprio jogo.
- Os testes verificam a câmera em diferentes direções e velocidades, a manutenção da imagem em mudanças de tamanho, os seis passeios e o progresso do vale. O teste de Android amostra o brilho na praça, no castelo com chuva e depois de girar a tela.

## Versão 3.7 • Aventuras na vila

- **Jogos → Aventuras** abre 12 passeios de três jogos ilustrados. Cada passeio aproveita o progresso já feito, mesmo no modo livre. Depois de uma etapa, use **Seguir** para continuar ou **Subir nível** para uma versão mais difícil. Um passeio completo pode ser repetido. **Faltam** filtra as atividades ainda não concluídas.
- **Na praça**, chegue perto dos passarinhos e da fonte. Os relógios da escola e da torre acompanham o mapa. As visitas, os passeios dos cachorros, a hora de nadar e a busca por abrigo têm novos trajetos e movimentos.
- **Nas oficinas**, dirija o carrinho e o drone com a alavanca e os botões da direita. Na obra, a casa conserva as cores da pintura. A garagem reconhece passadas rápidas, a ponte permite arrastar tábuas em sequência e o piquenique permite servir cada amigo.
- O jogo reutiliza o piso projetado e as posições dos reflexos no rio. Efeitos climáticos, movimento da água, horta e personagens continuam sendo desenhados separadamente. A decoração do castelo mantém a base em memória enquanto se deslocam móveis altos.
- O navegador mantém a partida da 3.6 na mesma origem e no mesmo perfil. O APK de teste `br.lorena.mundo.v37` fica ao lado da versão anterior. Para continuar no Android, abra **Progresso → Guardar cópia** na versão anterior. Na nova, use **Progresso → Abrir cópia**, confira as moedas e confirme com a senha do responsável. Verifique a partida antes de apagar a versão antiga.
- Rode `node --test` na raiz. O teste Android também verifica no emulador a obra, o banho, a navegação sem rede e o seletor de cópias.

## Versão 3.6 • Uma vila viva

- Partida nova em `mundoLorena_v36` e APK de teste `br.lorena.mundo.v36`. A versão anterior permanece separada. Para recomeçar do zero basta abrir a nova versão.
- No tempo automático há encontros entre familiares, passeios até o lago e caminhadas noturnas. Chuva e neve interrompem a natação. O drone e o carrinho param, a família procura abrigo e os pais vão ao castelo. A Tia Debs vende carros brancos para decorar o jardim e leva o Kurt para passear com a Tia Lê.
- O castelo tem quarto, salão do trono, cozinha e banheiro. Pelas janelas dá para ver a paisagem e o clima. A natação fica no lago.
- Para mudar um móvel de lugar, segure, solte e toque no destino. Gire, confirme ou cancele. O armário só mostra o que já foi comprado. A boutique continua vendendo as roupas.
- Na mochila, abra **Levar** e escolha **Fazer**. A horta começa com 12 de 60 espaços ocupados. Use a colheita para obter sementes, preparar lanches e montar enfeites.
- A vila tem 52 jogos com cinco níveis. Na oficina do Vovô Airton, combine as cores e formas do painel de brinquedo. Na garagem, limpe a lataria, encaixe os pneus e acenda os faróis.
- As quatro faixas enviadas pela família tocam conforme o lugar. Pista em Chamas fica reservada à festa do Tio Japa.
- Rode `node --test` para testar as rotinas. Use `node scripts/catalogo.cjs` com `@napi-rs/canvas` para atualizar as imagens dos jogos.

## Histórico

## Versão 3.5 • Passeios e descobertas

- **Chave de Prata** começa ao tocar em **Jogar**. O volume baixa durante as falas. Em **Menu → Ajustes → Música**, desligue ou religue a faixa. O APK inclui o áudio para uso sem internet.
- No ciclo de 60 minutos, o Vovô Vitorio sai para fazer entregas e deixa um bilhete. A Tia Debs busca a Tia Lê na loja para passearem de mãos dadas com o Kurt. Toque no bilhete da porta para ouvi-lo. Os passeios se repetem ao longo do dia. A Tia Juh cuida da horta em silêncio ou explica cada etapa se a Lolo pedir.
- Conheça Otto e Aila perto do castelo. Escolha o cão para dar banho tocando nele. A obra do Tio Vitorinho também cresceu.
- **Jogos** reúne 50 atividades, com cinco níveis ilustrados. Complete sequências na **Pulseira da Lolo** e combine símbolos na **Entrega do Vovô**. No jogo da **Lanterna**, escolha a pilha de brinquedo, ligue o botão e mantenha a luz apontada para o bichinho pedido. No **Robô**, arraste a alavanca da direita ou toque em uma casa vizinha. Complete uma volta no carrinho ou no drone.
- Os cômodos usam o jardim desfocado em segundo plano. A neve e a chuva variam de força, mantendo o chão nevado ou molhado. Em tablets, experimente o modo **Leve**.
- O APK de teste 3.5 usa `br.lorena.mundo.v35` e fica separado do 3.4. No app anterior, abra **Menu → Ajustes → Progresso → Guardar cópia**. Instale o 3.5, escolha **Abrir cópia** no mesmo menu e confira o progresso antes de remover o anterior.

## Versão 3.4 • Uma hora na vila

- **Tijolo por tijolo** tem cinco níveis. Monte uma fiada por vez, começando embaixo. Use meios tijolos nas pontas, cubra a parede com cimento, alise o reboco e escolha uma tinta. Toque nas marcas ou arraste o dedo. Solte entre as etapas. **Porta e janelas** e **Pintor da vila** ganharam novas animações e pistas visuais.
- **Mapa → Casas** leva ao bairro. Em **Mapa → Família**, escolha uma pessoa para ir ao trabalho ou à casa dela. Nos quartos, toque nos móveis para brincar ou nas camas para saber quem dorme ali.
- **Menu → Ajustes → Luz → Ciclo de 60 min** inicia a vila às 8h numa partida nova. Cada hora da vila dura dois minutos e meio de jogo. O pessoal começa a voltar às 18h e sai entre 6h e 7h. O relógio da vila para em segundo plano e nos modos de luz fixa. O horário de descanso da Lolo continua seguindo o relógio real.
- No tablet, use **Gráficos → Equilibrado**. No castelo a resolução do cenário se ajusta ao tempo de cada quadro. O modo **Leve** reduz ainda mais o trabalho de desenho. **Nítido** mantém a resolução máxima da cena.
- O APK de teste 3.4 usa `br.lorena.mundo.v34`. No app anterior, abra **Menu → Ajustes → Progresso → Guardar cópia**. Instale o 3.4 e escolha **Abrir cópia** no mesmo menu. Confira a partida antes de remover o anterior.

## Versão 3.3 • Hora do banho

- Encontre a Una, o Joe ou o Kurt e escolha **Banho dos cães**. A Tia Debs também dá acesso ao banho do Kurt. Passe a esponja na lama, o chuveirinho na espuma e a toalha nas gotas. Levante o dedo quando a ferramenta mudar. Para brincar com toques curtos, toque nas manchas uma por vez. A dica animada indica onde continuar.
- Os cinco níveis vão de quatro a oito regiões do pelo. Em **Mãos limpas**, abra a torneira e pegue o sabonete antes de esfregar, enxaguar e secar.
- A peneira, o rolo, a agulha, a batedeira e o regador reagem aos movimentos. Também há novos gestos e animações na cozinha e na pintura das flores.
- O APK de teste 3.3 tem o identificador `br.lorena.mundo.v33`. No app anterior, abra **Menu → Ajustes → Progresso → Guardar cópia**. Instale o 3.3 e use **Abrir cópia** no mesmo menu. Confira a partida antes de remover o anterior.

## Versão 3.2 • Da massa à vitrine

- Na padaria da Vovó Jo e na loja da Tia Lê, toque no utensílio ou leve-o até a massa. O forno é de brincadeira. Cada nível acrescenta uma etapa ou um pedido de sabor.
- Drone e carrinho têm cinco rotas de curvas abertas. Na caminhonete, solte a caixa dentro da caçamba acima da tampa aberta. Também dá para tocar na caixa e depois na caçamba.
- A pesca fica em duas enseadas do lago. Nos outros trechos do lago basta tocar para nadar. Algumas árvores dão fruta e voltam a produzir após 90 segundos.
- Comece com Lacinhos. Em Roupas, abra a Boutique, prove uma peça e confirme a compra. O saldo anterior vale o mesmo número de moedas. O campo interno `stars` continua compatível com cópias antigas.
- O APK de teste 3.2 tem o identificador `br.lorena.mundo.v32`. Para levar a partida, use **Menu → Ajustes → Progresso → Guardar cópia** no aplicativo antigo e **Abrir cópia** no novo. Só remova o anterior após conferir os dados.

## Versão 3.1 • Um passo de cada vez

- As 48 atividades têm cinco níveis. **Subir nível** mantém a brincadeira e aumenta o desafio. **De novo** repete a dificuldade atual. A tela da atividade permite escolher qualquer nível liberado.
- Cada jogo guarda seu próprio avanço, inclusive na cópia de progresso. Uma partida antiga preserva moedas e conquistas e começa com o primeiro nível disponível.
- Toque na instrução para ouvir o passo atual. A voz automática acompanha as mudanças de ação. Os contadores continuam visíveis a cada movimento.
- A família tem novas direções de olhar e reage à aproximação da Lorena.
- O APK de teste 3.1 usa `br.lorena.mundo.v31`. No anterior, use **Menu → Ajustes → Progresso → Guardar cópia**. Na versão 3.1, use **Abrir cópia** no mesmo menu.

## Versão 3.0 • Na pista com a família

- Os 48 jogos usam ilustrações da partida. A galeria lê uma folha de miniaturas. Para gerá-la na raiz do projeto, rode `node scripts/catalogo.cjs` com `@napi-rs/canvas` instalado. Execute `node --test` para verificar os percursos, as receitas, o inventário e as interações.
- Perto do lago, visite Alexandre e Max. Use a alavanca da esquerda para dirigir e segure o botão vermelho para acelerar. Siga a ordem das bandeiras ou dos arcos.
- No jogo do Vovô Vitório, arraste cada caixa para a carroceria ou toque na caixa e no destino. Para corrigir, toque na carga ou na seta de voltar. Confirme no botão verde.
- Em `js/historias.js` ficam as 21 cenas de aprendizado. `js/ludoteca.js` contém as oito experiências de inventores. `js/oficinas29.js`, `js/bancada.js` e `js/pilotos.js` cuidam da família e dos gestos.
- O APK de teste 3.0 tem o identificador `br.lorena.mundo.v30`. Antes de remover o anterior, use **Menu → Ajustes → Progresso → Guardar cópia** nele. Depois escolha **Abrir cópia** no novo, confirme com o PIN e confira a mochila, as moedas e os presentes. Configure os horários de sono no novo aplicativo. O navegador conserva o progresso local no mesmo perfil.
- A versão Android mantém as ilustrações antigas no repositório e exclui do pacote os conjuntos substituídos pelos personagens e cenários low poly.

## Versão 2.9 • A família e a mochila da Lolo

- O botão Família no mapa leva ao passeio da Tia Debs e do Kurt, à obra do Tio Vi, à horta da Tia Juh e aos outros encontros. No balcão da padaria, da perfumaria, da loja de rosquinhas e do ateliê, toque para conversar e brincar.
- Há 48 jogos. Os 19 da seção Em família aceitam gestos ou toques curtos. O enunciado pode ser ouvido de novo com um toque. Um erro dá uma pista e uma pausa de 1,15 segundo.
- Na mochila, escolha Plantar, Levar, Usar ou Decorar. Toque na figura para ouvir a dica. Levar mantém a quantidade até o uso. O atalho Horta procura terra vazia. Regue e espere a cada fase. No piquenique, o lanche na mão aparece primeiro. No empório, com um item na mão, dá para vender só uma unidade. Guarde o item para voltar à venda em lote.
- São 21 trajes, com calçados, brincos, colares, luvas, acessórios de cabelo e guarda-chuvas. Os efeitos dos produtos da perfumaria duram 30 segundos.
- Em Ajustes, escolha os gráficos e ative o contador de FPS. O modo Leve limita a imagem a 660 mil pixels. O Equilibrado usa até 1,06 milhão. O Nítido usa até 2,3 milhões. O cache de pisos e paredes é separado de janelas, moradores e interações.
- O tempo muda durante a exploração. Para experimentar os efeitos por um minuto, toque em uma janela ou use Olhar o céu. A música acompanha os lugares, o clima e as oficinas.

## Versão 2.8 • Entradas e partidas salvas

- O piso do interior encontra o caminho de entrada no nível do gramado. Toque no capacho ou na calçada que o liga à rua. Os jardins ao redor são cenográficos e usam a mesma câmera do interior.
- O jogo salva automaticamente neste aparelho. **Menu → Ajustes → Progresso** mostra o estado do salvamento, as moedas e as descobertas do álbum do céu. Voltar ao jogo começa na vila, preservando as conquistas.
- Em **Guardar cópia**, guarde o arquivo JSON antes de trocar de aparelho ou de aplicativo. Em **Abrir cópia**, escolha esse arquivo, confira a data e as moedas e confirme com o PIN dos responsáveis. Restaurar substitui a partida e volta à capa. A rotina de sono e as preferências de controle, som e luz permanecem no aparelho de destino.
- A mesma cópia funciona no navegador e no Android a partir da 2.8. Não há sincronização na nuvem. O APK 2.7 não tem exportação e continua com seus dados separados.

## Versão 2.7 • Por dentro da vila

- Os oito ambientes do castelo e os 16 estabelecimentos usam a câmera em três quartos da rua. O teto aberto permite ver fachadas vizinhas e o clima. As paredes baixam durante a travessia para os fundos.
- Toque no centro de uma soleira para caminhar até o outro lado. O controle virtual acompanha a direção da tela. As setas seguem os eixos do piso.
- Móveis, vitrines e balcões têm volumes, acabamentos e sombras próprios. Para mudar uma peça de lugar, segure e arraste. O toque considera também a parte elevada do móvel.
- O botão de cômodos continua disponível. Para sair andando, use o tapete na entrada. Um toque fora da parede lateral já não leva Lorena para a rua.

## Versão 2.6 • A vila em três quartos

- A câmera externa mostra a frente e o lado das construções. Árvores, prédios e plantações projetam sombras. Toque nas portas ou caminhe até a soleira. O analógico segue a tela e as setas seguem os eixos das ruas.
- Mais duas pontes ligam as margens do rio. Os circuitos a pé passam pela orla, pelo bosque e pelos pomares. O mapa mostra os canteiros ativos. A caminhada automática favorece caminhos e calçadas. Enfeites do jardim que coincidirem com novas ruas voltam ao inventário.
- O celeiro tem um silo, portões articulados, feno e uma área para cuidar dos animais. Os canteiros vêm com uma primeira safra de seis cultivos. O que você plantar e colher continua salvo.
- Toque nas flores da floricultura, no ábaco da escola, no xilofone do bosque e na caixa de água da fazenda para brincar. As lojas têm objetos de trabalho próprios e as vitrines abrem as atividades.
- No castelo, o quarto, o trono, a cozinha e o banheiro ficam no piso da entrada. A biblioteca, a brinquedoteca, o jardim e a piscina ficam acima dessa ala. Ande ou toque nas soleiras para atravessá-las. Móveis são reposicionados uma vez na primeira abertura da partida antiga.
- O APK de teste tem dados separados dos outros aplicativos. O progresso no navegador é mantido ao atualizar no mesmo endereço e perfil.

## Versão 2.5 • O novo castelo

- A entrada tem mosaico, canteiros e três degraus. As portas das casas se alinham às soleiras e os telhados ganham profundidade. Os personagens têm cabeças menores.
- O castelo tem seis salas, jardim e piscina. A passagem lateral desce do trono até a brinquedoteca. O tapete com a seta leva à rua. A decoração continua editável.
- Em **Menu → Jogos**, toque no presente para ver a coleção e uma sugestão do que jogar. Os 29 jogos ficam livres. Ao concluir 1, 3, 6, 10, 15, 21 e 29 jogos diferentes, Lorena ganha peças para **Decorar**. O histórico salvo conta, inclusive em dias diferentes.
- Moradores dão passagem. Lorena para no lado livre mais próximo de um móvel. Ao nadar, toque na água para escolher o destino ou no balão do pato para fazer carinho.
- Rode `node --test` para verificar as 17 entradas e saídas, os trajetos, a rotina e os presentes.

## Versão 2.4 • O vale e a cidade viva

O mapa passou de 84 × 54 para 84 × 72. Siga uma das três trilhas ao sul ou abra **Menu → Mapa**. As placas coloridas da fazenda e do vale mostram as atividades em imagens. Toque em uma delas e Lorena caminha até a atividade.

- **Fazenda** — escolha a comida dos animais no cocho. A sementeira completa até três sementes da variedade escolhida. Plante e toque no poço para regar os canteiros secos juntos.
- **Pomar** — conte as frutas para colher. Leve maçã, pera ou laranja para o carrinho de sucos.
- **Moinho** — colha trigo à esquerda, faça farinha e asse pão ou torta de maçã. Toque no forno depois de dez segundos para guardar o lanche. O carrinho verde recebe encomendas e oferece dicas.
- **Apiário** — encontre as flores para as abelhas e colha mel. Na toalha de piquenique, conte um prato por amigo para compartilhar o lanche.
- **Cidade** — Clara passeia com a cachorrinha Pipoca, Nilo limpa vidraças, Bia e Lino conversam, Vera passeia pelas vitrines e Téo entrega jornais. Toque nos pedestres ou nas caixas vermelhas da rua das lojas para descobrir os passeios.

As colheitas, o forno e a próxima encomenda ficam salvos no aparelho. O tempo de espera da fazenda continua com o jogo fechado. Os passeios são locais, sem conexão ou mensagens externas.

## Versão 2.3 • Passeio pela vila

- As ruas chegam às soleiras das 17 entradas. Há jardins cercados na floricultura, na escola e nas casas do bosque.
- Use o mapa para visitar o lago. Toque na água para escolher **Nadar** ou **Pescar**. Para nadar, toque em outro ponto da água. Toque em terra ou em **Sair da água** para voltar. Na piscina do castelo, toque na água para entrar.
- Ao pescar, espere o aviso **Puxar**. O peixe vai para a mochila. Lorena busca uma margem antes de lançar a linha.
- Toque em um morador para chegar perto e conversar. Toque nos bichinhos para fazer carinho e ouvir uma curiosidade. No lago, Lorena nada até os patinhos.

## Versão 2.2 • O céu pela janela

Toque em uma das janelas dos seis cômodos cobertos ou dos 16 estabelecimentos da vila. Também dá para usar **Menu → Olhar o céu**. O panorama mostra um modelo da vizinhança com o mesmo clima da partida. Ao redor do cômodo, um jardim e uma calçada com pedestres acompanham a vista da porta. Para sair, toque na soleira ou caminhe até o capacho.

- **Meu álbum** guarda cinco descobertas no aparelho. A criança observa o tempo, ouve a pergunta e escolhe uma de três figuras. Cada tipo de tempo tem uma dica e uma explicação.
- Em **Ajustes → Clima** ou **Mudar o clima**, escolha uma demonstração de um minuto. Automático retoma o ciclo anterior. Durante a exploração, a primeira mudança ocorre depois de 4 a 7 minutos, dura de 55 a 100 segundos e dá lugar a 5 a 10 minutos de sol antes do próximo evento. Durante a exploração, a chuva rega mudas secas uma vez e preserva o tempo de crescimento das já regadas.
- **Visão → Médio** enquadra o ambiente. Nas aproximações, a câmera acompanha a personagem. A janela de observação, o álbum e os minijogos se adaptam à orientação da tela.

## Versão 2.1 • Vila em 3D e 29 minijogos

A câmera continua em 3/4. As casas têm espessura, dobradiças e venezianas. Ao anoitecer as janelas ganham luz. O mapa permite tocar nas construções para chegar perto da porta ou escolher uma das nove regiões.

Abra **Menu → Jogos → Pequenos inventores** para jogar Torre, Balança, Robô, Ponte, Sombras, Escondeu, Piquenique e Jardim. Em **Jogo surpresa**, a lista embaralhada se esgota antes de repetir uma atividade. Cada uma das novas brincadeiras também tem uma peça para o castelo. O robô, a balança e os blocos ficam disponíveis de graça em **Decorar**. Há outras cinco peças na loja de móveis.

Os modelos são feitos com malhas em JavaScript. O arquivo `js/volume.js` projeta triângulos com teste de profundidade e iluminação por face. As poses renderizadas são reutilizadas em um cache limitado. A projeção fixa dispensa WebGL e downloads de bibliotecas. A interface, a capa, alguns efeitos e elementos decorativos ainda usam arte 2D. A lógica de caminhos e colisões continua na grade do jogo.

- `js/vilapoly.js`, `js/bonecos.js` e `js/objetos.js` contêm as malhas e as poses.
- `js/parque.js` desenha o terreno e o mapa.
- `js/ludoteca.js` define as cenas ilustradas, o sorteio e as oito novas atividades.
- Rode `node --test` para validar os caminhos, interações, controle familiar e minijogos.

## Versão 2.0

- Toque no chão para seguir as marcas até a estrela. Mude de direção para cancelar o trajeto.
- O controle de direção corre quando você leva o dedo até a borda. Os botões de zoom ficam perto das moedas.
- Use E para interagir, Q para pegar e soltar, e Espaço para pular. Esc e Voltar fecham a janela atual ou interrompem a caminhada.
- Na pesca, espere o botão verde PUXAR. Na horta, aguarde a planta crescer e regue de novo até aparecer COLHER.
- Se a partida fechar enquanto Lorena carrega um móvel, procure a peça em Decorar ao reabrir.

## Versão 1.9

[Jogar no navegador](https://viniciusmnardi-blip.github.io/mundo-da-lorena/)

Em **Menu → Ajustes → Hora de dormir**, digite a senha de responsável. Marque a rotina, escolha a hora de dormir e a de acordar e salve. A opção **Ver a cena sem salvar** reproduz uma prévia. A rotina começa desativada. Os horários sugeridos são 20h30 e 7h.

O descanso diário acompanha o relógio local, inclusive quando atravessa a meia-noite. Durante a pausa, toque em **Responsáveis** para alterar a rotina com a senha. Reabrir o jogo durante o descanso mantém a pausa. A opção de luz do cenário é independente do horário real.

O navegador e o APK têm dados separados. O PIN é uma barreira simples para crianças pequenas. Mudar o relógio, apagar os dados ou usar outro perfil pode contornar a rotina. Não reutilize senhas de contas. O jogo não envia o PIN a um servidor.

### Brincadeiras e som

Em **Menu → Jogos → Aprender brincando**, há quatro novas atividades. As tentativas não descontam moedas.

- **Sílabas** usa figuras para completar o início ou o final de uma palavra.
- **Continhas** mostra adição e subtração de frutas até cinco. Os pontos ajudam a escolher o número.
- **Cada coisa** separa frutas, brinquedos e utensílios de cozinha.
- **Meu jardim** convida a regar, esperar a flor abrir e só depois colher.

Toque nas instruções das oficinas para ouvi-las de novo. Em Ajustes, a música, os sons e a voz têm controles separados. As falas gravadas vêm com o jogo. A leitura de texto variável exige uma voz em português no aparelho. O arranjo de Ciranda de nuvens fica mais leve durante as atividades e à noite.

### Guarda-roupa e decoração

Em **Menu → Roupas**, escolha a Lorena e toque em um dos sete modelos. Toque na prévia para girar. Os vestidos de princesa das Rosas, da Lua e do Mar, o vestido de conchas, a jardineira e o pijama são gratuitos. A aba **Lacinhos** mantém as cores do vestido original. Durante o sono, a Lorena veste o pijama e ao acordar volta à roupa escolhida.

Cada traje em `assets/v6/` tem 25 poses, no mesmo formato da Lorena de `assets/v5/`. A penteadeira também abre o guarda-roupa. Experimente o telescópio na biblioteca, o teatrinho na brinquedoteca e o porta-joias no salão do trono. Se algum móvel novo não couber na decoração existente, ele fica em **Decorar**. As lojas ganharam enfeites de parede e tapetes temáticos.

### O novo castelo e a vila da versão 1.8

Caminhe em direção à porta ou toque na fachada. Para sair, desça pelo capacho. No castelo, a saída fica no salão do trono. Os corredores conectam os oito ambientes. Toque no nome do cômodo no alto para ir direto a outro ambiente ou sair.

Arraste o controle virtual para andar. Lorena caminha mesmo que o controle chegue à borda. Em **Menu → Ajustes → Controle na tela**, ative ou esconda o controle. No teclado, use as setas ou WASD, E para interagir, espaço para pular e Q para pegar ou soltar.

Em **Menu → Decorar**, toque em um móvel para girar ou guardar. Arraste para reposicionar. A área ocupada acompanha a orientação e não pode cobrir passagens. Os assentos têm frente, costas e dois perfis. Quando não há espaço para um giro, afaste o móvel dos vizinhos.

Em **Mapa → Lojas**, explore o hortifrúti, a casa de bombons, a estufa, a casa do suco e a sorveteria. Para vender, entre no empório e toque no balcão. Mais ao sul ficam as duas casas do bosque e a casa da música.

Os 21 minijogos têm uma apresentação ilustrada com narração opcional. Melodia, Mãos limpas, Colar, Olhe o céu e Bolhas são as novas atividades. A memória tem três pares em uma única partida. As demais atividades têm uma ou duas rodadas.

Os atlas em `assets/v5/` complementam as artes anteriores. Os arquivos `js/arte.js`, `js/brincar.js`, `js/ceu.js` e `js/palacio.js` controlam as novas poses, atividades, clima e ambientes. Durante a exploração ao ar livre, o primeiro evento climático leva de quatro a sete minutos para aparecer. Cada evento dura de 55 a 100 segundos, seguido de cinco a dez minutos de tempo limpo.

A paisagem usa coordenadas globais e blocos de 6 × 6 casas com 64 pixels por casa. Os testes comparam os pixels nas junções, as margens e as medidas de cada folha em `assets/v4`. As seis poses de cada morador estão na ordem frente, passo, perfil direito, passo, costas e passo. O perfil esquerdo é espelhado.

### Testes e desempenho

Use Node.js 22 ou superior e execute `node --test` na raiz. Os testes cobrem limites dos horários, virada de dia, reabertura, suspensão, fechamento nativo do diálogo e PIN incorreto. O teste de PIN válido usa a variável local opcional `LORENA_TEST_PIN`. Não publique esse valor.

O contador FPS nos ajustes mostra os quadros exibidos por segundo na vila e nos interiores. Para comparar versões, mantenha o mesmo aparelho, posição, zoom e iluminação. A vila deixa de ser desenhada atrás de telas cheias. A abertura não gera mais as três texturas completas do mapa antigo.

### APK Android para teste

A versão 2.9 de teste usa o identificador `br.lorena.mundo.v29` para funcionar ao lado da 2.8. Para transferir a partida da 2.8, abra Menu → Ajustes → Progresso → Guardar cópia. Na 2.9, escolha Abrir cópia e confirme a restauração com a senha dos responsáveis. Confira as moedas e a mochila antes de remover qualquer versão. Cada aplicativo mantém seus próprios dados, incluindo progresso e rotina de sono.

Em [Android de teste](https://github.com/viniciusmnardi-blip/mundo-da-lorena/actions/workflows/android.yml), abra uma execução concluída e baixe o artefato. A execução manual também instala o pacote em um emulador Android 15 sem rede e verifica a entrada no jogo. O aplicativo requer Android 8 ou superior e um WebView atualizado. Para ler textos variáveis sem conexão, instale a voz brasileira no aparelho.

Para compilar localmente em Linux, use JDK 17 ou 21, Android SDK com a plataforma 35, Build Tools, zip e OpenSSL. Configure `ANDROID_HOME` e rode `bash android/build.sh`. O arquivo fica em `build/Mundo-da-Lorena-teste.apk`. Cada compilação usa uma chave temporária diferente. Trocar de compilação pode exigir remover a instalação anterior e perder o progresso local. Para distribuição e atualizações, mantenha uma chave de produção estável fora do repositório.

## Novidades da v15

- **Sprites das pranchas**: móveis e decoração do castelo (prancha 07), plantações em 4 fases, coletáveis, postes, banco, fontes, espantalho, placa e lanterna (prancha 10) e itens de jardim (prancha 04) foram recortados de `docs/sprites` e entram no jogo em 64 px por tile (`assets/v3`). Os scripts estão em `tools/recorte-pranchas`.
- **Cama 2×2**: a cama de princesa ocupa 4 blocos (2 em cima, 2 embaixo); a Lorena deita com a cabeça no travesseiro. Saves antigos são ajustados sozinhos.
- **Barracas**: a barraca de venda saiu da frente do castelo (agora há uma na praça da vila e outra na fazenda) e todas as barracas ficaram maiores e do mesmo porte.
- **Minijogos**: menu em três grupos com nome claro e uma linha dizendo o que fazer; a instrução de cada jogo mostra a frase falada; a tela de vitória tem botões com legenda (de novo, outro jogo, voltar).
- **Áudio**: trilha nova, calma (dó maior, 76 bpm), com eco suave; efeitos sonoros refeitos.
- **Caminhada**: passada mais longa, quadros mesclados e saída sem tranco.
- **Capa**: a arte aparece inteira em qualquer tela, com o logo grande no céu, nuvens e pétalas.

## Novidades da v13

- Sala do trono centralizada: trono, passadeira, castiçais e capacho no mesmo eixo.
- Divisórias do castelo como parede fina com vão de porta; piso e papel de parede encostam nela.
- Botão de tela cheia.
- Sombras arredondadas, câmera do castelo sem cobrir os móveis, placa do castelo ajustada.
- Boutique vende só o que aparece na personagem; cartões das lojas padronizados.
- Minijogos e capa ajustados para celular deitado.

## Storyboard visual

[Ver as 14 pranchas de conceito e o guia de direção de arte](docs/sprites/README.md), com as versões corrigidas da família, da sala de games e da ponte horizontal. Este conjunto orienta a próxima produção de sprites.
