import React from "react";

export default function Viewbtn() {
  return (
    <div>
      <div
        className="absolute inset-0 flex items-center justify-center
  bg-[#171C24]/40 backdrop-blur-[2px]
  opacity-0 group-hover:opacity-100
  transition-all duration-300"
      >
        <span
          className="rounded-xl px-5 py-2.5
    bg-gradient-to-r from-violet-900 to-blue-600
    text-white text-sm font-medium
    shadow-[0_0_20px_rgba(139,92,246,0.3)]
    hover:scale-105 transition-all duration-300"
        >
          View Project ↗
        </span>
      </div>
    </div>
  );
}
