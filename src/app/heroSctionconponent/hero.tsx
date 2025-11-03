"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaStar } from "react-icons/fa";
import { MdHowToVote, MdPeople, MdSecurity } from "react-icons/md";
import { PiHandWavingBold } from "react-icons/pi";
import Loader from "../loaderconponent/loader";
import { IoCheckmarkCircle, IoSparklesSharp } from "react-icons/io5";

const Hero = () => {
  const router = useRouter();
  const [Loading, serLoading] = useState(false);
  const handleLoginNavigation = () => {
    serLoading(true);
    setTimeout(() => {
      router.push("/login");
    }, 1200);
  };

  return (
    <section className="relative flex flex-col md:flex-row justify-center md:justify-between items-center w-full min-h-screen px-4 sm:px-6 lg:px-12 bg-gradient-to-b from-[#eaf6ff] to-[#ffffff] overflow-hidden">
      {Loading && <Loader />}

      <div className="absolute right-0 top-0 h-full w-[45%] flex justify-center items-center overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-[300px] h-[300px] bg-gradient-to-br from-[#55c0f9] to-[#19f6bf] rounded-full opacity-30 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute text-yellow-400 text-2xl top-[30%] right-[18%] opacity-80"
          animate={{ y: [0, -25, 0], rotate: [0, 15, -15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <FaStar />
        </motion.div>

        <motion.div
          className="absolute text-blue-700 text-4xl top-[25%] right-[46%] opacity-90"
          animate={{ y: [0, -20, 0], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <MdSecurity />
        </motion.div>

        <motion.div
          className="absolute text-purple-500 text-3xl top-[35%] right-[20%] opacity-70"
          animate={{ rotate: [0, 15, -15, 0], y: [0, 10, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <IoSparklesSharp />
        </motion.div>

        <motion.div
          className="absolute text-blue-600 text-5xl top-[48%] right-[30%] opacity-95"
          animate={{ y: [0, 25, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          <MdHowToVote />
        </motion.div>

        <motion.div
          className="absolute text-green-500 text-3xl top-[45%] right-[50%] opacity-85"
          animate={{ rotate: [0, 20, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <PiHandWavingBold />
        </motion.div>

        <motion.div
          className="absolute text-green-600 text-4xl top-[70%] right-[45%] opacity-90"
          animate={{ scale: [1, 1.1, 1], y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <IoCheckmarkCircle />
        </motion.div>

        <motion.div
          className="absolute text-pink-500 text-3xl top-[80%] right-[70%] opacity-75"
          animate={{ y: [0, 15, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <MdPeople />
        </motion.div>

        <motion.div
          className="absolute text-blue-800 text-sm font-semibold top-[30%] right-[70%] bg-white/70 px-3 py-1 rounded-full shadow-md"
          animate={{ y: [0, -20, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          Vote Now 🗳️
        </motion.div>

        <motion.div
          className="absolute text-indigo-700 text-sm font-semibold top-[90%] right-[12%] bg-white/70 px-3 py-1 rounded-full shadow-md"
          animate={{ y: [0, -20, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        >
          Your Voice Matters 💬
        </motion.div>
      </div>

      <div
        className="block md:hidden bg-gradient-to-br from-[#1b6ca8] via-[#55c0f9] to-[#9ffcff]
                   w-full max-w-[520px] h-[300px] sm:h-[330px] mx-auto mt-16
                   rounded-[45px_0_45px_0] flex flex-col justify-center items-center px-6 text-center shadow-[0_4px_15px_rgba(0,0,0,0.15)] relative z-10"
      >
        <div className="text-white drop-shadow-lg">
          <h1 className="mb-3 font-bold text-[6.8vw] sm:text-[28px] leading-snug tracking-tight">
            Be Part of the Digital Revolution
          </h1>
          <h3 className="p-3 border-b border-white w-full max-w-[280px] mx-auto text-[4.2vw] sm:text-[16px]">
            Do not Waste Your Voice… Make History
          </h3>

          <button
            type="button"
            aria-label="Go to login page"
            onClick={handleLoginNavigation}
            className="mt-6 font-mono bg-white text-[16px] sm:text-[18px] py-2 px-8 
                       shadow-[0_4px_10px_rgba(0,0,0,0.25)] rounded-2xl text-[#1b6ca8]
                       transition-all duration-300 ease-in-out hover:bg-[#eaf6ff] hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#1b6ca8]"
          >
            Decide Now
          </button>
        </div>
      </div>

      {/* ===== الشاشات المتوسطة والكبيرة ===== */}
      <div
        className="hidden md:flex flex-col justify-center items-center
                   md:w-[55%] lg:w-[50%] xl:w-[45%] 
                   h-[320px] md:h-[400px] lg:h-[450px] xl:h-[500px] 
                   mt-16 px-6 text-center
                   border-r-[5px] border-[#1b6ca8] 
                   rounded-full bg-white/40 backdrop-blur-xl shadow-[0_4px_15px_rgba(0,0,0,0.15)] relative z-10"
      >
        <div className="text-black space-y-4">
          <h1 className="font-bold text-[3.5vw] lg:text-[2.5rem] xl:text-[2.8rem] leading-snug border-[#1b6ca8] rounded-full px-2 tracking-tight">
            Be Part of the Digital Revolution
          </h1>
          <h3 className="p-4 border-b border-[#1b6ca8] w-full max-w-[400px] mx-auto text-[1.1rem] text-[#222]">
            Do not Waste Your Voice… Make History
          </h3>
          <button
            type="button"
            onClick={handleLoginNavigation}
            className="mt-4 font-mono text-[1.1rem] lg:text-[1.2rem] 
                       py-3 px-10 shadow-[0_4px_10px_rgba(0,0,0,0.2)] rounded-2xl 
                       bg-white/50 border-r-[5px] border-[#1b6ca8] 
                       text-[#1b6ca8] font-semibold
                       transition-all duration-300 ease-in-out hover:bg-[#eaf6ff] hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#1b6ca8]"
          >
            Decide Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
