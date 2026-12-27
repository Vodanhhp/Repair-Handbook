(() => {
  'use strict';

  // Ứng dụng đã cài (APK Capacitor) không hiện lời nhắc cài PWA.
  function isNativeRepairApp() {
    try {
      if (window.__REPAIR_NATIVE_APP__ === true) return true;
      const cap = window.Capacitor;
      if (cap) {
        if (typeof cap.isNativePlatform === 'function' && cap.isNativePlatform() === true) return true;
        const platform = typeof cap.getPlatform === 'function' ? cap.getPlatform() : cap.platform;
        if (platform && platform !== 'web') return true;
      }
    } catch (_) {}
    try {
      if (/Capacitor/i.test(navigator.userAgent || '')) return true;
    } catch (_) {}
    return false;
  }
  if (isNativeRepairApp()) return;

  const isAndroid = /Android/i.test(navigator.userAgent);
  if (!isAndroid) return;

  const banner = document.getElementById('pwaInstallBanner');
  const message = document.getElementById('pwaInstallMessage');
  const action = document.getElementById('pwaInstallAction');
  const later = document.getElementById('pwaInstallLater');
  const close = document.getElementById('pwaInstallClose');
  if (!banner || !message || !action || !later || !close) return;

  const INSTALLED_KEY = 'repairHandbookPwaInstalled';
  const SNOOZE_KEY = 'repairHandbookPwaSnoozeUntil';
  const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;
  const isStandalone = () =>
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    navigator.standalone === true;

  const read = key => {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, value); } catch (_) {}
  };
  const hide = () => { banner.hidden = true; };

  if (isStandalone()) write(INSTALLED_KEY, '1');
  if (read(INSTALLED_KEY) === '1') return;
  if (Number(read(SNOOZE_KEY) || 0) > Date.now()) return;

  let installPrompt = null;
  let interactionStarted = false;
  let shown = false;
  let manualHelpVisible = false;

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    if (shown) {
      action.textContent = 'Cài đặt';
      message.textContent = 'Cài Repair Handbook để mở nhanh như một ứng dụng.';
      manualHelpVisible = false;
    }
  });

  window.addEventListener('appinstalled', () => {
    write(INSTALLED_KEY, '1');
    hide();
  });

  function showPrompt() {
    if (isNativeRepairApp()) { hide(); return; }
    if (shown || read(INSTALLED_KEY) === '1' || isStandalone()) return;
    if (Number(read(SNOOZE_KEY) || 0) > Date.now()) return;
    shown = true;
    message.textContent = installPrompt
      ? 'Cài Repair Handbook để mở nhanh như một ứng dụng.'
      : 'Có thể thêm sổ tay vào màn hình chính từ menu trình duyệt.';
    action.textContent = installPrompt ? 'Cài đặt' : 'Cách cài';
    banner.hidden = false;
  }

  function startAfterInteraction() {
    if (isNativeRepairApp()) return;
    if (interactionStarted) return;
    interactionStarted = true;
    // Chỉ mời sau khi người dùng đã thao tác và có thời gian trải nghiệm.
    window.setTimeout(showPrompt, 40000);
  }

  ['pointerdown', 'keydown', 'touchstart'].forEach(type => {
    document.addEventListener(type, startAfterInteraction, { once: true, passive: true });
  });

  function snooze() {
    write(SNOOZE_KEY, String(Date.now() + SEVEN_DAYS));
    hide();
  }
  later.addEventListener('click', snooze);
  close.addEventListener('click', snooze);

  action.addEventListener('click', async () => {
    if (installPrompt) {
      const promptEvent = installPrompt;
      installPrompt = null;
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if (choice && choice.outcome === 'accepted') {
          write(INSTALLED_KEY, '1');
          hide();
          return;
        }
      } catch (_) {}
      snooze();
      return;
    }

    if (!manualHelpVisible) {
      message.textContent = 'Mở menu ⋮ của trình duyệt, chọn “Cài đặt ứng dụng” hoặc “Thêm vào màn hình chính” (tên mục tùy trình duyệt).';
      action.textContent = 'Đã hiểu';
      manualHelpVisible = true;
      return;
    }
    snooze();
  });

  if (!isNativeRepairApp() && 'serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(error => {
        console.warn('Không đăng ký được service worker:', error);
      });
    }, { once: true });
  }
})();
