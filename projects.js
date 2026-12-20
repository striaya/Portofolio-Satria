// Project: kartu dari data, popup detail, dan daftar yang bisa di-scroll.
// 5 project pertama tampil penuh. Sisanya muncul saat daftar di-scroll (di HP: lewat tombol).
// Untuk mengubah atau menambah project, cukup edit daftar PROJECTS di bawah.
(function () {
  const pg = document.getElementById('pg');
  if (!pg) return;

  const LIMIT = 5; // jumlah project yang langsung tampil
  const GITHUB = 'https://github.com/striaya'; // dipakai kalau sebuah project belum punya link repo sendiri

  const G_BLUE = 'linear-gradient(135deg, #dde8ff, #c5d4f8)';
  const G_CREAM = 'linear-gradient(135deg, #fdf0e8, #f5dcc8)';
  const G_GREEN = 'linear-gradient(135deg, #e3f4ea, #c9e8d6)';
  const G_LILAC = 'linear-gradient(135deg, #ece8fd, #d8d0f8)';

  // ---------- DATA PROJECT ----------
  // cat      : 'web' (website) | 'app' (web application) | 'design' (UI design)
  // label    : tulisan kecil di atas judul
  // title    : judul project
  // tag      : (opsional) lencana kecil, misalnya 'Terbaru'
  // img      : (opsional) nama file gambar. Kalau kosong, dipakai icon
  // icon     : icon Font Awesome (dipakai kalau img kosong)
  // bg       : warna latar gambar
  // short    : deskripsi singkat di kartu
  // about    : paragraf penjelasan di popup
  // features : daftar fitur di popup (boleh dikosongkan)
  // stack    : daftar teknologi
  // demo     : (opsional) link demo / website yang sudah online
  // repo     : (opsional) link GitHub project. Kalau kosong, dipakai link profil GitHub
  const PROJECTS = [
    {
      cat: 'app',
      label: 'Web Application · E-commerce',
      title: 'Ducati',
      img: '/images/ducati.png',
      gallery: [
        'images/ducati-gallery/ducati-1.png',
        'images/ducati-gallery/ducati-2.png',
        'images/ducati-gallery/ducati-3.png',
        'images/ducati-gallery/ducati-4.png',
        'images/ducati-gallery/ducati-5.png',
        'images/ducati-gallery/ducati-6.png',
        'images/ducati-gallery/ducati-7.png',
      ],
      bg: G_BLUE,
      short:
        'Membangun website e-commerce Ducati dengan tampilan yang elegan, modern, dan berkelas. Website dirancang untuk menampilkan lini motor Ducati secara eksklusif dengan desain yang responsif, cepat, dan nyaman diakses di berbagai perangkat.',
      about: [
        'Membangun website e-commerce Ducati dengan tampilan yang elegan, modern, dan berkelas. Website dirancang untuk menampilkan lini motor Ducati secara eksklusif dengan desain yang responsif, cepat, dan nyaman diakses di berbagai perangkat.',
        'Project ini dikerjakan sebagai tugas sekolah, memakai Laravel dengan tampilan Blade dan database MySQL.',
      ],
      features: [
        'Tampilan elegan, modern, dan berkelas',
        'Menampilkan lini motor Ducati secara eksklusif',
        'Desain responsif dan nyaman diakses di berbagai perangkat',
      ],
      stack: ['Blade', 'Laravel', 'JavaScript', 'PHP', 'MySQL'],
    },
    {
      cat: 'app',
      label: 'Web Application · Manajemen',
      title: 'Parkir Warung Woenak — Management System',
      img: '/images/parkir.png',
      bg: G_CREAM,
      short:
        'Website sistem parkir untuk mencatat kendaraan masuk dan keluar, mengelola data parkir, serta menampilkan laporan parkir secara digital agar pengelolaan parkir warung lebih rapi dan efisien.',
      about: [
        'Website sistem parkir untuk mencatat kendaraan masuk dan keluar, mengelola data parkir, serta menampilkan laporan parkir secara digital agar pengelolaan parkir warung lebih rapi dan efisien.',
      ],
      features: [
        'Mencatat kendaraan masuk dan keluar',
        'Mengelola data parkir',
        'Menampilkan laporan parkir secara digital',
        'Pengelolaan parkir warung jadi lebih rapi dan efisien',
      ],
      stack: ['Laravel', 'React', 'PHP', 'JavaScript', 'MySQL'],
    },
    {
      cat: 'app',
      label: 'Web Application · IoT',
      title: 'Aplikasi Sertifikasi',
      img: '/images/apksertifikasi.png',
      gallery: [
        'images/sertifikasi-gallery/sertifikasi-1.png',
        'images/sertifikasi-gallery/sertifikasi-2.png',
        'images/sertifikasi-gallery/sertifikasi-3.png',
        'images/sertifikasi-gallery/sertifikasi-4.png',
        'images/sertifikasi-gallery/sertifikasi-5.png',
        'images/sertifikasi-gallery/sertifikasi-6.png',
      ],
      bg: G_CREAM,
      short:
        'Web application untuk mencatat kehadiran secara otomatis menggunakan kartu RFID. Data absensi langsung tersimpan ke database dan dapat dilihat melalui dashboard admin lengkap dengan rekap kehadiran dan laporan.',
      about: [
        'Web application untuk mencatat kehadiran secara otomatis menggunakan kartu RFID. Data absensi langsung tersimpan ke database dan dapat dilihat melalui dashboard admin lengkap dengan rekap kehadiran dan laporan.',
      ],
      features: [
        'Mencatat kehadiran otomatis lewat kartu RFID',
        'Data absensi langsung tersimpan ke database',
        'Dashboard admin dengan rekap kehadiran dan laporan',
      ],
      stack: ['PHP', 'MySQL', 'RFID Module'],
    },
    {
      cat: 'design',
      label: 'UI Design · Figma',
      title: 'Food Ordering App — McD Concept',
      img: '/images/figma.png',
      bg: G_CREAM,
      short:
        'Desain UI aplikasi pemesanan makanan bertema McDonald\'s dengan tampilan modern dan user-friendly. Menampilkan halaman menu, detail produk, keranjang pesanan, dan proses checkout untuk memudahkan pengguna memesan makanan secara cepat.',
      about: [
        'Desain UI aplikasi pemesanan makanan bertema McDonald\'s dengan tampilan modern dan user-friendly. Menampilkan halaman menu, detail produk, keranjang pesanan, dan proses checkout untuk memudahkan pengguna memesan makanan secara cepat.',
      ],
      features: [
        'Halaman menu',
        'Halaman detail produk',
        'Keranjang pesanan',
        'Proses checkout yang cepat',
      ],
      stack: ['Figma', 'UI/UX Design'],
    },
    {
      cat: 'web',
      label: 'Landing Page',
      title: 'UMKM Nasi Pecel',
      img: '/images/nasipecel.png',
      bg: G_CREAM,
      short: 'Landing page untuk UMKM Nasi Pecel — membuat website untuk UMKM. Responsif, SEO-friendly, katalog produk.',
      about: ['Landing page untuk UMKM Nasi Pecel — membuat website untuk UMKM. Responsif, SEO-friendly, katalog produk.'],
      features: ['Tampilan responsif', 'Ramah SEO', 'Katalog produk'],
      stack: ['React', 'JavaScript'],
    },

    // ---------- project 6 sampai 10: muncul saat daftar di-scroll ----------
    {
      cat: 'web',
      label: 'Website',
      title: 'Catret',
      img: 'images/catret.png',
      bg: G_LILAC,
      short:
        'Website Catret menampilkan kucing dengan gaya editorial yang tenang dan elegan. Halamannya memakai foto besar, teks yang rapi, serta menu untuk koleksi, cerita, jurnal, dan kontak.',
      about: [
        'Catret adalah website bertema kucing dengan tampilan editorial. Halaman utamanya memadukan foto kucing berukuran besar, teks singkat, dan navigasi yang sederhana.',
        'Desainnya memakai latar gelap dan aksen merah agar konten tetap terlihat jelas dan punya karakter.',
      ],
      features: [
        'Halaman utama dengan foto kucing berukuran besar',
        'Navigasi koleksi, cerita, jurnal, dan kontak',
        'Tampilan editorial dengan latar gelap dan aksen merah',
      ],
      stack: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      cat: 'web',
      label: 'Website · E-commerce Fashion',
      title: 'Elegance',
      img: 'images/elegance.png',
      bg: G_BLUE,
      short:
        'Website toko fashion dengan tampilan bersih dan elegan. Pengunjung bisa melihat koleksi terbaru, mengenal toko, lalu masuk atau mendaftar akun.',
      about: [
        'Elegance adalah website e-commerce fashion. Halaman berandanya menampilkan koleksi terbaru, pilihan untuk menjelajahi koleksi, serta menu tentang toko dan kontak.',
        'Tampilan menggunakan warna terang, tipografi serif, dan aksen cokelat untuk memberi kesan rapi dan elegan. Tersedia juga tombol masuk dan daftar.',
      ],
      features: [
        'Beranda dengan sorotan koleksi terbaru',
        'Menu Beranda, Koleksi, Tentang, dan Kontak',
        'Tombol masuk dan daftar akun',
        'Tata letak yang menonjolkan foto produk',
      ],
      stack: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      cat: 'app',
      label: 'Web Application · Game',
      title: 'Game Ular',
      icon: 'fa-gamepad',
      bg: G_GREEN,
      short: 'Game ular klasik yang dibuat dengan JavaScript.',
      about: ['Game ular klasik yang dibuat dengan JavaScript. Kode lengkapnya ada di GitHub.'],
      features: [],
      stack: ['JavaScript'],
      repo: 'https://github.com/striaya/GameUlar-JavaScript',
    },
    {
      cat: 'app',
      label: 'Web Application · Uji Kompetensi',
      title: 'Aplikasi Pengelolaan Data Peserta Sertifikasi',
      icon: 'fa-id-card',
      bg: G_CREAM,
      short:
        'Aplikasi web untuk mengelola data peserta sertifikasi, dibuat sebagai bagian dari uji kompetensi Junior Web Developer. API dan tampilan Blade dalam satu project Laravel.',
      about: [
        'Aplikasi web untuk mengelola data peserta sertifikasi, dibuat sebagai bagian dari uji kompetensi Junior Web Developer. Backend API dan tampilan Blade dikerjakan dalam satu project Laravel.',
        'Tampilannya dibuat putih, elegan, dan simpel. Data diisi langsung lewat aplikasi, dan seeder hanya membuat akun admin.',
      ],
      features: [
        'API Laravel (route dan controller) yang sudah diuji di Postman',
        'Frontend Blade dengan tampilan putih, elegan, dan simpel',
        'Tanpa data dummy, data diisi lewat aplikasi',
        'Database MySQL',
      ],
      stack: ['Laravel', 'Blade', 'PHP', 'MySQL', 'REST API'],
      repo: 'https://github.com/striaya/ApkSertifikasi-Blade',
    },
    {
      cat: 'app',
      label: 'Web Application · Chatbot',
      title: 'Chatbot Tanya Satria',
      icon: 'fa-comment-dots',
      bg: G_LILAC,
      short:
        'Asisten otomatis di website ini yang menjawab pertanyaan seputar skill, project, pengalaman, dan kontak, tanpa AI dan tanpa API key.',
      about: [
        'Chatbot ini berjalan sepenuhnya di browser. Ia mencocokkan kata kunci pertanyaan pengunjung dengan jawaban yang sudah disiapkan, jadi jawabannya selalu akurat dan tidak membutuhkan biaya server.',
      ],
      features: [
        'Toleran terhadap typo kecil',
        'Tombol pertanyaan cepat dan tombol menuju bagian website',
        'Berjalan tanpa server dan tanpa API key',
      ],
      stack: ['JavaScript', 'CSS'],
    },
  ];

  // ---------- helper ----------
  function mk(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  // ---------- CSS ----------
  const style = document.createElement('style');
  style.textContent = `
    #projects #pg { position: relative; }
    #projects .pwrap { position: relative; }

    /* daftar yang bisa di-scroll, scrollbar disembunyikan */
    #projects .pscroll {
      margin: -8px -14px;
      padding: 8px 14px 10px;
      overflow-y: auto;
      overflow-x: hidden;
      scrollbar-width: none;
      -ms-overflow-style: none;
    }
    #projects .pscroll::-webkit-scrollbar { display: none; width: 0; height: 0; }

    #projects .pc { cursor: pointer; }
    #projects .pc:focus-visible { outline: 2px solid var(--accent, #2d5be3); outline-offset: 3px; }
    #projects .pc.pf-hidden { display: none !important; }
    #projects .pwrap.pcollapsed .pc.p-extra { display: none; }
    #projects .povb { border: 0; cursor: pointer; }
    #projects .pdet {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: 14px;
      font-size: 0.72rem;
      font-weight: 600;
      color: var(--accent, #2d5be3);
    }
    #projects .pdet i { font-size: 0.65rem; transition: transform 0.2s; }
    #projects .pc:hover .pdet i { transform: translateX(3px); }

    /* petunjuk scroll (laptop) */
    #projects .phint {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      margin-top: 16px;
      font-size: 0.74rem;
      font-weight: 600;
      letter-spacing: 0.02em;
      color: var(--text3, #b0aa9f);
      transition: opacity 0.3s;
    }
    #projects .phint.hidden { display: none; }
    #projects .phint.off { opacity: 0; pointer-events: none; }
    #projects .phint i {
      color: var(--accent, #2d5be3);
      animation: phBounce 1.6s ease-in-out infinite;
    }
    @keyframes phBounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(4px); }
    }

    /* tombol "tampilkan lainnya" (HP) */
    #projects .pmorebtn { display: none; margin: 22px auto 0; }
    #projects .pmorebtn i { margin-left: 8px; font-size: 0.7rem; transition: transform 0.2s; }
    #projects .pmorebtn.open i { transform: rotate(180deg); }

    /* ---------- popup detail ---------- */
    #pmOv {
      position: fixed;
      inset: 0;
      z-index: 10050;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(26, 24, 20, 0.55);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      font-family: var(--ff, 'Plus Jakarta Sans', sans-serif);
    }
    #pmOv.open { display: flex; animation: pmFade 0.2s ease; }
    @keyframes pmFade { from { opacity: 0; } to { opacity: 1; } }
    #pmOv .pm-box {
      position: relative;
      width: 100%;
      max-width: 720px;
      max-height: 90vh;
      max-height: min(90dvh, 820px);
      display: flex;
      flex-direction: column;
      background: var(--surface, #fff);
      border: 1.5px solid var(--border, #e8e4dc);
      border-radius: 14px;
      overflow: hidden;
      box-shadow: 0 24px 70px rgba(0, 0, 0, 0.25);
      animation: pmUp 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    @keyframes pmUp {
      from { opacity: 0; transform: translateY(18px) scale(0.98); }
      to { opacity: 1; transform: none; }
    }
    #pmOv .pm-close {
      position: absolute;
      top: 12px;
      right: 12px;
      z-index: 2;
      width: 34px;
      height: 34px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1.5px solid var(--border, #e8e4dc);
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.92);
      color: var(--text, #1a1814);
      font-size: 0.82rem;
      cursor: pointer;
      transition: 0.2s;
    }
    #pmOv .pm-close:hover { background: #fff; transform: scale(1.06); }
    #pmOv .pm-scroll {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      overscroll-behavior: contain;
    }
    #pmOv .pm-img {
      height: 220px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
    }
    #pmOv .pm-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
    #pmOv .pm-gallery { position: absolute; inset: 0; }
    #pmOv .pm-gallery img { position: absolute; inset: 0; opacity: 0; transition: opacity .65s ease; }
    #pmOv .pm-gallery img.active { opacity: 1; }
    #pmOv .pm-gallery-control { position: absolute; z-index: 2; top: 50%; transform: translateY(-50%); width: 36px; height: 36px; border: 0; border-radius: 50%; color: #fff; background: rgba(0,0,0,.55); cursor: pointer; }
    #pmOv .pm-gallery-control:hover { background: var(--accent, #2d5be3); }
    #pmOv .pm-gallery-prev { left: 12px; }
    #pmOv .pm-gallery-next { right: 12px; }
    #pmOv .pm-img i { font-size: 3.4rem; opacity: 0.55; }
    #pmOv .pm-body { padding: 24px 26px 6px; }
    #pmOv .pm-cat {
      font-size: 0.7rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--accent, #2d5be3);
    }
    #pmOv .pm-title {
      margin: 6px 0 14px;
      font-family: var(--ffs, 'Lora', serif);
      font-size: 1.6rem;
      font-weight: 400;
      line-height: 1.25;
      color: var(--text, #1a1814);
    }
    #pmOv .pm-body p {
      margin-bottom: 10px;
      font-size: 0.9rem;
      line-height: 1.85;
      color: var(--text2, #6b6560);
    }
    #pmOv .pm-sec {
      margin: 22px 0 10px;
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.13em;
      text-transform: uppercase;
      color: var(--text3, #b0aa9f);
    }
    #pmOv .pm-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    #pmOv .pm-list li {
      position: relative;
      padding-left: 16px;
      font-size: 0.86rem;
      line-height: 1.6;
      color: var(--text2, #6b6560);
    }
    #pmOv .pm-list li::before {
      content: "";
      position: absolute;
      left: 0;
      top: 10px;
      width: 5px;
      height: 1.5px;
      border-radius: 1px;
      background: var(--accent, #2d5be3);
    }
    #pmOv .pm-stack { display: flex; flex-wrap: wrap; gap: 6px; }
    #pmOv .pm-stack span {
      padding: 4px 12px;
      border-radius: 100px;
      background: var(--al, #e8eeff);
      font-size: 0.72rem;
      font-weight: 600;
      color: var(--accent, #2d5be3);
    }
    #pmOv .pm-links { display: flex; flex-wrap: wrap; gap: 10px; margin: 26px 0 22px; }
    #pmOv .pm-links .btn i { margin-right: 7px; }
    #pmOv .pm-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 16px;
      border-top: 1px solid var(--border, #e8e4dc);
      background: var(--bg2, #f0ede8);
    }
    #pmOv .pm-nav { display: flex; gap: 6px; }
    #pmOv .pm-nav button {
      width: 34px;
      height: 34px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1.5px solid var(--border2, #d4cfc5);
      border-radius: 50%;
      background: var(--surface, #fff);
      color: var(--accent, #2d5be3);
      font-size: 0.75rem;
      cursor: pointer;
      transition: 0.2s;
    }
    #pmOv .pm-nav button:hover { background: var(--al, #e8eeff); border-color: var(--accent, #2d5be3); }
    #pmOv .pm-count { font-size: 0.72rem; font-weight: 500; color: var(--text3, #b0aa9f); }

    @media (max-width: 600px) {
      #pmOv { align-items: flex-end; padding: 0; }
      #pmOv .pm-box {
        max-width: none;
        max-height: 92vh;
        max-height: 92dvh;
        border-radius: 16px 16px 0 0;
        border-bottom: 0;
        animation: pmSheet 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      @keyframes pmSheet { from { transform: translateY(100%); } to { transform: none; } }
      #pmOv .pm-img { height: 170px; }
      #pmOv .pm-body { padding: 20px 18px 4px; }
      #pmOv .pm-title { font-size: 1.35rem; }
      #pmOv .pm-foot { padding-bottom: calc(10px + env(safe-area-inset-bottom, 0px)); }
    }
  `;
  document.head.appendChild(style);

  // ---------- kartu ----------
  function linkBtn(href, iconCls, label) {
    const a = mk('a', 'povb');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', label);
    a.appendChild(mk('i', iconCls));
    return a;
  }

  function buildCard(p, i) {
    const card = mk('div', 'pc' + (i === 0 ? ' feat' : ''));
    card.dataset.c = p.cat;
    card.dataset.i = String(i);
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-haspopup', 'dialog');
    card.setAttribute('aria-label', 'Lihat detail ' + p.title);

    const pimg = mk('div', 'pimg');
    pimg.style.background = p.bg;
    if (p.img) {
      const im = mk('img', 'picon');
      im.src = p.img;
      im.alt = p.title;
      pimg.appendChild(im);
    } else {
      const ic = mk('i', 'fas ' + p.icon);
      ic.style.color = '#2d5be3';
      pimg.appendChild(ic);
    }

    const pov = mk('div', 'pov');
    const eye = mk('span', 'povb');
    eye.appendChild(mk('i', 'fas fa-expand'));
    pov.appendChild(eye);
    if (p.demo) pov.appendChild(linkBtn(p.demo, 'fas fa-external-link-alt', 'Buka demo'));
    pov.appendChild(linkBtn(p.repo || GITHUB, 'fab fa-github', 'Buka GitHub'));
    pimg.appendChild(pov);

    const pb = mk('div', 'pb');
    if (p.tag) pb.appendChild(mk('div', 'ftag', p.tag));
    pb.appendChild(mk('div', 'pcat', p.label));
    pb.appendChild(mk('div', 'pname', p.title));
    pb.appendChild(mk('p', 'pdesc', p.short));
    const stack = mk('div', 'pstack');
    p.stack.slice(0, 5).forEach(function (s) {
      stack.appendChild(mk('span', 'sb', s));
    });
    pb.appendChild(stack);
    const det = mk('div', 'pdet');
    det.appendChild(document.createTextNode('Lihat detail'));
    det.appendChild(mk('i', 'fas fa-arrow-right'));
    pb.appendChild(det);

    card.appendChild(pimg);
    card.appendChild(pb);
    return card;
  }

  const cards = [];
  pg.innerHTML = ''; // menggantikan kartu statis lama di index.html
  PROJECTS.forEach(function (p, i) {
    const c = buildCard(p, i);
    cards.push(c);
    pg.appendChild(c);
  });

  // ---------- pembungkus daftar yang bisa di-scroll ----------
  const wrap = mk('div', 'pwrap');
  const scroller = mk('div', 'pscroll');
  pg.parentNode.insertBefore(wrap, pg);
  scroller.appendChild(pg);
  wrap.appendChild(scroller);

  const hint = mk('div', 'phint hidden');
  hint.appendChild(mk('i', 'fas fa-chevron-down'));
  const hintText = mk('span');
  hint.appendChild(hintText);
  wrap.appendChild(hint);

  const moreBtn = mk('button', 'btn bg pmorebtn');
  moreBtn.type = 'button';
  const moreText = mk('span');
  moreBtn.appendChild(moreText);
  moreBtn.appendChild(mk('i', 'fas fa-chevron-down'));
  wrap.appendChild(moreBtn);

  let expanded = false;
  let currentCat = 'all';

  function updateHint() {
    const limited = scroller.style.height !== '';
    if (!limited) {
      hint.classList.add('hidden');
      return;
    }
    hint.classList.remove('hidden');
    const end = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 6;
    hint.classList.toggle('off', end);
  }
  scroller.addEventListener('scroll', updateHint, { passive: true });

  function layout() {
    const vis = cards.filter(function (c) {
      return !c.classList.contains('pf-hidden');
    });
    const mobile = window.innerWidth <= 820;

    // reset
    cards.forEach(function (c) {
      c.classList.remove('p-extra');
    });
    wrap.classList.remove('pcollapsed');
    scroller.style.height = '';
    moreBtn.style.display = 'none';

    if (vis.length <= LIMIT) {
      updateHint();
      return;
    }

    const extras = vis.length - LIMIT;

    if (mobile) {
      // HP: sisa project muncul lewat tombol (scroll di dalam daftar panjang akan menjebak scroll halaman)
      vis.forEach(function (c, i) {
        if (i >= LIMIT) c.classList.add('p-extra');
      });
      if (!expanded) wrap.classList.add('pcollapsed');
      moreBtn.style.display = 'block';
      moreBtn.classList.toggle('open', expanded);
      moreText.textContent = expanded ? 'Sembunyikan' : 'Tampilkan ' + extras + ' project lainnya';
      updateHint();
      return;
    }

    // laptop: tinggi daftar dipas sampai baris project ke-5, sisanya muncul saat di-scroll
    const fifth = vis[LIMIT - 1];
    let bottom = 0;
    vis.forEach(function (c) {
      if (c.offsetTop <= fifth.offsetTop + 2) bottom = Math.max(bottom, c.offsetTop + c.offsetHeight);
    });
    scroller.style.height = bottom + 18 + 'px';
    hintText.textContent = 'Scroll untuk melihat ' + extras + ' project lainnya';
    updateHint();
  }

  moreBtn.addEventListener('click', function () {
    expanded = !expanded;
    layout();
    if (!expanded) {
      const top = wrap.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  });

  let raf = 0;
  function schedule() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(layout);
  }
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(pg);
  schedule();

  // ---------- filter (menggantikan fungsi fp() lama: sekarang kartu yang tidak cocok disembunyikan) ----------
  window.fp = function (cat, btn) {
    document.querySelectorAll('.flt').forEach(function (b) {
      b.classList.remove('active');
    });
    if (btn) btn.classList.add('active');
    currentCat = cat;
    cards.forEach(function (c) {
      c.classList.toggle('pf-hidden', !(cat === 'all' || c.dataset.c === cat));
    });
    scroller.scrollTop = 0;
    layout();
  };

  // ---------- popup ----------
  const ov = mk('div');
  ov.id = 'pmOv';
  ov.setAttribute('aria-hidden', 'true');
  ov.innerHTML =
    '<div class="pm-box" role="dialog" aria-modal="true" aria-labelledby="pmTitle">' +
    '<button class="pm-close" id="pmClose" type="button" aria-label="Tutup"><i class="fas fa-times"></i></button>' +
    '<div class="pm-scroll" id="pmScroll">' +
    '<div class="pm-img" id="pmImg"></div>' +
    '<div class="pm-body">' +
    '<div class="pm-cat" id="pmCat"></div>' +
    '<h3 class="pm-title" id="pmTitle"></h3>' +
    '<div id="pmContent"></div>' +
    '</div>' +
    '</div>' +
    '<div class="pm-foot">' +
    '<div class="pm-nav">' +
    '<button id="pmPrev" type="button" aria-label="Project sebelumnya"><i class="fas fa-chevron-left"></i></button>' +
    '<button id="pmNext" type="button" aria-label="Project berikutnya"><i class="fas fa-chevron-right"></i></button>' +
    '</div>' +
    '<div class="pm-count" id="pmCount"></div>' +
    '</div>' +
    '</div>';
  document.body.appendChild(ov);

  const elClose = document.getElementById('pmClose');
  const elScroll = document.getElementById('pmScroll');
  const elImg = document.getElementById('pmImg');
  const elCat = document.getElementById('pmCat');
  const elTitle = document.getElementById('pmTitle');
  const elContent = document.getElementById('pmContent');
  const elCount = document.getElementById('pmCount');
  let galleryTimer = 0;
  let galleryIndex = 0;

  let idx = 0;
  let opener = null;
  let prevOverflow = '';

  function btnLink(href, cls, iconCls, text) {
    const a = mk('a', cls);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.appendChild(mk('i', iconCls));
    a.appendChild(document.createTextNode(text));
    return a;
  }

  function fillModal(i) {
    const p = PROJECTS[i];
    idx = i;
    clearInterval(galleryTimer);
    galleryTimer = 0;
    galleryIndex = 0;

    elImg.innerHTML = '';
    elImg.style.background = p.bg;
    if (p.gallery && p.gallery.length) {
      const track = mk('div', 'pm-gallery');
      p.gallery.forEach(function (src, n) {
        const im = document.createElement('img');
        im.src = src;
        im.alt = p.title + ' — screenshot ' + (n + 1);
        im.classList.toggle('active', n === 0);
        track.appendChild(im);
      });
      elImg.appendChild(track);
      if (p.gallery.length > 1) {
        const prev = mk('button', 'pm-gallery-control pm-gallery-prev');
        prev.type = 'button';
        prev.setAttribute('aria-label', 'Foto sebelumnya');
        prev.innerHTML = '<i class="fas fa-chevron-left"></i>';
        const next = mk('button', 'pm-gallery-control pm-gallery-next');
        next.type = 'button';
        next.setAttribute('aria-label', 'Foto berikutnya');
        next.innerHTML = '<i class="fas fa-chevron-right"></i>';
        elImg.appendChild(prev);
        elImg.appendChild(next);
        function showGalleryPhoto(step) {
          const slides = track.querySelectorAll('img');
          slides[galleryIndex].classList.remove('active');
          galleryIndex = (galleryIndex + step + slides.length) % slides.length;
          slides[galleryIndex].classList.add('active');
          clearInterval(galleryTimer);
          galleryTimer = setInterval(function () { showGalleryPhoto(1); }, 4000);
        }
        prev.addEventListener('click', function () { showGalleryPhoto(-1); });
        next.addEventListener('click', function () { showGalleryPhoto(1); });
        galleryTimer = setInterval(function () { showGalleryPhoto(1); }, 4000);
      }
    } else if (p.img) {
      const im = document.createElement('img');
      im.src = p.img;
      im.alt = p.title;
      elImg.appendChild(im);
    } else {
      const ic = mk('i', 'fas ' + p.icon);
      ic.style.color = '#2d5be3';
      elImg.appendChild(ic);
    }

    elCat.textContent = p.label;
    elTitle.textContent = p.title;
    elContent.innerHTML = '';

    (p.about && p.about.length ? p.about : [p.short]).forEach(function (t) {
      elContent.appendChild(mk('p', '', t));
    });

    if (p.features && p.features.length) {
      elContent.appendChild(mk('div', 'pm-sec', 'Fitur utama'));
      const ul = mk('ul', 'pm-list');
      p.features.forEach(function (f) {
        ul.appendChild(mk('li', '', f));
      });
      elContent.appendChild(ul);
    }

    if (p.stack && p.stack.length) {
      elContent.appendChild(mk('div', 'pm-sec', 'Teknologi yang dipakai'));
      const st = mk('div', 'pm-stack');
      p.stack.forEach(function (s) {
        st.appendChild(mk('span', '', s));
      });
      elContent.appendChild(st);
    }

    const links = mk('div', 'pm-links');
    if (p.demo) links.appendChild(btnLink(p.demo, 'btn bb', 'fas fa-external-link-alt', 'Lihat Demo'));
    links.appendChild(
      btnLink(p.repo || GITHUB, p.demo ? 'btn bg' : 'btn bb', 'fab fa-github', p.repo ? 'Source Code' : 'Lihat GitHub')
    );
    elContent.appendChild(links);

    elCount.textContent = i + 1 + ' / ' + PROJECTS.length;
    elScroll.scrollTop = 0;
  }

  function openModal(i, from) {
    opener = from || null;
    fillModal(i);
    prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    ov.classList.add('open');
    ov.setAttribute('aria-hidden', 'false');
    elClose.focus();
  }

  function closeModal() {
    clearInterval(galleryTimer);
    galleryTimer = 0;
    if (!ov.classList.contains('open')) return;
    ov.classList.remove('open');
    ov.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = prevOverflow;
    if (opener && opener.focus) {
      try {
        opener.focus({ preventScroll: true });
      } catch (e) {}
    }
  }

  function go(d) {
    fillModal((idx + d + PROJECTS.length) % PROJECTS.length);
  }

  elClose.addEventListener('click', closeModal);
  document.getElementById('pmPrev').addEventListener('click', function () {
    go(-1);
  });
  document.getElementById('pmNext').addEventListener('click', function () {
    go(1);
  });
  ov.addEventListener('click', function (e) {
    if (e.target === ov) closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if (!ov.classList.contains('open')) return;
    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === 'ArrowLeft') {
      go(-1);
    } else if (e.key === 'ArrowRight') {
      go(1);
    } else if (e.key === 'Tab') {
      const f = Array.prototype.filter.call(ov.querySelectorAll('button, a[href]'), function (el) {
        return !el.disabled && el.offsetParent !== null;
      });
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // klik kartu membuka popup (klik tombol link di atas gambar tetap membuka link-nya)
  pg.addEventListener('click', function (e) {
    if (e.target.closest('a.povb')) return;
    const card = e.target.closest('.pc');
    if (card) openModal(parseInt(card.dataset.i, 10), card);
  });
  pg.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (e.target.closest('a')) return;
    const card = e.target.closest('.pc');
    if (!card) return;
    e.preventDefault();
    openModal(parseInt(card.dataset.i, 10), card);
  });
})();
