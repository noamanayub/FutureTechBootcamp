// State Management
let cart = JSON.parse(localStorage.getItem('glowra_cart')) || [];

// Initialize Cart Count on Load
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  setupAddToCartButtons();
  setupCategoryFilters();
  setupNewsletterForm();
  setupIntroOverlay();
  setupShippingReturnsFaq();
  
  // If on cart page, render cart
  if (document.getElementById('cart-items-container')) {
    renderCart();
  }
  
  checkAuthState();
});

function checkAuthState() {
  const user = localStorage.getItem('glowra_user');
  const path = window.location.pathname;
  const isHomePage = path.endsWith('index.html') || path === '/' || path.endsWith('MaazSiddiqui_Glowra_FTB/');
  
  if (user) {
    // Inject user profile into nav-icons if not exists
    const navIcons = document.querySelector('.nav-icons');
    if (navIcons && !document.getElementById('user-profile')) {
      const profileDiv = document.createElement('div');
      profileDiv.className = 'user-profile';
      profileDiv.id = 'user-profile';
      profileDiv.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="profile-icon"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        <span id="user-name-display" class="user-name">${user}</span>
        <a href="#" onclick="handleLogout(); return false;" class="logout-btn">Logout</a>
      `;
      navIcons.insertBefore(profileDiv, navIcons.firstChild);
    } else if (document.getElementById('user-name-display')) {
      document.getElementById('user-name-display').textContent = user;
      document.getElementById('user-profile').style.display = 'flex';
    }
    
    // If on home page, make sure main content is visible and auth is hidden
    if (isHomePage) {
      const authContainer = document.getElementById('auth-container');
      const mainContent = document.getElementById('main-content');
      if (authContainer) authContainer.style.display = 'none';
      if (mainContent) mainContent.style.display = 'block';
    }
  } else {
    // Not logged in
    if (!isHomePage) {
      // Redirect to index.html for login
      window.location.href = 'index.html';
    } else {
      // Ensure auth container is visible and main content is hidden
      const authContainer = document.getElementById('auth-container');
      const mainContent = document.getElementById('main-content');
      const userProfile = document.getElementById('user-profile');
      if (authContainer) authContainer.style.display = 'flex';
      if (mainContent) mainContent.style.display = 'none';
      if (userProfile) userProfile.style.display = 'none';
    }
  }
}

// Update Cart Count in Navigation
function updateCartCount() {
  const countElements = document.querySelectorAll('.cart-count');
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  
  countElements.forEach(el => {
    el.textContent = totalItems;
    el.style.display = totalItems > 0 ? 'flex' : 'none';
  });
}

// Setup Add to Cart Buttons
function setupAddToCartButtons() {
  const buttons = document.querySelectorAll('.add-to-cart');
  buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.product-card');
      const id = card.dataset.id;
      const title = card.querySelector('.product-title').textContent;
      const priceText = card.querySelector('.product-price').textContent;
      const price = parseFloat(priceText.replace(/[^0-9.-]+/g,"")); // extract number from PKR ...
      const image = card.querySelector('img').src;

      addToCart({ id, title, price, image });
      
      // Visual feedback
      const originalText = e.target.textContent;
      e.target.textContent = 'Added!';
      e.target.style.backgroundColor = 'var(--color-primary-accent)';
      setTimeout(() => {
        e.target.textContent = originalText;
        e.target.style.backgroundColor = '';
      }, 1500);
    });
  });
}

function addToCart(product) {
  const existingItem = cart.find(item => item.id === product.id);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  localStorage.setItem('glowra_cart', JSON.stringify(cart));
  updateCartCount();
}

// Category Filtering logic for shop.html
function applyFilter(filter, filterBtns, products) {
  filterBtns.forEach(b => {
    if (b.dataset.filter === filter) {
      b.classList.add('active');
    } else {
      b.classList.remove('active');
    }
  });

  products.forEach(product => {
    if (filter === 'all' || product.dataset.category === filter) {
      product.style.display = 'flex';
    } else {
      product.style.display = 'none';
    }
  });
}

function setupCategoryFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const products = document.querySelectorAll('.product-card');
  
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter, filterBtns, products);
    });
  });

  const urlParams = new URLSearchParams(window.location.search);
  const pageFilter = urlParams.get('filter');
  if (pageFilter && ['fragrance', 'skincare', 'haircare', 'all'].includes(pageFilter)) {
    applyFilter(pageFilter, filterBtns, products);
  }
}

function setupNewsletterForm() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const btn = form.querySelector('button');
    const originalText = btn.textContent;

    btn.textContent = 'Welcome!';
    btn.style.backgroundColor = '#8c6e54';
    input.value = '';

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.backgroundColor = '';
    }, 2000);
  });
}

// Render Cart items in cart.html
function renderCart() {
  const container = document.getElementById('cart-items-container');
  const subtotalEl = document.getElementById('cart-subtotal');
  const totalEl = document.getElementById('cart-total');
  
  if (!container) return;
  
  container.innerHTML = '';
  
  if (cart.length === 0) {
    container.innerHTML = '<p class="empty-cart-msg">Your ritual awaits. The cart is empty.</p>';
    subtotalEl.textContent = 'PKR 0';
    totalEl.textContent = 'PKR 0';
    return;
  }
  
  let subtotal = 0;
  
  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    
    const cartItem = document.createElement('div');
    cartItem.classList.add('cart-item');
    cartItem.innerHTML = `
      <div class="cart-item-img">
        <img src="${item.image}" alt="${item.title}">
      </div>
      <div class="cart-item-details">
        <h3 class="cart-item-title">${item.title}</h3>
        <p class="cart-item-price">PKR ${item.price.toLocaleString()}</p>
      </div>
      <div class="cart-item-actions">
        <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
        <span class="qty-display">${item.quantity}</span>
        <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
      </div>
      <div class="cart-item-total">
        <p>PKR ${itemTotal.toLocaleString()}</p>
        <button class="remove-btn" onclick="removeFromCart('${item.id}')">✕</button>
      </div>
    `;
    container.appendChild(cartItem);
  });
  
  subtotalEl.textContent = `PKR ${subtotal.toLocaleString()}`;
  totalEl.textContent = `PKR ${subtotal.toLocaleString()}`;
}

// Global functions for inline onclick in cart.html
window.updateQuantity = function(id, change) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(id);
      return;
    }
    localStorage.setItem('glowra_cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
  }
};

window.removeFromCart = function(id) {
  cart = cart.filter(i => i.id !== id);
  localStorage.setItem('glowra_cart', JSON.stringify(cart));
  updateCartCount();
  renderCart();
};

window.toggleAuthView = function(view) {
  document.getElementById('signup-view').classList.remove('active');
  document.getElementById('login-view').classList.remove('active');
  
  if (view === 'login') {
    document.getElementById('login-view').classList.add('active');
    document.getElementById('login-view').style.display = 'block';
    document.getElementById('signup-view').style.display = 'none';
  } else {
    document.getElementById('signup-view').classList.add('active');
    document.getElementById('signup-view').style.display = 'block';
    document.getElementById('login-view').style.display = 'none';
  }
};

window.handleAuthSubmit = function(type) {
  const btn = document.querySelector(`#${type}-form .auth-btn`);
  const originalText = btn.textContent;
  btn.textContent = 'Please wait...';
  
  // Extract name for display
  let userName = "Guest";
  if (type === 'signup') {
    const nameInput = document.querySelector(`#signup-form input[type="text"]`);
    if (nameInput && nameInput.value) userName = nameInput.value.split(' ')[0];
  } else {
    // For login, just mock a name from the email
    const emailInput = document.querySelector(`#login-form input[type="email"]`);
    if (emailInput && emailInput.value) {
      userName = emailInput.value.split('@')[0];
      // Capitalize first letter
      userName = userName.charAt(0).toUpperCase() + userName.slice(1);
    }
  }
  
  localStorage.setItem('glowra_user', userName);
  
  setTimeout(() => {
    btn.textContent = originalText;
    checkAuthState(); // Updates UI and injects profile
    
    const overlay = document.getElementById('intro-overlay');
    const video = document.getElementById('intro-video');
    if (overlay && video) {
      overlay.style.display = 'grid';
      overlay.classList.remove('hidden');
      video.play().catch(() => {});
    }
  }, 800);
};

window.handleLogout = function() {
  localStorage.removeItem('glowra_user');
  
  const path = window.location.pathname;
  const isHomePage = path.endsWith('index.html') || path === '/' || path.endsWith('MaazSiddiqui_Glowra_FTB/');
  
  if (!isHomePage) {
    window.location.href = 'index.html';
    return;
  }
  
  checkAuthState();
  
  // Hide video overlay just in case
  const overlay = document.getElementById('intro-overlay');
  if (overlay) {
    overlay.classList.add('hidden');
    overlay.style.display = 'none';
  }
  
  // Reset forms
  const signupForm = document.getElementById('signup-form');
  const loginForm = document.getElementById('login-form');
  if (signupForm) signupForm.reset();
  if (loginForm) loginForm.reset();
  
  window.scrollTo(0, 0);
};

function setupIntroOverlay() {
  const overlay = document.getElementById('intro-overlay');
  const video = document.getElementById('intro-video');
  const muteToggle = document.getElementById('intro-mute-toggle');
  const skipButton = document.getElementById('intro-skip-button');

  if (!overlay || !video || !muteToggle || !skipButton) return;

  video.muted = true;
  video.loop = false;
  video.playsInline = true;
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');

  const hideOverlay = () => {
    overlay.classList.add('hidden');
    setTimeout(() => {
      overlay.style.display = 'none';
    }, 350);
  };

  muteToggle.addEventListener('click', () => {
    video.muted = !video.muted;
    muteToggle.textContent = video.muted ? 'Unmute' : 'Mute';
  });

  skipButton.addEventListener('click', () => {
    hideOverlay();
  });

  video.addEventListener('ended', hideOverlay);

  // In some browsers autoplay with sound can be blocked; keep the overlay active until user interacts.
  video.addEventListener('play', () => {
    if (video.muted) {
      muteToggle.textContent = 'Unmute';
    } else {
      muteToggle.textContent = 'Mute';
    }
  });
}

function setupShippingReturnsFaq() {
  const footerLinks = document.querySelectorAll('a[data-open-faq="shipping-returns"]');

  footerLinks.forEach(link => {
    link.addEventListener('click', (event) => {
      event.preventDefault();

      const faqSection = document.getElementById('faq');
      const shippingItem = document.getElementById('faq-shipping');
      const returnsItem = document.getElementById('faq-returns');

      if (!faqSection || !shippingItem || !returnsItem) {
        window.location.href = 'index.html#faq';
        return;
      }

      shippingItem.open = true;
      returnsItem.open = true;
      faqSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', '#faq');
    });
  });

  const params = new URLSearchParams(window.location.search);
  if (params.get('faq') === 'shipping-returns') {
    const faqSection = document.getElementById('faq');
    const shippingItem = document.getElementById('faq-shipping');
    const returnsItem = document.getElementById('faq-returns');

    if (faqSection && shippingItem && returnsItem) {
      shippingItem.open = true;
      returnsItem.open = true;
      faqSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
