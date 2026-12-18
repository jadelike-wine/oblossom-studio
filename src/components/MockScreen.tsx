type Variant = "gallery" | "terminal" | "repo" | "shop" | "news" | "dash";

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

  if (variant === "news") {
    return (
      <Window>
        <Bar x={24} y={56} w={120} h={12} fill={ink} />
        {[0, 1, 2, 3].map((i) => (
          <Bar key={i} x={200 + i * 90} y={54} w={i === 0 ? 70 : 60} h={9} fill={i === 0 ? copper : line} opacity={i === 0 ? 0.8 : 0.9} />
        ))}
        {[0, 1, 2, 3, 4].map((r) => (
          <g key={r}>
            <rect x="24" y={86 + r * 54} width="430" height="46" rx="8" fill={bgAlt} stroke={line} />
            <circle cx={48} cy={109 + r * 54} r={10} fill={r % 2 === 0 ? copper : sage} opacity="0.5" />
            <Bar x={68} y={99 + r * 54} w={180 + ((r * 47) % 90)} h={9} fill={ink} opacity="0.7" />
            <Bar x={68} y={113 + r * 54} w={110 + ((r * 31) % 70)} h={6} fill={mute} />
            <Bar x={396} y={104 + r * 54} w={44} h={9} fill={r === 1 ? copper : line} opacity={r === 1 ? 0.8 : 0.9} />
          </g>
        ))}
        <rect x="466" y="86" width="150" height="250" rx="10" fill={bgAlt} stroke={line} />
        <Bar x={482} y={106} w={90} h={9} fill={ink} opacity="0.7" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <Bar x={482} y={136 + i * 34} w={40 + ((i * 53) % 60)} h={8} fill={i === 0 ? copper : line} opacity={i === 0 ? 0.8 : 0.9} />
            <Bar x={560} y={136 + i * 34} w={30} h={8} fill={mute} />
          </g>
        ))}
      </Window>
    );
  }

  if (variant === "dash") {
    return (
      <Window>
        <Bar x={24} y={56} w={130} h={12} fill={ink} />
        <Bar x={490} y={54} w={106} h={12} fill={copper} opacity="0.8" />
        <rect x="24" y="86" width="270" height="150" rx="10" fill={bgAlt} stroke={line} />
        <circle cx={105} cy={161} r={42} fill="none" stroke={sage} strokeWidth="10" opacity="0.6" />
        <circle cx={105} cy={161} r={42} fill="none" stroke={copper} strokeWidth="10" strokeDasharray="160 264" opacity="0.85" />
        <Bar x={170} y={120} w={90} h={10} fill={ink} opacity="0.7" />
        <Bar x={170} y={140} w={70} h={8} fill={mute} />
        <Bar x={170} y={158} w={80} h={8} fill={mute} />
        <Bar x={170} y={176} w={60} h={8} fill={sage} opacity="0.55" />
        <rect x="306" y="86" width="310" height="150" rx="10" fill={bgAlt} stroke={line} />
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={326 + i * 72}
            y={196 - [40, 70, 52, 88][i]}
            width={52}
            height={[40, 70, 52, 88][i]}
            rx={6}
            fill={i === 3 ? copper : i === 1 ? sage : line}
            opacity={i === 3 || i === 1 ? 0.65 : 0.9}
          />
        ))}
        <line x1="326" y1="198" x2="596" y2="198" stroke={line} />
        <Bar x={326} y={214} w={150} h={9} fill={ink} opacity="0.6" />
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <rect x="24" y={250 + r * 36} width="592" height="30" rx="8" fill={card} stroke={line} />
            <Bar x={40} y={262 + r * 36} w={120} h={8} fill={r === 1 ? copper : mute} opacity={r === 1 ? 0.85 : 0.9} />
            <Bar x={460} y={262 + r * 36} w={120} h={8} fill={r === 2 ? sage : line} opacity={r === 2 ? 0.6 : 0.9} />
          </g>
        ))}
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
