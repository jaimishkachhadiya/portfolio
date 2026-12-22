const portfolioItems = [
  {
    src: './webp/whatsapp-image-2026-12-20-at-11-58-42-am.webp',
    title: 'Zirconia Strength — Visual Concept',
    category: 'dental',
    categoryLabel: 'Dental & Medical'
  },
  {
    src: './webp/sport-guard.webp',
    title: 'Sport Guard — 3D Product Manipulation',
    category: 'dental',
    categoryLabel: 'Dental & Medical'
  },
  {
    src: './webp/ivf.webp',
    title: 'Trinity Women Hospital & IVF Center — Campaign',
    category: 'dental',
    categoryLabel: 'Dental & Medical'
  },
  {
    src: './webp/instant-hair-transformation-1.webp',
    title: 'Instant Hair Transformation — Before & After',
    category: 'branding',
    categoryLabel: 'Branding & Print'
  },
  {
    src: './webp/kb-coffee-global-roast.webp',
    title: 'KB Coffee Global Roast — Brand Campaign',
    category: 'branding',
    categoryLabel: 'Branding & Print'
  },
  {
    src: './webp/gemini-generated-image-1f90f43298c5485d.webp',
    title: 'KB Communications — Strong Link Poster',
    category: 'branding',
    categoryLabel: 'Branding & Print'
  },
  {
    src: './webp/your-attention-matters.webp',
    title: 'KB Communications — Your Attention Matters',
    category: 'branding',
    categoryLabel: 'Branding & Print'
  },
  {
    src: './webp/gemini-generated-image-b28dd99a1b553d4e.webp',
    title: 'Stand Out Today — Social Media Visual',
    category: 'branding',
    categoryLabel: 'Branding & Print'
  },
  {
    src: './webp/sun-chocolate-poster.webp',
    title: 'Sun Ice Cream — Chocolate First Love Poster',
    category: 'branding',
    categoryLabel: 'Branding & Print'
  },
  {
    src: './webp/dlight-solar-poster.webp',
    title: 'd.light — Solar Energy Product Poster',
    category: 'branding',
    categoryLabel: 'Branding & Print'
  },
  {
    src: './webp/navratri-dinner-celebration-ticket.webp',
    title: 'Navratri Dinner Celebration — Event Ticket',
    category: 'events',
    categoryLabel: 'Events & Posters',
    containFit: true
  },
  {
    src: './webp/whatsapp-image-2026-12-20-at-11-59-39-am.webp',
    title: 'Something Big Coming Soon — Cinema Poster',
    category: 'events',
    categoryLabel: 'Events & Posters'
  },
  {
    src: './webp/whatsapp-image-2026-12-20-at-11-59-14-am-1.webp',
    title: 'Creative Graphic Showcase',
    category: 'illustration',
    categoryLabel: 'Illustration & AI'
  }
];

const thumb = (src) => src.replace('./webp/', './webp/thumbs/');

const countries = [
  { name: 'India', code: '+91', iso: 'in' },
  { name: 'United States', code: '+1', iso: 'us' },
  { name: 'United Kingdom', code: '+44', iso: 'gb' },
  { name: 'United Arab Emirates', code: '+971', iso: 'ae' },
  { name: 'Canada', code: '+1', iso: 'ca' },
  { name: 'Australia', code: '+61', iso: 'au' },
  { name: 'Germany', code: '+49', iso: 'de' },
  { name: 'Singapore', code: '+65', iso: 'sg' },
  { name: 'Saudi Arabia', code: '+966', iso: 'sa' },
  { name: 'France', code: '+33', iso: 'fr' }
];

document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle with aria-expanded
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Init AOS
  if (window.AOS) {
    AOS.init({
      duration: 600,
      once: true,
      offset: 40,
      disable: window.innerWidth < 480
    });
  }

  // Build 3D Ring (all 13 artworks)
  const galleryRing = document.getElementById('galleryRing');
  const galleryGrid = document.getElementById('galleryGrid');
  const ringItems = portfolioItems.slice(0, 14);
  const totalRing = ringItems.length;
  const angleStep = 360 / totalRing;

  function getRingRadius() {
    if (window.innerWidth <= 576) return 270;
    if (window.innerWidth <= 1024) return 360;
    if (window.innerWidth <= 1300) return 410;
    return 470;
  }

  function layoutRingCards() {
    const r = getRingRadius();
    const cards = galleryRing.querySelectorAll('.gallery_item');
    cards.forEach((card, idx) => {
      const deg = idx * angleStep;
      const rad = (deg * Math.PI) / 180;
      const x = Math.round(r * Math.sin(rad) * 100) / 100;
      const z = Math.round(r * Math.cos(rad) * 100) / 100;
      card.style.transform = `translate3d(${x}px, 0px, ${z}px) rotateY(${deg}deg)`;
    });
  }

  function attachImageFadeIn(img) {
    if (!img) return;
    if (img.complete) {
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', () => img.classList.add('loaded'), { once: true });
      img.addEventListener('error', () => img.classList.add('loaded'), { once: true });
    }
  }

  let resizeTimer;
  function debouncedLayoutRingCards() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(layoutRingCards, 150);
  }

  const ringFragment = document.createDocumentFragment();
  ringItems.forEach((item, index) => {
    const ringCard = document.createElement('div');
    ringCard.className = 'gallery_item';
    ringCard.innerHTML = `<img src="${thumb(item.src)}" alt="${item.title}" loading="lazy" decoding="async" />`;
    attachImageFadeIn(ringCard.querySelector('img'));
    ringCard.addEventListener('click', () => openLightbox(index));
    ringFragment.appendChild(ringCard);
  });
  galleryRing.appendChild(ringFragment);

  layoutRingCards();
  window.addEventListener('resize', debouncedLayoutRingCards);
  window.addEventListener('orientationchange', debouncedLayoutRingCards);

  let activeFilter = 'all';
  let isGridHovered = false;

  function pickRandomEleven() {
    const indices = portfolioItems.map((_, idx) => idx);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return indices.slice(0, 11);
  }

  function renderGalleryGrid(filter) {
    activeFilter = filter;
    galleryGrid.innerHTML = '';
    const isAll = filter === 'all';
    galleryGrid.classList.toggle('is-staggered-11', isAll);

    const indices = isAll
      ? pickRandomEleven()
      : portfolioItems
          .map((item, idx) => (item.category === filter ? idx : -1))
          .filter((idx) => idx !== -1);

    const gridFragment = document.createDocumentFragment();
    indices.forEach((origIndex) => {
      const item = portfolioItems[origIndex];
      const gridCard = document.createElement('div');
      gridCard.className = 'img_wrapper';
      if (item.darkCanvas) gridCard.classList.add('dark-canvas');
      if (item.containFit) gridCard.classList.add('contain-fit');
      gridCard.dataset.category = item.category;
      gridCard.innerHTML = `
        <img src="${thumb(item.src)}" alt="${item.title}" loading="lazy" decoding="async" />
        <div class="img_caption_overlay">
          <span>${item.categoryLabel}</span>
          <strong>${item.title}</strong>
        </div>
      `;
      attachImageFadeIn(gridCard.querySelector('img'));
      gridCard.addEventListener('click', () => openLightbox(origIndex));
      gridFragment.appendChild(gridCard);
    });
    galleryGrid.appendChild(gridFragment);
  }

  renderGalleryGrid('all');

  galleryGrid.addEventListener('mouseenter', () => { isGridHovered = true; });
  galleryGrid.addEventListener('mouseleave', () => { isGridHovered = false; });

  setInterval(() => {
    const lightboxOpen = document.body.classList.contains('lightbox-open');
    if (activeFilter === 'all' && !isGridHovered && !lightboxOpen) {
      renderGalleryGrid('all');
    }
  }, 6000);

  // GSAP ScrollTrigger for 3D Ring Showcase (desktop > 770px)
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    mm.add('(min-width: 771px)', () => {
      const tiltX = -10;
      const tiltZ = 4;

      gsap.set('#galleryRing', {
        rotateX: tiltX,
        rotateZ: tiltZ,
        rotateY: 0
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#ringSection',
          start: 'top 64px',
          end: '+=1600',
          scrub: 0.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });

      tl.fromTo('#galleryRing',
        { rotateX: tiltX, rotateZ: tiltZ, rotateY: 0 },
        { rotateX: tiltX, rotateZ: tiltZ, rotateY: -360, ease: 'none' },
        0
      )
      .fromTo('#ringTextTop', { x: '-16vw' }, { x: '32vw', ease: 'none' }, 0)
      .fromTo('#ringTextBottom', { x: '16vw' }, { x: '-32vw', ease: 'none' }, 0);
    });
  }

  // Mobile 3D Concave Coverflow Carousel (<= 770px, advancedentalexport.com Stories style)
  const mobileCarousel = document.getElementById('mobileCarousel');
  if (mobileCarousel) {
    let currentPos = 0;
    let isDragging = false;
    let startX = 0;
    let startPos = 0;
    let movedPx = 0;
    const totalSlides = portfolioItems.length;
    const slideFrag = document.createDocumentFragment();

    const slides = portfolioItems.map((item, idx) => {
      const el = document.createElement('div');
      el.className = 'mobile-slide';
      el.innerHTML = `<img src="${thumb(item.src)}" alt="${item.title}" loading="lazy" decoding="async" />`;
      el.addEventListener('click', () => {
        if (movedPx < 8) openLightbox(idx);
      });
      slideFrag.appendChild(el);
      return el;
    });
    mobileCarousel.appendChild(slideFrag);

    function renderMobileCarousel() {
      const spacing = window.innerWidth <= 480 ? 156 : 225;
      const half = totalSlides / 2;
      slides.forEach((el, i) => {
        let diff = (i - currentPos) % totalSlides;
        if (diff > half) diff -= totalSlides;
        if (diff < -half) diff += totalSlides;

        const absD = Math.abs(diff);
        if (absD > 3.2) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          return;
        }
        const angle = diff * 22;
        const x = diff * spacing;
        const z = -100 * Math.cos((angle * Math.PI) / 180);
        el.style.opacity = '1';
        el.style.pointerEvents = 'auto';
        el.style.zIndex = String(Math.round(50 - absD * 10));
        el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, 0px, ${z.toFixed(1)}px) rotateY(${(-angle).toFixed(2)}deg)`;
      });
    }

    renderMobileCarousel();
    window.addEventListener('resize', renderMobileCarousel);

    mobileCarousel.addEventListener('pointerdown', (e) => {
      isDragging = true;
      startX = e.clientX;
      startPos = currentPos;
      movedPx = 0;
      mobileCarousel.setPointerCapture(e.pointerId);
    });

    mobileCarousel.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      movedPx = Math.max(movedPx, Math.abs(dx));
      const sensitivity = window.innerWidth <= 480 ? 155 : 220;
      currentPos = startPos - dx / sensitivity;
      renderMobileCarousel();
    });

    let animFrame = null;
    let pauseTimer = null;

    function scheduleNextSlide() {
      clearTimeout(pauseTimer);
      pauseTimer = setTimeout(() => {
        const isVisible = window.innerWidth <= 770 && !document.body.classList.contains('lightbox-open');
        if (isVisible && !isDragging && !animFrame) {
          animateToPos(Math.round(currentPos) + 4, 3200, true);
        } else {
          scheduleNextSlide();
        }
      }, 2000);
    }

    function animateToPos(targetPos, duration = 1100, autoContinue = false) {
      if (animFrame) cancelAnimationFrame(animFrame);
      const fromPos = currentPos;
      const startTime = performance.now();
      function step(now) {
        const t = Math.min((now - startTime) / duration, 1);
        const ease = 0.5 - Math.cos(Math.PI * t) / 2;
        currentPos = fromPos + (targetPos - fromPos) * ease;
        renderMobileCarousel();
        if (t < 1 && !isDragging) {
          animFrame = requestAnimationFrame(step);
        } else {
          animFrame = null;
          if (!isDragging) {
            currentPos = targetPos;
            renderMobileCarousel();
            if (autoContinue) scheduleNextSlide();
          }
        }
      }
      animFrame = requestAnimationFrame(step);
    }

    mobileCarousel.addEventListener('pointerdown', () => {
      clearTimeout(pauseTimer);
      if (animFrame) {
        cancelAnimationFrame(animFrame);
        animFrame = null;
      }
    });

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      animateToPos(Math.round(currentPos), 450, true);
    };
    mobileCarousel.addEventListener('pointerup', endDrag);
    mobileCarousel.addEventListener('pointercancel', endDrag);

    // Start: pause 3.5s on first image, then glide smoothly without jerk
    scheduleNextSlide();
  }

  // Category Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderGalleryGrid(btn.dataset.filter);
    });
  });

  // Custom Lightbox Modal
  const modal = document.getElementById('imgLightboxModal');
  const backdrop = document.getElementById('lightboxBackdrop');
  const closeBtn = document.getElementById('lightboxCloseBtn');
  const backBtn = document.getElementById('lightboxBackBtn');
  const prevBtn = document.getElementById('lightboxPrevBtn');
  const nextBtn = document.getElementById('lightboxNextBtn');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxCaption = document.getElementById('lightboxCaption');
  let currentIndex = 0;

  function updateLightbox() {
    const item = portfolioItems[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxCounter.textContent = `${currentIndex + 1} / ${portfolioItems.length}`;
    lightboxCaption.textContent = `${item.title} · ${item.categoryLabel}`;
  }

  function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    modal.classList.add('open');
    document.body.classList.add('lightbox-open');
  }

  function closeLightbox() {
    modal.classList.remove('open');
    document.body.classList.remove('lightbox-open');
  }

  function stepLightbox(delta) {
    currentIndex = (currentIndex + delta + portfolioItems.length) % portfolioItems.length;
    updateLightbox();
  }

  closeBtn.addEventListener('click', closeLightbox);
  if (backBtn) backBtn.addEventListener('click', closeLightbox);
  backdrop.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => stepLightbox(-1));
  nextBtn.addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') stepLightbox(1);
    if (e.key === 'ArrowLeft') stepLightbox(-1);
  });

  // Lightbox touch swipe support for mobile
  let touchStartX = 0;
  modal.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  modal.addEventListener('touchend', (e) => {
    if (!modal.classList.contains('open')) return;
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 45) {
      stepLightbox(diff < 0 ? 1 : -1);
    }
  }, { passive: true });

  // Country Code Selector
  const countrySelectBtn = document.getElementById('countrySelectBtn');
  const countryDropdown = document.getElementById('countryDropdown');
  const countryOptionsList = document.getElementById('countryOptionsList');
  const countrySearchInput = document.getElementById('countrySearchInput');
  const selectedFlag = document.getElementById('selectedFlag');
  const selectedCode = document.getElementById('selectedCode');

  function renderCountries(query = '') {
    const q = query.trim().toLowerCase();
    countryOptionsList.innerHTML = '';
    countries
      .filter((c) => c.name.toLowerCase().includes(q) || c.code.includes(q))
      .forEach((country) => {
        const opt = document.createElement('div');
        opt.className = 'country-option';
        opt.innerHTML = `
          <div class="country-option-left">
            <img src="https://flagcdn.com/w40/${country.iso}.png" alt="${country.name}" loading="lazy" />
            <span>${country.name}</span>
          </div>
          <strong>${country.code}</strong>
        `;
        opt.addEventListener('click', () => {
          selectedFlag.src = `https://flagcdn.com/w40/${country.iso}.png`;
          selectedFlag.alt = country.iso.toUpperCase();
          selectedCode.textContent = country.code;
          countryDropdown.classList.remove('show');
          countrySelectBtn.classList.remove('active');
          countrySelectBtn.setAttribute('aria-expanded', 'false');
        });
        countryOptionsList.appendChild(opt);
      });
  }

  renderCountries();

  countrySelectBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = countryDropdown.classList.toggle('show');
    countrySelectBtn.classList.toggle('active', isOpen);
    countrySelectBtn.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) countrySearchInput.focus();
  });

  countrySearchInput.addEventListener('input', (e) => renderCountries(e.target.value));
  countryDropdown.addEventListener('click', (e) => e.stopPropagation());
  document.addEventListener('click', () => {
    countryDropdown.classList.remove('show');
    countrySelectBtn.classList.remove('active');
    countrySelectBtn.setAttribute('aria-expanded', 'false');
  });

  // Contact Form -> Google Apps Script (saves to Sheet + sends emails)
  const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyHwsWjjv0X-vD1bBHEKeQPi7CXMWjwF5ayNTrMNiEm5DDyMBwRHetpaQLwnrw57Dke7w/exec';
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = contactForm.querySelector('.send-btn');
  const formLoadedAt = Date.now();

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();
    const website = document.getElementById('website').value;
    const fullPhone = `${selectedCode.textContent} ${phone}`;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    formStatus.textContent = 'Sending your message...';

    try {
      const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          name,
          email,
          phone: fullPhone,
          message,
          website,
          elapsed: Date.now() - formLoadedAt
        })
      });

      const data = await response.json().catch(() => ({}));
      console.log('Form response:', response.status, data);
      if (data.success === true) {
        formStatus.textContent = 'Message sent! A confirmation email is on its way to you.';
        contactForm.reset();
      } else {
        throw new Error(data.message || 'Server error');
      }
    } catch (err) {
      console.error('Form error:', err);
      formStatus.textContent = 'Could not send right now. Please email jaimishkachhadiya@gmail.com or WhatsApp +91 93165 50878.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
    }
  });
});
