import ScrollReveal from "./ScrollReveal";

const cards = [
  {
    title: "رؤيتنا",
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
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
        />
      </svg>
    ),
    description:
      "أن نكون المركز الرائد والموثوق في صيانة السيارات الأوروبية الفاخرة على مستوى المملكة العربية السعودية، من خلال تقديم خدمات تتجاوز توقعات عملائنا وتحقق أعلى معايير الجودة والتميز في قطاع صيانة السيارات.",
  },
  {
    title: "هدفنا",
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
          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
        />
      </svg>
    ),
    description:
      "نسعى لتقديم تجربة صيانة استثنائية تجمع بين الاحترافية والشفافية. هدفنا هو الحفاظ على أداء سيارتك في أفضل حالاته مع تقديم ضمان شامل على جميع خدماتنا وقطع الغيار المستخدمة، لنبني علاقة ثقة طويلة الأمد مع كل عميل.",
  },
];

export default function VisionMission() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-800/30 to-dark-950" />

      <div className="container-custom relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-primary-500 font-semibold text-sm tracking-wider mb-3 block">
              رؤيتنا وأهدافنا
            </span>
            <h2 className="section-title text-white">ما نطمح إليه</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-primary-700 rounded-full mx-auto mt-4" />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {cards.map((card, index) => (
            <ScrollReveal key={index} delay={index * 150}>
              <div className="card-dark group h-full hover:-translate-y-2 relative overflow-hidden">
                {/* Gradient corner accent */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-primary-600/10 to-transparent rounded-br-full" />

                <div className="relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary-500/20 to-primary-700/20 rounded-xl flex items-center justify-center mb-6 text-primary-400 group-hover:scale-110 transition-transform duration-500">
                    {card.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {card.title}
                  </h3>
                  <p className="text-silver-400 leading-loose text-lg">
                    {card.description}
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
