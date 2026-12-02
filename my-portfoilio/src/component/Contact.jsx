import React from "react";
import Callme from "./Callme";
import background from "../assets/PurpleWallpaper.png";
import { Mail } from "lucide-react";
import { MapPin } from "lucide-react";
import { Phone } from "lucide-react";

export default function Contact() {
  return (
    <section
      style={{ backgroundImage: `url(${background})` }}
      className="flex flex-col justify-center items-center p-2 md:p-6  gap-4 bg-cover bg-center bg-no-repeat bg-fixed"
    >
      <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl mt-6">
        Contact{" "}
        <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
          Me{" "}
        </span>
      </h2>
      <h1 className="mx-auto mt-1 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
        Have an idea? Let's talk about it
      </h1>
      <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-gradient-to-r from-violet-500 to-blue-400" />

      <div className="container grid grid-cols-1 md:grid-cols-2 bg-amber-0 p-3 md:p-7 items-center justify-center gap-2">
        <div className="flex flex-col gap-3 md:gap-6 items-start justify-center p-5 order-2 md:order-1 ">
          <h2 className="text-5xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-5xl ">
            Let's connect and{" "}
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              make it happen
            </span>
          </h2>{" "}
          <p className="mx-auto mt-5 max-w-2xl  text-sm leading-7 text-gray-400 sm:text-base">
            I'm always open to new ideas, projects, and opportunities. Feel free
            to reach out anytime
          </p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-violet-500/10 border border-violet-500/20">
              <Mail size={20} className="text-violet-400" />
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-sm text-gray-400">Email</p>
              <a
                href="mailto:13elsyd@gmail.com"
                className="text-white hover:text-violet-400 transition-colors"
              >
                13elsyd@gmail.com
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-violet-500/10 border border-violet-500/20">
              <MapPin size={20} className="text-violet-400" />
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-sm text-gray-400">Location</p>
              <div className="text-white hover:text-violet-400 transition-colors">
                Tanta, Egypt
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-violet-500/10 border border-violet-500/20">
              <Phone size={20} className="text-violet-400" />
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-sm text-gray-400">Phone</p>
              <a
                href="tel:+201016727695"
                className="text-white hover:text-violet-400 transition-colors"
              >
                +01016727695
              </a>
            </div>
          </div>
        </div>
        <div className="order-1 md:order-2 w-full flex justify-center">
          <Callme />
        </div>{" "}
      </div>
    </section>
  );
}
