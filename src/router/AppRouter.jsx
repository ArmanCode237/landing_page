import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";

import Projects from "../pages/projects/Projects";
import WebDevelopment from "../pages/projects/WebDevelopment";
import Music from "../pages/projects/Music";
import Photography from "../pages/projects/Photography";
import VideoEditing from "../pages/projects/VideoEditing";
import VFX from "../pages/projects/VFX";
import Modeling3D from "../pages/projects/Modeling3D";
import Multimedia from "../pages/projects/Multimedia";

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/projects" element={<Projects />} />

        <Route
          path="/projects/web"
          element={<WebDevelopment />}
        />

        <Route
          path="/projects/music"
          element={<Music />}
        />

        <Route
          path="/projects/photography"
          element={<Photography />}
        />

        <Route
          path="/projects/video"
          element={<VideoEditing />}
        />

        <Route
          path="/projects/vfx"
          element={<VFX />}
        />

        <Route
          path="/projects/3d"
          element={<Modeling3D />}
        />

        <Route
          path="/projects/multimedia"
          element={<Multimedia />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />
      </Route>
    </Routes>
  );
}