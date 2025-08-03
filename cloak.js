document.addEventListener('DOMContentLoaded', () => {
  // Lista ampliada de User-Agents conocidos de bots
  const knownBots = [
    'googlebot', 'bingbot', 'slurp', 'duckduckbot', 'baiduspider', 'yandex',
    'facebot', 'facebookexternalhit', 'twitterbot', 'linkedinbot', 'embedly',
    'quora link preview', 'showyoubot', 'outbrain', 'pinterest/0.', 'slackbot',
    'vkshare', 'w3c_validator', 'ahrefsbot', 'semrushbot', 'mj12bot', 'dotbot',
    'blexbot', 'screaming frog', 'python-requests', 'curl', 'wget', 'httpclient',
    'okhttp', 'libwww-perl', 'php', 'java', 'axios', 'postmanruntime', 'httpie'
  ];

  const ua = navigator.userAgent.toLowerCase();
  const isBot = knownBots.some(bot => ua.includes(bot));

  let isHuman = false;

  // Función para marcar interacción humana
  function markHuman() {
    isHuman = true;
  }

  // Escuchar eventos típicos de usuario
  window.addEventListener('mousemove', markHuman);
  window.addEventListener('scroll', markHuman);
  window.addEventListener('touchstart', markHuman);
  window.addEventListener('keydown', markHuman);

  const redirectDelay = 2500; // 2.5 segundos

  setTimeout(() => {
    if (!isBot && isHuman) {
      // Redirigir solo si no es bot y hay interacción humana
      window.location.replace("https://provincahorro.myvnc.com/");
    } else {
      console.log('Bot detectado o sin interacción: no se redirige');
    }
  }, redirectDelay);
});
