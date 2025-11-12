# G-HARD | Tienda de Hardware Gamer Premium

Plataforma e-commerce profesional de hardware gamer de alta calidad con estética gamer moderna, animaciones orgánicas, carrito funcional y experiencia de usuario optimizada.

## 📋 Características Principales

- ✨ **Diseño Moderno**: Estética gamer profesional con gradientes y efectos visuales
- 🎨 **Animaciones Orgánicas**: Transiciones suaves con cubic-bezier personalizado
- 📱 **Totalmente Responsivo**: Mobile-first design con breakpoints optimizados
- 🛒 **Carrito Funcional**: Sistema de carrito con persistencia en localStorage
- ⚡ **Rendimiento Optimizado**: Lazy loading de imágenes, código modular
- 🌐 **SEO Optimizado**: Semántica HTML5, meta tags, ARIA labels
- 💾 **Datos Dinámicos**: Productos cargados desde JSON

## 📂 Estructura del Proyecto

```
Pagina-web/
├── index.html              # Página principal
├── cart.html               # Página del carrito
├── assets/
│   ├── images/
│   │   ├── hero/
│   │   │   └── hero-setup.png
│   │   ├── products/
│   │   │   ├── ram-portada-1.png
│   │   │   ├── gpu1.png
│   │   │   ├── mobo1.png
│   │   │   ├── ssd1.png
│   │   │   ├── psu1.webp
│   │   │   └── cooler1.png
│   │   ├── icons/
│   │   │   └── icon-cart.svg
│   │   └── texture-circuit.jpg
│   └── logos/
│       └── logo-primary.svg
├── css/
│   └── styles.css          # Estilos principal (850+ líneas comentadas)
├── js/
│   ├── scripts.js          # Script página principal
│   └── cart.js             # Script página carrito
├── data/
│   └── products.json       # Catálogo de productos
└── docs/
    └── README.md           # Este archivo
```

## 🚀 Inicio Rápido

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Un servidor local (Live Server, Python, etc.)

### Instalación

1. **Clonar o descargar** el repositorio
2. **Abrir con Live Server** en Visual Studio Code:
   - Instala la extensión "Live Server"
   - Click derecho en `index.html`
   - Selecciona "Open with Live Server"

3. **O usar un servidor local Python:**
   ```bash
   python -m http.server 8000
   # Luego abre: http://localhost:8000
   ```

## 📝 Cómo Usar

### Agregar o Editar Productos

Edita el archivo `data/products.json`:

```json
{
  "id": 1,
  "name": "Nombre del Producto",
  "specs": "Especificaciones técnicas",
  "price": 99999,
  "image": "assets/images/products/imagen.png"
}
```

**Campos requeridos:**
- `id`: Identificador único (número)
- `name`: Nombre completo del producto
- `specs`: Especificaciones técnicas (ej: "DDR5 | 16GB | 7200MHz")
- `price`: Precio en ARS (pesos argentinos)
- `image`: Ruta exacta a la imagen del producto

### Cambiar Imagen del Hero

Reemplaza `assets/images/hero/hero-setup.png` con tu imagen preferida.
- Formatos recomendados: PNG, JPG, WebP
- Mantén el mismo nombre de archivo para no romper referencias

### Personalizar Colores

En `css/styles.css`, modifica las variables CSS en `:root`:

```css
--primary: #3ece72;         /* Color primario (verde) */
--primary-dark: #22c55e;    /* Color primario oscuro */
--primary-light: #86efac;   /* Color primario claro */
--bg: #0a0a0e;              /* Color de fondo */
--surface: #14151a;         /* Color de superficie */
--accent: #10b981;          /* Color de acento */
```

## 🎨 Estructura de Estilos CSS

El archivo `styles.css` está perfectamente organizado en 20+ secciones:

```
1. ROOT VARIABLES - Variables CSS globales
2. RESET & BOX SIZING - Reset universal
3. BACKGROUND CIRCUIT - Fondo texturizado
4. MAIN CONTAINER - Contenedor principal
5. HEADER - Cabecera y navegación
6. HERO SECTION - Sección hero fullwidth
7. PRODUCTS SECTION - Catálogo y grilla
8. PRODUCT CARD - Tarjetas de producto
9. ABOUT SECTION - Sección sobre nosotros
10. CONTACT SECTION - Información de contacto
11. FOOTER - Pie de página
12. CART PAGE STYLES - Estilos del carrito
13. RESPONSIVE DESIGN - Media queries
```

Cada sección tiene comentarios OFF CODE que explican su propósito.

## 🔧 Scripts JavaScript

### `scripts.js` - Página Principal

**Clases:**
- `CartManager`: Gestiona toda la lógica del carrito

**Funciones Principales:**
- `formatToARS(value)`: Formatea números a moneda ARS
- `createProductCard(product, cartManager)`: Crea tarjeta de producto
- `handleAddToCart(product, button, cartManager)`: Agrega al carrito
- `loadProducts(cartManager)`: Carga productos desde JSON
- `renderProducts(products, cartManager)`: Renderiza en grilla

### `cart.js` - Página del Carrito

**Funciones Principales:**
- `createCartItemElement(item, cartManager)`: Crea item del carrito
- `updateCartDisplay(cartManager)`: Actualiza visualización
- `updateCartSummary(cartManager)`: Actualiza totales
- `handleCheckout(cartManager)`: Procesa la compra

## 🗂️ Gestión del Carrito

### localStorage Structure
```javascript
// Clave: 'g-hard-cart'
// Valor: JSON stringified array
[
  {
    id: 1,
    name: "Producto",
    price: 42999,
    image: "...",
    specs: "...",
    quantity: 2
  }
]
```

### CartManager Methods
```javascript
// Agregar producto
cartManager.addToCart(product);

// Eliminar producto
cartManager.removeFromCart(productId);

// Obtener items totales
const total = cartManager.getTotalItems();

// Obtener precio total
const price = cartManager.getTotalPrice();

// Vaciar carrito
cartManager.clearCart();

// Obtener carrito completo
const cart = cartManager.getCart();
```

## 🌐 Información de Contacto

- **WhatsApp**: [+54 9 3425 236089](https://wa.me/5493425236089)
- **Email**: [info@g-hard.com](mailto:info@g-hard.com)
- **Ubicación**: Santa Fe Capital, Argentina
- **Horarios**: Lunes a Viernes 9:00 - 18:00hs
- **Envíos**: A todo el país 🇦🇷

## 📱 Responsividad

La página es totalmente responsiva con breakpoints optimizados:

| Breakpoint | Dispositivo | Cambios |
|-----------|-----------|---------|
| 900px | Tablets/Medianos | Navegación en columna, grid 1 columna |
| 600px | Móviles | Reducción de tipografía y espaciado |
| 380px | Móviles pequeños | Layout ajustado para pantallas mínimas |

## 🔐 Compatibilidad

- ✅ Chrome (v90+)
- ✅ Firefox (v88+)
- ✅ Safari (v14+)
- ✅ Edge (v90+)
- ✅ Mobile browsers modernos

## 🎯 OFF CODE Explicativo

Cada sección de código incluye comentarios OFF CODE que explican:
- **Qué es** la sección
- **Para qué sirve** funcionalmente
- **Qué componentes** incluye
- **Cómo se relaciona** con otras secciones

Ejemplo:
```css
/* ============================================
   PRODUCT CARD / TARJETA DE PRODUCTO
   OFF CODE: PRODUCT CARD STYLING
   Descripción: Tarjeta cuadrada de producto con
   imagen, título, especificaciones, precio y
   botón de compra. Incluye efectos hover complejos
   ============================================ */
```

## 📄 Licencia

© 2025 G-HARD — Todos los derechos reservados.

---

**Versión**: 2.0 (Redesign)  
**Última actualización**: Noviembre 2025  
**Mantenedor**: G-HARD Hardware Gamer

Para dudas o sugerencias, contacta a través de WhatsApp o email.