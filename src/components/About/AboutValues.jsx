import { useLanguage } from "../../context/LanguageContext.jsx";

const valueIcons = [

  <svg key="heritage" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true">
    <path d="M3 21h18" /><path d="M5 21v-9M9.5 21v-9M14.5 21v-9M19 21v-9" />
    <path d="M3 12l9-6 9 6H3z" />
  </svg>,

  <svg key="craft" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true">
    <path d="M12 3l2.2 4.6L19 9l-3.5 3.4.8 4.9L12 15l-4.3 2.3.8-4.9L5 9l4.8-1.4L12 3z" />
    <path d="M4 21c2.5-1.6 5.2-2.4 8-2.4S17.5 19.4 20 21" />
  </svg>,

  <svg key="land" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true">
    <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" />
    <path d="M12 13v-4" /><path d="M12 9c0-1.8 1.4-3 3.2-3 0 1.9-1.3 3.2-3.2 3z" />
    <path d="M12 10.5C12 8.9 10.8 7.8 9.2 7.8c0 1.7 1.1 2.8 2.8 2.7z" />
  </svg>,

  <svg key="people" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true">
    <path d="M12 20s-6.5-4.1-8.6-8A4.9 4.9 0 0 1 12 6.4 4.9 4.9 0 0 1 20.6 12C18.5 15.9 12 20 12 20z" />
  </svg>,
];

export default function AboutValues() {
  const { t } = useLanguage();

  const values = [1, 2, 3, 4].map((n) => ({
    title: t(`aboutValue${n}Title`),
    text: t(`aboutValue${n}Text`),
    icon: valueIcons[n - 1],
  }));

  return (
    <section className="bg-sand border-y border-gold/30">
      <div className="max-w-7xl mx-auto px-4 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow">{t("aboutPurposeEyebrow")}</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-ink">
            {t("aboutPurposeTitle")}
          </h2>
          <p className="mt-4 text-lg text-ink-soft leading-relaxed">{t("aboutPurposeSub")}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {values.map((value) => (
            <article
              key={value.title}
              className="rounded-[1.8rem] bg-cream border border-gold/30 px-6 py-8 text-center shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift"
            >
              <span className="mx-auto grid place-items-center w-16 h-16 rounded-full bg-sand-dark text-terra border border-gold/40">
                {value.icon}
              </span>
              <h3 className="font-display text-2xl font-bold text-ink mt-5">{value.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{value.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
