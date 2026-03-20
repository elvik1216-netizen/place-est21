import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";

export default function ContactsPage() {
  return (
    <div className="min-h-screen bg-[#f4f1ea]">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-16 px-6 bg-[#0b0a09]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-px bg-[#6b6560]" />
            <span className="text-[9px] tracking-[0.4em] uppercase text-[#6b6560] font-semibold">Контакты</span>
          </div>
          <h1 className="text-5xl md:text-7xl text-[#f4f1ea] leading-tight">Свяжитесь с нами</h1>
        </div>
      </section>

      {/* Contact info */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <h2 className="text-3xl text-[#0b0a09] mb-12">Мы всегда рады вам</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  label: "Адрес",
                  value: "Краснодар, ул. Гимназическая, 65",
                  link: "https://yandex.ru/maps/?text=Краснодар+ул+Гимназическая+65",
                  linkText: "Открыть на карте →",
                },
                {
                  label: "Телефон",
                  value: "+7(918)129 39 35",
                  link: "tel:+79181293935",
                  linkText: "Позвонить →",
                },
                {
                  label: "Режим работы",
                  value: "Без выходных: 10:00 – 20:00",
                  link: null,
                  linkText: null,
                },
              ].map((item) => (
                <div key={item.label} className="border-l-2 border-[#6b6560] pl-5">
                  <div className="text-[9px] text-[#0b0a09]/40 tracking-[0.25em] uppercase mb-2 font-semibold">{item.label}</div>
                  <div className="text-[#0b0a09] font-medium text-sm">{item.value}</div>
                  {item.link && (
                    <a
                      href={item.link}
                      target={item.link.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-xs text-[#6b6560] hover:text-[#0b0a09] transition-colors mt-1.5 inline-block"
                    >
                      {item.linkText}
                    </a>
                  )}
                </div>
              ))}
            </div>

            {/* Socials + booking */}
            <div className="flex flex-wrap gap-4 pt-8 border-t border-[#dedad3]">
              <a
                href="https://n562357.yclients.com/company/531431/personal/menu?o="
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-[#0b0a09] text-[#f4f1ea] text-[10px] tracking-[0.25em] uppercase font-medium hover:bg-[#6b6560] transition-colors duration-300"
              >
                Записаться онлайн
              </a>
              <a
                href="https://t.me/Place_est2021"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-[#0b0a09] text-[#0b0a09] text-[10px] tracking-[0.25em] uppercase font-medium hover:bg-[#0b0a09] hover:text-[#f4f1ea] transition-all duration-300"
              >
                Telegram
              </a>
              <a
                href="https://www.instagram.com/place.est21"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-[#0b0a09] text-[#0b0a09] text-[10px] tracking-[0.25em] uppercase font-medium hover:bg-[#0b0a09] hover:text-[#f4f1ea] transition-all duration-300"
              >
                Instagram
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Map */}
      <section className="h-[480px] bg-[#eeebe4]">
        <iframe
          src="https://yandex.ru/map-widget/v1/?text=Краснодар%2C%20ул.%20Гимназическая%2C%2065&z=16&l=map"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          title="Place.est21 на карте"
        />
      </section>

      <Footer />
    </div>
  );
}
