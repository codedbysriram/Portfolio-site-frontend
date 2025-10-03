import React from "react";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import About from "./Components/About";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";
import '@fortawesome/fontawesome-free/css/all.min.css';
import Footer from "./Components/Footer";
import "./App.css";
import Skills from "./Components/Skills";
import CertificationPage from "./Components/Certifications";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Home />
      <About />
      <Skills />
      <Projects />
      <CertificationPage />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
