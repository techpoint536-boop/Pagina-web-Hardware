/* ============================================
   PÁGINA PRINCIPAL - JAVASCRIPT
   OFF CODE: MAIN PAGE SCRIPTS
   Descripción: Script principal que maneja:
   - Carga de productos desde JSON
   - Creación dinámicas de tarjetas
   - Gestión del carrito (agregar/quitar)
   - Actualización del badge del carrito
   - Persistencia con localStorage
   ============================================ */

// ============================================
// GESTIÓN DE CARRITO / CART MANAGEMENT
// OFF CODE: CARTMANAGER CLASS
// Descripción: Clase que maneja toda la lógica
// del carrito incluyendo agregar, quitar items
// y persistencia con localStorage
// ============================================

class CartManager {
  constructor() {
    this.storageKey = 'g-hard-cart';
    this.cart = this.loadCart();
    this.updateBadge();
  }

  /**
   * Carga el carrito desde localStorage
   * @returns {Array} Array de items en el carrito
   */
  loadCart() {
    const stored = localStorage.getItem(this.storageKey);
    return stored ? JSON.parse(stored) : [];
  }

  /**
   * Guarda el carrito en localStorage
   */
  saveCart() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.cart));
  }

  /**
   * Agrega un producto al carrito
   * @param {Object} product - Objeto del producto con id, name, price, etc.
   */
  addToCart(product) {
    // Buscar si el producto ya existe en el carrito
    const existingItem = this.cart.find(item => item.id === product.id);

    if (existingItem) {
      // Si existe, incrementar cantidad
      existingItem.quantity += 1;
    } else {
      // Si no existe, agregar nuevo item con cantidad 1
      this.cart.push({
        ...product,
        quantity: 1
      });
    }

    this.saveCart();
    this.updateBadge();
  }

  /**
   * Elimina un producto del carrito
   * @param {number} productId - ID del producto a eliminar
   */
  removeFromCart(productId) {
    this.cart = this.cart.filter(item => item.id !== productId);
    this.saveCart();
    this.updateBadge();
  }

  /**
   * Obtiene la cantidad total de items en el carrito
   * @returns {number} Cantidad total de items
   */
  getTotalItems() {
    return this.cart.reduce((total, item) => total + item.quantity, 0);
  }

  /**
   * Obtiene el total en dinero del carrito
   * @returns {number} Total en ARS
   */
  getTotalPrice() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  /**
   * Actualiza el badge del carrito en la cabecera
   */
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

  /**
   * Obtiene todos los items del carrito
   * @returns {Array} Array de items
   */
  getCart() {
    return this.cart;
  }

  /**
   * Limpia completamente el carrito
   */
  clearCart() {
    this.cart = [];
    this.saveCart();
    this.updateBadge();
  }
}

// ============================================
// FUNCIONES UTILITARIAS / UTILITY FUNCTIONS
// OFF CODE: HELPER FUNCTIONS
// Descripción: Funciones auxiliares reutilizables
// para formatear datos, crear elementos, etc.
// ============================================

/**
 * Formatea un número a formato de moneda ARS
 * @param {number} value - Valor a formatear
 * @returns {string} Valor formateado como moneda ARS
 */
function formatToARS(value) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Muestra una notificación al usuario
 * @param {string} message - Mensaje a mostrar
 * @param {string} type - Tipo de notificación (info, success, error)
 */
function showNotification(message, type = 'info') {
  // Aquí se podría implementar un sistema más sofisticado de notificaciones
  alert(message);
}

// ============================================
// CREACIÓN DE TARJETAS DE PRODUCTO
// OFF CODE: PRODUCT CARD CREATION
// Descripción: Función que crea dinámicamente
// las tarjetas de producto con HTML, eventos y animaciones
// ============================================

/**
 * Crea un elemento de tarjeta de producto
 * @param {Object} product - Objeto del producto
 * @param {CartManager} cartManager - Instancia del gestor de carrito
 * @returns {HTMLElement} Elemento article con la tarjeta
 */
function createProductCard(product, cartManager) {
  const card = document.createElement('article');
  card.className = 'card';
  card.setAttribute('role', 'listitem');
  card.setAttribute('data-product-id', product.id);

  // HTML de la tarjeta
  card.innerHTML = `
    <img 
      class="card__img" 
      src="${product.image}" 
      alt="${product.name}"
      loading="lazy"
    >
    <div class="card__title">${product.name}</div>
    <div class="card__specs">${product.specs}</div>
    <div class="card__price">${formatToARS(product.price)}</div>
    <div class="card__actions">
      <button class="btn-card" aria-label="Agregar ${product.name} al carrito">
        <img src="assets/images/icons/icon-cart.svg" alt="">
        Comprar
      </button>
    </div>
  `;

  // Event listener para el botón de compra
  const buyBtn = card.querySelector('.btn-card');
  buyBtn.addEventListener('click', () => {
    handleAddToCart(product, buyBtn, cartManager);
  });

  return card;
}

/**
 * Maneja la acción de agregar un producto al carrito
 * @param {Object} product - Objeto del producto
 * @param {HTMLElement} button - Elemento del botón
 * @param {CartManager} cartManager - Instancia del gestor de carrito
 */
function handleAddToCart(product, button, cartManager) {
  // Agregar al carrito
  cartManager.addToCart(product);

  // Deshabilitar botón temporalmente
  button.disabled = true;
  const originalHTML = button.innerHTML;
  button.innerHTML = '<img src="assets/images/icons/icon-cart.svg" alt=""> Agregado!';

  // Mostrar notificación
  showNotification(`${product.name} agregado al carrito`);

  // Reestablecer botón después de 900ms
  setTimeout(() => {
    button.disabled = false;
    button.innerHTML = originalHTML;
  }, 900);
}

// ============================================
// CARGA DE PRODUCTOS / PRODUCTS LOADING
// OFF CODE: PRODUCTS FETCH & RENDER
// Descripción: Función que carga los productos
// desde el archivo JSON y los renderiza en la grilla
// ============================================

/**
 * Carga los productos desde el archivo JSON
 * @param {CartManager} cartManager - Instancia del gestor de carrito
 */
async function loadProducts(cartManager) {
  try {
    // Obtener el archivo JSON
    const response = await fetch('data/products.json');

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const products = await response.json();

    // Renderizar productos
    renderProducts(products, cartManager);
  } catch (error) {
    console.error('Error cargando productos:', error);
    const grid = document.getElementById('products-grid');
    grid.innerHTML = `
      <p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--neutral-3);">
        Error al cargar productos. Intenta recargar la página.
      </p>
    `;
  }
}

/**
 * Renderiza los productos en la grilla
 * @param {Array} products - Array de productos
 * @param {CartManager} cartManager - Instancia del gestor de carrito
 */
function renderProducts(products, cartManager) {
  const grid = document.getElementById('products-grid');
  grid.innerHTML = '';

  // Crear y agregar cada tarjeta
  products.forEach((product) => {
    const card = createProductCard(product, cartManager);
    grid.appendChild(card);
  });
}

// ============================================
// INICIALIZACIÓN / INITIALIZATION
// OFF CODE: APP INITIALIZATION
// Descripción: Función que se ejecuta cuando
// el DOM está completamente cargado
// ============================================

/**
 * Inicializa la aplicación
 */
function initializeApp() {
  console.log('Inicializando aplicación G-HARD...');

  // Crear instancia del gestor de carrito
  const cartManager = new CartManager();

  // Cargar productos desde JSON
  loadProducts(cartManager);

  console.log('Aplicación inicializada correctamente');
}

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', initializeApp);