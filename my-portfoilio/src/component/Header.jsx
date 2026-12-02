import React from "react";
import logo from "../assets/EQ.png";
import Button from "./Button";
import { Logs } from "lucide-react";
import { Menu, X } from "lucide-react";
import background from "../assets/PurpleWallpaper.png";
import Hero from "./Hero";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div
      style={{ backgroundImage: `url(${background})` }}
      className={`bg-cover bg-center bg-no-repeat bg-fixed  sticky top-0 z-[999] w-full transition-all duration-300 ${
        scrolled ? "bg-[#171C24]/90 backdrop-blur-lg " : ""
      }`}
    >
      <header className="p-4 flex justify-center items-center ">
        <div
          className={`container p-2 px-6 flex justify-between items-center rounded-2xl  text-[17px] font-semibold
  bg-[linear-gradient(120deg,#08090D_0%,#252831_35%,#393344_60%,#171A22_80%,#242035_100%)]
border-t-2 border-[#8B5CF6] shadow-lg shadow-violet-500/50 transition-all duration-300 ${scrolled ? "shadow-lg shadow-violet-800/50" : "shadow-none"}`}
        >
          <img src={logo} className="w-20"></img>
          <nav className="hidden md:flex  gap-5">
            <a
              href="/#hero"
              className="text-violet-100 hover:text-[#8B5CF6] transition duration-300"
            >
              Home
            </a>
            <a
              href="/#skills"
              className="text-violet-100 hover:text-[#8B5CF6] transition duration-300"
            >
              Skills
            </a>
            <a
              href="/#projects"
              className="text-violet-100 hover:text-[#8B5CF6] transition duration-300"
            >
              Projects
            </a>
            <a
              href="/#experience"
              className="text-violet-100 hover:text-[#8B5CF6] transition duration-300"
            >
              Experience
            </a>
            <a
              href="/certificates"
              className="text-violet-100 hover:text-[#8B5CF6] transition duration-300"
            >
              certificate
            </a>
          </nav>
          <div className="hidden md:block">
            <Button></Button>
          </div>
          <button
            className="flex md:hidden"
            onClick={() => {
              console.log("Clicked", menuOpen);
              setMenuOpen(!menuOpen);
            }}
          >
            {menuOpen ? (
              <X className="text-white" />
            ) : (
              <Logs className="text-white" />
            )}
          </button>
          {menuOpen && (
            <div
              className="absolute top-full -right-3/11 -translate-x-1/2 w-[65%] max-w-sm bg-[linear-gradient(120deg,#08090D_0%,#252831_35%,#393344_60%,#171A22_80%,#242035_100%)] p-5 rounded-2xl border border-[#8B5CF6] shadow-2xl shadow-violet-200/20 flex flex-col items-end gap-4 md:hidden z-50 "
              onClick={() => setMenuOpen(false)}
            >
              <a
                href="/#hero"
                className="text-white hover:text-[#8B5CF6]"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </a>
              <a
                href="/#skills"
                className="text-white hover:text-[#8B5CF6]"
                onClick={() => setMenuOpen(false)}
              >
                Skills
              </a>
              <a
                href="/#projects"
                className="text-white hover:text-[#8B5CF6]"
                onClick={() => setMenuOpen(false)}
              >
                Projects
              </a>
              <a
                href="/#experience"
                className="text-white hover:text-[#8B5CF6]"
                onClick={() => setMenuOpen(false)}
              >
                Experience
              </a>
              <a
                href="/certificates"
                className="text-white hover:text-[#8B5CF6]"
                onClick={() => setMenuOpen(false)}
              >
                certificate
              </a>
              <Button />
            </div>
          )}
        </div>
      </header>
    </div>
  );
}
