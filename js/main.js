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
    src: './webp/clean-clean-gemini-generated-image-96a6d9586743a662.webp',
    title: 'Single Unit Zirconia — Coupon Card Design',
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
    AOS.init({ duration: 700, once: true, offset: 60 });
  }

  // Build 3D Ring (14 curated cards so there is zero overlap on PC) + Full Grid (all 14 WebP artworks)
  const galleryRing = document.getElementById('galleryRing');
  const galleryGrid = document.getElementById('galleryGrid');
  const ringItems = portfolioItems.slice(0, 14);
  const totalRing = ringItems.length;
  const angleStep = 360 / totalRing;

  function getRingRadius() {
    if (window.innerWidth <= 480) return 240;
    if (window.innerWidth <= 770) return 300;
    if (window.innerWidth <= 1024) return 390;
    return 470;
  }

  function layoutRingCards() {
    const r = getRingRadius();
    const cards = galleryRing.querySelectorAll('.gallery_item');
    cards.forEach((card, idx) => {
      card.style.transform = `rotateY(${idx * angleStep}deg) translateZ(${r}px)`;
    });
  }

  ringItems.forEach((item, index) => {
    const ringCard = document.createElement('div');
    ringCard.className = 'gallery_item';
    ringCard.innerHTML = `<img src="${item.src}" alt="${item.title}" loading="lazy" />`;
    ringCard.addEventListener('click', () => openLightbox(index));
    galleryRing.appendChild(ringCard);
  });

  layoutRingCards();
  window.addEventListener('resize', layoutRingCards);
  window.addEventListener('orientationchange', layoutRingCards);

  portfolioItems.forEach((item, index) => {
    const gridCard = document.createElement('div');
    gridCard.className = 'img_wrapper';
    if (item.darkCanvas) gridCard.classList.add('dark-canvas');
    if (item.containFit) gridCard.classList.add('contain-fit');
    gridCard.dataset.category = item.category;
    gridCard.setAttribute('data-aos', 'fade-up');
    gridCard.innerHTML = `
      <img src="${item.src}" alt="${item.title}" loading="lazy" />
      <div class="img_caption_overlay">
        <span>${item.categoryLabel}</span>
        <strong>${item.title}</strong>
      </div>
    `;
    gridCard.addEventListener('click', () => openLightbox(index));
    galleryGrid.appendChild(gridCard);
  });

  // GSAP ScrollTrigger for 3D Ring Showcase (starts with Advance 3D tilt, finishes level straight)
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.set('#galleryRing', {
      rotateX: -10,
      rotateZ: 4,
      rotateY: 0
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#ringSection',
        start: 'top 64px',
        end: '+=1100',
        scrub: 0.4,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

    tl.fromTo('#galleryRing',
      { rotateX: -10, rotateZ: 4, rotateY: 0 },
      { rotateX: 0, rotateZ: 0, rotateY: -360, ease: 'none' },
      0
    )
    .fromTo('#ringTextTop', { x: '-4vw' }, { x: '24vw', ease: 'none' }, 0)
    .fromTo('#ringTextBottom', { x: '4vw' }, { x: '-24vw', ease: 'none' }, 0);
  }

  // Category Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const gridCards = document.querySelectorAll('#galleryGrid .img_wrapper');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      gridCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // Custom Lightbox Modal
  const modal = document.getElementById('imgLightboxModal');
  const backdrop = document.getElementById('lightboxBackdrop');
  const closeBtn = document.getElementById('lightboxCloseBtn');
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
            <img src="https://flagcdn.com/w40/${country.iso}.png" alt="${country.name}" />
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

  // Contact Form Submission via FormSubmit (sends to owner + auto-reply to sender)
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const fullPhoneInput = document.getElementById('fullPhoneInput');
  const submitBtn = contactForm.querySelector('.send-btn');

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const company = document.getElementById('company').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const position = document.getElementById('position').value.trim();
    const location = document.getElementById('location').value.trim();
    const salary = document.getElementById('salary').value.trim() || 'Not Specified';
    const message = document.getElementById('message').value.trim();
    const fullPhone = `${selectedCode.textContent} ${phone}`;
    fullPhoneInput.value = fullPhone;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    formStatus.textContent = 'Sending hiring inquiry...';

    try {
      const response = await fetch('https://formsubmit.co/ajax/jaimishkachhadiya@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          RecruiterName: name,
          CompanyName: company,
          CompanyEmail: email,
          Phone: fullPhone,
          HireForPosition: position,
          CompanyLocation: location,
          SalaryPackage: salary,
          Details: message,
          _replyto: email,
          _subject: `Hiring Inquiry from ${company} — ${position}`,
          _template: 'table',
          _honeypot: '',
          _captcha: 'false',
          _autoresponse: `Hi ${name} (${company}), thank you for reaching out to Jaimish Kachhadiya regarding the ${position} role! I have received your inquiry and will reply to you shortly.`
        })
      });

      const data = await response.json().catch(() => ({}));
      console.log('FormSubmit response:', response.status, data);
      if (response.ok && (data.success === true || data.success === 'true')) {
        formStatus.textContent = 'Inquiry sent! Confirmation email sent to your inbox too.';
        contactForm.reset();
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch (err) {
      console.error('FormSubmit error:', err);
      formStatus.textContent = `Could not send (${err.message}). Opening your email app instead...`;
      const mailtoSubject = encodeURIComponent(`Hiring Inquiry from ${company} — ${position}`);
      const mailtoBody = encodeURIComponent(
        `Recruiter Name: ${name}\nCompany Name: ${company}\nEmail: ${email}\nPhone: ${fullPhone}\nHire For Position: ${position}\nCompany Location: ${location}\nSalary Package: ${salary}\n\nDetails:\n${message}`
      );
      setTimeout(() => {
        window.location.href = `mailto:jaimishkachhadiya@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
      }, 2500);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Hiring Inquiry';
    }
  });
});
