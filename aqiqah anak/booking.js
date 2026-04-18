(function () {
  'use strict';
  const container = document.getElementById('view-booking');
  if (!container) return;
  const template = `
    <style>
      .t-wrapper {
        padding-top: var(--sp-12);
        padding-bottom: var(--sp-20);
        background: var(--cream);
        min-height: 100vh;
        position: relative;
        overflow: hidden;
        font-family: var(--ff-sans);
      }
      .t-bg-elements { position: absolute; inset: 0; pointer-events: none; z-index: 0; }
      .t-blob { position: absolute; border-radius: 50%; filter: blur(80px); opacity: 0.4; animation: t-float 12s ease-in-out infinite alternate; }
      .t-blob-1 { width: 400px; height: 400px; background: var(--gold-pale); top: -100px; left: -100px; }
      .t-blob-2 { width: 300px; height: 300px; background: var(--dusty-pink); bottom: 10%; right: -50px; animation-delay: -5s; }

      @keyframes t-float {
        0% { transform: translate(0, 0) scale(1); }
        100% { transform: translate(30px, 50px) scale(1.1); }
      }
      .t-header { position: relative; z-index: 1; text-align: center; margin-bottom: var(--sp-8); }
      .t-lead-text { max-width: 480px; margin: 16px auto 0; font-size: 0.95rem; line-height: 1.7; color: var(--text-soft); }
      
      .t-ticker-wrap {
        position: relative; z-index: 1; width: 100%; max-width: 520px; margin: 0 auto 24px;
        background: rgba(253, 247, 238, 0.6); border: 1px solid var(--gold-pale);
        border-radius: 100px; padding: 8px 16px; overflow: hidden; backdrop-filter: blur(4px);
        box-shadow: 0 4px 12px rgba(184, 144, 74, 0.05);
      }
      .t-ticker { display: flex; white-space: nowrap; animation: t-scrollTicker 25s linear infinite; }
      .t-ticker:hover { animation-play-state: paused; }
      .t-ticker-item { display: inline-flex; align-items: center; gap: 8px; margin-right: 32px; font-size: 0.8rem; color: var(--text-mid); }
      .t-ticker-item b { color: var(--gold); }
      .t-ticker-item img { width: 18px; height: 18px; object-fit: contain; } /* CSS untuk icon di ticker */
      @keyframes t-scrollTicker {
        0% { transform: translateX(100%); }
        100% { transform: translateX(-150%); }
      }
      
      .t-card {
        position: relative; z-index: 2; background: var(--cream); border: 1px solid var(--gold-pale);
        border-radius: 24px; padding: 32px 24px; max-width: 500px; margin: 0 auto;
        box-shadow: 0 20px 40px rgba(60,40,20,.06); transform-style: preserve-3d;
      }
      .t-group { margin-bottom: 24px; text-align: left; }
      .t-label { display: flex; justify-content: space-between; align-items: center; font-size: 0.85rem; font-weight: 600; color: var(--text-dark); margin-bottom: 10px; }
      .t-label-hint { font-size: 0.7rem; font-weight: 400; color: var(--text-muted); font-style: italic; }
      .t-input { width: 100%; padding: 16px; border: 1.5px solid var(--beige-dark); border-radius: 14px; background: var(--beige-light); font-family: inherit; font-size: 0.95rem; color: var(--text-dark); transition: all 0.3s ease; }
      .t-input:focus { outline: none; border-color: var(--gold); background: #fff; box-shadow: 0 0 0 4px rgba(184, 144, 74, 0.15); }
      
      .t-chips { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 16px; }
      .t-chip { background: #fff; border: 1.5px solid var(--beige-dark); border-radius: 14px; padding: 14px 10px; cursor: pointer; transition: all 0.2s ease; display: flex; flex-direction: column; align-items: center; gap: 6px; }
      .t-chip-icon img { width: 32px; height: 32px; object-fit: contain; } /* CSS untuk icon di pilihan nominal */
      .t-chip-price { font-weight: 600; color: var(--text-dark); font-size: 0.95rem; }
      .t-chip-desc { font-size: 0.7rem; color: var(--text-soft); }
      .t-chip:hover { border-color: var(--gold-light); transform: translateY(-2px); }
      .t-chip.is-active { background: var(--gold-faint); border-color: var(--gold); box-shadow: 0 4px 12px rgba(184, 144, 74, 0.2); }
      .t-chip.is-active .t-chip-price { color: var(--gold); }
      
      .t-custom-wrap { display: none; background: #fff; border: 1.5px dashed var(--gold-pale); border-radius: 14px; padding: 20px; text-align: center; animation: t-fadeIn 0.3s ease; }
      @keyframes t-fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
      .t-slider-display { font-family: var(--ff-serif); font-size: 2.2rem; font-weight: 600; color: var(--gold); margin-bottom: 8px; display: flex; justify-content: center; align-items: center; gap: 10px; }
      .t-slider-icon img { width: 36px; height: 36px; object-fit: contain; transition: transform 0.2s ease; }
      .t-range { -webkit-appearance: none; width: 100%; height: 6px; background: var(--beige-dark); border-radius: 10px; outline: none; margin-top: 10px; }
      .t-range::-webkit-slider-thumb { -webkit-appearance: none; width: 24px; height: 24px; border-radius: 50%; background: var(--gold); cursor: pointer; box-shadow: 0 2px 6px rgba(184, 144, 74, 0.4); }
      
      .t-btn { width: 100%; padding: 18px; background: linear-gradient(135deg, var(--gold) 0%, #a37c38 100%); color: #fff; border-radius: 14px; font-size: 0.95rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; box-shadow: 0 8px 20px rgba(184, 144, 74, 0.3); transition: all 0.3s ease; position: relative; overflow: hidden; }
      .t-btn:hover { transform: translateY(-3px); box-shadow: 0 12px 24px rgba(184, 144, 74, 0.4); }
      .t-btn:disabled { opacity: 0.7; cursor: not-allowed; transform: none; }
      .t-secure-badge { display: flex; justify-content: center; align-items: center; gap: 6px; margin-top: 16px; font-size: 0.7rem; color: var(--text-muted); }
      
      .t-success { display: none; text-align: center; padding: 20px 0; }
      .t-success-icon {
        width: 140px; /* Ukuran gambar diperbesar (bisa disesuaikan, misal 160px) */
        height: auto;
        object-fit: contain;
        margin: 0 auto 20px; /* Otomatis ke tengah dengan margin bawah 20px */
        display: block; 
        animation: t-bounceIn 0.8s cubic-bezier(0.68, -0.55, 0.26, 1.55);
      }
      @keyframes t-bounceIn { 0% { transform: scale(0); } 50% { transform: scale(1.2); } 100% { transform: scale(1); } }
      .t-success-title { font-family: var(--ff-serif); font-size: 2rem; color: var(--gold); margin-bottom: 8px; }
      .t-success-msg { color: var(--text-mid); line-height: 1.6; font-size: 0.95rem; }
      #t-confetti { position: fixed; inset: 0; width: 100vw; height: 100vh; pointer-events: none; z-index: 9999; }
    </style>
    <canvas id="t-confetti"></canvas>
    <section class="section t-wrapper" id="traktir-section">
      <div class="t-bg-elements">
        <div class="t-blob t-blob-1"></div>
        <div class="t-blob t-blob-2"></div>
      </div>
      <div class="section__inner">
        <header class="t-header" id="t-header-anim">
          <p class="section__eyebrow">Traktiran</p>
          <h2 class="section__title">Traktir <em>Sai</em> ✨</h2>
          <div class="ornament"><span class="ornament__line"></span><span class="ornament__diamond"></span><span class="ornament__line ornament__line--right"></span></div>
          <p class="t-lead-text">Banyak yang nanya, "Boleh kirim kado nggak buat Syahira?". Boleh banget dong! Biar praktis dan nggak repot bawa barang, Onty/Uncle bisa traktir Sai lewat sini aja. Makasih banyak orang-orang baik! 🤍</p>
        </header>
        <div class="t-ticker-wrap" id="t-ticker-anim">
          <div class="t-ticker" id="t-ticker-content">
            <span class="t-ticker-item">Memuat data traktiran terbaru...</span>
          </div>
        </div>
        <div class="t-card" id="t-card-anim">
          <div id="t-form-state">
            <form id="t-form">
              <div class="t-group">
                <label class="t-label">Dari siapa nih? <span class="t-label-hint">*Wajib yaa</span></label>
                <input type="text" id="t-nama" class="t-input" placeholder="Misal: Onty Sarah / Uncle Budi" required>
              </div>
              <div class="t-group">
                <label class="t-label">Pilih hadiah buat Sai ^-^</label>
                <div class="t-chips" id="t-chips-container">
                  <div class="t-chip" data-val="25000">
                    <span class="t-chip-icon"><img src="assets/boneka.png" alt="boneka" onerror="this.style.display='none'"></span>
                    <span class="t-chip-price">Rp 25.000</span>
                    <span class="t-chip-desc">Buat temen Sai</span>
                  </div>
                  <div class="t-chip is-active" data-val="50000">
                    <span class="t-chip-icon"><img src="assets/icon-buku.png" alt="Buku" onerror="this.style.display='none'"></span>
                    <span class="t-chip-price">Rp 50.000</span>
                    <span class="t-chip-desc">Buku cerita Sai</span>
                  </div>
                  <div class="t-chip" data-val="100000">
                    <span class="t-chip-icon"><img src="assets/icon-baju.png" alt="Baju Baru" onerror="this.style.display='none'"></span>
                    <span class="t-chip-price">Rp 100.000</span>
                    <span class="t-chip-desc">Baju lucu gemes</span>
                  </div>
                  <div class="t-chip" id="t-custom-btn" data-val="custom">
                    <span class="t-chip-icon"><img src="assets/icon-kado.png" alt="Suka-suka" onerror="this.style.display='none'"></span>
                    <span class="t-chip-price">Suka-suka</span>
                    <span class="t-chip-desc">Atur sendiri nominalnya</span>
                  </div>
                </div>
                <div class="t-custom-wrap" id="t-custom-wrap">
                  <div class="t-slider-display">
                    <span id="t-display-nominal">Rp 50.000</span>
                    <span class="t-slider-icon"><img src="assets/icon-love.png" id="t-display-emoji" alt="Love" onerror="this.style.display='none'"></span>
                  </div>
                  <p style="font-size:0.75rem; color:var(--text-muted); margin-bottom:8px;">Geser untuk atur nominal (Min 10k)</p>
                  <input type="range" class="t-range" id="t-range" min="10000" max="1000000" step="10000" value="50000">
                  <input type="hidden" id="t-final-nominal" value="50000">
                </div>
              </div>
              <div class="t-group">
                <label class="t-label">Pesan spesial buat Sai? <span class="t-label-hint">Opsional</span></label>
                <input type="text" id="t-pesan" class="t-input" placeholder="Semoga jadi anak shalihah yaa...">
              </div>
              <button type="submit" class="t-btn" id="t-submit-btn">
                <span id="t-btn-text">Lanjut Bayar Pake Midtrans 🚀</span>
              </button>
              <div class="t-secure-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                <span>Aman & Otomatis Verifikasi by Midtrans</span>
              </div>
            </form>
          </div>
          <div class="t-success" id="t-success-state">
            <img src="assets/saibahagia.png" alt="Yeay!" class="t-success-icon" onerror="this.style.display='none'">
            <h3 class="t-success-title">Alhamdulillah!</h3>
            <p class="t-success-msg" id="t-success-text">
              Makasih banyak ya <b id="s-nama">Onty/Uncle</b>!<br>
              Trakirannya udah Sai terima.<br>Semoga rezekinya dilipatgandakan sama Allah SWT. Aamiin 🤍
            </p>
            <button class="t-btn" style="margin-top: 24px; width: auto; padding: 12px 32px;" onclick="location.reload()">Kirim Lagi?</button>
          </div>
        </div>
      </div>
    </section>
  `;
  container.innerHTML = template;
  const form = document.getElementById('t-form');
  const chips = document.querySelectorAll('.t-chip');
  const customWrap = document.getElementById('t-custom-wrap');
  const customBtn = document.getElementById('t-custom-btn');
  const rangeInput = document.getElementById('t-range');
  const finalNominal = document.getElementById('t-final-nominal');
  const displayNominal = document.getElementById('t-display-nominal');
  const displayEmoji = document.getElementById('t-display-emoji');
  const formatRupiah = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };
  const updateCustomDisplay = (val) => {
    finalNominal.value = val;
    displayNominal.innerText = formatRupiah(val);
    displayEmoji.style.transform = 'scale(1.4)';
    setTimeout(() => { displayEmoji.style.transform = 'scale(1)'; }, 150);
  };
  chips.forEach(chip => {
    chip.addEventListener('click', function() {
      chips.forEach(c => c.classList.remove('is-active'));
      this.classList.add('is-active');
      const val = this.getAttribute('data-val');
      if (val === 'custom') {
        customWrap.style.display = 'block';
        updateCustomDisplay(rangeInput.value);
      } else {
        customWrap.style.display = 'none';
        finalNominal.value = val;
      }
    });
  });
  rangeInput.addEventListener('input', function() { updateCustomDisplay(this.value); });
  const tickerContent = document.getElementById('t-ticker-content');
  const getItemInfo = (nominalVal) => {
    const val = parseInt(nominalVal);
    if (val < 50000) return { text: 'Es Krim 🍦', icon: 'assets/icon-eskrim.png' };
    if (val < 100000) return { text: 'Buku Cerita 📖', icon: 'assets/icon-buku.png' };
    if (val < 200000) return { text: 'Baju Baru 👗', icon: 'assets/icon-baju.png' };
    return { text: 'Traktiran 🎁', icon: 'assets/icon-kado.png' };
  };
  const loadRealTicker = async () => {
    try {
      const res = await fetch('api/get_traktiran.php');
      const json = await res.json();

      if (json.status === 'success' && json.data.length > 0) {
        let htmlString = json.data.map(item => {
          const info = getItemInfo(item.nominal);
          return `<span class="t-ticker-item">
            <b>${item.nama}</b> baru aja traktir ${info.text}
            <img src="${info.icon}" onerror="this.style.display='none'">
          </span>`;
        }).join(' &nbsp;&nbsp; • &nbsp;&nbsp; ');
        tickerContent.innerHTML = `${htmlString} &nbsp;&nbsp; • &nbsp;&nbsp; ${htmlString}`;
      } else {
        tickerContent.innerHTML = `<span class="t-ticker-item">Belum ada traktiran nih. Jadilah yang pertama yang memberikan hadiah untuk Sai! ✨</span>`;
      }
    } catch (e) {
      console.error('Gagal meload data ticker:', e);
    }
  };
  loadRealTicker();
  function shootConfetti() {
    const canvas = document.getElementById('t-confetti');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.display = 'block';
    let particles = [];
    const colors = ['#B8904A', '#CDA96A', '#E8D5A8', '#F3EACC', '#FFFFFF'];
    for (let i = 0; i < 150; i++) {
      particles.push({
        x: canvas.width / 2, y: canvas.height + 20,
        vx: (Math.random() - 0.5) * 30, vy: -(Math.random() * 25 + 15),
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        tilt: Math.floor(Math.random() * 10) - 10,
        tiltAngleInc: (Math.random() * 0.07) + 0.05,
        tiltAngle: 0
      });
    }
    let animationId;
    function render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let activeParticles = 0;
      particles.forEach((p) => {
        p.tiltAngle += p.tiltAngleInc;
        p.y += (Math.cos(p.tiltAngle) + 1 + p.size / 2) / 2;
        p.x += Math.sin(p.tiltAngle) * 2;
        p.vy += 0.5; p.y += p.vy; p.x += p.vx;
        if (p.y <= canvas.height) activeParticles++;
        ctx.beginPath();
        ctx.lineWidth = p.size;
        ctx.strokeStyle = p.color;
        ctx.moveTo(p.x + p.tilt + p.size, p.y);
        ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.size);
        ctx.stroke();
      });
      if (activeParticles > 0) animationId = requestAnimationFrame(render);
      else { cancelAnimationFrame(animationId); canvas.style.display = 'none'; }
    }
    render();
  }
  const submitBtn = document.getElementById('t-submit-btn');
  const btnText = document.getElementById('t-btn-text');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nama = document.getElementById('t-nama').value;
    const nominal = finalNominal.value;
    const pesan = document.getElementById('t-pesan').value || 'Traktiran';
    if (nominal < 10000) { alert("Minimal traktiran Rp 10.000 yaa 🙏"); return; }
    submitBtn.disabled = true;
    btnText.innerText = "Lagi nyiapin QRIS... ⏳";
    try {
      const response = await fetch('api/get_snap_token.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nama: nama, nominal: nominal, pesan: pesan })
      });
      const result = await response.json();
      if (result.status === 'success') {
        window.snap.pay(result.token, {
          onSuccess: function(res) {
            fetch('api/submit_traktiran.php', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ nama: nama, nominal: nominal, pesan: pesan })
            }).then(() => {
              loadRealTicker();
            });
            document.getElementById('t-form-state').style.display = 'none';
            document.getElementById('t-success-state').style.display = 'block';
            document.getElementById('s-nama').innerText = nama;
            shootConfetti(); 
          },
          onPending: function(res) { alert('Ayo diselesaikan pembayarannya ya Onty/Uncle! 😚'); },
          onError: function(res) { alert('Yah, pembayarannya gagal. Coba lagi ya? 🥺'); },
          onClose: function() {
            submitBtn.disabled = false;
            btnText.innerText = "Lanjut Bayar Pake Midtrans 🚀";
          }
        });
      } else {
        alert("Sistem error: " + result.message);
        submitBtn.disabled = false;
        btnText.innerText = "Lanjut Bayar Pake Midtrans 🚀";
      }
    } catch (error) {
      console.error(error);
      alert("Koneksi terputus, coba lagi ya! 📡");
      submitBtn.disabled = false;
      btnText.innerText = "Lanjut Bayar Pake Midtrans 🚀";
    }
  });
  function initGSAP() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    setTimeout(() => { ScrollTrigger.refresh(); }, 100);
    gsap.from('#t-header-anim > *', { scrollTrigger: { trigger: '#traktir-section', start: 'top 85%' }, y: 30, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' });
    gsap.from('#t-ticker-anim', { scrollTrigger: { trigger: '#t-ticker-anim', start: 'top 90%' }, y: 20, opacity: 0, duration: 0.8, delay: 0.3, ease: 'back.out(1.5)' });
    gsap.from('#t-card-anim', { 
      scrollTrigger: { trigger: '#t-card-anim', start: 'top 85%' }, 
      y: 50, 
      opacity: 0, 
      duration: 1, 
      ease: 'power4.out',
      onComplete: () => {
        const card = document.getElementById('t-card-anim');
        card.addEventListener('mouseenter', () => {
          gsap.to(card, { 
            y: -6,
            boxShadow: '0 25px 50px rgba(184, 144, 74, 0.12)',
            duration: 0.4, 
            ease: 'power2.out' 
          });
        });
        card.addEventListener('mouseleave', () => { 
          gsap.to(card, { 
            y: 0,
            boxShadow: '0 20px 40px rgba(60,40,20,.06)',
            duration: 0.4, 
            ease: 'power2.out' 
          }); 
        });
      }
    });
  }
  function loadGSAP() {
    if (window.gsap && window.ScrollTrigger) { initGSAP(); return; }
    const loadScript = (src) => new Promise((resolve) => {
      const s = document.createElement('script'); s.src = src; s.onload = resolve; document.head.appendChild(s);
    });
    loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js')
      .then(() => loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js'))
      .then(() => { initGSAP(); });
  }
  loadGSAP();
})();