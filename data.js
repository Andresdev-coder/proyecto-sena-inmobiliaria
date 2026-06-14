const STORAGE_KEY = "novalotes-properties-v1";

function createId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `lot-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function clone(value) {
  if (typeof structuredClone === "function") {
    return structuredClone(value);
  }
  return JSON.parse(JSON.stringify(value));
}

const PLACEHOLDER_IMAGES = {
  lote: "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f2a52"/>
          <stop offset="100%" stop-color="#08111f"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#g)"/>
      <circle cx="1010" cy="140" r="90" fill="#93c5fd" opacity=".18"/>
      <rect x="90" y="500" width="1020" height="140" rx="40" fill="#dbeafe" opacity=".12"/>
      <path d="M120 610 C 240 420, 360 380, 520 500 S 840 690, 1080 430" fill="none" stroke="#93c5fd" stroke-width="16" stroke-linecap="round"/>
      <text x="90" y="160" fill="#ffffff" font-size="72" font-family="Arial, sans-serif" font-weight="700">Lote campestre</text>
      <text x="90" y="235" fill="#cbd5e1" font-size="32" font-family="Arial, sans-serif">Imagen demo para el catálogo</text>
    </svg>
  `),
  casa: "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#14325d"/>
          <stop offset="100%" stop-color="#0a1324"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#g)"/>
      <rect x="120" y="380" width="960" height="210" rx="32" fill="#dbeafe" opacity=".12"/>
      <path d="M210 390 L600 160 L990 390" fill="#93c5fd" opacity=".22"/>
      <rect x="420" y="450" width="140" height="140" rx="18" fill="#ffffff" opacity=".18"/>
      <rect x="640" y="450" width="170" height="110" rx="18" fill="#dbeafe" opacity=".14"/>
      <text x="90" y="120" fill="#fff" font-size="72" font-family="Arial, sans-serif" font-weight="700">Casa moderna</text>
    </svg>
  `),
  finca: "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#10335a"/>
          <stop offset="100%" stop-color="#08111f"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#g)"/>
      <path d="M0 580 C 160 450, 270 450, 420 530 S 720 690, 1200 470 L1200 800 L0 800 Z" fill="#93c5fd" opacity=".12"/>
      <path d="M180 520 C 320 370, 440 350, 600 470 S 900 640, 1080 380" fill="none" stroke="#dbeafe" stroke-width="18" stroke-linecap="round"/>
      <text x="90" y="140" fill="#fff" font-size="72" font-family="Arial, sans-serif" font-weight="700">Finca verde</text>
    </svg>
  `),
  local: "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#14325d"/>
          <stop offset="100%" stop-color="#08111f"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#g)"/>
      <rect x="130" y="240" width="940" height="350" rx="28" fill="#fff" opacity=".08"/>
      <rect x="180" y="300" width="260" height="190" rx="22" fill="#dbeafe" opacity=".18"/>
      <rect x="480" y="300" width="260" height="190" rx="22" fill="#93c5fd" opacity=".2"/>
      <rect x="780" y="300" width="240" height="190" rx="22" fill="#eff6ff" opacity=".14"/>
      <text x="90" y="150" fill="#fff" font-size="72" font-family="Arial, sans-serif" font-weight="700">Local comercial</text>
    </svg>
  `)
};

const DEFAULT_PROPERTIES = [
  {
    id: createId(),
    title: "Lote campestre San José",
    type: "lote",
    status: "sale",
    price: 320000000,
    area: 540,
    city: "Rionegro",
    address: "Vereda Llanogrande",
    image: PLACEHOLDER_IMAGES.lote,
    rooms: 0,
    baths: 0,
    description: "Lote plano con acceso pavimentado, servicios disponibles y excelente proyección de valorización.",
    featured: true,
    published: true
  },
  {
    id: createId(),
    title: "Casa familiar Mirador",
    type: "casa",
    status: "rent",
    price: 2800000,
    area: 160,
    city: "Medellín",
    address: "Sector El Poblado",
    image: PLACEHOLDER_IMAGES.casa,
    rooms: 3,
    baths: 2,
    description: "Casa amplia ideal para familias, cerca de rutas principales y centros comerciales.",
    featured: false,
    published: true
  },
  {
    id: createId(),
    title: "Finca Las Palmas",
    type: "finca",
    status: "sale",
    price: 680000000,
    area: 2200,
    city: "Marinilla",
    address: "Corregimiento El Peñol",
    image: PLACEHOLDER_IMAGES.finca,
    rooms: 5,
    baths: 4,
    description: "Hermosa finca con amplias zonas verdes, árboles frutales y vista panorámica.",
    featured: true,
    published: true
  },
  {
    id: createId(),
    title: "Local comercial Centro",
    type: "local",
    status: "rent",
    price: 4200000,
    area: 95,
    city: "Bogotá",
    address: "Centro Empresarial Andino",
    image: PLACEHOLDER_IMAGES.local,
    rooms: 0,
    baths: 1,
    description: "Local para negocio con alto flujo peatonal y excelente visibilidad de marca.",
    featured: false,
    published: true
  }
];

function formatCurrency(value) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(Number(value || 0));
}

function formatNumber(value) {
  return new Intl.NumberFormat("es-CO").format(Number(value || 0));
}

function getStatusLabel(status) {
  return status === "rent" ? "Alquiler" : "Venta";
}

function getTypeLabel(type) {
  const labels = {
    lote: "Lote",
    casa: "Casa",
    finca: "Finca",
    local: "Local"
  };
  return labels[type] || "Inmueble";
}

function getProperties() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROPERTIES));
    return clone(DEFAULT_PROPERTIES);
  }

  try {
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      return clone(DEFAULT_PROPERTIES);
    }
    return parsed;
  } catch {
    return clone(DEFAULT_PROPERTIES);
  }
}

function saveProperties(properties) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
