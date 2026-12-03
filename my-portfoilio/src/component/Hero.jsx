import React, { useEffect, useState } from "react";
import myphoto from "../assets/meme.png";
import background from "../assets/PurpleWallpaper.png";
import { Link } from "react-router-dom";
import CV from '../assets/cvfront.png'
export default function Hero() {
  const words = [
    { title: "Front-End Developer", color: "#B39DDB" },
    { title: "React Developer", color: "#D5A879" },
    { title: "Responsive Web Design", color: "#78A9D4" },
    // { title: "Sales & Marketing ", color: "#78A9D4" },
  ];
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex].title;

    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (text.length < currentWord.length) {
            setText(currentWord.slice(0, text.length + 1));
          } else {
            setDeleting(true);
          }
        } else {
          if (text.length > 0) {
            setText(text.slice(0, -1));
          } else {
            setDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
          }
        }
      },
      !deleting && text === currentWord ? 1600 : deleting ? 45 : 100,
    );

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex]);

  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setRotate({
      x: (0.5 - y) * 20,
      y: (x - 0.5) * 20,
    });
  };
  const [showCV, setShowCV] = useState(false);
  

  return (
    <section
      id="hero"
      style={{ backgroundImage: `url(${background})` }}
      className=" flex justify-center items-center p-1 bg-cover bg-center bg-no-repeat bg-fixed"
    >
      <div className="container p-3 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="flex flex-col text-center md:text-start gap-2  p-4 text-white order-2 md:order-1">
          <h1 className="hello-float">HELLO, I'M</h1>{" "}
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Elsayed{" "}
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Qutb
            </span>
          </h2>
          <h2 className="text-2xl md:text-4xl font-bold min-h-[45px] my-2 md:my-4">
            <span
              style={{ color: words[wordIndex].color }}
              className="transition-colors duration-500"
            >
              {text}
              <span className="animate-pulse ml-1">|</span>
            </span>
          </h2>
          <h1 className="text-violet-100">
            I'm a passionate Front-End Developer with a background in Business
            Information Systems, focused on building modern, responsive, and
            user-friendly web applications. I enjoy turning ideas into
            interactive digital experiences using React and modern web
            technologies. I'm always eager to learn, improve my skills, and
            create solutions that combine creativity, functionality, and
            attention to detail.
          </h1>
          <div className="relative group flex gap-3.5 mt-2">
            <Link
              to="/Projects"
              className="relative flex justify-center items-center inline-block p-px font-semibold leading-6 text-white bg-[linear-gradient(120deg,#08090D_0%,#252831_35%,#393344_60%,#171A22_80%,#242035_100%)] border border-violet-400 shadow-2xl cursor-pointer rounded-xl shadow-zinc-900 transition-transform duration-300 ease-in-out hover:scale-105 active:scale-95"
            >
              <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-teal-400 via-blue-500 to-purple-500 p-[2px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="relative z-10 block px-6 py-3 rounded-xl bg-gray-950">
                <div className="relative z-10 flex items-center space-x-2">
                  <span className="transition-all duration-500 on-500 group-hover:translate-x-1">
                    View My Projects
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
            <button onClick={() => setShowCV(true)}
             
              className="cursor-pointer flex justify-center items-center border border-violet-400 font-semibold bg-[#030712] px-3 py-2 rounded-xl gap-2 text-white tracking-wider shadow-xlb hover:scale-105 duration-500 hover:ring-1 hover:border-violet-300 font-mono w-7/12 md:w-4/12"
            >
              View CV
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
            </button>{" "}
          </div>
        </div>
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setRotate({ x: 0, y: 0 })}
          style={{
            transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          }}
          className=" bg-blue-0 order-1 md:order-2 transition-transform duration-200 ease-out  "
        >
          <img
            className=" w-12/12 md:w-10/12 rounded-2xl border border-violet-400 shadow shadow-violet-50"
            src={myphoto}
          ></img>
        </div>
      </div>
      {showCV && (
  <div
    onClick={() => setShowCV(false)}
    className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-md
    flex items-center justify-center p-4 "
  >
    <button
      onClick={() => setShowCV(false)}
      className="absolute top-5 right-6 text-white text-4xl
      hover:text-violet-400 transition "
    >
      ×
    </button>

    <img 
      src={CV}
      alt="Elsayed Qutb CV"
      onClick={(e) => e.stopPropagation()}
      className="max-w-full max-h-[90vh] object-contain
      rounded-xl shadow-2xl mt-5 "
    />
  </div>
)}
    </section>
  );
}
