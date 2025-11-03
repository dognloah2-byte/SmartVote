"use client";

import Navbar from "../navBarconponent/navbar";

export default function AboutUs() {
  return (
    <div
     
      className="overflow-x-hidden bg-gradient-to-b from-[#f4faff] via-[#e9f3ff] to-[#d6e9ff]"
    >
      <Navbar />

      {/* ===== القسم الأول: رؤيتنا ===== */}
      <section className="w-full flex justify-center items-center py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 w-[95%] max-w-[1300px] bg-white rounded-3xl shadow-xl overflow-hidden">
          
          {/* النص */}
          <div className="flex flex-col justify-center items-center text-right p-10 md:p-14 bg-yellow-50">
            <div className="max-w-[600px]">
              <h1 className="text-4xl md:text-5xl font-extrabold text-[#004B7F] mb-6 text-center md:text-right">
                رؤيتنا
              </h1>

              <p className="text-gray-700 text-lg leading-relaxed mb-6 text-right">
                رؤيتنا تتمثل في بناء نظام تصويت إلكتروني يعتمد على تقنية{" "}
                <span className="font-semibold text-[#005f99]">سلسلة الكتل</span> 
                لضمان الشفافية الكاملة في جميع مراحل العملية الانتخابية.
                نحن نؤمن بأن التكنولوجيا الحديثة ليست فقط وسيلة للراحة، بل أداة
                قوية لتعزيز الثقة بين المواطن والدولة، وتحقيق العدالة والمساواة
                في التعبير عن الرأي.
              </p>

              <p className="text-gray-700 text-lg leading-relaxed mb-8 text-right">
                يهدف مشروعنا إلى تحويل التصويت من عملية تقليدية مليئة
                بالإجراءات الورقية إلى نظام رقمي آمن وسهل الاستخدام.
                نريد أن يتمكن كل مواطن من التصويت من أي مكان، مع التأكد التام من
                أن صوته يُحسب بدقة ولا يمكن التلاعب به، وذلك عبر شبكة آمنة
                وموزعة تحفظ البيانات وتمنع التغيير أو التزوير.
              </p>

              <div className="w-full flex justify-center md:justify-end">
                <button className="px-8 py-3 bg-[#0078C2] text-white font-semibold rounded-xl shadow-md hover:bg-[#005f99] transition">
                  اكتشف المزيد
                </button>
              </div>
            </div>
          </div>

          {/* المربعات الجانبية */}
          <div className="flex flex-col justify-center items-center bg-yellow-100 py-8">
            <div className="w-[80%] h-[200px] bg-yellow-200 rounded-2xl my-4 shadow-inner flex justify-center items-center text-gray-700 font-semibold text-center px-6">
              يمثل هذا الجزء الجانب التقني للرؤية، مثل واجهة المستخدم التي تعرض
              عملية التصويت الإلكتروني بطريقة تفاعلية وواضحة للمستخدمين.
            </div>
            <div className="w-[80%] h-[200px] bg-yellow-100 rounded-2xl my-4 shadow-inner flex justify-center items-center text-gray-700 font-semibold text-center px-6">
              يمكن تصور الرسومات هنا كمخططات تُظهر كيف تنتقل البيانات من الناخب
              إلى الشبكة الآمنة التي تحفظ الأصوات وتمنع أي تلاعب بها.
            </div>
          </div>
        </div>
      </section>

      {/* ===== القسم الثاني: رسالتنا ===== */}
      <section className="w-full flex justify-center items-center py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 w-[95%] max-w-[1300px] bg-white rounded-3xl shadow-xl overflow-hidden">
          
          {/* المربعات الجانبية */}
          <div className="flex flex-col justify-center items-center bg-lime-100 py-8">
            <div className="w-[80%] h-[200px] bg-lime-200 rounded-2xl my-4 shadow-inner flex justify-center items-center text-gray-700 font-semibold text-center px-6">
              يمكن تخيل هذا الجزء كمخطط يوضح كيفية ربط قاعدة البيانات
              بالشبكة الموزعة التي تحفظ جميع المعلومات الانتخابية بطريقة آمنة
              وشفافة.
            </div>
            <div className="w-[80%] h-[200px] bg-lime-100 rounded-2xl my-4 shadow-inner flex justify-center items-center text-gray-700 font-semibold text-center px-6">
              يمكن أن يُستخدم هذا الجزء لتوضيح أساليب الأمان والتشفير
              التي تمنع التزوير وتحمي نتائج التصويت من أي اختراق محتمل.
            </div>
          </div>

          {/* النص */}
          <div className="flex flex-col justify-center items-center text-right p-10 md:p-14 bg-lime-50">
            <div className="max-w-[600px]">
              <h1 className="text-4xl md:text-5xl font-extrabold text-[#004B7F] mb-6 text-center md:text-right">
                رسالتنا
              </h1>

              <p className="text-gray-700 text-lg leading-relaxed mb-6 text-right">
                رسالتنا هي تمكين الديمقراطية من خلال التكنولوجيا الحديثة.
                نحن نسعى إلى جعل التصويت الإلكتروني أكثر موثوقية وأمانًا من أي وقت
                مضى، عبر استخدام تقنيات رقمية حديثة لتوثيق كل عملية تصويت في سجل
                إلكتروني دائم وغير قابل للتعديل.
              </p>

              <p className="text-gray-700 text-lg leading-relaxed mb-8 text-right">
                تتيح تقنية سلسلة الكتل إمكانية مراقبة النتائج بشفافية تامة،
                دون تدخل بشري، مما يضمن نزاهة العملية الانتخابية.
                كما تساعد على تقليل الوقت والتكلفة المرتبطة بإدارة الانتخابات،
                وتحافظ على خصوصية بيانات الناخبين من خلال أنظمة تشفير متقدمة.
              </p>

              <div className="w-full flex justify-center md:justify-end">
                <button className="px-8 py-3 bg-[#0078C2] text-white font-semibold rounded-xl shadow-md hover:bg-[#005f99] transition">
                  تواصل معنا
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
