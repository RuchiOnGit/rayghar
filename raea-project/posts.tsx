// Rayghar: Instagram launch grid. Nine 1080x1350 stills, one Composition each (post-01 ... post-09).
// Photos are Unsplash (free licence) graded by tools/grade.py into media/graded/. Render: see README in out/.
import React from "react";
import { AbsoluteFill, Composition, Img, registerRoot, staticFile } from "raea";

const C = { wine: "#5C0108", ink: "#0F090A", ivory: "#F4ECDE", ivory2: "#D9CDBD", ox: "#33040A", gold: "#AE8C5A" };
const F = { display: "'Bodoni Moda'", caps: "'Archivo'", mono: "'IBM Plex Mono'", body: "'Newsreader'" };

const FONT_CSS = [
  ["Bodoni Moda", "bodoni-moda-normal-400-900", "400 900", "normal"],
  ["Bodoni Moda", "bodoni-moda-italic-400-900", "400 900", "italic"],
  ["Archivo", "archivo-normal-100-900", "100 900", "normal"],
  ["IBM Plex Mono", "ibm-plex-mono-normal-400", "400", "normal"],
  ["IBM Plex Mono", "ibm-plex-mono-normal-500", "500", "normal"],
  ["Newsreader", "newsreader-normal-300-700", "300 700", "normal"],
  ["Newsreader", "newsreader-italic-300-700", "300 700", "italic"],
].map(([fam, file, w, st]) => `@font-face { font-family: "${fam}"; src: url("${staticFile(`fonts/${file}.woff2`)}") format("woff2"); font-weight: ${w}; font-style: ${st}; }`).join("\n");

// The safe column: Instagram's profile grid shows a 3:4 crop, trimming ~34 px off each side.
const PAD = 96;

const Mono = ({ children, color = C.gold, size = 22, style = {} }: { children: React.ReactNode; color?: string; size?: number; style?: React.CSSProperties }) => (
  <div style={{ fontFamily: F.mono, fontWeight: 500, fontSize: size, letterSpacing: "0.16em", textTransform: "uppercase", color, ...style }}>{children}</div>
);
const Caps = ({ children, size = 120, color = C.ivory, style = {} }: { children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }) => (
  <div style={{ fontFamily: F.caps, fontWeight: 800, fontStretch: "62%", fontVariationSettings: "'wdth' 62", fontSize: size, lineHeight: 0.9, textTransform: "uppercase", letterSpacing: "0.005em", color, ...style }}>{children}</div>
);
const Display = ({ children, size = 96, color = C.ivory, style = {} }: { children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }) => (
  <div style={{ fontFamily: F.display, fontWeight: 400, fontSize: size, lineHeight: 1.04, letterSpacing: "-0.01em", color, ...style }}>{children}</div>
);
const It = ({ children }: { children: React.ReactNode }) => <span style={{ fontStyle: "italic" }}>{children}</span>;
const Body = ({ children, size = 30, color = C.ivory2, style = {} }: { children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }) => (
  <div style={{ fontFamily: F.body, fontWeight: 380, fontSize: size, lineHeight: 1.4, color, ...style }}>{children}</div>
);
const Rule = ({ w = 72, color = C.gold }: { w?: number; color?: string }) => <div style={{ width: w, height: 2, background: color }} />;

// The Door: the brand book's mark (arch + star between the logo's wings; wings meet the arch's outer line).
function Door({ w = 220, color = C.ivory, wine = false, hiRes = false }: { w?: number; color?: string; wine?: boolean; hiRes?: boolean }) {
  const wing = (side: string) => staticFile(hiRes ? `logo/wing-hi-${side}${wine ? "-wine" : ""}.png` : `logo/wing-${side}${wine ? "-wine" : ""}.png`);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", width: w }}>
      <Img src={wing("l")} style={{ width: w * 0.38, marginBottom: w * 0.09 }} />
      <svg viewBox="0 0 60 104" style={{ width: w * 0.24, flex: "none", margin: `0 ${-w * 0.0095}px` }}>
        <g fill="none" stroke={color}><path d="M4 102V34a26 26 0 0 1 52 0v68" strokeWidth={3.2} /><path d="M12 102V36a18 18 0 0 1 36 0v66" strokeWidth={1.3} /><path d="M0 102.5h60" strokeWidth={3} /></g>
        <path d="M30 44l2.2 7.8L40 54l-7.8 2.2L30 64l-2.2-7.8L20 54l7.8-2.2z" fill={color} />
      </svg>
      <Img src={wing("r")} style={{ width: w * 0.38, marginBottom: w * 0.09 }} />
    </div>
  );
}

function Frame({ bg, photo, shade, grain = 0.55, children }: { bg?: string; photo?: string; shade?: string; grain?: number; children: React.ReactNode }) {
  return (
    <AbsoluteFill style={{ background: bg ?? C.ink, overflow: "hidden" }}>
      <style>{FONT_CSS}</style>
      {photo && <Img src={staticFile(`graded2x/${photo}.jpg`)} style={{ position: "absolute", inset: 0, width: 1080, height: 1350 }} />}
      {shade && <AbsoluteFill style={{ background: shade }} />}
      <Img src={staticFile("grain.png")} style={{ position: "absolute", inset: 0, width: 1080, height: 1350, opacity: grain }} />
      <AbsoluteFill>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
}

// Pinned trio share a kicker: numeral + chapter of the house.
const Kicker = ({ n, label }: { n: string; label: string }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
    <Mono size={22}>{n}</Mono><Rule w={48} /><Mono size={22} color={C.ivory}>{label}</Mono>
  </div>
);
// Signature on every post: small mono line at the foot.
const Foot = ({ left, right, color = C.ivory }: { left: string; right: string; color?: string }) => (
  <div style={{ position: "absolute", left: PAD, right: PAD, bottom: 64, display: "flex", justifyContent: "space-between" }}>
    <Mono size={18} color={color} style={{ opacity: 0.72 }}>{left}</Mono>
    <Mono size={18} color={color} style={{ opacity: 0.72 }}>{right}</Mono>
  </div>
);

// Cohesion system: every post has the same hairline frame, the same kicker (Nº + label) top-left, the same footer,
// and photo posts carry their words in one shared slot at the bottom-left over one shared shade.
// Type tiles (01, 05, 09) run on the diagonal, centred, on wine.
const SHADE = `linear-gradient(180deg, rgba(15,9,10,0.6) 0%, rgba(15,9,10,0) 17%, rgba(15,9,10,0) 46%, rgba(15,9,10,0.88) 74%, ${C.ink} 100%)`;
const WINE_BG = `radial-gradient(ellipse 90% 70% at 50% 40%, #7A0611 0%, ${C.wine} 48%, ${C.ox} 100%)`;
const Hair = () => <div style={{ position: "absolute", left: 40, right: 40, top: 40, bottom: 40, border: "1px solid rgba(244,236,222,0.22)" }} />;
// The top-left "Nº NN — label" kicker is off on every post (user 2026-12-07).
const Top = (_: { n: string; label: string }) => null;
const Sign = () => <Foot left="The House of Elsewhere" right="Sydney" />;
const Slot = ({ children }: { children: React.ReactNode }) => (
  <div style={{ position: "absolute", left: PAD, right: PAD, bottom: 152, display: "flex", flexDirection: "column" }}>{children}</div>
);
const Photo = ({ n, label, photo, children }: { n: string; label: string; photo: string; children: React.ReactNode }) => (
  <Frame photo={photo} shade={SHADE}><Hair /><Top n={n} label={label} /><Slot>{children}</Slot><Sign /></Frame>
);
const Line = ({ a, b }: { a: string; b: string }) => <Display size={84}>{a}<br /><It>{b}</It></Display>;
const Note = ({ children }: { children: React.ReactNode }) => <Body size={28} style={{ marginTop: 24, maxWidth: 780 }}>{children}</Body>;

// ---- Posts. Words live once: the headline on the picture, everything else in the caption (user, 2026-12-04).
// No dates, no entry process: the house is introduced before any event (user, 2026-12-04).

const Logo = ({ n, label }: { n: string; label: string }) => (
  <Frame bg={WINE_BG}>
    <Hair /><Top n={n} label={label} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 470, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile("logo/lockup-4x.png")} style={{ width: 920 }} />
    </div>
    <Sign />
  </Frame>
);
// lit: centre-lit like the archway post (a warm red glow behind the words, falling to ink at the edges)
const LIT_SHADE = "radial-gradient(ellipse 62% 48% at 50% 50%, rgba(150,18,26,0.22) 0%, rgba(92,1,8,0.5) 38%, rgba(40,3,8,0.86) 70%, rgba(12,6,7,0.97) 100%)";
const Tile = ({ n, label, photo, lit, children }: { n: string; label: string; photo?: string; lit?: boolean; children: React.ReactNode }) => (
  <Frame bg={WINE_BG} photo={photo} shade={photo ? (lit ? LIT_SHADE : `linear-gradient(180deg, rgba(92,1,8,0.62) 0%, rgba(60,2,8,0.5) 45%, rgba(15,9,10,0.7) 70%, rgba(15,9,10,0.92) 100%)`) : undefined}>
    {lit && <AbsoluteFill style={{ background: "radial-gradient(ellipse 40% 30% at 50% 50%, rgba(255,90,70,0.30) 0%, rgba(220,40,36,0.14) 45%, rgba(0,0,0,0) 100%)" }} />}
    <Hair /><Top n={n} label={label} />
    <div style={{ position: "absolute", left: PAD, right: PAD, top: 0, bottom: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", paddingBottom: 40 }}>
      <Door w={230} />
      {children}
    </div>
    <Sign />
  </Frame>
);
const DoorTile = ({ n, label = "The Door" }: { n: string; label?: string }) => (
  <Tile n={n} label={label}><Caps size={176} style={{ marginTop: 70, whiteSpace: "nowrap" }}>Door to<br />Elsewhere.</Caps></Tile>
);
const NotEveryone = ({ n, label = "The Invitation" }: { n: string; label?: string }) => (
  <Tile n={n} label={label} photo="sydney" lit><Caps size={150} style={{ marginTop: 70, whiteSpace: "nowrap" }}>Not everyone<br />gets in.</Caps></Tile>
);
const Philosophy = ({ n, label = "The Philosophy" }: { n: string; label?: string }) => <Photo n={n} label={label} photo="archway"><Line a="A world beyond" b="the ordinary." /></Photo>;
const Soon = ({ n, label = "Coming Soon" }: { n: string; label?: string }) => <Photo n={n} label={label} photo="crowd"><Line a="Elsewhere is" b="almost here." /></Photo>;
const Company = ({ n, label = "The Company" }: { n: string; label?: string }) => <Photo n={n} label={label} photo="toast"><Display size={76}>Don&apos;t wait for company.<br /><It>The company is<br />already inside.</It></Display></Photo>;
const Guests = ({ n, label = "The Guests" }: { n: string; label?: string }) => (
  <Photo n={n} label={label} photo="sunset"><Display size={78}>The right people.<br />The right place.<br /><It>The right night.</It></Display></Photo>
);
const Night = ({ n, label = "The Night" }: { n: string; label?: string }) => <Photo n={n} label={label} photo="handsup"><Line a="Some nights" b="are different." /></Photo>;
const Floor = ({ n, label = "The Floor" }: { n: string; label?: string }) => <Photo n={n} label={label} photo="flashdance"><Line a="Arrive as yourself." b="Leave from Elsewhere." /></Photo>;
// The Door chapter: stock objects, graded.
const Seal = ({ n, label = "The Door" }: { n: string; label?: string }) => <Photo n={n} label={label} photo="waxseal"><Line a="Kept" b="under seal." /></Photo>;
const LitArch = ({ n, label = "The Door" }: { n: string; label?: string }) => <Photo n={n} label={label} photo="litarch"><Line a="Behind every door," b="Elsewhere." /></Photo>;
const AlmostHere = ({ n, label = "The Night" }: { n: string; label?: string }) => (
  <Tile n={n} label={label} photo="crowd"><Caps size={200} style={{ marginTop: 70 }}>Almost<br />here.</Caps></Tile>
);

// Post 07, "The Sound" (user 2026-12-07): five options that say the music is not only Bollywood. Genres are placeholders.
const SideAB = ({ n = "07", label = "The Sound" }: { n?: string; label?: string }) => {
  const Side = ({ side, name, list }: { side: string; name: string; list: string }) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Mono size={22}>{side}</Mono>
      <Display size={110} style={{ marginTop: 10 }}><It>{name}</It></Display>
      <Caps size={50} color={C.ivory2} style={{ marginTop: 18, letterSpacing: "0.06em" }}>{list}</Caps>
    </div>
  );
  return (
    <Frame bg={WINE_BG}>
      <Hair /><Top n={n} label={label} />
      <div style={{ position: "absolute", left: PAD, right: PAD, top: 0, bottom: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: 54, paddingBottom: 30 }}>
        <Side side="Side A" name="Home." list="Bollywood · Bhangra · Desi hip-hop" />
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}><Rule w={120} /><svg viewBox="0 0 20 20" style={{ width: 22 }}><path d="M10 0l2.2 7.8L20 10l-7.8 2.2L10 20l-2.2-7.8L0 10l7.8-2.2z" fill={C.gold} /></svg><Rule w={120} /></div>
        <Side side="Side B" name="Elsewhere." list="House · Afrobeats · Disco · Techno" />
      </div>
      <Sign />
    </Frame>
  );
};
const Stack = ({ n = "07", label = "The Sound" }: { n?: string; label?: string }) => (
  <Frame bg={WINE_BG}>
    <Hair /><Top n={n} label={label} />
    <div style={{ position: "absolute", left: PAD, right: PAD, top: 190, bottom: 150, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      {["Bollywood", "House", "Afrobeats", "Disco", "Hip-hop", "Techno"].map((g, i) => (
        <Caps key={g} size={128} color={i % 2 ? C.gold : C.ivory}>{g}</Caps>
      ))}
      <Display size={96} color={C.ivory} style={{ marginTop: 22 }}><It>& Elsewhere.</It></Display>
    </div>
    <Sign />
  </Frame>
);
const Begin = ({ n = "07", label = "The Sound" }: { n?: string; label?: string }) => (
  <Tile n={n} label={label}><Caps size={150} style={{ marginTop: 70, whiteSpace: "nowrap" }}>Bollywood is<br />where we<br />begin.</Caps></Tile>
);
const Rooms = ({ n = "07", label = "The Sound" }: { n?: string; label?: string }) => (
  <Photo n={n} label={label} photo="handsup"><Line a="Every room plays" b="a different song." /></Photo>
);
const NeverSame = ({ n = "07", label = "The Sound" }: { n?: string; label?: string }) => (
  <Photo n={n} label={label} photo="reddancer"><Line a="Same house." b="Never the same night." /></Photo>
);
// Side A / Side B, five versions closer to the theme (user 2026-12-07 picked Side A / Side B; ghar = home, Elsewhere = the rest).
// the client's genres (user 2026-12-07)
const GA = ["Bollywood", "Afro", "House"], GB = ["Techno", "Electronic", "International & Commercial"];
const StarG = ({ w = 22, c = C.gold }: { w?: number; c?: string }) => <svg viewBox="0 0 20 20" style={{ width: w, height: w, flex: "none" }}><path d="M10 0l2.2 7.8L20 10l-7.8 2.2L10 20l-2.2-7.8L0 10l7.8-2.2z" fill={c} /></svg>;
const Centre = ({ children, top = 0, bottom = 0, gap = 0 }: { children: React.ReactNode; top?: number; bottom?: number; gap?: number }) => (
  <div style={{ position: "absolute", left: PAD, right: PAD, top, bottom, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap }}>{children}</div>
);

// 1. The back of the sleeve: an LP tracklist, A1-A3 / B1-B4, catalogue line, "recorded in Sydney".
const AB1 = ({ n = "07", label = "The Sound" }: { n?: string; label?: string }) => {
  const Col = ({ side, name, list, p }: { side: string; name: string; list: string[]; p: string }) => (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 30 }}>
      <Mono size={20}>{side}</Mono>
      <Display size={96} style={{ marginBottom: 26 }}><It>{name}</It></Display>
      {list.map((g, i) => (
        <div key={g} style={{ display: "flex", alignItems: "baseline", gap: 18, borderBottom: "1px solid rgba(244,236,222,0.16)", paddingBottom: 22 }}>
          <Mono size={22}>{p}{i + 1}</Mono><Display size={54}>{g}</Display>
        </div>
      ))}
    </div>
  );
  return (
    <Frame bg={WINE_BG}>
      <Hair /><Top n={n} label={label} />
      <div style={{ position: "absolute", left: PAD, right: PAD, top: 270, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <Mono size={20} color={C.ivory}>The House of Elsewhere · LP Nº 1 · 33⅓ rpm</Mono>
        <div style={{ width: "100%", height: 2, background: C.gold, marginTop: 10 }} />
        <div style={{ width: "100%", height: 1, background: C.gold, opacity: 0.6 }} />
      </div>
      <div style={{ position: "absolute", left: PAD, right: PAD, top: 420, display: "flex", gap: 56 }}>
        <Col side="Side A" name="Home." list={GA} p="A" />
        <Col side="Side B" name="Elsewhere." list={GB} p="B" />
      </div>
      <div style={{ position: "absolute", left: PAD, right: PAD, bottom: 150, display: "flex", alignItems: "center", gap: 18 }}>
        <StarG /><Mono size={18} color={C.ivory} style={{ opacity: 0.8 }}>Recorded live in Sydney · Play it loud</Mono>
      </div>
      <Sign />
    </Frame>
  );
};

// 2. The two labels: Side A and Side B as two records, overlapping, grooves and spindle holes.
const Disc = ({ size, side, name, list, labelBg, ink }: { size: number; side: string; name: string; list: string[]; labelBg: string; ink: string }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", position: "relative", background: "radial-gradient(circle, #1c1416 0%, #0b0708 70%, #050304 100%)", boxShadow: "0 30px 60px rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center" }}>
    {[0.94, 0.86, 0.78, 0.7, 0.62].map((k) => <div key={k} style={{ position: "absolute", width: size * k, height: size * k, borderRadius: "50%", border: "1px solid rgba(244,236,222,0.07)" }} />)}
    <div style={{ position: "absolute", width: size, height: size, borderRadius: "50%", background: "linear-gradient(135deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 35%, rgba(255,255,255,0) 65%, rgba(255,255,255,0.06) 100%)" }} />
    <div style={{ position: "relative", width: size * 0.56, height: size * 0.56, borderRadius: "50%", background: labelBg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
      <Mono size={18} color={ink}>Rayghar · {side}</Mono>
      <Display size={size * 0.1} color={ink}><It>{name}</It></Display>
      <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#0b0708", margin: "10px 0" }} />
      {list.map((g) => <Mono key={g} size={19} color={ink} style={{ letterSpacing: "0.1em" }}>{g}</Mono>)}
    </div>
  </div>
);
const AB2 = ({ n = "07", label = "The Sound" }: { n?: string; label?: string }) => (
  <Frame bg={WINE_BG}>
    <Hair /><Top n={n} label={label} />
    <div style={{ position: "absolute", left: 70, top: 190 }}><Disc size={620} side="Side A" name="Home." list={GA} labelBg={C.ivory} ink={C.wine} /></div>
    <div style={{ position: "absolute", right: 70, top: 600 }}><Disc size={620} side="Side B" name="Elsewhere." list={GB} labelBg="#8E0A17" ink={C.ivory} /></div>
    <Sign />
  </Frame>
);

// 3. The programme: an ivory letterpress dance card, as the invitation would print it.
const AB3 = ({ n = "07", label = "The Sound" }: { n?: string; label?: string }) => (
  <Frame bg={WINE_BG}>
    <Hair /><Top n={n} label={label} />
    <div style={{ position: "absolute", left: 170, right: 170, top: 200, bottom: 180, background: "radial-gradient(ellipse at 40% 30%, #FFFDF8 0%, #F4ECDE 70%, #E8DCC6 100%)", boxShadow: "0 30px 70px rgba(0,0,0,0.5)", padding: 22 }}>
      <div style={{ position: "absolute", inset: 22, border: `2px solid ${C.gold}` }} />
      <div style={{ position: "absolute", inset: 32, border: `1px solid ${C.gold}`, opacity: 0.7 }} />
      <Img src={staticFile("grain.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.18, mixBlendMode: "multiply" }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: 16, color: C.wine }}>
        <Mono size={18} color={C.wine}>The programme</Mono>
        <Display size={64} color={C.wine}><It>Side A</It> · Home</Display>
        {GA.map((g) => <Caps key={g} size={46} color={C.ink} style={{ letterSpacing: "0.08em" }}>{g}</Caps>)}
        <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "18px 0" }}><Rule w={90} /><StarG w={20} /><Rule w={90} /></div>
        <Display size={64} color={C.wine}><It>Side B</It> · Elsewhere</Display>
        {GB.map((g) => <Caps key={g} size={46} color={C.ink} style={{ letterSpacing: "0.08em" }}>{g}</Caps>)}
        <Mono size={15} color={C.wine} style={{ marginTop: 22, opacity: 0.8 }}>Admit the invited</Mono>
      </div>
    </div>
    <Sign />
  </Frame>
);

// 4. Through the Door: Side A is the room you know; the Door opens on Side B.
const AB4 = ({ n = "07", label = "The Sound" }: { n?: string; label?: string }) => (
  <Frame bg={WINE_BG}>
    <Hair /><Top n={n} label={label} />
    <Centre top={190} bottom={170} gap={36}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <Mono size={20}>Side A · Home</Mono>
        <Caps size={44} color={C.ivory2} style={{ letterSpacing: "0.06em" }}>{GA.join(" · ")}</Caps>
      </div>
      <div style={{ position: "relative", width: 560, height: 760 }}>
        <div style={{ position: "absolute", left: 22, right: 22, top: 22, bottom: 0, borderRadius: "258px 258px 0 0", background: "radial-gradient(ellipse 70% 60% at 50% 55%, #E0402E 0%, #A0101C 40%, #4A030A 100%)" }} />
        <svg viewBox="0 0 560 760" style={{ position: "absolute", inset: 0, width: 560, height: 760 }}>
          <g fill="none" stroke={C.ivory}><path d="M6 760V280a274 274 0 0 1 548 0v480" strokeWidth={10} /><path d="M40 760V286a240 240 0 0 1 480 0v474" strokeWidth={3} /></g>
        </svg>
        <div style={{ position: "absolute", left: 60, right: 60, top: 150, bottom: 40, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
          <StarG w={34} c={C.ivory} />
          <Mono size={20} color={C.ivory}>Side B</Mono>
          <Display size={84}><It>Elsewhere.</It></Display>
          {GB.map((g) => <Caps key={g} size={52} style={{ letterSpacing: "0.06em" }}>{g}</Caps>)}
        </div>
      </div>
    </Centre>
    <Sign />
  </Frame>
);

// 5. The dial: tune from Home (Side A) to Elsewhere (Side B); the needle sits between the two.
const AB5 = ({ n = "07", label = "The Sound" }: { n?: string; label?: string }) => {
  const all = [...GA.map((g) => [g, "A"]), ...GB.map((g) => [g, "B"])] as [string, string][];
  const top = 440, step = 80;
  return (
    <Frame bg={WINE_BG}>
      <Hair /><Top n={n} label={label} />
      <div style={{ position: "absolute", left: PAD, top: 210 }}><Mono size={20}>Side A</Mono><Display size={72}><It>Home.</It></Display></div>
      <div style={{ position: "absolute", right: PAD, bottom: 150, textAlign: "right" }}><Mono size={20}>Side B</Mono><Display size={72}><It>Elsewhere.</It></Display></div>
      <div style={{ position: "absolute", left: 540, top: top - 30, width: 2, height: step * 6 + 60, background: "rgba(244,236,222,0.5)" }} />
      {Array.from({ length: 31 }).map((_, i) => <div key={i} style={{ position: "absolute", left: i % 5 ? 528 : 516, top: top - 30 + i * ((step * 6 + 60) / 30), width: i % 5 ? 26 : 50, height: 2, background: "rgba(244,236,222,0.45)" }} />)}
      {all.map(([g, side], i) => (
        <div key={g} style={{ position: "absolute", top: top + i * step - 30, ...(i % 2 ? { left: 600 } : { right: 1080 - 480 }), textAlign: i % 2 ? "left" : "right" }}>
          <Caps size={60} color={side === "A" ? C.ivory : C.ivory} style={{ letterSpacing: "0.04em", opacity: side === "A" ? 0.95 : 0.95 }}>{g}</Caps>
        </div>
      ))}
      <div style={{ position: "absolute", left: 470, top: top + step * 2.5 - 1, width: 170, height: 4, background: "#FF5A4A", boxShadow: "0 0 18px 4px rgba(255,70,60,0.7)" }} />
      <div style={{ position: "absolute", left: 452, top: top + step * 2.5 - 9, width: 20, height: 20, borderRadius: "50%", background: "#FF5A4A", boxShadow: "0 0 18px 4px rgba(255,70,60,0.7)" }} />
      <Sign />
    </Frame>
  );
};
const AB: [string, React.FC][] = [["1", AB1], ["2", AB2], ["3", AB3], ["4", AB4], ["5", AB5]];
// Side A / Side B, round 2 (user: "all are poorly done"): a rendered vinyl (media/props/vinyl.png, grooves + track gaps +
// sheen), the gold-foil sleeve (media/props/sleeve.jpg), and the grid's own photo / headline system.
const Spot = ({ x = 50, y = 35, a = 0.5 }: { x?: number; y?: number; a?: number }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 55% at ${x}% ${y}%, rgba(150,16,26,${a}) 0%, rgba(70,4,12,${a * 0.5}) 45%, rgba(0,0,0,0) 80%)` }} />
);
const Vinyl = ({ d, label, rot = 0, style = {} }: { d: number; label: React.ReactNode; rot?: number; style?: React.CSSProperties }) => (
  <div style={{ position: "absolute", width: d, height: d, borderRadius: "50%", boxShadow: `0 ${d * 0.04}px ${d * 0.09}px rgba(0,0,0,0.6)`, ...style }}>
    <div style={{ position: "absolute", left: d * 0.31, top: d * 0.31, width: d * 0.38, height: d * 0.38, borderRadius: "50%", overflow: "hidden", transform: `rotate(${rot}deg)` }}>{label}</div>
    <Img src={staticFile("props/vinyl.png")} style={{ position: "absolute", inset: 0, width: d, height: d }} />
    <div style={{ position: "absolute", left: d / 2 - d * 0.009, top: d / 2 - d * 0.009, width: d * 0.018, height: d * 0.018, borderRadius: "50%", background: "#0b0708", boxShadow: "inset 0 1px 2px rgba(0,0,0,0.8)" }} />
  </div>
);
// A record label: printed paper, a fine ring, type set round the spindle.
const Label = ({ d, side, name, list, bg, ink, accent }: { d: number; side: string; name: string; list?: string[]; bg: string; ink: string; accent: string }) => (
  <div style={{ position: "absolute", inset: 0, background: bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
    <div style={{ position: "absolute", inset: d * 0.035, borderRadius: "50%", border: `${Math.max(1, d * 0.004)}px solid ${accent}` }} />
    <div style={{ position: "absolute", top: d * 0.14, width: "100%", textAlign: "center" }}><Mono size={d * 0.045} color={accent} style={{ letterSpacing: "0.3em", marginRight: "-0.3em" }}>Rayghar</Mono></div>
    <div style={{ position: "absolute", top: d * 0.23, width: "100%", textAlign: "center" }}><Display size={d * 0.15} color={ink}><It>{name}</It></Display></div>
    <div style={{ position: "absolute", top: d * 0.44, left: d * 0.12, width: d * 0.22, textAlign: "center" }}><Mono size={d * 0.04} color={accent}>{side}</Mono></div>
    <div style={{ position: "absolute", top: d * 0.44, right: d * 0.12, width: d * 0.22, textAlign: "center" }}><Mono size={d * 0.04} color={accent}>33⅓</Mono></div>
    {list && <div style={{ position: "absolute", top: d * 0.6, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: d * 0.012 }}>
      {list.map((g, i) => <Mono key={g} size={d * 0.04} color={ink} style={{ letterSpacing: "0.14em", whiteSpace: "pre-line", textAlign: "center", lineHeight: 1.3 }}>{name.slice(-1)}{i + 1} · {g.replace(" & ", "\n& ")}</Mono>)}
    </div>}
    <Img src={staticFile("grain.png")} style={{ position: "absolute", inset: 0, width: d, height: d, objectFit: "cover", opacity: 0.22, mixBlendMode: "multiply" }} />
  </div>
);
const GenreLines = ({ size = 21 }: { size?: number }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 30 }}>
    <div style={{ display: "flex", gap: 18, alignItems: "baseline" }}><Mono size={size}>Side A</Mono><Mono size={size} color={C.ivory}>{GA.join("  ·  ")}</Mono></div>
    <div style={{ display: "flex", gap: 18, alignItems: "baseline" }}><Mono size={size}>Side B</Mono><Mono size={size} color={C.ivory}>{GB.join("  ·  ")}</Mono></div>
  </div>
);
const HEAD = { a: "Bollywood is one track.", b: "Play the whole record." };

// 1. The pressing: the gold-foil sleeve with the record half out of it.
const SA1 = ({ n = "07", label = "The Sound" }: { n?: string; label?: string }) => (
  <Frame bg={C.ink}>
    <Spot x={50} y={34} a={0.75} />
    <Hair /><Top n={n} label={label} />
    <Vinyl d={600} rot={-18} style={{ left: 400, top: 175 }} label={<Label d={228} side="LP Nº 1" name="Side A" bg={C.ivory} ink={C.wine} accent={C.wine} />} />
    <div style={{ position: "absolute", left: 120, top: 200, width: 600, height: 600, transform: "rotate(-2.5deg)", boxShadow: "0 40px 80px rgba(0,0,0,0.65), 0 0 0 1px rgba(0,0,0,0.4)" }}>
      <Img src={staticFile("props/sleeve.jpg")} style={{ width: 600, height: 600 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(120deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 40%, rgba(0,0,0,0.18) 100%)" }} />
    </div>
    <Slot><Display size={76}>{HEAD.a}<br /><It>{HEAD.b}</It></Display><GenreLines /></Slot>
    <Sign />
  </Frame>
);
// 2. The turntable: the grid's photo system, headline + both sides' genres in the slot.
const SA2 = ({ n = "07", label = "The Sound" }: { n?: string; label?: string }) => (
  <Frame photo="turntable" shade={SHADE}><Hair /><Top n={n} label={label} />
    <Slot><Display size={76}>{HEAD.a}<br /><It>{HEAD.b}</It></Display><GenreLines /></Slot><Sign /></Frame>
);
// 3. Turn it over: one record, huge, half off the frame; its label carries Side A; the headline turns it over.
const SA3 = ({ n = "07", label = "The Sound" }: { n?: string; label?: string }) => (
  <Frame bg={C.ink}>
    <Spot x={70} y={30} a={0.7} />
    <Vinyl d={1300} rot={-8} style={{ left: 110, top: -150 }} label={<Label d={494} side="LP Nº 1" name="Side A" list={GA} bg={C.ivory} ink={C.wine} accent={C.wine} />} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(15,9,10,0) 55%, rgba(15,9,10,0.9) 75%, #0F090A 100%)" }} />
    <Hair /><Top n={n} label={label} />
    <Slot><Display size={80}>Bollywood is one track.<br /><It>Now turn it over.</It></Display>
      <div style={{ display: "flex", gap: 18, alignItems: "baseline", marginTop: 30 }}><Mono size={21}>Side B</Mono><Mono size={21} color={C.ivory}>{GB.join("  ·  ")}</Mono></div>
    </Slot>
    <Sign />
  </Frame>
);
// 4. Both sides: two records from above on the dark bar top, one label ivory (home), one wine and gold (Elsewhere).
const SA4 = ({ n = "07", label = "The Sound" }: { n?: string; label?: string }) => (
  <Frame bg={C.ink}>
    <Spot x={45} y={35} a={0.8} />
    <Hair /><Top n={n} label={label} />
    <Vinyl d={560} rot={-12} style={{ left: 70, top: 170 }} label={<Label d={213} side="LP Nº 1" name="Side A" list={GA} bg={C.ivory} ink={C.wine} accent={C.wine} />} />
    <Vinyl d={560} rot={10} style={{ left: 450, top: 420 }} label={<Label d={213} side="LP Nº 1" name="Side B" list={GB} bg="#6E0612" ink={C.ivory} accent={C.gold} />} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(15,9,10,0) 68%, rgba(15,9,10,0.9) 82%, #0F090A 100%)" }} />
    <Slot><Display size={72}>Two sides.<br /><It>Every sound.</It></Display></Slot>
    <Sign />
  </Frame>
);
// 5. The sleeve's back: an ivory letterpress card on the wine, Bodoni A and B, tracklist, gold rules.
const SA5 = ({ n = "07", label = "The Sound" }: { n?: string; label?: string }) => {
  const Side = ({ big, name, list, p }: { big: string; name: string; list: string[]; p: string }) => (
    <div style={{ display: "flex", gap: 34, alignItems: "flex-start" }}>
      <div style={{ fontFamily: F.display, fontStyle: "italic", fontSize: 210, lineHeight: 0.8, color: "#9A7432", width: 150, textAlign: "center", textShadow: "0 1px 0 rgba(255,255,255,0.7), 0 -1px 0 rgba(60,30,10,0.25)" }}>{big}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingTop: 6 }}>
        <Display size={58} color={C.wine}><It>{name}</It></Display>
        {list.map((g, i) => (
          <div key={g} style={{ display: "flex", gap: 16, alignItems: "baseline", width: 420, borderBottom: "1px solid rgba(92,1,8,0.18)", paddingBottom: 6 }}>
            <Mono size={17} color="#9A7432">{p}{i + 1}</Mono><Caps size={34} color={C.ink} style={{ letterSpacing: "0.08em" }}>{g}</Caps>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <Frame bg={WINE_BG}>
      <Spot x={50} y={45} a={0.4} />
      <Hair /><Top n={n} label={label} />
      <div style={{ position: "absolute", left: 140, top: 205, width: 800, height: 940, transform: "rotate(-1.5deg)", background: "radial-gradient(ellipse at 35% 25%, #FFFDF8 0%, #F6EFE2 55%, #E6D8C0 100%)", boxShadow: "0 40px 90px rgba(0,0,0,0.55)" }}>
        <Img src={staticFile("grain.png")} style={{ position: "absolute", inset: 0, width: 800, height: 940, objectFit: "cover", opacity: 0.28, mixBlendMode: "multiply" }} />
        <div style={{ position: "absolute", inset: 26, border: "2.5px solid #A8803A" }} />
        <div style={{ position: "absolute", inset: 36, border: "1px solid #A8803A", opacity: 0.7 }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 78, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <Img src={staticFile("logo/wordmark-gold.png")} style={{ width: 300 }} />
          <Mono size={16} color={C.wine}>LP Nº 1 · The House of Elsewhere</Mono>
        </div>
        <div style={{ position: "absolute", left: 80, top: 260, display: "flex", flexDirection: "column", gap: 54 }}>
          <Side big="A" name="Side A" list={GA} p="A" />
          <Side big="B" name="Side B" list={GB} p="B" />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 64, textAlign: "center" }}><Mono size={15} color={C.wine}>Pressed in Sydney · Play it loud</Mono></div>
      </div>
      <Sign />
    </Frame>
  );
};
// 1, ultra-luxe (user 2026-12-07 picked option 1: "improve 10x, hyper-realistic, gold foil letterpress, textured maroon").
// The sleeve is a rendered board (tools/sleeve_lux.py): linen-finish maroon, the lockup gold-foil letterpressed.
const SA1X = () => (
  <Frame bg="#0B0708" grain={0.35}>
    {/* a dark velvet surface under a warm spot */}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 55% at 46% 36%, rgba(120,22,26,0.55) 0%, rgba(50,8,12,0.45) 45%, rgba(0,0,0,0) 78%)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 40% 26% at 42% 30%, rgba(255,190,150,0.10) 0%, rgba(0,0,0,0) 100%)" }} />
    <Hair />
    {/* the record, half out, its own soft shadow on the surface */}
    <div style={{ position: "absolute", left: 452, top: 218, width: 600, height: 600, borderRadius: "50%", boxShadow: "18px 40px 60px rgba(0,0,0,0.75), 4px 8px 10px rgba(0,0,0,0.6)" }} />
    <Vinyl d={600} rot={-18} style={{ left: 452, top: 210, boxShadow: "none" }} label={<Label d={228} side="LP Nº 1" name="Side A" bg={C.ivory} ink={C.wine} accent={C.wine} />} />
    {/* the sleeve */}
    <div style={{ position: "absolute", left: 92, top: 186, width: 660, height: 660, transform: "rotate(-2.2deg)", boxShadow: "26px 52px 80px rgba(0,0,0,0.78), 6px 12px 16px rgba(0,0,0,0.55), 0 0 0 1px rgba(0,0,0,0.5)" }}>
      <Img src={staticFile("props/sleeve-lux.jpg")} style={{ width: 660, height: 660 }} />
      {/* the room's light across the board: one broad soft sheen, and the far corner falling off */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(118deg, rgba(255,220,200,0.10) 0%, rgba(255,220,200,0.04) 30%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.28) 100%)" }} />
      {/* the record's edge pressing through the open side */}
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 3, background: "linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.02))" }} />
    </div>
    <Slot><Display size={76}>{HEAD.a}<br /><It>{HEAD.b}</It></Display><GenreLines /></Slot>
    <Sign />
  </Frame>
);
// Post 07, round 3 (user 2026-12-07): a low camera at the sleeve's edge; the foil logo in focus, the record melting into blur.
const SA1Y = () => (
  <Frame photo="coverangle" shade={`linear-gradient(180deg, rgba(15,9,10,0) 0%, rgba(15,9,10,0) 58%, rgba(15,9,10,0.82) 78%, ${C.ink} 100%)`} grain={0.3}>
    <Hair />
    <Slot><Display size={76}>{HEAD.a}<br /><It>{HEAD.b}</It></Display><GenreLines /></Slot>
    <Sign />
  </Frame>
);
const SA: [string, React.FC][] = [["1", SA1], ["2", SA2], ["3", SA3], ["4", SA4], ["5", SA5]];
const SOUND: [string, React.FC][] = [["a", SideAB], ["b", Stack], ["c", Begin], ["d", Rooms], ["e", NeverSame]];

// The logo across three posts. Laid out in profile-grid space: each post shows its centre 1012 px in the grid,
// so the three crops meet edge to edge. Rendered once at 3104 x 1350 and cut into three 1080 x 1350 posts.
const CROP = 1012, BLEED = 34, TRI_W = CROP * 3 + BLEED * 2, TAG_Y = 1150;
const Triptych = () => (
  <AbsoluteFill style={{ background: C.ink, overflow: "hidden" }}>
    <style>{FONT_CSS}</style>
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 60% 80% at 50% 45%, #7A0611 0%, ${C.wine} 50%, ${C.ox} 100%)` }} />
    {[0, 1, 2].map((i) => <Img key={i} src={staticFile("grain.png")} style={{ position: "absolute", top: 0, left: BLEED + i * CROP - 34, width: 1080, height: 1350, opacity: 0.55 }} />)}
    <div style={{ position: "absolute", left: BLEED + 40, right: BLEED + 40, top: 40, bottom: 40, border: "1px solid rgba(244,236,222,0.22)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingBottom: 30 }}>
      <Img src={staticFile("logo/lockup-4x.png")} style={{ width: 2640 }} />
    </div>
    {/* Invite only ✦ Music ✦ Culture ✦ Connection, spaced as in the hero; each word sits inside one post, never on a seam */}
    {([["Invite only", 828], ["Music", 1314], ["Culture", 1751], ["Connection", 2269]] as [string, number][]).map(([t, x]) => (
      <div key={t} style={{ position: "absolute", top: TAG_Y, left: x - 300, width: 600, textAlign: "center" }}><Mono size={30} color={C.ivory} style={{ letterSpacing: "0.34em", marginRight: "-0.34em" }}>{t}</Mono></div>
    ))}
    {[1113, 1525, 1991].map((x) => <svg key={x} viewBox="0 0 20 20" style={{ position: "absolute", top: TAG_Y + 3, left: x - 11, width: 22, height: 22 }}><path d="M10 0l2.2 7.8L20 10l-7.8 2.2L10 20l-2.2-7.8L0 10l7.8-2.2z" fill={C.gold} /></svg>)}
    <div style={{ position: "absolute", left: BLEED + PAD, right: BLEED + PAD, bottom: 64, display: "flex", justifyContent: "space-between" }}>
      <Mono size={18} color={C.ivory} style={{ opacity: 0.72 }}>The House of Elsewhere</Mono>
      <Mono size={18} color={C.ivory} style={{ opacity: 0.72 }}>Sydney</Mono>
    </div>
  </AbsoluteFill>
);

// Every post renders at 2x (2160 x 2700): the 1080 layout scaled up, photos graded at full size.
const X = 2;
const hi = (P: React.FC, w = 1080, h = 1350, k = X) => () => (
  <AbsoluteFill style={{ background: C.ink }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transform: `scale(${k})`, transformOrigin: "0 0" }}><P /></div>
  </AbsoluteFill>
);

// Current grid (posting order = number; the newest sits top-left on the profile).
const CURRENT: React.FC[] = [
  () => <Logo n="01" label="The House" />, () => <Philosophy n="02" />, () => <Soon n="03" />,
  () => <Company n="04" />, () => <DoorTile n="05" />, () => <Guests n="06" />,
  () => <Night n="07" />, () => <Floor n="08" />, () => <NotEveryone n="09" />,
];
// The live grid (user, 2026-12-04): 01-03 the logo, then six house posts, numbered as they post.
const GRID: [string, React.FC][] = [
  ["04", () => <Soon n="04" />], ["05", () => <DoorTile n="05" />], ["06", () => <Company n="06" />],
  ["07", () => <P2C />], ["08", () => <Floor n="08" />], ["09", () => <NotEveryone n="09" />],
];
// Recommended: 01-03 the logo, then three chapters of three. No event, no dates (user, 2026-12-04).
const RECOMMENDED: React.FC[] = [
  () => <Philosophy n="04" label="The House" />, () => <NotEveryone n="05" label="The House" />, () => <Company n="06" label="The House" />,
  () => <Seal n="07" />, () => <DoorTile n="08" />, () => <LitArch n="09" />,
  () => <Night n="10" />, () => <AlmostHere n="11" />, () => <Floor n="12" label="The Night" />,
];
// Highlight covers (1080 x 1920). One system: red light behind, a double gold ring, and a mark drawn from the brand's
// own pieces (the Bodoni R, the Door's arch and star, a filled crescent, the north star). Sized to read at 60 px.
const SW = 2.8;
const Star4 = ({ x, y, r, c = C.ivory }: { x: number; y: number; r: number; c?: string }) => (
  <path d={`M${x} ${y - r}L${x + r * 0.22} ${y - r * 0.22}L${x + r} ${y}L${x + r * 0.22} ${y + r * 0.22}L${x} ${y + r}L${x - r * 0.22} ${y + r * 0.22}L${x - r} ${y}L${x - r * 0.22} ${y - r * 0.22}Z`} fill={c} />
);
const ICONS: Record<string, React.ReactNode> = {
  // the house: a gabled front drawn in the Door's double line, the doorway and two windows lit, a star in the gable
  house: (
    <g>
      <g fill="none" stroke={C.ivory} strokeLinecap="square" strokeLinejoin="miter">
        <path d="M9 29L30 11.5L51 29" strokeWidth={SW} />
        <path d="M15.5 28L30 16L44.5 28" strokeWidth={1.1} />
        <path d="M13.5 27.5V52M46.5 27.5V52" strokeWidth={SW} />
        <path d="M18 52V31.5M42 52V31.5" strokeWidth={1.1} />
        <path d="M8 52.6h44" strokeWidth={SW} />
      </g>
      <path d="M25.5 52V42a4.5 4.5 0 0 1 9 0V52z" fill={C.ivory} />
      <Star4 x={30} y={24} r={3.6} />
    </g>
  ),
  door: (
    <g>
      <g fill="none" stroke={C.ivory} strokeLinecap="square"><path d="M17 52V27a13 13 0 0 1 26 0v25" strokeWidth={SW} /><path d="M21.5 52V27.5a8.5 8.5 0 0 1 17 0V52" strokeWidth={1.1} /><path d="M12 52.6h36" strokeWidth={SW} /></g>
      <Star4 x={30} y={34} r={5.2} />
    </g>
  ),
  night: (
    <g>
      <path d="M35 9a21 21 0 1 0 16 33.5A17.5 17.5 0 0 1 35 9z" fill={C.ivory} />
      <Star4 x={46} y={15} r={4} />
      <Star4 x={51.5} y={26} r={2.2} />
    </g>
  ),
  elsewhere: (
    <g>
      <g stroke={C.ivory} strokeWidth={0.9} opacity={0.7}>
        <path d="M30 2v10M30 48v10M2 30h10M48 30h10" />
        <path d="M12 12l6 6M48 12l-6 6M12 48l6-6M48 48l-6-6" opacity={0.6} />
      </g>
      <Star4 x={30} y={30} r={17} />
    </g>
  ),
};
const Cover = ({ icon }: { icon: string }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, #5E0710 0%, ${C.ox} 46%, ${C.ink} 78%)`, alignItems: "center", justifyContent: "center" }}>
    <style>{FONT_CSS}</style>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, rgba(190,24,34,0.55) 0%, rgba(122,6,17,0.25) 22%, rgba(0,0,0,0) 40%)" }} />
    <Img src={staticFile("grain.png")} style={{ position: "absolute", inset: 0, width: 1080, height: 1920, opacity: 0.55 }} />
    <div style={{ position: "absolute", width: 860, height: 860, borderRadius: "50%", border: "4px solid rgba(174,140,90,0.85)" }} />
    <div style={{ position: "absolute", width: 812, height: 812, borderRadius: "50%", border: "1.5px solid rgba(174,140,90,0.5)" }} />
    {/* the four covers read across the row as one mark (user, 2026-12-04): wing | RA | GA | wing */}
    {icon === "house" || icon === "elsewhere" ? (
      <Img src={staticFile(icon === "house" ? "logo/wing-hi-l.png" : "logo/wing-hi-r.png")} style={{ width: 600, position: "relative", marginTop: -20 }} />
    ) : (
      <div style={{ fontFamily: F.caps, fontWeight: 800, fontVariationSettings: "'wdth' 62", fontSize: 400, lineHeight: 1, letterSpacing: "0.06em", marginRight: "-0.06em", color: C.ivory, position: "relative", marginTop: 10 }}>{icon === "door" ? "RA" : "GA"}</div>
    )}
  </AbsoluteFill>
);
const COVERS = ["house", "door", "night", "elsewhere"];
// Profile picture (1080 x 1080; Instagram crops it to a circle): the Door with its wings, the brand's emblem, in ivory
// on the same red-lit wine as the covers, kept inside the circle's middle 80%.
const Profile = () => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 46%, #7A0914 0%, ${C.wine} 38%, ${C.ox} 72%, #1a0306 100%)`, alignItems: "center", justifyContent: "center" }}>
    <style>{FONT_CSS}</style>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 44%, rgba(214,40,48,0.45) 0%, rgba(122,6,17,0.18) 26%, rgba(0,0,0,0) 46%)" }} />
    <Img src={staticFile("grain.png")} style={{ position: "absolute", inset: 0, width: 1080, height: 1350, opacity: 0.5 }} />
    <div style={{ position: "relative", marginTop: 20 }}><Door w={900} hiRes /></div>
  </AbsoluteFill>
);

// The profile picture's light twin: wine Door on chalk paper (user 2026-12-07: alternate the wine and white pfp).
const ProfileW = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 44%, #FFFEFA 0%, #F8F6F0 55%, #ECE6DB 100%)", alignItems: "center", justifyContent: "center" }}>
    <style>{FONT_CSS}</style>
    <Img src={staticFile("grain.png")} style={{ position: "absolute", inset: 0, width: 1080, height: 1350, opacity: 0.18, mixBlendMode: "multiply" }} />
    <div style={{ position: "relative", marginTop: 20 }}><Door w={900} hiRes wine color={C.wine} /></div>
  </AbsoluteFill>
);

// ---- Post 07, round 4 (user 2026-12-07: "find 5 unique ways; maroon dominant"). Each option is artwork drawn as a mask
// (white = gold foil, green = blind deboss) and pressed into maroon linen by tools/press.py -> media/pressed/mN.jpg.
const FW = "#fff", BG_ = "#0f0";
const MaskBase = ({ children }: { children: React.ReactNode }) => (
  <AbsoluteFill style={{ background: "#000" }}><style>{FONT_CSS}</style>{children}</AbsoluteFill>
);
const LogoW = ({ w }: { w: number }) => <Img src={staticFile("logo/lockup-4x.png")} style={{ width: w, filter: "brightness(0) invert(1)" }} />;
const Abs = ({ top, children, style = {} }: { top: number; children: React.ReactNode; style?: React.CSSProperties }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", ...style }}>{children}</div>
);
const BlindFrame = () => <div style={{ position: "absolute", left: 40, right: 40, top: 40, bottom: 40, border: `2px solid ${BG_}` }} />;
const SIDES: [string, string[]][] = [["Side A", GA], ["Side B", GB]];

// 1. The back cover: the LP's tracklist, foil on linen.
const M1 = () => (
  <MaskBase>
    <BlindFrame />
    <Abs top={118}><LogoW w={430} /></Abs>
    <Abs top={330}><Display size={64} color={FW}>Bollywood is one track.<br /><It>Play the whole record.</It></Display><div style={{ width: 120, height: 2, background: FW, marginTop: 44 }} /></Abs>
    <div style={{ position: "absolute", left: 140, right: 110, top: 700, display: "flex", justifyContent: "space-between" }}>
      {SIDES.map(([side, list], si) => (
        <div key={side} style={{ width: 380 }}>
          <Mono size={24} color={FW} style={{ letterSpacing: "0.3em", marginBottom: 44 }}>{side}</Mono>
          {list.map((g, i) => (
            <div key={g} style={{ display: "flex", gap: 22, alignItems: "baseline", marginBottom: 34 }}>
              <Mono size={18} color={BG_}>{(si ? "B" : "A") + (i + 1)}</Mono>
              <Display size={g.length > 12 ? 46 : 60} color={FW} style={{ lineHeight: 1.1 }}>{g.replace(" & ", " &\n").split("\n").map((l, k) => <div key={k}>{l}</div>)}</Display>
            </div>
          ))}
        </div>
      ))}
    </div>
    <Abs top={1180}><Mono size={18} color={BG_} style={{ letterSpacing: "0.3em" }}>LP Nº 1 · Stereo · The House of Elsewhere · Sydney</Mono></Abs>
  </MaskBase>
);

// 2. The label: the record's centre label filling the frame, the grooves only at the corners.
const LC = { x: 540, y: 590, r: 520 };
const M2 = () => (
  <MaskBase>
    <div style={{ position: "absolute", left: LC.x - LC.r + 26, top: LC.y - LC.r + 26, width: (LC.r - 26) * 2, height: (LC.r - 26) * 2, borderRadius: "50%", border: `2px solid ${BG_}` }} />
    <div style={{ position: "absolute", left: LC.x - 150, top: LC.y - 150, width: 300, height: 300, borderRadius: "50%", border: `2px solid ${BG_}` }} />
    <Abs top={160}><Mono size={18} color={BG_} style={{ letterSpacing: "0.3em" }}>33⅓ RPM · Stereo</Mono></Abs>
    <Abs top={222}><LogoW w={600} /></Abs>
    <Abs top={LC.y - 22} style={{ flexDirection: "row", justifyContent: "space-between", left: 150, right: 150 }}>
      <Mono size={22} color={FW} style={{ letterSpacing: "0.3em" }}>Side A</Mono><Mono size={22} color={FW} style={{ letterSpacing: "0.3em" }}>Side B</Mono>
    </Abs>
    <Abs top={LC.y + 165}><Display size={46} color={FW} style={{ lineHeight: 1.2, fontWeight: 600, textShadow: "1.1px 0 0 #fff, -1.1px 0 0 #fff, 0 1.1px 0 #fff, 0 -1.1px 0 #fff" }}>Bollywood · Afro · House<br />Techno · Electronic<br />International &amp; Commercial</Display></Abs>
  </MaskBase>
);

// 3. The dial: a radio tuning scale with all six stations on it.
const ST = [0, 1, 2, 3, 4, 5].map((i) => 132 + i * 125);
const M3 = () => (
  <MaskBase>
    <BlindFrame />
    <Abs top={128}><LogoW w={380} /></Abs>
    <Abs top={318}><Display size={66} color={FW}>Bollywood is one station.<br /><It>We play the whole dial.</It></Display></Abs>
    <div style={{ position: "absolute", left: 96, right: 96, top: 600, height: 440, border: `3px solid ${FW}`, borderRadius: 22 }}>
      <div style={{ position: "absolute", inset: 14, border: `1.5px solid ${BG_}`, borderRadius: 12 }} />
      <svg viewBox="0 0 888 120" style={{ position: "absolute", left: 0, top: 160, width: 888, height: 120 }}>
        <path d="M30 60H858" stroke={FW} strokeWidth={2.5} />
        {Array.from({ length: 81 }, (_, i) => 40 + i * 10.1).map((x, i) => <path key={i} d={`M${x} ${i % 5 ? 48 : 40}V60`} stroke={BG_} strokeWidth={2} />)}
        {ST.map((x, i) => <path key={`s${i}`} d={`M${x} 24V96`} stroke={FW} strokeWidth={3.5} />)}
        <path d="M132 4V116" stroke={FW} strokeWidth={6} />
        <path d="M121 4h22l-11 14z" fill={FW} />
      </svg>
      {[...GA, ...GB].map((g, i) => (
        <div key={g} style={{ position: "absolute", left: ST[i] - 150, width: 300, top: i % 2 ? 300 : 50, height: 100, display: "flex", alignItems: i % 2 ? "flex-start" : "flex-end", justifyContent: "center", textAlign: "center" }}>
          <Display size={32} color={FW} style={{ fontStyle: "italic", lineHeight: 1.1, maxWidth: i === 5 ? 230 : 300 }}>{g}</Display>
        </div>
      ))}
    </div>
    <Abs top={1150}><Mono size={18} color={BG_} style={{ letterSpacing: "0.3em" }}>The House of Elsewhere · Sydney</Mono></Abs>
  </MaskBase>
);

// 4. The line-up wall: all six set big, Bollywood first of many.
const M4 = () => (
  <MaskBase>
    <BlindFrame />
    <Abs top={112}><LogoW w={330} /></Abs>
    <div style={{ position: "absolute", left: 120, top: 262 }}>
      {["Bollywood", "Afro", "House", "Techno", "Electronic", "International", "& Commercial"].map((g, i) => (
        <div key={g} style={{ display: "flex", alignItems: "baseline", gap: 26, height: 112 }}>
          <Mono size={18} color={BG_} style={{ width: 40 }}>{i < 6 ? `0${i + 1}` : ""}</Mono>
          <Display size={108} color={FW} style={{ fontStyle: i % 2 ? "italic" : "normal", lineHeight: 1 }}>{g}</Display>
        </div>
      ))}
    </div>
    <Abs top={1120}><Display size={44} color={FW} style={{ fontStyle: "italic" }}>Bollywood is just the first line.</Display></Abs>
    <Abs top={1212}><Mono size={17} color={BG_} style={{ letterSpacing: "0.3em" }}>The House of Elsewhere · Sydney</Mono></Abs>
  </MaskBase>
);

const Pressed = ({ n }: { n: number }) => <Img src={staticFile(`pressed/m${n}.jpg`)} style={{ position: "absolute", inset: 0, width: 1080, height: 1350 }} />;
const P1 = () => <AbsoluteFill><Pressed n={1} /></AbsoluteFill>;
const P3 = () => <AbsoluteFill><Pressed n={3} /></AbsoluteFill>;
const P4 = () => <AbsoluteFill><Pressed n={4} /></AbsoluteFill>;
const P2 = () => (
  <AbsoluteFill style={{ background: "#0B0708" }}>
    <style>{FONT_CSS}</style>
    <Img src={staticFile("props/vinyl.png")} style={{ position: "absolute", left: LC.x - 860, top: LC.y - 860, width: 1720, height: 1720 }} />
    <div style={{ position: "absolute", left: LC.x - LC.r, top: LC.y - LC.r, width: LC.r * 2, height: LC.r * 2, borderRadius: "50%", overflow: "hidden", boxShadow: "0 0 0 2px rgba(0,0,0,0.6), 0 0 30px rgba(0,0,0,0.5)" }}>
      <Img src={staticFile("pressed/m2.jpg")} style={{ position: "absolute", left: -(LC.x - LC.r), top: -(LC.y - LC.r), width: 1080, height: 1350 }} />
    </div>
    <div style={{ position: "absolute", left: LC.x - 17, top: LC.y - 17, width: 34, height: 34, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #2a2224, #050304)", boxShadow: "inset 0 2px 4px rgba(0,0,0,0.9)" }} />
    <Abs top={1172}><Display size={54} color={C.ivory}>Bollywood is one track.</Display></Abs>
    <Img src={staticFile("grain.png")} style={{ position: "absolute", inset: 0, width: 1080, height: 1350, opacity: 0.25 }} />
  </AbsoluteFill>
);
// 5. Photo: a dance floor graded into maroon, the six sounds in foil-gold type.
const P5 = () => (
  <Frame photo="maroonfloor" shade={`linear-gradient(180deg, rgba(40,2,8,0.35) 0%, rgba(40,2,8,0) 30%, rgba(40,2,8,0) 45%, rgba(51,4,10,0.9) 72%, #33040A 100%)`} grain={0.4}>
    <Hair />
    <Abs top={110}><Img src={staticFile("logo/lockup-4x.png")} style={{ width: 360 }} /></Abs>
    <Slot>
      <Display size={80}>One night.<br /><It>Every sound.</It></Display>
      <Mono size={21} color="#D9B26A" style={{ letterSpacing: "0.2em", marginTop: 40, lineHeight: 1.9 }}>Bollywood · Afro · House · Techno<br />Electronic · International &amp; Commercial</Mono>
    </Slot>
    <Sign />
  </Frame>
);
// Option 2, cinematic (user 2026-12-07): photoreal record render (tools/label_cine.py), one line at the foot.
const P2C = () => (
  <Frame photo="labelcine" shade="linear-gradient(180deg, rgba(15,9,10,0) 0%, rgba(15,9,10,0) 78%, rgba(15,9,10,0.55) 92%, rgba(15,9,10,0.75) 100%)" grain={0.18}>
  </Frame>
);
// The Door + wings alone, white on black: the mask for the embossed / debossed cards (tools/emboss.py).
const DoorMask = () => (
  <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center" }}>
    <div style={{ filter: "brightness(0) invert(1)", marginTop: 10 }}><Door w={760} hiRes color="#fff" /></div>
  </AbsoluteFill>
);
const MASKS: [string, React.FC][] = [["1", M1], ["2", M2], ["3", M3], ["4", M4]];
const OPTS: [string, React.FC][] = [["1", P1], ["2", P2], ["3", P3], ["4", P4], ["5", P5], ["2c", P2C]];

registerRoot(() => (
  <>
    {CURRENT.map((P, i) => <Composition key={`c${i}`} id={`cur-${String(i + 1).padStart(2, "0")}`} width={1080 * X} height={1350 * X} fps={30} durationInFrames={1} component={hi(P)} />)}
    <Composition id="rec-logo" width={TRI_W * X} height={1350 * X} fps={30} durationInFrames={1} component={hi(Triptych, TRI_W)} />
    {MASKS.map(([k, P]) => <Composition key={`m${k}`} id={`mask-${k}`} width={1080 * X} height={1350 * X} fps={30} durationInFrames={1} component={hi(P)} />)}
    {OPTS.map(([k, P]) => <Composition key={`o${k}`} id={`opt-${k}`} width={1080 * X} height={1350 * X} fps={30} durationInFrames={1} component={hi(P)} />)}
    <Composition id="door-mask" width={1080 * X} height={1350 * X} fps={30} durationInFrames={1} component={hi(DoorMask)} />
    <Composition id="side-1y" width={1080 * X} height={1350 * X} fps={30} durationInFrames={1} component={hi(SA1Y)} />
    <Composition id="side-1x" width={1080 * X} height={1350 * X} fps={30} durationInFrames={1} component={hi(SA1X)} />
    {SA.map(([k, P]) => <Composition key={`sa${k}`} id={`side-${k}`} width={1080 * X} height={1350 * X} fps={30} durationInFrames={1} component={hi(P)} />)}
    {AB.map(([k, P]) => <Composition key={`ab${k}`} id={`ab-${k}`} width={1080 * X} height={1350 * X} fps={30} durationInFrames={1} component={hi(P)} />)}
    {SOUND.map(([k, P]) => <Composition key={`s${k}`} id={`sound-${k}`} width={1080 * X} height={1350 * X} fps={30} durationInFrames={1} component={hi(P)} />)}
    {GRID.map(([n, P]) => <Composition key={`g${n}`} id={`grid-${n}`} width={1080 * X} height={1350 * X} fps={30} durationInFrames={1} component={hi(P)} />)}
    <Composition id="profile" width={1080} height={1080} fps={30} durationInFrames={1} component={Profile} />
    <Composition id="profile-white-hi" width={3240} height={3240} fps={30} durationInFrames={1} component={hi(ProfileW, 1080, 1080, 3)} />
    <Composition id="profile-hi" width={3240} height={3240} fps={30} durationInFrames={1} component={hi(Profile, 1080, 1080, 3)} />
    {COVERS.map((c) => <Composition key={c} id={`hl-${c}`} width={1080} height={1920} fps={30} durationInFrames={1} component={() => <Cover icon={c} />} />)}
    {RECOMMENDED.map((P, i) => <Composition key={`r${i}`} id={`rec-${String(i + 4).padStart(2, "0")}`} width={1080 * X} height={1350 * X} fps={30} durationInFrames={1} component={hi(P)} />)}
  </>
));
