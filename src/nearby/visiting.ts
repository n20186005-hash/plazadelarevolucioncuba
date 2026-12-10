export const cultureGuide = 'https://www.cuba.travel/en/wheretogo/havana/whattodo/culture';

const theatres = 'https://www.cuba.travel/destinos/lahabana/sobrelahabana/escenariocultural/teatro';
const factory = 'https://fabricadeartecubano.com/';

const miramarMusicSource = 'https://www.umbrellatravel.com/cuba/attractions?attrId=10775&lang=es';

export const managementSources: Readonly<Record<string, string>> = {
  'casa-musica-miramar': miramarMusicSource,
  'colon-cemetery': 'https://hypermediamagazine.com/sociedad/estado-del-patrimonio-cementerial-habanero-la-necropolis-de-colon/',
  'fabrica-arte': factory,
  'castillo-morro': cultureGuide,
  'fortaleza-cabana': cultureGuide,
  'museo-ron': 'https://havana-club.com/es-es/nuestra-historia/',
};

export const visiting: Record<string, {
  hours?: { zh: string; en: string; es: string };
  price?: { zh: string; en: string; es: string };
  phone?: string;
  website?: string;
}> = {
  'jose-marti-memorial': {
    hours: {
      zh: '室内参观安排在周一至周六。想登塔可先致电问清当日观景台的开放及最后入场时间。',
      en: 'Plan an indoor visit Monday through Saturday. For the tower, call ahead for lookout access and last admission on the day.',
      es: 'Organiza la visita interior de lunes a sábado. Para subir a la torre, llama antes y pregunta por el mirador y la última entrada del día.',
    },
    price: {
      zh: '从公共广场看纪念塔与坐像无需购票。室内展厅和登塔在塔基入口办理，先问是分开售票还是有联票。',
      en: 'The tower and seated statue can be viewed free from the public square. At the tower base, ask whether the galleries and lookout require separate or combined admission.',
      es: 'Desde la plaza pública se ven gratis la torre y la estatua. En la base de la torre, pregunta si la entrada a las salas y al mirador se vende por separado o en conjunto.',
    },
    phone: '+5378592347',
    website: cultureGuide,
  },
  'colon-cemetery': {
    hours: {
      zh: '日间参观，建议早上从 Zapata 主门入园。最新游览指南列出的通常时段为每天 08:00–17:00。',
      en: 'Visit in daylight, preferably in the morning via the Zapata gate. The local visitor guide lists usual hours of 08:00–17:00 daily.',
      es: 'Visítalo de día, preferiblemente por la mañana desde la entrada de Zapata. La guía local indica un horario habitual de 08:00 a 17:00 todos los días.',
    },
    price: {
      zh: '游客在主门办理入园。导览另计，想找指定墓室或选导览语言，可在购票前询问门口工作人员。',
      en: 'Arrange visitor admission at the main gate. Guides are priced separately. Ask at the entrance before paying if you want a specific mausoleum or language.',
      es: 'Gestiona la entrada turística en la puerta principal. La visita guiada se cobra aparte. Antes de pagar, pregunta si buscas un panteón concreto o un idioma determinado.',
    },
    website: 'https://www.thehavanaguide.com/es/areas/nuevo-vedado',
  },
  'castillo-real-fuerza': {
    hours: {
      zh: '古巴旅游局列出的航海博物馆时段为每天 09:00–17:30。计划进馆时可致电询问最后入场。',
      en: 'Cuba Travel lists the navigation museum from 09:00 to 17:30 daily. Call for last admission if visiting inside.',
      es: 'Cuba Travel indica horario del Museo de la Navegación de 09:00 a 17:30 todos los días. Llama para consultar el último acceso.',
    },
    price: {
      zh: '从街面看壕沟和城堡外墙无需买票。进航海博物馆，到 O’Reilly 2 的入口按当日票价办理。',
      en: 'Viewing the moat and outer walls from the street is free. For the navigation museum, check the admission board at O’Reilly 2.',
      es: 'Ver el foso y los muros exteriores desde la calle es gratis. Para el Museo de la Navegación, consulta el precio en la entrada de O’Reilly 2.',
    },
    phone: '+5378616130',
    website: cultureGuide,
  },
  'la-guarida': { phone: '+5378669047', website: 'https://laguaridaodoo.com/en/contactus' },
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
  'bellas-artes-arte-cubano': {
    hours: {
      zh: '古巴艺术馆按本馆当周时段开放。建议在出发前致电 Trocadero 馆舍，询问参观时段和当天开放展厅。',
      en: 'Hours follow the Cuban Art building’s weekly programme. Call the Trocadero building before visiting to ask about admission times and which galleries are open.',
      es: 'El horario sigue la programación semanal del Edificio de Arte Cubano. Llama a la sede de Trocadero para preguntar por las horas de entrada y las salas abiertas.',
    },
    phone: '+5378620140',
    website: cultureGuide,
  },
  'quinta-de-los-molinos': {
    hours: {
      zh: '日间先到 Carlos III 一侧的入口。花园步行、导览和活动各有安排，持活动票按票面时段入场。',
      en: 'For a daytime visit, start at the Carlos III entrance. Garden walks, tours and special events have their own schedules. Use the time on your event ticket.',
      es: 'Para una visita diurna, empieza por la entrada de Carlos III. Paseos, visitas guiadas y actividades tienen su propia programación. Para un evento, sigue la hora de tu entrada.',
    },
    website: 'https://www.quepasahavana.com/v/quinta-de-los-molinos',
  },
  'havana-cathedral': {
    hours: {
      zh: '广场外观适合白天游览。进堂请看 Empedrado 正门的时段，礼拜时预留安静通道。',
      en: 'See the cathedral exterior in daylight. For the interior, check the hours at the Empedrado door and keep the aisle clear during services.',
      es: 'Recorre el exterior de día. Para entrar, consulta el horario en la puerta de Empedrado y deja libre el paso durante el culto.',
    },
  },
  'basilica-san-francisco': {
    hours: {
      zh: '白天可从广场看外观。进馆参观与音乐会各有时间安排，演出按节目单上的入口及开场时间抵达。',
      en: 'View the exterior from the square by day. Indoor visits and concerts have separate schedules. For a concert, use the entrance and start time on the programme.',
      es: 'Mira el exterior desde la plaza de día. Las visitas interiores y los conciertos tienen horarios distintos. Para una función, usa el acceso y la hora del programa.',
    },
    phone: '+5378629683',
    website: cultureGuide,
  },
  'castillo-de-la-punta': { phone: '+5378603195', website: cultureGuide },
  'teatro-nacional': { phone: '+5378796011', website: theatres },
  'teatro-mella': { phone: '+5378335651', website: theatres },
  'teatro-karl-marx': { phone: '+5372030801', website: theatres },
  'museo-artes-decorativas': { phone: '+5378320924', website: cultureGuide },
  'museo-napoleonico': { phone: '+5378791412', website: cultureGuide },
  'museo-humboldt': { phone: '+5378639850', website: cultureGuide },
  'palacio-segundo-cabo': { phone: '+5378017176', website: cultureGuide },
  'castillo-morro': { phone: '+5378637941', website: cultureGuide },
  "fortaleza-cabana": {
    "hours": {
      "zh": "晚间鸣炮通常在 21:00。直接到 La Cabaña 堡门，提前问当天入场时间。",
      "en": "The cannon ceremony is normally at 9 pm. Use the La Cabaña gate and confirm evening admission in advance.",
      "es": "El cañonazo suele ser a las 21:00. Ve a la puerta de La Cabaña y confirma antes el acceso nocturno."
    },
    "price": {
      "zh": "在堡门售票处确认当天白天参观和晚间鸣炮的票种。",
      "en": "Ask at the fortress gate about daytime and evening ceremony tickets.",
      "es": "Pregunta en la taquilla por las entradas de día y las del cañonazo."
    },
    "website": "https://www.visitarcuba.org/parque-historico-militar-morro-cabana",
    "phone": "+5378637941"
  },
  'cine-yara': { phone: '+5378329431' },
  'gran-teatro': { phone: '+5378617391', website: theatres },
  'fabrica-arte': {
    hours: {
      zh: '周五、周六 20:00 开门，至次日 02:00。先看官网当周节目与入场安排。',
      en: 'Open Friday and Saturday, 8 pm to 2 am the following morning. Check the weekly programme and admission arrangements on the official site.',
      es: 'Abre viernes y sábados de 20:00 a 02:00 del día siguiente. Consulta la programación semanal y el acceso en la web oficial.',
    },
    website: factory,
  },
  'museo-ron': { website: 'https://havana-club.com/es-es/nuestra-historia/' },
  "quinta-avenida-miramar": {
    "hours": {
      "zh": "白天适合看建筑和绿带。",
      "en": "Daylight is best for seeing the buildings and the planted median.",
      "es": "La luz del día ayuda a apreciar los edificios y la franja ajardinada."
    },
    "price": {
      "zh": "公共步道免费。",
      "en": "The public walkway is free.",
      "es": "El paseo público es gratuito."
    },
    "website": "https://www.cuba.travel/destinos/lahabana/quehacer/ciudad"
  },
  "casa-museo-compay-segundo": {
    "hours": {
      "zh": "旅行指南列出周一至周五 10:00–15:00。建议先致电确认当日接待。",
      "en": "The visitor guide lists Monday to Friday, 10 am to 3 pm. Call ahead to confirm access for the day.",
      "es": "La guía turística indica de lunes a viernes de 10:00 a 15:00. Llama para confirmar la atención del día."
    },
    "price": {
      "zh": "旅行指南列为免费参观、可自愿捐赠。到访前可致电确认。",
      "en": "The visitor guide lists free admission with optional donations. Call ahead to confirm.",
      "es": "La guía turística indica entrada gratuita y donativo voluntario. Puedes confirmarlo por teléfono."
    },
    "website": "https://www.petitfute.es/v38682-la-havane/c1173-visites-points-d-interet/c958-musee/642200-casa-museo-compay-segundo.html",
    "phone": "+5372025922"
  },
  "casa-musica-miramar": {
    "hours": {
      "zh": "古巴旅游局列出的场次参考为 17:00 和 22:00，具体开场按当天节目。",
      "en": "Cuba Travel lists reference showtimes of 5 pm and 10 pm. Check the current programme for the actual start.",
      "es": "Cuba Travel indica como referencia funciones a las 17:00 y 22:00. Consulta la cartelera para el comienzo efectivo."
    },
    "price": {
      "zh": "票价随演出变化。出发前向场馆确认价格与购票方式。",
      "en": "Admission varies by performance. Confirm price and purchase arrangements with the venue before leaving.",
      "es": "La entrada varía según la función. Pregunta al local por el importe y la forma de compra antes de salir."
    },
    "website": "https://www.cuba.travel/destinos/lahabana/quehacer/cultura",
    "phone": "+5372040447"
  },
  "acuario-nacional": {
    "hours": {
      "zh": "在米拉马尔 60 街一带的入口看当日展区、表演时间与最后入场时间。",
      "en": "Check the open exhibits, showtimes and last admission at the entrance near Calle 60.",
      "es": "Consulta las áreas abiertas, las funciones y la última admisión en el acceso cercano a la calle 60."
    },
    "price": {
      "zh": "水族馆需购票，入口可确认当日门票含哪些表演。",
      "en": "Admission is paid. Ask which shows are included that day.",
      "es": "La entrada es de pago. Pregunta qué funciones incluye ese día."
    },
    "website": "https://www.visitarcuba.org/acuario-nacional"
  },
};
