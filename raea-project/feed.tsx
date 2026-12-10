// Instagram profile mockups (user 2026-12-07): the live grid with the embossed Door as the profile picture,
// one maroon, one white. iPhone 393 x 852 pt, rendered at 3x.
import React from "react";
import { AbsoluteFill, Composition, Img, registerRoot, staticFile } from "raea";

const FONT_CSS = `@font-face { font-family: "Archivo"; src: url("${staticFile("fonts/archivo-normal-100-900.woff2")}") format("woff2"); font-weight: 100 900; }`;
const W = 393, H = 852, K = 3;
const ink = "#F5F5F5", dim = "#A8A8A8", line = "#262626";
const UI: React.CSSProperties = { fontFamily: "Archivo, -apple-system, Helvetica, Arial, sans-serif", color: ink, fontStretch: "92%" };
const ROWS = [["03", "02", "01"], ["09", "08", "07"], ["06", "05", "04"]];
const PINNED = ["01", "02", "03"];
const HL: [string, string][] = [["haveli", "XIV Haveli"], ["rooftop", "XV Rooftop"], ["cellar", "XVI Cellar"], ["harbour", "XVII Harbour"], ["garden", "XVIII Garden"]];
const S = { fill: "none", stroke: ink, strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const Pin = () => (
  <svg viewBox="0 0 24 24" style={{ position: "absolute", top: 6, right: 6, width: 15, height: 15, transform: "rotate(45deg)", filter: "drop-shadow(0 0 2px rgba(0,0,0,.6))" }}>
    <path d="M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z" fill="#fff" />
  </svg>
);

function Profile({ pfp }: { pfp: string }) {
  return (
    <AbsoluteFill style={{ background: "#000", ...UI }}>
      <style>{FONT_CSS}</style>
      {/* status bar */}
      <div style={{ height: 54, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 30px 0 46px", fontSize: 17, fontWeight: 600 }}>
        <span>9:41</span>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <svg viewBox="0 0 18 12" style={{ width: 18 }}><rect x="0" y="8" width="3" height="4" rx="1" fill={ink} /><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill={ink} /><rect x="10" y="3" width="3" height="9" rx="1" fill={ink} /><rect x="15" y="0" width="3" height="12" rx="1" fill={ink} /></svg>
          <svg viewBox="0 0 16 12" style={{ width: 16 }}><path d="M8 11.5l2.2-2.6a3.2 3.2 0 0 0-4.4 0zM3.3 6.6a6.8 6.8 0 0 1 9.4 0l1.4-1.6a8.9 8.9 0 0 0-12.2 0zM.3 3.1a11 11 0 0 1 15.4 0" fill="none" stroke={ink} strokeWidth="1.8" /></svg>
          <div style={{ width: 25, height: 12, border: `1.2px solid ${dim}`, borderRadius: 4, padding: 1.5 }}><div style={{ width: "80%", height: "100%", background: ink, borderRadius: 2 }} /></div>
        </div>
      </div>
      {/* header */}
      <div style={{ height: 44, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 22, fontWeight: 700, letterSpacing: "-0.01em" }}>
          <svg viewBox="0 0 12 16" style={{ width: 11, marginRight: 4 }}><rect x="1.5" y="7" width="9" height="8" rx="1.5" fill={ink} /><path d="M3.5 7V5a2.5 2.5 0 0 1 5 0v2" {...S} strokeWidth={1.6} /></svg>
          rayghar
          <svg viewBox="0 0 12 8" style={{ width: 11, marginLeft: 2 }}><path d="M1 1.5l5 5 5-5" {...S} /></svg>
        </div>
        <div style={{ display: "flex", gap: 22 }}>
          <svg viewBox="0 0 24 24" style={{ width: 25 }}><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" {...S} /><path d="M12 7.5v9M7.5 12h9" {...S} /></svg>
          <svg viewBox="0 0 24 24" style={{ width: 25 }}><path d="M3 6h18M3 12h18M3 18h18" {...S} /></svg>
        </div>
      </div>
      {/* avatar + stats */}
      <div style={{ display: "flex", alignItems: "center", padding: "10px 16px 0" }}>
        <div style={{ width: 88, height: 88, borderRadius: "50%", overflow: "hidden", flex: "none", boxShadow: "0 0 0 0.5px rgba(255,255,255,0.15)" }}>
          <Img src={staticFile(`feed/${pfp}`)} style={{ width: 88, height: 88 }} />
        </div>
        <div style={{ flex: 1, marginLeft: 22 }}>
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>Rayghar</div>
          <div style={{ display: "flex", gap: 26 }}>
            {[["9", "posts"], ["—", "followers"], ["—", "following"]].map(([n, l]) => (
              <div key={l} style={{ display: "flex", flexDirection: "column" }}><span style={{ fontSize: 16, fontWeight: 700 }}>{n}</span><span style={{ fontSize: 14 }}>{l}</span></div>
            ))}
          </div>
        </div>
      </div>
      {/* bio */}
      <div style={{ padding: "12px 16px 0", fontSize: 14, lineHeight: 1.36 }}>
        <div>The House of Elsewhere · Sydney</div><div>Invite only.</div><div>MUSIC | CULTURE | CONNECTION</div>
      </div>
      {/* buttons */}
      <div style={{ display: "flex", gap: 6, padding: "14px 16px 0" }}>
        {["Edit profile", "Share profile"].map((b) => <div key={b} style={{ flex: 1, height: 33, borderRadius: 9, background: "#363636", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600 }}>{b}</div>)}
        <div style={{ width: 34, height: 33, borderRadius: 9, background: "#363636", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg viewBox="0 0 24 24" style={{ width: 17 }}><circle cx="10" cy="8" r="4" {...S} /><path d="M3 20c.8-3.6 3.6-5.5 7-5.5M18 13v7M14.5 16.5h7" {...S} /></svg>
        </div>
      </div>
      {/* highlights */}
      <div style={{ display: "flex", gap: 14, padding: "18px 16px 0" }}>
        {HL.map(([k, n]) => (
          <div key={k} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 66 }}>
            <div style={{ width: 66, height: 66, borderRadius: "50%", padding: 3, boxShadow: "0 0 0 1px #3a3a3a" }}>
              <Img src={staticFile(`feed/${k}.jpg`)} style={{ width: 60, height: 60, borderRadius: "50%", objectFit: "cover" }} />
            </div>
            <div style={{ fontSize: 12, marginTop: 6, whiteSpace: "nowrap" }}>{n}</div>
          </div>
        ))}
      </div>
      {/* tabs */}
      <div style={{ display: "flex", marginTop: 16, borderBottom: `0.5px solid ${line}` }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ flex: 1, height: 44, display: "flex", alignItems: "center", justifyContent: "center", borderBottom: i === 0 ? `1px solid ${ink}` : "none" }}>
            <svg viewBox="0 0 24 24" style={{ width: 24, opacity: i === 0 ? 1 : 0.55 }}>
              {i === 0 && <><rect x="3" y="3" width="18" height="18" rx="1" {...S} /><path d="M9 3v18M15 3v18M3 9h18M3 15h18" {...S} strokeWidth={1.4} /></>}
              {i === 1 && <><rect x="3" y="3" width="18" height="18" rx="5" {...S} /><path d="M3 8.5h18M8 3l3 5.5M13.5 3l3 5.5" {...S} strokeWidth={1.5} /><path d="M10 12v5l4.5-2.5z" fill={ink} /></>}
              {i === 2 && <><rect x="3" y="3" width="18" height="18" rx="2" {...S} /><circle cx="12" cy="10" r="3" {...S} /><path d="M6.5 21c1-3 3-4.5 5.5-4.5s4.5 1.5 5.5 4.5" {...S} /></>}
            </svg>
          </div>
        ))}
      </div>
      {/* grid: 3:4 crops of the 4:5 posts */}
      <div style={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
        {ROWS.map((row, r) => (
          <div key={r} style={{ display: "flex", gap: 1.5 }}>
            {row.map((n) => (
              <div key={n} style={{ position: "relative", flex: 1, aspectRatio: "3 / 4", overflow: "hidden" }}>
                <Img src={staticFile(`feed/rayghar-grid-${n}.jpg`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                {PINNED.includes(n) && <Pin />}
              </div>
            ))}
          </div>
        ))}
      </div>
      {/* bottom bar */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 83, background: "#000", borderTop: `0.5px solid ${line}`, display: "flex", justifyContent: "space-around", paddingTop: 12 }}>
        <svg viewBox="0 0 24 24" style={{ width: 26, height: 26 }}><path d="M3.5 10.5L12 3.5l8.5 7V20a1 1 0 0 1-1 1H15v-6H9v6H4.5a1 1 0 0 1-1-1z" {...S} /></svg>
        <svg viewBox="0 0 24 24" style={{ width: 26, height: 26 }}><circle cx="10.5" cy="10.5" r="7" {...S} /><path d="M16 16l5 5" {...S} /></svg>
        <svg viewBox="0 0 24 24" style={{ width: 26, height: 26 }}><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" {...S} /><path d="M12 7.5v9M7.5 12h9" {...S} /></svg>
        <svg viewBox="0 0 24 24" style={{ width: 26, height: 26 }}><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" {...S} /><path d="M2.5 8h19M8 2.5l3 5.5M13.5 2.5l3 5.5" {...S} strokeWidth={1.5} /><path d="M10 11.5v5l4.5-2.5z" fill={ink} /></svg>
        <div style={{ width: 27, height: 27, borderRadius: "50%", overflow: "hidden", boxShadow: `0 0 0 1.5px ${ink}` }}><Img src={staticFile(`feed/${pfp}`)} style={{ width: 27, height: 27 }} /></div>
      </div>
      <div style={{ position: "absolute", bottom: 8, left: "50%", width: 134, height: 5, marginLeft: -67, borderRadius: 3, background: ink }} />
    </AbsoluteFill>
  );
}
const at3 = (P: React.FC) => () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transform: `scale(${K})`, transformOrigin: "0 0" }}><P /></div>
  </AbsoluteFill>
);
registerRoot(() => (
  <>
    <Composition id="feed-maroon" width={W * K} height={H * K} fps={30} durationInFrames={1} component={at3(() => <Profile pfp="rayghar-profile-emboss-maroon.jpg" />)} />
    <Composition id="feed-white" width={W * K} height={H * K} fps={30} durationInFrames={1} component={at3(() => <Profile pfp="rayghar-profile-emboss-white.jpg" />)} />
  </>
));
