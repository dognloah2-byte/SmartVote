"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../navbar";
import InstructionsModal from "./InstructionsModal";

type Candidate = {
  id: number;
  name: string;
  party: string;
  governorate: string;
  number: string;
};

export default function UserDashboard() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [timer, setTimer] = useState(0);
  const [timeLeft, setTimeLeft] = useState("");
  const [Instruction, setInstruction] = useState(false);

  const [candidates, setCandidates] = useState<Candidate[]>([]);

  const [formData, setFormData] = useState({
    governorate: "",
    candidate: "",
    party: "",
    order: "",
    id: "",
    file: "",
    confirmed: false,
  });

  const [showConfirmVote, setShowConfirmVote] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const signupUser = localStorage.getItem("username");
      const signupEmail = localStorage.getItem("email");

      if (signupUser) setUsername(signupUser);
      else {
        const storedUser = localStorage.getItem("randomUsername");
        if (storedUser) setUsername(storedUser);
      }

      if (signupEmail) setEmail(signupEmail);

      const fromSignup = localStorage.getItem("fromSignup");
      const hasChanged = localStorage.getItem("passwordChanged");

      if (fromSignup) {
        setShowPasswordModal(true);
        localStorage.removeItem("fromSignup");
      } else if (!hasChanged) {
        setShowPasswordModal(true);
      }

      const electionTimer = localStorage.getItem("electionTimer");
      if (electionTimer) {
        setTimer(Number(electionTimer));
      } else {
        setTimer(3600);
      }

      const storedCandidates = localStorage.getItem("candidates");
      if (storedCandidates) {
        setCandidates(JSON.parse(storedCandidates));
      }
    }, 0);

    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === "candidates") {
        const updated = event.newValue ? JSON.parse(event.newValue) : [];
        setCandidates(updated);

        setFormData((prev) => ({
          ...prev,
          candidate: "",
          party: "",
          governorate: "",
          order: "",
        }));
      }

      if (event.key === "electionTimer") {
        const t = event.newValue ? Number(event.newValue) : 0;
        setTimer(t);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }

        const h = Math.floor(prev / 3600)
          .toString()
          .padStart(2, "0");
        const m = Math.floor((prev % 3600) / 60)
          .toString()
          .padStart(2, "0");
        const s = Math.floor(prev % 60)
          .toString()
          .padStart(2, "0");
        setTimeLeft(`${h}:${m}:${s}`);

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const allFilled =
    formData.governorate &&
    formData.candidate &&
    formData.party &&
    formData.order &&
    formData.id &&
    formData.confirmed;

  const handleClick = () => {
    if (!allFilled) {
      alert("⚠️ يجب تعبئة جميع الحقول وتأكيد المعلومات قبل التصويت.");
      return;
    }
    setShowConfirmVote(true);
  };

  const confirmVote = () => {
    setShowConfirmVote(false);
    alert("✅ تم تسجيل تصويتك بنجاح!");
    router.push("/protected/usercomponent");
  };

  const dynamicGovernorates = Array.from(
    new Set(candidates.map((c) => c.governorate).filter(Boolean))
  );

  const filteredCandidates =
    formData.governorate && candidates.length > 0
      ? candidates.filter((c) => c.governorate === formData.governorate)
      : candidates;

  return (
    <div>
      <Navbar />

      {Instruction && (
        <InstructionsModal
          onClose={() => {
            setInstruction(false);
          }}
        />
      )}

      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <div className="bg-white w-[90%] max-w-[400px] p-6 rounded-2xl shadow-lg text-center border border-blue-500">
            <h2 className="text-lg font-bold mb-4 text-blue-700">
              🔒 تغيير كلمة المرور الإلزامي
            </h2>
            <input
              type="password"
              placeholder="كلمة المرور الجديدة"
              className="border rounded-lg p-2 w-full mb-2 focus:outline-blue-400"
              id="pass1"
            />
            <input
              type="password"
              placeholder="تأكيد كلمة المرور"
              className="border rounded-lg p-2 w-full mb-4 focus:outline-blue-400"
              id="pass2"
            />
            <button
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition w-full"
              onClick={() => {
                const p1 = (
                  document.getElementById("pass1") as HTMLInputElement
                ).value;
                const p2 = (
                  document.getElementById("pass2") as HTMLInputElement
                ).value;

                if (!p1 || !p2)
                  return alert("⚠️ الرجاء إدخال كلمتي المرور أولاً.");
                if (p1 !== p2)
                  return alert("❌ كلمتا المرور غير متطابقتين، حاول مجددًا.");

                // 🟩 Ahmed Hassan:
                // هنا يتم تخزين كلمة المرور الجديدة فعلياً
                // وإزالة كلمة المرور المؤقتة نهائياً
                // لاحقاً سيتم إرسال هذه التغييرات إلى قاعدة البيانات
                localStorage.setItem(`userPassword_${email}`, p1);
                localStorage.removeItem(`password_${email}`);
                localStorage.setItem("passwordChanged", "true");

                setShowPasswordModal(false);
                alert("✅ تم حفظ كلمة المرور الجديدة بنجاح!");
              }}
            >
              حفظ كلمة المرور
            </button>
          </div>
        </div>
      )}

      {showConfirmVote && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white w-[90%] max-w-[400px] p-6 rounded-2xl shadow-lg text-center">
            <h2 className="text-lg font-bold mb-4 text-blue-700">
              هل أنت متأكد من التصويت؟ 🗳️
            </h2>
            <div className="flex justify-around mt-4">
              <button
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                onClick={confirmVote}
              >
                Yes
              </button>
              <button
                className="bg-gray-400 text-white px-5 py-2 rounded-lg hover:bg-gray-500"
                onClick={() => setShowConfirmVote(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-center items-center w-full h-screen bg-gradient-to-b from-[#b1bbee] to-[#ffffff] max-w-[1800px] mt-[65px] ">
        {}
        <Navbar />
        <div className="grid grid-cols-1 md:grid-cols-2 w-[90%] md:w-[80%] lg:w-[85%] h-[50vh] min-h-[600px] bg-[#f3f3f7] rounded-3xl p-8 shadow-2xl mb-[65px]">
          <div className="w-full h-auto flex flex-col justify-center mx-auto space-y-12 ">
            <div className="bg-white w-full max-w-[400px] min-h-[100px] mx-auto rounded-2xl shadow-md border border-gray-200 flex flex-col p-5">
              <div className="flex justify-start items-center p-2">
                <div className="w-[70px] h-[70px] rounded-full border-[2px] border-blue-600 flex justify-center items-center text-3xl">
                  🧑‍💼
                </div>
                <div className="text-black p-3">
                  <h1 className="font-semibold">{username || "Mr. Voter"}</h1>
                  <p className="text-gray-500">{email || "fake@gmail.com"}</p>
                </div>
              </div>
              <div className="border-b border-gray-200 w-full my-4" />
              <div className="flex justify-center items-center font-mono text-[18px] text-blue-700">
                Glad you are here 👋
              </div>
            </div>

            <div
              className="bg-white w-full max-w-[400px] min-h-[100px] mx-auto rounded-2xl shadow-md border border-gray-200 flex justify-center items-center font-mono text-lg text-blue-600 cursor-pointer hover:bg-blue-50 transition"
              onClick={() => setInstruction(true)}
            >
              <button>📜 Read Instructions</button>
            </div>

            <div className="bg-white w-full max-w-[400px] min-h-[100px] mx-auto rounded-2xl shadow-md border border-gray-200 flex justify-center items-center font-mono text-3xl text-blue-700 gap-3">
              🕒 {timeLeft || "00:00:00"}
            </div>
          </div>

          <div className="w-full h-auto flex flex-col justify-center mx-auto">
            <div className="bg-white w-full max-w-[600px] min-h-[300px] mx-auto rounded-2xl shadow-md border border-gray-200 p-8">
              <form className="flex flex-col gap-4 w-full max-w-[550px] mx-auto">
                <div className="grid grid-cols-1 gap-3">
                  <select
                    className="p-3 border rounded-2xl shadow-sm"
                    value={formData.governorate}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        governorate: e.target.value,

                        candidate: "",
                        party: "",
                        order: "",
                      })
                    }
                  >
                    <option value="">اختر محافظتك</option>

                    {dynamicGovernorates.length > 0
                      ? dynamicGovernorates.map((gov) => (
                          <option key={gov} value={gov}>
                            {gov}
                          </option>
                        ))
                      : [
                          "بغداد",
                          "البصرة",
                          "نينوى",
                          "النجف",
                          "كربلاء",
                          "دهوك",
                          "أربيل",
                          "السليمانية",
                          "الأنبار",
                          "ذي قار",
                          "واسط",
                          "صلاح الدين",
                          "المثنى",
                          "ميسان",
                          "ديالى",
                        ].map((gov) => (
                          <option key={gov} value={gov}>
                            {gov}
                          </option>
                        ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <select
                    className="p-3 border rounded-2xl shadow-sm"
                    value={formData.candidate}
                    onChange={(e) => {
                      const selectedName = e.target.value;
                      if (!selectedName) {
                        setFormData({
                          ...formData,
                          candidate: "",
                          party: "",
                          order: "",
                        });
                        return;
                      }

                      if (candidates.length > 0) {
                        const found = candidates.find(
                          (c) => c.name === selectedName
                        );
                        if (found) {
                          setFormData({
                            ...formData,
                            candidate: found.name,
                            party: found.party,
                            governorate:
                              found.governorate || formData.governorate,
                            order: found.number,
                          });
                          return;
                        }
                      }

                      setFormData({
                        ...formData,
                        candidate: selectedName,
                      });
                    }}
                  >
                    <option value="">اختر المرشح</option>

                    {candidates.length > 0
                      ? (filteredCandidates.length > 0
                          ? filteredCandidates
                          : candidates
                        ).map((cand) => (
                          <option key={cand.id} value={cand.name}>
                            {cand.name}
                          </option>
                        ))
                      : Array.from({ length: 20 }).map((_, i) => (
                          <option key={i} value={`مرشح رقم ${i + 1}`}>
                            مرشح رقم {i + 1}
                          </option>
                        ))}
                  </select>

                  <select
                    className="p-3 border rounded-2xl shadow-sm"
                    value={formData.party}
                    onChange={(e) =>
                      setFormData({ ...formData, party: e.target.value })
                    }
                  >
                    <option value="">اختر الانتماء السياسي</option>

                    {candidates.length > 0
                      ? Array.from(new Set(candidates.map((c) => c.party))).map(
                          (party) => (
                            <option key={party} value={party}>
                              {party}
                            </option>
                          )
                        )
                      : null}
                  </select>

                  <select
                    className="p-3 border rounded-2xl shadow-sm"
                    value={formData.order}
                    onChange={(e) =>
                      setFormData({ ...formData, order: e.target.value })
                    }
                  >
                    <option value="">اختر ترتيب التصويت</option>

                    {candidates.length > 0
                      ? Array.from(
                          new Set(candidates.map((c) => c.number))
                        ).map((num) => (
                          <option key={num} value={num}>
                            {num}
                          </option>
                        ))
                      : null}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="National ID / Voter ID"
                    className="p-3 border rounded-2xl shadow-sm"
                    onChange={(e) =>
                      setFormData({ ...formData, id: e.target.value })
                    }
                  />
                  <input
                    type="file"
                    className="p-3 border rounded-2xl shadow-sm cursor-pointer"
                    onChange={(e) =>
                      setFormData({ ...formData, file: e.target.value })
                    }
                  />
                </div>

                {/* تأكيد */}
                <div className="flex items-center gap-3 mt-2">
                  <input
                    type="checkbox"
                    id="confirm"
                    className="w-4 h-4 accent-blue-600 cursor-pointer"
                    onChange={(e) =>
                      setFormData({ ...formData, confirmed: e.target.checked })
                    }
                  />
                  <label
                    htmlFor="confirm"
                    className="text-gray-700 text-sm font-medium select-none cursor-pointer"
                  >
                    هل أنت متأكد من جميع معلوماتك ؟
                  </label>
                </div>

                <input
                  type="button"
                  value="Vote 🗳️"
                  onClick={handleClick}
                  className="w-full p-3 mt-3 rounded-2xl bg-[#1f66ff] text-white font-semibold shadow-md cursor-pointer hover:bg-[#1550cc] transition"
                />
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
