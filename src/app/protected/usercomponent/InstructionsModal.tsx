"use client";
import { motion } from "framer-motion";

export default function InstructionsModal({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        initial={{ y: -60, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: -60, opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="bg-white w-full sm:w-[90%] md:w-[500px] rounded-2xl shadow-2xl p-6 text-center border border-blue-300 max-h-[420px] overflow-y-auto"
      >
        <h2 className="text-xl md:text-2xl font-bold text-blue-700 mb-4">
          🗳️ تعليمات التصويت
        </h2>

        <div className="text-gray-700 leading-relaxed space-y-3 text-[13px] sm:text-sm md:text-base text-right font-medium">
          <p>▫️ اختر محافظتك من القائمة الأول</p>
          <p>▫️ اختر المرشح الذي ترغب بالتصويت له</p>
          <p>▫️ حدد الانتماء السياسي أو اتركه مستقل</p>
          <p>▫️ اختر ترتيب التصويت إذا كانت هناك أكثر من جولة</p>
          <p>▫️ أدخل رقمك الوطني أو رقم الناخب، وارفق المستند إن وُجد</p>
          <p>▫️ تأكد من جميع معلوماتك وضع علامة ✅ في خانة التأكيد</p>
          <p>
            ▫️ اضغط زر <strong className="text-blue-600">Vote 🗳️</strong> لإرسال
            تصويتك
          </p>

          <p className="bg-red-50 border border-red-300 rounded-xl p-2 text-red-600 font-semibold text-center text-sm mt-3">
            ⚠️ لا يمكنك تعديل تصويتك بعد الإرسال، لذا تأكد جيدًا قبل التصويت
            <br />
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
          className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition text-sm md:text-base"
        >
          إغلاق
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
