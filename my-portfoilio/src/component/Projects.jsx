import React from "react";
import meme from "../assets/meme.png";
import background from "../assets/PurpleWallpaper.png";
import { Code2, Megaphone, Handshake, Sparkles } from "lucide-react";
import graduation from "../assets/graduation.png";
import stitch from "../assets/stitch.png";
import headphone from "../assets/headphone1.png";
import coffee from "../assets/coffee1.png";
import cafe from "../assets/cafe.png";
import { Link } from "react-router-dom";
import Btnview from "./Btnview";
import Viewbtn from "./Viewbtn";

export default function Projects() {
  return (
    <section
      id="projects"
      style={{ backgroundImage: `url(${background})` }}
      className="relative overflow-hidden bg-cover bg-center bg-no-repeat bg-fixed  px-5 py-10 sm:px-8 lg:px-16"
    >
      <div className="mb-14 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/5 px-4 py-2 text-sm font-medium text-violet-300">
          <Sparkles size={15} />
          MY Projects
        </div>

        <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Featured{" "}
          <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Projects
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
          A selection of projects where ideas turn into functional, thoughtfully
          designed digital experiences
        </p>

        <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-violet-500 to-blue-400" />
      </div>

      <div className="container p-.5 md:p-12 bg-red-00 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-y-15 ">
        <div
          className="relative flex flex-col rounded-xl
          bg-violet-500/10
             border border-violet-500/50
            hover:border-violet-500/80
             text-white
             shadow-[inset_0_0_25px_rgba(139,92,246,0.12)]  hover:shadow-[0_0_35px_rgba(139,92,246,0.15)]
               transition-all duration-300 hover:-translate-y-1"
        >
          {" "}
          <div className="relative group overflow-hidden rounded-t-xl mx-4 -mt-6 h-70 overflow-hidden rounded-xl bg-clip-border shadow-lg group">
            <img
              className="w-full h-full  object-center transition-transform duration-500 ease-in-out group-hover:scale-110"
              src={graduation}
            ></img>
            <a
              href="https://project-graduation-alpha.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Viewbtn />
            </a>{" "}
          </div>
          <div className="p-6">
            <h5 className="mb-2 block font-sans text-xl font-semibold leading-snug tracking-normal text-violet-100 antialiased group-hover:text-blue-600 transition-colors duration-300">
              MediLink
            </h5>
            <p className="block font-sans text-base font-light leading-relaxed text-violet-100 antialiased">
              A responsive doctor booking platform featuring doctor profiles,
              specialty browsing, and a smooth appointment booking experience
            </p>
          </div>
          <div className="p-6 pt-0">
            <div className="h-full w-full flex items-start justify-start text-black dark:text-white">
              <a
                href="https://project-graduation-alpha.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Btnview />
              </a>{" "}
            </div>
          </div>
        </div>

        <div
          className="relative flex flex-col rounded-xl
          bg-violet-500/10
             border border-violet-500/50
            hover:border-violet-500/80
             text-white
             shadow-[inset_0_0_25px_rgba(139,92,246,0.12)]  hover:shadow-[0_0_35px_rgba(139,92,246,0.15)]
               transition-all duration-300 hover:-translate-y-1"
        >
          {" "}
          <div className="relative group overflow-hidden rounded-t-xl mx-4 -mt-6 h-70 overflow-hidden rounded-xl bg-clip-border shadow-lg group">
            <img
              className="w-full h-full  object-center transition-transform duration-500 ease-in-out group-hover:scale-110"
              src={stitch}
            ></img>
            <a
              href="https://stitch-project-alpha.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Viewbtn />
            </a>
          </div>
          <div className="p-6">
            <h5 className="mb-2 block font-sans text-xl font-semibold leading-snug tracking-normal text-violet-100 antialiased group-hover:text-blue-600 transition-colors duration-300">
              Children Growth
            </h5>
            <p className="block font-sans text-base font-light leading-relaxed text-violet-100 antialiased">
              A data-driven dashboard for tracking children's growth and
              visualizing development trends through interactive charts.
            </p>
          </div>
          <div className="p-6 pt-0">
            <div className="h-full w-full flex items-start justify-start text-black dark:text-white">
              <a
                href="https://stitch-project-alpha.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Btnview />
              </a>{" "}
            </div>
          </div>
        </div>

        <div
          className="relative flex flex-col rounded-xl
          bg-violet-500/10
             border border-violet-500/50
            hover:border-violet-500/80
             text-white
             shadow-[inset_0_0_25px_rgba(139,92,246,0.12)]  hover:shadow-[0_0_35px_rgba(139,92,246,0.15)]
               transition-all duration-300 hover:-translate-y-1"
        >
          {" "}
          <div className="relative group overflow-hidden rounded-t-xl mx-4 -mt-6 h-70 overflow-hidden rounded-xl bg-clip-border shadow-lg group">
            <img
              className="w-full h-full  object-center transition-transform duration-500 ease-in-out group-hover:scale-110"
              src={headphone}
            ></img>
            <a
              href="https://project-five-react.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Viewbtn />
            </a>
          </div>
          <div className="p-6">
            <h5 className="mb-2 block font-sans text-xl font-semibold leading-snug tracking-normal text-violet-100 antialiased group-hover:text-blue-600 transition-colors duration-300">
              audiophile
            </h5>
            <p className="block font-sans text-base font-light leading-relaxed text-violet-100 antialiased">
              A sleek and responsive e-commerce website for premium headphones,
              featuring a modern dark design and smooth navigation.
            </p>
          </div>
          <div className="p-6 pt-0">
            <div className="h-full w-full flex items-start justify-start text-black dark:text-white">
              <a
                href="https://project-five-react.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Btnview />
              </a>{" "}
            </div>
          </div>
        </div>

        <div
          className="relative flex flex-col rounded-xl
          bg-violet-500/10
             border border-violet-500/50
            hover:border-violet-500/80
             text-white
             shadow-[inset_0_0_25px_rgba(139,92,246,0.12)]  hover:shadow-[0_0_35px_rgba(139,92,246,0.15)]
               transition-all duration-300 hover:-translate-y-1"
        >
          {" "}
          <div className="relative group overflow-hidden rounded-t-xl mx-4 -mt-6 h-70 overflow-hidden rounded-xl bg-clip-border shadow-lg group">
            <img
              className="w-full h-full  object-center transition-transform duration-500 ease-in-out group-hover:scale-110"
              src={coffee}
            ></img>
            <a
              href="https://project-three-react.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Viewbtn />
            </a>
          </div>
          <div className="p-6">
            <h5 className="mb-2 block font-sans text-xl font-semibold leading-snug tracking-normal text-violet-100 antialiased group-hover:text-blue-600 transition-colors duration-300">
              Coffee Roasters
            </h5>
            <p className="block font-sans text-base font-light leading-relaxed text-violet-100 antialiased">
              A modern and responsive coffee subscription website featuring
              elegant visuals, a clean layout, and a personalized coffee
              ordering experience.
            </p>
          </div>
          <div className="p-6 pt-0">
            <div className="h-full w-full flex items-start justify-start text-black dark:text-white">
              <a
                href="https://project-three-react.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Btnview />
              </a>{" "}
            </div>
          </div>
        </div>

        <div
          className="relative flex flex-col rounded-xl
          bg-violet-500/10
             border border-violet-500/50
            hover:border-violet-500/80
             text-white
             shadow-[inset_0_0_25px_rgba(139,92,246,0.12)]  hover:shadow-[0_0_35px_rgba(139,92,246,0.15)]
               transition-all duration-300 hover:-translate-y-1"
        >
          {" "}
          <div className="relative group overflow-hidden rounded-t-xl mx-4 -mt-6 h-70 overflow-hidden rounded-xl bg-clip-border shadow-lg group">
            <img
              className="w-full h-full  object-center transition-transform duration-500 ease-in-out group-hover:scale-110"
              src={cafe}
            ></img>
            <a
              href="https://project-two-react.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Viewbtn />
            </a>
          </div>
          <div className="p-6">
            <h5 className="mb-2 block font-sans text-xl font-semibold leading-snug tracking-normal text-violet-100 antialiased group-hover:text-blue-600 transition-colors duration-300">
              Craft Cafe
            </h5>
            <p className="block font-sans text-base font-light leading-relaxed text-violet-100 antialiased">
              A stylish cafe website featuring a modern design, elegant
              typography, and immersive visuals.{" "}
            </p>
          </div>
          <div className="p-6 pt-0">
            <div className="h-full w-full flex items-start justify-start text-black dark:text-white">
              <a
                href="https://project-two-react.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Btnview />
              </a>{" "}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center p-5">
        <Link
          to="/Projects"
          className="relative inline-block p-px font-semibold leading-6 text-white bg-[linear-gradient(120deg,#08090D_0%,#252831_35%,#393344_60%,#171A22_80%,#242035_100%)] border border-violet-400 shadow-2xl cursor-pointer rounded-xl shadow-zinc-900 transition-transform duration-300 ease-in-out hover:scale-105 active:scale-95"
        >
          <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-teal-400 via-blue-500 to-purple-500 p-[2px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="relative z-10 block px-6 py-3 rounded-xl bg-gray-950">
            <div className="relative z-10 flex items-center space-x-2">
              <span className="transition-all durati on-500 group-hover:translate-x-1">
                View all Projects
              </span>
              <svg
                className="w-6 h-6 transition-transform duration-500 group-hover:translate-x-1"
                data-slot="icon"
                aria-hidden="true"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  clipRule="evenodd"
                  d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z"
                  fillRule="evenodd"
                  className="animate-bounce"
                />
              </svg>
            </div>
          </span>
        </Link>{" "}
      </div>
    </section>
  );
}
