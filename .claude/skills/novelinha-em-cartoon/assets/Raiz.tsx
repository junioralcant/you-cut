import React from "react";
import {Composition} from "remotion";
import {Filme} from "./Filme";
import {Folha} from "./Folha";
import {QUEM} from "./Elenco";
import tempo from "./tempo.json";
export const Raiz = () => <><Composition id="Cartoon" component={Filme} width={1080} height={1920} fps={30} durationInFrames={Math.round(tempo.duracao * 30)} />
  <Composition id="Folha" component={Folha} width={1080} height={1080} fps={30} durationInFrames={QUEM.length * 2} /></>;
