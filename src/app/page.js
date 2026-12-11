import estilos from "./page.module.css";
import Hero from "@/componentes/Hero";
import SobreHome from "@/componentes/SobreHome";

export default function Home() {
  return (
    <div className={estilos.page}>
      <main className={estilos.main}>
        <Hero/>
        <SobreHome/>
      </main>
    </div>
  );
}
