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
  labelY: number; // Y coordinate in 740x470 diagram space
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
  whyItWorks: string;
  approach: string;
  variants: LogoVariant[];
  darkAssetKey: LogoAssetKey;
  lightAssetKey: LogoAssetKey;
  anatomy: AnatomyCallout[];
  matrix: {
    visualFocus: string;
    scalability: string;
    versatility: string;
    personality: string;
  };
}

export const RECOMMENDED_PROPOSAL_ID: ProposalData['id'] = 'p4';

export const WHATSAPP_NUMBER = '529932081074';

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

export const DIAGNOSTIC_EVOLUTION = [
  { label: 'Legibilidad en microescala', before: 32, target: 95 },
  { label: 'Versatilidad sin datos de contacto', before: 24, target: 98 },
  { label: 'Jerarquía del nombre propio', before: 38, target: 96 },
  { label: 'Balance cabello y maquillaje', before: 40, target: 92 },
];

export const PROPOSAL_VISUAL_PROFILE: Record<
  ProposalData['id'],
  { scalability: number; versatility: number; differentiation: number; personalBrand: number }
> = {
  p1: { scalability: 88, versatility: 76, differentiation: 78, personalBrand: 74 },
  p2: { scalability: 96, versatility: 95, differentiation: 86, personalBrand: 88 },
  p3: { scalability: 68, versatility: 72, differentiation: 84, personalBrand: 78 },
  p4: { scalability: 90, versatility: 94, differentiation: 96, personalBrand: 98 },
};

export const PRICING_ITEMS = [
  {
    code: '01',
    concept: 'Desarrollo creativo de 4 propuestas de identidad',
    description:
      'Diagnóstico del logotipo anterior, exploración conceptual de 4 rutas gráficas diferenciadas, variantes cromáticas y presentación ejecutiva con mockups.',
    deliverables: '4 rutas conceptuales · 9 variantes cromáticas · Mockups de aplicación',
    amount: '$1,000',
    currency: 'MXN',
  },
  {
    code: '02',
    concept: 'Elección y entrega final de logotipo seleccionado',
    description:
      'Refinamiento final de la propuesta elegida y exportación del paquete maestro listo para uso digital, web e impresión profesional.',
    deliverables: 'SVG para web · Vectorizado (editable) · PNG transparente · JPG alta resolución',
    amount: '$1,000',
    currency: 'MXN',
  },
];

export const AGENCY_METRICS = [
  { value: '148 mil', label: 'Seguidores en TikTok' },
  { value: '6.1M', label: 'Me gusta en TikTok' },
  { value: '132 mil', label: 'Seguidores en Facebook' },
  { value: '+170', label: 'Episodios de podcast' },
  { value: '+70', label: 'Marcas atendidas' },
];

export const PREVIOUS_LOGO_STRENGTHS = [
  {
    title: 'Paleta aspiracional',
    detail: 'El negro y dorado proyectan elegancia y un servicio cuidado.',
  },
  {
    title: 'Monograma JE',
    detail: 'Las iniciales son una base sólida y fácil de recordar para una marca personal.',
  },
  {
    title: 'Claridad del giro',
    detail: 'Las tijeras y el subtítulo comunican el rubro de inmediato.',
  },
];

export const PREVIOUS_LOGO_OPPORTUNITIES = [
  {
    title: 'Saturación y contraste',
    detail:
      'El efecto de triple sombra en «JE» y las tijeras oscuras al fondo restan legibilidad en tamaños pequeños, redes sociales o bordados.',
  },
  {
    title: 'Contacto integrado',
    detail:
      'Incluir teléfono (9371691016), WhatsApp y Facebook lo vuelve más una tarjeta que un logotipo versátil.',
  },
  {
    title: 'Jerarquía tipográfica',
    detail:
      'El nombre «Javier Esteban» queda secundario y el subtítulo «Hairstyle & make up» tiene trazos muy finos e inconsistencia en mayúsculas.',
  },
  {
    title: 'Enfoque parcial',
    detail: 'El ícono solo representa cabello, dejando fuera el maquillaje.',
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
    summary:
      'Monograma minimalista de línea continua que integra «J» y «E» divididas en diagonal por unas tijeras estilizadas.',
    whyItWorks:
      'Comunica el oficio de forma inmediata sin saturar. La versión dorada eleva la percepción hacia un segmento nocturno y premium.',
    approach: 'Directo, técnico y contemporáneo',
    darkAssetKey: 'p1_dorado',
    lightAssetKey: 'p1_negro',
    variants: [
      {
        id: 'p1_blanco',
        label: 'Blanco sobre negro',
        shortLabel: 'Blanco',
        stageBg: '#141414',
        swatchColor: '#FFFFFF',
        swatchBorder: '#666666',
        isDarkStage: true,
        originalFileName: 'PROPUESTA 1 BLANCO.jpg',
      },
      {
        id: 'p1_dorado',
        label: 'Dorado sobre negro',
        shortLabel: 'Dorado',
        stageBg: '#141414',
        swatchColor: '#C9A86A',
        swatchBorder: '#8F733E',
        isDarkStage: true,
        originalFileName: 'PROPUESTA 1 DORADO.jpg',
      },
      {
        id: 'p1_negro',
        label: 'Negro sobre blanco',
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
        reason: 'Conserva el reconocimiento original sin sombras pesadas.',
        side: 'left',
        labelY: 118,
        elbowX: 256,
        targetX: 334,
        targetY: 162,
      },
      {
        id: 'p1-scissors',
        title: 'Tijeras en diagonal',
        reason: 'Integra el oficio en el eje central sin competir al fondo.',
        side: 'right',
        labelY: 118,
        elbowX: 486,
        targetX: 416,
        targetY: 162,
      },
      {
        id: 'p1-line',
        title: 'Trazo monolineal',
        reason: 'Asegura nitidez en bordado, espejo y avatar reducido.',
        side: 'left',
        labelY: 300,
        elbowX: 252,
        targetX: 318,
        targetY: 256,
      },
      {
        id: 'p1-sub',
        title: 'Subtítulo con aire',
        reason: 'Sans-serif de tracking amplio que corrige la lectura.',
        side: 'right',
        labelY: 344,
        elbowX: 500,
        targetX: 454,
        targetY: 315,
      },
    ],
    matrix: {
      visualFocus: 'Monograma geométrico + tijeras integradas',
      scalability: 'Alta · Compacto en bordado y avatar',
      versatility: 'Media-Alta · Anclado al estilismo',
      personality: 'Técnico, limpio y contemporáneo',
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
    summary:
      'Monograma tipográfico de alto contraste donde la «J» y la «E» se entrelazan con cortes limpios, acompañado del nombre completo.',
    whyItWorks:
      'Evoca casas de moda y alta costura sin depender de íconos literales, permitiendo escalar a productos o academia.',
    approach: 'Sofisticado, atemporal y de alto valor percibido',
    darkAssetKey: 'p2_azul',
    lightAssetKey: 'p2_negro',
    variants: [
      {
        id: 'p2_azul',
        label: 'Azul / plateado sobre negro',
        shortLabel: 'Plata Azul',
        stageBg: '#141414',
        swatchColor: '#DCE6EC',
        swatchBorder: '#7B8D98',
        isDarkStage: true,
        originalFileName: 'PROPUESTA 2 azul.jpg',
      },
      {
        id: 'p2_negro',
        label: 'Negro sobre blanco',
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
        reason: 'Une ambas iniciales con corte limpio de casa de moda.',
        side: 'left',
        labelY: 118,
        elbowX: 256,
        targetX: 340,
        targetY: 174,
      },
      {
        id: 'p2-contrast',
        title: 'Sin íconos literales',
        reason: 'Proyecta lujo atemporal y abre puerta a futuras líneas.',
        side: 'right',
        labelY: 146,
        elbowX: 486,
        targetX: 426,
        targetY: 214,
      },
      {
        id: 'p2-name',
        title: 'Nombre protagónico',
        reason: 'Rescata «Javier Esteban» como eje principal de la marca.',
        side: 'left',
        labelY: 312,
        elbowX: 236,
        targetX: 280,
        targetY: 312,
      },
      {
        id: 'p2-sub',
        title: 'Jerarquía en dos tiempos',
        reason: 'Diferencia nombre y especialidad con máxima elegancia.',
        side: 'right',
        labelY: 354,
        elbowX: 500,
        targetX: 444,
        targetY: 338,
      },
    ],
    matrix: {
      visualFocus: 'Monograma tipográfico sin íconos literales',
      scalability: 'Muy Alta · Impecable en microescala',
      versatility: 'Máxima · Escala a productos o academia',
      personality: 'Alta costura, sobrio y atemporal',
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
    summary:
      'Ilustración lineal orgánica que fusiona una brocha de maquillaje con mechones de cabello en movimiento junto a las iniciales «JE».',
    whyItWorks:
      'Es la única ruta que integra visualmente ambas especialidades en el isotipo, transmitiendo movimiento y cercanía artística.',
    approach: 'Expresivo, artístico y descriptivo',
    darkAssetKey: 'p3_blanco',
    lightAssetKey: 'p3_negro',
    variants: [
      {
        id: 'p3_negro',
        label: 'Negro sobre blanco',
        shortLabel: 'Negro',
        stageBg: '#FFFFFF',
        swatchColor: '#141414',
        swatchBorder: '#CFCFCF',
        isDarkStage: false,
        originalFileName: 'PROPUESTA 3 negro.jpg',
      },
      {
        id: 'p3_blanco',
        label: 'Blanco sobre negro',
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
        reason: 'Aportan fluidez, volumen y movimiento orgánico.',
        side: 'left',
        labelY: 118,
        elbowX: 244,
        targetX: 298,
        targetY: 184,
      },
      {
        id: 'p3-je',
        title: 'Iniciales JE de apoyo',
        reason: 'Equilibran el peso ilustrativo con firma directa.',
        side: 'right',
        labelY: 132,
        elbowX: 486,
        targetX: 426,
        targetY: 202,
      },
      {
        id: 'p3-brush',
        title: 'Brocha integrada',
        reason: 'Resuelve la omisión previa sumando maquillaje al símbolo.',
        side: 'left',
        labelY: 300,
        elbowX: 266,
        targetX: 344,
        targetY: 222,
      },
      {
        id: 'p3-name',
        title: 'Nombre en escala clara',
        reason: 'Consolida la lectura completa en redes y papelería.',
        side: 'right',
        labelY: 334,
        elbowX: 500,
        targetX: 458,
        targetY: 278,
      },
    ],
    matrix: {
      visualFocus: 'Ilustración dual (cabello + brocha + JE)',
      scalability: 'Media · Brilla en formatos medianos',
      versatility: 'Media · Comunica ambos servicios al instante',
      personality: 'Creativo, fluido y expresivo',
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
    summary:
      'Logotipo basado en firma manuscrita fluida de «Javier Esteban», enmarcada por un arco superior y una base rectangular minimalista.',
    whyItWorks:
      'Eleva el nombre propio a un sello personal irrepetible. El arco evoca un espejo de tocador y la intimidad de un atelier boutique.',
    approach: 'Personal, boutique y memorable',
    darkAssetKey: 'p4_blanco',
    lightAssetKey: 'p4_negro',
    variants: [
      {
        id: 'p4_blanco',
        label: 'Blanco sobre negro',
        shortLabel: 'Blanco',
        stageBg: '#141414',
        swatchColor: '#FFFFFF',
        swatchBorder: '#666666',
        isDarkStage: true,
        originalFileName: 'PROPUESTA 4 BLANCO.jpg',
      },
      {
        id: 'p4_negro',
        label: 'Negro sobre blanco',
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
        title: 'Arco superior minimalista',
        reason: 'Evoca el espejo de tocador y la arquitectura de un atelier.',
        side: 'right',
        labelY: 112,
        elbowX: 486,
        targetX: 400,
        targetY: 162,
      },
      {
        id: 'p4-script',
        title: 'Firma manuscrita fluida',
        reason: 'Convierte el nombre en un sello de autor cercano y único.',
        side: 'left',
        labelY: 152,
        elbowX: 234,
        targetX: 280,
        targetY: 232,
      },
      {
        id: 'p4-base',
        title: 'Base geométrica abierta',
        reason: 'Equilibra el trazo caligráfico y ordena la composición.',
        side: 'left',
        labelY: 326,
        elbowX: 248,
        targetX: 304,
        targetY: 296,
      },
      {
        id: 'p4-sub',
        title: 'Subtítulo uniforme',
        reason: 'Mayúsculas limpias en sans-serif que garantizan legibilidad.',
        side: 'right',
        labelY: 348,
        elbowX: 492,
        targetX: 432,
        targetY: 312,
      },
    ],
    matrix: {
      visualFocus: 'Firma de autor + arco arquitectónico',
      scalability: 'Alta · Sello limpio en espejo, foto y tarjeta',
      versatility: 'Muy Alta · Marca personal sin límites de giro',
      personality: 'Boutique, íntimo y de firma propia',
    },
  },
];

export const RECOMMENDATION_REASONS = [
  {
    num: '01',
    title: 'Marca personal irrepetible',
    detail:
      'En belleza de alto nivel, las clientas buscan al artista por su nombre. Convertir «Javier Esteban» en una firma de autor genera un vínculo directo imposible de copiar.',
  },
  {
    num: '02',
    title: 'Abarca cabello, maquillaje y futuro',
    detail:
      'Sin limitarse a tijeras ni brochas, el arco sugiere un espejo de estudio y permite expandir a cursos, productos o nuevo espacio sin cambiar de identidad.',
  },
  {
    num: '03',
    title: 'Equilibrio entre calidez y orden',
    detail:
      'La estructura geométrica contiene la fluidez manuscrita, logrando una presencia limpia en espejos, papelería negra y fotografía editorial.',
  },
];

export const NEXT_STEPS = [
  {
    step: '01',
    title: 'Selección de ruta',
    detail: 'Confirmación de la propuesta elegida y ajustes puntuales si se requieren.',
  },
  {
    step: '02',
    title: 'Refinamiento final',
    detail: 'Ajustes ópticos de trazo, paleta oficial y pruebas de reducción.',
  },
  {
    step: '03',
    title: 'Entrega de Brand Kit',
    detail: 'Archivos vectoriales maestros (AI, SVG, PDF, PNG) en versiones positiva y negativa.',
  },
];
