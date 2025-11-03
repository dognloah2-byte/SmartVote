"use client";
import { useEffect, useState } from "react";
import Navbar from "../navbar";
import { motion } from "framer-motion";
import {
  FaUserShield,
  FaCheckCircle,
  FaTimesCircle,
  FaUserPlus,
  FaClock,
  FaUserTie,
  FaEdit,
  FaSave,
  FaTrash,
} from "react-icons/fa";

// 🟩 تعريف الأنواع
type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  gender: string;
  birthDate: string;
  question: string;
  answer: string;
  nationalID: string;
  file: string;
  verified: boolean;
};

type Candidate = {
  id: number;
  name: string;
  party: string;
  governorate: string;
  number: string;
  status?: string;
};

type SentCreds = {
  email: string;
  password: string;
};

export default function AdminDashboard() {
  // 🟢 الحالات الأساسية
  const [users, setUsers] = useState<User[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [candidateForm, setCandidateForm] = useState({
    name: "",
    party: "",
    governorate: "",
    number: "",
  });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [timerInput, setTimerInput] = useState("");
  const [message, setMessage] = useState("");
  const [sentCreds, setSentCreds] = useState<SentCreds | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // 🧾 تحميل المستخدمين
  useEffect(() => {
    // تحميل المستخدمين بشكل غير متزامن لتجنب التحذير
    const timeout = setTimeout(() => {
      try {
        const storedUsers = localStorage.getItem("users");
        if (storedUsers) setUsers(JSON.parse(storedUsers));
      } catch {
        console.error("❌ خطأ أثناء قراءة بيانات المستخدمين");
      }
    }, 0);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    // تحميل المرشحين بشكل غير متزامن لتجنب التحذير
    const timeout = setTimeout(() => {
      try {
        const stored = localStorage.getItem("candidates");
        if (stored) setCandidates(JSON.parse(stored));
      } catch {
        console.error("❌ خطأ أثناء قراءة بيانات المرشحين");
      }
    }, 0);
    return () => clearTimeout(timeout);
  }, []);

  // ✅ تفعيل المستخدم
  const verifyUser = (id: number) => {
    const user = users.find((u) => u.id === id);
    if (!user) return;

    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    const tempPassword = array[0].toString(36).slice(-8);

    localStorage.setItem(`password_${user.email}`, tempPassword);

    const updated = users.map((u) =>
      u.id === id ? { ...u, verified: true } : u
    );
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));

    setSentCreds({ email: user.email, password: tempPassword });
    setMessage("✅ تم تفعيل الحساب وإنشاء كلمة مرور مؤقتة بنجاح");
    setTimeout(() => setMessage(""), 2500);
  };

  // ❌ حذف المستخدم
  const deleteUser = (id: number) => {
    const updated = users.filter((u) => u.id !== id);
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
    setMessage("❌ تم حذف المستخدم!");
    setTimeout(() => setMessage(""), 2500);
  };

  // 🧑‍💼 إضافة مرشح
  const addCandidate = () => {
    const { name, party, governorate, number } = candidateForm;
    if (!name || !party || !governorate || !number)
      return alert("⚠️ يرجى ملء جميع الحقول قبل الإضافة");

    const newCandidate: Candidate = {
      id: Date.now(),
      name,
      party,
      governorate,
      number,
      status: "تمت الإضافة ✅",
    };

    setCandidates([...candidates, newCandidate]);
    setCandidateForm({ name: "", party: "", governorate: "", number: "" });
    setMessage("✅ تم إضافة المرشح بنجاح!");
    setTimeout(() => setMessage(""), 2500);
  };

  // ✏️ تعديل مرشح
  const handleEditCandidate = (id: number) => {
    setEditingId(id);
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "قيد التعديل ✏️" } : c))
    );
  };

  // 💾 حفظ التعديل
  const handleSaveCandidate = (id: number) => {
    setEditingId(null);
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "تم الحفظ ✅" } : c))
    );
    setMessage("✅ تم حفظ التعديلات بنجاح");
    setTimeout(() => setMessage(""), 2500);
  };

  // ❌ حذف مرشح
  const handleDeleteCandidate = (id: number) => {
    if (!confirm("هل تريد حذف هذا المرشح؟")) return;
    setCandidates(candidates.filter((c) => c.id !== id));
    setMessage("❌ تم حذف المرشح بنجاح!");
    setTimeout(() => setMessage(""), 2500);
  };

  // ⏰ حفظ وقت الانتخابات
  const saveTimer = () => {
    if (!timerInput || Number(timerInput) <= 0)
      return alert("⚠️ أدخل وقتاً صالحاً (بالثواني)");
    localStorage.setItem("electionTimer", timerInput);
    setMessage(`✅ تم تحديد مدة الانتخابات: ${timerInput} ثانية`);
    setTimeout(() => setMessage(""), 2500);
  };

  // 🟢 واجهة لوحة التحكم
  return (
    <div className="bg-gradient-to-b from-[#b1bbee] to-[#ffffff] min-h-screen flex flex-col items-center">
      <Navbar />

      {/* 🔵 الرسائل */}
      {message && (
        <motion.div
          className="fixed top-[90px] z-50 bg-blue-600 text-white px-6 py-2 rounded-full shadow-lg"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {message}
        </motion.div>
      )}

      {/* 🧩 نافذة معلومات المستخدم */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-2xl w-[90%] max-w-[500px] text-center shadow-lg">
            <h2 className="text-xl font-bold text-blue-700 mb-3">
              📋 معلومات المستخدم
            </h2>
            <p>
              <b>Name:</b> {selectedUser.name}
            </p>
            <p>
              <b>Email:</b> {selectedUser.email}
            </p>
            <p>
              <b>Gender:</b> {selectedUser.gender || "غير محدد"}
            </p>
            <p>
              <b>Date of birth:</b> {selectedUser.birthDate || "غير محدد"}
            </p>
            <p>
              <b>phone :</b> {selectedUser.phone || "غير متوفر"}
            </p>
            <p>
              <b>Natural ID:</b> {selectedUser.nationalID || "غير موجود"}
            </p>
            <p>
              <b>Security question:</b> {selectedUser.question || "غير متوفر"}
            </p>
            <p>
              <b>Security answer:</b> {selectedUser.answer || "غير متوفرة"}
            </p>
            <p>
              <b>image of natural ID Or Voter ID : </b>
              {selectedUser.file ? (
                <a
                  href={selectedUser.file}
                  target="_blank"
                  className="text-blue-600 underline"
                >
                  عرض المرفق
                </a>
              ) : (
                "غير مرفق"
              )}
            </p>
            <button
              onClick={() => setSelectedUser(null)}
              className="mt-4 bg-gray-400 text-white px-5 py-2 rounded-lg hover:bg-gray-500"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}

      {/* 🧾 المحتوى */}
      <div className="w-[95%] max-w-[1300px] bg-white mt-[100px] mb-10 rounded-3xl shadow-2xl border border-gray-300 p-8 space-y-10">
        {/* 🧍 إدارة المستخدمين */}
        <section>
          <h1 className="text-2xl font-bold text-blue-700 mb-4 flex items-center gap-2">
            <FaUserShield /> إدارة المستخدمين
          </h1>
          {users.length === 0 ? (
            <p className="text-center text-gray-500 py-4">
              ⚠️ لا يوجد مستخدمون حالياً
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-200 text-center">
                <thead className="bg-blue-100 text-blue-900">
                  <tr>
                    <th className="p-3 border">#</th>
                    <th className="p-3 border">الاسم</th>
                    <th className="p-3 border">البريد</th>
                    <th className="p-3 border">الحالة</th>
                    <th className="p-3 border">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u, i) => (
                    <motion.tr
                      key={u.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="hover:bg-blue-50"
                    >
                      <td className="p-3 border">{i + 1}</td>
                      <td className="p-3 border">{u.name}</td>
                      <td className="p-3 border">{u.email}</td>
                      <td
                        className={`p-3 border ${
                          u.verified ? "text-green-600" : "text-red-500"
                        }`}
                      >
                        {u.verified ? "موثّق ✅" : "قيد الانتظار ⏳"}
                      </td>
                      <td className="p-3 border flex justify-center gap-2">
                        {!u.verified && (
                          <button
                            onClick={() => verifyUser(u.id)}
                            className="flex items-center gap-1 px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                          >
                            <FaCheckCircle /> تفعيل
                          </button>
                        )}
                        <button
                          onClick={() => setSelectedUser(u)}
                          className="flex items-center gap-1 px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                        >
                          ℹ️ معلومات
                        </button>
                        <button
                          onClick={() => deleteUser(u.id)}
                          className="flex items-center gap-1 px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                        >
                          <FaTimesCircle /> حذف
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* 🧑‍💼 إدارة المرشحين */}
        <section>
          <h1 className="text-2xl font-bold text-blue-700 mb-4 flex items-center gap-2">
            <FaUserTie /> إدارة المرشحين
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
            <input
              type="text"
              placeholder="اسم المرشح"
              value={candidateForm.name}
              onChange={(e) =>
                setCandidateForm({ ...candidateForm, name: e.target.value })
              }
              className="border p-2 rounded-xl"
            />
            <input
              type="text"
              placeholder="الحزب"
              value={candidateForm.party}
              onChange={(e) =>
                setCandidateForm({ ...candidateForm, party: e.target.value })
              }
              className="border p-2 rounded-xl"
            />
            <input
              type="text"
              placeholder="المحافظة"
              value={candidateForm.governorate}
              onChange={(e) =>
                setCandidateForm({
                  ...candidateForm,
                  governorate: e.target.value,
                })
              }
              className="border p-2 rounded-xl"
            />
            <input
              type="text"
              placeholder="رقم الترشيح"
              value={candidateForm.number}
              onChange={(e) =>
                setCandidateForm({ ...candidateForm, number: e.target.value })
              }
              className="border p-2 rounded-xl"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={addCandidate}
              className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
            >
              <FaUserPlus /> إضافة مرشح
            </button>
            <button
              onClick={() =>
                setCandidateForm({
                  name: "",
                  party: "",
                  governorate: "",
                  number: "",
                })
              }
              className="px-4 py-2 bg-gray-300 text-black rounded-xl hover:bg-gray-400 transition"
            >
              مسح الحقول
            </button>
          </div>

          {/* جدول المرشحين */}
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full border border-gray-200 text-center">
              <thead className="bg-blue-100 text-blue-900">
                <tr>
                  <th className="p-3 border">#</th>
                  <th className="p-3 border">الاسم</th>
                  <th className="p-3 border">الحزب</th>
                  <th className="p-3 border">المحافظة</th>
                  <th className="p-3 border">الرقم</th>
                  <th className="p-3 border">الحالة</th>
                  <th className="p-3 border">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {candidates.map((c, i) => (
                  <motion.tr
                    key={c.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="hover:bg-blue-50"
                  >
                    <td className="p-3 border">{i + 1}</td>
                    <td className="p-3 border">
                      {editingId === c.id ? (
                        <input
                          value={c.name}
                          onChange={(e) =>
                            setCandidates((prev) =>
                              prev.map((cand) =>
                                cand.id === c.id
                                  ? { ...cand, name: e.target.value }
                                  : cand
                              )
                            )
                          }
                          className="border p-1 rounded w-full"
                        />
                      ) : (
                        c.name
                      )}
                    </td>

                    <td className="p-3 border">
                      {editingId === c.id ? (
                        <input
                          value={c.party}
                          onChange={(e) =>
                            setCandidates((prev) =>
                              prev.map((cand) =>
                                cand.id === c.id
                                  ? { ...cand, party: e.target.value }
                                  : cand
                              )
                            )
                          }
                          className="border p-1 rounded w-full"
                        />
                      ) : (
                        c.party
                      )}
                    </td>

                    <td className="p-3 border">
                      {editingId === c.id ? (
                        <input
                          value={c.governorate}
                          onChange={(e) =>
                            setCandidates((prev) =>
                              prev.map((cand) =>
                                cand.id === c.id
                                  ? { ...cand, governorate: e.target.value }
                                  : cand
                              )
                            )
                          }
                          className="border p-1 rounded w-full"
                        />
                      ) : (
                        c.governorate
                      )}
                    </td>

                    <td className="p-3 border">
                      {editingId === c.id ? (
                        <input
                          value={c.number}
                          onChange={(e) =>
                            setCandidates((prev) =>
                              prev.map((cand) =>
                                cand.id === c.id
                                  ? { ...cand, number: e.target.value }
                                  : cand
                              )
                            )
                          }
                          className="border p-1 rounded w-full"
                        />
                      ) : (
                        c.number
                      )}
                    </td>

                    <td className="p-3 border text-blue-700 font-semibold">
                      {c.status || "تم الحفظ ✅"}
                    </td>

                    <td className="p-3 border flex justify-center gap-2">
                      {editingId === c.id ? (
                        <button
                          onClick={() => handleSaveCandidate(c.id)}
                          className="flex items-center gap-1 px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                        >
                          <FaSave /> حفظ
                        </button>
                      ) : (
                        <button
                          onClick={() => handleEditCandidate(c.id)}
                          className="flex items-center gap-1 px-3 py-1 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition"
                        >
                          <FaEdit /> تعديل
                        </button>
                      )}

                      <button
                        onClick={() => handleDeleteCandidate(c.id)}
                        className="flex items-center gap-1 px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                      >
                        <FaTrash /> حذف
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ⏳ مدة الانتخابات */}
        <section>
          <h1 className="text-2xl font-bold text-blue-700 mb-4 flex items-center gap-2">
            <FaClock /> تحديد مدة الانتخابات
          </h1>
          <div className="flex gap-3">
            <input
              type="number"
              placeholder="مدة الانتخابات (بالثواني)"
              value={timerInput}
              onChange={(e) => setTimerInput(e.target.value)}
              className="border p-3 rounded-xl w-[250px]"
            />
            <button
              onClick={saveTimer}
              className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition"
            >
              حفظ الوقت
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
