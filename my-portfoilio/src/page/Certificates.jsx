import background from "../assets/PurpleWallpaper.png";
import eraaphoto from "../assets/eraaphoto.png";
import datanti from "../assets/datanti.png";
import dataanalysis from "../assets/dataanalysis.jpg";
import it1 from "../assets/it1.jpg";
import it2 from "../assets/it2.jpg";
import Header from "../component/Header";
import { Link } from "react-router-dom";
import { Code2, Megaphone, Handshake, Sparkles } from "lucide-react";
import React, { useState } from "react";
import { X } from "lucide-react";

const certificates = [
  {
    id: 1,
    title: "Front-End Development",
    organization: "Eraa Soft",
    date: "2026",
    image: eraaphoto,
  },
  {
    id: 2,
    title: "Data Analysis",
    organization: "NTI",
    date: "2026",
    image: datanti,
  },
  {
    id: 3,
    title: "Data Analysis",
    organization: "Tanta University",
    date: "2025",
    image: dataanalysis,
  },
  {
    id: 4,
    title: "Information Technology",
    organization: "Tanta University",
    date: "2025",
    image: it1,
  },
  {
    id: 5,
    title: "Information Technology",
    organization: "Tanta University",
    date: "2024",
    image: it2,
  },
];

export default function Certificates() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  return (
    <div>
      <Header></Header>
      <section
        style={{ backgroundImage: `url(${background})` }}
        className="min-h-screen bg-cover bg-center bg-fixed text-white py-8 px-5"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-7 flex flex-col justify-center items-center text-center">
            <div className="text-center mb-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/5 px-4 py-2 text-sm font-medium text-violet-300">
                <Sparkles size={15} />
                MY ACHIEVEMENTS
              </div>

              <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                My{" "}
                <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                  Certificates
                </span>
              </h2>

              <p className="text-gray-400 mt-5 max-w-xl mx-auto">
                A collection of certificates and achievements that reflect my
                learning journey and continuous development.
              </p>
            </div>
            <div className="mx-auto  h-1 w-24 rounded-full bg-gradient-to-r from-violet-500 to-blue-400" />
          </div>

          {/* Certificates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {certificates.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl overflow-hidden
              bg-white/[0.03] border border-violet-500/20
              hover:border-violet-500/60
              hover:-translate-y-2
              transition-all duration-500
              shadow-[0_0_25px_rgba(139,92,246,0.05)]"
              >
                {/* Certificate Image */}
                <div className="h-60 bg-[#202735] flex items-center justify-center overflow-hidden ">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.title}
                      onClick={() => setSelectedCertificate(item.image)}
                      className="w-full h-full object-fit p-3 cursor-pointer
    hover:scale-105 transition-transform duration-300"
                    />
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <span className="text-xs text-violet-400 font-semibold">
                    CERTIFICATE
                  </span>

                  <h2 className="text-xl font-bold mt-2 mb-2">{item.title}</h2>

                  <p className="text-gray-400 text-sm">{item.organization}</p>

                  <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/10">
                    <span className="text-sm text-gray-500">{item.date}</span>

                    <span className="text-violet-400 text-sm">
                      My Achievement ✦
                    </span>
                  </div>
                </div>
              </div>
            ))}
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
                <span className="transition-all duration-500 on-500 group-hover:translate-x-1">
                  Back to home
                </span>
              </div>
            </span>
          </Link>{" "}
        </div>
        {selectedCertificate && (
  <div
    onClick={() => setSelectedCertificate(null)}
    className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-md
    flex items-center justify-center p-5"
  >
    <button
      onClick={() => setSelectedCertificate(null)}
      className="absolute top-6 right-6 text-white
      hover:text-violet-400 transition-colors"
    >
      <X size={32} />
    </button>

    <img
      src={selectedCertificate}
      alt="Certificate Preview"
      onClick={(e) => e.stopPropagation()}
      className="max-w-full max-h-[85vh] object-contain
      rounded-xl shadow-2xl animate-[zoomIn_0.3s_ease-out]"
    />
  </div>
)}
      </section>
    </div>
  );
}
