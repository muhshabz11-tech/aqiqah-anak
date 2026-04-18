(function () {
  "use strict";

  const FINANCE_CONFIG = {
    colors: {
      primary: "#A8906A",
      primaryHover: "#8C7756",
      surface: "#FFFFFF",
      bg: "#F9F8F6",
      textMain: "#2D2B2A",
      textMuted: "#6B6863",
      border: "#EAE6DF",
      chartBar: "rgba(168, 144, 106, 0.8)",
      chartBarHover: "rgba(168, 144, 106, 1)",
      tooltipBg: "#2D2B2A",
      tooltipText: "#FFFFFF"
    },
    animation: {
      duration: 1.2,
      ease: "expo.out",
      stagger: 0.05
    },
    mockSettings: {
      totalItems: 45,
      daysRange: 14
    }
  };

  const Utils = {
    formatIDR: (number) => {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(number);
    },
    formatDateShort: (date) => {
      return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" }).format(date);
    },
    formatDateFull: (date) => {
      return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(date);
    },
    randomInt: (min, max) => Math.floor(Math.random() * (max - min + 1) + min),
    createElement: (tag, attrs = {}, styles = {}) => {
      const el = document.createElement(tag);
      Object.entries(attrs).forEach(([key, val]) => el.setAttribute(key, val));
      Object.entries(styles).forEach(([key, val]) => el.style[key] = val);
      return el;
    },
    createSVG: (tag, attrs = {}) => {
      const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
      Object.entries(attrs).forEach(([key, val]) => el.setAttribute(key, val));
      return el;
    }
  };

  class FinanceDataService {
    static async fetchRealData() {
      try {
        // Perhatikan path-nya: karena file ini dipanggil dari folder dashboard/,
        // kita perlu naik satu folder (../) untuk mengakses folder api/
        const response = await fetch('../api/get_finance.php');
        const result = await response.json();

        if (result.status !== 'success') {
          throw new Error('Gagal mengambil data dari database');
        }

        const rawData = result.data;
        const transactions = [];
        let totalAmount = 0;

        // Loop data dari database dan ubah formatnya agar cocok dengan UI Chart
        rawData.forEach(row => {
          const dateObj = new Date(row.dibuat_pada);
          const amount = parseInt(row.nominal);
          totalAmount += amount;

          transactions.push({
            id: `trx-${row.id}`,
            name: row.nama,
            amount: amount,
            // Karena di tabel traktiran kita belum menyimpan metode bayar spesifik,
            // kita beri label default "Midtrans" atau "QRIS/Transfer"
            method: "Midtrans",
            message: row.pesan || "Tanda Kasih",
            timestamp: dateObj.getTime(),
            dateObj: dateObj
          });
        });

        // Buat struktur data untuk Grafik (Chart) 14 Hari Terakhir
        const chartDataMap = new Map();
        const now = new Date();
        const daysRange = FINANCE_CONFIG.mockSettings.daysRange || 14;

        for (let i = daysRange - 1; i >= 0; i--) {
          const d = new Date(now);
          d.setDate(d.getDate() - i);
          d.setHours(0, 0, 0, 0);
          chartDataMap.set(d.getTime(), { date: d, total: 0, count: 0 });
        }

        transactions.forEach(trx => {
          const d = new Date(trx.dateObj);
          d.setHours(0, 0, 0, 0);
          const key = d.getTime();
          if (chartDataMap.has(key)) {
            const entry = chartDataMap.get(key);
            entry.total += trx.amount;
            entry.count += 1;
          }
        });

        const chartData = Array.from(chartDataMap.values());

        return {
          total: totalAmount,
          transactions: transactions,
          chartData: chartData
        };

      } catch (error) {
        console.error("Finance API error:", error);
        // Jika gagal, kembalikan data kosong agar UI tidak error
        return { total: 0, transactions: [], chartData: [] };
      }
    }
  }

  class FinanceChartSVG {
    constructor(containerId, data) {
      this.container = document.getElementById(containerId);
      if (!this.container) return;
      this.data = data;
      this.svg = null;
      this.tooltip = null;
      this.bars = [];
      this.padding = { top: 40, right: 20, bottom: 40, left: 60 };
      this.init();
    }

    init() {
      const skeletons = this.container.querySelectorAll('.skeleton');
      skeletons.forEach(s => s.remove());

      this.container.style.position = "relative";
      this.svg = Utils.createSVG("svg", {
        width: "100%",
        height: "100%",
        style: "overflow: visible; opacity: 0;"
      });

      this.tooltip = Utils.createElement("div", { class: "finance-tooltip" }, {
        position: "absolute",
        background: FINANCE_CONFIG.colors.tooltipBg,
        color: FINANCE_CONFIG.colors.tooltipText,
        padding: "10px 14px",
        borderRadius: "8px",
        fontSize: "12px",
        pointerEvents: "none",
        opacity: "0",
        transform: "translate(-50%, -100%)",
        marginTop: "-12px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
        zIndex: "50",
        whiteSpace: "nowrap"
      });

      const arrow = Utils.createElement("div", {}, {
        position: "absolute",
        bottom: "-4px",
        left: "50%",
        transform: "translateX(-50%) rotate(45deg)",
        width: "8px",
        height: "8px",
        background: FINANCE_CONFIG.colors.tooltipBg
      });

      this.tooltipText = Utils.createElement("div");
      this.tooltip.appendChild(arrow);
      this.tooltip.appendChild(this.tooltipText);

      this.container.appendChild(this.svg);
      this.container.appendChild(this.tooltip);

      this.resizeObserver = new ResizeObserver(() => this.draw());
      this.resizeObserver.observe(this.container);

      this.draw();
      this.animateEntrance();
    }

    draw() {
      const rect = this.container.getBoundingClientRect();
      this.width = rect.width || 600;
      this.height = rect.height || 300;

      this.svg.innerHTML = '';
      this.bars = [];

      const maxAmount = Math.max(...this.data.map(d => d.total)) || 1000000;
      const yAxisMax = Math.ceil(maxAmount / 500000) * 500000;

      const gridGroup = Utils.createSVG("g", { class: "chart-grid" });
      const numLines = 4;
      
      for (let i = 0; i <= numLines; i++) {
        const val = yAxisMax * (i / numLines);
        const y = this.height - this.padding.bottom - (val / yAxisMax) * (this.height - this.padding.top - this.padding.bottom);
        
        const line = Utils.createSVG("line", {
          x1: this.padding.left,
          y1: y,
          x2: this.width - this.padding.right,
          y2: y,
          stroke: FINANCE_CONFIG.colors.border,
          "stroke-width": "1",
          "stroke-dasharray": "4 4"
        });

        const label = Utils.createSVG("text", {
          x: this.padding.left - 10,
          y: y + 4,
          fill: FINANCE_CONFIG.colors.textMuted,
          "font-size": "10px",
          "text-anchor": "end",
          "font-family": "var(--font-base)",
          "font-weight": "500"
        });
        
        label.textContent = val >= 1000000 ? `${(val/1000000).toFixed(1)}M` : `${val/1000}k`;

        gridGroup.appendChild(line);
        gridGroup.appendChild(label);
      }

      this.svg.appendChild(gridGroup);

      const barsGroup = Utils.createSVG("g", { class: "chart-bars" });
      const barWidth = Math.min(30, ((this.width - this.padding.left - this.padding.right) / this.data.length) - 10);

      this.data.forEach((d, i) => {
        const xSpace = (this.width - this.padding.left - this.padding.right) / this.data.length;
        const x = this.padding.left + (i * xSpace) + (xSpace / 2);
        
        const barHeight = (d.total / yAxisMax) * (this.height - this.padding.top - this.padding.bottom);
        const y = this.height - this.padding.bottom - barHeight;

        if (i % 2 === 0 || this.data.length <= 7) {
          const dateLabel = Utils.createSVG("text", {
            x: x,
            y: this.height - this.padding.bottom + 20,
            fill: FINANCE_CONFIG.colors.textMuted,
            "font-size": "10px",
            "text-anchor": "middle",
            "font-family": "var(--font-base)"
          });
          dateLabel.textContent = Utils.formatDateShort(d.date);
          gridGroup.appendChild(dateLabel);
        }

        const barGroup = Utils.createSVG("g");
        
        const interactArea = Utils.createSVG("rect", {
          x: x - (xSpace / 2),
          y: this.padding.top,
          width: xSpace,
          height: this.height - this.padding.top - this.padding.bottom,
          fill: "transparent",
          cursor: "pointer"
        });

        const bar = Utils.createSVG("rect", {
          x: x - (barWidth / 2),
          y: this.height - this.padding.bottom,
          width: barWidth,
          height: 0, 
          fill: FINANCE_CONFIG.colors.chartBar,
          rx: "4",
          ry: "4",
          class: "chart-bar-rect"
        });

        bar._targetY = y;
        bar._targetHeight = Math.max(0, barHeight);
        bar._data = { ...d, cx: x };

        barGroup.appendChild(bar);
        barGroup.appendChild(interactArea);
        barsGroup.appendChild(barGroup);
        this.bars.push(bar);

        interactArea.addEventListener("mouseenter", () => this.showTooltip(bar));
        interactArea.addEventListener("mouseleave", () => this.hideTooltip(bar));
      });

      this.svg.appendChild(barsGroup);
    }

    showTooltip(bar) {
      const d = bar._data;
      
      gsap.to(bar, {
        fill: FINANCE_CONFIG.colors.chartBarHover,
        duration: 0.2
      });

      this.tooltipText.innerHTML = `
        <div style="font-size: 11px; color: ${FINANCE_CONFIG.colors.primary}; font-weight: 600; margin-bottom: 4px;">
          ${Utils.formatDateShort(d.date)}
        </div>
        <div style="font-size: 14px; font-weight: 700; margin-bottom: 2px;">
          ${Utils.formatIDR(d.total)}
        </div>
        <div style="font-size: 11px; color: rgba(255,255,255,0.7);">
          ${d.count} Transaksi
        </div>
      `;

      gsap.to(this.tooltip, {
        opacity: 1,
        left: d.cx,
        top: bar._targetY,
        y: -10,
        duration: 0.3,
        ease: "back.out(1.5)",
        overwrite: true
      });
    }

    hideTooltip(bar) {
      gsap.to(bar, {
        fill: FINANCE_CONFIG.colors.chartBar,
        duration: 0.2
      });

      gsap.to(this.tooltip, {
        opacity: 0,
        y: 0,
        duration: 0.2,
        ease: "power2.in",
        overwrite: true
      });
    }

    animateEntrance() {
      gsap.to(this.svg, { opacity: 1, duration: 0.5 });
      
      this.bars.forEach((bar, i) => {
        gsap.to(bar, {
          attr: { y: bar._targetY, height: bar._targetHeight },
          duration: 1,
          ease: "back.out(1.2)",
          delay: i * 0.04
        });
      });
    }
  }

  class FinanceViewManager {
    constructor() {
      this.state = {
        isLoaded: false,
        data: null,
        chartInstance: null
      };

      this.elements = {
        view: document.getElementById("finance-view"),
        totalPlaceholder: document.querySelector('[data-placeholder="finance-total"]'),
        listContainer: document.getElementById("finance-list"),
        chartContainer: document.getElementById("finance-chart")
      };

      if (!this.elements.view) return;
      this.bindEvents();
      this.checkVisibility();
    }

    bindEvents() {
      window.addEventListener("hashchange", () => this.checkVisibility());
    }

    checkVisibility() {
      const isFinanceActive = window.location.hash === "#finance" || 
                              (window.location.hash === "" && this.elements.view.style.display === "block") ||
                              this.elements.view.style.display === "block" ||
                              this.elements.view.classList.contains("active");

      if (isFinanceActive && !this.state.isLoaded) {
        this.loadData();
      } else if (isFinanceActive && this.state.isLoaded) {
        this.replayAnimations();
      }
    }

    async loadData() {
      try {
        this.state.data = await FinanceDataService.fetchRealData();
        this.state.isLoaded = true;
        this.render();
      } catch (e) {
        console.error("Finance logic error:", e);
      }
    }

    render() {
      this.renderSummary();
      this.renderList();
      this.renderChart();
    }

    renderSummary() {
      const el = this.elements.totalPlaceholder;
      if (!el) return;

      const skeleton = el.nextElementSibling;
      if (skeleton && skeleton.classList.contains('skeleton')) {
        gsap.to(skeleton, { opacity: 0, duration: 0.3, onComplete: () => skeleton.remove() });
      }

      el.textContent = "Rp 0";
      
      const counter = { val: 0 };
      gsap.to(counter, {
        val: this.state.data.total,
        duration: 2,
        ease: "power3.out",
        onUpdate: () => {
          el.textContent = Utils.formatIDR(counter.val);
        }
      });
    }

    renderList() {
      const container = this.elements.listContainer;
      if (!container) return;

      container.innerHTML = '';
      
      const fragment = document.createDocumentFragment();
      const itemsToRender = this.state.data.transactions.slice(0, 15); 

      itemsToRender.forEach((trx, i) => {
        const article = Utils.createElement("article", { class: "finance-item" }, { opacity: 0, transform: "translateY(20px)" });
        
        article.innerHTML = `
          <div class="finance-item__meta">
            <strong class="finance-item__name">${trx.name}</strong>
            <span class="finance-item__note" title="${trx.message}">
              <span style="display:inline-block; padding: 2px 6px; background: rgba(168, 144, 106, 0.1); color: #A8906A; border-radius: 4px; font-size: 0.75rem; font-weight: 600; margin-right: 6px;">${trx.method}</span>
              ${trx.message}
            </span>
            <span style="font-size: 0.7rem; color: var(--c-text-muted); margin-top: 4px;">
              ${Utils.formatDateFull(trx.dateObj)}
            </span>
          </div>
          <span class="finance-item__amount">${Utils.formatIDR(trx.amount)}</span>
        `;
        
        fragment.appendChild(article);
      });

      container.appendChild(fragment);

      const items = container.querySelectorAll('.finance-item');
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "all"
      });
    }

    renderChart() {
      if (this.state.chartInstance) return;
      this.state.chartInstance = new FinanceChartSVG("finance-chart", this.state.data.chartData);
    }

    replayAnimations() {
      if (this.elements.totalPlaceholder) {
        const counter = { val: 0 };
        gsap.to(counter, {
          val: this.state.data.total,
          duration: 1.5,
          ease: "expo.out",
          onUpdate: () => {
            this.elements.totalPlaceholder.textContent = Utils.formatIDR(counter.val);
          }
        });
      }

      if (this.state.chartInstance) {
        this.state.chartInstance.bars.forEach(bar => {
          gsap.fromTo(bar, 
            { attr: { height: 0, y: this.state.chartInstance.height - this.state.chartInstance.padding.bottom } },
            { attr: { height: bar._targetHeight, y: bar._targetY }, duration: 1, ease: "back.out(1.2)", stagger: 0.05 }
          );
        });
      }

      const items = this.elements.listContainer.querySelectorAll('.finance-item');
      if (items.length) {
        gsap.fromTo(items,
          { opacity: 0, x: -10 },
          { opacity: 1, x: 0, duration: 0.4, stagger: 0.03, ease: "power2.out" }
        );
      }
    }
  }

  window.addEventListener("load", () => {
    if (typeof gsap === "undefined") {
      console.warn("GSAP is missing. Finance view animations aborted.");
      return;
    }
    new FinanceViewManager();
  });

})();