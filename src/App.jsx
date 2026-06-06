import { useEffect, useState } from "react";
import AOS from "aos";

import Preloader from "./components/Preloader/Preloader";

import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";
import Playlist from "./components/Playlist/Playlist";
import Favorites from "./components/Favorites/Favorites";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    AOS.init({
      duration: 1000,
      once: true
    });

  }, []);

  return (

    <>

      {loading ? (

        <Preloader onFinish={() => setLoading(false)} />

      ) : (

        <>

          <Header />
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Playlist />
          <Favorites />
          <Contact />
          <Footer />

        </>

      )}

    </>

  );
}

export default App;