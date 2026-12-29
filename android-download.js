// Start disabled. The download service checks every request independently.
(() => {
  const link = document.querySelector('.android-download');
  if (!link) return;

  const ua = navigator.userAgent;
  const hints = navigator.userAgentData;
  if (hints?.platform && hints.platform !== 'Android') return;
  if (hints?.mobile === false) return;
  if (!/\bAndroid\b/i.test(ua) || (!/\bMobile\b/i.test(ua) && !hints?.mobile)) return;
  if (/bot\b|crawler|spider|Android TV|\bTablet\b|\bCrOS\b|\bWindows NT\b/i.test(ua)) return;

  link.href = 'https://slimecoin.io/download';
  link.removeAttribute('aria-disabled');
  link.removeAttribute('title');
})();
