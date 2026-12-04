export const cultureGuide = 'https://www.cuba.travel/en/wheretogo/havana/whattodo/culture';

export const visiting: Record<string, {
  hours?: { zh: string; en: string; es: string };
  phone?: string;
  website?: string;
}> = {
  'jose-marti-memorial': { phone: '+5378592347', website: cultureGuide },
  'casa-natal-jose-marti': {
    hours: {
      zh: '周二至周六 09:15–17:45，周日 09:15–12:45。节假日出发前可致电馆方。',
      en: 'Tuesday–Saturday 09:15–17:45, Sunday 09:15–12:45. Call ahead for holidays.',
      es: 'Martes a sábado de 09:15 a 17:45 y domingo de 09:15 a 12:45. Llama antes en festivos.',
    },
    phone: '+5378613778',
    website: cultureGuide,
  },
  'palacio-capitanes-generales': {
    hours: {
      zh: '古巴旅游局列出的时段为每天 09:30–18:30。节假日可先致电馆方。',
      en: 'Cuba Travel lists daily hours of 09:30–18:30. Call ahead on holidays.',
      es: 'Cuba Travel indica horario diario de 09:30 a 18:30. Llama antes en festivos.',
    },
    phone: '+5378639862',
    website: cultureGuide,
  },
  'bellas-artes-arte-cubano': { phone: '+5378620140', website: cultureGuide },
  'basilica-san-francisco': { phone: '+5378629683', website: cultureGuide },
  'castillo-de-la-punta': { phone: '+5378603195', website: cultureGuide },
  'fabrica-de-arte': { website: 'https://www.fac.cu/' },
};
