# Place.est21 — Website Outline

## Brand Identity
- **Name:** Place.est21
- **Tagline:** "Открой себя вместе с Place.est21"
- **Values:** Принятие, любовь к себе, уникальность
- **Location:** Краснодар, ул. Гимназическая, 65
- **Phone:** +7(918)129 39 35
- **Hours:** Без выходных, 10:00–20:00
- **Socials:** Telegram, Instagram
- **Owner:** ИП Абдуллаева Эльвина Шаиговна, ИНН 591156578738

## Color Palette
```css
--color-black: #000000;       /* primary background (hero) */
--color-cream: #f8f2ea;       /* warm off-white background */
--color-forest: #707f66;      /* dark forest green (footer, accents) */
--color-dark: #0e1111;        /* near black text */
--color-sand: #e5e3df;        /* light sand */
--color-white: #ffffff;       /* white */
```

## Typography
- **Display/Logo:** Noto Serif Display — for headings and logo text
- **Body:** Manrope — clean, modern, readable
- Loaded via Google Fonts

## Pages / Sections

### 1. Home (/)
- **Hero:** Full-screen black bg, large serif headline "Открой себя вместе с Place.est21", tagline, CTA button "Записаться"
- **Services section:** 4 cards on cream bg — Парикмахерский зал / Маникюр & Педикюр / Брови & Ресницы / (overview card). With icons and brief descriptions. Link to price list
- **About section:** Photo + text block on forest green. "Мы за принятие и любовь к себе"
- **Gallery:** Masonry-style image gallery, 6 photos (work photos)
- **Products teaser:** 3 featured products from shop, CTA to shop
- **Booking section:** CTA strip on dark bg
- **Map + Contacts:** Embedded Yandex map + contact details

### 2. About (/about)
- Studio story, team, values
- Photo collage

### 3. Services + Price List (/services)
- Accordion/tabs for: Парикмахерский зал / Маникюр / Педикюр / Брови / Ресницы
- Prices listed in each category

### 4. Shop (/shop)
- Product grid with filters (Davines / Nashi / QiQi / Все)
- Each product card: image, brand, name, price, "Заказать" button
- Modal/drawer with product detail and order form (name, phone, WhatsApp)
- ~15 products across 3 brands

### 5. Franchise (/franchise)
- Hero with headline "Стань частью Place.est21"
- Why us: 4 value props (known brand, support, training, business model)
- Numbers: studios open, cities, years on market
- Steps: how to open franchise (3 steps)
- Investment: starting from X amount
- Application form: name, city, phone, message
- CTA

### 6. Contacts (/contacts)
- Full page with map, contact details, social links, hours

## Navigation
- Logo (left)
- О нас / Услуги / Магазин / Франшиза / Контакты (center)
- Записаться (right, button)
- Sticky header with blur backdrop

## Motion
- Hero text fade-in with stagger on load
- Section reveals on scroll (Intersection Observer)
- Product cards hover lift effect
- Smooth page transitions

## Components
- Header (sticky, blur)
- Footer (forest green bg, logo, links, contacts, legal)
- ServiceCard
- ProductCard + ProductModal
- PriceAccordion
- BookingCTA
- ContactForm
- FranchiseForm
