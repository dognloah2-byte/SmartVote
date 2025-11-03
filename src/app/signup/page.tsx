"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Loader from "../loaderconponent/loader";

const EVotingSignup = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // 🔵 الانتقال إلى صفحة تسجيل الدخول بعد التسجيل
  const handleUserdashboardNavigation = () => {
    setLoading(true);
    setTimeout(() => {
      router.push("/login");
    }, 1200);
  };

  // 🟢 دالة تنفيذ التسجيل
  const handleSignup = () => {
    // 🔸 قراءة كل القيم من الحقول
    const firstName = (
      document.querySelector('input[name="Frist Name"]') as HTMLInputElement
    )?.value;
    const lastName = (
      document.querySelector('input[name="LastName"]') as HTMLInputElement
    )?.value;
    const email = (
      document.querySelector('input[name="email"]') as HTMLInputElement
    )?.value;
    const phone = (
      document.querySelector('input[name="tel"]') as HTMLInputElement
    )?.value;
    const gender = (
      document.querySelector('select[name="gender"]') as HTMLSelectElement
    )?.value;
    const birthDate = (
      document.querySelector('input[name="date"]') as HTMLInputElement
    )?.value;
    const question = (
      document.querySelector(
        'input[name="Security Question"]'
      ) as HTMLInputElement
    )?.value;
    const answer = (
      document.querySelector(
        'input[name="Security Answer"]'
      ) as HTMLInputElement
    )?.value;
    const nationalID = (
      document.querySelector(
        'input[name="National ID / Voter ID"]'
      ) as HTMLInputElement
    )?.value;
    const file = (
      document.querySelector('input[type="file"]') as HTMLInputElement
    )?.value;

    // ✅ التأكد أن جميع الحقول مطلوبة
    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !gender ||
      !birthDate ||
      !question ||
      !answer ||
      !nationalID
    ) {
      alert("⚠️ يرجى ملء جميع الحقول قبل المتابعة");
      return;
    }

    // 🟩 Ahmed Hassan:
    // هذه البيانات مؤقتة محلياً. لاحقاً سيتم إرسالها إلى قاعدة البيانات والبلوكجين.
    const storedUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const newUser = {
      id: Date.now(),
      name: `${firstName} ${lastName}`,
      email,
      phone,
      gender,
      birthDate,
      question,
      answer,
      nationalID,
      file,
      verified: false,
    };
    storedUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(storedUsers));

    // حفظ الاسم والإيميل مؤقتاً للصفحة التالية
    localStorage.setItem("username", `${firstName} ${lastName}`);
    localStorage.setItem("email", email);
    localStorage.setItem("fromSignup", "true");

    handleUserdashboardNavigation();
  };

  return (
    <div className="bg-gradient-to-b from-[#ffffff] via-[#7db1ee] to-[#005485] w-full h-screen flex justify-center items-center">
      {loading && <Loader />}
      <div className="grid grid-cols-1 md:grid-cols-2 bg-white w-[90%] max-w-[1200px] sm:w-[80%] md:w-[60%] h-[60vh] min-h-[600px] mx-auto rounded-2xl md:rounded-[10px_0px_250px_0px]">
        {/* == left :form start == */}
        <div className="p-8 flex flex-col justify-center ">
          <form className="flex flex-col justify-center gap-4 w-full max-w-[600px] mx-auto">
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div>
                  <input
                    type="text"
                    name="Frist Name"
                    placeholder="Frist Name"
                    required
                    className="w-full p-3 border-[1.5px] rounded-2xl shadow-md"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="LastName"
                    placeholder="Last Name"
                    required
                    className="w-full p-3 border-[1.5px] rounded-2xl shadow-md"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <input
                    type="date"
                    name="date"
                    placeholder="date"
                    required
                    className="w-full p-3 border-[1.5px] rounded-2xl shadow-md my-2"
                  />
                </div>
                <select
                  name="gender"
                  required
                  className="w-full p-3 border-[1.5px] rounded-2xl shadow-md my-2"
                >
                  <option>Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="w-full p-3 border-[1.5px] rounded-2xl shadow-md my-2"
              />
              <input
                type="number"
                name="tel"
                placeholder="Phone Number"
                required
                className="w-full p-3 border-[1.5px] rounded-2xl shadow-md my-2"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  name="Security Question"
                  placeholder="Security Question"
                  required
                  className="w-full p-3 border-[1.5px] rounded-2xl shadow-md my-2"
                />
                <input
                  type="text"
                  name="Security Answer"
                  placeholder="Security Answer"
                  required
                  className="w-full p-3 border-[1.5px] rounded-2xl shadow-md my-2"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  name="National ID / Voter ID"
                  placeholder="National ID / Voter ID"
                  required
                  className="w-full p-3 border-[1.5px] rounded-2xl shadow-md my-2"
                />
                <input
                  type="file"
                  required
                  className="w-full p-3 border-[1.5px] rounded-2xl shadow-md my-2"
                />
              </div>

              <input
                type="button"
                value="Sign Up"
                onClick={handleSignup}
                className="w-full p-3 border-[1.5px] rounded-2xl bg-blue-300 text-black shadow-md my-2 cursor-pointer"
              />
            </div>
          </form>
        </div>

        <div className="bg-gradient-to-b from-blue-300 via-blue-400 to-[#fffefe] flex flex-col justify-center items-center text-white font-bold p-8 rounded-2xl md:rounded-[10px_0px_250px_0px]">
          <h1 className="text-3xl font-bold mb-4">
            Submit for <span className="text-black">E</span>-Voting
          </h1>
          <p className="text-lg font-semibold mb-2">Don’t Waste Your Voice</p>
          <p className="text-lg font-semibold mb-6">Make History</p>
          <div className="border-b-[2px] border-black w-[100%] max-w-[260px]"></div>
        </div>
      </div>
    </div>
  );
};

export default EVotingSignup;
