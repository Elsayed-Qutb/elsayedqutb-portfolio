import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Home from "./page/Home";
import ProjectsPage from "./page/projectspage";
import Contactpage from "./page/Contactpage";
import Certificates from "./page/Certificates";
import { Analytics } from "@vercel/analytics/react";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/contact" element={<Contactpage />} />
        <Route path="/certificates" element={<Certificates />} />
      </Routes>
      <Analytics />
    </BrowserRouter>
  );
}