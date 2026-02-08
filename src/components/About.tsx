"use client";

import { useEffect, useState, useRef } from "react";
import ScrollReveal from "./ScrollReveal";

function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
}: {
  target: number;
  suffix?: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const duration = 2000;
          const startTime = Date.now();

          const timer = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            start = Math.floor(eased * target);
            setCount(start);

            if (progress >= 1) {
              clearInterval(timer);
              setCount(target);
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-black gradient-text mb-2">
        {prefix}
        {count}
        {suffix}
      </div>
    </div>
  );
}

const stats = [
  { target: 15, prefix: "+", suffix: "", label: "سنوات خبرة" },
  { target: 820, prefix: "+", suffix: "", label: "صيانة منجزة" },
  { target: 358, prefix: "+", suffix: "", label: "رضا العملاء" },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900/50 to-dark-950" />

      <div className="container-custom relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div>
            <ScrollReveal>
              <span className="text-primary-500 font-semibold text-sm tracking-wider mb-3 block">
                تعرّف علينا
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
                من نحن
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-primary-700 rounded-full mb-8" />
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <p className="text-silver-400 text-lg leading-loose mb-6">
                مركز عالم المركبات الجديدة هو وجهتك الموثوقة لصيانة السيارات
                الأوروبية الفاخرة في مدينة الرياض. نحن نفخر بتقديم خدمات صيانة
                عالية الجودة تجمع بين الخبرة الطويلة والتقنيات الحديثة.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-silver-400 text-lg leading-loose mb-8">
                يضم مركزنا فريقاً من الفنيين المتخصصين والمعتمدين الذين يتمتعون
                بخبرة واسعة في صيانة أرقى الماركات الألمانية والأوروبية. نستخدم
                أحدث المعدات والتقنيات لضمان تقديم أفضل خدمة لسيارتك.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <a
                href="#services"
                className="btn-primary inline-flex items-center gap-2"
              >
                اكتشف خدماتنا
                <svg
                  className="w-5 h-5 rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </ScrollReveal>
          </div>

          {/* Image + Stats */}
          <div>
            <ScrollReveal delay={200}>
              <div className="relative">
                <div className="rounded-2xl overflow-hidden border border-dark-700/50">
                  <div
                    className="w-full h-80 lg:h-96 bg-cover bg-center"
                    style={{
                      backgroundImage:
                        "url('https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1974&auto=format&fit=crop')",
                    }}
                  />
                </div>
                {/* Floating accent */}
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center shadow-xl shadow-primary-900/30">
                  <div className="text-center">
                    <div className="text-2xl font-black text-white">15+</div>
                    <div className="text-xs text-white/80">سنة خبرة</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Counters */}
            <div className="grid grid-cols-3 gap-6 mt-16">
              {stats.map((stat, index) => (
                <ScrollReveal key={index} delay={index * 150 + 300}>
                  <div className="text-center">
                    <AnimatedCounter
                      target={stat.target}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                    <p className="text-silver-400 text-sm mt-2">{stat.label}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
