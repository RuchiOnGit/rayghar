// Rayghar mascot: THE HOST. A half-mask whose brow rises into the Door's arch, the Door's star on the forehead,
// the logo's own wings at its temples. Keeper of the Door; the face of the house that never shows its face.
import React from "react";
import { AbsoluteFill, Composition, Img, registerRoot, staticFile } from "raea";

const C = { wine: "#5C0108", ink: "#0F090A", ivory: "#F4ECDE", ivory2: "#D9CDBD", ox: "#33040A", gold: "#AE8C5A", goldHi: "#E3C990" };

// Right half of the mask outline, mirrored for the left. viewBox 0 0 600 380, centre x = 300.
const R = "M300 186 C 309 186 316 196 322 214 C 336 238 372 250 416 244 C 470 236 506 200 530 150 C 542 124 556 104 572 90 C 540 92 506 104 476 112 C 430 122 384 122 348 116";
const mirror = (d: string) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x, y) => `${600 - +x} ${y}`);
// Whole outline: crest arch (Door) from 252 to 348, then the right half down, then the left half back up.
const OUTLINE =
  "M252 116 L252 104 A48 48 0 0 1 348 104 L348 116 " +
  R.replace(/^M300 186 /, "").split(" C ").reverse().length && // keep TS quiet
  "";
function maskPath() {
  // right half: from crest base (348,116) out to the tip and back to the nose bridge
  const right = "L384 122 C 430 122 476 112 506 102 C 530 95 552 90 574 88 C 558 104 544 126 532 150 C 508 200 472 236 418 244 C 374 250 338 238 324 214 C 318 198 310 188 300 186";
  const left = "C 290 188 282 198 276 214 C 262 238 226 250 182 244 C 128 236 92 200 68 150 C 56 126 42 104 26 88 C 48 90 70 95 94 102 C 124 112 170 122 216 122 L252 116";
  return "M348 116 " + right + " " + left + " L252 104 A48 48 0 0 1 348 104 Z";
}
const EYE_R = "M338 172 C 352 150 394 140 446 150 C 432 176 398 192 362 188 C 350 186 342 180 338 172 Z";
const EYE_L = mirror(EYE_R);

function Host({ w = 600, face = C.ivory, line = C.wine, gold = false, wings = true, wingTint = "ivory" }: { w?: number; face?: string; line?: string; gold?: boolean; wings?: boolean; wingTint?: "ivory" | "wine" }) {
  const h = (w * 380) / 600;
  const id = `g${gold ? 1 : 0}${face.slice(1)}`;
  return (
    <div style={{ position: "relative", width: w * (wings ? 1.9 : 1), height: h, display: "flex", justifyContent: "center" }}>
      {wings && (
        <>
          <Img src={staticFile(`logo/wing-hi-l.png`)} style={{ position: "absolute", left: 0, top: h * 0.02, width: w * 0.62, filter: wingTint === "wine" ? "none" : undefined, opacity: 1 }} />
          <Img src={staticFile(`logo/wing-hi-r.png`)} style={{ position: "absolute", right: 0, top: h * 0.02, width: w * 0.62 }} />
        </>
      )}
      <svg viewBox="0 0 600 380" style={{ position: "relative", width: w, height: h }}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            {gold ? (<><stop offset="0" stopColor={C.goldHi} /><stop offset="0.55" stopColor={C.gold} /><stop offset="1" stopColor="#7A5E38" /></>)
              : (<><stop offset="0" stopColor="#FFF8EC" /><stop offset="1" stopColor={face} /></>)}
          </linearGradient>
        </defs>
        <path d={maskPath() + " " + EYE_R + " " + EYE_L} fill={`url(#${id})`} fillRule="evenodd" />
        {/* the Door in the crest */}
        <g fill="none" stroke={line} strokeLinecap="square">
          <path d="M268 118 V106 A32 32 0 0 1 332 106 V118" strokeWidth={4} />
          <path d="M277 118 V107 A23 23 0 0 1 323 107 V118" strokeWidth={1.6} />
        </g>
        <path d="M300 88 L304 101 L317 105 L304 109 L300 122 L296 109 L283 105 L296 101 Z" fill={line} />
        {/* engraved hairlines following the brow and cheeks */}
        <g fill="none" stroke={line} strokeWidth={1.8} opacity={0.55} strokeLinecap="round">
          <path d="M352 132 C 400 136 470 124 540 102" /><path d={mirror("M352 132 C 400 136 470 124 540 102")} />
          <path d="M330 206 C 344 228 380 236 418 232 C 460 226 492 196 512 160" /><path d={mirror("M330 206 C 344 228 380 236 418 232 C 460 226 492 196 512 160")} />
        </g>
        {/* eye rims */}
        <g fill="none" stroke={line} strokeWidth={2.4} opacity={0.8}><path d={EYE_R} /><path d={EYE_L} /></g>
      </svg>
    </div>
  );
}

// The full character: a hooded figure. The hood is the Door's arch; inside it, no face, only shadow and the mask.
// viewBox 0 0 1000 1100.
const FIG = "M500 220 A 250 250 0 0 1 750 470 V 700 C 750 790 800 840 870 880 C 930 915 960 1000 975 1100 H 25 C 40 1000 70 915 130 880 C 200 840 250 790 250 700 V 470 A 250 250 0 0 1 500 220 Z";
const EDGE = "M25 1100 C 40 1000 70 915 130 880 C 200 840 250 790 250 700 V 470 A 250 250 0 0 1 750 470 V 700 C 750 790 800 840 870 880 C 930 915 960 1000 975 1100";
const FACE = "M318 480 A 182 182 0 0 1 682 480 V 720 C 682 830 600 900 500 900 C 400 900 318 830 318 720 Z";
function HostBust({ w = 800, palette = "wine" }: { w?: number; palette?: "wine" | "ink" | "line" }) {
  const h = (w * 1100) / 1000, k = w / 1000;
  const cloak = palette === "wine" ? ["#6E0712", C.wine, "#2A0207"] : ["#2A1A1C", "#160C0E", "#070304"];
  const line = palette === "line";
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <Img src={staticFile("logo/wing-hi-l.png")} style={{ position: "absolute", left: -420 * k, top: 330 * k, width: 760 * k, transform: "rotate(-26deg)", transformOrigin: "100% 70%" }} />
      <Img src={staticFile("logo/wing-hi-r.png")} style={{ position: "absolute", right: -420 * k, top: 330 * k, width: 760 * k, transform: "rotate(26deg)", transformOrigin: "0% 70%" }} />
      <svg viewBox="0 0 1000 1100" style={{ position: "absolute", inset: 0, width: w, height: h }}>
        <defs>
          <linearGradient id={`cl${palette}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={cloak[0]} /><stop offset="0.6" stopColor={cloak[1]} /><stop offset="1" stopColor={cloak[2]} /></linearGradient>
          <radialGradient id="void" cx="0.5" cy="0.42" r="0.6"><stop offset="0" stopColor="#3A060C" /><stop offset="0.55" stopColor="#140708" /><stop offset="1" stopColor="#050203" /></radialGradient>
          <linearGradient id="maskg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF9EE" /><stop offset="1" stopColor={C.ivory2} /></linearGradient>
        </defs>
        {/* one silhouette: the hood is the Door's arch, falling into a cloak */}
        <path d={FIG} fill={line ? "none" : `url(#cl${palette})`} />
        <path d={EDGE} fill="none" stroke={C.ivory} strokeWidth={8} strokeLinejoin="round" />
        <path d="M282 700 V 470 A 218 218 0 0 1 718 470 V 700" fill="none" stroke={C.ivory} strokeWidth={2.4} opacity={0.6} />
        {/* the face: shadow only */}
        <path d={FACE} fill={line ? "none" : "url(#void)"} />
        <path d={FACE} fill="none" stroke={C.ivory} strokeWidth={line ? 6 : 3} opacity={line ? 1 : 0.5} />
        {/* robe seam and clasp */}
        <path d="M500 905 V 1100" stroke={C.ivory} strokeWidth={2.4} opacity={0.55} />
        <path d="M500 950 L513 977 L540 990 L513 1003 L500 1030 L487 1003 L460 990 L487 977 Z" fill={C.ivory} />
        {/* the mask, at eye level inside the hood */}
        <g transform="translate(284 478) scale(0.72)">
          <path d={maskPath() + " " + EYE_R + " " + EYE_L} fill="url(#maskg)" fillRule="evenodd" />
          <g fill="none" stroke={C.wine} strokeLinecap="square">
            <path d="M268 118 V106 A32 32 0 0 1 332 106 V118" strokeWidth={4} />
            <path d="M277 118 V107 A23 23 0 0 1 323 107 V118" strokeWidth={1.6} />
          </g>
          <path d="M300 88 L304 101 L317 105 L304 109 L300 122 L296 109 L283 105 L296 101 Z" fill={C.wine} />
          <g fill="none" stroke={C.wine} strokeWidth={1.8} opacity={0.5} strokeLinecap="round">
            <path d="M352 132 C 400 136 470 124 540 102" /><path d={mirror("M352 132 C 400 136 470 124 540 102")} />
            <path d="M330 206 C 344 228 380 236 418 232 C 460 226 492 196 512 160" /><path d={mirror("M330 206 C 344 228 380 236 418 232 C 460 226 492 196 512 160")} />
          </g>
          <g fill="none" stroke={C.wine} strokeWidth={2.4} opacity={0.8}><path d={EYE_R} /><path d={EYE_L} /></g>
          {/* two points of red light where the eyes would be */}
          <circle cx={392} cy={168} r={5} fill="#E2343C" /><circle cx={208} cy={168} r={5} fill="#E2343C" />
        </g>
      </svg>
    </div>
  );
}

const Grain = ({ w, h, o = 0.5 }: { w: number; h: number; o?: number }) => <Img src={staticFile("grain.png")} style={{ position: "absolute", inset: 0, width: w, height: h, opacity: o }} />;

const BG = `radial-gradient(ellipse 70% 60% at 50% 42%, #7A0611 0%, ${C.wine} 50%, ${C.ox} 100%)`;
const F = { display: "'Bodoni Moda'", caps: "'Archivo'", mono: "'IBM Plex Mono'", body: "'Newsreader'" };
const FONT_CSS = [
  ["Bodoni Moda", "bodoni-moda-normal-400-900", "400 900", "normal"], ["Bodoni Moda", "bodoni-moda-italic-400-900", "400 900", "italic"],
  ["Archivo", "archivo-normal-100-900", "100 900", "normal"], ["IBM Plex Mono", "ibm-plex-mono-normal-500", "500", "normal"],
  ["Newsreader", "newsreader-normal-300-700", "300 700", "normal"],
].map(([fam, file, w, st]) => `@font-face { font-family: "${fam}"; src: url("${staticFile(`fonts/${file}.woff2`)}") format("woff2"); font-weight: ${w}; font-style: ${st}; }`).join("\n");
const Mono = ({ children, color = C.gold, size = 22, style = {} }: { children: React.ReactNode; color?: string; size?: number; style?: React.CSSProperties }) => (
  <div style={{ fontFamily: F.mono, fontWeight: 500, fontSize: size, letterSpacing: "0.16em", textTransform: "uppercase", color, ...style }}>{children}</div>
);

// Transparent cut-outs of the character (for any background) and of the mask emblem.
const Cutout = ({ palette }: { palette: "ink" | "wine" | "line" }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end" }}><HostBust w={1100} palette={palette} /></AbsoluteFill>
);
const MaskOnly = () => <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}><Host w={760} /></AbsoluteFill>;

// Character sheet: the Host on wine, three treatments, the mask emblem, the rules.
const Panel = ({ bg, children, label }: { bg: string; children: React.ReactNode; label: string }) => (
  <div style={{ position: "relative", background: bg, overflow: "hidden", display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
    <Img src={staticFile("grain.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.45 }} />
    <div style={{ position: "relative" }}>{children}</div>
    <Mono size={16} color={C.ivory} style={{ position: "absolute", left: 28, top: 24, opacity: 0.75 }}>{label}</Mono>
  </div>
);
const Sheet = () => (
  <AbsoluteFill style={{ background: C.ink, padding: 72, display: "flex", flexDirection: "column", gap: 40 }}>
    <style>{FONT_CSS}</style>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
      <div>
        <Mono>Rayghar · The mascot</Mono>
        <div style={{ fontFamily: F.display, fontSize: 120, color: C.ivory, lineHeight: 1, marginTop: 18 }}>The <span style={{ fontStyle: "italic" }}>Host.</span></div>
      </div>
      <div style={{ fontFamily: F.body, fontSize: 30, color: C.ivory2, maxWidth: 820, lineHeight: 1.4 }}>Keeper of the Door. A cloaked figure whose silhouette is the Door itself, the logo's wings at its shoulders, and no face: only shadow, the mask and two points of red light.</div>
    </div>
    <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 20 }}>
      <div style={{ gridRow: "1 / 3", display: "grid" }}><Panel bg={BG} label="Primary · ink cloak on wine"><HostBust w={600} palette="ink" /></Panel></div>
      <Panel bg={C.ink} label="Wine cloak on ink"><HostBust w={340} palette="wine" /></Panel>
      <Panel bg={`linear-gradient(180deg, ${C.ox}, ${C.ink})`} label="Line · stamps, single colour"><HostBust w={340} palette="line" /></Panel>
      <Panel bg={BG} label="The mask · small sizes"><div style={{ paddingBottom: 150 }}><Host w={330} /></div></Panel>
      <div style={{ background: C.ink, border: "1px solid rgba(244,236,222,0.16)", padding: "36px 36px", display: "flex", flexDirection: "column", gap: 18 }}>
        <Mono size={16}>Rules</Mono>
        {["Never show a face. The hood stays dark.", "The eyes are the only red light on the figure.", "The wings come from the logo, never redrawn.", "No speech, no poses, no jokes. The Host watches."].map((t) => (
          <div key={t} style={{ fontFamily: F.body, fontSize: 25, color: C.ivory2, lineHeight: 1.35, borderTop: "1px solid rgba(244,236,222,0.14)", paddingTop: 14 }}>{t}</div>
        ))}
      </div>
    </div>
  </AbsoluteFill>
);

// Intro post (1080 x 1350 layout, rendered at 2x).
const Post = () => (
  <AbsoluteFill style={{ background: C.ink }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1350, transform: "scale(2)", transformOrigin: "0 0", background: BG, overflow: "hidden" }}>
      <style>{FONT_CSS}</style>
      <Img src={staticFile("grain.png")} style={{ position: "absolute", inset: 0, width: 1080, height: 1350, opacity: 0.55 }} />
      <div style={{ position: "absolute", left: 40, right: 40, top: 40, bottom: 40, border: "1px solid rgba(244,236,222,0.22)" }} />
      <div style={{ position: "absolute", left: 96, top: 96, display: "flex", alignItems: "center", gap: 22 }}>
        <Mono size={22}>Nº 00</Mono><div style={{ width: 48, height: 2, background: C.gold }} /><Mono size={22} color={C.ivory}>The Host</Mono>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, display: "flex", justifyContent: "center" }}><HostBust w={700} palette="ink" /></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, textAlign: "center", fontFamily: F.display, fontSize: 84, color: C.ivory, lineHeight: 1.04 }}>Keeper of<br /><span style={{ fontStyle: "italic" }}>the Door.</span></div>
    </div>
  </AbsoluteFill>
);

const MarkTest = () => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, #7A0611, ${C.wine} 55%, ${C.ox})`, alignItems: "center", justifyContent: "center" }}>
    <Grain w={1600} h={1100} />
    <div style={{ marginTop: 40 }}><HostBust w={600} palette="ink" /></div>
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="host-sheet" width={2400} height={1700} fps={30} durationInFrames={1} component={Sheet} />
    <Composition id="host-ink" width={2000} height={1500} fps={30} durationInFrames={1} component={() => <Cutout palette="ink" />} />
    <Composition id="host-wine" width={2000} height={1500} fps={30} durationInFrames={1} component={() => <Cutout palette="wine" />} />
    <Composition id="host-line" width={2000} height={1500} fps={30} durationInFrames={1} component={() => <Cutout palette="line" />} />
    <Composition id="host-mask" width={1600} height={800} fps={30} durationInFrames={1} component={MaskOnly} />
    <Composition id="host-post" width={2160} height={2700} fps={30} durationInFrames={1} component={Post} />
    <Composition id="host-test" width={1600} height={1100} fps={30} durationInFrames={1} component={MarkTest} />
  </>
));
