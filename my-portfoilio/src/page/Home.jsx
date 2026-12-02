import React from "react";
import Header from "../component/Header";
import Hero from "../component/Hero";
import Skills from "../component/Skills";
import Projects from "../component/Projects";
import Experience from "../component/Experience";
import Contact from "../component/Contact";
import Footer from "../component/Footer";

export default function Home() {
  return (
    <div>
      <Header></Header>
      <Hero></Hero>
      <Skills></Skills>
      <Projects></Projects>
      <Experience></Experience>
      <Contact></Contact>
      <Footer></Footer>

    </div>
  );
}
