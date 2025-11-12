/* ============================================
   PÁGINA DEL CARRITO - JAVASCRIPT
   OFF CODE: SHOPPING CART PAGE SCRIPTS
   Descripción: Script específico para la página
   del carrito que muestra items, calcula totales
   y maneja la experiencia de compra
   ============================================ */

// ============================================
// GESTIÓN DE CARRITO / CART MANAGER
// OFF CODE: CARTMANAGER CLASS
// Descripción: Misma clase que en scripts.js
// pero reutilizada en esta página para acceder
// al carrito desde localStorage
// ============================================

class CartManager {
  constructor() {
    this.storageKey = 'g-hard-cart';
    this.cart = this.loadCart();
    this.updateBadge();
  }

  loadCart() {
    const stored = localStorage.getItem(this.storageKey);
    return stored ? JSON.parse(stored) : [];
  }

  saveCart() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.cart));
  }

  addToCart(product) {
    const existingItem = this.cart.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
    this.saveCart();
    this.updateBadge();
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter(item => item.id !== productId);
    this.saveCart();
    this.updateBadge();
  }

  updateQuantity(productId, quantity) {
    const item = this.cart.find(item => item.id === productId);
    if (item && quantity > 0) {
      item.quantity = quantity;
    } else if (quantity <= 0) {
      this.removeFromCart(productId);
    }
    this.saveCart();
    this.updateBadge();
  }

  getTotalItems() {
    return this.cart.reduce((total, item) => total + item.quantity, 0);
  }

  getTotalPrice() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  updateBadge() {
    const badge = document.getElementById('cart-count');
    const totalItems = this.getTotalItems();
    if (totalItems > 0) {
      badge.textContent = totalItems;
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }
  }

  getCart() {
    return this.cart;
  }

  clearCart() {
    this.cart = [];
    this.saveCart();
    this.updateBadge();
  }
}

// ============================================
// FUNCIONES UTILITARIAS / UTILITY FUNCTIONS
// OFF CODE: HELPER FUNCTIONS
// Descripción: Funciones auxiliares para
// formatear datos y mostrar notificaciones
// ============================================

/**
 * Formatea un número a formato de moneda ARS
 * @param {number} value - Valor a formatear
 * @returns {string} Valor formateado
 */
function formatToARS(value) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Muestra notificación al usuario
 * @param {string} message - Mensaje
 * @param {string} type - Tipo (info, success, error)
 */
function showNotification(message, type = 'info') {
  alert(message);
}

// ============================================
// RENDERIZACIÓN DEL CARRITO / CART RENDERING
// OFF CODE: RENDER CART ITEMS
// Descripción: Funciones que crean el HTML
// para los items del carrito y actualizan la UI
// ============================================

/**
 * Crea un elemento de item del carrito
 * @param {Object} item - Item del carrito
 * @param {CartManager} cartManager - Gestor del carrito
 * @returns {HTMLElement} Elemento del item
 */
function createCartItemElement(item, cartManager) {
  const itemEl = document.createElement('div');
  itemEl.className = 'cart-item';
  itemEl.setAttribute('data-product-id', item.id);
  itemEl.setAttribute('role', 'listitem');

  itemEl.innerHTML = `
    <button class="cart-item__remove" aria-label="Eliminar ${item.name}" type="button">×</button>
    <img src="${item.image}" alt="${item.name}" class="cart-item__img">
    <div class="cart-item__info">
      <div class="cart-item__name">${item.name}</div>
      <div class="cart-item__qty">Cantidad: <strong>${item.quantity}</strong></div>
      <div class="cart-item__price">${formatToARS(item.price * item.quantity)}</div>
    </div>
  `;

  // Event listener para el botón de eliminar
  const removeBtn = itemEl.querySelector('.cart-item__remove');
  removeBtn.addEventListener('click', () => {
    cartManager.removeFromCart(item.id);
    updateCartDisplay(cartManager);
    showNotification(`${item.name} eliminado del carrito`);
  });

  return itemEl;
}

/**
 * Actualiza la visualización del carrito
 * @param {CartManager} cartManager - Gestor del carrito
 */
function updateCartDisplay(cartManager) {
  const cartEmpty = document.getElementById('cart-empty');
  const cartContent = document.getElementById('cart-content');
  const cartItems = document.getElementById('cart-items');
  const cart = cartManager.getCart();

  if (cart.length === 0) {
    // Mostrar carrito vacío
    cartEmpty.style.display = 'block';
    cartContent.style.display = 'none';
  } else {
    // Mostrar carrito con items
    cartEmpty.style.display = 'none';
    cartContent.style.display = 'block';

    // Limpiar items previos
    cartItems.innerHTML = '';

    // Agregar cada item
    cart.forEach((item) => {
      const itemEl = createCartItemElement(item, cartManager);
      cartItems.appendChild(itemEl);
    });

    // Actualizar resumen
    updateCartSummary(cartManager);
  }
}

/**
 * Actualiza el resumen de compra
 * @param {CartManager} cartManager - Gestor del carrito
 */
function updateCartSummary(cartManager) {
  const totalItems = cartManager.getTotalItems();
  const totalPrice = cartManager.getTotalPrice();

  document.getElementById('summary-qty').textContent = totalItems;
  document.getElementById('summary-subtotal').textContent = formatToARS(totalPrice);
  document.getElementById('summary-total').textContent = formatToARS(totalPrice);
}

// ============================================
// EVENTOS DEL CARRITO / CART EVENTS
// OFF CODE: CART ACTION HANDLERS
// Descripción: Manejadores de eventos para
// botones de checkout y continuar comprando
// ============================================

/**
 * Maneja el evento de procesar compra
 * @param {CartManager} cartManager - Gestor del carrito
 */
function handleCheckout(cartManager) {
  const totalPrice = cartManager.getTotalPrice();
  const message = `
Resumen de compra:
- Total: ${formatToARS(totalPrice)}

Para completar tu compra, contactanos por WhatsApp:
+54 9 3425 236089

¡Gracias por tu compra!
  `;
  showNotification(message);

  // Limpiar carrito después de "comprar"
  cartManager.clearCart();
  updateCartDisplay(cartManager);
}

// ============================================
// INICIALIZACIÓN / INITIALIZATION
// OFF CODE: CART PAGE INIT
// Descripción: Inicializa la página del carrito
// cargando items y configurando eventos
// ============================================

/**
 * Inicializa la página del carrito
 */
function initializeCartPage() {
  console.log('Inicializando página del carrito...');

  // Crear instancia del gestor de carrito
  const cartManager = new CartManager();

  // Actualizar visualización
  updateCartDisplay(cartManager);

  // Botón de checkout
  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cartManager.getTotalItems() > 0) {
        handleCheckout(cartManager);
      }
    });
  }

  console.log('Página del carrito inicializada correctamente');
}

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', initializeCartPage);