"use client";
import { motion } from "motion/react";
import { FaUser, FaVoteYea } from "react-icons/fa";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Loader from "../loaderconponent/loader";

const Navbar = () => {
  const router = useRouter();
  const [Loading, setLoading] = useState(false);
  const handleLoginNavigation = () => {
    setLoading(true);
    setTimeout(() => {
      router.push("/login");
    }, 1200);
  };
  const handleSigupNavigation = () => {
    setLoading(true);
    setTimeout(() => {
      router.push("/signup");
    }, 1200);
  };
  const handleContactUsNavigation = () => {
    setLoading(true);
    setTimeout(() => {
      router.push("/AboutUs");
    }, 1200);
  };
  return (
    // == main div to the navbar start == //
    <motion.nav className="w-full fixed top-0 left-0 z-50 bg-white shadow-md">
      {Loading && <Loader />}
      {/* container div start */}
      <motion.div
        className="flex justify-between items-center 
                   h-[60px] sm:h-[70px] md:h-[80px] 
                   w-full px-4 sm:px-8 md:px-12 
                   border-b-[2px] border-black"
      >
        {/* === Logo === */}
        <div
     
        >
          <div
            className="flex justify-center items-center p-1 sm:p-2 font-mono 
                       border-blue-700 border-l-[2px] border-r-[2px] 
                       w-[80px] sm:w-[100px] md:w-[130px] rounded-3xl"
          >
            <FaVoteYea className="text-blue-700 text-[28px]" />
            <h1 className="font-extrabold text-[22px] text-blue-800 tracking-wide">
              Smart<span className="text-blue-500">Vote</span>
            </h1>
          </div>
        </div>

        {/* === Buttons + Icon === */}
        <motion.div
          className="flex gap-2 sm:gap-4 p-1 sm:p-2 border-[1px] rounded-full"
          initial={{ borderColor: "rgba(0,0,0,0)" }}
          whileHover={{
            borderColor: "rgba(0,0,0,1)",
            borderLeftWidth: ["2px"],
            borderRightWidth: ["2px"],
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Log In */}
          <motion.div
            className="flex justify-center items-center p-1 sm:p-2 font-mono 
                       border-[2px] w-[80px] sm:w-[100px] md:w-[120px] 
                       rounded-full text-[12px] sm:text-[14px] md:text-[16px]"
            initial={{
              borderColor: "rgb(0, 0,0)",
              scale: 1,
            }}
            whileHover={{
              borderColor: "rgb(9, 0, 180)",
              scale: 1.1,
            }}
            whileTap={{
              scale: 0.8,
            }}
            transition={{
              duration: 0.4,
            }}
          >
            <button onClick={handleLoginNavigation}>log in</button>
          </motion.div>

          {/* Sign Up */}

          <motion.div
            className="flex justify-center items-center p-1 sm:p-2 font-mono 
                       border-[2px] w-[80px] sm:w-[100px] md:w-[120px] 
                       rounded-full text-[12px] sm:text-[14px] md:text-[16px]"
            initial={{
              borderColor: "rgb(0, 0,0)",
              scale: 1,
            }}
            whileHover={{
              borderColor: "rgb(9, 0, 180)",
              scale: 1.1,
            }}
            whileTap={{
              scale: 0.8,
            }}
            transition={{
              duration: 0.4,
            }}
          >
            <button onClick={handleSigupNavigation}>Sign Up</button>
          </motion.div>

          {/* User Icon */}
          <motion.div
            className="flex justify-center items-center p-1 sm:p-2 font-mono 
                       border-[2px] w-[80px] sm:w-[100px] md:w-[120px] 
                       rounded-full text-[12px] sm:text-[14px] md:text-[16px]"
            initial={{
              borderColor: "rgb(0, 0,0)",
              scale: 1,
            }}
            whileHover={{
              borderColor: "rgb(9, 0, 180)",
              scale: 1.1,
            }}
            whileTap={{
              scale: 0.8,
            }}
            transition={{
              duration: 0.4,
            }}
          >
            <button onClick={handleContactUsNavigation}>About Us</button>
          </motion.div>
        </motion.div>
      </motion.div>
      {/* == main div to the navbar end == */}
    </motion.nav>
  );
};

export default Navbar;
