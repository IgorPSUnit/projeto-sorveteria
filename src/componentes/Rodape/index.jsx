import Image from "next/image";
import Logo from "../../../public/logo.png";
import estilos from "./Rodape.module.css";

export default function Rodape() {
  return (
    <footer>
      <div className={estilos.container}>
        <div className={estilos.container_contatos}>
          <Image className={estilos.rodape_img} src={Logo} alt="Logo" />
          <div className={estilos.container_cards}>
            <div className={estilos.card_contato}>
                <h3>ENDEREÇO</h3>
                <p>Av. Bernardino de Campos, 98</p>
                <p>São Paulo, SP 12345-678</p>
            </div>
            <div className={estilos.card_contato}>
                <h3>CONTATO</h3>
                <p>info@meusite.com</p>
                <p>Tel: (11) 3456-7890</p>
                </div>
            <div className={estilos.card_contato}>
                <h3>HORÁRIOS</h3>
                <p>ABERTO TODOS OS DIAS</p>
                <p>10:00 - 22:00</p>
            </div>
          </div>
        </div>
        <p className={estilos.copyright}>Gelateria. Orgulhosamente desenvolvido por "Igor Profeta Silveira (Panther DEV)"</p>
      </div>
    </footer>
  );
}
