import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./pages/home";
import { Gallery } from "./pages/gallery";
import { Projects } from "./pages/projects";
import { About } from "./pages/about";

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/photography" element={<Gallery />} />
      </Routes>
    </BrowserRouter>
  );
};
