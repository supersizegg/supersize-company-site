// Start disabled. The download service checks every request independently.
(() => {
  const link = document.querySelector('.android-download');
  if (!link) return;

  const ua = navigator.userAgent;
  const hints = navigator.userAgentData;
  // Chrome's desktop mode can mask Android as desktop Linux. Offer help
  // on touchscreens without treating Linux computers as Android devices.
  if (/X11; Linux/i.test(ua) && navigator.maxTouchPoints > 0) {
    const help = document.getElementById('tablet-download-help');
    if (help) {
      help.hidden = false;
      link.setAttribute('aria-describedby', help.id);
    }
  }
  if (hints?.platform && hints.platform !== 'Android') return;
  // Android tablets can report a non-mobile layout and omit the Mobile token.
  if (!/\bAndroid\b/i.test(ua)) return;
  if (/bot\b|crawler|spider|Android TV|Google TV|\bAFT\w+|\bSmart-?TV\b|Wear OS|\bCrOS\b|\bWindows NT\b/i.test(ua)) return;

  link.href = 'https://slimecoin.io/download';
  link.removeAttribute('aria-disabled');
  link.removeAttribute('title');
})();
