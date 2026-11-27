/**
 * Generated project cover: a stylised browser window with an abstract
 * illustration of the project's kind. Replace with a real screenshot by
 * setting `image` on the project in src/data/projects.js.
 */
function Kanban({ a, b }) {
  const cols = [3, 2, 4, 2]
  return (
    <g>
      {cols.map((n, c) => (
        <g key={c} transform={`translate(${28 + c * 92} 70)`}>
          <rect width="80" height="10" rx="3" fill="#fff" opacity="0.25" />
          {Array.from({ length: n }).map((_, r) => (
            <g key={r} transform={`translate(0 ${20 + r * 46})`}>
              <rect width="80" height="38" rx="7" fill="#fff" opacity={c === 1 && r === 0 ? 0.22 : 0.08} stroke={c === 1 && r === 0 ? b : 'none'} />
              <rect x="8" y="9" width={40 + ((r * 13 + c * 7) % 28)} height="5" rx="2.5" fill="#fff" opacity="0.5" />
              <rect x="8" y="21" width="22" height="7" rx="3.5" fill={r % 2 ? a : b} opacity="0.85" />
            </g>
          ))}
        </g>
      ))}
    </g>
  )
}

function Network({ a, b }) {
  const nodes = [[200, 150], [90, 95], [310, 90], [70, 215], [330, 220], [200, 255], [140, 160], [265, 165]]
  return (
    <g>
      {nodes.slice(1).map(([x, y], i) => (
        <line key={i} x1="200" y1="150" x2={x} y2={y} stroke="#fff" strokeOpacity="0.2" strokeDasharray="3 4" />
      ))}
      {[70, 110].map((r) => <circle key={r} cx="200" cy="150" r={r} fill="none" stroke={b} strokeOpacity="0.25" />)}
      {nodes.slice(1).map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="11" fill={a} opacity="0.25" />
          <circle cx={x} cy={y} r="5" fill="#fff" opacity="0.85" />
        </g>
      ))}
      <circle cx="200" cy="150" r="30" fill={a} opacity="0.4" />
      <path d="M200 132c-8 11-13 18-13 25a13 13 0 0 0 26 0c0-7-5-14-13-25Z" fill="#fff" />
    </g>
  )
}

function Pages({ a, b }) {
  return (
    <g>
      {[2, 1, 0].map((i) => (
        <g key={i} transform={`translate(${70 + i * 34} ${62 + i * 20})`} opacity={1 - i * 0.25}>
          <rect width="200" height="170" rx="10" fill="#0b0915" stroke="#fff" strokeOpacity="0.15" />
          <rect x="14" y="14" width="60" height="6" rx="3" fill="#fff" opacity="0.4" />
          <rect x="14" y="34" width="172" height="46" rx="6" fill={i === 0 ? a : b} opacity="0.35" />
          {[0, 1, 2].map((k) => <rect key={k} x={14 + k * 59} y="92" width="52" height="60" rx="6" fill="#fff" opacity="0.07" />)}
        </g>
      ))}
    </g>
  )
}

function Form({ a, b }) {
  return (
    <g>
      <rect x="40" y="62" width="150" height="200" rx="10" fill="#fff" opacity="0.06" />
      <rect x="56" y="80" width="90" height="8" rx="4" fill="#fff" opacity="0.5" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x="56" y={104 + i * 30} width="118" height="20" rx="5" fill="#fff" opacity="0.08" stroke="#fff" strokeOpacity="0.1" />)}
      <rect x="56" y="228" width="70" height="20" rx="10" fill={a} />
      <g transform="translate(215 92)">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={(i % 2) * 74} y={Math.floor(i / 2) * 58} width="66" height="50" rx="8" fill={i === 0 ? b : '#fff'} opacity={i === 0 ? 0.45 : 0.07} />
        ))}
      </g>
    </g>
  )
}

const art = { kanban: Kanban, network: Network, pages: Pages, form: Form }

export default function ProjectCover({ project }) {
  const [a, b] = project.palette
  const Art = art[project.cover] ?? Pages
  if (project.image) {
    return <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" decoding="async" width="1440" height="1080" className="h-full w-full object-cover object-top" />
  }
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={`${project.title} cover illustration`}>
      <defs>
        <linearGradient id={`bg-${project.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} stopOpacity="0.55" />
          <stop offset="1" stopColor={b} stopOpacity="0.25" />
        </linearGradient>
        <radialGradient id={`gl-${project.id}`} cx="0.75" cy="0.1" r="0.8">
          <stop offset="0" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="#0a0814" />
      <rect width="400" height="300" fill={`url(#bg-${project.id})`} />
      <rect width="400" height="300" fill={`url(#gl-${project.id})`} />
      {/* browser chrome */}
      <rect x="12" y="12" width="376" height="276" rx="12" fill="#05040a" fillOpacity="0.55" stroke="#fff" strokeOpacity="0.12" />
      <circle cx="30" cy="30" r="4" fill="#fff" opacity="0.3" />
      <circle cx="44" cy="30" r="4" fill="#fff" opacity="0.2" />
      <circle cx="58" cy="30" r="4" fill="#fff" opacity="0.12" />
      <rect x="120" y="23" width="160" height="14" rx="7" fill="#fff" opacity="0.07" />
      <line x1="12" y1="46" x2="388" y2="46" stroke="#fff" strokeOpacity="0.08" />
      <Art a={a} b={b} />
    </svg>
  )
}
