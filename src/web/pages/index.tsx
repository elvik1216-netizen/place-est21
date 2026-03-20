import { Link } from "wouter";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";

const services = [
  {
    title: "Парикмахерский зал",
    desc: "Работаем с волосами любой сложности. Индивидуальный подбор техники окрашивания, точная стрижка и профессиональный уход — только премиальные бренды.",
    img: "/photos/service_hair.jpg",
    items: ["Стрижки", "Окрашивание", "Укладка", "Лечение волос"],
  },
  {
    title: "Маникюр / Педикюр",
    desc: "Ухоженные руки и ноги — это детали, которые говорят сами за себя. Безупречная обработка, покрытие премиальными лаками и spa-уход.",
    img: "/photos/service_nails.jpg",
    items: ["Классический", "Пилочный", "Японский", "Аппаратный", "Покрытие лак / гель-лак"],
  },
  {
    title: "Брови / Ресницы",
    desc: "Правильная форма бровей меняет лицо. Мы создаём архитектуру, подходящую именно вашим чертам, и придаём взгляду глубину и выразительность.",
    img: "/photos/service_brows.jpg",
    items: ["Коррекция", "Окрашивание", "Ламинирование", "Архитектура", "Уход за бровями", "Ламинирование ресниц", "Окрашивание ресниц", "Ботокс ресниц"],
  },
  {
    title: "Укладки / Макияж",
    desc: "Создаём образы для любого события — от дневного макияжа до сопровождения на мероприятие.",
    img: "/photos/service_makeup.jpg",
    items: ["Свадебный", "Вечерний", "Дневной образ", "Выезд и сопровождение стилистов на ваше мероприятие"],
  },
];

const galleryImages = [
  { src: "/photos/work_01.jpg", alt: "Укладка" },
  { src: "/photos/work_03.jpg", alt: "Маникюр" },
  { src: "/photos/work_05.jpg", alt: "Окрашивание" },
  { src: "/photos/work_06.jpg", alt: "Мужская стрижка" },
  { src: "/photos/work_07.jpg", alt: "Свадебный образ" },
  { src: "/photos/work_08.jpg", alt: "Вечерний образ" },
  { src: "/photos/work_09.jpg", alt: "Дневной макияж" },
  { src: "/photos/work_10.jpg", alt: "Маникюр красный" },
  { src: "/photos/work_11.jpg", alt: "Работа мастера" },
  { src: "/photos/work_12.jpg", alt: "Работа мастера" },
  { src: "/photos/work_13.jpg", alt: "Объёмные волны" },
  { src: "/photos/work_14.jpg", alt: "Вечерняя укладка" },
  { src: "/photos/work_15.jpg", alt: "Педикюр" },
  { src: "/photos/work_16.jpg", alt: "Блонд волны" },
  { src: "/photos/work_17.jpg", alt: "Шоколадный цвет" },
  { src: "/photos/work_18.jpg", alt: "Тёмные волны" },
  { src: "/photos/work_19.jpg", alt: "Укладка" },
  { src: "/photos/work_20.jpg", alt: "Маникюр бордо" },
  { src: "/photos/work_21.jpg", alt: "Мужская стрижка" },
  { src: "/photos/work_22.jpg", alt: "Свадебная укладка" },
  { src: "/photos/work_23.jpg", alt: "Работа мастера" },
  { src: "/photos/work_24.jpg", alt: "Работа мастера" },
  { src: "/photos/work_25.jpg", alt: "Работа мастера" },
  { src: "/photos/work_26.jpg", alt: "Работа мастера" },
];

const products = [
  {
    name: "OI Shampoo",
    brand: "Davines",
    price: "2 100 ₽",
    img: "https://world.davines.com/cdn/shop/files/Davines-76004-oi-shampoo-280ml-8004608247630-1_1600x.jpg?v=1754388732",
    desc: "Питательный шампунь с маслом Roucou",
  },
  {
    name: "Argan Oil Shampoo",
    brand: "Nashi",
    price: "1 850 ₽",
    img: "https://nashiargan.com/wp-content/uploads/sites/1/2023/06/Hair-Shampoo-200500.png",
    desc: "Шампунь с аргановым маслом для блеска",
  },
  {
    name: "Blowout Cream",
    brand: "QiQi",
    price: "1 650 ₽",
    img: "https://cdn.sanity.io/images/fht7z898/production/a63546c123e9573f74131a40f588d567eee3ea7a-1920x1920.png?w=600&h=600&q=75&fit=crop&auto=format",
    desc: "Крем для укладки с термозащитой",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f4f1ea]">
      <Header />

      {/* HERO — video */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0b0a09]">
        <video
          autoPlay muted loop playsInline
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
          src="/photos/hero_video.mp4"
          style={{ objectPosition: "center center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/25 to-black/65" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p
            className="text-[#6b6560] text-[10px] tracking-[0.4em] uppercase mb-7 opacity-0 animate-fade-up font-medium"
            style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}
          >
            Краснодар · ул. Гимназическая, 65
          </p>
          <h1
            className="text-5xl md:text-7xl lg:text-8xl text-white leading-[1.05] mb-7 opacity-0 animate-fade-up font-light"
            style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
          >
            Открой себя
            <br />
            <span className="text-[#f4f1ea]/70 font-extralight">вместе с Place</span>
          </h1>
          <p
            className="text-[#f4f1ea]/60 text-[10px] tracking-[0.25em] uppercase max-w-xs mx-auto mb-10 leading-relaxed opacity-0 animate-fade-up font-medium"
            style={{ animationDelay: "0.7s", animationFillMode: "forwards" }}
          >
            Мы за принятие и любовь к себе, подчёркивая вашу уникальность
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-up"
            style={{ animationDelay: "0.9s", animationFillMode: "forwards" }}
          >
            <a
              href="https://n562357.yclients.com/company/531431/personal/menu?o="
              target="_blank"
              rel="noopener noreferrer"
              className="px-9 py-4 bg-[#f4f1ea] text-[#0b0a09] text-[10px] tracking-[0.3em] uppercase font-semibold hover:bg-white transition-colors duration-300"
            >
              Записаться
            </a>
            <Link
              href="/services"
              className="px-9 py-4 border border-[#f4f1ea]/35 text-[#f4f1ea] text-[10px] tracking-[0.3em] uppercase hover:border-[#f4f1ea] transition-colors duration-300"
            >
              Наши услуги
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-35">
          <span className="text-white text-[9px] tracking-[0.4em] uppercase">Scroll</span>
          <div className="w-px h-10 bg-white/50" />
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-28 px-6 bg-[#f4f1ea]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="flex items-center gap-4 mb-3">
              <div className="w-8 h-px bg-[#6b6560]" />
              <span className="text-[9px] tracking-[0.4em] uppercase text-[#6b6560] font-semibold">Услуги</span>
            </div>
            <h2 className="text-5xl md:text-6xl text-[#0b0a09] mb-3">Всё для вашей красоты</h2>
            <p className="text-[#0b0a09]/50 max-w-md mb-14 text-sm leading-relaxed">
              Полный спектр бьюти-услуг в одном пространстве
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 100}>
                <div className="group bg-white overflow-hidden border border-[#eeebe4] hover:border-[#6b6560] hover:shadow-lg transition-all duration-400 flex flex-col h-full">
                  {/* Photo */}
                  <div className="relative overflow-hidden h-52 shrink-0">
                    <img src={s.img} alt={s.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <h3 className="absolute bottom-0 left-0 right-0 px-5 pb-4 text-base text-white font-medium leading-tight">{s.title}</h3>
                  </div>
                  {/* Body */}
                  <div className="p-5 flex flex-col flex-1">
                    <p className="text-xs text-[#0b0a09]/55 leading-relaxed mb-4 min-h-[3rem]">{s.desc}</p>
                    <div className="w-full h-px bg-[#eeebe4] mb-4" />
                    <ul className="space-y-2.5 flex-1">
                      {s.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-[#0b0a09]/65 leading-snug">
                          <span className="w-1 h-1 rounded-full bg-[#6b6560] mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="w-full h-px bg-[#eeebe4] mt-4 mb-4" />
                    <Link href="/services" className="text-[10px] tracking-[0.2em] uppercase text-[#6b6560] hover:text-[#0b0a09] transition-colors flex items-center gap-2 font-semibold">
                      Смотреть цены <span>→</span>
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="bg-[#6b6560] py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <ScrollReveal>
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-8 h-px bg-white/50" />
                <span className="text-[9px] tracking-[0.4em] uppercase text-white/55 font-semibold">О нас</span>
              </div>
              <h2 className="text-4xl md:text-5xl text-white leading-tight mb-6">
                Премиальный салон красоты<br />в Краснодаре
              </h2>
              <p className="text-white/70 text-sm leading-relaxed mb-4">
                Мы создали пространство, где каждый гость чувствует себя особенным и уходит с результатом, который превосходит ожидания.
              </p>
              <p className="text-white/70 text-sm leading-relaxed mb-8">
                Наши мастера — настоящие профессионалы, которые постоянно совершенствуют своё мастерство и следят за актуальными трендами.
              </p>
              <Link href="/about" className="inline-block text-[10px] tracking-[0.25em] uppercase px-7 py-3.5 border border-white text-white hover:bg-white hover:text-[#6b6560] transition-all duration-300 font-medium">
                Узнать больше
              </Link>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="grid grid-cols-2 gap-2">
              <img src="/photos/about_salon_01.jpg" alt="Салон Place.est21" className="w-full aspect-[4/5] object-cover object-top" />
              <img src="/photos/about_salon_02.jpg" alt="Продукция" className="w-full aspect-[4/5] object-cover object-top" />
              <img src="/photos/about_salon_03.jpg" alt="Интерьер" className="w-full aspect-[4/5] object-cover object-top" />
              <img src="/photos/about_salon_04.jpg" alt="Атмосфера" className="w-full aspect-[4/5] object-cover object-top" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-24 px-6 bg-[#0b0a09]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="flex items-center justify-between mb-12">
              <div>
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-8 h-px bg-[#6b6560]" />
                  <span className="text-[9px] tracking-[0.4em] uppercase text-[#6b6560] font-semibold">Работы</span>
                </div>
                <h2 className="text-4xl text-[#f4f1ea]">Наши работы</h2>
              </div>
              <a href="https://www.instagram.com/place.est21" target="_blank" rel="noopener noreferrer"
                className="hidden md:block text-[10px] tracking-[0.2em] uppercase text-[#f4f1ea]/35 hover:text-[#6b6560] transition-colors font-medium">
                Instagram →
              </a>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {galleryImages.map((img, i) => (
              <ScrollReveal key={img.src} delay={i * 80}>
                <div className="relative overflow-hidden group bg-[#1a1917] aspect-[4/5]">
                  <img src={img.src} alt={img.alt}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>


            {/* FRANCHISE */}
      <section className="relative py-28 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img src="/photos/franchise_hero.jpg" alt="Place.est21 франшиза" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <div className="flex items-center justify-center gap-4 mb-5">
              <div className="w-8 h-px bg-[#6b6560]" />
              <span className="text-[9px] tracking-[0.4em] uppercase text-[#6b6560] font-semibold">Франшиза</span>
              <div className="w-8 h-px bg-[#6b6560]" />
            </div>
            <h2 className="text-4xl md:text-6xl text-white mb-5">Открой своё место<br />вместе с нами</h2>
            <p className="text-white/60 text-sm leading-relaxed mb-9 max-w-xl mx-auto">
              1 действующий премиальный салон красоты в Краснодаре. Готовая бизнес-модель, обучение и полная поддержка на каждом этапе.
            </p>
            <Link href="/franchise" className="inline-block text-[10px] tracking-[0.3em] uppercase px-9 py-4 border border-[#f4f1ea]/45 text-[#f4f1ea] hover:bg-[#f4f1ea] hover:text-[#0b0a09] transition-all duration-300 font-medium">
              Узнать об условиях
            </Link>
          </ScrollReveal>
        </div>
      </section>


      {/* SHOP TEASER */}
      <section className="py-20 px-6 bg-[#eeebe4]">
        <div className="max-w-7xl mx-auto text-center">
          <ScrollReveal>
            <div className="flex items-center justify-center gap-4 mb-3">
              <div className="w-8 h-px bg-[#6b6560]" />
              <span className="text-[9px] tracking-[0.4em] uppercase text-[#6b6560] font-semibold">Магазин</span>
              <div className="w-8 h-px bg-[#6b6560]" />
            </div>
            <h2 className="text-4xl md:text-5xl text-[#0b0a09] mb-4">Бренды и продукты</h2>
            <p className="text-[#0b0a09]/55 text-sm mb-8 max-w-md mx-auto">
              Davines, Nashi Argan, QIQI, Maria Nila, Advante, Rebond, Eliokap, Tonka, Alex Kontier и другие
            </p>
            <Link
              href="/shop"
              className="inline-block text-[10px] tracking-[0.3em] uppercase px-9 py-4 bg-[#0b0a09] text-[#f4f1ea] hover:bg-[#6b6560] transition-colors duration-300 font-medium"
            >
              Перейти в магазин
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="py-20 px-6 bg-[#f4f1ea]">
        <div className="max-w-2xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl text-[#0b0a09] mb-5">Готовы к преображению?</h2>
            <p className="text-[#0b0a09]/50 text-sm mb-9">Без выходных с 10:00 до 20:00</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://t.me/Place_est2021" target="_blank" rel="noopener noreferrer"
                className="px-9 py-4 bg-[#0b0a09] text-[#f4f1ea] text-[10px] tracking-[0.3em] uppercase font-medium hover:bg-[#6b6560] transition-colors duration-300">
                Telegram
              </a>
              <a href="tel:+79181293935"
                className="px-9 py-4 border border-[#0b0a09] text-[#0b0a09] text-[10px] tracking-[0.3em] uppercase hover:bg-[#0b0a09] hover:text-[#f4f1ea] transition-all duration-300 font-medium">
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
