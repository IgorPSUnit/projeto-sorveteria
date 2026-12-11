import Image from "next/image";
import sorvete from "../../../public/banner-home.png";
import estilos from "./Hero.module.css";

export default function Hero(){
    return(
        <section className={estilos.container}>
            <h1>Sorvete Artesanal</h1>
        </section>
    );
}