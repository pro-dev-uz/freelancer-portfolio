import { Globe2, Bot, Megaphone, Gauge, Smartphone, Sparkles } from "lucide-react";

export const morePosts2 = [
  {
    slug: "uz-domen-va-hosting",
    date: "2026-12-15",
    icon: Globe2,
    color: "from-blue-500 to-cyan-400",
    grad: ["#3b82f6", "#22d3ee"],
    tags: [".uz Domen", "Hosting", "Web Sayt"],
    uz: {
      title: ".uz domen va hosting qanday olinadi, qancha turadi va nima tanlash kerak?",
      excerpt: ".uz domenini ro'yxatdan o'tkazish tartibi, narx nimaga bog'liqligi hamda biznes saytingiz uchun to'g'ri hosting tanlash bo'yicha amaliy qo'llanma.",
      read: "6 daqiqa",
      body: [
        {
          h: ".uz domen nima va qanday ro'yxatdan o'tkaziladi?",
          p: [
            "Domen — bu saytingizning internetdagi manzili, masalan kompaniyangiz nomi bilan tugaydigan .uz manzil. O'zbekistonda ishlaydigan bizneslar uchun .uz zonasi mahalliy mijozlarda ishonch uyg'otadi va Google mahalliy qidiruvida hududiy moslikni ko'rsatadi.",
            "Domenni olish uchun rasmiy .uz ro'yxatchilaridan biriga murojaat qilinadi: avval bo'sh nom tekshiriladi, so'ngra jismoniy shaxs pasporti yoki yuridik shaxs rekvizitlari bilan ro'yxatdan o'tkaziladi. Domen egasi sifatida albatta o'zingiz yoki kompaniyangiz ko'rsatilishi kerak, shunda manzil ustidan to'liq nazorat sizda qoladi.",
          ],
        },
        {
          h: ".uz domen va hosting narxi nimaga bog'liq?",
          p: [
            "Domen narxi qat'iy bitta raqam emas — u tanlangan domen ro'yxatchisi narxiga va ro'yxatdan o'tkazish muddatiga bog'liq bo'ladi. Shuningdek, yangilash (uzaytirish) shartlari ham ro'yxatchilar o'rtasida farq qilishi mumkin, shuning uchun xarid oldidan rasmiy tariflarni tekshirish muhim.",
            "Hosting narxi esa saytning hajmi, tashrif buyuruvchilar oqimi va texnik talablariga qarab o'zgaradi. Oddiy vizitka yoki landing sahifa uchun yengil hosting kifoya qiladi, murakkab backend va ma'lumotlar bazasiga ega loyihalar esa kuchliroq server talab qiladi.",
          ],
        },
        {
          h: "Sayt uchun qanday hosting turini tanlash kerak?",
          p: [
            "Hozirda uchta asosiy variant bor: oddiy umumiy hosting (shared hosting), virtual server (VPS) va zamonaviy statik yoki bulutli (cloud) hosting. Statik va landing sahifalar uchun tezkor bulutli hosting qulay, chunki u tez yuklanadi va xavfsizlik sertifikati bilan birga ishlaydi.",
            "Agar saytingizda shaxsiy kabinet, Telegram bot, to'lov tizimlari yoki CRM bilan integratsiya bo'lsa, alohida VPS server tanlagan ma'qul. VPS sizga resurslarni boshqarish, dasturlarni erkin sozlash va barqaror ishlash imkonini beradi.",
          ],
        },
        {
          h: "Domen va hosting tanlashda e'tibor beriladigan muhim jihatlar",
          p: [
            "Domen nomi qisqa, oson esda qoladigan va telefon orqali aytganda xato yozilmaydigan bo'lishi kerak. Ortiqcha chiziqcha va tushunarsiz qisqartmalardan qochish mijozlarga saytingizni tez topishda yordam beradi.",
            "Hostingda esa HTTPS (SSL sertifikat), muntazam zaxira nusxa (backup) va barqaror tezlik bo'lishi shart. Ayniqsa O'zbekistondagi foydalanuvchilar uchun serverning javob berish tezligi sayt ochilishiga bevosita ta'sir qiladi.",
          ],
        },
        {
          h: "Biz domen va hosting sozlashda qanday yordam beramiz?",
          p: [
            "Biz sayt yaratish jarayonida domen tanlash, DNS yozuvlarini ulash, SSL sertifikat yoqish va hostingga joylash ishlarini to'liq tushuntirib, yo'lga qo'yib beramiz. Bizda landing page va oddiy Telegram botlar $50 dan, ko'p sahifali saytlar va murakkab botlar $150 dan boshlanadi, katta loyihalar esa kelishiladi.",
            "Saytingiz uchun qaysi domen va hosting mos kelishini aniqlashda yordam kerak bo'lsa, bepul maslahat uchun Telegram'da @DevPro_admin ga yozing.",
          ],
        },
      ],
    },
    ru: {
      title: "Как купить домен .uz и выбрать хостинг для сайта в Узбекистане",
      excerpt: "Порядок регистрации домена .uz, от чего зависит стоимость и какой тип хостинга выбрать под лендинг, корпоративный сайт или сервис.",
      read: "6 минут",
      body: [
        {
          h: "Что такое домен .uz и как его зарегистрировать?",
          p: [
            "Домен — это адрес вашего сайта в интернете, например с окончанием .uz. Для компаний, работающих на рынке Узбекистана, зона .uz повышает доверие местных клиентов и помогает поисковым системам точнее определять регион бизнеса.",
            "Регистрация проходит через официального регистратора зоны .uz: сначала проверяется свободное имя, затем домен оформляется на паспорт физлица или реквизиты компании. Важно оформлять домен именно на себя или свою организацию, чтобы сохранять полный контроль над адресом.",
          ],
        },
        {
          h: "От чего зависит цена домена .uz и хостинга?",
          p: [
            "Точная стоимость домена зависит от тарифов выбранного регистратора и срока регистрации. Условия продления тоже могут отличаться у разных провайдеров, поэтому перед покупкой стоит проверить актуальные цены напрямую у официального регистратора.",
            "Стоимость хостинга определяется типом проекта, объёмом файлов и нагрузкой. Для небольшого лендинга достаточно базового размещения, а для сайта с личным кабинетом, базой данных или ботом потребуется более производительный сервер.",
          ],
        },
        {
          h: "Какой тип хостинга выбрать для вашего сайта?",
          p: [
            "На практике выбирают между тремя вариантами: обычным виртуальным хостингом (shared), виртуальным выделенным сервером (VPS) и современным статическим или облачным хостингом. Для лендингов и презентационных сайтов отлично подходит быстрый облачный хостинг с готовым HTTPS.",
            "Если проект включает серверную логику, Telegram-бота, приём онлайн-оплаты или интеграцию с CRM, разумнее выбрать VPS. Он даёт стабильные ресурсы, гибкую настройку окружения и независимость от соседних сайтов.",
          ],
        },
        {
          h: "На что обратить внимание перед покупкой?",
          p: [
            "Имя домена должно быть коротким, легко читаться и без ошибок восприниматься на слух. Чем меньше дефисов и сложных сокращений, тем проще клиенту запомнить адрес и найти вас снова.",
            "При выборе хостинга обязательны поддержка HTTPS (SSL-сертификат), регулярное резервное копирование и высокая скорость отклика сервера. Стабильный хостинг напрямую влияет и на удобство посетителей, и на позиции сайта в Google.",
          ],
        },
        {
          h: "Как мы помогаем с доменом, хостингом и запуском сайта?",
          p: [
            "При разработке сайта мы помогаем подобрать домен, настроить DNS, подключить SSL-сертификат и аккуратно выложить проект на хостинг. У нас лендинг и простой Telegram-бот начинаются от $50, многостраничный сайт и сложный бот — от $150, а крупные проекты обсуждаются индивидуально.",
            "Если не знаете, какой хостинг подойдёт именно под вашу задачу, напишите в Telegram на @DevPro_admin для бесплатной консультации.",
          ],
        },
      ],
    },
    en: {
      title: "How to register a .uz domain and choose the right hosting",
      excerpt: "How .uz domain registration works, what affects pricing, and which hosting setup fits a landing page, business site, or web app.",
      read: "6 min",
      body: [
        {
          h: "What is a .uz domain and how do you register one?",
          p: [
            "A domain is your website address on the internet, and the .uz extension is Uzbekistan's national domain zone. For local businesses, a .uz address builds immediate familiarity with customers and signals regional relevance to search engines.",
            "Registration goes through an official .uz domain registrar: you check if your desired name is available, then register it using individual or company details. Always make sure the domain is registered under your own name or company so you keep full ownership.",
          ],
        },
        {
          h: "What determines .uz domain and hosting costs?",
          p: [
            "Domain pricing is not a single fixed figure — it depends on the registrar you choose and the registration period. Renewal terms can also vary between registrars, so it is best to check current official rates before purchasing.",
            "Hosting costs depend on the size of your website, expected traffic, and technical requirements. A lightweight landing page needs minimal server resources, while a web app with databases, bots, or payment webhooks requires a stronger server.",
          ],
        },
        {
          h: "Which type of hosting should you pick?",
          p: [
            "Most websites use one of three options: shared hosting, a virtual private server (VPS), or modern static and cloud hosting. For landing pages and fast informational sites, static or cloud hosting is ideal because it delivers quick loading times and automatic HTTPS.",
            "If your project runs backend code, a Telegram bot, online payments, or CRM integrations, a VPS is usually the smarter choice. It provides dedicated resources, full configuration control, and reliable uptime.",
          ],
        },
        {
          h: "Key details to check before choosing",
          p: [
            "Pick a domain name that is short, easy to spell, and clear when spoken over the phone. Avoiding extra hyphens and confusing abbreviations makes it easier for customers to remember and share your website.",
            "For hosting, make sure you have HTTPS (SSL certificate), automatic backups, and fast server response times. Reliable hosting improves both visitor experience and Google search performance.",
          ],
        },
        {
          h: "How we help you launch smoothly",
          p: [
            "When we build your site, we guide you through choosing a domain, configuring DNS records, enabling SSL, and deploying to the right hosting. Our landing pages and simple Telegram bots start from $50, multi-page sites and complex bots from $150, and larger custom projects are scoped individually.",
            "If you want advice on the best domain and hosting setup for your business, message us on Telegram at @DevPro_admin for a free consultation.",
          ],
        },
      ],
    },
  },

  {
    slug: "ai-chatbot-biznes-uchun",
    date: "2026-12-15",
    icon: Bot,
    color: "from-violet-500 to-purple-400",
    grad: ["#8b5cf6", "#c084fc"],
    tags: ["AI Chatbot", "Telegram", "Avtomatlashtirish"],
    uz: {
      title: "Biznes uchun AI chatbot: nima qila oladi, nima qila olmaydi va qanday ishga tushiriladi?",
      excerpt: "Telegram va sayt uchun AI chatbotlarning real imkoniyatlari, cheklovlari va biznes jarayoniga xavfsiz joriy qilish bosqichlari.",
      read: "6 daqiqa",
      body: [
        {
          h: "Biznes uchun AI chatbot nima va qayerda ishlaydi?",
          p: [
            "AI chatbot — bu sun'iy intellekt asosida mijozlarning savollarini tabiiy tilda tushunib, kompaniyangiz ma'lumotlari asosida javob beradigan yordamchi. U Telegram bot ichida ham, web-saytingizdagi chat oynasida ham ishlashi mumkin.",
            "Oddiy tugmali botdan farqli o'laroq, AI chatbot erkin yozilgan savollarni tushunadi: mijoz xizmat shartlari, ish vaqti, yetkazib berish yoki narx oralig'ini o'z so'zi bilan so'rasa ham aniq javob oladi.",
          ],
        },
        {
          h: "AI chatbot biznesda nimalar qila oladi?",
          p: [
            "U tunu kun dam olmasdan tez-tez beriladigan savollarga javob beradi, mijozning ehtiyojini aniqlaydi va ism, telefon raqami hamda talabini yig'ib menejerga tayyor ariza sifatida uzatadi. Shuningdek, o'zbek, rus va ingliz tillarida birdek muloqot qila oladi.",
            "Katalog yoki xizmatlar ro'yxati bo'yicha dastlabki maslahat berish, mos variantni tavsiya qilish va murakkab savol tug'ilganda suhbatni jonli operatorga o'tkazish ham uning kuchli tomonlaridandir.",
          ],
        },
        {
          h: "AI chatbot nimalar qila olmaydi?",
          p: [
            "AI chatbot sehrli vosita emas — agar unga kompaniyangiz haqida aniq va yangilangan ma'lumot berilmasa, u o'zidan taxminiy javob to'qib chiqarishi mumkin. Shuning uchun qat'iy bilim bazasi va cheklov qoidalari bo'lmasa, uni nazoratsiz qo'yib bo'lmaydi.",
            "Shuningdek, u murakkab nizoli vaziyatlarda inson o'rnini to'liq bosa olmaydi, shartnomaviy majburiyat yoki ruxsatsiz chegirma va'da qilmasligi kerak. Eng to'g'ri model — takroriy savollarni AI ga, muhim kelishuvlarni esa menejerga topshirishdir.",
          ],
        },
        {
          h: "AI chatbotni biznesga qanday ishga tushirish kerak?",
          p: [
            "Birinchi qadam — mijozlar eng ko'p so'raydigan savollar, xizmat tavsiflari va qoidalarni bitta tartibli hujjatga jamlash. Ikkinchi qadam — chatbot qayerda ishlashini (Telegram, sayt yoki ikkalasi) va qaysi holatda menejerga ulanishini belgilash.",
            "Uchinchi qadamda biz tizimni qat'iy qoidalar bilan sozlaymiz, real mijoz savollari bilan sinovdan o'tkazamiz va faqat aniq javob berishiga ishonch hosil qilgach ishga tushiramiz. Keyinchalik suhbatlar tahlili asosida bilim bazasini boyitib borish mumkin.",
          ],
        },
        {
          h: "Narxlar va qanday boshlash mumkin?",
          p: [
            "Oddiy Telegram botlar va landing sahifalar $50 dan, murakkab botlar va ko'p sahifali saytlar $150 dan boshlanadi. Maxsus bilim bazasi, CRM ulanishi va murakkab mantiqqa ega AI chatbot loyihalari esa talab hajmiga qarab kelishiladi.",
            "Biznesingizga AI chatbot foyda beradimi yoki oddiy bot yetarlimi, birga ko'rib chiqamiz. Bepul maslahat uchun Telegram'da @DevPro_admin ga yozing.",
          ],
        },
      ],
    },
    ru: {
      title: "AI-чатбот для бизнеса: что он умеет, чего не может и как его запустить",
      excerpt: "Реальные возможности AI-чатботов для Telegram и сайта, их ограничения и пошаговый план безопасного внедрения в бизнес.",
      read: "6 минут",
      body: [
        {
          h: "Что такое AI-чатбот и где он работает?",
          p: [
            "AI-чатбот — это помощник на базе искусственного интеллекта, который понимает вопросы клиентов на обычном языке и отвечает по базе знаний вашей компании. Его можно запустить как в Telegram-боте, так и в виджете чата на сайте.",
            "В отличие от классического кнопочного меню, AI-бот понимает свободную речь: клиент может задать вопрос своими словами о сроках, услугах или условиях работы и сразу получить внятный ответ.",
          ],
        },
        {
          h: "Что AI-чатбот реально умеет делать?",
          p: [
            "Он круглосуточно отвечает на типовые вопросы, уточняет задачу клиента и передаёт менеджеру уже собранную заявку с контактами и деталями. Бот также свободно общается на узбекском, русском и английском языках.",
            "Кроме того, AI-бот помогает сориентироваться в каталоге услуг, подбирает подходящий вариант и при нестандартном запросе аккуратно переводит диалог на живого сотрудника.",
          ],
        },
        {
          h: "Чего AI-чатбот не может и где его границы?",
          p: [
            "AI-бот не читает мысли и не заменяет порядок в данных: если не загрузить точное описание услуг и правил, модель может начать фантазировать. Поэтому без чёткой базы знаний и строгих ограничений выпускать бота к клиентам нельзя.",
            "Он также не заменяет человека в сложных спорных ситуациях и не должен самостоятельно обещать скидки или юридические условия. Лучшая схема — отдать боту рутину и первичную консультацию, а ключевые переговоры оставить менеджеру.",
          ],
        },
        {
          h: "Как правильно запустить AI-чатбота в бизнесе?",
          p: [
            "Первый шаг — собрать частые вопросы клиентов, описания услуг, цены и правила компании в структурированную базу знаний. Второй шаг — выбрать канал (Telegram, сайт или оба сразу) и прописать сценарий передачи диалога оператору.",
            "Далее мы настраиваем ограничения, подключаем интеграции и тестируем бота на реальных вопросах, чтобы исключить неточные ответы. После запуска базу знаний легко обновлять по мере появления новых услуг.",
          ],
        },
        {
          h: "Стоимость и с чего начать?",
          p: [
            "Простые Telegram-боты и лендинги у нас начинаются от $50, сложные боты и многостраничные сайты — от $150. Стоимость AI-чатбота с индивидуальной базой знаний и интеграциями обсуждается отдельно по объёму задач.",
            "Мы честно подскажем, нужен ли вам именно AI-бот или задачу проще закрыть классическим ботом. Напишите в Telegram на @DevPro_admin для бесплатной консультации.",
          ],
        },
      ],
    },
    en: {
      title: "AI chatbots for business: what they can do, what they cannot, and how to launch one",
      excerpt: "A realistic look at AI chatbots for Telegram and websites, their strengths and limits, and the steps to deploy one safely.",
      read: "6 min",
      body: [
        {
          h: "What is a business AI chatbot and where does it run?",
          p: [
            "An AI chatbot is an assistant powered by artificial intelligence that understands customer questions in natural language and responds using your company's information. It can run inside a Telegram bot, on your website chat widget, or both.",
            "Unlike rigid button-only menus, an AI chatbot handles free-form questions. Visitors can ask about services, schedules, or delivery terms in their own words and receive clear, immediate answers.",
          ],
        },
        {
          h: "What an AI chatbot can do well",
          p: [
            "It answers routine inquiries around the clock, qualifies incoming leads, and hands structured requests with contact details straight to your sales team. It can also switch naturally between Uzbek, Russian, and English.",
            "AI chatbots are strong at guiding visitors through a service list, explaining basic options, and escalating complex or sensitive conversations to a human team member.",
          ],
        },
        {
          h: "What an AI chatbot cannot do",
          p: [
            "An AI chatbot is only as reliable as the information you give it. Without a clear, up-to-date knowledge base and strict instructions, it can guess or give inaccurate answers, so guardrails are mandatory.",
            "It also cannot replace human judgment in disputes, custom negotiations, or legal commitments. The healthiest setup lets the bot handle repetitive questions and lead intake while your team closes important deals.",
          ],
        },
        {
          h: "How to launch an AI chatbot step by step",
          p: [
            "Start by collecting your real customer FAQs, service details, and business rules into one clean document. Next, decide where the bot will live (Telegram, website, or both) and define exact rules for transferring chats to a human operator.",
            "We then configure strict response boundaries, connect lead notifications or CRM tools, and test the bot against realistic customer questions before going live. After launch, you can refine the knowledge base as your business evolves.",
          ],
        },
        {
          h: "Pricing and next steps",
          p: [
            "Simple Telegram bots and landing pages start from $50, while complex bots and multi-page websites start from $150. Custom AI chatbot systems with tailored knowledge bases and integrations are scoped individually.",
            "If you want to know whether an AI chatbot or a simpler bot fits your workflow better, message us on Telegram at @DevPro_admin for a free consultation.",
          ],
        },
      ],
    },
  },

  {
    slug: "instagram-yoki-sayt",
    date: "2026-12-15",
    icon: Megaphone,
    color: "from-pink-500 to-orange-400",
    grad: ["#ec4899", "#fb923c"],
    tags: ["Instagram", "Web Sayt", "Marketing"],
    uz: {
      title: "Biznesga Instagram sahifa yetarlimi yoki sayt ham kerakmi?",
      excerpt: "Instagram va web-saytning kuchli hamda zaif tomonlari, qaysi bosqichda sayt zarur bo'lishi va ikkalasini birga ishlatish foydasi.",
      read: "5 daqiqa",
      body: [
        {
          h: "Instagram sahifa qachon yetarli bo'lishi mumkin?",
          p: [
            "Yangi boshlayotgan kichik biznes, shaxsiy brend yoki vizual mahsulot (masalan, pishiriqlar, kiyim yoki go'zallik xizmatlari) uchun Instagram tez boshlashga yordam beradi. U yerda rasm va videolar orqali auditoriya yig'ish, stories orqali jonli aloqa qilish qulay.",
            "Agar mijozlaringiz faqat obunachilaringizdan kelsa va buyurtmalar soni kam bo'lsa, dastlabki bosqichda Instagram bilan ishlash tabiiy tanlovdir. Lekin biznes o'sgani sari faqat ijtimoiy tarmoqqa tayanish cheklovlar keltirib chiqaradi.",
          ],
        },
        {
          h: "Faqat Instagram'ga tayanishning qanday xavflari bor?",
          p: [
            "Instagram sahifasi sizga to'liq tegishli emas — platforma algoritmlari o'zgarishi, qamrov pasayishi yoki akkaunt vaqtincha bloklanishi mumkin. Bunday holatda butun mijoz oqimi bir kunda to'xtab qolishi xavfi bor.",
            "Bundan tashqari, Instagram'da katta xizmatlar ro'yxati, aniq narxlar va batafsil shartlarni tartibli ko'rsatish qiyin. Mijoz eski postlar orasidan ma'lumot qidirishga erinib, Direct'da bir xil savollarni qayta-qayta yozadi.",
          ],
        },
        {
          h: "Web-sayt biznesga nima qo'shadi?",
          p: [
            "Sayt — bu sizning to'liq nazoratingizdagi rasmiy maydon. U Google qidiruvidan tayyor ehtiyoj bilan kelgan mijozlarni olib keladi, ya'ni sizni ilgari tanimagan odamlar ham xizmat qidirganda aynan sizni topadi.",
            "Saytda katalog, narxlar, ish namunalari, tez-tez so'raladigan savollar va ariza formasi tartibli joylashadi. Ayniqsa B2B hamkorlar, yirik buyurtmachilar va jiddiy xizmat qidiruvchilar uchun rasmiy sayt borligi katta ishonch belgisi hisoblanadi.",
          ],
        },
        {
          h: "Eng samarali yechim: Instagram + sayt birgalikda",
          p: [
            "Instagram va sayt bir-birining o'rnini bosmaydi, balki bir-birini to'ldiradi. Instagram auditoriya jalb qiladi, ishonch uyg'otadi va brendni tanitadi; bio'dagi havola orqali o'tilgan sayt esa mijozga hamma tafsilotlarni ko'rsatib, arizani qabul qiladi.",
            "Natijada menejerlar Direct'da bir xil savollarga soatlab javob yozishdan qutuladi, saytdan tushgan arizalar esa to'g'ridan-to'g'ri Telegram yoki CRM'ga tartibli kelib tushadi.",
          ],
        },
        {
          h: "Qaysi saytdan boshlagan ma'qul va narxi qancha?",
          p: [
            "Agar Instagram'dan kelayotgan mijozlar uchun ixcham sahifa kerak bo'lsa, landing page ($50 dan) ajoyib start bo'ladi. Bir nechta xizmat yo'nalishi va Google SEO orqali doimiy mijoz olish uchun esa ko'p sahifali sayt ($150 dan) tanlanadi, katta loyihalar kelishiladi.",
            "Biznesingiz uchun Instagram yoniga qanday sayt eng foydali bo'lishini birga rejalashtirishimiz mumkin. Bepul maslahat uchun Telegram'da @DevPro_admin ga yozing.",
          ],
        },
      ],
    },
    ru: {
      title: "Достаточно ли бизнесу страницы в Instagram или нужен ещё и сайт?",
      excerpt: "Плюсы и ограничения Instagram, зачем компании собственный сайт и как связка соцсети и сайта помогает получать больше заявок.",
      read: "5 минут",
      body: [
        {
          h: "Когда страницы в Instagram бывает достаточно?",
          p: [
            "На самом старте для небольшого бизнеса, личного бренда или визуальных товаров (одежда, десерты, бьюти-услуги) Instagram даёт быстрый вход. Через фото, ролики и сторис удобно знакомить аудиторию с продуктом и общаться напрямую.",
            "Пока заказов немного и клиенты приходят в основном из подписчиков, одной соцсети может хватать. Но по мере роста бизнеса зависимость только от Instagram начинает тормозить продажи.",
          ],
        },
        {
          h: "Какие риски есть у бизнеса только в Instagram?",
          p: [
            "Аккаунт в соцсети не принадлежит вам полностью: алгоритмы меняются, охваты падают, а страницу могут временно ограничить или заблокировать. В такой ситуации поток обращений может резко остановиться.",
            "Кроме того, в ленте неудобно показывать структурированный каталог, условия работы и подробные ответы на вопросы. Клиенты не хотят искать старые посты и пишут одно и то же в Direct, перегружая менеджеров.",
          ],
        },
        {
          h: "Что даёт собственный веб-сайт?",
          p: [
            "Сайт — это ваша собственная площадка, которую вы полностью контролируете. Главное его преимущество — клиенты из поиска Google, которые уже ищут конкретную услугу и готовы оставить заявку.",
            "На сайте услуги, цены, примеры работ, частые вопросы и форма заказа собраны в понятной структуре. Для корпоративных клиентов и серьёзных заказов наличие официального сайта заметно повышает доверие.",
          ],
        },
        {
          h: "Лучшая стратегия: Instagram и сайт в связке",
          p: [
            "Instagram и сайт не конкурируют, а усиливают друг друга. Соцсеть привлекает внимание и прогревает интерес, а сайт по ссылке в профиле даёт полную информацию и аккуратно собирает заявки.",
            "Так команда тратит меньше времени на однотипные переписки в Direct, а все обращения с сайта сразу поступают в Telegram или CRM в структурированном виде.",
          ],
        },
        {
          h: "С какого сайта лучше начать и сколько это стоит?",
          p: [
            "Чтобы быстро принимать заявки из Instagram и рекламы, достаточно landing page — у нас он стоит от $50. Если нужно несколько разделов и продвижение в Google, подойдёт многостраничный сайт от $150, а крупные проекты обсуждаются индивидуально.",
            "Мы поможем выбрать формат сайта, который усилит ваш Instagram без лишних расходов. Напишите в Telegram на @DevPro_admin для бесплатной консультации.",
          ],
        },
      ],
    },
    en: {
      title: "Is an Instagram page enough for your business, or do you also need a website?",
      excerpt: "The strengths and limits of relying only on Instagram, what a website adds, and how combining both channels drives steady leads.",
      read: "5 min",
      body: [
        {
          h: "When is an Instagram page enough to start?",
          p: [
            "For a brand-new small business, personal brand, or visual offer such as fashion, food, or beauty services, Instagram is an easy place to launch. Photos, reels, and stories let you showcase your work and talk to followers quickly.",
            "When order volume is small and most buyers already follow you, starting on Instagram makes practical sense. As soon as you want predictable growth, however, relying on a single social network shows clear limits.",
          ],
        },
        {
          h: "The risks of depending only on Instagram",
          p: [
            "You do not truly own your Instagram profile — reach shifts with algorithm changes, and accounts can be restricted or suspended unexpectedly. If your entire business lives there, your sales channel can disappear overnight.",
            "Instagram also makes it hard to organize a detailed service list, transparent pricing, and clear terms. Visitors rarely dig through old posts, so they send the same basic questions to your DMs over and over.",
          ],
        },
        {
          h: "What a dedicated website adds to your business",
          p: [
            "A website is an asset you fully control. Most importantly, it lets customers find you on Google when they are actively searching for your service — reaching buyers who have never seen your Instagram page.",
            "On a website, your offer, portfolio, pricing overview, FAQs, and contact form live in one structured place. For corporate clients and higher-value orders, having an official site strongly reinforces credibility.",
          ],
        },
        {
          h: "The strongest setup: Instagram and website together",
          p: [
            "Instagram and a website work best as partners rather than replacements. Instagram builds awareness and shows your day-to-day work, while the website linked in your bio answers detailed questions and converts visitors into leads.",
            "This saves your team from answering repetitive DMs manually and sends structured inquiries straight from your website into Telegram or your CRM.",
          ],
        },
        {
          h: "Where to start and what it costs",
          p: [
            "If you want a focused page to convert Instagram and ad traffic, a landing page (from $50) is an affordable first step. For multiple service lines and Google SEO, a multi-page website (from $150) is the better choice, while larger platforms are scoped individually.",
            "We can help you plan the right website to pair with your Instagram presence. Message us on Telegram at @DevPro_admin for a free consultation.",
          ],
        },
      ],
    },
  },

  {
    slug: "sayt-tezligi-nega-muhim",
    date: "2026-12-15",
    icon: Gauge,
    color: "from-amber-500 to-yellow-400",
    grad: ["#f59e0b", "#facc15"],
    tags: ["Tezlik", "SEO", "Web Sayt"],
    uz: {
      title: "Sayt tezligi nega muhim: Google va mijozga ta'siri hamda tezlashtirish usullari",
      excerpt: "Sekin sayt nega mijoz va reklama byudjetini yo'qotadi, Google tezlikni qanday baholaydi va saytni tezlashtirishning amaliy usullari.",
      read: "6 daqiqa",
      body: [
        {
          h: "Sayt tezligi mijoz xulq-atvoriga qanday ta'sir qiladi?",
          p: [
            "Foydalanuvchi havolani bosganda sahifa darhol ochilishini kutadi. Agar ekran uzoq vaqt oq bo'lib tursa yoki tugmalar kechikib ishlasa, mijoz taklifingizni ko'rmasdanoq sahifani yopib, raqobatchingizga o'tib ketadi.",
            "O'zbekistonda aksariyat tashriflar mobil internet orqali amalga oshiriladi. Shuning uchun og'ir va sekin sayt nafaqat foydalanuvchi tajribasini buzadi, balki Instagram, Telegram yoki Google reklamasiga sarflangan mablag'ning samarasini ham keskin pasaytiradi.",
          ],
        },
        {
          h: "Google qidiruvida tezlikning o'rni qanday?",
          p: [
            "Google saytlarni baholashda sahifa yuklanish tezligi va foydalanish qulayligini (Core Web Vitals) hisobga oladi. Tez ochiladigan, ekranda sakramaydigan va tugmalarga darhol javob beradigan saytlar qidiruvda yaxshiroq natija ko'rsatadi.",
            "Bundan tashqari, Google birinchi navbatda saytning mobil versiyasini tekshiradi. Kompyuterda yaxshi ko'ringan, lekin telefonda og'ir ishlaydigan sayt qidiruv pozitsiyalarini yo'qotishi mumkin.",
          ],
        },
        {
          h: "Sayt nega sekin ishlaydi? Eng ko'p uchraydigan sabablar",
          p: [
            "Eng keng tarqalgan muammo — siqilmagan katta hajmli rasmlar va videolar. Bitta sahifaga asl o'lchamdagi o'nlab rasmlar joylansa, mobil internetda sahifa juda sekin yuklanadi.",
            "Ikkinchi sabab — og'ir shablonlar, keraksiz plaginlar va ortiqcha tashqi skriptlar. Shuningdek, kuchsiz hosting va keshlash (caching) sozlanmagani ham server javobini sekinlashtiradi.",
          ],
        },
        {
          h: "Saytni tezlashtirishning amaliy usullari",
          p: [
            "Avvalo barcha rasmlarni zamonaviy yengil formatlarga (masalan, WebP) o'tkazish, kerakli o'lchamga keltirish va ekranga tushganda yuklanadigan (lazy loading) qilib sozlash kerak. Bu birinchi ekran ochilishini sezilarli tezlashtiradi.",
            "Keyingi qadam — toza va yengil kod yozish, CSS va JavaScript fayllarini siqish, brauzer keshini yoqish hamda tezkor hosting yoki CDN ishlatish. Biz saytlarni og'ir konstruktorlar o'rniga zamonaviy va tezkor texnologiyalar bilan quramiz.",
          ],
        },
        {
          h: "Tezkor sayt qurish yoki mavjudini tezlashtirish",
          p: [
            "Biz tayyorlaydigan har bir landing page ($50 dan) va ko'p sahifali sayt ($150 dan) boshidanoq tezlik va mobil moslik talablariga javob beradigan qilib ishlab chiqiladi; mavjud saytingizni optimallashtirish ham hajmiga qarab kelishiladi.",
            "Saytingiz nega sekin ochilayotganini tekshirib berishimiz yoki yangi tezkor sayt qurishimiz mumkin. Bepul maslahat uchun Telegram'da @DevPro_admin ga yozing.",
          ],
        },
      ],
    },
    ru: {
      title: "Почему важна скорость сайта: влияние на клиентов и Google, способы ускорения",
      excerpt: "Как медленная загрузка снижает заявки и позиции в Google, из-за чего сайты тормозят и какие шаги реально ускоряют работу.",
      read: "6 минут",
      body: [
        {
          h: "Как скорость загрузки влияет на поведение клиентов?",
          p: [
            "Переходя по ссылке, человек ожидает увидеть страницу сразу. Если экран долго остаётся пустым или кнопки реагируют с задержкой, посетитель закрывает вкладку и уходит к конкурентам, даже не дочитав предложение.",
            "В Узбекистане значительная часть аудитории заходит с мобильного интернета. Поэтому медленный сайт не только портит впечатление о компании, но и снижает отдачу от рекламы в Instagram, Telegram и Google.",
          ],
        },
        {
          h: "Как скорость сайта влияет на позиции в Google?",
          p: [
            "Google учитывает скорость загрузки и стабильность интерфейса (Core Web Vitals) при оценке качества страниц. Быстрые сайты без скачков вёрстки и задержек при нажатии получают преимущество в поиске.",
            "При этом поисковик в первую очередь оценивает мобильную версию сайта. Если на компьютере всё работает нормально, а на смартфоне страница открывается тяжело, позиции могут снижаться.",
          ],
        },
        {
          h: "Почему сайты работают медленно? Частые причины",
          p: [
            "Самая частая причина — тяжёлые несжатые фотографии и видео. Когда на страницу загружают исходные файлы большого размера, мобильный браузер тратит слишком много времени на их скачивание.",
            "Ещё одна проблема — перегруженные шаблоны, лишние плагины и множество сторонних скриптов. Сюда же добавляются слабый хостинг и отсутствие кэширования на стороне сервера и браузера.",
          ],
        },
        {
          h: "Практические способы ускорить сайт",
          p: [
            "В первую очередь стоит перевести изображения в современные лёгкие форматы (например, WebP), подогнать их под нужные размеры и включить отложенную загрузку (lazy loading) для картинок ниже первого экрана.",
            "Далее важно убрать лишние скрипты, сжать CSS и JavaScript, настроить кэширование и использовать быстрый хостинг или CDN. Мы изначально разрабатываем сайты на чистом лёгком коде без тяжёлых конструкторов.",
          ],
        },
        {
          h: "Быстрый сайт с нуля или ускорение текущего",
          p: [
            "Каждый лендинг (от $50) и многостраничный сайт (от $150), который мы создаём, изначально оптимизирован под высокую скорость и смартфоны. Оптимизация уже работающего сайта оценивается индивидуально после проверки.",
            "Если ваш сайт открывается медленно или вы планируете новый быстрый проект, напишите в Telegram на @DevPro_admin для бесплатной консультации.",
          ],
        },
      ],
    },
    en: {
      title: "Why website speed matters: impact on customers, Google, and how to speed it up",
      excerpt: "How slow loading costs leads and rankings, common reasons sites lag on mobile, and practical ways to make your website fast.",
      read: "6 min",
      body: [
        {
          h: "How website speed affects your visitors",
          p: [
            "When someone clicks your link, they expect the page to appear right away. If the screen stays blank or buttons lag, visitors close the tab and move on to a competitor before ever reading your offer.",
            "Most local traffic comes from smartphones over mobile networks. A sluggish website hurts first impressions and quietly wastes the money you spend on Instagram, Telegram, or Google ads.",
          ],
        },
        {
          h: "How speed influences Google rankings",
          p: [
            "Google evaluates loading performance and visual stability through Core Web Vitals. Websites that load quickly, stay steady as they render, and respond smoothly to taps perform better in search results.",
            "Google also prioritizes the mobile version of your site when indexing. A page that feels fine on desktop but drags on phones can lose visibility in search.",
          ],
        },
        {
          h: "Common reasons websites load slowly",
          p: [
            "The most frequent culprit is uncompressed images and large media files. Placing full-resolution photos directly onto a page forces mobile visitors to download far more data than necessary.",
            "Bloated themes, unused plugins, and heavy third-party scripts also slow rendering down. Weak hosting and missing caching make every page visit wait longer for the server to respond.",
          ],
        },
        {
          h: "Practical ways to make your website faster",
          p: [
            "Start by converting images to lightweight modern formats like WebP, sizing them properly, and using lazy loading for visuals below the first screen. This immediately speeds up initial page display.",
            "Next, keep code clean and minimal, minify CSS and JavaScript, enable browser caching, and deploy on reliable hosting or a CDN. We build sites with lightweight modern code rather than bloated templates.",
          ],
        },
        {
          h: "Building a fast site or optimizing an existing one",
          p: [
            "Every landing page (from $50) and multi-page website (from $150) we build is engineered for fast mobile loading from day one, and speeding up an existing site is scoped individually.",
            "If you want us to check why your site feels slow or build a faster one from scratch, message us on Telegram at @DevPro_admin for a free consultation.",
          ],
        },
      ],
    },
  },

  {
    slug: "mobil-ilova-yoki-mini-app",
    date: "2026-12-15",
    icon: Smartphone,
    color: "from-teal-500 to-emerald-400",
    grad: ["#14b8a6", "#34d399"],
    tags: ["Mobil Ilova", "Mini App", "Telegram"],
    uz: {
      title: "Mobil ilova yoki Telegram Mini App: qaysi biri biznesingizga mos?",
      excerpt: "Alohida iOS/Android mobil ilova va Telegram Mini App o'rtasidagi farqlar, afzalliklar hamda biznesingiz uchun to'g'ri tanlov mezonlari.",
      read: "6 daqiqa",
      body: [
        {
          h: "Mobil ilova va Telegram Mini App o'rtasidagi asosiy farq",
          p: [
            "Mobil ilova — bu App Store va Google Play orqali telefonga alohida yuklab olinadigan dastur. Telegram Mini App esa to'g'ridan-to'g'ri Telegram ichida ochiladigan web-ilova bo'lib, alohida o'rnatishni talab qilmaydi.",
            "Tashqi ko'rinishi va qulayligi bo'yicha Mini App mobil ilovaga juda yaqin: unda katalog, savat, xarita, buyurtma tarixi va onlayn to'lov bo'lishi mumkin. Farq esa mijozga yetib borish tezligi va ishlab chiqish murakkabligidadir.",
          ],
        },
        {
          h: "Qachon Telegram Mini App yaxshiroq tanlov?",
          p: [
            "O'zbekistonda mijozlarning katta qismi har kuni Telegram ishlatadi. Yangi ilova yuklab olishga, joy bo'shatishga va SMS orqali qayta ro'yxatdan o'tishga ko'pchilik erinadi; Mini App esa bitta tugma bilan darhol ochiladi.",
            "Yetkazib berish xizmatlari, onlayn do'konlar, salon va klinikalar, kurslar hamda lokal xizmatlar uchun Telegram Mini App tezroq ishga tushadi, ham iOS, ham Android telefonlarda bitta kod bilan ishlaydi va bot orqali bepul xabarnoma yuborish imkonini beradi.",
          ],
        },
        {
          h: "Qachon alohida mobil ilova zarur bo'ladi?",
          p: [
            "Agar loyihangiz telefonda internet bo'lmaganda ham (offline) to'liq ishlashi, fon rejimida GPS kuzatuv, kamera yoki Bluetooth qurilmalar bilan chuqur ishlashi kerak bo'lsa, alohida mobil ilova zarur bo'ladi.",
            "Shuningdek, keng ko'lamli fintech, taksi, murakkab o'yinlar yoki App Store va Google Play qidiruvidan alohida brend sifatida foydalanuvchi yig'ishni maqsad qilgan yirik mahsulotlar uchun native mobil ilova to'g'ri yo'ldir.",
          ],
        },
        {
          h: "Xarajat, muddat va bosqichma-bosqich rivojlanish",
          p: [
            "Mobil ilova yaratishda ham iOS, ham Android talablarini inobatga olish, do'konlar moderatsiyasidan o'tish va har bir yangilanishni alohida chiqarish kerak bo'ladi. Mini App'da esa yangilanishlar serverda yangilanishi bilan barcha mijozlarda darhol ko'rinadi.",
            "Ko'p bizneslar uchun eng aqlli strategiya — avval Telegram bot, Mini App yoki web-sayt orqali talabni sinab ko'rib, real mijozlar bazasi shakllangach kerak bo'lsa alohida mobil ilovaga o'tishdir.",
          ],
        },
        {
          h: "Narxlar va qaysi variantni tanlashda yordam",
          p: [
            "Bizda oddiy Telegram bot va landing sahifalar $50 dan, murakkab botlar va ko'p sahifali saytlar $150 dan boshlanadi. To'liq Telegram Mini App hamda yirik maxsus loyihalar funksionaliga qarab kelishiladi.",
            "Biznesingizga mobil ilova kerakmi yoki Telegram Mini App samaraliroqmi, birga tahlil qilib beramiz. Bepul maslahat uchun Telegram'da @DevPro_admin ga yozing.",
          ],
        },
      ],
    },
    ru: {
      title: "Мобильное приложение или Telegram Mini App: что лучше для вашего бизнеса?",
      excerpt: "Сравнение отдельного приложения для iOS/Android и Telegram Mini App: плюсы, ограничения и критерии выбора под вашу задачу.",
      read: "6 минут",
      body: [
        {
          h: "Главное отличие мобильного приложения от Telegram Mini App",
          p: [
            "Мобильное приложение — это отдельная программа, которую клиент скачивает из App Store или Google Play. Telegram Mini App — это веб-приложение, которое открывается прямо внутри Telegram без установки и лишних шагов.",
            "По интерфейсу Mini App очень близок к мобильному приложению: в нём работают каталог, корзина, карта, история заказов и онлайн-оплата. Основная разница — в барьере входа для клиента и сложности поддержки.",
          ],
        },
        {
          h: "Когда Telegram Mini App — лучший выбор?",
          p: [
            "В Узбекистане клиенты ежедневно пользуются Telegram, а скачивать отдельное приложение ради одного заказа многие не хотят. Mini App запускается по кнопке в боте или по ссылке за пару нажатий.",
            "Для доставки, магазинов, записи в клиники и салоны, образовательных сервисов и локального бизнеса Mini App позволяет быстрее выйти на рынок, работает одновременно на iOS и Android и естественно сочетается с уведомлениями в боте.",
          ],
        },
        {
          h: "Когда действительно нужно отдельное мобильное приложение?",
          p: [
            "Отдельное приложение необходимо, если продукту важны полноценная работа без интернета (offline), фоновый GPS, глубокая работа с камерой, датчиками или Bluetooth-устройствами.",
            "Также нативное приложение оправдано для масштабных сервисов вроде финтеха, такси, сложных платформ и продуктов, которым принципиально присутствие в поиске App Store и Google Play.",
          ],
        },
        {
          h: "Сроки, поддержка и поэтапный запуск",
          p: [
            "Мобильное приложение требует адаптации под две платформы, прохождения модерации в магазинах и регулярных обновлений. В Telegram Mini App любые правки и новые функции появляются у всех пользователей сразу после обновления на сервере.",
            "Практичный подход для большинства компаний — сначала запустить Telegram-бота, Mini App или сайт, проверить спрос на реальных заказах и только при явной необходимости инвестировать в отдельное мобильное приложение.",
          ],
        },
        {
          h: "Стоимость и помощь с выбором формата",
          p: [
            "Простые Telegram-боты и лендинги у нас начинаются от $50, сложные боты и многостраничные сайты — от $150. Полноценные Telegram Mini App и крупные проекты оцениваются индивидуально по объёму функций.",
            "Мы поможем сравнить оба варианта под вашу бизнес-модель без переплат. Напишите в Telegram на @DevPro_admin для бесплатной консультации.",
          ],
        },
      ],
    },
    en: {
      title: "Mobile app vs Telegram Mini App: which one fits your business?",
      excerpt: "Comparing native iOS and Android apps with Telegram Mini Apps so you can pick the right platform without overspending.",
      read: "6 min",
      body: [
        {
          h: "The core difference between a mobile app and a Telegram Mini App",
          p: [
            "A mobile app is a standalone program downloaded from the App Store or Google Play. A Telegram Mini App is a web application that opens right inside Telegram with no installation or extra sign-up screens.",
            "Visually, a Mini App feels close to a native app and supports catalogs, shopping carts, maps, order history, and online payments. The real difference lies in customer friction, launch speed, and maintenance effort.",
          ],
        },
        {
          h: "When a Telegram Mini App is the smarter choice",
          p: [
            "In markets like Uzbekistan where customers already live in Telegram, convincing someone to download a new app is tough. A Mini App removes that barrier and opens immediately from a bot button or link.",
            "For delivery services, retail stores, clinics, salons, courses, and local services, a Mini App launches faster, runs across both iOS and Android from one codebase, and pairs naturally with Telegram bot notifications.",
          ],
        },
        {
          h: "When you actually need a native mobile app",
          p: [
            "A dedicated mobile app makes sense when your product relies on full offline mode, background GPS tracking, deep camera processing, or direct hardware and Bluetooth access.",
            "Large-scale products such as fintech apps, ride-hailing platforms, or consumer apps aiming to acquire users directly through App Store and Google Play search also benefit from native apps.",
          ],
        },
        {
          h: "Maintenance, updates, and scaling step by step",
          p: [
            "Native apps require maintaining two platforms, passing store reviews, and waiting for users to update. With a Telegram Mini App, improvements go live for every customer the moment you update your server.",
            "For most businesses, the safest path is to validate demand with a Telegram bot, Mini App, or website first, then invest in a standalone mobile app only when product requirements truly demand it.",
          ],
        },
        {
          h: "Pricing and choosing the right path",
          p: [
            "Our simple Telegram bots and landing pages start from $50, and complex bots and multi-page websites start from $150. Full-featured Telegram Mini Apps and larger custom builds are scoped individually.",
            "We can review your idea and recommend the most practical format for your stage. Message us on Telegram at @DevPro_admin for a free consultation.",
          ],
        },
      ],
    },
  },

  {
    slug: "saytni-ai-qidiruvga-moslash",
    date: "2026-12-15",
    icon: Sparkles,
    color: "from-indigo-500 to-sky-400",
    grad: ["#6366f1", "#38bdf8"],
    tags: ["AI Qidiruv", "SEO", "GEO"],
    uz: {
      title: "Saytni ChatGPT, Perplexity va Google AI javoblarida qanday chiqarish mumkin?",
      excerpt: "AI qidiruv botlari saytni qanday o'qiydi, nega tayyor HTML muhim, Markdown va llms.txt nima beradi hamda savol-javob bloklarining o'rni.",
      read: "6 daqiqa",
      body: [
        {
          h: "AI qidiruv nima va u oddiy Google qidiruvidan nimasi bilan farq qiladi?",
          p: [
            "Bugun foydalanuvchilar ko'pincha xizmat yoki ma'lumotni nafaqat oddiy qidiruv satrida, balki ChatGPT, Perplexity va Google AI javoblari orqali ham izlamoqda. Bunday tizimlar foydalanuvchiga o'nlab havola emas, balki ishonchli saytlardan olingan tayyor qisqa javob va manba havolasini beradi.",
            "Agar saytingiz texnik va matn jihatidan to'g'ri tayyorlangan bo'lsa, AI tizimlari aynan sizning sahifangizni manba sifatida keltirishi va yangi mijozlarni olib kelishi mumkin.",
          ],
        },
        {
          h: "Nega sahifa tayyor HTML ko'rinishida bo'lishi shart?",
          p: [
            "Ko'pchilik AI qidiruv botlari brauzer kabi JavaScript kodini ishlatib o'tirmaydi — ular sahifaning dastlabki HTML kodini to'g'ridan-to'g'ri o'qiydi. Agar saytingiz faqat JavaScript yuklangandan keyin matn chiqaradigan (bo'sh HTML) qilib qurilgan bo'lsa, AI botlar undagi ma'lumotni umuman ko'rmasligi mumkin.",
            "Shuning uchun muhim sahifalar tayyor HTML (server-side rendering yoki oldindan generatsiya qilingan statik HTML) ko'rinishida uzatilishi kerak. Shunda ham qidiruv tizimlari, ham AI crawlerlar sarlavha, xizmat tavsifi va aloqa ma'lumotlarini xatosiz o'qiydi.",
          ],
        },
        {
          h: "Markdown format va llms.txt fayli haqida nimalarni bilish kerak?",
          p: [
            "Matnlarni toza tuzilmada — aniq sarlavhalar, qisqa paragraflar, ro'yxatlar va kerakli joyda Markdown ko'rinishidagi soddalashtirilgan sahifalar bilan taqdim etish AI modellariga mazmunni tez va aniq ajratib olishga yordam beradi.",
            "So'nggi paytlarda sayt ildiziga llms.txt faylini qo'shish ham ommalashdi: u AI tizimlariga saytdagi asosiy sahifalar ro'yxatini ixcham ko'rsatadi. Shu bilan birga, Google vakillari llms.txt faylini Google qidiruv reytingi uchun ishlatmasligini rasman aytgan — shuning uchun uni asosiy SEO o'rnini bosuvchi vosita emas, faqat qo'shimcha qulaylik deb qarash to'g'ri.",
          ],
        },
        {
          h: "Aniq savol-javob bloklari va ishonchli faktlar",
          p: [
            "AI javoblari eng ko'p aniq savolga aniq javob beradigan sahifalardan iqtibos oladi. Har bir muhim maqola yoki xizmat sahifasida qisqa xulosa va mijozlarning real savollariga lo'nda javob beruvchi FAQ bloki bo'lishi katta ustunlik beradi.",
            "Shuningdek, umumiy reklama gaplaridan ko'ra aniq shartlar, xizmat chegaralari, haqiqiy narxlar va tuzilgan belgilashlar (Schema) foydaliroq. Kontent qanchalik tushunarli va rostgo'y bo'lsa, AI ham, inson ham unga shunchalik ishonadi.",
          ],
        },
        {
          h: "Saytingizni ham Google, ham AI qidiruvga qanday tayyorlaymiz?",
          p: [
            "Biz yaratadigan saytlar boshidanoq tayyor HTML, toza SEO tuzilmasi va aniq savol-javob bloklari bilan ishlab chiqiladi. Bizda landing page va oddiy Telegram botlar $50 dan, ko'p sahifali saytlar va murakkab botlar $150 dan boshlanadi, katta loyihalar esa kelishiladi.",
            "Mavjud saytingizni tekshirib ko'rish yoki AI qidiruvga mos yangi sayt qurish uchun Telegram'da @DevPro_admin ga yozing — maslahat bepul.",
          ],
        },
      ],
    },
    ru: {
      title: "Как попасть в ответы ChatGPT, Perplexity и Google AI: подготовка сайта",
      excerpt: "Почему AI-ботам нужен готовый HTML без зависимости от JavaScript, роль Markdown, llms.txt (и позиция Google) и структурированных FAQ.",
      read: "6 минут",
      body: [
        {
          h: "Что такое AI-поиск и чем он отличается от обычного?",
          p: [
            "Всё больше людей ищут услуги и ответы не только в классической выдаче, но и через ChatGPT, Perplexity и блоки Google AI. Вместо длинного списка ссылок пользователь получает сжатый ответ со ссылками на несколько понятных и надёжных источников.",
            "Если сайт грамотно подготовлен технически и по содержанию, AI-системы могут цитировать именно ваши страницы и приводить заинтересованных клиентов.",
          ],
        },
        {
          h: "Почему страница должна отдавать готовый HTML?",
          p: [
            "Большинство AI-ботов не выполняют JavaScript так, как это делает обычный браузер, а читают исходный HTML-код страницы. Если ваш сайт отдаёт пустой каркас и подгружает текст только через JavaScript, AI-краулеры просто не увидят контент.",
            "Поэтому ключевые страницы должны отдаваться в виде готового HTML (через серверный рендеринг или предварительную статическую генерацию). Тогда и классические поисковики, и AI-боты сразу видят заголовки, услуги, цены и контакты.",
          ],
        },
        {
          h: "Markdown-формат и правда про llms.txt",
          p: [
            "Чёткая текстовая структура — понятные заголовки, короткие абзацы, списки и при необходимости чистые версии страниц в формате Markdown — помогает AI-моделям извлекать факты без искажений.",
            "Также на сайты нередко добавляют файл llms.txt со списком важных страниц для AI-инструментов. Важно помнить: Google официально заявил, что не использует llms.txt для ранжирования в поиске, поэтому рассматривать его стоит лишь как дополнительный ориентир, а не замену полноценному SEO.",
          ],
        },
        {
          h: "Чёткие блоки вопросов и ответов",
          p: [
            "AI-поисковики охотнее берут информацию со страниц, где на конкретный вопрос дан прямой и понятный ответ. Краткое резюме и продуманный блок FAQ на страницах услуг и в статьях сильно повышают шансы попасть в цитирование.",
            "Избегайте размытых рекламных штампов: конкретные условия, понятный порядок работы, реальные цены и структурированная разметка (Schema) делают страницу полезной и для людей, и для алгоритмов.",
          ],
        },
        {
          h: "Как мы готовим сайты под Google и AI-поиск?",
          p: [
            "Мы сразу делаем сайты с готовым HTML, чистой SEO-структурой и понятными блоками вопросов и ответов. Лендинги и простые Telegram-боты у нас начинаются от $50, многостраничные сайты и сложные боты — от $150, а крупные проекты обсуждаются индивидуально.",
            "Если хотите проверить текущий сайт или запустить новый с правильной базой под поиск и AI, напишите в Telegram на @DevPro_admin для бесплатной консультации.",
          ],
        },
      ],
    },
    en: {
      title: "How to get your website cited by ChatGPT, Perplexity, and Google AI",
      excerpt: "Why AI crawlers need ready HTML instead of client-only JavaScript, how Markdown and llms.txt fit in, and why clear Q&A blocks matter.",
      read: "6 min",
      body: [
        {
          h: "What is AI search and how is it different?",
          p: [
            "More customers now ask ChatGPT, Perplexity, and Google AI Overviews for recommendations instead of clicking through dozens of blue links. These systems synthesize a direct answer and cite a few clear, trustworthy websites.",
            "When your site is technically readable and clearly written, AI assistants can reference your pages directly and send qualified visitors to your business.",
          ],
        },
        {
          h: "Why your pages must serve ready HTML",
          p: [
            "Most AI crawlers do not execute JavaScript the way a full browser does — they read the initial HTML response directly. If your website ships an empty shell and renders text only after JavaScript runs, AI bots may miss your content completely.",
            "Important pages should be delivered as pre-rendered or server-rendered HTML. That ensures both traditional search engines and AI bots can immediately read your headings, service details, pricing, and contact info.",
          ],
        },
        {
          h: "Markdown structure and what to know about llms.txt",
          p: [
            "Clean, well-structured text with logical headings, short paragraphs, lists, and optional Markdown-friendly views helps AI models extract accurate facts without confusion.",
            "Many sites also publish an llms.txt file listing key pages for AI tools. However, Google has officially stated that it does not use llms.txt for search ranking, so treat it as a lightweight helper rather than a substitute for solid SEO and clean HTML.",
          ],
        },
        {
          h: "Clear Q&A blocks and concrete facts",
          p: [
            "AI answer engines favor pages that give direct, factual answers to real questions. Adding a concise summary and a structured FAQ section to your service pages and blog articles makes your content much easier to quote accurately.",
            "Skip vague marketing fluff in favor of clear terms, realistic pricing, and structured data (Schema). The clearer and more honest your page is for human readers, the better it performs in AI answers too.",
          ],
        },
        {
          h: "How we prepare websites for both Google and AI search",
          p: [
            "We build sites with ready HTML, solid technical SEO, and clear Q&A structure from the start. Landing pages and simple Telegram bots start from $50, multi-page websites and complex bots from $150, and larger custom projects are scoped individually.",
            "If you want to review your existing website or launch a new one ready for search and AI assistants, message us on Telegram at @DevPro_admin for a free consultation.",
          ],
        },
      ],
    },
  },
];

export const moreFaq2 = {
  "uz-domen-va-hosting": {
    uz: {
      tldr: ".uz domen rasmiy ro'yxatchilar orqali o'z nomingizga olinadi, narxi esa tanlangan domen ro'yxatchisi tarifiga bog'liq. Landing sahifalar uchun tezkor bulutli hosting, backend va botli loyihalar uchun VPS tanlash ma'qul; sayt yaratish $50 (landing) va $150 (ko'p sahifali) dan boshlanadi.",
      faq: [
        {
          q: ".uz domen qancha turadi?",
          a: "Aniq narx tanlangan rasmiy .uz domen ro'yxatchisi tarifiga va ro'yxatdan o'tkazish muddatiga bog'liq; xarid oldidan ro'yxatchi saytidagi amaldagi narxni tekshirish kerak.",
        },
        {
          q: "Domen kimga rasmiylashtirilishi kerak?",
          a: "Domen albatta sizning yoki kompaniyangiz nomiga rasmiylashtirilishi kerak, shunda sayt manzili ustidan to'liq huquq sizda qoladi.",
        },
        {
          q: "Sayt uchun shared hosting yaxshimi yoki VPS?",
          a: "Oddiy landing sahifa uchun tezkor bulutli yoki bazaviy hosting yetarli; Telegram bot, to'lov tizimi va backend bor loyihalar uchun VPS afzal.",
        },
      ],
    },
    ru: {
      tldr: "Домен .uz регистрируется через официальных регистраторов на ваше имя или компанию, а цена зависит от тарифов выбранного регистратора. Для лендингов подходит быстрый облачный хостинг, для проектов с бэкендом и ботами — VPS; разработка сайтов у нас от $50 (лендинг) и от $150 (многостраничный).",
      faq: [
        {
          q: "Сколько стоит домен .uz?",
          a: "Стоимость зависит от тарифов конкретного официального регистратора зоны .uz и срока регистрации, поэтому актуальную цену лучше проверять напрямую у регистратора.",
        },
        {
          q: "На кого лучше оформлять домен?",
          a: "Домен обязательно нужно оформлять на вас лично или на вашу компанию, чтобы вы сохраняли полный контроль над адресом сайта.",
        },
        {
          q: "Какой хостинг выбрать: обычный или VPS?",
          a: "Для простого лендинга подойдёт быстрый статический или базовый хостинг, а для сайта с сервером, Telegram-ботом или оплатой лучше выбрать VPS.",
        },
      ],
    },
    en: {
      tldr: "A .uz domain is registered in your own or your company's name through an official registrar, and pricing depends on the registrar's current rates. Cloud hosting works well for landing pages while VPS suits backend and bot projects; our websites start from $50 (landing page) and $150 (multi-page).",
      faq: [
        {
          q: "How much does a .uz domain cost?",
          a: "Exact pricing depends on the official .uz domain registrar you choose and the registration term, so check the registrar's current rates before buying.",
        },
        {
          q: "Who should own the domain registration?",
          a: "Always register the domain under your own name or your company's legal details so you retain full ownership and control.",
        },
        {
          q: "Should we pick shared hosting or a VPS?",
          a: "Fast cloud or basic hosting is enough for a landing page, whereas a VPS is better for websites with backend logic, Telegram bots, or payment integrations.",
        },
      ],
    },
  },

  "ai-chatbot-biznes-uchun": {
    uz: {
      tldr: "AI chatbot Telegram va saytda tunu kun mijoz savollariga javob berib, arizalarni menejerga tayyorlab uzatadi. U faqat aniq bilim bazasi va cheklov qoidalari bilan to'g'ri ishlaydi; oddiy botlar $50 dan, murakkab botlar $150 dan, maxsus AI loyihalar kelishiladi.",
      faq: [
        {
          q: "AI chatbot oddiy Telegram botdan nimasi bilan farq qiladi?",
          a: "Oddiy bot faqat oldindan yozilgan tugmalar bo'yicha ishlaydi, AI chatbot esa erkin matnda yozilgan savollarni tushunib, kompaniya ma'lumotlari asosida javob beradi.",
        },
        {
          q: "AI chatbot noto'g'ri ma'lumot aytib yubormaydimi?",
          a: "Buning oldini olish uchun botga aniq bilim bazasi va qat'iy cheklovlar beriladi, murakkab savollarda esa suhbat jonli menejerga o'tkaziladi.",
        },
        {
          q: "AI chatbot yaratish qancha turadi?",
          a: "Oddiy botlar $50 dan, murakkab botlar $150 dan boshlanadi; maxsus bilim bazasi va integratsiyali AI chatbot narxi loyiha talablariga qarab kelishiladi.",
        },
      ],
    },
    ru: {
      tldr: "AI-чатбот круглосуточно отвечает клиентам в Telegram и на сайте, собирает заявки и передаёт их менеджеру. Для точной работы ему нужны база знаний и строгие ограничения; простые боты от $50, сложные от $150, индивидуальные AI-проекты — по договорённости.",
      faq: [
        {
          q: "Чем AI-чатбот отличается от обычного Telegram-бота?",
          a: "Обычный бот работает по фиксированным кнопкам, а AI-чатбот понимает вопросы в свободной форме и отвечает по базе знаний вашей компании.",
        },
        {
          q: "Не будет ли AI-бот придумывать лишнее?",
          a: "Чтобы избежать неточностей, мы задаём строгую базу знаний, правила ограничений и перевод сложных диалогов на живого оператора.",
        },
        {
          q: "Сколько стоит разработка AI-чатбота?",
          a: "Простые боты начинаются от $50, сложные — от $150, а стоимость AI-чатбота с индивидуальной базой знаний и интеграциями обсуждается отдельно.",
        },
      ],
    },
    en: {
      tldr: "An AI chatbot answers customer questions around the clock on Telegram and your website and passes qualified leads to your team. It requires a clear knowledge base and strict guardrails; simple bots start from $50, complex bots from $150, and custom AI bots are scoped individually.",
      faq: [
        {
          q: "How is an AI chatbot different from a standard Telegram bot?",
          a: "A standard bot follows fixed button menus, while an AI chatbot understands natural-language questions and responds using your company's knowledge base.",
        },
        {
          q: "How do you prevent an AI chatbot from giving wrong answers?",
          a: "We restrict responses to your verified business information, set clear guardrails, and route complex or sensitive questions to a human operator.",
        },
        {
          q: "How much does an AI chatbot cost?",
          a: "Simple bots start from $50 and complex bots from $150; custom AI chatbots with tailored knowledge bases and integrations are priced by scope.",
        },
      ],
    },
  },

  "instagram-yoki-sayt": {
    uz: {
      tldr: "Instagram boshlang'ich bosqich va vizual targ'ibot uchun qulay, lekin Google qidiruvi, to'liq nazorat va tartibli arizalar uchun sayt zarur. Eng samarali yechim — ikkalasini birga ishlatish; landing page $50 dan, ko'p sahifali sayt $150 dan boshlanadi.",
      faq: [
        {
          q: "Instagram sahifam bo'lsa, sayt nima uchun kerak?",
          a: "Sayt Google orqali yangi mijoz olib keladi, sizga to'liq tegishli bo'ladi hamda xizmatlar, narxlar va ariza formasini tartibli ko'rsatadi.",
        },
        {
          q: "Instagram yoniga avval qanday sayt qilgan ma'qul?",
          a: "Bio havolasi va reklamadan kelgan trafikni qabul qilish uchun landing page ($50 dan) yaxshi start; bir nechta yo'nalish va SEO uchun ko'p sahifali sayt ($150 dan) afzal.",
        },
        {
          q: "Saytdan kelgan arizalarni Telegram'da qabul qilsa bo'ladimi?",
          a: "Ha, saytdagi ariza formasini to'g'ridan-to'g'ri Telegram botingizga yoki guruhingizga ulab beramiz.",
        },
      ],
    },
    ru: {
      tldr: "Instagram хорош для старта и визуального продвижения, но для клиентов из Google, полного контроля и системного приёма заявок нужен сайт. Лучше всего работает связка обоих каналов; лендинг от $50, многостраничный сайт от $150.",
      faq: [
        {
          q: "Зачем сайт, если уже есть активный Instagram?",
          a: "Сайт приводит клиентов из поиска Google, полностью принадлежит вам и удобно показывает услуги, условия и форму заявки без бесконечной переписки в Direct.",
        },
        {
          q: "С какого сайта лучше начать в дополнение к Instagram?",
          a: "Для приёма заявок по ссылке в профиле подойдёт лендинг (от $50), а для нескольких услуг и продвижения в Google — многостраничный сайт (от $150).",
        },
        {
          q: "Можно ли получать заявки с сайта прямо в Telegram?",
          a: "Да, мы подключаем отправку заявок с сайта напрямую в ваш Telegram или рабочую группу.",
        },
      ],
    },
    en: {
      tldr: "Instagram is great for discovery and visual storytelling, while a website gives you Google search traffic, full ownership, and structured lead capture. Pairing both works best; landing pages start from $50 and multi-page sites from $150.",
      faq: [
        {
          q: "Why do I need a website if I already have an Instagram page?",
          a: "A website captures buyers searching on Google, cannot be taken down by social platform changes, and presents your services and lead form clearly.",
        },
        {
          q: "What kind of website should I pair with Instagram first?",
          a: "A landing page (from $50) is an easy start for bio and ad traffic, while a multi-page website (from $150) is better for multiple services and Google SEO.",
        },
        {
          q: "Can website inquiries be sent directly to Telegram?",
          a: "Yes, we connect your website forms so every inquiry arrives instantly in your Telegram chat or group.",
        },
      ],
    },
  },

  "sayt-tezligi-nega-muhim": {
    uz: {
      tldr: "Sekin sayt mobil foydalanuvchilarni yo'qotadi va Google qidiruvida pastga tushadi. Rasmlarni WebP ga o'tkazish, yengil kod, keshlash va sifatli hosting saytni tezlashtiradi; biz tezkor saytlarni $50 (landing) va $150 (ko'p sahifali) dan quramiz.",
      faq: [
        {
          q: "Sayt tezligi Google SEO ga rostdan ta'sir qiladimi?",
          a: "Ha, Google sahifa yuklanish tezligi va mobil qulaylikni (Core Web Vitals) saytni baholashda inobatga oladi.",
        },
        {
          q: "Sayt sekin ishlashining eng ko'p uchraydigan sababi nima?",
          a: "Ko'pincha siqilmagan katta rasmlar, og'ir shablonlar, ortiqcha skriptlar va kuchsiz hosting asosiy sabab bo'ladi.",
        },
        {
          q: "Mavjud saytimni tezlashtirib bera olasizmi?",
          a: "Ha, saytingizni tahlil qilib, sekinlashtirayotgan qismlarni aniqlaymiz va optimallashtirish hajmini kelishib bajaramiz; maslahat uchun @DevPro_admin ga yozing.",
        },
      ],
    },
    ru: {
      tldr: "Медленный сайт теряет мобильных посетителей и проигрывает в поиске Google. Сжатие изображений в WebP, лёгкий код, кэширование и надёжный хостинг решают проблему; мы создаём быстрые сайты от $50 (лендинг) и от $150 (многостраничный).",
      faq: [
        {
          q: "Влияет ли скорость загрузки на позиции в Google?",
          a: "Да, Google учитывает показатели скорости и удобства на мобильных устройствах (Core Web Vitals) при оценке сайта.",
        },
        {
          q: "Из-за чего сайты чаще всего тормозят?",
          a: "Чаще всего виноваты тяжёлые несжатые изображения, перегруженные шаблоны, лишние скрипты и слабый хостинг.",
        },
        {
          q: "Вы можете ускорить уже работающий сайт?",
          a: "Да, мы проведём проверку, покажем причины замедления и согласуем план оптимизации — напишите в @DevPro_admin.",
        },
      ],
    },
    en: {
      tldr: "A slow website loses mobile visitors and hurts Google rankings. Modern WebP images, clean lightweight code, caching, and reliable hosting keep pages fast; we build fast landing pages from $50 and multi-page sites from $150.",
      faq: [
        {
          q: "Does page speed really affect Google rankings?",
          a: "Yes, Google factors loading speed and mobile usability (Core Web Vitals) into how it evaluates websites.",
        },
        {
          q: "What usually causes a website to load slowly?",
          a: "Uncompressed large images, bloated templates, unnecessary scripts, and weak hosting are the most common causes.",
        },
        {
          q: "Can you speed up an existing website?",
          a: "Yes, we can audit your current site, pinpoint bottlenecks, and scope an optimization plan — message @DevPro_admin for a free consultation.",
        },
      ],
    },
  },

  "mobil-ilova-yoki-mini-app": {
    uz: {
      tldr: "Ko'pchilik bizneslar uchun Telegram Mini App tezroq ishga tushadi va mijozdan alohida ilova o'rnatishni talab qilmaydi; alohida mobil ilova esa offline ishlash yoki chuqur telefon funksiyalari kerak bo'lganda tanlanadi. Oddiy botlar $50 dan, murakkab botlar $150 dan, Mini App va yirik loyihalar kelishiladi.",
      faq: [
        {
          q: "Telegram Mini App ham iOS, ham Android telefonlarda ishlaydimi?",
          a: "Ha, Mini App bitta kod asosida Telegram o'rnatilgan barcha iOS va Android qurilmalarda birdek ochiladi.",
        },
        {
          q: "Qachon alohida mobil ilova yaratish kerak?",
          a: "Agar offline rejim, fon rejimida GPS, Bluetooth yoki App Store va Google Play qidiruvi biznesingiz uchun hal qiluvchi bo'lsa, mobil ilova tanlanadi.",
        },
        {
          q: "Avval Mini App bilan boshlab, keyin mobil ilova qilsa bo'ladimi?",
          a: "Ha, bu eng amaliy yo'l: avval Mini App orqali mijozlar talabini sinab, keyin biznes o'sganda mobil ilovaga kengaytirish mumkin.",
        },
      ],
    },
    ru: {
      tldr: "Для большинства компаний Telegram Mini App запускается быстрее и не требует от клиента скачивать отдельное приложение, а нативное приложение нужно при сложных offline- или аппаратных задачах. Простые боты от $50, сложные от $150, Mini App и крупные проекты — по договорённости.",
      faq: [
        {
          q: "Работает ли Telegram Mini App на iOS и Android?",
          a: "Да, один и тот же Mini App одинаково открывается внутри Telegram на смартфонах iOS и Android.",
        },
        {
          q: "Когда без отдельного мобильного приложения не обойтись?",
          a: "Если продукту нужны полноценная работа офлайн, фоновый GPS, доступ к датчикам устройства или продвижение прямо в App Store и Google Play.",
        },
        {
          q: "Можно ли начать с Mini App, а позже сделать мобильное приложение?",
          a: "Да, это самый разумный путь: сначала быстро запустить сервис и проверить спрос в Telegram, а затем при необходимости масштабироваться в нативное приложение.",
        },
      ],
    },
    en: {
      tldr: "For most businesses, a Telegram Mini App launches faster and removes download friction, while a native mobile app is best for offline workflows or deep device hardware features. Simple bots start from $50, complex bots from $150, and Mini Apps or larger projects are priced by scope.",
      faq: [
        {
          q: "Does a Telegram Mini App work on both iOS and Android?",
          a: "Yes, a single Mini App codebase runs smoothly inside Telegram on both iOS and Android devices.",
        },
        {
          q: "When is a standalone mobile app the better choice?",
          a: "Choose a native app when you need full offline support, background GPS, Bluetooth/hardware access, or direct discovery in the App Store and Google Play.",
        },
        {
          q: "Can we launch with a Mini App first and build a mobile app later?",
          a: "Yes, validating demand with a Telegram Mini App before investing in a native app is a practical, lower-risk strategy.",
        },
      ],
    },
  },

  "saytni-ai-qidiruvga-moslash": {
    uz: {
      tldr: "ChatGPT, Perplexity va Google AI javoblarida chiqish uchun sahifa tayyor HTML ko'rinishida bo'lishi (chunki AI botlar JavaScript ishlatmaydi), toza tuzilma va aniq savol-javob bloklariga ega bo'lishi kerak. Google llms.txt ni reyting uchun ishlatmasligini rasman aytgan, shuning uchun asosiy e'tibor sifatli HTML va kontentga qaratiladi.",
      faq: [
        {
          q: "Nega AI botlar ba'zi saytlarni o'qiy olmaydi?",
          a: "Ko'pchilik AI crawlerlar JavaScript kodini bajarmaydi; agar sayt matni faqat JavaScript orqali yuklansa, botlar sahifani bo'sh deb ko'rishi mumkin.",
        },
        {
          q: "llms.txt fayli Google reytingini ko'taradimi?",
          a: "Yo'q, Google llms.txt faylini qidiruv reytingi uchun ishlatmasligini rasman ma'lum qilgan; u faqat ayrim AI vositalari uchun qo'shimcha yo'riqnoma vazifasini bajaradi.",
        },
        {
          q: "Saytni AI qidiruvga moslashda nima eng ko'p yordam beradi?",
          a: "Tayyor HTML, aniq sarlavhalar, qisqa xulosa va mijoz savollariga lo'nda javob beradigan FAQ bloklari ham Google, ham AI tizimlari uchun eng kuchli poydevordir.",
        },
      ],
    },
    ru: {
      tldr: "Чтобы попадать в ответы ChatGPT, Perplexity и Google AI, сайт должен отдавать готовый HTML (AI-боты не выполняют JavaScript), иметь понятную структуру и чёткие блоки вопросов и ответов. Google официально заявил, что не использует llms.txt для ранжирования, поэтому главное — чистый HTML и полезный контент.",
      faq: [
        {
          q: "Почему AI-боты иногда не видят текст на сайте?",
          a: "Многие AI-краулеры не запускают JavaScript: если контент подгружается только на стороне клиента, бот видит пустую страницу вместо готового HTML.",
        },
        {
          q: "Помогает ли файл llms.txt подняться в Google?",
          a: "Нет, Google официально подтвердил, что не использует llms.txt для ранжирования в поиске; это лишь вспомогательный файл для части AI-сервисов.",
        },
        {
          q: "Что больше всего помогает попасть в AI-ответы?",
          a: "Готовый HTML, логичные заголовки, краткое резюме и конкретные блоки FAQ с прямыми ответами на реальные вопросы клиентов.",
        },
      ],
    },
    en: {
      tldr: "To appear in ChatGPT, Perplexity, and Google AI answers, your site should serve ready HTML (since AI crawlers do not execute JavaScript), use clean structure, and include clear Q&A blocks. Google has officially stated it does not use llms.txt for ranking, so focus first on solid HTML and helpful content.",
      faq: [
        {
          q: "Why can AI bots miss content on some websites?",
          a: "Most AI crawlers do not run JavaScript; if your text only renders client-side after JavaScript loads, bots may see an empty page instead of ready HTML.",
        },
        {
          q: "Does llms.txt improve Google search rankings?",
          a: "No, Google has officially stated that it does not use llms.txt for ranking; it is only an optional guide for certain AI tools.",
        },
        {
          q: "What helps most for getting cited by AI search?",
          a: "Pre-rendered or server-rendered HTML, clear headings, concise summaries, and direct FAQ blocks answering real customer questions.",
        },
      ],
    },
  },
};
