export type LogoAssetKey =
  | 'agency_emblem'
  | 'logo_anterior'
  | 'signature_director'
  | 'p1_blanco'
  | 'p1_dorado'
  | 'p1_negro'
  | 'p2_azul'
  | 'p2_negro'
  | 'p3_negro'
  | 'p3_blanco'
  | 'p4_blanco'
  | 'p4_negro';

export interface LogoVariant {
  id: LogoAssetKey;
  label: string;
  shortLabel: string;
  stageBg: string;
  swatchColor: string;
  swatchBorder?: string;
  isDarkStage: boolean;
  originalFileName: string;
}

export interface AnatomyCallout {
  id: string;
  title: string;
  reason: string;
  side: 'left' | 'right';
  labelY: number; // Y coordinate in 740x450 diagram space
  elbowX: number; // X bend coordinate
  targetX: number; // X target on centered logo
  targetY: number; // Y target on centered logo
}

export interface ProposalData {
  id: 'p1' | 'p2' | 'p3' | 'p4';
  slideNumber: number;
  sectionCode: string;
  shortCode: string;
  title: string;
  subtitle: string;
  theme: 'light' | 'dark';
  isRecommended?: boolean;
  summary: string;
  approach: string;
  variants: LogoVariant[];
  darkAssetKey: LogoAssetKey;
  lightAssetKey: LogoAssetKey;
  anatomy: AnatomyCallout[];
  matrix: {
    visualFocus: string;
    scalability: string;
    personality: string;
    score: number;
  };
}

export const RECOMMENDED_PROPOSAL_ID: ProposalData['id'] = 'p4';

export const WHATSAPP_NUMBER = '529932081074';

export const TUESPACIO_LINKS = {
  website: 'https://agenciatuespacio.com',
  websiteLabel: 'agenciatuespacio.com',
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
  facebook: 'https://www.facebook.com/tuespaciogc',
  instagram: 'https://www.instagram.com/tuespaciomedios_/',
  tiktok: 'https://www.tiktok.com/@tuespaci0',
  email: 'tuespaciogc@gmail.com',
  phoneDisplay: '993 208 1074',
  address: '130 Cerrada Gil y Sáenz, Villahermosa, Tab. 86000',
} as const;

export function getWhatsAppProposalUrl(proposal: ProposalData): string {
  const message = `Hola, soy Esteban y elijo la ${proposal.shortCode}: ${proposal.title} (${proposal.subtitle}).`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const FOOTER_TEXT =
  '130 Cerrada Gil y Sáenz, Villahermosa, Tab. 86000  ·  agenciatuespacio.com  ·  993 208 1074  ·  tuespaciogc@gmail.com';

export const DEFAULT_LOGO_ASSETS: Record<LogoAssetKey, string> = {
  agency_emblem: '/assets/aistudio/LOGO_BLANCO_TUESPACIO_6938df4b.png',
  logo_anterior: '/assets/aistudio/logo_viejo_411be6dc.jpeg',
  signature_director:
    '/assets/aistudio/Captura_de_pantalla_2026-12-07_a_la_s__6.57.51_a.m._268851f1.png',
  p1_blanco: '/assets/aistudio/PROPUESTA_1_BLANCO_6e1c1187.png',
  p1_dorado: '/assets/aistudio/PROPUESTA_1_DORADO_79b7f34d.png',
  p1_negro: '/assets/aistudio/PROPUESTA_1_NEGRO_5addbcff.png',
  p2_azul: '/assets/aistudio/PROPUESTA_2_azul_95900579.png',
  p2_negro: '/assets/aistudio/PROPUESTA_2_negro_481ec268.png',
  p3_negro: '/assets/aistudio/PROPUESTA_3__negro_a262b7ad.png',
  p3_blanco: '/assets/aistudio/PROPUESTA_3_BLANCO_e9fe1061.png',
  p4_blanco: '/assets/aistudio/PROPUESTA_4_BLANCO_5a96323f.png',
  p4_negro: '/assets/aistudio/PROPUESTA_4_negro_d7e3ae24.png',
};

export interface SlideMeta {
  index: number;
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  theme: 'dark' | 'light';
}

export const TOTAL_SLIDES = 11;

export const SLIDES_META: SlideMeta[] = [
  { index: 0, id: 'portada', code: '00', title: 'Portada', shortTitle: 'Portada', theme: 'dark' },
  { index: 1, id: 'quienes-somos', code: '01', title: 'Quiénes Somos · Tuespacio', shortTitle: 'Tuespacio', theme: 'light' },
  { index: 2, id: 'diagnostico', code: '02', title: 'Punto de partida: Logotipo anterior', shortTitle: 'Diagnóstico', theme: 'dark' },
  { index: 3, id: 'propuesta-01', code: '03', title: 'Propuesta 01: Precisión Moderna', shortTitle: 'Propuesta 01', theme: 'light' },
  { index: 4, id: 'propuesta-02', code: '04', title: 'Propuesta 02: Lujo Editorial', shortTitle: 'Propuesta 02', theme: 'dark' },
  { index: 5, id: 'propuesta-03', code: '05', title: 'Propuesta 03: Esencia Artística', shortTitle: 'Propuesta 03', theme: 'light' },
  { index: 6, id: 'propuesta-04', code: '06', title: 'Propuesta 04: Firma de Autor', shortTitle: 'Propuesta 04', theme: 'dark' },
  { index: 7, id: 'comparativa', code: '07', title: 'Comparativa de Propuestas', shortTitle: 'Comparativa', theme: 'light' },
  { index: 8, id: 'recomendacion', code: '08', title: 'Recomendación Tuespacio', shortTitle: 'Recomendación', theme: 'dark' },
  { index: 9, id: 'cotizacion', code: '09', title: 'Cotización e Inversión', shortTitle: 'Cotización', theme: 'light' },
  { index: 10, id: 'cierre', code: '10', title: 'Siguientes Pasos y Cierre', shortTitle: 'Cierre', theme: 'light' },
];

export const PRICING_ITEMS = [
  {
    code: '01',
    concept: 'Desarrollo de 4 propuestas de identidad',
    deliverables: 'Diagnóstico · 4 rutas gráficas · Variantes de color · Mockups',
    amount: '$1,000',
    numericAmount: 1000,
    currency: 'MXN',
  },
  {
    code: '02',
    concept: 'Elección y entrega final del logotipo',
    deliverables: 'SVG para web · Vectorizado editable · PNG transparente · JPG',
    amount: '$1,000',
    numericAmount: 1000,
    currency: 'MXN',
  },
];

export interface AgencyMetric {
  value: string;
  countTo: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
}

export const AGENCY_METRICS: AgencyMetric[] = [
  { value: '148 mil', countTo: 148, suffix: ' mil', label: 'Seguidores en TikTok' },
  { value: '6.1M', countTo: 6.1, suffix: 'M', decimals: 1, label: 'Me gusta en TikTok' },
  { value: '132 mil', countTo: 132, suffix: ' mil', label: 'Seguidores en Facebook' },
  { value: '+170', countTo: 170, prefix: '+', label: 'Episodios de podcast' },
  { value: '+70', countTo: 70, prefix: '+', label: 'Marcas atendidas' },
];

export const PREVIOUS_LOGO_STRENGTHS = [
  {
    title: 'Paleta aspiracional',
    detail: 'Negro y dorado proyectan elegancia y cuidado.',
  },
  {
    title: 'Monograma JE',
    detail: 'Iniciales memorables para una marca personal.',
  },
  {
    title: 'Claridad del giro',
    detail: 'Tijeras y subtítulo comunican el rubro al instante.',
  },
];

export const PREVIOUS_LOGO_OPPORTUNITIES = [
  {
    title: 'Saturación y contraste',
    detail: 'La triple sombra y las tijeras oscuras pierden lectura en tamaño pequeño.',
  },
  {
    title: 'Contacto integrado',
    detail: 'Teléfono, WhatsApp y Facebook lo vuelven tarjeta y no un logotipo versátil.',
  },
  {
    title: 'Jerarquía tipográfica',
    detail: '«Javier Esteban» queda secundario y el subtítulo es muy fino e inconsistente.',
  },
  {
    title: 'Enfoque parcial',
    detail: 'Solo muestra cabello y deja fuera el maquillaje.',
  },
];

export const PROPOSALS: ProposalData[] = [
  {
    id: 'p1',
    slideNumber: 4,
    sectionCode: '03',
    shortCode: 'Propuesta 01',
    title: 'Precisión Moderna',
    subtitle: 'Monograma JE + Tijeras',
    theme: 'light',
    summary: 'Monograma geométrico de línea continua con tijeras integradas en el eje diagonal.',
    approach: 'Directo · Técnico · Contemporáneo',
    darkAssetKey: 'p1_dorado',
    lightAssetKey: 'p1_negro',
    variants: [
      {
        id: 'p1_blanco',
        label: 'Blanco',
        shortLabel: 'Blanco',
        stageBg: '#141414',
        swatchColor: '#FFFFFF',
        swatchBorder: '#666666',
        isDarkStage: true,
        originalFileName: 'PROPUESTA 1 BLANCO.jpg',
      },
      {
        id: 'p1_dorado',
        label: 'Dorado',
        shortLabel: 'Dorado',
        stageBg: '#141414',
        swatchColor: '#C9A86A',
        swatchBorder: '#8F733E',
        isDarkStage: true,
        originalFileName: 'PROPUESTA 1 DORADO.jpg',
      },
      {
        id: 'p1_negro',
        label: 'Negro',
        shortLabel: 'Negro',
        stageBg: '#FFFFFF',
        swatchColor: '#141414',
        swatchBorder: '#CFCFCF',
        isDarkStage: false,
        originalFileName: 'PROPUESTA 1 NEGRO.jpg',
      },
    ],
    anatomy: [
      {
        id: 'p1-je',
        title: 'Iniciales J · E limpias',
        reason: 'Mantiene reconocimiento sin sombras.',
        side: 'left',
        labelY: 118,
        elbowX: 256,
        targetX: 334,
        targetY: 162,
      },
      {
        id: 'p1-scissors',
        title: 'Tijeras en diagonal',
        reason: 'Oficio integrado al eje central.',
        side: 'right',
        labelY: 118,
        elbowX: 486,
        targetX: 416,
        targetY: 162,
      },
      {
        id: 'p1-line',
        title: 'Trazo monolineal',
        reason: 'Nítido en bordado y avatar.',
        side: 'left',
        labelY: 300,
        elbowX: 252,
        targetX: 318,
        targetY: 256,
      },
      {
        id: 'p1-sub',
        title: 'Subtítulo con aire',
        reason: 'Lectura clara en miniatura.',
        side: 'right',
        labelY: 344,
        elbowX: 500,
        targetX: 454,
        targetY: 315,
      },
    ],
    matrix: {
      visualFocus: 'Monograma + tijeras',
      scalability: 'Alta en bordado y avatar',
      personality: 'Técnico y contemporáneo',
      score: 82,
    },
  },
  {
    id: 'p2',
    slideNumber: 5,
    sectionCode: '04',
    shortCode: 'Propuesta 02',
    title: 'Lujo Editorial',
    subtitle: 'Monograma JE Tipográfico',
    theme: 'dark',
    summary: 'Monograma entrelazado de alta costura que prescinde de íconos literales.',
    approach: 'Sofisticado · Atemporal · Premium',
    darkAssetKey: 'p2_azul',
    lightAssetKey: 'p2_negro',
    variants: [
      {
        id: 'p2_azul',
        label: 'Plata Azul',
        shortLabel: 'Plata Azul',
        stageBg: '#141414',
        swatchColor: '#DCE6EC',
        swatchBorder: '#7B8D98',
        isDarkStage: true,
        originalFileName: 'PROPUESTA 2 azul.jpg',
      },
      {
        id: 'p2_negro',
        label: 'Negro',
        shortLabel: 'Negro',
        stageBg: '#FFFFFF',
        swatchColor: '#1F1815',
        swatchBorder: '#CFCFCF',
        isDarkStage: false,
        originalFileName: 'PROPUESTA 2 negro.jpg',
      },
    ],
    anatomy: [
      {
        id: 'p2-interlock',
        title: 'Entrelazado J · E',
        reason: 'Corte limpio de casa de moda.',
        side: 'left',
        labelY: 118,
        elbowX: 256,
        targetX: 340,
        targetY: 174,
      },
      {
        id: 'p2-contrast',
        title: 'Sin íconos literales',
        reason: 'Escala a productos o academia.',
        side: 'right',
        labelY: 146,
        elbowX: 486,
        targetX: 426,
        targetY: 214,
      },
      {
        id: 'p2-name',
        title: 'Nombre protagónico',
        reason: '«Javier Esteban» al frente.',
        side: 'left',
        labelY: 312,
        elbowX: 236,
        targetX: 280,
        targetY: 312,
      },
      {
        id: 'p2-sub',
        title: 'Jerarquía limpia',
        reason: 'Balance nombre y especialidad.',
        side: 'right',
        labelY: 354,
        elbowX: 500,
        targetX: 444,
        targetY: 338,
      },
    ],
    matrix: {
      visualFocus: 'Monograma tipográfico',
      scalability: 'Muy alta en microescala',
      personality: 'Alta costura y sobrio',
      score: 91,
    },
  },
  {
    id: 'p3',
    slideNumber: 6,
    sectionCode: '05',
    shortCode: 'Propuesta 03',
    title: 'Esencia Artística',
    subtitle: 'Brocha, Cabello e Iniciales JE',
    theme: 'light',
    summary: 'Ilustración lineal que fusiona brocha de maquillaje, cabello en movimiento y «JE».',
    approach: 'Expresivo · Artístico · Descriptivo',
    darkAssetKey: 'p3_blanco',
    lightAssetKey: 'p3_negro',
    variants: [
      {
        id: 'p3_negro',
        label: 'Negro',
        shortLabel: 'Negro',
        stageBg: '#FFFFFF',
        swatchColor: '#141414',
        swatchBorder: '#CFCFCF',
        isDarkStage: false,
        originalFileName: 'PROPUESTA 3 negro.jpg',
      },
      {
        id: 'p3_blanco',
        label: 'Blanco',
        shortLabel: 'Blanco',
        stageBg: '#141414',
        swatchColor: '#FFFFFF',
        swatchBorder: '#666666',
        isDarkStage: true,
        originalFileName: 'PROPUESTA 3 BLANCO.jpg',
      },
    ],
    anatomy: [
      {
        id: 'p3-hair',
        title: 'Trazos de cabello',
        reason: 'Fluidez y volumen orgánico.',
        side: 'left',
        labelY: 118,
        elbowX: 244,
        targetX: 298,
        targetY: 184,
      },
      {
        id: 'p3-je',
        title: 'Iniciales JE',
        reason: 'Equilibran la ilustración.',
        side: 'right',
        labelY: 132,
        elbowX: 486,
        targetX: 426,
        targetY: 202,
      },
      {
        id: 'p3-brush',
        title: 'Brocha integrada',
        reason: 'Suma maquillaje al símbolo.',
        side: 'left',
        labelY: 300,
        elbowX: 266,
        targetX: 344,
        targetY: 222,
      },
      {
        id: 'p3-name',
        title: 'Nombre legible',
        reason: 'Lectura clara en redes.',
        side: 'right',
        labelY: 334,
        elbowX: 500,
        targetX: 458,
        targetY: 278,
      },
    ],
    matrix: {
      visualFocus: 'Cabello + brocha + JE',
      scalability: 'Media · Ideal en formatos medianos',
      personality: 'Creativo y fluido',
      score: 76,
    },
  },
  {
    id: 'p4',
    slideNumber: 7,
    sectionCode: '06',
    shortCode: 'Propuesta 04',
    title: 'Firma de Autor',
    subtitle: 'Caligrafía + Arco',
    theme: 'dark',
    isRecommended: true,
    summary: 'Firma manuscrita de «Javier Esteban» contenida en un arco arquitectónico de tocador.',
    approach: 'Personal · Boutique · Memorable',
    darkAssetKey: 'p4_blanco',
    lightAssetKey: 'p4_negro',
    variants: [
      {
        id: 'p4_blanco',
        label: 'Blanco',
        shortLabel: 'Blanco',
        stageBg: '#141414',
        swatchColor: '#FFFFFF',
        swatchBorder: '#666666',
        isDarkStage: true,
        originalFileName: 'PROPUESTA 4 BLANCO.jpg',
      },
      {
        id: 'p4_negro',
        label: 'Negro',
        shortLabel: 'Negro',
        stageBg: '#FFFFFF',
        swatchColor: '#141414',
        swatchBorder: '#CFCFCF',
        isDarkStage: false,
        originalFileName: 'PROPUESTA 4 negro.jpg',
      },
    ],
    anatomy: [
      {
        id: 'p4-arch',
        title: 'Arco minimalista',
        reason: 'Evoca espejo de estudio boutique.',
        side: 'right',
        labelY: 112,
        elbowX: 486,
        targetX: 400,
        targetY: 162,
      },
      {
        id: 'p4-script',
        title: 'Firma manuscrita',
        reason: 'Sello personal irrepetible.',
        side: 'left',
        labelY: 152,
        elbowX: 234,
        targetX: 280,
        targetY: 232,
      },
      {
        id: 'p4-base',
        title: 'Base abierta',
        reason: 'Ordena y equilibra el trazo.',
        side: 'left',
        labelY: 326,
        elbowX: 248,
        targetX: 304,
        targetY: 296,
      },
      {
        id: 'p4-sub',
        title: 'Subtítulo limpio',
        reason: 'Mayúsculas claras en cualquier escala.',
        side: 'right',
        labelY: 348,
        elbowX: 492,
        targetX: 432,
        targetY: 312,
      },
    ],
    matrix: {
      visualFocus: 'Firma de autor + arco',
      scalability: 'Alta · Espejo, tarjeta y foto',
      personality: 'Boutique y de firma propia',
      score: 96,
    },
  },
];

export const RECOMMENDATION_REASONS = [
  {
    num: '01',
    title: 'Marca personal única',
    detail: 'Convierte «Javier Esteban» en un sello propio imposible de imitar.',
  },
  {
    num: '02',
    title: 'Cabello, maquillaje y futuro',
    detail: 'El arco sugiere un estudio boutique sin limitarse a un solo ícono.',
  },
  {
    num: '03',
    title: 'Calidez con orden',
    detail: 'Brilla igual en espejo, papelería negra y fotografía editorial.',
  },
];

export const NEXT_STEPS = [
  {
    step: '01',
    title: 'Elección',
    detail: 'Confirmas tu propuesta favorita por WhatsApp.',
  },
  {
    step: '02',
    title: 'Ajuste final',
    detail: 'Afinamos trazos ópticos y pruebas de reducción.',
  },
  {
    step: '03',
    title: 'Entrega total',
    detail: 'Recibes SVG web, vector editable, PNG y JPG.',
  },
];
