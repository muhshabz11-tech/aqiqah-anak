(function () {
  const container = document.getElementById('view-prayer');
  if (!container) return;

  const template = `
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@300;400;500;600&display=swap');

      :root {
        --tc-cream:        #fdf8f0;
        --tc-warm:         #f5ead6;
        --tc-gold:         #b48c3c;
        --tc-gold-light:   #d4b97a;
        --tc-gold-pale:    #e8d9b0;
        --tc-gold-faint:   #faf3e0;
        --tc-brown:        #2a1f0e;
        --tc-brown-soft:   #5c4a2a;
        --tc-text-mid:     #7a6445;
        --tc-text-muted:   #a89070;
        --tc-dusty-rose:   #d4a5a5;
        --tc-envelope:     #c9a84c;
      }
      .prayer-wrapper {
        padding-top: var(--sp-12, 48px);
        padding-bottom: var(--sp-20, 80px);
        background:
          radial-gradient(ellipse 80% 60% at 50% 0%, rgba(180,140,60,.09) 0%, transparent 70%),
          radial-gradient(ellipse 60% 40% at 80% 80%, rgba(212,185,122,.07) 0%, transparent 60%),
          var(--cream, #fdf8f0);
        min-height: 100vh;
        position: relative;
        overflow: hidden;
      }
      #petal-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
        opacity: 0.45;
      }

      .prayer-wrapper .section__inner {
        position: relative;
        z-index: 1;
        max-width: 560px;
        margin: 0 auto;
        padding: 0 16px;
      }
      .prayer-eyebrow {
        opacity: 0;
        transform: translateY(20px);
        font-family: 'DM Sans', sans-serif;
        font-size: 0.72rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--tc-gold, #b48c3c);
        font-weight: 500;
        margin-bottom: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
      }
      .prayer-eyebrow::before,
      .prayer-eyebrow::after {
        content: '';
        display: inline-block;
        width: 28px;
        height: 1px;
        background: var(--tc-gold-light, #d4b97a);
        opacity: 0.7;
      }

      .prayer-title {
        opacity: 0;
        transform: translateY(30px);
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: clamp(2rem, 7vw, 2.8rem);
        font-weight: 500;
        color: var(--tc-brown, #2a1f0e);
        line-height: 1.2;
        text-align: center;
        margin-bottom: 6px;
      }
      .prayer-title em {
        font-style: italic;
        color: var(--tc-gold, #b48c3c);
      }

      .prayer-subtitle {
        opacity: 0;
        transform: translateY(16px);
        font-family: 'DM Sans', sans-serif;
        font-size: 0.85rem;
        color: var(--tc-text-mid, #7a6445);
        text-align: center;
        line-height: 1.75;
        max-width: 380px;
        margin: 0 auto 6px;
        padding: 0 8px;
      }
      .prayer-subtitle strong {
        color: var(--tc-gold, #b48c3c);
        font-weight: 600;
      }

      .prayer-subtitle-examples {
        opacity: 0;
        transform: translateY(12px);
        background: linear-gradient(135deg, var(--tc-gold-faint, #faf3e0), rgba(255,255,255,.6));
        border: 1px dashed var(--tc-gold-pale, #e8d9b0);
        border-radius: 14px;
        padding: 12px 16px;
        margin: 12px auto 0;
        max-width: 400px;
        font-family: 'DM Sans', sans-serif;
        font-size: 0.78rem;
        color: var(--tc-text-mid, #7a6445);
        line-height: 1.7;
        text-align: center;
      }
      .prayer-subtitle-examples .ex-tag {
        display: inline-block;
        background: rgba(180,140,60,.12);
        border-radius: 100px;
        padding: 2px 9px;
        margin: 2px 3px;
        font-size: 0.74rem;
        color: var(--tc-gold, #b48c3c);
        font-weight: 500;
        border: 1px solid rgba(180,140,60,.18);
      }

      .prayer-ornament {
        opacity: 0;
        transform: scaleX(0);
        margin: 20px auto 0;
      }
      .prayer-counter {
        display: flex;
        justify-content: center;
        margin-bottom: var(--sp-8, 32px);
        margin-top: 24px;
        opacity: 0;
      }
      .prayer-counter__inner {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        background: linear-gradient(135deg, var(--tc-gold-faint, #faf3e0), rgba(255,255,255,.7));
        border: 1px solid var(--tc-gold-pale, #e8d9b0);
        border-radius: 100px;
        padding: 8px 20px;
        font-size: 0.78rem;
        color: var(--tc-gold, #b48c3c);
        font-family: 'DM Sans', sans-serif;
        letter-spacing: 0.04em;
        box-shadow: 0 4px 20px rgba(180,140,60,.1);
      }
      .prayer-counter__dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--tc-gold, #b48c3c);
        animation: pulse-dot 2s ease-in-out infinite;
        flex-shrink: 0;
      }
      @keyframes pulse-dot {
        0%, 100% { transform: scale(1); opacity: 1; }
        50%       { transform: scale(1.7); opacity: 0.4; }
      }
      .prayer-form-card {
        background: linear-gradient(145deg, rgba(255,255,255,.85) 0%, var(--tc-warm, #f5ead6) 100%);
        border: 1px solid var(--tc-gold-pale, #e8d9b0);
        border-radius: 20px;
        padding: 28px 20px 24px;
        box-shadow:
          0 4px 30px rgba(180,140,60,.1),
          0 1px 0 rgba(255,255,255,.8) inset;
        margin-bottom: var(--sp-12, 48px);
        opacity: 0;
        transform: translateY(40px);
        position: relative;
        overflow: hidden;
      }
      @media (min-width: 480px) {
        .prayer-form-card { padding: 36px 32px 30px; }
      }

      .prayer-form-card::before {
        content: '';
        position: absolute;
        top: 0; left: -100%;
        width: 60%;
        height: 100%;
        background: linear-gradient(
          to right,
          transparent 0%,
          rgba(255,255,255,.25) 50%,
          transparent 100%
        );
        transform: skewX(-20deg);
        animation: shimmer-slide 4.5s ease-in-out infinite;
        pointer-events: none;
        z-index: 0;
      }
      @keyframes shimmer-slide {
        0%  { left: -100%; }
        60% { left: 140%; }
        100%{ left: 140%; }
      }

      .prayer-form-card__heading {
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: 1.25rem;
        font-weight: 600;
        color: var(--tc-brown, #2a1f0e);
        margin-bottom: 4px;
        position: relative;
        z-index: 1;
      }
      .prayer-form-card__heading i {
        color: var(--tc-gold, #b48c3c);
        margin-right: 6px;
      }
      .prayer-form-card__sub {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.77rem;
        color: var(--tc-text-muted, #a89070);
        margin-bottom: 22px;
        position: relative;
        z-index: 1;
        line-height: 1.6;
      }

      .prayer-form-card > * { position: relative; z-index: 1; }
      .prayer-input-wrap {
        position: relative;
        margin-bottom: 16px;
      }
      .prayer-input-label {
        display: block;
        font-size: 0.68rem;
        font-family: 'DM Sans', sans-serif;
        color: var(--tc-gold, #b48c3c);
        letter-spacing: 0.14em;
        text-transform: uppercase;
        margin-bottom: 6px;
        font-weight: 600;
        opacity: 0;
        transform: translateX(-10px);
      }
      .prayer-input {
        width: 100%;
        padding: 12px 16px;
        border: 1.5px solid var(--tc-gold-pale, #e8d9b0);
        border-radius: 12px;
        background: rgba(255,255,255,.7);
        font-family: 'DM Sans', sans-serif;
        color: var(--tc-brown, #2a1f0e);
        font-size: 0.9rem;
        transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.2s ease;
        box-sizing: border-box;
        -webkit-appearance: none;
      }
      .prayer-input::placeholder {
        color: var(--tc-text-muted, #a89070);
        font-style: italic;
        font-size: 0.85rem;
      }
      .prayer-input:focus {
        outline: none;
        border-color: var(--tc-gold, #b48c3c);
        box-shadow: 0 0 0 4px rgba(180,140,60,.12), 0 2px 12px rgba(180,140,60,.1);
        transform: translateY(-1px);
        background: rgba(255,255,255,.95);
      }
      select.prayer-input {
        cursor: pointer;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23b48c3c' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 14px center;
        padding-right: 36px;
      }
      .prayer-btn-wrap {
        position: relative;
        opacity: 0;
        transform: translateY(10px);
      }
      .prayer-btn {
        display: block;
        width: 100%;
        padding: 15px;
        background: linear-gradient(135deg, #c9a84c 0%, var(--tc-gold, #b48c3c) 60%, #9d7430 100%);
        color: var(--tc-cream, #fdf8f0);
        border: none;
        border-radius: 12px;
        font-weight: 600;
        font-family: 'DM Sans', sans-serif;
        font-size: 0.84rem;
        text-transform: uppercase;
        letter-spacing: 0.16em;
        cursor: pointer;
        position: relative;
        overflow: hidden;
        transition: transform 0.2s ease, box-shadow 0.3s ease;
        box-shadow: 0 5px 24px rgba(180,140,60,.35);
      }
      .prayer-btn::after {
        content: '';
        position: absolute;
        inset: 0;
        background: rgba(255,255,255,0);
        transition: background 0.3s;
      }
      .prayer-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 32px rgba(180,140,60,.45);
      }
      .prayer-btn:hover::after { background: rgba(255,255,255,.08); }
      .prayer-btn:active { transform: translateY(0); }
      .prayer-btn:disabled {
        opacity: 0.65;
        cursor: not-allowed;
        transform: none;
      }
      .btn-ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255,255,255,.35);
        transform: scale(0);
        animation: ripple-anim 0.6s linear;
        pointer-events: none;
      }
      @keyframes ripple-anim {
        to { transform: scale(4); opacity: 0; }
      }
      .prayer-btn .dots::after {
        content: '';
        animation: ellipsis 1.2s steps(4,end) infinite;
      }
      @keyframes ellipsis {
        0%  { content: ''; }
        25% { content: '.'; }
        50% { content: '..'; }
        75% { content: '...'; }
        100%{ content: ''; }
      }
      .prayer-list-header {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 16px;
        opacity: 0;
        transform: translateY(12px);
      }
      .prayer-list-header__title {
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: 1.1rem;
        font-weight: 600;
        color: var(--tc-brown, #2a1f0e);
      }
      .prayer-list-header__line {
        flex: 1;
        height: 1px;
        background: linear-gradient(to right, var(--tc-gold-pale, #e8d9b0), transparent);
      }
      .prayer-list-header i {
        color: var(--tc-gold, #b48c3c);
        font-size: 0.9rem;
      }

      .prayer-list {
        max-height: 560px;
        overflow-y: auto;
        padding-right: 4px;
      }
      .prayer-list::-webkit-scrollbar { width: 4px; }
      .prayer-list::-webkit-scrollbar-track { background: transparent; }
      .prayer-list::-webkit-scrollbar-thumb {
        background: var(--tc-gold-pale, #e8d9b0);
        border-radius: 10px;
      }
      .prayer-item {
        background: linear-gradient(145deg, rgba(255,255,255,.9), rgba(245,234,214,.5));
        border-left: 3px solid var(--tc-gold, #b48c3c);
        padding: 18px 18px 14px;
        border-radius: 0 14px 14px 0;
        margin-bottom: 14px;
        box-shadow: 0 3px 16px rgba(60,40,20,.06);
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        position: relative;
        overflow: hidden;
      }
      .prayer-item::before {
        position: absolute;
        top: -8px;
        right: 12px;
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: 5.5rem;
        color: var(--tc-gold-pale, #e8d9b0);
        line-height: 1;
        pointer-events: none;
        opacity: 0.45;
      }
      .prayer-item:hover {
        transform: translateX(4px) translateY(-2px);
        box-shadow: 0 8px 28px rgba(60,40,20,.1);
      }
      .prayer-item__header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 8px;
        gap: 10px;
        flex-wrap: wrap;
      }
      .prayer-item__name {
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: 1.1rem;
        font-weight: 600;
        color: var(--tc-brown, #2a1f0e);
        flex: 1;
        min-width: 0;
      }
      .prayer-item__badge {
        font-size: 0.62rem;
        padding: 4px 10px;
        border-radius: 100px;
        background: var(--tc-gold-faint, #faf3e0);
        color: var(--tc-gold, #b48c3c);
        font-family: 'DM Sans', sans-serif;
        font-weight: 600;
        letter-spacing: 0.05em;
        border: 1px solid var(--tc-gold-pale, #e8d9b0);
        white-space: nowrap;
        flex-shrink: 0;
      }
      .prayer-item__text {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.87rem;
        color: var(--tc-brown-soft, #5c4a2a);
        line-height: 1.75;
        font-style: italic;
        margin: 0;
        position: relative;
        z-index: 1;
      }
      .prayer-item__date {
        display: flex;
        align-items: center;
        gap: 5px;
        font-family: 'DM Sans', sans-serif;
        font-size: 0.66rem;
        color: var(--tc-text-muted, #a89070);
        margin-top: 10px;
        letter-spacing: 0.02em;
      }
      .prayer-item__date i {
        font-size: 0.6rem;
        opacity: 0.7;
      }
      #prayer-toast-overlay {
        position: fixed;
        inset: 0;
        background: rgba(30, 20, 8, 0.6);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        pointer-events: none;
        padding: 20px;
      }
      #prayer-toast-overlay.is-active {
        pointer-events: all;
      }
      .prayer-toast {
        background:
          radial-gradient(ellipse at 20% 10%, rgba(212,185,122,.15) 0%, transparent 60%),
          var(--tc-cream, #fdf8f0);
        border-radius: 28px;
        padding: 36px 28px 32px;
        max-width: 360px;
        width: 100%;
        text-align: center;
        position: relative;
        box-shadow:
          0 40px 100px rgba(30,20,8,.3),
          0 0 0 1px var(--tc-gold-pale, #e8d9b0),
          0 0 0 4px rgba(180,140,60,.06);
        overflow: hidden;
        opacity: 0;
        transform: scale(0.78) translateY(30px);
      }
      .prayer-toast::before {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 3px;
        background: linear-gradient(90deg,
          transparent 0%,
          var(--tc-gold-light, #d4b97a) 30%,
          #f0c060 50%,
          var(--tc-gold-light, #d4b97a) 70%,
          transparent 100%);
        background-size: 200% 100%;
        animation: toast-shimmer 2.5s ease-in-out infinite;
      }
      @keyframes toast-shimmer {
        0%  { background-position: -200% center; }
        100%{ background-position: 200% center; }
      }
      .prayer-toast::after {
        content: '';
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 85% 85%, rgba(180,140,60,.07) 0%, transparent 40%),
          radial-gradient(circle at 15% 90%, rgba(212,185,122,.05) 0%, transparent 35%);
        pointer-events: none;
        z-index: 0;
      }
      .prayer-toast > * { position: relative; z-index: 1; }
      .toast-img-wrap {
        margin: 0 auto 18px;
        width: 150px;
        height: auto;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .toast-img-wrap img {
        width: 100%;
        height: auto;
        object-fit: contain;
        display: block;
        filter: drop-shadow(0 8px 20px rgba(180,140,60,.2));
      }
      .toast-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: rgba(180,140,60,.1);
        border: 1px solid rgba(180,140,60,.2);
        border-radius: 100px;
        padding: 4px 14px;
        font-family: 'DM Sans', sans-serif;
        font-size: 0.68rem;
        color: var(--tc-gold, #b48c3c);
        letter-spacing: 0.1em;
        text-transform: uppercase;
        font-weight: 600;
        margin-bottom: 12px;
      }
      .toast-badge i { font-size: 0.7rem; }
      .toast-title {
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: 1.65rem;
        color: var(--tc-brown, #2a1f0e);
        line-height: 1.3;
        margin-bottom: 10px;
        font-weight: 500;
      }
      .toast-title em {
        color: var(--tc-gold, #b48c3c);
        font-style: italic;
      }
      .toast-subtitle {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.83rem;
        color: var(--tc-text-mid, #7a6445);
        letter-spacing: 0.02em;
        margin-bottom: 22px;
        line-height: 1.7;
        padding: 0 8px;
      }
      .toast-seal {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        margin-bottom: 22px;
      }
      .toast-seal__line {
        flex: 1;
        height: 1px;
        background: var(--tc-gold-pale, #e8d9b0);
        max-width: 60px;
      }
      .toast-seal__icon {
        font-size: 1rem;
        color: var(--tc-gold, #b48c3c);
        opacity: 0.7;
      }
      .toast-close {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 12px 36px;
        background: linear-gradient(135deg, #c9a84c 0%, var(--tc-gold, #b48c3c) 100%);
        color: var(--tc-cream, #fdf8f0);
        border: none;
        border-radius: 100px;
        font-family: 'DM Sans', sans-serif;
        font-size: 0.8rem;
        font-weight: 600;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        cursor: pointer;
        box-shadow: 0 6px 22px rgba(180,140,60,.35);
        transition: transform 0.2s, box-shadow 0.2s;
      }
      .toast-close:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 28px rgba(180,140,60,.45);
      }
      .toast-close i { font-size: 0.85rem; }
      .toast-confetti {
        position: absolute;
        inset: 0;
        pointer-events: none;
        overflow: hidden;
        border-radius: 28px;
        z-index: 2;
      }
      .confetti-piece {
        position: absolute;
        width: 6px;
        height: 6px;
        border-radius: 1px;
        opacity: 0;
      }
      .toast-hearts {
        position: absolute;
        inset: 0;
        pointer-events: none;
        overflow: hidden;
        z-index: 2;
      }
      .toast-heart {
        position: absolute;
        bottom: -20px;
        font-size: 1.15rem;
        opacity: 0;
      }
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(20px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      @keyframes floatPetal {
        0%  { transform: translateY(0) rotate(0deg); opacity: 0.7; }
        100%{ transform: translateY(-100vh) rotate(720deg); opacity: 0; }
      }
      .t-error-overlay {
        position: fixed;
        inset: 0;
        background: rgba(30, 20, 8, 0.65);
        backdrop-filter: blur(6px);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        padding: 20px;
      }
      .t-error-overlay.active {
        opacity: 1;
        visibility: visible;
      }
      .t-error-modal {
        background: var(--tc-cream, #fdf8f0);
        border: 2px solid var(--tc-dusty-rose, #d4a5a5);
        border-radius: 24px;
        padding: 32px 24px 28px;
        max-width: 320px;
        width: 100%;
        text-align: center;
        box-shadow: 0 24px 60px rgba(0,0,0,.2);
        transform: scale(0.8) translateY(20px);
        transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .t-error-overlay.active .t-error-modal {
        transform: scale(1) translateY(0);
      }
      .t-error-img {
        width: 120px;
        height: auto;
        object-fit: contain;
        margin: 0 auto 16px;
      }
      .t-error-title {
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: 1.4rem;
        color: var(--tc-brown, #2a1f0e);
        margin-bottom: 8px;
        font-weight: 600;
      }
      .t-error-msg {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.88rem;
        color: var(--tc-text-mid, #7a6445);
        line-height: 1.6;
        margin-bottom: 24px;
      }
      .t-error-btn {
        background: var(--tc-dusty-rose, #d4a5a5);
        color: #fff;
        border: none;
        padding: 12px 24px;
        border-radius: 100px;
        font-family: 'DM Sans', sans-serif;
        font-weight: 600;
        font-size: 0.82rem;
        letter-spacing: 0.08em;
        cursor: pointer;
        width: 100%;
        transition: transform 0.2s, box-shadow 0.2s;
        box-shadow: 0 4px 16px rgba(212,165,165,.35);
      }
      .t-error-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(212,165,165,.45);
      }
      .prayer-empty {
        text-align: center;
        padding: 32px 16px;
        color: var(--tc-text-muted, #a89070);
        font-family: 'DM Sans', sans-serif;
        font-size: 0.85rem;
        line-height: 1.7;
        font-style: italic;
      }
      .prayer-empty i {
        display: block;
        font-size: 2rem;
        margin-bottom: 10px;
        opacity: 0.5;
      }
      @media (max-width: 360px) {
        .prayer-form-card { padding: 22px 16px 20px; }
        .prayer-title { font-size: 1.8rem; }
        .toast-title { font-size: 1.4rem; }
      }
    </style>
    <script>
      if (!document.querySelector('link[href*="font-awesome"], link[href*="fontawesome"]')) {
        var fa = document.createElement('link');
        fa.rel = 'stylesheet';
        fa.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css';
        document.head.appendChild(fa);
      }
    </script>
    <canvas id="petal-canvas"></canvas>
    <div id="prayer-toast-overlay">
      <div class="prayer-toast" id="prayer-toast">
        <div class="toast-confetti" id="toast-confetti"></div>
        <div class="toast-hearts" id="toast-hearts"></div>
        <div class="toast-img-wrap" id="toast-img-wrap">
          <img src="assets/saiseneng.png" alt="sai seneng" id="toast-img"
               onerror="this.parentElement.innerHTML='<i class=\\'fa-solid fa-envelope-open-text\\' style=\\'font-size:3.5rem; color:#b48c3c;\\'></i>'">
        </div>

        <div class="toast-badge">
          <i class="fa-solid fa-lock-open"></i>
          kapsul waktu tersimpan
        </div>

        <h3 class="toast-title">Pesanmu sudah<br>masuk ke <em>kapsul Sai</em> 🤍</h3>
        <p class="toast-subtitle">
          Suatu hari nanti, Syahira kecil akan membuka kapsul ini dan membaca kata-katamu.
          Semoga ia tersenyum 🌸
        </p>

        <div class="toast-seal">
          <div class="toast-seal__line"></div>
          <i class="fa-solid fa-star toast-seal__icon"></i>
          <i class="fa-solid fa-heart toast-seal__icon" style="color:#d4a5a5;"></i>
          <i class="fa-solid fa-star toast-seal__icon"></i>
          <div class="toast-seal__line"></div>
        </div>

        <button class="toast-close" id="toast-close-btn">
          <i class="fa-solid fa-check"></i>
          Aamiin, insyaAllah
        </button>
      </div>
    </div>

    <section class="section prayer-wrapper" id="prayer-section">
      <div class="section__inner">

        <header class="section__header" style="text-align:center; margin-bottom: 8px;">
          <p class="section__eyebrow prayer-eyebrow">Kapsul Waktu</p>
          <h2 class="section__title prayer-title">Untuk <em>Syahira</em></h2>
          <p class="prayer-subtitle">
            Halaman ini adalah sebuah kapsul waktu untuk Syahira saat ia dewasa nanti.<br>
            Ceritakan <strong>harapanmu</strong>, nasihat untuknya,<br>atau fakta menarik hari ini.
          </p>
          <div class="prayer-subtitle-examples">
            <i class="fa-regular fa-lightbulb" style="color:var(--tc-gold); margin-right:4px;"></i>
            Biarkan ia tersenyum membacanya <strong>20 tahun dari sekarang</strong> ✨
            <br>
            <span class="ex-tag">💰 Emas hari ini Rp1.2jt!</span>
            <span class="ex-tag">🎵 Lagu ini lagi viral</span>
            <span class="ex-tag">🌍 Dunia lagi rame soal...</span>
          </div>
          <div class="ornament prayer-ornament">
            <span class="ornament__line"></span>
            <span class="ornament__diamond"></span>
            <span class="ornament__line ornament__line--right"></span>
          </div>
        </header>

        <!-- Live Counter -->
        <div class="prayer-counter" id="prayer-counter">
          <div class="prayer-counter__inner">
            <span class="prayer-counter__dot"></span>
            <span id="prayer-count-text">Memuat pesan...</span>
          </div>
        </div>

        <div class="prayer-form-card" id="prayer-form-card">
          <p class="prayer-form-card__heading">
            <i class="fa-regular fa-envelope"></i>
            Tulis pesanmu
          </p>
          <p class="prayer-form-card__sub">
            Isi nama, konfirmasi kehadiranmu, lalu ketik apa saja. harapan, doa, atau fakta lucu hari ini buat Sai baca nanti 
          </p>
          <form id="prayer-form">
            <div class="prayer-input-wrap">
              <label class="prayer-input-label" id="lbl-nama">
                <i class="fa-regular fa-user" style="margin-right:4px;"></i> Namamu
              </label>
              <input type="text" id="p-nama" class="prayer-input" placeholder="Siapa kamu?" required>
            </div>
            <div class="prayer-input-wrap">
              <label class="prayer-input-label" id="lbl-hadir">
                <i class="fa-regular fa-calendar-check" style="margin-right:4px;"></i> Hadir Nggak?
              </label>
              <select id="p-kehadiran" class="prayer-input" required>
                <option value="" disabled selected>Pilih kehadiranmu...</option>
                <option value="Hadir"> Hadir dong</option>
                <option value="Tidak Hadir"> Maaf yaa, berhalangan</option>
                <option value="Ragu-ragu">Liat nanti yaa</option>
              </select>
            </div>
            <div class="prayer-input-wrap">
              <label class="prayer-input-label" id="lbl-pesan">
                <i class="fa-regular fa-message" style="margin-right:4px;"></i> Pesanmu untuk Sai
              </label>
              <textarea id="p-pesan" class="prayer-input" rows="5"
                placeholder="Hei Sai, waktu kamu baca ini kamu sudah besar... (boleh tulis apa aja. doa, fakta hari ini, atau hal konyol yang kamu alami sekarang!)"
                required></textarea>
            </div>
            <div class="prayer-btn-wrap" id="prayer-btn-wrap">
              <button type="submit" class="prayer-btn" id="p-submit">
                <span id="p-submit-text">
                  <i class="fa-solid fa-paper-plane" style="margin-right:8px;"></i>
                  Masukkan ke Kapsul
                </span>
              </button>
            </div>
          </form>
        </div>

        <!-- List Header -->
        <div class="prayer-list-header" id="prayer-list-header">
          <i class="fa-solid fa-inbox"></i>
          <span class="prayer-list-header__title">Pesan yang Sudah Masuk</span>
          <div class="prayer-list-header__line"></div>
        </div>

        <div class="prayer-list" id="prayer-list"></div>
      </div>
    </section>

    <!-- Error Modal -->
    <div class="t-error-overlay" id="error-modal-overlay">
      <div class="t-error-modal">
        <img src="assets/sainangis.png" alt="Oops" class="t-error-img"
             onerror="this.style.display='none'">
        <h3 class="t-error-title">Ehh, tunggu dulu!</h3>
        <p class="t-error-msg" id="error-modal-text">Sai ga kenal kamu siapa...</p>
        <button class="t-error-btn" id="error-modal-close">
          <i class="fa-solid fa-arrow-left" style="margin-right:6px;"></i>
          Oke, balik dulu
        </button>
      </div>
    </div>
  `;

  container.innerHTML = template;

  (function initPetalCanvas() {
    const canvas = document.getElementById('petal-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() {
      const section = document.getElementById('prayer-section');
      canvas.width  = section ? section.offsetWidth  : window.innerWidth;
      canvas.height = section ? section.offsetHeight : window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const PETAL_COUNT = 22;
    const petals = [];
    const petalColors = [
      'rgba(180,140,60,.25)',
      'rgba(220,190,120,.3)',
      'rgba(245,225,180,.35)',
      'rgba(200,160,80,.2)',
    ];

    for (let i = 0; i < PETAL_COUNT; i++) {
      petals.push({
        x:    Math.random() * canvas.width,
        y:    Math.random() * canvas.height,
        size: 6 + Math.random() * 10,
        vx:   (Math.random() - 0.5) * 0.6,
        vy:   -(0.4 + Math.random() * 0.7),
        rot:  Math.random() * Math.PI * 2,
        vr:   (Math.random() - 0.5) * 0.03,
        color: petalColors[Math.floor(Math.random() * petalColors.length)],
      });
    }

    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.restore();
    }

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      petals.forEach(p => {
        p.x  += p.vx;
        p.y  += p.vy;
        p.rot += p.vr;
        if (p.y < -20) {
          p.y = canvas.height + 20;
          p.x = Math.random() * canvas.width;
        }
        drawPetal(p);
      });
      requestAnimationFrame(loop);
    }
    loop();
  })();

  function runEntranceAnimations() {
    if (typeof gsap === 'undefined') return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.to('.prayer-eyebrow',        { opacity: 1, y: 0, duration: 0.7 })
      .to('.prayer-title',           { opacity: 1, y: 0, duration: 0.75 }, '-=0.4')
      .to('.prayer-subtitle',        { opacity: 1, y: 0, duration: 0.6 },  '-=0.4')
      .to('.prayer-subtitle-examples',{ opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
      .to('.prayer-ornament',        { opacity: 1, scaleX: 1, duration: 0.8, transformOrigin: 'center' }, '-=0.3')
      .to('#prayer-counter',         { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
      .to('#prayer-form-card',       { opacity: 1, y: 0, duration: 0.8 }, '-=0.3');

    tl.to('.prayer-input-label', {
      opacity: 1, x: 0,
      duration: 0.5,
      stagger: 0.12,
    }, '-=0.4');

    tl.to('#prayer-btn-wrap',    { opacity: 1, y: 0, duration: 0.5 }, '-=0.2');
    tl.to('#prayer-list-header', { opacity: 1, y: 0, duration: 0.5 }, '-=0.1');

    gsap.to('#prayer-form-card', {
      boxShadow: '0 10px 48px rgba(180,140,60,.2)',
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    gsap.to('#p-submit', {
      boxShadow: '0 8px 32px rgba(180,140,60,.55)',
      duration: 1.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.create({
      trigger: '#prayer-section',
      start: 'top 80%',
      once: true,
      onEnter: runEntranceAnimations,
    });
  } else {
    setTimeout(runEntranceAnimations, 200);
  }

  function animateNewItems() {
    if (typeof gsap === 'undefined') return;
    const items = document.querySelectorAll('.prayer-item.new-item');
    if (!items.length) return;
    gsap.fromTo(items,
      { opacity: 0, y: 24, scale: 0.97 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
        onComplete: () => items.forEach(i => i.classList.remove('new-item')),
      }
    );
  }

  function showToast() {
    const overlay = document.getElementById('prayer-toast-overlay');
    const toast   = document.getElementById('prayer-toast');
    if (!overlay || !toast) return;

    overlay.classList.add('is-active');

    const confettiEl = document.getElementById('toast-confetti');
    if (confettiEl) {
      confettiEl.innerHTML = '';
      const colors = ['#b48c3c','#e8d9b0','#f0c060','#fff8e7','#c9a84c','#d4b97a','#fdeea0'];
      for (let i = 0; i < 32; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.cssText = `
          left: ${Math.random() * 100}%;
          top: ${-10 + Math.random() * 30}%;
          background: ${colors[Math.floor(Math.random() * colors.length)]};
          width: ${4 + Math.random() * 7}px;
          height: ${4 + Math.random() * 7}px;
          border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        `;
        confettiEl.appendChild(piece);
      }
    }

    const heartsEl = document.getElementById('toast-hearts');
    if (heartsEl) {
      heartsEl.innerHTML = '';
      const emojis = ['🤍','✨','🌸','💛','🌼','⭐','🌟','💌'];
      for (let i = 0; i < 10; i++) {
        const h = document.createElement('div');
        h.className = 'toast-heart';
        h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        h.style.left = `${8 + Math.random() * 84}%`;
        heartsEl.appendChild(h);
      }
    }

    if (typeof gsap !== 'undefined') {
      const tl = gsap.timeline();

      tl.to(overlay, { opacity: 1, duration: 0.4, ease: 'power2.out' });

      tl.to(toast, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.65,
        ease: 'back.out(1.7)',
      }, '-=0.15');

      tl.fromTo('#toast-img-wrap',
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2)' },
        '-=0.4'
      );

      tl.fromTo('.toast-badge',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
        '-=0.2'
      );

      tl.to('.confetti-piece', {
        opacity: 1,
        y: () => 60 + Math.random() * 220,
        x: () => (Math.random() - 0.5) * 180,
        rotation: () => Math.random() * 540 - 270,
        duration: 1.3,
        stagger: 0.03,
        ease: 'power2.out',
      }, '-=0.3');

      tl.to('.toast-heart', {
        opacity: 0.85,
        y: -200,
        duration: () => 1.2 + Math.random() * 0.8,
        stagger: 0.12,
        ease: 'power1.out',
      }, '-=0.8');

      gsap.to('#toast-img-wrap', {
        y: -8,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.toast-seal__icon', {
        rotation: 360,
        duration: 8,
        repeat: -1,
        ease: 'linear',
        transformOrigin: 'center center',
      });

    } else {
      overlay.style.opacity = '1';
      toast.style.opacity   = '1';
      toast.style.transform = 'scale(1) translateY(0)';
    }
  }

  function hideToast() {
    const overlay = document.getElementById('prayer-toast-overlay');
    const toast   = document.getElementById('prayer-toast');
    if (!overlay) return;

    if (typeof gsap !== 'undefined') {
      gsap.to(toast, { scale: 0.9, opacity: 0, y: 20, duration: 0.35, ease: 'power2.in' });
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.4,
        delay: 0.2,
        ease: 'power2.in',
        onComplete: () => {
          overlay.classList.remove('is-active');
          gsap.set(toast, { scale: 0.78, y: 30, opacity: 0 });
        },
      });
    } else {
      overlay.style.opacity = '0';
      overlay.classList.remove('is-active');
    }
  }

  document.getElementById('toast-close-btn')?.addEventListener('click', hideToast);

  document.getElementById('prayer-toast-overlay')?.addEventListener('click', (e) => {
    if (e.target === document.getElementById('prayer-toast-overlay')) hideToast();
  });

  document.getElementById('p-submit')?.addEventListener('click', function (e) {
    const btn    = this;
    const rect   = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'btn-ripple';
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${e.clientX - rect.left - size/2}px;
      top:  ${e.clientY - rect.top  - size/2}px;
    `;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });

  const form          = document.getElementById('prayer-form');
  const listContainer = document.getElementById('prayer-list');
  const submitBtn     = document.getElementById('p-submit');
  const submitText    = document.getElementById('p-submit-text');
  const countText     = document.getElementById('prayer-count-text');
  let lastDataCache   = '';

  const fetchPrayers = async () => {
    try {
      const response = await fetch('api/get_ucapan.php');
      const result   = await response.json();
      if (result.status === 'success') {
        const dataString = JSON.stringify(result.data);
        if (dataString !== lastDataCache) {
          renderPrayers(result.data);
          lastDataCache = dataString;
        }
        if (countText) {
          const n = result.data.length;
          countText.textContent = n === 0
            ? 'Jadilah yang pertama mengisi kapsul ini '
            : `${n} pesan sudah tersimpan dalam kapsul `;
        }
      }
    } catch (error) {
      console.error('Gagal mengambil pesan:', error);
    }
  };

  const renderPrayers = (prayers) => {
    if (prayers.length === 0) {
      listContainer.innerHTML = `
        <div class="prayer-empty">
          <i class="fa-regular fa-envelope"></i>
          Kapsulnya masih kosong nih...<br>
          Jadilah yang pertama meninggalkan pesan untuk Sai! 
        </div>`;
      return;
    }

    listContainer.innerHTML = prayers.map(p => {
      const dateObj = new Date(p.dibuat_pada);
      const dateStr = dateObj.toLocaleDateString('id-ID', {
        day: 'numeric', month: 'long', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
      return `
        <div class="prayer-item new-item">
          <div class="prayer-item__header">
            <span class="prayer-item__name">${p.nama}</span>
            <span class="prayer-item__badge">${p.kehadiran}</span>
          </div>
          <p class="prayer-item__text">${p.pesan}</p>
          <span class="prayer-item__date">
            <i class="fa-regular fa-clock"></i>
            ${dateStr} WIB
          </span>
        </div>
      `;
    }).join('');

    animateNewItems();
  };

  const showErrorModal = (message) => {
    const overlay = document.getElementById('error-modal-overlay');
    const msgText = document.getElementById('error-modal-text');
    if (overlay && msgText) {
      msgText.innerText = message;
      overlay.classList.add('active');
    } else {
      alert(message);
    }
  };

  document.getElementById('error-modal-close')?.addEventListener('click', () => {
    document.getElementById('error-modal-overlay')?.classList.remove('active');
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');

    if (!token) {
      showErrorModal('Sai ga kenal kamu siapa. Pake link undangan yang dikirimin ayah, ya 🥺');
      return;
    }

    const nama      = document.getElementById('p-nama').value;
    const kehadiran = document.getElementById('p-kehadiran').value;
    const pesan     = document.getElementById('p-pesan').value;

    if (submitBtn) {
      submitBtn.disabled = true;
      if (submitText) submitText.innerHTML = '<i class="fa-solid fa-spinner fa-spin" style="margin-right:8px;"></i>Menyimpan<span class="dots"></span>';
    }

    try {
      const response = await fetch('api/submit_ucapan.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nama, kehadiran, pesan, token })
      });

      const result = await response.json();

      if (result.status === 'success') {
        form.reset();
        await fetchPrayers();
        if (typeof showToast === 'function') showToast();
      } else {
        showErrorModal(result.message);
      }
    } catch (error) {
      showErrorModal('Waduh, koneksi terputus. Coba lagi ya! 📡');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (submitText) submitText.innerHTML = '<i class="fa-solid fa-paper-plane" style="margin-right:8px;"></i>Masukkan ke Kapsul';
    }
  });

  if (typeof gsap !== 'undefined') {
    document.querySelectorAll('.prayer-input').forEach(input => {
      input.addEventListener('focus', () => {
        gsap.to(input, {
          boxShadow: '0 0 0 4px rgba(180,140,60,.15), 0 2px 14px rgba(180,140,60,.12)',
          duration: 0.35,
          ease: 'power2.out',
        });
      });
      input.addEventListener('blur', () => {
        gsap.to(input, {
          boxShadow: 'none',
          duration: 0.3,
          ease: 'power2.out',
        });
      });
    });
  }

  fetchPrayers();
  setInterval(fetchPrayers, 3000);

})();