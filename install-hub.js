(() => {
  const button = document.getElementById('install-hub');
  const dialog = document.getElementById('install-guide');
  const steps = document.getElementById('install-steps');
  const standalone = window.matchMedia('(display-mode: standalone)');
  let offer, installed = standalone.matches || navigator.standalone === true;
  const sync = () => { button.hidden = installed || standalone.matches || navigator.standalone === true; };

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    if (!installed) offer = event;
    sync();
  });
  window.addEventListener('appinstalled', () => {
    installed = true;
    offer = undefined;
    if (dialog.open) dialog.close();
    sync();
  });
  standalone.addEventListener?.('change', sync);
  button.addEventListener('click', async () => {
    if (offer) {
      const prompt = offer;
      offer = undefined;
      button.disabled = true;
      try {
        await prompt.prompt();
        if ((await prompt.userChoice).outcome === 'accepted') {
          installed = true;
          sync();
        }
        return;
      } catch {
        // If the browser withdrew its prompt, show the manual route instead.
      } finally {
        button.disabled = false;
      }
    }
    const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
    steps.textContent = apple
      ? 'No Safari, toque em Compartilhar → Adicionar à Tela de Início. Se aparecer “Abrir como App”, deixe ativado e toque em Adicionar.'
      : /Android/i.test(navigator.userAgent)
        ? 'No Chrome, abra o menu ⋮ e toque em Instalar app ou Adicionar à tela inicial. Se abriu o launcher dentro de outro app, abra esta página no Chrome primeiro.'
        : 'No Chrome ou Edge, procure “Instalar” na barra de endereço ou no menu do navegador. No Safari do Mac, use Arquivo → Adicionar ao Dock.';
    if (!dialog.open) dialog.showModal();
  });
  const offline = document.getElementById('hub-offline');
  const checkNetwork = () => { offline.hidden = navigator.onLine; };
  window.addEventListener('offline', checkNetwork);
  window.addEventListener('online', checkNetwork);
  checkNetwork();
  sync();

  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('./hub-sw.js').catch(() => {
      // The site remains usable and the browser's manual route is still shown.
    });
  }
})();
