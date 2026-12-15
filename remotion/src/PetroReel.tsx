import React from "react";
import { AbsoluteFill, Img, interpolate, Sequence, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { inter, oswald } from "./fonts";
import { assets, CARBON, EMBER, INK, RED } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EASE = Easing.bezier(0.22, 1, 0.36, 1);

const Brand: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: CARBON, justifyContent: "center", alignItems: "center", gap: 36 }}>
      <svg width="260" height="260" viewBox="-50 -50 100 100" style={{ scale: String(interpolate(f, [0, 24], [0.3, 1], { ...clamp, easing: Easing.bezier(0.34, 1.3, 0.64, 1) })) }}>
        <path d="M0,-44 L11.4,-13.1 L44,-13.6 L17.7,5.6 L27.2,36 L0,17.6 L-27.2,36 L-17.7,5.6 L-44,-13.6 L-11.4,-13.1 Z" fill="#111316" stroke={INK} strokeWidth="2" />
        <path d="M0,-44 L11.4,-13.1 L44,-13.6 L17.7,5.6 L0,17.6 Z" fill={RED} />
        <path d="M0,-44 L11.4,-13.1 L44,-13.6" fill="none" stroke={EMBER} strokeWidth="3" />
      </svg>
      <div style={{ opacity: interpolate(f, [14, 34], [0, 1], clamp), translate: `0px ${interpolate(f, [14, 34], [30, 0], { ...clamp, easing: EASE })}px`, textAlign: "center" }}>
        <div style={{ fontFamily: oswald.fontFamily, fontSize: 96, fontWeight: 700, color: INK, letterSpacing: 4, textTransform: "uppercase", lineHeight: 1 }}>Petro <span style={{ color: RED }}>Uranium</span></div>
        <div style={{ fontFamily: inter.fontFamily, fontSize: 26, letterSpacing: 12, color: "#9a9ea6", marginTop: 18 }}>IN GOD WE TRUST</div>
      </div>
    </AbsoluteFill>
  );
};

const Scene: React.FC<{ src: string; title: string; copy: string; index: number }> = ({ src, title, copy, index }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: CARBON, overflow: "hidden" }}>
      <Img src={src} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", scale: interpolate(f, [0, durationInFrames], [1.12, 1.0], clamp), filter: "saturate(1.06) contrast(1.05)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(10,11,13,.96) 0%, rgba(10,11,13,.6) 38%, transparent 62%)" }} />
      <div style={{ position: "absolute", left: 80, right: 80, bottom: 260 }}>
        <div style={{ fontFamily: inter.fontFamily, fontSize: 26, letterSpacing: 6, color: EMBER, opacity: interpolate(f, [4, 16], [0, 1], clamp) }}>{String(index).padStart(2, "0")} / SERVICIO</div>
        <div style={{ height: 6, width: 120, background: RED, marginTop: 18, scale: `${interpolate(f, [4, 20], [0, 1], { ...clamp, easing: EASE })} 1`, transformOrigin: "left" }} />
        <div style={{ fontFamily: oswald.fontFamily, fontSize: 104, fontWeight: 600, color: INK, textTransform: "uppercase", lineHeight: 1.02, marginTop: 24, opacity: interpolate(f, [8, 22], [0, 1], clamp), translate: `0px ${interpolate(f, [8, 22], [40, 0], { ...clamp, easing: EASE })}px` }}>{title}</div>
        <div style={{ fontFamily: inter.fontFamily, fontSize: 38, color: "#dedcd8", lineHeight: 1.35, marginTop: 22, opacity: interpolate(f, [16, 30], [0, 1], clamp) }}>{copy}</div>
      </div>
    </AbsoluteFill>
  );
};

const Close: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: RED, justifyContent: "center", padding: 90 }}>
      <div style={{ fontFamily: oswald.fontFamily, fontSize: 110, fontWeight: 700, color: "#fff", textTransform: "uppercase", lineHeight: 1.02, opacity: interpolate(f, [0, 16], [0, 1], clamp), translate: `0px ${interpolate(f, [0, 16], [40, 0], { ...clamp, easing: EASE })}px` }}>No trabajamos por ser los más grandes, sino los mejores.</div>
      <div style={{ fontFamily: inter.fontFamily, fontSize: 36, color: "rgba(255,255,255,.88)", marginTop: 50, opacity: interpolate(f, [20, 36], [0, 1], clamp) }}>Servicios petroleros desde 2016 · Maturín, Monagas</div>
      <div style={{ fontFamily: oswald.fontFamily, fontSize: 48, color: "#fff", letterSpacing: 4, marginTop: 70, border: "3px solid #fff", padding: "22px 40px", alignSelf: "flex-start", opacity: interpolate(f, [34, 48], [0, 1], clamp) }}>SOLICITAR SERVICIO · @PETROURANIUM7</div>
    </AbsoluteFill>
  );
};

const SCENES = [
  { src: assets.wellTesting, title: "Well Testing automatizado", copy: "Monitoreo en tiempo real sin interrupciones." },
  { src: assets.lag, title: "Optimización LAG", copy: "Cada pozo en su punto óptimo de inyección." },
  { src: assets.wireline, title: "Wire Line", copy: "Precisión en cada descenso." },
  { src: assets.echometer, title: "Echometer", copy: "Nivel de fluido sin detener la operación." },
  { src: assets.vacuum, title: "Vacuum", copy: "Respuesta rápida de trasegado de crudo." },
  { src: assets.transporte, title: "Transporte ejecutivo", copy: "Llegamos donde su operación nos necesite." },
];

export const PetroReel: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: CARBON }}>
      <Sequence name="Marca" durationInFrames={2 * fps}>
        <Brand />
      </Sequence>
      {SCENES.map((s, i) => (
        <Sequence key={s.title} name={s.title} from={2 * fps + i * 50} durationInFrames={50}>
          <Scene {...s} index={i + 1} />
        </Sequence>
      ))}
      <Sequence name="Cierre" from={2 * fps + 300} durationInFrames={3 * fps}>
        <Close />
      </Sequence>
    </AbsoluteFill>
  );
};
