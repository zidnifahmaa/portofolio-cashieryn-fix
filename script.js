(() => {
  // 1. Scroll-aware Navbar (swaps logo.svg -> LogoWithText.svg like Gonceng) & Hero Parallax Blobs
  const nav = document.getElementById('site-nav');
  const navLogo = document.getElementById('nav-logo-img');
  const blob1 = document.querySelector('.hero-blob-1');
  const blob2 = document.querySelector('.hero-blob-2');
  const navAnchors = document.querySelectorAll('.nav-links a');
  const sections = Array.from(document.querySelectorAll('section[id]'));

  let ticking = false;
  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    const isScrolled = y > 36;
    if (nav) {
      nav.classList.toggle('scrolled', isScrolled);
    }
    if (navLogo) {
      const wantSrc = isScrolled ? 'assets/LogoWithText.svg' : 'assets/logo.svg';
      if (navLogo.getAttribute('src') !== wantSrc) {
        navLogo.setAttribute('src', wantSrc);
        navLogo.style.height = isScrolled ? '40px' : '40px';
      }
    }
    if (blob1 && y < 1200) {
      blob1.style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
    }
    if (blob2 && y < 1200) {
      blob2.style.transform = `translate3d(0, ${-y * 0.16}px, 0)`;
    }

    const probeY = y + 160;
    let activeId = '';
    for (const sec of sections) {
      if (sec.offsetTop <= probeY) activeId = sec.id;
    }
    navAnchors.forEach((a) => {
      const href = a.getAttribute('href') || '';
      a.classList.toggle('active', href === `#${activeId}`);
    });
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
  onScroll();

  // 2. Mobile Menu Drawer
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? '✕' : '☰';
    });
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = '☰';
      });
    });
  }

  // 3. Scroll-Reveal Animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // 4. Live Figma Canvas Section Jump Switcher (Section 3.3 live Figma node focus)
  const canvasFrame = document.getElementById('live-canvas-embed');
  const nodeBtns = document.querySelectorAll('[data-figma-node]');
  nodeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nodeId = btn.getAttribute('data-figma-node');
      nodeBtns.forEach((b) => b.classList.toggle('active', b === btn));
      if (canvasFrame && nodeId) {
        canvasFrame.src = `https://embed.figma.com/design/CLqol2wwkQ0I2tN4CburuG/254311042_Muhammad-Zidni-Fahma-Nabbaha?node-id=${nodeId}&embed-host=share`;
      }
    });
  });

  // 5. Interactive Main Scenario Walkthrough (Panduan UAS B.5 — using fresh v2 mockups)
  const scenarioSteps = [
    {
      code: 'Tahap 1 · 04.01 Dasbor & Laba Otomatis Pemilik',
      title: 'Pantauan Omzet, Stok Kritis & Laba Otomatis (Jual − Modal)',
      img: 'assets/hero-1-dasbor.svg',
      desc: 'Pemilik Usaha masuk menggunakan PIN 4 digit dan langsung melihat Omzet harian (Rp 3.730.000), Pengeluaran (Rp 520.000), 6 stok hampir habis, serta Kartu Laba Otomatis yang menyajikan Laba Kotor (Rp 1.640.000) dan Laba Bersih (Rp 1.120.000).',
      rationale: 'Alasan Keputusan Desain: Menjawab langsung sticky note ideasi HMW 10 — pelaku UMKM dapat melihat keuntungan riil dari selisih harga jual dan modal barang tanpa harus menghitung rumus akuntansi manual.'
    },
    {
      code: 'Tahap 2 · 05.10 Pemisahan Dana Toko vs Uang Pribadi',
      title: 'Pencatatan Pengeluaran Operasional Terpisah dari Uang Pribadi',
      img: 'assets/hero-3-dana.svg',
      desc: 'Ketika pemilik mencatat pengeluaran Listrik Rp 350.000 atau menambah modal dari kantong sendiri, segmented control memisahkan tegas Dana Toko dari Uang Pribadi disertai banner konfirmasi hijau "✓ Pencatatan dana toko berhasil disimpan".',
      rationale: 'Alasan Keputusan Desain: Mencegah modal pribadi pemilik ikut terhitung sebagai pendapatan/pengeluaran toko yang selama ini menyebabkan perhitungan laba rugi UMKM bias.'
    },
    {
      code: 'Tahap 3 · 10.16 Transaksi Kasir 1 Layar & Potong Stok Real-Time',
      title: 'Kasir Cepat, Kalkulator Kembalian, & Proteksi Pop-up',
      img: 'assets/hero-2-kasir.svg',
      desc: 'Kasir melayani pembelian 3 barang (Rp 117.000) dengan indikator stok otomatis ("Stok 24 jadi 23"), memilih chip Tunai Rp 150.000 (Kembalian otomatis Rp 33.000), dilengkapi Pop-up Konfirmasi Hapus serta Pop-up Blokir jika uang kurang.',
      rationale: 'Alasan Keputusan Desain: Menyatukan seluruh aksi kasir dalam 1 layar dengan tinggi tombol >= 48 px untuk memangkas waktu antrean sekaligus mencegah salah tekan dan salah kembalian.'
    },
    {
      code: 'Tahap 4 · 12.01 Rekonsiliasi Selisih Tutup Kasir',
      title: 'Pencocokan Uang Tunai Fisik di Laci vs Catatan Sistem',
      img: 'assets/hero-4-tutup-kasir.svg',
      desc: 'Saat tutup shift, kasir menginput hasil hitung fisik laci (Rp 1.230.000). Sistem otomatis mendeteksi selisih −Rp 20.000 terhadap tunai seharusnya (Rp 1.250.000), menyediakan tombol Hitung Ulang, dan mewajibkan pengisian alasan selisih.',
      rationale: 'Alasan Keputusan Desain: Menghilangkan rasa saling curiga pemilik–kasir (HMW 9) karena uang non-tunai (QRIS/Transfer) dipisahkan dari laci fisik dan setiap selisih tercatat transparan.'
    }
  ];

  const stepBtnsWrap = document.getElementById('scenario-steps-nav');
  const scImg = document.getElementById('scenario-img');
  const scPhoneBtn = document.getElementById('scenario-phone-btn');
  const scCode = document.getElementById('scenario-code');
  const scTitle = document.getElementById('scenario-title');
  const scDesc = document.getElementById('scenario-desc');
  const scRat = document.getElementById('scenario-rationale');

  function renderScenario(idx) {
    const s = scenarioSteps[idx];
    if (!s || !scImg) return;
    scImg.src = s.img;
    scImg.alt = s.title;
    if (scPhoneBtn) {
      scPhoneBtn.setAttribute('data-lightbox', s.img);
      scPhoneBtn.setAttribute('data-caption', `${s.code} — ${s.title}`);
    }
    scCode.textContent = s.code;
    scTitle.textContent = s.title;
    scDesc.textContent = s.desc;
    scRat.textContent = s.rationale;
    if (stepBtnsWrap) {
      Array.from(stepBtnsWrap.children).forEach((b, i) => b.classList.toggle('active', i === idx));
    }
  }

  if (stepBtnsWrap) {
    scenarioSteps.forEach((st, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'step-btn' + (idx === 0 ? ' active' : '');
      b.textContent = st.code.split('·')[1].trim();
      b.addEventListener('click', () => renderScenario(idx));
      stepBtnsWrap.appendChild(b);
    });
    renderScenario(0);
  }

  // 6. Lightbox Modal with Zoom
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-caption');
  const lbPct = document.getElementById('lb-zoom-pct');
  let zoom = 1;

  function applyZoom() {
    if (lbImg) lbImg.style.transform = `scale(${zoom})`;
    if (lbPct) lbPct.textContent = `${Math.round(zoom * 100)}%`;
  }

  function openLightbox(src, caption) {
    if (!lb || !lbImg) return;
    zoom = 1;
    applyZoom();
    lbImg.src = src;
    lbImg.alt = caption || 'Pratinjau layar Cashieryn';
    if (lbCap) lbCap.textContent = caption || '';
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lb) return;
    lb.hidden = true;
    if (lbImg) lbImg.src = '';
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-lightbox]');
    if (trigger) {
      openLightbox(trigger.getAttribute('data-lightbox'), trigger.getAttribute('data-caption'));
      return;
    }
    if (e.target === lb) closeLightbox();
  });

  const zIn = document.getElementById('lb-zoom-in');
  const zOut = document.getElementById('lb-zoom-out');
  const zReset = document.getElementById('lb-reset');
  const zClose = document.getElementById('lb-close');

  if (zIn) zIn.addEventListener('click', () => { zoom = Math.min(3, zoom + 0.25); applyZoom(); });
  if (zOut) zOut.addEventListener('click', () => { zoom = Math.max(0.5, zoom - 0.25); applyZoom(); });
  if (zReset) zReset.addEventListener('click', () => { zoom = 1; applyZoom(); });
  if (zClose) zClose.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lb && !lb.hidden) closeLightbox();
  });
})();
