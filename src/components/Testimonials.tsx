import ScrollReveal from "./ScrollReveal";

const testimonials = [
  {
    name: "محمد العتيبي",
    review:
      "تجربة ممتازة جداً! الفريق محترف والخدمة سريعة. أنصح الجميع بالتعامل مع مركز عالم المركبات.",
    rating: 5,
    avatar: "م",
  },
  {
    name: "عبدالله الشهري",
    review:
      "أفضل مركز صيانة تعاملت معه. الشفافية في التعامل والأسعار المناسبة وجودة العمل الممتازة.",
    rating: 5,
    avatar: "ع",
  },
  {
    name: "فهد القحطاني",
    review:
      "صيانة سيارتي المرسيدس كانت ممتازة. التشخيص دقيق والإصلاح تم بسرعة وبأسعار معقولة.",
    rating: 5,
    avatar: "ف",
  },
  {
    name: "خالد الدوسري",
    review:
      "تعامل راقي وخدمة احترافية. المركز يستخدم قطع غيار أصلية ويقدم ضمان على الخدمة.",
    rating: 5,
    avatar: "خ",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1" dir="ltr">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${
            i < rating ? "text-yellow-400" : "text-dark-600"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-800/30 to-dark-950" />

      <div className="container-custom relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-primary-500 font-semibold text-sm tracking-wider mb-3 block">
              آراء العملاء
            </span>
            <h2 className="section-title text-white">ماذا يقول عملاؤنا</h2>
            <p className="section-subtitle">
              نفخر بثقة عملائنا وآرائهم الإيجابية حول خدماتنا
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-primary-700 rounded-full mx-auto" />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="card-dark group h-full hover:-translate-y-2">
                {/* Google icon */}
                <div className="flex items-center justify-between mb-4">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                  <StarRating rating={testimonial.rating} />
                </div>

                <p className="text-silver-300 leading-relaxed mb-6 text-sm">
                  &ldquo;{testimonial.review}&rdquo;
                </p>

                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-silver-500 text-xs">عميل مميز</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
