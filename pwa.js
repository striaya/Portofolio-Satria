// Service worker dan menu pemasangan PWA.
(function () {
  const secure =
    location.protocol === 'https:' ||
    location.hostname === 'localhost' ||
    location.hostname === '127.0.0.1';

  if (!secure) {
    console.warn('[pwa] Installasi tersedia lewat HTTPS atau localhost.');
    return;
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function (e) {
        console.warn('[pwa] Service worker gagal didaftarkan:', e);
      });
    });
  }

  const standalone =
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;
  if (standalone) return;

  const ua = navigator.userAgent || '';
  const isIOS = /iphone|ipad|ipod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isMobile = isIOS || /android|mobile/i.test(ua) ||
    (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

  const style = document.createElement('style');
  style.textContent = `
    #pwaWrap {
      position: fixed;
      z-index: 980;
      top: var(--nav-h, 64px);
      right: 24px;
      height: 48px;
      display: flex;
      align-items: center;
      font-family: var(--ff, 'Plus Jakarta Sans', sans-serif);
    }
    #pwaToggle {
      display: grid;
      place-items: center;
      width: 34px;
      height: 34px;
      border: 1px solid var(--border, #e8e4dc);
      border-radius: 10px;
      background: var(--surface, #fff);
      color: var(--text2, #6b6560);
      box-shadow: 0 2px 8px rgba(26,24,20,.05);
      cursor: pointer;
      transition: color .2s, border-color .2s, background .2s;
    }
    #pwaToggle:hover, #pwaWrap.open #pwaToggle {
      color: var(--accent, #2d5be3);
      border-color: var(--border2, #d4cfc5);
      background: var(--bg, #f7f6f3);
    }
    #pwaToggle i { transition: transform .2s ease; }
    #pwaWrap.open #pwaToggle i { transform: rotate(180deg); }
    #pwaMenu {
      display: none;
      position: absolute;
      top: calc(100% + 2px);
      right: 0;
      width: 208px;
      padding: 5px;
      border: 1px solid var(--border, #e8e4dc);
      border-radius: 10px;
      background: var(--surface, #fff);
      box-shadow: 0 8px 24px rgba(26,24,20,.1);
    }
    #pwaWrap.open #pwaMenu { display: block; }
    #pwaMenu button {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      padding: 10px;
      border: 0;
      border-radius: 7px;
      background: transparent;
      color: var(--text, #1a1814);
      font: 500 .76rem var(--ff, 'Plus Jakarta Sans', sans-serif);
      text-align: left;
      cursor: pointer;
    }
    #pwaMenu button i { width: 16px; color: var(--accent, #2d5be3); text-align: center; }
    #pwaMenu button:hover { background: var(--al, #e8eeff); }
    #pwaTip {
      display: none;
      margin: 5px 5px 2px;
      padding: 10px;
      border-top: 1px solid var(--border, #e8e4dc);
      color: var(--text2, #6b6560);
      font-size: .72rem;
      line-height: 1.55;
    }
    #pwaTip.show { display: block; }
    #pwaTip b { color: var(--text, #1a1814); }
    @media (max-width: 600px) {
      #pwaWrap {
        top: calc(var(--nav-h, 64px) + 54px);
        right: 12px;
        left: auto;
        height: auto;
      }
      #pwaMenu { top: calc(100% + 6px); }
    }
  `;
  document.head.appendChild(style);

  const wrap = document.createElement('div');
  wrap.id = 'pwaWrap';
  wrap.innerHTML =
    '<button id="pwaToggle" type="button" aria-label="Pilihan install aplikasi" aria-haspopup="menu" aria-expanded="false"><i class="fas fa-arrow-down"></i></button>' +
    '<div id="pwaMenu" role="menu" aria-label="Pilihan pemasangan portofolio">' +
    '<button id="pwaInstallItem" type="button" role="menuitem"><i class="fas fa-download"></i><span>Install aplikasi</span></button>' +
    '<button id="pwaHowItem" type="button" role="menuitem"><i class="fas fa-circle-info"></i><span>Cara install</span></button>' +
    '<div id="pwaTip"></div>' +
    '</div>';
  document.body.appendChild(wrap);

  const toggle = document.getElementById('pwaToggle');
  const tip = document.getElementById('pwaTip');
  const installItem = document.getElementById('pwaInstallItem');
  let deferred = null;

  function instructions() {
    if (isIOS) {
      return '<b>Pasang di iPhone:</b><br>Buka lewat Safari, tekan <b>Bagikan</b>, pilih <b>Tambah ke Layar Utama</b>, lalu tekan <b>Tambah</b>.';
    }
    if (isMobile) {
      return '<b>Pasang di Android:</b><br>Buka menu ikon tiga titik di Chrome, pilih <b>Install app</b> atau <b>Tambahkan ke layar utama</b>, lalu tekan <b>Install</b>.';
    }
    return '<b>Pasang di komputer:</b><br>Di Chrome atau Edge, buka menu browser lalu pilih <b>Install aplikasi</b> atau <b>Install this site as an app</b>.';
  }

  function openMenu() {
    wrap.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
  }
  function closeMenu() {
    wrap.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    tip.classList.remove('show');
  }
  function showInstructions() {
    tip.innerHTML = instructions();
    tip.classList.add('show');
    openMenu();
  }

  toggle.addEventListener('click', function () {
    if (wrap.classList.contains('open')) closeMenu();
    else openMenu();
  });

  installItem.addEventListener('click', function () {
    if (!deferred) {
      showInstructions();
      return;
    }
    deferred.prompt();
    deferred.userChoice.then(function () {
      deferred = null;
    });
  });

  document.getElementById('pwaHowItem').addEventListener('click', showInstructions);

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
  });
  window.addEventListener('appinstalled', function () {
    deferred = null;
    wrap.remove();
  });
  document.addEventListener('click', function (e) {
    if (!wrap.contains(e.target)) closeMenu();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });
})();
