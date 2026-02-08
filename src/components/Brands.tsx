import ScrollReveal from "./ScrollReveal";

const brands = [
  {
    name: "Mercedes-Benz",
    nameAr: "مرسيدس بنز",
    logo: (
      <svg viewBox="0 0 100 100" className="w-16 h-16" fill="currentColor">
        <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M50 8 L50 50 L85 74 M50 50 L15 74 M50 50 L50 8" fill="none" stroke="currentColor" strokeWidth="3" />
      </svg>
    ),
  },
  {
    name: "BMW",
    nameAr: "بي إم دبليو",
    logo: (
      <svg viewBox="0 0 100 100" className="w-16 h-16" fill="currentColor">
        <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="3" />
        <line x1="50" y1="2" x2="50" y2="98" stroke="currentColor" strokeWidth="2" />
        <line x1="2" y1="50" x2="98" y2="50" stroke="currentColor" strokeWidth="2" />
        <text x="50" y="40" textAnchor="middle" fontSize="16" fontWeight="bold" fill="currentColor">BMW</text>
      </svg>
    ),
  },
  {
    name: "Audi",
    nameAr: "أودي",
    logo: (
      <svg viewBox="0 0 160 50" className="w-20 h-10" fill="none" stroke="currentColor" strokeWidth="3">
        <circle cx="30" cy="25" r="20" />
        <circle cx="60" cy="25" r="20" />
        <circle cx="90" cy="25" r="20" />
        <circle cx="120" cy="25" r="20" />
      </svg>
    ),
  },
  {
    name: "Porsche",
    nameAr: "بورشه",
    logo: (
      <svg viewBox="0 0 100 100" className="w-16 h-16" fill="currentColor">
        <rect x="10" y="10" width="80" height="80" rx="5" fill="none" stroke="currentColor" strokeWidth="3" />
        <text x="50" y="55" textAnchor="middle" fontSize="14" fontWeight="bold" fill="currentColor">PORSCHE</text>
      </svg>
    ),
  },
  {
    name: "Bentley",
    nameAr: "بنتلي",
    logo: (
      <svg viewBox="0 0 120 60" className="w-20 h-10" fill="currentColor">
        <ellipse cx="60" cy="30" rx="55" ry="25" fill="none" stroke="currentColor" strokeWidth="2" />
        <text x="60" y="35" textAnchor="middle" fontSize="14" fontWeight="bold" fill="currentColor">BENTLEY</text>
        <path d="M5 30 L30 30 M90 30 L115 30" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    name: "Rolls Royce",
    nameAr: "رولز رويس",
    logo: (
      <svg viewBox="0 0 100 100" className="w-16 h-16" fill="currentColor">
        <rect x="15" y="15" width="70" height="70" fill="none" stroke="currentColor" strokeWidth="2" />
        <text x="50" y="45" textAnchor="middle" fontSize="10" fontWeight="bold" fill="currentColor">ROLLS</text>
        <text x="50" y="62" textAnchor="middle" fontSize="10" fontWeight="bold" fill="currentColor">ROYCE</text>
      </svg>
    ),
  },
  {
    name: "Jaguar",
    nameAr: "جاكوار",
    logo: (
      <svg viewBox="0 0 120 50" className="w-20 h-10" fill="currentColor">
        <text x="60" y="35" textAnchor="middle" fontSize="18" fontWeight="bold" fontStyle="italic" fill="currentColor">JAGUAR</text>
      </svg>
    ),
  },
  {
    name: "Range Rover",
    nameAr: "رنج روفر",
    logo: (
      <svg viewBox="0 0 140 50" className="w-24 h-10" fill="currentColor">
        <text x="70" y="25" textAnchor="middle" fontSize="12" fontWeight="bold" fill="currentColor">RANGE</text>
        <text x="70" y="42" textAnchor="middle" fontSize="12" fontWeight="bold" fill="currentColor">ROVER</text>
      </svg>
    ),
  },
];

export default function Brands() {
  return (
    <section id="brands" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900/50 to-dark-950" />

      <div className="container-custom relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-primary-500 font-semibold text-sm tracking-wider mb-3 block">
              الماركات
            </span>
            <h2 className="section-title text-white">
              الماركات التي نخدمها
            </h2>
            <p className="section-subtitle">
              نحن متخصصون في صيانة أفخم الماركات الأوروبية
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-primary-700 rounded-full mx-auto" />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {brands.map((brand, index) => (
            <ScrollReveal key={index} delay={index * 75}>
              <div className="card-dark group text-center hover:-translate-y-2 cursor-pointer flex flex-col items-center justify-center min-h-[180px]">
                <div className="text-silver-400 group-hover:text-primary-400 transition-all duration-500 mb-4 group-hover:scale-110 transform">
                  {brand.logo}
                </div>
                <h3 className="text-white font-bold text-sm">
                  {brand.nameAr}
                </h3>
                <p className="text-silver-500 text-xs mt-1">{brand.name}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
