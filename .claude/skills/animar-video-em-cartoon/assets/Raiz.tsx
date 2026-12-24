import {Composition} from "remotion";
import {Filme} from "./Filme";
import {CONFIG} from "./roteiro";
export const Raiz = () => <Composition id="Cartoon" component={Filme} width={1080} height={1920} fps={30} durationInFrames={Math.round(CONFIG.duracao * 30)} />;
