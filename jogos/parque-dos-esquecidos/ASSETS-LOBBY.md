# O Parque dos Esquecidos: artes do lobby, da loja e dos modos novos

Pedido da versão 0.7.0, de dezembro de 2026. O jogo já funciona sem nada disto: hoje o lobby usa peças montadas por código. Cada arquivo abaixo troca uma dessas peças por uma arte melhor. Os prompts estão completos: copie um de cada vez, anexe a referência, gere e me mande.

## Por onde começar

| Lote | O que fazer | Arquivos | O que muda no jogo |
|---|---|---|---|
| 1 | Capas dos 5 modos bloqueados (parte 1) | 5 imagens | O cartão de cada modo futuro mostra uma arte no lugar do cadeado |
| 2 | Lugares do lobby em 3D (parte 2) | 6 modelos | Tenda, sala de vigia, bilheteria, loja, porta trancada e pedestal ficam com cara de arte final |
| 3 | Ícones de status e mochila (parte 3) | 2 imagens | Os seis atributos ganham ícone e a mochila à venda ganha desenho |
| 4 | Roupas dos personagens (parte 4) | 10 imagens | A loja passa a vender roupas de verdade, além das cores |
| 5 | Música e sons do lobby (parte 5) | 1 música e 7 sons | O lobby deixa de usar a música da tela inicial |
| 6 | Tela de carregamento e decoração (parte 6) | 2 imagens | Entrada do lobby com arte própria e mais objetos na praça |

Um lote incompleto já serve. Os lotes 1 e 3 são os mais rápidos.

## Regras para todos os arquivos

- Use o nome indicado. Se a ferramenta trocar o nome, me diga qual arquivo é qual.
- **Referência:** anexe uma captura do lobby da versão 0.7.0 ou a prancha do personagem, conforme indicado.
- **Fundo transparente:** PNG. Se a ferramenta não fizer transparência, peça fundo verde liso `#00FF00`. Para objetos verdes, peça magenta liso `#FF00FF`.
- **Folhas em grade:** quadros do mesmo tamanho, sem linhas, números ou textos, com folga em volta de cada desenho.
- **Sem letras nas artes.** Os nomes das placas são escritos pelo jogo.
- **Imagem:** o maior tamanho que a ferramenta oferecer. **Som:** WAV ou MP3.

## 1. Capas dos modos bloqueados

Proporção 6:5, na horizontal. O assunto principal fica no centro, porque as bordas podem ser cortadas.

**`modo-aventura.png`** · referência: captura do lobby e as pranchas dos personagens citados

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Capa de modo de jogo, proporção 6:5: Luna e Íris abrem um livro enorme e antigo em cima de um barril, no meio do parque abandonado. Das páginas sai uma luz dourada que forma, no ar, silhuetas do parque nos tempos felizes. Entardecer roxo e laranja ao fundo, roda-gigante distante. Clima de descoberta.
```

**`modo-impostor.png`** · referência: captura do lobby e as pranchas dos personagens citados

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Capa de modo de jogo, proporção 6:5: Kika, Nox, Eco e Zazá em roda, desconfiados, cada um olhando para o outro. No chão molhado, o reflexo de um deles mostra olhos roxos brilhantes e garras. Uma máscara de teatro creme e roxa caída no centro. Luz de um único poste, fundo escuro.
```

**`modo-cacada.png`** · referência: captura do lobby e as pranchas dos personagens citados

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Capa de modo de jogo, proporção 6:5: visto por cima do ombro do vilão Zíper, enorme e de costas em primeiro plano, enquanto Pingo, Mel e Téo correm dele por uma alameda de barracas. Folhas voando, sensação de velocidade. Um alvo de tiro ao alvo vermelho e creme caído ao lado.
```

**`modo-meia.png`** · referência: captura do lobby e as pranchas dos personagens citados na versão da meia-noite

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Capa de modo de jogo, proporção 6:5: cinco heróis nas versões da meia-noite, maiores, com contorno de energia roxa, em cima do carrossel parado. Lua cheia enorme e roxa atrás deles e relógio antigo marcando meia-noite. Clima poderoso e misterioso, sem sangue.
```

**`modo-esconde.png`** · referência: captura do lobby e as pranchas dos personagens citados

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Capa de modo de jogo, proporção 6:5: Névoa com as mãos nos olhos, contando encostada em um poste. Ao redor, os outros heróis escondidos de um jeito engraçado: olhos brilhando dentro de um caixote, um rabo saindo de uma barraca, orelhas atrás de uma moita. Luz quente, clima divertido.
```

## 2. Lugares do lobby em 3D

Mande em `.glb`, com textura junto (1024x1024), olhando para a frente e com a base no chão. Até 12 mil triângulos cada. Faça primeiro a imagem com o prompt e depois transforme em modelo no Tripo ou no Meshy, como nos modelos anteriores. Se preferir, mande só a imagem que eu monto o modelo.

| Arquivo | Tamanho no jogo | Peças separadas |
|---|---|---|
| `lobby-expedicao.glb` | 7 m de largura, 6 m de altura | Cortina da entrada |
| `lobby-vigia.glb` | 5,5 m de largura, 4 m de altura | Antena e telas |
| `lobby-bilheteria.glb` | 5 m de largura, 5 m de altura | Nenhuma |
| `lobby-loja.glb` | 8 m de largura, 4 m de altura | Toldo |
| `lobby-porta.glb` | 5 m de largura, 4,5 m de altura | Correntes e cadeado, porta esquerda e porta direita |
| `lobby-pedestal.glb` | 3 m de largura, 0,8 m de altura | Nenhuma |

**`lobby-expedicao.png`** · referência: `ref-lobby-expedicao.jpg`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Tenda de circo listrada de vermelho e creme, com entrada em cortina aberta, pórtico de dois postes verde-petróleo com bolas douradas, placa larga vazia no alto, tapete vermelho com borda dourada, malas antigas ao lado e fios de lâmpadas acesas. Um único objeto isolado para modelagem 3D, vista em três quartos, objeto inteiro no quadro, luz branca uniforme, sem sombra. Deixe a placa lisa, sem nada escrito. Fundo cinza claro liso.
```

**`lobby-vigia.png`** · referência: `ref-lobby-vigia.jpg`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Pequena sala de segurança de parque antigo, verde-petróleo e latão, com janelão aberto, três televisores de tubo acesos em verde, azul e âmbar no balcão, antena no telhado, holofote, telhado vermelho e placa larga vazia. Um único objeto isolado para modelagem 3D, vista em três quartos, objeto inteiro no quadro, luz branca uniforme, sem sombra. Deixe a placa lisa, sem nada escrito. Fundo cinza claro liso.
```

**`lobby-bilheteria.png`** · referência: `ref-lobby-bilheteria.jpg`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Bilheteria redonda de parque antigo, base listrada de vermelho e creme, colunas douradas, guichê iluminado por dentro, telhado de lona em cone com estrela dourada no topo, placa larga vazia e cordão vermelho formando a fila. Um único objeto isolado para modelagem 3D, vista em três quartos, objeto inteiro no quadro, luz branca uniforme, sem sombra. Deixe a placa lisa, sem nada escrito. Fundo cinza claro liso.
```

**`lobby-loja.png`** · referência: `ref-lobby-loja.jpg`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Barraca de loja de parque, larga, toldo listrado de vermelho e creme, prateleiras com pelúcias coloridas e chapéus, dois manequins de madeira com roupas de fantasia, uma mochila laranja em cima de um caixote, balões e placa larga roxa vazia. Um único objeto isolado para modelagem 3D, vista em três quartos, objeto inteiro no quadro, luz branca uniforme, sem sombra. Deixe a placa lisa, sem nada escrito. Fundo cinza claro liso.
```

**`lobby-porta.png`** · referência: `ref-lobby-porta.jpg`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Portal de pedra cinza-arroxeada com porta dupla de madeira listrada, duas correntes de ferro cruzadas em X, cadeado dourado grande no centro, placa larga vazia no alto e lâmpadas apagadas. A madeira da porta em cor neutra clara, porque o jogo pinta cada porta com uma cor. Um único objeto isolado para modelagem 3D, vista em três quartos, objeto inteiro no quadro, luz branca uniforme, sem sombra. Deixe a placa lisa, sem nada escrito. Fundo cinza claro liso.
```

**`lobby-pedestal.png`** · referência: `ref-lobby-pedestal.jpg`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Pedestal redondo de pedra antiga para estátua, com dois degraus, rachaduras, musgo verde nas bordas e uma plaquinha de latão vazia na frente. Sem estátua em cima. Um único objeto isolado para modelagem 3D, vista em três quartos, objeto inteiro no quadro, luz branca uniforme, sem sombra. Deixe a placa lisa, sem nada escrito. Fundo cinza claro liso.
```

## 3. Ícones

**`icones-status.png`** · referência: ícones de itens do jogo (`chave`, `relogio`, `pilha`)

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha com 6 ícones em grade de 3 colunas por 2 linhas, na proporção 3:2, mesmo tamanho e mesma luz, fundo transparente. Na ordem, da esquerda para a direita e de cima para baixo: 1 coração de pano vermelho costurado, com fivela de latão; 2 raio amarelo dentro de uma garrafinha de vidro; 3 tênis vermelho com asinhas douradas; 4 pegada macia de pelúcia azul-escura com uma lua; 5 chave inglesa de latão com engrenagem; 6 lupa dourada com olho verde brilhando na lente.
```

**`mochila.png`** · referência: ícones de itens do jogo

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Um único ícone: mochila de couro laranja e marrom, estufada, com fivelas de latão, um mapa e uma lanterna saindo do bolso e um remendo de estrela. Vista de frente, levemente inclinada. Fundo transparente, imagem quadrada.
```

## 4. Roupas dos personagens (visuais)

Hoje a loja vende quatro cores de roupa: Festival, Neve, Sombra e Ouro velho. Com estas pranchas eu modelo uma roupa diferente para cada personagem.

Cada folha tem quatro vistas, lado a lado, na mesma altura. **Só a roupa muda:** rosto, corpo, pelo e cores do personagem ficam iguais. Comece pelos cinco heróis gratuitos.

**`visual-kika.png`** · referência: prancha `kika` e o retrato do personagem no jogo

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de Kika, com o mesmo rosto, corpo, proporções e cores da referência, usando outra roupa: roupa de estrela do rock dos anos 80: jaqueta curta de lantejoulas roxas, ombreiras, calça listrada preta e rosa e botas altas prateadas. Quatro vistas do mesmo personagem lado a lado, na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, pose em A, braços afastados do corpo, mãos abertas e vazias, expressão neutra. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

**`visual-nox.png`** · referência: prancha `nox` e o retrato do personagem no jogo

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de Nox, com o mesmo rosto, corpo, proporções e cores da referência, usando outra roupa: roupa de mágico: fraque verde-escuro com forro dourado, colete com engrenagens, gravata-borboleta e cartola pequena entre as orelhas. Quatro vistas do mesmo personagem lado a lado, na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, pose em A, braços afastados do corpo, mãos abertas e vazias, expressão neutra. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

**`visual-luna.png`** · referência: prancha `luna` e o retrato do personagem no jogo

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de Luna, com o mesmo rosto, corpo, proporções e cores da referência, usando outra roupa: roupa de exploradora polar: casaco lilás com gola de pelo creme, luvas grossas, cinto com bolsas e botas de neve. Quatro vistas do mesmo personagem lado a lado, na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, pose em A, braços afastados do corpo, mãos abertas e vazias, expressão neutra. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

**`visual-iris.png`** · referência: prancha `iris` e o retrato do personagem no jogo

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de Íris, com o mesmo rosto, corpo, proporções e cores da referência, usando outra roupa: roupa de detetive: sobretudo xadrez marrom, cachecol verde, chapéu de duas abas e bloco de notas preso ao cinto. Quatro vistas do mesmo personagem lado a lado, na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, pose em A, braços afastados do corpo, mãos abertas e vazias, expressão neutra. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

**`visual-nevoa.png`** · referência: prancha `nevoa` e o retrato do personagem no jogo

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de Névoa, com o mesmo rosto, corpo, proporções e cores da referência, usando outra roupa: vestido de bailarina de caixinha de música, em azul-claro e prata, com laços de cetim e sombrinha de renda. Quatro vistas do mesmo personagem lado a lado, na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, pose em A, braços afastados do corpo, mãos abertas e vazias, expressão neutra. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

**`visual-eco.png`** · referência: prancha `eco` e o retrato do personagem no jogo

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de Eco, com o mesmo rosto, corpo, proporções e cores da referência, usando outra roupa: roupa de locutor de rádio: blazer laranja com emblema de microfone, camisa creme, fones dourados e calça quadriculada. Quatro vistas do mesmo personagem lado a lado, na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, pose em A, braços afastados do corpo, mãos abertas e vazias, expressão neutra. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

**`visual-mel.png`** · referência: prancha `mel` e o retrato do personagem no jogo

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de Mel, com o mesmo rosto, corpo, proporções e cores da referência, usando outra roupa: roupa de capitã de barco: casaco azul-marinho com botões dourados, quepe branco e a boia com listras azuis. Quatro vistas do mesmo personagem lado a lado, na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, pose em A, braços afastados do corpo, mãos abertas e vazias, expressão neutra. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

**`visual-zaza.png`** · referência: prancha `zaza` e o retrato do personagem no jogo

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de Zazá, com o mesmo rosto, corpo, proporções e cores da referência, usando outra roupa: quimono curto de papel dobrado em azul e dourado, com padrão de ondas, faixa larga e sandálias vermelhas. Quatro vistas do mesmo personagem lado a lado, na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, pose em A, braços afastados do corpo, mãos abertas e vazias, expressão neutra. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

**`visual-teo.png`** · referência: prancha `teo` e o retrato do personagem no jogo

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de Téo, com o mesmo rosto, corpo, proporções e cores da referência, usando outra roupa: roupa de pirata: colete vermelho, camisa branca larga, faixa listrada na cintura, chapéu com pena e bolsa de moedas. Quatro vistas do mesmo personagem lado a lado, na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, pose em A, braços afastados do corpo, mãos abertas e vazias, expressão neutra. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

**`visual-pingo.png`** · referência: prancha `pingo` e o retrato do personagem no jogo

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de Pingo, com o mesmo rosto, corpo, proporções e cores da referência, usando outra roupa: traje de mergulhador antigo em latão e lona azul, com capacete redondo aberto na frente, mangueira e botas pesadas. Quatro vistas do mesmo personagem lado a lado, na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, pose em A, braços afastados do corpo, mãos abertas e vazias, expressão neutra. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

## 5. Música e sons

Música em repetição, de 60 a 90 segundos, sem voz. Os prompts estão em inglês porque as ferramentas de som entendem melhor.

| Arquivo | Prompt |
|---|---|
| `musica-lobby` | `Instrumental seamless loop, welcoming old amusement park plaza at sunset, carousel organ, soft accordion, plucked bass, light brushes, cozy with a hint of mystery, family friendly, 100 BPM` |

| Arquivo | Duração | Prompt |
|---|---|---|
| `amb-lobby` | 20 a 30 s, repete | `Seamless ambience of a quiet old amusement park at dusk, distant carousel organ, light bulbs humming, soft wind, flags flapping, a few birds, no voices` |
| `lobby-troca` | 0,8 s | `Magical costume change, quick fabric whoosh with small bright sparkle, cartoon game` |
| `lobby-compra` | 1 s | `Old cash register bell with coins and a paper ticket being torn, cheerful game purchase sound` |
| `lobby-trancado` | 0,7 s | `Heavy padlock and iron chain rattle, locked door, short cartoon game sound` |
| `item-extintor` | 1,5 s | `Fire extinguisher burst, short powerful spray of foam, then fading hiss` |
| `item-relogio` | 1,5 s | `Pocket watch ticking that slows down like time stretching, magical low shimmer` |
| `item-pilha` | 0,8 s | `Battery inserted with a click and a fast electric power up, cartoon game` |

## 6. Carregamento e decoração

**`carga-lobby.png`** · referência: captura do lobby

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Vista larga da praça de entrada do parque ao entardecer, proporção 16:9: carrossel no centro, roda-gigante atrás, tenda listrada, barraca de loja, bilheteria e estátuas de pedra em pedestais espalhadas, fios de lâmpadas acesas, chão de paralelepípedo molhado. Praça aberta, sem muros. Deixe a metade de baixo mais simples e escura. Sem personagens.
```

**`objetos-lobby.png`** · referência: folha de objetos da praça já usada no jogo

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha com 8 objetos de decoração em grade de 4 colunas por 2 linhas, na proporção 2:1, cada um inteiro, visto de frente, mesma luz, fundo transparente. Na ordem: 1 quadro de avisos de madeira com papéis em branco; 2 chafariz pequeno de pedra; 3 carrinho de algodão-doce; 4 placa de direções com três setas vazias; 5 máquina de adivinhação com bola de cristal; 6 lixeira em forma de palhaço simpático; 7 vaso grande com flores roxas e laranja; 8 cabine de fotos vermelha com cortina.
```

## 7. Como me mandar

1. Junte tudo em um ZIP, ou mande as imagens soltas, com os nomes deste pedido.
2. Diga quais lotes vieram. Eu recorto, ajusto e coloco no jogo sem mexer no progresso salvo.
3. Se uma arte sair com letras, mão errada ou roupa diferente entre as vistas, pode mandar mesmo assim. Eu digo se dá para usar.

**O que não precisa fazer agora:** as estátuas dos vilões (uso os modelos que já existem, em pedra), os ícones dos itens novos (Extintor, Pilha, Relógio de bolso e Chave mestra já vieram no pacote anterior) e os rostos.
