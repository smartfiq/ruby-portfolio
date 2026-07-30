/**
 * Ruby Pathak - Quiet Luxury Portfolio Interactive JS
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  initPortfolioFilters();
  initLightbox();
  initInquiryForm();
});

/* -------------------------------------------------------------------------- */
/* HEADER SCROLL EFFECT                                                       */
/* -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const nav = document.getElementById('site-nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      nav.classList.add('py-2');
      nav.classList.remove('py-4');
    } else {
      nav.classList.add('py-4');
      nav.classList.remove('py-2');
    }
  });
}

/* -------------------------------------------------------------------------- */
/* MOBILE NAVIGATION MENU                                                     */
/* -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const links = document.querySelectorAll('.mobile-link');

  if (!toggleBtn || !mobileMenu) return;

  toggleBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

/* -------------------------------------------------------------------------- */
/* PORTFOLIO CATEGORY FILTERS                                                 */
/* -------------------------------------------------------------------------- */
function initPortfolioFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (!filterBtns.length || !galleryItems.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active', 'bg-primary', 'text-white');
        b.classList.add('bg-white', 'text-secondary');
      });

      btn.classList.add('active', 'bg-primary', 'text-white');
      btn.classList.remove('bg-white', 'text-secondary');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const categories = (item.getAttribute('data-category') || '').split(' ');
        if (filterValue === 'all' || categories.includes(filterValue)) {
          item.classList.remove('hide');
        } else {
          item.classList.add('hide');
        }
      });
    });
  });
}

/* -------------------------------------------------------------------------- */
/* LIGHTBOX MODAL (GALLERY & CERTIFICATE)                                     */
/* -------------------------------------------------------------------------- */
function initLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const certModalTrigger = document.getElementById('open-cert-modal');
  const btnViewCert = document.getElementById('btn-view-cert');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxOverlay = document.getElementById('lightbox-overlay');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  if (!lightboxModal) return;

  function openModal(src, title) {
    if (!src) return;
    lightboxImg.src = src;
    lightboxImg.alt = title || 'Ruby Pathak Portfolio';
    lightboxCaption.textContent = title || '';
    lightboxModal.classList.remove('opacity-0', 'pointer-events-none');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    lightboxModal.classList.add('opacity-0', 'pointer-events-none');
    document.body.style.overflow = '';
  }

  // Attach gallery triggers
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-src') || item.querySelector('img')?.src;
      const title = item.getAttribute('data-title') || item.querySelector('img')?.alt;
      openModal(src, title);
    });
  });

  // Attach Certificate triggers (certifcate.jpeg)
  if (certModalTrigger) {
    certModalTrigger.addEventListener('click', () => {
      openModal('./certifcate.jpeg', 'Ruby Pathak Professional Nail Technician Certificate');
    });
  }
  if (btnViewCert) {
    btnViewCert.addEventListener('click', () => {
      openModal('./certifcate.jpeg', 'Ruby Pathak Professional Nail Technician Certificate');
    });
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeModal);
  if (lightboxOverlay) lightboxOverlay.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightboxModal.classList.contains('opacity-0')) {
      closeModal();
    }
  });
}

/* -------------------------------------------------------------------------- */
/* WHATSAPP FORM SUBMISSION                                                   */
/* -------------------------------------------------------------------------- */
function initInquiryForm() {
  const form = document.getElementById('inquiry-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name')?.value || 'Guest';
    const type = document.getElementById('inquiry-type')?.value || 'Salon Job Offer';
    const message = document.getElementById('message')?.value || '';

    const formattedText = `Hi Ruby,\n\nName: ${name}\nInquiry Type: ${type}\nMessage: ${message}`;
    const whatsappUrl = `https://wa.me/918130611239?text=${encodeURIComponent(formattedText)}`;

    window.open(whatsappUrl, '_blank');
  });
}
