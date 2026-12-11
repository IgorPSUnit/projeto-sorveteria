import estilos from "./Topo.module.css";
import Image from "next/image";
import Link from "next/link";
import Logo from "../../../public/logo.png";

export default function Topo() {
  return (
    <div className={estilos.header}>
      <div className={estilos.container}>
        <Image className={estilos.logo_img} src={Logo} alt="Logo" />
        <div className={estilos.container_links}>
          <Link className={estilos.link} href="/">
            Home
          </Link>
          <Link className={estilos.link} href="/Sabores">
            Sabores
          </Link>
          <Link className={estilos.link} href="/Sobre">
            Sobre
          </Link>
        </div>
      </div>
    </div>
  );
}
