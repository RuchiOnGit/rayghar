// Rayghar highlight covers, round 2 (user 2026-12-07: "re-do the concept of the highlight covers").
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

const HL = [
  { k: "invite", name: "Invite Only", word: "Invite", photo: "seal" },
  { k: "music", name: "Music", word: "Music", photo: "turntable" },
  { k: "culture", name: "Culture", word: "Culture", photo: "archway" },
  { k: "connection", name: "Connection", word: "Connect", photo: "toast" },
];

const Star = ({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) => (
  <path d={`M${x} ${y - r}L${x + r * 0.22} ${y - r * 0.22}L${x + r} ${y}L${x + r * 0.22} ${y + r * 0.22}L${x} ${y + r}L${x - r * 0.22} ${y + r * 0.22}L${x - r} ${y}L${x - r * 0.22} ${y - r * 0.22}Z`} fill={fill} />
);

// One line language for all four (the Door's weights: a 2.8 main line, a 1.1 inner line, star accents).
function Icon({ k, c, hole }: { k: string; c: string; hole: string }) {
  const S = { fill: "none", stroke: c, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (k === "invite") // the invitation: an envelope closed with a wax seal bearing the star
    return (
      <g>
        <rect x={9} y={17} width={42} height={29} rx={1.5} {...S} strokeWidth={2.8} />
        <path d="M12.5 20.5h35v22h-35z" {...S} strokeWidth={1.1} />
        <path d="M9 18l21 16 21-16" {...S} strokeWidth={2.4} />
        <circle cx={30} cy={34} r={7.2} fill={c} />
        <Star x={30} y={34} r={4.2} fill={hole} />
      </g>
    );
  if (k === "music") // a record: grooves, the label, a tonearm resting on it
    return (
      <g>
        <circle cx={28} cy={31} r={20} {...S} strokeWidth={2.8} />
        <circle cx={28} cy={31} r={15} {...S} strokeWidth={1.1} />
        <circle cx={28} cy={31} r={11.2} {...S} strokeWidth={1.1} opacity={0.7} />
        <circle cx={28} cy={31} r={6} fill={c} />
        <circle cx={28} cy={31} r={1.4} fill={hole} />
        <path d="M52 8v8l-8 14" {...S} strokeWidth={2.4} />
        <circle cx={52} cy={8} r={2.4} fill={c} />
      </g>
    );
  if (k === "culture") // a masquerade mask on its handle: the night's theme, dressed up
    return (
      <g>
        <path d="M7 25c6-7 15-7 23-2 8-5 17-5 23 2-1 10-9 15-17 12-3-1.2-4.6-3-6-3s-3 1.8-6 3C16 40 8 35 7 25z" {...S} strokeWidth={2.8} />
        <ellipse cx={20} cy={28} rx={5.2} ry={3.4} fill={c} transform="rotate(10 20 28)" />
        <ellipse cx={40} cy={28} rx={5.2} ry={3.4} fill={c} transform="rotate(-10 40 28)" />
        <path d="M48.5 35.5L54 54" {...S} strokeWidth={2.6} />
        <Star x={30} y={14} r={4} fill={c} />
      </g>
    );
  // connection: two coupes meeting in a toast, a spark where they touch
  const Coupe = ({ tx, rot }: { tx: number; rot: number }) => (
    <g transform={`translate(${tx} 30) rotate(${rot})`}>
      <path d="M-11 0h22c-1 7-6 10-11 10S-10 7-11 0z" {...S} strokeWidth={2.6} />
      <path d="M0 10v15M-6 25.5h12" {...S} strokeWidth={2.6} />
    </g>
  );
  return (
    <g>
      <Coupe tx={20} rot={16} />
      <Coupe tx={40} rot={-16} />
      <Star x={30} y={17} r={4.6} fill={c} />
      <path d="M30 6v4M22 10l2 3M38 10l-2 3" {...S} strokeWidth={1.4} />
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
  { id: "E", title: "Photo", note: "A graded photo per topic (the grid's own tritone), thin gold ring, no icon",
    cover: (h) => (
      <>
        <Img src={staticFile(`graded/${h.photo}.jpg`)} style={{ position: "absolute", inset: 0, width: D, height: D, objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle, rgba(0,0,0,0) 45%, rgba(15,9,10,0.55) 100%)" }} />
        <Rings />
      </>) },
  { id: "F", title: "Words", note: "The topic itself in the logo's script voice (Bodoni italic), ivory on red glow",
    cover: (h) => (
      <>
        <div style={{ position: "absolute", inset: 0, background: RedGlow }} /><Grain /><Rings />
        <div style={{ position: "relative", fontFamily: "'Bodoni Moda'", fontStyle: "italic", fontWeight: 500, fontSize: h.word.length > 6 ? 76 : 88, color: C.ivory, letterSpacing: "-0.01em" }}>{h.word}</div>
      </>) },
];

const W = 2400, ROW = 560;
const Board = () => (
  <AbsoluteFill style={{ background: "#F8F6F0", fontFamily: "'IBM Plex Mono'" }}>
    <style>{FONT_CSS}</style>
    <div style={{ position: "absolute", left: 90, top: 70 }}>
      <div style={{ fontFamily: "'Bodoni Moda'", fontSize: 64, color: C.ink }}>Highlight covers <i>— six concepts</i></div>
      <div style={{ fontSize: 20, letterSpacing: "0.14em", textTransform: "uppercase", color: "#7E5E2E", marginTop: 14 }}>Invite Only · Music · Culture · Connection</div>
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

registerRoot(() => <Composition id="hl-board" width={W} height={230 + CONCEPTS.length * ROW + 40} fps={30} durationInFrames={1} component={Board} />);
