# Recorte das pranchas

Scripts que recortam os sprites das pranchas de `docs/sprites` e montam as folhas usadas pelo jogo em `assets/v3` (64 px por tile).

- `seg.py`: carrega uma prancha e marca os objetos (conferência visual).
- `cut.py`: recorta um objeto, tira o fundo creme e a sombra do chão.
- `b07.py`, `b10.py`: caixas de recorte das pranchas 07 (móveis e decoração), 10 (itens e rua) e 04 (jardim).
- `b_lojas.py`, `build_lojas.py`: lote v17 (pranchas 01, 02, 03 e 08: interiores das lojas, sala de games, Papai e Mamãe) e fachadas recoloridas; grava `A17.json`.
- `build.py`: redimensiona, monta os quadros (inclusive os de animação) e grava os PNG e a tabela `A15.json`.

Uso: `python3 build.py` (precisa de numpy, opencv e scipy). A tabela `A15.json` gerada é a constante `A15` do `index.html`.
