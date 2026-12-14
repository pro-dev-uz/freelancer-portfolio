// Page-level titles and descriptions, per language. Used by the <head>
// builder (src/lib/seo.js), the blog pages and the markdown/llms.txt output.

export const homeMeta = {
  uz: {
    title: 'DevPro — Telegram bot, web sayt, Android ilova yaratish | Toshkent',
    description: "DevPro — Toshkentdagi dasturlash studiyasi. Telegram bot, web sayt, Android ilova, onlayn do'kon, video studiya va sayt xavfsizligi auditi. Oddiy bot $50 dan, bepul maslahat.",
    summary: "DevPro — Toshkentdagi dasturlash studiyasi (2022-yildan). Biznes uchun Telegram botlar va Mini App'lar, web saytlar, Android ilovalar, onlayn do'konlar quradi; o'z video studiyasi va sayt xavfsizligi auditi (pentest) xizmati bor.",
  },
  ru: {
    title: 'DevPro — разработка Telegram ботов, сайтов, Android приложений | Ташкент',
    description: 'DevPro — студия разработки в Ташкенте. Telegram боты, сайты, Android приложения, интернет-магазины, видеостудия и аудит безопасности сайтов. Простой бот от $50, бесплатная консультация.',
    summary: 'DevPro — студия разработки в Ташкенте (с 2022 года). Делает для бизнеса Telegram ботов и Mini App, сайты, Android приложения, интернет-магазины; есть собственная видеостудия и услуга аудита безопасности сайтов (пентест).',
  },
  en: {
    title: 'DevPro — Telegram bot, website and Android app development | Tashkent',
    description: 'DevPro is a software studio in Tashkent, Uzbekistan. Telegram bots, websites, Android apps, online stores, a video studio and website security audits. Simple bots from $50, free consultation.',
    summary: 'DevPro is a software studio in Tashkent, Uzbekistan (since 2022). It builds Telegram bots and Mini Apps, websites, Android apps and online stores for businesses, and runs its own video studio and a website security audit (pentest) service.',
  },
};

export const blogMeta = {
  uz: {
    title: "DevPro Blog — bot, sayt va biznes bo'yicha amaliy maqolalar",
    description: "Telegram bot va web sayt narxlari, muddatlar, to'lov ulash, SEO va sayt xavfsizligi bo'yicha amaliy maqolalar — DevPro jamoasidan.",
  },
  ru: {
    title: 'Блог DevPro — практичные статьи о ботах, сайтах и бизнесе',
    description: 'Цены на Telegram ботов и сайты, сроки, подключение оплаты, SEO и безопасность сайтов — практичные статьи от команды DevPro.',
  },
  en: {
    title: 'DevPro Blog — practical articles on bots, websites and business',
    description: 'Telegram bot and website prices, timelines, payment integration, SEO and website security — practical articles from the DevPro team.',
  },
};

export const notFoundMeta = {
  uz: { title: 'Sahifa topilmadi | DevPro', description: 'Bu manzilda sahifa yo‘q.' },
  ru: { title: 'Страница не найдена | DevPro', description: 'По этому адресу страницы нет.' },
  en: { title: 'Page not found | DevPro', description: 'There is no page at this address.' },
};
