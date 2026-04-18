(function () {
  "use strict";
  const SETTINGS_STATE = {
    general: {
      childName: "Ahmad Fulan",
      parentsName: "Bapak Fulan & Ibu Fulanah",
      eventDate: "2026-05-20",
      eventTime: "09:00",
      location: "Jl. Kebahagiaan No. 123, Jakarta Selatan",
      gmapsLink: "https://maps.google.com/..."
    },
    features: {
      enableComments: true,
      autoApproveComments: false,
      enableFinance: true,
      showGuestList: true,
      musicAutoplay: false
    },
    appearance: {
      themeMode: "light",
      primaryColor: "#A8906A",
      fontStyle: "modern"
    },
    finance: {
      bankName: "BCA",
      accountNumber: "1234567890",
      accountHolder: "Bapak Fulan",
      showQris: true
    },
    share: {
      generatedLink: ""
    }
  };

  const SETTINGS_SCHEMA = [
    {
      id: "tab-general",
      title: "Informasi Aqiqah",
      icon: "fa-child",
      category: "general",
      description: "Atur informasi dasar mengenai acara aqiqah anak Anda.",
      fields: [
        { type: "text", id: "childName", label: "Nama Lengkap Anak", placeholder: "Contoh: Muhammad Al-Fatih" },
        { type: "text", id: "parentsName", label: "Nama Orang Tua", placeholder: "Contoh: Budi & Siti" },
        { 
          type: "group", 
          layout: "row",
          fields: [
            { type: "date", id: "eventDate", label: "Tanggal Acara" },
            { type: "time", id: "eventTime", label: "Waktu Acara" }
          ]
        },
        { type: "textarea", id: "location", label: "Alamat Lengkap", placeholder: "Detail alamat pelaksanaan..." },
        { type: "text", id: "gmapsLink", label: "Link Google Maps", placeholder: "https://goo.gl/maps/..." }
      ]
    },
    {
      id: "tab-features",
      title: "Fitur Undangan",
      icon: "fa-toggle-on",
      category: "features",
      description: "Aktifkan atau nonaktifkan modul interaktif pada undangan digital.",
      fields: [
        { type: "toggle", id: "enableComments", label: "Buku Tamu & Doa", desc: "Izinkan pengunjung menulis ucapan dan doa." },
        { type: "toggle", id: "autoApproveComments", label: "Auto-Approve Ucapan", desc: "Ucapan langsung tampil tanpa perlu persetujuan admin." },
        { type: "toggle", id: "enableFinance", label: "Amplop Digital (Gift)", desc: "Tampilkan informasi rekening atau QRIS untuk penerimaan hadiah." },
        { type: "toggle", id: "showGuestList", label: "Tampilkan Daftar Tamu", desc: "Pengunjung bisa melihat siapa saja yang mengonfirmasi kehadiran." },
        { type: "toggle", id: "musicAutoplay", label: "Autoplay Musik", desc: "Putar musik otomatis saat undangan dibuka (tergantung kebijakan browser)." }
      ]
    },
    {
      id: "tab-finance",
      title: "Rekening & Pembayaran",
      icon: "fa-wallet",
      category: "finance",
      description: "Kelola tujuan transfer untuk fitur amplop digital.",
      fields: [
        { 
          type: "select", 
          id: "bankName", 
          label: "Bank / E-Wallet", 
          options: ["BCA", "Mandiri", "BNI", "BRI", "BSI", "GoPay", "OVO", "Dana", "ShopeePay"] 
        },
        { type: "text", id: "accountNumber", label: "Nomor Rekening / HP", placeholder: "Masukkan nomor..." },
        { type: "text", id: "accountHolder", label: "Nama Pemilik Rekening", placeholder: "Sesuai buku tabungan..." },
        { type: "toggle", id: "showQris", label: "Tampilkan Barcode QRIS", desc: "Sistem akan menampilkan placeholder QRIS." }
      ]
    },
    {
      id: "tab-appearance",
      title: "Tampilan & Tema",
      icon: "fa-palette",
      category: "appearance",
      description: "Sesuaikan visual undangan agar cocok dengan preferensi Anda.",
      fields: [
        { 
          type: "select", 
          id: "themeMode", 
          label: "Mode Tema", 
          options: [{val: "light", text: "Terang (Light)"}, {val: "dark", text: "Gelap (Dark)"}] 
        },
        { 
          type: "color", 
          id: "primaryColor", 
          label: "Warna Aksen Utama" 
        },
        { 
          type: "select", 
          id: "fontStyle", 
          label: "Gaya Tipografi", 
          options: [{val: "modern", text: "Modern Sans-serif"}, {val: "classic", text: "Classic Serif"}, {val: "handwriting", text: "Handwriting (Latin)"}] 
        }
      ]
    },
    {
      id: "tab-share",
      title: "Sebar Undangan",
      icon: "fa-share-nodes", 
      category: "share",
      description: "Buat link khusus untuk tamu undangan yang akan disebar.",
      fields: [
        { type: "link_generator", id: "generatedLink", label: "Generator Link Tamu" }
      ]
    }
  ];

  class ToastNotification {
    constructor() {
      this.container = document.createElement('div');
      this.container.className = 'toast-container';
      Object.assign(this.container.style, {
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        zIndex: '9999',
        pointerEvents: 'none'
      });
      document.body.appendChild(this.container);
    }

    show(message, type = 'success') {
      const toast = document.createElement('div');
      const icon = type === 'success' ? 'fa-check-circle' : 'fa-circle-exclamation';
      const color = type === 'success' ? '#27ae60' : '#e74c3c'; // Merah untuk error

      toast.innerHTML = `
        <div style="display: flex; align-items: center; gap: 12px;">
          <i class="fa-solid ${icon}" style="color: ${color}; font-size: 1.25rem;"></i>
          <span style="font-weight: 500; font-size: 0.875rem;">${message}</span>
        </div>
      `;

      Object.assign(toast.style, {
        background: '#FFFFFF',
        color: '#2D2B2A',
        padding: '16px 24px',
        borderRadius: '12px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        borderLeft: `4px solid ${color}`,
        transform: 'translateX(120%)',
        opacity: '0',
        pointerEvents: 'auto'
      });

      this.container.appendChild(toast);

      const tl = gsap.timeline();
      tl.to(toast, {
        x: 0,
        opacity: 1,
        duration: 0.5,
        ease: "back.out(1.2)"
      })
      .to(toast, {
        x: '120%',
        opacity: 0,
        duration: 0.4,
        ease: "power2.in",
        delay: 3,
        onComplete: () => toast.remove()
      });
    }
  }

  class SettingsController {
    constructor() {
      this.view = document.getElementById('settings-view');
      this.panel = this.view ? this.view.querySelector('.panel') : null;
      this.isRendered = false;
      this.activeTab = 'tab-general';
      this.formElements = {};
      this.toast = new ToastNotification();
      
      this.init();
    }

    init() {
      if (!this.view || !this.panel) return;
      window.addEventListener("hashchange", this.handleHash.bind(this));
      
      this.injectStyles();

      if (window.location.hash === "#settings" || window.location.hash === "") {
        this.handleHash();
      }
    }

    handleHash() {
      const hash = window.location.hash || "#dashboard";
      if (hash === "#settings" && !this.isRendered) {
        this.render();
      }
    }

    injectStyles() {
      if (document.getElementById('settings-custom-styles')) return;
      
      const style = document.createElement('style');
      style.id = 'settings-custom-styles';
      style.innerHTML = `
        .settings-layout { display: flex; flex-direction: column; gap: 2rem; min-height: 500px; }
        @media(min-width: 768px) { .settings-layout { flex-direction: row; } }
        
        .settings-sidebar { flex: 0 0 240px; display: flex; flex-direction: column; gap: 0.5rem; border-right: 1px solid var(--c-border); padding-right: 1.5rem; }
        .settings-tab { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1rem; border-radius: 0.5rem; cursor: pointer; color: var(--c-text-muted); font-weight: 500; font-size: 0.875rem; transition: all 0.3s ease; border: 1px solid transparent; background: transparent; text-align: left; width: 100%; }
        .settings-tab:hover { background: rgba(168,144,106,0.05); color: var(--c-primary); }
        .settings-tab.active { background: rgba(168,144,106,0.1); color: var(--c-primary); border-color: rgba(168,144,106,0.2); font-weight: 600; }
        .settings-tab i { width: 20px; text-align: center; }
        
        .settings-content { flex: 1; position: relative; overflow: hidden; padding-left: 0; }
        @media(min-width: 768px) { .settings-content { padding-left: 1rem; } }
        
        .settings-section { display: none; flex-direction: column; gap: 1.5rem; }
        .settings-section.active { display: flex; }
        
        .settings-header h3 { font-size: 1.25rem; margin-bottom: 0.25rem; color: var(--c-text-main); }
        .settings-header p { font-size: 0.875rem; color: var(--c-text-muted); }
        
        .form-group { display: flex; flex-direction: column; gap: 0.5rem; }
        .form-row { display: grid; grid-template-columns: 1fr; gap: 1rem; }
        @media(min-width: 640px) { .form-row { grid-template-columns: 1fr 1fr; } }
        
        .form-label { font-size: 0.875rem; font-weight: 600; color: var(--c-text-main); }
        .form-desc { font-size: 0.75rem; color: var(--c-text-muted); margin-top: -0.25rem; }
        
        .form-input { width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--c-border); border-radius: 0.5rem; background: var(--c-bg); color: var(--c-text-main); font-family: inherit; font-size: 0.875rem; transition: all 0.3s; }
        .form-input:focus { outline: none; border-color: var(--c-primary); box-shadow: 0 0 0 3px rgba(168,144,106,0.1); background: var(--c-surface); }
        
        textarea.form-input { min-height: 100px; resize: vertical; }
        
        /* Custom Toggle Switch */
        .toggle-wrapper { display: flex; align-items: center; justify-content: space-between; padding: 1rem; border: 1px solid var(--c-border); border-radius: 0.5rem; background: var(--c-surface); transition: border-color 0.3s; }
        .toggle-wrapper:hover { border-color: var(--c-primary); }
        .toggle-info { display: flex; flex-direction: column; gap: 0.25rem; width: 75%; }
        .toggle-label { font-weight: 600; font-size: 0.875rem; }
        .toggle-track { width: 44px; height: 24px; background: #EAE6DF; border-radius: 99px; position: relative; cursor: pointer; transition: background 0.3s; }
        .toggle-track.active { background: var(--c-primary); }
        .toggle-knob { width: 20px; height: 20px; background: #FFF; border-radius: 50%; position: absolute; top: 2px; left: 2px; box-shadow: 0 2px 4px rgba(0,0,0,0.2); }
        
        .settings-footer { margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid var(--c-border); display: flex; justify-content: flex-end; align-items: center; gap: 1rem; }
        
        .btn-save { background: var(--c-primary); color: #FFF; padding: 0.75rem 2rem; border-radius: 0.5rem; font-weight: 600; font-size: 0.875rem; display: flex; align-items: center; gap: 0.5rem; position: relative; overflow: hidden; border: none; cursor: pointer; }
        .btn-save:hover { background: var(--c-primary-hover); transform: translateY(-1px); box-shadow: 0 4px 12px rgba(168,144,106,0.2); }
        .btn-save.loading .btn-text { opacity: 0; }
        .btn-save .loader { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); display: none; }
        .btn-save.loading .loader { display: block; }
        
        .spinner { width: 20px; height: 20px; border: 2px solid rgba(255,255,255,0.3); border-radius: 50%; border-top-color: #FFF; animation: spin 0.8s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `;
      document.head.appendChild(style);
    }

    render() {
      const skeleton = this.panel.querySelector('.skeleton');
      if (skeleton) {
        gsap.to(skeleton, {
          opacity: 0,
          duration: 0.3,
          onComplete: () => {
            skeleton.remove();
            this.buildUI();
          }
        });
      } else {
        this.buildUI();
      }
    }

    buildUI() {
      const layout = document.createElement('div');
      layout.className = 'settings-layout';
      layout.style.opacity = '0'; 

      const sidebar = document.createElement('div');
      sidebar.className = 'settings-sidebar';
      
      const content = document.createElement('div');
      content.className = 'settings-content';

      SETTINGS_SCHEMA.forEach((tabDef, index) => {
        const tabBtn = document.createElement('button');
        tabBtn.className = `settings-tab ${index === 0 ? 'active' : ''}`;
        tabBtn.dataset.target = tabDef.id;
        tabBtn.innerHTML = `<i class="fa-solid ${tabDef.icon}"></i> <span>${tabDef.title}</span>`;
        
        tabBtn.addEventListener('click', () => this.switchTab(tabDef.id));
        sidebar.appendChild(tabBtn);

        const section = document.createElement('div');
        section.className = `settings-section ${index === 0 ? 'active' : ''}`;
        section.id = tabDef.id;

        const header = document.createElement('div');
        header.className = 'settings-header';
        header.innerHTML = `<h3>${tabDef.title}</h3><p>${tabDef.description}</p>`;
        section.appendChild(header);

        tabDef.fields.forEach(fieldDef => {
          if (fieldDef.type === 'group') {
            const row = document.createElement('div');
            row.className = 'form-row';
            fieldDef.fields.forEach(subField => {
              row.appendChild(this.createField(subField, tabDef.category));
            });
            section.appendChild(row);
          } else {
            section.appendChild(this.createField(fieldDef, tabDef.category));
          }
        });

        content.appendChild(section);
      });

      const footer = document.createElement('div');
      footer.className = 'settings-footer';
      
      const resetBtn = document.createElement('button');
      resetBtn.className = 'button';
      resetBtn.style.color = 'var(--c-text-muted)';
      resetBtn.textContent = 'Batal';
      resetBtn.style.border = 'none';
      resetBtn.style.background = 'transparent';
      resetBtn.style.cursor = 'pointer';
      
      const saveBtn = document.createElement('button');
      saveBtn.className = 'btn-save';
      saveBtn.innerHTML = `
        <span class="btn-text"><i class="fa-solid fa-floppy-disk"></i> Simpan Pengaturan</span>
        <div class="loader"><div class="spinner"></div></div>
      `;
      saveBtn.addEventListener('click', () => this.handleSave(saveBtn));

      footer.appendChild(resetBtn);
      footer.appendChild(saveBtn);
      
      layout.appendChild(sidebar);
      
      const contentWrapper = document.createElement('div');
      contentWrapper.style.flex = "1";
      contentWrapper.style.display = "flex";
      contentWrapper.style.flexDirection = "column";
      
      contentWrapper.appendChild(content);
      contentWrapper.appendChild(footer);
      layout.appendChild(contentWrapper);

      this.panel.appendChild(layout);
      this.isRendered = true;

      gsap.to(layout, { opacity: 1, duration: 0.5, ease: "power2.out" });
      this.animateSectionIn(document.getElementById(this.activeTab));
    }

    createField(field, category) {
      const wrapper = document.createElement('div');
      const currentValue = SETTINGS_STATE[category][field.id];
      if (field.type === 'link_generator') {
        wrapper.className = 'form-group';
        wrapper.style.padding = '1.5rem';
        wrapper.style.background = 'var(--c-surface)';
        wrapper.style.border = '1px dashed var(--c-primary)';
        wrapper.style.borderRadius = '0.5rem';

        wrapper.innerHTML = `
          <label class="form-label">${field.label}</label>
          <p class="form-desc" style="margin-bottom:1rem;">Masukkan nama tamu untuk membuat link unik.</p>
          
          <div style="display: flex; gap: 0.5rem; margin-bottom: 1rem;">
            <input type="text" id="input-guest-name" class="form-input" placeholder="Contoh: Bapak Mujair">
            <button type="button" id="btn-generate" class="btn-save" style="padding: 0.75rem 1.5rem; flex-shrink: 0; border: none; cursor:pointer;">Buat Link</button>
          </div>
          
          <label class="form-label">Link Undangan:</label>
          <div style="display: flex; gap: 0.5rem;">
            <input type="text" id="output-guest-link" class="form-input" readonly placeholder="Link akan muncul di sini..." style="background:#f9f9f9; cursor:not-allowed;">
            <button type="button" id="btn-copy" class="btn-save" style="background: #2D2B2A; flex-shrink: 0; border:none; cursor:pointer;" title="Salin Link">
              <i class="fa-solid fa-copy"></i>
            </button>
            <button type="button" id="btn-wa" class="btn-save" style="background: #25D366; flex-shrink: 0; border:none; cursor:pointer;" title="Kirim via WhatsApp">
              <i class="fa-brands fa-whatsapp"></i>
            </button>
          </div>
        `;

        setTimeout(() => {
          const btnGen = wrapper.querySelector('#btn-generate');
          const btnCopy = wrapper.querySelector('#btn-copy');
          const btnWa = wrapper.querySelector('#btn-wa');
          const inputName = wrapper.querySelector('#input-guest-name');
          const outputLink = wrapper.querySelector('#output-guest-link');

          // Fungsi Async Fetch ditambahkan di sini
          btnGen.addEventListener('click', async () => {
            const namaTamu = inputName.value.trim();
            if (!namaTamu) {
              this.toast.show('Masukkan nama tamu terlebih dahulu!', 'error'); 
              return;
            }

            // Atur UI ke mode loading
            const originalText = btnGen.innerText;
            btnGen.innerText = "Membuat...";
            btnGen.disabled = true;
            btnGen.style.opacity = "0.7";
            btnGen.style.cursor = "wait";

            try {
              const response = await fetch('../api/generate_link.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nama: namaTamu })
              });
              
              const result = await response.json();
              
              if (result.status === 'success') {
                // Tampilkan hasil dari API ke outputLink
                outputLink.value = result.link;
                
                // Animasi visual sukses
                gsap.fromTo(outputLink, {backgroundColor: '#e8f5e9'}, {backgroundColor: '#f9f9f9', duration: 1});
                this.toast.show('Link berhasil dibuat!', 'success');
              } else {
                this.toast.show("Gagal: " + (result.message || "Unknown error"), 'error');
              }
            } catch (e) {
              console.error("Error generating link:", e);
              this.toast.show("Terjadi kesalahan koneksi ke server.", 'error');
            } finally {
              // Kembalikan UI tombol ke semula
              btnGen.innerText = originalText;
              btnGen.disabled = false;
              btnGen.style.opacity = "1";
              btnGen.style.cursor = "pointer";
            }
          });

          btnCopy.addEventListener('click', () => {
            if (!outputLink.value) return;
            navigator.clipboard.writeText(outputLink.value).then(() => {
              this.toast.show('Link berhasil disalin!', 'success');
            });
          });

          btnWa.addEventListener('click', () => {
            if (!outputLink.value) {
              this.toast.show('Buat link terlebih dahulu!', 'error');
              return;
            }
            const namaTamu = inputName.value.trim();
            const waText = `Kepada Yth. ${namaTamu},\n\nTanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada acara Aqiqah putra/putri kami.\n\nDetail undangan dapat diakses melalui link berikut:\n${outputLink.value}\n\nMerupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir.\n\nTerima kasih.`;
            
            const waLink = `https://wa.me/?text=${encodeURIComponent(waText)}`;
            window.open(waLink, '_blank');
          });

        }, 50);

        return wrapper;
      }

      if (field.type === 'toggle') {
        wrapper.className = 'toggle-wrapper';
        
        const info = document.createElement('div');
        info.className = 'toggle-info';
        info.innerHTML = `
          <span class="toggle-label">${field.label}</span>
          <span class="form-desc">${field.desc}</span>
        `;
        
        const track = document.createElement('div');
        track.className = `toggle-track ${currentValue ? 'active' : ''}`;
        
        const knob = document.createElement('div');
        knob.className = 'toggle-knob';
        gsap.set(knob, { x: currentValue ? 20 : 0 });

        track.appendChild(knob);
        wrapper.appendChild(info);
        wrapper.appendChild(track);

        this.formElements[`${category}.${field.id}`] = { type: 'toggle', element: track, value: currentValue };

        track.addEventListener('click', () => {
          const state = this.formElements[`${category}.${field.id}`];
          state.value = !state.value;
          
          if (state.value) {
            track.classList.add('active');
            gsap.to(knob, { x: 20, duration: 0.3, ease: "back.out(1.5)" });
          } else {
            track.classList.remove('active');
            gsap.to(knob, { x: 0, duration: 0.3, ease: "back.out(1.5)" });
          }
        });

      } else {
        wrapper.className = 'form-group';
        
        const label = document.createElement('label');
        label.className = 'form-label';
        label.textContent = field.label;
        label.setAttribute('for', `input-${field.id}`);
        wrapper.appendChild(label);

        let input;

        if (field.type === 'select') {
          input = document.createElement('select');
          input.className = 'form-input';
          input.id = `input-${field.id}`;
          
          field.options.forEach(opt => {
            const isObj = typeof opt === 'object';
            const val = isObj ? opt.val : opt;
            const text = isObj ? opt.text : opt;
            
            const option = document.createElement('option');
            option.value = val;
            option.textContent = text;
            if (val === currentValue) option.selected = true;
            input.appendChild(option);
          });
        } else if (field.type === 'textarea') {
          input = document.createElement('textarea');
          input.className = 'form-input';
          input.id = `input-${field.id}`;
          input.placeholder = field.placeholder || '';
          input.value = currentValue || '';
        } else {
          input = document.createElement('input');
          input.type = field.type;
          input.className = 'form-input';
          input.id = `input-${field.id}`;
          input.placeholder = field.placeholder || '';
          input.value = currentValue || '';
        }

        input.addEventListener('focus', () => {
          gsap.to(wrapper, { y: -2, duration: 0.2, ease: "power1.out" });
        });
        input.addEventListener('blur', () => {
          gsap.to(wrapper, { y: 0, duration: 0.2, ease: "power1.in" });
        });

        wrapper.appendChild(input);
        this.formElements[`${category}.${field.id}`] = { type: 'input', element: input };
      }

      return wrapper;
    }

    switchTab(targetId) {
      if (this.activeTab === targetId) return;

      const oldTabBtn = this.panel.querySelector(`.settings-tab[data-target="${this.activeTab}"]`);
      const newTabBtn = this.panel.querySelector(`.settings-tab[data-target="${targetId}"]`);
      
      const oldSection = document.getElementById(this.activeTab);
      const newSection = document.getElementById(targetId);

      if (oldTabBtn) oldTabBtn.classList.remove('active');
      if (newTabBtn) newTabBtn.classList.add('active');

      this.activeTab = targetId;

      const tl = gsap.timeline();
      
      tl.to(oldSection, {
        opacity: 0,
        y: -10,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => {
          oldSection.classList.remove('active');
          newSection.classList.add('active');
        }
      })
      .call(() => {
        this.animateSectionIn(newSection);
      });
    }

    animateSectionIn(section) {
      const header = section.querySelector('.settings-header');
      const elements = section.querySelectorAll('.form-group, .toggle-wrapper');
      
      gsap.set(section, { opacity: 1, y: 0 }); 
      
      const tl = gsap.timeline();
      
      tl.fromTo(header, 
        { opacity: 0, x: -15 }, 
        { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }
      );

      if (elements.length > 0) {
        tl.fromTo(elements,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: "back.out(1.2)" },
          "-=0.2"
        );
      }
    }

    handleSave(btnElement) {
      if (btnElement.classList.contains('loading')) return;

      btnElement.classList.add('loading');
      
      gsap.to(btnElement, { scale: 0.98, duration: 0.1, yoyo: true, repeat: 1 });

      const updatedData = JSON.parse(JSON.stringify(SETTINGS_STATE)); 
      
      Object.keys(this.formElements).forEach(key => {
        const [category, fieldId] = key.split('.');
        const state = this.formElements[key];
        
        if (state.type === 'toggle') {
          updatedData[category][fieldId] = state.value;
        } else {
          updatedData[category][fieldId] = state.element.value;
        }
      });

      setTimeout(() => {
        Object.assign(SETTINGS_STATE, updatedData); 
        
        btnElement.classList.remove('loading');
        this.toast.show('Pengaturan berhasil disimpan!', 'success');
        
        const icon = btnElement.querySelector('.fa-floppy-disk');
        if (icon) {
          gsap.fromTo(icon, 
            { scale: 0.5, rotation: -45 }, 
            { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(2)" }
          );
        }

      }, 1200); 
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (typeof gsap === "undefined") {
      console.warn("GSAP is missing. Settings animation will fail.");
      return;
    }
    new SettingsController();
  });

})();