# Pedido de assets — produção final

Tudo o que o jogo precisa em arte final, com as medidas que o código espera. Cada bloco numerado é um pedido separado: cole as **Regras gerais** e depois o bloco, anexando as referências indicadas. A ordem dos blocos é a ordem de prioridade.

## Regras gerais (colar antes de cada pedido)

```text
Você é o artista de sprites de "O Maravilhoso Mundo da Lorena", jogo infantil em
pixel art HD, vista de cima em 3/4. Siga o guia de estilo e a prancha da família
em anexo (docs/sprites/00 e 01).

REGRA PRINCIPAL: desenhe tudo de novo, do zero, direto no tamanho final.
- Não reaproveite, não recorte, não amplie e não cole nenhuma imagem anterior,
  nem das pranchas nem do jogo. As referências servem só para manter o mesmo
  desenho, as mesmas cores e as mesmas proporções.
- Cada sprite nasce no tamanho pedido, pixel por pixel, sem redimensionar
  depois. Nada pode ficar borrado, com serrilhado suavizado ou com pixels de
  tamanhos diferentes na mesma imagem.

Entrega, vale para todos os arquivos:
- Arte final de produção, não prancha de conceito: sem molduras, rótulos, texto,
  setas, paleta ou cenário em volta.
- PNG com fundo transparente de verdade. Se não conseguir transparência, use
  fundo liso magenta #FF00FF, sem degradê.
- Escala: 64 px por tile do jogo. A Lorena em pé tem cerca de 104 px de altura.
- Sem sombra no chão (o jogo desenha a sombra).
- Luz de cima à esquerda, contorno escuro colorido (marrom ou ameixa, nunca
  preto), 3 a 4 tons por cor, pixels nítidos.
- Cada objeto encostado na borda de baixo do quadro e centralizado na largura,
  sem passar da largura pedida (o jogo não deixa o sprite sair do cômodo).
- Em folhas com vários quadros, todos os quadros têm o mesmo tamanho, sem
  espaço entre eles, na ordem pedida, da esquerda para a direita.
- Estados e direções do mesmo objeto ficam exatamente na mesma posição, no
  mesmo tamanho e com a mesma base.
```

## 1. Lorena: todas as ações nas 4 direções

Anexar: `assets/v3/personagens/lorena/corpo.png`, `roupas/vestido_vinho_lacos.png`, `cabelos/solto_franja.png` e a prancha 01.

```text
Folha nova e completa da Lorena. Quadros de 128 x 160 px, pé apoiado no ponto
(64, 152) do quadro, cabeça na mesma altura em todos os quadros de cada linha.
Cada ação tem uma linha por direção: de frente (para baixo), de costas (para
cima) e de lado (virada para a direita; o jogo espelha para a esquerda).

Movimento
- parada (respira e pisca): 8 quadros x 3 direções
- andando: 16 quadros x 3 direções
- correndo: 12 quadros x 3 direções
- pulando: 8 quadros x 3 direções

Sentar e deitar
- sentando: 4 quadros x 3 direções
- sentada (balança os pés): 6 quadros x 3 direções
- sentada tomando chá: 6 quadros x 3 direções
- deitando, dormindo, acordando: 6 quadros cada, de frente

Ações
- pescando: lançar a linha (8), esperando (6), puxando o peixe (8), x 3 direções
- plantando (agacha e põe a semente): 8 quadros x 3 direções
- regando com o regador: 8 quadros x 3 direções
- colhendo (abaixa, pega e levanta): 8 quadros x 3 direções
- carregando objeto acima da cabeça, parada (6) e andando (12), x 3 direções
- acariciando um bicho: 6 quadros, de lado
- nadando (cabeça e ombros fora da água, braçadas): 8 quadros x 3 direções
- boiando parada na água: 6 quadros, de frente

Emoções e clima
- feliz, comemorando com um pulinho: 8 quadros, de frente
- acenando: 6 quadros, de frente
- surpresa: 4 quadros, de frente
- com frio na chuva (encolhida, tremendo, molhada): 6 quadros x 3 direções
- com guarda-chuva aberto, parada (6) e andando (12), x 3 direções
- abrindo e fechando o guarda-chuva: 6 quadros, de frente

Sentada, o quadril fica 30 px acima da linha do pé do quadro, sem cadeira
desenhada (a cadeira é outro sprite).

Entregue em arquivos separados e alinhados, um por camada: corpo (sem roupa e
sem cabelo), roupa, cabelo, e objeto na mão (vara, regador, guarda-chuva).
```

## 2. Roupas, penteados e acessórios da Lorena

```text
Cada peça é uma camada desenhada sobre TODOS os quadros da folha do bloco 1,
alinhada com o corpo. Cores vivas e lisas, para o jogo poder trocar a cor.

Vestidos: vinho com laços (o atual), de princesa longo, de festa com tule,
  de verão florido, jardineira com camiseta, pijama.
Frio: casaco com capuz, cachecol e gorro, botas, luvas, capa de chuva amarela
  com galochas.
Verão: maiô, shorts com regata, chapéu de palha, óculos de sol, chinelo.
Penteados: solto com franja (o atual), rabo de cavalo, duas tranças, coque,
  maria-chiquinha.
Acessórios: laço, tiara, coroa, coroa de flores, mochila, asas de fada, colar.
```

## 3. Móveis que giram: 4 direções

Anexar: pranchas 07, 03, 02 e 08.

```text
Cada móvel abaixo em 4 direções na mesma folha, nesta ordem: de frente, virado
para a direita, de costas, virado para a esquerda. As 4 vistas têm a mesma
base (mesmo espaço no chão) e a mesma altura. Tamanho de cada quadro:

Castelo
- trono 128x168; cadeira 64x88; sofá 144x100; poltrona 80x96
- cama de princesa comprida, vista de cima em 3/4: ocupa 2 tiles de largura
  por 2 de profundidade; quadro de 144x208; nas 4 direções; e para cada
  direção um segundo arquivo só com o que fica na frente de quem está deitado
  (cobertor, pé da cama, cortinas da frente)
- guarda-roupa fechado e aberto 152x156; baú fechado e aberto 88x84
- estante 128x144; piano com banqueta 136x128; mesa de chá posta 128x128
- espelho de pé 88x120; tenda 144x132; castiçal alto 48x112 (apagado + 3
  quadros de chama)
- brinquedos e enfeites (uma vista só): ursinho, unicórnio, castelinho,
  balões (6 quadros), bolo, cupcakes, presentes, vaso de planta, luminária de
  arco-íris, vela (3 quadros)

Lojas
- balcões (boutique, confeitaria, floricultura, móveis, mercado): 256x128
- arara de vestidos 192x128; manequins rosa, azul e amarelo 72x96; provador
  128x160; prateleira de sapatos e chapéus 128x116; pilha de caixas 116x104
- forno 124x124; vitrine de bolos 192x96; potes de doces 140x64
- prateleira de sementes 180x144; vasos de flores 172x76; regador 84x52
- poltrona com mesinha 180x108; armário com banquinho 180x104; luminária de
  pé 56x108
- sala de games: sofá lilás 196x108, pufe 80x68, TV com rack 172x120, estante
  de jogos 140x124, fliperama 96x136, mesinha com lanche 112x92, luminária de
  estrela 76x64
```

## 4. Mercado com gôndolas

```text
Interior de mercadinho, sem barracas de feira. Sala de 10 tiles de largura por
8 de altura. Um arquivo por peça, nas 4 direções do bloco 3:
- gôndola de frutas (192x128), gôndola de verduras (192x128), gôndola de pães
  e bolos (192x128), gôndola de sucos e leite (128x144)
- ponta de gôndola com cestos (64x128), freezer de sorvete com tampa de vidro
  (128x112), geladeira de portas de vidro (128x160)
- balcão do caixa com balança e caixa registradora (256x128)
- carrinho de compras e cestinha (64x64 cada), caixotes empilhados (116x104)
- placas de seção penduradas, só desenho, sem texto (64x48 cada): fruta,
  verdura, pão, sorvete
```

## 5. Cidade: fachadas, ruas e ponte

Anexar: `assets/v3/predios/confeitaria.png`, `confeitaria_porta_aberta.png`, `confeitaria_janelas.png` e uma tela da vila.

```text
FACHADAS, redesenhadas do zero, todas no mesmo padrão: quadro de 320 x 384 px
(5 tiles de largura por 6 de altura), porta de 64 px de largura exatamente no
centro e encostada embaixo, nada passando da largura do quadro. Três arquivos
alinhados para cada prédio: porta fechada; porta aberta; só as luzes da noite
(janelas e lanternas, resto transparente). Placa com espaço liso para o nome.
- Boutique da Mamãe, Loja de Móveis, Confeitaria, Floricultura
- Mercado (telhado cor de palha, toldo listrado, caixotes de frutas na frente)
- Fliperama do Papai (telhado azul, toldo lilás, estrelas e um controle)
- Escola: quadro de 384x384, porta dupla de 64 px no centro
- Casinha do pintor e galinheiro: quadro de 256x256
- Castelo da Lorena: quadro de 704x704

RUAS: conjunto de peças de 64x64 que se encaixam sem emenda:
- rua de pedra: miolo (4 variações), bordas, cantos de dentro e de fora
- calçada clara com meio-fio, mesmas peças
- degrau de entrada de 64x32 para a frente de cada porta
- faixa de pedestres, bueiro, canteiro de rua com flores (64x64 cada)
- caminho de terra: miolo (4 variações), bordas e cantos

PONTE E PÍER
- ponte de madeira sobre o rio, vista de cima: 192x128, com o piso exatamente
  no meio e os corrimãos em cima e embaixo
- píer do lago: peças de 128x64 (início, meio que se repete, fim)

ENFEITES DE RUA: poste apagado e aceso (56x124), banco (160x80), fonte da
praça (204x128, 4 quadros de água), lixeira, caixa de correio, floreira,
placa de rua sem texto, hidrante (64x96 cada).
```

## 6. Gente e cachorros andando

Anexar: `assets/v2/personagens/npcs/confeiteira.png` e a prancha 09.

```text
Folha de personagem para cada um, quadros de 128 x 160 px, pé em (64, 152):
parado (8 quadros x 3 direções), andando (12 quadros x 3 direções), falando
(6 quadros, de frente). Mesmas 3 direções da Lorena.

Família: Papai Vinicius e Mamãe Roberta, iguais à prancha 01. Além da folha
normal: Papai sentado no sofá jogando com o controle (6 quadros, sem o sofá);
Mamãe atendendo no balcão (6 quadros: pisca, sorri, acena).

Moradores que já existem: carteiro, confeiteira, fada, fazendeira, florista,
jardineiro, marceneiro, pintor, rainha; amigas Rosa e Lua.

Gente nova para andar pela cidade: feirante do mercado, vovó com sacola,
vovô com bengala, menino de boné, menina de mochila, moça com carrinho de
bebê, moço de bicicleta (andando de bicicleta, 8 quadros x 3 direções).

Cachorros, quadros de 96 x 96 px, pé em (48, 90): caramelo, branco peludo
pequeno e dálmata. Para cada um: parado abanando o rabo (6 quadros x 3
direções), andando (8 x 3), sentado (4, de frente), deitado dormindo (4),
latindo (4, de lado).

Bichos que já existem, redesenhados: coelho, coruja, gato (quadros de 64x64),
galinha e pato (48x48), vaca e unicórnio (192x192), borboletas (32x32); cada
um parado (6 quadros) e andando (6 quadros) nas 3 direções.

Retratos de conversa de todos: folha de 1536 x 768 px com 4 expressões em
cima (feliz, surpreso, pensando, falando) e 4 embaixo (triste, rindo,
piscando, com sono).
```

## 7. Clima

```text
- gota de chuva caindo (16x32), respingo no chão (4 quadros de 32x16), poça
  d'água (3 tamanhos, até 128x64, com 4 quadros de ondinhas)
- nuvem vista de cima para sombra no chão: 3 formatos, 512x256, só a forma em
  cinza-azulado bem transparente
- raio de sol passando entre nuvens (256x512, transparente)
- arco-íris depois da chuva (640x320)
- guarda-chuvas da Lorena vistos de cima em 3/4, aberto e fechado: rosa de
  bolinhas, amarelo, transparente com estrelas (cada um 112x96)
- folhas e pétalas voando (8 quadros de 32x32)
```

## 8. Interiores: paredes, janelas, cortinas e tapetes

```text
- papéis de parede (rosa corações, lilás listras, azul estrelas, amarelo
  flores, menta bolinhas, pêssego arabescos): 4 faixas de 64x128 cada, que se
  repetem lado a lado sem emenda, já com o rodapé
- pisos (madeira clara, madeira mel, mármore, xadrez rosa, azul e lilás):
  4 blocos de 128x128 que se repetem sem emenda + 6 detalhes de 64x64
- janelas de parede, 128x128 cada: em arco, quadrada, redonda, vitrine larga
  (192x128); cada uma com dia e noite
- cortinas, 128x128 cada, para pôr sobre qualquer janela: rosa com laço,
  lilás, azul, listrada, de renda; abertas e fechadas
- quadros de parede 64x96 (8 desenhos) e relógio de parede 64x64
- parede divisória fina do castelo com vão de porta: topo, face e batente
- tapetes de peça única, vistos de cima: rosa, azul, lilás, verde (232x112),
  coração (128x76), nuvem (192x92), urso (192x100), redondo (192x124),
  estrelas lilás (260x136), passadeira real (peças de 64x64: ponta, meio,
  ponta)
- capacho de saída 128x64, sem texto
```

## 9. Natureza, plantação e itens

```text
- árvores: macieira, cerejeira, pinheiro (cada uma 2 quadros balançando),
  arbusto, pedras, árvore pequena, cerejeira pequena
- plantações: abóbora, cenoura, girassol, milho, morango e tomate em 4 fases
  (semente, broto, crescendo, colheita), células de 96x80, com o monte de
  terra do mesmo tamanho e na mesma posição em todas
- terra da plantação seca e molhada: 5 peças de 64x64 cada
- coletáveis: amora, cogumelo, concha, flor, ovo, 2 quadros cada (parado e
  brilhando), 56x60
- jardim: canteiro de flores (3 cores), girassóis, cogumelos, lanterna,
  espantalho (2 quadros), fonte do jardim (4 quadros), balanço (estrutura e
  assento separados), cercas branca e de madeira (grade 4x4 de peças de 64 px)
- água do rio e do lago: 4 quadros de 64x64 que se repetem, margem de areia
- boia de pesca (4 quadros de 32x32) e peixes pulando (6 quadros de 64x64)
```

## 10. Ícones

```text
Ícones de 64x64, estilo dos botões da prancha 11, sem moldura:
- avisos de ação: entrar, jogar, dormir, roupas, arrumar brinquedos, presente,
  plantar, regar, colher, pescar, comprar e vender, cozinhar, falar
- móveis: girar, guardar, confirmar
- clima: sol, nuvem, chuva, guarda-chuva
```

## Como entregar

Suba os arquivos em `docs/sprites/final/`, em subpastas com o número do bloco (`1-lorena`, `2-roupas`, `3-moveis`, ...). Com eles no repositório, a integração é feita em seguida.
