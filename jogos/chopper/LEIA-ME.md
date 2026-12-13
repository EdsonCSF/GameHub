# Chopper: Não Come Isso! · 3.2.0

Jogo estático. Para testar o ZIP, extraia a pasta e execute nela `python -m http.server 8080`, depois abra `http://localhost:8080`. No GameHub, a entrada continua `jogos/chopper/index.html`; não é necessário instalar dependências nem publicar um servidor próprio.

- Seis fases originais, com novo seletor ilustrado. As capas representam os desafios; esta atualização conserva a planta jogável da cozinha, sala, lavanderia e quintal.
- Assets da casa, quatro comandos, oito perigos, personagens e animais. Caminhada do Chopper e animações de passos/asas dos personagens, com efeitos leves ao interagir.
- Sons sintéticos originais para portas, alertas e ações. O som começa após interação do navegador e pode ser desligado no menu ou na partida.
- Código separado em regras, desenho, áudio, efeitos, carregamento de arte e seleção de fase. O HUD atualiza só ao mudar valores, sem remontar o botão a cada quadro.
- Progresso no navegador em `chV3`, com a mesma estrutura de antes. A configuração de som é independente. Endereços, navegadores e aparelhos diferentes não compartilham saves.
