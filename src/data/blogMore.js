import { LayoutTemplate, Search, CreditCard, Users, ShieldCheck, AppWindow, Truck } from "lucide-react";

export const morePosts = [
  {
    slug: "telegram-mini-app-nima",
    date: "2026-12-14",
    icon: AppWindow,
    color: "from-sky-500 to-indigo-400",
    grad: ["#0ea5e9", "#818cf8"],
    tags: ["Telegram", "Mini App", "Biznes"],
    uz: {
      title: "Telegram Mini App nima va biznesingizga nima beradi?",
      excerpt: "Telegram Mini App qanday ishlaydi, oddiy botdan nimasi bilan farq qiladi, qaysi bizneslarga mos va yaratish narxi qanchadan boshlanadi.",
      read: "6 daqiqa",
      body: [
        {
          h: "Telegram Mini App nima?",
          p: [
            "Telegram Mini App — bu to'g'ridan-to'g'ri Telegram ilovasi ichida ochiladigan to'liq web-ilova. Foydalanuvchi brauzerga o'tmaydi, alohida dastur yuklab olmaydi va qayta ro'yxatdan o'tishga vaqt sarflamaydi.",
            "Tashqi ko'rinishi bo'yicha u zamonaviy mobil ilovaga o'xshaydi: katalog, filtrlar, savat, xarita va shaxsiy kabinet bitta oynada ishlaydi. Biz bunday yechimlarni ayniqsa mijozlari Telegram'da faol bo'lgan O'zbekiston bizneslari uchun quramiz.",
          ],
        },
        {
          h: "Oddiy Telegram botdan nimasi bilan farq qiladi?",
          p: [
            "Oddiy bot matnli xabarlar va tugmalar orqali bosqichma-bosqich muloqot qiladi. Bu ariza qabul qilish, avto-javob yoki qisqa so'rovnomalar uchun juda qulay, lekin katta katalogda mijoz ko'p tugma bosishga majbur bo'ladi.",
            "Mini App esa to'liq grafik interfeys beradi: mahsulot rasmlarini yonma-yon ko'rish, o'lcham yoki rang tanlash, savatni tahrirlash va to'lov qilish bir necha soniyada bajariladi. Natijada mijoz yo'li qisqaradi va buyurtma berish ancha osonlashadi.",
          ],
        },
        {
          h: "Biznesga qanday real foyda beradi?",
          p: [
            "Eng katta ustunlik — mijozni ilova o'rnatishga ko'ndirish shart emas. Telegram deyarli har bir mijozning telefonida bor, shuning uchun Mini App'ga havola yoki bot tugmasi orqali darhol kirish mumkin.",
            "Ikkinchi foyda — bot bilan birgalikda ishlash imkoniyati. Buyurtma holati, chegirma xabarnomalari va qayta aloqa to'g'ridan-to'g'ri Telegram chatiga boradi, bu esa mijoz bilan doimiy aloqani saqlab turadi.",
          ],
        },
        {
          h: "Qaysi bizneslar uchun eng mos?",
          p: [
            "Mini App ovqat yetkazib berish xizmatlari, kiyim va elektronika do'konlari, gul do'konlari hamda onlayn bron qilish talab etiladigan klinikalar va salonlar uchun juda qulay. Shuningdek, ichki korporativ tizimlar va mijoz kabinetlari uchun ham samarali ishlaydi.",
            "Agar mahsulotlaringiz soni kam bo'lsa yoki faqat mijozdan telefon raqami va savol olish kifoya qilsa, oddiy bot bilan boshlagan ma'qul. Biz loyiha boshida har doim biznesingizga qaysi format foydaliroq ekanini ochiq aytamiz.",
          ],
        },
        {
          h: "Yaratish narxi va qanday boshlash kerak?",
          p: [
            "Oddiy Telegram botlar $50 dan boshlanadi, murakkab botlar va ko'p sahifali tizimlar esa $150 dan boshlanadi. To'liq funksional Telegram Mini App narxi esa dizayn, to'lov tizimlari, admin panel va integratsiyalarga qarab kelishiladi.",
            "Loyihangizga Mini App kerakmi yoki oddiy bot yetarlimi, birga aniqlab olishimiz mumkin. Bepul maslahat va aniq hisob-kitob uchun Telegram'da @DevPro_admin ga yozing.",
          ],
        },
      ],
    },
    ru: {
      title: "Что такое Telegram Mini App и что он даёт бизнесу?",
      excerpt: "Как работает Telegram Mini App, чем отличается от обычного бота, какому бизнесу подходит и с чего начать разработку.",
      read: "6 минут",
      body: [
        {
          h: "Что такое Telegram Mini App?",
          p: [
            "Telegram Mini App — это полноценное веб-приложение, которое открывается прямо внутри Telegram. Клиенту не нужно переходить в браузер, скачивать отдельную программу или проходить долгую регистрацию.",
            "По виду и удобству оно напоминает мобильное приложение: каталог, фильтры, корзина, карта и личный кабинет работают в одном окне. Мы разрабатываем такие решения для компаний в Узбекистане, чья аудитория уже активно пользуется Telegram.",
          ],
        },
        {
          h: "Чем Mini App отличается от обычного бота?",
          p: [
            "Обычный бот общается сообщениями и кнопками шаг за шагом. Это отлично подходит для приёма заявок, автоответов и коротких сценариев, но в большом каталоге клиенту приходится нажимать слишком много кнопок.",
            "Mini App даёт полноценный графический интерфейс: карточки товаров с фото, выбор параметров, удобную корзину и быстрый переход к оплате. Путь клиента до заказа становится короче и понятнее.",
          ],
        },
        {
          h: "Какую реальную пользу получает бизнес?",
          p: [
            "Главный плюс — не нужно убеждать клиента скачивать отдельное приложение. Telegram уже стоит на телефоне большинства пользователей, поэтому открыть Mini App можно в один клик по ссылке или кнопке в боте.",
            "Второе преимущество — тесная связка с самим ботом. Уведомления о статусе заказа, акции и напоминания приходят прямо в чат Telegram, помогая удерживать связь с покупателем.",
          ],
        },
        {
          h: "Какому бизнесу это подходит лучше всего?",
          p: [
            "Mini App особенно удобен для доставки еды, магазинов одежды и техники, цветочных сервисов, а также клиник и салонов с онлайн-записью. Его также используют для личных кабинетов клиентов и внутренних рабочих инструментов.",
            "Если у вас небольшой список услуг и достаточно собрать контакты клиента, разумнее начать с простого бота. Перед стартом мы всегда честно оцениваем задачу и предлагаем формат без лишних затрат.",
          ],
        },
        {
          h: "Стоимость разработки и с чего начать?",
          p: [
            "Простые Telegram-боты у нас начинаются от $50, а сложные боты и многостраничные веб-решения — от $150. Стоимость полноценного Telegram Mini App рассчитывается индивидуально в зависимости от дизайна, оплат, админ-панели и интеграций.",
            "Если вы не уверены, нужен ли вам Mini App или достаточно классического бота, мы поможем разобраться на старте. Напишите в Telegram на @DevPro_admin для бесплатной консультации.",
          ],
        },
      ],
    },
    en: {
      title: "What is a Telegram Mini App and how does it help your business?",
      excerpt: "How Telegram Mini Apps work, how they differ from standard bots, which businesses benefit most, and how pricing is structured.",
      read: "6 min",
      body: [
        {
          h: "What is a Telegram Mini App?",
          p: [
            "A Telegram Mini App is a full web application that opens directly inside Telegram. Customers do not need to leave the messenger, install a separate app, or fill out long sign-up forms.",
            "It looks and feels like a modern mobile app, with product catalogs, filters, carts, maps, and user profiles running in one smooth interface. We build these apps for businesses whose customers already spend their day in Telegram.",
          ],
        },
        {
          h: "How is it different from a regular Telegram bot?",
          p: [
            "A regular bot relies on text messages and chat buttons step by step. That works well for lead capture, quick replies, and simple menus, but browsing a large catalog through chat buttons gets slow.",
            "A Mini App provides a rich visual interface where users compare items side by side, pick options, edit their cart, and check out in seconds. The buying path becomes shorter and far more intuitive.",
          ],
        },
        {
          h: "What practical benefits does it bring?",
          p: [
            "The biggest advantage is zero installation friction. Since Telegram is already on your customer's phone, they can open your storefront or booking screen instantly from a link or a bot button.",
            "Mini Apps also work hand in hand with your Telegram bot. Order updates, payment confirmations, and follow-up messages arrive right in the chat, keeping communication direct and effortless.",
          ],
        },
        {
          h: "Which businesses benefit most?",
          p: [
            "Mini Apps are a strong fit for food delivery, retail shops, flower delivery, clinics, salons, and any service with online booking. They are also useful for customer portals and internal company tools.",
            "If you only offer a few services and simply need to collect requests, a standard bot is usually enough. We always review your workflow first so you do not pay for complexity you do not need.",
          ],
        },
        {
          h: "Pricing and how to get started",
          p: [
            "Simple Telegram bots start from $50, while complex bots and multi-page web systems start from $150. Full-featured Telegram Mini Apps are scoped and priced individually based on design, payment integrations, and admin tools.",
            "We can help you decide whether a Mini App or a standard bot makes more sense for your stage. Message us on Telegram at @DevPro_admin for a free consultation.",
          ],
        },
      ],
    },
  },

  {
    slug: "landing-page-nima-narxi",
    date: "2026-12-14",
    icon: LayoutTemplate,
    color: "from-fuchsia-500 to-pink-400",
    grad: ["#d946ef", "#f472b6"],
    tags: ["Landing Page", "Web Sayt", "Narx"],
    uz: {
      title: "Landing page nima, kimga kerak va narxi qancha?",
      excerpt: "Bir sahifali sayt qanday ishlaydi, qaysi holatlarda eng yaxshi natija beradi, tayyorlash muddati va narxi haqida aniq ma'lumot.",
      read: "5 daqiqa",
      body: [
        {
          h: "Landing page nima?",
          p: [
            "Landing page — bu bitta aniq maqsadga qaratilgan bir sahifali web-sayt. Uning asosiy vazifasi tashrif buyuruvchini bitta harakatga olib kelish: ariza qoldirish, qo'ng'iroq qilish, Telegram'da yozish yoki bitta mahsulotga buyurtma berish.",
            "Ko'p sahifali saytdan farqli o'laroq, landing sahifada ortiqcha bo'limlar va chalg'ituvchi havolalar bo'lmaydi. Hamma ma'lumot — taklif, afzalliklar, ish jarayoni, tez-tez so'raladigan savollar va aloqa formasi — mantiqiy ketma-ketlikda bitta sahifada joylashadi.",
          ],
        },
        {
          h: "Landing page kimga kerak?",
          p: [
            "Agar siz bitta xizmatni, kursni, tadbirni yoki alohida mahsulotni reklama qilayotgan bo'lsangiz, landing page eng samarali tanlovdir. Instagram, Telegram kanallari yoki Google reklamasidan kelgan foydalanuvchi kerakli ma'lumotni darhol ko'radi.",
            "Shuningdek, yangi biznes g'oyani tezda sinab ko'rmoqchi bo'lgan tadbirkorlar uchun ham qulay. Katta saytga darhol katta byudjet sarflamasdan, bozor talabini real arizalar orqali tekshirish mumkin.",
          ],
        },
        {
          h: "Yaxshi landing sahifada nimalar bo'lishi shart?",
          p: [
            "Birinchi ekrandayoq siz nima taklif qilayotganingiz va mijoz qanday foyda olishi tushunarli bo'lishi kerak. Undan keyin xizmat tafsilotlari, real ish namunalari, narx yoki ish bosqichlari hamda ishonch uyg'otuvchi javoblar joylashadi.",
            "Texnik tomondan esa sahifa telefonda tez ochilishi, matnlari qulay o'qilishi va ariza formasi Telegram yoki CRM'ga uzluksiz ulanishi muhim. Sekin yuklanadigan yoki telefonda buzilib ko'rinadigan sahifa reklama byudjetini behuda sarflaydi.",
          ],
        },
        {
          h: "Qachon ko'p sahifali sayt afzalroq?",
          p: [
            "Agar kompaniyangiz bir nechta yo'nalishda ishlasa, katta mahsulot katalogiga ega bo'lsa yoki Google qidiruvidan ko'p kalit so'zlar bo'yicha doimiy mijoz olishni istasa, ko'p sahifali sayt kerak bo'ladi.",
            "Landing page esa aniq bitta taklifni tez sotish va reklamadan kelgan trafikni arizaga aylantirish uchun kuchli. Ko'p mijozlarimiz avval landing page bilan boshlab, biznes o'sgach uni to'liq saytga kengaytiradi.",
          ],
        },
        {
          h: "Landing page narxi va muddati",
          p: [
            "Bizda landing page yaratish $50 dan boshlanadi, ko'p sahifali saytlar esa $150 dan boshlanadi, yirik va maxsus loyihalar narxi esa kelishiladi. Oddiy landing odatda bir necha kunda tayyor bo'ladi, murakkab dizayn va qo'shimcha integratsiyalar bo'lsa muddat kelishib olinadi.",
            "Biznesingiz uchun qanday tuzilma va dizayn mos kelishini birga muhokama qilishimiz mumkin. Bepul maslahat olish uchun Telegram'da @DevPro_admin ga murojaat qiling.",
          ],
        },
      ],
    },
    ru: {
      title: "Что такое лендинг, кому он нужен и сколько стоит?",
      excerpt: "Как устроена одностраничная посадочная страница, когда она работает лучше многостраничного сайта, сроки и стоимость разработки.",
      read: "5 минут",
      body: [
        {
          h: "Что такое landing page?",
          p: [
            "Landing page (лендинг) — это одностраничный сайт, созданный под одну конкретную цель. Его задача — привести посетителя к целевому действию: оставить заявку, позвонить, написать в Telegram или оформить заказ.",
            "В отличие от многостраничного сайта, на лендинге нет лишних разделов, которые уводят внимание. Предложение, преимущества, этапы работы, ответы на частые вопросы и форма связи выстроены в логичной последовательности на одной странице.",
          ],
        },
        {
          h: "Кому подходит лендинг?",
          p: [
            "Если вы продвигаете одну услугу, курс, мероприятие или конкретный товар, лендинг — самый практичный вариант. Пользователь из рекламы в Instagram, Telegram или Google сразу видит суть предложения и способ связи.",
            "Также одностраничник удобен для быстрого запуска и проверки новой идеи. Вы получаете рабочую площадку для приёма заявок без долгой разработки и крупных вложений на старте.",
          ],
        },
        {
          h: "Что должно быть на сильном лендинге?",
          p: [
            "Уже на первом экране должно быть понятно, что именно вы предлагаете и какую задачу клиента решаете. Далее следуют детали услуги, примеры работ, понятные условия и блок с ответами на частые сомнения.",
            "Технически важны высокая скорость загрузки, корректное отображение на смартфонах и надёжная отправка заявок в Telegram или CRM. Если страница тормозит на мобильном, рекламный бюджет уходит впустую.",
          ],
        },
        {
          h: "Когда лучше выбрать многостраничный сайт?",
          p: [
            "Если у компании несколько разных направлений, большой каталог товаров или цель — продвигаться в Google по множеству поисковых запросов, нужен многостраничный сайт.",
            "Лендинг лучше работает под конкретное предложение и рекламный трафик. Многие наши клиенты начинают с лендинга, а по мере роста бизнеса расширяют его до полноценного сайта.",
          ],
        },
        {
          h: "Цена и сроки создания лендинга",
          p: [
            "Разработка landing page у нас начинается от $50, многостраничные сайты — от $150, а крупные нестандартные проекты обсуждаются индивидуально. Базовый лендинг обычно готов за несколько дней, более сложные варианты — по согласованному графику.",
            "Мы поможем подобрать структуру страницы под вашу нишу и подключим приём заявок. Напишите в Telegram на @DevPro_admin, чтобы получить бесплатную консультацию.",
          ],
        },
      ],
    },
    en: {
      title: "What is a landing page, who needs one, and how much does it cost?",
      excerpt: "How a single-page website works, when it outperforms a full site, what makes it convert, and realistic pricing and timelines.",
      read: "5 min",
      body: [
        {
          h: "What is a landing page?",
          p: [
            "A landing page is a focused single-page website built around one clear goal. Its job is to guide visitors toward a single action, such as submitting a form, calling your team, messaging on Telegram, or ordering a specific offer.",
            "Unlike a multi-page corporate site, a landing page avoids extra menus that pull attention away. Your value proposition, key benefits, process, common questions, and contact form flow in one logical sequence.",
          ],
        },
        {
          h: "Who needs a landing page?",
          p: [
            "If you are promoting one service, a course, an event, or a flagship product, a landing page is usually the most effective tool. Visitors arriving from Instagram, Telegram channels, or Google Ads immediately see what you offer and how to reach you.",
            "It is also ideal for testing a new business idea quickly. You can start collecting real leads without committing to a large multi-page build right away.",
          ],
        },
        {
          h: "What makes a landing page work well?",
          p: [
            "Your first screen must explain what you do and who it is for in plain language. Below that, visitors expect clear details, proof of work, straightforward steps, and direct answers to common questions.",
            "On the technical side, fast loading, clean mobile layout, and instant lead delivery to Telegram or your CRM are essential. A slow or broken mobile page wastes your ad spend before visitors even read your offer.",
          ],
        },
        {
          h: "When is a multi-page website better?",
          p: [
            "If your business covers multiple service lines, carries a large product catalog, or wants to rank on Google across many search topics, a multi-page website is the stronger foundation.",
            "A landing page shines when you want focused messaging for a single campaign or offer. Many of our clients launch with a landing page first and expand into a full website as demand grows.",
          ],
        },
        {
          h: "Landing page pricing and timeline",
          p: [
            "Our landing pages start from $50, multi-page websites start from $150, and larger custom projects are scoped individually. A straightforward landing page is usually ready in a few days, depending on content and integrations.",
            "If you want to plan the right structure for your offer, we are happy to help. Message us on Telegram at @DevPro_admin for a free consultation.",
          ],
        },
      ],
    },
  },

  {
    slug: "saytni-google-da-chiqarish-seo",
    date: "2026-12-14",
    icon: Search,
    color: "from-emerald-500 to-green-400",
    grad: ["#10b981", "#4ade80"],
    tags: ["SEO", "Google", "Web Sayt"],
    uz: {
      title: "Saytni Google qidiruvida birinchi sahifaga chiqarish: SEO asoslari",
      excerpt: "O'zbekiston bizneslari uchun SEO nima, Google saytlarni qanday baholaydi va qidiruvda yuqoriga chiqish uchun qaysi amaliy qadamlar kerak.",
      read: "6 daqiqa",
      body: [
        {
          h: "Saytni Google birinchi sahifasiga qanday chiqarish mumkin?",
          p: [
            "Saytni Google qidiruvida yuqoriga chiqarish uchun uchta asosiy narsa birga ishlashi kerak: texnik jihatdan toza va tez sayt, mijozlar qidirayotgan savollarga aniq javob beruvchi kontent va saytning ishonchliligi.",
            "SEO (Search Engine Optimization) — bu bir martalik tugma emas, balki saytni qidiruv tizimlari va foydalanuvchilar uchun qulay qilish jarayoni. To'g'ri yo'lga qo'yilgan SEO reklama o'chirilganda ham saytga barqaror mijoz olib keladi.",
          ],
        },
        {
          h: "O'zbekiston bozorida SEO ning o'ziga xos jihatlari",
          p: [
            "O'zbekistonda mijozlar ko'pincha bitta xizmatni ham o'zbek lotinida, ham rus tilida qidiradi. Shuning uchun ikki yoki uch tilli sayt qilish, har bir til uchun alohida sarlavha va matn yozish qamrovni sezilarli oshiradi.",
            "Mahalliy qidiruvda shahar va hudud nomlari ham muhim rol o'ynaydi. Toshkent yoki boshqa viloyatlardagi bizneslar uchun Google Business Profile ni to'ldirish va saytda aniq manzil hamda aloqa ma'lumotlarini ko'rsatish katta foyda beradi.",
          ],
        },
        {
          h: "Texnik SEO: sayt poydevori",
          p: [
            "Google avvalo saytingizni to'g'ri o'qiy olishi kerak. Buning uchun toza URL manzillar, har bir sahifa uchun noyob title va meta description, sitemap.xml, robots.txt hamda HTTPS xavfsizlik sertifikati shart.",
            "Yuklanish tezligi va mobil moslik ham hal qiluvchi ahamiyatga ega. O'zbekistonda aksariyat foydalanuvchilar telefon orqali qidiradi, shuning uchun og'ir rasmlar va sekin shablonlar saytni pastga tushiradi.",
          ],
        },
        {
          h: "Kontent va kalit so'zlar bilan ishlash",
          p: [
            "Foydalanuvchi Google'ga yozadigan real savollarni aniqlang va har bir muhim mavzu uchun alohida sahifa yoki blog maqolasi yarating. Matn qidiruv roboti uchun emas, balki mijozning muammosini tushunarli hal qilish uchun yozilishi kerak.",
            "Kalit so'zlarni matnga sun'iy ravishda qayta-qayta tiqish aks ta'sir beradi. Aniq sarlavhalar (H1, H2), qisqa xulosalar va tez-tez so'raladigan savollar bo'limi Google ga sahifa mazmunini aniq tushunishga yordam beradi.",
          ],
        },
        {
          h: "Natija qachon ko'rinadi va biz qanday yordam beramiz?",
          p: [
            "SEO darhol ertasi kuni natija beradigan reklama emas; barqaror o'sish odatda bir necha haftadan bir necha oygacha vaqt oladi. Lekin poydevor boshidan to'g'ri qurilsa, har bir yangi sahifa saytingiz kuchini oshirib boradi.",
            "Biz quradigan ko'p sahifali saytlar ($150 dan) va landing sahifalar ($50 dan) boshidanoq SEO talablariga mos qilib tayyorlanadi, mavjud saytingizni ham tahlil qilib bera olamiz. Bepul maslahat uchun Telegram'da @DevPro_admin ga yozing.",
          ],
        },
      ],
    },
    ru: {
      title: "Как вывести сайт в топ Google: основы SEO для бизнеса в Узбекистане",
      excerpt: "Что реально влияет на позиции сайта в Google, как учитывать особенности рынка Узбекистана и с каких практических шагов начать SEO.",
      read: "6 минут",
      body: [
        {
          h: "Как вывести сайт на первую страницу Google?",
          p: [
            "Чтобы сайт стабильно рос в поиске Google, должны работать три опоры: быстрая и технически чистая база, полезный контент под реальные запросы клиентов и доверие к ресурсу.",
            "SEO (поисковая оптимизация) — это не разовая кнопка, а системная работа над тем, чтобы сайт был понятен и людям, и поисковику. Грамотно настроенное SEO приводит клиентов даже тогда, когда платная реклама остановлена.",
          ],
        },
        {
          h: "Особенности SEO на рынке Узбекистана",
          p: [
            "В Узбекистане одну и ту же услугу часто ищут и на узбекском (латиница), и на русском языке. Поэтому мультиязычный сайт с отдельными заголовками и текстами для каждого языка заметно расширяет охват.",
            "Для локального бизнеса важна география. Заполненный Google Business Profile, точный адрес, телефон и упоминание города на страницах услуг помогают чаще показываться клиентам из Ташкента и регионов.",
          ],
        },
        {
          h: "Техническое SEO: фундамент сайта",
          p: [
            "Поисковый робот должен без препятствий индексировать ваши страницы. Для этого нужны понятные URL, уникальные теги title и description для каждой страницы, файлы sitemap.xml и robots.txt, а также HTTPS.",
            "Критически важны скорость загрузки и удобство на смартфонах. Большая часть аудитории ищет с мобильных устройств, поэтому тяжёлые изображения и медленные конструкторы тянут сайт вниз.",
          ],
        },
        {
          h: "Контент и работа с запросами",
          p: [
            "Соберите реальные вопросы, которые клиенты вводят в Google, и сделайте под ключевые темы отдельные страницы услуг или статьи в блоге. Текст должен давать ясный и практический ответ, а не повторять общие фразы.",
            "Искусственный переспам ключевыми словами только вредит. Чёткая структура заголовков (H1, H2), краткие выводы и блок частых вопросов помогают Google точно понять ценность страницы.",
          ],
        },
        {
          h: "Когда ждать результат и чем мы поможем?",
          p: [
            "SEO не даёт мгновенного эффекта на следующий день, как контекстная реклама; устойчивый рост обычно занимает от нескольких недель до нескольких месяцев. Но при правильной базе каждая новая страница усиливает весь сайт.",
            "Мы закладываем SEO-основу сразу при разработке лендингов (от $50) и многостраничных сайтов (от $150), а также помогаем улучшить уже работающие проекты. Напишите в Telegram на @DevPro_admin для бесплатной консультации.",
          ],
        },
      ],
    },
    en: {
      title: "How to rank your website on Google: practical SEO basics",
      excerpt: "What actually moves a website up on Google, how local businesses in Uzbekistan should approach multilingual SEO, and where to start.",
      read: "6 min",
      body: [
        {
          h: "How do you get a website onto Google's first page?",
          p: [
            "Ranking on Google comes down to three fundamentals working together: a fast, technically clean website, content that directly answers what customers search for, and steady trust signals.",
            "SEO (Search Engine Optimization) is not a one-click trick; it is the process of making your site easy for both people and search engines to understand. Done right, it brings consistent traffic even when paid ads are paused.",
          ],
        },
        {
          h: "Local SEO realities in Uzbekistan",
          p: [
            "Customers in Uzbekistan regularly search for the same service in both Uzbek (Latin script) and Russian, and sometimes in English. Supporting multiple languages with dedicated titles and pages for each version broadens your reach.",
            "Local signals matter too. Keeping your Google Business Profile complete and listing clear city, address, and contact details on your site helps you show up for nearby buyers in Tashkent and across the country.",
          ],
        },
        {
          h: "Technical SEO: building a clean foundation",
          p: [
            "Before Google can rank your pages, it has to crawl and read them cleanly. That requires readable URLs, unique title and meta description tags per page, a valid sitemap.xml, robots.txt, and HTTPS.",
            "Speed and mobile usability carry heavy weight as well. Most local searches happen on phones, so uncompressed images and bloated site builders quickly hurt rankings and conversions.",
          ],
        },
        {
          h: "Content and search intent",
          p: [
            "List the exact questions your customers type into Google and dedicate clear service pages or blog posts to them. Write for real readers with concrete, useful answers rather than generic filler.",
            "Stuffing keywords awkwardly does more harm than good. Clean heading hierarchy (H1, H2), concise summaries, and structured FAQ sections help Google match your page to the right queries.",
          ],
        },
        {
          h: "How long it takes and how we can help",
          p: [
            "Unlike paid ads, SEO builds gradually over weeks and months. Once the technical and content foundation is solid, every new page strengthens your long-term visibility.",
            "We build SEO fundamentals into every landing page (from $50) and multi-page website (from $150), and we can also audit your existing site. Reach out on Telegram at @DevPro_admin for a free consultation.",
          ],
        },
      ],
    },
  },

  {
    slug: "click-payme-tolov-ulash",
    date: "2026-12-14",
    icon: CreditCard,
    color: "from-cyan-500 to-blue-500",
    grad: ["#06b6d4", "#3b82f6"],
    tags: ["To'lov", "Click", "Payme"],
    uz: {
      title: "Sayt yoki Telegram botga Click, Payme va Uzum to'lovini ulash",
      excerpt: "O'zbekistonda onlayn to'lov qabul qilish uchun nimalar kerak, ulash bosqichlari qanday o'tadi va qancha vaqt oladi.",
      read: "6 daqiqa",
      body: [
        {
          h: "Click, Payme yoki Uzum to'lovini ulash uchun nima kerak?",
          p: [
            "Sayt yoki Telegram bot orqali rasmiy onlayn to'lov qabul qilish uchun birinchi navbatda yuridik shaxs (MChJ) yoki YaTT ro'yxatdan o'tgan bo'lishi va bank hisob raqami mavjud bo'lishi kerak. To'lov tizimlari jismoniy shaxs kartasiga to'g'ridan-to'g'ri tijoriy API ulamaydi.",
            "Ikkinchi talab — ishlab turgan sayt yoki Telegram bot hamda unda mahsulot yoki xizmatlar, narxlar, qaytarish shartlari va aloqa ma'lumotlari aniq ko'rsatilgan bo'lishi. Shundan so'ng to'lov tizimi bilan shartnoma tuzilib, texnik kalitlar olinadi.",
          ],
        },
        {
          h: "Qaysi to'lov tizimini tanlagan ma'qul?",
          p: [
            "Amaliyotda ko'pchilik bizneslar bitta tizim bilan cheklanmaydi, chunki ba'zi mijozlar Click, boshqalari Payme yoki Uzum ilovasidan foydalanishga odatlangan. Barcha asosiy variantlarni berish to'lov bosqichida mijoz yo'qotilishini kamaytiradi.",
            "Boshlang'ich bosqichda mijozlaringiz eng ko'p ishlatadigan bitta tizimni ulab, keyin qolganlarini qo'shish ham mumkin. Telegram botlarda esa qo'shimcha ravishda Telegram orqali tezkor hisob-faktura (invoice) yuborish imkoniyati ham qulay ishlaydi.",
          ],
        },
        {
          h: "Texnik ulash jarayoni qanday qadamlardan iborat?",
          p: [
            "Avval to'lov tizimiga ariza topshiriladi va shartnoma imzolanadi, natijada sizga merchant ID va maxfiy kalitlar beriladi. Keyin dasturchi server (backend) qismida buyurtma yaratish, to'lov holatini tekshirish va webhook xabarlarini qabul qilish mantig'ini yozadi.",
            "Oxirgi bosqichda test muhitida (sandbox) barcha holatlar sinovdan o'tkaziladi: muvaffaqiyatli to'lov, bekor qilish, qaytarish va xatoliklar. Sinov muvaffaqiyatli o'tgach, tizim real (production) rejimga o'tkaziladi.",
          ],
        },
        {
          h: "Qancha vaqt oladi va xavfsizlik qanday ta'minlanadi?",
          p: [
            "Texnik integratsiyaning o'zi odatda bir necha ish kunini oladi, lekin umumiy muddat ko'pincha to'lov tizimi tomonidan hujjatlarni tasdiqlash tezligiga bog'liq bo'ladi. Shuning uchun hujjatlarni tayyorlashni oldindan boshlagan ma'qul.",
            "Xavfsizlik nuqtai nazaridan karta ma'lumotlari hech qachon sizning saytingizda saqlanmaydi — mijoz to'lovni Click, Payme yoki Uzum ning himoyalangan sahifasida tasdiqlaydi. Serveringiz esa faqat imzolangan so'rovlarni tekshirib, buyurtma holatini yangilaydi.",
          ],
        },
        {
          h: "Narx va ulashda yordam",
          p: [
            "To'lov integratsiyasi odatda murakkab Telegram bot ($150 dan) yoki ko'p sahifali sayt ($150 dan) tarkibida qilinadi; agar mavjud tizimingizga alohida ulash kerak bo'lsa, hajmiga qarab kelishiladi. Oddiy ariza qabul qiluvchi botlar esa $50 dan boshlanadi.",
            "Hujjat talablari va texnik qadamlar bo'yicha yo'l-yo'riq kerak bo'lsa, biz har bir bosqichda yordam beramiz. Bepul maslahat uchun Telegram'da @DevPro_admin ga yozing.",
          ],
        },
      ],
    },
    ru: {
      title: "Как подключить оплату Click, Payme и Uzum к сайту или Telegram-боту",
      excerpt: "Что требуется для приёма онлайн-оплаты в Узбекистане, пошаговый процесс интеграции, сроки и вопросы безопасности.",
      read: "6 минут",
      body: [
        {
          h: "Что нужно для подключения Click, Payme или Uzum?",
          p: [
            "Для официального приёма онлайн-оплаты на сайте или в Telegram-боте необходимо зарегистрированное юрлицо (ООО) или ИП и расчётный счёт в банке. Платёжные сервисы не подключают коммерческий API напрямую к личной карте физлица.",
            "Второе условие — готовый сайт или бот с понятным перечнем товаров или услуг, ценами, условиями возврата и контактами. После этого подписывается договор с платёжной системой и выдаются технические ключи.",
          ],
        },
        {
          h: "Какую платёжную систему выбрать?",
          p: [
            "На практике многие компании подключают сразу несколько вариантов, потому что часть клиентов привыкла платить через Click, а часть — через Payme или Uzum. Выбор привычного способа снижает число отказов на этапе оплаты.",
            "На старте можно подключить одну наиболее востребованную систему, а остальные добавить позже. В Telegram-ботах также удобно использовать встроенные счета, чтобы клиент оплачивал заказ прямо из чата.",
          ],
        },
        {
          h: "Этапы технической интеграции",
          p: [
            "Сначала подаётся заявка в платёжный сервис и подписывается договор, после чего вы получаете merchant ID и секретные ключи. Затем разработчик настраивает серверную часть: создание заказа, проверку статуса и обработку webhook-уведомлений.",
            "После разработки все сценарии проверяются в тестовой среде: успешная оплата, отмена, возврат и обработка ошибок. Когда тесты проходят без сбоев, платёжный шлюз переводится в боевой режим.",
          ],
        },
        {
          h: "Сколько времени это занимает и как обеспечивается безопасность?",
          p: [
            "Сама техническая интеграция обычно занимает несколько рабочих дней, а общий срок чаще всего зависит от скорости проверки документов со стороны платёжной системы. Поэтому заявку лучше подавать заранее.",
            "Данные банковских карт не хранятся на вашем сервере — клиент вводит и подтверждает их на защищённой стороне Click, Payme или Uzum. Ваш сервер лишь проверяет криптографическую подпись уведомления и обновляет статус заказа.",
          ],
        },
        {
          h: "Стоимость и помощь с подключением",
          p: [
            "Подключение онлайн-оплаты обычно входит в разработку сложного Telegram-бота (от $150) или многостраничного сайта (от $150), а интеграция в уже готовый проект оценивается индивидуально. Простые боты без оплаты начинаются от $50.",
            "Мы поможем пройти и организационные, и технические шаги без лишних задержек. Напишите в Telegram на @DevPro_admin для бесплатной консультации.",
          ],
        },
      ],
    },
    en: {
      title: "Connecting Click, Payme, and Uzum payments to your website or Telegram bot",
      excerpt: "What you need to accept online payments in Uzbekistan, step-by-step integration flow, timelines, and security basics.",
      read: "6 min",
      body: [
        {
          h: "What do you need to connect Click, Payme, or Uzum?",
          p: [
            "To accept official online payments on a website or Telegram bot in Uzbekistan, you need a registered business entity (LLC or sole proprietorship) and a business bank account. Payment providers do not issue merchant API access to personal cards.",
            "You also need a working website or bot with clear products or services, prices, refund terms, and contact details. Once those are ready, you sign a merchant agreement and receive your API credentials.",
          ],
        },
        {
          h: "Which payment provider should you choose?",
          p: [
            "In practice, many businesses connect more than one provider because some customers prefer Click while others use Payme or Uzum daily. Offering familiar checkout options reduces drop-offs right at the payment step.",
            "You can also start with the single provider your audience uses most and add others later. Inside Telegram bots, native invoice flows make checkout even smoother without forcing users to switch apps.",
          ],
        },
        {
          h: "Step-by-step technical integration",
          p: [
            "First, you submit your merchant application, sign the agreement, and receive your merchant ID and secret keys. Next, our developer builds the backend logic to create orders, verify payment status, and handle webhook callbacks.",
            "Before going live, every scenario is tested in a sandbox environment: successful payment, cancellation, refund, and failed attempts. Once verified, the provider switches your account to production mode.",
          ],
        },
        {
          h: "Timeline and payment security",
          p: [
            "The coding part usually takes a few working days, while the overall timeline depends largely on how quickly the payment provider reviews your documents. Starting the paperwork early keeps your launch on schedule.",
            "For security, card details are never stored on your website or server. Customers complete payment on the protected Click, Payme, or Uzum interface, and your backend only verifies signed callbacks to mark the order as paid.",
          ],
        },
        {
          h: "Pricing and getting help",
          p: [
            "Payment integration is typically built as part of a complex Telegram bot (from $150) or a multi-page website (from $150), while adding payments to an existing system is priced by scope. Simple lead-capture bots start from $50.",
            "If you need guidance on both merchant setup and backend integration, we can walk you through the whole process. Message us on Telegram at @DevPro_admin for a free consultation.",
          ],
        },
      ],
    },
  },

  {
    slug: "crm-tizimi-nima",
    date: "2026-12-14",
    icon: Users,
    color: "from-amber-500 to-yellow-400",
    grad: ["#f59e0b", "#facc15"],
    tags: ["CRM", "Biznes", "Avtomatlashtirish"],
    uz: {
      title: "CRM tizimi nima va kichik biznesga nega kerak?",
      excerpt: "CRM qanday muammolarni hal qiladi, daftar va Excel dan nimasi bilan ustun hamda tayyor CRM yoki buyurtma asosida qurish o'rtasidagi farq.",
      read: "6 daqiqa",
      body: [
        {
          h: "CRM tizimi nima?",
          p: [
            "CRM (Customer Relationship Management) — bu mijozlar bazasi, arizalar, qo'ng'iroqlar, buyurtmalar va sotuv bosqichlarini bitta joyda tartibga soluvchi dastur. U menejerlarning kundalik ishini nazorat qilish va bitta ham mijozni yo'qotmaslik uchun ishlatiladi.",
            "Telegram, Instagram, telefon va web-saytdan kelgan barcha murojaatlar bitta tizimga tushadi. Har bir mijozning tarixi, qaysi mahsulotga qiziqqani va keyingi aloqa vaqti ko'z oldingizda turadi.",
          ],
        },
        {
          h: "Kichik biznesga CRM nega kerak?",
          p: [
            "Ko'p kichik bizneslar arizalarni daftar, shaxsiy Telegram chatlari yoki Excel jadvalida yuritadi. Buyurtmalar ko'payganda qayta qo'ng'iroq qilish unutiladi, xodim ishdan ketsa esa mijozlar bazasi ham u bilan birga yo'qoladi.",
            "CRM esa tartib va shaffoflik beradi: qaysi reklamadan qancha ariza keldi, qaysi menejer nechta bitim yopdi va qaysi mijozlar javob kutayotgani darhol ko'rinadi. Bu sotuvlarni nazorat qilishni keskin osonlashtiradi.",
          ],
        },
        {
          h: "Tayyor CRM tizimlarining afzalligi va cheklovlari",
          p: [
            "Tayyor CRM (masalan, oylik obuna asosidagi bulutli servislar) tez ishga tushadi va standart sotuv voronkasi uchun qulay. Agar biznesingiz jarayonlari oddiy bo'lsa, tayyor yechim boshlash uchun yetarli bo'lishi mumkin.",
            "Lekin vaqt o'tishi bilan cheklovlar ko'rinadi: har bir xodim uchun oylik to'lov oshib boradi, keraksiz murakkab tugmalar ko'p bo'ladi va o'zingizga xos ichki jarayonlarni (masalan, Telegram bot, ombor yoki mahalliy to'lovlarni) moslashtirish qiyinlashadi.",
          ],
        },
        {
          h: "Qachon buyurtma asosida (custom) CRM qurgan ma'qul?",
          p: [
            "Agar sizga aynan biznesingiz ish tartibiga mos, ortiqcha menyularsiz, oylik xodim boshiga obunasiz tizim kerak bo'lsa, buyurtma asosida CRM qurish to'g'ri yechimdir. Ayniqsa Telegram bot, sayt va ichki hisobotlarni bitta panelga bog'lash kerak bo'lganda custom CRM juda qulay ishlaydi.",
            "Xodimlar uchun tushunarli sodda interfeys o'rganish vaqtini qisqartiradi va ma'lumotlaringiz to'liq o'zingizning serveringizda saqlanadi. Tizimni biznes o'sishiga qarab bosqichma-bosqich kengaytirish mumkin.",
          ],
        },
        {
          h: "Narx va biznesingizga mos variantni tanlash",
          p: [
            "Oddiy ariza yig'uvchi Telegram botlar $50 dan, admin panelli murakkab botlar va ko'p sahifali tizimlar $150 dan boshlanadi; to'liq custom CRM va yirik avtomatlashtirish loyihalari esa talablarga qarab kelishiladi.",
            "Biznesingizga tayyor CRM yetarlimi yoki maxsus tizim foydaliroqmi, birga tahlil qilib halol tavsiya beramiz. Bepul maslahat uchun Telegram'da @DevPro_admin ga yozing.",
          ],
        },
      ],
    },
    ru: {
      title: "Что такое CRM-система и зачем она малому бизнесу?",
      excerpt: "Какие проблемы решает CRM, почему блокнот и Excel перестают работать, и что выбрать: готовую CRM или разработку под заказ.",
      read: "6 минут",
      body: [
        {
          h: "Что такое CRM-система?",
          p: [
            "CRM (Customer Relationship Management) — это система, которая собирает в одном месте базу клиентов, заявки, звонки, заказы и этапы сделок. Она помогает навести порядок в продажах и не терять обращения.",
            "Заявки с сайта, из Telegram, Instagram и по телефону попадают в единое окно. По каждому клиенту видна вся история общения, выбранные услуги и дата следующего контакта.",
          ],
        },
        {
          h: "Зачем CRM нужна малому бизнесу?",
          p: [
            "На старте многие ведут учёт в тетради, личных переписках Telegram или таблицах Excel. Но как только поток обращений растёт, менеджеры забывают перезвонить, а при уходе сотрудника часть клиентской базы просто теряется.",
            "CRM даёт прозрачность и контроль: сразу видно, сколько заявок пришло, на каком этапе зависли сделки и кто из клиентов ждёт ответа. Руководитель принимает решения на основе фактов, а не догадок.",
          ],
        },
        {
          h: "Плюсы и ограничения готовых CRM",
          p: [
            "Готовые облачные CRM быстро запускаются и хорошо подходят для типовой воронки продаж. Если ваши процессы стандартны, такой вариант помогает быстро уйти от хаоса в таблицах.",
            "Со временем проявляются минусы: ежемесячная оплата растёт с каждым новым сотрудником, интерфейс перегружен лишними функциями, а нестандартные связки с Telegram-ботами, складом или локальными сервисами настраивать сложно.",
          ],
        },
        {
          h: "Когда выгоднее сделать CRM на заказ?",
          p: [
            "Индивидуальная CRM оправдана, когда нужна простая система строго под ваши рабочие процессы, без лишних кнопок и ежемесячной платы за каждого пользователя. Особенно удобно, когда сайт, Telegram-бот и внутренние отчёты объединены в одной панели.",
            "Сотрудники быстрее осваивают понятный интерфейс, а вся клиентская база хранится на вашем сервере. Функции можно добавлять поэтапно по мере роста компании.",
          ],
        },
        {
          h: "Стоимость и выбор подходящего решения",
          p: [
            "Простые боты для сбора заявок начинаются от $50, сложные боты с админ-панелью и многостраничные веб-системы — от $150, а полноценные CRM под заказ рассчитываются индивидуально.",
            "Мы честно подскажем, хватит ли вам готового сервиса или лучше собрать свою лёгкую CRM. Напишите в Telegram на @DevPro_admin для бесплатной консультации.",
          ],
        },
      ],
    },
    en: {
      title: "What is a CRM system and why does a small business need one?",
      excerpt: "What problems a CRM solves, why spreadsheets and chats break down as you grow, and how to choose between ready-made and custom CRM.",
      read: "6 min",
      body: [
        {
          h: "What is a CRM system?",
          p: [
            "A CRM (Customer Relationship Management) system keeps your customer database, incoming leads, orders, and deal stages organized in one place. Its main purpose is to bring structure to sales and prevent leads from slipping through the cracks.",
            "Inquiries from your website, Telegram, Instagram, and phone calls flow into a single workspace. Every customer card shows past conversations, requested services, and the next scheduled follow-up.",
          ],
        },
        {
          h: "Why small businesses need a CRM",
          p: [
            "Many small teams start with notebooks, personal Telegram chats, or Excel sheets. Once order volume grows, follow-ups get missed, and if a sales manager leaves, valuable customer history leaves with them.",
            "A CRM gives you clear visibility: you can see where leads come from, which deals are stalled, and which customers are waiting for a reply. Management becomes predictable instead of reactive.",
          ],
        },
        {
          h: "Pros and limits of off-the-shelf CRM tools",
          p: [
            "Ready-made cloud CRMs launch quickly and cover standard sales pipelines well. If your workflow is straightforward, an off-the-shelf tool can be a practical first step.",
            "Over time, limitations often appear: per-seat monthly fees add up, teams struggle with cluttered screens they never use, and connecting custom Telegram bots, inventory, or local workflows gets restrictive.",
          ],
        },
        {
          h: "When does a custom CRM make more sense?",
          p: [
            "A custom CRM is worth building when you want a clean interface tailored strictly to your workflow with no recurring per-user subscription fees. It works especially well when your website, Telegram bot, and internal reporting share one backend.",
            "Staff adopt a focused tool much faster, and your customer data stays under your own control. You can also expand features step by step as operations grow.",
          ],
        },
        {
          h: "Pricing and choosing the right path",
          p: [
            "Simple lead-intake bots start from $50, complex bots with admin panels and multi-page web systems start from $150, and full custom CRM platforms are scoped individually based on requirements.",
            "We are happy to review your workflow and tell you honestly whether a ready-made tool or a custom build fits best. Message us on Telegram at @DevPro_admin for a free consultation.",
          ],
        },
      ],
    },
  },

  {
    slug: "pentest-nima-sayt-xavfsizligi-tekshiruvi",
    date: "2026-12-14",
    icon: ShieldCheck,
    color: "from-red-500 to-rose-400",
    grad: ["#ef4444", "#fb7185"],
    tags: ["Pentest", "Xavfsizlik", "Web Sayt"],
    uz: {
      title: "Pentest nima va sayt xavfsizligi tekshiruvi qanday o'tadi?",
      excerpt: "Penetration testing nima uchun kerak, audit qanday bosqichlarda o'tkaziladi, qaysi bizneslar tekshirtirishi shart va ruxsat qoidalari.",
      read: "6 daqiqa",
      body: [
        {
          h: "Pentest (penetration testing) nima?",
          p: [
            "Pentest — bu sizning web-saytingiz, Telegram botingiz yoki serveringizdagi xavfsizlik zaifliklarini haqiqiy hujumchi ko'zi bilan oldindan aniqlash jarayoni. Maqsad tizimga zarar yetkazish emas, balki zaif nuqtalarni xakerlardan oldin topib yopishdir.",
            "Oddiy avtomatik skanerlardan farqli o'laroq, mutaxassis mantiqiy xatolar, ruxsatlarni chetlab o'tish va API zaifliklarini ham qo'lda tekshiradi. Yakunda siz tushunarli hisobot va aniq tuzatish rejasi olasiz.",
          ],
        },
        {
          h: "Sayt xavfsizligi tekshiruvi qaysi bosqichlarda o'tadi?",
          p: [
            "Birinchi bosqichda tekshiruv chegarasi (scope) va qoidalari yozma ravishda kelishiladi. Keyin tizim arxitekturasi o'rganilib, autentifikatsiya, kirish maydonlari (SQL injection, XSS), admin panel, API so'rovlari va server sozlamalari tekshiriladi.",
            "Topilgan har bir zaiflik xavflilik darajasi bo'yicha tartiblanadi va qanday yopish kerakligi bosqichma-bosqich yozib beriladi. Tuzatishlar kiritilgach, muammo haqiqatan yopilganini tasdiqlash uchun qayta tekshiruv o'tkaziladi.",
          ],
        },
        {
          h: "Pentest kimga ayniqsa kerak?",
          p: [
            "Onlayn do'konlar, to'lov qabul qiladigan saytlar, mijozlar shaxsiy kabineti bor platformalar, CRM va ichki korporativ tizimlar muntazam xavfsizlik tekshiruvidan o'tishi kerak. Shuningdek, yangi loyihani ommaga chiqarishdan oldin audit qilish keyingi katta yo'qotishlarning oldini oladi.",
            "Kichik saytlar ham xavfdan xoli emas, chunki avtomatik botlar internetdagi barcha ochiq saytlarni uzluksiz skanerlaydi. Ma'lumotlar sizib chiqishi yoki sayt buzilishi mijozlar ishonchini tiklash qiyin bo'lgan darajada pasaytiradi.",
          ],
        },
        {
          h: "Qonuniylik, yozma ruxsat va maxfiylik qoidasi",
          p: [
            "Biz pentest va xavfsizlik auditini faqat sizga tegishli bo'lgan tizimlarda hamda egasining rasmiy yozma ruxsati bilan o'tkazamiz. Ruxsatsiz boshqa saytlarni tekshirish yoki buzishga oid so'rovlar hech qachon qabul qilinmaydi.",
            "Tekshiruv davomida aniqlangan barcha ma'lumotlar qat'iy maxfiylikda saqlanadi va faqat buyurtmachiga topshiriladi. Jarayon saytingizning normal ishlashiga xalaqit bermaydigan ehtiyotkor usullar bilan olib boriladi.",
          ],
        },
        {
          h: "Tekshiruv narxi va qanday murojaat qilish kerak?",
          p: [
            "Xavfsizlik auditi va pentest narxi loyihaning hajmi, sahifalar va API nuqtalari soniga qarab alohida kelishiladi. Agar yangi xavfsiz sayt qurmoqchi bo'lsangiz, landing page $50 dan, ko'p sahifali saytlar esa $150 dan boshlanadi.",
            "Saytingiz yoki tizimingiz xavfsizligini tekshirtirishni xohlasangiz, biz bilan bog'lanib tekshiruv hajmini muhokama qilishingiz mumkin. Bepul maslahat uchun Telegram'da @DevPro_admin ga yozing.",
          ],
        },
      ],
    },
    ru: {
      title: "Что такое пентест и как проходит проверка безопасности сайта?",
      excerpt: "Зачем нужен penetration testing, из каких этапов состоит аудит безопасности, кому он необходим и почему работа идёт строго по письменному разрешению.",
      read: "6 минут",
      body: [
        {
          h: "Что такое пентест (penetration testing)?",
          p: [
            "Пентест — это контролируемая проверка сайта, Telegram-бота или сервера глазами злоумышленника, чтобы заранее найти слабые места. Цель не в том, чтобы сломать систему, а в том, чтобы закрыть уязвимости до реальной атаки.",
            "В отличие от базовых автоматических сканеров, специалист вручную проверяет бизнес-логику, разграничение прав доступа и безопасность API. В результате вы получаете понятный отчёт и конкретный план исправлений.",
          ],
        },
        {
          h: "Как проходит аудит безопасности сайта?",
          p: [
            "Сначала письменно фиксируются границы проверки (scope) и правила работы. Затем проводится анализ архитектуры, проверяются авторизация, формы ввода (SQL injection, XSS), админ-панель, API и настройки сервера.",
            "Каждая найденная проблема оценивается по уровню риска с понятными рекомендациями по устранению. После внесения правок выполняется повторная проверка, чтобы убедиться, что уязвимость закрыта.",
          ],
        },
        {
          h: "Кому особенно важен пентест?",
          p: [
            "Проверка безопасности особенно актуальна для интернет-магазинов, сайтов с онлайн-оплатой, личных кабинетов клиентов, CRM и внутренних корпоративных систем. Также полезно провести аудит перед запуском нового проекта.",
            "Небольшие сайты тоже находятся в зоне риска, так как автоматические сканеры круглосуточно ищут уязвимые ресурсы по всему интернету. Утечка данных или взлом обходятся дороже профилактической проверки.",
          ],
        },
        {
          h: "Законность, письменное разрешение и конфиденциальность",
          p: [
            "Мы проводим пентест и аудит безопасности исключительно на ваших собственных системах и только при наличии письменного разрешения владельца. Запросы на проверку чужих ресурсов без согласия не рассматриваются.",
            "Все результаты проверки строго конфиденциальны и передаются только заказчику. Работа ведётся аккуратно, чтобы не нарушать стабильную работу вашего сайта.",
          ],
        },
        {
          h: "Стоимость и как заказать проверку",
          p: [
            "Стоимость пентеста и аудита безопасности обсуждается индивидуально и зависит от масштаба проекта, числа страниц и API. Если вам нужна разработка защищённого сайта с нуля, лендинги начинаются от $50, а многостраничные сайты — от $150.",
            "Чтобы обсудить объём проверки для вашего проекта, свяжитесь с нами заранее. Напишите в Telegram на @DevPro_admin для бесплатной консультации.",
          ],
        },
      ],
    },
    en: {
      title: "What is penetration testing and how does a website security audit work?",
      excerpt: "What pentesting covers, how a security review runs step by step, which sites need it most, and why written authorization is mandatory.",
      read: "6 min",
      body: [
        {
          h: "What is penetration testing (pentest)?",
          p: [
            "Penetration testing is a controlled security review of your website, Telegram bot, or server from an attacker's perspective. The goal is not to cause damage, but to uncover weak points and fix them before real attackers find them.",
            "Unlike basic automated scanners, a specialist also tests business logic flaws, access control bypasses, and API weaknesses manually. You receive a clear report along with actionable steps to fix every issue.",
          ],
        },
        {
          h: "How does a website security review work?",
          p: [
            "First, we agree in writing on the exact scope and testing rules. Then we inspect the architecture and test authentication, input handling (such as SQL injection and XSS), admin panels, API endpoints, and server configuration.",
            "Each finding is ranked by severity with practical remediation guidance. Once your team applies the fixes, we retest the affected areas to confirm the weaknesses are closed.",
          ],
        },
        {
          h: "Who needs penetration testing most?",
          p: [
            "Online stores, websites accepting payments, platforms with user accounts, CRMs, and internal company portals benefit most from regular security reviews. Running an audit before a major launch also prevents costly incidents later.",
            "Small business websites are not immune, because automated scanners constantly probe public sites for known flaws. Recovering from a breach or data leak is far more expensive than checking in advance.",
          ],
        },
        {
          h: "Authorization, legality, and confidentiality",
          p: [
            "We perform penetration testing strictly on systems you own and only with formal written permission from the owner. Requests to test third-party websites without authorization are never accepted.",
            "Every detail discovered during an audit stays strictly confidential and is delivered solely to the client. Testing is carried out carefully so your live service stays stable.",
          ],
        },
        {
          h: "Pricing and how to request a review",
          p: [
            "Security audit and pentest pricing is agreed individually based on project size, features, and API surface. If you are building a new secure website, our landing pages start from $50 and multi-page sites start from $150.",
            "If you would like to discuss a security check for your website or bot, reach out to us first. Message us on Telegram at @DevPro_admin for a free consultation.",
          ],
        },
      ],
    },
  },

  {
    slug: "logistika-uchun-sayt-va-bot",
    date: "2026-12-14",
    icon: Truck,
    color: "from-orange-500 to-amber-400",
    grad: ["#f97316", "#fbbf24"],
    tags: ["Logistika", "Web Sayt", "Telegram Bot"],
    uz: {
      title: "Logistika va yuk tashish biznesi uchun sayt va Telegram bot",
      excerpt: "Yuk tashish kompaniyalari va dispetcherlar uchun zamonaviy sayt va bot nima beradi, yuk e'lonlari va narx indeksi qanday ishlaydi (qimmatyuklar.uz misolida).",
      read: "6 daqiqa",
      body: [
        {
          h: "Logistika biznesiga sayt va Telegram bot nima beradi?",
          p: [
            "Logistika va yuk tashish sohasida tezlik hamda aniq ma'lumot hal qiluvchi rol o'ynaydi. Web-sayt yuk beruvchilar va hamkorlar uchun rasmiy vitrina vazifasini bajaradi, Telegram bot esa haydovchilar va dispetcherlar o'rtasidagi tezkor aloqani avtomatlashtiradi.",
            "Mijozlar Google orqali yuk tashish xizmati yoki yo'nalish narxini qidirganda saytingizni topadi, haydovchilar esa Telegram'dan chiqmasdan yangi yuk e'lonlarini ko'rib darhol bog'lanishi mumkin.",
          ],
        },
        {
          h: "Yuk e'lonlari lentasi va tezkor qidiruv",
          p: [
            "Ko'p dispetcherlar hali ham o'nlab Telegram guruhlarida yuk e'lonlarini qo'lda qidiradi, natijada muhim e'lonlar tezda pastga tushib ketadi. Maxsus sayt va botda barcha yuklar qayerdan, qayerga, yuk turi, og'irligi va mashina talabiga ko'ra filtrlanadi.",
            "Haydovchi o'ziga mos yo'nalishni tanlab qo'ysa, yangi yuk chiqishi bilan bot unga bildirishnoma yuborishi mumkin. Bu bo'sh qatnovlarni kamaytiradi va dispetcherning kunlik qo'lda ishini yengillashtiradi.",
          ],
        },
        {
          h: "Yo'nalishlar bo'yicha narx indeksi va statistika",
          p: [
            "Yuk tashishda eng ko'p beriladigan savol — ma'lum bir yo'nalishda bozor narxi qancha. Real e'lonlar asosida shakllanadigan narx statistikasi ham yuk beruvchiga, ham haydovchiga adolatli narxni tezroq kelishishga yordam beradi.",
            "Bunday tahliliy bo'lim saytga foydalanuvchilarni qayta-qayta olib keladi va Google qidiruvida ham kuchli ustunlik beradi. Mijoz sizni shunchaki vositachi emas, bozorni chuqur biladigan ishonchli platforma sifatida ko'radi.",
          ],
        },
        {
          h: "Real misol: biz qurgan qimmatyuklar.uz platformasi",
          p: [
            "Amaliy misol sifatida biz ishlab chiqqan qimmatyuklar.uz loyihasini keltirish mumkin. Platformada qulay yuk e'lonlari lentasi hamda yo'nalishlar bo'yicha narx statistikasi jamlangan bo'lib, foydalanuvchilar kerakli yo'nalishdagi takliflar va narx dinamikasini bir joyda ko'ra oladi.",
            "Xuddi shunday tizimni sizning logistika kompaniyangiz uchun ham moslashtirib qurish mumkin: yuk e'lonlari taxtasi, dispetcher admin paneli, avtomatik hujjat shakllantirish va Telegram bot integratsiyasi bitta ekotizimda ishlaydi.",
          ],
        },
        {
          h: "Narx va logistika loyihasini qanday boshlash kerak?",
          p: [
            "Oddiy ariza qabul qiluvchi Telegram botlar $50 dan, landing page $50 dan, murakkab botlar va ko'p sahifali saytlar esa $150 dan boshlanadi. Yuk e'lonlari portali, narx indeksi va keng avtomatlashtirish kabi yirik loyihalar hajmiga qarab kelishiladi.",
            "Logistika biznesingiz uchun sayt, bot yoki to'liq platforma qurishni rejalashtirayotgan bo'lsangiz, talablaringizni birga muhokama qilamiz. Bepul maslahat uchun Telegram'da @DevPro_admin ga yozing.",
          ],
        },
      ],
    },
    ru: {
      title: "Сайт и Telegram-бот для логистики и грузоперевозок",
      excerpt: "Как сайт и бот помогают транспортным компаниям и диспетчерам, зачем нужны лента грузов и индекс цен — на примере нашего проекта qimmatyuklar.uz.",
      read: "6 минут",
      body: [
        {
          h: "Что дают сайт и Telegram-бот логистическому бизнесу?",
          p: [
            "В грузоперевозках решающую роль играют скорость реакции и точная информация. Сайт служит надёжной точкой входа для грузовладельцев и партнёров из Google, а Telegram-бот ускоряет ежедневную работу с водителями и диспетчерами.",
            "Клиенты находят ваши услуги и ориентиры по направлениям в поиске, а водители получают актуальные грузы прямо в привычном мессенджере без лишних звонков.",
          ],
        },
        {
          h: "Лента грузов и удобный поиск по направлениям",
          p: [
            "Многие диспетчеры до сих пор вручную листают десятки Telegram-групп, где нужные заявки быстро теряются в потоке сообщений. На собственном сайте и в боте грузы структурированы по маршруту, весу, типу кузова и дате погрузки.",
            "Водитель может выбрать интересующие направления и получать уведомления о новых заявках автоматически. Это сокращает простои транспорта и снимает рутинную нагрузку с диспетчеров.",
          ],
        },
        {
          h: "Индекс цен и статистика по маршрутам",
          p: [
            "Один из самых частых вопросов на рынке перевозок — сколько сейчас стоит доставка по конкретному маршруту. Статистика цен на основе реальных объявлений помогает грузовладельцам и перевозчикам быстрее договариваться на понятных условиях.",
            "Такой раздел делает сайт полезным инструментом, к которому возвращаются снова, а также усиливает позиции в поиске Google. Компания воспринимается как сильный и прозрачный участник рынка.",
          ],
        },
        {
          h: "Практический пример: платформа qimmatyuklar.uz",
          p: [
            "В качестве реального примера можно привести разработанный нами проект qimmatyuklar.uz. На платформе объединены структурированная лента объявлений о грузах и статистика цен по направлениям, что позволяет быстро оценивать рынок и находить подходящие рейсы.",
            "Похожую систему можно адаптировать под вашу логистическую компанию: биржа грузов, панель диспетчера, автоматическая подготовка документов и связка с Telegram-ботом в одном решении.",
          ],
        },
        {
          h: "Стоимость и запуск проекта для логистики",
          p: [
            "Простые Telegram-боты и лендинги начинаются от $50, сложные боты и многостраничные сайты — от $150. Крупные порталы с лентой грузов, статистикой цен и глубокой автоматизацией оцениваются индивидуально по объёму задач.",
            "Если вы планируете автоматизировать работу с грузами и заявками, мы поможем подобрать оптимальный формат. Напишите в Telegram на @DevPro_admin для бесплатной консультации.",
          ],
        },
      ],
    },
    en: {
      title: "Websites and Telegram bots for logistics and freight businesses",
      excerpt: "How a website and Telegram bot streamline dispatch, cargo listings, and route pricing indexes — featuring our project qimmatyuklar.uz.",
      read: "6 min",
      body: [
        {
          h: "What do a website and Telegram bot give a logistics business?",
          p: [
            "In freight and logistics, speed and clear information decide who wins the shipment. A website builds credibility and captures shippers searching on Google, while a Telegram bot streamlines daily coordination with drivers and dispatchers.",
            "Shippers can review routes and submit cargo requests online, and drivers can see matching loads directly in Telegram without wasting time on endless phone calls.",
          ],
        },
        {
          h: "Structured cargo listings and fast filtering",
          p: [
            "Many dispatchers still scroll through dozens of noisy Telegram groups where good loads disappear within minutes. A dedicated website and bot organize cargo listings by origin, destination, cargo type, weight, and truck requirements.",
            "Drivers can subscribe to their preferred routes and receive instant alerts when a matching load appears. That cuts empty mileage and saves dispatchers hours of repetitive messaging.",
          ],
        },
        {
          h: "Route price indexes and market statistics",
          p: [
            "The most common question in freight is what a fair rate looks like on a given corridor. Route-by-route price statistics built from real listings help both shippers and carriers negotiate faster with clear market context.",
            "A live pricing section also gives users a reason to return to your website regularly and strengthens your visibility in Google search. It positions your company as a transparent, data-driven player.",
          ],
        },
        {
          h: "Real example: qimmatyuklar.uz built by our team",
          p: [
            "A concrete example from our portfolio is qimmatyuklar.uz. The platform brings together a live cargo listings feed and route-based price statistics so users can browse available loads and track corridor pricing in one place.",
            "We can build a tailored system for your logistics business as well, combining a cargo board, dispatcher admin panel, automated document generation, and Telegram bot notifications.",
          ],
        },
        {
          h: "Pricing and how to start your logistics project",
          p: [
            "Simple Telegram bots and landing pages start from $50, while complex bots and multi-page websites start from $150. Larger platforms with cargo feeds, price indexes, and custom automation are scoped individually.",
            "If you want to modernize your freight operations with a website or Telegram bot, let us map out the right approach together. Message us on Telegram at @DevPro_admin for a free consultation.",
          ],
        },
      ],
    },
  },
];

export const moreFaq = {
  "telegram-mini-app-nima": {
    uz: {
      tldr: "Telegram Mini App — bu Telegram ichida ochiladigan to'liq web-ilova bo'lib, katalog, savat va to'lovni alohida dastur o'rnatmasdan boshqarish imkonini beradi. Oddiy botlar $50 dan, murakkab botlar $150 dan boshlanadi; to'liq Mini App narxi loyiha talablariga qarab kelishiladi.",
      faq: [
        {
          q: "Telegram Mini App oddiy botdan nimasi bilan farq qiladi?",
          a: "Oddiy bot chatda matn va tugmalar bilan ishlaydi, Mini App esa Telegram ichida ochiladigan to'liq grafik interfeys (katalog, filtr, savat, xarita) beradi.",
        },
        {
          q: "Mijoz Mini App ishlatish uchun alohida ilova yuklab olishi kerakmi?",
          a: "Yo'q, Mini App to'g'ridan-to'g'ri Telegram ilovasi ichida ochiladi va qayta ro'yxatdan o'tishni talab qilmaydi.",
        },
        {
          q: "Telegram Mini App yaratish qancha turadi?",
          a: "Oddiy Telegram bot $50 dan, murakkab bot $150 dan boshlanadi. To'liq Mini App narxi dizayn, to'lovlar va funksiyalarga qarab kelishiladi; bepul maslahat uchun @DevPro_admin ga yozing.",
        },
      ],
    },
    ru: {
      tldr: "Telegram Mini App — это полноценное веб-приложение внутри Telegram с каталогом, корзиной и оплатой без установки отдельных программ. Простые боты начинаются от $50, сложные — от $150, а стоимость полноценного Mini App обсуждается индивидуально.",
      faq: [
        {
          q: "Чем Telegram Mini App отличается от обычного бота?",
          a: "Обычный бот работает через сообщения и кнопки в чате, а Mini App открывает полноценный визуальный интерфейс с каталогом, фильтрами и корзиной прямо внутри Telegram.",
        },
        {
          q: "Нужно ли клиенту скачивать отдельное приложение?",
          a: "Нет, Mini App запускается внутри уже установленного Telegram по кнопке в боте или по прямой ссылке.",
        },
        {
          q: "Сколько стоит разработка Telegram Mini App?",
          a: "Простые боты стоят от $50, сложные — от $150, а цена Mini App зависит от дизайна, оплат и логики и согласовывается после бесплатной консультации в @DevPro_admin.",
        },
      ],
    },
    en: {
      tldr: "A Telegram Mini App is a full web application running inside Telegram, offering catalogs, carts, and checkout without installing a separate app. Simple bots start from $50, complex bots from $150, and full Mini Apps are priced by scope.",
      faq: [
        {
          q: "How is a Telegram Mini App different from a standard bot?",
          a: "A standard bot uses chat messages and buttons, whereas a Mini App opens a rich visual interface with catalogs, filters, and a shopping cart directly inside Telegram.",
        },
        {
          q: "Do customers need to install another app to use it?",
          a: "No, it launches inside Telegram immediately from a link or bot button with no separate download required.",
        },
        {
          q: "How much does a Telegram Mini App cost?",
          a: "Simple bots start from $50 and complex bots from $150. Full Mini App pricing depends on design, payments, and features — message @DevPro_admin for a free consultation.",
        },
      ],
    },
  },

  "landing-page-nima-narxi": {
    uz: {
      tldr: "Landing page — bitta xizmat yoki mahsulotga ariza yig'ish uchun yaratilgan bir sahifali sayt. Bizda landing page $50 dan boshlanadi va oddiy variantlari bir necha kunda tayyor bo'ladi; ko'p sahifali saytlar $150 dan boshlanadi.",
      faq: [
        {
          q: "Landing page narxi qanchadan boshlanadi?",
          a: "Landing page yaratish $50 dan boshlanadi. Ko'p sahifali saytlar $150 dan, katta maxsus loyihalar esa kelishiladi.",
        },
        {
          q: "Landing page qancha vaqtda tayyor bo'ladi?",
          a: "Oddiy landing sahifa odatda bir necha kunda tayyorlanadi; murakkab dizayn va qo'shimcha integratsiyalar bo'lsa muddat kelishib olinadi.",
        },
        {
          q: "Landing page dan tushgan arizalar qayerga keladi?",
          a: "Ariza formasini to'g'ridan-to'g'ri Telegram botingizga, guruhingizga yoki CRM tizimingizga ulab beramiz.",
        },
      ],
    },
    ru: {
      tldr: "Landing page — это одностраничный сайт, созданный для сбора заявок на конкретную услугу или товар. У нас лендинг стоит от $50 и обычно готов за несколько дней, многостраничные сайты — от $150.",
      faq: [
        {
          q: "Сколько стоит сделать landing page?",
          a: "Разработка лендинга начинается от $50. Многостраничные сайты стоят от $150, а крупные проекты обсуждаются индивидуально.",
        },
        {
          q: "За сколько дней делается лендинг?",
          a: "Базовый лендинг обычно готов за несколько дней; при сложной графике или дополнительных интеграциях срок согласуется заранее.",
        },
        {
          q: "Куда приходят заявки с лендинга?",
          a: "Мы подключаем форму заявок напрямую к вашему Telegram, корпоративной группе или CRM-системе.",
        },
      ],
    },
    en: {
      tldr: "A landing page is a focused single-page website built to convert visitors into leads for one offer. Our landing pages start from $50 and are usually ready in a few days; multi-page sites start from $150.",
      faq: [
        {
          q: "How much does a landing page cost?",
          a: "Landing pages start from $50, multi-page websites start from $150, and larger custom projects are scoped individually.",
        },
        {
          q: "How long does it take to build a landing page?",
          a: "A straightforward landing page is typically completed in a few days, while custom animations or integrations are scheduled by scope.",
        },
        {
          q: "Where do submitted leads go?",
          a: "We connect your contact form directly to Telegram, email, or your CRM so you never miss an inquiry.",
        },
      ],
    },
  },

  "saytni-google-da-chiqarish-seo": {
    uz: {
      tldr: "Saytni Google birinchi sahifasiga chiqarish uchun tezkor texnik poydevor (meta-teglar, sitemap, mobil moslik, HTTPS) hamda mijoz savollariga aniq javob beruvchi ko'p tilli kontent kerak. Biz saytlarni boshidanoq SEO asoslari bilan quramiz (landing $50 dan, ko'p sahifali sayt $150 dan).",
      faq: [
        {
          q: "SEO natijasi qancha vaqtda ko'rinadi?",
          a: "SEO reklama kabi darhol ishlamaydi; barqaror o'sish odatda bir necha haftadan bir necha oygacha vaqt oladi va uzoq muddatli mijoz oqimini beradi.",
        },
        {
          q: "O'zbekistonda sayt nechta tilda bo'lgani yaxshi?",
          a: "Ko'pchilik bizneslar uchun o'zbek (lotin) va rus tillari eng samarali hisoblanadi; xalqaro mijozlar bo'lsa ingliz tilini ham qo'shish foydali.",
        },
        {
          q: "Yangi sayt qurganda SEO ichiga kiradimi?",
          a: "Ha, biz quradigan har bir landing page ($50 dan) va ko'p sahifali sayt ($150 dan) texnik SEO asoslari bilan topshiriladi.",
        },
      ],
    },
    ru: {
      tldr: "Для выхода в топ Google нужны быстрая техническая база (мета-теги, sitemap, мобильная адаптация, HTTPS) и полезный контент под запросы клиентов на нужном языке. Мы закладываем основы SEO сразу при создании сайтов (лендинг от $50, многостраничный сайт от $150).",
      faq: [
        {
          q: "Через сколько времени виден результат SEO?",
          a: "В отличие от рекламы, SEO даёт накопительный эффект — устойчивый рост обычно заметен через несколько недель или месяцев.",
        },
        {
          q: "Нужен ли сайту в Узбекистане узбекский и русский языки?",
          a: "Да, клиенты часто ищут услуги на обоих языках, поэтому мультиязычная структура заметно увеличивает поисковый охват.",
        },
        {
          q: "Входит ли базовое SEO в разработку сайта?",
          a: "Да, мы настраиваем техническую базу SEO в каждом лендинге (от $50) и многостраничном сайте (от $150).",
        },
      ],
    },
    en: {
      tldr: "Ranking on Google requires a fast, clean technical foundation (meta tags, sitemap, mobile layout, HTTPS) plus helpful content targeting real customer queries. We build SEO fundamentals into every site from day one (landing pages from $50, multi-page sites from $150).",
      faq: [
        {
          q: "How long does SEO take to show results?",
          a: "Unlike paid ads, SEO compounds over time; steady improvements typically appear over several weeks to a few months.",
        },
        {
          q: "Should a business website in Uzbekistan be multilingual?",
          a: "Yes, offering Uzbek (Latin) and Russian — and English if relevant — helps capture searches from a much wider local audience.",
        },
        {
          q: "Do your websites include technical SEO setup?",
          a: "Yes, every landing page (from $50) and multi-page website (from $150) we build includes core technical SEO configuration.",
        },
      ],
    },
  },

  "click-payme-tolov-ulash": {
    uz: {
      tldr: "Click, Payme yoki Uzum to'lovini ulash uchun MChJ yoki YaTT, bank hisob raqami va tayyor sayt yoki Telegram bot kerak bo'ladi. Texnik integratsiya bir necha ish kunini oladi va odatda murakkab bot ($150 dan) yoki ko'p sahifali sayt ($150 dan) tarkibida bajariladi.",
      faq: [
        {
          q: "Jismoniy shaxs kartasiga Click yoki Payme API ulasa bo'ladimi?",
          a: "Yo'q, rasmiy onlayn to'lov tizimlarini ulash uchun MChJ yoki YaTT hamda bank hisob raqami talab qilinadi.",
        },
        {
          q: "To'lov tizimini ulash qancha vaqt oladi?",
          a: "Texnik ulash bir necha ish kunida bajariladi, umumiy muddat esa to'lov tizimi tomonidan hujjatlarni tasdiqlash tezligiga bog'liq.",
        },
        {
          q: "Bir vaqtda ham Click, ham Payme ulash mumkinmi?",
          a: "Ha, bitta sayt yoki Telegram botga Click, Payme va Uzum to'lovlarini birgalikda ulash mumkin.",
        },
      ],
    },
    ru: {
      tldr: "Для подключения Click, Payme или Uzum нужны ООО или ИП, расчётный счёт в банке и готовый сайт или Telegram-бот. Техническая интеграция занимает несколько рабочих дней и обычно выполняется в рамках сложного бота (от $150) или сайта (от $150).",
      faq: [
        {
          q: "Можно ли подключить Click или Payme на личную карту физлица?",
          a: "Нет, для официальной коммерческой интеграции требуется зарегистрированное ООО или ИП и расчётный счёт.",
        },
        {
          q: "Сколько времени занимает подключение оплаты?",
          a: "Техническая часть обычно занимает несколько рабочих дней, а общий срок зависит от проверки документов платёжной системой.",
        },
        {
          q: "Можно ли подключить Click, Payme и Uzum одновременно?",
          a: "Да, на один сайт или Telegram-бот можно подключить сразу несколько платёжных провайдеров для удобства клиентов.",
        },
      ],
    },
    en: {
      tldr: "Connecting Click, Payme, or Uzum requires a registered business entity (LLC or sole proprietorship), a business bank account, and a live website or Telegram bot. Technical integration takes a few working days and is commonly part of a complex bot (from $150) or multi-page site (from $150).",
      faq: [
        {
          q: "Can I connect Click or Payme to a personal bank card?",
          a: "No, official merchant APIs require a registered business entity and a corporate bank account.",
        },
        {
          q: "How long does payment integration take?",
          a: "The development work usually takes a few working days, while total turnaround depends on merchant document approval.",
        },
        {
          q: "Can we connect Click, Payme, and Uzum together?",
          a: "Yes, a single website or Telegram bot can support multiple local payment providers at the same time.",
        },
      ],
    },
  },

  "crm-tizimi-nima": {
    uz: {
      tldr: "CRM — mijozlar bazasi, arizalar va sotuv bosqichlarini bitta joyda nazorat qiluvchi tizim. Standart jarayonlar uchun tayyor CRM, o'ziga xos biznes jarayonlari va Telegram integratsiyasi uchun esa buyurtma asosida CRM qurish qulay (murakkab tizimlar $150 dan, katta loyihalar kelishiladi).",
      faq: [
        {
          q: "Kichik biznesga CRM rostdan ham kerakmi?",
          a: "Ha, agar arizalar Telegram, telefon va saytdan kelayotgan bo'lsa, CRM bitta ham mijozni unutmaslik va sotuvlarni nazorat qilishga yordam beradi.",
        },
        {
          q: "Tayyor CRM yaxshimi yoki buyurtma asosida qurilganimi?",
          a: "Oddiy sotuv voronkasi uchun tayyor CRM yetarli bo'lishi mumkin; maxsus ish tartibi, oylik obunasiz ishlash va Telegram bot bilan chuqur integratsiya uchun custom CRM afzal.",
        },
        {
          q: "Custom CRM yaratish narxi qancha?",
          a: "Oddiy ariza yig'uvchi botlar $50 dan, admin panelli tizimlar $150 dan boshlanadi; to'liq custom CRM narxi talablarga qarab kelishiladi.",
        },
      ],
    },
    ru: {
      tldr: "CRM — это система для учёта клиентов, заявок и этапов продаж в одном окне. Для типовых задач подойдёт готовая CRM, а для индивидуальных процессов и связки с Telegram выгоднее сделать систему на заказ (сложные решения от $150, крупные проекты — по договорённости).",
      faq: [
        {
          q: "Нужна ли CRM малому бизнесу?",
          a: "Да, как только заявки идут из нескольких каналов, CRM помогает не терять клиентов и контролировать работу менеджеров.",
        },
        {
          q: "Что лучше: готовая CRM или разработка под заказ?",
          a: "Для стандартной воронки подойдёт готовый сервис, а если нужны свои процессы, связка с Telegram-ботом и отсутствие ежемесячной платы за каждого сотрудника — лучше custom CRM.",
        },
        {
          q: "Сколько стоит разработка CRM на заказ?",
          a: "Простые боты для сбора заявок начинаются от $50, системы с админ-панелью — от $150, а полноценная CRM оценивается индивидуально.",
        },
      ],
    },
    en: {
      tldr: "A CRM keeps your customer records, incoming leads, and sales stages organized in one workspace. Ready-made CRMs suit standard pipelines, while custom CRMs shine when you need tailored workflows and tight Telegram integration (complex systems from $150, larger builds scoped individually).",
      faq: [
        {
          q: "Does a small business really need a CRM?",
          a: "Yes, once leads arrive from your website, Telegram, and phone calls, a CRM prevents missed follow-ups and protects your customer history.",
        },
        {
          q: "Should we pick a ready-made CRM or build a custom one?",
          a: "Ready-made tools work for basic pipelines, while a custom CRM is better if you want zero per-user subscription fees and tight integration with your bot and website.",
        },
        {
          q: "How much does a custom CRM cost?",
          a: "Simple lead bots start from $50, admin-panel systems from $150, and full custom CRM platforms are scoped individually after a free consultation.",
        },
      ],
    },
  },

  "pentest-nima-sayt-xavfsizligi-tekshiruvi": {
    uz: {
      tldr: "Pentest — sayt, bot yoki serverdagi zaifliklarni xakerlardan oldin aniqlab, aniq hisobot va tuzatish rejasi beruvchi xavfsizlik tekshiruvi. Biz pentestni faqat o'zingizga tegishli tizimlarda, rasmiy yozma ruxsat va to'liq maxfiylik bilan o'tkazamiz.",
      faq: [
        {
          q: "Pentest saytning ishlashiga zarar yetkazmaydimi?",
          a: "Yo'q, tekshiruv oldindan kelishilgan chegarada va ehtiyotkor usullar bilan o'tkaziladi, maqsad tizimni buzish emas, zaifliklarni xavfsiz aniqlashdir.",
        },
        {
          q: "Boshqa birovning saytini tekshirib bera olasizmi?",
          a: "Yo'q, biz xavfsizlik auditini faqat sizga tegishli tizimlarda va egasining rasmiy yozma ruxsati bilan amalga oshiramiz.",
        },
        {
          q: "Pentest natijasida nima olasiz?",
          a: "Siz topilgan zaifliklar ro'yxati, ularning xavflilik darajasi va har birini yopish bo'yicha aniq tavsiyalar yozilgan hisobot olasiz.",
        },
      ],
    },
    ru: {
      tldr: "Пентест — это контролируемая проверка безопасности сайта, бота или сервера, позволяющая найти и закрыть уязвимости до реальной атаки. Мы проводим аудит только для ваших систем при наличии письменного разрешения и с полной конфиденциальностью.",
      faq: [
        {
          q: "Не сломает ли пентест работающий сайт?",
          a: "Нет, проверка проходит аккуратно в согласованных границах, чтобы выявить слабые места без сбоев в работе сервиса.",
        },
        {
          q: "Проверяете ли вы чужие сайты?",
          a: "Нет, мы работаем исключительно с вашими ресурсами и только по официальному письменному разрешению владельца.",
        },
        {
          q: "Что клиент получает по итогам пентеста?",
          a: "Подробный и понятный отчёт со списком найденных уязвимостей, оценкой их критичности и конкретными шагами по исправлению.",
        },
      ],
    },
    en: {
      tldr: "Penetration testing is a controlled security review of your website, bot, or server to find and fix vulnerabilities before attackers do. We only test systems you own, strictly with formal written permission and full confidentiality.",
      faq: [
        {
          q: "Will a pentest disrupt my live website?",
          a: "No, testing follows agreed boundaries and safe methods designed to uncover weaknesses without disrupting normal operations.",
        },
        {
          q: "Can you test a third-party website?",
          a: "No, we only perform security audits on systems you own and only after receiving formal written authorization.",
        },
        {
          q: "What do we receive after the security review?",
          a: "You receive a clear report listing each finding by severity along with practical steps to fix it, plus verification once patched.",
        },
      ],
    },
  },

  "logistika-uchun-sayt-va-bot": {
    uz: {
      tldr: "Logistika biznesi uchun sayt va Telegram bot yuk e'lonlarini tartibga solish, haydovchilarni tez topish va yo'nalishlar bo'yicha narx statistikasini yuritishga yordam beradi (biz qurgan qimmatyuklar.uz misolida). Oddiy bot va landing $50 dan, murakkab sayt/bot $150 dan, katta platformalar kelishiladi.",
      faq: [
        {
          q: "Logistika kompaniyasi uchun sayt va bot qanday foyda beradi?",
          a: "Sayt Google orqali yangi mijozlar va hamkorlarni olib keladi, Telegram bot esa yuk e'lonlarini haydovchilarga tezkor yetkazib dispetcher ishini yengillashtiradi.",
        },
        {
          q: "qimmatyuklar.uz qanday imkoniyatlarga ega?",
          a: "Biz qurgan qimmatyuklar.uz platformasida yuk e'lonlari lentasi hamda yo'nalishlar bo'yicha narx statistikasi jamlangan.",
        },
        {
          q: "Logistika uchun sayt yoki bot narxi qancha?",
          a: "Oddiy bot yoki landing page $50 dan, murakkab bot va ko'p sahifali sayt $150 dan boshlanadi; yirik yuk portallari hajmiga qarab kelishiladi.",
        },
      ],
    },
    ru: {
      tldr: "Сайт и Telegram-бот для логистики упорядочивают ленту грузов, ускоряют поиск водителей и показывают статистику цен по направлениям (как в нашем проекте qimmatyuklar.uz). Простые боты и лендинги — от $50, сложные решения — от $150, крупные порталы — по договорённости.",
      faq: [
        {
          q: "Зачем логистической компании сайт и Telegram-бот вместе?",
          a: "Сайт приводит клиентов из Google и укрепляет доверие, а Telegram-бот автоматизирует рассылку грузов и связь с водителями.",
        },
        {
          q: "Что реализовано в проекте qimmatyuklar.uz?",
          a: "На разработанной нами платформе qimmatyuklar.uz объединены лента объявлений о грузах и статистика цен по направлениям.",
        },
        {
          q: "Сколько стоит создать сайт или бота для грузоперевозок?",
          a: "Простой бот или лендинг начинаются от $50, сложный бот или многостраничный сайт — от $150, а масштабные платформы оцениваются индивидуально.",
        },
      ],
    },
    en: {
      tldr: "A website and Telegram bot for logistics organize cargo listings, connect drivers faster, and track route price statistics (as in our project qimmatyuklar.uz). Simple bots and landing pages start from $50, complex systems from $150, and full platforms are scoped individually.",
      faq: [
        {
          q: "Why combine a website and Telegram bot for a logistics business?",
          a: "The website captures shippers searching on Google, while the Telegram bot delivers matching cargo alerts to drivers and cuts manual dispatch work.",
        },
        {
          q: "What does qimmatyuklar.uz include?",
          a: "Our platform qimmatyuklar.uz combines a structured cargo listings feed with route-based price statistics in one place.",
        },
        {
          q: "How much does a logistics website or bot cost?",
          a: "Simple bots and landing pages start from $50, complex bots and multi-page sites from $150, and larger freight portals are priced by scope.",
        },
      ],
    },
  },
};
