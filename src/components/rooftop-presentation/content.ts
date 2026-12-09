/**
 * Deck content for AI After Hours: Rooftop Podcast Edition.
 * Same copy and images as the speaker material film (AAH-Material-Ejemplos-4-speakers-16x9.mp4).
 * An image spec is "file.webp@object-position@object-fit"; position and fit are optional.
 */
type Pair = [string, string];
export type DeckSpeaker = {
  id: string;
  cut: string;
  first: string;
  last: string[];
  ig: string;
  role: string[];
  /** Cutout height in stage px, its aspect ratio, and the x it centers on (default 1240). */
  shot: { h: number; r: number; c?: number };
  /** Show every picture whole, never cropped. */
  fit?: boolean;
  /** A spec ending in .mp4 plays as a muted, looping video. */
  fotos: { title: string; sub: string; imgs: string[] };
  /** Either three vertical frames, or one 16:9 video with sound (M or a click on it unmutes). */
  proyecto: { title: string[]; sub: string; imgs?: string[]; video?: string; poster?: string };
  /** Either four pictured steps, or numbered steps beside one picture or video. */
  workflow: { title: string; steps?: Pair[]; how?: Pair[]; media?: string };
  /** With no tools, the slide shows the title as one big open question. */
  herramientas: { title: string; sub?: string; tools: Pair[]; slab: string };
  construccion: { title: string; sub: string; url?: string; imgs: string[] };
};

// Order of the night: Juan, Melissa, Jennifer, Daniel.
export const speakers: DeckSpeaker[] = [
  { id: "juan", cut: "juan", first: "Juan", last: ["Camilo"], ig: "@jcar_ia", role: ["AI Filmmaker", "& Director"],
    shot: { h: 850, r: 650 / 637 },
    fit: true,
    // The two Instagram videos (instagram.com/p/DfsvhlrS14R) replace p05 and p03 here once downloaded.
    fotos: { title: "Su trabajo, en el domo", sub: "Proyectado en el Planetario de Medellín y 1er lugar en Expl-AI-n 2026.", imgs: ["p05.webp@50% 45%", "inmerxia.mp4", "inmerxia.webp@50% 30%"] },
    proyecto: { title: ["Comercial", "100% IA"], sub: "Un comercial de audífonos hecho con IA: la ciudad evacúa y él sigue bailando, sin escuchar nada.", video: "proyecto.mp4", poster: "proyecto-poster.webp" },
    // The Instagram video (instagram.com/p/DfYI76Oy9I5) replaces the image in media once downloaded.
    workflow: { title: "Cómo lo hago", media: "workflow.mp4", how: [
      ["Idea y brief", "Parto de la idea, defino el concepto y lo aterrizo en un brief."],
      ["Assets", "Creo los personajes, las locaciones y los productos, para que se vean iguales en todo el video."],
      ["Shotlist", "Divido la historia plano por plano, con cámara, acción y diálogo."],
      ["Animación", "Les doy movimiento a esos planos con IA."],
      ["Iteración y ajustes", "Reviso, corrijo y repito lo que haga falta hasta llegar al video final."],
    ] },
    herramientas: { title: "Con qué crea", sub: "Todo dentro de Higgsfield", tools: [["Seedance 2.5", "Video"], ["Seedream 5.5", "Imagen"], ["GPT Image 2.6", "Imagen"], ["Soul Cinema", "Imagen"]], slab: "p06.webp@50% 30%" },
    construccion: { title: "The Call", sub: "Su thriller de terror de los 70, y sus pruebas con Genjutsu", imgs: ["p00.webp@50% 40%", "p09.webp", "p08.webp@50% 62%", "p06.webp@50% 30%"] } },
  { id: "sylvie", cut: "melissa", first: "Melissa", last: ["Jaramillo", "Osorio"], ig: "@yosoysylvie_", role: ["AI Content", "Creator"],
    shot: { h: 850, r: 734 / 629, c: 1340 },
    fotos: { title: "Ella es Sylvie", sub: "Su alter ego creado con IA. 272K personas la siguen.", imgs: ["p03.webp@50% 34%", "reel.mp4@50% 40%", "p01.webp@50% 45%"] },
    proyecto: { title: ["Character", "Brand Lab"], sub: "Personajes con historia para marcas y reels. @character.brand.lab", imgs: ["p00.webp", "p02.webp", "p06.webp"] },
    workflow: { title: "De la idea al reel", steps: [["Idea", "p09.webp@50% 40%"], ["Personaje", "p08.webp"], ["Mundo", "p07.webp@50% 55%"], ["Reel", "p10.webp"]] },
    herramientas: { title: "¿Con qué crea Sylvie?", tools: [], slab: "p11.webp" },
    construccion: { title: "Taller Avatar", sub: "Clases de IA para crear tu avatar", url: "talleravatar.aibymel.site", imgs: ["p03.webp", "p06.webp", "p08.webp", "p10.webp"] } },
  { id: "jennifer", cut: "jennifer", first: "Jennifer", last: ["Salazar Duke"], ig: "@jennifersalazarduke", role: ["AI Systems", "Architect"],
    shot: { h: 850, r: 804 / 729 },
    fotos: { title: "En escena", sub: "Conferencista en FX Expo, Innovatech y AI After Hours.", imgs: ["p03.webp@50% 50%", "escena.mp4@50% 50%", "p08.webp@50% 45%"] },
    proyecto: { title: ["Claude,", "explicado"], sub: "Serie con Relevo Academy: cómo usar más del 10% de lo que hace Claude.", imgs: ["p12.webp", "p13.webp", "p14.webp"] },
    workflow: { title: "Sus sistemas de trabajo", steps: [["Mapa", "p16.webp@50% 45%"], ["Construye", "p11.webp@50% 45%"], ["Agente", "p20.webp@85% 75%"], ["Comparte", "p07.webp@30% 50%"]] },
    herramientas: { title: "¿Con qué construye?", tools: [], slab: "p14.webp@50% 30%" },
    construccion: { title: "Akdara Labs", sub: "Inteligencia que permanece. Hoy construye Musa", imgs: ["p23.webp@50% 45%", "p20.webp@85% 70%", "p11.webp@50% 45%", "p16.webp@50% 70%"] } },
  { id: "daniel", cut: "daniel", first: "Daniel", last: ["Domínguez"], ig: "@braina.ia", role: ["AI Sales", "Strategist"],
    shot: { h: 850, r: 797 / 707 },
    fit: true,
    fotos: { title: "Su idea", sub: "La IA no viene a quitarte el trabajo. Viene a contestar lo que tú no puedes.", imgs: ["idea-1.webp@50% 0%", "idea-2.webp@50% 0%", "idea-3.webp@30% 50%"] },
    proyecto: { title: ["Su oficina", "de agentes"], sub: "Kairos y su equipo de agentes de IA, trabajando en tiempo real. Un proyecto en construcción.", imgs: ["oficina.webp", "agentes.webp", "kairos.webp"] },
    workflow: { title: "Del mensaje al cliente", media: "workflow.webp@38% 50%", how: [["Mensaje", ""], ["Entiende", ""], ["Responde", ""], ["Cliente", ""]] },
    herramientas: { title: "Con qué vende", tools: [["WhatsApp", "Donde vive su agente Ori"], ["Voz IA", "Contesta llamadas fuera de horario"]], slab: "behind-1.webp@50% 50%" },
    construccion: { title: "Braina IA", sub: "Inteligencia que conecta", url: "braina-ia.com", imgs: ["p09.webp", "p04.webp", "p10.webp", "behind-2.webp"] } },
];
