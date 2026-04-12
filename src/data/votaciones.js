const votaciones = [
  {
    id: 1,
    title_es: "MEJOR SERIE CON TEMÁTICA BL",
    title_en: "LOVE IS LOVE: MOST IMPACT BL SERIES",
    description_es: "Vota por la mejor serie BL del año.",
    description_en: "Vote for the best BL series of the year.",
    imagenFondo: "https://picsum.photos/1920/1080?1",
    participants: [
      { name_es: "Participante 1", name_en: "Participant 1", image: "https://picsum.photos/400/400?1" },
      { name_es: "Participante 2", name_en: "Participant 2", image: "https://picsum.photos/400/400?2" }
    ]
  },
  {
    id: 2,
    title_es: "MEJOR SERIE CON TEMÁTICA GL",
    title_en: "LOVE IS LOVE: MOST IMPACT GL SERIES",
    description_es: "Vota por la mejor serie GL del año.",
    description_en: "Vote for the best GL series of the year.",
    imagenFondo: "https://picsum.photos/1920/1080?2",
    participants: [
      { name_es: "Participante 1", name_en: "Participant 1", image: "https://picsum.photos/400/400?3" },
      { name_es: "Participante 2", name_en: "Participant 2", image: "https://picsum.photos/400/400?4" }
    ]
  },
  {
    id: 3,
    title_es: "MEJOR SERIE LAKORN",
    title_en: "OUTSTANDING LOVE IS STILL VALID",
    description_es: "Selecciona la mejor serie Lakorn.",
    description_en: "Choose the best Lakorn series.",
    imagenFondo: "https://picsum.photos/1920/1080?3",
    participants: [
      { name_es: "Participante 1", name_en: "Participant 1", image: "https://picsum.photos/400/400?5" },
      { name_es: "Participante 2", name_en: "Participant 2", image: "https://picsum.photos/400/400?6" }
    ]
  },
  {
    id: 4,
    title_es: "MEJOR PELÍCULA LGBTQ+",
    title_en: "LGBTQ+ ON THE BIG SCREEN",
    description_es: "Vota por la mejor película LGBTQ+.",
    description_en: "Vote for the best LGBTQ+ movie.",
    imagenFondo: "https://picsum.photos/1920/1080?4",
    participants: [
      { name_es: "Participante 1", name_en: "Participant 1", image: "https://picsum.photos/400/400?7" },
      { name_es: "Participante 2", name_en: "Participant 2", image: "https://picsum.photos/400/400?8" }
    ]
  },
  {
    id: 5,
    title_es: "MEJOR PELÍCULA TAILANDESA",
    title_en: "THAI TALENT ON THE BIG SCREEN",
    description_es: "Selecciona la mejor película tailandesa.",
    description_en: "Choose the best Thai movie.",
    imagenFondo: "https://picsum.photos/1920/1080?5",
    participants: [
      { name_es: "Participante 1", name_en: "Participant 1", image: "https://picsum.photos/400/400?9" },
      { name_es: "Participante 2", name_en: "Participant 2", image: "https://picsum.photos/400/400?10" }
    ]
  },
  {
    id: 6,
    title_es: "CANCIÓN THAI CON MAYOR IMPACTO EN LATAM",
    title_en: "MUSIC: CULTURAL CONNECTION",
    description_es: "Vota por la canción más influyente.",
    description_en: "Vote for the most impactful song.",
    imagenFondo: "https://picsum.photos/1920/1080?6",
    participants: [
      { name_es: "Participante 1", name_en: "Participant 1", image: "https://picsum.photos/400/400?11" },
      { name_es: "Participante 2", name_en: "Participant 2", image: "https://picsum.photos/400/400?12" }
    ]
  },
  {
    id: 7,
    title_es: "CANTANTE THAI CON MAYOR IMPACTO EN LATAM",
    title_en: "SINGER: A LIFE INSPIRATION",
    description_es: "Selecciona al cantante más influyente.",
    description_en: "Choose the most impactful singer.",
    imagenFondo: "https://picsum.photos/1920/1080?7",
    participants: [
      { name_es: "Participante 1", name_en: "Participant 1", image: "https://picsum.photos/400/400?13" },
      { name_es: "Participante 2", name_en: "Participant 2", image: "https://picsum.photos/400/400?14" }
    ]
  },
  {
    id: 8,
    title_es: "GRUPO THAI CON MAYOR IMPACTO EN LATAM",
    title_en: "GROUP: A LIFE INSPIRATION",
    description_es: "Vota por el grupo más influyente.",
    description_en: "Vote for the most impactful group.",
    imagenFondo: "https://picsum.photos/1920/1080?8",
    participants: [
      { name_es: "Participante 1", name_en: "Participant 1", image: "https://picsum.photos/400/400?15" },
      { name_es: "Participante 2", name_en: "Participant 2", image: "https://picsum.photos/400/400?16" }
    ]
  },
  {
    id: 9,
    title_es: "ACTOR/ACTRIZ/GRUPO THAI CON MAYOR IMPACTO EN LATAM",
    title_en: "RAISING ARTIST: A LIFE INSPIRATION",
    description_es: "Elige el talento con mayor impacto.",
    description_en: "Choose the most impactful talent.",
    imagenFondo: "https://picsum.photos/1920/1080?9",
    participants: [
      { name_es: "Participante 1", name_en: "Participant 1", image: "https://picsum.photos/400/400?17" },
      { name_es: "Participante 2", name_en: "Participant 2", image: "https://picsum.photos/400/400?18" }
    ]
  },
  {
    id: 10,
    title_es: "MEJOR PAREJA BL (FICCIÓN)",
    title_en: "THE MAGIC OF LOVE: BEST BL COUPLE",
    description_es: "Vota por la mejor pareja BL.",
    description_en: "Vote for the best BL couple.",
    imagenFondo: "https://picsum.photos/1920/1080?10",
    participants: [
      { name_es: "Participante 1", name_en: "Participant 1", image: "https://picsum.photos/400/400?19" },
      { name_es: "Participante 2", name_en: "Participant 2", image: "https://picsum.photos/400/400?20" }
    ]
  },
  {
    id: 11,
    title_es: "MEJOR PAREJA GL (FICCIÓN)",
    title_en: "THE MAGIC OF LOVE: BEST GL COUPLE",
    description_es: "Selecciona la mejor pareja GL.",
    description_en: "Choose the best GL couple.",
    imagenFondo: "https://picsum.photos/1920/1080?11",
    participants: [
      { name_es: "Participante 1", name_en: "Participant 1", image: "https://picsum.photos/400/400?21" },
      { name_es: "Participante 2", name_en: "Participant 2", image: "https://picsum.photos/400/400?22" }
    ]
  },
  {
    id: 12,
    title_es: "MEJOR OST DE SERIE/FILM THAI DE ROMANCE",
    title_en: "MUSIC & LOVE: BEST ROMANTIC OST",
    description_es: "Vota por el mejor OST romántico.",
    description_en: "Vote for the best romantic OST.",
    imagenFondo: "https://picsum.photos/1920/1080?12",
    participants: [
      { name_es: "Participante 1", name_en: "Participant 1", image: "https://picsum.photos/400/400?23" },
      { name_es: "Participante 2", name_en: "Participant 2", image: "https://picsum.photos/400/400?24" }
    ]
  },
  {
    id: 13,
    title_es: "MEJOR SERIE/FILM THAI DE SUSPENSO/ACCIÓN",
    title_en: "THE ART OF TRAGEDY",
    description_es: "Selecciona la mejor producción de acción.",
    description_en: "Choose the best action/thriller production.",
    imagenFondo: "https://picsum.photos/1920/1080?13",
    participants: [
      { name_es: "Participante 1", name_en: "Participant 1", image: "https://picsum.photos/400/400?25" },
      { name_es: "Participante 2", name_en: "Participant 2", image: "https://picsum.photos/400/400?26" }
    ]
  },
  {
    id: 14,
    title_es: "TRAYECTORIA ARTÍSTICA Y LEGADO MUSICAL",
    title_en: "SPECIAL SKYLINE: ARTIST CAREER & MUSICAL LEGACY",
    description_es: "Reconocimiento a la trayectoria artística.",
    description_en: "Recognition of artistic career and legacy.",
    imagenFondo: "https://picsum.photos/1920/1080?14",
    participants: [
      { name_es: "Participante 1", name_en: "Participant 1", image: "https://picsum.photos/400/400?27" },
      { name_es: "Participante 2", name_en: "Participant 2", image: "https://picsum.photos/400/400?28" }
    ]
  },
  {
    id: 15,
    title_es: "ELENCO MÁS POPULAR DEL AÑO",
    title_en: "SPECIAL WINNER: CREW OF THE YEAR",
    description_es: "Vota por el elenco más popular del año.",
    description_en: "Vote for the most popular cast of the year.",
    imagenFondo: "https://picsum.photos/1920/1080?15",
    participants: [
      { name_es: "Participante 1", name_en: "Participant 1", image: "https://picsum.photos/400/400?29" },
      { name_es: "Participante 2", name_en: "Participant 2", image: "https://picsum.photos/400/400?30" }
    ]
  }
];

export default votaciones;