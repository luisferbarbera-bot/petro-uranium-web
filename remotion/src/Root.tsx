import React from "react";
import { Composition } from "remotion";
import { PetroHero } from "./PetroHero";
import { PetroIntro } from "./PetroIntro";
import { PetroReel } from "./PetroReel";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="PetroHero" component={PetroHero} durationInFrames={240} fps={30} width={1920} height={1080} />
    <Composition id="PetroIntro" component={PetroIntro} durationInFrames={120} fps={30} width={1920} height={1080} />
    <Composition id="PetroReel" component={PetroReel} durationInFrames={450} fps={30} width={1080} height={1920} />
  </>
);
