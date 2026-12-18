/*
 * Ilustraciones de interfaz (mockups) para los casos. Son temporales: cuando tengas
 * capturas reales, ponlas en /public/casos/ y usa `src` en data.js.
 * Usan las variables de color del tema, así que cambian con el modo claro/oscuro.
 */
const C = {
  ground: "var(--ground)", surface: "var(--surface)", raised: "var(--surface-raised)", line: "var(--line)",
  ink: "var(--ink)", muted: "var(--ink-muted)", brand: "var(--brand)", strong: "var(--brand-strong)",
  tint: "var(--brand-tint)", ok: "var(--signal-ok)", warn: "var(--signal-warn)", err: "var(--signal-error)",
};

function Frame({ title, children }) {
  return (
    <>
      <rect width="640" height="400" fill={C.ground} />
      <rect x="0" y="0" width="640" height="34" fill={C.raised} />
      <circle cx="18" cy="17" r="5" fill={C.err} opacity=".8" />
      <circle cx="36" cy="17" r="5" fill={C.warn} opacity=".8" />
      <circle cx="54" cy="17" r="5" fill={C.ok} opacity=".8" />
      <rect x="86" y="8" width="300" height="18" rx="9" fill={C.ground} />
      <text x="100" y="21" fontSize="10" fill={C.muted} fontFamily="monospace">{title}</text>
      {children}
    </>
  );
}

const Pill = ({ x, y, w = 62, color, label }) => (
  <g>
    <rect x={x} y={y} width={w} height="18" rx="9" fill={color} opacity=".18" />
    <text x={x + w / 2} y={y + 12.5} fontSize="9.5" fontWeight="700" textAnchor="middle" fill={color}>{label}</text>
  </g>
);

const Bar = ({ x, y, w, h = 8, c = C.line, o = 1 }) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} opacity={o} />;

/* ───────── Cartera morosa ───────── */
function List() {
  const rows = [["Comercial Andina SAC", "Legal", C.err, "S/ 48,200"], ["Transportes Rímac", "Cobranza", C.warn, "S/ 21,900"], ["Inversiones Sol", "Pagado", C.ok, "S/ 0"], ["Grupo Nazca", "Cobranza", C.warn, "S/ 15,300"], ["Textiles del Sur", "Legal", C.err, "S/ 62,750"], ["Agro Costa", "Pagado", C.ok, "S/ 0"]];
  return (
    <Frame title="cartera.stem.pe / deudores">
      <rect x="0" y="34" width="120" height="366" fill={C.surface} />
      {[0, 1, 2, 3].map((i) => <Bar key={i} x="16" y={62 + i * 30} w={i === 0 ? 88 : 70} h="10" c={i === 0 ? C.brand : C.line} o={i === 0 ? 0.9 : 1} />)}
      <text x="144" y="68" fontSize="16" fontWeight="700" fill={C.ink}>Deudores</text>
      <rect x="480" y="50" width="136" height="26" rx="6" fill={C.brand} />
      <text x="548" y="67" fontSize="11" fontWeight="700" textAnchor="middle" fill={C.ground}>+ Nuevo registro</text>
      <rect x="144" y="92" width="472" height="26" rx="4" fill={C.raised} />
      {["Cliente", "Etapa", "Deuda"].map((h, i) => <text key={h} x={[158, 366, 534][i]} y="109" fontSize="10" fontWeight="700" fill={C.muted}>{h}</text>)}
      {rows.map(([n, s, col, d], i) => (
        <g key={n}>
          <rect x="144" y={124 + i * 44} width="472" height="40" rx="4" fill={i % 2 ? "transparent" : C.surface} />
          <text x="158" y={148 + i * 44} fontSize="12" fill={C.ink}>{n}</text>
          <Pill x={366} y={134 + i * 44} color={col} label={s} />
          <text x="534" y={148 + i * 44} fontSize="12" fontWeight="600" fill={C.ink}>{d}</text>
        </g>
      ))}
    </Frame>
  );
}

function Stats() {
  const h = [60, 95, 75, 130, 110, 160, 140];
  return (
    <Frame title="cartera.stem.pe / resumen">
      <text x="32" y="72" fontSize="16" fontWeight="700" fill={C.ink}>Resumen de cartera</text>
      {[["Cartera total", "S/ 1.2 M", C.strong], ["Recuperado", "S/ 318 K", C.ok], ["En legal", "14 casos", C.err]].map(([l, v, c], i) => (
        <g key={l}>
          <rect x={32 + i * 196} y="92" width="180" height="76" rx="10" fill={C.surface} stroke={C.line} />
          <text x={48 + i * 196} y="118" fontSize="11" fill={C.muted}>{l}</text>
          <text x={48 + i * 196} y="150" fontSize="24" fontWeight="800" fill={c}>{v}</text>
        </g>
      ))}
      <rect x="32" y="188" width="388" height="188" rx="10" fill={C.surface} stroke={C.line} />
      <text x="48" y="214" fontSize="12" fontWeight="700" fill={C.ink}>Pagos recibidos</text>
      {h.map((v, i) => <rect key={i} x={56 + i * 50} y={360 - v} width="30" height={v} rx="5" fill={i === 5 ? C.brand : C.tint} />)}
      <rect x="436" y="188" width="172" height="188" rx="10" fill={C.surface} stroke={C.line} />
      <circle cx="522" cy="282" r="48" fill="none" stroke={C.line} strokeWidth="16" />
      <circle cx="522" cy="282" r="48" fill="none" stroke={C.brand} strokeWidth="16" strokeDasharray="190 302" transform="rotate(-90 522 282)" strokeLinecap="round" />
      <text x="522" y="288" fontSize="18" fontWeight="800" textAnchor="middle" fill={C.ink}>63%</text>
    </Frame>
  );
}

function Trace() {
  const ev = [["Ana R.", "registró el deudor", "Hoy 09:12", C.brand], ["Luis M.", "marcó etapa: Cobranza", "Ayer 16:40", C.warn], ["Sistema", "validó RUC y monto", "Ayer 16:39", C.ok], ["Carla P.", "derivó a Legal", "Lun 11:05", C.err], ["Ana R.", "registró un pago parcial", "Vie 15:20", C.ok]];
  return (
    <Frame title="cartera.stem.pe / historial">
      <text x="32" y="70" fontSize="16" fontWeight="700" fill={C.ink}>Historial de cambios</text>
      <rect x="32" y="86" width="576" height="292" rx="10" fill={C.surface} stroke={C.line} />
      <line x1="70" y1="112" x2="70" y2="352" stroke={C.line} strokeWidth="2" />
      {ev.map(([who, what, when, col], i) => (
        <g key={i}>
          <circle cx="70" cy={118 + i * 56} r="9" fill={C.ground} stroke={col} strokeWidth="3" />
          <text x="96" y={116 + i * 56} fontSize="12.5" fill={C.ink}><tspan fontWeight="800">{who}</tspan> {what}</text>
          <text x="96" y={134 + i * 56} fontSize="10.5" fill={C.muted}>{when}</text>
        </g>
      ))}
    </Frame>
  );
}

/* ───────── Convocatorias ───────── */
function Sheet() {
  const cols = ["Entidad", "Convocatoria", "Monto", "Cierre"];
  const hl = 3;
  return (
    <Frame title="docs.google.com / Convocatorias consolidadas">
      <rect x="0" y="34" width="640" height="30" fill={C.surface} />
      <text x="16" y="54" fontSize="11" fontWeight="700" fill={C.ok}>Hoja de cálculo</text>
      <rect x="16" y="76" width="608" height="300" fill={C.surface} stroke={C.line} />
      {cols.map((c, i) => (
        <g key={c}>
          <rect x={16 + i * 152} y="76" width="152" height="28" fill={C.raised} stroke={C.line} />
          <text x={28 + i * 152} y="94" fontSize="11" fontWeight="800" fill={C.ink}>{c}</text>
        </g>
      ))}
      {[...Array(8)].map((_, r) => cols.map((_, i) => (
        <g key={`${r}-${i}`}>
          <rect x={16 + i * 152} y={104 + r * 34} width="152" height="34" fill={r === hl ? C.tint : "transparent"} stroke={C.line} />
          <Bar x={28 + i * 152} y={117 + r * 34} w={[96, 110, 70, 56][i] - (r % 3) * 10} h="8" c={r === hl ? C.strong : C.muted} o={r === hl ? 0.9 : 0.35} />
        </g>
      )))}
    </Frame>
  );
}

function Search() {
  return (
    <Frame title="docs.google.com / Buscar licitación">
      <text x="320" y="88" fontSize="13" fontWeight="700" textAnchor="middle" fill={C.muted}>¿Qué licitación buscas?</text>
      <rect x="90" y="104" width="460" height="48" rx="24" fill={C.surface} stroke={C.brand} strokeWidth="2" />
      <text x="116" y="134" fontSize="14" fill={C.ink}>mantenimiento de equipos médicos</text>
      <circle cx="520" cy="128" r="12" fill={C.brand} />
      <g>
        <rect x="90" y="176" width="460" height="64" rx="10" fill={C.surface} stroke={C.line} />
        <rect x="104" y="190" width="6" height="36" rx="3" fill={C.ok} />
        <Bar x="124" y="192" w="240" h="10" c={C.ink} o=".85" />
        <Bar x="124" y="212" w="170" h="8" c={C.muted} o=".5" />
        <Pill x={462} y={196} w={72} color={C.ok} label="Encontrada" />
      </g>
      <rect x="90" y="252" width="460" height="48" rx="10" fill={C.surface} stroke={C.line} opacity=".6" />
      <rect x="90" y="312" width="215" height="64" rx="12" fill={C.surface} stroke={C.err} opacity=".9" />
      <text x="106" y="336" fontSize="11" fill={C.muted}>Antes</text>
      <text x="106" y="364" fontSize="22" fontWeight="800" fill={C.err}>30 min</text>
      <rect x="335" y="312" width="215" height="64" rx="12" fill={C.tint} stroke={C.brand} />
      <text x="351" y="336" fontSize="11" fill={C.muted}>Ahora</text>
      <text x="351" y="364" fontSize="22" fontWeight="800" fill={C.strong}>10 s</text>
    </Frame>
  );
}

function Flow() {
  const src = ["Portal A", "Portal B", "Portal C", "Portal D"];
  return (
    <Frame title="automatización / consolidación">
      {src.map((s, i) => (
        <g key={s}>
          <rect x="36" y={68 + i * 76} width="150" height="54" rx="10" fill={C.surface} stroke={C.line} />
          <text x="56" y={100 + i * 76} fontSize="12.5" fontWeight="700" fill={C.ink}>{s}</text>
          <path d={`M186 ${95 + i * 76} C 250 ${95 + i * 76}, 250 220, 314 220`} fill="none" stroke={C.brand} strokeWidth="2" strokeDasharray="5 5" opacity=".8" />
        </g>
      ))}
      <circle cx="340" cy="220" r="28" fill={C.tint} stroke={C.brand} strokeWidth="2" />
      <path d="M326 222l10 -12v9h10l-10 12v-9z" fill={C.strong} />
      <path d="M368 220 H 440" stroke={C.brand} strokeWidth="2" />
      <rect x="440" y="150" width="170" height="140" rx="12" fill={C.surface} stroke={C.ok} strokeWidth="2" />
      <text x="525" y="178" fontSize="12" fontWeight="800" textAnchor="middle" fill={C.ok}>Google Sheets</text>
      {[0, 1, 2, 3].map((i) => <Bar key={i} x="458" y={194 + i * 20} w={134 - i * 14} h="8" c={C.muted} o=".4" />)}
    </Frame>
  );
}

/* ───────── E-commerce ───────── */
function Home() {
  return (
    <Frame title="tienda.lumtec.pe">
      <rect x="0" y="34" width="640" height="36" fill={C.surface} />
      <text x="24" y="58" fontSize="14" fontWeight="800" fill={C.strong}>LUMTEC</text>
      {[0, 1, 2].map((i) => <Bar key={i} x={400 + i * 70} y="48" w="50" h="8" c={C.muted} o=".5" />)}
      <rect x="24" y="84" width="592" height="130" rx="14" fill={C.tint} />
      <text x="48" y="130" fontSize="22" fontWeight="800" fill={C.ink}>Iluminación que transforma</text>
      <Bar x="48" y="146" w="220" h="9" c={C.muted} o=".5" />
      <rect x="48" y="170" width="110" height="28" rx="14" fill={C.brand} />
      <text x="103" y="188" fontSize="11" fontWeight="800" textAnchor="middle" fill={C.ground}>Comprar ahora</text>
      <circle cx="540" cy="150" r="46" fill={C.brand} opacity=".25" /><circle cx="540" cy="150" r="26" fill={C.brand} opacity=".5" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={24 + i * 150} y="232" width="136" height="144" rx="10" fill={C.surface} stroke={C.line} />
          <rect x={34 + i * 150} y="242" width="116" height="74" rx="6" fill={C.raised} />
          <circle cx={92 + i * 150} cy="279" r="16" fill={C.brand} opacity={0.3 + i * 0.15} />
          <Bar x={34 + i * 150} y="328" w="90" h="8" c={C.ink} o=".7" />
          <text x={34 + i * 150} y="362" fontSize="12" fontWeight="800" fill={C.strong}>S/ {89 + i * 40}</text>
        </g>
      ))}
    </Frame>
  );
}

function Product() {
  return (
    <Frame title="tienda.decgroup.pe / producto">
      <rect x="32" y="56" width="280" height="316" rx="14" fill={C.raised} />
      <circle cx="172" cy="190" r="76" fill={C.brand} opacity=".28" /><circle cx="172" cy="190" r="44" fill={C.brand} opacity=".6" />
      {[0, 1, 2].map((i) => <rect key={i} x={40 + i * 62} y="316" width="52" height="46" rx="8" fill={C.surface} stroke={i === 0 ? C.brand : C.line} strokeWidth={i === 0 ? 2 : 1} />)}
      <text x="340" y="84" fontSize="11" fontWeight="700" fill={C.strong}>TECNOLOGÍA</text>
      <text x="340" y="116" fontSize="22" fontWeight="800" fill={C.ink}>Laptop profesional 14"</text>
      <text x="340" y="146" fontSize="12" fill={C.warn}>★★★★★ <tspan fill={C.muted}>(128 reseñas)</tspan></text>
      <text x="340" y="190" fontSize="30" fontWeight="800" fill={C.strong}>S/ 2,499</text>
      {[0, 1, 2, 3].map((i) => <Bar key={i} x="340" y={212 + i * 18} w={260 - i * 30} h="8" c={C.muted} o=".4" />)}
      <rect x="340" y="304" width="190" height="44" rx="22" fill={C.brand} />
      <text x="435" y="332" fontSize="14" fontWeight="800" textAnchor="middle" fill={C.ground}>Añadir al carrito</text>
      <rect x="544" y="304" width="56" height="44" rx="22" fill="none" stroke={C.line} />
    </Frame>
  );
}

function Admin() {
  const bars = [40, 70, 55, 100, 85, 130, 110, 150];
  return (
    <Frame title="admin.tienda.pe / pedidos">
      <rect x="0" y="34" width="120" height="366" fill={C.surface} />
      {[0, 1, 2, 3, 4].map((i) => <Bar key={i} x="16" y={62 + i * 30} w={i === 1 ? 88 : 70} h="10" c={i === 1 ? C.brand : C.line} o={i === 1 ? 0.9 : 1} />)}
      {[["Ventas hoy", "S/ 4,820", C.strong], ["Pedidos", "37", C.ok], ["Pendientes", "6", C.warn]].map(([l, v, c], i) => (
        <g key={l}>
          <rect x={140 + i * 170} y="52" width="156" height="64" rx="10" fill={C.surface} stroke={C.line} />
          <text x={154 + i * 170} y="76" fontSize="10.5" fill={C.muted}>{l}</text>
          <text x={154 + i * 170} y="104" fontSize="20" fontWeight="800" fill={c}>{v}</text>
        </g>
      ))}
      <rect x="140" y="132" width="476" height="116" rx="10" fill={C.surface} stroke={C.line} />
      {bars.map((v, i) => <rect key={i} x={160 + i * 56} y={236 - v * 0.7} width="34" height={v * 0.7} rx="5" fill={i === 7 ? C.brand : C.tint} />)}
      {[["#1042", "Enviado", C.ok], ["#1041", "Pendiente", C.warn], ["#1040", "Enviado", C.ok]].map(([id, st, col], i) => (
        <g key={id}>
          <rect x="140" y={262 + i * 38} width="476" height="32" rx="6" fill={i % 2 ? "transparent" : C.surface} />
          <text x="156" y={283 + i * 38} fontSize="12" fontWeight="700" fill={C.ink}>{id}</text>
          <Bar x="230" y={274 + i * 38} w="150" h="8" c={C.muted} o=".4" />
          <Pill x={520} y={269 + i * 38} color={col} label={st} />
        </g>
      ))}
    </Frame>
  );
}


/* ───────── Landing pages ───────── */
function LandingA() {
  return (
    <Frame title="www.tuempresa.pe">
      <rect x="0" y="34" width="640" height="34" fill={C.surface} />
      <rect x="24" y="46" width="60" height="10" rx="5" fill={C.strong} />
      {[0, 1, 2].map((i) => <Bar key={i} x={420 + i * 64} y="48" w="44" h="7" c={C.muted} o=".5" />)}
      <text x="40" y="140" fontSize="30" fontWeight="800" fill={C.ink}>Haz crecer tu negocio</text>
      <text x="40" y="176" fontSize="30" fontWeight="800" fill={C.strong}>con una web que vende</text>
      <Bar x="40" y="200" w="300" h="9" c={C.muted} o=".5" /><Bar x="40" y="218" w="240" h="9" c={C.muted} o=".5" />
      <rect x="40" y="246" width="140" height="40" rx="20" fill={C.brand} />
      <text x="110" y="271" fontSize="13" fontWeight="800" textAnchor="middle" fill={C.ground}>Cotiza gratis</text>
      <rect x="194" y="246" width="120" height="40" rx="20" fill="none" stroke={C.line} strokeWidth="2" />
      <circle cx="500" cy="190" r="100" fill={C.tint} /><circle cx="500" cy="190" r="62" fill={C.brand} opacity=".45" /><circle cx="548" cy="132" r="22" fill={C.strong} opacity=".7" />
      {[0, 1, 2, 3].map((i) => <Bar key={i} x={40 + i * 100} y="344" w="70" h="12" c={C.muted} o=".28" />)}
    </Frame>
  );
}
function LandingB() {
  const plans = [["Básico", "S/ 49"], ["Pro", "S/ 99"], ["Empresa", "S/ 199"]];
  return (
    <Frame title="www.tuproducto.pe / planes">
      <text x="320" y="82" fontSize="22" fontWeight="800" textAnchor="middle" fill={C.ink}>Elige tu plan</text>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx={116 + i * 204} cy="124" r="14" fill={C.tint} /><Bar x={90 + i * 204} y="148" w="52" h="8" c={C.muted} o=".45" />
        </g>
      ))}
      {plans.map(([n, p], i) => (
        <g key={n}>
          <rect x={36 + i * 204} y={i === 1 ? 180 : 192} width="184" height={i === 1 ? 196 : 184} rx="14" fill={i === 1 ? C.tint : C.surface} stroke={i === 1 ? C.brand : C.line} strokeWidth={i === 1 ? 2.5 : 1} />
          <text x={56 + i * 204} y={i === 1 ? 212 : 224} fontSize="13" fontWeight="800" fill={i === 1 ? C.strong : C.muted}>{n}</text>
          <text x={56 + i * 204} y={i === 1 ? 252 : 264} fontSize="28" fontWeight="800" fill={C.ink}>{p}</text>
          {[0, 1, 2].map((k) => <Bar key={k} x={56 + i * 204} y={(i === 1 ? 274 : 286) + k * 18} w={130 - k * 20} h="7" c={C.muted} o=".4" />)}
          <rect x={56 + i * 204} y={i === 1 ? 336 : 342} width="144" height="26" rx="13" fill={i === 1 ? C.brand : "none"} stroke={i === 1 ? "none" : C.line} />
        </g>
      ))}
    </Frame>
  );
}
function LandingC() {
  return (
    <Frame title="www.evento.pe / inscripción">
      <text x="320" y="90" fontSize="24" fontWeight="800" textAnchor="middle" fill={C.ink}>Gran evento · 15 de marzo</text>
      {[["12", "días"], ["08", "horas"], ["45", "min"], ["30", "seg"]].map(([v, l], i) => (
        <g key={l}>
          <rect x={112 + i * 100} y="116" width="84" height="84" rx="14" fill={C.surface} stroke={C.brand} strokeWidth="2" />
          <text x={154 + i * 100} y="164" fontSize="32" fontWeight="800" textAnchor="middle" fill={C.strong}>{v}</text>
          <text x={154 + i * 100} y="186" fontSize="11" textAnchor="middle" fill={C.muted}>{l}</text>
        </g>
      ))}
      <rect x="112" y="228" width="180" height="40" rx="8" fill={C.surface} stroke={C.line} />
      <rect x="308" y="228" width="180" height="40" rx="8" fill={C.surface} stroke={C.line} />
      <rect x="112" y="280" width="376" height="40" rx="8" fill={C.surface} stroke={C.line} />
      <rect x="112" y="334" width="376" height="42" rx="21" fill={C.brand} />
      <text x="300" y="360" fontSize="14" fontWeight="800" textAnchor="middle" fill={C.ground}>Reservar mi lugar</text>
    </Frame>
  );
}

/* ───────── Agente / reporte ───────── */
function Bot() {
  const msgs = [[true, "Hola, ¿cuál es el horario de atención?", 200], [false, "Atendemos de lunes a sábado, de 9:00 a 18:00.", 250], [true, "¿Puedo pagar con tarjeta?", 170], [false, "Sí, aceptamos todas. Te paso con un asesor si deseas.", 300]];
  let y = 58;
  return (
    <Frame title="asistente.stem.pe">
      {msgs.map(([me, t, w], i) => { const yy = y; y += 70; return (
        <g key={i}>
          <rect x={me ? 40 : 600 - w} y={yy} width={w} height="48" rx="16" fill={me ? C.surface : C.tint} stroke={me ? C.line : C.brand} />
          <Bar x={(me ? 40 : 600 - w) + 16} y={yy + 14} w={w - 40} h="8" c={me ? C.muted : C.strong} o=".55" />
          <Bar x={(me ? 40 : 600 - w) + 16} y={yy + 30} w={(w - 40) * 0.6} h="8" c={me ? C.muted : C.strong} o=".35" />
        </g>); })}
      <rect x="40" y="346" width="480" height="34" rx="17" fill={C.surface} stroke={C.line} />
      <circle cx="566" cy="363" r="17" fill={C.brand} />
    </Frame>
  );
}
function Report() {
  return (
    <Frame title="correo / Reporte diario">
      <rect x="40" y="56" width="560" height="320" rx="14" fill={C.surface} stroke={C.line} />
      <circle cx="72" cy="90" r="16" fill={C.brand} /><Bar x="100" y="80" w="150" h="9" c={C.ink} o=".8" /><Bar x="100" y="97" w="100" h="7" c={C.muted} o=".5" />
      <text x="570" y="94" fontSize="10.5" textAnchor="end" fill={C.muted}>07:00 a. m.</text>
      <text x="64" y="140" fontSize="16" fontWeight="800" fill={C.ink}>Reporte del día</text>
      {[["Ventas", "S/ 4,820", C.ok], ["Pedidos", "37", C.strong], ["Pendientes", "6", C.warn]].map(([l, v, c], i) => (
        <g key={l}>
          <rect x={64 + i * 176} y="160" width="160" height="70" rx="10" fill={C.raised} />
          <text x={80 + i * 176} y="184" fontSize="11" fill={C.muted}>{l}</text>
          <text x={80 + i * 176} y="216" fontSize="22" fontWeight="800" fill={c}>{v}</text>
        </g>
      ))}
      {[40, 70, 55, 95, 80, 120, 105].map((v, i) => <rect key={i} x={64 + i * 70} y={350 - v * 0.9} width="40" height={v * 0.9} rx="5" fill={i === 5 ? C.brand : C.tint} />)}
    </Frame>
  );
}

const views = { landingA: LandingA, landingB: LandingB, landingC: LandingC, bot: Bot, report: Report, list: List, stats: Stats, trace: Trace, sheet: Sheet, search: Search, flow: Flow, home: Home, product: Product, admin: Admin };

export default function CaseArt({ name, className = "" }) {
  const View = views[name] || List;
  return (
    <svg viewBox="0 0 640 400" className={className} role="img" aria-label={`Vista de ejemplo: ${name}`} preserveAspectRatio="xMidYMid slice">
      <View />
    </svg>
  );
}
