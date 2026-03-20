import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";

const values = [
  { title: "Искусство образа", desc: "Для нас красота — это не стандарт. Каждый мастер создаёт образ, который отражает именно вас: вашу личность, стиль и характер." },
  { title: "Уникальность", desc: "Мы не работаем по шаблонам. Каждый гость получает индивидуальный подход — от консультации до финального результата." },
  { title: "Экспертность", desc: "Более 11 лет в индустрии красоты. Наши мастера постоянно обучаются, проходят стажировки и работают с лучшими профессиональными брендами." },
  { title: "Качество без компромиссов", desc: "Только профессиональная косметика Davines, Nashi, QiQi, K18 и Advante — бренды, которым доверяют лучшие салоны мира." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f4f1ea]">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 bg-[#0b0a09]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-px bg-[#6b6560]" />
            <span className="text-[9px] tracking-[0.4em] uppercase text-[#6b6560] font-semibold">О нас</span>
          </div>
          <h1 className="text-5xl md:text-7xl text-[#f4f1ea] leading-tight max-w-2xl">
            Наша история и ценности
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-6 bg-[#f4f1ea]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <div>
              <h2 className="text-3xl md:text-4xl text-[#0b0a09] mb-6">
                Место, где рождается ваш образ
              </h2>
              <p className="text-[#0b0a09]/70 text-sm leading-relaxed mb-4">
                Place.est21 — это премиальный салон красоты в Краснодаре, основанный на идее, что красота — это прежде всего самовыражение. Мы убеждены: каждый человек уникален, и задача настоящего мастера — помочь раскрыть эту уникальность.
              </p>
              <p className="text-[#0b0a09]/70 text-sm leading-relaxed mb-4">
                С первого дня работы салон стал местом притяжения для тех, кто ценит качество, внимание к деталям и честный подход. Мы не гонимся за трендами — мы создаём образы, которые живут дольше любой моды.
              </p>
              <p className="text-[#0b0a09]/70 text-sm leading-relaxed mb-8">
                В работе используем только профессиональную косметику Davines, Nashi Argan, QiQi, K18 и Advante — бренды с безупречной репутацией, которые разделяют наши ценности бережного ухода.
              </p>
              <div className="flex gap-8">
                <div>
                  <div className="text-4xl text-[#6b6560] font-light">11+</div>
                  <div className="text-xs text-[#0b0a09]/50 tracking-widest uppercase mt-1">Лет экспертизы</div>
                </div>
                <div>
                  <div className="text-4xl text-[#6b6560] font-light">5 000+</div>
                  <div className="text-xs text-[#0b0a09]/50 tracking-widest uppercase mt-1">Довольных гостей</div>
                </div>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="grid grid-cols-2 gap-2">
              <img src="/photos/about_new_01.jpg" alt="Работа мастера" className="w-full aspect-[4/5] object-cover object-top" />
              <img src="/photos/about_new_02.jpg" alt="Работа мастера" className="w-full aspect-[4/5] object-cover object-top" />
              <img src="/photos/about_new_03.jpg" alt="Работа мастера" className="w-full aspect-[4/5] object-cover object-top" />
              <img src="/photos/about_new_04.jpg" alt="Работа мастера" className="w-full aspect-[4/5] object-cover object-top" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 bg-[#6b6560]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-14">
              <h2 className="text-4xl text-white mb-3">Наши ценности</h2>
              <p className="text-white/60 text-sm">То, что лежит в основе всего, что мы делаем</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 100}>
                <div className="bg-white/10 backdrop-blur p-8 border border-white/20 h-full">
                  <h3 className="text-xl text-white mb-3">{v.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
