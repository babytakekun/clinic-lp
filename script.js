/* ============================================
   AURA BEAUTY CLINIC — Script
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // --- Loading ---
  const loading = document.getElementById('loading');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loading.classList.add('is-hidden');
    }, 800);
  });

  // Fallback: hide loading after 3s max
  setTimeout(() => {
    loading.classList.add('is-hidden');
  }, 3000);

  // --- Fixed Header Scroll ---
  const header = document.getElementById('header');
  const scrollThreshold = 60;

  const handleScroll = () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // --- Hamburger Menu ---
  const burger = document.getElementById('burger');
  const nav = document.getElementById('headerNav');

  burger.addEventListener('click', () => {
    const isActive = burger.classList.toggle('is-active');
    nav.classList.toggle('is-open');
    burger.setAttribute('aria-label', isActive ? 'メニューを閉じる' : 'メニューを開く');
    document.body.style.overflow = isActive ? 'hidden' : '';
  });

  // Close nav on link click (includes mobile CTA links)
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('is-active');
      nav.classList.remove('is-open');
      document.body.style.overflow = '';
    });
  });

  // --- Smooth Scroll ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerHeight = header.offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });

  // --- Scroll Animation (IntersectionObserver) ---
  const animateItems = document.querySelectorAll('.animate-item');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Stagger animation for sibling items
          const parent = entry.target.parentElement;
          const siblings = parent ? parent.querySelectorAll('.animate-item') : [];
          let delay = 0;

          if (siblings.length > 1) {
            const siblingIndex = Array.from(siblings).indexOf(entry.target);
            delay = siblingIndex * 80;
          }

          setTimeout(() => {
            entry.target.classList.add('is-visible');
          }, delay);

          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    animateItems.forEach(item => observer.observe(item));
  } else {
    // Fallback: show all items
    animateItems.forEach(item => item.classList.add('is-visible'));
  }

  // --- Count-Up Animation (Numbers Bar) ---
  const numberValues = document.querySelectorAll('.numbers__value');

  if (numberValues.length > 0 && 'IntersectionObserver' in window) {
    const countUpObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseFloat(el.dataset.target);
          const isDecimal = target % 1 !== 0;
          const duration = 2000;
          const startTime = performance.now();

          const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = target * easeOut;

            if (isDecimal) {
              el.textContent = current.toFixed(1);
            } else {
              el.textContent = Math.floor(current).toLocaleString();
            }

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              if (isDecimal) {
                el.textContent = target.toFixed(1);
              } else {
                el.textContent = target.toLocaleString();
              }
            }
          };

          requestAnimationFrame(animate);
          countUpObserver.unobserve(el);
        }
      });
    }, {
      threshold: 0.5
    });

    numberValues.forEach(el => countUpObserver.observe(el));
  }

  // --- FAQ Accordion ---
  const faqButtons = document.querySelectorAll('.faq__question');

  faqButtons.forEach(button => {
    button.addEventListener('click', () => {
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      const answer = button.nextElementSibling;

      // Close all others
      faqButtons.forEach(other => {
        if (other !== button) {
          other.setAttribute('aria-expanded', 'false');
          other.nextElementSibling.classList.remove('is-open');
        }
      });

      // Toggle current
      button.setAttribute('aria-expanded', !isExpanded);
      answer.classList.toggle('is-open');
    });
  });
});
