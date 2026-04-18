(function () {
  const container = document.getElementById('view-galeri');
  if (!container) return;

  const template = `
    <style>
      @keyframes shimmer {
        0% { background-position: -200% center; }
        100% { background-position: 200% center; }
      }

      @keyframes floatOrb {
        0%   { transform: translateY(0px) translateX(0px) scale(1); opacity: 0.4; }
        25%  { transform: translateY(-18px) translateX(10px) scale(1.05); opacity: 0.6; }
        50%  { transform: translateY(-30px) translateX(-8px) scale(0.97); opacity: 0.5; }
        75%  { transform: translateY(-12px) translateX(14px) scale(1.03); opacity: 0.65; }
        100% { transform: translateY(0px) translateX(0px) scale(1); opacity: 0.4; }
      }

      @keyframes floatOrbAlt {
        0%   { transform: translateY(0px) translateX(0px) scale(1); opacity: 0.3; }
        30%  { transform: translateY(20px) translateX(-15px) scale(1.06); opacity: 0.5; }
        60%  { transform: translateY(35px) translateX(10px) scale(0.95); opacity: 0.4; }
        100% { transform: translateY(0px) translateX(0px) scale(1); opacity: 0.3; }
      }

      @keyframes rotateHalo {
        0%   { transform: rotate(0deg) scale(1); }
        50%  { transform: rotate(180deg) scale(1.04); }
        100% { transform: rotate(360deg) scale(1); }
      }

      @keyframes pulseGold {
        0%   { box-shadow: 0 0 0 0 rgba(196, 155, 88, 0.35); }
        50%  { box-shadow: 0 0 0 16px rgba(196, 155, 88, 0); }
        100% { box-shadow: 0 0 0 0 rgba(196, 155, 88, 0); }
      }

      @keyframes sparkleAppear {
        0%   { opacity: 0; transform: scale(0) rotate(0deg); }
        50%  { opacity: 1; transform: scale(1.3) rotate(180deg); }
        100% { opacity: 0; transform: scale(0) rotate(360deg); }
      }

      @keyframes gradientShift {
        0%   { background-position: 0% 50%; }
        50%  { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }

      @keyframes lineDraw {
        0%   { width: 0; opacity: 0; }
        100% { width: 100%; opacity: 1; }
      }

      @keyframes fadeSlideUp {
        0%   { opacity: 0; transform: translateY(30px); }
        100% { opacity: 1; transform: translateY(0); }
      }

      @keyframes breathe {
        0%   { transform: scale(1); }
        50%  { transform: scale(1.012); }
        100% { transform: scale(1); }
      }

      @keyframes softGlow {
        0%   { opacity: 0.5; filter: blur(24px); }
        50%  { opacity: 0.8; filter: blur(32px); }
        100% { opacity: 0.5; filter: blur(24px); }
      }

      @keyframes counterUp {
        0%   { opacity: 0; transform: translateY(12px); }
        100% { opacity: 1; transform: translateY(0); }
      }

      @keyframes lightboxIn {
        0%   { opacity: 0; transform: scale(0.88) translateY(20px); }
        60%  { transform: scale(1.02) translateY(-4px); }
        100% { opacity: 1; transform: scale(1) translateY(0); }
      }

      @keyframes ribbonSlide {
        0%   { transform: translateX(-100%); opacity: 0; }
        100% { transform: translateX(0); opacity: 1; }
      }

      @keyframes diamondPulse {
        0%   { transform: rotate(45deg) scale(1); opacity: 0.7; }
        50%  { transform: rotate(45deg) scale(1.4); opacity: 1; }
        100% { transform: rotate(45deg) scale(1); opacity: 0.7; }
      }

      @keyframes navArrowBounce {
        0%   { transform: translateX(0) translateY(-50%); }
        40%  { transform: translateX(5px) translateY(-50%); }
        70%  { transform: translateX(-3px) translateY(-50%); }
        100% { transform: translateX(0) translateY(-50%); }
      }

      @keyframes navArrowBounceLeft {
        0%   { transform: translateX(0) translateY(-50%); }
        40%  { transform: translateX(-5px) translateY(-50%); }
        70%  { transform: translateX(3px) translateY(-50%); }
        100% { transform: translateX(0) translateY(-50%); }
      }

      @keyframes captionReveal {
        0%   { opacity: 0; transform: translateY(100%); }
        100% { opacity: 1; transform: translateY(0); }
      }

      @keyframes overlayWipe {
        0%   { transform: scaleX(1); transform-origin: left; }
        100% { transform: scaleX(0); transform-origin: left; }
      }

      @keyframes dotPulse {
        0%, 80%, 100% { transform: scale(0.8); opacity: 0.5; }
        40%            { transform: scale(1.2); opacity: 1; }
      }

      @keyframes thumbnailActive {
        0%   { box-shadow: 0 0 0 2px transparent; }
        100% { box-shadow: 0 0 0 2px var(--gold); }
      }

      @keyframes countSlide {
        0%   { transform: translateY(-100%); opacity: 0; }
        100% { transform: translateY(0); opacity: 1; }
      }

      @keyframes borderTrace {
        0%   { clip-path: inset(0 100% 100% 0); }
        25%  { clip-path: inset(0 0 100% 0); }
        50%  { clip-path: inset(0 0 0 0); }
        75%  { clip-path: inset(100% 0 0 0); }
        100% { clip-path: inset(0 100% 100% 0); }
      }

      @keyframes floatPetal {
        0%   { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0; }
        10%  { opacity: 0.6; }
        90%  { opacity: 0.4; }
        100% { transform: translateY(-120px) translateX(30px) rotate(720deg); opacity: 0; }
      }

      @keyframes heartFloat {
        0%   { transform: translateY(0) scale(1); opacity: 0.6; }
        50%  { transform: translateY(-40px) scale(1.2); opacity: 1; }
        100% { transform: translateY(-80px) scale(0.5); opacity: 0; }
      }

      @keyframes scanLine {
        0%   { top: -2px; opacity: 0.7; }
        100% { top: 100%; opacity: 0; }
      }

      @keyframes glint {
        0%   { left: -100%; opacity: 0; }
        40%  { opacity: 0.6; }
        100% { left: 200%; opacity: 0; }
      }

      @keyframes maskReveal {
        0%   { clip-path: circle(0% at 50% 50%); }
        100% { clip-path: circle(150% at 50% 50%); }
      }

      @keyframes waveIn {
        0%   { transform: scaleY(0); transform-origin: bottom; }
        100% { transform: scaleY(1); transform-origin: bottom; }
      }

      @keyframes tiltFloat {
        0%   { transform: perspective(800px) rotateX(0deg) rotateY(0deg); }
        25%  { transform: perspective(800px) rotateX(2deg) rotateY(3deg); }
        50%  { transform: perspective(800px) rotateX(-1deg) rotateY(-2deg); }
        75%  { transform: perspective(800px) rotateX(3deg) rotateY(1deg); }
        100% { transform: perspective(800px) rotateX(0deg) rotateY(0deg); }
      }

      @keyframes aureole {
        0%   { transform: rotate(0deg); opacity: 0.15; }
        100% { transform: rotate(360deg); opacity: 0.15; }
      }

      @keyframes zoomPan {
        0%   { transform: scale(1) translate(0, 0); }
        25%  { transform: scale(1.06) translate(-1%, -1%); }
        50%  { transform: scale(1.04) translate(1%, 1%); }
        75%  { transform: scale(1.07) translate(-0.5%, 0.5%); }
        100% { transform: scale(1) translate(0, 0); }
      }

      .galeri-wrapper {
        position: relative;
        padding-top: var(--sp-8);
        padding-bottom: var(--sp-20, 120px);
        background: var(--cream, #faf6f0);
        min-height: 100vh;
        overflow: hidden;
        isolation: isolate;
      }

      .galeri-bg-canvas {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 0;
        overflow: hidden;
      }

      .galeri-bg-gradient {
        position: absolute;
        inset: 0;
        background: radial-gradient(ellipse 80% 60% at 20% 10%, rgba(196,155,88,0.08) 0%, transparent 60%),
                    radial-gradient(ellipse 60% 80% at 80% 90%, rgba(139,90,60,0.06) 0%, transparent 60%),
                    radial-gradient(ellipse 50% 50% at 50% 50%, rgba(250,246,240,0) 0%, var(--cream, #faf6f0) 100%);
      }

      .galeri-orb {
        position: absolute;
        border-radius: 50%;
        filter: blur(60px);
        pointer-events: none;
        will-change: transform, opacity;
      }

      .galeri-orb--1 {
        width: 480px;
        height: 480px;
        background: radial-gradient(circle, rgba(196,155,88,0.18) 0%, transparent 70%);
        top: -80px;
        left: -120px;
        animation: floatOrb 14s ease-in-out infinite;
      }

      .galeri-orb--2 {
        width: 360px;
        height: 360px;
        background: radial-gradient(circle, rgba(139,90,60,0.12) 0%, transparent 70%);
        bottom: 80px;
        right: -60px;
        animation: floatOrbAlt 18s ease-in-out infinite;
      }

      .galeri-orb--3 {
        width: 240px;
        height: 240px;
        background: radial-gradient(circle, rgba(196,155,88,0.1) 0%, transparent 70%);
        top: 40%;
        left: 50%;
        transform: translateX(-50%);
        animation: floatOrb 22s ease-in-out infinite reverse;
      }

      .galeri-halo {
        position: absolute;
        border-radius: 50%;
        pointer-events: none;
        opacity: 0.06;
        border: 1px solid var(--gold, #c49b58);
        animation: aureole 40s linear infinite;
      }

      .galeri-halo--1 {
        width: 700px;
        height: 700px;
        top: 50%;
        left: 50%;
        margin-left: -350px;
        margin-top: -350px;
      }

      .galeri-halo--2 {
        width: 1000px;
        height: 1000px;
        top: 50%;
        left: 50%;
        margin-left: -500px;
        margin-top: -500px;
        animation-direction: reverse;
        animation-duration: 60s;
        opacity: 0.04;
      }

      .galeri-halo--3 {
        width: 400px;
        height: 400px;
        top: 50%;
        left: 50%;
        margin-left: -200px;
        margin-top: -200px;
        animation-duration: 28s;
        opacity: 0.08;
      }

      .galeri-petals {
        position: absolute;
        inset: 0;
        pointer-events: none;
        overflow: hidden;
      }

      .galeri-petal {
        position: absolute;
        width: 8px;
        height: 8px;
        border-radius: 50% 0 50% 0;
        background: rgba(196,155,88,0.3);
        opacity: 0;
        animation: floatPetal linear infinite;
        will-change: transform, opacity;
      }

      .galeri-petal:nth-child(1)  { left: 8%;  bottom: 0; animation-duration: 8s;  animation-delay: 0s;   width: 6px;  height: 6px; }
      .galeri-petal:nth-child(2)  { left: 18%; bottom: 0; animation-duration: 11s; animation-delay: 1.5s; width: 5px;  height: 5px; background: rgba(139,90,60,0.25); }
      .galeri-petal:nth-child(3)  { left: 30%; bottom: 0; animation-duration: 9s;  animation-delay: 3s;   width: 7px;  height: 7px; }
      .galeri-petal:nth-child(4)  { left: 42%; bottom: 0; animation-duration: 12s; animation-delay: 0.8s; width: 4px;  height: 4px; }
      .galeri-petal:nth-child(5)  { left: 55%; bottom: 0; animation-duration: 10s; animation-delay: 2.2s; width: 8px;  height: 8px; background: rgba(196,155,88,0.2); }
      .galeri-petal:nth-child(6)  { left: 65%; bottom: 0; animation-duration: 7s;  animation-delay: 4s;   width: 5px;  height: 5px; }
      .galeri-petal:nth-child(7)  { left: 78%; bottom: 0; animation-duration: 13s; animation-delay: 1s;   width: 6px;  height: 6px; background: rgba(139,90,60,0.2); }
      .galeri-petal:nth-child(8)  { left: 88%; bottom: 0; animation-duration: 9.5s;animation-delay: 2.8s; width: 7px;  height: 7px; }
      .galeri-petal:nth-child(9)  { left: 23%; bottom: 0; animation-duration: 11s; animation-delay: 5s;   width: 5px;  height: 5px; background: rgba(196,155,88,0.35); }
      .galeri-petal:nth-child(10) { left: 72%; bottom: 0; animation-duration: 8.5s;animation-delay: 3.5s; width: 6px;  height: 6px; }
      .galeri-petal:nth-child(11) { left: 48%; bottom: 0; animation-duration: 14s; animation-delay: 0.4s; width: 4px;  height: 4px; background: rgba(139,90,60,0.15); }
      .galeri-petal:nth-child(12) { left: 93%; bottom: 0; animation-duration: 10s; animation-delay: 6s;   width: 7px;  height: 7px; }

      .galeri-wrapper .section__inner--wide {
        position: relative;
        z-index: 1;
      }

      .galeri-header-decor {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-bottom: var(--sp-4, 16px);
      }

      .galeri-header-decor__line {
        width: 1px;
        height: 48px;
        background: linear-gradient(to bottom, transparent, var(--gold, #c49b58), transparent);
        margin-bottom: 8px;
        opacity: 0;
        transform: scaleY(0);
      }

      .galeri-eyebrow-wrap {
        display: flex;
        align-items: center;
        gap: 16px;
        opacity: 0;
        transform: translateY(16px);
      }

      .galeri-eyebrow-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--gold, #c49b58);
        animation: diamondPulse 3s ease-in-out infinite;
      }

      .galeri-title-wrap {
        position: relative;
        overflow: visible;
      }

      .galeri-title-underline {
        position: absolute;
        bottom: -6px;
        left: 50%;
        transform: translateX(-50%);
        height: 2px;
        width: 0;
        background: linear-gradient(to right, transparent, var(--gold, #c49b58), transparent);
        border-radius: 2px;
        transition: width 1.2s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .galeri-title-underline.revealed {
        width: 80%;
      }

      .galeri-count-badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 18px;
        border: 1px solid rgba(196,155,88,0.3);
        border-radius: 100px;
        margin-top: 20px;
        opacity: 0;
        transform: translateY(12px);
        background: rgba(196,155,88,0.06);
        backdrop-filter: blur(4px);
      }

      .galeri-count-badge__num {
        font-family: var(--ff-serif, serif);
        font-size: 1.1rem;
        color: var(--gold, #c49b58);
        font-style: italic;
      }

      .galeri-count-badge__label {
        font-size: 0.72rem;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        color: var(--brown, #8b5a3c);
        opacity: 0.7;
      }

      .galeri-count-badge__dot {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: var(--gold, #c49b58);
        opacity: 0.5;
      }

      .galeri-grid {
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        grid-template-rows: auto;
        gap: var(--sp-5, 20px);
        margin-top: var(--sp-14, 56px);
        position: relative;
      }

      .galeri-item {
        position: relative;
        border-radius: var(--r-card, 16px);
        overflow: hidden;
        cursor: pointer;
        box-shadow: 0 4px 20px rgba(46,35,26,0.08), 0 1px 4px rgba(46,35,26,0.05);
        opacity: 0;
        transform: translateY(50px) scale(0.95);
        will-change: transform, opacity;
        background: var(--brown-pale, #e8ddd4);
        transition: box-shadow 0.6s cubic-bezier(0.4, 0, 0.2, 1),
                    border-radius 0.4s ease;
      }

      .galeri-item:nth-child(1) {
        grid-column: 1 / 6;
        grid-row: 1;
        aspect-ratio: 4 / 5;
      }

      .galeri-item:nth-child(2) {
        grid-column: 6 / 9;
        grid-row: 1;
        aspect-ratio: 3 / 4;
      }

      .galeri-item:nth-child(3) {
        grid-column: 9 / 13;
        grid-row: 1;
        aspect-ratio: 4 / 5;
      }

      .galeri-item:nth-child(4) {
        grid-column: 1 / 5;
        grid-row: 2;
        aspect-ratio: 1 / 1;
      }

      .galeri-item:nth-child(5) {
        grid-column: 5 / 10;
        grid-row: 2;
        aspect-ratio: 5 / 4;
      }

      .galeri-item:nth-child(6) {
        grid-column: 10 / 13;
        grid-row: 2;
        aspect-ratio: 3 / 4;
      }

      .galeri-item:nth-child(7) {
        grid-column: 1 / 4;
        grid-row: 3;
        aspect-ratio: 3 / 4;
      }

      .galeri-item:nth-child(8) {
        grid-column: 4 / 8;
        grid-row: 3;
        aspect-ratio: 4 / 3;
      }

      .galeri-item:nth-child(9) {
        grid-column: 8 / 10;
        grid-row: 3;
        aspect-ratio: 1 / 1;
      }

      .galeri-item:nth-child(10) {
        grid-column: 10 / 13;
        grid-row: 3;
        aspect-ratio: 3 / 4;
      }

      @media (max-width: 1024px) {
        .galeri-grid {
          grid-template-columns: repeat(6, 1fr);
        }

        .galeri-item:nth-child(1)  { grid-column: 1 / 4; grid-row: 1; }
        .galeri-item:nth-child(2)  { grid-column: 4 / 7; grid-row: 1; }
        .galeri-item:nth-child(3)  { grid-column: 1 / 3; grid-row: 2; }
        .galeri-item:nth-child(4)  { grid-column: 3 / 5; grid-row: 2; }
        .galeri-item:nth-child(5)  { grid-column: 5 / 7; grid-row: 2; }
        .galeri-item:nth-child(6)  { grid-column: 1 / 4; grid-row: 3; }
        .galeri-item:nth-child(7)  { grid-column: 4 / 7; grid-row: 3; }
        .galeri-item:nth-child(8)  { grid-column: 1 / 3; grid-row: 4; }
        .galeri-item:nth-child(9)  { grid-column: 3 / 5; grid-row: 4; }
        .galeri-item:nth-child(10) { grid-column: 5 / 7; grid-row: 4; }

        .galeri-item:nth-child(1),
        .galeri-item:nth-child(2),
        .galeri-item:nth-child(3),
        .galeri-item:nth-child(4),
        .galeri-item:nth-child(5),
        .galeri-item:nth-child(6),
        .galeri-item:nth-child(7),
        .galeri-item:nth-child(8),
        .galeri-item:nth-child(9),
        .galeri-item:nth-child(10) {
          aspect-ratio: 4 / 5;
        }
      }

      @media (max-width: 640px) {
        .galeri-grid {
          grid-template-columns: repeat(2, 1fr);
          gap: var(--sp-3, 12px);
        }

        .galeri-item:nth-child(1)  { grid-column: 1 / 3; grid-row: 1; aspect-ratio: 3 / 2; }
        .galeri-item:nth-child(2)  { grid-column: 1 / 2; grid-row: 2; aspect-ratio: 4 / 5; }
        .galeri-item:nth-child(3)  { grid-column: 2 / 3; grid-row: 2; aspect-ratio: 4 / 5; }
        .galeri-item:nth-child(4)  { grid-column: 1 / 2; grid-row: 3; aspect-ratio: 4 / 5; }
        .galeri-item:nth-child(5)  { grid-column: 2 / 3; grid-row: 3; aspect-ratio: 4 / 5; }
        .galeri-item:nth-child(6)  { grid-column: 1 / 3; grid-row: 4; aspect-ratio: 3 / 2; }
        .galeri-item:nth-child(7)  { grid-column: 1 / 2; grid-row: 5; aspect-ratio: 4 / 5; }
        .galeri-item:nth-child(8)  { grid-column: 2 / 3; grid-row: 5; aspect-ratio: 4 / 5; }
        .galeri-item:nth-child(9)  { grid-column: 1 / 2; grid-row: 6; aspect-ratio: 4 / 5; }
        .galeri-item:nth-child(10) { grid-column: 2 / 3; grid-row: 6; aspect-ratio: 4 / 5; }
      }

      .galeri-item__inner {
        position: absolute;
        inset: 0;
        overflow: hidden;
      }

      .galeri-item img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        will-change: transform;
        transition: transform 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      }

      .galeri-item:hover img {
        transform: scale(1.1);
      }

      .galeri-item__overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          to top,
          rgba(46, 35, 26, 0.75) 0%,
          rgba(46, 35, 26, 0.3) 40%,
          rgba(46, 35, 26, 0) 70%
        );
        opacity: 0;
        transition: opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        pointer-events: none;
      }

      .galeri-item:hover .galeri-item__overlay {
        opacity: 1;
      }

      .galeri-item__caption {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        padding: 20px 20px 18px;
        transform: translateY(100%);
        transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        pointer-events: none;
        z-index: 3;
      }

      .galeri-item:hover .galeri-item__caption {
        transform: translateY(0);
      }

      .galeri-item__caption-title {
        font-family: var(--ff-serif, serif);
        font-size: 0.95rem;
        color: var(--gold-pale, #e8d5aa);
        font-style: italic;
        margin: 0 0 4px;
        letter-spacing: 0.02em;
        text-shadow: 0 1px 4px rgba(0,0,0,0.4);
      }

      .galeri-item__caption-sub {
        font-size: 0.7rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: rgba(232,213,170,0.7);
        margin: 0;
        text-shadow: 0 1px 4px rgba(0,0,0,0.4);
      }

      .galeri-item__border {
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        z-index: 2;
        border: 1.5px solid transparent;
        transition: border-color 0.5s ease;
      }

      .galeri-item:hover .galeri-item__border {
        border-color: rgba(196,155,88,0.5);
      }

      .galeri-item__glint {
        position: absolute;
        top: 0;
        left: -100%;
        width: 60%;
        height: 100%;
        background: linear-gradient(
          105deg,
          transparent 30%,
          rgba(255,255,255,0.12) 50%,
          transparent 70%
        );
        pointer-events: none;
        z-index: 4;
        opacity: 0;
        transition: none;
      }

      .galeri-item:hover .galeri-item__glint {
        animation: glint 0.9s ease-out forwards;
      }

      .galeri-item__number {
        position: absolute;
        top: 14px;
        right: 14px;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: rgba(46,35,26,0.55);
        backdrop-filter: blur(6px);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.65rem;
        letter-spacing: 0.04em;
        color: var(--gold-pale, #e8d5aa);
        font-family: var(--ff-serif, serif);
        opacity: 0;
        transform: scale(0.6);
        transition: opacity 0.4s ease, transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        z-index: 5;
        pointer-events: none;
        border: 1px solid rgba(196,155,88,0.25);
      }

      .galeri-item:hover .galeri-item__number {
        opacity: 1;
        transform: scale(1);
      }

      .galeri-item__zoom-icon {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
        z-index: 6;
        opacity: 0;
        transition: opacity 0.4s ease;
      }

      .galeri-item:hover .galeri-item__zoom-icon {
        opacity: 1;
      }

      .galeri-item__zoom-icon svg {
        width: 36px;
        height: 36px;
        filter: drop-shadow(0 2px 8px rgba(0,0,0,0.4));
        transform: scale(0.8);
        transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
      }

      .galeri-item:hover .galeri-item__zoom-icon svg {
        transform: scale(1);
      }

      .galeri-item__shimmer {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          135deg,
          rgba(196,155,88,0) 0%,
          rgba(196,155,88,0.04) 40%,
          rgba(196,155,88,0.08) 50%,
          rgba(196,155,88,0.04) 60%,
          rgba(196,155,88,0) 100%
        );
        background-size: 200% 200%;
        opacity: 0;
        pointer-events: none;
        z-index: 1;
        transition: opacity 0.4s ease;
      }

      .galeri-item:hover .galeri-item__shimmer {
        opacity: 1;
        animation: gradientShift 3s ease infinite;
      }

      .galeri-item.is-featured {
        box-shadow: 0 8px 40px rgba(196,155,88,0.18), 0 2px 8px rgba(46,35,26,0.12);
      }

      .galeri-item.is-featured:hover {
        box-shadow: 0 16px 60px rgba(196,155,88,0.3), 0 4px 16px rgba(46,35,26,0.15);
      }

      .galeri-item.is-loading {
        background: linear-gradient(
          100deg,
          rgba(232,221,212,0.8) 0%,
          rgba(246,240,234,0.9) 20%,
          rgba(232,221,212,0.8) 40%
        );
        background-size: 200% 100%;
        animation: shimmer 1.8s ease-in-out infinite;
      }

      .galeri-item.is-loaded {
        animation: none;
        background: none;
      }

      .galeri-separator {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 20px;
        margin: var(--sp-12, 48px) auto var(--sp-6, 24px);
        opacity: 0;
        transform: scaleX(0.6);
      }

      .galeri-separator__line {
        flex: 1;
        max-width: 160px;
        height: 1px;
        background: linear-gradient(to right, transparent, var(--gold, #c49b58), transparent);
        opacity: 0.4;
      }

      .galeri-separator__ornament {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .galeri-separator__diamond {
        width: 6px;
        height: 6px;
        background: var(--gold, #c49b58);
        transform: rotate(45deg);
        opacity: 0.7;
      }

      .galeri-separator__diamond--sm {
        width: 4px;
        height: 4px;
        opacity: 0.4;
      }

      .galeri-footer-note {
        text-align: center;
        margin-top: var(--sp-6, 24px);
        opacity: 0;
        transform: translateY(20px);
      }

      .galeri-footer-note p {
        font-family: var(--ff-serif, serif);
        font-size: 0.95rem;
        font-style: italic;
        color: var(--brown, #8b5a3c);
        opacity: 0.65;
        letter-spacing: 0.04em;
      }

      .galeri-footer-note__hearts {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        margin-top: 10px;
      }

      .galeri-footer-note__heart {
        font-size: 0.9rem;
        color: var(--gold, #c49b58);
        opacity: 0;
        animation: heartFloat 4s ease-in-out infinite;
      }

      .galeri-footer-note__heart:nth-child(1) { animation-delay: 0s;   font-size: 0.7rem; opacity: 0.7; }
      .galeri-footer-note__heart:nth-child(2) { animation-delay: 0.6s; font-size: 1rem;   opacity: 0.9; }
      .galeri-footer-note__heart:nth-child(3) { animation-delay: 1.2s; font-size: 0.7rem; opacity: 0.7; }

      .lightbox {
        position: fixed;
        inset: 0;
        z-index: 9000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.4s ease, visibility 0.4s ease;
        pointer-events: none;
      }

      .lightbox.active {
        opacity: 1;
        visibility: visible;
        pointer-events: all;
      }

      .lightbox__backdrop {
        position: absolute;
        inset: 0;
        background: rgba(26, 18, 12, 0.96);
        backdrop-filter: blur(16px) saturate(0.8);
        -webkit-backdrop-filter: blur(16px) saturate(0.8);
      }

      .lightbox__grain {
        position: absolute;
        inset: 0;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        opacity: 0.03;
        pointer-events: none;
      }

      .lightbox__ambient {
        position: absolute;
        pointer-events: none;
        border-radius: 50%;
        filter: blur(80px);
        transition: all 0.8s ease;
      }

      .lightbox__ambient--1 {
        width: 400px;
        height: 400px;
        background: radial-gradient(circle, rgba(196,155,88,0.12) 0%, transparent 70%);
        top: 10%;
        left: 10%;
        animation: floatOrb 12s ease-in-out infinite;
      }

      .lightbox__ambient--2 {
        width: 300px;
        height: 300px;
        background: radial-gradient(circle, rgba(139,90,60,0.08) 0%, transparent 70%);
        bottom: 15%;
        right: 10%;
        animation: floatOrbAlt 16s ease-in-out infinite;
      }

      .lightbox__stage {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        align-items: center;
        max-width: 90vw;
        max-height: 90vh;
      }

      .lightbox__frame {
        position: relative;
        display: inline-flex;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 40px 100px rgba(0,0,0,0.6),
                    0 0 0 1px rgba(196,155,88,0.2),
                    0 0 60px rgba(196,155,88,0.08);
        transform: scale(0.92) translateY(20px);
        transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1),
                    box-shadow 0.6s ease;
      }

      .lightbox.active .lightbox__frame {
        transform: scale(1) translateY(0);
        box-shadow: 0 60px 120px rgba(0,0,0,0.7),
                    0 0 0 1px rgba(196,155,88,0.3),
                    0 0 80px rgba(196,155,88,0.12);
      }

      .lightbox__img {
        display: block;
        max-width: 85vw;
        max-height: 75vh;
        object-fit: contain;
        border-radius: 16px;
        user-select: none;
        -webkit-user-drag: none;
      }

      .lightbox__frame-border {
        position: absolute;
        inset: 0;
        border-radius: 16px;
        border: 1px solid rgba(196,155,88,0.25);
        pointer-events: none;
        z-index: 5;
      }

      .lightbox__frame-corner {
        position: absolute;
        width: 24px;
        height: 24px;
        pointer-events: none;
        z-index: 6;
      }

      .lightbox__frame-corner--tl { top: 8px;  left: 8px; }
      .lightbox__frame-corner--tr { top: 8px;  right: 8px; transform: scaleX(-1); }
      .lightbox__frame-corner--bl { bottom: 8px; left: 8px; transform: scaleY(-1); }
      .lightbox__frame-corner--br { bottom: 8px; right: 8px; transform: scale(-1,-1); }

      .lightbox__frame-corner svg {
        width: 100%;
        height: 100%;
      }

      .lightbox__info {
        display: flex;
        align-items: center;
        gap: 20px;
        margin-top: 20px;
        transform: translateY(10px);
        opacity: 0;
        transition: transform 0.5s ease 0.2s, opacity 0.5s ease 0.2s;
      }

      .lightbox.active .lightbox__info {
        transform: translateY(0);
        opacity: 1;
      }

      .lightbox__info-line {
        width: 40px;
        height: 1px;
        background: linear-gradient(to right, transparent, rgba(196,155,88,0.5));
      }

      .lightbox__info-line--right {
        background: linear-gradient(to left, transparent, rgba(196,155,88,0.5));
      }

      .lightbox__caption-text {
        text-align: center;
      }

      .lightbox__caption-title {
        font-family: var(--ff-serif, serif);
        font-size: 1rem;
        color: var(--gold-pale, #e8d5aa);
        font-style: italic;
        margin: 0 0 4px;
        letter-spacing: 0.04em;
      }

      .lightbox__caption-counter {
        font-size: 0.7rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: rgba(232,213,170,0.45);
      }

      .lightbox__close {
        position: fixed;
        top: 28px;
        right: 36px;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: rgba(46,35,26,0.7);
        border: 1px solid rgba(196,155,88,0.3);
        backdrop-filter: blur(8px);
        color: var(--gold-pale, #e8d5aa);
        font-size: 1.2rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10;
        transition: background 0.3s ease,
                    border-color 0.3s ease,
                    transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
                    box-shadow 0.3s ease;
        transform: scale(0.9);
        opacity: 0;
      }

      .lightbox.active .lightbox__close {
        transform: scale(1);
        opacity: 1;
        transition-delay: 0.15s;
      }

      .lightbox__close:hover {
        background: rgba(196,155,88,0.2);
        border-color: var(--gold, #c49b58);
        box-shadow: 0 0 20px rgba(196,155,88,0.2);
        transform: scale(1.08) rotate(90deg) !important;
      }

      .lightbox__close svg {
        width: 18px;
        height: 18px;
        pointer-events: none;
      }

      .lightbox__nav {
        position: fixed;
        top: 50%;
        transform: translateY(-50%);
        width: 52px;
        height: 52px;
        border-radius: 50%;
        background: rgba(46,35,26,0.65);
        border: 1px solid rgba(196,155,88,0.25);
        backdrop-filter: blur(8px);
        color: var(--gold-pale, #e8d5aa);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10;
        transition: background 0.3s ease,
                    border-color 0.3s ease,
                    transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
                    box-shadow 0.3s ease,
                    opacity 0.3s ease;
        opacity: 0;
      }

      .lightbox.active .lightbox__nav {
        opacity: 1;
        transition-delay: 0.2s;
      }

      .lightbox__nav:hover {
        background: rgba(196,155,88,0.18);
        border-color: rgba(196,155,88,0.5);
        box-shadow: 0 0 24px rgba(196,155,88,0.15);
      }

      .lightbox__nav svg {
        width: 20px;
        height: 20px;
        pointer-events: none;
      }

      .lightbox__nav--prev {
        left: 28px;
      }

      .lightbox__nav--prev:hover {
        transform: translateY(-50%) translateX(-3px);
      }

      .lightbox__nav--next {
        right: 28px;
      }

      .lightbox__nav--next:hover {
        transform: translateY(-50%) translateX(3px);
      }

      .lightbox__dots {
        position: fixed;
        bottom: 32px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        gap: 8px;
        align-items: center;
        z-index: 10;
        opacity: 0;
        transition: opacity 0.4s ease 0.3s;
      }

      .lightbox.active .lightbox__dots {
        opacity: 1;
      }

      .lightbox__dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: rgba(196,155,88,0.3);
        border: 1px solid rgba(196,155,88,0.4);
        cursor: pointer;
        transition: all 0.3s ease;
      }

      .lightbox__dot.active {
        background: var(--gold, #c49b58);
        width: 18px;
        border-radius: 3px;
        box-shadow: 0 0 8px rgba(196,155,88,0.5);
      }

      .lightbox__thumbnail-strip {
        position: fixed;
        bottom: 56px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        gap: 8px;
        z-index: 10;
        opacity: 0;
        transition: opacity 0.4s ease 0.25s;
        padding: 8px;
        border-radius: 12px;
        background: rgba(26,18,12,0.5);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(196,155,88,0.1);
        max-width: calc(100vw - 120px);
        overflow-x: auto;
        scrollbar-width: none;
      }

      .lightbox__thumbnail-strip::-webkit-scrollbar {
        display: none;
      }

      .lightbox.active .lightbox__thumbnail-strip {
        opacity: 1;
      }

      .lightbox__thumb {
        width: 48px;
        height: 48px;
        border-radius: 6px;
        object-fit: cover;
        cursor: pointer;
        opacity: 0.45;
        border: 1.5px solid transparent;
        transition: opacity 0.3s ease,
                    border-color 0.3s ease,
                    transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
                    box-shadow 0.3s ease;
        flex-shrink: 0;
      }

      .lightbox__thumb:hover,
      .lightbox__thumb.active {
        opacity: 1;
        border-color: var(--gold, #c49b58);
        transform: scale(1.1);
        box-shadow: 0 4px 12px rgba(196,155,88,0.3);
      }

      .lightbox__touch-hint {
        position: absolute;
        bottom: 120px;
        left: 50%;
        transform: translateX(-50%);
        display: none;
        align-items: center;
        gap: 8px;
        color: rgba(232,213,170,0.4);
        font-size: 0.7rem;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        z-index: 10;
      }

      @media (pointer: coarse) {
        .lightbox__touch-hint {
          display: flex;
        }
      }

      .galeri-scroll-progress {
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 2px;
        background: linear-gradient(to right, var(--gold, #c49b58), rgba(232,213,170,0.8));
        z-index: 8000;
        pointer-events: none;
        transition: width 0.1s ease;
        transform-origin: left;
      }

      .galeri-sparkle {
        position: absolute;
        pointer-events: none;
        z-index: 8;
        will-change: transform, opacity;
      }

      .galeri-sparkle svg {
        width: 100%;
        height: 100%;
      }

      .galeri-item__scan-line {
        position: absolute;
        left: 0;
        width: 100%;
        height: 2px;
        background: linear-gradient(to right, transparent, rgba(196,155,88,0.4), transparent);
        pointer-events: none;
        z-index: 7;
        opacity: 0;
        top: -2px;
      }

      .galeri-item:hover .galeri-item__scan-line {
        animation: scanLine 1.4s ease-out forwards;
      }

      @media (max-width: 640px) {
        .lightbox__thumbnail-strip {
          bottom: 48px;
        }

        .lightbox__nav--prev { left: 12px; }
        .lightbox__nav--next { right: 12px; }

        .lightbox__close {
          top: 16px;
          right: 16px;
          width: 40px;
          height: 40px;
        }

        .lightbox__img {
          max-height: 65vh;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .galeri-petal,
        .galeri-orb,
        .galeri-halo,
        .galeri-footer-note__heart,
        .galeri-item__glint,
        .galeri-item__shimmer {
          animation: none !important;
        }

        .galeri-item {
          opacity: 1 !important;
          transform: none !important;
        }

        .lightbox__frame {
          transform: none !important;
        }
      }
    </style>

    <div class="galeri-scroll-progress" id="galeri-scroll-progress"></div>

    <section class="section galeri-wrapper" id="galeri-section">

      <div class="galeri-bg-canvas" aria-hidden="true">
        <div class="galeri-bg-gradient"></div>
        <div class="galeri-orb galeri-orb--1"></div>
        <div class="galeri-orb galeri-orb--2"></div>
        <div class="galeri-orb galeri-orb--3"></div>
        <div class="galeri-halo galeri-halo--1"></div>
        <div class="galeri-halo galeri-halo--2"></div>
        <div class="galeri-halo galeri-halo--3"></div>
        <div class="galeri-petals" aria-hidden="true">
          <span class="galeri-petal"></span>
          <span class="galeri-petal"></span>
          <span class="galeri-petal"></span>
          <span class="galeri-petal"></span>
          <span class="galeri-petal"></span>
          <span class="galeri-petal"></span>
          <span class="galeri-petal"></span>
          <span class="galeri-petal"></span>
          <span class="galeri-petal"></span>
          <span class="galeri-petal"></span>
          <span class="galeri-petal"></span>
          <span class="galeri-petal"></span>
        </div>
      </div>

      <div class="section__inner--wide">

        <header class="section__header">

          <div class="galeri-header-decor">
            <div class="galeri-header-decor__line" id="galeri-header-line"></div>
            <div class="galeri-eyebrow-wrap" id="galeri-eyebrow-wrap">
              <span class="galeri-eyebrow-dot"></span>
              <p class="section__eyebrow">Momen Bahagia</p>
              <span class="galeri-eyebrow-dot"></span>
            </div>
          </div>

          <div class="galeri-title-wrap" id="galeri-title-wrap">
            <h2 class="section__title" id="galeri-title" style="opacity:0;transform:translateY(24px);">
              Galeri <em>Syahira</em>
            </h2>
            <div class="galeri-title-underline" id="galeri-title-underline"></div>
          </div>

          <div class="ornament" aria-hidden="true" id="galeri-ornament" style="opacity:0;transform:scaleX(0.4);">
            <span class="ornament__line"></span>
            <span class="ornament__diamond"></span>
            <span class="ornament__line ornament__line--right"></span>
          </div>

          <p class="section__lead" id="galeri-lead" style="opacity:0;transform:translateY(18px);">
            Setiap potret adalah doa dan kenangan yang terukir indah.
          </p>

          <div class="galeri-count-badge" id="galeri-count-badge">
            <span class="galeri-count-badge__num">10</span>
            <span class="galeri-count-badge__dot"></span>
            <span class="galeri-count-badge__label">Kenangan Terpilih</span>
          </div>

        </header>

        <div class="galeri-grid" id="galeri-grid">

          <div class="galeri-item is-featured is-loading" data-index="0" data-title="Senyum Pertama" data-sub="Momen tak ternilai">
            <div class="galeri-item__inner">
              <img src="assets/saiku.jpeg" alt="Foto Syahira 1" loading="eager">
              <div class="galeri-item__shimmer"></div>
              <div class="galeri-item__overlay"></div>
              <div class="galeri-item__caption">
                <p class="galeri-item__caption-title">Senyum Pertama</p>
                <p class="galeri-item__caption-sub">Momen tak ternilai</p>
              </div>
              <div class="galeri-item__border"></div>
              <div class="galeri-item__glint"></div>
              <div class="galeri-item__number">01</div>
              <div class="galeri-item__scan-line"></div>
              <div class="galeri-item__zoom-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="rgba(232,213,170,0.9)" stroke-width="1.5">
                  <circle cx="11" cy="11" r="7"/>
                  <line x1="16.5" y1="16.5" x2="22" y2="22"/>
                  <line x1="8" y1="11" x2="14" y2="11"/>
                  <line x1="11" y1="8" x2="11" y2="14"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="galeri-item is-loading" data-index="1" data-title="Cahaya Hari Ini" data-sub="Sepenuh hati">
            <div class="galeri-item__inner">
              <img src="assets/foto-anak.jpg" alt="Foto Syahira 2" loading="lazy" onerror="this.src='assets/saiku.jpeg'">
              <div class="galeri-item__shimmer"></div>
              <div class="galeri-item__overlay"></div>
              <div class="galeri-item__caption">
                <p class="galeri-item__caption-title">Cahaya Hari Ini</p>
                <p class="galeri-item__caption-sub">Sepenuh hati</p>
              </div>
              <div class="galeri-item__border"></div>
              <div class="galeri-item__glint"></div>
              <div class="galeri-item__number">02</div>
              <div class="galeri-item__scan-line"></div>
              <div class="galeri-item__zoom-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="rgba(232,213,170,0.9)" stroke-width="1.5">
                  <circle cx="11" cy="11" r="7"/>
                  <line x1="16.5" y1="16.5" x2="22" y2="22"/>
                  <line x1="8" y1="11" x2="14" y2="11"/>
                  <line x1="11" y1="8" x2="11" y2="14"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="galeri-item is-loading" data-index="2" data-title="Bunga Kecilku" data-sub="Tumbuh dengan cinta">
            <div class="galeri-item__inner">
              <img src="assets/saiku.jpeg" alt="Foto Syahira 3" loading="lazy">
              <div class="galeri-item__shimmer"></div>
              <div class="galeri-item__overlay"></div>
              <div class="galeri-item__caption">
                <p class="galeri-item__caption-title">Bunga Kecilku</p>
                <p class="galeri-item__caption-sub">Tumbuh dengan cinta</p>
              </div>
              <div class="galeri-item__border"></div>
              <div class="galeri-item__glint"></div>
              <div class="galeri-item__number">03</div>
              <div class="galeri-item__scan-line"></div>
              <div class="galeri-item__zoom-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="rgba(232,213,170,0.9)" stroke-width="1.5">
                  <circle cx="11" cy="11" r="7"/>
                  <line x1="16.5" y1="16.5" x2="22" y2="22"/>
                  <line x1="8" y1="11" x2="14" y2="11"/>
                  <line x1="11" y1="8" x2="11" y2="14"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="galeri-item is-loading" data-index="3" data-title="Tawa Syahira" data-sub="Suara terindah">
            <div class="galeri-item__inner">
              <img src="assets/saiku.jpeg" alt="Foto Syahira 4" loading="lazy">
              <div class="galeri-item__shimmer"></div>
              <div class="galeri-item__overlay"></div>
              <div class="galeri-item__caption">
                <p class="galeri-item__caption-title">Tawa Syahira</p>
                <p class="galeri-item__caption-sub">Suara terindah</p>
              </div>
              <div class="galeri-item__border"></div>
              <div class="galeri-item__glint"></div>
              <div class="galeri-item__number">04</div>
              <div class="galeri-item__scan-line"></div>
              <div class="galeri-item__zoom-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="rgba(232,213,170,0.9)" stroke-width="1.5">
                  <circle cx="11" cy="11" r="7"/>
                  <line x1="16.5" y1="16.5" x2="22" y2="22"/>
                  <line x1="8" y1="11" x2="14" y2="11"/>
                  <line x1="11" y1="8" x2="11" y2="14"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="galeri-item is-featured is-loading" data-index="4" data-title="Mahkota Keluarga" data-sub="Anugerah terbesar">
            <div class="galeri-item__inner">
              <img src="assets/foto-anak.jpg" alt="Foto Syahira 5" loading="lazy" onerror="this.src='assets/saiku.jpeg'">
              <div class="galeri-item__shimmer"></div>
              <div class="galeri-item__overlay"></div>
              <div class="galeri-item__caption">
                <p class="galeri-item__caption-title">Mahkota Keluarga</p>
                <p class="galeri-item__caption-sub">Anugerah terbesar</p>
              </div>
              <div class="galeri-item__border"></div>
              <div class="galeri-item__glint"></div>
              <div class="galeri-item__number">05</div>
              <div class="galeri-item__scan-line"></div>
              <div class="galeri-item__zoom-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="rgba(232,213,170,0.9)" stroke-width="1.5">
                  <circle cx="11" cy="11" r="7"/>
                  <line x1="16.5" y1="16.5" x2="22" y2="22"/>
                  <line x1="8" y1="11" x2="14" y2="11"/>
                  <line x1="11" y1="8" x2="11" y2="14"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="galeri-item is-loading" data-index="5" data-title="Mata Berbinar" data-sub="Penuh mimpi">
            <div class="galeri-item__inner">
              <img src="assets/saiku.jpeg" alt="Foto Syahira 6" loading="lazy">
              <div class="galeri-item__shimmer"></div>
              <div class="galeri-item__overlay"></div>
              <div class="galeri-item__caption">
                <p class="galeri-item__caption-title">Mata Berbinar</p>
                <p class="galeri-item__caption-sub">Penuh mimpi</p>
              </div>
              <div class="galeri-item__border"></div>
              <div class="galeri-item__glint"></div>
              <div class="galeri-item__number">06</div>
              <div class="galeri-item__scan-line"></div>
              <div class="galeri-item__zoom-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="rgba(232,213,170,0.9)" stroke-width="1.5">
                  <circle cx="11" cy="11" r="7"/>
                  <line x1="16.5" y1="16.5" x2="22" y2="22"/>
                  <line x1="8" y1="11" x2="14" y2="11"/>
                  <line x1="11" y1="8" x2="11" y2="14"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="galeri-item is-loading" data-index="6" data-title="Detik Penuh Kasih" data-sub="Kenangan abadi">
            <div class="galeri-item__inner">
              <img src="assets/saiku.jpeg" alt="Foto Syahira 7" loading="lazy">
              <div class="galeri-item__shimmer"></div>
              <div class="galeri-item__overlay"></div>
              <div class="galeri-item__caption">
                <p class="galeri-item__caption-title">Detik Penuh Kasih</p>
                <p class="galeri-item__caption-sub">Kenangan abadi</p>
              </div>
              <div class="galeri-item__border"></div>
              <div class="galeri-item__glint"></div>
              <div class="galeri-item__number">07</div>
              <div class="galeri-item__scan-line"></div>
              <div class="galeri-item__zoom-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="rgba(232,213,170,0.9)" stroke-width="1.5">
                  <circle cx="11" cy="11" r="7"/>
                  <line x1="16.5" y1="16.5" x2="22" y2="22"/>
                  <line x1="8" y1="11" x2="14" y2="11"/>
                  <line x1="11" y1="8" x2="11" y2="14"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="galeri-item is-loading" data-index="7" data-title="Dunia Baruku" data-sub="Seribu warna">
            <div class="galeri-item__inner">
              <img src="assets/foto-anak.jpg" alt="Foto Syahira 8" loading="lazy" onerror="this.src='assets/saiku.jpeg'">
              <div class="galeri-item__shimmer"></div>
              <div class="galeri-item__overlay"></div>
              <div class="galeri-item__caption">
                <p class="galeri-item__caption-title">Dunia Baruku</p>
                <p class="galeri-item__caption-sub">Seribu warna</p>
              </div>
              <div class="galeri-item__border"></div>
              <div class="galeri-item__glint"></div>
              <div class="galeri-item__number">08</div>
              <div class="galeri-item__scan-line"></div>
              <div class="galeri-item__zoom-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="rgba(232,213,170,0.9)" stroke-width="1.5">
                  <circle cx="11" cy="11" r="7"/>
                  <line x1="16.5" y1="16.5" x2="22" y2="22"/>
                  <line x1="8" y1="11" x2="14" y2="11"/>
                  <line x1="11" y1="8" x2="11" y2="14"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="galeri-item is-loading" data-index="8" data-title="Peluk Hangat" data-sub="Selamanya">
            <div class="galeri-item__inner">
              <img src="assets/saiku.jpeg" alt="Foto Syahira 9" loading="lazy">
              <div class="galeri-item__shimmer"></div>
              <div class="galeri-item__overlay"></div>
              <div class="galeri-item__caption">
                <p class="galeri-item__caption-title">Peluk Hangat</p>
                <p class="galeri-item__caption-sub">Selamanya</p>
              </div>
              <div class="galeri-item__border"></div>
              <div class="galeri-item__glint"></div>
              <div class="galeri-item__number">09</div>
              <div class="galeri-item__scan-line"></div>
              <div class="galeri-item__zoom-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="rgba(232,213,170,0.9)" stroke-width="1.5">
                  <circle cx="11" cy="11" r="7"/>
                  <line x1="16.5" y1="16.5" x2="22" y2="22"/>
                  <line x1="8" y1="11" x2="14" y2="11"/>
                  <line x1="11" y1="8" x2="11" y2="14"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="galeri-item is-loading" data-index="9" data-title="Mahabbah" data-sub="Cinta tak bertepi">
            <div class="galeri-item__inner">
              <img src="assets/saiku.jpeg" alt="Foto Syahira 10" loading="lazy">
              <div class="galeri-item__shimmer"></div>
              <div class="galeri-item__overlay"></div>
              <div class="galeri-item__caption">
                <p class="galeri-item__caption-title">Mahabbah</p>
                <p class="galeri-item__caption-sub">Cinta tak bertepi</p>
              </div>
              <div class="galeri-item__border"></div>
              <div class="galeri-item__glint"></div>
              <div class="galeri-item__number">10</div>
              <div class="galeri-item__scan-line"></div>
              <div class="galeri-item__zoom-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="rgba(232,213,170,0.9)" stroke-width="1.5">
                  <circle cx="11" cy="11" r="7"/>
                  <line x1="16.5" y1="16.5" x2="22" y2="22"/>
                  <line x1="8" y1="11" x2="14" y2="11"/>
                  <line x1="11" y1="8" x2="11" y2="14"/>
                </svg>
              </div>
            </div>
          </div>

        </div>

        <div class="galeri-separator" id="galeri-separator">
          <div class="galeri-separator__line"></div>
          <div class="galeri-separator__ornament">
            <div class="galeri-separator__diamond galeri-separator__diamond--sm"></div>
            <div class="galeri-separator__diamond"></div>
            <div class="galeri-separator__diamond galeri-separator__diamond--sm"></div>
          </div>
          <div class="galeri-separator__line"></div>
        </div>

        <div class="galeri-footer-note" id="galeri-footer-note">
          <p>Semoga setiap foto ini menjadi saksi bisu betapa kamu dicintai.</p>
          <div class="galeri-footer-note__hearts">
            <span class="galeri-footer-note__heart">♥</span>
            <span class="galeri-footer-note__heart">♥</span>
            <span class="galeri-footer-note__heart">♥</span>
          </div>
        </div>

      </div>
    </section>

    <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Tampilan foto">

      <div class="lightbox__backdrop" id="lightbox-backdrop"></div>
      <div class="lightbox__grain"></div>

      <div class="lightbox__ambient lightbox__ambient--1"></div>
      <div class="lightbox__ambient lightbox__ambient--2"></div>

      <div class="lightbox__stage">

        <div class="lightbox__frame" id="lightbox-frame">
          <img src="" alt="" id="lightbox-img" class="lightbox__img" draggable="false">
          <div class="lightbox__frame-border"></div>
          <div class="lightbox__frame-corner lightbox__frame-corner--tl">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M0 16 L0 0 L16 0" stroke="rgba(196,155,88,0.5)" stroke-width="1.5" fill="none"/>
            </svg>
          </div>
          <div class="lightbox__frame-corner lightbox__frame-corner--tr">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M0 16 L0 0 L16 0" stroke="rgba(196,155,88,0.5)" stroke-width="1.5" fill="none"/>
            </svg>
          </div>
          <div class="lightbox__frame-corner lightbox__frame-corner--bl">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M0 16 L0 0 L16 0" stroke="rgba(196,155,88,0.5)" stroke-width="1.5" fill="none"/>
            </svg>
          </div>
          <div class="lightbox__frame-corner lightbox__frame-corner--br">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M0 16 L0 0 L16 0" stroke="rgba(196,155,88,0.5)" stroke-width="1.5" fill="none"/>
            </svg>
          </div>
        </div>

        <div class="lightbox__info" id="lightbox-info">
          <div class="lightbox__info-line"></div>
          <div class="lightbox__caption-text">
            <p class="lightbox__caption-title" id="lightbox-caption-title"></p>
            <p class="lightbox__caption-counter" id="lightbox-caption-counter"></p>
          </div>
          <div class="lightbox__info-line lightbox__info-line--right"></div>
        </div>

      </div>

      <button class="lightbox__close" id="lightbox-close" aria-label="Tutup">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      <button class="lightbox__nav lightbox__nav--prev" id="lightbox-prev" aria-label="Foto sebelumnya">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>

      <button class="lightbox__nav lightbox__nav--next" id="lightbox-next" aria-label="Foto berikutnya">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="9 6 15 12 9 18"/>
        </svg>
      </button>

      <div class="lightbox__dots" id="lightbox-dots"></div>

      <div class="lightbox__thumbnail-strip" id="lightbox-thumbnail-strip"></div>

    </div>
  `;

  container.innerHTML = template;

  const items        = document.querySelectorAll('.galeri-item');
  const itemImgs     = document.querySelectorAll('.galeri-item img');
  const lightbox     = document.getElementById('lightbox');
  const lightboxImg  = document.getElementById('lightbox-img');
  const lightboxFrame = document.getElementById('lightbox-frame');
  const closeBtn     = document.getElementById('lightbox-close');
  const prevBtn      = document.getElementById('lightbox-prev');
  const nextBtn      = document.getElementById('lightbox-next');
  const dotsWrap     = document.getElementById('lightbox-dots');
  const thumbStrip   = document.getElementById('lightbox-thumbnail-strip');
  const captionTitle = document.getElementById('lightbox-caption-title');
  const captionCount = document.getElementById('lightbox-caption-counter');
  const backdrop     = document.getElementById('lightbox-backdrop');
  const scrollBar    = document.getElementById('galeri-scroll-progress');

  let currentIndex = 0;
  let isAnimating  = false;
  let touchStartX  = 0;
  let touchStartY  = 0;
  let touchEndX    = 0;
  let isDragging   = false;

  const galleryData = Array.from(items).map((item, i) => ({
    src:   item.querySelector('img').src,
    alt:   item.querySelector('img').alt,
    title: item.dataset.title || '',
    sub:   item.dataset.sub   || '',
    index: i
  }));

  function buildDots() {
    dotsWrap.innerHTML = '';
    galleryData.forEach((_, i) => {
      const d = document.createElement('button');
      d.className = 'lightbox__dot' + (i === 0 ? ' active' : '');
      d.setAttribute('aria-label', 'Foto ' + (i + 1));
      d.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(d);
    });
  }

  function buildThumbs() {
    thumbStrip.innerHTML = '';
    galleryData.forEach((data, i) => {
      const img = document.createElement('img');
      img.src   = data.src;
      img.alt   = data.alt;
      img.className = 'lightbox__thumb' + (i === 0 ? ' active' : '');
      img.addEventListener('click', () => goTo(i));
      thumbStrip.appendChild(img);
    });
  }

  function updateDots(index) {
    document.querySelectorAll('.lightbox__dot').forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
  }

  function updateThumbs(index) {
    const thumbs = document.querySelectorAll('.lightbox__thumb');
    thumbs.forEach((t, i) => {
      t.classList.toggle('active', i === index);
    });
    if (thumbs[index]) {
      thumbs[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  function updateCaption(index) {
    const data = galleryData[index];
    captionTitle.textContent = data.title;
    captionCount.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(galleryData.length).padStart(2, '0');
  }

  function setImage(index, direction) {
    if (isAnimating) return;
    isAnimating = true;

    const data = galleryData[index];

    if (typeof gsap !== 'undefined') {
      const xFrom = direction === 'next' ? 40 : -40;
      gsap.timeline({
        onComplete: () => { isAnimating = false; }
      })
      .to(lightboxFrame, {
        opacity: 0,
        x: direction === 'next' ? -30 : 30,
        scale: 0.96,
        duration: 0.28,
        ease: 'power2.in'
      })
      .call(() => {
        lightboxImg.src = data.src;
        lightboxImg.alt = data.alt;
        updateCaption(index);
        updateDots(index);
        updateThumbs(index);
      })
      .set(lightboxFrame, { x: xFrom, scale: 0.94 })
      .to(lightboxFrame, {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 0.52,
        ease: 'power3.out'
      });
    } else {
      lightboxImg.src = data.src;
      lightboxImg.alt = data.alt;
      updateCaption(index);
      updateDots(index);
      updateThumbs(index);
      isAnimating = false;
    }
  }

  function openLightbox(index) {
    currentIndex = index;
    const data = galleryData[index];
    lightboxImg.src = data.src;
    lightboxImg.alt = data.alt;

    buildDots();
    buildThumbs();
    updateCaption(index);
    updateDots(index);
    updateThumbs(index);

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (typeof gsap !== 'undefined') {
      gsap.fromTo(lightboxFrame,
        { opacity: 0, scale: 0.88, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.65, ease: 'power3.out', delay: 0.05 }
      );
    }

    spawnSparklesOnOpen();
  }

  function closeLightbox() {
    if (typeof gsap !== 'undefined') {
      gsap.to(lightboxFrame, {
        opacity: 0,
        scale: 0.92,
        y: 16,
        duration: 0.35,
        ease: 'power2.in',
        onComplete: finalizeClose
      });
    } else {
      finalizeClose();
    }
  }

  function finalizeClose() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
      lightboxImg.src = '';
      isAnimating = false;
    }, 100);
  }

  function goTo(index, direction) {
    if (isAnimating) return;
    const dir = direction || (index > currentIndex ? 'next' : 'prev');
    currentIndex = (index + galleryData.length) % galleryData.length;
    setImage(currentIndex, dir);
  }

  function goNext() {
    goTo(currentIndex + 1, 'next');
  }

  function goPrev() {
    goTo(currentIndex - 1, 'prev');
  }

  items.forEach((item) => {
    item.addEventListener('click', () => {
      const index = parseInt(item.dataset.index, 10);
      openLightbox(index);
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', goPrev);
  nextBtn.addEventListener('click', goNext);

  backdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowRight')  goNext();
    if (e.key === 'ArrowLeft')   goPrev();
  });

  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
    isDragging  = false;
  }, { passive: true });

  lightbox.addEventListener('touchmove', (e) => {
    const dx = Math.abs(e.changedTouches[0].clientX - touchStartX);
    const dy = Math.abs(e.changedTouches[0].clientY - touchStartY);
    if (dx > 8 || dy > 8) isDragging = true;
  }, { passive: true });

  lightbox.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (!isDragging) return;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else          goPrev();
    }
  }, { passive: true });

  itemImgs.forEach((img) => {
    const parentItem = img.closest('.galeri-item');
    if (img.complete && img.naturalWidth > 0) {
      parentItem.classList.remove('is-loading');
      parentItem.classList.add('is-loaded');
    } else {
      img.addEventListener('load', () => {
        parentItem.classList.remove('is-loading');
        parentItem.classList.add('is-loaded');
      });
      img.addEventListener('error', () => {
        parentItem.classList.remove('is-loading');
      });
    }
  });

  function spawnSparkle(x, y, color) {
    const el = document.createElement('div');
    el.className = 'galeri-sparkle';
    el.style.cssText = 'position:fixed;pointer-events:none;z-index:9001;width:12px;height:12px;left:' + (x - 6) + 'px;top:' + (y - 6) + 'px;';
    el.innerHTML = '<svg viewBox="0 0 12 12" fill="' + (color || '#c49b58') + '"><path d="M6 0 L6.5 5.5 L12 6 L6.5 6.5 L6 12 L5.5 6.5 L0 6 L5.5 5.5 Z"/></svg>';
    document.body.appendChild(el);
    if (typeof gsap !== 'undefined') {
      gsap.fromTo(el,
        { opacity: 1, scale: 0.2, rotation: 0 },
        {
          opacity: 0,
          scale: 1.8,
          rotation: 180,
          x: (Math.random() - 0.5) * 60,
          y: (Math.random() - 0.5) * 60,
          duration: 0.9 + Math.random() * 0.5,
          ease: 'power2.out',
          onComplete: () => el.remove()
        }
      );
    } else {
      setTimeout(() => el.remove(), 1000);
    }
  }

  function spawnSparklesOnOpen() {
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    const colors = ['#c49b58', '#e8d5aa', '#d4b57a', '#f0e4c4'];
    for (let i = 0; i < 12; i++) {
      setTimeout(() => {
        const angle  = (i / 12) * Math.PI * 2;
        const radius = 80 + Math.random() * 60;
        const sx = cx + Math.cos(angle) * radius;
        const sy = cy + Math.sin(angle) * radius;
        spawnSparkle(sx, sy, colors[i % colors.length]);
      }, i * 40);
    }
  }

  items.forEach((item) => {
    item.addEventListener('mouseenter', (e) => {
      if (Math.random() > 0.5) return;
      const rect   = item.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 4;
      spawnSparkle(cx + (Math.random() - 0.5) * 40, cy + (Math.random() - 0.5) * 30, '#c49b58');
    });
  });

  function initScrollProgress() {
    const section = document.getElementById('galeri-section');
    if (!section || !scrollBar) return;

    function updateProgress() {
      const rect    = section.getBoundingClientRect();
      const total   = section.offsetHeight - window.innerHeight;
      const scrolled = Math.max(0, -rect.top);
      const pct     = total > 0 ? Math.min(100, (scrolled / total) * 100) : 0;
      scrollBar.style.width = pct + '%';

      if (pct > 0 && pct < 100) {
        scrollBar.style.opacity = '1';
      } else {
        scrollBar.style.opacity = '0';
      }
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  initScrollProgress();

  if (typeof gsap !== 'undefined') {

    const hasScrollTrigger = typeof ScrollTrigger !== 'undefined';

    if (hasScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    const headerLine    = document.getElementById('galeri-header-line');
    const eyebrowWrap   = document.getElementById('galeri-eyebrow-wrap');
    const titleEl       = document.getElementById('galeri-title');
    const underlineEl   = document.getElementById('galeri-title-underline');
    const ornamentEl    = document.getElementById('galeri-ornament');
    const leadEl        = document.getElementById('galeri-lead');
    const countBadge    = document.getElementById('galeri-count-badge');
    const separatorEl   = document.getElementById('galeri-separator');
    const footerNote    = document.getElementById('galeri-footer-note');

    const masterTl = gsap.timeline({
      delay: 0.18,
      defaults: { ease: 'power3.out' }
    });

    masterTl
      .to(headerLine, {
        scaleY: 1,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
        transformOrigin: 'top center'
      })
      .to(eyebrowWrap, {
        opacity: 1,
        y: 0,
        duration: 0.7
      }, '-=0.3')
      .to(titleEl, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power4.out'
      }, '-=0.35')
      .call(() => {
        if (underlineEl) underlineEl.classList.add('revealed');
      }, null, '-=0.2')
      .to(ornamentEl, {
        opacity: 1,
        scaleX: 1,
        duration: 0.8,
        ease: 'back.out(1.4)'
      }, '-=0.5')
      .to(leadEl, {
        opacity: 1,
        y: 0,
        duration: 0.7
      }, '-=0.45')
      .to(countBadge, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'back.out(1.6)'
      }, '-=0.3');

    function animateItems() {
      const gridItems = document.querySelectorAll('.galeri-item');

      if (hasScrollTrigger) {
        gsap.to(gridItems, {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.1,
          stagger: {
            each: 0.12,
            from: 'start',
            ease: 'power2.out'
          },
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '#galeri-grid',
            start: 'top 88%',
            toggleActions: 'play none none none'
          }
        });
      } else {
        gsap.to(gridItems, {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          stagger: {
            each: 0.13,
            from: 'start',
            ease: 'power2.out'
          },
          ease: 'power4.out',
          delay: 0.6
        });
      }
    }

    animateItems();

    if (hasScrollTrigger) {
      ScrollTrigger.create({
        trigger: '#galeri-separator',
        start: 'top 90%',
        onEnter: () => {
          gsap.to(separatorEl, {
            opacity: 1,
            scaleX: 1,
            duration: 1,
            ease: 'power3.out'
          });
        }
      });

      ScrollTrigger.create({
        trigger: '#galeri-footer-note',
        start: 'top 92%',
        onEnter: () => {
          gsap.to(footerNote, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out'
          });
        }
      });

      items.forEach((item) => {
        const img = item.querySelector('img');
        ScrollTrigger.create({
          trigger: item,
          start: 'top 95%',
          onEnter: () => {
            gsap.to(img, {
              scale: 1,
              duration: 8,
              ease: 'none',
              repeat: -1,
              yoyo: true,
              keyframes: [
                { scale: 1,    duration: 0 },
                { scale: 1.04, duration: 4 },
                { scale: 1,    duration: 4 }
              ]
            });
          },
          once: true
        });
      });

    } else {
      setTimeout(() => {
        gsap.to(separatorEl, { opacity: 1, scaleX: 1, duration: 1, ease: 'power3.out' });
        gsap.to(footerNote,  { opacity: 1, y: 0,      duration: 0.9, ease: 'power3.out', delay: 0.2 });
      }, 1800);
    }

    items.forEach((item, i) => {
      item.addEventListener('mouseenter', () => {
        gsap.to(item, {
          y: -6,
          scale: 1.02,
          boxShadow: '0 20px 60px rgba(196,155,88,0.25), 0 8px 24px rgba(46,35,26,0.15)',
          duration: 0.45,
          ease: 'power2.out'
        });
      });

      item.addEventListener('mouseleave', () => {
        gsap.to(item, {
          y: 0,
          scale: 1,
          boxShadow: item.classList.contains('is-featured')
            ? '0 8px 40px rgba(196,155,88,0.18), 0 2px 8px rgba(46,35,26,0.12)'
            : '0 4px 20px rgba(46,35,26,0.08), 0 1px 4px rgba(46,35,26,0.05)',
          duration: 0.55,
          ease: 'power3.out'
        });
      });

      item.addEventListener('click', (e) => {
        gsap.timeline()
          .to(item, {
            scale: 0.96,
            duration: 0.12,
            ease: 'power2.in'
          })
          .to(item, {
            scale: 1,
            duration: 0.25,
            ease: 'back.out(2)'
          });
      });
    });

    if (hasScrollTrigger) {
      const parallaxImgs = document.querySelectorAll('.galeri-item img');
      parallaxImgs.forEach((img) => {
        const item = img.closest('.galeri-item');
        gsap.to(img, {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: item,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5
          }
        });
      });
    }

    const orbs = document.querySelectorAll('.galeri-orb');
    if (hasScrollTrigger) {
      orbs.forEach((orb, i) => {
        gsap.to(orb, {
          y: i % 2 === 0 ? -60 : 60,
          x: i % 3 === 0 ? 30 : -20,
          ease: 'none',
          scrollTrigger: {
            trigger: '#galeri-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2.5
          }
        });
      });
    }

    prevBtn.addEventListener('mouseenter', () => {
      gsap.to(prevBtn, { scale: 1.12, duration: 0.3, ease: 'back.out(2)' });
    });
    prevBtn.addEventListener('mouseleave', () => {
      gsap.to(prevBtn, { scale: 1, duration: 0.35, ease: 'power2.out' });
    });

    nextBtn.addEventListener('mouseenter', () => {
      gsap.to(nextBtn, { scale: 1.12, duration: 0.3, ease: 'back.out(2)' });
    });
    nextBtn.addEventListener('mouseleave', () => {
      gsap.to(nextBtn, { scale: 1, duration: 0.35, ease: 'power2.out' });
    });

    closeBtn.addEventListener('mouseenter', () => {
      gsap.to(closeBtn, { rotation: 90, scale: 1.1, duration: 0.4, ease: 'back.out(1.8)' });
    });
    closeBtn.addEventListener('mouseleave', () => {
      gsap.to(closeBtn, { rotation: 0, scale: 1, duration: 0.35, ease: 'power2.out' });
    });

  } else {
    items.forEach((item) => {
      item.style.opacity  = '1';
      item.style.transform = 'none';
    });

    const eyebrowWrap = document.getElementById('galeri-eyebrow-wrap');
    const titleEl     = document.getElementById('galeri-title');
    const ornamentEl  = document.getElementById('galeri-ornament');
    const leadEl      = document.getElementById('galeri-lead');
    const countBadge  = document.getElementById('galeri-count-badge');
    const separatorEl = document.getElementById('galeri-separator');
    const footerNote  = document.getElementById('galeri-footer-note');

    if (eyebrowWrap)  { eyebrowWrap.style.opacity  = '1'; eyebrowWrap.style.transform  = 'none'; }
    if (titleEl)      { titleEl.style.opacity      = '1'; titleEl.style.transform      = 'none'; }
    if (ornamentEl)   { ornamentEl.style.opacity   = '1'; ornamentEl.style.transform   = 'none'; }
    if (leadEl)       { leadEl.style.opacity       = '1'; leadEl.style.transform       = 'none'; }
    if (countBadge)   { countBadge.style.opacity   = '1'; countBadge.style.transform   = 'none'; }
    if (separatorEl)  { separatorEl.style.opacity  = '1'; separatorEl.style.transform  = 'none'; }
    if (footerNote)   { footerNote.style.opacity   = '1'; footerNote.style.transform   = 'none'; }

    const underlineEl = document.getElementById('galeri-title-underline');
    if (underlineEl) underlineEl.classList.add('revealed');
  }

  function handleResize() {
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(handleResize, 250);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (lightbox.classList.contains('active')) {
        closeLightbox();
      }
    }
  });

  (function initMouseParallax() {
    const section = document.getElementById('galeri-section');
    if (!section) return;

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let rafId   = null;
    let isInSection = false;

    const orb1 = section.querySelector('.galeri-orb--1');
    const orb2 = section.querySelector('.galeri-orb--2');
    const orb3 = section.querySelector('.galeri-orb--3');

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function onMouseMove(e) {
      const rect = section.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) {
        isInSection = false;
        return;
      }
      isInSection = true;
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      mouseX = (e.clientX - cx) / (rect.width  / 2);
      mouseY = (e.clientY - cy) / (rect.height / 2);
    }

    function tick() {
      targetX = lerp(targetX, mouseX, 0.06);
      targetY = lerp(targetY, mouseY, 0.06);

      if (isInSection && (orb1 || orb2 || orb3)) {
        if (orb1) {
          orb1.style.transform = 'translate(' + (targetX * 28) + 'px, ' + (targetY * 20) + 'px)';
        }
        if (orb2) {
          orb2.style.transform = 'translate(' + (-targetX * 20) + 'px, ' + (-targetY * 16) + 'px)';
        }
        if (orb3) {
          orb3.style.transform = 'translateX(-50%) translate(' + (targetX * 14) + 'px, ' + (targetY * 10) + 'px)';
        }
      }

      rafId = requestAnimationFrame(tick);
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    container.addEventListener('_destroy', () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    });
  })();

  (function initTiltEffect() {
    const tiltItems = document.querySelectorAll('.galeri-item');
    const MAX_TILT  = 8;
    const SCALE_ON  = 1.025;

    tiltItems.forEach((item) => {
      let rafId = null;
      let currentRX = 0;
      let currentRY = 0;
      let targetRX  = 0;
      let targetRY  = 0;
      let active    = false;

      function lerp(a, b, t) { return a + (b - a) * t; }

      function animate() {
        currentRX = lerp(currentRX, targetRX, 0.1);
        currentRY = lerp(currentRY, targetRY, 0.1);

        if (Math.abs(currentRX) < 0.01 && Math.abs(currentRY) < 0.01 && !active) {
          item.style.transform = '';
          cancelAnimationFrame(rafId);
          rafId = null;
          return;
        }

        const depth    = 600;
        const glossX   = 50 + currentRY * 3;
        const glossY   = 50 + currentRX * 3;
        item.style.transform = 'perspective(' + depth + 'px) rotateX(' + (-currentRX) + 'deg) rotateY(' + currentRY + 'deg) scale3d(' + SCALE_ON + ',' + SCALE_ON + ',1)';

        rafId = requestAnimationFrame(animate);
      }

      item.addEventListener('mousemove', (e) => {
        active = true;
        const rect = item.getBoundingClientRect();
        const nx   = (e.clientX - rect.left) / rect.width  - 0.5;
        const ny   = (e.clientY - rect.top)  / rect.height - 0.5;
        targetRX   = ny * MAX_TILT * 2;
        targetRY   = nx * MAX_TILT * 2;
        if (!rafId) rafId = requestAnimationFrame(animate);
      });

      item.addEventListener('mouseleave', () => {
        active  = false;
        targetRX = 0;
        targetRY = 0;
        if (!rafId) rafId = requestAnimationFrame(animate);
      });
    });
  })();

  (function initCustomCursor() {
    const section = document.getElementById('galeri-section');
    if (!section) return;

    const style = document.createElement('style');
    style.textContent = `
      .galeri-cursor {
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        mix-blend-mode: difference;
        transition: opacity 0.3s ease;
        will-change: transform;
      }
      .galeri-cursor__dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--gold, #c49b58);
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        transition: transform 0.15s ease, opacity 0.2s ease;
      }
      .galeri-cursor__ring {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: 1.5px solid rgba(196,155,88,0.6);
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(1);
        transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1),
                    width 0.4s ease,
                    height 0.4s ease,
                    border-color 0.3s ease,
                    opacity 0.3s ease;
      }
      .galeri-cursor--hover .galeri-cursor__ring {
        transform: translate(-50%, -50%) scale(1.6);
        border-color: rgba(196,155,88,0.9);
        width: 40px;
        height: 40px;
      }
      .galeri-cursor--hover .galeri-cursor__dot {
        transform: translate(-50%, -50%) scale(0.4);
        opacity: 0.6;
      }
      @media (pointer: coarse) {
        .galeri-cursor { display: none !important; }
      }
    `;
    document.head.appendChild(style);

    const cursor = document.createElement('div');
    cursor.className = 'galeri-cursor';
    cursor.innerHTML = '<div class="galeri-cursor__ring"></div><div class="galeri-cursor__dot"></div>';
    document.body.appendChild(cursor);

    let cx = -100;
    let cy = -100;
    let tx = -100;
    let ty = -100;
    let cursorRaf = null;
    let visible   = false;

    function lerpCursor(a, b, t) { return a + (b - a) * t; }

    function updateCursor() {
      cx = lerpCursor(cx, tx, 0.18);
      cy = lerpCursor(cy, ty, 0.18);
      cursor.style.transform = 'translate(' + (cx - 18) + 'px, ' + (cy - 18) + 'px)';
      cursorRaf = requestAnimationFrame(updateCursor);
    }

    window.addEventListener('mousemove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        cx = tx;
        cy = ty;
        cursor.style.opacity = '1';
        visible = true;
      }
    }, { passive: true });

    const hoverTargets = section.querySelectorAll('.galeri-item, .galeri-item img');
    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', () => cursor.classList.add('galeri-cursor--hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('galeri-cursor--hover'));
    });

    section.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
      visible = false;
    });

    section.addEventListener('mouseenter', () => {
      cursor.style.opacity = '1';
      visible = true;
    });

    cursorRaf = requestAnimationFrame(updateCursor);
  })();

  (function initIntersectionReveal() {
    if (!('IntersectionObserver' in window)) return;

    const items = document.querySelectorAll('.galeri-item');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-visible', 'true');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px'
    });

    items.forEach((item) => observer.observe(item));
  })();

  (function initAccessibility() {
    const lightboxEl = document.getElementById('lightbox');
    const closeButton = document.getElementById('lightbox-close');
    const prevButton  = document.getElementById('lightbox-prev');
    const nextButton  = document.getElementById('lightbox-next');

    if (!lightboxEl) return;

    const focusableElements = [closeButton, prevButton, nextButton].filter(Boolean);

    lightboxEl.addEventListener('keydown', (e) => {
      if (!lightboxEl.classList.contains('active')) return;

      if (e.key === 'Tab') {
        e.preventDefault();
        const current = document.activeElement;
        const idx     = focusableElements.indexOf(current);
        if (e.shiftKey) {
          const prev = idx <= 0 ? focusableElements.length - 1 : idx - 1;
          focusableElements[prev] && focusableElements[prev].focus();
        } else {
          const next = idx >= focusableElements.length - 1 ? 0 : idx + 1;
          focusableElements[next] && focusableElements[next].focus();
        }
      }
    });

    const origOpen = openLightbox;
    lightboxEl.addEventListener('_open', () => {
      setTimeout(() => {
        if (closeButton) closeButton.focus();
      }, 300);
    });
  })();

  (function initImageLazyReveal() {
    const imgs = document.querySelectorAll('.galeri-item img[loading="lazy"]');
    if (!('IntersectionObserver' in window)) return;

    const imgObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img  = entry.target;
          const item = img.closest('.galeri-item');

          img.addEventListener('load', () => {
            if (item) {
              item.classList.remove('is-loading');
              item.classList.add('is-loaded');
              if (typeof gsap !== 'undefined') {
                gsap.fromTo(img,
                  { filter: 'blur(8px) saturate(0.4)', scale: 1.04 },
                  { filter: 'blur(0px) saturate(1)', scale: 1, duration: 0.9, ease: 'power2.out' }
                );
              }
            }
          }, { once: true });

          imgObserver.unobserve(img);
        }
      });
    }, { rootMargin: '200px' });

    imgs.forEach((img) => imgObserver.observe(img));
  })();

  (function initScrollSnapGrid() {
    const grid = document.getElementById('galeri-grid');
    if (!grid) return;

    let lastScrollY = window.scrollY;

    function onScroll() {
      const currentScrollY = window.scrollY;
      const delta          = currentScrollY - lastScrollY;
      lastScrollY          = currentScrollY;

      if (typeof gsap === 'undefined') return;

      const rect = grid.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      const parallaxFactor = delta * 0.015;
      const gridItems      = grid.querySelectorAll('.galeri-item');

      gridItems.forEach((item, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        gsap.to(item, {
          y: '+=' + (parallaxFactor * dir * (i % 3 + 1) * 0.4),
          duration: 0.6,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
  })();

  (function initGoldDustTrail() {
    const section = document.getElementById('galeri-section');
    if (!section) return;

    let lastSpawnTime = 0;
    const SPAWN_INTERVAL = 80;

    function spawnDust(x, y) {
      const now = Date.now();
      if (now - lastSpawnTime < SPAWN_INTERVAL) return;
      lastSpawnTime = now;

      const dust = document.createElement('div');
      const size = 3 + Math.random() * 5;
      dust.style.cssText = [
        'position:fixed',
        'pointer-events:none',
        'z-index:8500',
        'width:' + size + 'px',
        'height:' + size + 'px',
        'border-radius:50%',
        'background:radial-gradient(circle, rgba(196,155,88,0.8) 0%, transparent 70%)',
        'left:' + (x - size / 2) + 'px',
        'top:' + (y - size / 2) + 'px',
        'will-change:transform,opacity'
      ].join(';');

      document.body.appendChild(dust);

      if (typeof gsap !== 'undefined') {
        gsap.to(dust, {
          y:       -30 - Math.random() * 40,
          x:       (Math.random() - 0.5) * 30,
          opacity: 0,
          scale:   0.2,
          duration: 0.8 + Math.random() * 0.6,
          ease:    'power1.out',
          onComplete: () => dust.remove()
        });
      } else {
        setTimeout(() => dust.remove(), 1000);
      }
    }

    section.addEventListener('mousemove', (e) => {
      const targetEl = e.target;
      if (targetEl.closest('.galeri-item')) {
        spawnDust(e.clientX, e.clientY);
      }
    }, { passive: true });
  })();

  (function initCounterAnimation() {
    const badge = document.getElementById('galeri-count-badge');
    if (!badge) return;

    const numEl = badge.querySelector('.galeri-count-badge__num');
    if (!numEl) return;

    function animateCounter(target, duration) {
      const start     = 0;
      const startTime = performance.now();

      function update(now) {
        const elapsed  = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease     = 1 - Math.pow(1 - progress, 3);
        const current  = Math.round(start + (target - start) * ease);
        numEl.textContent = current;
        if (progress < 1) requestAnimationFrame(update);
        else numEl.textContent = target;
      }

      requestAnimationFrame(update);
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => animateCounter(10, 1200), 300);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.8 });
      obs.observe(badge);
    }
  })();

  (function initLightboxSwipeVelocity() {
    const lightboxEl = document.getElementById('lightbox');
    if (!lightboxEl) return;

    let vx         = 0;
    let lastTouchX = 0;
    let lastTime   = 0;

    lightboxEl.addEventListener('touchstart', (e) => {
      lastTouchX = e.changedTouches[0].clientX;
      lastTime   = Date.now();
      vx         = 0;
    }, { passive: true });

    lightboxEl.addEventListener('touchmove', (e) => {
      const now    = Date.now();
      const dt     = now - lastTime;
      const dx     = e.changedTouches[0].clientX - lastTouchX;
      vx           = dt > 0 ? dx / dt : 0;
      lastTouchX   = e.changedTouches[0].clientX;
      lastTime     = now;
    }, { passive: true });

    lightboxEl.addEventListener('touchend', (e) => {
      const absVx = Math.abs(vx);
      if (absVx > 0.4) {
        if (vx < 0) goNext();
        else        goPrev();
      }
    }, { passive: true });
  })();

  (function initPreloadNextImage() {
    function preload(index) {
      const next  = (index + 1) % galleryData.length;
      const prev  = (index - 1 + galleryData.length) % galleryData.length;
      [next, prev].forEach((i) => {
        if (galleryData[i] && galleryData[i].src) {
          const img = new Image();
          img.src   = galleryData[i].src;
        }
      });
    }

    items.forEach((item) => {
      item.addEventListener('mouseenter', () => {
        const index = parseInt(item.dataset.index, 10);
        preload(index);
      });
    });
  })();

  (function initSectionEntryAnimation() {
    const section = document.getElementById('galeri-section');
    if (!section || typeof gsap === 'undefined') return;

    if (!('IntersectionObserver' in window)) return;

    const halos = section.querySelectorAll('.galeri-halo');

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          gsap.fromTo(halos,
            { opacity: 0, scale: 0.7 },
            { opacity: 0.06, scale: 1, duration: 2.5, stagger: 0.4, ease: 'power2.out' }
          );
          obs.disconnect();
        }
      });
    }, { threshold: 0.05 });

    obs.observe(section);
  })();

  (function initOrnamentsFloatLoop() {
    if (typeof gsap === 'undefined') return;

    const diamonds = document.querySelectorAll('.galeri-separator__diamond');

    diamonds.forEach((d, i) => {
      gsap.to(d, {
        y:        -4 + i * 1,
        rotation: 45 + (i % 2 === 0 ? 15 : -15),
        duration: 2.2 + i * 0.3,
        ease:     'sine.inOut',
        yoyo:     true,
        repeat:   -1,
        delay:    i * 0.15
      });
    });
  })();

  (function initFooterHeartsRise() {
    if (typeof gsap === 'undefined') return;

    const hearts = document.querySelectorAll('.galeri-footer-note__heart');
    if (!hearts.length) return;

    hearts.forEach((heart, i) => {
      gsap.to(heart, {
        y:        -12,
        opacity:  0,
        duration: 2.4 + i * 0.5,
        ease:     'power1.inOut',
        yoyo:     false,
        repeat:   -1,
        delay:    i * 0.8,
        repeatDelay: 1.2
      });
    });
  })();

  (function initLightboxAmbientShift() {
    const lightboxEl  = document.getElementById('lightbox');
    const ambient1    = lightboxEl && lightboxEl.querySelector('.lightbox__ambient--1');
    const ambient2    = lightboxEl && lightboxEl.querySelector('.lightbox__ambient--2');
    if (!lightboxEl || typeof gsap === 'undefined') return;

    lightboxEl.addEventListener('mousemove', (e) => {
      if (!lightboxEl.classList.contains('active')) return;
      const nx = (e.clientX / window.innerWidth  - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;

      if (ambient1) {
        gsap.to(ambient1, {
          x:        nx * 40,
          y:        ny * 30,
          duration: 1.2,
          ease:     'power2.out',
          overwrite: 'auto'
        });
      }
      if (ambient2) {
        gsap.to(ambient2, {
          x:        -nx * 30,
          y:        -ny * 24,
          duration: 1.4,
          ease:     'power2.out',
          overwrite: 'auto'
        });
      }
    });
  })();

  (function initGridItemIndexReveal() {
    if (typeof gsap === 'undefined') return;

    items.forEach((item, i) => {
      const numEl = item.querySelector('.galeri-item__number');
      if (!numEl) return;

      item.addEventListener('mouseenter', () => {
        gsap.to(numEl, {
          opacity:  1,
          scale:    1,
          duration: 0.4,
          ease:     'back.out(2)'
        });
      });

      item.addEventListener('mouseleave', () => {
        gsap.to(numEl, {
          opacity:  0,
          scale:    0.6,
          duration: 0.3,
          ease:     'power2.in'
        });
      });
    });
  })();

})();