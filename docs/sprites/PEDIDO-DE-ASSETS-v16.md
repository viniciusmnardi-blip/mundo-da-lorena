# Pedido de assets — lote v16

Lista do que o jogo precisa para a próxima rodada, já com as medidas que o código espera. Cada bloco numerado é um pedido separado: cole as **Regras gerais** e depois o bloco, anexando as referências indicadas.

## Regras gerais (colar antes de cada pedido)

```text
Você é o artista de sprites de "O Maravilhoso Mundo da Lorena", jogo infantil em
pixel art HD, vista de cima em 3/4. Siga o guia de estilo e a prancha da família
em anexo (docs/sprites/00 e 01) e copie o traço dos sprites de referência.

Regras de entrega, valem para todos os arquivos:
- Arte final de produção, não prancha de conceito: sem molduras, rótulos, texto,
  setas, paleta ou cenário em volta.
- PNG com fundo transparente de verdade. Se não conseguir transparência, use
  fundo liso magenta #FF00FF, sem degradê.
- Escala: 64 px por tile do jogo. A Lorena em pé tem cerca de 104 px de altura.
- Sem sombra no chão (o jogo desenha a sombra).
- Luz de cima à esquerda, contorno escuro colorido (marrom ou ameixa, nunca
  preto), 3 a 4 tons por cor, pixels nítidos, sem borrão.
- Cada objeto encostado na borda de baixo do quadro e centralizado na largura.
- Em folhas com vários quadros, todos os quadros têm o mesmo tamanho, sem
  espaço entre eles, na ordem pedida, da esquerda para a direita.
- Estados do mesmo objeto (aberto/fechado, aceso/apagado, quadros de animação)
  ficam exatamente na mesma posição e no mesmo tamanho.
```

## 1. Lorena sentada de lado e de costas (prioridade 1)

Anexar: `assets/v3/personagens/lorena/corpo.png`, `roupas/vestido_vinho_lacos.png`, `cabelos/solto_franja.png`.

```text
Novas poses da Lorena, no mesmo formato da folha em anexo: quadros de 128 x 160
px, com o pé apoiado no ponto (64, 152) do quadro e a mesma escala e proporção.

Linha A: sentando de lado, virada para a direita, 4 quadros (de em pé até
         sentada).
Linha B: sentada de lado, virada para a direita, 6 quadros em laço (respira,
         pisca, balança os pés de leve).
Linha C: sentando de costas, 4 quadros.
Linha D: sentada de costas, 6 quadros em laço.
Linha E (opcional): sentada de lado tomando chá, 6 quadros.

Sentada, o quadril fica 30 px acima da linha do pé do quadro e as pernas ficam
dobradas para a frente, sem cadeira desenhada (a cadeira é outro sprite).
A cabeça fica na mesma altura em todos os quadros de cada linha.

Entregue em 4 arquivos alinhados, um por camada, como na folha atual: corpo
(sem vestido e sem cabelo), vestido vinho com laços, cabelo castanho solto com
franja, e sombra. Se não conseguir separar em camadas, entregue a personagem
completa com as cores exatas da referência.

Prioridade 2, mesma folha: caminhada com 16 quadros por direção (frente,
costas, lado), em vez dos 12 atuais.
```

## 2. Cama de princesa 2×2 (prioridade 1)

Anexar: prancha 07 e uma tela do quarto do jogo.

```text
Cama de princesa vista de cima em 3/4, comprida: cabeceira e dossel em cima,
pé da cama embaixo. Ela ocupa 2 tiles de largura por 2 de profundidade.

Quadro de 144 x 208 px. O colchão e a base ocupam os 128 x 128 px de baixo;
a cabeceira e o dossel sobem até 72 px acima disso. Travesseiro centralizado,
logo abaixo da cabeceira.

Três arquivos no mesmo quadro, perfeitamente alinhados:
1. cama completa e arrumada;
2. só o que fica na frente de quem está deitado: cobertor do peito para baixo,
   pé da cama e cortinas da frente (o resto transparente);
3. cama desarrumada, com o cobertor puxado (opcional).

Dossel rosa com laços, moldura dourada, coração na cabeceira, igual à prancha.
```

## 3. Lojas completas (prioridade 1)

Já no jogo, com arte provisória:

- **Mercado**: fachada é a da floricultura recolorida; por dentro usa as barracas antigas (frutas, doces, flores, limonada, sorvete). É onde a Lorena vende a colheita.
- **Fliperama do Papai**: fachada é a da loja de móveis recolorida; interior recortado da prancha 02, com o Papai no sofá.
- **Boutique da Mamãe**: interior recortado da prancha 03, com a Mamãe Roberta no balcão (parada, sem animação).

O pedido abaixo troca o provisório pela arte final. Anexar: `assets/v3/predios/confeitaria.png`, `confeitaria_porta_aberta.png`, `confeitaria_janelas.png`, uma tela de interior de loja, as pranchas 01, 02 e 03, `assets/v2/personagens/npcs/confeiteira.png` e `assets/v2/retratos/confeiteira.png`.

```text
FACHADAS do Mercado e do Fliperama do Papai: quadro de 320 x 384 px (5 tiles
de largura por 6 de altura), porta de 64 px de largura no centro, encostada
embaixo, mesma proporção e perspectiva da confeitaria em anexo. Três arquivos
alinhados para cada uma:
  a) porta fechada;
  b) porta aberta, mostrando um pouco do interior;
  c) só as luzes da noite: brilho das janelas e lanternas, resto transparente.
Placa com espaço liso para o nome (o jogo escreve o texto).
Mercado: telhado cor de palha, toldo listrado, caixotes de frutas na frente.
Fliperama: telhado azul, toldo lilás, estrelas e um controle na decoração.

INTERIOR do Mercado (sala de 10 x 8 tiles): balcão com balança e caixa
registradora (256x128) e seis móveis, um arquivo cada: prateleira de frutas
(192x128), caixotes de verduras (128x128), cestos de vime (64x128), barril
(64x128), freezer de sorvete (128x128), carrinho de limonada (128x128).

PAPAI VINICIUS e MAMÃE ROBERTA, iguais à prancha 01:
  d) folha de personagem de cada um, no mesmo layout da confeiteira em anexo
     (8 colunas por 8 linhas), com quadros de 128 x 160 px;
  e) Papai sentado no sofá jogando, com o controle na mão: 6 quadros em laço,
     128 x 160, sem o sofá (o sofá é outro sprite);
  f) Mamãe atendendo no balcão: 6 quadros em laço (pisca, sorri, acena);
  g) retrato de conversa de cada um, no mesmo layout do retrato em anexo, no
     dobro do tamanho (1536 x 768 px).
  h) feirante do Mercado: folha de personagem e retrato, nos mesmos formatos.
```

## 4. O que ainda está em baixa resolução (prioridade 2)

Tudo abaixo está em 32 px por tile. O pedido é refazer no dobro, com o mesmo desenho e a mesma posição. Anexar o arquivo atual de cada item.

```text
Refaça cada sprite em anexo com o dobro do tamanho em pixels (64 px por tile),
mantendo desenho, enquadramento, número e ordem dos quadros. Tamanho final de
cada quadro:

INTERIORES DAS LOJAS ATUAIS
- balcões (boutique, móveis, floricultura, confeitaria): 256x128 cada
- arara de vestidos, manequim (rosa, azul, amarelo), luminária de pé, forno,
  regador: 64x128 cada
- provador, pilha de caixas, potes de doces, vasos, sofá da vitrine: 128x128
- prateleira de sementes, vitrine de bolos: 192x128
- manequim girando: 3 quadros de 64x128

CASTELO
- janela com cortina 128x128; quadro da coroa 128x96; 4 quadros variados de
  64x96 em uma folha; capacho de saída 128x64 (sem texto); bagunça de
  brinquedos 64x64; vaso de flores de mesa 44x64
- balanço: estrutura 128x160 e assento separado 128x160, alinhados
- caixa de presente abrindo: 6 quadros de 64x96 (duas cores: rosa e verde)
- papéis de parede (rosa corações, lilás listras, azul estrelas, amarelo
  flores, menta bolinhas, pêssego arabescos): 4 faixas de 64x128 cada, que se
  repetem lado a lado sem emenda, já com o rodapé
- pisos (madeira clara, madeira mel, mármore, xadrez rosa, azul e lilás):
  4 blocos de 128x128 que se repetem sem emenda + 6 detalhes de 64x64

TAPETES RETANGULARES (rosa, azul, lilás, verde, passadeira real)
- grade 4x4 de peças de 64 px (256x256): cantos, bordas e miolo, na mesma
  ordem da folha atual
- 3 variações de miolo (192x64) e medalhão central (128x128)

RUA E TERRENO
- cerca branca e cerca de madeira: grade 4x4 de peças de 64 px
- plantação seca e molhada: 5 peças de 64x64 cada
- ponte: horizontal 192x128, vertical 128x192, peças soltas 6 x 64x64
- boia de pesca: 4 quadros de 32x32

BICHOS (mesma grade da folha atual: 6 colunas por 7 linhas)
- coelho, coruja, gato: quadros de 64x64
- galinha, pato: quadros de 48x48
- vaca, unicórnio: quadros de 192x192
- borboletas: quadros de 32x32

MORADORES E AMIGAS (mesma grade da folha atual, quadros de 128x160)
- carteiro, confeiteira, fada, fazendeira, florista, jardineiro, marceneiro,
  modista, pintor, rainha
- Rosa e Lua em camadas, como a Lorena: corpo, roupa e cabelo
```

## 5. Artes recortadas das pranchas que precisam da versão final (prioridade 2)

Estas entraram no jogo recortadas das pranchas de conceito. Funcionam, mas têm borda imperfeita e animação improvisada.

```text
Versão final de produção, com as regras gerais, dos itens das pranchas 07 e 10:

- cadeira nas 4 direções (frente, costas, direita, esquerda): 4 quadros de
  64x88, com o assento na mesma altura em todos
- trono 128x168; sofá 144x96; piano com banqueta 136x128; mesa de chá posta
  128x128; estante 128x144; espelho de pé 88x120; tenda 144x132
- guarda-roupa fechado e aberto: 2 quadros de 152x156, mesma base
- baú fechado e aberto: 2 quadros de 88x84, mesma base
- castiçal alto: apagado + 3 quadros de chama, 48x112 cada
- vela na xícara: 3 quadros de chama, 44x56
- balões: 6 quadros balançando, 64x72
- fonte da praça (204x128) e fonte do jardim (132x108): 4 quadros de água
- espantalho, árvore pequena, cerejeira pequena, girassóis: 2 quadros cada,
  balançando de leve
- poste apagado e aceso: 2 quadros de 56x124, mesma base
- plantações: abóbora, cenoura, girassol, milho, morango e tomate em 4 fases
  (semente, broto, crescendo, colheita), células de 96x80, com o monte de
  terra do mesmo tamanho e na mesma posição em todas
- coletáveis: amora, cogumelo, concha, flor, ovo, 2 quadros cada (parado e
  brilhando), 56x60
- tapetes de peça única: coração 128x76, nuvem 192x92, urso 192x100,
  redondo 192x124
```

## 6. Ícones dos avisos de ação (prioridade 3)

Hoje os avisos usam emoji do aparelho, que muda de desenho em cada celular.

```text
12 ícones de 64x64, estilo dos botões da prancha 11, sem moldura:
entrar (porta), jogar, dormir, roupas, arrumar brinquedos, presente,
plantar, regar, colher, pescar, comprar e vender, cozinhar.
```

## Como entregar

Suba os arquivos em `docs/sprites/v16/`, em subpastas com o número do bloco (`1-lorena`, `2-cama`, `3-lojas`, ...). Com eles no repositório, a integração é feita em seguida.
