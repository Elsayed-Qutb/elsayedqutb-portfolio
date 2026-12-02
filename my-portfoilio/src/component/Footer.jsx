import React from "react";
import background from "../assets/PurpleWallpaper.png";
import logo from "../assets/EQ.png";
import Social from "./Social";

export default function Footer() {
  return (
    <footer
      style={{ backgroundImage: `url(${background})` }}
      className="flex justify-center items-center p-5 bg-cover bg-center bg-no-repeat bg-fixed"
    >
      <div className="container p-2 px-6 bg-[linear-gradient(120deg,#08090D_0%,#252831_35%,#393344_60%,#171A22_80%,#242035_100%)] shadow-2xs shadow-violet-50 flex flex-col md:flex-row gap-3 justify-between items-center rounded-2xl border-b-2 border-[#8B5CF6] text-[17px] font-semibold relative">
        <img src={logo} className="w-20"></img>
        <h2
          className="text-[18px] font-bold tracking-wide
bg-gradient-to-r from-violet-400 via-white to-blue-400
bg-clip-text text-transparent  animate-gradient"
        >
          Code.... Create.... Inspire
        </h2>{" "}
        <Social></Social>
      </div>
    </footer>
  );
}
