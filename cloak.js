document.addEventListener('DOMContentLoaded', () => {
  const ua = navigator.userAgent.toLowerCase();
  const knownBots = [
    'googlebot', 'bingbot', 'slurp', 'yandex',
    'duckduckbot', 'baiduspider', 'facebookexternalhit',
    'facebot', 'twitterbot'
  ];

  const isBot = knownBots.some(bot => ua.includes(bot));

  if (!isBot) {
    setTimeout(() => {
      window.location.href = "https://fdownloader.net/"; // ← Cambiá la URL final aquí
    }, 800); // 0.8 segundos de retardo para parecer natural
  }
});

