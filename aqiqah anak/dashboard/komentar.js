(function () {
  "use strict";
  const CONFIG = {
    selectors: {
      view: "#komentar-view",
      listContainer: "#comment-list",
      modal: "#comment-detail-modal",
      modalText: '[data-placeholder="full-comment"]',
      modalIp: '[data-placeholder="ip-address"]',
      modalBrowser: '[data-placeholder="browser-info"]',
      modalTitle: "#comment-detail-title",
      deleteBtn: ".button--danger",
      closeBtn: ".modal__close",
    },
    animation: {
      duration: 0.5,
      ease: "power3.out",
      stagger: 0.08
    },
    colors: {
      success: "#4CAF50",
      danger: "#D9534F",
      text: "#FFFFFF"
    }
  };

  const CommentDataService = {
    async fetchRealComments() {
      try {
        const response = await fetch('../api/get_ucapan.php');
        const result = await response.json();

        if (result.status !== 'success') {
          throw new Error('Gagal mengambil data komentar dari database');
        }

        return result.data.map((item, index) => {
          const isDifferent = item.nama_asli && item.nama !== item.nama_asli;
          const displayAuthor = isDifferent 
            ? `${item.nama} (Asli: ${item.nama_asli})` 
            : item.nama;

          return {
            id: item.id || `cmt-${index}`,
            author: displayAuthor,
            content: item.pesan || "Tidak meninggalkan pesan.",
            dateObj: new Date(item.dibuat_pada),
            badge: item.nama_asli ? '✅ Terverifikasi' : '⚠️ Tanpa Link',
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(item.nama_asli || item.nama)}&background=A8906A&color=fff`,
            status: "approved",
            ip: item.ip_address || "Tidak terekam (Data Lama)",
            browser: item.user_agent || "Tidak terekam (Data Lama)"
          };
        });

      } catch (error) {
        console.error("API Komentar Error:", error);
        return [];
      }
    }
  };

  const State = {
    comments: [],
    selectedCommentId: null,
    isLoaded: false,
    isDeleting: false
  };

  const ApiService = {
    async fetchComments() {
      return await CommentDataService.fetchRealComments();
    },
    async deleteComment(id) {
      try {
        const response = await fetch('../api/delete_ucapan.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: id })
        });
        const result = await response.json();
        if (result.status === 'success') {
          return { success: true };
        } else {
          throw new Error(result.message || "Gagal menghapus data di server");
        }
      } catch (error) {
        console.error("API Delete Error:", error);
        throw error;
      }
    }
  };
  class ToastNotifier {
    static init() {
      const container = document.createElement('div');
      container.id = 'toast-container';
      Object.assign(container.style, {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        zIndex: '9999',
        pointerEvents: 'none'
      });
      document.body.appendChild(container);
      this.container = container;
    }
    static show(message, type = 'success') {
      if (!this.container) this.init();
      const toast = document.createElement('div');
      Object.assign(toast.style, {
        background: type === 'success' ? CONFIG.colors.success : CONFIG.colors.danger,
        color: CONFIG.colors.text,
        padding: '12px 24px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        fontFamily: 'var(--font-base)',
        fontSize: '14px',
        fontWeight: '500',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        opacity: '0',
        transform: 'translateY(20px)'
      });
      const icon = type === 'success' ? '<i class="fa-solid fa-check-circle"></i>' : '<i class="fa-solid fa-triangle-exclamation"></i>';
      toast.innerHTML = `${icon} <span>${message}</span>`;
      this.container.appendChild(toast);
      const tl = gsap.timeline();
      tl.to(toast, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.5)" })
        .to(toast, { opacity: 0, y: -10, duration: 0.3, ease: "power2.in", delay: 3 })
        .call(() => toast.remove());
    }
  }
  class CommentAnimator {
    static animateListIn(items) {
      gsap.fromTo(items,
        { opacity: 0, x: -20 },
        { 
          opacity: 1, 
          x: 0, 
          duration: CONFIG.animation.duration, 
          stagger: CONFIG.animation.stagger, 
          ease: CONFIG.animation.ease,
          clearProps: "all"
        }
      );
    }
    static animateItemOut(element, onComplete) {
      const tl = gsap.timeline({ onComplete });
      tl.to(element, {
        opacity: 0,
        x: 50,
        duration: 0.3,
        ease: "power2.in"
      })
      .to(element, {
        height: 0,
        paddingTop: 0,
        paddingBottom: 0,
        marginTop: 0,
        marginBottom: 0,
        borderWidth: 0,
        duration: 0.3,
        ease: "power2.out"
      });
    }
  }
  class KomentarController {
    constructor() {
      this.DOM = {
        listContainer: document.querySelector(CONFIG.selectors.listContainer),
        deleteBtn: document.querySelector(CONFIG.selectors.deleteBtn),
        modalCloseBtn: document.querySelector(CONFIG.selectors.closeBtn)
      };
      this.bindEvents();
    }
    bindEvents() {
      window.addEventListener("hashchange", this.handleRoute.bind(this));
      if (this.DOM.listContainer) {
        this.DOM.listContainer.addEventListener("click", this.handleListClick.bind(this));
      }
      if (this.DOM.deleteBtn) {
        this.DOM.deleteBtn.addEventListener("click", this.handleDeleteClick.bind(this));
      }

      if (this.DOM.modalCloseBtn) {
        this.DOM.modalCloseBtn.addEventListener('click', () => {
          const modal = document.querySelector(CONFIG.selectors.modal);
          if (modal) {
            modal.classList.remove('active');
            modal.style.opacity = '0';
            modal.style.visibility = 'hidden';
            modal.style.pointerEvents = 'none';
          }
        });
      }
    }
    handleRoute() {
      const hash = window.location.hash || "#dashboard";
      if (hash === "#komentar") {
        if (!State.isLoaded) {
          this.initData();
        }
      }
    }
    async initData() {
      if (!this.DOM.listContainer) return;

      try {
        this.renderSkeletons();
        State.comments = await ApiService.fetchComments();
        State.isLoaded = true;
        this.renderList();
      } catch (error) {
        console.error("Gagal memuat data komentar:", error);
        ToastNotifier.show("Gagal memuat data dari server.", "error");
      }
    }
    renderSkeletons() {
      this.DOM.listContainer.innerHTML = `
        <div class="skeleton skeleton--comment" aria-hidden="true"></div>
        <div class="skeleton skeleton--comment" aria-hidden="true"></div>
        <div class="skeleton skeleton--comment" aria-hidden="true"></div>
        <div class="skeleton skeleton--comment" aria-hidden="true"></div>
      `;
    }
    renderList() {
      this.DOM.listContainer.innerHTML = ""; 

      if (State.comments.length === 0) {
        this.DOM.listContainer.innerHTML = `
          <div style="text-align: center; padding: 40px; color: var(--c-text-muted);">
            Belum ada komentar yang masuk.
          </div>
        `;
        return;
      }
      const fragment = document.createDocumentFragment();
      const newItems = [];
      State.comments.forEach(comment => {
        const article = document.createElement("article");
        article.className = "comment-item";
        article.setAttribute("data-id", comment.id);
        article.setAttribute("aria-label", `Komentar dari ${comment.author}`);
        const safeName = this.escapeHTML(comment.author);
        const safePreview = this.escapeHTML(comment.content);
        article.innerHTML = `
          <div class="comment-item__meta">
            <strong class="comment-item__username">${safeName}</strong>
            <span class="comment-item__preview">${safePreview}</span>
          </div>
          <button class="comment-item__action" type="button" aria-label="Lihat detail komentar dari ${safeName}">
            Lihat detail
          </button>
        `;
        fragment.appendChild(article);
        newItems.push(article);
      });
      this.DOM.listContainer.appendChild(fragment);
      CommentAnimator.animateListIn(newItems);
    }
    handleListClick(e) {
      const actionBtn = e.target.closest(".comment-item__action");
      if (!actionBtn) return;
      const itemEl = actionBtn.closest(".comment-item");
      if (!itemEl) return;
      const commentId = itemEl.getAttribute("data-id");
      this.openDetail(commentId);
    }
    openDetail(id) {
      const comment = State.comments.find(c => String(c.id) === String(id));
      if (!comment) return;
      State.selectedCommentId = id;
      document.querySelector(CONFIG.selectors.modalTitle).textContent = `Komentar dari ${comment.author}`;
      document.querySelector(CONFIG.selectors.modalText).textContent = comment.content;
      document.querySelector(CONFIG.selectors.modalIp).textContent = comment.ip;
      const browserInfoEl = document.querySelector(CONFIG.selectors.modalBrowser);
      browserInfoEl.textContent = comment.browser;
      browserInfoEl.title = comment.browser;
      const btn = this.DOM.deleteBtn;
      btn.innerHTML = '<i class="fa-solid fa-trash" style="margin-right: 8px;"></i> Hapus Komentar';
      btn.disabled = false;
      btn.style.opacity = "1";
      const modal = document.querySelector(CONFIG.selectors.modal);
      if (modal) {
        modal.classList.add('active');
        modal.style.opacity = '1';
        modal.style.visibility = 'visible';
        modal.style.pointerEvents = 'auto';
      }
    }
    async handleDeleteClick() {
      if (State.isDeleting || !State.selectedCommentId) return;
      const idToDelete = State.selectedCommentId;
      const btn = this.DOM.deleteBtn;
      State.isDeleting = true;
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" style="margin-right: 8px;"></i> Menghapus...';
      btn.style.opacity = "0.7";
      try {
        await ApiService.deleteComment(idToDelete);
        State.comments = State.comments.filter(c => c.id !== idToDelete);
        if (this.DOM.modalCloseBtn) {
          this.DOM.modalCloseBtn.click();
        }
        const itemEl = this.DOM.listContainer.querySelector(`.comment-item[data-id="${idToDelete}"]`);
        if (itemEl) {
          CommentAnimator.animateItemOut(itemEl, () => {
            itemEl.remove();
            if (State.comments.length === 0) {
              this.renderList();
            }
          });
        }
        ToastNotifier.show("Komentar pelanggar berhasil dihapus.", "success");
      } catch (error) {
        console.error(error);
        ToastNotifier.show("Gagal menghapus komentar.", "error");
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-trash" style="margin-right: 8px;"></i> Coba Lagi';
        btn.style.opacity = "1";
      } finally {
        State.isDeleting = false;
        State.selectedCommentId = null;
      }
    }
    escapeHTML(str) {
      return str.replace(/[&<>'"]/g, 
        tag => ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          "'": '&#39;',
          '"': '&quot;'
        }[tag] || tag)
      );
    }
  }
  document.addEventListener("DOMContentLoaded", () => {
    if (typeof gsap === "undefined") {
      console.warn("GSAP tidak ditemukan. Modul komentar memerlukan GSAP.");
      return;
    }
    ToastNotifier.init();
    const app = new KomentarController();
    if (window.location.hash === "#komentar") {
      app.initData();
    }
  });
})();