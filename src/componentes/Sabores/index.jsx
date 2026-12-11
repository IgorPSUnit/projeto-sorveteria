import Image from "next/image";
import oreo from "../../../public/sabor-oreo.png";
import pistache from "../../../public/sabor-pistache.png";
import kiwi from "../../../public/sorbet-kiwi.png";
import cookies from "../../../public/sabor-cookies-avela.png";
import morango from "../../../public/sorbet-morango.png";
import limao from "../../../public/sorbet-limao.png";
import estilos from "./Sabores.module.css";

export default function SaboresSecao() {
  return (
    <section className={estilos.container}>
      <h1>SABORES DE SORVETE</h1>
      <div className={estilos.container_sabores}>
        <div className={estilos.card_sabor}>
          <Image className={estilos.img_sabor} src={oreo} alt="Sabor Oreo" />
          <h3>Sorvete de Oreo</h3>
          <p>Delicioso sorvete sabor Oreo. Uma explosão de sabor.</p>
        </div>
        <div className={estilos.card_sabor}>
          <Image
            className={estilos.img_sabor}
            src={pistache}
            alt="Sabor Pistache"
          />
          <h3>Sorvete Pistache</h3>
          <p>Cremoso sorvete sabor pistache com pedacinhos de semente.</p>
        </div>
        <div className={estilos.card_sabor}>
          <Image
            className={estilos.img_sabor}
            src={cookies}
            alt="Sabor Cookies e avela"
          />
          <h3>Sorvete Cookies & Avelã</h3>
          <p>O nosso melhor sorvete. Você vai adorar o sabor.</p>
        </div>
        <div className={estilos.card_sabor}>
          <Image className={estilos.img_sabor} src={kiwi} alt="Sabor Kiwi" />
          <h3>Sorvete de Kiwi</h3>
          <p>Delicioso e refrescante sorvete sabor kiwi. Rico em vitamina C.</p>
        </div>
        <div className={estilos.card_sabor}>
          <Image
            className={estilos.img_sabor}
            src={morango}
            alt="Sabor Morango"
          />
          <h3>Sorvete de Morango</h3>
          <p>Sorvete de morango gourmet. Tradicional e saboroso.</p>
        </div>
        <div className={estilos.card_sabor}>
          <Image className={estilos.img_sabor} src={limao} alt="Sabor Limao" />
          <h3>Sorvete de Limão Siciliano</h3>
          <p>O incrivel sorvete gourmet de limão siciliano vai te encantar.</p>
        </div>
      </div>
    </section>
  );
}
