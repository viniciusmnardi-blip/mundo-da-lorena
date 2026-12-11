# O Maravilhoso Mundo da Lorena

Jogo infantil no estilo Stardew Valley feito para a Lorena (4 anos): fazenda, vila, lojas, roupas, decoração e minijogos, com falas que combinam palavras e desenhos para ajudar na leitura.

## Como jogar

Abra o `index.html` por um servidor local (o jogo carrega as imagens da pasta `assets/`):

```
python -m http.server 8000
```

Depois acesse http://localhost:8000. No celular, toque no destino para andar. No computador, use as setas ou WASD. A área dos responsáveis usa HTTPS ou localhost.

## Estrutura

- `index.html` — cenários, controles, personagens, áudio e minijogos originais
- `js/rotina.js`, `js/oficinas.js`, `estilo.css` — controle familiar, atividades e interface
- `android/` — aplicativo Android offline e scripts de compilação e teste
- `assets/v2/` — artes da etapa 2 (32 px por tile)
- `assets/v3/` — artes da etapa 3 em 2× (64 px por tile)
- `assets/ui/`, `assets/atividades/` — botões e ícones dos minijogos

## Versão 16

[Jogar no navegador](https://viniciusmnardi-blip.github.io/mundo-da-lorena/)

Em **Menu → Ajustes → Hora de dormir**, digite a senha de responsável. Marque a rotina, escolha a hora de dormir e a de acordar e salve. A opção **Ver a cena sem salvar** reproduz uma prévia. A rotina começa desativada. Os horários sugeridos são 20h30 e 7h.

O descanso diário acompanha o relógio local, inclusive quando atravessa a meia-noite. Durante a pausa, toque em **Responsáveis** para alterar a rotina com a senha. Reabrir o jogo durante o descanso mantém a pausa. A opção de luz do cenário é independente do horário real.

O navegador e o APK têm dados separados. O PIN é uma barreira simples para crianças pequenas. Mudar o relógio, apagar os dados ou usar outro perfil pode contornar a rotina. Não reutilize senhas de contas. O jogo não envia o PIN a um servidor.

### Brincadeiras e som

Em **Menu → Jogos → Aprender brincando**, há quatro novas atividades. As tentativas não descontam estrelas.

- **Sílabas** usa figuras para completar o início ou o final de uma palavra.
- **Continhas** mostra adição e subtração de frutas até cinco. Os pontos ajudam a escolher o número.
- **Cada coisa** separa frutas, brinquedos e utensílios de cozinha.
- **Meu jardim** convida a regar, esperar a flor abrir e só depois colher.

Toque nas instruções das oficinas para ouvi-las de novo. Em Ajustes, a música, os sons e a voz têm controles separados. A narração depende de uma voz disponível em português. O arranjo de Ciranda de nuvens fica mais leve durante as atividades e à noite.

### Vila em pixel art 1.7

Os balões indicam ações e também aceitam toques. A barraca de frutas abre a colheita, a de doces abre a cozinha, a de flores ensina a cuidar da planta, a limonada ensina contas e o sorvete abre o jogo da memória. A venda da mochila pede confirmação.

A paisagem usa coordenadas globais e blocos de 6 × 6 casas com 64 pixels por casa. Os testes comparam os pixels nas junções, as margens e as medidas de cada folha em `assets/v4`. As seis poses de cada morador estão na ordem frente, passo, perfil direito, passo, costas e passo. O perfil esquerdo é espelhado.

### Testes e desempenho

Use Node.js 22 ou superior e execute `node --test` na raiz. Os testes cobrem limites dos horários, virada de dia, reabertura, suspensão, fechamento nativo do diálogo e PIN incorreto. O teste de PIN válido usa a variável local opcional `LORENA_TEST_PIN`. Não publique esse valor.

O contador FPS nos ajustes mostra os quadros exibidos por segundo na vila e nos interiores. Para comparar versões, mantenha o mesmo aparelho, posição, zoom e iluminação. A vila deixa de ser desenhada atrás de telas cheias. A abertura não gera mais as três texturas completas do mapa antigo.

### APK Android para teste

A versão 1.7 de teste usa o identificador `br.lorena.mundo.v17` para funcionar ao lado da 1.6. Cada aplicativo mantém seus próprios dados, incluindo progresso e rotina de sono.

Em [Android de teste](https://github.com/viniciusmnardi-blip/mundo-da-lorena/actions/workflows/android.yml), abra uma execução concluída e baixe o artefato. A execução manual também instala o pacote em um emulador Android 15 sem rede e verifica a entrada no jogo. O aplicativo requer Android 8 ou superior e um WebView atualizado. A voz brasileira deve estar instalada para uso offline.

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
