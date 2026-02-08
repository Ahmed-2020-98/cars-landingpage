"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

const faqs = [
  {
    question: "هل يتم استخدام قطع غيار أصلية؟",
    answer:
      "نعم، نحرص دائماً على استخدام قطع غيار أصلية ومعتمدة من الشركات المصنعة. جميع القطع مكفولة وتأتي بضمان شامل لضمان أعلى مستوى من الجودة والأداء لسيارتك.",
  },
  {
    question: "هل يمكن حجز موعد مسبق؟",
    answer:
      "بالطبع! يمكنك حجز موعدك بسهولة عبر الاتصال المباشر على الرقم 0553530009 أو عبر واتساب. كما يمكنك ملء نموذج الاتصال في الموقع وسنقوم بالتواصل معك لتحديد الموعد المناسب.",
  },
  {
    question: "كم تستغرق الصيانة؟",
    answer:
      "تختلف مدة الصيانة حسب نوع الخدمة المطلوبة. الصيانة الدورية العادية تستغرق من 2 إلى 4 ساعات، بينما الإصلاحات الكبيرة قد تستغرق يوماً أو أكثر. نحرص دائماً على إعلامك بالمدة المتوقعة قبل البدء.",
  },
  {
    question: "هل يوجد فحص إلكتروني؟",
    answer:
      "نعم، نمتلك أحدث أجهزة الفحص والتشخيص الإلكتروني المتخصصة للسيارات الألمانية والأوروبية. يتضمن الفحص قراءة جميع الأكواد وتحليل أداء المحرك والأنظمة الإلكترونية بدقة عالية، مع تقديم تقرير مفصل.",
  },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`border rounded-xl overflow-hidden transition-all duration-300 ${
        isOpen
          ? "border-primary-600/30 bg-dark-800/60"
          : "border-dark-700/50 bg-dark-800/30 hover:border-dark-600/50"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-right"
        aria-expanded={isOpen}
      >
        <span
          className={`font-bold text-lg transition-colors ${
            isOpen ? "text-primary-400" : "text-white"
          }`}
        >
          {question}
        </span>
        <svg
          className={`w-5 h-5 text-primary-400 transition-transform duration-300 flex-shrink-0 mr-4 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-5 pb-5">
          <p className="text-silver-400 leading-loose">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900/50 to-dark-950" />

      <div className="container-custom relative max-w-4xl">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-primary-500 font-semibold text-sm tracking-wider mb-3 block">
              أسئلة شائعة
            </span>
            <h2 className="section-title text-white">الأسئلة المتكررة</h2>
            <p className="section-subtitle">
              إجابات على أهم الأسئلة التي يطرحها عملاؤنا
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-primary-700 rounded-full mx-auto" />
          </div>
        </ScrollReveal>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <FAQItem
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
