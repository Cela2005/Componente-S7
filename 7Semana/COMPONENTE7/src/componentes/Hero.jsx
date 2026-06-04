import { useState } from "react";

function Hero() {

  const [mensaje, setMensaje] = useState(
    "Hola Aprende React de forma sencilla"
  );

  const cambiarTexto = () => {
    setMensaje(
      "React permite crear aplicaciones dinámicas"
    );
  };

  return (

    <section className="hero">

      <h2>{mensaje}</h2>

      <p>
       Desarrola pagina wed con React de forma 
       facil y sencilla
      </p>

      <button onClick={cambiarTexto}>
        Ver información
      </button>

    </section>

  );
}

export default Hero;