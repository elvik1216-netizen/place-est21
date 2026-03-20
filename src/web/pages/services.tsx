import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";

const BOOKING_URL = "https://n562357.yclients.com/company/531431/personal/select-services?o=";

const categories = [
  {
    id: "coloring",
    label: "Окрашивание",
    items: [
      { name: "Консультация", time: "30 мин", price: "1 500 ₽" },
      { name: "Окрашивание корней", time: "3 ч", price: "8 000 – 13 000 ₽" },
      { name: "Окрашивание тон в тон (короткие)", time: "2 ч 30 мин", price: "9 000 – 11 000 ₽" },
      { name: "Окрашивание тон в тон (средние)", time: "3 ч", price: "12 000 – 13 000 ₽" },
      { name: "Окрашивание тон в тон (длинные)", time: "4 ч", price: "14 000 – 15 000 ₽" },
      { name: "Тонирование (короткие)", time: "2 ч", price: "8 000 – 10 000 ₽" },
      { name: "Тонирование (средние)", time: "2 ч", price: "10 000 – 12 000 ₽" },
      { name: "Тонирование (длинные)", time: "3 ч", price: "12 000 – 15 000 ₽" },
      { name: "Осветление (airtouch/shatush/babylights) + тонирование + уход (короткие)", time: "5 ч", price: "16 000 – 25 000 ₽" },
      { name: "Осветление + тонирование + уход (средние)", time: "6 ч", price: "20 000 – 28 000 ₽" },
      { name: "Осветление + тонирование + уход (длинные)", time: "8 ч", price: "25 000 – 40 000 ₽" },
      { name: "Частичное окрашивание", time: "2 ч 30 мин", price: "6 000 – 8 000 ₽" },
      { name: "Контуринг / Блики", time: "3 ч 30 мин", price: "10 000 – 14 000 ₽" },
      { name: "Выход из тёмного / Смывка", time: "9 ч", price: "25 000 – 45 000 ₽" },
      { name: "Мужской камуфляж седины", time: "1 ч", price: "4 000 ₽" },
      { name: "Камуфляж прикорневой зоны", time: "2 ч", price: "5 000 – 7 000 ₽" },
      { name: "Камуфлирование седины (короткие)", time: "2 ч", price: "8 000 – 10 000 ₽" },
      { name: "Камуфлирование седины (средние)", time: "2 ч 30 мин", price: "10 000 – 12 000 ₽" },
      { name: "Камуфлирование седины (длинные)", time: "1 ч", price: "12 000 – 15 000 ₽" },
    ],
  },
  {
    id: "haircuts",
    label: "Стрижки",
    items: [
      { name: "Стрижка женская (короткие)", time: "1 ч", price: "5 000 – 6 000 ₽" },
      { name: "Стрижка женская (средние)", time: "1 ч 30 мин", price: "5 500 – 6 500 ₽" },
      { name: "Стрижка женская (длинные)", time: "1 ч 30 мин", price: "6 000 – 7 500 ₽" },
      { name: "Мужская стрижка", time: "1 ч", price: "2 000 – 3 000 ₽" },
      { name: "Стрижка детская", time: "1 ч", price: "2 000 ₽" },
      { name: "Стрижка кончиков", time: "30 мин", price: "1 500 ₽" },
      { name: "Стрижка чёлки", time: "15 мин", price: "1 000 – 1 500 ₽" },
      { name: "Биозавивка", time: "4 ч", price: "12 000 – 30 000 ₽" },
      { name: "Консультация специалиста (биозавивка)", time: "30 мин", price: "1 500 ₽" },
    ],
  },
  {
    id: "styling",
    label: "Укладки и причёски",
    items: [
      { name: "Прическа (короткие)", time: "1 ч 30 мин", price: "5 000 – 5 500 ₽" },
      { name: "Прическа (средние)", time: "1 ч 30 мин", price: "5 500 – 6 000 ₽" },
      { name: "Прическа (длинные)", time: "2 ч", price: "6 000 – 7 000 ₽" },
      { name: "Свадебная прическа", time: "2 ч", price: "6 000 – 9 000 ₽" },
      { name: "Укладка на брашинг (короткие)", time: "1 ч", price: "3 500 – 4 500 ₽" },
      { name: "Укладка на брашинг (средние)", time: "1 ч", price: "4 000 – 5 000 ₽" },
      { name: "Укладка на брашинг (длинные)", time: "1 ч 30 мин", price: "5 000 – 6 000 ₽" },
      { name: "Укладка на горячие инструменты (короткие)", time: "1 ч", price: "4 000 – 5 000 ₽" },
      { name: "Укладка на горячие инструменты (средние)", time: "1 ч 30 мин", price: "4 500 – 5 500 ₽" },
      { name: "Укладка на горячие инструменты (длинные)", time: "1 ч 30 мин", price: "5 500 – 6 500 ₽" },
      { name: "Экспресс укладка (короткие)", time: "1 ч", price: "2 500 – 3 500 ₽" },
      { name: "Экспресс укладка (средние)", time: "1 ч", price: "3 000 – 4 000 ₽" },
      { name: "Экспресс укладка (длинные)", time: "1 ч", price: "4 000 – 5 000 ₽" },
      { name: "Мойка + сушка волос (короткие)", time: "1 ч", price: "3 000 ₽" },
      { name: "Мойка + сушка волос (средние)", time: "1 ч", price: "3 500 ₽" },
      { name: "Мойка + сушка волос (длинные)", time: "1 ч", price: "4 000 ₽" },
      { name: "Мойка + сушка волос (детские)", time: "1 ч", price: "1 500 ₽" },
      { name: "Плетение кос 1–2 шт (без мытья)", time: "30 мин", price: "1 500 ₽" },
      { name: "Плетение кос 3–6 шт (без мытья)", time: "1 ч", price: "3 000 ₽" },
      { name: "Прическа детская до 10 лет (без мытья)", time: "1 ч", price: "1 500 – 2 000 ₽" },
      { name: "Индивидуальное обучение укладкам", time: "3 ч", price: "10 000 ₽" },
    ],
  },
  {
    id: "hair-care",
    label: "Уходы для волос",
    items: [
      { name: "Оттеночный уход от Davines (короткие)", time: "1 ч", price: "6 000 ₽" },
      { name: "Оттеночный уход от Davines (средние)", time: "1 ч 30 мин", price: "6 500 ₽" },
      { name: "Оттеночный уход от Davines (длинные)", time: "2 ч", price: "7 000 ₽" },
      { name: "Уход ADVANTE (короткие)", time: "1 ч", price: "6 500 – 8 000 ₽" },
      { name: "Уход ADVANTE (средние)", time: "1 ч 30 мин", price: "8 500 – 10 000 ₽" },
      { name: "Уход ADVANTE (длинные)", time: "2 ч", price: "12 000 – 13 000 ₽" },
      { name: "Уход Davines Energizing (короткие)", time: "1 ч", price: "6 500 – 7 000 ₽" },
      { name: "Уход Davines Energizing (средние)", time: "1 ч 30 мин", price: "7 500 – 8 000 ₽" },
      { name: "Уход Davines Energizing (длинные)", time: "2 ч", price: "8 500 – 9 000 ₽" },
      { name: "Уход Nashi Argan (короткие)", time: "1 ч", price: "5 000 – 5 500 ₽" },
      { name: "Уход Nashi Argan (средние)", time: "1 ч 30 мин", price: "5 500 – 6 000 ₽" },
      { name: "Уход Nashi Argan (длинные)", time: "2 ч", price: "6 000 – 6 500 ₽" },
      { name: "Уход Nashi Filler Therapy (короткие)", time: "1 ч", price: "5 000 – 6 000 ₽" },
      { name: "Уход Nashi Filler Therapy (средние)", time: "1 ч 30 мин", price: "5 500 – 7 000 ₽" },
      { name: "Уход Nashi Filler Therapy (длинные)", time: "2 ч", price: "6 000 – 8 000 ₽" },
      { name: "Уход Nashi Molecular Repair PRO (короткие)", time: "1 ч 30 мин", price: "6 500 – 7 000 ₽" },
      { name: "Уход Nashi Molecular Repair PRO (средние)", time: "1 ч 30 мин", price: "7 500 – 8 000 ₽" },
      { name: "Уход Nashi Molecular Repair PRO (длинные)", time: "2 ч", price: "8 500 – 10 000 ₽" },
      { name: "Уход Nashi Kurl Identity (короткие)", time: "1 ч", price: "6 000 – 6 500 ₽" },
      { name: "Уход Nashi Kurl Identity (средние)", time: "1 ч 30 мин", price: "6 500 – 7 000 ₽" },
      { name: "Уход Nashi Kurl Identity (длинные)", time: "2 ч", price: "7 000 – 7 500 ₽" },
      { name: "Знакомство с QIQI", time: "1 ч 30 мин", price: "4 000 – 5 500 ₽" },
      { name: "Уход QIQI «Базовый контроль»", time: "2 ч 30 мин", price: "12 000 – 35 000 ₽" },
      { name: "Уход QIQI «Умеренный контроль»", time: "3 ч", price: "12 000 – 35 000 ₽" },
      { name: "Уход QIQI «Тотальный контроль»", time: "3 ч", price: "12 000 – 35 000 ₽" },
      { name: "Уход QIQI «Контроль и Дисциплина» для кудрявых волос", time: "1 ч 30 мин", price: "12 000 – 35 000 ₽" },
    ],
  },
  {
    id: "manicure",
    label: "Маникюр / Педикюр",
    items: [
      { name: "Маникюр классический", time: "1 ч", price: "1 900 ₽" },
      { name: "Пилочный маникюр", time: "1 ч", price: "2 700 ₽" },
      { name: "Японский маникюр", time: "1 ч", price: "2 700 ₽" },
      { name: "Маникюр + покрытие гель-лак", time: "2 ч", price: "3 100 – 3 400 ₽" },
      { name: "Маникюр + покрытие лаком", time: "1 ч 30 мин", price: "2 700 ₽" },
      { name: "Маникюр + покрытие гель-лак + дизайн", time: "2 ч 30 мин", price: "от 3 150 ₽" },
      { name: "Маникюр + покрытие лечебным лаком", time: "1 ч 30 мин", price: "2 500 ₽" },
      { name: "Маникюр + топ + база (прозрачный)", time: "1 ч 30 мин", price: "2 600 – 2 900 ₽" },
      { name: "Мужской маникюр классический", time: "1 ч", price: "2 200 ₽" },
      { name: "Детский маникюр", time: "30 мин", price: "1 000 ₽" },
      { name: "Наращивание ногтей (до 2 деления)", time: "3 ч", price: "от 3 800 ₽" },
      { name: "Наращивание ногтей (свыше 2 деления)", time: "4 ч", price: "от 4 000 ₽" },
      { name: "Коррекция ногтей", time: "2 ч", price: "3 600 – 3 900 ₽" },
      { name: "Покрытие гель-лак LUXIO/EMI/CHRISTINA FITZGERALD", time: "1 ч", price: "1 200 ₽" },
      { name: "Покрытие лак CHRISTINA FITZGERALD", time: "1 ч", price: "1 000 ₽" },
      { name: "Покрытие лаком", time: "30 мин", price: "800 ₽" },
      { name: "Покрытие лечебным лаком", time: "30 мин", price: "600 ₽" },
      { name: "Дизайн ногтей (1 ноготь)", time: "30 мин", price: "от 50 ₽" },
      { name: "Дизайн «Френч»", time: "30 мин", price: "600 ₽" },
      { name: "Снятие гель-лака", time: "30 мин", price: "300 ₽" },
      { name: "Снятие геля", time: "30 мин", price: "400 ₽" },
      { name: "Снятие лака", time: "30 мин", price: "200 ₽" },
      { name: "Ремонт ногтя", time: "30 мин", price: "300 ₽" },
      { name: "Укрепление ногтей", time: "30 мин", price: "600 ₽" },
      { name: "Подпил ногтей", time: "30 мин", price: "500 ₽" },
      { name: "Педикюр", time: "1 ч 30 мин", price: "2 500 ₽" },
      { name: "Педикюр + покрытие гель-лак", time: "2 ч", price: "3 700 – 4 000 ₽" },
      { name: "Педикюр + покрытие гель-лак + дизайн", time: "2 ч 30 мин", price: "от 3 750 ₽" },
      { name: "Педикюр + покрытие лаком", time: "1 ч 40 мин", price: "3 300 ₽" },
      { name: "Педикюр + покрытие лечебным лаком", time: "1 ч 30 мин", price: "3 100 ₽" },
      { name: "Педикюр пальцы + покрытие гель-лак", time: "1 ч 30 мин", price: "3 400 – 3 700 ₽" },
      { name: "Педикюр пальцы + покрытие лаком", time: "1 ч 30 мин", price: "3 000 ₽" },
      { name: "Обработка пальцев", time: "1 ч", price: "2 200 ₽" },
      { name: "Обработка пяток", time: "1 ч", price: "1 700 ₽" },
      { name: "Педикюр мужской", time: "1 ч 30 мин", price: "3 200 ₽" },
      { name: "Обработка пяток (мужская)", time: "1 ч", price: "2 000 ₽" },
    ],
  },
  {
    id: "spa",
    label: "СПА",
    items: [
      { name: "Уход от LaRic", time: "30 мин", price: "2 000 ₽" },
      { name: "Парафинотерапия с горячими полотенцами", time: "20 мин", price: "1 000 ₽" },
      { name: "Маска для рук CHRISTINA FITZGERALD", time: "30 мин", price: "1 500 ₽" },
      { name: "SPA перчатки", time: "30 мин", price: "800 ₽" },
      { name: "SPA носочки", time: "30 мин", price: "800 ₽" },
      { name: "SPA носочки авокадо", time: "1 ч", price: "600 ₽" },
      { name: "Перчатки EMI", time: "20 мин", price: "800 ₽" },
      { name: "Носки EMI", time: "20 мин", price: "800 ₽" },
      { name: "Уход EMI за кожей рук/ног", time: "20 мин", price: "800 ₽" },
      { name: "Скрабирование", time: "15 мин", price: "1 000 ₽" },
      { name: "Vitagel", time: "20 мин", price: "700 ₽" },
      { name: "Массаж", time: "15 мин", price: "500 ₽" },
    ],
  },
  {
    id: "brows",
    label: "Брови / Ресницы",
    items: [
      { name: "Коррекция бровей пинцет/воск", time: "30 мин", price: "1 100 – 1 400 ₽" },
      { name: "Воск LYCON", time: "15 мин", price: "300 ₽" },
      { name: "Тридинг", time: "30 мин", price: "700 ₽" },
      { name: "Прореживание бровей", time: "1 ч", price: "1 000 ₽" },
      { name: "Окрашивание бровей краска/хна", time: "1 ч", price: "1 300 – 1 600 ₽" },
      { name: "Осветление бровей", time: "1 ч", price: "1 600 – 1 900 ₽" },
      { name: "Долговременная укладка", time: "1 ч", price: "1 600 – 1 900 ₽" },
      { name: "Ботокс для бровей", time: "1 ч", price: "800 – 1 000 ₽" },
      { name: "Коррекция + окрашивание", time: "1 ч", price: "2 100 – 2 400 ₽" },
      { name: "Коррекция + долговременная укладка", time: "1 ч 30 мин", price: "2 100 – 2 400 ₽" },
      { name: "Окрашивание + долговременная укладка", time: "1 ч", price: "2 300 – 2 600 ₽" },
      { name: "Коррекция + окрашивание + долговременная укладка", time: "1 ч 30 мин", price: "2 800 – 3 100 ₽" },
      { name: "Уход Organic Brow", time: "1 ч", price: "1 600 – 1 900 ₽" },
      { name: "Уход Organic Brow + окрашивание", time: "1 ч 15 мин", price: "3 100 – 3 400 ₽" },
      { name: "Уход Organic Brow + коррекция", time: "1 ч 30 мин", price: "2 800 – 3 100 ₽" },
      { name: "Уход Organic Brow + окрашивание + коррекция", time: "1 ч", price: "3 600 – 3 900 ₽" },
      { name: "Мужская коррекция бровей", time: "40 мин", price: "1 800 – 2 200 ₽" },
      { name: "Окрашивание ресниц", time: "30 мин", price: "1 000 ₽" },
      { name: "Снятие ресниц", time: "30 мин", price: "1 000 ₽" },
      { name: "Ламинирование ресниц (окрашивание + ботокс)", time: "1 ч 30 мин", price: "3 600 – 4 200 ₽" },
    ],
  },
  {
    id: "makeup",
    label: "Укладки / Макияж",
    items: [
      { name: "Экспресс макияж (Nude)", time: "30 мин", price: "3 100 – 3 700 ₽" },
      { name: "Дневной макияж", time: "1 ч 15 мин", price: "4 100 – 4 700 ₽" },
      { name: "Вечерний макияж", time: "1 ч 30 мин", price: "4 600 – 5 200 ₽" },
      { name: "Свадебный макияж", time: "2 ч", price: "5 600 – 6 200 ₽" },
      { name: "Детский макияж", time: "1 ч", price: "2 000 – 2 200 ₽" },
      { name: "Экспресс уход (демакияж/маска/массаж)", time: "30 мин", price: "2 200 ₽" },
      { name: "Добавление ресниц", time: "15 мин", price: "500 ₽" },
      { name: "Выезд и сопровождение стилистов на мероприятие", time: "", price: "уточняйте у мастера" },
      { name: "Индивидуальное обучение и разбор косметички", time: "3 ч", price: "10 000 ₽" },
    ],
  },
];

export default function ServicesPage() {
  const [active, setActive] = useState("coloring");
  const current = categories.find((c) => c.id === active)!;

  return (
    <div className="min-h-screen bg-[#f4f1ea]">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 bg-[#0b0a09]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-px bg-[#6b6560]" />
            <span className="text-[9px] tracking-[0.4em] uppercase text-[#6b6560] font-semibold">Услуги и цены</span>
          </div>
          <h1 className="text-5xl md:text-7xl text-[#f4f1ea] leading-tight max-w-2xl">Прайс-лист</h1>
          <p className="text-[#f4f1ea]/45 mt-4 text-sm max-w-lg font-light">
            * Стоимость зависит от категории мастера, длины и густоты волос, сложности работы.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Tabs */}
          <ScrollReveal>
            <div className="flex flex-wrap gap-2 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActive(cat.id)}
                  className={`px-4 py-2.5 text-[10px] tracking-[0.15em] uppercase font-medium transition-all duration-200
                    ${active === cat.id
                      ? "bg-[#0b0a09] text-[#f4f1ea]"
                      : "border border-[#dedad3] text-[#0b0a09]/55 hover:border-[#0b0a09] hover:text-[#0b0a09]"}`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Price list */}
            <ScrollReveal className="lg:col-span-2">
              <div className="bg-white border border-[#eeebe4] overflow-hidden">
                <div className="bg-[#0b0a09] px-8 py-5">
                  <h2 className="text-xl text-[#f4f1ea]">{current.label}</h2>
                </div>
                <div className="divide-y divide-[#eeebe4]">
                  {current.items.map((item, i) => (
                    <div key={i} className="flex items-start justify-between px-8 py-3.5 hover:bg-[#f4f1ea] transition-colors gap-4">
                      <div className="flex-1">
                        <span className="text-sm text-[#0b0a09]/80">{item.name}</span>
                        {item.time && (
                          <span className="ml-2 text-xs text-[#0b0a09]/30">{item.time}</span>
                        )}
                      </div>
                      <span className="text-sm font-medium text-[#6b6560] whitespace-nowrap shrink-0">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Sidebar */}
            <ScrollReveal delay={150} className="flex flex-col gap-5">
              <div className="bg-[#6b6560] p-8 text-white">
                <h3 className="text-2xl mb-3">Записаться онлайн</h3>
                <p className="text-white/75 text-sm leading-relaxed mb-6">
                  Выберите мастера и удобное время прямо сейчас
                </p>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-[10px] tracking-[0.2em] uppercase px-6 py-3 bg-white text-[#6b6560] hover:bg-[#f4f1ea] transition-colors font-semibold"
                >
                  Записаться
                </a>
              </div>
              <div className="bg-white border border-[#eeebe4] p-8">
                <h4 className="text-xl text-[#0b0a09] mb-4">Мы работаем</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#0b0a09]/50">Часы работы</span>
                    <span className="font-medium text-[#0b0a09]">10:00 – 20:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#0b0a09]/50">Дни</span>
                    <span className="font-medium text-[#0b0a09]">Без выходных</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#0b0a09]/50">Адрес</span>
                    <span className="font-medium text-[#0b0a09] text-right">ул. Гимназическая, 65</span>
                  </div>
                </div>
              </div>
              <div className="bg-[#0b0a09] p-6">
                <p className="text-[#f4f1ea]/45 text-xs leading-relaxed">
                  * Стоимость зависит от категории мастера, длины и густоты волос, сложности работы. Точная стоимость уточняется при записи.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
