import { Composition } from "remotion";
import { MountainBurgerAd, AD_DURATION_FRAMES } from "./MountainBurgerAd";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MountainBurgerAd"
      component={MountainBurgerAd}
      durationInFrames={AD_DURATION_FRAMES}
      fps={30}
      width={1080}
      height={1350}
    />
  );
};
