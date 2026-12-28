# O Parque dos Esquecidos

Aventura 3D de terror leve para um jogador, com o celular deitado ou no computador.
Three.js r160 em scripts comuns, sem etapa de build. Precisa de um servidor (local ou GitHub Pages), porque lê modelos e sons em arquivo.

| Pasta ou arquivo | O que tem |
|---|---|
| `index.html`, `estilo.css` | Telas, HUD e aparência |
| `js/jogo.js` | Estado da partida, controles, vilões, itens e trem |
| `js/regioes.js`, `js/mapa.js` | Mapas de 7x7 blocos com dez áreas, temas das cinco estações e trem |
| `js/bonecos.js`, `img/bonecos/` | Os 21 personagens modelados em 3D, cada um com a versão normal e a `-noite`, sem imagem colada |
| `js/personagens.js`, `js/elenco.js`, `js/figurinos.js` | Fichas dos 12 heróis e 9 vilões e modelos de reserva, usados se um boneco não baixar |
| `img/entradas.bin` | Entradas dos modos, correntes, carroças, xícaras, quiosque e carrinho de doces, com a mesma textura do lobby |
| `js/chapeu.js` | Lucky: cartola que distrai (heroína) e chapéu arremessado (vilã) |
| `js/bolota.js` | Bolota de Neve: a bola que derruba vilões, e o sumiço do Akira |
| `js/meianoite.js` | Cor do contorno, tamanho e partículas de cada personagem à meia-noite |
| `js/trevas.js` | Transformação da meia-noite: corrupção, botão da lua, vilões que fogem e se acalmam, cartões de primeira vez |
| `js/lobby.js`, `lobby.css` | Lobby andável, trocar personagem, loja, estátuas e entrada de cada modo |
| `js/rosto.js`, `img/rostos/` | Rosto do herói no canto da tela: reações, cores do arco e descanso |
| `js/perfil.js` | Nível, partidas, progresso e tela de perfil |
| `js/praca.js` | Cenário do lobby: uma função por lugar |
| `js/lojas.js` | Preços, visuais, locais dos modos (`LOCAIS`) e das estátuas |
| `modos.css` | Aparência dos modos Amanhecer e Porteiro |
| `js/amanhecer.js` | Modo Sobreviva até o amanhecer: sala, portas, câmeras, energia e horas |
| `js/porteiro.js` | Modo Porteiro da Bilheteria 13: visitantes, disfarces e provas |
| `img/retratos/`, `img/modos/` | Fotos dos 21 personagens nas duas versões, tiradas dos modelos do jogo, e capas dos modos |
| `js/objetos.js`, `img/modelos.bin`, `img/objetos.bin` | Trem, roda-gigante, gerador e objetos das estações |
| `js/poderes.js`, `js/viloes.js` | Especiais dos heróis e truques dos vilões |
| `js/particulas.js`, `js/som.js`, `js/viagem.js` | Partículas e clima, sons e música, cenas do trem |
| `js/bilheteria.js`, `js/expedicao.js`, `js/minigames.js` | Tela inicial, melhorias entre estações, consertos |
| `js/ajustes.js` | Ajustes, som, pedido de tela cheia e trava na horizontal |
| `js/arte.js`, `img/tex`, `img/fx`, `img/rostos`, `img/estacoes` | Chão, paredes e céus, efeitos em 16 quadros, expressões e capas |
| `sons/`, `musicas/` | Efeitos, vozes, ambientes e músicas. O que não tem arquivo é sintetizado em `js/som.js` (hoje, a música do circo) |
| `ASSETS.md`, `ASSETS-LOBBY.md` | Artes, sons e animações, com prompts prontos. O segundo é o pedido em aberto |

## Meia-noite
- **Relógio:** a estação 1 começa às 23:15 e cada uma seguinte começa mais tarde. Um minuto do jogo dura 4 segundos (`MINUTO` e `meiaNoite()`, em `js/jogo.js`).
- **Corrupção (barra roxa):** golpe +30, perseguição 2,2 por segundo, ingresso roxo +25 e um pouco por segundo depois da meia-noite. Perto de um gerador ligado ela desce.
- **Lua:** só acende depois da meia-noite, com a corrupção cheia e fora do descanso. São 14 segundos para tocar. Quem não toca vira à força e perde um coração.
- **Transformado (12 segundos):** nada fere o herói, os vilões fogem, e encostar em um deles faz ele voltar ao normal, ficar calmo e render 8 ingressos. Depois a lua descansa 90 segundos. Tempos em `Trevas` (`DUR`, `JANELA`, `DESCANSO`).

## Modos
O progresso de cada modo é separado, na mesma chave: `run` e `recorde` (Expedição), `noite`, `porteiro`. `viu` guarda os cartões de explicação já mostrados.

## Status dos heróis
Cada ficha tem 18 pontos em seis atributos (`at`, na ordem de `ATR`), com um único 5. `calculaFicha()` transforma os pontos em efeito: Vida (corações e tempo protegido), Energia (fôlego), Velocidade, Furtividade (visão e audição dos vilões), Conserto (desafio curto e barulho do erro) e Investigação (sente fusíveis e itens por perto e alcance da lanterna). Herói novo: mantenha a soma em 18.

## Lobby
- **Modo futuro:** em `LOCAIS`, os que têm `breve` aparecem trancados. Para abrir, tire `breve`, crie `marca` e trate o modo em `Lobby.modo()`.
- **Compras:** `livres` (heróis), `visuais` e `visual` (cores compradas e em uso), `mala` (itens para a próxima partida) e `mochila` (espaços extras, de 4 até 6).

## Para publicar uma versão nova
1. Troque a versão no `<title>`, em `game-version` e nos `?v=` do `index.html`. Se trocar uma imagem, um modelo ou um som mantendo o nome, suba também o `?v=1` em `arte.js`, `bonecos.js`, `objetos.js` ou `som.js`.
2. No Meleka Games, atualize o cartão em `index.html` e a novidade em `arcade/news.json`.
3. O rodapé vem de `arcade/game-footer.js`, igual ao dos outros jogos, e lê a versão do `<title>`.

O progresso fica no navegador, na chave `parque1`. Não troque o nome dessa chave.

## Versão 0.9.18

Lobby mais limpo: Trocar e Missões viraram botões pequenos no canto, e Como ganhar fica só na Loja e no Camarim. O botão Instalar aparece também dentro do Meleka Games e leva para o Chrome.

## Versão 0.9.17

Ícone do aplicativo trocado: agora é a Lucky com a cartola.

## Versão 0.9.16

O jogo pode ser instalado como aplicativo, com ícone próprio, tela cheia deitada e botão Instalar na tela inicial. O que já foi aberto continua disponível sem internet.

## Versão 0.9.15

6 skins novas em 3D no Camarim. Lucky: Mestra das Mágicas, Trevo da Sorte e Aviadora do Parque (hélices que giram). Bolota de Neve: Confeiteira, Boneca de Retalhos e Exploradora da Neve.

## Versão 0.9.14

Nova personagem: Bolota de Neve (loja, 160 ingressos). De dia rola como bola de neve e derruba vilões; à meia-noite vira o Akira, com o especial Sumiço. Cada loja e cada modo tem sempre o mesmo atendente.

## Versão 0.9.13

A Lucky fica sempre na Loja, mesmo quando é a personagem escolhida pelo jogador.

## Versão 0.9.12

Botão Como ganhar no lobby e nas lojas, animação própria no especial de cada vilão e da Lucky, ícones de poder na Caçada, cinco músicas novas e a voz da Névoa na seleção.

## Versão 0.9.11

Velocidade rebalanceada: nenhum vilão passa de quem corre, Nox e Lucky são os mais velozes, e a ficha mostra o valor real de cada status.

## Versão 0.9.10

Bilheteria 13 de dentro da cabine: visitante do outro lado do vidro na chuva, ingresso e lista no monitor, botões de verdade, microfone, campainha, lanterna, mãos, carimbos e sons próprios.

## Versão 0.9.9

Entradas temáticas dos cinco modos com corrente nos trancados; carroças, xícaras que giram, quiosque e carrinho de doces novos; 9 expressões a mais por herói e 4 da meia-noite, com troca lenta, piscada em três tempos, olhar para os lados, cansaço, sono e alívio.

## Versão 0.9.8

Lucky, a louva-a-deus: heroína (loja, 140 ingressos, a mais rápida, cartola que distrai os vilões, versão da meia-noite) e vilã rara (chapéu arremessado que bate em objetos, versão da meia-noite, jogável na Caçada). Voz própria de cada personagem na seleção.

## Versão 0.9.7

Modo Caçada (js/cacada.js): você escolhe 1 de 7 vilões, cada um com um especial; os personagens do computador consertam geradores, fogem, se escondem em armários e correm para o trem.

## Versão 0.9.6

Modo Esconde-esconde (js/esconde.js): na primeira parte você acha os amigos com o painel de frio e quente, na segunda você se esconde de 1 ou 2 vilões; cada rodada fica maior.

## Versão 0.9.5

Modo Depois da Meia-Noite (js/lua.js): 3 ondas por noite, vilões enfurecidos, bote e lua como tempo; a porta do modo no lobby abre com um portal.

## Versão 0.9.4

Todas as trocas de rosto ficaram mais lentas e suaves, a cabeça balança devagar no descanso, e tocar em um personagem na tela de seleção toca a voz dele (`Som.escolha`).

## Versão 0.9.3

Vilões sorteados na Expedição: 1 ou 2 na primeira estação, 2 (às vezes 3) na segunda e 2 ou 3 daí em diante. Quem apareceu em uma estação não volta na seguinte. As quantidades ficam em `QUANTOS`, no começo de `js/jogo.js`.

## Versão 0.9.2

O arco do rosto pisca em vermelho na perseguição, pulsa em roxo na meia-noite e acende na cor de cada ação.

## Versão 0.9.1

20 visuais novos (coleções Arraial e Fora de Série) à venda no Camarim por estrelas, e o rosto do personagem no canto da tela agora reage a ataque, especial, dano, meia-noite, itens, vilão por perto e descanso.

## Versão 0.9.0

- O trem é a única entrada da Expedição no lobby. O jogador chega de frente para ele e vê o embarque antes da partida.
- Duas lojas: a do parque vende personagens e itens por ingressos, e o Camarim (tenda) vende visuais por estrelas (`dados.estr`).
- Missões do dia em `js/perfil.js` (`MISSOES`): três por dia, uma de cada grupo, com progresso em `dados.dia`. Estação, turno, noite e nível também pagam estrelas.
- Quem já tinha visuais continua com eles. Todos começam com 60 estrelas.

## Versão 0.8.1

- Dez roupas em 3D, uma por herói, à venda na aba Visuais. Cada uma é um corpo inteiro (`img/bonecos/<herói>-<id>.bin`) com foto em `img/visuais/`.
- Para pôr outra roupa: salve os dois arquivos e acrescente uma linha em `ROUPAS`, em `js/lojas.js`. O id não pode ser `noite`, que é o corpo da meia-noite.
- As cores antigas (`VISUAIS`) continuam valendo para todos. O que foi comprado fica em `dados.visuais` e o que está em uso em `dados.visual`.
- Três materiais novos no shader dos personagens: xadrez em volta do corpo, xadrez plano e lantejoula.

## Versão 0.8.0

- Lugares do lobby em `img/lobby.bin` (gzip, lido em `Pecas.lobby()`), com uma textura só, `img/tex/lobby.webp`, de 16 materiais. A sombra dos cantos vem gravada nos pontos. Sem esse arquivo, `js/praca.js` monta a versão antiga em código.
- Enfeites da praça em `img/tex/objetos-lobby.webp`, capas dos cinco modos trancados, ícones de status, mochila e tela de carregamento.
- Música e ambiente do lobby e sons de trocar, comprar, trancado, Extintor, Pilha e Relógio.
- As roupas da parte 4 de `ASSETS-LOBBY.md` entraram na 0.8.1.

## Versão 0.7.1

- Círculo de entrada em cada lugar do lobby. O do trem também leva à Expedição.
- Um herói atende em cada lugar, com falas (`POSTOS`, em `js/lojas.js`).
- Tela inicial com um botão só. O apelido passou para o perfil, e a viagem salva continua pela tenda ou pelo trem.
- Perfil no rosto do lobby: nível, partidas, progresso e ficha do herói. Os números ficam em `dados.est` e `dados.nv`.

## Versão 0.7.0

- Lobby aberto e andável no lugar das telas de modo e de seleção, com três modos, cinco lugares trancados, loja e oito estátuas.
- Status dos dez heróis refeitos com a mesma soma e efeito real na partida.
- Mochila com 4 espaços, até 6 na loja, e quatro itens novos: Extintor, Pilha, Relógio de bolso e Chave mestra.

## Versão 0.6.0

- Dois modos do projeto: Sobreviva até o amanhecer e Porteiro da Bilheteria 13.
- Meia-noite com regra nova e explicada na hora em que acontece.

## Versão 0.5.0

- Os 10 heróis e os 8 vilões foram modelados de novo, peça por peça, nas duas versões. Não há mais imagem sobre os modelos: cor, sombra das dobras e material (pano, pelo, couro, metal, luz) ficam nos pontos da malha.
- `img/bonecos/*.bin`: gzip com colunas separadas por diferença, lido em `boneco()`, em `js/bonecos.js`. São até 8 peças soltas por personagem, com balanço em `balanca()`. Ao trocar um arquivo, suba o `?v=4`. Navegador sem `DecompressionStream` usa os modelos de reserva.
- À meia-noite heróis e vilões trocam de modelo, crescem (16% a 26%), ganham contorno de energia e soltam partículas do próprio corpo.
- A escolha de herói tem o botão Meia-noite, que mostra a versão sombria.
- Trem em código (`criaTrem`, em `js/regioes.js`), relógio e geradores ao lado dos botões do topo e cartão do especial acima dos botões de ação continuam da 0.4.1.
