import React from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { inter, oswald } from "./fonts";
import { assets, CARBON, EMBER, INK, RED } from "./theme";

const Reveal = ({ children, from = 0, duration = 18, style = {} }: { children: React.ReactNode; from?: number; duration?: number; style?: React.CSSProperties }) => {
  const f = useCurrentFrame();
  const opacity = interpolate(f, [from, from + duration], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.22, 1, 0.36, 1) });
  const y = interpolate(f, [from, from + duration], [32, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.22, 1, 0.36, 1) });
  return <div style={{ opacity, translate: `0px ${y}px`, ...style }}>{children}</div>;
};

const Stat = ({ value, label, delay }: { value: string; label: string; delay: number }) => (
  <Reveal from={delay} style={{ borderLeft: `3px solid ${RED}`, paddingLeft: 16, display: "flex", flexDirection: "column", gap: 2 }}>
    <span style={{ fontFamily: oswald.fontFamily, fontSize: 36, color: INK, fontWeight: 600 }}>{value}</span>
    <span style={{ fontFamily: inter.fontFamily, fontSize: 14, color: "#c2c1bd", letterSpacing: 1.1, textTransform: "uppercase" }}>{label}</span>
  </Reveal>
);

export const PetroHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const drift = Math.sin((frame / durationInFrames) * Math.PI * 2) * 14;
  const gauge = (frame / durationInFrames) * Math.PI * 1.5 + Math.PI * 0.75;
  const badgeOpacity = interpolate(frame, [0, 20, 225, 240], [0, 1, 1, 0.75], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: CARBON, color: INK, fontFamily: inter.fontFamily, overflow: "hidden" }}>
      <Img src={assets.hero} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", scale: 1.08, translate: `0px ${drift}px`, filter: "saturate(1.08) contrast(1.06)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,11,13,.96) 0%, rgba(10,11,13,.88) 38%, rgba(10,11,13,.38) 75%, rgba(10,11,13,.32) 100%), linear-gradient(0deg, rgba(10,11,13,.92), transparent 55%)" }} />
      <AbsoluteFill style={{ padding: "78px 92px 62px", justifyContent: "space-between" }}>
        <Reveal from={4} style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Img src={assets.logo} style={{ width: 300, height: 80, objectFit: "contain", filter: "brightness(0) invert(1)" }} />
          <span style={{ fontFamily: inter.fontFamily, fontSize: 13, letterSpacing: 3, color: "#d3d2cf", borderLeft: `1px solid ${RED}`, paddingLeft: 18 }}>MATURÍN · MONAGAS · VENEZUELA</span>
        </Reveal>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 1050, marginTop: -40 }}>
          <Reveal from={12} duration={26} style={{ fontFamily: inter.fontFamily, fontSize: 18, color: EMBER, letterSpacing: 3, textTransform: "uppercase", marginBottom: 24 }}>Servicios petroleros desde 2016</Reveal>
          <Reveal from={20} duration={30} style={{ fontFamily: oswald.fontFamily, fontSize: 82, lineHeight: 1.05, textTransform: "uppercase", fontWeight: 600, maxWidth: 1040 }}>
            No trabajamos por ser<br />los más grandes,
          </Reveal>
          <Reveal from={40} duration={26} style={{ fontFamily: oswald.fontFamily, fontSize: 82, lineHeight: 1.05, textTransform: "uppercase", fontWeight: 600, color: RED, marginTop: 4 }}>
            sino los mejores.
          </Reveal>
          <Reveal from={62} duration={24} style={{ fontSize: 22, lineHeight: 1.55, color: "#deddd9", maxWidth: 710, marginTop: 22 }}>
            Well Testing automatizado, optimización LAG, Wire Line, Echometer y servicios especializados para la industria petrolera.
          </Reveal>
        </div>
        <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 46 }}>
            <Stat value="+8" label="Años operando" delay={75} />
            <Stat value="2016" label="Desde" delay={82} />
            <Stat value="7" label="Líneas de servicio" delay={89} />
          </div>
          <div style={{ width: 164, height: 164, position: "relative", opacity: badgeOpacity }}>
            <svg width="164" height="164" viewBox="0 0 164 164" style={{ position: "absolute", inset: 0 }}>
              <circle cx="82" cy="82" r="65" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="4" strokeDasharray="306 103" transform="rotate(135 82 82)" strokeLinecap="round" />
              <circle cx="82" cy="82" r="65" fill="none" stroke={RED} strokeWidth="4" strokeDasharray="210 199" transform="rotate(135 82 82)" strokeLinecap="round" />
              <line x1="82" y1="82" x2={82 + Math.cos(gauge) * 50} y2={82 + Math.sin(gauge) * 50} stroke={INK} strokeWidth="3" strokeLinecap="round" />
              <circle cx="82" cy="82" r="5" fill={EMBER} />
            </svg>
            <div style={{ position: "absolute", inset: "90px 0 auto", textAlign: "center", fontFamily: "monospace", fontSize: 12, color: "#d5d3ce" }}>MONITOREO<br />EN TIEMPO REAL</div>
          </div>
        </div>
      </AbsoluteFill>
      <div style={{ position: "absolute", right: 90, top: 88, fontFamily: "monospace", fontSize: 13, letterSpacing: 4, color: "rgba(255,255,255,.55)" }}>{TAGLINE_PLACEHOLDER}</div>
      <AbsoluteFill style={{ border: "1px solid rgba(245,158,11,.35)", margin: 18, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};

const TAGLINE_PLACEHOLDER = "IN GOD WE TRUST";
