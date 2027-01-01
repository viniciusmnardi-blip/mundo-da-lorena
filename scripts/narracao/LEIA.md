# Narração

Toda fala do jogo é gravada com a mesma voz: o modelo aberto Kokoro 82M com o estilo próprio `voz-a.npz`, uma mistura das vozes prontas do modelo.

1. `node lista.cjs` junta tudo o que o jogo pode falar em `lista.json` (frase da tela, texto ditado, grupo).
2. `python3 gravar.py 0/1 9999` grava só o que ainda não existe.
3. `python3 montar.py` cria `assets/sons/voz53-*.mp3` e `js/falas53.js`.

`fones.py` corrige a pronúncia do Brasil antes de gravar. Palavra que sair errada entra na tabela `CERTO`.

Para conferir tudo: `python3 validar.py 9000 0/1` ouve cada gravação sozinha, `python3 validar.py 9000 0/1 fino` passa as duvidosas por um ouvinte mais preciso e `python3 melhorar.py 9000` regrava as que nenhum dos dois entendeu.

`refazer.py` e `curtas.py` ouvem as gravações com um transcritor e regravam as que saírem ruins. Os arquivos são uma cópia da oficina: ajuste os caminhos `V` e `R` antes de usar em outro lugar.

No navegador, defina `window.semVoz53=f=>console.log(f)` antes de jogar. Toda frase sem gravação aparece ali.
