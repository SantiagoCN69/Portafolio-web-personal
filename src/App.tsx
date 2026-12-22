import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiVite,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiFirebase,
  SiPostgresql,
  SiFigma,
  SiWhatsapp,
  SiGooglechrome,
  SiGooglegemini,
  SiPwa,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { FiMail, FiArrowUpRight, FiArrowRight } from "react-icons/fi";

// ─── GitHub icon ──────────────────────────────────────────────────────────────
function GitHubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
    </svg>
  );
}

// ─── Tech icons ───────────────────────────────────────────────────────────────
const TECH_ICONS: Record<string, { icon: IconType; color: string }> = {
  React: { icon: SiReact, color: "#61DAFB" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
  "JavaScript Vanilla": { icon: SiJavascript, color: "#F7DF1E" },
  HTML: { icon: SiHtml5, color: "#E34F26" },
  CSS: { icon: SiCss, color: "#264DE4" },
  Vite: { icon: SiVite, color: "#646CFF" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "Node.js": { icon: SiNodedotjs, color: "#5FA04E" },
  Express: { icon: SiExpress, color: "#FFFFFF" },
  Firebase: { icon: SiFirebase, color: "#F57C00" },
  "Firebase Auth": { icon: SiFirebase, color: "#F57C00" },
  "Firebase Firestore": { icon: SiFirebase, color: "#F57C00" },
  "Firebase Hosting": { icon: SiFirebase, color: "#F57C00" },
  Firestore: { icon: SiFirebase, color: "#F57C00" },
  FCM: { icon: SiFirebase, color: "#F57C00" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169E1" },
  Figma: { icon: SiFigma, color: "#F24E1E" },
  "WhatsApp Business API": { icon: SiWhatsapp, color: "#25D366" },
  "Chrome Extension API": { icon: SiGooglechrome, color: "#4285F4" },
  "Chrome Extensions": { icon: SiGooglechrome, color: "#4285F4" },
  "Gemini API": { icon: SiGooglegemini, color: "#8E75B2" },
  PWA: { icon: SiPwa, color: "#6366F1" },
};

function TechIcon({ label, size = 12, active = false }: { label: string; size?: number; active?: boolean }) {
  const tech = TECH_ICONS[label];
  if (!tech) return null;
  const Icon = tech.icon;
  return (
    <Icon
      size={size}
      color={active ? tech.color : "currentColor"}
      style={{ flexShrink: 0, transition: "color 0.2s ease" }}
    />
  );
}

// ─── Types ────────────────────────────────────────────────────────────────────
interface Project {
  id: string;
  name: string;
  tagline: string;
  problem: string;
  solution: string;
  stack: string[];
  metrics: { label: string; value?: string; icon?: IconType }[];
  accent: string;
  category: "flagship" | "lab";
  siteUrl?: string;
  repoUrl?: string;
  image?: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const PROJECTS: Project[] = [
  {
    id: "anizen",
    name: "AniZen",
    tagline: "PWA · IA · Multi-servidor · Anime streaming",
    problem:
      "Ver anime online implicaba saltar entre sitios lentos, llenos de publicidad agresiva y redirecciones molestas. Sin búsqueda inteligente, sin historial y sin una interfaz pensada para el usuario, encontrar y seguir un anime era más frustrante que disfrutable.",
    solution:
      "PWA construida en JavaScript vanilla, HTML y CSS con 3 servidores de reproducción que operan de forma simultánea y mutuamente para garantizar disponibilidad continua: si uno falla, los otros dos sostienen la experiencia. Noticias de anime actualizadas en todo momento integradas en la app. Firebase Auth para login fácil, Firestore para guardar animes, continuar episodios y gestionar listas personales. IA integrada con Gemini API para recomendaciones y búsqueda inteligente. Instalable como app nativa en cualquier dispositivo.",
    stack: ["JavaScript Vanilla", "HTML", "CSS", "Firebase Auth", "Firebase Firestore", "Firebase Hosting", "Gemini API", "PWA", "3 Servidores"],
    metrics: [
      { label: "Servidores activos", value: "×3" },
    ],
    accent: "#c4b5f0",
    category: "flagship",
    siteUrl: "https://ani.zenlite.workers.dev/",
    repoUrl: "https://github.com/SantiagoCN69/Anime-FLV-LITE",
    image: "/webs-caps/anizen.png",
  },
  {
    id: "smaguiett",
    name: "SmaguieTT",
    tagline: "E-commerce · Firestore · Funnel WhatsApp",
    problem:
      "Negocio local con ventas 100% presenciales y catálogo disperso en imágenes de WhatsApp. El 70% de leads se perdía por fricción en el proceso de compra y ausencia de canal digital estructurado.",
    solution:
      "E-commerce con catálogo dinámico en Firestore con actualizaciones en tiempo real, carrito persistente y checkout optimizado con deeplink directo a WhatsApp Business con mensaje preformateado. Panel de administración sin código para gestión autónoma del negocio.",
    stack: ["JavaScript", "Firebase Firestore", "Firebase Hosting", "WhatsApp Business API", "Tailwind CSS"],
    metrics: [
      { label: "Productos activos", value: "120+" },
    ],
    accent: "#f0a8bf",
    category: "flagship",
    siteUrl: "https://smaguiett.netlify.app/",
    repoUrl: "https://github.com/SantiagoCN69/SmaguieTT",
    image: "/webs-caps/smaguiett.png",
  },
  {
    id: "nouri",
    name: "Nouri",
    tagline: "Proyecto de clase · Marca · Anti-desperdicio alimentario",
    problem:
      "En Colombia se desperdicia el 34% de los alimentos producidos. El problema empieza en casa: nadie lleva registro de lo que tiene en su despensa ni sabe cuándo vence. Cuando se dan cuenta, ya es tarde.",
    solution:
      "Página de marca para Nouri, una app que permite registrar alimentos con su fecha de vencimiento y recibe alertas antes de que se pierdan. La landing comunica la propuesta con una narrativa emocional clara: cada alimento guardado es dinero y planeta salvado. Construida con TypeScript para garantizar la integridad del contenido dinámico y diseñada en Figma con identidad visual propia.",
    stack: ["TypeScript", "HTML", "CSS", "Figma", "Diseño de marca", "UX Writing"],
    metrics: [
      { label: "Prototipo en Figma", icon: SiFigma },
    ],
    accent: "#8fc7f0",
    category: "flagship",
    siteUrl: "https://nourioficial.netlify.app/",
    repoUrl: "https://github.com/SantiagoCN69/NouriApp",
    image: "/webs-caps/nouri.png",
  },
  {
    id: "nexverse",
    name: "NexVerse",
    tagline: "Sitio web · Descubrimiento · Diversión",
    problem:
      "Internet está lleno de sitios web curiosos, raros y divertidos que nadie conoce porque los algoritmos solo muestran lo popular. Descubrirlos no tenía un lugar dedicado.",
    solution:
      "Sitio web sencillo para descubrir páginas web divertidas, diferentes e inesperadas. Cada visita lleva a un lugar nuevo. Sin algoritmos, sin historial, solo exploración aleatoria y curiosidad.",
    stack: ["JavaScript", "HTML", "CSS"],
    metrics: [
      { label: "Sitios curados", value: "100+" },
      { label: "Dependencias", value: "Cero" },
      { label: "Sorpresa", value: "100%" },
    ],
    accent: "#f0b27a",
    category: "flagship",
    siteUrl: "https://nexverse.netlify.app/",
    image: "/webs-caps/nexverse.png",
  },
  {
    id: "anizen-research",
    name: "AniZen Research",
    tagline: "Investigación UX · IA · Streaming Anime · Universidad",
    problem:
      "El ecosistema del streaming de anime está fragmentado: Crunchyroll especializa pero tiene restricciones de licenciamiento, Netflix personaliza pero fragmenta catálogos, y webs abiertas ofrecen acceso pero carecen de seguridad y estabilidad. La audiencia universitaria (93.4% estudiantes, 84.7% jóvenes 17-25 años) busca descubrimiento inteligente, continuidad sin fricción y biblioteca personal, pero ninguna plataforma satisface todas estas necesidades simultáneamente.",
    solution:
      "Investigación académica completa sobre hábitos de consumo de anime en población universitaria de Cartagena (n=350). Análisis comparativo de 3 modelos de streaming (Crunchyroll, Netflix, webs abiertas) que reveló 4 arquetipos de usuario: El Explorador, El Seguidor, El Organizador y El Casual. Traducción de hallazgos en producto: centralización de catálogo/reproducción/seguimiento, biblioteca personal con estados (viendo/completado/pendiente/favorito), filtros específicos (género/año/estudio) y funciones de IA para búsqueda contextual, historial conectado, lenguaje natural y afinidad narrativa. AniZen convierte dispersión en centralización, seguimiento en biblioteca y búsqueda en descubrimiento.",
    stack: ["UX Research", "Data Analysis", "User Personas", "Gemini API", "Firebase", "React", "Node.js", "IA Recomendaciones", "UX Writing", "Design Systems"],
    metrics: [
      { label: "Proyecto de investigación", value: "Completa" },
    ],
    accent: "#d0a8f0",
    category: "flagship",
    siteUrl: "https://investigacion-ani.zenlite.workers.dev/",
    repoUrl: "https://github.com/SantiagoCN69/Anime-FLV-LITE",
    image: "/webs-caps/anizensearch.png",
  },
  {
    id: "wa-black",
    name: "WhatsApp Web Black Pure",
    tagline: "Rediseño visual · CSS · Tema oscuro puro",
    problem:
      "WhatsApp Web tiene un modo oscuro oficial con grises apagados y colores inconsistentes que no satisfacen a quienes quieren una experiencia visual realmente limpia y oscura.",
    solution:
      "Extensión que inyecta CSS personalizado sobre WhatsApp Web para cambiar completamente la paleta de colores: negro puro de fondo, textos de alto contraste y acentos rediseñados. Mejora visual inmediata sin tocar ningún dato ni funcionalidad de la app.",
    stack: ["CSS", "JavaScript", "Chrome Extension API"],
    metrics: [],
    accent: "#9fe0b8",
    category: "lab",
    repoUrl: "https://github.com/SantiagoCN69/Extencion-WP-WEB-Black-pure",
    image: "/extenciones-caps/whatsapp.png",
  },
  {
    id: "academusoft",
    name: "Extensión Academusoft",
    tagline: "Rediseño UI · CSS · Plataforma universitaria",
    problem:
      "La plataforma académica de la Universidad del Tolima tiene una interfaz visual anticuada, poco intuitiva y visualmente pesada que dificulta el uso diario de los estudiantes.",
    solution:
      "Extensión que inyecta CSS sobre Academusoft para transformar su apariencia en una versión moderna, limpia y más usable. Mismo sistema, mismos datos, diferente experiencia visual. Sin modificar el backend ni la funcionalidad original.",
    stack: ["CSS", "JavaScript", "Chrome Extension API"],
    metrics: [],
    accent: "#f0c25e",
    category: "lab",
    repoUrl: "https://github.com/SantiagoCN69/Extencion-Academusoft",
    image: "/extenciones-caps/academusoft.png",
  },
];

const SKILLS = {
  Frontend: ["React", "TypeScript", "JavaScript", "Vite", "Tailwind CSS"],
  Backend: ["Node.js", "Express", "REST API", "Firebase"],
  "Cloud / DB": ["Firestore", "Firebase Hosting", "FCM", "PostgreSQL"],
  Diseño: ["Figma", "UX/UI", "Design Systems", "Accesibilidad WCAG"],
  "DOM & Scripts": ["MutationObserver", "Chrome Extensions", "CSS Injection", "PWA"],
};

const SKILL_ENTRIES = Object.entries(SKILLS);

// ─── Reveal on scroll ─────────────────────────────────────────────────────────
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("is-visible");
            io.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

// ─── Media query hook ─────────────────────────────────────────────────────────
function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

// ─── Spotlight hover (CSS vars --mx/--my) ─────────────────────────────────────
function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const onMouseMove = (e: React.MouseEvent<T>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };
  return { ref, onMouseMove };
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Proyectos", href: "#projects" },
    { label: "Laboratorio", href: "#lab" },
    { label: "Animación", href: "#motion" },
    { label: "Stack", href: "#stack" },
    { label: "Contacto", href: "#contact" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(7,7,13,0.75)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
      }}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#hero"
          className="font-display font-bold text-base tracking-tight"
          style={{ color: "var(--foreground)" }}
          aria-label="Ir al inicio"
        >
          SCN<span style={{ color: "var(--primary)" }}>.dev</span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="nav-link font-mono text-[11px] tracking-widest uppercase"
              style={{ color: "var(--muted-foreground)" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="font-mono text-[11px] tracking-widest uppercase px-4 py-2 rounded-full transition-all duration-200"
            style={{
              background: "var(--foreground)",
              color: "var(--background)",
              fontWeight: 500,
            }}
          >
            Hablemos
          </a>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-5 h-px transition-all duration-200"
              style={{
                background: "var(--foreground)",
                transform:
                  menuOpen && i === 0
                    ? "translateY(6px) rotate(45deg)"
                    : menuOpen && i === 2
                    ? "translateY(-6px) rotate(-45deg)"
                    : menuOpen && i === 1
                    ? "scaleX(0)"
                    : "none",
              }}
            />
          ))}
        </button>
      </nav>

      {menuOpen && (
        <div
          className="md:hidden px-6 pb-6 flex flex-col gap-5"
          style={{ background: "rgba(7,7,13,0.95)", backdropFilter: "blur(16px)", borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-mono text-xs tracking-widest uppercase"
              style={{ color: "var(--muted-foreground)" }}
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

// ─── Typing effect ─────────────────────────────────────────────────────────────
function TypedText({ texts }: { texts: string[] }) {
  const [displayed, setDisplayed] = useState("");
  const [textIdx, setTextIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), 55);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2400);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), 28);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setTextIdx((i) => (i + 1) % texts.length);
    }

    setDisplayed(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, textIdx, texts]);

  return (
    <span>
      {displayed}
      <span className="cursor-blink" style={{ color: "var(--primary)" }}>
        _
      </span>
    </span>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid" style={{ maskImage: "radial-gradient(ellipse 75% 65% at 50% 40%, black 30%, transparent 75%)", WebkitMaskImage: "radial-gradient(ellipse 75% 65% at 50% 40%, black 30%, transparent 75%)" }} />
      <div
        className="absolute top-1/4 -left-48 w-[560px] h-[560px] rounded-full animate-float-slow pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(61,139,255,0.16) 0%, transparent 65%)", filter: "blur(40px)" }}
      />
      <div
        className="absolute bottom-0 -right-48 w-[480px] h-[480px] rounded-full animate-float-slower pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(34,211,238,0.10) 0%, transparent 65%)", filter: "blur(50px)" }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
        style={{ background: "linear-gradient(to top, var(--background), transparent)" }}
      />

      <div className="relative max-w-6xl mx-auto px-6 pt-32 pb-24 w-full">
        {/* Headline */}
        <h1
          id="hero-heading"
          className="font-display font-bold leading-[0.95] mb-6 animate-hero-up"
          style={{
            fontSize: "clamp(3rem, 10vw, 8.5rem)",
            letterSpacing: "-0.04em",
            animationDelay: "0.08s",
          }}
        >
          Santiago
          <br />
          <span style={{ color: "var(--primary)" }}>Cardona</span>
          <span style={{ color: "var(--muted-foreground)" }}> Nossa.</span>
        </h1>

        {/* Subhead */}
        <p
          className="text-base md:text-lg mb-4 animate-hero-up leading-relaxed"
          style={{
            color: "var(--muted-foreground)",
            maxWidth: "56ch",
            animationDelay: "0.18s",
          }}
        >
          Diseño interactivo + full stack.{" "}
          <span style={{ color: "var(--foreground)" }}>
            Construyo interfaces que las personas entienden y código que los sistemas escalan.
          </span>
        </p>

        {/* Typed roles */}
        <p
          className="font-mono text-sm md:text-base mb-10 animate-hero-up"
          style={{ color: "var(--muted-foreground)", animationDelay: "0.26s", minHeight: "1.6rem" }}
        >
          <TypedText
            texts={[
              "Estudiante · Diseño Interactivo, Univ. del Tolima",
              "Técnico en Sistemas · SENA",
              "Developer → React · Node.js · Firebase",
              "UX/UI · Figma · Design Systems",
              "Builder de productos que resuelven problemas reales",
            ]}
          />
        </p>

        {/* CTAs */}
        <div
          className="flex flex-wrap items-center gap-4 animate-hero-up"
          style={{ animationDelay: "0.36s" }}
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase px-7 py-3.5 rounded-full font-medium transition-all duration-300"
            style={{
              background: "var(--foreground)",
              color: "var(--background)",
            }}
          >
            Ver proyectos
            <FiArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase px-7 py-3.5 rounded-full transition-all duration-300"
            style={{ border: "1px solid var(--border)", color: "var(--foreground)", background: "rgba(255,255,255,0.02)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.3)";
              (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
            }}
          >
            Contactar
            <FiArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

      </div>

    </section>
  );
}

// ─── Section helpers ──────────────────────────────────────────────────────────
function SectionHeader({ title, description }: { title: React.ReactNode; description?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="reveal mb-14 md:mb-16">
      <h2
        className="font-display font-bold leading-[1.02]"
        style={{ fontSize: "clamp(2rem, 5vw, 3.6rem)", letterSpacing: "-0.03em" }}
      >
        {title}
      </h2>
      {description && (
        <p className="text-sm md:text-base leading-relaxed mt-5" style={{ color: "var(--muted-foreground)", maxWidth: "56ch" }}>
          {description}
        </p>
      )}
    </div>
  );
}

// ─── Projects 3D Carousel ────────────────────────────────────────────────────
function Projects() {
  const projects = PROJECTS.filter((p) => p.category === "flagship");
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const revealRef = useReveal<HTMLDivElement>();
  const n = projects.length;

  const go = (i: number) => setActive(((i % n) + n) % n);

  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-24 md:py-32">
      <SectionHeader
        title={<>Proyectos que resuelven<br /><span style={{ color: "var(--primary)" }}>problemas reales.</span></>}
        description="Haz clic en las tarjetas laterales para rotar el carrusel."
      />

      <div ref={revealRef} className="reveal" style={{ transitionDelay: "0.1s" }}>
        <div className="relative" style={{ perspective: "1400px" }}>
          {/* Stage */}
          <div className="relative mx-auto" style={{ height: isMobile ? "640px" : "500px" }}>
            {projects.map((p, i) => {
              let off = i - active;
              if (off > n / 2) off -= n;
              if (off < -n / 2) off += n;
              const abs = Math.abs(off);
              const isActive = off === 0;

              return (
                <div
                  key={p.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    if (isActive && p.siteUrl) {
                      window.open(p.siteUrl, "_blank", "noopener,noreferrer");
                    } else if (isActive && p.repoUrl) {
                      window.open(p.repoUrl, "_blank", "noopener,noreferrer");
                    } else {
                      go(i);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      if (isActive && p.siteUrl) {
                        window.open(p.siteUrl, "_blank", "noopener,noreferrer");
                      } else if (isActive && p.repoUrl) {
                        window.open(p.repoUrl, "_blank", "noopener,noreferrer");
                      } else {
                        go(i);
                      }
                    }
                  }}
                  aria-label={`Ver ${p.name}`}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  className="absolute left-1/2 top-1/2 block focus:outline-none"
                  style={{
                    width: isMobile ? "min(480px, 84vw)" : "min(820px, 92vw)",
                    transform: isMobile
                      ? `translate(-50%, -50%) translateY(calc(${off} * 100%)) translateZ(${-abs * 120}px) rotateX(${off * 32}deg) scale(${(isActive ? 1 : 1 - abs * 0.3) * (hovered === i && !isActive ? 1.14 : 1)})`
                      : `translate(-50%, -50%) translateX(calc(${off} * 92%)) translateZ(${-abs * 150}px) rotateY(${off * -42}deg) scale(${(isActive ? 1 : 1 - abs * 0.3) * (hovered === i && !isActive ? 1.14 : 1)})`,
                    transformStyle: "preserve-3d",
                    zIndex: isActive ? 60 : hovered === i ? 55 : 50 - abs,
                    opacity: abs > 1 ? 0 : 1 - abs * 0.12,
                    pointerEvents: abs > 1 ? "none" : "auto",
                    cursor: "pointer",
                    transition: "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease",
                  }}
                >
                  <div
                    className="relative w-full rounded-2xl overflow-hidden transition-all duration-500"
                    style={{
                      aspectRatio: "2.056 / 1",
                      background: "var(--card)",
                      boxShadow: isActive
                        ? `0 14px 44px -22px ${p.accent}30`
                        : "0 6px 24px -16px rgba(0,0,0,0.5)",
                    }}
                  >
                    {p.image && (
                      <img
                        src={p.image}
                        alt={`Captura de ${p.name}`}
                        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out"
                        style={{ transform: isActive ? "scale(1.04)" : "scale(1)" }}
                        loading="lazy"
                      />
                    )}

                    {/* Dark overlay on side cards */}
                    <div
                      className="absolute inset-0 pointer-events-none transition-opacity duration-500"
                      style={{ background: "rgba(7,7,13,0.55)", opacity: isActive ? 0 : hovered === i ? 0.28 : 1 }}
                    />

                    {/* Bottom gradient */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{ background: "linear-gradient(to top, rgba(7,7,13,0.9) 0%, rgba(7,7,13,0.25) 42%, transparent 68%)" }}
                    />

                    {/* Bottom row: GitHub left · tech badges right */}
                    <div className="absolute bottom-0 inset-x-0 flex items-end justify-between gap-3 p-4">
                      {p.repoUrl ? (
                        <a
                          href={p.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Código de ${p.name}`}
                          className="flex items-center justify-center w-9 h-9 rounded-full flex-shrink-0 transition-all duration-300"
                          style={{
                            background: "rgba(7,7,13,0.72)",
                            backdropFilter: "blur(8px)",
                            border: `1px solid ${p.accent}55`,
                            color: p.accent,
                          }}
                        >
                          <GitHubIcon size={15} />
                        </a>
                      ) : (
                        <span className="w-9 h-9 flex-shrink-0" />
                      )}
                      <div className="hidden md:flex flex-wrap gap-1.5 justify-end">
                        {p.stack.slice(0, 4).map((s) => (
                          <span
                            key={s}
                            className="skill-tag"
                            style={{ fontSize: "0.6rem", padding: "3px 9px", background: "rgba(7,7,13,0.72)", backdropFilter: "blur(8px)" }}
                          >
                            <TechIcon label={s} size={10} active={isActive} />
                            {s}
                          </span>
                        ))}
                        {p.stack.length > 4 && (
                          <span
                            className="skill-tag"
                            style={{ fontSize: "0.6rem", padding: "3px 9px", background: "rgba(7,7,13,0.72)", backdropFilter: "blur(8px)" }}
                          >
                            +{p.stack.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── UI Lab ───────────────────────────────────────────────────────────────────
function Lab() {
  const lab = PROJECTS.filter((p) => p.category === "lab");
  const ref = useReveal<HTMLDivElement>();

  return (
    <section
      id="lab"
      className="relative"
      style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      aria-labelledby="lab-heading"
    >
      <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <SectionHeader
          title={<>DOM manipulation &<br /><span style={{ color: "var(--primary)" }}>soluciones de usabilidad.</span></>}
          description="Extensiones e inyecciones CSS/JS que demuestran comprensión profunda del DOM, las APIs del navegador y el diseño de UX como intervención quirúrgica."
        />
        <div ref={ref} className="reveal grid md:grid-cols-2 gap-5" style={{ transitionDelay: "0.1s" }}>
          {lab.map((p) => (
            <LabCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function LabCard({ project }: { project: Project }) {
  const { ref, onMouseMove } = useSpotlight<HTMLDivElement>();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="spotlight-card rounded-2xl overflow-hidden transition-all duration-500"
      style={{
        background: "var(--card)",
        border: `1px solid ${hovered ? project.accent + "55" : "rgba(255,255,255,0.08)"}`,
        transform: hovered ? "translateY(-4px)" : "none",
        ["--spotlight-color" as string]: project.accent + "1f",
      }}
    >
      {project.image && (
        <div className="relative overflow-hidden">
          <img
            src={project.image}
            alt={`Captura de ${project.name}`}
            className="w-full h-auto block transition-transform duration-700"
            style={{ transform: hovered ? "scale(1.03)" : "scale(1)" }}
            loading="lazy"
          />
          <div className="absolute inset-0" style={{ background: `linear-gradient(to top, var(--card) 20%, transparent 60%)` }} />
        </div>
      )}
      <div className="p-6 relative z-10">
        <p className="font-mono text-[10px] tracking-[0.2em] uppercase mb-2" style={{ color: project.accent }}>{project.tagline}</p>
        <h3 className="font-display font-bold text-xl mb-3" style={{ letterSpacing: "-0.01em" }}>{project.name}</h3>
        <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--secondary-foreground)" }}>
          {project.solution.slice(0, 180)}…
        </p>
        <div className="flex flex-wrap gap-2 mb-5">
          {project.stack.slice(0, 4).map((s) => (
            <span key={s} className="skill-tag">
              <TechIcon label={s} size={11} active={hovered} />
              {s}
            </span>
          ))}
        </div>
        {(project.siteUrl || project.repoUrl) && (
          <div className="flex gap-2">
            {project.siteUrl && (
              <a
                href={project.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase px-4 py-2 rounded-full transition-all duration-300"
                style={{ background: project.accent, color: "#0a0a14", fontWeight: 500 }}
              >
                Probar <FiArrowUpRight size={11} />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase px-4 py-2 rounded-full transition-all duration-300"
                style={{ border: "1px solid var(--border)", color: "var(--muted-foreground)" }}
              >
                <GitHubIcon size={11} /> Código
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Motion / Animation ───────────────────────────────────────────────────────
interface Animation {
  id: string;
  title: string;
  description: string;
  gif?: string;
  video?: string;
  accent: string;
  tool: string;
}

const ANIMATIONS: Animation[] = [
  {
    id: "motion-01",
    title: "Baile",
    description:
      "Pieza de rotoscopia: trazado fotograma a fotograma sobre video de referencia.",
    gif: "/animaciones-gifs/baile.gif",
    accent: "#c4b5f0",
    tool: "Rotoscopia",
  },
  {
    id: "motion-02",
    title: "Pokémon",
    description:
      "Pieza de animación tradicional creada frame a frame.",
    gif: "/animaciones-gifs/pokemon.gif",
    accent: "#f0a8bf",
    tool: "Animación tradicional",
  },
  {
    id: "motion-03",
    title: "Pokémon con fondo",
    description:
      "Pokémon corriendo con fondo ambiente animado en Animated.",
    gif: "/animaciones-gifs/pokemon-con-fondo.gif",
    accent: "#8fc7f0",
    tool: "Animated",
  },
  {
    id: "motion-04",
    title: "Jueves de Sushi",
    description:
      "Video promocional animado para evento de sushi con estilo motion design moderno.",
    gif: "/animaciones-gifs/jueves de sushi.gif",
    accent: "#f0a8e0",
    tool: "After Effects",
  },
];

function AnimationCard({ animation }: { animation: Animation }) {
  const { ref, onMouseMove } = useSpotlight<HTMLDivElement>();
  const [hovered, setHovered] = useState(false);
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  return (
    <>
      <div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="spotlight-card rounded-2xl overflow-hidden transition-all duration-500"
        style={{
          background: "var(--card)",
          border: `1px solid ${hovered ? animation.accent + "55" : "rgba(255,255,255,0.08)"}`,
          transform: hovered ? "translateY(-4px)" : "none",
          ["--spotlight-color" as string]: animation.accent + "1f",
        }}
      >
        <div
          className="w-full overflow-hidden"
          style={{ aspectRatio: "16 / 9", background: "#000", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
        >
          {animation.video ? (
            <video
              src={animation.video}
              className="w-full h-full object-contain"
              controls
              preload="metadata"
            />
          ) : animation.gif ? (
            <img
              src={animation.gif}
              alt={animation.title}
              className="w-full h-full object-contain cursor-zoom-in"
              loading="lazy"
              onClick={() => setLightbox(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: "var(--muted-foreground)", border: "1px dashed var(--border)" }}>
              GIF próximamente
            </div>
          )}
        </div>
        <div className="p-6 relative z-10">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase mb-2" style={{ color: animation.accent }}>{animation.tool}</p>
          <h3 className="font-display font-bold text-xl mb-2" style={{ letterSpacing: "-0.01em" }}>{animation.title}</h3>
          <p className="text-sm leading-relaxed" style={{ color: "var(--secondary-foreground)" }}>{animation.description}</p>
        </div>
      </div>

      {lightbox && animation.gif && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-6"
          style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(8px)" }}
          onClick={() => setLightbox(false)}
          role="dialog"
          aria-modal="true"
          aria-label={animation.title}
        >
          <button
            className="absolute top-5 right-5 font-mono text-sm px-3 py-2 rounded-full transition-colors duration-200"
            style={{ color: "var(--muted-foreground)", border: "1px solid var(--border)", background: "rgba(255,255,255,0.03)" }}
            onClick={() => setLightbox(false)}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--foreground)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--muted-foreground)")}
            aria-label="Cerrar"
          >
            ✕
          </button>
          <figure className="flex flex-col items-center gap-4 max-w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={animation.gif}
              alt={animation.title}
              className="max-w-full max-h-[80vh] object-contain rounded-xl"
              style={{ border: `1px solid ${animation.accent}55` }}
            />
            <figcaption className="font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: animation.accent }}>
              {animation.title} · {animation.tool}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}

function Motion() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="motion" className="max-w-6xl mx-auto px-6 py-24 md:py-32" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }} aria-labelledby="motion-heading">
      <SectionHeader
        title={<>Animación &<br /><span style={{ color: "var(--primary)" }}>rotoscopia.</span></>}
        description="Piezas de animación tradicional y rotoscopia creadas frame a frame. Haz clic para ver en grande."
      />
      <div ref={ref} className="reveal grid md:grid-cols-2 gap-5" style={{ transitionDelay: "0.1s" }}>
        {ANIMATIONS.map((a) => (
          <AnimationCard key={a.id} animation={a} />
        ))}
      </div>
    </section>
  );
}

// ─── Stack ────────────────────────────────────────────────────────────────────
function Stack() {
  const ref = useReveal<HTMLDivElement>();
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="stack" className="max-w-6xl mx-auto px-6 py-24 md:py-32" aria-labelledby="stack-heading">
      <SectionHeader
        title={<>Herramientas que<br /><span style={{ color: "var(--primary)" }}>uso.</span></>}
        description="Combino criterio de diseño (Figma, sistemas de diseño, accesibilidad WCAG) con ingeniería de software para construir productos que rinden bajo presión de usuarios reales."
      />
      <div ref={ref} className="reveal grid md:grid-cols-2 lg:grid-cols-3 gap-4" style={{ transitionDelay: "0.1s" }}>
        {SKILL_ENTRIES.map(([category, items]) => (
          <div
            key={category}
            className="rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
            style={{ background: "var(--card)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase mb-5" style={{ color: "var(--muted-foreground)" }}>{category}</p>
            <div className="flex flex-wrap gap-2">
              {items.map((s) => (
                <span
                  key={s}
                  className="skill-tag"
                  style={{ color: hoveredSkill === s ? "var(--foreground)" : undefined }}
                  onMouseEnter={() => setHoveredSkill(s)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  <TechIcon label={s} size={12} active={hoveredSkill === s} />
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  const facts = [
    { label: "Formación", value: "Diseño Interactivo · Univ. del Tolima" },
    { label: "Certificación", value: "Técnico en Sistemas · SENA" },
    { label: "Ubicación", value: "Ibagué, Colombia" },
    { label: "Modalidad", value: "Remoto · Freelance · Colaboraciones" },
  ];
  const ref = useReveal<HTMLDivElement>();

  return (
    <section style={{ borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <div ref={ref} className="reveal max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase mb-6" style={{ color: "var(--primary)" }}>
              Sobre mí
            </p>
            <p className="font-display font-bold leading-[1.15]" style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", letterSpacing: "-0.02em" }}>
              Estudiante de Diseño Interactivo que construye productos web{" "}
              <span style={{ color: "var(--primary)" }}>de punta a punta:</span> del diseño en Figma al despliegue en producción.
            </p>
          </div>
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {facts.map((f) => (
              <div
                key={f.label}
                className="rounded-xl p-4 transition-colors duration-300"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <p className="font-mono text-[9px] tracking-[0.18em] uppercase mb-2" style={{ color: "var(--muted-foreground)" }}>{f.label}</p>
                <p className="text-sm font-medium leading-snug">{f.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact form ─────────────────────────────────────────────────────────────
type FormStatus = "idle" | "submitting" | "success" | "error";

function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [focused, setFocused] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const fieldStyle = (name: string): React.CSSProperties => ({
    width: "100%",
    background: "rgba(255,255,255,0.03)",
    border: `1px solid ${focused === name ? "var(--primary)" : "rgba(255,255,255,0.09)"}`,
    borderRadius: "12px",
    color: "var(--foreground)",
    fontFamily: "var(--font-sans)",
    fontSize: "0.9rem",
    padding: "13px 16px",
    outline: "none",
    transition: "border-color 0.2s, background 0.2s",
    resize: "none",
  });

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "var(--font-mono)",
    fontSize: "0.62rem",
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: "var(--muted-foreground)",
    marginBottom: "7px",
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch("https://formspree.io/f/xjyvvqdy", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        const json = await res.json().catch(() => ({}));
        setErrorMsg(json?.errors?.[0]?.message ?? "Algo salió mal. Inténtalo de nuevo.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("No se pudo enviar. Revisa tu conexión.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className="flex flex-col items-start gap-4 p-8 rounded-2xl"
        style={{ border: "1px solid rgba(61,139,255,0.4)", background: "var(--card)" }}
      >
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: "var(--primary)" }}>
          Mensaje enviado
        </span>
        <p className="font-display font-semibold text-2xl" style={{ letterSpacing: "-0.02em" }}>
          Gracias por escribir.
          <br />
          <span style={{ color: "var(--primary)" }}>Te respondo pronto.</span>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label htmlFor="name" style={labelStyle}>Nombre</label>
        <input
          id="name" type="text" name="name" required placeholder="Tu nombre"
          style={fieldStyle("name")}
          onFocus={() => setFocused("name")} onBlur={() => setFocused(null)}
        />
      </div>
      <div>
        <label htmlFor="email" style={labelStyle}>Email</label>
        <input
          id="email" type="email" name="email" required placeholder="tu@email.com"
          style={fieldStyle("email")}
          onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
        />
      </div>
      <div>
        <label htmlFor="subject" style={labelStyle}>Asunto</label>
        <input
          id="subject" type="text" name="subject" placeholder="¿En qué puedo ayudarte?"
          style={fieldStyle("subject")}
          onFocus={() => setFocused("subject")} onBlur={() => setFocused(null)}
        />
      </div>
      <div>
        <label htmlFor="message" style={labelStyle}>Mensaje</label>
        <textarea
          id="message" name="message" required rows={5}
          placeholder="Cuéntame sobre tu proyecto..."
          style={fieldStyle("message")}
          onFocus={() => setFocused("message")} onBlur={() => setFocused(null)}
        />
      </div>

      {status === "error" && (
        <p className="font-mono text-xs" style={{ color: "#f0a49a" }}>{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group inline-flex items-center justify-center gap-2 font-mono text-xs tracking-widest uppercase px-7 py-3.5 rounded-full font-medium transition-all duration-300 self-start"
        style={{
          background: "var(--foreground)",
          color: "var(--background)",
          opacity: status === "submitting" ? 0.6 : 1,
          cursor: status === "submitting" ? "not-allowed" : "pointer",
        }}
      >
        {status === "submitting" ? "Enviando..." : "Enviar mensaje"}
        <FiArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    </form>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const links = [
    { label: "GitHub", handle: "@SantiagoCN69", href: "https://github.com/SantiagoCN69", icon: <GitHubIcon size={18} /> },
    { label: "LinkedIn", handle: "Santiago Cardona Nossa", href: "https://www.linkedin.com/in/santiago-cardona-nossa/", icon: <FaLinkedin size={18} /> },
    { label: "Email", handle: "santiagocn08@gmail.com", href: "mailto:santiagocn08@gmail.com", icon: <FiMail size={18} /> },
  ];
  const ref = useReveal<HTMLDivElement>();

  return (
    <section
      id="contact"
      className="relative overflow-hidden"
      style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      aria-labelledby="contact-heading"
    >
      {/* Ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(61,139,255,0.12) 0%, transparent 65%)", filter: "blur(40px)" }}
      />
      <div ref={ref} className="reveal relative max-w-6xl mx-auto px-6 py-24 md:py-32">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — headline + links */}
          <div>
            <h2
              id="contact-heading"
              className="font-display font-bold leading-[0.98] mb-6"
              style={{ fontSize: "clamp(2.8rem, 7vw, 5rem)", letterSpacing: "-0.04em" }}
            >
              Construyamos
              <br />
              <span style={{ color: "var(--primary)" }}>algo juntos.</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed mb-10" style={{ color: "var(--muted-foreground)", maxWidth: "40ch" }}>
              Disponible para proyectos freelance, colaboraciones y prácticas.{" "}
              <span style={{ color: "var(--foreground)" }}>Respuesta en menos de 24 horas.</span>
            </p>
            <div className="space-y-3">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-4 rounded-xl transition-all duration-300"
                  style={{ border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.02)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(61,139,255,0.5)";
                    (e.currentTarget as HTMLElement).style.background = "rgba(61,139,255,0.06)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
                  }}
                >
                  <div className="flex items-center gap-3.5">
                    <span style={{ color: "var(--primary)", display: "flex" }}>{l.icon}</span>
                    <div>
                      <p className="font-mono text-[9px] tracking-[0.18em] uppercase mb-0.5" style={{ color: "var(--muted-foreground)" }}>{l.label}</p>
                      <p className="text-sm font-medium">{l.handle}</p>
                    </div>
                  </div>
                  <FiArrowUpRight size={16} className="transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: "var(--muted-foreground)" }} />
                </a>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="rounded-2xl p-7 md:p-9" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(12px)" }}>
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase mb-7" style={{ color: "var(--muted-foreground)" }}>
              O escríbeme directamente
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--muted-foreground)" }}>
        Santiago Cardona Nossa · Ibagué, Colombia · {new Date().getFullYear()}
      </span>
      <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--muted-foreground)" }}>
        React · Vite · Tailwind CSS v4
      </span>
    </footer>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <div style={{ position: "relative", zIndex: 1 }}>
        <Nav />
        <main>
          <Hero />
          <Projects />
          <Lab />
          <Motion />
          <Stack />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
