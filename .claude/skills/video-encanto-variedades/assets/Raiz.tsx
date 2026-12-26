import { Composition } from "remotion";
import { Anuncio, R } from "./Anuncio";
export const Raiz = () => <Composition id="Anuncio" component={Anuncio} durationInFrames={Math.round(R.duracao * 30)} fps={30} width={1080} height={1920} />;
