import React from "react";
import Header from "../component/Header";
import { useState } from "react";
import meme from "../assets/meme.png";
import background from "../assets/PurpleWallpaper.png";
import { Code2, Megaphone, Handshake, Sparkles } from "lucide-react";
import graduation from "../assets/graduation.png";
import stitch from "../assets/stitch.png";
import headphone from "../assets/headphone1.png";
import coffee from "../assets/coffee1.png";
import cafe from "../assets/cafe.png";
import { Link } from "react-router-dom";
import iphone from "../assets/iphone.png";
import consulting from "../assets/consulting.png";
import uintool from "../assets/uintool.png";
import Btnview from "../component/Btnview";
import Viewbtn from "../component/Viewbtn";

export default function projectspage() {
  const [activeFilter, setActiveFilter] = useState("All");
  return (
    <div>
      <Header> </Header>

      <section
        style={{ backgroundImage: `url(${background})` }}
        id="Project"
        className="relative overflow-hidden bg-cover bg-center bg-no-repeat bg-fixed  px-5 py-8 sm:px-8 lg:px-16"
      >
        <div className="mb-14 text-center">
           <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/5 px-4 py-2 text-sm font-medium text-violet-300">
            <Sparkles size={15} />
            All my Work
          </div>

          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            All{" "}
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            Explore my complete collection of projects, from modern web
            experiences to data-driven solutions.
          </p>

          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-violet-500 to-blue-400" />
        </div>

        <div className="container p-.5 md:p-12 bg-red-00 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-y-15 ">
          <div
            className="relative flex flex-col rounded-xl
          bg-violet-500/10
             border border-violet-500/20
            hover:border-violet-500/40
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
              <div
                className="absolute inset-0 flex items-center justify-center
  bg-[#171C24]/40 backdrop-blur-[2px]
  opacity-0 group-hover:opacity-100
  transition-all duration-300"
              >
                <a
                  href="https://project-graduation-alpha.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Viewbtn />
                </a>{" "}
              </div>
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
             border border-violet-500/20
            hover:border-violet-500/40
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
              <div
                className="absolute inset-0 flex items-center justify-center
  bg-[#171C24]/40 backdrop-blur-[2px]
  opacity-0 group-hover:opacity-100
  transition-all duration-300"
              >
                <a
                  href="https://stitch-project-alpha.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Viewbtn />
                </a>
              </div>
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
             border border-violet-500/20
            hover:border-violet-500/40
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
              <div
                className="absolute inset-0 flex items-center justify-center
  bg-[#171C24]/40 backdrop-blur-[2px]
  opacity-0 group-hover:opacity-100
  transition-all duration-300"
              >
                <a
                  href="https://project-five-react.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Viewbtn />
                </a>
              </div>
            </div>
            <div className="p-6">
              <h5 className="mb-2 block font-sans text-xl font-semibold leading-snug tracking-normal text-violet-100 antialiased group-hover:text-blue-600 transition-colors duration-300">
                audiophile
              </h5>
              <p className="block font-sans text-base font-light leading-relaxed text-violet-100 antialiased">
                A sleek and responsive e-commerce website for premium
                headphones, featuring a modern dark design and smooth
                navigation.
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
             border border-violet-500/20
            hover:border-violet-500/40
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
              <div
                className="absolute inset-0 flex items-center justify-center
  bg-[#171C24]/40 backdrop-blur-[2px]
  opacity-0 group-hover:opacity-100
  transition-all duration-300"
              >
                <a
                  href="https://project-three-react.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Viewbtn />
                </a>
              </div>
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
             border border-violet-500/20
            hover:border-violet-500/40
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
              <div
                className="absolute inset-0 flex items-center justify-center
  bg-[#171C24]/40 backdrop-blur-[2px]
  opacity-0 group-hover:opacity-100
  transition-all duration-300"
              >
                <a
                  href="https://project-two-react.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Viewbtn />
                </a>
              </div>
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

          <div
            className="relative flex flex-col rounded-xl
          bg-violet-500/10
             border border-violet-500/20
            hover:border-violet-500/40
             text-white
             shadow-[inset_0_0_25px_rgba(139,92,246,0.12)]  hover:shadow-[0_0_35px_rgba(139,92,246,0.15)]
               transition-all duration-300 hover:-translate-y-1"
          >
            {" "}
            <div className="relative group overflow-hidden rounded-t-xl mx-4 -mt-6 h-70 overflow-hidden rounded-xl bg-clip-border shadow-lg group">
              <img
                className="w-full h-full  object-center transition-transform duration-500 ease-in-out group-hover:scale-110"
                src={iphone}
              ></img>
              <div
                className="absolute inset-0 flex items-center justify-center
  bg-[#171C24]/40 backdrop-blur-[2px]
  opacity-0 group-hover:opacity-100
  transition-all duration-300"
              >
                <a
                  href="https://project-four-react.vercel.app/"
                  target="_blank"
                  className="rounded-xl px-5 py-2.5
    bg-gradient-to-r from-violet-900 to-blue-600
    text-white text-sm font-medium
    shadow-[0_0_20px_rgba(139,92,246,0.3)]
    hover:scale-105 transition-all duration-300"
                >
                  View Project ↗
                </a>
              </div>
            </div>
            <div className="p-6">
              <h5 className="mb-2 block font-sans text-xl font-semibold leading-snug tracking-normal text-violet-100 antialiased group-hover:text-blue-600 transition-colors duration-300">
                Cyber store
              </h5>
              <p className="block font-sans text-base font-light leading-relaxed text-violet-100 antialiased">
                A modern and responsive e-commerce website built with React,
                featuring a clean product details page, interactive shopping
                experience, and intuitive navigation.{" "}
              </p>
            </div>
            <div className="p-6 pt-0">
              <div className="h-full w-full flex items-start justify-start text-black dark:text-white">
                <div
                  className="group cursor-pointer border  bg-violet-500/10
               border border-violet-500/20 shadow-[inset_0_0_25px_rgba(139,92,246,0.12)]  hover:shadow-[0_0_35px_rgba(139,92,246,0.15)] bg-card gap-2 h-[60px] flex items-center p-[10px] rounded-full"
                >
                  <a
                    href="https://project-four-react.vercel.app/"
                    target="_blank"
                    data-slot="button"
                    className="cursor-pointer gap-2 whitespace-nowrap text-sm font-medium transition-all shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive backdrop-blur-sm shadow-[inset_0_3px_2px_rgba(255,255,255,0.1),inset_0_-3px_6px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.30),inset_0_-8px_12px_rgba(0,0,0,0.12),0_6px_14px_-8px_rgba(0,0,0,0.18)] hover:bg-[#6336f7] hover:border-black/15 hover:shadow-[inset_0_3px_2px_rgba(255,255,255,0.15),inset_0_1px_0_rgba(255,255,255,0.40),inset_0_-10px_14px_rgba(0,0,0,0.16),0_8px_18px_-10px_rgba(0,0,0,0.22)] active:shadow-[inset_0_3px_2px_rgba(255,255,255,0.1),inset_0_1px_3px_rgba(0,0,0,0.22),inset_0_-6px_10px_rgba(0,0,0,0.18)] active:translate-y-[1px] dark:bg-[#6336f7]/55 px-4 py-2 bg-[#6336f7] h-[40px] rounded-full flex items-center justify-center"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-life-buoy h-4 w-4 animate-spin"
                      aria-hidden="true"
                    >
                      <circle cx={12} cy={12} r={10} />
                      <path d="m4.93 4.93 4.24 4.24" />
                      <path d="m14.83 9.17 4.24-4.24" />
                      <path d="m14.83 14.83 4.24 4.24" />
                      <path d="m9.17 14.83-4.24 4.24" />
                      <circle cx={12} cy={12} r={4} />
                    </svg>
                    <p className="flex items-center gap-2 justify-center">
                      View Project
                    </p>
                  </a>
                  <div className=" rotate-[-45deg] group-hover:ml-4 ease-in-out transition-all size-[24px] flex items-center justify-center rounded-full border border-zinc-400 dark:border-zinc-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={14}
                      height={14}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-arrow-right group-hover:rotate-45 ease-in-out transition-all duration-300"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="relative flex flex-col rounded-xl
          bg-violet-500/10
             border border-violet-500/20
            hover:border-violet-500/40
             text-white
             shadow-[inset_0_0_25px_rgba(139,92,246,0.12)]  hover:shadow-[0_0_35px_rgba(139,92,246,0.15)]
               transition-all duration-300 hover:-translate-y-1"
          >
            {" "}
            <div className="relative group overflow-hidden rounded-t-xl mx-4 -mt-6 h-70 overflow-hidden rounded-xl bg-clip-border shadow-lg group">
              <img
                className="w-full h-full  object-center transition-transform duration-500 ease-in-out group-hover:scale-110"
                src={consulting}
              ></img>
              <div
                className="absolute inset-0 flex items-center justify-center
  bg-[#171C24]/40 backdrop-blur-[2px]
  opacity-0 group-hover:opacity-100
  transition-all duration-300"
              >
                <a
                  href="https://project-one-react-brown.vercel.app/"
                  target="_blank"
                  className="rounded-xl px-5 py-2.5
    bg-gradient-to-r from-violet-900 to-blue-600
    text-white text-sm font-medium
    shadow-[0_0_20px_rgba(139,92,246,0.3)]
    hover:scale-105 transition-all duration-300"
                >
                  View Project ↗
                </a>
              </div>
            </div>
            <div className="p-6">
              <h5 className="mb-2 block font-sans text-xl font-semibold leading-snug tracking-normal text-violet-100 antialiased group-hover:text-blue-600 transition-colors duration-300">
                Consulting Firm
              </h5>
              <p className="block font-sans text-base font-light leading-relaxed text-violet-100 antialiased">
                Designed a bold landing page with a vibrant yellow visual
                identity, creative hero layout, and striking imagery. The design
                focuses on strong visual storytelling, clear content hierarchy,
                and an eye-catching first{" "}
              </p>
            </div>
            <div className="p-6 pt-0">
              <div className="h-full w-full flex items-start justify-start text-black dark:text-white">
                <div
                  className="group cursor-pointer border  bg-violet-500/10
               border border-violet-500/20 shadow-[inset_0_0_25px_rgba(139,92,246,0.12)]  hover:shadow-[0_0_35px_rgba(139,92,246,0.15)] bg-card gap-2 h-[60px] flex items-center p-[10px] rounded-full"
                >
                  <a
                    href="https://project-one-react-brown.vercel.app/"
                    target="_blank"
                    data-slot="button"
                    className="cursor-pointer gap-2 whitespace-nowrap text-sm font-medium transition-all shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive backdrop-blur-sm shadow-[inset_0_3px_2px_rgba(255,255,255,0.1),inset_0_-3px_6px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.30),inset_0_-8px_12px_rgba(0,0,0,0.12),0_6px_14px_-8px_rgba(0,0,0,0.18)] hover:bg-[#6336f7] hover:border-black/15 hover:shadow-[inset_0_3px_2px_rgba(255,255,255,0.15),inset_0_1px_0_rgba(255,255,255,0.40),inset_0_-10px_14px_rgba(0,0,0,0.16),0_8px_18px_-10px_rgba(0,0,0,0.22)] active:shadow-[inset_0_3px_2px_rgba(255,255,255,0.1),inset_0_1px_3px_rgba(0,0,0,0.22),inset_0_-6px_10px_rgba(0,0,0,0.18)] active:translate-y-[1px] dark:bg-[#6336f7]/55 px-4 py-2 bg-[#6336f7] h-[40px] rounded-full flex items-center justify-center"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-life-buoy h-4 w-4 animate-spin"
                      aria-hidden="true"
                    >
                      <circle cx={12} cy={12} r={10} />
                      <path d="m4.93 4.93 4.24 4.24" />
                      <path d="m14.83 9.17 4.24-4.24" />
                      <path d="m14.83 14.83 4.24 4.24" />
                      <path d="m9.17 14.83-4.24 4.24" />
                      <circle cx={12} cy={12} r={4} />
                    </svg>
                    <p className="flex items-center gap-2 justify-center">
                      View Project
                    </p>
                  </a>
                  <div className=" rotate-[-45deg] group-hover:ml-4 ease-in-out transition-all size-[24px] flex items-center justify-center rounded-full border border-zinc-400 dark:border-zinc-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={14}
                      height={14}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-arrow-right group-hover:rotate-45 ease-in-out transition-all duration-300"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="relative flex flex-col rounded-xl
          bg-violet-500/10
             border border-violet-500/20
            hover:border-violet-500/40
             text-white
             shadow-[inset_0_0_25px_rgba(139,92,246,0.12)]  hover:shadow-[0_0_35px_rgba(139,92,246,0.15)]
               transition-all duration-300 hover:-translate-y-1"
          >
            {" "}
            <div className="relative group overflow-hidden rounded-t-xl mx-4 -mt-6 h-70 overflow-hidden rounded-xl bg-clip-border shadow-lg group">
              <img
                className="w-full h-full  object-center transition-transform duration-500 ease-in-out group-hover:scale-110"
                src={uintool}
              ></img>
              <div
                className="absolute inset-0 flex items-center justify-center
  bg-[#171C24]/40 backdrop-blur-[2px]
  opacity-0 group-hover:opacity-100
  transition-all duration-300"
              >
                <a
                  href="https://unitools-lake.vercel.app/"
                  target="_blank"
                  className="rounded-xl px-5 py-2.5
    bg-gradient-to-r from-violet-900 to-blue-600
    text-white text-sm font-medium
    shadow-[0_0_20px_rgba(139,92,246,0.3)]
    hover:scale-105 transition-all duration-300"
                >
                  View Project ↗
                </a>
              </div>
            </div>
            <div className="p-6">
              <h5 className="mb-2 block font-sans text-xl font-semibold leading-snug tracking-normal text-violet-100 antialiased group-hover:text-blue-600 transition-colors duration-300">
                uintool
              </h5>
              <p className="block font-sans text-base font-light leading-relaxed text-violet-100 antialiased">
                A student-focused marketplace designed to make buying, selling,
                and renting academic essentials easier. Features a dedicated
                marketplace interface, product search, user authentication, and
                a clean blue-themed design tailored for the student
                community.{" "}
              </p>
            </div>
            <div className="p-6 pt-0">
              <div className="h-full w-full flex items-start justify-start text-black dark:text-white">
                <div
                  className="group cursor-pointer border  bg-violet-500/10
               border border-violet-500/20 shadow-[inset_0_0_25px_rgba(139,92,246,0.12)]  hover:shadow-[0_0_35px_rgba(139,92,246,0.15)] bg-card gap-2 h-[60px] flex items-center p-[10px] rounded-full"
                >
                  <a
                    href="https://unitools-lake.vercel.app/"
                    target="_blank"
                    data-slot="button"
                    className="cursor-pointer gap-2 whitespace-nowrap text-sm font-medium transition-all shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive backdrop-blur-sm shadow-[inset_0_3px_2px_rgba(255,255,255,0.1),inset_0_-3px_6px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.30),inset_0_-8px_12px_rgba(0,0,0,0.12),0_6px_14px_-8px_rgba(0,0,0,0.18)] hover:bg-[#6336f7] hover:border-black/15 hover:shadow-[inset_0_3px_2px_rgba(255,255,255,0.15),inset_0_1px_0_rgba(255,255,255,0.40),inset_0_-10px_14px_rgba(0,0,0,0.16),0_8px_18px_-10px_rgba(0,0,0,0.22)] active:shadow-[inset_0_3px_2px_rgba(255,255,255,0.1),inset_0_1px_3px_rgba(0,0,0,0.22),inset_0_-6px_10px_rgba(0,0,0,0.18)] active:translate-y-[1px] dark:bg-[#6336f7]/55 px-4 py-2 bg-[#6336f7] h-[40px] rounded-full flex items-center justify-center"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-life-buoy h-4 w-4 animate-spin"
                      aria-hidden="true"
                    >
                      <circle cx={12} cy={12} r={10} />
                      <path d="m4.93 4.93 4.24 4.24" />
                      <path d="m14.83 9.17 4.24-4.24" />
                      <path d="m14.83 14.83 4.24 4.24" />
                      <path d="m9.17 14.83-4.24 4.24" />
                      <circle cx={12} cy={12} r={4} />
                    </svg>
                    <p className="flex items-center gap-2 justify-center">
                      View Project
                    </p>
                  </a>
                  <div className=" rotate-[-45deg] group-hover:ml-4 ease-in-out transition-all size-[24px] flex items-center justify-center rounded-full border border-zinc-400 dark:border-zinc-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={14}
                      height={14}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-arrow-right group-hover:rotate-45 ease-in-out transition-all duration-300"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center p-5">
          <Link
            to="/"
            className="relative inline-block p-px font-semibold leading-6 text-white bg-[linear-gradient(120deg,#08090D_0%,#252831_35%,#393344_60%,#171A22_80%,#242035_100%)] border border-violet-400 shadow-2xl cursor-pointer rounded-xl shadow-zinc-900 transition-transform duration-300 ease-in-out hover:scale-105 active:scale-95"
          >
            <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-teal-400 via-blue-500 to-purple-500 p-[2px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <span className="relative z-10 block px-6 py-3 rounded-xl bg-gray-950">
              <div className="relative z-10 flex items-center space-x-2">
                <svg
                  className="w-6 h-6 rotate-180 transition-transform duration-500 group-hover:-translate-x-1"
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
                <span className="transition-all durati on-500 group-hover:translate-x-1">
                  Back to home
                </span>
              </div>
            </span>
          </Link>{" "}
        </div>
      </section>
    </div>
  );
}
