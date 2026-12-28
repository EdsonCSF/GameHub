'use strict';
// Instalar como aplicativo. O navegador só oferece a instalação com o jogo aberto direto em uma aba.
// Dentro do Meleka Games ele fica em um quadro, então o botão leva para o Chrome com ?instalar.
{
  const b = $('#i-instala'), dentro = top !== self, veio = !dentro && new URLSearchParams(location.search).has('instalar');
  const ap = /iPad|iPhone|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1), droid = /Android/i.test(navigator.userAgent);
  const janela = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const link = new URL('index.html?instalar', location.href).href;
  let oferta = null, feito = !dentro && !veio && (appCheio || janela);
  const pinta = () => { b.hidden = feito; };
  const copia = async () => {
    try { await navigator.clipboard.writeText(link); pedido('Link copiado', `Abra o ${ap ? 'Safari' : 'Chrome'}, cole na barra de endereço e entre. A instalação aparece lá.`, [['Entendi']]); }
    catch { pedido('Copie este endereço', link, [['Entendi']]); }
  };
  const instala = async () => { const o = oferta; oferta = null; try { await o.prompt(); await o.userChoice; } catch { guia(); } };
  function guia() {
    if (oferta) return pedido('Instalar o jogo', 'Ele fica na tela do celular com o ícone da Lucky e abre em tela cheia.', [['Instalar', instala], ['Agora não']]);
    if (dentro || (janela && !ap)) return pedido('Instalar o jogo', `Para virar um aplicativo separado, o jogo precisa abrir no ${ap ? 'Safari' : 'Chrome'}, fora do Meleka Games.`, [[ap ? 'Abrir no Safari' : 'Abrir no Chrome', () => { if (!window.open(link, '_blank')) copia(); }], ['Copiar link', copia], ['Agora não']]);
    pedido('Instalar o jogo', ap ? 'No Safari, toque em Compartilhar e depois em Adicionar à Tela de Início.'
      : droid ? 'Toque no menu ⋮ do Chrome e em Adicionar à tela inicial ou Instalar app. Se só aparecer Abrir Meleka Games, desinstale o app Meleka Games, instale este jogo e depois instale o Meleka Games de novo. Não apague os dados do site, porque o progresso fica neles.'
      : 'No Chrome ou no Edge, procure Instalar na barra de endereço ou no menu do navegador.', [['Entendi'], ['Copiar link', copia]]);
  }
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); oferta = e; feito = false; pinta(); if (veio && !$('#inicio').hidden) guia(); });
  addEventListener('appinstalled', () => { feito = true; oferta = null; pinta(); pedido('Jogo instalado', 'Procure o ícone da Lucky na tela do celular.', [['Entendi']]); });
  b.onclick = () => { Som.liga(); Som.fx('clique'); guia(); };
  pinta();
  if (veio) setTimeout(() => { if (!oferta && !feito && !$('#inicio').hidden) guia(); }, 2500);
  if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {});
}
