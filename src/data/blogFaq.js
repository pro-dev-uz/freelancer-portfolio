// Per-post "quick answer" (tldr) + FAQ, phrased the way people actually
// search. Rendered at the top / bottom of each post and emitted as
// FAQPage JSON-LD so Google (and its AI answers) can lift them directly.

export const blogFaq = {
  'telegram-bot-yaratish-narxi': {
    uz: {
      tldr: "Oddiy Telegram bot (menyu, avto-javob, ariza qabul qilish) $50 dan boshlanadi va bir necha kunda tayyor bo'ladi. To'lov, admin panel va ma'lumotlar bazasi bor murakkab botlar $150 dan boshlanadi; katta tizimlar narxi kelishiladi.",
      faq: [
        { q: 'Telegram bot necha pul turadi?', a: "Oddiy bot $50 dan, to'lov va admin panelli bot $150 dan boshlanadi. Aniq narx funksiyalarga bog'liq va bepul maslahatda aytiladi." },
        { q: 'Telegram bot qancha vaqtda tayyor bo‘ladi?', a: "Oddiy bot 1–3 kunda, murakkab bot 1–2 haftada tayyor bo'ladi." },
        { q: 'Botga Click yoki Payme ulasa bo‘ladimi?', a: "Ha, Click, Payme va Telegram Stars to'lovlarini ulaymiz." },
      ],
    },
    ru: {
      tldr: 'Простой Telegram бот (меню, авто-ответы, приём заявок) стоит от $50 и готов за несколько дней. Сложные боты с оплатой, админ-панелью и базой данных стоят от $150; цена больших систем обсуждается отдельно.',
      faq: [
        { q: 'Сколько стоит Telegram бот?', a: 'Простой бот от $50, бот с оплатой и админ-панелью от $150. Точная цена зависит от функций, её называем на бесплатной консультации.' },
        { q: 'За сколько времени делается Telegram бот?', a: 'Простой бот готов за 1–3 дня, сложный за 1–2 недели.' },
        { q: 'Можно ли подключить к боту Click или Payme?', a: 'Да, подключаем оплату через Click, Payme и Telegram Stars.' },
      ],
    },
    en: {
      tldr: 'A simple Telegram bot (menu, auto-replies, lead intake) starts at $50 and is ready in a few days. Complex bots with payments, an admin panel and a database start at $150; large systems are quoted individually.',
      faq: [
        { q: 'How much does a Telegram bot cost?', a: 'A simple bot starts at $50, a bot with payments and an admin panel at $150. The exact price depends on the features and is given in a free consultation.' },
        { q: 'How long does it take to build a Telegram bot?', a: 'A simple bot takes 1–3 days, a complex one 1–2 weeks.' },
        { q: 'Can Click or Payme be connected to the bot?', a: 'Yes, we connect Click, Payme and Telegram Stars payments.' },
      ],
    },
  },
};
