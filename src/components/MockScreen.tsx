type Variant = "gallery" | "terminal" | "repo" | "shop";

const copper = "var(--c-copper)";
const sage = "var(--c-sage)";
const line = "var(--c-line)";
const card = "var(--c-card)";
const bgAlt = "var(--c-bg-alt)";
const ink = "var(--c-ink)";
const mute = "var(--c-mute)";

function Window({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="Interface mockup">
      <rect x="0" y="0" width="640" height="400" rx="14" fill={card} stroke={line} />
      <rect x="0" y="0" width="640" height="36" rx="14" fill={bgAlt} />
      <line x1="0" y1="36" x2="640" y2="36" stroke={line} />
      <circle cx="20" cy="18" r="4" fill={line} />
      <circle cx="34" cy="18" r="4" fill={line} />
      <circle cx="48" cy="18" r="4" fill={copper} opacity="0.7" />
      {children}
    </svg>
  );
}

function Bar({ x, y, w, h, fill = line, opacity, rx = 4 }: { x: number; y: number; w: number; h: number; fill?: string; opacity?: number | string; rx?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} opacity={opacity} />;
}

export function MockScreen({ variant }: { variant: Variant }) {
  if (variant === "gallery") {
    return (
      <Window>
        <Bar x={24} y={56} w={140} h={12} fill={ink} />
        <Bar x={24} y={78} w={90} h={8} fill={mute} />
        {[0, 1, 2].map((c) =>
          [0, 1].map((r) => (
            <g key={`${c}-${r}`}>
              <rect
                x={24 + c * 200}
                y={100 + r * 140}
                width={184}
                height={124}
                rx={10}
                fill={bgAlt}
                stroke={line}
              />
              <circle cx={60 + c * 200} cy={132 + r * 140} r={14} fill={copper} opacity="0.55" />
              <Bar x={86 + c * 200} y={124 + r * 140} w={80} h={8} fill={ink} />
              <Bar x={86 + c * 200} y={140 + r * 140} w={52} h={6} fill={mute} />
              {c === 1 && r === 0 ? <Bar x={34} y={206} w={150} h={10} fill={sage} opacity="0.5" /> : null}
            </g>
          ))
        )}
        <Bar x={444} y={100} w={172} h={250} rx={10} fill={bgAlt} />
        <line x1="444" y1="100" x2="616" y2="350" stroke={line} strokeWidth="1" opacity="0.4" />
      </Window>
    );
  }

  if (variant === "terminal") {
    return (
      <Window>
        {[
          { x: 24, y: 64, w: 120, f: sage },
          { x: 152, y: 64, w: 160, f: mute },
          { x: 320, y: 64, w: 88, f: copper },
          { x: 416, y: 64, w: 200, f: line },
        ].map((b, i) => (
          <Bar key={i} x={b.x} y={b.y} w={b.w} h={10} fill={b.f} />
        ))}
        {[0, 1, 2, 3, 4, 5].map((r) => (
          <g key={r}>
            <circle cx={32} cy={104 + r * 26} r={4} fill={r === 0 ? sage : line} />
            <Bar x={52} y={99 + r * 26} w={180 + ((r * 53) % 140)} h={9} fill={r % 3 === 0 ? copper : line} opacity={r % 3 === 0 ? 0.8 : 0.9} />
          </g>
        ))}
        <rect x="400" y="100" width="216" height="250" rx="10" fill={bgAlt} stroke={line} />
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <Bar x={418} y={122 + r * 40} w={110} h={9} fill={ink} opacity="0.6" />
            <Bar x={418} y={136 + r * 40} w={70} h={7} fill={mute} />
          </g>
        ))}
        <Bar x={418} y={262} w={130} h={12} fill={sage} opacity="0.55" />
      </Window>
    );
  }

  if (variant === "repo") {
    return (
      <Window>
        <Bar x={24} y={60} w={180} h={12} fill={ink} />
        <circle cx={540} cy={66} r={10} fill={sage} opacity="0.5" />
        <Bar x={558} y={62} w={58} h={8} fill={mute} />
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <rect x="24" y={92 + r * 62} width="592" height="52" rx="10" fill={bgAlt} stroke={line} />
            <Bar x={44} y={110 + r * 62} w={150} h={10} fill={r === 1 ? copper : ink} opacity={r === 1 ? 0.8 : 0.7} />
            <Bar x={44} y={126 + r * 62} w={220} h={7} fill={mute} />
            <Bar x={500} y={112 + r * 62} w={90} h={12} fill={r === 0 ? sage : line} opacity={r === 0 ? 0.55 : 0.9} />
          </g>
        ))}
        <line x1="24" y1="282" x2="616" y2="282" stroke={line} />
        <Bar x={24} y={300} w={110} h={9} fill={copper} opacity="0.7" />
        <Bar x={150} y={300} w={80} h={9} fill={line} />
        <Bar x={246} y={300} w={60} h={9} fill={sage} opacity="0.55" />
      </Window>
    );
  }

  return (
    <Window>
      <Bar x={24} y={56} w={110} h={12} fill={ink} />
      <Bar x={430} y={52} w={90} h={12} fill={line} />
      <Bar x={530} y={52} w={60} h={12} fill={copper} opacity="0.7" />
      {[0, 1, 2].map((c) => (
        <g key={c}>
          <rect x={24 + c * 200} y={92} width={184} height={130} rx={10} fill={bgAlt} stroke={line} />
          <rect x={38 + c * 200} y={106} width={156} height={86} rx={8} fill={card} stroke={line} />
          <Bar x={48 + c * 200} y={204} w={90} h={9} fill={ink} opacity="0.7" />
          <Bar x={48 + c * 200} y={220} w={60} h={7} fill={c === 1 ? copper : mute} opacity={c === 1 ? 0.8 : 0.9} />
        </g>
      ))}
      <rect x="24" y="252" width="592" height="124" rx="10" fill={bgAlt} stroke={line} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={44 + i * 116}
          y={352 - [38, 66, 52, 78, 44][i]}
          width={84}
          height={[38, 66, 52, 78, 44][i]}
          rx={6}
          fill={i === 3 ? sage : i === 1 ? copper : line}
          opacity={i === 3 || i === 1 ? 0.6 : 0.9}
        />
      ))}
    </Window>
  );
}
