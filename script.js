/**
 * Rayhan Aditya — Portfolio Animation & Scroll Controller
 * Seamless integration of 192-frame canvas playback with UI components,
 * sub-pixel LERP smoothing, responsive cover scaling, and intersection reveals.
 */

(function () {
  'use strict';

  // Configuration
  const CONFIG = {
    frameCount: 192,
    framePath: (index) => `frames/frame_${String(index + 1).padStart(6, '0')}.png`,
    nativeWidth: 1280,
    nativeHeight: 720,
    lerpFactor: 0.09, // Silky smooth damping factor
    minReadyFrames: 10 // Minimum frames before fading loader
  };

  // DOM Elements
  const canvas = document.getElementById('animation-canvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  const loaderContainer = document.getElementById('loader');
  const loaderFill = document.getElementById('loader-fill');
  const loaderText = document.getElementById('loader-text');

  // Animation State
  const images = new Array(CONFIG.frameCount);
  let loadedCount = 0;
  let targetProgress = 0;
  let currentProgress = 0;
  let currentRenderedIndex = -1;
  let isLoaderDismissed = false;
  let dpr = 1;
  let lenisInstance = null;

  // Viewport & Draw Coordinates
  let viewportWidth = window.innerWidth;
  let viewportHeight = window.innerHeight;
  let drawX = 0;
  let drawY = 0;
  let drawW = 0;
  let drawH = 0;

  /**
   * Resize canvas matching window and device pixel ratio (capped at 2 for performance)
   */
  function updateDimensions() {
    viewportWidth = window.innerWidth;
    viewportHeight = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(viewportWidth * dpr);
    canvas.height = Math.floor(viewportHeight * dpr);
    canvas.style.width = `${viewportWidth}px`;
    canvas.style.height = `${viewportHeight}px`;

    // Compute aspect-ratio cover geometry (centered)
    const imgRatio = CONFIG.nativeWidth / CONFIG.nativeHeight;
    const screenRatio = viewportWidth / viewportHeight;

    let scale;
    if (screenRatio > imgRatio) {
      scale = viewportWidth / CONFIG.nativeWidth;
    } else {
      scale = viewportHeight / CONFIG.nativeHeight;
    }

    drawW = CONFIG.nativeWidth * scale;
    drawH = CONFIG.nativeHeight * scale;
    drawX = (viewportWidth - drawW) / 2;
    drawY = (viewportHeight - drawH) / 2;

    render(true);
  }

  /**
   * Find nearest loaded frame to eliminate flickering during rapid scrubbing
   */
  function getClosestLoadedFrame(targetIdx) {
    if (images[targetIdx] && images[targetIdx].complete && images[targetIdx].naturalWidth > 0) {
      return { img: images[targetIdx], idx: targetIdx };
    }

    // Bidirectional scan for nearest ready frame
    for (let offset = 1; offset < CONFIG.frameCount; offset++) {
      const prev = targetIdx - offset;
      if (prev >= 0 && images[prev] && images[prev].complete && images[prev].naturalWidth > 0) {
        return { img: images[prev], idx: prev };
      }
      const next = targetIdx + offset;
      if (next < CONFIG.frameCount && images[next] && images[next].complete && images[next].naturalWidth > 0) {
        return { img: images[next], idx: next };
      }
    }

    if (images[0] && images[0].complete && images[0].naturalWidth > 0) {
      return { img: images[0], idx: 0 };
    }

    return null;
  }

  /**
   * Render frame to canvas with high performance
   */
  function render(force = false) {
    const targetIdx = Math.min(
      CONFIG.frameCount - 1,
      Math.max(0, Math.round(currentProgress * (CONFIG.frameCount - 1)))
    );

    if (!force && targetIdx === currentRenderedIndex) {
      return;
    }

    const result = getClosestLoadedFrame(targetIdx);
    if (!result) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, viewportWidth, viewportHeight);
    ctx.drawImage(result.img, drawX, drawY, drawW, drawH);
    ctx.restore();

    currentRenderedIndex = result.idx;
  }

  /**
   * Animation & Interpolation Loop
   */
  function tick() {
    const delta = targetProgress - currentProgress;
    if (Math.abs(delta) > 0.00005) {
      currentProgress += delta * CONFIG.lerpFactor;
      render();
    } else if (currentProgress !== targetProgress) {
      currentProgress = targetProgress;
      render();
    }

    requestAnimationFrame(tick);
  }

  /**
   * Update scroll progress target
   */
  function onScroll() {
    const scrollContainer = document.documentElement;
    const maxScroll = scrollContainer.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) {
      targetProgress = 0;
    } else {
      targetProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    }
  }

  /**
   * Update loading progress UI
   */
  function updateProgress() {
    const percent = Math.round((loadedCount / CONFIG.frameCount) * 100);
    if (loaderFill) loaderFill.style.width = `${percent}%`;
    if (loaderText) loaderText.textContent = `${percent}%`;

    // Render frame 1 immediately
    if (loadedCount === 1) {
      render(true);
    }

    // Fade out loader once minimum threshold is reached
    if (!isLoaderDismissed && (loadedCount >= CONFIG.minReadyFrames || loadedCount === CONFIG.frameCount)) {
      isLoaderDismissed = true;
      if (loaderContainer) {
        loaderContainer.classList.add('loaded');
      }
    }
  }

  /**
   * Preload all frames progressively
   */
  function preloadFrames() {
    for (let i = 0; i < CONFIG.frameCount; i++) {
      const img = new Image();
      img.src = CONFIG.framePath(i);
      img.onload = () => {
        loadedCount++;
        updateProgress();

        // If this frame corresponds to current scroll target, render immediately
        const currentTargetIdx = Math.min(
          CONFIG.frameCount - 1,
          Math.max(0, Math.round(currentProgress * (CONFIG.frameCount - 1)))
        );
        if (currentTargetIdx === i && currentRenderedIndex !== i) {
          render(true);
        }
      };
      img.onerror = () => {
        loadedCount++;
        updateProgress();
      };
      images[i] = img;
    }
  }

  /**
   * Initialize Lenis smooth scroll for inertia physics
   */
  function initLenis() {
    if (lenisInstance || typeof Lenis === 'undefined') return;

    lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
      infinite: false
    });

    lenisInstance.on('scroll', onScroll);

    function lenisRaf(time) {
      lenisInstance.raf(time);
      requestAnimationFrame(lenisRaf);
    }
    requestAnimationFrame(lenisRaf);
  }

  /**
   * Scroll Reveal Animation using IntersectionObserver
   */
  function initScrollReveals() {
    const revealElements = document.querySelectorAll(
      '.project-card, .overview-col, .contact-left, .contact-right, .stat-item, .process-step'
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach((el) => {
      el.classList.add('reveal-item');
      observer.observe(el);
    });
  }

  // Keyboard navigation support
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      window.scrollBy({ top: window.innerHeight * 0.45, behavior: 'smooth' });
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      window.scrollBy({ top: -window.innerHeight * 0.45, behavior: 'smooth' });
    } else if (e.key === 'Home') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (e.key === 'End') {
      e.preventDefault();
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
    }
  });

  // Event Listeners
  window.addEventListener('resize', updateDimensions, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('DOMContentLoaded', () => {
    initLenis();
    initScrollReveals();
  });
  window.addEventListener('load', () => {
    initLenis();
    initScrollReveals();
  });

  // Initialize
  updateDimensions();
  preloadFrames();
  requestAnimationFrame(tick);
  initLenis();
})();
