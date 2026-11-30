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
