'use strict';
// Instalar como aplicativo: botão na tela inicial, com o caminho manual quando o navegador não oferece.
{
  const b = $('#i-instala'), solo = matchMedia('(display-mode: standalone)');
  let oferta = null, feito = appCheio || solo.matches || navigator.standalone === true;
  const pinta = () => { b.hidden = feito; };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); oferta = e; feito = false; pinta(); });
  addEventListener('appinstalled', () => { feito = true; oferta = null; pinta(); });
  b.onclick = async () => {
    Som.liga(); Som.fx('clique');
    if (oferta) {
      const o = oferta; oferta = null;
      try { await o.prompt(); await o.userChoice; return; } catch {}
    }
    const ap = /iPad|iPhone|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
    pedido('Instalar o jogo', ap ? 'No Safari, toque em Compartilhar e depois em Adicionar à Tela de Início.'
      : /Android/i.test(navigator.userAgent) ? 'No Chrome, abra o menu ⋮ e toque em Instalar app ou Adicionar à tela inicial. Se o jogo abriu dentro de outro aplicativo, abra primeiro no Chrome.'
      : 'No Chrome ou no Edge, procure Instalar na barra de endereço ou no menu do navegador.', [['Entendi']]);
  };
  pinta();
  if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {});
}
