# Sprites finais — produção em andamento

Pedido vigente: [PEDIDO-DE-ASSETS.md](PEDIDO-DE-ASSETS.md).

Este é um salvamento parcial de produção, não o pacote completo nem uma integração no jogo. Até este commit: **26 folhas de móveis, 104 vistas**. Quadros nas medidas do pedido, PNG transparente, base inferior e metadados JSON por folha. As artes foram geradas do zero a partir das referências de estilo; as imagens das pranchas não foram recortadas para formar sprites. Houve redução nearest-neighbor e tratamento de alfa para preparar os arquivos.

## Disponível

- `3-moveis/`: primeiros móveis do castelo, balcões e objetos das lojas.
- JSON ao lado de cada PNG: tamanho de célula, número de quadros, ordem e pivô.

## Ainda em produção

- Restante do bloco 3 e todos os demais blocos do pedido.
- Camadas e ciclos completos da Lorena; os testes ainda não foram liberados nesta pasta.
- Conferência visual e de escala no jogo. Na cama, falta a camada frontal e a revisão de profundidade. Piano, mesa de chá e vistas laterais ainda exigem revisão de oclusão/consistência.

O código e os assets usados atualmente pelo jogo não foram alterados.
