import { motion } from "motion/react";
import { FaStar } from "react-icons/fa";
import { IoCheckmarkCircle, IoSparklesSharp } from "react-icons/io5";
import { MdHowToVote, MdPeople, MdSecurity } from "react-icons/md";
import { PiHandWavingBold } from "react-icons/pi";
const Loader = () => {
  return (
    <motion.div
      className="fixed inset-0 flex flex-col justify-center items-center bg-white/90 backdrop-blur-sm z-[999]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
             {/* 🌟 نجم متلألئ */}
              <motion.div
                className="absolute text-yellow-400 text-2xl top-[30%] right-[18%] opacity-80"
                animate={{ y: [0, -25, 0], rotate: [0, 15, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <FaStar />
              </motion.div>
      
              {/* 🔒 رمز الأمان */}
              <motion.div
                className="absolute text-blue-700 text-4xl top-[25%] right-[46%] opacity-90"
                animate={{ y: [0, -20, 0], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <MdSecurity />
              </motion.div>
      
              {/* ✨ بريق الابتكار */}
              <motion.div
                className="absolute text-purple-500 text-3xl top-[35%] right-[20%] opacity-70"
                animate={{ rotate: [0, 15, -15, 0], y: [0, 10, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <IoSparklesSharp />
              </motion.div>
      
              {/* 🗳️ أيقونة تصويت */}
              <motion.div
                className="absolute text-blue-600 text-5xl top-[48%] right-[30%] opacity-95"
                animate={{ y: [0, 25, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              >
                <MdHowToVote />
              </motion.div>
      
              {/* 👋 يد تصوّت */}
              <motion.div
                className="absolute text-green-500 text-3xl top-[45%] right-[90%] opacity-85"
                animate={{ rotate: [0, 20, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <PiHandWavingBold />
              </motion.div>
      
              {/* ✅ رمز الثقة */}
              <motion.div
                className="absolute text-green-600 text-4xl top-[70%] right-[45%] opacity-90"
                animate={{ scale: [1, 1.1, 1], y: [0, -15, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <IoCheckmarkCircle />
              </motion.div>
      
              {/* 🧑‍🤝‍🧑 المشاركة */}
              <motion.div
                className="absolute text-pink-500 text-3xl top-[80%] right-[70%] opacity-75"
                animate={{ y: [0, 15, 0], scale: [1, 1.05, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <MdPeople />
              </motion.div>
      
              {/* 💬 العبارات العائمة */}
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
      <motion.div
        className="w-20 h-20 border-[6px] border-t-transparent border-blue-700  rounded-full shadow-[0_0_25px_rgba(30,144,255,0.4)]"
        animate={{ rotate: 360 }}
        transition={{
          duration: 1.4,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      <motion.h1
        className="text-3xl sm:text-4xl font-extrabold text-blue-800 tracking-wide"
       
        animate={{ opacity: [0, 1, 0.8, 1], y: [10, 0, 5, 0] }}
        transition={{ duration: 2, repeat: Infinity,repeatType:"reverse", ease: "easeInOut" }}
      >
        Smart<span className="text-blue-400">Vote</span>
      </motion.h1>
      <motion.p
        className="mt-4 text-sm sm:text-base font-mono text-gray-600"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
      
        Please wait... Loading data ⏳
      </motion.p>
    </motion.div>
  );
};

export default Loader;
