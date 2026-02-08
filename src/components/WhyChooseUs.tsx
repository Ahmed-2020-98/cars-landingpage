import ScrollReveal from "./ScrollReveal";

const reasons = [
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    title: "خبرة لسنوات",
    description:
      "أكثر من 15 عاماً من الخبرة المتخصصة في صيانة السيارات الألمانية والأوروبية",
    number: "01",
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
    title: "قطع غيار أصلية",
    description:
      "نستخدم فقط قطع الغيار الأصلية المعتمدة من الشركات المصنعة لضمان أفضل أداء",
    number: "02",
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
    title: "الثقة والشفافية",
    description:
      "نتعامل بشفافية تامة مع عملائنا ونوفر تقارير مفصلة عن حالة السيارة وتكاليف الصيانة",
    number: "03",
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>
    ),
    title: "دعم متواصل 24/7",
    description:
      "فريق دعم متاح على مدار الساعة للإجابة على استفساراتكم وتقديم المساعدة الفورية",
    number: "04",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1983&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-dark-950/95" />
      </div>

      <div className="container-custom relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-primary-500 font-semibold text-sm tracking-wider mb-3 block">
              مميزاتنا
            </span>
            <h2 className="section-title text-white">لماذا تختارنا</h2>
            <p className="section-subtitle">
              نتميز عن غيرنا بمجموعة من المزايا التي تجعلنا الخيار الأول
              لعملائنا
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-primary-700 rounded-full mx-auto" />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="card-dark group text-center hover:-translate-y-2 h-full relative">
                {/* Number watermark */}
                <span className="absolute top-4 left-4 text-5xl font-black text-dark-700/30 group-hover:text-primary-600/20 transition-colors duration-500">
                  {reason.number}
                </span>

                <div className="relative pt-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500/20 to-primary-700/20 rounded-2xl flex items-center justify-center mx-auto mb-5 text-primary-400 group-hover:from-primary-500 group-hover:to-primary-700 group-hover:text-white transition-all duration-500">
                    {reason.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {reason.title}
                  </h3>
                  <p className="text-silver-400 leading-relaxed text-sm">
                    {reason.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
