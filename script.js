/**
 * Vayineni Srivatsava (Sunny) - Portfolio Interactive Controller
 * Slide Navigation, Side Symbol Sync, Mini Preview Trigger, Email Copy Toast, External Modal
 */

document.addEventListener('DOMContentLoaded', () => {
  initSlideNavigation();
  initCopyEmail();
  initExternalLinkModal();
});

/* ==========================================================================
   1. FULL-PAGE SLIDE NAVIGATION & CONTROLLER SYMBOL SYNC
   ========================================================================== */
function initSlideNavigation() {
  const slides = document.querySelectorAll('.fp-slide');
  const navBtns = document.querySelectorAll('.desktop-nav .nav-btn[data-slide]');
  const dotBtns = document.querySelectorAll('.side-dots-nav .dot-btn');
  const mobileIndicator = document.getElementById('mobileCurrentSlide');
  const logoBtn = document.getElementById('logoBtn');
  const exploreProjectsBtn = document.getElementById('exploreProjectsBtn');
  const miniPreviewWidget = document.getElementById('miniPreviewWidget');

  const slideTitles = [
    '01 -> IDENTITY',
    '02 -> ARSENAL',
    '03 -> CREATIONS',
    '04 -> NETWORK',
    '05 -> MOTIVE'
  ];

  function setActiveSlide(index) {
    if (index < 0 || index >= slides.length) return;

    slides[index].scrollIntoView({ behavior: 'smooth' });

    navBtns.forEach((btn) => btn.classList.toggle('active', parseInt(btn.getAttribute('data-slide'), 10) === index));
    dotBtns.forEach((btn) => btn.classList.toggle('active', parseInt(btn.getAttribute('data-slide'), 10) === index));

    if (mobileIndicator) {
      mobileIndicator.textContent = slideTitles[index] || '01 -> IDENTITY';
    }
  }

  // Top Nav Buttons
  navBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      setActiveSlide(parseInt(btn.getAttribute('data-slide'), 10));
    });
  });

  // Right Side Controller Symbols
  dotBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      setActiveSlide(parseInt(btn.getAttribute('data-slide'), 10));
    });
  });

  // Logo button returns to top
  if (logoBtn) {
    logoBtn.addEventListener('click', () => setActiveSlide(0));
  }

  // Explore Projects Button from Slide 02
  if (exploreProjectsBtn) {
    exploreProjectsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      setActiveSlide(2);
    });
  }

  // Bottom-Right Mini-Preview Widget clicks jump to Slide 03 (PreBreak)
  if (miniPreviewWidget) {
    miniPreviewWidget.addEventListener('click', () => {
      setActiveSlide(2);
    });
  }

  // IntersectionObserver for ScrollSpy: the slide in the middle of the screen, however tall it is
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const index = Array.from(slides).indexOf(entry.target);
        if (index !== -1) {
          navBtns.forEach((btn) => btn.classList.toggle('active', parseInt(btn.getAttribute('data-slide'), 10) === index));
          dotBtns.forEach((btn) => btn.classList.toggle('active', parseInt(btn.getAttribute('data-slide'), 10) === index));
          if (mobileIndicator) {
            mobileIndicator.textContent = slideTitles[index] || '01 -> IDENTITY';
          }
        }
      }
    });
  }, { rootMargin: '-50% 0px -50% 0px' });

  slides.forEach((s) => observer.observe(s));

  // Keyboard Navigation: Numbers 1-5, Arrows, j/k
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    
    const curIdx = Array.from(slides).findIndex((s) => {
      const rect = s.getBoundingClientRect();
      return rect.top >= -120 && rect.top <= window.innerHeight / 2;
    });
    const current = curIdx === -1 ? 0 : curIdx;

    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === 'j') {
      e.preventDefault();
      setActiveSlide(Math.min(slides.length - 1, current + 1));
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'k') {
      e.preventDefault();
      setActiveSlide(Math.max(0, current - 1));
    } else if (['1', '2', '3', '4', '5'].includes(e.key)) {
      setActiveSlide(parseInt(e.key, 10) - 1);
    }
  });
}

/* ==========================================================================
   2. COPY EMAIL TO CLIPBOARD & TOAST
   ========================================================================== */
function initCopyEmail() {
  const emailCard = document.getElementById('contactEmailCard');
  const emailAddress = 'vayinenisrivatsava@gmail.com';

  if (emailCard) {
    emailCard.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(emailAddress).then(() => {
          showToast('Email address copied: ' + emailAddress);
        }).catch(() => {
          showToast('Email: ' + emailAddress);
        });
      } else {
        showToast('Email: ' + emailAddress);
      }
    });
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMessage');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* ==========================================================================
   3. EXTERNAL LINK MODAL (EXACT WAFFY FEATURE)
   ========================================================================== */
function initExternalLinkModal() {
  const modal = document.getElementById('visitModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalUrlBox = document.getElementById('modalUrlBox');
  const modalConfirmBtn = document.getElementById('modalConfirmBtn');
  const modalCancelBtn = document.getElementById('modalCancelBtn');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  if (!modal) return;

  document.querySelectorAll('.external-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      const url = link.getAttribute('data-url') || link.getAttribute('href');
      const name = link.getAttribute('data-name') || 'External Resource';

      // Let direct clicks with modifier open normally
      if (e.metaKey || e.ctrlKey) return;

      e.preventDefault();
      if (modalTitle) modalTitle.textContent = 'Visit ' + name + '?';
      if (modalUrlBox) modalUrlBox.textContent = url;
      if (modalConfirmBtn) modalConfirmBtn.setAttribute('href', url);

      modal.showModal();
    });
  });

  function closeModal() {
    modal.close();
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalCancelBtn) modalCancelBtn.addEventListener('click', closeModal);
  if (modalConfirmBtn) {
    modalConfirmBtn.addEventListener('click', () => {
      setTimeout(closeModal, 150);
    });
  }
}
