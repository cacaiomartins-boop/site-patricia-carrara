import { Capa } from "../sections/Capa";
import { Faixa, Sobre } from "../sections/Sobre";
import { Espelho } from "../sections/Espelho";
import { Manifesto } from "../sections/Manifesto";
import { Temas } from "../sections/Temas";
import { Abordagem } from "../sections/Abordagem";
import { ComoFunciona } from "../sections/ComoFunciona";
import { TreinoChamada } from "../sections/TreinoChamada";
import { Contato, Perguntas } from "../sections/Contato";

export default function Home() {
  return (
    <>
      <Capa />
      <Sobre />
      <Faixa />
      <Espelho />
      <Manifesto />
      <Temas />
      <Abordagem />
      <ComoFunciona />
      <TreinoChamada />
      <Perguntas />
      <Contato />
    </>
  );
}
