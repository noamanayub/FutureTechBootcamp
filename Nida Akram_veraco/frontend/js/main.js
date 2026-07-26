// Vera & Co. — shared frontend behavior

document.addEventListener('DOMContentLoaded', () => {
  // Navbar solidify on scroll
  const nav = document.querySelector('.navbar-vera');
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
  }

  // Announcement bar dismiss
  const bar = document.querySelector('.announcement-bar');
  const dismiss = document.querySelector('[data-dismiss-announcement]');
  if (bar && dismiss) {
    dismiss.addEventListener('click', () => bar.remove());
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  // Cart count (demo state, persisted per-tab only)
  const cartCountEls = document.querySelectorAll('[data-cart-count]');
  let cartCount = parseInt(sessionStorage.getItem('vera_cart_count') || '0', 10);
  const renderCartCount = () => cartCountEls.forEach((el) => (el.textContent = cartCount));
  renderCartCount();

  document.querySelectorAll('[data-add-to-cart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      cartCount += 1;
      sessionStorage.setItem('vera_cart_count', String(cartCount));
      renderCartCount();
      showToast('Added to your bag');
    });
  });

  document.querySelectorAll('[data-add-to-wishlist]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      showToast(btn.classList.contains('active') ? 'Added to wishlist' : 'Removed from wishlist');
    });
  });
});

function showToast(message) {
  let toast = document.querySelector('.vera-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'vera-toast';
    toast.style.cssText = `
      position: fixed; top: 24px; right: 24px; z-index: 2000;
      background: var(--bg-secondary, #fff); color: var(--color-ink, #1C1B19);
      border-left: 3px solid var(--color-gold, #A9822F);
      padding: 14px 20px; font-family: 'Jost', sans-serif; font-size: 0.85rem;
      box-shadow: 0 8px 24px rgba(28,27,25,0.12);
      transform: translateX(120%); transition: transform 300ms cubic-bezier(0.16,1,0.3,1);
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  requestAnimationFrame(() => (toast.style.transform = 'translateX(0)'));
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.transform = 'translateX(120%)';
  }, 3000);
}
