// How the Meridian voice agent fits together. Colours come from the theme variables.

const boxes = [
  { x: 0, title: "Browser", lines: ["Next.js call page", "live transcript"] },
  { x: 196, title: "LiveKit Cloud", lines: ["WebRTC room", "audio + events"] },
  { x: 392, title: "Agent worker", lines: ["STT → LLM → TTS", "interruptible"] },
  { x: 588, title: "FastAPI backend", lines: ["audited tools", "owns the rules"] },
];

export function Architecture() {
  return (
    <>
      <ArchitectureDiagram />
      <ArchitectureList />
    </>
  );
}

// Phones: the same flow, stacked, so the text stays readable.
function ArchitectureList() {
  const steps = [...boxes, { title: "PostgreSQL + pgvector", lines: ["orders · policies · memory"] }];
  return (
    <div className="sm:hidden">
      <ol className="space-y-2">
        {steps.map((b, i) => (
          <li key={b.title} className="flex flex-col items-center">
            <div
              className={`w-full rounded-xl border px-4 py-3 text-center ${i === steps.length - 1 ? "border-accent bg-accent-soft" : "border-line bg-surface-2"}`}
            >
              <p className="text-sm font-semibold">{b.title}</p>
              <p className="text-xs text-muted">{b.lines.join(" · ")}</p>
            </div>
            {i < steps.length - 1 && <span className="mt-2 text-accent" aria-hidden>↓</span>}
          </li>
        ))}
      </ol>
      <p className="mt-4 text-center text-xs text-muted">The model never touches the database: it can only call narrow, logged tools.</p>
    </div>
  );
}

function ArchitectureDiagram() {
  return (
    <svg
      viewBox="0 0 750 210"
      role="img"
      aria-label="Browser connects to a LiveKit room, where the agent worker listens and speaks. The agent calls audited tools on the FastAPI backend, which alone reads PostgreSQL with pgvector."
      className="hidden h-auto w-full sm:block"
    >
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" fill="var(--accent)" />
        </marker>
      </defs>

      {boxes.map((b) => (
        <g key={b.title}>
          <rect x={b.x} y={20} width={150} height={84} rx={12} fill="var(--surface-2)" stroke="var(--border)" />
          <text x={b.x + 75} y={50} textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--fg)">
            {b.title}
          </text>
          {b.lines.map((l, i) => (
            <text key={l} x={b.x + 75} y={72 + i * 17} textAnchor="middle" fontSize="12" fill="var(--muted)">
              {l}
            </text>
          ))}
        </g>
      ))}

      {[150, 346, 542].map((x) => (
        <line key={x} x1={x + 7} y1={62} x2={x + 39} y2={62} stroke="var(--accent)" strokeWidth={2} markerStart="url(#arrow)" markerEnd="url(#arrow)" />
      ))}

      <rect x={578} y={140} width={170} height={56} rx={12} fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x={663} y={164} textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--fg)">
        PostgreSQL + pgvector
      </text>
      <text x={663} y={182} textAnchor="middle" fontSize="12" fill="var(--muted)">
        orders · policies · memory
      </text>
      <line x1={663} y1={106} x2={663} y2={137} stroke="var(--accent)" strokeWidth={2} markerEnd="url(#arrow)" />

      <text x={270} y={164} textAnchor="middle" fontSize="12" fill="var(--muted)">
        The model never touches the database:
      </text>
      <text x={270} y={181} textAnchor="middle" fontSize="12" fill="var(--muted)">
        it can only call narrow, logged tools.
      </text>
    </svg>
  );
}
