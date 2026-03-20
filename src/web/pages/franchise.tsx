import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";

const benefits = [
  { icon: "", title: "Готовый бренд", desc: "Узнаваемое имя, фирменный стиль, готовые маркетинговые материалы — вам не нужно начинать с нуля." },
  { icon: "", title: "Обучение команды", desc: "Полноценное обучение персонала: технические навыки, стандарты обслуживания, корпоративная культура." },
  { icon: "", title: "Полная поддержка", desc: "Помогаем с открытием: выбор локации, ремонт, оборудование, закупка материалов — на каждом этапе рядом." },
  { icon: "", title: "Проверенная модель", desc: "Бизнес-модель, протестированная на собственном салоне. Реальные цифры, без иллюзий." },
  { icon: "", title: "Маркетинг и SMM", desc: "Помогаем с продвижением в соцсетях, настройкой рекламы и привлечением первых клиентов." },
  { icon: "", title: "Постоянное развитие", desc: "Регулярные обновления стандартов, новые техники и тренды — ваш салон всегда актуальна." },
];

const steps = [
  { num: "01", title: "Напишите нам", desc: "Напишите в Telegram — мы свяжемся с вами в течение 24 часов для первичной консультации" },
  { num: "02", title: "Знакомство", desc: "Встретимся в нашего салона или онлайн — расскажем всё об условиях, ответим на вопросы" },
  { num: "03", title: "Подписание договора", desc: "Заключаем договор франшизы, начинаем процесс открытия своего салона Place.est21" },
];

export default function FranchisePage() {

  return (
    <div className="min-h-screen bg-[#f4f1ea]">
      <Header />

      {/* Hero */}
      <section
        className="relative min-h-[60vh] flex items-end pb-20 px-6 overflow-hidden bg-[#000]"
        style={{
          backgroundImage: "url('/photos/franchise_hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      >
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 max-w-7xl mx-auto w-full pt-32">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-px bg-[#6b6560]" />
            <span className="text-xs tracking-[0.3em] uppercase text-[#6b6560]">Франшиза</span>
          </div>
          <h1 className="text-5xl md:text-7xl text-white leading-tight max-w-3xl">
            Открой своё место<br />вместе с нами
          </h1>
          <p className="text-white/60 mt-4 text-sm max-w-lg">
            Готовая бизнес-модель премиального салона красоты в Краснодаре. 1 действующий салон. Вы управляете бизнесом — мы обеспечиваем полную поддержку.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#0b0a09] py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { num: "1", label: "Действующий салон" },
              { num: "5+", label: "Лет на рынке" },
              { num: "4", label: "Направления услуг" },
              { num: "Краснодар", label: "Город присутствия" },
            ].map((s) => (
              <div key={s.label} className="text-center border-r border-white/10 last:border-0 px-4">
                <div className="text-3xl md:text-4xl text-[#f4f1ea]">{s.num}</div>
                <div className="text-xs text-[#f4f1ea]/40 tracking-widest uppercase mt-2">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 px-6 bg-[#f4f1ea]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="mb-14">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-8 h-px bg-[#6b6560]" />
                <span className="text-xs tracking-[0.3em] uppercase text-[#6b6560]">Преимущества</span>
              </div>
              <h2 className="text-4xl md:text-5xl text-[#0b0a09] max-w-xl">
                Что вы получаете с франшизой
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b, i) => (
              <ScrollReveal key={b.title} delay={i * 80}>
                <div className="bg-white border border-[#eeebe4] p-8 hover:border-[#6b6560] transition-all duration-300 h-full">
                  <div className="text-3xl mb-4">{b.icon}</div>
                  <h3 className="text-xl text-[#0b0a09] mb-3">{b.title}</h3>
                  <p className="text-sm text-[#0b0a09]/65 leading-relaxed">{b.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 px-6 bg-[#6b6560]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-14">
              <h2 className="text-4xl text-white">Как начать</h2>
              <p className="text-white/60 text-sm mt-2">Три простых шага до открытия своего салона</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-8 left-[20%] right-[20%] h-px bg-white/20" />
            {steps.map((step, i) => (
              <ScrollReveal key={step.num} delay={i * 150}>
                <div className="relative text-center">
                  <div className="w-16 h-16 rounded-full bg-white/10 border border-white/30 flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl text-white">{step.num}</span>
                  </div>
                  <h3 className="text-xl text-white mb-3">{step.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Investment */}
      <section className="py-20 px-6 bg-[#0b0a09]">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-8 h-px bg-[#6b6560]" />
                  <span className="text-xs tracking-[0.3em] uppercase text-[#6b6560]">Инвестиции</span>
                </div>
                <h2 className="text-4xl text-[#f4f1ea] mb-5">Стоимость франшизы</h2>
                <p className="text-[#f4f1ea]/60 text-sm leading-relaxed mb-6">
                  Точные условия обсуждаются индивидуально в зависимости от города, формата салона и ваших возможностей. 
                  Напишите нам в Telegram — расскажем всё на консультации.
                </p>
                <ul className="space-y-3">
                  {[
                    "Паушальный взнос",
                    "Роялти от выручки",
                    "Стартовый набор оборудования",
                    "Обучение команды (до 5 человек)",
                    "Поддержка при открытии",
                    "Маркетинг-кит и фирменный стиль",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-[#f4f1ea]/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6b6560] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#6b6560] p-8">
                <div className="text-5xl text-white mb-2">Индивидуально</div>
                <p className="text-white/70 text-sm mb-6">Условия обсуждаются на встрече</p>
                <a
                  href="https://t.me/Place_est2021"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs tracking-[0.2em] uppercase px-6 py-3 bg-white text-[#6b6560] hover:bg-[#f4f1ea] transition-colors font-medium"
                >
                  Написать в Telegram
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section id="application-form" className="py-24 px-6 bg-[#f4f1ea]">
        <div className="max-w-2xl mx-auto text-center">
          <ScrollReveal>
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-8 h-px bg-[#6b6560]" />
              <span className="text-[9px] tracking-[0.4em] uppercase text-[#6b6560] font-semibold">Связаться</span>
              <div className="w-8 h-px bg-[#6b6560]" />
            </div>
            <h2 className="text-4xl text-[#0b0a09] mb-4">Интересует франшиза?</h2>
            <p className="text-[#0b0a09]/55 text-sm mb-10 max-w-md mx-auto leading-relaxed">
              Напишите нам в Telegram — расскажем об условиях, ответим на все вопросы и назначим встречу
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://t.me/Place_est2021"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-4 bg-[#0b0a09] text-[#f4f1ea] text-[10px] tracking-[0.3em] uppercase font-medium hover:bg-[#6b6560] transition-colors duration-300"
              >
                Написать в Telegram
              </a>
              <a
                href="tel:+79181293935"
                className="px-10 py-4 border border-[#0b0a09] text-[#0b0a09] text-[10px] tracking-[0.3em] uppercase font-medium hover:bg-[#0b0a09] hover:text-[#f4f1ea] transition-all duration-300"
              >
                +7(918)129 39 35
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
