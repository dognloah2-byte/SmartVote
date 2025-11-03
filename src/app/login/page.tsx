"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaFacebook, FaInstagramSquare } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import Loader from "../loaderconponent/loader";

// 🟩 Ahmed Hassan:
// هذا النوع يوضح شكل بيانات المستخدم المخزنة محلياً
type StoredUser = {
  id: number;
  name: string;
  email: string;
  verified: boolean;
};

export default function HandleLogin() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // 🔵 الانتقال إلى صفحة التسجيل
  const handlsignupNavigation = () => {
    setLoading(true);
    setTimeout(() => {
      router.push("/signup");
    }, 1200);
  };

  // 🟢 التحقق من البريد وكلمة المرور (المؤقتة أو الدائمة)
  const handlloginNavigation = () => {
    const email = (document.querySelector('input[type="email"]') as HTMLInputElement)?.value;
    const password = (document.querySelector('input[type="password"]') as HTMLInputElement)?.value;

    if (!email || !password) {
      alert("⚠️ يرجى إدخال البريد وكلمة المرور");
      return;
    }

    setLoading(true);

    // 🟣 بيانات الأدمن الثابتة
    const adminEmail = "admin@evote.com";
    const adminPassword = "admin123";

    if (email === adminEmail && password === adminPassword) {
      setTimeout(() => router.push("/protected/aadminconponent"), 1200);
      return;
    }

    // 🟩 Ahmed Hassan:
    // لاحقاً هذا الجزء يستبدل باستعلام من قاعدة البيانات للتحقق من المستخدمين المسجلين.
    const storedUsers = JSON.parse(localStorage.getItem("users") || "[]") as StoredUser[];
    const user = storedUsers.find((u) => u.email === email);

    if (!user) {
      alert("❌ هذا البريد غير مسجل");
      setLoading(false);
      return;
    }

    if (!user.verified) {
      alert("⏳ حسابك لم يتم تفعيله بعد من قبل الأدمن");
      setLoading(false);
      return;
    }

    // 🔒 جلب كلمات المرور المؤقتة والدائمة
    const newPass = localStorage.getItem(`userPassword_${email}`);
    const tempPass = localStorage.getItem(`password_${email}`);

    // ✅ إذا عنده باسورد دائم (يعني غيّرها سابقاً)
    if (newPass && password === newPass) {
      setTimeout(() => router.push("/protected/usercomponent"), 1200);
      return;
    }

    // ✅ إذا داخل لأول مرة بالباسورد المؤقت
    if (tempPass && password === tempPass) {
      // نحفظ حالة إنه أول دخول حتى تظهر نافذة تغيير الباسورد داخل الـDashboard
      localStorage.setItem("fromSignup", "true");
      setTimeout(() => router.push("/protected/usercomponent"), 1200);
      return;
    }

    // ❌ في حال إدخال كلمة غير صحيحة
    alert("❌ كلمة المرور غير صحيحة");
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-b from-[#ffffff] via-[#7db1ee] to-[#005485] w-full h-screen flex justify-center items-center">
      {loading && <Loader />}

      <div className="grid grid-cols-1 md:grid-cols-2 bg-white w-[90%] max-w-[1200px] sm:w-[80%] md:w-[60%] h-[60vh] min-h-[600px] mx-auto rounded-2xl md:rounded-[10px_0px_250px_0px]">
        {/* 🧾 الجهة اليسرى: فورم تسجيل الدخول */}
        <div className="p-8 flex flex-col justify-center">
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4 w-full max-w-[600px] mx-auto">
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border rounded-2xl shadow-md my-2"
              required
            />
            <input
              type="password"
              placeholder="Your Password"
              className="w-full p-3 border rounded-2xl shadow-md my-2"
              required
            />
            <input
              type="submit"
              value="Log In"
              onClick={handlloginNavigation}
              className="w-full p-3 bg-blue-300 text-black rounded-2xl shadow-md my-2 cursor-pointer"
            />
            <input
              type="button"
              value="Sign Up"
              onClick={handlsignupNavigation}
              className="w-full p-3 bg-blue-300 text-black rounded-2xl shadow-md my-2 cursor-pointer"
            />
          </form>

          {/* 🌐 روابط التواصل */}
          <div className="flex flex-col gap-2 justify-center items-center my-3">
            <div className="border-b-[2px] border-black w-[100%] max-w-[260px]"></div>
            <div className="grid grid-cols-3 gap-7 text-[20px] sm:text-[30px] md:text-[50px]">
              <FaFacebook />
              <FaSquareXTwitter />
              <FaInstagramSquare />
            </div>
          </div>
        </div>

        {/* 🟣 الجهة اليمنى: الترحيب بالمستخدم */}
        <div className="bg-gradient-to-b from-blue-300 via-blue-400 to-[#fffefe] flex flex-col justify-center items-center text-white font-bold p-8 rounded-2xl md:rounded-[10px_0px_250px_0px]">
          <h1 className="text-3xl font-bold mb-4">
            <span className="text-black">W</span>elcome back{" "}
            <span className="text-black">Mr</span>.Voter
          </h1>
          <p className="text-lg font-semibold mb-2">Get Into your choice</p>
          <p className="text-lg font-semibold mb-6">Make History</p>
          <div className="border-b-[2px] border-black w-[100%] max-w-[260px]"></div>
        </div>
      </div>
    </div>
  );
}
