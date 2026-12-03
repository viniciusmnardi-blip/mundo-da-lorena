# O Maravilhoso Mundo da Lorena

Jogo infantil no estilo Stardew Valley feito para a Lorena (4 anos): fazenda, vila, lojas, roupas, decoração e minijogos, com falas que combinam palavras e desenhos para ajudar na leitura.

## Como jogar

Abra o `index.html` por um servidor local (o jogo carrega as imagens da pasta `assets/`):

```
python -m http.server 8000
```

Depois acesse http://localhost:8000. Funciona no celular (joystick na tela) e no computador (setas/WASD).

## Estrutura

- `index.html` — o jogo inteiro (HTML + JavaScript)
- `assets/v2/` — artes da etapa 2 (32 px por tile)
- `assets/v3/` — artes da etapa 3 em 2× (64 px por tile)
- `assets/ui/`, `assets/atividades/` — botões e ícones dos minijogos

## Novidades da v18

- **Mini cidade**: as lojas ficam em quarteirões com ruas de pedra (praça, rua B e rua C ligadas por uma travessa). Cada prédio encosta na sua rua, com a porta no meio da fachada, sem cobrir rua nem caminho. O Mercado foi para a rua C e não tem mais barracas dentro.
- **Cidade viva**: gente andando pelas ruas, sombras de nuvens passando e clima que muda (sol, nublado, chuva). A chuva rega a plantação. Quando chove aparece o botão do guarda-chuva.
- **Móveis**: ao tocar em um móvel no modo decorar ele fica marcado, com os botões de girar, guardar e o visto para salvar o lugar. Girar espelha o móvel (a cadeira tem 4 direções).
- **Cômodos**: nenhum sprite passa da parede do cômodo; nas lojas, janelas em lugares diferentes, tapete no meio e móveis reorganizados.
- **Ponte**: a ponte do rio foi refeita (tábuas atravessadas, pontas abertas, corrimão só nos dois lados, o da frente passa por cima da Lorena); ela atravessa pelo meio, na ponte e no píer do lago.
- **Ajustes do teste jogando**: árvores não cobrem mais as ruas da vila, dá para pôr móvel em cima de tapete, a barra de girar/guardar/salvar fica ao lado do móvel, o guarda-chuva fica na mão da Lorena e o painel de enfeites é mais baixo no celular deitado.
- **Pedido de assets** reescrito em `docs/sprites/PEDIDO-DE-ASSETS.md`: tudo redesenhado do zero, móveis em 4 direções, Lorena com todas as ações, roupas, gôndolas do mercado, cidade, pessoas, cachorros e clima.

## Novidades da v17

- **Lojas completas no lugar das barracas**: Mercado (ao sul da estrada, com caminho novo; compra a colheita e vende sementes e doces), Fliperama do Papai (ao lado da escola; o Papai está no sofá e chama para os minijogos) e Boutique da Mamãe (a Mamãe Roberta atende no balcão).
- **Interiores novos**: balcões, vitrines, prateleiras e móveis da boutique, confeitaria, floricultura e loja de móveis recortados das pranchas 03 e 08; sala de games da prancha 02.
- As fachadas do Mercado e do Fliperama são as de lojas atuais recoloridas, até a arte final chegar (ver `docs/sprites/PEDIDO-DE-ASSETS.md`).

## Novidades da v16

- **Sem barraquinhas**: as barracas saíram do mapa. A venda da mochila passou para o balcão de qualquer loja (botão "Vender o que está na mochila").
- **Avisos de ação**: um balão com ícone flutua na frente de cada lugar onde dá para fazer algo (portas, cama, guarda-roupa, bagunça, presentes, plantação, lago, balcões); de perto aparece o nome da ação.
- **Pedido de assets**: `docs/sprites/PEDIDO-DE-ASSETS.md` lista, com medidas, o que falta produzir (Lorena sentada de lado, cama 2×2, lojas completas, itens em baixa resolução).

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
