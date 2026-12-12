/** Original decorative artwork. It illustrates a mood and depicts no particular species. */
const leaf = "M0 0C34-34 92-34 132 0C92 34 34 34 0 0Z";

function Leaves({ x, y, n, spread, start, scale, fill }: { x: number; y: number; n: number; spread: number; start: number; scale: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y})`} fill={fill}>
      {Array.from({ length: n }, (_, i) => <path key={i} d={leaf} transform={`rotate(${start + (i * spread) / n}) scale(${scale})`} />)}
    </g>
  );
}

function Bloom({ x, y, r, petals, fill, heart }: { x: number; y: number; r: number; petals: number; fill: string; heart: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: petals }, (_, i) => <path key={i} d={leaf} fill={fill} transform={`rotate(${(i * 360) / petals}) scale(${r / 132})`} />)}
      <circle r={r * 0.2} fill={heart} />
    </g>
  );
}

export function HeroArt({ scene }: { scene: "flowers" | "fruits" | "leaves" | "forest" }) {
  return (
    <svg viewBox="0 0 800 640" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden focusable="false">
      <rect width="800" height="640" fill="#0c3427" />
      <Leaves x={820} y={660} n={9} spread={180} start={150} scale={2.6} fill="#14533c" />
      <Leaves x={-20} y={-20} n={6} spread={120} start={-10} scale={1.8} fill="#14533c" />
      {scene === "flowers" && <>
        <Bloom x={470} y={300} r={220} petals={12} fill="#ea82ac" heart="#f4bf24" />
        <Bloom x={470} y={300} r={130} petals={9} fill="#f27d63" heart="#f4bf24" />
        <Bloom x={190} y={470} r={100} petals={7} fill="#f4bf24" heart="#f27d63" />
      </>}
      {scene === "fruits" && <>
        <Leaves x={400} y={120} n={7} spread={190} start={-5} scale={1.9} fill="#8fcb55" />
        <circle cx="360" cy="360" r="130" fill="#f4bf24" /><circle cx="550" cy="320" r="100" fill="#f27d63" /><circle cx="520" cy="480" r="80" fill="#ea82ac" />
      </>}
      {scene === "leaves" && <>
        <Leaves x={400} y={560} n={9} spread={190} start={175} scale={2.8} fill="#8fcb55" />
        <Leaves x={400} y={580} n={6} spread={180} start={195} scale={1.9} fill="#14533c" />
        <Bloom x={400} y={240} r={90} petals={5} fill="#f4bf24" heart="#f27d63" />
      </>}
      {scene === "forest" && <>
        <circle cx="560" cy="170" r="90" fill="#f4bf24" />
        {[80, 220, 360, 520, 660, 780].map((x, i) => (
          <g key={x}><rect x={x - 6} y={330 + (i % 3) * 30} width="12" height="320" fill="#13251d" />
            <ellipse cx={x} cy={350 + (i % 3) * 30} rx="90" ry="130" fill={i % 2 ? "#8fcb55" : "#14533c"} /></g>
        ))}
        <path d="M0 560Q200 500 400 560T800 550V640H0Z" fill="#0a1712" />
      </>}
    </svg>
  );
}
