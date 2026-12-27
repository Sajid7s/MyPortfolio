import { HashRouter, Routes, Route } from "react-router-dom";

import Navbar from "./pages/Navbar";
import Skills from "./pages/Skills";
import Example from "./pages/Example";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";
import Hero from "./pages/Hero";

function App() {
  return (
    <HashRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Example />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </HashRouter>
  );
}

export default App;