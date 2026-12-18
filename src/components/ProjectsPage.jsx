import { useState } from "react";
import { Button, Card, Tag } from "./ui.jsx";
import CaseModal, { CaseImage } from "./CaseModal.jsx";
import { projects, projectCategories } from "../data.js";

const arrow = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export default function ProjectsPage({ cat, onContact }) {
  const [openId, setOpenId] = useState(null);
  const active = projectCategories.some((c) => c.id === cat) ? cat : "todos";
  const list = active === "todos" ? projects : projects.filter((p) => p.category === active);
  const current = projects.find((p) => p.id === openId);
  const filters = [{ id: "todos", label: "Todos", count: projects.length }, ...projectCategories.map((c) => ({ id: c.id, label: c.label, count: projects.filter((p) => p.category === c.id).length }))];

  return (
    <main className="py-[clamp(40px,6vw,72px)]">
      <div className="mx-auto flex w-full max-w-wrap flex-col gap-10 px-5">
        <div className="flex flex-col gap-4">
          <a href="/" className="inline-flex w-fit items-center gap-2 text-small font-semibold no-underline">← Volver al inicio</a>
          <h1 className="font-display font-bold text-[length:clamp(32px,5vw,48px)] leading-[1.1]">Proyectos</h1>
          <p className="max-w-[560px] text-body-lg text-ink-muted">Landing pages, aplicaciones web y automatizaciones que ya construimos.</p>
        </div>

        <div className="flex flex-wrap gap-3" role="tablist" aria-label="Filtrar proyectos por categoría">
          {filters.map((f) => {
            const on = f.id === active;
            return (
              <a key={f.id} href={f.id === "todos" ? "/proyectos" : `/proyectos/${f.id}`} role="tab" aria-selected={on}
                className={`inline-flex min-h-11 items-center gap-2 rounded-pill border px-5 text-body font-semibold no-underline transition-all duration-200 ${on ? "border-brand bg-brand text-on-brand shadow-glow" : "border-line bg-transparent text-ink hover:border-brand hover:bg-surface-raised"}`}>
                {f.label}
                <span className={`inline-flex min-w-6 items-center justify-center rounded-pill px-2 text-label ${on ? "bg-ground/25 text-on-brand" : "bg-brand-tint text-brand-strong"}`}>{f.count}</span>
              </a>
            );
          })}
        </div>

        <div key={active} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <div key={p.id} className="flex animate-stem-rise motion-reduce:animate-none" style={{ animationDelay: `${i * 70}ms` }}>
              <Card padding="p-0" featured={p.featured} className="group flex w-full flex-col overflow-hidden transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-brand hover:shadow-glow">
                <button type="button" onClick={() => setOpenId(p.id)} aria-label={`Ver más: ${p.title}`} className="relative block aspect-[8/5] w-full cursor-pointer overflow-hidden border-0 border-b border-line bg-ground p-0">
                  <div className="size-full transition-transform duration-500 ease-out group-hover:scale-110"><CaseImage img={p.images[0]} /></div>
                  <span className="absolute inset-0 bg-gradient-to-t from-ground/80 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3"><Tag className="backdrop-blur">{p.tag}</Tag></span>
                  <span className="absolute right-3 bottom-3 inline-flex translate-y-2 items-center gap-2 rounded-pill bg-brand px-4 py-2 text-small font-bold text-on-brand opacity-0 shadow-glow transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 max-lg:translate-y-0 max-lg:opacity-100">
                    {p.images.length} imágenes {arrow}
                  </span>
                </button>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <h2 className="font-display font-semibold text-xl leading-[26px]">{p.title}</h2>
                  <p className="text-body text-ink-muted">{p.text}</p>
                  <Button variant="secondary" size="md" className="mt-auto w-full" onClick={() => setOpenId(p.id)}>Ver más {arrow}</Button>
                </div>
              </Card>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start gap-4 rounded-lg border border-brand bg-brand-tint p-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <h2 className="font-display font-bold text-2xl">¿Tienes un proyecto en mente?</h2>
            <p className="text-body text-ink-muted">Cuéntanos tu proceso. El diagnóstico es gratis.</p>
          </div>
          <Button variant="primary" size="lg" onClick={onContact}>Agendar diagnóstico</Button>
        </div>
      </div>
      {current && <CaseModal item={current} onClose={() => setOpenId(null)} onContact={() => { setOpenId(null); onContact(); }} />}
    </main>
  );
}
