import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-[#0b0a09] text-[#f4f1ea]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Brand + logo */}
          <div className="md:col-span-1">
            <img src="/logo_white_new.png" alt="Pláce EST21" className="h-8 w-auto mb-5" />
            <p className="text-sm text-[#f4f1ea]/55 leading-relaxed max-w-[220px]">
              Мы за принятие и любовь к себе, подчёркивая вашу уникальность
            </p>
            <div className="flex gap-4 mt-6">
              <a href="https://t.me/Place_est2021" target="_blank" rel="noopener noreferrer"
                className="text-[10px] tracking-[0.2em] uppercase text-[#f4f1ea]/50 hover:text-[#6b6560] transition-colors">
                Telegram
              </a>
              <a href="https://www.instagram.com/place.est21" target="_blank" rel="noopener noreferrer"
                className="text-[10px] tracking-[0.2em] uppercase text-[#f4f1ea]/50 hover:text-[#6b6560] transition-colors">
                Instagram
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-[10px] tracking-[0.25em] uppercase text-[#f4f1ea]/35 mb-5 font-medium">Навигация</h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Главная" },
                { href: "/about", label: "О нас" },
                { href: "/services", label: "Услуги и цены" },
                { href: "/shop", label: "Магазин" },
                  { href: "/franchise", label: "Франшиза" },
                { href: "/contacts", label: "Контакты" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-[#f4f1ea]/65 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[10px] tracking-[0.25em] uppercase text-[#f4f1ea]/35 mb-5 font-medium">Услуги</h4>
            <ul className="space-y-3">
              {["Парикмахерский зал", "Маникюр / Педикюр", "Брови / Ресницы", "Укладки / Макияж"].map((s) => (
                <li key={s}>
                  <Link href="/services" className="text-sm text-[#f4f1ea]/65 hover:text-white transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-[10px] tracking-[0.25em] uppercase text-[#f4f1ea]/35 mb-5 font-medium">Контакты</h4>
            <ul className="space-y-3 text-sm text-[#f4f1ea]/65">
              <li>Краснодар, ул. Гимназическая, 65</li>
              <li>
                <a href="tel:+79181293935" className="hover:text-white transition-colors">+7(918)129 39 35</a>
              </li>
              <li>Без выходных, 10:00–20:00</li>
            </ul>
            <a
              href="https://n562357.yclients.com/company/531431/personal/menu?o="
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-[10px] tracking-[0.2em] uppercase px-5 py-3 border border-[#6b6560] text-[#6b6560] hover:bg-[#6b6560] hover:text-white transition-all duration-300"
            >
              Записаться
            </a>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3 text-[10px] text-[#f4f1ea]/25 tracking-wide">
          <span>© 2026 ИП Абдуллаева Эльвина Шаиговна · ИНН 591156578738</span>
          <Link href="/privacy" className="hover:text-[#f4f1ea]/50 transition-colors">Политика конфиденциальности</Link>
        </div>
      </div>
    </footer>
  );
}
