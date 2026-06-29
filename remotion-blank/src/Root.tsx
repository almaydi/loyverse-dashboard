import "./index.css";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { EnhancedVlog } from "./EnhancedVlog";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MyComp"
        component={MyComposition}
        durationInFrames={60}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="EnhancedVlog"
        component={EnhancedVlog}
        durationInFrames={1253}
        fps={25}
        width={854}
        height={480}
      />
    </>
  );
};
