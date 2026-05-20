/* global React */
const { useState } = React;

/* Icons (Lucide-style stroke 1.75) */
const Icon = ({ d, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="1.75"
       strokeLinecap="round" strokeLinejoin="round">{d}</svg>
);
const I = {
  home:   <Icon d={<><path d="M3 12 12 3l9 9M5 10v10h14V10"/></>} />,
  sap:    <Icon d={<><rect x="3" y="4" width="18" height="14" rx="1"/><path d="M3 10h18M9 4v14"/></>} />,
  bolt:   <Icon d={<><path d="M13 2 3 14h7l-1 8 10-12h-7z"/></>} />,
  shield: <Icon d={<><path d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z"/></>} />,
  spark:  <Icon d={<><path d="M5 3v4M3 5h4M19 17v4M17 19h4M13 3l2.5 6.5L22 12l-6.5 2.5L13 21l-2.5-6.5L4 12l6.5-2.5z"/></>} />,
  ticket: <Icon d={<><path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4z"/><path d="M13 6v12"/></>} />,
  users:  <Icon d={<><circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M22 19c0-2.5-1.8-4-4-4"/></>} />,
  cog:    <Icon d={<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1A2 2 0 1 1 4.4 17l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1A2 2 0 1 1 7 4.4l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></>} />,
  search: <Icon d={<><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></>} />,
  bell:   <Icon d={<><path d="M6 8a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9zM9 21a3 3 0 0 0 6 0"/></>} />,
  plus:   <Icon d={<><path d="M12 5v14M5 12h14"/></>} />,
};

/* ============ Sidebar ============ */
const Sidebar = ({ active, onChange }) => {
  const primary = [
    { k: "Dashboard",     icon: I.home },
    { k: "SAP Operations", icon: I.sap, badge: 3 },
    { k: "Proyectos",     icon: I.bolt },
    { k: "Seguridad",     icon: I.shield },
    { k: "IA Workbench",  icon: I.spark },
  ];
  const secondary = [
    { k: "Tickets",  icon: I.ticket, badge: 12 },
    { k: "Clientes", icon: I.users },
    { k: "Ajustes",  icon: I.cog },
  ];
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <img src="../../assets/sima-tech-logo.png" alt="Sima Tech" />
      </div>
      <div className="sidebar-section">Workspace</div>
      {primary.map(it => (
        <div key={it.k}
             className={"nav-item" + (active === it.k ? " active" : "")}
             onClick={() => onChange(it.k)}>
          {it.icon}<span>{it.k}</span>
          {it.badge && <span className="badge">{it.badge}</span>}
        </div>
      ))}
      <div className="sidebar-section">Operación</div>
      {secondary.map(it => (
        <div key={it.k}
             className={"nav-item" + (active === it.k ? " active" : "")}
             onClick={() => onChange(it.k)}>
          {it.icon}<span>{it.k}</span>
          {it.badge && <span className="badge">{it.badge}</span>}
        </div>
      ))}
      <div className="sidebar-footer">
        <div className="avatar">AR</div>
        <div className="user-meta">
          <div className="nm">Andrea Restrepo</div>
          <div className="em">andrea@sima.tech</div>
        </div>
      </div>
    </aside>
  );
};

/* ============ Topbar ============ */
const Topbar = ({ active }) => (
  <header className="topbar">
    <div className="crumbs">
      <span className="past">Workspace</span>
      <span className="sep">/</span>
      <span className="cur">{active}</span>
    </div>
    <input className="search" placeholder="Buscar proyectos, tickets, clientes…" />
    <div className="topbar-actions">
      <button className="icon-btn" aria-label="Notificaciones">
        {I.bell}<span className="dot" />
      </button>
      <button className="btn btn-primary">{I.plus} Nuevo proyecto</button>
    </div>
  </header>
);

/* ============ Page head ============ */
const PageHead = () => (
  <div className="page-head">
    <div>
      <div className="eye">Lunes · 12 May 2026 · LATAM</div>
      <h1>Buenos días, Andrea.</h1>
    </div>
    <div className="actions">
      <button className="btn btn-secondary">Exportar reporte</button>
      <button className="btn btn-primary">Hablemos de resultados</button>
    </div>
  </div>
);

/* ============ KPIs ============ */
const Spark = ({ up = true }) => {
  const pts = up
    ? "0,18 12,14 24,16 36,10 48,12 60,6 72,8 84,4"
    : "0,6 12,8 24,4 36,10 48,12 60,16 72,14 84,18";
  return (
    <svg className="spark" viewBox="0 0 84 24" preserveAspectRatio="none">
      <polyline points={pts} fill="none"
        stroke={up ? "#FF9123" : "#993D00"} strokeWidth="1.75"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const KPIs = () => {
  const cards = [
    { eye: "Proyectos activos", v: "28",   delta: "+4 vs Q1", up: true },
    { eye: "Uptime promedio", v: "99.98%", delta: "+0.02 pp", up: true },
    { eye: "Tickets abiertos", v: "12",    delta: "−6 esta semana", up: false },
    { eye: "ROI medio cliente", v: "3.4×", delta: "+0.3× YoY", up: true },
  ];
  return (
    <div className="kpis">
      {cards.map((c, i) => (
        <div key={i} className="kpi">
          <span className="eye">{c.eye}</span>
          <div className="v">{c.v}</div>
          <Spark up={c.up} />
          <div className={"delta " + (c.up ? "up" : "down")}>{c.up ? "▲" : "▼"} {c.delta}</div>
        </div>
      ))}
    </div>
  );
};

/* ============ Projects table ============ */
const PROJECTS = [
  { id: "SAP-0214", nm: "Migración S/4HANA · Banca Andina",      client: "Banca Andina",       owner: "M. Salas",  due: "14 Jun",  status: "live",   pct: 72 },
  { id: "SEC-0118", nm: "Hardening perimetral · GrupoCemento",    client: "GrupoCemento",       owner: "L. Páez",   due: "02 Jun",  status: "risk",   pct: 41 },
  { id: "AI-0033",  nm: "Modelo de mora · Cartera B2B",          client: "Andimotors",         owner: "J. Cárdenas", due: "30 May",  status: "pilot",  pct: 64 },
  { id: "SAP-0207", nm: "Operación SAP 24/7",                     client: "Retail México SA",   owner: "M. Salas",  due: "Continuo",status: "live",   pct: 100 },
  { id: "DEV-0091", nm: "Portal proveedores · v2",                client: "Andimotors",         owner: "P. Ríos",   due: "28 May",  status: "pilot",  pct: 88 },
  { id: "SEC-0119", nm: "Auditoría ISO 27001",                    client: "Naviera Pacífico",   owner: "L. Páez",   due: "10 Jun",  status: "done",   pct: 100 },
];

const ProjectsTable = ({ selected, onSelect }) => {
  const labelOf = s => ({ live: "En producción", pilot: "En piloto", risk: "Incidencia", done: "Completado" }[s]);
  return (
    <div className="table-wrap">
      <table className="t">
        <thead>
          <tr>
            <th style={{ width: 96 }}>ID</th>
            <th>Proyecto</th>
            <th style={{ width: 140 }}>Owner</th>
            <th style={{ width: 100 }}>Entrega</th>
            <th style={{ width: 160 }}>Estado</th>
            <th style={{ width: 160 }}>Progreso</th>
          </tr>
        </thead>
        <tbody>
          {PROJECTS.map(p => (
            <tr key={p.id}
                className={"row" + (selected === p.id ? " selected" : "")}
                onClick={() => onSelect(p.id)}>
              <td><span className="id">{p.id}</span></td>
              <td>
                <div className="nm">{p.nm}</div>
                <div className="id" style={{ marginTop: 2 }}>{p.client}</div>
              </td>
              <td>{p.owner}</td>
              <td><span className="id">{p.due}</span></td>
              <td><span className={"status-pill " + p.status}><span className="dot" />{labelOf(p.status)}</span></td>
              <td>
                <div className="progress"><span style={{ width: p.pct + "%" }} /></div>
                <div className="id" style={{ marginTop: 6 }}>{p.pct}%</div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/* ============ Detail drawer ============ */
const DetailDrawer = ({ id }) => {
  const p = PROJECTS.find(x => x.id === id) || PROJECTS[0];
  return (
    <aside className="drawer">
      <div className="eye">{p.id} · {p.client}</div>
      <h3>{p.nm}</h3>
      <dl className="meta">
        <div><dt>Owner</dt><dd>{p.owner}</dd></div>
        <div><dt>Entrega</dt><dd>{p.due}</dd></div>
        <div><dt>Progreso</dt><dd>{p.pct}%</dd></div>
        <div><dt>Estado</dt><dd style={{ color: "#FF9123" }}>{p.status === "risk" ? "Incidencia abierta" : "En curso"}</dd></div>
      </dl>
      <div className="timeline">
        <h6>Actividad reciente</h6>
        <div className="ev"><span className="t">10:24</span><span className="c">Migración fase 3 completada · sin downtime registrado</span></div>
        <div className="ev"><span className="t">08:02</span><span className="c">Hardening WAF aplicado en 4 entornos</span></div>
        <div className="ev muted"><span className="t">Ayer</span><span className="c">M. Salas reasignó 2 tareas a P. Ríos</span></div>
        <div className="ev muted"><span className="t">Vie</span><span className="c">Revisión semanal con cliente · acta firmada</span></div>
      </div>
      <div className="drawer-actions">
        <button className="btn btn-primary" style={{ flex: 1 }}>Audite su stack</button>
        <button className="btn btn-secondary">Notas</button>
      </div>
    </aside>
  );
};

Object.assign(window, { Sidebar, Topbar, PageHead, KPIs, ProjectsTable, DetailDrawer, PROJECTS });
