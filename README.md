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

## Novidades da v13

- Sala do trono centralizada: trono, passadeira, castiçais e capacho no mesmo eixo.
- Divisórias do castelo como parede fina com vão de porta; piso e papel de parede encostam nela.
- Botão de tela cheia.
- Sombras arredondadas, câmera do castelo sem cobrir os móveis, placa do castelo ajustada.
- Boutique vende só o que aparece na personagem; cartões das lojas padronizados.
- Minijogos e capa ajustados para celular deitado.

## Storyboard visual

[Ver as 14 pranchas de conceito e o guia de direção de arte](docs/storyboard/2026-12-01/README.md), com as versões corrigidas da família, da sala de games e da ponte horizontal. Este conjunto orienta a próxima produção de sprites.
