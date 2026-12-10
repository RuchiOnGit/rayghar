// Rayghar highlight covers by venue, round 3 (venues.tsx, from hlboard.tsx) (user 2026-12-07: "re-do the concept of the highlight covers").
// Four highlights, named after the brand's four tags: Invite Only, Music, Culture, Connection.
// Six concepts, each a full set of four, on one board (hl-board) for the client to pick from.
import React from "react";
import { AbsoluteFill, Composition, Img, registerRoot, staticFile } from "raea";

const C = { wine: "#5C0108", ink: "#0F090A", ivory: "#F4ECDE", ox: "#33040A", gold: "#AE8C5A", chalk: "#F8F6F0" };
const FONT_CSS = [
  ["Bodoni Moda", "bodoni-moda-normal-400-900", "400 900", "normal"],
  ["Bodoni Moda", "bodoni-moda-italic-400-900", "400 900", "italic"],
  ["Archivo", "archivo-normal-100-900", "100 900", "normal"],
  ["IBM Plex Mono", "ibm-plex-mono-normal-500", "500", "normal"],
].map(([fam, file, w, st]) => `@font-face { font-family: "${fam}"; src: url("${staticFile(`fonts/${file}.woff2`)}") format("woff2"); font-weight: ${w}; font-style: ${st}; }`).join("\n");

// Four hypothetical venues / chapters (user 2026-12-07: highlights go per chapter or venue). Placeholders, not real places.
const HL = [
  { k: "haveli", name: "The Haveli", word: "Haveli", num: "I", photo: "archway" },
  { k: "rooftop", name: "The Rooftop", word: "Rooftop", num: "II", photo: "sunset" },
  { k: "cellar", name: "The Cellar", word: "Cellar", num: "III", photo: "coupe" },
  { k: "harbour", name: "The Harbour", word: "Harbour", num: "IV", photo: "sydney" },
  { k: "garden", name: "The Garden", word: "Garden", num: "V", photo: "dancers" },
];

const Star = ({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) => (
  <path d={`M${x} ${y - r}L${x + r * 0.22} ${y - r * 0.22}L${x + r} ${y}L${x + r * 0.22} ${y + r * 0.22}L${x} ${y + r}L${x - r * 0.22} ${y + r * 0.22}L${x - r} ${y}L${x - r * 0.22} ${y - r * 0.22}Z`} fill={fill} />
);

// One line language for all four (the Door's weights: a 2.8 main line, a 1.1 inner line, star accents).
function Icon({ k, c, hole }: { k: string; c: string; hole: string }) {
  const S = { fill: "none", stroke: c, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (k === "haveli") // a jharokha: a cusped arch window under a small dome, on its balcony
    return (
      <g>
        <path d="M30 4c-1.4 2.6-6 4.2-6 8.4h12C36 8.2 31.4 6.6 30 4z" fill={c} />
        <path d="M30 1v3" {...S} strokeWidth={1.6} />
        <path d="M17 13h26" {...S} strokeWidth={2.4} />
        <path d="M19 46V26c0-2.4 2.4-3.2 3.4-4.8.8-1.6 2.2-3.8 4.2-3.8 1.4 0 2.2-1.6 3.4-1.6s2 1.6 3.4 1.6c2 0 3.4 2.2 4.2 3.8 1 1.6 3.4 2.4 3.4 4.8v20" {...S} strokeWidth={2.8} />
        <path d="M23.5 46V28.5c0-1.6 1.6-2.4 2.4-3.6.8-1.6 2.4-3.4 4.1-3.4s3.3 1.8 4.1 3.4c.8 1.2 2.4 2 2.4 3.6V46" {...S} strokeWidth={1.1} />
        <path d="M13 46.5h34M15 51.5h30M17 46.5v5M23 46.5v5M30 46.5v5M37 46.5v5M43 46.5v5" {...S} strokeWidth={1.6} />
        <Star x={30} y={34} r={4} fill={c} />
      </g>
    );
  if (k === "rooftop") // a city's roofline under a crescent, festoon lights strung across
    return (
      <g>
        <path d="M46 3a8 8 0 1 0 8 10.8A6.4 6.4 0 0 1 46 3z" fill={c} />
        <path d="M6 50V36h7v-6h6v10h6V30l5-5 5 5v10h5v-8h7v4h7v14" {...S} strokeWidth={2.6} />
        <path d="M4 50.5h52" {...S} strokeWidth={2.8} />
        <path d="M5 13q8 8 16 0q8 8 16 0" {...S} strokeWidth={1.1} />
        {[[9, 15.6], [13, 17], [17, 15.6], [25, 15.6], [29, 17], [33, 15.6]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={1.5} fill={c} />)}
      </g>
    );
  if (k === "cellar") // a brick barrel vault, steps going down, a lantern hanging in the arch
    return (
      <g>
        <path d="M8 54V28a22 22 0 0 1 44 0v26" {...S} strokeWidth={2.8} />
        <path d="M14 54V28.5a16 16 0 0 1 32 0V54" {...S} strokeWidth={1.1} />
        <path d="M9.6 19l5 2.6M15.6 10.4l4 4M24 5.6l1.6 5.4M36 5.6L34.4 11M44.4 10.4l-4 4M50.4 19l-5 2.6" {...S} strokeWidth={1.2} />
        <path d="M18 54h24M21 49h18M24 44h12" {...S} strokeWidth={2.2} />
        <path d="M30 12.5v6" {...S} strokeWidth={1.2} />
        <path d="M26.6 21.5h6.8l-1.2 9h-4.4z" fill={c} />
        <Star x={30} y={26} r={2.2} fill={hole} />
      </g>
    );
  if (k === "garden") // a night garden: a lotus opening on the water under the star
    return (
      <g>
        <path d="M30 17c-5 7-5.6 17-0 25 5.6-8 5-18 0-25z" fill={c} />
        <path d="M30 42c-8-2-14-8-15.5-16 7.5 1.4 13 7.4 15.5 16zM30 42c8-2 14-8 15.5-16-7.5 1.4-13 7.4-15.5 16z" {...S} strokeWidth={2.4} />
        <path d="M30 42c-10 2-19-1.5-24-8 8-2.4 18 1 24 8zM30 42c10 2 19-1.5 24-8-8-2.4-18 1-24 8z" {...S} strokeWidth={2.2} />
        <path d="M9 48.5h42" {...S} strokeWidth={2.8} />
        <path d="M15 54h30" {...S} strokeWidth={1.3} />
        <Star x={30} y={8} r={4.4} fill={c} />
      </g>
    );
  // harbour: a sailboat on the water under the evening star
  return (
    <g>
      <path d="M29 8v32" {...S} strokeWidth={2.4} />
      <path d="M31.5 10.5l15 27H31.5z" fill={c} />
      <path d="M26.5 14L14 37.5h12.5z" {...S} strokeWidth={2.2} />
      <path d="M9 42h42l-5 7H14z" {...S} strokeWidth={2.8} />
      <path d="M4 54c4-2.6 8-2.6 12 0s8 2.6 12 0 8-2.6 12 0 8 2.6 12 0" {...S} strokeWidth={1.4} />
      <Star x={48} y={9} r={4.2} fill={c} />
    </g>
  );
}

const D = 420; // one cover, as a circle on the board
const RedGlow = `radial-gradient(circle at 50% 50%, #5E0710 0%, ${C.ox} 46%, ${C.ink} 78%)`;
const Grain = () => <Img src={staticFile("grain.png")} style={{ position: "absolute", inset: 0, width: D, height: D, objectFit: "cover", opacity: 0.5 }} />;
const Rings = ({ c = "rgba(174,140,90,0.85)" }) => (
  <>
    <div style={{ position: "absolute", inset: 14, borderRadius: "50%", border: `3px solid ${c}` }} />
    <div style={{ position: "absolute", inset: 24, borderRadius: "50%", border: `1.2px solid ${c}`, opacity: 0.6 }} />
  </>
);
const Svg = ({ k, c, hole, size = 0.5, style = {} }: { k: string; c: string; hole: string; size?: number; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 60 60" style={{ width: D * size, height: D * size, position: "relative", overflow: "visible", ...style }}>
    <defs>
      <linearGradient id="foil" gradientUnits="userSpaceOnUse" x1="4" y1="4" x2="56" y2="56">
        <stop offset="0" stopColor="#E9CE87" /><stop offset="0.45" stopColor="#B28A34" /><stop offset="0.7" stopColor="#D9B865" /><stop offset="1" stopColor="#8A6620" />
      </linearGradient>
    </defs>
    <Icon k={k} c={c} hole={hole} />
  </svg>
);

type Concept = { id: string; title: string; note: string; cover: (h: (typeof HL)[number]) => React.ReactNode };
const CONCEPTS: Concept[] = [
  { id: "A", title: "Line icons", note: "Ivory line drawings in the Door's weights, red glow, gold double ring",
    cover: (h) => (<><div style={{ position: "absolute", inset: 0, background: RedGlow }} /><Grain /><Rings /><Svg k={h.k} c={C.ivory} hole={C.ox} /></>) },
  { id: "B", title: "Winged", note: "The same icons carried between the logo's wings, like the profile picture's gateway",
    cover: (h) => (
      <>
        <div style={{ position: "absolute", inset: 0, background: RedGlow }} /><Grain />
        <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
          <Img src={staticFile("logo/wing-hi-l.png")} style={{ width: 118, marginRight: -6, marginTop: 30 }} />
          <Svg k={h.k} c={C.ivory} hole={C.ox} size={0.4} />
          <Img src={staticFile("logo/wing-hi-r.png")} style={{ width: 118, marginLeft: -6, marginTop: 30 }} />
        </div>
      </>) },
  { id: "C", title: "Gold letterpress", note: "Gold-foil icons pressed into the wine card, like the foil wordmark",
    cover: (h) => (
      <>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 40% 35%, #74101b 0%, ${C.wine} 55%, #3f020a 100%)` }} /><Grain />
        <Svg k={h.k} c="url(#foil)" hole={C.wine} style={{ filter: "drop-shadow(-1px -1.5px 0 rgba(0,0,0,0.45)) drop-shadow(1px 1.5px 0 rgba(255,170,150,0.25))" }} />
      </>) },
  { id: "D", title: "Chalk paper", note: "Wine ink on the site's chalk-ivory paper, pressed in; reads light against a dark profile",
    cover: (h) => (
      <>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 40% 35%, #FFFEFA 0%, ${C.chalk} 60%, #E9E4DA 100%)` }} />
        <Img src={staticFile("grain.png")} style={{ position: "absolute", inset: 0, width: D, height: D, objectFit: "cover", opacity: 0.25, mixBlendMode: "multiply" }} />
        <Rings c="rgba(92,1,8,0.55)" />
        <Svg k={h.k} c={C.wine} hole={C.chalk} style={{ filter: "drop-shadow(0.6px 1px 0 rgba(255,255,255,0.95))" }} />
      </>) },
  { id: "E", title: "Photo", note: "A graded photo of each place (the grid's own tritone), thin gold ring, no icon",
    cover: (h) => (
      <>
        <Img src={staticFile(`graded/${h.photo}.jpg`)} style={{ position: "absolute", inset: 0, width: D, height: D, objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle, rgba(0,0,0,0) 45%, rgba(15,9,10,0.55) 100%)" }} />
        <Rings />
      </>) },
  { id: "F", title: "Words", note: "The venue's name in Bodoni italic under its chapter numeral, ivory on red glow",
    cover: (h) => (
      <>
        <div style={{ position: "absolute", inset: 0, background: RedGlow }} /><Grain /><Rings />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ fontFamily: "'IBM Plex Mono'", fontSize: 20, letterSpacing: "0.3em", marginRight: "-0.3em", color: C.gold }}>{h.num}</div>
          <div style={{ fontFamily: "'Bodoni Moda'", fontStyle: "italic", fontWeight: 500, fontSize: h.word.length > 6 ? 72 : 82, color: C.ivory, letterSpacing: "-0.01em", marginTop: 6 }}>{h.word}</div>
        </div>
      </>) },
];

const W = 2400, ROW = 560;
const Board = () => (
  <AbsoluteFill style={{ background: "#F8F6F0", fontFamily: "'IBM Plex Mono'" }}>
    <style>{FONT_CSS}</style>
    <div style={{ position: "absolute", left: 90, top: 70 }}>
      <div style={{ fontFamily: "'Bodoni Moda'", fontSize: 64, color: C.ink }}>Highlights by venue <i>— six styles</i></div>
      <div style={{ fontSize: 20, letterSpacing: "0.14em", textTransform: "uppercase", color: "#7E5E2E", marginTop: 14 }}>Four hypothetical venues · I The Haveli · II The Rooftop · III The Cellar · IV The Harbour</div>
    </div>
    {CONCEPTS.map((c, r) => (
      <div key={c.id} style={{ position: "absolute", left: 90, right: 90, top: 230 + r * ROW, height: ROW - 40, display: "flex", alignItems: "center", borderTop: "1px solid rgba(15,9,10,0.12)" }}>
        <div style={{ width: 420, paddingRight: 40 }}>
          <div style={{ fontFamily: "'Bodoni Moda'", fontSize: 52, color: C.ink }}><span style={{ color: C.wine }}>{c.id}</span> {c.title}</div>
          <div style={{ fontSize: 19, lineHeight: 1.5, color: "#5A4E48", marginTop: 14 }}>{c.note}</div>
        </div>
        <div style={{ display: "flex", gap: 44 }}>
          {HL.map((h) => (
            <div key={h.k} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
              <div style={{ position: "relative", width: D, height: D, borderRadius: "50%", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 1px rgba(15,9,10,0.15)" }}>{c.cover(h)}</div>
              <div style={{ fontSize: 20, letterSpacing: "0.12em", textTransform: "uppercase", color: C.ink }}>{h.name}</div>
            </div>
          ))}
        </div>
      </div>
    ))}
  </AbsoluteFill>
);

// The chosen style (user 2026-12-07): D, chalk paper. Instagram highlight covers, 1080 x 1920, the circle in the middle.
const ChalkCover = ({ h }: { h: (typeof HL)[number] }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 46% 46%, #FFFEFA 0%, ${C.chalk} 40%, #E9E4DA 100%)`, alignItems: "center", justifyContent: "center" }}>
    <style>{FONT_CSS}</style>
    <div style={{ position: "relative", width: D, height: D, transform: `scale(${1080 / D})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {CONCEPTS[3].cover(h)}
    </div>
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="venue-board" width={W} height={230 + CONCEPTS.length * ROW + 40} fps={30} durationInFrames={1} component={Board} />
    {HL.map((h) => <Composition key={h.k} id={`vd-${h.k}`} width={1080} height={1920} fps={30} durationInFrames={1} component={() => <ChalkCover h={h} />} />)}
  </>
));
