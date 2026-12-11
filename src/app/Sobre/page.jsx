import SecaoSobre from "@/componentes/SecaoSobre";
import CapaSobre from "@/componentes/CapaSobre";
import SecaoImagens from "@/componentes/SecaoImagens";
import estilos from "./Sobre.module.css";

export default function Sobre(){
    return (
        <div className={estilos.page}>
            <main className={estilos.main}></main>
            <CapaSobre/>
            <SecaoSobre/>
            <SecaoImagens/>
        </div>
    );
}