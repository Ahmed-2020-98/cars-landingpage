"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

const contactInfo = [
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        />
      </svg>
    ),
    label: "الهاتف",
    value: "0553530009",
    href: "tel:0553530009",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    label: "البريد الإلكتروني",
    value: "info@carworld-sa.com",
    href: "mailto:info@carworld-sa.com",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    label: "العنوان",
    value: "القيروان، الرياض",
    href: "#",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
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
    label: "ساعات العمل",
    value: "السبت – الخميس: 08 ص – 09 م",
    href: "#",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for form submission
    alert("تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-800/30 to-dark-950" />

      <div className="container-custom relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-primary-500 font-semibold text-sm tracking-wider mb-3 block">
              تواصل معنا
            </span>
            <h2 className="section-title text-white">اتصل بنا</h2>
            <p className="section-subtitle">
              نسعد بتواصلكم معنا. احجز موعدك الآن أو أرسل استفسارك
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-primary-700 rounded-full mx-auto" />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <ScrollReveal>
              <h3 className="text-2xl font-bold text-white mb-8">
                معلومات التواصل
              </h3>
            </ScrollReveal>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                  <a
                    href={info.href}
                    className="flex items-start gap-4 group p-4 rounded-xl hover:bg-dark-800/50 transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500/20 to-primary-700/20 rounded-xl flex items-center justify-center text-primary-400 flex-shrink-0 group-hover:from-primary-500 group-hover:to-primary-700 group-hover:text-white transition-all duration-500">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-silver-500 text-sm mb-1">
                        {info.label}
                      </p>
                      <p className="text-white font-semibold group-hover:text-primary-400 transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </a>
                </ScrollReveal>
              ))}
            </div>

            {/* Map placeholder */}
            <ScrollReveal delay={400}>
              <div className="mt-8 rounded-xl overflow-hidden border border-dark-700/50 h-48 bg-dark-800/60 flex items-center justify-center">
                <div className="text-center text-silver-500">
                  <svg
                    className="w-10 h-10 mx-auto mb-2 opacity-50"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <p className="text-sm">القيروان، الرياض</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Contact Form */}
          <ScrollReveal delay={200}>
            <form
              onSubmit={handleSubmit}
              className="card-dark space-y-6"
              aria-label="نموذج الاتصال"
            >
              <h3 className="text-2xl font-bold text-white mb-2">
                أرسل لنا رسالة
              </h3>
              <p className="text-silver-400 text-sm mb-6">
                املأ النموذج أدناه وسنتواصل معك في أقرب وقت
              </p>

              <div>
                <label
                  htmlFor="name"
                  className="block text-silver-300 text-sm font-medium mb-2"
                >
                  الاسم
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full bg-dark-900/80 border border-dark-600/50 rounded-lg px-4 py-3 text-white placeholder-silver-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                  placeholder="أدخل اسمك"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-silver-300 text-sm font-medium mb-2"
                >
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-dark-900/80 border border-dark-600/50 rounded-lg px-4 py-3 text-white placeholder-silver-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                  placeholder="أدخل بريدك الإلكتروني"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-silver-300 text-sm font-medium mb-2"
                >
                  الموضوع
                </label>
                <input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full bg-dark-900/80 border border-dark-600/50 rounded-lg px-4 py-3 text-white placeholder-silver-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                  placeholder="موضوع الرسالة"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-silver-300 text-sm font-medium mb-2"
                >
                  الرسالة
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-dark-900/80 border border-dark-600/50 rounded-lg px-4 py-3 text-white placeholder-silver-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all resize-none"
                  placeholder="اكتب رسالتك هنا..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full btn-primary text-lg flex items-center justify-center gap-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
                إرسال الرسالة
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
