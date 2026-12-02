import React from "react";
import Contact from "../component/Contact";
import Header from "../component/Header";
import { Link } from "react-router-dom";
import background from "../assets/PurpleWallpaper.png";


export default function Contactpage() {
  return (
    <div className="min-h-screen bg-[#171C24]">
      <Header></Header>

      <Contact />
      <div
        style={{ backgroundImage: `url(${background})` }}
        className="flex justify-center items-center p-5 bg-cover bg-center bg-no-repeat bg-fixed"
      >
        <Link
          to="/"
          className="relative inline-block p-px font-semibold leading-6 text-white bg-[linear-gradient(120deg,#08090D_0%,#252831_35%,#393344_60%,#171A22_80%,#242035_100%)] border border-violet-400 shadow-2xl cursor-pointer rounded-xl shadow-zinc-900 transition-transform duration-300 ease-in-out hover:scale-105 active:scale-95"
        >
          <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-teal-400 via-blue-500 to-purple-500 p-[2px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="relative z-10 block px-6 py-3 rounded-xl bg-gray-950">
            <div className="relative z-10 flex items-center space-x-2">
              <svg
                className="w-6 h-6 rotate-180 transition-transform duration-500 group-hover:translate-y-1"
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
    </div>
  );
}
