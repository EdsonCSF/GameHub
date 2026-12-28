# O Parque dos Esquecidos

Aventura 3D de terror leve para um jogador, com o celular deitado ou no computador.
Three.js r160 em scripts comuns, sem etapa de build. Precisa de um servidor (local ou GitHub Pages), porque lê modelos e sons em arquivo.

| Pasta ou arquivo | O que tem |
|---|---|
| `index.html`, `estilo.css` | Telas, HUD e aparência |
| `js/jogo.js` | Estado da partida, controles, vilões, itens e trem |
| `js/regioes.js`, `js/mapa.js` | Mapas de 7x7 blocos com dez áreas, temas das cinco estações e trem |
| `js/bonecos.js`, `img/bonecos/` | Os 18 personagens modelados em 3D, cada um com a versão normal e a `-noite`, sem imagem colada |
| `js/personagens.js`, `js/elenco.js`, `js/figurinos.js` | Fichas dos 10 heróis e 8 vilões e modelos de reserva, usados se um boneco não baixar |
| `js/meianoite.js` | Cor do contorno, tamanho e partículas de cada personagem à meia-noite |
| `js/trevas.js` | Transformação da meia-noite: barra de escuridão, duração, Antídoto |
| `js/objetos.js`, `img/modelos.bin`, `img/objetos.bin` | Trem, roda-gigante, gerador e objetos das estações |
| `js/poderes.js`, `js/viloes.js` | Especiais dos heróis e truques dos vilões |
| `js/particulas.js`, `js/som.js`, `js/viagem.js` | Partículas e clima, sons e música, cenas do trem |
| `js/bilheteria.js`, `js/expedicao.js`, `js/minigames.js` | Início e seleção, melhorias entre estações, consertos |
| `js/ajustes.js` | Ajustes, som, pedido de tela cheia e trava na horizontal |
| `js/arte.js`, `img/tex`, `img/fx`, `img/rostos`, `img/estacoes` | Chão, paredes e céus, efeitos em 16 quadros, expressões e capas |
| `sons/`, `musicas/` | Efeitos, vozes, ambientes e músicas. O que não tem arquivo é sintetizado em `js/som.js` (hoje, a música do circo) |
| `ASSETS.md` | Artes, sons e animações que faltam, com prompts prontos |

## Meia-noite
A barra roxa sobe com golpes (+30), perseguição (2,2 por segundo), ingressos roxos (+25) e, depois da meia-noite do relógio (4min30), sozinha. Perto de um gerador ligado ela desce. Cheia, o herói vira a versão `-noite` por 21 segundos: 18% mais rápido, poder recarrega cerca de três vezes mais depressa e atordoa vilões a até 12 m, mas não conserta nem se esconde e é visto de mais longe. No fim perde um coração, se tiver mais de um. O Antídoto cura na hora.

## Para publicar uma versão nova
1. Troque a versão no `<title>`, em `game-version` e nos `?v=` do `index.html`. Se trocar uma imagem, um modelo ou um som mantendo o nome, suba também o `?v=1` em `arte.js`, `bonecos.js`, `objetos.js` ou `som.js`.
2. No Meleka Games, atualize o cartão em `index.html` e a novidade em `arcade/news.json`.
3. O rodapé vem de `arcade/game-footer.js`, igual ao dos outros jogos, e lê a versão do `<title>`.

O progresso fica no navegador, na chave `parque1`. Não troque o nome dessa chave.

## Versão 0.5.0

- Os 10 heróis e os 8 vilões foram modelados de novo, peça por peça, nas duas versões. Não há mais imagem sobre os modelos: cor, sombra das dobras e material (pano, pelo, couro, metal, luz) ficam nos pontos da malha.
- `img/bonecos/*.bin`: gzip com colunas separadas por diferença, lido em `boneco()`, em `js/bonecos.js`. São até 8 peças soltas por personagem, com balanço em `balanca()`. Ao trocar um arquivo, suba o `?v=4`. Navegador sem `DecompressionStream` usa os modelos de reserva.
- À meia-noite heróis e vilões trocam de modelo, crescem (16% a 26%), ganham contorno de energia e soltam partículas do próprio corpo.
- A escolha de herói tem o botão Meia-noite, que mostra a versão sombria.
- Trem em código (`criaTrem`, em `js/regioes.js`), relógio e geradores ao lado dos botões do topo e cartão do especial acima dos botões de ação continuam da 0.4.1.
