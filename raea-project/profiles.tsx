// Rayghar: 25 profile-picture options (1080 x 1080 each; Instagram crops to a circle). pp-01 ... pp-25.
// Every option is built from the brand's own pieces: the Door (arch + star), the logo's wings, the script wordmark,
// the Bodoni R, the four-point star, wine / ink / ivory / gold, and the graded photos.
import React from "react";
import { AbsoluteFill, Composition, Img, registerRoot, staticFile } from "raea";

const C = { wine: "#5C0108", ink: "#0F090A", ivory: "#F4ECDE", paper: "#FBF7EE", ox: "#33040A", gold: "#AE8C5A", red: "#7A0914" };
const F = { display: "'Bodoni Moda'", caps: "'Archivo'", mono: "'IBM Plex Mono'" };
const FONT_CSS = [
  ["Bodoni Moda", "bodoni-moda-normal-400-900", "400 900", "normal"],
  ["Bodoni Moda", "bodoni-moda-italic-400-900", "400 900", "italic"],
  ["Archivo", "archivo-normal-100-900", "100 900", "normal"],
  ["IBM Plex Mono", "ibm-plex-mono-normal-500", "500", "normal"],
].map(([fam, file, w, st]) => `@font-face { font-family: "${fam}"; src: url("${staticFile(`fonts/${file}.woff2`)}") format("woff2"); font-weight: ${w}; font-style: ${st}; }`).join("\n");

type Tone = "ivory" | "wine" | "gold" | "ink";
const HEX: Record<Tone, string> = { ivory: C.ivory, wine: C.wine, gold: C.gold, ink: C.ink };
const sfx = (t: Tone) => (t === "ivory" ? "" : `-${t}`);

const ARCH_O = "M4 102V34a26 26 0 0 1 52 0v68", ARCH_I = "M12 102V36a18 18 0 0 1 36 0v66";
const STAR = "M30 44l2.2 7.8L40 54l-7.8 2.2L30 64l-2.2-7.8L20 54l7.8-2.2z";
// the arch alone (60 x 104 units)
const Arch = ({ w, tone = "ivory", star = true, fillGlow }: { w: number; tone?: Tone; star?: boolean; fillGlow?: string }) => (
  <svg viewBox="0 0 60 104" style={{ width: w, height: (w * 104) / 60, flex: "none", position: "relative" }}>
    {fillGlow && <path d={`${ARCH_I}z`} fill={fillGlow} />}
    <g fill="none" stroke={HEX[tone]}><path d={ARCH_O} strokeWidth={3.2} /><path d={ARCH_I} strokeWidth={1.3} /><path d="M0 102.5h60" strokeWidth={3} /></g>
    {star && <path d={STAR} fill={HEX[tone]} />}
  </svg>
);
// the Door: arch between the logo's wings, wings touching the arch's outer line (the brand book's mark)
const Door = ({ w, tone = "ivory" }: { w: number; tone?: Tone }) => (
  <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", width: w, position: "relative" }}>
    <Img src={staticFile(`logo/wing-hi-l${sfx(tone)}.png`)} style={{ width: w * 0.38, marginBottom: w * 0.09 }} />
    <div style={{ margin: `0 ${-w * 0.0095}px` }}><Arch w={w * 0.24} tone={tone} /></div>
    <Img src={staticFile(`logo/wing-hi-r${sfx(tone)}.png`)} style={{ width: w * 0.38, marginBottom: w * 0.09 }} />
  </div>
);
const Star4 = ({ s, c }: { s: number; c: string }) => (
  <svg viewBox="-10 -10 20 20" style={{ width: s, height: s, position: "relative" }}>
    <path d="M0 -10L2.2 -2.2L10 0L2.2 2.2L0 10L-2.2 2.2L-10 0L-2.2 -2.2Z" fill={c} />
  </svg>
);
const Wordmark = ({ w, tone = "ivory" }: { w: number; tone?: Tone }) => <Img src={staticFile(`logo/wordmark${sfx(tone)}.png`)} style={{ width: w, position: "relative" }} />;

// grounds
const wineGlow = `radial-gradient(circle at 50% 46%, #7A0914 0%, ${C.wine} 38%, ${C.ox} 72%, #1a0306 100%)`;
const inkGlow = `radial-gradient(circle at 50% 48%, #2a0a0e 0%, ${C.ink} 60%)`;
const paperG = `radial-gradient(circle at 50% 40%, #FFFDF7 0%, ${C.paper} 60%, #EFE6D6 100%)`;
const Ground = ({ bg, grain = 0.5, glow, children }: { bg: string; grain?: number; glow?: string; children: React.ReactNode }) => (
  <AbsoluteFill style={{ background: bg, alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
    <style>{FONT_CSS}</style>
    {glow && <AbsoluteFill style={{ background: glow }} />}
    {grain > 0 && <Img src={staticFile("grain.png")} style={{ position: "absolute", inset: 0, width: 1080, height: 1350, opacity: grain }} />}
    {children}
  </AbsoluteFill>
);
const RED_GLOW = "radial-gradient(circle at 50% 44%, rgba(214,40,48,0.45) 0%, rgba(122,6,17,0.18) 26%, rgba(0,0,0,0) 46%)";
const Ring = ({ d, c = C.gold, w = 5, o = 0.9 }: { d: number; c?: string; w?: number; o?: number }) => (
  <div style={{ position: "absolute", width: d, height: d, borderRadius: "50%", border: `${w}px solid ${c}`, opacity: o }} />
);
const RItalic = ({ size, color }: { size: number; color: string }) => (
  <div style={{ fontFamily: F.display, fontStyle: "italic", fontWeight: 500, fontSize: size, lineHeight: 1, color, position: "relative", marginTop: -size * 0.08, marginLeft: -size * 0.04 }}>R</div>
);

const OPTIONS: { name: string; el: () => React.ReactNode }[] = [
  { name: "The Door, ivory on wine", el: () => <Ground bg={wineGlow} glow={RED_GLOW}><div style={{ marginTop: 20 }}><Door w={960} /></div></Ground> },
  { name: "The Door, wine on paper", el: () => <Ground bg={paperG} grain={0.25}><div style={{ marginTop: 20 }}><Door w={960} tone="wine" /></div></Ground> },
  { name: "The Door, gold on ink", el: () => <Ground bg={inkGlow}><div style={{ marginTop: 20 }}><Door w={960} tone="gold" /></div></Ground> },
  { name: "The Door in a gold ring", el: () => <Ground bg={wineGlow} glow={RED_GLOW}><Ring d={980} /><Ring d={940} w={2} o={0.5} /><div style={{ marginTop: 16 }}><Door w={860} /></div></Ground> },
  { name: "The arch alone, large", el: () => <Ground bg={wineGlow} glow={RED_GLOW}><div style={{ marginTop: 60 }}><Arch w={420} /></div></Ground> },
  { name: "The arch, gold on ink", el: () => <Ground bg={inkGlow}><div style={{ marginTop: 60 }}><Arch w={420} tone="gold" /></div></Ground> },
  { name: "The arch, wine on paper", el: () => <Ground bg={paperG} grain={0.25}><div style={{ marginTop: 60 }}><Arch w={420} tone="wine" /></div></Ground> },
  { name: "A lit doorway", el: () => <Ground bg={inkGlow} glow="radial-gradient(circle at 50% 55%, rgba(200,30,40,0.35) 0%, rgba(0,0,0,0) 45%)"><div style={{ marginTop: 60 }}><Arch w={420} fillGlow="#B3121D" /></div></Ground> },
  { name: "Three doors, receding", el: () => (
    <Ground bg={wineGlow} glow={RED_GLOW}>
      <svg viewBox="0 0 100 100" style={{ width: 760, height: 760, position: "relative", marginTop: 40 }}>
        <g fill="none" stroke={C.ivory}>
          <path d="M18 92V42a32 32 0 0 1 64 0v50" strokeWidth={2.6} /><path d="M28 92V45a22 22 0 0 1 44 0v47" strokeWidth={1.6} opacity={0.8} />
          <path d="M37 92V48a13 13 0 0 1 26 0v44" strokeWidth={1.1} opacity={0.6} /><path d="M10 92.6h80" strokeWidth={2.6} />
        </g>
        <path d="M50 54l1.4 5L56 60.4l-4.6 1.4L50 67l-1.4-5.2L44 60.4l4.6-1.4z" fill={C.ivory} />
      </svg>
    </Ground>
  ) },
  { name: "The arch in a seal", el: () => (
    <Ground bg={inkGlow}>
      <div style={{ position: "absolute", width: 900, height: 900, borderRadius: "50%", background: `radial-gradient(circle at 40% 35%, #8A0E19, ${C.wine} 55%, #3d0208)`, boxShadow: "inset 0 -18px 40px rgba(0,0,0,.45), inset 0 14px 30px rgba(255,120,120,.12)" }} />
      <Ring d={760} c={C.ivory} w={3} o={0.5} />
      <div style={{ marginTop: 50, position: "relative", zIndex: 5 }}><Arch w={300} /></div>
    </Ground>
  ) },
  { name: "Bodoni R, ivory on wine", el: () => <Ground bg={wineGlow} glow={RED_GLOW}><RItalic size={720} color={C.ivory} /></Ground> },
  { name: "Bodoni R, wine on paper", el: () => <Ground bg={paperG} grain={0.25}><RItalic size={720} color={C.wine} /></Ground> },
  { name: "Bodoni R, gold on ink", el: () => <Ground bg={inkGlow}><RItalic size={720} color={C.gold} /></Ground> },
  { name: "R inside the arch", el: () => (
    <Ground bg={wineGlow} glow={RED_GLOW}>
      <svg viewBox="0 0 60 104" style={{ width: 440, height: 763, position: "absolute", marginTop: 60 }}>
        <g fill="none" stroke={C.ivory}><path d={ARCH_O} strokeWidth={2.6} /><path d="M0 102.5h60" strokeWidth={2.6} /></g>
      </svg>
      <div style={{ marginTop: 150 }}><RItalic size={420} color={C.ivory} /></div>
    </Ground>
  ) },
  { name: "R with the star", el: () => (
    <Ground bg={wineGlow} glow={RED_GLOW}>
      <div style={{ position: "relative", display: "flex" }}>
        <RItalic size={680} color={C.ivory} />
        <div style={{ position: "absolute", right: -40, top: 40 }}><Star4 s={130} c={C.gold} /></div>
      </div>
    </Ground>
  ) },
  { name: "Script wordmark, ivory on wine", el: () => <Ground bg={wineGlow} glow={RED_GLOW}><Wordmark w={900} /></Ground> },
  { name: "Script wordmark, wine on paper", el: () => <Ground bg={paperG} grain={0.25}><Wordmark w={900} tone="wine" /></Ground> },
  { name: "Wordmark under the Door", el: () => (
    <Ground bg={wineGlow} glow={RED_GLOW}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30, position: "relative", marginTop: -10 }}>
        <Door w={560} /><Wordmark w={760} />
      </div>
    </Ground>
  ) },
  { name: "RAGA, condensed caps", el: () => (
    <Ground bg={wineGlow} glow={RED_GLOW}>
      <div style={{ fontFamily: F.caps, fontWeight: 800, fontVariationSettings: "'wdth' 62", fontSize: 400, lineHeight: 1, letterSpacing: "0.02em", color: C.ivory, position: "relative" }}>RAGA</div>
    </Ground>
  ) },
  { name: "RG monogram", el: () => (
    <Ground bg={inkGlow}>
      <Ring d={900} c={C.gold} w={3} o={0.7} />
      <div style={{ fontFamily: F.display, fontWeight: 400, fontSize: 520, lineHeight: 1, color: C.ivory, position: "relative", letterSpacing: "-0.12em", marginLeft: -40 }}>R<span style={{ fontStyle: "italic", color: C.gold }}>g</span></div>
    </Ground>
  ) },
  { name: "The star alone", el: () => (
    <Ground bg={wineGlow} glow={RED_GLOW}>
      <svg viewBox="0 0 60 60" style={{ width: 760, height: 760, position: "relative" }}>
        <g stroke={C.ivory} strokeWidth={0.8} opacity={0.6}><path d="M30 2v9M30 49v9M2 30h9M49 30h9" /></g>
        <path d="M30 11L33.7 26.3L49 30L33.7 33.7L30 49L26.3 33.7L11 30L26.3 26.3Z" fill={C.ivory} />
      </svg>
    </Ground>
  ) },
  { name: "Wings alone", el: () => (
    <Ground bg={inkGlow}>
      <div style={{ display: "flex", gap: 20, position: "relative" }}>
        <Img src={staticFile("logo/wing-hi-l.png")} style={{ width: 420 }} /><Img src={staticFile("logo/wing-hi-r.png")} style={{ width: 420 }} />
      </div>
    </Ground>
  ) },
  { name: "Door on the lit-arch photo", el: () => (
    <Ground bg={C.ink} grain={0.3}>
      <Img src={staticFile("graded2x/litarch.jpg")} style={{ position: "absolute", width: 1080, height: 1350, top: -135, left: 0 }} />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, rgba(15,9,10,.25), rgba(15,9,10,.75) 70%)" }} />
      <div style={{ marginTop: 20, position: "relative", zIndex: 5 }}><Door w={860} /></div>
    </Ground>
  ) },
  { name: "Tone on tone, debossed", el: () => (
    <Ground bg={wineGlow} grain={0.45}>
      <div style={{ position: "relative", marginTop: 20, filter: "drop-shadow(-3px -3px 2px rgba(0,0,0,.55)) drop-shadow(3px 3px 2px rgba(255,140,140,.25))" }}><Door w={960} tone="wine" /></div>
    </Ground>
  ) },
  { name: "Ivory with a wine ring", el: () => (
    <Ground bg={paperG} grain={0.25}>
      <Ring d={1000} c={C.wine} w={14} o={1} /><Ring d={950} c={C.gold} w={3} o={0.9} />
      <div style={{ marginTop: 20 }}><Door w={820} tone="wine" /></div>
    </Ground>
  ) },
];

const pad = (i: number) => String(i + 1).padStart(2, "0");
registerRoot(() => (
  <>
    {OPTIONS.map((o, i) => <Composition key={i} id={`pp-${pad(i)}`} width={1080} height={1080} fps={30} durationInFrames={1} component={() => <>{o.el()}</>} />)}
    {/* the chosen profile picture (option 19) at 3x: 3240 x 3240 */}
    <Composition id="pp-19-hi" width={3240} height={3240} fps={30} durationInFrames={1} component={() => (
      <AbsoluteFill style={{ overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1080, transform: "scale(3)", transformOrigin: "0 0" }}>{OPTIONS[18].el()}</div></AbsoluteFill>
    )} />
  </>
));
export const NAMES = OPTIONS.map((o) => o.name);
