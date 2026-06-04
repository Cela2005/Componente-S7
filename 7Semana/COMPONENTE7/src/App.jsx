import Navbar from "./componentes/Navbar";
import Hero from "./componentes/Hero";
import Card from "./componentes/Card";
import Footer from "./componentes/Footer";

import "./App.css";

function App() {

  return (

    <>

      <Navbar />

      <Hero />

      <section className="cards">

        <Card
          titulo="React"
          descripcion="Biblioteca para crear interfaces modernas"
        />

        <Card
          titulo="JavaScript"
          descripcion="Lenguaje que agrega interactividad"
        />

        <Card
          titulo="Componentes"
          descripcion="Permiten reutilizar código fácilmente"
        />

      </section>

      <Footer />

    </>

  );
}

export default App;