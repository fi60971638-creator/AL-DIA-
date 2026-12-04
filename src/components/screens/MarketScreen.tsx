import React, { useState, useEffect, useMemo } from 'react';
import { TabType } from '../../types';
import {
  ProductItem,
  MarketCategoryDef,
  MarketCategoryId,
  PRODUCT_CATEGORIES,
  INITIAL_34_PRODUCTS,
  getPersistedInventory,
  deductInventoryForOrder,
  resetInventoryToDefaults,
} from '../../data/marketData';
import heroImg from '../../assets/images/market_escritorio_oficina_1792458073916.jpg';

interface MarketScreenProps {
  onNavigate: (tab: TabType) => void;
}

export interface CartItem {
  product: ProductItem;
  quantity: number;
}

interface OrderReceipt {
  orderId: string;
  date: string;
  customerName: string;
  customerPhone: string;
  items: CartItem[];
  total: number;
  messageText: string;
}

type SortOption = 'default' | 'price_asc' | 'price_desc' | 'stock_desc' | 'name_asc';

export const MarketScreen: React.FC<MarketScreenProps> = ({ onNavigate }) => {
  // 1. Live Inventory state (persisted in localStorage and updated only on confirmed sales)
  const [inventory, setInventory] = useState<Record<string, number>>(() => {
    return getPersistedInventory();
  });

  // 2. Shopping Cart state (persisted in localStorage)
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('aldia_market_cart_v2');
      if (saved) {
        const parsed: CartItem[] = JSON.parse(saved);
        return parsed.map((item) => {
          const fresh = INITIAL_34_PRODUCTS.find((p) => p.id === item.product.id);
          return fresh ? { ...item, product: fresh } : item;
        });
      }
    } catch (e) {
      console.warn('Error reading cart from localStorage', e);
    }
    return [];
  });

  // 3. Quantity selectors for each card (default 1)
  const [cardQuantities, setCardQuantities] = useState<Record<string, number>>({});

  // 4. Filters & Search
  const [selectedCategory, setSelectedCategory] = useState<MarketCategoryId>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('default');

  // 5. Drawers & Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [orderReceipt, setOrderReceipt] = useState<OrderReceipt | null>(null);

  // 6. Checkout form fields
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  // 7. Store WhatsApp Business Number (default: +51 987 654 321, customizable by store manager)
  const [whatsappNumber, setWhatsappNumber] = useState<string>(() => {
    try {
      return localStorage.getItem('aldia_market_whatsapp_number') || '51987654321';
    } catch {
      return '51987654321';
    }
  });
  const [isEditingWhatsapp, setIsEditingWhatsapp] = useState(false);
  const [tempWhatsappInput, setTempWhatsappInput] = useState(whatsappNumber);

  // 8. Notifications & Feedback
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'warn' | 'info' } | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Save cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('aldia_market_cart_v2', JSON.stringify(cart));
    } catch (e) {
      console.warn('Error saving cart to storage', e);
    }
  }, [cart]);

  // Toast timer
  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => {
      setToastMessage(null);
    }, 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Cart totals
  const totalItemsCount = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  }, [cart]);

  const totalAmount = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [cart]);

  // Get current stock for a product from the live inventory map
  const getProductStock = (productId: string, initialDefault: number) => {
    return typeof inventory[productId] === 'number' ? inventory[productId] : initialDefault;
  };

  // Card quantity helpers
  const getCardQuantity = (productId: string) => cardQuantities[productId] || 1;

  const handleUpdateCardQuantity = (productId: string, delta: number, maxStock: number) => {
    setCardQuantities((prev) => {
      const current = prev[productId] || 1;
      const next = Math.max(1, Math.min(maxStock, current + delta));
      return { ...prev, [productId]: next };
    });
  };

  // Add to cart with quantity validation against available stock
  const handleAddToCart = (product: ProductItem) => {
    const availableStock = getProductStock(product.id, product.initialStock);
    if (availableStock <= 0) {
      setToastMessage({
        text: `Lo sentimos, ${product.name} se encuentra agotado por el momento.`,
        type: 'warn',
      });
      return;
    }

    const requestedQty = getCardQuantity(product.id);
    const existingIndex = cart.findIndex((item) => item.product.id === product.id);
    const alreadyInCart = existingIndex >= 0 ? cart[existingIndex].quantity : 0;

    if (alreadyInCart + requestedQty > availableStock) {
      const allowedAdd = availableStock - alreadyInCart;
      if (allowedAdd <= 0) {
        setToastMessage({
          text: `Ya tienes en el carrito el stock máximo disponible (${availableStock} unidades) de ${product.name}.`,
          type: 'warn',
        });
        return;
      } else {
        // Add only up to allowed maximum
        setCart((prev) => {
          const updated = [...prev];
          updated[existingIndex].quantity = availableStock;
          return updated;
        });
        setToastMessage({
          text: `Se ajustó al límite disponible: se agregaron ${allowedAdd} unidades de ${product.name}.`,
          type: 'info',
        });
        return;
      }
    }

    // Normal add
    setCart((prev) => {
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + requestedQty,
        };
        return updated;
      }
      return [...prev, { product, quantity: requestedQty }];
    });

    setToastMessage({
      text: `Se agregaron ${requestedQty} ${requestedQty === 1 ? 'unidad' : 'unidades'} de ${product.name} al carrito.`,
      type: 'success',
    });

    // Reset card quantity back to 1
    setCardQuantities((prev) => ({ ...prev, [product.id]: 1 }));
  };

  // Update quantity directly in cart
  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    const item = cart.find((c) => c.product.id === productId);
    if (!item) return;

    const availableStock = getProductStock(productId, item.product.initialStock);
    const nextQty = item.quantity + delta;

    if (nextQty <= 0) {
      handleRemoveFromCart(productId);
      return;
    }

    if (nextQty > availableStock) {
      setToastMessage({
        text: `No se pueden agregar más unidades. El stock máximo disponible es de ${availableStock} unidades.`,
        type: 'warn',
      });
      return;
    }

    setCart((prev) =>
      prev.map((c) => (c.product.id === productId ? { ...c, quantity: nextQty } : c))
    );
  };

  // Remove from cart
  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    setToastMessage({
      text: 'Producto eliminado del carrito.',
      type: 'info',
    });
  };

  // Clear entire cart
  const handleClearCart = () => {
    if (cart.length === 0) return;
    if (window.confirm('¿Deseas vaciar todos los productos del carrito de compras?')) {
      setCart([]);
      setToastMessage({
        text: 'El carrito ha sido vaciado.',
        type: 'info',
      });
    }
  };

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    let result = [...INITIAL_34_PRODUCTS];

    // Filter by Category
    if (selectedCategory !== 'todos') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      );
    }

    // Sort
    if (sortOption === 'price_asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price_desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'stock_desc') {
      result.sort((a, b) => {
        const stockA = getProductStock(a.id, a.initialStock);
        const stockB = getProductStock(b.id, b.initialStock);
        return stockB - stockA;
      });
    } else if (sortOption === 'name_asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // Default: preserve original official order (itemNumber 1 to 34)
      result.sort((a, b) => a.itemNumber - b.itemNumber);
    }

    return result;
  }, [selectedCategory, searchQuery, sortOption, inventory]);

  // Count items per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { todos: INITIAL_34_PRODUCTS.length };
    INITIAL_34_PRODUCTS.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Format WhatsApp Message with full order details
  const generateWhatsAppMessage = (name: string, phone: string, items: CartItem[], total: number) => {
    const dateStr = new Date().toLocaleDateString('es-PE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const lines: string[] = [
      '🛒 *NUEVO PEDIDO - MARKET ALDIA*',
      `📅 *Fecha:* ${dateStr}`,
      '',
      '👤 *DATOS DEL CLIENTE:*',
      `• *Nombre:* ${name.trim()}`,
      `• *Teléfono:* ${phone.trim()}`,
      '',
      '📦 *DETALLE DE LOS PRODUCTOS:*',
    ];

    items.forEach((item, idx) => {
      const subtotal = item.product.price * item.quantity;
      lines.push(
        `${idx + 1}. *${item.product.name}*`,
        `   • Cantidad: ${item.quantity} ${item.product.unit}`,
        `   • Precio unitario: S/ ${item.product.price.toFixed(2)}`,
        `   • Subtotal: S/ ${subtotal.toFixed(2)}`
      );
    });

    lines.push(
      '',
      '━━━━━━━━━━━━━━━━━━━━',
      `💰 *TOTAL DEL PEDIDO: S/ ${total.toFixed(2)}*`,
      '━━━━━━━━━━━━━━━━━━━━',
      '',
      'ℹ️ _Hola, he generado este pedido desde Market ALDIA. Por favor confirmen la disponibilidad y los datos para coordinar el pago y la entrega. ¡Muchas gracias!_'
    );

    return lines.join('\n');
  };

  // Open Checkout Modal
  const handleOpenCheckout = () => {
    if (cart.length === 0) {
      setToastMessage({
        text: 'Tu carrito está vacío. Agrega productos para realizar un pedido.',
        type: 'warn',
      });
      return;
    }

    // Verify stock availability for all cart items before proceeding
    for (const item of cart) {
      const currentStock = getProductStock(item.product.id, item.product.initialStock);
      if (item.quantity > currentStock) {
        setToastMessage({
          text: `El producto "${item.product.name}" solo tiene ${currentStock} unidades disponibles. Por favor ajusta la cantidad en el carrito.`,
          type: 'warn',
        });
        return;
      }
    }

    setFormError(null);
    setIsCartOpen(false);
    setIsCheckoutModalOpen(true);
  };

  // Confirm Order and send via WhatsApp Business
  const handleConfirmOrder = () => {
    if (!customerName.trim()) {
      setFormError('Por favor ingresa tu nombre completo para el pedido.');
      return;
    }
    if (!customerPhone.trim() || customerPhone.trim().length < 6) {
      setFormError('Por favor ingresa un número de teléfono o celular válido (mínimo 6 dígitos).');
      return;
    }

    // Deduct stock from live inventory only now (confirmed order)
    const deductionItems = cart.map((item) => ({
      productId: item.product.id,
      quantity: item.quantity,
    }));
    const updatedInventory = deductInventoryForOrder(deductionItems);
    setInventory(updatedInventory);

    // Generate formatted message
    const message = generateWhatsAppMessage(customerName, customerPhone, cart, totalAmount);
    const orderId = `ALDIA-${Date.now().toString().slice(-6)}`;
    const dateFormatted = new Date().toLocaleString('es-PE');

    const receipt: OrderReceipt = {
      orderId,
      date: dateFormatted,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      items: [...cart],
      total: totalAmount,
      messageText: message,
    };

    setOrderReceipt(receipt);

    // Clear cart after order confirmation
    setCart([]);

    // Open WhatsApp Business URL
    const cleanNumber = whatsappNumber.replace(/\D/g, '') || '51987654321';
    const waUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;

    try {
      window.open(waUrl, '_blank');
    } catch (e) {
      console.warn('Popup blocked, receipt displayed for manual copy', e);
    }

    setToastMessage({
      text: '¡Pedido registrado! El inventario ha sido actualizado correctamente.',
      type: 'success',
    });
  };

  // Copy order summary to clipboard
  const handleCopySummary = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
      setToastMessage({
        text: 'Resumen del pedido copiado al portapapeles.',
        type: 'success',
      });
    } catch {
      setToastMessage({
        text: 'No se pudo copiar automáticamente. Puedes seleccionar el texto.',
        type: 'info',
      });
    }
  };

  // Reset inventory back to official initial values
  const handleResetInventory = () => {
    if (
      window.confirm(
        '¿Deseas restablecer el inventario de los 34 productos a sus cantidades iniciales oficiales?'
      )
    ) {
      const reset = resetInventoryToDefaults();
      setInventory(reset);
      setToastMessage({
        text: 'Inventario restablecido a las cantidades iniciales oficiales.',
        type: 'success',
      });
    }
  };

  // Save customized WhatsApp Business number
  const handleSaveWhatsAppNumber = () => {
    const clean = tempWhatsappInput.replace(/\D/g, '');
    if (!clean || clean.length < 8) {
      alert('Ingresa un número telefónico válido con código de país (ejemplo: 51987654321)');
      return;
    }
    setWhatsappNumber(clean);
    try {
      localStorage.setItem('aldia_market_whatsapp_number', clean);
    } catch (e) {
      console.warn('Error saving whatsapp number', e);
    }
    setIsEditingWhatsapp(false);
    setToastMessage({
      text: 'Número de WhatsApp Business actualizado.',
      type: 'success',
    });
  };

  return (
    <div className="flex flex-col items-center justify-center max-w-6xl mx-auto w-full pb-16 pt-1 sm:pt-2 gap-8 text-[#0B3B60]">
      {/* Toast Alert Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 sm:right-8 z-50 animate-bounce-once max-w-md">
          <div
            className={`p-4 rounded-2xl shadow-xl flex items-center gap-3 border ${
              toastMessage.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : toastMessage.type === 'warn'
                ? 'bg-amber-50 border-amber-200 text-amber-900'
                : 'bg-sky-50 border-sky-200 text-[#0B3B60]'
            }`}
          >
            <span className="material-symbols-outlined text-[22px] shrink-0">
              {toastMessage.type === 'success'
                ? 'check_circle'
                : toastMessage.type === 'warn'
                ? 'warning'
                : 'info'}
            </span>
            <p className="text-[13px] font-medium leading-snug flex-1">{toastMessage.text}</p>
            <button
              onClick={() => setToastMessage(null)}
              className="text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 1. PORTADA Y ENCABEZADO DE LA TIENDA VIRTUAL                    */}
      {/* ============================================================== */}
      <section className="w-full relative overflow-hidden rounded-3xl bg-linear-to-br from-[#0B3B60] via-[#09416d] to-[#007EAF] text-white p-6 sm:p-10 shadow-lg border border-sky-900/30">
        {/* Elementos visuales de fondo */}
        <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full bg-[#00A3E0]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-80 h-80 rounded-full bg-sky-300/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-heading font-extrabold tracking-wider uppercase text-sky-300 bg-white/10 px-3 py-1 rounded-full border border-white/15">
                Tienda Virtual Oficial
              </span>
              <span className="text-[12px] text-sky-200 font-medium">
                34 Productos con Stock Oficial
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white tracking-tight">
              Market ALDIA
            </h1>

            <p className="text-base sm:text-lg text-sky-100 font-sans max-w-2xl leading-relaxed">
              «Encuentra útiles escolares y artículos de oficina para estudiar, organizarte y trabajar»
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {/* Botón Flotante/Destacado del Carrito */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="px-5 py-2.5 rounded-2xl bg-[#00A3E0] hover:bg-[#0092c9] text-white font-heading font-bold text-[14px] shadow-md hover:shadow-lg transition-all flex items-center gap-2.5 cursor-pointer group"
              >
                <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">
                  shopping_cart
                </span>
                <span>Ver carrito de compras</span>
                <span className="px-2 py-0.5 rounded-full bg-white text-[#0B3B60] text-[12px] font-extrabold">
                  {totalItemsCount}
                </span>
              </button>

              <button
                onClick={() => {
                  const elem = document.getElementById('catalogo-productos');
                  elem?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-heading font-semibold text-[13.5px] border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Explorar catálogo</span>
                <span className="material-symbols-outlined text-[18px]">south</span>
              </button>
            </div>
          </div>

          {/* Imagen de Portada de la Tienda */}
          <div className="lg:col-span-4 hidden lg:flex justify-end">
            <div className="relative w-72 h-48 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 rotate-1 hover:rotate-0 transition-transform duration-300">
              <img
                src={heroImg}
                alt="Escritorio organizado con útiles de oficina y escolares de Market ALDIA"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#0B3B60]/70 via-transparent to-transparent flex items-end p-3">
                <span className="text-[11px] font-bold text-white tracking-wide">
                  Calidad y precios justos en soles (S/)
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. BARRA DE CONTROL ADMINISTRATIVO Y RESUMEN DE STOCK           */}
      {/* ============================================================== */}
      <section className="w-full bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs flex flex-wrap items-center justify-between gap-3 text-[12.5px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
          <span className="font-semibold text-slate-700">Control de inventario activo:</span>
          <span className="text-slate-600">
            Los 34 productos conservan sus cantidades oficiales e independientes. El inventario se descuenta únicamente al confirmar un pedido real.
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleResetInventory}
            title="Restaura todos los productos a su stock inicial del registro oficial"
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px] text-slate-500">restart_alt</span>
            <span>Restablecer stock inicial</span>
          </button>

          <button
            onClick={() => setIsEditingWhatsapp(!isEditingWhatsapp)}
            className="px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-[#007EAF] font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">chat</span>
            <span>WhatsApp Business ({whatsappNumber})</span>
          </button>
        </div>

        {/* Panel para editar número de WhatsApp de la tienda */}
        {isEditingWhatsapp && (
          <div className="w-full mt-2 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2 animate-fadeIn">
            <span className="text-slate-600 font-medium">Número para recibir pedidos WhatsApp:</span>
            <input
              type="text"
              value={tempWhatsappInput}
              onChange={(e) => setTempWhatsappInput(e.target.value)}
              placeholder="51987654321"
              className="px-3 py-1 border border-slate-300 rounded-lg text-slate-800 text-[13px] w-48 focus:outline-hidden focus:border-[#00A3E0]"
            />
            <button
              onClick={handleSaveWhatsAppNumber}
              className="px-3 py-1 bg-[#00A3E0] text-white rounded-lg font-bold hover:bg-[#008bc0] cursor-pointer"
            >
              Guardar
            </button>
            <button
              onClick={() => setIsEditingWhatsapp(false)}
              className="px-2 py-1 text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Cancelar
            </button>
          </div>
        )}
      </section>

      {/* ============================================================== */}
      {/* 3. BUSCADOR, CATEGORÍAS Y FILTROS                              */}
      {/* ============================================================== */}
      <section id="catalogo-productos" className="w-full flex flex-col gap-4">
        {/* Fila del Buscador y Ordenamiento */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Buscador de productos por nombre */}
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar útiles por nombre (ej. Cuadernos, Lapiceros, Archivadores, etc.)..."
              className="w-full pl-11 pr-10 py-3 rounded-2xl border border-slate-200 bg-white text-slate-800 text-[14px] placeholder:text-slate-400 focus:outline-hidden focus:border-[#00A3E0] focus:ring-2 focus:ring-[#00A3E0]/20 transition-all shadow-2xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                title="Limpiar búsqueda"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            )}
          </div>

          {/* Selector de ordenamiento */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[13px] font-medium text-slate-500 hidden sm:inline">Ordenar:</span>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value as SortOption)}
              className="px-3.5 py-3 rounded-2xl border border-slate-200 bg-white text-slate-700 text-[13.5px] font-medium focus:outline-hidden focus:border-[#00A3E0] cursor-pointer shadow-2xs"
            >
              <option value="default">Orden oficial (N.º 1 al 34)</option>
              <option value="price_asc">Menor precio primero</option>
              <option value="price_desc">Mayor precio primero</option>
              <option value="stock_desc">Mayor stock disponible</option>
              <option value="name_asc">Nombre alfabético (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Botones de Categorías según las 7 categorías oficiales */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none pt-1">
          {PRODUCT_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] || 0;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-2xl text-[13px] font-heading font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer shadow-2xs ${
                  isSelected
                    ? 'bg-[#0B3B60] text-white shadow-md'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[18px] ${
                    isSelected ? 'text-[#00A3E0]' : 'text-slate-500'
                  }`}
                >
                  {cat.icon}
                </span>
                <span>{cat.label}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10.5px] font-black ${
                    isSelected ? 'bg-[#00A3E0] text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Indicador de resultados */}
        <div className="flex items-center justify-between text-[13px] text-slate-500 px-1">
          <span>
            Mostrando <strong>{filteredProducts.length}</strong> de <strong>34</strong> productos
            {selectedCategory !== 'todos' && (
              <span> en «{PRODUCT_CATEGORIES.find((c) => c.id === selectedCategory)?.label}»</span>
            )}
            {searchQuery && <span> para "{searchQuery}"</span>}
          </span>

          {(selectedCategory !== 'todos' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory('todos');
                setSearchQuery('');
              }}
              className="text-[#007EAF] hover:underline font-semibold cursor-pointer"
            >
              Restablecer filtros
            </button>
          )}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. CUADRÍCULA DE PRODUCTOS (ORDEN ESTRICTO DE CADA TARJETA)      */}
      {/* ============================================================== */}
      <section className="w-full">
        {filteredProducts.length === 0 ? (
          <div className="w-full py-16 bg-white rounded-3xl border border-slate-200 text-center flex flex-col items-center justify-center gap-3 p-6">
            <div className="w-16 h-16 rounded-full bg-sky-50 flex items-center justify-center text-[#00A3E0]">
              <span className="material-symbols-outlined text-[32px]">search_off</span>
            </div>
            <h3 className="text-lg font-heading font-bold text-[#0B3B60]">
              No se encontraron productos
            </h3>
            <p className="text-slate-500 text-[13.5px] max-w-md">
              No hay artículos que coincidan con los criterios de búsqueda. Intenta con otra palabra clave o selecciona otra categoría.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('todos');
                setSearchQuery('');
              }}
              className="mt-2 px-5 py-2 rounded-xl bg-[#0B3B60] text-white font-heading font-bold text-[13px] cursor-pointer"
            >
              Ver todos los productos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filteredProducts.map((product) => {
              const currentStock = getProductStock(product.id, product.initialStock);
              const cardQty = getCardQuantity(product.id);
              const isOutOfStock = currentStock <= 0;

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-[#00A3E0]/70 transition-all duration-300 flex flex-col overflow-hidden group"
                >
                  {/* -------------------------------------------------------- */}
                  {/* 1. IMAGEN DEL PRODUCTO EN LA PARTE SUPERIOR (ESPACIO PPAL) */}
                  {/* -------------------------------------------------------- */}
                  <div className="relative w-full h-52 sm:h-56 bg-white overflow-hidden flex items-center justify-center p-3 border-b border-slate-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain rounded-xl group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />

                    {/* Etiqueta de Categoría */}
                    <div className="absolute top-3.5 left-3.5">
                      <span className="text-[11px] font-heading font-semibold text-[#0B3B60] bg-white/95 backdrop-blur-xs px-2.5 py-0.5 rounded-full shadow-2xs border border-sky-100">
                        {product.categoryLabel}
                      </span>
                    </div>

                    {/* Número oficial de producto (1 al 34) */}
                    <div className="absolute top-3.5 right-3.5">
                      <span className="text-[10px] font-heading font-extrabold text-slate-600 bg-white/90 px-2 py-0.5 rounded-full shadow-2xs border border-slate-200">
                        N.º {product.itemNumber}
                      </span>
                    </div>

                    {isOutOfStock && (
                      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-2xs flex items-center justify-center">
                        <span className="px-3.5 py-1.5 rounded-full bg-rose-600 text-white font-heading font-black text-[12px] uppercase tracking-wider shadow-lg">
                          Agotado
                        </span>
                      </div>
                    )}
                  </div>

                  {/* -------------------------------------------------------- */}
                  {/* CUERPO DE LA TARJETA (ORDEN ESTRICTO SOLICITADO)         */}
                  {/* -------------------------------------------------------- */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      {/* 2. NOMBRE DEL PRODUCTO DEBAJO DE LA IMAGEN */}
                      <h3 className="font-heading font-bold text-[#0B3B60] text-[16px] sm:text-[17px] leading-snug min-h-[2.8rem]">
                        {product.name}
                      </h3>

                      <p className="text-[12px] text-slate-500 font-sans mt-1 line-clamp-2 leading-relaxed">
                        {product.shortDescription}
                      </p>

                      {/* 3. PRECIO DE VENTA UNITARIO EN SOLES (S/) DESTACADO */}
                      <div className="mt-3.5 p-3 rounded-2xl bg-sky-50/70 border border-sky-100/80 flex items-center justify-between">
                        <div>
                          <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 block">
                            Precio de venta unitario
                          </span>
                          <div className="flex items-baseline gap-1 mt-0.5">
                            <span className="text-[14px] font-heading font-extrabold text-[#007EAF]">
                              S/
                            </span>
                            <span className="text-[22px] sm:text-[24px] font-heading font-black text-[#0B3B60] tracking-tight">
                              {product.price.toFixed(2)}
                            </span>
                            <span className="text-[11px] text-slate-500 font-medium ml-1">
                              / {product.unit}
                            </span>
                          </div>
                        </div>

                        <span className="material-symbols-outlined text-[24px] text-[#00A3E0]/70">
                          payments
                        </span>
                      </div>

                      {/* 4. CANTIDAD DISPONIBLE EN INVENTARIO */}
                      <div className="mt-3 flex items-center justify-between text-[12.5px] px-1">
                        <span className="text-slate-500 font-medium flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-[16px] text-slate-400">
                            inventory_2
                          </span>
                          <span>Cantidad en inventario:</span>
                        </span>
                        <span
                          className={`font-heading font-extrabold ${
                            isOutOfStock
                              ? 'text-rose-600'
                              : currentStock <= 50
                              ? 'text-amber-600'
                              : 'text-emerald-700'
                          }`}
                        >
                          {currentStock.toLocaleString('es-PE')} {currentStock === 1 ? 'unidad' : 'unidades'}
                        </span>
                      </div>
                    </div>

                    {/* ---------------------------------------------------- */}
                    {/* 5. SELECTOR DE CANTIDAD Y BOTÓN «AGREGAR AL CARRITO» */}
                    {/* ---------------------------------------------------- */}
                    <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        {/* Selector de cantidad unitaria para la tarjeta */}
                        <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 px-1 py-0.5 shrink-0">
                          <button
                            onClick={() =>
                              handleUpdateCardQuantity(product.id, -1, currentStock)
                            }
                            disabled={cardQty <= 1 || isOutOfStock}
                            className="w-7 h-7 flex items-center justify-center text-slate-600 hover:text-[#0B3B60] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
                            aria-label="Disminuir cantidad"
                          >
                            <span className="material-symbols-outlined text-[16px]">remove</span>
                          </button>
                          <span className="w-8 text-center text-[13px] font-heading font-bold text-[#0B3B60]">
                            {cardQty}
                          </span>
                          <button
                            onClick={() =>
                              handleUpdateCardQuantity(product.id, 1, currentStock)
                            }
                            disabled={cardQty >= currentStock || isOutOfStock}
                            className="w-7 h-7 flex items-center justify-center text-slate-600 hover:text-[#0B3B60] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
                            aria-label="Aumentar cantidad"
                          >
                            <span className="material-symbols-outlined text-[16px]">add</span>
                          </button>
                        </div>

                        {/* Botón oficial «Agregar al carrito» */}
                        <button
                          onClick={() => handleAddToCart(product)}
                          disabled={isOutOfStock}
                          className="flex-1 py-2.5 px-3 rounded-xl bg-[#00A3E0] hover:bg-[#008ec3] active:bg-[#007EAF] text-white font-heading font-bold text-[13.5px] shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            add_shopping_cart
                          </span>
                          <span>{isOutOfStock ? 'Agotado' : 'Agregar al carrito'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ============================================================== */}
      {/* 5. DRAWER / MODAL DEL CARRITO DE COMPRAS                       */}
      {/* ============================================================== */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Fondo oscuro */}
          <div
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
          />

          {/* Panel lateral */}
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-50 text-slate-800 animate-slideInRight">
            {/* Cabecera del carrito */}
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#0B3B60] text-white flex items-center justify-center shadow-xs">
                  <span className="material-symbols-outlined text-[22px]">shopping_cart</span>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-[#0B3B60] text-[17px]">
                    Carrito de compras
                  </h3>
                  <span className="text-[12px] text-slate-500 font-medium">
                    {totalItemsCount} {totalItemsCount === 1 ? 'artículo' : 'artículos'} seleccionados
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsCartOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-200/70 hover:bg-slate-300 text-slate-600 flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Cerrar carrito"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            {/* Lista de productos en el carrito */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-3">
              {cart.length === 0 ? (
                <div className="py-20 flex flex-col items-center justify-center text-center gap-3">
                  <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <span className="material-symbols-outlined text-[32px]">remove_shopping_cart</span>
                  </div>
                  <h4 className="font-heading font-bold text-[#0B3B60] text-[16px]">
                    Tu carrito está vacío
                  </h4>
                  <p className="text-slate-500 text-[13px] max-w-xs">
                    Explora los 34 útiles escolares y de oficina y agrégalos a tu pedido.
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="mt-2 px-5 py-2.5 rounded-xl bg-[#00A3E0] hover:bg-[#008ec3] text-white font-heading font-bold text-[13px] cursor-pointer"
                  >
                    Ver catálogo
                  </button>
                </div>
              ) : (
                cart.map((item) => {
                  const stockAvailable = getProductStock(item.product.id, item.product.initialStock);
                  const subtotal = item.product.price * item.quantity;

                  return (
                    <div
                      key={item.product.id}
                      className="p-3.5 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 transition-colors flex items-center gap-3 shadow-2xs"
                    >
                      {/* Miniatura del producto */}
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 rounded-xl object-contain bg-white p-1 shrink-0 border border-slate-100"
                        referrerPolicy="no-referrer"
                      />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="font-heading font-bold text-[#0B3B60] text-[13.5px] leading-snug line-clamp-2">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => handleRemoveFromCart(item.product.id)}
                            className="text-slate-400 hover:text-rose-600 transition-colors p-1 cursor-pointer shrink-0"
                            title="Eliminar del carrito"
                          >
                            <span className="material-symbols-outlined text-[17px]">delete</span>
                          </button>
                        </div>

                        {/* Precio unitario */}
                        <div className="text-[12px] text-slate-500 mt-0.5">
                          Unitario: <strong className="text-[#0B3B60]">S/ {item.product.price.toFixed(2)}</strong>
                        </div>

                        {/* Fila de Controles y Subtotal */}
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50 px-1 py-0.5">
                            <button
                              onClick={() => handleUpdateCartQuantity(item.product.id, -1)}
                              className="w-6 h-6 flex items-center justify-center text-slate-600 hover:text-[#0B3B60] cursor-pointer"
                              aria-label="Disminuir"
                            >
                              <span className="material-symbols-outlined text-[15px]">remove</span>
                            </button>
                            <span className="w-7 text-center text-[12px] font-heading font-bold text-[#0B3B60]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => handleUpdateCartQuantity(item.product.id, 1)}
                              disabled={item.quantity >= stockAvailable}
                              className="w-6 h-6 flex items-center justify-center text-slate-600 hover:text-[#0B3B60] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                              aria-label="Aumentar"
                            >
                              <span className="material-symbols-outlined text-[15px]">add</span>
                            </button>
                          </div>

                          <div className="text-right">
                            <span className="text-[10px] text-slate-400 block uppercase font-bold">
                              Subtotal:
                            </span>
                            <span className="font-heading font-extrabold text-[#0B3B60] text-[14px]">
                              S/ {subtotal.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Pie del Carrito con Resumen y Botón Realizar Pedido */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-slate-200 bg-slate-50 flex flex-col gap-3">
                <div className="flex flex-col gap-1.5 text-[13.5px]">
                  <div className="flex justify-between text-slate-600">
                    <span>Artículos seleccionados:</span>
                    <strong className="text-[#0B3B60]">{totalItemsCount}</strong>
                  </div>
                  <div className="flex justify-between text-[17px] font-heading font-extrabold text-[#0B3B60] pt-2 border-t border-slate-200">
                    <span>Total de la compra:</span>
                    <span className="text-[#007EAF]">S/ {totalAmount.toFixed(2)}</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-sky-50/80 border border-sky-100 text-[11.5px] text-[#007EAF] flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] shrink-0">info</span>
                  <span>
                    El inventario se reserva y descuenta únicamente cuando confirmes el pedido.
                  </span>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <button
                    onClick={handleOpenCheckout}
                    className="w-full py-3 px-4 rounded-xl bg-[#00A3E0] hover:bg-[#008ec3] active:bg-[#007EAF] text-white font-heading font-bold text-[14px] shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Realizar pedido</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="text-[12.5px] text-slate-600 hover:text-[#0B3B60] font-medium cursor-pointer"
                    >
                      Seguir comprando
                    </button>
                    <button
                      onClick={handleClearCart}
                      className="text-[12.5px] text-rose-600 hover:text-rose-700 font-medium cursor-pointer flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-[14px]">delete</span>
                      <span>Vaciar carrito</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 6. MODAL PARA REALIZAR PEDIDO Y ENVIAR POR WHATSAPP BUSINESS     */}
      {/* ============================================================== */}
      {isCheckoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Fondo oscuro */}
          <div
            onClick={() => {
              if (!orderReceipt) setIsCheckoutModalOpen(false);
            }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
          />

          {/* Contenedor Modal */}
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-50 flex flex-col max-h-[90vh]">
            {/* Encabezado */}
            <div className="p-5 sm:p-6 bg-linear-to-r from-[#0B3B60] to-[#007EAF] text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[22px]">assignment</span>
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-[18px] sm:text-[20px]">
                    {orderReceipt ? '¡Pedido confirmado con éxito!' : 'Realizar pedido | Market ALDIA'}
                  </h3>
                  <span className="text-[12px] text-sky-100">
                    {orderReceipt
                      ? `Código: ${orderReceipt.orderId} • Inventario actualizado`
                      : 'Completa tus datos para enviar el pedido vía WhatsApp Business'}
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsCheckoutModalOpen(false);
                  setOrderReceipt(null);
                }}
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            {/* Contenido del Modal: Si ya se confirmó el pedido, mostramos el comprobante */}
            {orderReceipt ? (
              <div className="p-6 overflow-y-auto flex flex-col gap-5">
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3">
                  <span className="material-symbols-outlined text-[24px] text-emerald-600 mt-0.5">
                    check_circle
                  </span>
                  <div>
                    <h4 className="font-heading font-bold text-[15px]">
                      ¡Venta registrada e inventario actualizado!
                    </h4>
                    <p className="text-[12.5px] text-emerald-800 mt-0.5 leading-snug">
                      Se han descontado las existencias correspondientes del inventario oficial de la tienda. Puedes enviar o reenviar el pedido a WhatsApp Business con el botón de abajo.
                    </p>
                  </div>
                </div>

                {/* Resumen del Comprobante */}
                <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50 flex flex-col gap-3 text-[13px]">
                  <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-200">
                    <div>
                      <span className="text-slate-500 text-[11px] uppercase font-bold block">
                        Cliente:
                      </span>
                      <strong className="text-[#0B3B60]">{orderReceipt.customerName}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[11px] uppercase font-bold block">
                        Teléfono / WhatsApp:
                      </span>
                      <strong className="text-[#0B3B60]">{orderReceipt.customerPhone}</strong>
                    </div>
                  </div>

                  <div>
                    <span className="text-slate-500 text-[11px] uppercase font-bold block mb-1.5">
                      Artículos solicitados:
                    </span>
                    <div className="flex flex-col gap-1.5 max-h-48 overflow-y-auto pr-1">
                      {orderReceipt.items.map((it, i) => (
                        <div
                          key={it.product.id}
                          className="flex items-center justify-between text-[12.5px] bg-white p-2 rounded-xl border border-slate-200"
                        >
                          <span>
                            {i + 1}. {it.product.name} (x{it.quantity} {it.product.unit})
                          </span>
                          <span className="font-bold text-[#0B3B60]">
                            S/ {(it.product.price * it.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-200 flex justify-between items-center text-[16px] font-heading font-extrabold text-[#0B3B60]">
                    <span>Total del pedido:</span>
                    <span className="text-[#007EAF] text-[18px]">
                      S/ {orderReceipt.total.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Acciones del Comprobante */}
                <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                      orderReceipt.messageText
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-bold text-[14px] flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
                  >
                    <span className="material-symbols-outlined text-[20px]">chat</span>
                    <span>Abrir en WhatsApp Business</span>
                  </a>

                  <button
                    onClick={() => handleCopySummary(orderReceipt.messageText)}
                    className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-heading font-semibold text-[13.5px] flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {copiedSummary ? 'check' : 'content_copy'}
                    </span>
                    <span>{copiedSummary ? '¡Copiado!' : 'Copiar mensaje'}</span>
                  </button>
                </div>

                <button
                  onClick={() => {
                    setIsCheckoutModalOpen(false);
                    setOrderReceipt(null);
                  }}
                  className="w-full py-2.5 text-center text-slate-500 hover:text-slate-800 text-[13px] font-medium cursor-pointer"
                >
                  Cerrar y volver a la tienda
                </button>
              </div>
            ) : (
              /* Formulario de Pedido Previo */
              <div className="p-5 sm:p-6 overflow-y-auto flex flex-col gap-5">
                {formError && (
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-[13px] flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-rose-600">error</span>
                    <span>{formError}</span>
                  </div>
                )}

                {/* Datos del Cliente */}
                <div className="flex flex-col gap-3">
                  <h4 className="font-heading font-bold text-[#0B3B60] text-[15px] flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px] text-[#00A3E0]">person</span>
                    <span>1. Datos del cliente</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600 mb-1 block">
                        Nombre completo *
                      </label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ej. Juan Pérez Quispe"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 text-[13.5px] focus:outline-hidden focus:border-[#00A3E0]"
                      />
                    </div>

                    <div>
                      <label className="text-[12px] font-semibold text-slate-600 mb-1 block">
                        Teléfono / Celular WhatsApp *
                      </label>
                      <input
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="Ej. 987654321"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 text-[13.5px] focus:outline-hidden focus:border-[#00A3E0]"
                      />
                    </div>
                  </div>
                </div>

                {/* Tabla de Productos Seleccionados */}
                <div className="flex flex-col gap-2.5">
                  <h4 className="font-heading font-bold text-[#0B3B60] text-[15px] flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px] text-[#00A3E0]">
                      shopping_bag
                    </span>
                    <span>2. Resumen de productos y precios unitarios</span>
                  </h4>

                  <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white">
                    <div className="max-h-52 overflow-y-auto">
                      <table className="w-full text-left text-[12.5px]">
                        <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200 sticky top-0">
                          <tr>
                            <th className="p-2.5">Producto</th>
                            <th className="p-2.5 text-center">Cant.</th>
                            <th className="p-2.5 text-right">P. Unitario</th>
                            <th className="p-2.5 text-right">Subtotal</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {cart.map((item) => (
                            <tr key={item.product.id} className="hover:bg-slate-50/50">
                              <td className="p-2.5 font-medium text-[#0B3B60]">
                                {item.product.name}
                              </td>
                              <td className="p-2.5 text-center font-bold text-slate-700">
                                {item.quantity}
                              </td>
                              <td className="p-2.5 text-right text-slate-600">
                                S/ {item.product.price.toFixed(2)}
                              </td>
                              <td className="p-2.5 text-right font-bold text-[#0B3B60]">
                                S/ {(item.product.price * item.quantity).toFixed(2)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="p-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
                      <span className="text-[14px] font-heading font-bold text-slate-700">
                        Total del pedido:
                      </span>
                      <span className="text-[20px] font-heading font-black text-[#007EAF]">
                        S/ {totalAmount.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Aviso de Transparencia Comercial */}
                <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-amber-900 text-[12px] flex items-start gap-2.5 leading-relaxed">
                  <span className="material-symbols-outlined text-[18px] text-amber-600 shrink-0 mt-0.5">
                    verified
                  </span>
                  <div>
                    <strong>Proceso sin cobros electrónicos simulados:</strong> Al pulsar en «Confirmar y Enviar pedido por WhatsApp Business», tu pedido se transmitirá directamente para acordar la forma de pago (efectivo, transferencia o contra entrega) y las existencias quedarán formalmente actualizadas.
                  </div>
                </div>

                {/* Botones de Acción */}
                <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                  <button
                    onClick={handleConfirmOrder}
                    className="flex-1 py-3.5 px-5 rounded-2xl bg-[#00A3E0] hover:bg-[#008ec3] active:bg-[#007EAF] text-white font-heading font-extrabold text-[14.5px] shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]">send</span>
                    <span>Confirmar y Enviar por WhatsApp Business</span>
                  </button>

                  <button
                    onClick={() => setIsCheckoutModalOpen(false)}
                    className="py-3 px-4 rounded-2xl border border-slate-300 text-slate-600 hover:text-slate-800 font-heading font-semibold text-[13.5px] cursor-pointer"
                  >
                    Regresar al carrito
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
