import { useTranslation } from "react-i18next";

interface SectionConfig {
  num: string;
  titleKey: string;
  paragraphKeys: string[];
  dark: boolean;
  fallback: {
    title: string;
    paragraphs: string[];
  };
}

const SECTIONS: SectionConfig[] = [
  {
    num: "01",
    titleKey: "about.title1",
    paragraphKeys: ["about.p1", "about.p2"],
    dark: false,
    fallback: {
      title: "Arabesc Restaurant & Cafe - A Halal Restaurant in Hachioji Where You Can Enjoy Authentic Arab Cuisine",
      paragraphs: [
        "Arabesc Restaurant & Cafe is a halal restaurant located in Hachioji, Tokyo, where you can enjoy authentic Arab and Middle Eastern cuisine. Centered on Syrian dishes, we serve traditional Middle Eastern foods such as shawarma, kebab, falafel, and hummus, prepared using authentic recipes.",
        "Hachioji has many great dining spots and restaurants, but places where you can enjoy authentic Arab cuisine are still limited. At Arabesc Restaurant & Cafe, we carefully select spices and ingredients and prepare every dish with care so that you can enjoy the authentic taste of the Middle East while staying in Japan.",
      ],
    },
  },
  {
    num: "02",
    titleKey: "about.title2",
    paragraphKeys: ["about.p3", "about.p4", "about.p5"],
    dark: true,
    fallback: {
      title: "Authentic Arab Cuisine in Hachioji",
      paragraphs: [
        "At Arabesc, we offer a variety of Arab dishes representing the Middle East, with a focus on Syrian cuisine. Our popular shawarma is made by slowly roasting spiced meat and is one of the most beloved Middle Eastern dishes around the world.",
        "We also serve many healthy and nutritious dishes such as falafel made from chickpeas, creamy hummus, and tabbouleh prepared with fresh vegetables. These dishes are also popular among Japanese customers.",
        "At Arabesc, all these dishes are prepared using authentic recipes and traditional cooking methods to deliver the true taste of Arab cuisine.",
      ],
    },
  },
  {
    num: "03",
    titleKey: "about.title3",
    paragraphKeys: ["about.p6", "about.p7"],
    dark: false,
    fallback: {
      title: "All Menu Items Are Halal",
      paragraphs: [
        "All menu items at Arabesc Restaurant & Cafe are halal, allowing Muslim customers to dine with peace of mind. It is also a great option for anyone looking for a halal restaurant in Tokyo or Hachioji.",
        "Halal cuisine is appreciated not only for religious reasons but also because of the careful attention given to ingredient quality and preparation methods, making it popular among both Japanese and international guests.",
      ],
    },
  },
  {
    num: "04",
    titleKey: "about.title4",
    paragraphKeys: ["about.p8", "about.p9"],
    dark: true,
    fallback: {
      title: "Enjoy Traditional Arab Sweets",
      paragraphs: [
        "After your meal, we also invite you to enjoy traditional Arab sweets. At Arabesc, we offer authentic Syrian desserts such as baklawa with rich pistachio flavor, soft and moist basbousa, fragrant harissa, and halawet el jibn known for its distinctive cheese flavor.",
        "We also offer a café menu including coffee and tea, making it a relaxing place to enjoy your time as a café.",
      ],
    },
  },
  {
    num: "05",
    titleKey: "about.title5",
    paragraphKeys: ["about.p10", "about.p11"],
    dark: false,
    fallback: {
      title: "Lunch, Dinner, and Takeout Available",
      paragraphs: [
        "Arabesc Restaurant & Cafe offers lunch and dinner service as well as takeout. Whether you are stopping by for lunch during work or enjoying dinner with family and friends, our restaurant is suitable for many occasions.",
        "As a restaurant where you can enjoy halal food, Middle Eastern cuisine, and Arab dishes in Hachioji, we are proud to welcome many customers.",
      ],
    },
  },
  {
    num: "06",
    titleKey: "about.title6",
    paragraphKeys: ["about.p12", "about.p13"],
    dark: true,
    fallback: {
      title: "Enjoy Arab Cuisine in Hachioji at Arabesc",
      paragraphs: [
        "If you are looking for Arab cuisine or halal food in Hachioji, we warmly invite you to visit Arabesc Restaurant & Cafe. Enjoy a special dining experience with aromatic spices, authentic flavors, and the warm atmosphere of Arab hospitality.",
        "It is the perfect restaurant for anyone who wants to enjoy authentic Middle Eastern cuisine in Hachioji or is looking for a halal-friendly restaurant.",
      ],
    },
  },
];

export function AboutSection() {
  const { t } = useTranslation();

  return (
    <section
      id="about"
      className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-hidden bg-gradient-to-b from-[#F9F5EC] via-[#F4EFE4] to-[#FAF6EE]"
    >
      {/* خلفية زخرفة أرابيسك متشابكة */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cg fill='none' stroke='%23C98F0F' stroke-width='1.1' stroke-linejoin='miter'%3E%3C!-- النجمة الثمانية المركزية (ربع الحزب) --%3E%3Crect x='34' y='34' width='52' height='52'/%3E%3Crect x='34' y='34' width='52' height='52' transform='rotate(45 60 60)'/%3E%3C!-- مثمن خارجي يربط الوحدات ببعضها --%3E%3Cpolygon points='60,0 102.4,17.6 120,60 102.4,102.4 60,120 17.6,102.4 0,60 17.6,17.6'/%3E%3C!-- أنصاف وأرباع نجوم الزوايا للتشابك المستمر --%3E%3Crect x='-18' y='-18' width='36' height='36'/%3E%3Crect x='-18' y='-18' width='36' height='36' transform='rotate(45 0 0)'/%3E%3Crect x='102' y='-18' width='36' height='36'/%3E%3Crect x='102' y='-18' width='36' height='36' transform='rotate(45 120 0)'/%3E%3Crect x='-18' y='102' width='36' height='36'/%3E%3Crect x='-18' y='102' width='36' height='36' transform='rotate(45 0 120)'/%3E%3Crect x='102' y='102' width='36' height='36'/%3E%3Crect x='102' y='102' width='36' height='36' transform='rotate(45 120 120)'/%3E%3C!-- خطوط الربط الهندسية --%3E%3Cpath d='M60 0 V23.2 M60 120 V96.8 M0 60 H23.2 M120 60 H96.8'/%3E%3Ccircle cx='60' cy='60' r='8'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "120px 120px",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,143,15,0.12)_0%,transparent_70%)]"
      />

      <div className="relative max-w-4xl mx-auto space-y-8 sm:space-y-10">
        {SECTIONS.map((sec) => {
          const title = t(sec.titleKey, { defaultValue: sec.fallback.title });

          return (
            <article
              key={sec.num}
              className={
                sec.dark
                  ? "relative rounded-3xl bg-[#14110D] text-white border border-[#C98F0F]/60 px-6 sm:px-10 py-8 sm:py-10 shadow-[0_18px_45px_rgba(20,17,13,0.22),inset_0_1px_0_rgba(250,212,111,0.14)]"
                  : "relative rounded-3xl bg-white/90 backdrop-blur-sm border border-[#C98F0F]/40 px-6 sm:px-10 py-8 sm:py-10 shadow-[0_14px_40px_rgba(20,17,13,0.08),inset_0_1px_0_rgba(255,255,255,0.9)]"
              }
            >
              <div className="flex flex-col items-center text-center mb-6">
                <span
                  className={
                    sec.dark
                      ? "inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#1F1A13] text-[#FAD46F] border border-[#C98F0F]/75 text-xs font-semibold tracking-widest mb-3"
                      : "inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#14110D] text-[#FAD46F] border border-[#C98F0F]/70 text-xs font-semibold tracking-widest mb-3 shadow-sm"
                  }
                >
                  {sec.num}
                </span>
                <h2 className="text-gold-gradient text-xl sm:text-3xl leading-snug font-bold">
                  {title}
                </h2>
                <div className="flex items-center justify-center gap-2.5 mt-3.5" aria-hidden="true">
                  <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#C98F0F]" />
                  <span
                    className={`w-2 h-2 rotate-45 border ${sec.dark ? "border-[#FAD46F]" : "border-[#C98F0F]"
                      }`}
                  />
                  <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#C98F0F]" />
                </div>
              </div>
              <div
                className={`space-y-4 text-base sm:text-lg leading-8 sm:leading-9 text-start ${sec.dark ? "text-[#EFE9DC]" : "text-[#3A362E]"
                  }`}
              >
                {sec.paragraphKeys.map((key, idx) => {
                  const fallbackText = sec.fallback.paragraphs[idx] ?? "";
                  const value = t(key, { defaultValue: fallbackText });
                  return (
                    <p key={key} className="indent-6 sm:indent-8">
                      {value}
                    </p>
                  );
                })}
              </div>

            </article>
          );
        })}
      </div>
    </section>
  );
}