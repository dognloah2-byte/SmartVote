"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "motion/react";
import { FaVoteYea, FaUserCircle } from "react-icons/fa";
import { IoMdMenu, IoMdClose } from "react-icons/io";

export default function Navbar() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleNav = (path: string) => {
    router.push(path);
    setOpen(false);
  };

  return (
    <motion.nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-[#b1bbee] to-[#ffffff] shadow-md z-50 mb-5">
      <div className="max-w-[1300px] mx-auto flex justify-between items-center px-6 py-3 ">
        {/* 🌐 الشعار */}
        <div
          onClick={() => handleNav("/protected/usercomponent")}
          className="flex items-center gap-3 cursor-pointer"
        >
          <FaVoteYea className="text-blue-700 text-[28px]" />
          <h1 className="font-extrabold text-[22px] text-blue-800 tracking-wide">
            Smart<span className="text-blue-500">Vote</span>
          </h1>
        </div>

        {/* 📌 روابط الديسكتوب */}
        <div className="hidden md:flex items-center gap-8 text-[16px] font-semibold text-gray-700">
          <button
            onClick={() => handleNav("/protected/usercomponent")}
            className="hover:text-blue-700 transition"
          >
            🏠 Home
          </button>

          <button
            onClick={() => handleNav("/results")}
            className="hover:text-blue-700 transition"
          >
            📊 Results
          </button>
          <button
            onClick={() => handleNav("/profile")}
            className="hover:text-blue-700 transition"
          >
            👤 Contact Us
          </button>

          <button
            onClick={() => handleNav("/login")}
            className="bg-blue-600 text-white px-5 py-2 rounded-2xl hover:bg-blue-700 transition shadow-md"
          >
            Logout
          </button>
        </div>

        {/* ☰ زر الموبايل */}
        <div className="md:hidden">
          <button
            onClick={() => setOpen(!open)}
            className="text-3xl text-blue-700"
          >
            {open ? <IoMdClose /> : <IoMdMenu />}
          </button>
        </div>
      </div>

      {/* 📱 قائمة الموبايل */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white border-t border-gray-300 shadow-lg"
        >
          <div className="flex flex-col items-center py-4 space-y-3 font-semibold text-gray-700">
            <button onClick={() => handleNav("/")}>🏠 Home</button>
            <button onClick={() => handleNav("/vote")}>🗳️ Vote</button>
            <button onClick={() => handleNav("/results")}>📊 Results</button>
            <button onClick={() => handleNav("/profile")}>👤 Profile</button>
            <button
              onClick={() => handleNav("/login")}
              className="bg-blue-600 text-white px-6 py-2 rounded-2xl hover:bg-blue-700 transition shadow-md"
            >
              Logout
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
