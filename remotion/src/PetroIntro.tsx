import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { inter, oswald } from "./fonts";
import { CARBON, EMBER, INK, RED } from "./theme";

export const PetroIntro: React.FC = () => {
  const f = useCurrentFrame();
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const starScale = interpolate(f, [0, 30], [0.2, 1], { ...clamp, easing: Easing.bezier(0.34, 1.3, 0.64, 1) });
  const nameIn = interpolate(f, [18, 46], [0, 1], { ...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1) });
  const tagOpacity = interpolate(f, [50, 66], [0, 1], clamp);
  const lemaOpacity = interpolate(f, [72, 90], [0, 1], clamp);
  const lemaY = interpolate(f, [72, 90], [24, 0], clamp);
  const endFade = interpolate(f, [108, 120], [1, 0.35], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: CARBON, display: "grid", placeItems: "center", fontFamily: inter.fontFamily, opacity: endFade }}>
      <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
        <svg width="150" height="150" viewBox="-50 -50 100 100" style={{ scale: String(starScale) }}>
          <path d="M0,-44 L11.4,-13.1 L44,-13.6 L17.7,5.6 L27.2,36 L0,17.6 L-27.2,36 L-17.7,5.6 L-44,-13.6 L-11.4,-13.1 Z" fill="#111316" stroke={INK} strokeWidth="2" />
          <path d="M0,-44 L11.4,-13.1 L44,-13.6 L17.7,5.6 L0,17.6 Z" fill={RED} />
          <path d="M0,-44 L11.4,-13.1 L44,-13.6" fill="none" stroke={EMBER} strokeWidth="3" />
        </svg>
        <div style={{ width: 3, height: 120, background: RED, scale: `1 ${nameIn}`, transformOrigin: "top" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ fontFamily: oswald.fontFamily, fontSize: 58, fontWeight: 700, color: INK, textTransform: "uppercase", letterSpacing: 3, opacity: nameIn }}>
            Petro <span style={{ color: RED }}>Uranium</span> <span style={{ fontSize: 24, color: "#9a9ea6" }}>R.L.</span>
          </span>
          <span style={{ fontSize: 15, letterSpacing: 8, color: "#9a9ea6", opacity: tagOpacity }}>IN GOD WE TRUST</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 130, left: 0, right: 0, textAlign: "center", opacity: lemaOpacity, translate: `0px ${lemaY}px` }}>
        <p style={{ fontFamily: oswald.fontFamily, fontSize: 26, color: EMBER, textTransform: "uppercase", letterSpacing: 2, margin: 0 }}>«No trabajamos por ser los más grandes, sino los mejores»</p>
        <p style={{ fontSize: 14, color: "#8d9096", marginTop: 10, letterSpacing: 2 }}>SERVICIOS PETROLEROS · DESDE 2016 · MATURÍN, MONAGAS</p>
      </div>
    </AbsoluteFill>
  );
};
