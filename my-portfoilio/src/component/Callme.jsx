import React from "react";
import { Send } from "lucide-react";

export default function Callme() {
  return (
    <div
      className="w-full max-w-[450px] p-5 rounded-2xl
      bg-gradient-to-br from-violet-500/30 via-blue-500/20 to-violet-500/30
       border border-violet-500/50
            hover:border-violet-500/80
             text-white
             shadow-[inset_0_0_25px_rgba(139,92,246,0.12)]  hover:shadow-[0_0_35px_rgba(139,92,246,0.15)] flex  flex-col gap-4 "
    >
      <h1 className="text-2xl  mx-auto mt-1 leading-7 text-white font-bold ">
        Send me a message
      </h1>
      <div className="bg-[#1B202B] rounded-xl  p-6 md:p-7">
        <form className="flex flex-col gap-6"
        onSubmit={(e) => {
    e.preventDefault();

    const data = new FormData(e.currentTarget);

    const name = data.get("name");
    const email = data.get("email");
   
    const message = data.get("message");

    const text = `New Message from Portfolio

Name: ${name}
Email: ${email}

Message: ${message}`;

    const whatsappUrl = `https://wa.me/201016727695?text=${encodeURIComponent(text)}`;

    window.open(whatsappUrl, "_blank");
  }}>
          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-300">
              Your Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your Name"
              required
              className="w-full px-4 py-3 rounded-lg bg-[#171C24]
              border border-white/10 text-white placeholder:text-gray-600
              outline-none focus:border-violet-500 transition-all"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-300">
              Your Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="w-full px-4 py-3 rounded-lg bg-[#171C24]
              border border-white/10 text-white placeholder:text-gray-600
              outline-none focus:border-violet-500 transition-all"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-300">
              How Can We Help You?
            </label>

            <textarea
              name="message"
              rows={5}
              placeholder="Write your message here..."
              required
              className="w-full px-4 py-3 rounded-lg bg-[#171C24]
              border border-white/10 text-white placeholder:text-gray-600
              outline-none resize-none focus:border-violet-500 transition-all"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="flex items-center justify-center gap-3 w-full py-3.5
            rounded-lg font-semibold text-white
            bg-gradient-to-r from-violet-600 to-blue-600
            hover:from-violet-500 hover:to-blue-500
            hover:-translate-y-1 transition-all duration-300
            shadow-lg shadow-violet-900/20"
          >
            Send Message
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
