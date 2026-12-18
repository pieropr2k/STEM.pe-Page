import { useEffect, useState } from "react";
import { Button, Card, Input, Tag } from "./components/ui.jsx";
import Logo from "./components/Logo.jsx";
import Icon from "./components/Icon.jsx";
import Placeholder from "./components/Placeholder.jsx";
import CaseModal, { CaseImage } from "./components/CaseModal.jsx";
import ProjectsPage from "./components/ProjectsPage.jsx";
import CaseArt from "./components/CaseArt.jsx";
import { steps, faqs, services, capabilities, cases, projects, projectCategories } from "./data.js";

const wrap = "mx-auto w-full max-w-wrap px-5";
const sec = "py-[clamp(48px,8vw,80px)] scroll-mt-[72px]";
const secAlt = "bg-surface border-y border-line";
const gridCards = "grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] items-stretch gap-6";
const grid2 = "grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] items-start gap-x-16 gap-y-10";
const h2Sec = "font-display font-bold text-[length:clamp(26px,4vw,36px)] leading-[1.2]";
const h3Card = "font-display font-semibold text-h3";
const lead = "text-body-lg text-ink-muted";
const linkStrong = "text-body font-semibold";
const iconCls = "inline-flex shrink-0 text-brand-strong";
const label = "text-label font-semibold";

let pendingScroll = null;

function scrollToId(id) {
  // Desde otra página: vuelve al inicio y baja a la sección, sin dejar "#" en la barra
  if (parseRoute().page !== "home") { pendingScroll = id; navigate("/"); return; }
  const el = document.getElementById(id);
  if (!el) { window.scrollTo({ top: 0 }); return; }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: reduce ? "auto" : "smooth" });
}

function Header({ theme, onToggle, page }) {
  const isDark = theme === "dark";
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e) => e.key === "Escape" && setMenu(false);
    const onResize = () => window.innerWidth >= 900 && setMenu(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize); };
  }, [menu]);
  const links = [["#servicios", "Servicios"], ["#casos", "Casos"], ["/proyectos", "Proyectos"], ["#proceso", "Cómo trabajamos"], ["#preguntas", "Preguntas"]];
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ground">
      <div className="mx-auto flex max-w-wrap items-center justify-between gap-4 px-5 py-2.5">
        <a href="#inicio" className="flex items-center gap-3 text-ink no-underline" aria-label="STEM.pe, inicio">
          <Logo size="small" />
          <span className="font-logo text-[26px] leading-none font-bold text-ink">STEM<span className="font-normal">.pe</span></span>
        </a>
        <nav className="hidden items-center gap-7 min-[900px]:flex [&_a]:text-small [&_a]:font-semibold [&_a]:no-underline" aria-label="Principal">
          <a href="#servicios">Servicios</a>
          <a href="#casos">Casos</a>
          <a href="/proyectos" aria-current={page === "projects" ? "page" : undefined} className={page === "projects" ? "!text-ink" : ""}>Proyectos</a>
          <a href="#proceso">Cómo trabajamos</a>
          <a href="#preguntas">Preguntas</a>
        </nav>
        <div className="flex items-center gap-2">
          <button className="inline-flex size-11 cursor-pointer items-center justify-center rounded-md border border-line bg-transparent text-brand-strong hover:bg-surface-raised" onClick={onToggle} aria-label={isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}>
            <Icon name={isDark ? "sun" : "moon"} />
          </button>
          <span className="hidden min-[600px]:inline-flex">
            <Button variant="ghost" size="sm" onClick={() => scrollToId("contacto")}>Agendar diagnóstico</Button>
          </span>
          <button className="inline-flex size-11 cursor-pointer items-center justify-center rounded-md border border-line bg-transparent text-brand-strong hover:bg-surface-raised min-[900px]:hidden" onClick={() => setMenu((v) => !v)} aria-label={menu ? "Cerrar menú" : "Abrir menú"} aria-expanded={menu} aria-controls="menu-movil">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menu ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {menu && (
        <nav id="menu-movil" aria-label="Menú móvil" onClick={() => setMenu(false)} className="absolute inset-x-0 top-full max-h-[calc(100dvh-60px)] animate-stem-fade overflow-y-auto border-b border-line bg-ground px-5 pb-5 shadow-[0_24px_40px_rgba(0,0,0,0.45)] min-[900px]:hidden">
          <ul className="mx-auto flex max-w-wrap list-none flex-col p-0">
            {links.map(([href, text]) => (
              <li key={href} className="border-b border-line">
                <a href={href} className="flex min-h-12 items-center text-body font-semibold text-ink no-underline">{text}</a>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-4 max-w-wrap">
            <Button variant="primary" size="md" className="w-full" onClick={() => scrollToId("contacto")}>Agendar diagnóstico</Button>
          </div>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden py-[clamp(48px,4vw,96px)]">
      <div className="relative mx-auto grid max-w-wrap grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-center gap-12 px-5">
        <div className="flex animate-stem-rise flex-col gap-6 motion-reduce:animate-none">
          <p className={`${label} text-ink-muted`}>Para empresas que siguen copiando datos de un Excel a otro</p>
          <h1 className="font-display font-bold text-[length:clamp(32px,6vw,56px)] leading-[1.1] text-balance">Tu equipo pierde horas en lo que un sistema hace en segundos.</h1>
          <p className={`${lead} max-w-[560px] text-pretty`}>Agentes de IA, automatizaciones y software a medida que se conectan a lo que ya usas y trabajan solos. Sin cambiar tus herramientas.</p>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary" size="new" onClick={() => scrollToId("contacto")}>Quiero mi diagnóstico gratis</Button>
            <Button variant="secondary" size="new" onClick={() => scrollToId("casos")}>Ver proyectos</Button>
          </div>
          <p className="text-small text-ink-muted">30 minutos. Te decimos qué automatizar, qué no y cuánto costaría. Sin compromiso.</p>
        </div>
        <div className="relative animate-stem-rise [animation-delay:.15s] motion-reduce:animate-none">
          <svg className="pointer-events-none absolute -top-6 -right-6 opacity-30" aria-hidden="true" width="264" height="264">
            <defs>
              <pattern id="dots" width="48" height="48" patternUnits="userSpaceOnUse">
                <circle cx="24" cy="24" r="2" fill="var(--brand-strong)" />
              </pattern>
            </defs>
            <rect width="264" height="264" fill="url(#dots)" />
          </svg>
          <div className="relative">
            <Card featured padding="p-8">
              <div className="flex flex-col gap-4">
                <div><Tag>Caso real · Automatización</Tag></div>
                <p className={`${label} text-ink-muted`}>Buscar una licitación (un concurso para ganar un contrato) en Google Sheets</p>
                <p className="font-display font-bold text-[length:clamp(32px,5vw,44px)] leading-[1.1] text-ink">30 min <span className="text-brand-strong">→</span> 10 s</p>
                <a href="#caso-convocatorias" className={linkStrong}>Ver caso</a>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="servicios" className={sec}>
      <div className={`${wrap} flex flex-col gap-10`}>
        <h2 className={h2Sec}>Tres formas de ayudar a tu negocio</h2>
        <div className={gridCards}>
          {services.map((s) => (
            <Card key={s.title} className="h-full">
              <div className="flex flex-col gap-4">
                <span className={iconCls}><Icon name={s.icon} size={36} /></span>
                <h3 className={h3Card}>{s.title}</h3>
                <p className="text-body text-ink-muted">{s.text}</p>
                <p className="text-small text-ink-muted">{s.note}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section id="capacidades" className={`${sec} ${secAlt}`}>
      {/* Versión PC: cuadrícula de 3 columnas; si queda uno suelto en la última fila, va al centro */}
      <div className={`${wrap} hidden flex-col gap-10 lg:flex`}>
        <div className="flex flex-col gap-4">
          <h2 className={h2Sec}>Lo que sabemos hacer</h2>
          <p className={`${lead} max-w-[420px]`}>Lo que hay detrás de cada proyecto, explicado sin jerga.</p>
        </div>
        <div className="grid auto-rows-fr grid-cols-3">
          {capabilities.map((c, i) => {
            const alone = capabilities.length % 3 === 1 && i === capabilities.length - 1;
            const col = alone ? 1 : i % 3;
            const row = Math.floor(i / 3);
            const lastRow = Math.ceil(capabilities.length / 3) - 1;
            // Solo líneas internas (donde se intersecan), sin borde exterior
            const lines = `${col < 2 ? "border-r" : ""} ${alone ? "border-l" : ""} ${row < lastRow ? "border-b" : ""}`;
            return (
              <div
                key={c.title}
                className={`flex flex-col items-center gap-3 border-brand p-8 text-center ${lines} ${(row + col) % 2 ? "bg-surface-raised" : "bg-ground"} ${alone ? "col-start-2" : ""}`}
              >
                <span className={iconCls}><Icon name={c.icon} size={40} /></span>
                <h3 className="font-display font-semibold text-xl leading-[26px]">{c.title}</h3>
                <p className="text-body text-ink-muted">{c.text}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Versión móvil/tablet: sin cambios */}
      <div className={`${wrap} ${grid2} lg:hidden`}>
        <div className="flex flex-col gap-4">
          <h2 className={h2Sec}>Lo que sabemos hacer</h2>
          <p className={`${lead} max-w-[420px]`}>Lo que hay detrás de cada proyecto, explicado sin jerga.</p>
        </div>
        <div className="flex flex-col">
          {capabilities.map((c) => (
            <div key={c.title} className="flex gap-5 border-t border-line py-6 last:border-b">
              <span className={iconCls}><Icon name={c.icon} size={32} /></span>
              <div className="flex flex-col gap-2">
                <h3 className="font-display font-semibold text-xl leading-[26px]">{c.title}</h3>
                <p className="text-body text-ink-muted">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cases() {
  const [openId, setOpenId] = useState(null);
  const current = cases.find((c) => c.id === openId);
  const arrow = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
  return (
    <section id="casos" className={sec}>
      <div className={`${wrap} flex flex-col gap-10`}>
        <div className="flex flex-col gap-3">
          <h2 className={h2Sec}>Casos reales</h2>
          <p className={lead}>Productos que ya construimos.</p>
        </div>
        <div className={gridCards}>
          {cases.map((c) => (
            <div key={c.id} id={c.id} className="flex scroll-mt-[88px] flex-col">
              <Card featured={c.featured} padding="p-0" className="group flex flex-1 flex-col overflow-hidden transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-brand hover:shadow-glow">
                <button type="button" onClick={() => setOpenId(c.id)} aria-label={`Ver más: ${c.title}`} className="relative block aspect-[8/5] w-full cursor-pointer overflow-hidden border-0 border-b border-line bg-ground p-0">
                  <div className="size-full transition-transform duration-500 ease-out group-hover:scale-110"><CaseImage img={c.images[0]} /></div>
                  <span className="absolute inset-0 bg-gradient-to-t from-ground/80 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3"><Tag className="backdrop-blur">{c.tag}</Tag></span>
                  <span className="absolute right-3 bottom-3 inline-flex translate-y-2 items-center gap-2 rounded-pill bg-brand px-4 py-2 text-small font-bold text-on-brand opacity-0 shadow-glow transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 max-lg:translate-y-0 max-lg:opacity-100">
                    {c.images.length} imágenes {arrow}
                  </span>
                </button>
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <h3 className={h3Card}>{c.title}</h3>
                  <p className="text-body text-ink-muted">{c.text}</p>
                  {c.result && (
                    <div className="flex flex-col gap-1 border-t border-line pt-4">
                      <span className={`${label} text-ink-muted`}>Resultado</span>
                      <span className="text-body">Buscar una licitación pasó de <strong>30 minutos</strong> a <strong>10 segundos</strong>.</span>
                    </div>
                  )}
                  {c.note && <p className="text-small text-ink-muted">{c.note}</p>}
                  <Button variant={c.featured ? "primary" : "secondary"} size="md" className="mt-auto w-full" onClick={() => setOpenId(c.id)}>
                    Ver más {arrow}
                  </Button>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
      {current && <CaseModal item={current} onClose={() => setOpenId(null)} onContact={() => { setOpenId(null); setTimeout(() => scrollToId("contacto"), 50); }} />}
    </section>
  );
}

function ProjectsTeaser() {
  return (
    <section id="proyectos" className={sec}>
      <div className={`${wrap} flex flex-col gap-10`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <h2 className={h2Sec}>Proyectos</h2>
            <p className={lead}>Landing pages, aplicaciones web y automatizaciones.</p>
          </div>
          <a href="/proyectos" className="no-underline"><Button variant="primary" size="md" tabIndex={-1}>Ver todos los proyectos →</Button></a>
        </div>
        <div className={gridCards}>
          {projectCategories.map((c) => (
            <a key={c.id} href={`/proyectos/${c.id}`} className="group block text-ink no-underline">
              <Card padding="p-0" className="overflow-hidden transition-[transform,box-shadow,border-color] duration-300 group-hover:-translate-y-1.5 group-hover:border-brand group-hover:shadow-glow">
                <div className="aspect-[8/5] overflow-hidden border-b border-line"><div className="size-full transition-transform duration-500 group-hover:scale-110"><CaseArt name={c.art} /></div></div>
                <div className="flex items-center justify-between gap-3 p-5">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display font-semibold text-xl leading-[26px]">{c.label}</h3>
                    <span className="text-small text-ink-muted">{projects.filter((p) => p.category === c.id).length} proyectos</span>
                  </div>
                  <span className="text-brand-strong transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true">→</span>
                </div>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="proceso" className={`${sec} ${secAlt}`}>
      <div className={`${wrap} ${grid2}`}>
        <div className="flex flex-col gap-4">
          <h2 className={h2Sec}>Cómo trabajamos</h2>
          <p className={`${lead} max-w-[420px]`}>Cuatro pasos. Tú decides en cada uno.</p>
        </div>
        <ol className="flex flex-col">
          {steps.map((s, i) => (
            <li key={s.n} className="flex gap-5">
              <div className="flex shrink-0 flex-col items-center">
                <span className="inline-flex size-11 items-center justify-center rounded-full border-[1.5px] border-brand bg-ground font-display text-lg leading-none font-semibold text-brand-strong">{s.n}</span>
                {i < steps.length - 1 && <span className="my-1 w-px flex-1 bg-line" />}
              </div>
              <div className="flex flex-col gap-1.5 pt-2 pb-8">
                <h3 className="font-display font-semibold text-[22px] leading-7">{s.title}</h3>
                <p className="text-body text-ink-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(-1);
  return (
    <section id="preguntas" className={sec}>
      <div className={`${wrap} ${grid2}`}>
        <h2 className={h2Sec}>Preguntas frecuentes</h2>
        <div className="flex flex-col border-b border-line">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-t border-line">
                <button className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-4 text-left font-sans text-lg leading-[26px] font-semibold text-ink hover:text-brand-strong" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span>{f.q}</span>
                  <span className={iconCls}><Icon name={isOpen ? "minus" : "plus"} /></span>
                </button>
                {isOpen && <p className="pr-10 pb-5 text-body text-ink-muted">{f.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", msg: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Dinos cómo te llamas.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) err.email = "Escribe un correo válido.";
    setErrors(err);
    if (Object.keys(err).length) { setSent(false); return; }
    const body = `Hola, soy ${form.name.trim()} (${form.email.trim()}).\n\n${form.msg.trim() || "Quiero agendar un diagnóstico gratis."}`;
    window.location.href = `mailto:piero.pilco.py@gmail.com?subject=${encodeURIComponent("Diagnóstico gratis · " + form.name.trim())}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field = "min-h-11 w-full rounded-md border bg-ground px-4 text-body text-ink outline-none transition-colors duration-150 placeholder:text-ink-muted/70 focus:border-brand focus:ring-1 focus:ring-brand";
  const checks = ["Qué conviene automatizar", "Qué no vale la pena", "Cuánto costaría y en cuánto tiempo"];

  return (
    <section id="contacto" className="relative scroll-mt-[72px] overflow-hidden border-t border-line bg-brand-tint py-[clamp(56px,9vw,104px)]">
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 -right-24 size-[420px] rounded-full bg-brand opacity-20 blur-3xl" />
      <div className={`${wrap} relative grid items-center gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.05fr]`}>
        <div className="flex flex-col gap-6">
          <div><Tag>Diagnóstico gratis · 30 minutos</Tag></div>
          <h2 className="font-display font-bold text-[length:clamp(32px,5vw,52px)] leading-[1.1] text-balance">
            Empecemos por tu <span className="text-brand-strong">proceso.</span>
          </h2>
          <p className="max-w-[480px] text-body-lg text-pretty text-ink">Cuéntanos qué te quita más tiempo. Sales de la llamada con un plan claro, sin compromiso.</p>
          <ul className="flex list-none flex-col gap-3 p-0">
            {checks.map((c) => (
              <li key={c} className="flex items-center gap-3 text-body">
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-on-brand">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" /></svg>
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-brand bg-surface p-6 shadow-glow sm:p-8">
          <form onSubmit={submit} noValidate className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="stem-name" className="text-label font-semibold">Nombre</label>
                <input id="stem-name" className={`${field} ${errors.name ? "border-signal-error" : "border-line"}`} placeholder="Tu nombre" autoComplete="name" value={form.name} onChange={set("name")} aria-invalid={!!errors.name} />
                {errors.name && <span className="text-small text-signal-error">{errors.name}</span>}
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="stem-email" className="text-label font-semibold">Correo electrónico</label>
                <input id="stem-email" type="email" className={`${field} ${errors.email ? "border-signal-error" : "border-line"}`} placeholder="tucorreo@empresa.com" autoComplete="email" value={form.email} onChange={set("email")} aria-invalid={!!errors.email} />
                {errors.email && <span className="text-small text-signal-error">{errors.email}</span>}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="stem-msg" className="text-label font-semibold">¿Qué proceso quieres mejorar? <span className="font-normal text-ink-muted">(opcional)</span></label>
              <textarea id="stem-msg" rows={4} className={`${field} resize-y border-line py-3`} placeholder="Ej.: copiamos pedidos de un Excel a otro todos los días…" value={form.msg} onChange={set("msg")} />
            </div>
            <Button variant="primary" size="lg" type="submit" className="w-full">Agendar mi diagnóstico gratis</Button>
            {sent && <p role="status" className="text-center text-body text-signal-ok">Listo: se abrió tu correo con el mensaje. Solo falta enviarlo.</p>}
          </form>
          <div className="my-5 flex items-center gap-4 text-small text-ink-muted" aria-hidden="true"><span className="h-px flex-1 bg-line" />o<span className="h-px flex-1 bg-line" /></div>
          <a href="https://wa.me/51998227988" className="block no-underline">
            <Button variant="secondary" size="lg" type="button" tabIndex={-1} className="w-full">Escribir por WhatsApp +51 998227988</Button>
          </a>
        </div>
      </div>
    </section>
  );
}

function FloatingContact() {
  const pill = "group relative flex items-center gap-3 rounded-full py-2 pr-2 sm:pr-3 pl-2 sm:pl-3 text-white no-underline shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.04] sm:pr-6 [&_*]:no-underline";
  const label2 = "hidden flex-col text-left leading-tight sm:flex";
  return (
    <div className="fixed right-4 bottom-4 z-30 flex animate-stem-rise flex-col items-end gap-3 sm:right-6 sm:bottom-6 motion-reduce:animate-none" style={{ animationDelay: "0.6s" }}>
      <button type="button" onClick={() => scrollToId("contacto")} aria-label="Cuéntanos tu proyecto"
        className={`${pill} cursor-pointer border-0 bg-brand text-on-brand hover:shadow-glow`}>
        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-brand">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" /><path d="M8.5 10h.01M12 10h.01M15.5 10h.01" strokeWidth="2.8" /></svg>
        </span>
        <span className="flex flex-col pr-2 text-left leading-tight sm:pr-0">
          <span className="hidden text-[11px] font-bold tracking-wide uppercase sm:block">Cuéntanos tu</span>
          <span className="text-base font-extrabold tracking-wide uppercase sm:text-lg">Proyecto</span>
        </span>
      </button>
      <a href="https://wa.me/51998227988?text=Hola%2C%20quiero%20cotizar%20un%20proyecto" target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp"
        className={`${pill} bg-[#25d366] hover:shadow-[0_0_32px_rgba(37,211,102,0.55)]`}>
        <span className="relative inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-[#25d366]">
          <span className="absolute inset-0 animate-ping rounded-full bg-white/70 motion-reduce:hidden" aria-hidden="true" />
          <svg className="relative" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
        </span>
        <span className={label2}>
          <span className="text-[11px] font-bold tracking-wide uppercase">Escríbenos al</span>
          <span className="text-lg font-extrabold tracking-wide uppercase">WhatsApp</span>
        </span>
      </a>
    </div>
  );
}

function Footer() {
  const col = "flex flex-col gap-3 [&_a]:w-fit [&_a]:text-body [&_a]:text-ink-muted [&_a]:no-underline [&_a]:transition-colors [&_a:hover]:text-brand-strong";
  const head = "text-label font-semibold tracking-wider text-ink uppercase";
  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface pt-14 pb-8">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/2 h-[320px] w-[640px] -translate-x-1/2 rounded-full bg-brand opacity-10 blur-3xl" />
      <div className={`${wrap} relative flex flex-col gap-12`}>
        <div className="flex flex-col items-start justify-between gap-6 rounded-lg border border-line bg-ground/60 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex flex-col gap-1">
            <p className="font-display font-bold text-2xl leading-tight">¿Listo para dejar de copiar datos a mano?</p>
            <p className="text-body text-ink-muted">Media hora, sin costo y sin compromiso.</p>
          </div>
          <Button variant="primary" size="lg" onClick={() => scrollToId("contacto")}>Agendar diagnóstico</Button>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] items-start gap-10">
          <div className="flex flex-col items-start gap-4">
            <Logo size="large" />
            <p className="max-w-[300px] text-body text-ink-muted">Software e IA para empresas que quieren crecer.</p>
          </div>
          <nav className={col} aria-label="Pie">
            <span className={head}>Explora</span>
            <a href="#servicios">Servicios</a>
            <a href="#casos">Casos</a>
            <a href="/proyectos">Proyectos</a>
            <a href="#proceso">Cómo trabajamos</a>
            <a href="#preguntas">Preguntas</a>
          </nav>
          <div className={col}>
            <span className={head}>Contacto</span>
            <a href="mailto:piero.pilco.py@gmail.com" className="break-all">piero.pilco.py@gmail.com</a>
            <a href="https://wa.me/51998227988">WhatsApp +51 998227988</a>
            <span className="text-body text-ink-muted">Lima, Perú</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-small text-ink-muted">
          <p>© 2026 STEM.pe · Todos los derechos reservados</p>
          <a href="#inicio" className="inline-flex items-center gap-2 font-semibold text-ink-muted no-underline transition-colors hover:text-brand-strong">
            Volver arriba
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

function parseRoute() {
  const m = window.location.pathname.match(/^\/proyectos(?:\/([\w-]+))?\/?$/);
  return m ? { page: "projects", cat: m[1] || "todos" } : { page: "home" };
}

function navigate(to) {
  window.history.pushState(null, "", to);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [route, setRoute] = useState(parseRoute);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const on = () => setRoute(parseRoute());
    // Enlaces internos sin recargar la página (/proyectos, /#contacto, y #ancla desde Proyectos)
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href) return;
      if (href.startsWith("#")) {
        // Secciones de la página: bajar sin escribir el "#" en la barra
        e.preventDefault();
        scrollToId(href.slice(1) || "inicio");
      } else if (href.startsWith("/") && !href.startsWith("//")) {
        e.preventDefault();
        if (href !== window.location.pathname) navigate(href);
      }
    };
    window.addEventListener("popstate", on);
    document.addEventListener("click", onClick);
    return () => { window.removeEventListener("popstate", on); document.removeEventListener("click", onClick); };
  }, []);

  // Al cambiar de página: arriba del todo, o al ancla pedida (#servicios, #contacto…)
  useEffect(() => {
    const id = pendingScroll;
    pendingScroll = null;
    if (route.page === "home" && id && document.getElementById(id)) scrollToId(id);
    else window.scrollTo({ top: 0 });
  }, [route.page]);

  return (
    <div className="min-h-screen bg-ground font-sans text-ink" data-theme={theme}>
      <Header page={route.page} theme={theme} onToggle={() => setTheme((t) => (t === "dark" ? "light" : "dark"))} />
      {route.page === "projects" ? (
        <ProjectsPage cat={route.cat} onContact={() => scrollToId("contacto")} />
      ) : (
        <main>
          <Hero />
          <Services />
          <Capabilities />
          <Cases />
          <ProjectsTeaser />
          <Process />
          <Faq />
          <Contact />
        </main>
      )}
      <Footer />
      <FloatingContact />
    </div>
  );
}
