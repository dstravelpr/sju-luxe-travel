export const AGENT_VS_ONLINE_PATH = "/blog/travel-agent-vs-booking-online";
/** Actual release date approved by Daniel. */
export const AGENT_VS_ONLINE_PUBLICATION_DATE = "2026-12-16";

export const agentVsOnlineSources = [
  { name: "Cloudbeds — guide to OTA commission rates", url: "https://www.cloudbeds.com/online-travel-agencies/commissions/" },
  { name: "AAA — the truth about hotel overbooking", url: "https://cluballiance.aaa.com/the-extra-mile/advice/travel/hotel-overbooking" },
  { name: "The Points Guy — what happens when a hotel walks you", url: "https://thepointsguy.com/hotel/getting-walked-from-a-hotel-compensation" },
  { name: "Internova Travel Group — The Internova Index (January 2026)", url: "https://internova.com/rising-travel-costs-reshape-how-americans-travel-in-2026-internova-travel-group-research-finds/" },
  { name: "Travel Weekly — Internova Index: travelers booking with travel agents (January 2026)", url: "https://www.travelweekly.com/Travel-News/Travel-Agent-Issues/Insights/Internova-says-travel-advisor-utilization-still-rising" },
  { name: "Luxury Travel Advisor — Chase Travel survey of Gen Z and Millennial travelers (June 2026)", url: "https://www.luxurytraveladvisor.com/your-business/chase-travel-survey-60-gen-z-and-millennial-travelers-want-use-travel-advisors" },
];

type Section = { title: string; paragraphs: string[]; list?: string[]; link?: { path: string; label: string } };

export const agentVsOnlineCopy: Record<"en" | "es", {
  title: string; seoTitle: string; description: string; eyebrow: string; date: string;
  intro: string[]; sections: Section[]; faqs: { question: string; answer: string }[];
  ctaTitle: string; cta: string; ctaLabel: string; alt: string; cardExcerpt: string;
}> = {
  en: {
    title: "You Booked on Expedia? You Still Used a Travel Agency",
    seoTitle: "Travel Agent vs. Booking Online: You Still Used an Agency",
    description: "Booking on Expedia or Booking.com means you used an online travel agency. Here's what that means when something goes wrong, and how a travel agent helps.",
    eyebrow: "Travel tips",
    date: "December 16, 2026",
    alt: "Traveler checking in at a hotel front desk with luggage",
    cardExcerpt: "Expedia and Booking.com are online travel agencies. What that means when a reservation goes wrong, and how to protect yourself if you book on your own.",
    intro: [
      "I hear it all the time: \"I don't use travel agents. I book everything myself online.\"",
      "I get it. Booking it yourself feels like you're cutting out the middleman. But if \"online\" means Expedia, Booking.com, Hotels.com or Priceline, I have news for you. You didn't skip the travel agency. You used one.",
    ],
    sections: [
      { title: "OTA stands for Online Travel Agency", paragraphs: [
        "That's what the industry calls these sites: OTAs, or online travel agencies. They've been around since the late '90s. Expedia launched in 1996 as part of Microsoft, Booking.com started that same year in Amsterdam, and Priceline was founded in 1997.",
        "They work as the go-between for you and the hotel, airline or cruise line. And like any travel agency, they get paid for it. When you book a hotel through an OTA, the hotel typically pays that site a commission, often in the range of 15% to 25% of the booking.",
        "So the middleman is still there. What changed is who does the work. You do the searching, comparing, review reading and late-night tab juggling. The platform collects the commission.",
      ] },
      { title: "What the booking button doesn't show you", paragraphs: [
        "Most of the time, an online booking goes through without a problem. But when something goes wrong, you find out quickly how alone you are.",
        "Hotels sell the same rooms on many websites at once, and those systems have to stay in sync. Overbooking can happen on purpose, because hotels expect some no-shows, but it can also happen by accident, from human error or delays in updating availability across all those channels.",
        "When a hotel is full and can't honor a reservation, the usual practice is to \"walk\" the guest: send them to a comparable hotel and cover the first night. Travel reporters have noted that guests who booked through third-party sites may have fewer protections than those who booked directly. Hotels tend to give priority to direct bookings and to their loyalty members.",
        "Then comes the frustrating part. If you booked through a third-party site, it's usually on you to call that company and sort it out, often from the hotel lobby, with your bags at your feet.",
      ] },
      { title: "A confirmation number isn't the same as an advocate", paragraphs: [
        "This is the real difference. An online booking gives you a confirmation number. A travel agent gives you a person.",
        "A good travel agent confirms the reservation actually reached the hotel, catches problems before you arrive, and picks up the phone when something changes. If a flight is canceled or a room isn't ready, you have someone in your corner who knows the suppliers and knows who to call, so you're not stuck in a call center queue on your vacation.",
        "And you don't have to spend the hours doing the research yourself. That's the job.",
      ], link: { path: "/blog/avoid-high-travel-costs-2027", label: "How a travel agent fits into your 2027 travel budget" } },
      { title: "People are noticing", paragraphs: [
        "More travelers are working with travel agents, not fewer. Internova Travel Group's 2026 research, based on millions of bookings and a survey of 4,000 travelers, found that rising costs are pushing travelers toward expert help: 62% expect to book most often through a travel agent this year, up from 47% the year before.",
        "And a 2026 Chase Travel survey of more than 4,000 travelers found that 60% of Gen Z and Millennial travelers say they want to use one. This isn't just something your parents did.",
      ] },
      { title: "If you still want to book it yourself", paragraphs: [
        "That's your call, and plenty of trips are simple enough to book online. Just protect yourself:",
      ], list: [
        "Get the hotel's own confirmation number, not just the booking site's.",
        "Call or email the hotel a few days before you arrive to confirm they have your reservation.",
        "Join the hotel's loyalty program, even at the basic level.",
        "Know the cancellation rules before you click, especially on prepaid rates.",
        "Save the booking site's customer service number, because if something goes wrong, you'll be the one calling it.",
      ] },
      { title: "Booking it yourself isn't the flex", paragraphs: [
        "Anyone can click \"book.\" Knowing how, where and with whom to book is what makes a trip go right, especially when it doesn't go as planned.",
        "You didn't remove the travel agency. You just removed the person who would have had your back.",
      ] },
    ],
    faqs: [
      { question: "Is Expedia a travel agency?", answer: "Yes. Expedia, Booking.com, Hotels.com and Priceline are online travel agencies (OTAs). They sell hotel rooms, flights and more on behalf of travel suppliers and earn commissions on bookings." },
      { question: "What happens if a hotel overbooks my reservation?", answer: "The usual practice is to walk the guest: send them to a comparable hotel and cover the first night. If you booked through a third-party site, you usually have to contact that company yourself." },
      { question: "Is it worth using a travel agent?", answer: "For trips with many moving parts, a travel agent saves research time and gives you someone to advocate for you if something goes wrong." },
    ],
    ctaTitle: "Want a person, not just a confirmation number?",
    cta: "Tell me where you want to go, your dates and your budget. I'll compare the options with you and stay on it until you're back home.",
    ctaLabel: "Talk to your travel agent",
  },
  es: {
    title: "¿Reservaste en Expedia? Entonces usaste una agencia de viajes",
    seoTitle: "Agente de viaje o reservar en línea: igual usaste una agencia",
    description: "Reservar en Expedia o Booking.com es usar una agencia de viajes en línea. Qué significa cuando algo sale mal y cómo te ayuda un agente de viaje.",
    eyebrow: "Consejos de viaje",
    date: "16 de diciembre de 2026",
    alt: "Viajera con su maleta registrándose en la recepción de un hotel",
    cardExcerpt: "Expedia y Booking.com son agencias de viajes en línea. Qué significa eso cuando una reserva sale mal y cómo protegerte si reservas por tu cuenta.",
    intro: [
      "Lo escucho todo el tiempo: «Yo no uso agentes de viaje. Yo reservo todo por internet».",
      "Te entiendo. Reservar por tu cuenta se siente como eliminar al intermediario. Pero si «por internet» quiere decir Expedia, Booking.com, Hotels.com o Priceline, te tengo una noticia. No te saltaste la agencia de viajes. Usaste una.",
    ],
    sections: [
      { title: "OTA significa agencia de viajes en línea", paragraphs: [
        "Así le llama la industria a estas páginas: OTA, por sus siglas en inglés (Online Travel Agency), o agencias de viajes en línea. Existen desde finales de los años noventa. Expedia comenzó en 1996 como parte de Microsoft, Booking.com empezó ese mismo año en Ámsterdam y Priceline se fundó en 1997.",
        "Funcionan como intermediarias entre tú y el hotel, la aerolínea o la línea de cruceros. Y como cualquier agencia de viajes, cobran por eso. Cuando reservas un hotel a través de una OTA, el hotel normalmente le paga una comisión a esa página, muchas veces entre 15% y 25% de la reserva.",
        "O sea, el intermediario sigue ahí. Lo que cambió es quién hace el trabajo. Tú buscas, comparas, lees reseñas y te quedas de madrugada con veinte pestañas abiertas. La plataforma cobra la comisión.",
      ] },
      { title: "Lo que el botón de reservar no te enseña", paragraphs: [
        "La mayoría de las veces, una reserva en línea sale sin problemas. Pero cuando algo sale mal, te das cuenta rápido de lo solo que estás.",
        "Los hoteles venden las mismas habitaciones en muchas páginas a la vez, y esos sistemas tienen que mantenerse sincronizados. La sobreventa puede ser intencional, porque los hoteles cuentan con que algunos huéspedes no llegan, pero también puede pasar por accidente: un error humano o un atraso al actualizar la disponibilidad en todos esos canales.",
        "Cuando un hotel está lleno y no puede honrar una reserva, la práctica usual es reubicar al huésped (en inglés le dicen «walk»): enviarlo a un hotel comparable y cubrirle la primera noche. Reporteros de viajes han señalado que quienes reservan en páginas de terceros pueden tener menos protecciones que quienes reservan directo. Los hoteles suelen darle prioridad a las reservas directas y a los miembros de su programa de lealtad.",
        "Y entonces viene la parte frustrante. Si reservaste en una página de terceros, casi siempre te toca a ti llamar a esa compañía y resolverlo, muchas veces desde el lobby del hotel y con las maletas al lado.",
      ] },
      { title: "Un número de confirmación no es lo mismo que alguien que te defienda", paragraphs: [
        "Esta es la diferencia real. Una reserva en línea te da un número de confirmación. Un agente de viaje te da una persona.",
        "Un buen agente de viaje confirma que la reserva de verdad llegó al hotel, detecta problemas antes de que llegues y contesta el teléfono cuando algo cambia. Si te cancelan un vuelo o la habitación no está lista, tienes a alguien de tu lado que conoce a los proveedores y sabe a quién llamar, para que no pases tus vacaciones esperando en la línea de un centro de llamadas.",
        "Y no tienes que pasar horas investigando. Ese es el trabajo.",
      ], link: { path: "/blog/avoid-high-travel-costs-2027", label: "Cómo encaja un agente de viaje en tu presupuesto de viajes de 2027" } },
      { title: "La gente se está dando cuenta", paragraphs: [
        "Cada vez más viajeros trabajan con agentes de viaje, no menos. El estudio de 2026 de Internova Travel Group, basado en millones de reservas y una encuesta a 4,000 viajeros, encontró que el aumento en los costos está llevando a los viajeros a buscar ayuda experta: 62% espera reservar principalmente con un agente de viaje este año, comparado con 47% el año anterior.",
        "Y una encuesta de Chase Travel de 2026 a más de 4,000 viajeros encontró que 60% de los viajeros de la Generación Z y los millennials dicen que quieren usar uno. Esto no es solo algo que hacían tus papás.",
      ] },
      { title: "Si aun así prefieres reservar por tu cuenta", paragraphs: [
        "Esa es tu decisión, y muchos viajes son lo suficientemente sencillos para reservarlos en línea. Solo protégete:",
      ], list: [
        "Consigue el número de confirmación del hotel, no solo el de la página donde reservaste.",
        "Llama o escríbele al hotel unos días antes de llegar para confirmar que tienen tu reserva.",
        "Únete al programa de lealtad del hotel, aunque sea en el nivel básico.",
        "Conoce las reglas de cancelación antes de darle clic, sobre todo en tarifas prepagadas.",
        "Guarda el número de servicio al cliente de la página donde reservaste, porque si algo sale mal, quien va a llamar eres tú.",
      ] },
      { title: "Reservar por tu cuenta no es el gran logro", paragraphs: [
        "Cualquiera puede darle clic a «reservar». Saber cómo, dónde y con quién reservar es lo que hace que un viaje salga bien, sobre todo cuando no sale como lo planificaste.",
        "No eliminaste la agencia de viajes. Solo eliminaste a la persona que te iba a respaldar.",
      ] },
    ],
    faqs: [
      { question: "¿Expedia es una agencia de viajes?", answer: "Sí. Expedia, Booking.com, Hotels.com y Priceline son agencias de viajes en línea (OTA). Venden habitaciones de hotel, vuelos y más a nombre de los proveedores de viajes y ganan comisiones por las reservas." },
      { question: "¿Qué pasa si un hotel sobrevende mi reserva?", answer: "La práctica usual es reubicar al huésped: enviarlo a un hotel comparable y cubrirle la primera noche. Si reservaste en una página de terceros, casi siempre te toca a ti comunicarte con esa compañía." },
      { question: "¿Vale la pena usar un agente de viaje?", answer: "En viajes con muchas piezas, un agente de viaje te ahorra tiempo de investigación y te da a alguien que te defienda si algo sale mal." },
    ],
    ctaTitle: "¿Quieres una persona, no solo un número de confirmación?",
    cta: "Cuéntame a dónde quieres ir, tus fechas y tu presupuesto. Comparo las opciones contigo y me mantengo pendiente hasta que regreses a casa.",
    ctaLabel: "Habla con tu agente de viaje",
  },
};
