"use client";

import { motion } from "framer-motion";
import { FaCopy, FaTimes } from "react-icons/fa";

type Props = {
  email: string;
  password: string;
  onClose: () => void;
  onCopy: (text: string) => void;
};

export default function UserCredentialsCard({
  email,
  password,
  onClose,
  onCopy,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-24 right-6 z-60 w-[320px] bg-white border border-gray-200 rounded-xl shadow-xl p-4"
    >
      <div className="flex justify-between items-start gap-2">
        <div>
          <h3 className="text-lg font-bold text-gray-800">بيانات الدخول</h3>
          <p className="text-sm text-gray-500">انسخ وأرسلها للمستخدم</p>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-md hover:bg-gray-100"
          aria-label="close"
        >
          <FaTimes />
        </button>
      </div>

      <div className="mt-3 text-sm">
        {/* الإيميل */}
        <div className="mb-2">
          <div className="text-xs text-gray-500">البريد الإلكتروني</div>
          <div className="flex items-center justify-between gap-2 mt-1">
            <div className="text-sm font-medium text-gray-800 break-words">
              {email}
            </div>
            <button
              onClick={() => onCopy(email)}
              className="text-sm px-2 py-1 rounded-lg bg-gray-100 hover:bg-gray-200"
            >
              <FaCopy className="inline mr-1" /> نسخ
            </button>
          </div>
        </div>

        {/* الباسورد */}
        <div>
          <div className="text-xs text-gray-500">كلمة المرور المؤقتة</div>
          <div className="flex items-center justify-between gap-2 mt-1">
            <div className="text-sm font-medium text-gray-800 tracking-wider">
              {password}
            </div>
            <button
              onClick={() => onCopy(`الإيميل: ${email}\nالباسورد: ${password}`)}
              className="text-sm px-2 py-1 rounded-lg bg-gray-100 hover:bg-gray-200"
            >
              <FaCopy className="inline mr-1" /> نسخ كامل
            </button>
          </div>
        </div>

        <div className="mt-3 text-xs text-gray-600">
          <p>
            ملاحظة: هذه البيانات محلية — انسخها وأرسلها للمستخدم بالطريقة التي
            تراها مناسبة.
          </p>
        </div>

        <div className="mt-3 flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 px-3 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            إغلاق
          </button>
        </div>
      </div>
    </motion.div>
  );
}
