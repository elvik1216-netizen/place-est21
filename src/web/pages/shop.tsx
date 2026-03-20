import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";

const TG = "https://t.me/Place_est2021";

type Brand = {
  name: string;
  category: string;
  desc: string;
  img: string;
};

const brands: Brand[] = [
  // ── УХОД ЗА ВОЛОСАМИ ──────────────────────────────────────────
  {
    name: "Davines®",
    category: "Уход за волосами",
    desc: "Итальянский премиум-бренд с 40-летней историей. Работает на принципах устойчивого развития: каждый продукт сертифицирован B Corp. Линейки OI, MOMO, LOVE, NOUNOU и другие решают задачи питания, разглаживания, объёма и защиты цвета с доказанной эффективностью.",
    img: "/photos/brand_davines.jpg",
  },
  {
    name: "nashi ARGAN",
    category: "Уход за волосами",
    desc: "Итальянский бренд, в основе которого — органическое аргановое масло из Марокко. Каждый продукт питает, восстанавливает и защищает волос от корня до кончика. Подходит для всех типов волос, в том числе окрашенных и химически обработанных.",
    img: "/photos/brand_nashi.jpg",
  },
  {
    name: "QIQI®",
    category: "Уход за волосами",
    desc: "Австралийский профессиональный бренд с уникальной технологией контроля волос. Системы «Базовый», «Умеренный» и «Тотальный контроль» позволяют работать с любой текстурой — от тонких до густых, кудрявых волос. Продукты полностью заменяют кератин без агрессивной химии.",
    img: "/photos/brand_qiqi.jpg",
  },
  {
    name: "ADVANTE",
    category: "Уход за волосами",
    desc: "Японский профессиональный бренд на основе молочного протеина и комплекса аминокислот. Made in Japan. Advante Milk Treatment — культовое средство для мгновенного восстановления структуры волоса. Идеально после окрашивания, осветления и термического воздействия.",
    img: "/photos/brand_advante.jpg",
  },
  {
    name: "re:BOND",
    category: "Уход за волосами",
    img_override: "/photos/brand_rebond.jpg",
    desc: "Инновационная система восстановления волос нового поколения на основе технологии Bond³. Укрепляет разорванные дисульфидные связи внутри волоса, возвращая прочность и эластичность. Применяется как домашний уход и как профессиональная добавка к химическим процедурам.",
    img: "/photos/brand_rebond.jpg",
  },
  {
    name: "ELIOKAP Top Level",
    category: "Уход за волосами",
    desc: "Итальянский космецевтический бренд, специализирующийся на трихологии. Линейка Top Level разработана для профилактики и лечения выпадения волос, восстановления кожи головы и стимуляции роста. Используется в профессиональных салонах и клиниках по всей Европе.",
    img: "/photos/brand_eliokap.jpg",
  },
  {
    name: "Maria Nila®",
    category: "Уход за волосами",
    desc: "Шведский бренд, 100% веганский и cruelty-free с момента основания. Знаменит линейкой Colour Refresh — оттеночными масками, которые освежают цвет между визитами к мастеру. Линейки Structure Repair и Luminous Colour — для восстановления и защиты окрашенных волос.",
    img: "/photos/brand_marianila.jpg",
  },
  // ── УХОД ЗА КОЖЕЙ ─────────────────────────────────────────────
  {
    name: "BIODANCE",
    category: "Уход за кожей",
    desc: "Корейский бренд-сенсация, покоривший мировые бьюти-чарты. Флагманский продукт Bio-Collagen Real Deep Mask — маска-плёнка с коллагеном морского происхождения. Обеспечивает интенсивное увлажнение, лифтинг и сияние уже после первого применения.",
    img: "https://biodance.com/cdn/shop/files/CollagenGelTonerPads_HeroImage.jpg?v=1748489706&width=1200",
  },
  {
    name: "CELLBN",
    category: "Уход за кожей",
    desc: "Корейский профессиональный бренд для проблемной кожи. Средства на основе галактомицеса и ниацинамида выравнивают тон, сужают поры и борются с постакне. Клинически проверенные формулы без парабенов и искусственных отдушек.",
    img: "/photos/brand_cellbn.jpg",
  },
  // ── МАКИЯЖ ────────────────────────────────────────────────────
  {
    name: "RARE Paris®",
    category: "Уход за кожей",
    desc: "Французский бренд профессиональной косметики из Парижа. Продуманные формулы на основе гиалуроновой кислоты, сквалана и растительных экстрактов. Линейки Élixir Intense и Exception Rosée обеспечивают питание, регенерацию и сияние кожи в лучших традициях французской бьюти-школы.",
    img: "/photos/brand_rare_paris.jpg",
  },
  {
    name: "LUVU Beauty",
    category: "Макияж",
    desc: "Стильная косметика для создания лёгких, естественных образов. Лёгкие текстуры, натуральные оттенки и удобный формат для ежедневного использования. Для тех, кто ценит простоту и эффективность в одном флаконе.",
    img: "/photos/brand_luvu.jpg",
  },
  // ── АРОМАТЫ ───────────────────────────────────────────────────
  {
    name: "Philosophy by Alex Kontier",
    category: "Уход за волосами",
    desc: "Российский бренд стилиста Алекса Контье. Авторские парфюмированные спреи для волос — лёгкое облако аромата на весь день. Cherry Girl, Saffron Grey Amber, Magic Wood и другие — для тех, кто хочет, чтобы волосы пахли безупречно.",
    img: "/photos/brand_alex.jpg",
  },
  {
    name: "LF Lab Fragrance",
    category: "Ароматы",
    desc: "Российский нишевый парфюмерный бренд LF. Lab Fragrance. Авторские ароматы в строгом минималистичном флаконе: Adventurer, Ambroxan, Spicy Leather, Secret и другие. Каждый аромат — это история, рассказанная через нотки. Для тех, кто ценит характер и индивидуальность.",
    img: "/photos/brand_lab.jpg",
  },
  // ── УХОД ЗА ТЕЛОМ ─────────────────────────────────────────────
  {
    name: "Tonka Perfumes Moscow",
    category: "Уход за телом",
    desc: "Tonka Perfumes Moscow — российский бренд парфюмированной косметики для тела. Лосьоны, гели для душа, мыло и кремы для рук в коллекциях Yuzhnaya Kozha, Space, Amsterdam. Нежные текстуры, стойкие ароматы и ощущение настоящего ухода после каждого использования.",
    img: "/photos/brand_tonka.jpg",
  },
  // ── АКСЕССУАРЫ ────────────────────────────────────────────────
  {
    name: "Аксессуары",
    category: "Аксессуары",
    desc: "Серьги, подвески, кольца и аксессуары для волос — последний штрих к безупречному образу. Заколки, невидимки, ободки и цепочки для волос, которые превращают простую укладку в произведение искусства. Подбираем под ваш стиль индивидуально.",
    img: "/photos/brand_accessories.jpg",
  },
];

const categories = [
  "Все",
  "Уход за волосами",
  "Уход за кожей",
  "Макияж",
  "Ароматы",
  "Уход за телом",
  "Аксессуары",
];

export default function ShopPage() {
  const [filter, setFilter] = useState("Все");
  const filtered = filter === "Все" ? brands : brands.filter(b => b.category === filter);

  return (
    <div className="min-h-screen bg-[#f4f1ea]">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 bg-[#0b0a09]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-px bg-[#6b6560]" />
            <span className="text-[9px] tracking-[0.4em] uppercase text-[#6b6560] font-semibold">Магазин</span>
          </div>
          <h1 className="text-5xl md:text-7xl text-[#f4f1ea] leading-tight max-w-2xl">Бренды и продукты</h1>
          <p className="text-[#f4f1ea]/45 mt-4 text-sm max-w-lg">
            Только бренды, которым мы доверяем и с которыми работаем каждый день
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 px-6 bg-[#eeebe4] border-b border-[#dedad3]">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 justify-center">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 text-[10px] tracking-[0.15em] uppercase font-medium transition-all duration-200
                ${filter === cat
                  ? "bg-[#0b0a09] text-[#f4f1ea]"
                  : "border border-[#dedad3] text-[#0b0a09]/60 hover:border-[#0b0a09] hover:text-[#0b0a09]"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((brand, i) => (
              <ScrollReveal key={brand.name} delay={i * 50}>
                <div className="group bg-white border border-[#dedad3] overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
                  {/* Photo */}
                  <div className="relative overflow-hidden bg-[#f4f1ea] aspect-square flex items-center justify-center p-5">
                    <img
                      src={brand.img}
                      alt={brand.name}
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 text-[8px] tracking-widest uppercase bg-[#6b6560] text-white px-2 py-1 font-medium">
                      {brand.category}
                    </span>
                  </div>
                  {/* Info */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-lg text-[#0b0a09] mb-2">{brand.name}</h3>
                    <p className="text-xs text-[#0b0a09]/55 leading-relaxed flex-1 mb-5">{brand.desc}</p>
                    <a
                      href={TG}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full text-center py-3 bg-[#0b0a09] text-[#f4f1ea] text-[10px] tracking-[0.25em] uppercase font-medium hover:bg-[#6b6560] transition-colors duration-300"
                    >
                      Заказать
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-[#0b0a09]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl text-[#f4f1ea] mb-4">Есть вопросы по продуктам?</h2>
          <p className="text-[#f4f1ea]/50 text-sm mb-8">Напишите нам в Telegram — подберём подходящее средство лично для вас</p>
          <a
            href={TG}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 border border-[#f4f1ea]/40 text-[#f4f1ea] text-[10px] tracking-[0.3em] uppercase font-medium hover:bg-[#f4f1ea] hover:text-[#0b0a09] transition-all duration-300"
          >
            Написать в Telegram
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
