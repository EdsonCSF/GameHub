# O Parque dos Esquecidos

Aventura 3D de terror leve para um jogador, com o celular deitado ou no computador.
Three.js r160 em scripts comuns, sem etapa de build. Som sintetizado no navegador.

| Pasta ou arquivo | O que tem |
|---|---|
| `index.html`, `estilo.css` | Telas, HUD e aparência |
| `js/jogo.js` | Estado da partida, controles, vilões, itens e trem |
| `js/regioes.js`, `js/mapa.js` | Mapas de 7x7 blocos com dez áreas, temas das cinco estações e trem |
| `js/personagens.js`, `js/elenco.js`, `js/figurinos.js` | Modelos 3D e fichas dos 10 heróis e 8 vilões |
| `js/poderes.js`, `js/viloes.js` | Especiais dos heróis e truques dos vilões |
| `js/particulas.js`, `js/som.js`, `js/viagem.js` | Partículas e clima, sons e música, cenas do trem |
| `js/bilheteria.js`, `js/expedicao.js`, `js/minigames.js`, `js/retratos.js` | Início e seleção, melhorias entre estações, consertos, retratos |
| `js/ajustes.js` | Ajustes, som, pedido de tela cheia e trava na horizontal |
| `js/arte.js`, `js/arte2.js`, `img/` | Artes |
| `ASSETS.md` | Artes, sons e animações que faltam, com prompts prontos |

## Para publicar uma versão nova
1. Troque a versão no `<title>`, em `game-version` e nos `?v=` do `index.html`.
2. No Meleka Games, atualize o cartão em `index.html` e a novidade em `arcade/news.json`.
3. O rodapé vem de `arcade/game-footer.js`, igual ao dos outros jogos, e lê a versão do `<title>`.

O progresso fica no navegador, na chave `parque1`. Não troque o nome dessa chave.
