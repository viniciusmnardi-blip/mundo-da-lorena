# Como publicar uma atualização

O aplicativo Android tem um botão em **Menu → Ajustes → Procurar atualização**. Ele baixa só os arquivos que mudaram e abre a versão nova. O APK continua o mesmo e a partida fica guardada.

## No dia a dia

1. Troque os arquivos do jogo (`index.html`, `js/`, `estilo.css`, `assets/`).
2. Em `versao.txt`, aumente `numero` e `versao` e escreva em `notas` o que mudou, em uma linha. É o texto que aparece no celular.
3. Envie tudo para o ramo `main`.

O GitHub roda os testes, monta o pacote e cria a publicação (`.github/workflows/publicar.yml`). Em poucos minutos o botão encontra a versão nova. Acompanhe pela aba **Actions**. Se um teste falhar, nada é publicado e os celulares ficam como estavam.

Não apague `android/bases`. Esses arquivos dizem o que já existe em cada APK instalado, para o pacote levar só a diferença.

## Quando é preciso um APK novo

Só quando mudar algo em `MainActivity.java`, `Atualizador.java` ou `AndroidManifest.xml`:

1. Aumente `versionCode` e `versionName` no manifesto, junto com `versao.txt`.
2. Se o jogo novo não funcionar no aplicativo antigo, aumente também `nativo` em `versao.txt` e `NATIVO` em `MainActivity.java`. O botão passa a oferecer o APK novo aos aparelhos antigos.
3. Rode `python3 scripts/publicar.py base` por último, depois de todas as mudanças no jogo.
4. Gere o APK com a chave fixa: `LORENA_CHAVE=/caminho/lorena-chave.p12 LORENA_SENHA=... bash android/build.sh`.
5. Anexe `build/Mundo-da-Lorena.apk` à publicação no GitHub.

Ele instala por cima do anterior e mantém a partida, desde que a chave seja a mesma.

Para o GitHub gerar e anexar o APK sozinho, cadastre uma vez em **Settings → Secrets and variables → Actions**: `LORENA_CHAVE_B64` (o resultado de `base64 -w0 lorena-chave.p12`) e `LORENA_SENHA`.

## A chave

Guarde `lorena-chave.p12` e a senha em dois lugares seguros. **Nunca coloque no repositório**, que é público. Sem ela, um APK futuro não instala por cima deste.

## Proteções

- O pacote só entra se o tamanho e o SHA-256 conferirem. Arquivos de tipo ou caminho estranho são recusados.
- Se a versão baixada não abrir, o aplicativo volta sozinho para a anterior.
- A internet é usada só ao tocar no botão. O jogo em si continua sem rede.
