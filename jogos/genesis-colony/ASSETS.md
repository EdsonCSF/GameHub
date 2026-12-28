# Genesis Colony: artes e animações para criar

> **Recebido em 28/12/2026 e em uso desde a versão 5.1.0:** os 116 arquivos deste guia. As versões otimizadas (WebP) estão na pasta `arte/`, com o mesmo nome e a mesma ordem de quadros. `icones.webp` reúne `recursos`, `icones-obras` e `icones-acontecimentos`, nessa ordem, em 8 colunas. O carregamento e o significado de cada quadro no jogo ficam em `arte.js`. Para trocar um desenho, substitua o arquivo em `arte/` e aumente `artVersion`.

Pedido da versão 5.0.0, de dezembro de 2026. Os prompts já estão completos: copie um de cada vez, anexe a referência indicada, gere e me mande o arquivo. Eu recorto, ajusto e coloco no jogo.

As referências estão no arquivo `genesis-referencias.zip`, enviado junto com este guia.

## Por onde começar

| Lote | O que fazer | Arquivos | O que muda no jogo |
|---|---|---|---|
| 1 | Chão, natureza e rios (parte 2) | 20 | É a maior melhora: acaba o chão quadriculado e cada bioma ganha cara própria |
| 2 | Casas e prédios das cinco raças (parte 3) | 11 | Cidades variadas, que crescem de verdade a cada era |
| 3 | Efeitos e marcas dos acontecimentos (parte 5) | 17 | Seca, nevasca, meteoro e festa passam a aparecer |
| 4 | População (parte 6) | 11 | Civis, crianças, soldados e passos ao andar |
| 5 | Naves e veículos (parte 7) | 12 | Cada raça com a própria frota |
| 6 | Planetas, luas e céus (parte 8) | 20 | Planetas diferentes entre si, com nuvens e luzes à noite |
| 7 | Marcos das eras (parte 4) | 21 | Prédio central nítido no zoom e eras finais com arte própria |
| 8 | Ícones de recursos, obras e acontecimentos (parte 9) | 4 | Os 14 recursos ganham desenho |

Um lote incompleto já serve. Dentro de um lote, comece pelo que você mais vê no jogo.

## Regras para todos os arquivos

- Use o nome indicado. Se a ferramenta trocar o nome, me diga qual arquivo é qual.
- **Folhas em grade:** quadros do mesmo tamanho, na ordem pedida, sem linhas, números ou textos.
- **Fundo transparente:** PNG. Se a ferramenta não fizer transparência, peça fundo magenta liso `#FF00FF`. Para desenhos roxos ou rosa, peça verde liso `#00FF00`.
- **Efeitos de luz e fogo:** fundo preto liso. No jogo, o preto some e o brilho fica.
- **Imagem:** o maior tamanho que a ferramenta oferecer. Não aumente depois.
- Se um quadro da folha sair errado, mande assim mesmo e avise qual. Dá para aproveitar os outros.
- Não use imagens tiradas de outros jogos.

## 1. Texto de estilo

Todos os prompts já trazem este texto. Use-o também quando criar um prompt novo.

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.
```

## 2. Superfície: chão, natureza, rios e ruas

Hoje o chão é feito de quadradinhos por código, e quatro biomas usam a mesma pedra cinza. Aqui a vista do chão é reta, de cima; os objetos são em três quartos.

### Chão

**`chao-floresta.png`** · referência: `ref-bioma-floresta` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Textura quadrada de chão para jogo, bioma Floresta: solo de musgo e grama verde com terra escura, raízes finas e folhas caídas. Vista reta de cima, sem perspectiva. Textura contínua: as bordas esquerda e direita, e as de cima e de baixo, se encaixam sem emenda. Detalhes pequenos e bem distribuídos, sem objeto grande, sem desenho que chame atenção quando repetido, contraste baixo para os prédios se destacarem. Luz uniforme, sem sombras longas. Preenche a imagem inteira.
```

**`chao-pantano.png`** · referência: `ref-bioma-pantano` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Textura quadrada de chão para jogo, bioma Pântano: lama verde-escura, poças rasas, limo e plantas rasteiras. Vista reta de cima, sem perspectiva. Textura contínua: as bordas esquerda e direita, e as de cima e de baixo, se encaixam sem emenda. Detalhes pequenos e bem distribuídos, sem objeto grande, sem desenho que chame atenção quando repetido, contraste baixo para os prédios se destacarem. Luz uniforme, sem sombras longas. Preenche a imagem inteira.
```

**`chao-deserto.png`** · referência: `ref-bioma-deserto` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Textura quadrada de chão para jogo, bioma Deserto: areia dourada ondulada pelo vento, pequenas pedras e rachaduras. Vista reta de cima, sem perspectiva. Textura contínua: as bordas esquerda e direita, e as de cima e de baixo, se encaixam sem emenda. Detalhes pequenos e bem distribuídos, sem objeto grande, sem desenho que chame atenção quando repetido, contraste baixo para os prédios se destacarem. Luz uniforme, sem sombras longas. Preenche a imagem inteira.
```

**`chao-gelo.png`** · referência: `ref-bioma-gelo` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Textura quadrada de chão para jogo, bioma Gelo: neve compacta azulada com placas de gelo e rachaduras finas. Vista reta de cima, sem perspectiva. Textura contínua: as bordas esquerda e direita, e as de cima e de baixo, se encaixam sem emenda. Detalhes pequenos e bem distribuídos, sem objeto grande, sem desenho que chame atenção quando repetido, contraste baixo para os prédios se destacarem. Luz uniforme, sem sombras longas. Preenche a imagem inteira.
```

**`chao-vulcao.png`** · referência: `ref-bioma-vulcao` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Textura quadrada de chão para jogo, bioma Vulcão: rocha vulcânica escura com fendas finas de lava e cinza. Vista reta de cima, sem perspectiva. Textura contínua: as bordas esquerda e direita, e as de cima e de baixo, se encaixam sem emenda. Detalhes pequenos e bem distribuídos, sem objeto grande, sem desenho que chame atenção quando repetido, contraste baixo para os prédios se destacarem. Luz uniforme, sem sombras longas. Preenche a imagem inteira.
```

**`chao-montanha.png`** · referência: `ref-bioma-montanha` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Textura quadrada de chão para jogo, bioma Montanha: cascalho e rocha cinza-azulada com líquens e pouca grama. Vista reta de cima, sem perspectiva. Textura contínua: as bordas esquerda e direita, e as de cima e de baixo, se encaixam sem emenda. Detalhes pequenos e bem distribuídos, sem objeto grande, sem desenho que chame atenção quando repetido, contraste baixo para os prédios se destacarem. Luz uniforme, sem sombras longas. Preenche a imagem inteira.
```

### Natureza

**`natureza-floresta.png`** · referência: `ref-bioma-floresta` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas, 16 elementos naturais do bioma Floresta, todos diferentes: árvores alienígenas altas, pinheiros, arbustos, samambaias gigantes, tronco caído com musgo, cogumelos luminosos, flores azuis, pedra com musgo. Faça duas variações de cada um dos oito tipos, uma maior e uma menor. Vista isométrica de cima, em três quartos, a mesma da referência, com todos os desenhos no mesmo ângulo e na mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`natureza-pantano.png`** · referência: `ref-bioma-pantano` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas, 16 elementos naturais do bioma Pântano, todos diferentes: árvores tortas com cipós, vitórias-régias, juncos, tronco podre, fungos gigantes, poça borbulhante, casulo luminoso, pedra coberta de limo. Faça duas variações de cada um dos oito tipos, uma maior e uma menor. Vista isométrica de cima, em três quartos, a mesma da referência, com todos os desenhos no mesmo ângulo e na mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`natureza-deserto.png`** · referência: `ref-bioma-deserto` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas, 16 elementos naturais do bioma Deserto, todos diferentes: cactos alienígenas, arco de arenito, dunas pequenas, ossada de criatura gigante, arbusto seco, rocha alaranjada, oásis pequeno, cristal de sal. Faça duas variações de cada um dos oito tipos, uma maior e uma menor. Vista isométrica de cima, em três quartos, a mesma da referência, com todos os desenhos no mesmo ângulo e na mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`natureza-gelo.png`** · referência: `ref-bioma-gelo` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas, 16 elementos naturais do bioma Gelo, todos diferentes: pinheiros nevados, pilares de gelo, cristais azuis, monte de neve, rocha congelada, iceberg pequeno, gêiser congelado, árvore de gelo. Faça duas variações de cada um dos oito tipos, uma maior e uma menor. Vista isométrica de cima, em três quartos, a mesma da referência, com todos os desenhos no mesmo ângulo e na mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`natureza-vulcao.png`** · referência: `ref-bioma-vulcao` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas, 16 elementos naturais do bioma Vulcão, todos diferentes: colunas de basalto, pequeno cone fumegante, árvore queimada, obsidiana brilhante, cristais de enxofre amarelos, poça de lava, rocha em brasa, gêiser de vapor. Faça duas variações de cada um dos oito tipos, uma maior e uma menor. Vista isométrica de cima, em três quartos, a mesma da referência, com todos os desenhos no mesmo ângulo e na mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`natureza-montanha.png`** · referência: `ref-bioma-montanha` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas, 16 elementos naturais do bioma Montanha, todos diferentes: picos rochosos pequenos, penhasco com cascata, cristais roxos, entrada de caverna, pinheiros baixos, pilha de pedras, veio de minério, arco de rocha. Faça duas variações de cada um dos oito tipos, uma maior e uma menor. Vista isométrica de cima, em três quartos, a mesma da referência, com todos os desenhos no mesmo ângulo e na mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

### Rios

**`rio-floresta.png`** · referência: `ref-rios` e `ref-bioma-floresta` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Textura quadrada e contínua de rio visto reto de cima, correndo de cima para baixo: água azul-turquesa limpa, com espuma leve e reflexos. As quatro bordas se encaixam sem emenda. Sem margens, sem pedras grandes e sem objetos. Preenche a imagem inteira.
```

**`rio-pantano.png`** · referência: `ref-rios` e `ref-bioma-pantano` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Textura quadrada e contínua de rio visto reto de cima, correndo de cima para baixo: água verde turva, com limo, bolhas e névoa baixa. As quatro bordas se encaixam sem emenda. Sem margens, sem pedras grandes e sem objetos. Preenche a imagem inteira.
```

**`rio-deserto.png`** · referência: `ref-rios` e `ref-bioma-deserto` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Textura quadrada e contínua de rio visto reto de cima, correndo de cima para baixo: leito seco de barro rachado com um fio estreito de água. As quatro bordas se encaixam sem emenda. Sem margens, sem pedras grandes e sem objetos. Preenche a imagem inteira.
```

**`rio-gelo.png`** · referência: `ref-rios` e `ref-bioma-gelo` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Textura quadrada e contínua de rio visto reto de cima, correndo de cima para baixo: rio congelado azul, com placas quebradas e água escura nas frestas. As quatro bordas se encaixam sem emenda. Sem margens, sem pedras grandes e sem objetos. Preenche a imagem inteira.
```

**`rio-vulcao.png`** · referência: `ref-rios` e `ref-bioma-vulcao` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Textura quadrada e contínua de rio visto reto de cima, correndo de cima para baixo: lava laranja fluindo entre placas escuras. As quatro bordas se encaixam sem emenda. Sem margens, sem pedras grandes e sem objetos. Preenche a imagem inteira.
```

**`rio-montanha.png`** · referência: `ref-rios` e `ref-bioma-montanha` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Textura quadrada e contínua de rio visto reto de cima, correndo de cima para baixo: rio frio de montanha, azul-acinzentado, com corredeiras. As quatro bordas se encaixam sem emenda. Sem margens, sem pedras grandes e sem objetos. Preenche a imagem inteira.
```

### Ruas e praças

**`ruas.png`** · referência: `ref-ruas` · grade 4×3

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 3 linhas com peças de rua vistas retas de cima, todas com a mesma largura de pista. Primeira linha, estilo colônia pioneira de terra batida com luzes baixas: trecho reto horizontal, curva, cruzamento em T, cruzamento em cruz. Segunda linha, estilo cidade de asfalto escuro com bordas metálicas e luzes âmbar: as mesmas quatro peças. Terceira linha, estilo futurista de vidro e metal branco com linhas ciano: as mesmas quatro peças. As pistas chegam exatamente ao meio das bordas do quadro para se encaixar. Fundo transparente, sem carros.
```

**`urbanismo.png`** · referência: `ref-ruas` e `ref-marcos` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas, 16 objetos pequenos de cidade espacial: poste de luz, banco, praça redonda com fonte, jardim hexagonal, estátua, antena, painéis solares, caixa d'água, ponte metálica, muro com portão, barricada, tenda de feira, palco de festival, monumento, heliponto, placa luminosa sem escrita. Vista isométrica de cima, em três quartos, a mesma da referência, com todos os desenhos no mesmo ângulo e na mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

## 3. Construções das raças

Hoje cada raça tem uma só casa, repetida até 21 vezes. As casas novas mudam conforme a colônia evolui.

### Casas

**`casas-humano.png`** · referência: `ref-raca-humano` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas com moradias da raça Humanos: construções brancas e cinza-claro com detalhes azul-marinho, painéis solares, antenas e janelas âmbar; astronautas de traje branco com visor dourado. Primeira linha, aldeia: quatro casas pequenas e simples, todas diferentes. Segunda linha, cidade: quatro casas de dois ou três andares. Terceira linha, império: quatro prédios residenciais altos. Quarta linha, era cósmica: quatro torres residenciais flutuantes ou com anéis de luz. Cada linha claramente mais avançada que a anterior, mantendo o estilo da raça. Sem base de terreno embaixo. Vista isométrica de cima, em três quartos, a mesma da referência, com todos os desenhos no mesmo ângulo e na mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`casas-alien.png`** · referência: `ref-raca-alien` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas com moradias da raça Alienígenas: construções orgânicas roxas e lilás, com espinhos curvos, conchas e janelas laranja; corpo esguio, capacete curvo lilás e visor laranja. Primeira linha, aldeia: quatro casas pequenas e simples, todas diferentes. Segunda linha, cidade: quatro casas de dois ou três andares. Terceira linha, império: quatro prédios residenciais altos. Quarta linha, era cósmica: quatro torres residenciais flutuantes ou com anéis de luz. Cada linha claramente mais avançada que a anterior, mantendo o estilo da raça. Sem base de terreno embaixo. Vista isométrica de cima, em três quartos, a mesma da referência, com todos os desenhos no mesmo ângulo e na mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`casas-robo.png`** · referência: `ref-raca-robo` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas com moradias da raça Robôs: construções industriais laranja e cinza-chumbo, blocos quadrados, parafusos e pistões; robôs quadrados laranja com visor luminoso. Primeira linha, aldeia: quatro casas pequenas e simples, todas diferentes. Segunda linha, cidade: quatro casas de dois ou três andares. Terceira linha, império: quatro prédios residenciais altos. Quarta linha, era cósmica: quatro torres residenciais flutuantes ou com anéis de luz. Cada linha claramente mais avançada que a anterior, mantendo o estilo da raça. Sem base de terreno embaixo. Vista isométrica de cima, em três quartos, a mesma da referência, com todos os desenhos no mesmo ângulo e na mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`casas-sintetico.png`** · referência: `ref-raca-sintetico` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas com moradias da raça Sintéticos: construções facetadas verde-petróleo escuro com linhas ciano brilhantes; corpo preto e ciano, elegante, cabeça lisa com visor em fenda. Primeira linha, aldeia: quatro casas pequenas e simples, todas diferentes. Segunda linha, cidade: quatro casas de dois ou três andares. Terceira linha, império: quatro prédios residenciais altos. Quarta linha, era cósmica: quatro torres residenciais flutuantes ou com anéis de luz. Cada linha claramente mais avançada que a anterior, mantendo o estilo da raça. Sem base de terreno embaixo. Vista isométrica de cima, em três quartos, a mesma da referência, com todos os desenhos no mesmo ângulo e na mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`casas-litoide.png`** · referência: `ref-raca-litoide` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas com moradias da raça Litóides: construções de rocha marrom esculpida com grandes cristais âmbar; seres de pedra com cristais laranja na cabeça e olhos em brasa. Primeira linha, aldeia: quatro casas pequenas e simples, todas diferentes. Segunda linha, cidade: quatro casas de dois ou três andares. Terceira linha, império: quatro prédios residenciais altos. Quarta linha, era cósmica: quatro torres residenciais flutuantes ou com anéis de luz. Cada linha claramente mais avançada que a anterior, mantendo o estilo da raça. Sem base de terreno embaixo. Vista isométrica de cima, em três quartos, a mesma da referência, com todos os desenhos no mesmo ângulo e na mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

### Prédios de serviço

**`predios-humano.png`** · referência: `ref-raca-humano` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas com 16 prédios da raça Humanos: construções brancas e cinza-claro com detalhes azul-marinho, painéis solares, antenas e janelas âmbar; astronautas de traje branco com visor dourado. Na ordem: laboratório com antena, mina com perfuratriz, estufa de vidro, fábrica com chaminés; torre de vigia, hospital com símbolo de cruz, escola, mercado coberto; usina de energia, quartel, celeiro, depósito de recursos; observatório, templo, estádio, porto espacial. Cada prédio reconhecível só pela silhueta. Sem base de terreno embaixo. Vista isométrica de cima, em três quartos, a mesma da referência, com todos os desenhos no mesmo ângulo e na mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`predios-alien.png`** · referência: `ref-raca-alien` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas com 16 prédios da raça Alienígenas: construções orgânicas roxas e lilás, com espinhos curvos, conchas e janelas laranja; corpo esguio, capacete curvo lilás e visor laranja. Na ordem: laboratório com antena, mina com perfuratriz, estufa de vidro, fábrica com chaminés; torre de vigia, hospital com símbolo de cruz, escola, mercado coberto; usina de energia, quartel, celeiro, depósito de recursos; observatório, templo, estádio, porto espacial. Cada prédio reconhecível só pela silhueta. Sem base de terreno embaixo. Vista isométrica de cima, em três quartos, a mesma da referência, com todos os desenhos no mesmo ângulo e na mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`predios-robo.png`** · referência: `ref-raca-robo` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas com 16 prédios da raça Robôs: construções industriais laranja e cinza-chumbo, blocos quadrados, parafusos e pistões; robôs quadrados laranja com visor luminoso. Na ordem: laboratório com antena, mina com perfuratriz, estufa de vidro, fábrica com chaminés; torre de vigia, hospital com símbolo de cruz, escola, mercado coberto; usina de energia, quartel, celeiro, depósito de recursos; observatório, templo, estádio, porto espacial. Cada prédio reconhecível só pela silhueta. Sem base de terreno embaixo. Vista isométrica de cima, em três quartos, a mesma da referência, com todos os desenhos no mesmo ângulo e na mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`predios-sintetico.png`** · referência: `ref-raca-sintetico` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas com 16 prédios da raça Sintéticos: construções facetadas verde-petróleo escuro com linhas ciano brilhantes; corpo preto e ciano, elegante, cabeça lisa com visor em fenda. Na ordem: laboratório com antena, mina com perfuratriz, estufa de vidro, fábrica com chaminés; torre de vigia, hospital com símbolo de cruz, escola, mercado coberto; usina de energia, quartel, celeiro, depósito de recursos; observatório, templo, estádio, porto espacial. Cada prédio reconhecível só pela silhueta. Sem base de terreno embaixo. Vista isométrica de cima, em três quartos, a mesma da referência, com todos os desenhos no mesmo ângulo e na mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`predios-litoide.png`** · referência: `ref-raca-litoide` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas com 16 prédios da raça Litóides: construções de rocha marrom esculpida com grandes cristais âmbar; seres de pedra com cristais laranja na cabeça e olhos em brasa. Na ordem: laboratório com antena, mina com perfuratriz, estufa de vidro, fábrica com chaminés; torre de vigia, hospital com símbolo de cruz, escola, mercado coberto; usina de energia, quartel, celeiro, depósito de recursos; observatório, templo, estádio, porto espacial. Cada prédio reconhecível só pela silhueta. Sem base de terreno embaixo. Vista isométrica de cima, em três quartos, a mesma da referência, com todos os desenhos no mesmo ângulo e na mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

### Obras e danos

**`obras.png`** · referência: `ref-raca-humano` e `ref-marcos` · grade 4×3

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 3 linhas. Primeira linha, a mesma casa espacial em construção: fundação, estrutura de metal, metade pronta com andaimes, quase pronta com guindaste. Segunda linha, um projeto monumental em construção: base com luzes, anel de andaimes, núcleo de energia aceso, estrutura quase completa com drones. Terceira linha, prédios danificados: rachado, em chamas apagadas, parcialmente desabado, ruína coberta de plantas. Vista isométrica de cima, em três quartos, a mesma da referência, com todos os desenhos no mesmo ângulo e na mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

## 4. Marcos das eras

O prédio central de hoje tem cerca de 200 pixels e fica borrado no zoom. Um arquivo por era resolve. As eras 1 a 17 já têm desenho: a ideia é refazer em alta, mantendo a forma. As de 18 a 21 são novas.

**`marco-01.png`** · referência: `ref-marcos` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Posto pioneiro: posto pequeno com antena, módulos e parabólica. Mantenha a mesma forma do desenho correspondente na referência, redesenhado com muito mais detalhe. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-02.png`** · referência: `ref-marcos` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Paço da cidade: prédio clássico com cúpula azul e colunas. Mantenha a mesma forma do desenho correspondente na referência, redesenhado com muito mais detalhe. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-03.png`** · referência: `ref-marcos` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Cidadela: fortaleza de pedra e metal com torres e bandeiras vermelhas. Mantenha a mesma forma do desenho correspondente na referência, redesenhado com muito mais detalhe. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-04.png`** · referência: `ref-marcos` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Centro vertical: arranha-céus curvos de vidro azul e lilás ligados por passarelas. Mantenha a mesma forma do desenho correspondente na referência, redesenhado com muito mais detalhe. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-05.png`** · referência: `ref-marcos` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Palácio imperial: palácio branco e dourado com torres e estandartes roxos. Mantenha a mesma forma do desenho correspondente na referência, redesenhado com muito mais detalhe. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-06.png`** · referência: `ref-marcos` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Agulha real: torre em agulha branca e dourada com anel flutuante. Mantenha a mesma forma do desenho correspondente na referência, redesenhado com muito mais detalhe. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-07.png`** · referência: `ref-marcos` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Senado planetário: edifício circular com cúpula azul, dourado e estandartes. Mantenha a mesma forma do desenho correspondente na referência, redesenhado com muito mais detalhe. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-08.png`** · referência: `ref-marcos` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Anel orbital: grande anel habitado com jardins internos, inclinado. Mantenha a mesma forma do desenho correspondente na referência, redesenhado com muito mais detalhe. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-09.png`** · referência: `ref-marcos` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Pirâmide ancestral: pirâmide de pedra clara com canais de energia ciano. Mantenha a mesma forma do desenho correspondente na referência, redesenhado com muito mais detalhe. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-10.png`** · referência: `ref-marcos` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Portal de ascensão: portal circular com vórtice azul e lilás. Mantenha a mesma forma do desenho correspondente na referência, redesenhado com muito mais detalhe. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-11.png`** · referência: `ref-marcos` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Elevador cósmico: torre altíssima sobre anel com raios e cápsula de luz. Mantenha a mesma forma do desenho correspondente na referência, redesenhado com muito mais detalhe. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-12.png`** · referência: `ref-marcos-finais` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, União orbital: anel de energia ciano inclinado sobre base circular. Mantenha a mesma forma do desenho correspondente na referência, redesenhado com muito mais detalhe. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-13.png`** · referência: `ref-marcos-finais` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Confederação Estelar: cidade de cristais roxos com estrela brilhante no centro. Mantenha a mesma forma do desenho correspondente na referência, redesenhado com muito mais detalhe. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-14.png`** · referência: `ref-marcos-finais` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Domínio Interestelar: fortaleza de bronze escuro com lâminas e feixe laranja. Mantenha a mesma forma do desenho correspondente na referência, redesenhado com muito mais detalhe. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-15.png`** · referência: `ref-marcos-finais` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Aliança Galáctica: cidade branca de curvas com cúpulas verdes e jardins. Mantenha a mesma forma do desenho correspondente na referência, redesenhado com muito mais detalhe. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-16.png`** · referência: `ref-marcos-finais` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Civilização Cósmica: berço de metal prateado segurando uma esfera com galáxia roxa. Mantenha a mesma forma do desenho correspondente na referência, redesenhado com muito mais detalhe. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-17.png`** · referência: `ref-marcos-finais` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Convergência Universal: catedral dourada com estrela e anéis atômicos no topo. Mantenha a mesma forma do desenho correspondente na referência, redesenhado com muito mais detalhe. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-18.png`** · referência: `ref-marcos-finais` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Horizonte Cósmico 1: cidade construída em volta de um buraco negro controlado, disco de luz laranja e branca, torres negras e douradas. Desenho novo, mais grandioso que todos os da referência, no mesmo acabamento. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-19.png`** · referência: `ref-marcos-finais` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Horizonte Cósmico 2: árvore colossal de luz e metal, raízes de energia e pequenos mundos nos galhos. Desenho novo, mais grandioso que todos os da referência, no mesmo acabamento. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-20.png`** · referência: `ref-marcos-finais` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Horizonte Cósmico 3: esfera de painéis dourados em volta de uma estrela, parcialmente aberta. Desenho novo, mais grandioso que todos os da referência, no mesmo acabamento. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

**`marco-21.png`** · referência: `ref-marcos-finais` · quadrada

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Um único monumento de colônia espacial, Horizonte Cósmico 4: coroa de cristais transparentes flutuando sobre um lago de estrelas, luz branca e arco-íris suave. Desenho novo, mais grandioso que todos os da referência, no mesmo acabamento. Objeto inteiro, centralizado, ocupando 85% da altura. Sem terreno embaixo. Vista isométrica em três quartos, igual à referência. Fundo transparente.
```

## 5. Efeitos e acontecimentos

São 41 acontecimentos no jogo, e quase todos usam a mesma explosão. As animações são folhas de 16 quadros: o jogo passa um quadro depois do outro.

### Animações

**`fx-explosao.png`** · referência: `ref-efeitos` · grade 4×4, fundo preto

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha de animação em grade de 4 colunas por 4 linhas, 16 quadros em sequência, da esquerda para a direita e de cima para baixo: explosão de energia com estilhaços e fumaça, do clarão até sumir. O efeito fica no mesmo ponto central e na mesma escala em todos os quadros, com mudança gradual entre eles. Fundo preto liso, sem cenário e sem objetos.
```

**`fx-fogo.png`** · referência: `ref-efeitos` · grade 4×4, fundo preto

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha de animação em grade de 4 colunas por 4 linhas, 16 quadros em sequência, da esquerda para a direita e de cima para baixo: chamas altas queimando em ciclo: o último quadro se liga ao primeiro. O efeito fica no mesmo ponto central e na mesma escala em todos os quadros, com mudança gradual entre eles. Fundo preto liso, sem cenário e sem objetos.
```

**`fx-fumaca.png`** · referência: `ref-efeitos` · grade 4×4, fundo preto

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha de animação em grade de 4 colunas por 4 linhas, 16 quadros em sequência, da esquerda para a direita e de cima para baixo: coluna de fumaça cinza subindo e se desfazendo, em ciclo. O efeito fica no mesmo ponto central e na mesma escala em todos os quadros, com mudança gradual entre eles. Fundo preto liso, sem cenário e sem objetos.
```

**`fx-erupcao.png`** · referência: `ref-efeitos` · grade 4×4, fundo preto

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha de animação em grade de 4 colunas por 4 linhas, 16 quadros em sequência, da esquerda para a direita e de cima para baixo: jato de lava subindo de uma cratera, com brasas, até apagar. O efeito fica no mesmo ponto central e na mesma escala em todos os quadros, com mudança gradual entre eles. Fundo preto liso, sem cenário e sem objetos.
```

**`fx-impacto.png`** · referência: `ref-efeitos` · grade 4×4, fundo preto

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha de animação em grade de 4 colunas por 4 linhas, 16 quadros em sequência, da esquerda para a direita e de cima para baixo: meteoro em chamas caindo na diagonal nos quatro primeiros quadros, depois impacto com onda de choque e poeira. O efeito fica no mesmo ponto central e na mesma escala em todos os quadros, com mudança gradual entre eles. Fundo preto liso, sem cenário e sem objetos.
```

**`fx-nevasca.png`** · referência: `ref-efeitos` · grade 4×4, fundo preto

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha de animação em grade de 4 colunas por 4 linhas, 16 quadros em sequência, da esquerda para a direita e de cima para baixo: rajada de neve e vento atravessando o quadro da esquerda para a direita, em ciclo. O efeito fica no mesmo ponto central e na mesma escala em todos os quadros, com mudança gradual entre eles. Fundo preto liso, sem cenário e sem objetos.
```

**`fx-areia.png`** · referência: `ref-efeitos` · grade 4×4, fundo preto

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha de animação em grade de 4 colunas por 4 linhas, 16 quadros em sequência, da esquerda para a direita e de cima para baixo: tempestade de areia dourada atravessando o quadro da esquerda para a direita, em ciclo. O efeito fica no mesmo ponto central e na mesma escala em todos os quadros, com mudança gradual entre eles. Fundo preto liso, sem cenário e sem objetos.
```

**`fx-toxica.png`** · referência: `ref-efeitos` · grade 4×4, fundo preto

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha de animação em grade de 4 colunas por 4 linhas, 16 quadros em sequência, da esquerda para a direita e de cima para baixo: nuvem verde tóxica se expandindo e se dissolvendo. O efeito fica no mesmo ponto central e na mesma escala em todos os quadros, com mudança gradual entre eles. Fundo preto liso, sem cenário e sem objetos.
```

**`fx-praga.png`** · referência: `ref-efeitos` · grade 4×4, fundo preto

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha de animação em grade de 4 colunas por 4 linhas, 16 quadros em sequência, da esquerda para a direita e de cima para baixo: esporos verdes luminosos flutuando e se multiplicando, depois sumindo. O efeito fica no mesmo ponto central e na mesma escala em todos os quadros, com mudança gradual entre eles. Fundo preto liso, sem cenário e sem objetos.
```

**`fx-raio.png`** · referência: `ref-efeitos` · grade 4×4, fundo preto

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha de animação em grade de 4 colunas por 4 linhas, 16 quadros em sequência, da esquerda para a direita e de cima para baixo: descargas elétricas azuis entre dois pontos, com clarão, em ciclo. O efeito fica no mesmo ponto central e na mesma escala em todos os quadros, com mudança gradual entre eles. Fundo preto liso, sem cenário e sem objetos.
```

**`fx-solar.png`** · referência: `ref-efeitos` · grade 4×4, fundo preto

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha de animação em grade de 4 colunas por 4 linhas, 16 quadros em sequência, da esquerda para a direita e de cima para baixo: onda dourada de tempestade solar com partículas, passando da esquerda para a direita. O efeito fica no mesmo ponto central e na mesma escala em todos os quadros, com mudança gradual entre eles. Fundo preto liso, sem cenário e sem objetos.
```

**`fx-fogos.png`** · referência: `ref-efeitos` · grade 4×4, fundo preto

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha de animação em grade de 4 colunas por 4 linhas, 16 quadros em sequência, da esquerda para a direita e de cima para baixo: fogos de artifício coloridos abrindo e caindo, três explosões em alturas diferentes. O efeito fica no mesmo ponto central e na mesma escala em todos os quadros, com mudança gradual entre eles. Fundo preto liso, sem cenário e sem objetos.
```

**`fx-evolucao.png`** · referência: `ref-efeitos` · grade 4×4, fundo preto

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha de animação em grade de 4 colunas por 4 linhas, 16 quadros em sequência, da esquerda para a direita e de cima para baixo: anel de luz ciano e dourado subindo do chão, com partículas, terminando em um clarão estrelado. O efeito fica no mesmo ponto central e na mesma escala em todos os quadros, com mudança gradual entre eles. Fundo preto liso, sem cenário e sem objetos.
```

**`fx-cura.png`** · referência: `ref-efeitos` · grade 4×4, fundo preto

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha de animação em grade de 4 colunas por 4 linhas, 16 quadros em sequência, da esquerda para a direita e de cima para baixo: cruzes suaves e brilhos verdes subindo e sumindo, sem letras. O efeito fica no mesmo ponto central e na mesma escala em todos os quadros, com mudança gradual entre eles. Fundo preto liso, sem cenário e sem objetos.
```

**`fx-construcao.png`** · referência: `ref-efeitos` · grade 4×4, fundo preto

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha de animação em grade de 4 colunas por 4 linhas, 16 quadros em sequência, da esquerda para a direita e de cima para baixo: faíscas de solda e poeira leve ao redor de um ponto, em ciclo. O efeito fica no mesmo ponto central e na mesma escala em todos os quadros, com mudança gradual entre eles. Fundo preto liso, sem cenário e sem objetos.
```

**`fx-escudo.png`** · referência: `ref-efeitos` · grade 4×4, fundo preto

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha de animação em grade de 4 colunas por 4 linhas, 16 quadros em sequência, da esquerda para a direita e de cima para baixo: cúpula de energia azul hexagonal surgindo, recebendo um impacto e sumindo. O efeito fica no mesmo ponto central e na mesma escala em todos os quadros, com mudança gradual entre eles. Fundo preto liso, sem cenário e sem objetos.
```

### Marcas no chão

**`marcas.png`** · referência: `ref-efeitos` e `ref-bioma-vulcao` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas, 16 marcas vistas retas de cima, para colocar sobre o chão: cratera fumegante, cratera antiga, rachadura longa de terremoto, rachadura ramificada, queimada preta, cinzas, terra seca rachada, poça verde tóxica, mancha de praga, neve acumulada, areia acumulada, destroços metálicos, confete de festa, pétalas e flores, veio de cristais expostos, artefato antigo semienterrado. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

## 6. População

Hoje são 4 trabalhadores por raça, sem quadros de caminhada. Todos olham para a direita: o jogo espelha quando andam para a esquerda.

### Trabalhadores andando e trabalhando

**`andar-humano.png`** · referência: `ref-raca-humano` · grade 6×5

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 6 colunas por 5 linhas com personagens da raça Humanos: construções brancas e cinza-claro com detalhes azul-marinho, painéis solares, antenas e janelas âmbar; astronautas de traje branco com visor dourado. Um personagem por linha: mineiro com broca, agricultor com caixa de colheita, mecânico com chave, cientista com tablet, civil de roupa comum da raça. Colunas, sempre o mesmo personagem: parado, passo com a perna esquerda à frente, pernas juntas, passo com a perna direita à frente, trabalhando com o braço baixo, trabalhando com o braço erguido. Corpo inteiro, proporção cabeçuda como na referência, em três quartos, olhando para a direita, pés sempre na mesma altura do quadro. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`andar-alien.png`** · referência: `ref-raca-alien` · grade 6×5

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 6 colunas por 5 linhas com personagens da raça Alienígenas: construções orgânicas roxas e lilás, com espinhos curvos, conchas e janelas laranja; corpo esguio, capacete curvo lilás e visor laranja. Um personagem por linha: mineiro com broca, agricultor com caixa de colheita, mecânico com chave, cientista com tablet, civil de roupa comum da raça. Colunas, sempre o mesmo personagem: parado, passo com a perna esquerda à frente, pernas juntas, passo com a perna direita à frente, trabalhando com o braço baixo, trabalhando com o braço erguido. Corpo inteiro, proporção cabeçuda como na referência, em três quartos, olhando para a direita, pés sempre na mesma altura do quadro. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`andar-robo.png`** · referência: `ref-raca-robo` · grade 6×5

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 6 colunas por 5 linhas com personagens da raça Robôs: construções industriais laranja e cinza-chumbo, blocos quadrados, parafusos e pistões; robôs quadrados laranja com visor luminoso. Um personagem por linha: mineiro com broca, agricultor com caixa de colheita, mecânico com chave, cientista com tablet, civil de roupa comum da raça. Colunas, sempre o mesmo personagem: parado, passo com a perna esquerda à frente, pernas juntas, passo com a perna direita à frente, trabalhando com o braço baixo, trabalhando com o braço erguido. Corpo inteiro, proporção cabeçuda como na referência, em três quartos, olhando para a direita, pés sempre na mesma altura do quadro. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`andar-sintetico.png`** · referência: `ref-raca-sintetico` · grade 6×5

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 6 colunas por 5 linhas com personagens da raça Sintéticos: construções facetadas verde-petróleo escuro com linhas ciano brilhantes; corpo preto e ciano, elegante, cabeça lisa com visor em fenda. Um personagem por linha: mineiro com broca, agricultor com caixa de colheita, mecânico com chave, cientista com tablet, civil de roupa comum da raça. Colunas, sempre o mesmo personagem: parado, passo com a perna esquerda à frente, pernas juntas, passo com a perna direita à frente, trabalhando com o braço baixo, trabalhando com o braço erguido. Corpo inteiro, proporção cabeçuda como na referência, em três quartos, olhando para a direita, pés sempre na mesma altura do quadro. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`andar-litoide.png`** · referência: `ref-raca-litoide` · grade 6×5

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 6 colunas por 5 linhas com personagens da raça Litóides: construções de rocha marrom esculpida com grandes cristais âmbar; seres de pedra com cristais laranja na cabeça e olhos em brasa. Um personagem por linha: mineiro com broca, agricultor com caixa de colheita, mecânico com chave, cientista com tablet, civil de roupa comum da raça. Colunas, sempre o mesmo personagem: parado, passo com a perna esquerda à frente, pernas juntas, passo com a perna direita à frente, trabalhando com o braço baixo, trabalhando com o braço erguido. Corpo inteiro, proporção cabeçuda como na referência, em três quartos, olhando para a direita, pés sempre na mesma altura do quadro. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

### Moradores

**`civis-humano.png`** · referência: `ref-raca-humano` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas com 16 moradores da raça Humanos: construções brancas e cinza-claro com detalhes azul-marinho, painéis solares, antenas e janelas âmbar; astronautas de traje branco com visor dourado. Na ordem: adulto, adulta, idoso, criança; soldado com arma de energia abaixada, guarda com escudo, médico, professor; comerciante com mochila, cozinheiro, músico, piloto; pessoa comemorando com os braços para cima, pessoa protestando com placa em branco, pessoa cansada com cobertor, líder com capa. Todos vestidos, corpo inteiro, proporção cabeçuda como na referência, em três quartos, olhando para a direita, mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`civis-alien.png`** · referência: `ref-raca-alien` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas com 16 moradores da raça Alienígenas: construções orgânicas roxas e lilás, com espinhos curvos, conchas e janelas laranja; corpo esguio, capacete curvo lilás e visor laranja. Na ordem: adulto, adulta, idoso, criança; soldado com arma de energia abaixada, guarda com escudo, médico, professor; comerciante com mochila, cozinheiro, músico, piloto; pessoa comemorando com os braços para cima, pessoa protestando com placa em branco, pessoa cansada com cobertor, líder com capa. Todos vestidos, corpo inteiro, proporção cabeçuda como na referência, em três quartos, olhando para a direita, mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`civis-robo.png`** · referência: `ref-raca-robo` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas com 16 moradores da raça Robôs: construções industriais laranja e cinza-chumbo, blocos quadrados, parafusos e pistões; robôs quadrados laranja com visor luminoso. Na ordem: adulto, adulta, idoso, criança; soldado com arma de energia abaixada, guarda com escudo, médico, professor; comerciante com mochila, cozinheiro, músico, piloto; pessoa comemorando com os braços para cima, pessoa protestando com placa em branco, pessoa cansada com cobertor, líder com capa. Todos vestidos, corpo inteiro, proporção cabeçuda como na referência, em três quartos, olhando para a direita, mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`civis-sintetico.png`** · referência: `ref-raca-sintetico` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas com 16 moradores da raça Sintéticos: construções facetadas verde-petróleo escuro com linhas ciano brilhantes; corpo preto e ciano, elegante, cabeça lisa com visor em fenda. Na ordem: adulto, adulta, idoso, criança; soldado com arma de energia abaixada, guarda com escudo, médico, professor; comerciante com mochila, cozinheiro, músico, piloto; pessoa comemorando com os braços para cima, pessoa protestando com placa em branco, pessoa cansada com cobertor, líder com capa. Todos vestidos, corpo inteiro, proporção cabeçuda como na referência, em três quartos, olhando para a direita, mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`civis-litoide.png`** · referência: `ref-raca-litoide` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas com 16 moradores da raça Litóides: construções de rocha marrom esculpida com grandes cristais âmbar; seres de pedra com cristais laranja na cabeça e olhos em brasa. Na ordem: adulto, adulta, idoso, criança; soldado com arma de energia abaixada, guarda com escudo, médico, professor; comerciante com mochila, cozinheiro, músico, piloto; pessoa comemorando com os braços para cima, pessoa protestando com placa em branco, pessoa cansada com cobertor, líder com capa. Todos vestidos, corpo inteiro, proporção cabeçuda como na referência, em três quartos, olhando para a direita, mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

### Heróis

**`herois.png`** · referência: `ref-raca-humano` e `ref-icones` · grade 3×2

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 3 colunas por 2 linhas, seis retratos de herói espacial, do peito para cima, cada um com cor dominante própria: inventora com óculos e ferramentas, laranja; general com armadura e medalhas, vermelho; rei com coroa e manto, dourado; profeta com capuz e esfera de luz, roxo; cientista com jaleco e hologramas, ciano; exploradora com capacete e mapa estelar, verde. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

## 7. Naves e veículos

### Frotas

**`frota-humano.png`** · referência: `ref-naves` e `ref-raca-humano` · grade 2×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 2 colunas por 4 linhas com oito naves da raça Humanos, no estilo destas construções: construções brancas e cinza-claro com detalhes azul-marinho, painéis solares, antenas e janelas âmbar; astronautas de traje branco com visor dourado. Na ordem: cargueiro com contêineres, transporte de colonos com janelas; caça de combate, cruzador de guerra; nave científica com antenas, nave médica; nave de mineração com garras, nave-capitânia grande. Vistas de cima, na horizontal, com a frente para a direita e os motores à esquerda. Motores acesos sem rastro longo. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`frota-alien.png`** · referência: `ref-naves` e `ref-raca-alien` · grade 2×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 2 colunas por 4 linhas com oito naves da raça Alienígenas, no estilo destas construções: construções orgânicas roxas e lilás, com espinhos curvos, conchas e janelas laranja; corpo esguio, capacete curvo lilás e visor laranja. Na ordem: cargueiro com contêineres, transporte de colonos com janelas; caça de combate, cruzador de guerra; nave científica com antenas, nave médica; nave de mineração com garras, nave-capitânia grande. Vistas de cima, na horizontal, com a frente para a direita e os motores à esquerda. Motores acesos sem rastro longo. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`frota-robo.png`** · referência: `ref-naves` e `ref-raca-robo` · grade 2×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 2 colunas por 4 linhas com oito naves da raça Robôs, no estilo destas construções: construções industriais laranja e cinza-chumbo, blocos quadrados, parafusos e pistões; robôs quadrados laranja com visor luminoso. Na ordem: cargueiro com contêineres, transporte de colonos com janelas; caça de combate, cruzador de guerra; nave científica com antenas, nave médica; nave de mineração com garras, nave-capitânia grande. Vistas de cima, na horizontal, com a frente para a direita e os motores à esquerda. Motores acesos sem rastro longo. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`frota-sintetico.png`** · referência: `ref-naves` e `ref-raca-sintetico` · grade 2×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 2 colunas por 4 linhas com oito naves da raça Sintéticos, no estilo destas construções: construções facetadas verde-petróleo escuro com linhas ciano brilhantes; corpo preto e ciano, elegante, cabeça lisa com visor em fenda. Na ordem: cargueiro com contêineres, transporte de colonos com janelas; caça de combate, cruzador de guerra; nave científica com antenas, nave médica; nave de mineração com garras, nave-capitânia grande. Vistas de cima, na horizontal, com a frente para a direita e os motores à esquerda. Motores acesos sem rastro longo. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`frota-litoide.png`** · referência: `ref-naves` e `ref-raca-litoide` · grade 2×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 2 colunas por 4 linhas com oito naves da raça Litóides, no estilo destas construções: construções de rocha marrom esculpida com grandes cristais âmbar; seres de pedra com cristais laranja na cabeça e olhos em brasa. Na ordem: cargueiro com contêineres, transporte de colonos com janelas; caça de combate, cruzador de guerra; nave científica com antenas, nave médica; nave de mineração com garras, nave-capitânia grande. Vistas de cima, na horizontal, com a frente para a direita e os motores à esquerda. Motores acesos sem rastro longo. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`frota-pirata.png`** · referência: `ref-naves` · grade 2×3

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 2 colunas por 3 linhas com seis naves piratas espaciais remendadas, preto, vermelho e ferrugem: caça, saqueador com garras, cargueiro roubado, bombardeiro, corveta, nave-capitânia com caveira pintada. Vistas de cima, na horizontal, frente para a direita. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

### Veículos de superfície

**`veiculos-humano.png`** · referência: `ref-raca-humano` · grade 4×2

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 2 linhas com oito veículos de superfície da raça Humanos, no estilo: construções brancas e cinza-claro com detalhes azul-marinho, painéis solares, antenas e janelas âmbar; astronautas de traje branco com visor dourado. Na ordem: caminhão de carga, trator agrícola, caminhão de minério, ônibus de moradores; ambulância, viatura blindada, guindaste móvel, drone voador de entregas. Em três quartos, todos olhando para a direita, mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`veiculos-alien.png`** · referência: `ref-raca-alien` · grade 4×2

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 2 linhas com oito veículos de superfície da raça Alienígenas, no estilo: construções orgânicas roxas e lilás, com espinhos curvos, conchas e janelas laranja; corpo esguio, capacete curvo lilás e visor laranja. Na ordem: caminhão de carga, trator agrícola, caminhão de minério, ônibus de moradores; ambulância, viatura blindada, guindaste móvel, drone voador de entregas. Em três quartos, todos olhando para a direita, mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`veiculos-robo.png`** · referência: `ref-raca-robo` · grade 4×2

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 2 linhas com oito veículos de superfície da raça Robôs, no estilo: construções industriais laranja e cinza-chumbo, blocos quadrados, parafusos e pistões; robôs quadrados laranja com visor luminoso. Na ordem: caminhão de carga, trator agrícola, caminhão de minério, ônibus de moradores; ambulância, viatura blindada, guindaste móvel, drone voador de entregas. Em três quartos, todos olhando para a direita, mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`veiculos-sintetico.png`** · referência: `ref-raca-sintetico` · grade 4×2

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 2 linhas com oito veículos de superfície da raça Sintéticos, no estilo: construções facetadas verde-petróleo escuro com linhas ciano brilhantes; corpo preto e ciano, elegante, cabeça lisa com visor em fenda. Na ordem: caminhão de carga, trator agrícola, caminhão de minério, ônibus de moradores; ambulância, viatura blindada, guindaste móvel, drone voador de entregas. Em três quartos, todos olhando para a direita, mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`veiculos-litoide.png`** · referência: `ref-raca-litoide` · grade 4×2

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 2 linhas com oito veículos de superfície da raça Litóides, no estilo: construções de rocha marrom esculpida com grandes cristais âmbar; seres de pedra com cristais laranja na cabeça e olhos em brasa. Na ordem: caminhão de carga, trator agrícola, caminhão de minério, ônibus de moradores; ambulância, viatura blindada, guindaste móvel, drone voador de entregas. Em três quartos, todos olhando para a direita, mesma escala. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

### Objetos no espaço

**`espaco.png`** · referência: `ref-naves` e `ref-planetas` · grade 4×3

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 3 linhas com 12 objetos espaciais: satélite, estação orbital circular, estaleiro com nave em construção, sonda, asteroide de rocha, asteroide de cristal, cometa azul, cometa verde, destroços de nave, portal de salto, farol espacial, contêiner à deriva. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

## 8. Planetas, luas e céus

O jogo gira a imagem em volta do planeta. Por isso o melhor formato é o mapa aberto, com o dobro da largura em relação à altura, como `ref-mapa-terra`.

### Mapas dos planetas

**`mapa-floresta-1.png`** · referência: `ref-mapa-terra` e `ref-planetas` · horizontal 2:1

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Mapa completo da superfície de um planeta de bioma Floresta: continentes de floresta densa com rios largos e oceano azul. Projeção equirretangular, largura igual ao dobro da altura, bordas esquerda e direita se encaixando sem emenda. Visto do espaço, relevo detalhado. Sem nuvens, sem luzes de cidade, sem sombra de noite, sem borda de planeta e sem espaço em volta. Preenche a imagem inteira.
```

**`mapa-floresta-2.png`** · referência: `ref-mapa-terra` e `ref-planetas` · horizontal 2:1

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Mapa completo da superfície de um planeta de bioma Floresta: arquipélago de ilhas verdes em mar turquesa. Projeção equirretangular, largura igual ao dobro da altura, bordas esquerda e direita se encaixando sem emenda. Visto do espaço, relevo detalhado. Sem nuvens, sem luzes de cidade, sem sombra de noite, sem borda de planeta e sem espaço em volta. Preenche a imagem inteira.
```

**`mapa-pantano-1.png`** · referência: `ref-mapa-terra` e `ref-planetas` · horizontal 2:1

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Mapa completo da superfície de um planeta de bioma Pântano: pântanos verde-escuros com lagos rasos e névoa. Projeção equirretangular, largura igual ao dobro da altura, bordas esquerda e direita se encaixando sem emenda. Visto do espaço, relevo detalhado. Sem nuvens, sem luzes de cidade, sem sombra de noite, sem borda de planeta e sem espaço em volta. Preenche a imagem inteira.
```

**`mapa-pantano-2.png`** · referência: `ref-mapa-terra` e `ref-planetas` · horizontal 2:1

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Mapa completo da superfície de um planeta de bioma Pântano: deltas de rios lamacentos com mata roxa e verde. Projeção equirretangular, largura igual ao dobro da altura, bordas esquerda e direita se encaixando sem emenda. Visto do espaço, relevo detalhado. Sem nuvens, sem luzes de cidade, sem sombra de noite, sem borda de planeta e sem espaço em volta. Preenche a imagem inteira.
```

**`mapa-deserto-1.png`** · referência: `ref-mapa-terra` e `ref-planetas` · horizontal 2:1

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Mapa completo da superfície de um planeta de bioma Deserto: dunas douradas, cânions e poucos oásis. Projeção equirretangular, largura igual ao dobro da altura, bordas esquerda e direita se encaixando sem emenda. Visto do espaço, relevo detalhado. Sem nuvens, sem luzes de cidade, sem sombra de noite, sem borda de planeta e sem espaço em volta. Preenche a imagem inteira.
```

**`mapa-deserto-2.png`** · referência: `ref-mapa-terra` e `ref-planetas` · horizontal 2:1

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Mapa completo da superfície de um planeta de bioma Deserto: planaltos vermelhos com crateras e leitos secos. Projeção equirretangular, largura igual ao dobro da altura, bordas esquerda e direita se encaixando sem emenda. Visto do espaço, relevo detalhado. Sem nuvens, sem luzes de cidade, sem sombra de noite, sem borda de planeta e sem espaço em volta. Preenche a imagem inteira.
```

**`mapa-gelo-1.png`** · referência: `ref-mapa-terra` e `ref-planetas` · horizontal 2:1

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Mapa completo da superfície de um planeta de bioma Gelo: calotas brancas, geleiras azuis e mar congelado. Projeção equirretangular, largura igual ao dobro da altura, bordas esquerda e direita se encaixando sem emenda. Visto do espaço, relevo detalhado. Sem nuvens, sem luzes de cidade, sem sombra de noite, sem borda de planeta e sem espaço em volta. Preenche a imagem inteira.
```

**`mapa-gelo-2.png`** · referência: `ref-mapa-terra` e `ref-planetas` · horizontal 2:1

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Mapa completo da superfície de um planeta de bioma Gelo: oceano escuro com placas de gelo e montanhas nevadas. Projeção equirretangular, largura igual ao dobro da altura, bordas esquerda e direita se encaixando sem emenda. Visto do espaço, relevo detalhado. Sem nuvens, sem luzes de cidade, sem sombra de noite, sem borda de planeta e sem espaço em volta. Preenche a imagem inteira.
```

**`mapa-vulcao-1.png`** · referência: `ref-mapa-terra` e `ref-planetas` · horizontal 2:1

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Mapa completo da superfície de um planeta de bioma Vulcão: rocha negra com rios de lava e vulcões. Projeção equirretangular, largura igual ao dobro da altura, bordas esquerda e direita se encaixando sem emenda. Visto do espaço, relevo detalhado. Sem nuvens, sem luzes de cidade, sem sombra de noite, sem borda de planeta e sem espaço em volta. Preenche a imagem inteira.
```

**`mapa-vulcao-2.png`** · referência: `ref-mapa-terra` e `ref-planetas` · horizontal 2:1

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Mapa completo da superfície de um planeta de bioma Vulcão: crosta vermelha e cinza com lagos de lava e cinzas. Projeção equirretangular, largura igual ao dobro da altura, bordas esquerda e direita se encaixando sem emenda. Visto do espaço, relevo detalhado. Sem nuvens, sem luzes de cidade, sem sombra de noite, sem borda de planeta e sem espaço em volta. Preenche a imagem inteira.
```

**`mapa-montanha-1.png`** · referência: `ref-mapa-terra` e `ref-planetas` · horizontal 2:1

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Mapa completo da superfície de um planeta de bioma Montanha: cordilheiras cinza com neve nos picos e vales verdes. Projeção equirretangular, largura igual ao dobro da altura, bordas esquerda e direita se encaixando sem emenda. Visto do espaço, relevo detalhado. Sem nuvens, sem luzes de cidade, sem sombra de noite, sem borda de planeta e sem espaço em volta. Preenche a imagem inteira.
```

**`mapa-montanha-2.png`** · referência: `ref-mapa-terra` e `ref-planetas` · horizontal 2:1

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Mapa completo da superfície de um planeta de bioma Montanha: rocha azulada com crateras e veios de cristal. Projeção equirretangular, largura igual ao dobro da altura, bordas esquerda e direita se encaixando sem emenda. Visto do espaço, relevo detalhado. Sem nuvens, sem luzes de cidade, sem sombra de noite, sem borda de planeta e sem espaço em volta. Preenche a imagem inteira.
```

### Camadas

**`nuvens.png`** · referência: `ref-mapa-terra` · horizontal 2:1, fundo preto

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Mapa só de nuvens de um planeta, brancas sobre fundo preto liso: faixas, espirais de ciclones e áreas abertas. Projeção equirretangular, largura igual ao dobro da altura, bordas esquerda e direita se encaixando sem emenda.
```

**`luzes-noturnas.png`** · referência: `ref-mapa-terra` · horizontal 2:1, fundo preto

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Mapa só das luzes noturnas de cidades de um planeta muito habitado: pontos e teias douradas e ciano sobre fundo preto liso, concentrados em manchas, com áreas vazias. Projeção equirretangular, largura igual ao dobro da altura, bordas esquerda e direita se encaixando sem emenda.
```

**`aneis.png`** · referência: `ref-planetas` · grade 2×2

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Quatro anéis planetários completos, um em cada quarto da imagem, em grade 2 por 2, vistos em leve inclinação: gelo azul claro, poeira dourada, rocha cinza, energia ciano artificial. O centro de cada anel é vazio. Fundo transparente.
```

**`luas.png`** · referência: `ref-planetas` · grade 3×3

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 3 colunas por 3 linhas com nove luas redondas: cinza com crateras, gelo azul, enxofre amarelo, vulcânica, enferrujada, coberta de cidade, cristal roxo, quebrada com pedaços soltos, oca com estação dentro. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

### Céus

**`ceu-1.png`** · referência: `ref-ceu` · vertical 2:3

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Fundo vertical de espaço profundo para jogo: nebulosa azul e roxa com um corredor escuro no centro. Centro mais escuro e calmo, para os planetas e textos se destacarem; detalhes mais fortes nos cantos. Sem planetas, sem naves e sem sol. Preenche a imagem inteira.
```

**`ceu-2.png`** · referência: `ref-ceu` · vertical 2:3

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Fundo vertical de espaço profundo para jogo: nebulosa dourada e vermelha com poeira estelar. Centro mais escuro e calmo, para os planetas e textos se destacarem; detalhes mais fortes nos cantos. Sem planetas, sem naves e sem sol. Preenche a imagem inteira.
```

**`ceu-3.png`** · referência: `ref-ceu` · vertical 2:3

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Fundo vertical de espaço profundo para jogo: braço de galáxia ciano e branco, com aglomerado de estrelas. Centro mais escuro e calmo, para os planetas e textos se destacarem; detalhes mais fortes nos cantos. Sem planetas, sem naves e sem sol. Preenche a imagem inteira.
```

**`ceu-4.png`** · referência: `ref-ceu` · vertical 2:3

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Fundo vertical de espaço profundo para jogo: região sombria verde e turquesa, com poucas estrelas brilhantes. Centro mais escuro e calmo, para os planetas e textos se destacarem; detalhes mais fortes nos cantos. Sem planetas, sem naves e sem sol. Preenche a imagem inteira.
```

## 9. Ícones

**`recursos.png`** · referência: `ref-icones` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas com 16 ícones de recurso, no mesmo acabamento da referência. Na ordem: barra de ferro, blocos de pedra, cristais roxos, toras de madeira; cogumelos, planta medicinal, fungos luminosos, gota de água; monte de areia, barril de petróleo, cilindro de gás, cristal azul; pedra de enxofre amarelo, obsidiana preta, cesto de comida, caixa de materiais. Objeto único por quadro. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`icones-obras.png`** · referência: `ref-icones` · grade 4×4

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 4 colunas por 4 linhas com 16 ícones: casa espacial, bairro com três casas, estufa, fábrica; laboratório, instituto com cúpula, rota entre dois planetas, projeto monumental com guindaste; sementes, ferramentas, machado, carrinho; forno, poção, máquina, livros. Objeto único por quadro, reconhecível em 30 pixels. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`icones-acontecimentos.png`** · referência: `ref-icones` · grade 6×6

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Folha em grade de 6 colunas por 6 linhas com 36 ícones. Na ordem: vírus, vulcão, prédio rachado por terremoto, árvore em chamas, sol com terra rachada, reator congelado; nuvem tóxica, meteoro em chamas, gafanhoto sobre trigo, torre sem luz, fábrica explodindo, frasco quebrado; punho com placa em branco, moedas escorrendo da mão, bandeira pirata, chip infectado, cérebro com asas, prato vazio; máscara de festa, trigo farto, lâmpada acesa, broto em solo fértil, picareta com minério, caverna de cristais; artefato antigo, berço com móbile, nave de imigrantes, seringa, painel solar com folha, pomba; aperto de mãos, monumento, troféu, caminhão com caixas, martelo reconstruindo, estrelas alinhadas. Fundo transparente. Cada desenho centralizado no seu quadro, com folga em volta, sem encostar no vizinho, sem linhas de grade e sem sombra fora do objeto.
```

**`capa.png`** · referência: `ref-planetas`, `ref-marcos` e `ref-naves` · horizontal 16:9

```text
Arte de jogo de estratégia espacial, igual às imagens de referência anexadas. Pintura digital 3D detalhada, materiais de metal, vidro e rocha bem definidos, luz principal vindo de cima à esquerda, pequenas luzes ciano e âmbar, contorno limpo, legível em tamanho pequeno no celular. Mesmas cores e mesmo acabamento da referência. Sem texto, sem letras, sem números, sem logotipo e sem marca d'água.

Capa horizontal do jogo: um planeta habitado visto da órbita, dividido entre floresta, gelo e vulcão, com cidades iluminadas e um grande anel orbital. Em primeiro plano, na parte de baixo, silhuetas das cinco raças lado a lado: astronauta humano, alienígena esguio, robô laranja, sintético ciano e ser de pedra. Naves cruzando o céu e nebulosa azul e roxa ao fundo. Área mais limpa no alto, onde o jogo coloca o título. Preenche a imagem inteira.
```

## 10. Como mandar

1. Envie as imagens ou um ZIP nesta conversa, um lote por vez.
2. Se tiver dúvida no estilo, faça primeiro **um** teste: `casas-humano.png` ou `chao-floresta.png`. Eu coloco no jogo e você vê antes de gerar o resto.
3. Eu recorto, reduzo, converto e publico em atualizações incrementais, sem mexer no seu progresso.

O que eu faço por código, sem precisar de arte: sombras, dia e noite, ruas diferentes em cada planeta, chuva e poeira leves, fumaça das chaminés, luzes piscando e balanço das naves.
