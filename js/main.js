// CUSTOM CURSOR ENGINE
const cursor = document.getElementById('cursor');

document.addEventListener('mousemove', (e) => {
  if (!cursor) return;
  cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
});

const interactables = document.querySelectorAll('a, button, .c-item, .c-btn');
interactables.forEach(el => {
  el.addEventListener('mouseenter', () => {
    if (cursor) cursor.classList.add('active');
  });
  el.addEventListener('mouseleave', () => {
    if (cursor) cursor.classList.remove('active');
  });
});

// ─── HERO 3D PARALLAX ENGINE (Multi-Layer) ───
const heroSection = document.getElementById('hero');
const layers = document.querySelectorAll('.layer');

if (heroSection) {
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);

    layers.forEach(layer => {
      const depth = layer.getAttribute('data-depth') || 0.1;
      const moveX = x * (depth * 150);
      const moveY = y * (depth * 150);
      const rotateX = y * (depth * -20);
      const rotateY = x * (depth * 20);

      // Special handling for the title to give it a slight tilt
      if (layer.classList.contains('hero-title')) {
        layer.style.transform = `translate(${moveX}px, ${moveY}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
      } else {
        layer.style.transform = `translate(${moveX}px, ${moveY}px)`;
      }
    });
  });
}

// ─── ENTRANCE SEQUENCE (Triggered after Splash) ───
function startEntranceSequence() {
  setTimeout(() => {
    document.querySelector('.hero-label')?.classList.add('active');
  }, 300);

  setTimeout(() => {
    document.querySelectorAll('.reveal-mask').forEach(el => el.classList.add('active'));
  }, 600);

  setTimeout(() => {
    document.querySelector('.hero-desc')?.classList.add('active');
  }, 1000);
}

// ─── SPLASH SCREEN ENGINE ───
const splash = document.getElementById('splash-screen');
const bar = document.getElementById('loading-bar');
const pct = document.getElementById('load-percentage');
const splashName = document.getElementById('splash-name');
const splashTag = document.getElementById('splash-tagline');

document.body.classList.add('loading');

async function runSplash() {
  await typeWriterSplash(splashName, "NOOR AHMED", 80);
  await typeWriterSplash(splashTag, "PORTFOLIO", 100);

  // Directly finish after typing
  finishLoading();
}

function typeWriterSplash(target, text, speed) {
  return new Promise(resolve => {
    let index = 0;
    const interval = setInterval(() => {
      if (target) target.textContent += text.charAt(index);
      index++;
      if (index >= text.length) {
        clearInterval(interval);
        resolve();
      }
    }, speed);
  });
}


function finishLoading() {
  setTimeout(() => {
    if (splash) splash.classList.add('splash-hidden');
    document.body.classList.remove('loading');
    setTimeout(startEntranceSequence, 400);
  }, 500);
}

// Start the whole sequence safely
if (splashName && splashTag) {
  runSplash();
} else {
  // Fallback if elements not found
  finishLoading();
}

// INTERSECTION OBSERVER - Cinematic Reveal
const revealElements = document.querySelectorAll('.reveal');

const revealOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function (entries, observer) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, revealOptions);

revealElements.forEach(el => {
  revealOnScroll.observe(el);
});

// ─── ABOUT SECTION REVEAL (APPLE-STYLE & PINNING) ───
const aboutSection = document.querySelector('.about-section');
const aboutContainer = document.querySelector('.about-container');
const words = document.querySelectorAll('.word');

if (aboutSection && words.length > 0) {
  window.addEventListener('scroll', () => {
    const sectionTop = aboutSection.offsetTop;
    const sectionHeight = aboutSection.offsetHeight;
    const viewportHeight = window.innerHeight;
    const scrollDistance = sectionHeight - viewportHeight;
    const relativeScroll = window.scrollY - sectionTop;

    // Normalize global progress (0 to 1)
    let progress = Math.min(Math.max(relativeScroll / scrollDistance, 0), 1);

    // PHASE 1: Text Highlighting (0% to 75% of progress)
    if (progress <= 0.75) {
      const highlightProgress = progress / 0.75;
      const totalWords = words.length;
      const highlightCount = Math.floor(highlightProgress * totalWords * 1.1);

      words.forEach((word, index) => {
        word.classList.toggle('active', index < highlightCount);
      });

      // Reset zoom/fade
      if (aboutContainer) {
        aboutContainer.style.transform = `scale(1)`;
        aboutContainer.style.opacity = `1`;
        aboutContainer.style.filter = `blur(0px)`;
      }
    }
    // PHASE 2: Zoom Out & Fade (75% to 100% of progress)
    else {
      // Ensure all words are active
      words.forEach(word => word.classList.add('active'));

      const transitionProgress = (progress - 0.75) / 0.25;
      const scale = 1 - (transitionProgress * 0.2); // Scale down to 0.8
      const opacity = 1 - transitionProgress; // Fade to 0
      const blur = transitionProgress * 10; // Slight blur

      if (aboutContainer) {
        aboutContainer.style.transform = `scale(${scale})`;
        aboutContainer.style.opacity = `${opacity}`;
        aboutContainer.style.filter = `blur(${blur}px)`;
      }
    }
  });
}

// ─── FOOTER TYPEWRITER ENGINE ───
const typeTargetFooter = document.getElementById('typewriter-text');
const typeSnippetFooter = "LET'S BUILD TOGETHER";
let typeIndexFooter = 0;
let isTypingFooter = false;

function typeFooter() {
  if (typeIndexFooter < typeSnippetFooter.length) {
    if (typeTargetFooter) typeTargetFooter.textContent += typeSnippetFooter.charAt(typeIndexFooter);
    typeIndexFooter++;
    setTimeout(typeFooter, 100);
  }
}

const typeObserverFooter = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !isTypingFooter) {
    isTypingFooter = true;
    typeFooter();
  }
}, { threshold: 0.5 });

if (typeTargetFooter) {
  typeObserverFooter.observe(typeTargetFooter);
}

// ─── SMART STICKY HEADER ───
const header = document.querySelector('header');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;

  if (currentScrollY > lastScrollY && currentScrollY > 100) {
    // Scrolling down - Hide
    header.classList.add('nav-hidden');
  } else {
    // Scrolling up - Show
    header.classList.remove('nav-hidden');
  }

  lastScrollY = currentScrollY;
}, { passive: true });

// ─── UNIVERSAL CAROUSEL ENGINE (SMOOTH ARROW NAVIGATION) ───
window.slideCarousel = function (trackId, direction) {
  const track = document.getElementById(trackId);
  if (!track) return;

  // 1. Enforce paused animation while navigating via arrows
  track.style.animationPlayState = 'paused';

  // 2. Extract current transform offset matrix
  const style = window.getComputedStyle(track);
  const matrix = new WebKitCSSMatrix(style.transform);
  let currentX = matrix.m41;

  // 3. Calculate slide step distance based on card width
  const firstItem = track.querySelector('.c-item');
  const step = firstItem ? (firstItem.offsetWidth * 1.5) : (window.innerWidth * 0.45);
  let targetX = currentX - (direction * step);

  // 4. Apply smooth CSS transition shift
  track.style.transition = 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)';
  track.style.transform = `translateX(${targetX}px)`;

  // 5. Reset transition & resume marquee loop only when mouse leaves the section
  const wrap = track.closest('.carousel-wrap');
  if (wrap && !wrap.dataset.hoverBound) {
    wrap.dataset.hoverBound = 'true';
    wrap.addEventListener('mouseleave', () => {
      track.style.transition = '';
      track.style.transform = '';
      track.style.animationPlayState = '';
    });
  }
};

// ─── LIGHTBOX ENGINE ───
const lb = document.getElementById('lightbox');
const lbContent = document.getElementById('lb-content');
let currentGallery = [];
let currentIndex = 0;

function openLightbox(index) {
  if (!lb || !lbContent || !currentGallery[index]) return;

  currentIndex = index;
  lbContent.innerHTML = '';

  const media = currentGallery[currentIndex];
  const clone = media.cloneNode(true);
  clone.style.cursor = 'default';

  if (clone.tagName === 'VIDEO') {
    clone.controls = true;
    clone.muted = false;
    clone.autoplay = true;
  }

  lbContent.appendChild(clone);
  lb.classList.add('active');
}

window.changeLightbox = function (direction) {
  currentIndex += direction;
  if (currentIndex < 0) currentIndex = currentGallery.length - 1;
  if (currentIndex >= currentGallery.length) currentIndex = 0;
  openLightbox(currentIndex);
};

window.closeLightbox = function () {
  if (lb) lb.classList.remove('active');
  if (lbContent) lbContent.innerHTML = '';
};

// ─── DYNAMIC GALLERY GENERATION ───
function generateGalleries() {
  const postersTrack = document.getElementById('c-posters');
  if (postersTrack) {
    let singleHtml = '';
    for (let i = 1; i <= 41; i++) {
      singleHtml += `<div class="c-item poster"><img src="assets/poster ${i}.jpg" alt="Poster ${i}" loading="lazy"></div>`;
    }
    postersTrack.innerHTML = singleHtml + singleHtml;
  }

  const bannersTrack = document.getElementById('c-banners');
  if (bannersTrack) {
    let singleHtml = '';
    for (let i = 1; i <= 15; i++) {
      let ext = (i === 2) ? 'png' : 'jpg';
      singleHtml += `<div class="c-item wide"><img src="assets/banner ${i}.${ext}" alt="Banner ${i}" loading="lazy"></div>`;
    }
    bannersTrack.innerHTML = singleHtml + singleHtml;
  }

  const logosTrack = document.getElementById('c-logos');
  if (logosTrack) {
    let singleHtml = '';
    for (let i = 1; i <= 8; i++) {
      singleHtml += `<div class="c-item logo-card"><img src="assets/logo ${i}.png" alt="Brand Logo ${i}" loading="lazy"></div>`;
    }
    logosTrack.innerHTML = singleHtml + singleHtml + singleHtml;
  }

  const videoTrack = document.getElementById('c-video');
  if (videoTrack) {
    let singleHtml = '';
    for (let i = 1; i <= 8; i++) {
      singleHtml += `<div class="c-item wide"><video src="assets/video${i}.mp4" autoplay loop muted playsinline></video></div>`;
    }
    videoTrack.innerHTML = singleHtml + singleHtml;
  }

  const lottieTrack = document.getElementById('c-lottie');
  if (lottieTrack) {
    let singleHtml = '';
    for (let i = 1; i <= 13; i++) {
      singleHtml += `<div class="c-item square"><img src="assets/lottie${i}.gif" alt="Lottie ${i}" loading="lazy"></div>`;
    }
    singleHtml += `<div class="c-item square"><img src="assets/penny welcome  1.gif" alt="Lottie Penny" loading="lazy"></div>`;
    lottieTrack.innerHTML = singleHtml + singleHtml;
  }

  const invTrack = document.getElementById('c-inv');
  if (invTrack) {
    let singleHtml = '';
    for (let i = 1; i <= 8; i++) {
      let ext = (i === 1) ? 'jpg' : 'png';
      singleHtml += `<div class="c-item stationery"><img src="assets/invoice ${i}.${ext}" alt="Stationery ${i}" loading="lazy"></div>`;
    }
    singleHtml += `<div class="c-item stationery"><img src="assets/Proforma.png" alt="Proforma" loading="lazy"></div>`;
    invTrack.innerHTML = singleHtml + singleHtml;
  }

  const pkgTrack = document.getElementById('c-pkg');
  if (pkgTrack) {
    let singleHtml = '';
    for (let i = 1; i <= 4; i++) {
      singleHtml += `<div class="c-item packaging"><img src="assets/packaging-${i}.png" alt="Packaging ${i}" loading="lazy"></div>`;
    }
    pkgTrack.innerHTML = singleHtml + singleHtml + singleHtml;
  }

  const cargetTrack = document.getElementById('c-apps-carget');
  if (cargetTrack) {
    let singleHtml = '';
    [1, 2, 3, 4, 5, 6].forEach(n => {
      singleHtml += `<div class="c-item mobile"><img src="assets/${n}.png" alt="App" loading="lazy"></div>`;
    });
    cargetTrack.innerHTML = singleHtml + singleHtml;
  }

  const otozTrack = document.getElementById('c-apps-otoz');
  if (otozTrack) {
    let singleHtml = '';
    [7, 8, 11, 22, 33, 44, 55, 66].forEach(n => {
      singleHtml += `<div class="c-item mobile"><img src="assets/${n}.png" alt="App" loading="lazy"></div>`;
    });
    otozTrack.innerHTML = singleHtml + singleHtml;
  }
}

// Generate galleries immediately
generateGalleries();

// ─── MOUSE DRAG TO SCROLL ENGINE ───
function initCarouselDragEngine() {
  const tracks = document.querySelectorAll('.carousel-track');

  tracks.forEach(track => {
    let isMouseDown = false;
    let startX = 0;
    let scrollLeftStart = 0;
    let isDragging = false;

    track.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      isMouseDown = true;
      isDragging = false;
      startX = e.pageX - track.offsetLeft;
      scrollLeftStart = track.scrollLeft;
      track.dataset.userPaused = 'true';
    });

    track.addEventListener('mouseleave', () => {
      if (!isMouseDown) return;
      isMouseDown = false;
      track.classList.remove('is-dragging');
      setTimeout(() => { track.dataset.userPaused = 'false'; }, 2000);
    });

    track.addEventListener('mouseup', () => {
      if (!isMouseDown) return;
      isMouseDown = false;
      track.classList.remove('is-dragging');
      setTimeout(() => { track.dataset.userPaused = 'false'; }, 2000);
    });

    track.addEventListener('mousemove', (e) => {
      if (!isMouseDown) return;
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.6;
      
      if (Math.abs(walk) > 5) {
        if (!isDragging) {
          isDragging = true;
          track.classList.add('is-dragging');
        }
        e.preventDefault();
        track.scrollLeft = scrollLeftStart - walk;
      }
    });

    // Touch events for mobile swiping
    track.addEventListener('touchstart', () => {
      track.dataset.userPaused = 'true';
    }, { passive: true });

    track.addEventListener('touchend', () => {
      setTimeout(() => { track.dataset.userPaused = 'false'; }, 2000);
    }, { passive: true });
  });
}

// Bind clicks to all media in carousels (with transparent protection shield support)
function bindLightboxEvents() {
  document.querySelectorAll('.carousel-track').forEach(track => {
    const cards = Array.from(track.querySelectorAll('.c-item'));

    cards.forEach((card, index) => {
      card.style.cursor = 'pointer';
      card.addEventListener('click', (e) => {
        if (track.classList.contains('is-dragging')) {
          e.preventDefault();
          return;
        }
        const allMedia = cards.map(c => c.querySelector('img, video')).filter(Boolean);
        currentGallery = allMedia;
        openLightbox(index);
      });
    });
  });
}

// ─── COMPREHENSIVE IMAGE & CONTENT PROTECTION ENGINE ───
function initImageProtection() {
  // 1. Block Context Menu (Right Click) globally across the website
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    showToast('🔒 Content Protected — Downloading and Inspecting assets are disabled.', 3000);
    return false;
  }, true);

  // 2. Block Dragging of Images & Videos
  document.addEventListener('dragstart', (e) => {
    e.preventDefault();
    return false;
  }, true);

  // 3. Block Keyboard Shortcuts (F12, DevTools, Inspect, Ctrl+S, Ctrl+U)
  document.addEventListener('keydown', (e) => {
    const key = e.key;
    const ctrl = e.ctrlKey || e.metaKey;
    const shift = e.shiftKey;

    // F12 key
    if (key === 'F12' || key === 'f12') {
      e.preventDefault();
      showToast('🔒 Inspect Element is disabled.', 2500);
      return false;
    }

    // Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C (Inspect Element / DevTools)
    if (ctrl && shift && (key === 'I' || key === 'i' || key === 'J' || key === 'j' || key === 'C' || key === 'c')) {
      e.preventDefault();
      showToast('🔒 DevTools is disabled on this portfolio.', 2500);
      return false;
    }

    // Ctrl+U (View Source) & Ctrl+S (Save Page)
    if (ctrl && (key === 'u' || key === 'U' || key === 's' || key === 'S')) {
      e.preventDefault();
      showToast('🔒 View Source / Save is disabled.', 2500);
      return false;
    }
  }, true);
}

// Initialize engines
bindLightboxEvents();
initImageProtection();

