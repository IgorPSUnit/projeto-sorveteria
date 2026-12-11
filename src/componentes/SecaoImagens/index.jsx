import estilos from "./SecaoImagens.module.css";
import Image from "next/image";
import img1 from "../../../public/sobre-image.jpg";
import img2 from "../../../public/sorveteria.jpg";

export default function SecaoImagens() {
    return(<section className={estilos.container}>
        <Image className={estilos.img_sobre} src={img1} alt="Imagem sobre"/>
        <Image className={estilos.img_sobre} src={img2} alt="Imagem sorveteria"/>
    </section>);
}