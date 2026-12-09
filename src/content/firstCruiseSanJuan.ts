export const FIRST_CRUISE_PATH = "/blog/first-cruise-from-san-juan";
/** Scheduled release date chosen by Daniel; the article stays preview-only until then. */
export const FIRST_CRUISE_PUBLICATION_DATE = "2026-12-15";

export const firstCruiseSources = [
  { name: "Royal Caribbean — travel documents FAQ and itineraries", url: "https://www.royalcaribbean.com/faq/topics/travel-documents" },
  { name: "Celebrity Cruises — Celebrity Constellation itineraries", url: "https://www.celebritycruises.com/" },
  { name: "Cruise Hive — Rhapsody of the Seas port-every-day sailings (2026)", url: "https://www.cruisehive.com/" },
  { name: "U.S. Social Security Administration — Puerto Rico Law 191 of 2009 birth certificates", url: "https://secure.ssa.gov/poms.nsf/lnx/0200307418" },
  { name: "Cruise Critic — closed-loop cruise rules", url: "https://www.cruisecritic.com/" },
  { name: "Cruise Industry News — Celebrity gratuities (2026)", url: "https://cruiseindustrynews.com/" },
];

type Section = { title: string; paragraphs: string[]; link?: { path: string; label: string } };

export const firstCruiseCopy: Record<"en" | "es", {
  title: string; seoTitle: string; description: string; eyebrow: string; date: string;
  intro: string; sections: Section[]; faqs: { question: string; answer: string }[];
  ctaTitle: string; cta: string; ctaLabel: string; alt: string;
}> = {
  en: {
    title: "Your First Cruise from San Juan: What to Know Before Booking",
    seoTitle: "First Cruise from San Juan: What to Know Before Booking",
    description: "Planning your first cruise from San Juan, Puerto Rico? Ships, cabins, documents (including the 2010 PR birth certificate rule), costs and what's included.",
    eyebrow: "Cruises from San Juan",
    date: "December 15, 2026",
    alt: "Royal Caribbean cruise ship docked at the San Juan, Puerto Rico cruise pier",
    intro: "A first cruise has a lot of small decisions packed into it: which ship, which cabin, which papers, what's included and what isn't. None of it is complicated once you know what to look for. Here's what I'd want you to know before you book your first sailing out of San Juan.",
    sections: [
      { title: "Most San Juan cruises are 7-night Southern Caribbean trips", paragraphs: [
        "That's the classic route from here. Royal Caribbean's Rhapsody of the Seas and Vision of the Seas and Celebrity Constellation all run 7-night Southern Caribbean itineraries this season, with stops on islands like St. Thomas, St. Kitts, Antigua, Dominica, St. Lucia and Barbados, depending on the week.",
        "Because you're already starting in the eastern Caribbean, you reach the islands fast. Many of these sailings have just one day at sea, and Royal Caribbean has even turned some Rhapsody of the Seas sailings into port-every-day cruises. If you want lots of islands in one week, San Juan is a great place to start. If you want lazy days at sea, ask about the itinerary before you book.",
        "Ships from San Juan usually leave in the evening (around 6:00 to 8:00 pm on these itineraries), which gives you the whole day to get to the pier without rushing.",
      ], link: { path: "/cruceros-de-lujo-desde-san-juan", label: "See the cruise lines sailing from San Juan" } },
      { title: "Pick the ship before you pick the price", paragraphs: [
        "This is the decision first-timers skip, and it's the one that matters most. A mid-sized ship like Rhapsody or Vision of the Seas carries about 2,000 guests at double occupancy and feels easier to get around. Newer, bigger ships have more pools, restaurants and shows, and more people. Celebrity leans more relaxed and grown-up, while Royal Caribbean leans more active and family-friendly. I'll compare those two lines from San Juan in more detail in an upcoming post.",
        "Ask yourself what kind of week you want: lots of activity, lots of rest, great food, kid-friendly, adults-only spaces. Then pick the ship that fits and shop for dates.",
      ] },
      { title: "Your cabin: inside, ocean view, balcony or suite", paragraphs: [
        "An inside cabin is the most affordable and fine if you mostly sleep there. An ocean view gives you a window. A balcony gives you your own outdoor space, which is a big deal on a Caribbean route where you're sailing past islands every day. Suites add space and perks that vary by cruise line.",
        "One tip: location on the ship matters as much as the category. A cabin in the middle of the ship on a lower deck usually feels less motion. A cabin right under the pool deck or above a nightclub can be noisy.",
      ] },
      { title: "Your travel documents, Puerto Rico edition", paragraphs: [
        "A round-trip cruise from San Juan is what the industry calls a closed-loop cruise: it starts and ends at the same U.S. port. For most of these sailings, U.S. citizens can board with an original birth certificate plus a government-issued photo ID, like a driver's license. Children under 16 generally need only their birth certificate.",
        "Here's the Puerto Rico detail that catches people: Puerto Rico birth certificates issued before July 1, 2010 are not valid. That's been the law since 2010, and cruise lines like Royal Caribbean state it clearly in their document rules. If your birth certificate is older than that, order a new one through the Puerto Rico Health Department (Royal Caribbean points to VitalChek for this), or travel with a passport.",
        "My honest advice: get a passport anyway. If you miss the ship in a foreign port or need to fly home in an emergency, a passport makes everything easier.",
      ] },
      { title: "What's included, and what isn't", paragraphs: [
        "Your cruise fare covers your cabin, the main dining room and buffet, most entertainment and shows, the pools, and kids' clubs. What usually costs extra: gratuities, alcohol and soda, specialty restaurants, Wi-Fi, shore excursions and the spa.",
        "Gratuities are the one that surprises people. Royal Caribbean charges $18.50 per person, per day in standard cabins, and Celebrity charges $19.50. For two people on a 7-night cruise, that's roughly $260 to $275. Budget for it from the start, or prepay it when you book.",
      ], link: { path: "/blog/avoid-high-travel-costs-2027", label: "More ways to avoid high costs on your 2027 trips" } },
      { title: "If you're flying in, arrive the day before", paragraphs: [
        "If you live on the island, embarkation day is easy. If you're flying in from the mainland, plan to land the day before. A delayed flight on sailing day can mean watching your ship leave without you. San Juan has two cruise terminals, the Old San Juan piers and the Pan American Pier, so check your boarding documents for which one is yours.",
      ] },
      { title: "Buy travel insurance", paragraphs: [
        "Especially if you're sailing between June 1 and November 30, which is hurricane season. A good policy covers trip cancellation, medical care at sea and missed connections. Medical care on a ship is not cheap, and your regular health plan may not cover you outside the U.S.",
      ] },
    ],
    faqs: [
      { question: "Do I need a passport for a cruise from San Juan?", answer: "Not always. For most round-trip sailings, U.S. citizens can use an original birth certificate and a government photo ID. Puerto Rico birth certificates must be issued on or after July 1, 2010. A passport is still recommended." },
      { question: "How long is a typical cruise from San Juan?", answer: "Most are 7 nights, usually to the Southern Caribbean." },
      { question: "What time should I arrive at the pier?", answer: "Your cruise line assigns a check-in time when you complete online check-in. Arrive at your assigned time, not hours early." },
      { question: "Are gratuities included in the cruise fare?", answer: "Usually not. Most lines add them daily to your onboard account unless you prepay. Some fare packages include them, so check your booking." },
    ],
    ctaTitle: "Let's plan your first one",
    cta: "A first cruise should feel exciting, not confusing. Send me a message and I'll help you pick the ship, the cabin and the dates, and make sure your documents are in order before you get to the pier.",
    ctaLabel: "Plan my first cruise",
  },
  es: {
    title: "Tu primer crucero desde San Juan: lo que debes saber antes de reservar",
    seoTitle: "Primer crucero desde San Juan: qué saber antes de reservar",
    description: "¿Planificas tu primer crucero desde San Juan? Barcos, cabinas, documentos (incluida la regla de actas de nacimiento de PR de 2010), costos y qué incluye.",
    eyebrow: "Cruceros desde San Juan",
    date: "15 de diciembre de 2026",
    alt: "Crucero de Royal Caribbean atracado en el muelle de cruceros de San Juan, Puerto Rico",
    intro: "Un primer crucero trae muchas decisiones pequeñas: qué barco, qué cabina, qué documentos, qué está incluido y qué no. Nada de eso es complicado cuando sabes qué buscar. Esto es lo que me gustaría que supieras antes de reservar tu primer crucero saliendo de San Juan.",
    sections: [
      { title: "La mayoría de los cruceros desde San Juan son de 7 noches por el Caribe Sur", paragraphs: [
        "Esa es la ruta clásica desde aquí. Rhapsody of the Seas y Vision of the Seas de Royal Caribbean, y Celebrity Constellation, tienen itinerarios de 7 noches por el Caribe Sur esta temporada, con paradas en islas como St. Thomas, St. Kitts, Antigua, Dominica, Santa Lucía y Barbados, según la semana.",
        "Como ya sales desde el Caribe oriental, llegas rápido a las islas. Muchos de estos cruceros tienen un solo día en altamar, y Royal Caribbean hasta convirtió algunas salidas de Rhapsody of the Seas en cruceros con puerto todos los días. Si quieres conocer muchas islas en una semana, San Juan es un gran punto de partida. Si prefieres días tranquilos en altamar, pregunta por el itinerario antes de reservar.",
        "Los barcos normalmente salen de San Juan en la tarde o noche (entre 6:00 y 8:00 p.m. en estos itinerarios), así que tienes todo el día para llegar al muelle sin correr.",
      ], link: { path: "/cruceros-de-lujo-desde-san-juan", label: "Mira las líneas de cruceros que salen de San Juan" } },
      { title: "Escoge el barco antes que el precio", paragraphs: [
        "Esta es la decisión que muchos se saltan en su primer crucero, y es la más importante. Un barco mediano como Rhapsody o Vision of the Seas lleva unos 2,000 pasajeros en ocupación doble y es más fácil de recorrer. Los barcos más nuevos y grandes tienen más piscinas, restaurantes y espectáculos, y también más gente. Celebrity tiende a ser más relajado y para adultos, mientras Royal Caribbean es más activo y familiar. Pronto compararé estas dos líneas desde San Juan en otro artículo.",
        "Pregúntate qué tipo de semana quieres: mucha actividad, mucho descanso, buena comida, algo para los niños o áreas solo para adultos. Luego escoge el barco que encaje y busca fechas.",
      ] },
      { title: "Tu cabina: interior, con vista al mar, con balcón o suite", paragraphs: [
        "La cabina interior es la más económica y funciona bien si casi solo vas a dormir allí. La de vista al mar te da una ventana. El balcón te da tu propio espacio al aire libre, algo que vale mucho en una ruta por el Caribe donde pasas por islas todos los días. Las suites añaden espacio y beneficios que varían según la línea de cruceros.",
        "Un consejo: la ubicación en el barco importa tanto como la categoría. Una cabina en el medio del barco y en una cubierta baja normalmente se siente con menos movimiento. Una cabina justo debajo de la cubierta de la piscina o encima de una discoteca puede ser ruidosa.",
      ] },
      { title: "Tus documentos de viaje, edición Puerto Rico", paragraphs: [
        "Un crucero de ida y vuelta desde San Juan es lo que la industria llama un crucero de “circuito cerrado”: comienza y termina en el mismo puerto de Estados Unidos. En la mayoría de estos cruceros, los ciudadanos estadounidenses pueden abordar con su acta de nacimiento original y una identificación con foto emitida por el gobierno, como la licencia de conducir. Los menores de 16 años generalmente solo necesitan su acta de nacimiento.",
        "Este es el detalle de Puerto Rico que coge a mucha gente de sorpresa: las actas de nacimiento de Puerto Rico emitidas antes del 1 de julio de 2010 no son válidas. Esa es la ley desde 2010, y líneas como Royal Caribbean lo dicen claramente en sus reglas de documentos. Si tu acta es anterior, pide una nueva a través del Departamento de Salud de Puerto Rico (Royal Caribbean recomienda VitalChek para esto) o viaja con pasaporte.",
        "Mi consejo honesto: saca el pasaporte de todas maneras. Si pierdes el barco en un puerto extranjero o necesitas volar a casa por una emergencia, el pasaporte lo hace todo más fácil.",
      ] },
      { title: "Qué está incluido y qué no", paragraphs: [
        "La tarifa del crucero cubre tu cabina, el comedor principal y el bufé, la mayoría del entretenimiento y los espectáculos, las piscinas y los clubes para niños. Lo que normalmente cuesta aparte: propinas, alcohol y refrescos, restaurantes de especialidad, Wi-Fi, excursiones en tierra y el spa.",
        "Las propinas son lo que más sorprende. Royal Caribbean cobra $18.50 por persona, por día en cabinas estándar, y Celebrity cobra $19.50. Para dos personas en un crucero de 7 noches, son aproximadamente $260 a $275. Inclúyelas en tu presupuesto desde el principio o págalas por adelantado al reservar.",
      ], link: { path: "/blog/avoid-high-travel-costs-2027", label: "Más formas de evitar gastos altos en tus viajes de 2027" } },
      { title: "Si vienes en avión, llega el día antes", paragraphs: [
        "Si vives en la isla, el día de embarque es fácil. Si vuelas desde Estados Unidos continental, planifica llegar el día antes. Un vuelo atrasado el día de salida puede significar ver tu barco irse sin ti. San Juan tiene dos terminales de cruceros, los muelles del Viejo San Juan y el Muelle Panamericano, así que revisa tus documentos de embarque para saber cuál te toca.",
      ] },
      { title: "Compra un seguro de viaje", paragraphs: [
        "Sobre todo si navegas entre el 1 de junio y el 30 de noviembre, que es temporada de huracanes. Una buena póliza cubre cancelación del viaje, atención médica en altamar y conexiones perdidas. La atención médica en un barco no es barata, y tu plan médico regular puede no cubrirte fuera de Estados Unidos.",
      ] },
    ],
    faqs: [
      { question: "¿Necesito pasaporte para un crucero desde San Juan?", answer: "No siempre. En la mayoría de los cruceros de ida y vuelta, los ciudadanos estadounidenses pueden usar su acta de nacimiento original y una identificación con foto del gobierno. Las actas de nacimiento de Puerto Rico deben ser emitidas en o después del 1 de julio de 2010. Aun así, se recomienda el pasaporte." },
      { question: "¿Cuánto dura un crucero típico desde San Juan?", answer: "La mayoría son de 7 noches, normalmente por el Caribe Sur." },
      { question: "¿A qué hora debo llegar al muelle?", answer: "Tu línea de cruceros te asigna una hora al completar el check-in en línea. Llega a la hora asignada, no horas antes." },
      { question: "¿Las propinas están incluidas en la tarifa del crucero?", answer: "Normalmente no. La mayoría de las líneas las cargan diariamente a tu cuenta a bordo, a menos que las pagues por adelantado. Algunos paquetes las incluyen, así que revisa tu reserva." },
    ],
    ctaTitle: "Planifiquemos tu primer crucero",
    cta: "Un primer crucero debe ser emocionante, no confuso. Escríbeme y te ayudo a escoger el barco, la cabina y las fechas, y a tener tus documentos en orden antes de llegar al muelle.",
    ctaLabel: "Planificar mi primer crucero",
  },
};
