export type MarketCategoryId =
  | 'todos'
  | 'escritura'
  | 'cuadernos'
  | 'papel'
  | 'archivo'
  | 'accesorios'
  | 'mochilas'
  | 'impresoras';

export interface ProductItem {
  id: string;
  itemNumber: number;
  name: string;
  category: MarketCategoryId;
  categoryLabel: string;
  price: number;
  initialStock: number;
  image: string;
  unit: string;
  shortDescription: string;
}

export interface MarketCategoryDef {
  id: MarketCategoryId;
  label: string;
  icon: string;
  description: string;
}

export const PRODUCT_CATEGORIES: MarketCategoryDef[] = [
  {
    id: 'todos',
    label: 'Todos los productos',
    icon: 'storefront',
    description: 'Catálogo completo de útiles escolares y de oficina',
  },
  {
    id: 'escritura',
    label: 'Escritura y corrección',
    icon: 'edit',
    description: 'Lapiceros, lápices, borradores, tajadores, resaltadores y plumones',
  },
  {
    id: 'cuadernos',
    label: 'Cuadernos y organización',
    icon: 'menu_book',
    description: 'Cuadernos escolares, universitarios, blocks y organizadores',
  },
  {
    id: 'papel',
    label: 'Papel y materiales escolares',
    icon: 'description',
    description: 'Resmas de papel bond, cartulinas, papelotes, pegamentos y reglas',
  },
  {
    id: 'archivo',
    label: 'Archivo y organización de documentos',
    icon: 'folder',
    description: 'Fólderes, archivadores de palanca, micas y sobres manila',
  },
  {
    id: 'accesorios',
    label: 'Accesorios de escritorio',
    icon: 'desk',
    description: 'Engrapadoras, grapas, clips, cintas adhesivas y calculadoras',
  },
  {
    id: 'mochilas',
    label: 'Mochilas y accesorios escolares',
    icon: 'backpack',
    description: 'Mochilas escolares resistentes, cartucheras y loncheras térmicas',
  },
  {
    id: 'impresoras',
    label: 'Suministros para impresoras',
    icon: 'print',
    description: 'Botellas de tinta continua y cartuchos originales para impresora',
  },
];

export const INITIAL_34_PRODUCTS: ProductItem[] = [
  // 1. Cuadernos escolares y universitarios
  {
    id: 'prod-01',
    itemNumber: 1,
    name: 'Cuadernos escolares y universitarios',
    category: 'cuadernos',
    categoryLabel: 'Cuadernos y organización',
    price: 10.09,
    initialStock: 616,
    unit: 'Unidad',
    shortDescription: 'Cuaderno espiral tamaño A4 de 100 hojas con cuadrícula y carátula plastificada resistente.',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
  },
  // 2. Lapiceros
  {
    id: 'prod-02',
    itemNumber: 2,
    name: 'Lapiceros',
    category: 'escritura',
    categoryLabel: 'Escritura y corrección',
    price: 0.78,
    initialStock: 4151,
    unit: 'Unidad',
    shortDescription: 'Lapicero de tinta seca punta media 1.0mm con trazo continuo y secado rápido.',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=600&q=80',
  },
  // 3. Fólderes
  {
    id: 'prod-03',
    itemNumber: 3,
    name: 'Fólderes',
    category: 'archivo',
    categoryLabel: 'Archivo y organización de documentos',
    price: 3.10,
    initialStock: 1042,
    unit: 'Unidad',
    shortDescription: 'Fólder de cartulina manila gruesa tamaño A4 con pestaña reforzada para archivo.',
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80',
  },
  // 4. Lápices
  {
    id: 'prod-04',
    itemNumber: 4,
    name: 'Lápices',
    category: 'escritura',
    categoryLabel: 'Escritura y corrección',
    price: 0.93,
    initialStock: 1735,
    unit: 'Unidad',
    shortDescription: 'Lápiz de grafito graduación 2B de madera suave para afilado fácil y trazo nítido.',
    image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=600&q=80',
  },
  // 5. Borradores
  {
    id: 'prod-05',
    itemNumber: 5,
    name: 'Borradores',
    category: 'escritura',
    categoryLabel: 'Escritura y corrección',
    price: 0.78,
    initialStock: 834,
    unit: 'Unidad',
    shortDescription: 'Borrador blanco de miga suave libre de látex, no mancha ni desgarra el papel.',
    image: 'https://images.unsplash.com/photo-1589384267710-7a170981ca78?auto=format&fit=crop&w=600&q=80',
  },
  // 6. Tajadores
  {
    id: 'prod-06',
    itemNumber: 6,
    name: 'Tajadores',
    category: 'escritura',
    categoryLabel: 'Escritura y corrección',
    price: 0.93,
    initialStock: 695,
    unit: 'Unidad',
    shortDescription: 'Tajador ergonómico con depósito recolector de viruta y cuchilla de acero templado.',
    image: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=600&q=80',
  },
  // 7. Resaltadores
  {
    id: 'prod-07',
    itemNumber: 7,
    name: 'Resaltadores',
    category: 'escritura',
    categoryLabel: 'Escritura y corrección',
    price: 2.33,
    initialStock: 348,
    unit: 'Unidad',
    shortDescription: 'Resaltador con punta biselada para trazo fino y grueso en colores fluorescentes.',
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=600&q=80',
  },
  // 8. Blocks de notas
  {
    id: 'prod-08',
    itemNumber: 8,
    name: 'Blocks de notas',
    category: 'cuadernos',
    categoryLabel: 'Cuadernos y organización',
    price: 5.43,
    initialStock: 209,
    unit: 'Unidad',
    shortDescription: 'Block de notas engomado superior de 80 hojas cuadriculadas para apuntes rápidos.',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80',
  },
  // 9. Resmas de papel bond A4
  {
    id: 'prod-09',
    itemNumber: 9,
    name: 'Resmas de papel bond A4',
    category: 'papel',
    categoryLabel: 'Papel y materiales escolares',
    price: 20.17,
    initialStock: 209,
    unit: 'Resma x 500',
    shortDescription: 'Resma de papel bond blanco de 75g tamaño A4 (500 hojas) para impresión y fotocopias.',
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80',
  },
  // 10. Resmas de papel bond oficio
  {
    id: 'prod-10',
    itemNumber: 10,
    name: 'Resmas de papel bond oficio',
    category: 'papel',
    categoryLabel: 'Papel y materiales escolares',
    price: 26.38,
    initialStock: 28,
    unit: 'Resma x 500',
    shortDescription: 'Resma de papel bond blanco de 75g tamaño Oficio (500 hojas) de alta blancura.',
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80',
  },
  // 11. Archivadores
  {
    id: 'prod-11',
    itemNumber: 11,
    name: 'Archivadores',
    category: 'archivo',
    categoryLabel: 'Archivo y organización de documentos',
    price: 7.76,
    initialStock: 209,
    unit: 'Unidad',
    shortDescription: 'Archivador de palanca tamaño A4 con lomo ancho, cantoneras metálicas y portaetiqueta.',
    image: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?auto=format&fit=crop&w=600&q=80',
  },
  // 12. Micas transparentes
  {
    id: 'prod-12',
    itemNumber: 12,
    name: 'Micas transparentes',
    category: 'archivo',
    categoryLabel: 'Archivo y organización de documentos',
    price: 0.55,
    initialStock: 1373,
    unit: 'Unidad',
    shortDescription: 'Funda plástica protectora transparente tamaño A4 con perforación universal estándar.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
  },
  // 13. Sobres manila
  {
    id: 'prod-13',
    itemNumber: 13,
    name: 'Sobres manila',
    category: 'archivo',
    categoryLabel: 'Archivo y organización de documentos',
    price: 0.78,
    initialStock: 695,
    unit: 'Unidad',
    shortDescription: 'Sobre manila kraft tamaño A4 con cierre engomado para correspondencia y expedientes.',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80',
  },
  // 14. Plumones
  {
    id: 'prod-14',
    itemNumber: 14,
    name: 'Plumones',
    category: 'escritura',
    categoryLabel: 'Escritura y corrección',
    price: 2.33,
    initialStock: 695,
    unit: 'Unidad',
    shortDescription: 'Plumón escolar de tinta lavable no tóxica con punta cónica para trazos finos y gruesos.',
    image: 'https://images.unsplash.com/photo-1569683795645-b62e50fbf103?auto=format&fit=crop&w=600&q=80',
  },
  // 15. Juegos de lápices de colores
  {
    id: 'prod-15',
    itemNumber: 15,
    name: 'Juegos de lápices de colores',
    category: 'escritura',
    categoryLabel: 'Escritura y corrección',
    price: 6.21,
    initialStock: 209,
    unit: 'Caja x 12',
    shortDescription: 'Caja con 12 lápices de colores vivos de mina resistente a roturas y suave difuminado.',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=600&q=80',
  },
  // 16. Juegos de crayones
  {
    id: 'prod-16',
    itemNumber: 16,
    name: 'Juegos de crayones',
    category: 'escritura',
    categoryLabel: 'Escritura y corrección',
    price: 7.76,
    initialStock: 139,
    unit: 'Caja x 12',
    shortDescription: 'Set de crayones de cera extragruesos de colores intensos, ideales para nivel inicial y primaria.',
    image: 'https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?auto=format&fit=crop&w=600&q=80',
  },
  // 17. Cartulinas
  {
    id: 'prod-17',
    itemNumber: 17,
    name: 'Cartulinas',
    category: 'papel',
    categoryLabel: 'Papel y materiales escolares',
    price: 0.93,
    initialStock: 695,
    unit: 'Pliego',
    shortDescription: 'Pliego de cartulina escolar de 180g en variedad de colores firmes para manualidades.',
    image: 'https://images.unsplash.com/photo-1520690214124-2405c5217036?auto=format&fit=crop&w=600&q=80',
  },
  // 18. Papelotes
  {
    id: 'prod-18',
    itemNumber: 18,
    name: 'Papelotes',
    category: 'papel',
    categoryLabel: 'Papel y materiales escolares',
    price: 1.55,
    initialStock: 417,
    unit: 'Pliego',
    shortDescription: 'Pliego grande de papelote blanco cuadriculado y rayado para exposiciones y dinámicas.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
  },
  // 19. Paquetes de papel crepé y lustre
  {
    id: 'prod-19',
    itemNumber: 19,
    name: 'Paquetes de papel crepé y lustre',
    category: 'papel',
    categoryLabel: 'Papel y materiales escolares',
    price: 3.88,
    initialStock: 209,
    unit: 'Paquete',
    shortDescription: 'Pack combinado con pliegos de papel crepé corrugado y papel lustre brillante para trabajos escolares.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
  },
  // 20. Pegamentos escolares
  {
    id: 'prod-20',
    itemNumber: 20,
    name: 'Pegamentos escolares',
    category: 'papel',
    categoryLabel: 'Papel y materiales escolares',
    price: 3.10,
    initialStock: 348,
    unit: 'Unidad',
    shortDescription: 'Pegamento en barra lavable de 40g no tóxico con adhesión rápida y sin grumos.',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=600&q=80',
  },
  // 21. Tijeras escolares
  {
    id: 'prod-21',
    itemNumber: 21,
    name: 'Tijeras escolares',
    category: 'papel',
    categoryLabel: 'Papel y materiales escolares',
    price: 4.66,
    initialStock: 104,
    unit: 'Unidad',
    shortDescription: 'Tijera infantil con punta redondeada de seguridad, hojas de acero inoxidable y mango ergonómico.',
    image: 'https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=600&q=80',
  },
  // 22. Reglas
  {
    id: 'prod-22',
    itemNumber: 22,
    name: 'Reglas',
    category: 'papel',
    categoryLabel: 'Papel y materiales escolares',
    price: 1.24,
    initialStock: 348,
    unit: 'Unidad',
    shortDescription: 'Regla graduada transparente de 30 cm con marcas milimétricas claras y biseladas.',
    image: 'https://images.unsplash.com/photo-1589384267710-7a170981ca78?auto=format&fit=crop&w=600&q=80',
  },
  // 23. Cintas adhesivas
  {
    id: 'prod-23',
    itemNumber: 23,
    name: 'Cintas adhesivas',
    category: 'accesorios',
    categoryLabel: 'Accesorios de escritorio',
    price: 2.33,
    initialStock: 209,
    unit: 'Rollo',
    shortDescription: 'Cinta adhesiva transparente de alta fijación 18mm x 33m para embalaje y forrado de libros.',
    image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=600&q=80',
  },
  // 24. Engrapadoras
  {
    id: 'prod-24',
    itemNumber: 24,
    name: 'Engrapadoras',
    category: 'accesorios',
    categoryLabel: 'Accesorios de escritorio',
    price: 12.41,
    initialStock: 49,
    unit: 'Unidad',
    shortDescription: 'Engrapadora metálica de escritorio para grapas 26/6 con capacidad de hasta 25 hojas bond.',
    image: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=600&q=80',
  },
  // 25. Cajas de grapas
  {
    id: 'prod-25',
    itemNumber: 25,
    name: 'Cajas de grapas',
    category: 'accesorios',
    categoryLabel: 'Accesorios de escritorio',
    price: 2.33,
    initialStock: 139,
    unit: 'Caja x 5000',
    shortDescription: 'Caja con 5000 grapas estándar 26/6 galvanizadas de máxima penetración y resistencia.',
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80',
  },
  // 26. Paquetes de clips
  {
    id: 'prod-26',
    itemNumber: 26,
    name: 'Paquetes de clips',
    category: 'accesorios',
    categoryLabel: 'Accesorios de escritorio',
    price: 1.24,
    initialStock: 139,
    unit: 'Caja x 100',
    shortDescription: 'Caja de 100 clips metálicos niquelados de 33mm con acabado suave que no daña el papel.',
    image: 'https://images.unsplash.com/photo-1587560699334-cc4ff634909a?auto=format&fit=crop&w=600&q=80',
  },
  // 27. Mochilas escolares
  {
    id: 'prod-27',
    itemNumber: 27,
    name: 'Mochilas escolares',
    category: 'mochilas',
    categoryLabel: 'Mochilas y accesorios escolares',
    price: 54.31,
    initialStock: 35,
    unit: 'Unidad',
    shortDescription: 'Mochila escolar ergonómica con espaldar acolchado, compartimento para laptop y bolsillos laterales.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
  },
  // 28. Cartucheras
  {
    id: 'prod-28',
    itemNumber: 28,
    name: 'Cartucheras',
    category: 'mochilas',
    categoryLabel: 'Mochilas y accesorios escolares',
    price: 12.41,
    initialStock: 104,
    unit: 'Unidad',
    shortDescription: 'Cartuchera con triple compartimento y cierre reforzado para útiles de escritura.',
    image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=600&q=80',
  },
  // 29. Loncheras escolares
  {
    id: 'prod-29',
    itemNumber: 29,
    name: 'Loncheras escolares',
    category: 'mochilas',
    categoryLabel: 'Mochilas y accesorios escolares',
    price: 18.62,
    initialStock: 42,
    unit: 'Unidad',
    shortDescription: 'Lonchera con forro interior térmico impermeable, correa ajustable y fácil limpieza.',
    image: 'https://images.unsplash.com/photo-1584727638096-042c45049ebe?auto=format&fit=crop&w=600&q=80',
  },
  // 30. Calculadoras
  {
    id: 'prod-30',
    itemNumber: 30,
    name: 'Calculadoras',
    category: 'accesorios',
    categoryLabel: 'Accesorios de escritorio',
    price: 23.28,
    initialStock: 35,
    unit: 'Unidad',
    shortDescription: 'Calculadora electrónica de escritorio con pantalla LCD de 12 dígitos y doble alimentación solar y pila.',
    image: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=600&q=80',
  },
  // 31. Organizadores de escritorio
  {
    id: 'prod-31',
    itemNumber: 31,
    name: 'Organizadores de escritorio',
    category: 'cuadernos',
    categoryLabel: 'Cuadernos y organización',
    price: 18.62,
    initialStock: 28,
    unit: 'Unidad',
    shortDescription: 'Organizador multifunción de malla metálica con compartimentos para lapiceros, notas y clips.',
    image: 'https://images.unsplash.com/photo-1507207611509-ec012433ff52?auto=format&fit=crop&w=600&q=80',
  },
  // 32. Botellas de tinta para impresora
  {
    id: 'prod-32',
    itemNumber: 32,
    name: 'Botellas de tinta para impresora',
    category: 'impresoras',
    categoryLabel: 'Suministros para impresoras',
    price: 38.79,
    initialStock: 35,
    unit: 'Botella 70ml',
    shortDescription: 'Botella de tinta original de alto rendimiento para sistema continuo de recarga limpia anti-derrame.',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80',
  },
  // 33. Cartuchos para impresora
  {
    id: 'prod-33',
    itemNumber: 33,
    name: 'Cartuchos para impresora',
    category: 'impresoras',
    categoryLabel: 'Suministros para impresoras',
    price: 31.03,
    initialStock: 28,
    unit: 'Unidad',
    shortDescription: 'Cartucho de inyección de tinta negro y color con tecnología de secado rápido y texto nítido.',
    image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=600&q=80',
  },
  // 34. Hojas de stickers y foami
  {
    id: 'prod-34',
    itemNumber: 34,
    name: 'Hojas de stickers y foami',
    category: 'papel',
    categoryLabel: 'Papel y materiales escolares',
    price: 2.33,
    initialStock: 209,
    unit: 'Paquete',
    shortDescription: 'Paquete surtido de láminas de foami (goma eva) en colores vivos y planchas de stickers decorativos.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
  },
];

// =========================================================================
// INVENTORY PERSISTENCE & DATABASE-READY ARCHITECTURE
// =========================================================================
export const INVENTORY_STORAGE_KEY = 'aldia_market_inventory_v2';

/**
 * Retrieves the current inventory map (productId -> stock).
 * If no record exists in localStorage, returns initial stock values.
 */
export function getPersistedInventory(): Record<string, number> {
  try {
    const raw = localStorage.getItem(INVENTORY_STORAGE_KEY);
    if (raw) {
      const parsed: Record<string, number> = JSON.parse(raw);
      // Ensure all 34 products are represented
      const complete: Record<string, number> = {};
      INITIAL_34_PRODUCTS.forEach((p) => {
        complete[p.id] = typeof parsed[p.id] === 'number' ? parsed[p.id] : p.initialStock;
      });
      return complete;
    }
  } catch (e) {
    console.warn('Could not read inventory from storage', e);
  }

  // Fallback to initial defaults
  const defaults: Record<string, number> = {};
  INITIAL_34_PRODUCTS.forEach((p) => {
    defaults[p.id] = p.initialStock;
  });
  return defaults;
}

/**
 * Saves the current inventory map into localStorage.
 * (Extension point: Ready to connect to backend SQL or Firestore API)
 */
export function savePersistedInventory(inventory: Record<string, number>): void {
  try {
    localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(inventory));
  } catch (e) {
    console.warn('Could not save inventory to storage', e);
  }
}

/**
 * Deducts quantities from current inventory upon a confirmed sale/order.
 * Returns the updated inventory map.
 */
export function deductInventoryForOrder(
  items: { productId: string; quantity: number }[]
): Record<string, number> {
  const current = getPersistedInventory();
  items.forEach(({ productId, quantity }) => {
    if (current[productId] !== undefined) {
      current[productId] = Math.max(0, current[productId] - quantity);
    }
  });
  savePersistedInventory(current);
  return current;
}

/**
 * Resets inventory back to the 34 official initial quantities.
 */
export function resetInventoryToDefaults(): Record<string, number> {
  const defaults: Record<string, number> = {};
  INITIAL_34_PRODUCTS.forEach((p) => {
    defaults[p.id] = p.initialStock;
  });
  savePersistedInventory(defaults);
  return defaults;
}
