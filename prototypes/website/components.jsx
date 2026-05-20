/* global React */
const { useState } = React;

/* ============ Icons (Lucide-style 1.75 stroke) ============ */
const Icon = ({ d, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="1.75"
       strokeLinecap="round" strokeLinejoin="round">{d}</svg>
);

const ICONS = {
  sap:    <Icon d={<><rect x="3" y="4" width="18" height="14" rx="1"/><path d="M3 10h18M9 4v14"/></>} />,
  shield: <Icon d={<><path d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z"/><path d="m9 12 2 2 4-4"/></>} />,
  spark:  <Icon d={<><path d="M5 3v4M3 5h4M19 17v4M17 19h4M13 3l2.5 6.5L22 12l-6.5 2.5L13 21l-2.5-6.5L4 12l6.5-2.5z"/></>} />,
  code:   <Icon d={<><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></>} />,
  arrow:  <Icon d={<><path d="M5 12h14M13 6l6 6-6 6"/></>} />,
};

/* ============ Nav ============ */
const Nav = ({ active = "Servicios", onChange }) => {
  const links = ["Servicios", "Casos", "Industrias", "Equipo", "Blog"];
  return (
    <nav className="nav">
      <div className="nav-logo">
        <img src="../../assets/sima-tech-logo.png" alt="Sima Tech" />
      </div>
      <div className="nav-links">
        {links.map(l => (
          <a key={l} href="#" className={l === active ? "active" : ""}
             onClick={(e) => { e.preventDefault(); onChange?.(l); }}>{l}</a>
        ))}
      </div>
      <span className="nav-lang"><b>ES</b><span>·</span>EN</span>
      <button className="btn btn-primary btn-sm">Hablemos</button>
    </nav>
  );
};

/* ============ Hero ============ */
const Hero = () => (
  <section className="hero">
    <div className="hero-bg" aria-hidden="true" />
    <div className="container">
      <div className="hero-eyebrow">SAP · Software · IA · Ciberseguridad</div>
      <h1 className="hero-title">
        Tecnología que<br/>
        <span className="accent">mueve la aguja.</span>
      </h1>
      <p className="hero-sub">
        Auditamos, migramos y operamos los sistemas críticos de empresas en cinco países.
        Sin teatro. Sin promesas vacías.
      </p>
      <div className="hero-cta-row">
        <button className="btn btn-primary">Transformemos su operación {ICONS.arrow}</button>
        <button className="btn btn-ghost">Ver casos</button>
      </div>
    </div>
    <div className="hero-meta">
      <span>5 países · LATAM</span>
      <span><b>2010 — 2026</b></span>
    </div>
  </section>
);

/* ============ Services ============ */
const Services = () => {
  const items = [
    { num: "01", icon: ICONS.sap,    name: "SAP",          desc: "Implementación, migración a S/4HANA y operación de su core." },
    { num: "02", icon: ICONS.code,   name: "Software a medida", desc: "Productos internos y plataformas cliente, entregados por sprint." },
    { num: "03", icon: ICONS.spark,  name: "IA aplicada",  desc: "Modelos donde la decisión es repetitiva y el dato existe." },
    { num: "04", icon: ICONS.shield, name: "Ciberseguridad", desc: "Auditoría, hardening y monitoreo 24/7 sin interrumpir negocio." },
  ];
  const [active, setActive] = useState(0);
  return (
    <section className="section">
      <div className="container">
        <div className="services-head">
          <div>
            <div className="section-eye">Servicios</div>
            <h2 className="section-title">Cuatro líneas. Una sola disciplina: entregar.</h2>
          </div>
          <p className="lede">
            Trabajamos con su equipo, no por encima de él. Cada proyecto es medible
            antes de empezar.
          </p>
        </div>
        <div className="services-grid">
          {items.map((it, i) => (
            <div key={it.num}
                 className={"service-card" + (active === i ? " active" : "")}
                 onMouseEnter={() => setActive(i)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span className="service-num">{it.num}</span>
                <span className="service-icon">{it.icon}</span>
              </div>
              <div>
                <h3 className="service-name">{it.name}</h3>
                <p className="service-desc">{it.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ============ Stats ============ */
const Stats = () => {
  const stats = [
    { v: "120+", l: "Migraciones SAP entregadas desde 2010" },
    { v: "5",    l: "Países de operación en LATAM" },
    { v: "99.98%", l: "Disponibilidad promedio en plataformas operadas" },
    { v: "0",    l: "Brechas de seguridad reportadas en 2024 y 2025" },
  ];
  return (
    <section className="section" style={{ padding: "64px 0" }}>
      <div className="container">
        <div className="stats">
          {stats.map((s, i) => (
            <div key={i} className="stat">
              <div className="stat-num"><span className="accent">{s.v}</span></div>
              <div className="stat-label">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ============ Case study ============ */
const CaseStudy = () => (
  <section className="section">
    <div className="container">
      <div className="case">
        <div className="case-media">
          <span className="label">Caso · Banca regional</span>
          <blockquote>"Migramos a S/4HANA en 14 semanas sin un solo minuto de cierre."</blockquote>
        </div>
        <div className="case-body">
          <div>
            <div className="case-eye">Estudio de caso</div>
            <h2 className="case-title">Su core financiero, sin tocar el suelo.</h2>
            <p className="case-lede">
              Una entidad financiera con presencia en cuatro países necesitaba migrar a S/4HANA
              sin afectar operaciones diarias ni cumplimiento regulatorio. Lo hicimos en catorce semanas,
              en fines de semana planificados.
            </p>
            <button className="btn btn-ghost">Leer el caso completo</button>
          </div>
          <div className="case-metrics">
            <div className="case-metric"><div className="v"><span className="accent">14</span> sem</div><div className="l">Duración total</div></div>
            <div className="case-metric"><div className="v"><span className="accent">0</span> min</div><div className="l">Tiempo de cierre</div></div>
            <div className="case-metric"><div className="v"><span className="accent">3.4x</span></div><div className="l">ROI a 18 meses</div></div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ============ CTA ============ */
const CtaBlock = () => (
  <section className="cta-section">
    <div className="container">
      <h2>Hablemos<br/><span className="accent">de resultados.</span></h2>
      <p>Una llamada de treinta minutos. Le decimos si podemos ayudar y cómo. Sin diapositivas.</p>
      <button className="btn btn-primary">Agendar la llamada {ICONS.arrow}</button>
    </div>
  </section>
);

/* ============ Footer ============ */
const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-top">
        <div className="footer-brand">
          <img src="../../assets/sima-tech-logo.png" alt="Sima Tech" />
          <p>Consultoría tecnológica B2B. SAP, software a medida, IA y ciberseguridad para empresas que no pueden detenerse.</p>
        </div>
        <div>
          <h6>Servicios</h6>
          <ul>
            <li><a href="#">SAP</a></li>
            <li><a href="#">Software a medida</a></li>
            <li><a href="#">IA aplicada</a></li>
            <li><a href="#">Ciberseguridad</a></li>
          </ul>
        </div>
        <div>
          <h6>Compañía</h6>
          <ul>
            <li><a href="#">Equipo</a></li>
            <li><a href="#">Casos</a></li>
            <li><a href="#">Industrias</a></li>
            <li><a href="#">Carreras</a></li>
          </ul>
        </div>
        <div>
          <h6>Recursos</h6>
          <ul>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Reportes</a></li>
            <li><a href="#">Newsletter</a></li>
          </ul>
        </div>
        <div>
          <h6>Contacto</h6>
          <ul>
            <li><a href="#">hola@sima.tech</a></li>
            <li><a href="#">Bogotá · México · Lima</a></li>
            <li><a href="#">Santiago · São Paulo</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Sima Tech S.A.S. — Todos los derechos reservados.</span>
        <span>Términos · Privacidad · Cookies</span>
      </div>
    </div>
  </footer>
);

Object.assign(window, { Nav, Hero, Services, Stats, CaseStudy, CtaBlock, Footer });
