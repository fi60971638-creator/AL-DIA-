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
    image: '/assets/products/prod-01.jpg',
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
    image: '/assets/products/prod-02.jpg',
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
    image: '/assets/products/prod-03.jpg',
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
    image: '/assets/products/prod-04.jpg',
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
    image: '/assets/products/prod-05.jpg',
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
    image: '/assets/products/prod-06.jpg',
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
    image: '/assets/products/prod-07.jpg',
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
    image: '/assets/products/prod-08.jpg',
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
    image: '/assets/products/prod-09.jpg',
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
    image: '/assets/products/prod-10.jpg',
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
    image: '/assets/products/prod-11.jpg',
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
    image: '/assets/products/prod-12.jpg',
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
    image: '/assets/products/prod-13.jpg',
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
    image: '/assets/products/prod-14.jpg',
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
    image: '/assets/products/prod-15.jpg',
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
    image: '/assets/products/prod-16.jpg',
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
    image: '/assets/products/prod-17.jpg',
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
    image: '/assets/products/prod-18.jpg',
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
    image: '/assets/products/prod-19.jpg',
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
    image: '/assets/products/prod-20.jpg',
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
    image: '/assets/products/prod-21.jpg',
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
    image: '/assets/products/prod-22.jpg',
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
    image: '/assets/products/prod-23.jpg',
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
    image: '/assets/products/prod-24.jpg',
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
    image: '/assets/products/prod-25.jpg',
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
    image: '/assets/products/prod-26.jpg',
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
    image: '/assets/products/prod-27.jpg',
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
    image: '/assets/products/prod-28.jpg',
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
    image: '/assets/products/prod-29.jpg',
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
    image: '/assets/products/prod-30.jpg',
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
    image: '/assets/products/prod-31.jpg',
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
    image: '/assets/products/prod-32.jpg',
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
    image: '/assets/products/prod-33.jpg',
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
    image: '/assets/products/prod-34.jpg',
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
