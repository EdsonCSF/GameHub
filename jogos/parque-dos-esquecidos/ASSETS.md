# O Parque dos Esquecidos: artes, animações e sons para criar

Pedido da versão 0.2.0, de dezembro de 2026. Os prompts já estão completos: copie um de cada vez, anexe a referência indicada, gere e me mande o arquivo. Eu recorto, ajusto e coloco no jogo.

## Por onde começar

| Lote | O que fazer | O que muda no jogo |
|---|---|---|
| 1 | Folhas de giro da Kika, Nox, Luna, Íris e Névoa (parte 2) | Personagens bem mais parecidos com as pranchas |
| 2 | Texturas e céus das cinco estações (parte 4) | É a maior melhora do cenário com menos arquivos |
| 3 | Músicas e sons principais (partes 7 e 8) | Troca o som sintetizado por som gravado |
| 4 | Folhas de giro dos 8 vilões e dos outros 5 heróis | Elenco inteiro no mesmo nível |
| 5 | Objetos, cartazes e efeitos (partes 4 e 5) | Cenário mais cheio e especiais mais bonitos |
| 6 | Modelos .glb e animações (parte 3) | Corpo e movimento de verdade, no lugar das formas simples de hoje |
| 7 | Versões Depois da Meia-Noite, capas e vozes | Preparação para as próximas novidades |

Um lote incompleto já serve. Mande o que ficar pronto.

## Regras para todos os arquivos

- Use o nome indicado. Se a ferramenta trocar o nome, me diga qual arquivo é qual.
- **Folhas em grade:** quadros do mesmo tamanho, sem linhas, números ou textos, com folga em volta de cada desenho.
- **Fundo transparente:** PNG. Se a ferramenta não fizer transparência, peça fundo verde liso `#00FF00`. Para personagens e objetos verdes, peça magenta liso `#FF00FF`.
- **Efeitos de luz:** fundo preto liso. No jogo, o preto some e o brilho fica.
- **Imagem:** o maior tamanho que a ferramenta oferecer. Não aumente depois.
- **Som:** WAV ou MP3, sem voz falando e sem música por baixo dos efeitos.
- Não use sons, músicas ou modelos tirados de outros jogos.

## 1. Texto de estilo

Os prompts de imagem abaixo já trazem este texto. Use-o também quando criar um prompt novo. Sempre anexe a prancha indicada como referência.

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.
```

## 2. Personagens: folhas de giro

**Dá para melhorar bastante os personagens.** Hoje eles são montados com formas 3D simples, feitas por código a partir de uma única vista de cada prancha. Faltam as costas, os lados e os detalhes das roupas. A folha de giro resolve isso e também serve para gerar os modelos da parte 3.

Arquivo: `giro-<nome>.png`, na horizontal. Um personagem por imagem.

### Heróis


**`giro-kika.png`** · referência: `kika.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Kika, menina com cabeça de fita cassete rosa de cantos arredondados, olhos bravos e divertidos na etiqueta, dois rabos de cavalo enormes feitos de fita magnética roxa, camiseta curta creme com estrela rabiscada, calça cargo verde-azulada com estrela clara no joelho, cinto roxo com corrente dourada, luvas sem dedos, tênis roxos e creme. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão neutra. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão, sem efeitos de poder. Fundo cinza claro liso.
```

**`giro-nox.png`** · referência: `nox.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Nox, gato preto alto e magro, óculos de aviador dourados com lentes verdes na testa, lenço vermelho no pescoço, macacão listrado verde e creme com barra de lã, bolsos com chave inglesa e chave de fenda, engrenagem dourada no peito, ponta do rabo com lâmpada verde acesa. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão neutra. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão, sem efeitos de poder. Fundo cinza claro liso.
```

**`giro-luna.png`** · referência: `luna.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Luna, menina mariposa, cabelo lilás curto e ondulado, duas antenas de pluma roxas, asas de mariposa roxas com luas amarelas, jaqueta amarela com gola de pelo, short roxo, meias listradas, botas roxas, bolsa vermelha com lua, lanterna de metal na mão. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão neutra. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão, sem efeitos de poder. Fundo cinza claro liso.
```

**`giro-iris.png`** · referência: `iris.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Íris, coruja marrom-avermelhada, olhos âmbar enormes, monóculo dourado com corrente, boina escura com pluma vinho, capa verde-petróleo com arabescos dourados, bolsa e botas de couro, lampião dourado com um fantasminha verde. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão neutra. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão, sem efeitos de poder. Fundo cinza claro liso.
```

**`giro-nevoa.png`** · referência: `nevoa.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Névoa, menina fantasma azul-água translúcida, cabelo longo ondulado que vira fumaça, vestido vitoriano de renda, sombrinha de renda, broche, sem pés: o vestido termina em fumaça. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão neutra. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão, sem efeitos de poder. Fundo cinza claro liso.
```

**`giro-eco.png`** · referência: `eco.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Eco, morcego roxo com orelhas gigantes rosadas, asas roxas, jaqueta laranja com gola de pelo, fones dourados no pescoço, mesa de som pendurada na cintura, calça cargo roxa, tênis laranja com estrela, caixinha de som na mão. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão neutra. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão, sem efeitos de poder. Fundo cinza claro liso.
```

**`giro-mel.png`** · referência: `mel.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Mel, capivara caramelo gordinha e sorridente, óculos de aviador na testa, cachecol verde-azulado, colete salva-vidas vermelho com estojo de primeiros socorros, apito dourado, corda com boia vermelha e branca. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão neutra. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão, sem efeitos de poder. Fundo cinza claro liso.
```

**`giro-zaza.png`** · referência: `zaza.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Zazá, bailarina de papel dobrado, cabelo vermelho de origami com estrela dourada, casaca azul de circo com ombreiras douradas, saia de papel vermelho e creme, botas vermelhas de cadarço, fita sanfonada amarela nas mãos. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão neutra. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão, sem efeitos de poder. Fundo cinza claro liso.
```

**`giro-teo.png`** · referência: `teo.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Téo, guaxinim cinza com máscara preta, rabo listrado, jaqueta verde de explorador, calça cargo, botas marrons, bolsa de couro com estrela, bracelete dourado, luvas escuras. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão neutra. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão, sem efeitos de poder. Fundo cinza claro liso.
```

**`giro-pingo.png`** · referência: `pingo.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Pingo, axolote azul-claro com brânquias rosa, capacete de bombeiro dourado, tanque de água transparente nas costas, mangueira de latão, cinto de couro, galochas azuis, cauda rosa. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão neutra. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão, sem efeitos de poder. Fundo cinza claro liso.
```


Se o personagem segura um objeto, como a lanterna da Luna, o lampião da Íris, a sombrinha da Névoa, a boia da Mel ou a mangueira do Pingo, gere o objeto separado em `objetos-herois.png`:

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha 3x3 com nove objetos isolados, um por quadro, vistos em três quartos, na mesma escala visual: lanterna de metal, lampião dourado com fantasminha verde, sombrinha de renda azul-água, caixinha de som antiga, boia vermelha e branca com corda, fita sanfonada de papel amarelo, chave dourada, mangueira de latão com tanque de água, lâmpada verde com base de latão. Fundo transparente.
```

### Vilões


**`giro-ziper.png`** · referência: `ziper.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Zíper, crocodilo verde-petróleo de couro costurado, boca enorme com dentes de zíper dourado e puxador pendurado, boné vermelho, olhos amarelos, braços muito longos, patins laranja. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão ameaçadora e divertida, boca aberta mostrando os dentes, proporções maiores que as de um herói. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão, sem efeitos de poder. Fundo cinza claro liso.
```

**`giro-bambo.png`** · referência: `bambo.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Bambo, macaco de meia listrada vinho e creme, fez vermelho com estrela e franja, olhos arregalados, sorriso enorme, pernas e rabo de mola. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão ameaçadora e divertida, boca aberta mostrando os dentes, proporções maiores que as de um herói. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão, sem efeitos de poder. Fundo cinza claro liso.
```

**`giro-tufo.png`** · referência: `tufo.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Tufo, leão de pelúcia gasto, juba amarelo-ouro desgrenhada, botões de madeira nas patas, coberto por uma manta vinho com franja e costuras. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão ameaçadora e divertida, boca aberta mostrando os dentes, proporções maiores que as de um herói. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão, sem efeitos de poder. Fundo cinza claro liso.
```

**`giro-volt.png`** · referência: `volt.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Volt, ouriço elétrico marrom e dourado, espinhos soltando faíscas, fones pretos com raio amarelo, coleira e pulseiras de tachas, garras. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão ameaçadora e divertida, boca aberta mostrando os dentes, proporções maiores que as de um herói. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão, sem efeitos de poder. Fundo cinza claro liso.
```

**`giro-pix.png`** · referência: `pix.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Pix, corpo magro de moletom roxo com pixels, cabeça de fliperama laranja com rosto rosa na tela, mãos ossudas enormes, tênis grandes, falhas de imagem em volta. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão ameaçadora e divertida, boca aberta mostrando os dentes, proporções maiores que as de um herói. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão, sem efeitos de poder. Fundo cinza claro liso.
```

**`giro-bolha.png`** · referência: `bolha.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Bolha, menina com cabeça de máquina de chicletes de vidro cheia de bolas rosa, tampa vermelha, vestido rosa com botão de girar, luvas e botas rosa com estrela. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão ameaçadora e divertida, boca aberta mostrando os dentes, proporções maiores que as de um herói. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão, sem efeitos de poder. Fundo cinza claro liso.
```

**`giro-brasa.png`** · referência: `brasa.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Brasa, salamandra preta com manchas laranja acesas, chapéu de mineiro com lanterna, macacão de couro com fornalha acesa na barriga, crina e cauda de fogo. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão ameaçadora e divertida, boca aberta mostrando os dentes, proporções maiores que as de um herói. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão, sem efeitos de poder. Fundo cinza claro liso.
```

**`giro-pita.png`** · referência: `pita.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Pita, dragoazinha de pitaia, cabeça rosa com folhas verdes pontudas, focinho branco com pintinhas pretas, mochila com cordas de escalada, luvas grossas de garra. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão ameaçadora e divertida, boca aberta mostrando os dentes, proporções maiores que as de um herói. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão, sem efeitos de poder. Fundo cinza claro liso.
```


Para o Tufo, faça também `giro-tufo-escondido.png`: o mesmo leão encolhido embaixo da manta, só com os olhos e as patas de fora.

### Rostos e expressões

Arquivo: `rostos-<nome>.png`, um para cada um dos 18 personagens. Com eles, o rosto vai mudar quando o personagem levar susto, se machucar ou vencer. Anexe a folha de giro do personagem.

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha 3x3 com nove expressões do personagem da imagem anexada. Só a cabeça, de frente, sempre no mesmo tamanho e na mesma posição do quadro. Ordem: neutro, piscando, sorrindo, assustado, com medo, com dor, bravo, concentrado, comemorando. Luz uniforme. Fundo transparente.
```

### Versões Depois da Meia-Noite

Arquivo: `giro-<nome>-noite.png`. 
**`giro-kika-noite.png`** · referência: `kika-noite.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Kika em versão sombria: menina com cabeça de fita cassete rosa de cantos arredondados, olhos bravos e divertidos na etiqueta, dois rabos de cavalo enormes feitos de fita magnética roxa, camiseta curta creme com estrela rabiscada, calça cargo verde-azulada com estrela clara no joelho, cinto roxo com corrente dourada, luvas sem dedos, tênis roxos e creme. Mudanças da versão sombria: os rabos de fita se soltam e crescem, tela rosa neon no rosto, sorriso exagerado, brilho magenta. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão sombria. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

**`giro-nox-noite.png`** · referência: `nox-noite.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Nox em versão sombria: gato preto alto e magro, óculos de aviador dourados com lentes verdes na testa, lenço vermelho no pescoço, macacão listrado verde e creme com barra de lã, bolsos com chave inglesa e chave de fenda, engrenagem dourada no peito, ponta do rabo com lâmpada verde acesa. Mudanças da versão sombria: olhos verdes acesos, pelo eriçado, raios verdes saindo da lâmpada do rabo. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão sombria. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

**`giro-luna-noite.png`** · referência: `luna-noite.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Luna em versão sombria: menina mariposa, cabelo lilás curto e ondulado, duas antenas de pluma roxas, asas de mariposa roxas com luas amarelas, jaqueta amarela com gola de pelo, short roxo, meias listradas, botas roxas, bolsa vermelha com lua, lanterna de metal na mão. Mudanças da versão sombria: asas abertas com desenhos de olhos laranja acesos, olhos semicerrados com brilho amarelo, lampião. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão sombria. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

**`giro-iris-noite.png`** · referência: `iris-noite.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Íris em versão sombria: coruja marrom-avermelhada, olhos âmbar enormes, monóculo dourado com corrente, boina escura com pluma vinho, capa verde-petróleo com arabescos dourados, bolsa e botas de couro, lampião dourado com um fantasminha verde. Mudanças da versão sombria: penas arrepiadas, olhar severo, capa rasgada, fantasmas verdes saindo do lampião. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão sombria. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

**`giro-nevoa-noite.png`** · referência: `nevoa-noite.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Névoa em versão sombria: menina fantasma azul-água translúcida, cabelo longo ondulado que vira fumaça, vestido vitoriano de renda, sombrinha de renda, broche, sem pés: o vestido termina em fumaça. Mudanças da versão sombria: cabelo e vestido viram névoa densa, olhos brancos brilhando, sorriso frio. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão sombria. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

**`giro-eco-noite.png`** · referência: `eco-noite.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Eco em versão sombria: morcego roxo com orelhas gigantes rosadas, asas roxas, jaqueta laranja com gola de pelo, fones dourados no pescoço, mesa de som pendurada na cintura, calça cargo roxa, tênis laranja com estrela, caixinha de som na mão. Mudanças da versão sombria: boca aberta gritando, ondas roxas nos fones, olhos acesos. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão sombria. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

**`giro-mel-noite.png`** · referência: `mel-noite.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Mel em versão sombria: capivara caramelo gordinha e sorridente, óculos de aviador na testa, cachecol verde-azulado, colete salva-vidas vermelho com estojo de primeiros socorros, apito dourado, corda com boia vermelha e branca. Mudanças da versão sombria: olhar sério, corda e boia com brilho vermelho. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão sombria. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

**`giro-zaza-noite.png`** · referência: `zaza-noite.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Zazá em versão sombria: bailarina de papel dobrado, cabelo vermelho de origami com estrela dourada, casaca azul de circo com ombreiras douradas, saia de papel vermelho e creme, botas vermelhas de cadarço, fita sanfonada amarela nas mãos. Mudanças da versão sombria: fita vira cristal dourado cortante, papel com bordas queimadas. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão sombria. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

**`giro-teo-noite.png`** · referência: `teo-noite.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Téo em versão sombria: guaxinim cinza com máscara preta, rabo listrado, jaqueta verde de explorador, calça cargo, botas marrons, bolsa de couro com estrela, bracelete dourado, luvas escuras. Mudanças da versão sombria: olhos verdes acesos, sorriso de ladrão, objetos de metal girando em volta. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão sombria. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```

**`giro-pingo-noite.png`** · referência: `pingo-noite.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha de giro para modelagem 3D de um único personagem: Pingo em versão sombria: axolote azul-claro com brânquias rosa, capacete de bombeiro dourado, tanque de água transparente nas costas, mangueira de latão, cinto de couro, galochas azuis, cauda rosa. Mudanças da versão sombria: água em volta do corpo, olhar bravo, brânquias acesas. Quatro vistas do mesmo personagem lado a lado, todas na mesma altura e escala: frente, lateral esquerda, costas e três quartos. Corpo inteiro, em pé, pose em A com os braços afastados do corpo, mãos abertas e vazias, pernas levemente separadas, expressão sombria. Rabo, asas, capa e cabelo separados do corpo e bem visíveis. Luz branca uniforme, sem sombra no chão. Fundo cinza claro liso.
```


## 3. Modelos 3D e animações

A folha de giro também vira modelo 3D em ferramentas que transformam imagem em 3D. Exemplos, pelas páginas oficiais que consultei:

- [Tripo](https://www.tripo3d.ai/features/image-to-3d-model/for-3d-character): aceita até quatro vistas, coloca esqueleto e lista .glb entre os formatos. O plano grátis pede crédito, e alguns modelos só podem ser baixados no plano pago.
- [Meshy](https://docs.meshy.ai/en/webapp/pricing): tem créditos grátis por mês, esqueleto e animações. O que é feito no plano grátis usa a licença CC BY 4.0, que pede crédito ao autor.
- [Mixamo](https://helpx.adobe.com/creative-cloud/help/mixamo-rigging-animation.html): coloca esqueleto e animação em modelos .fbx ou .obj.

As regras desses sites mudam. Confira o plano antes de gastar créditos.

**Antes de fazer todos, faça só a Luna.** Eu testo o modelo no jogo e digo se precisa ajustar algo.

Como enviar cada modelo:

- Arquivo `<nome>.glb`, com textura junto e esqueleto, em pose A ou T.
- Até 15 mil triângulos e uma textura de 1024x1024. Tente ficar abaixo de 3 MB por personagem.
- Pés no chão, olhando para a frente, um personagem por arquivo.
- Névoa não tem pernas. Faça sem esqueleto automático, que eu animo o vestido por código.
- Volt e Zíper se apoiam nas mãos. Mande em pose A mesmo assim.

Animações, no mesmo .glb ou em arquivos separados:

| Nome | Duração | Repete | Quem usa |
|---|---|---|---|
| `parado` | 2 a 3 s | Sim | Todos |
| `andar` | 1 s | Sim | Todos |
| `correr` | 0,7 s | Sim | Todos |
| `agachado` | 1,2 s | Sim | Heróis |
| `pular` | 0,8 s | Não | Heróis, Bambo e Pita |
| `consertar` | 1,5 s | Sim | Heróis |
| `susto` | 0,6 s | Não | Heróis |
| `caido` | 1,2 s | Não | Heróis |
| `vitoria` | 2 s | Não | Heróis |
| `especial` | 1,2 s | Não | Todos |
| `atacar` | 0,8 s | Não | Vilões |
| `procurar` | 2,5 s | Sim | Vilões |
| `tonto` | 1,5 s | Sim | Vilões |

As animações devem ficar no lugar, sem o personagem sair andando do ponto de origem.

Modelos de cenário, na ordem de importância: `gerador.glb`, `trem.glb`, `roda-gigante.glb`, `carrossel.glb`, `armario.glb`, `portao.glb`, `barraca.glb`, `banco.glb`, `poste.glb`. Até 8 mil triângulos cada. O trem e a roda podem ter até 20 mil. Rodas e portas devem ser peças separadas.

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Um único objeto isolado para modelagem 3D: [gerador antigo de parque, verde-petróleo e latão, com janela acesa, raio pintado e dois medidores / locomotiva a vapor pequena de parque, vermelha, creme e dourada, com farol redondo / roda-gigante de madeira e metal com cabines coloridas]. Vista em três quartos, objeto inteiro no quadro, luz branca uniforme, sem sombra. Fundo cinza claro liso.
```

## 4. Cenário

Referências: a prancha 03, com os quatro ambientes, e a prancha 04, com a Praça da Roda à noite.

### Texturas

Quadradas, 1024x1024 ou mais. São duas por estação e precisam emendar.


**`chao-praca.png`** · referência: `arte-praca.png`

```text
Textura quadrada que se repete sem emenda nos quatro lados, para chão ou parede de jogo 3D em desenho animado. Chão: paralelepípedo antigo molhado. Vista totalmente de frente, sem perspectiva. Luz uniforme, sem sombra forte, sem ponto de destaque no centro, detalhes do mesmo tamanho na imagem inteira. Sem objetos, sem texto.
```

**`parede-praca.png`** · referência: `arte-praca.png`

```text
Textura quadrada que se repete sem emenda nos quatro lados, para chão ou parede de jogo 3D em desenho animado. Parede: ripas de madeira vermelhas e creme descascadas. Vista totalmente de frente, sem perspectiva. Luz uniforme, sem sombra forte, sem ponto de destaque no centro, detalhes do mesmo tamanho na imagem inteira. Sem objetos, sem texto.
```

**`chao-espelhos.png`** · referência: `arte-espelhos.png`

```text
Textura quadrada que se repete sem emenda nos quatro lados, para chão ou parede de jogo 3D em desenho animado. Chão: piso xadrez de mármore polido roxo-escuro e azul-petróleo com filetes dourados. Vista totalmente de frente, sem perspectiva. Luz uniforme, sem sombra forte, sem ponto de destaque no centro, detalhes do mesmo tamanho na imagem inteira. Sem objetos, sem texto.
```

**`parede-espelhos.png`** · referência: `arte-espelhos.png`

```text
Textura quadrada que se repete sem emenda nos quatro lados, para chão ou parede de jogo 3D em desenho animado. Parede: papel de parede roxo com arabescos dourados e rodapé de madeira escura. Vista totalmente de frente, sem perspectiva. Luz uniforme, sem sombra forte, sem ponto de destaque no centro, detalhes do mesmo tamanho na imagem inteira. Sem objetos, sem texto.
```

**`chao-oficina.png`** · referência: `arte-oficina.png`

```text
Textura quadrada que se repete sem emenda nos quatro lados, para chão ou parede de jogo 3D em desenho animado. Chão: grade e chapas de metal enferrujadas com poças. Vista totalmente de frente, sem perspectiva. Luz uniforme, sem sombra forte, sem ponto de destaque no centro, detalhes do mesmo tamanho na imagem inteira. Sem objetos, sem texto.
```

**`parede-oficina.png`** · referência: `arte-oficina.png`

```text
Textura quadrada que se repete sem emenda nos quatro lados, para chão ou parede de jogo 3D em desenho animado. Parede: tijolos escuros úmidos com limo e canos de cobre. Vista totalmente de frente, sem perspectiva. Luz uniforme, sem sombra forte, sem ponto de destaque no centro, detalhes do mesmo tamanho na imagem inteira. Sem objetos, sem texto.
```

**`chao-circo.png`** · referência: `jogo-circo.png`

```text
Textura quadrada que se repete sem emenda nos quatro lados, para chão ou parede de jogo 3D em desenho animado. Chão: terra batida com serragem, confete velho e palha. Vista totalmente de frente, sem perspectiva. Luz uniforme, sem sombra forte, sem ponto de destaque no centro, detalhes do mesmo tamanho na imagem inteira. Sem objetos, sem texto.
```

**`parede-circo.png`** · referência: `jogo-circo.png`

```text
Textura quadrada que se repete sem emenda nos quatro lados, para chão ou parede de jogo 3D em desenho animado. Parede: lona listrada vermelha e creme, gasta, com remendos e costuras. Vista totalmente de frente, sem perspectiva. Luz uniforme, sem sombra forte, sem ponto de destaque no centro, detalhes do mesmo tamanho na imagem inteira. Sem objetos, sem texto.
```

**`chao-fabrica.png`** · referência: `jogo-fabrica.png`

```text
Textura quadrada que se repete sem emenda nos quatro lados, para chão ou parede de jogo 3D em desenho animado. Chão: ladrilho industrial verde-água gasto com faixas amarelas de segurança. Vista totalmente de frente, sem perspectiva. Luz uniforme, sem sombra forte, sem ponto de destaque no centro, detalhes do mesmo tamanho na imagem inteira. Sem objetos, sem texto.
```

**`parede-fabrica.png`** · referência: `jogo-fabrica.png`

```text
Textura quadrada que se repete sem emenda nos quatro lados, para chão ou parede de jogo 3D em desenho animado. Parede: painéis de metal pintado verde-água com rebites e janelas. Vista totalmente de frente, sem perspectiva. Luz uniforme, sem sombra forte, sem ponto de destaque no centro, detalhes do mesmo tamanho na imagem inteira. Sem objetos, sem texto.
```

**`madeira.png`**

```text
Textura quadrada que se repete sem emenda nos quatro lados, para chão ou parede de jogo 3D em desenho animado. Tábuas de madeira escura gastas, com pregos. Vista totalmente de frente, sem perspectiva. Luz uniforme, sem sombra forte, sem ponto de destaque no centro, detalhes do mesmo tamanho na imagem inteira. Sem objetos, sem texto.
```

**`metal.png`**

```text
Textura quadrada que se repete sem emenda nos quatro lados, para chão ou parede de jogo 3D em desenho animado. Latão envelhecido com riscos e rebites. Vista totalmente de frente, sem perspectiva. Luz uniforme, sem sombra forte, sem ponto de destaque no centro, detalhes do mesmo tamanho na imagem inteira. Sem objetos, sem texto.
```


### Céu e horizonte

Uma imagem larga por estação, na proporção mais larga que a ferramenta fizer.


**`ceu-praca.png`** · referência: `arte-praca.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Panorama horizontal de fundo para jogo 3D: horizonte com roda-gigante, tendas listradas, árvores e lua azul entre nuvens. Horizonte reto na parte de baixo, silhuetas distantes, nada perto da câmera, sem personagens. As bordas esquerda e direita precisam se encontrar sem emenda.
```

**`ceu-espelhos.png`** · referência: `arte-espelhos.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Panorama horizontal de fundo para jogo 3D: cúpula de vitral vista de dentro, céu violeta com estrelas atrás do vidro. Horizonte reto na parte de baixo, silhuetas distantes, nada perto da câmera, sem personagens. As bordas esquerda e direita precisam se encontrar sem emenda.
```

**`ceu-oficina.png`** · referência: `arte-oficina.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Panorama horizontal de fundo para jogo 3D: galpão industrial alto e escuro com vigas, canos e janelas redondas verdes. Horizonte reto na parte de baixo, silhuetas distantes, nada perto da câmera, sem personagens. As bordas esquerda e direita precisam se encontrar sem emenda.
```

**`ceu-circo.png`** · referência: `jogo-circo.png` para as cores e `prancha-03-ambientes.png` para o estilo

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Panorama horizontal de fundo para jogo 3D: noite roxa com topo de tendas, bandeirolas e varal de lâmpadas apagadas. Horizonte reto na parte de baixo, silhuetas distantes, nada perto da câmera, sem personagens. As bordas esquerda e direita precisam se encontrar sem emenda.
```

**`ceu-fabrica.png`** · referência: `jogo-fabrica.png` para as cores e `prancha-03-ambientes.png` para o estilo

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Panorama horizontal de fundo para jogo 3D: telhado de fábrica com chaminés em forma de blocos de montar, céu azul-petróleo. Horizonte reto na parte de baixo, silhuetas distantes, nada perto da câmera, sem personagens. As bordas esquerda e direita precisam se encontrar sem emenda.
```


### Objetos de cada estação

Arquivo: `objetos-<estação>.png`. No jogo, eles viram detalhes e referência para os modelos.


**`objetos-praca.png`** · referência: `arte-praca.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha 4x4 com dezesseis objetos isolados de cenário, um por quadro, vistos de frente, para um ambiente de praça de parque antigo à noite, tijolo de pedra molhado, madeira pintada de vermelho e creme, latão, luzes âmbar, folhas secas. Objetos: banco, poste, lixeira, carrinho de pipoca, barraca de prêmios, cabine de ingressos, xícara giratória, cavalo de carrossel, vaso, cerca, caixote, barril, balões murchos, relógio de rua, bebedouro, urso de prêmio. Mesma luz e mesma escala visual. Fundo transparente.
```

**`objetos-espelhos.png`** · referência: `arte-espelhos.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha 4x4 com dezesseis objetos isolados de cenário, um por quadro, vistos de frente, para um ambiente de palácio de espelhos roxo e azul-petróleo, molduras douradas ornamentadas, vitral, lustres. Objetos: espelho oval, espelho alto, espelho quebrado, espelho torto, lustre, candelabro, cortina, poltrona, coluna, busto, relógio, tapete enrolado, biombo, baú, moldura vazia, vitral. Mesma luz e mesma escala visual. Fundo transparente.
```

**`objetos-oficina.png`** · referência: `arte-oficina.png`

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha 4x4 com dezesseis objetos isolados de cenário, um por quadro, vistos de frente, para um ambiente de oficina industrial alagada, tijolo com limo, canos de cobre, turbinas, luz verde-água e âmbar. Objetos: turbina, alavanca, válvula, cano curvo, painel de medidores, escafandro, bomba, barril, escotilha, corrente, caixa de ferramentas, engrenagem, lâmpada de gaiola, boia, passarela, sirene. Mesma luz e mesma escala visual. Fundo transparente.
```

**`objetos-circo.png`** · referência: `jogo-circo.png` para as cores e `prancha-03-ambientes.png` para o estilo

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha 4x4 com dezesseis objetos isolados de cenário, um por quadro, vistos de frente, para um ambiente de circo abandonado, lona vermelha e creme remendada, serragem, estrelas douradas, luzes rosa e laranja. Objetos: canhão de circo, bola com estrela, pedestal, arco, jaula vazia, carroça, trapézio, monociclo, tambor, cartola, refletor, arquibancada, escada, baú de fantasias, malabares, bandeirolas. Mesma luz e mesma escala visual. Fundo transparente.
```

**`objetos-fabrica.png`** · referência: `jogo-fabrica.png` para as cores e `prancha-03-ambientes.png` para o estilo

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha 4x4 com dezesseis objetos isolados de cenário, um por quadro, vistos de frente, para um ambiente de fábrica de brinquedos antiga, azulejo verde-água, esteiras, engrenagens coloridas, luz amarela. Objetos: esteira, prensa, braço mecânico, caixa de presente, pilha de blocos, urso sem olho, boneco de corda, carretel, molde, lata de tinta, prateleira, carrinho, painel de botões, chaminé, robô de lata, pião. Mesma luz e mesma escala visual. Fundo transparente.
```


### Cartazes e placas

Arquivo: `cartazes.png`. Peça sem letras, porque eu escrevo os nomes no jogo e evito erro de português.

```text
Estilo de jogo de aventura em desenho animado 3D, igual à imagem de referência anexada. Formas arredondadas e exageradas, materiais detalhados (tecido, couro, latão, pelo), contorno escuro fino, cores ricas de parque de diversões antigo: vermelho queimado, creme, verde-petróleo, roxo e dourado. Terror leve para crianças: misterioso, nunca sangrento. Mantenha exatamente o mesmo desenho, as mesmas cores e as mesmas roupas da referência. Sem texto, sem letras, sem logotipo e sem marca d'água.

Folha 4x2 com oito cartazes antigos de parque de diversões, verticais, papel gasto com cantos rasgados, cada um com uma ilustração: roda-gigante, palácio de espelhos, turbina submersa, leão de pelúcia embaixo de uma manta, macaco de mola, crocodilo de patins, trem à noite, coração mecânico brilhando. Deixe uma faixa vazia embaixo de cada ilustração. Nenhuma letra.
```

## 5. Efeitos em sequência

São folhas 4x4 com 16 quadros, lidos da esquerda para a direita e de cima para baixo. Fundo preto liso.


**`fx-rebobinar.png`**

```text
Folha de animação 4x4 com 16 quadros em sequência de um único efeito para jogo em desenho animado: Espiral de fita magnética roxa girando para trás, com brilho rosa. O efeito fica centralizado e no mesmo lugar em todos os quadros. Começa pequeno, cresce até o quadro 6 e some até o quadro 16. Fundo preto liso, sem personagem, sem linhas de grade, sem texto.
```

**`fx-conserto.png`**

```text
Folha de animação 4x4 com 16 quadros em sequência de um único efeito para jogo em desenho animado: Engrenagens douradas e raios verdes saindo do centro. O efeito fica centralizado e no mesmo lugar em todos os quadros. Começa pequeno, cresce até o quadro 6 e some até o quadro 16. Fundo preto liso, sem personagem, sem linhas de grade, sem texto.
```

**`fx-luz.png`**

```text
Folha de animação 4x4 com 16 quadros em sequência de um único efeito para jogo em desenho animado: Explosão de luz amarela com mariposas e pó brilhante. O efeito fica centralizado e no mesmo lugar em todos os quadros. Começa pequeno, cresce até o quadro 6 e some até o quadro 16. Fundo preto liso, sem personagem, sem linhas de grade, sem texto.
```

**`fx-visao.png`**

```text
Folha de animação 4x4 com 16 quadros em sequência de um único efeito para jogo em desenho animado: Olho espectral verde se abrindo, com anéis. O efeito fica centralizado e no mesmo lugar em todos os quadros. Começa pequeno, cresce até o quadro 6 e some até o quadro 16. Fundo preto liso, sem personagem, sem linhas de grade, sem texto.
```

**`fx-espectro.png`**

```text
Folha de animação 4x4 com 16 quadros em sequência de um único efeito para jogo em desenho animado: Névoa azul-água subindo em espiral. O efeito fica centralizado e no mesmo lugar em todos os quadros. Começa pequeno, cresce até o quadro 6 e some até o quadro 16. Fundo preto liso, sem personagem, sem linhas de grade, sem texto.
```

**`fx-eco.png`**

```text
Folha de animação 4x4 com 16 quadros em sequência de um único efeito para jogo em desenho animado: Anéis de onda sonora roxos e amarelos. O efeito fica centralizado e no mesmo lugar em todos os quadros. Começa pequeno, cresce até o quadro 6 e some até o quadro 16. Fundo preto liso, sem personagem, sem linhas de grade, sem texto.
```

**`fx-boia.png`**

```text
Folha de animação 4x4 com 16 quadros em sequência de um único efeito para jogo em desenho animado: Bolha de proteção vermelha e branca com respingos. O efeito fica centralizado e no mesmo lugar em todos os quadros. Começa pequeno, cresce até o quadro 6 e some até o quadro 16. Fundo preto liso, sem personagem, sem linhas de grade, sem texto.
```

**`fx-origami.png`**

```text
Folha de animação 4x4 com 16 quadros em sequência de um único efeito para jogo em desenho animado: Papéis dourados se dobrando e formando um leque. O efeito fica centralizado e no mesmo lugar em todos os quadros. Começa pequeno, cresce até o quadro 6 e some até o quadro 16. Fundo preto liso, sem personagem, sem linhas de grade, sem texto.
```

**`fx-ima.png`**

```text
Folha de animação 4x4 com 16 quadros em sequência de um único efeito para jogo em desenho animado: Redemoinho verde puxando faíscas para o centro. O efeito fica centralizado e no mesmo lugar em todos os quadros. Começa pequeno, cresce até o quadro 6 e some até o quadro 16. Fundo preto liso, sem personagem, sem linhas de grade, sem texto.
```

**`fx-jato.png`**

```text
Folha de animação 4x4 com 16 quadros em sequência de um único efeito para jogo em desenho animado: Jato e respingo de água azul visto de lado. O efeito fica centralizado e no mesmo lugar em todos os quadros. Começa pequeno, cresce até o quadro 6 e some até o quadro 16. Fundo preto liso, sem personagem, sem linhas de grade, sem texto.
```

**`fx-raio.png`**

```text
Folha de animação 4x4 com 16 quadros em sequência de um único efeito para jogo em desenho animado: Descarga elétrica amarela no chão. O efeito fica centralizado e no mesmo lugar em todos os quadros. Começa pequeno, cresce até o quadro 6 e some até o quadro 16. Fundo preto liso, sem personagem, sem linhas de grade, sem texto.
```

**`fx-falha.png`**

```text
Folha de animação 4x4 com 16 quadros em sequência de um único efeito para jogo em desenho animado: Blocos de pixel rosa e ciano se desfazendo. O efeito fica centralizado e no mesmo lugar em todos os quadros. Começa pequeno, cresce até o quadro 6 e some até o quadro 16. Fundo preto liso, sem personagem, sem linhas de grade, sem texto.
```

**`fx-cristal.png`**

```text
Folha de animação 4x4 com 16 quadros em sequência de um único efeito para jogo em desenho animado: Bolha lilás de cristal estourando. O efeito fica centralizado e no mesmo lugar em todos os quadros. Começa pequeno, cresce até o quadro 6 e some até o quadro 16. Fundo preto liso, sem personagem, sem linhas de grade, sem texto.
```

**`fx-fogo.png`**

```text
Folha de animação 4x4 com 16 quadros em sequência de um único efeito para jogo em desenho animado: Chama laranja que se repete, com o mesmo tamanho nos 16 quadros. O efeito fica centralizado e no mesmo lugar em todos os quadros. Começa pequeno, cresce até o quadro 6 e some até o quadro 16. Fundo preto liso, sem personagem, sem linhas de grade, sem texto.
```

**`fx-poeira.png`**

```text
Folha de animação 4x4 com 16 quadros em sequência de um único efeito para jogo em desenho animado: Nuvem de poeira clara de queda, vista de lado. O efeito fica centralizado e no mesmo lugar em todos os quadros. Começa pequeno, cresce até o quadro 6 e some até o quadro 16. Fundo preto liso, sem personagem, sem linhas de grade, sem texto.
```

**`fx-faisca.png`**

```text
Folha de animação 4x4 com 16 quadros em sequência de um único efeito para jogo em desenho animado: Faíscas laranja de metal raspando. O efeito fica centralizado e no mesmo lugar em todos os quadros. Começa pequeno, cresce até o quadro 6 e some até o quadro 16. Fundo preto liso, sem personagem, sem linhas de grade, sem texto.
```

**`fx-vapor.png`**

```text
Folha de animação 4x4 com 16 quadros em sequência de um único efeito para jogo em desenho animado: Vapor branco macio subindo e se abrindo. O efeito fica centralizado e no mesmo lugar em todos os quadros. Começa pequeno, cresce até o quadro 6 e some até o quadro 16. Fundo preto liso, sem personagem, sem linhas de grade, sem texto.
```

**`fx-energia.png`**

```text
Folha de animação 4x4 com 16 quadros em sequência de um único efeito para jogo em desenho animado: Pulso verde-água subindo de uma máquina ligada. O efeito fica centralizado e no mesmo lugar em todos os quadros. Começa pequeno, cresce até o quadro 6 e some até o quadro 16. Fundo preto liso, sem personagem, sem linhas de grade, sem texto.
```


## 6. Telas e ícones

| Arquivo | Prompt (cole o texto de estilo da parte 1 antes) |
|---|---|
| `itens.png` | Folha 4x3 com doze ícones de item, um por quadro, fundo transparente: curativo, bala energética, rádio antigo, amuleto, mapa dobrado, fusível, pilha, chave, extintor, relógio de bolso, ingresso, cristal de memória |
| `poderes.png` | Folha 4x3 com dez emblemas redondos de latão, um por quadro, fundo transparente: fita rebobinando, chave inglesa com raio, lanterna, olho, fantasma, onda sonora, boia, origami, ímã, gota d'água |
| `capa-<estação>.png` | Cena larga da estação sem personagens, com espaço escuro no lado direito para o texto: use os ambientes da tabela de objetos |
| `inicio-fundo.png` | Entrada do parque à noite com roda-gigante, tendas e torre do relógio, sem personagens e com o centro livre para o logotipo |
| `historia.png` | Folha 3x2 com seis cenas da história: parque feliz de dia, mascotes com crianças vistas de costas, Coração do Parque brilhando, luzes se apagando à meia-noite, portão fechado com mato, cinco heróis acordando na estação |

## 7. Músicas

Instrumental, em MP3 ou WAV, de 60 a 90 segundos. Peça começo e fim no mesmo clima, para repetir sem corte. Os prompts estão em inglês porque os geradores de música costumam entender melhor.

| Arquivo | Prompt |
|---|---|
| `musica-inicio` | `Instrumental seamless loop, abandoned amusement park at dusk, music box, soft accordion, warm strings, mysterious and inviting, family friendly, 90 BPM` |
| `musica-praca` | `Instrumental seamless loop, sneaky night carnival, pizzicato strings, distant calliope, upright bass, light percussion, 95 BPM` |
| `musica-espelhos` | `Instrumental seamless loop, haunted mirror palace, celesta, glass harmonica, slow waltz, dreamy echo, 80 BPM` |
| `musica-oficina` | `Instrumental seamless loop, flooded machine workshop, low synth pulse, metallic percussion, dripping rhythm, bass clarinet, 85 BPM` |
| `musica-circo` | `Instrumental seamless loop, broken circus march, detuned brass, tuba, snare brushes, playful and spooky, 105 BPM` |
| `musica-fabrica` | `Instrumental seamless loop, toy factory, wooden mallets, clockwork ticking, toy piano, mischievous, 110 BPM` |
| `musica-perseguicao` | `Instrumental seamless loop, cartoon chase, fast strings, staccato brass, driving drums, tense but fun, 150 BPM` |
| `musica-trem` | `Instrumental seamless loop, last train is leaving, urgent countdown, train rhythm percussion, rising strings, 160 BPM` |
| `musica-vitoria` | `Short triumphant carnival fanfare, brass and bells, clear ending, 6 seconds` |
| `musica-derrota` | `Short sad music box melody winding down, clear ending, 5 seconds` |

## 8. Sons e ambientes

O [gerador de efeitos da ElevenLabs](https://elevenlabs.io/docs/eleven-creative/playground/sound-effects) faz sons de até 30 segundos, tem opção de repetição e baixa em MP3 ou WAV. Gere um som por vez. No fim de cada prompt, junte: `high-quality game sound effect, no music, no voice`.

### Ambientes que repetem, de 20 a 30 segundos

| Arquivo | Prompt |
|---|---|
| `amb-praca` | `Night in an abandoned amusement park, soft wind, crickets, creaking ferris wheel far away, seamless loop` |
| `amb-espelhos` | `Large empty hall, faint glass chimes, soft reverb whispers of air, chandelier creaks, seamless loop` |
| `amb-oficina` | `Underground flooded machine room, water drips, deep pump hum, distant metal groans, seamless loop` |
| `amb-circo` | `Inside an old circus tent, canvas flapping in wind, ropes creaking, seamless loop` |
| `amb-fabrica` | `Old toy factory at night, slow conveyor belt, ticking clockwork, light machine hum, seamless loop` |

### Sons do jogo

| Arquivo | Duração | Prompt |
|---|---|---|
| `trem-chega` | 6 s | `Small steam train arriving at station, chugging slows down, brakes squeal, steam release` |
| `trem-parte` | 6 s | `Small steam train departing, slow chugs getting faster, steam bursts` |
| `trem-apito` | 2 s | `Vintage steam train whistle, two notes, friendly` |
| `gerador-liga` | 3 s | `Old generator starting up, sputter then steady power hum, electric spark` |
| `gerador-ligado` | 10 s, repete | `Small vintage generator humming steadily, seamless loop` |
| `fusivel` | 1 s | `Glass fuse picked up, small electric chime` |
| `item` | 0,6 s | `Cute pickup pop with a small bell` |
| `ingresso` | 0,6 s | `Paper ticket punched with a bright ding` |
| `certo` | 0,8 s | `Mechanical click with a happy two note chime` |
| `erro` | 0,8 s | `Electric short circuit buzz with a dull clunk` |
| `passo-pedra` | 0,3 s | `Single soft boot footstep on wet cobblestone` |
| `passo-madeira` | 0,3 s | `Single soft boot footstep on old wooden floor` |
| `passo-metal` | 0,3 s | `Single soft boot footstep on metal grate` |
| `passo-terra` | 0,3 s | `Single soft boot footstep on dirt and sawdust` |
| `passo-agua` | 0,4 s | `Single footstep in a shallow puddle` |
| `armario` | 1 s | `Old wooden locker opens and closes quickly, hinge creak` |
| `portao` | 2 s | `Heavy iron amusement park gate creaks open` |
| `alerta` | 1,5 s | `Cartoon horror sting, sudden and short, not too loud` |
| `coracao` | 4 s, repete | `Muffled nervous heartbeat, seamless loop` |
| `dano` | 0,8 s | `Cartoon hit with soft plush impact` |
| `sino` | 8 s | `Old clock tower striking midnight, deep bell` |
| `sirene` | 5 s, repete | `Vintage hand cranked park siren warning, seamless loop` |
| `rebobinar` | 1,5 s | `Cassette tape rewinding very fast, ends with a click` |
| `conserto` | 1,5 s | `Ratchet wrench quick turns with electric charge up` |
| `luz-reveladora` | 1,5 s | `Magical light burst with fluttering moth wings` |
| `visao` | 1,5 s | `Ghostly owl hoot with shimmering whoosh` |
| `espectro` | 1,5 s | `Ghost phasing through a wall, airy whoosh` |
| `grito-eco` | 1,5 s | `Sonic wave blast from a loudspeaker, bouncing echo` |
| `boia` | 1 s | `Inflatable rubber stretch with water splash` |
| `origami` | 1,5 s | `Large paper sheets folding and unfolding quickly` |
| `ima` | 1,5 s | `Magnetic pull hum with coins and metal rattling` |
| `jato` | 2 s | `Strong fire hose water spray` |
| `ziper-ataque` | 1,5 s | `Giant metal zipper closing fast with roller skate wheels` |
| `bambo-mola` | 1 s | `Big cartoon metal spring bounce` |
| `tufo-pano` | 1,5 s | `Heavy blanket thrown off with a plush lion growl` |
| `volt-raio` | 1 s | `Electric zap with crackling sparks` |
| `pix-falha` | 1 s | `Retro arcade glitch noise, bit crushed` |
| `bolha-prende` | 1,2 s | `Glass bubble forming around something, crystal ring` |
| `bolha-estoura` | 0,6 s | `Crystal bubble pop, tiny glass sparkles` |
| `brasa-fogo` | 2 s | `Short fire breath burst with ember crackles` |
| `pita-salto` | 1 s | `Quick climb scratches then a leap whoosh and landing thud` |

### Vozes

São sons curtos sem palavras, de até 1 segundo. Para cada herói, mande `voz-<nome>-susto`, `voz-<nome>-dor`, `voz-<nome>-especial` e `voz-<nome>-vitoria`. Para cada vilão, mande `voz-<nome>-achou`, `voz-<nome>-ataque` e `voz-<nome>-tonto`.

```text
Short cartoon creature vocal, no words, [cheerful girl with robotic cassette crackle / smooth clever cat / gentle curious girl / wise surprised owl / airy ghost girl], [startled gasp / small ouch / confident shout / happy cheer], clean recording, no music
```

Se quiser gravar em casa, também funciona. Use um lugar silencioso e deixe um segundo vazio antes de cada som.

## 9. Como me mandar

1. Envie as imagens, os sons ou um ZIP nesta conversa, um lote por vez.
2. Escreva qual lote é e se algum arquivo saiu com outro nome.
3. Avise se usou plano grátis que pede crédito, para eu colocar os nomes nos créditos do jogo.
