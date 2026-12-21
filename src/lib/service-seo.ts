/**
 * Search layer for the service pages, built from the real Search Console queries
 * (Dec 2026): what people type before they land on us. Per page and language it
 * sets the title, description and H1 around those phrases, and adds two blocks the
 * pages lacked: how the price is built and a FAQ (with FAQPage markup).
 *
 * Kept in code, not in the CMS, so the admin's texts stay untouched; a page or
 * language without an entry here keeps the CMS title/H1 exactly as before.
 * No invented prices: the price block explains what the price depends on; the only
 * figures quoted are our own campaign results (see lib/ad-results.ts).
 */

export type SeoFaq = { q: string; a: string };
export type ServiceSeo = {
  title: string;
  description: string;
  h1: string;
  priceH: string;
  priceIntro: string;
  price: string[];
  faqH: string;
  faq: SeoFaq[];
};

type Lang = "he" | "ru" | "en";
type Slug = "google-ads" | "seo" | "geo-ai-seo" | "photo-video" | "targeted-advertising";

export const SERVICE_SEO: Record<Slug, Record<Lang, ServiceSeo>> = {
  /* ───────────────────────── Google Ads ───────────────────────── */
  "google-ads": {
    he: {
      title: "חברת פרסום בגוגל: קידום ממומן ושופינג, מחירים | DC Production",
      description:
        "מומחי פרסום ממומן בגוגל: קמפיינים בחיפוש, בגוגל שופינג וביוטיוב שמביאים לידים. מה משפיע על מחיר הקידום הממומן, דוח חודשי שקוף ופגישת ייעוץ ללא עלות.",
      h1: "חברת פרסום בגוגל: קידום ממומן שמביא לידים",
      priceH: "כמה עולה קידום ממומן בגוגל",
      priceIntro: "המחיר מורכב משני חלקים, ותמיד רואים כל אחד מהם בנפרד:",
      price: [
        "תקציב הפרסום: הכסף שהולך לגוגל על הקליקים. אתם קובעים את הגובה שלו ויכולים לשנות אותו בכל חודש",
        "ניהול הקמפיינים: התשלום על העבודה שלנו. הוא תלוי במספר הקמפיינים, בשפות ובערוצים: חיפוש, שופינג, יוטיוב",
        "התחרות בנישה: קליק של עורך דין או שיפוצניק יקר יותר מקליק של חנות אונליין, ולכן גם התקציב ההתחלתי שונה",
        "המטרה: לידים לטלפון ולוואטסאפ, מכירות בגוגל שופינג או חשיפה ביוטיוב",
        "הצעת מחיר קבועה וכתובה אחרי שיחה קצרה בוואטסאפ, בלי אותיות קטנות",
      ],
      faqH: "שאלות על פרסום בגוגל",
      faq: [
        {
          q: "כמה עולה פרסום בגוגל לעסק קטן?",
          a: "יש תקציב פרסום שהולך לגוגל, ויש תשלום על ניהול הקמפיינים. אנחנו בודקים כמה עולה קליק בנישה ובאזור שלכם, ממליצים על תקציב התחלתי שמספיק כדי לקבל לידים ולא רק נתונים, ושולחים הצעת מחיר מסודרת.",
        },
        {
          q: "למה לעבוד עם סוכנות ולא לפרסם בגוגל לבד?",
          a: "רוב התקציב של מי שמפרסם לבד הולך על חיפושים לא רלוונטיים. מומחה פרסום ממומן בגוגל בונה רשימת מילים שליליות, מפריד קמפיינים לפי כוונת חיפוש, מחבר מעקב המרות ל-GA4 ומשפר את המחיר לליד כל שבוע.",
        },
        {
          q: "תוך כמה זמן מגיעים לידים מגוגל?",
          a: "קמפיין חיפוש מתחיל לקבל פניות כבר בימים הראשונים אחרי ההשקה. השבועות הראשונים משמשים גם ללמידה: מנקים מילים, משפרים מודעות ומורידים את המחיר לליד.",
        },
        {
          q: "מה זה קידום ממומן בגוגל שופינג ולמי זה מתאים?",
          a: "גוגל שופינג מציג את המוצר עם תמונה ומחיר ישר בתוצאות החיפוש. זה מתאים לחנויות אונליין: מחברים את קטלוג המוצרים ל-Merchant Center, בונים קמפיין ומודדים מכירות, לא רק קליקים.",
        },
        {
          q: "אפשר קידום ממומן בגוגל בזול?",
          a: "אפשר להתחיל בתקציב קטן אם מתמקדים במילים הכי קרובות לקנייה ובאזור שלכם, ומסננים מראש חיפושים לא רלוונטיים. מה שיוצא יקר זה דווקא קמפיין זול בלי ניהול, שמשלם על קליקים שלא הופכים ללקוחות.",
        },
        {
          q: "איך אדע לאן הולך הכסף?",
          a: "כל חודש תקבלו דוח פשוט: מחיר לקליק, מחיר לליד, אחוז המרה ואילו מילים הביאו פניות. החשבון בגוגל נשאר שלכם, וגם הנתונים.",
        },
        {
          q: "באילו שפות אתם מפרסמים בגוגל?",
          a: "בעברית, ברוסית ובאנגלית, עם מודעות ודפי נחיתה נפרדים לכל שפה, כי כל קהל מחפש במילים אחרות.",
        },
      ],
    },
    ru: {
      title: "Реклама в Google Ads в Израиле: агентство, цены | DC Production",
      description:
        "Агентство контекстной рекламы в Google для бизнеса в Израиле: поиск, Google Shopping, YouTube и ремаркетинг. Ключевые и минус-слова, отслеживание заявок, прозрачный отчёт. Из чего складывается цена.",
      h1: "Реклама в Google Ads, которая приносит заявки",
      priceH: "Сколько стоит реклама в Google",
      priceIntro: "Цена состоит из двух частей, и вы всегда видите каждую отдельно:",
      price: [
        "Рекламный бюджет: деньги, которые уходят в Google за клики. Сумму задаёте вы и можете менять её каждый месяц",
        "Ведение кампаний: оплата нашей работы. Зависит от числа кампаний, языков и каналов: поиск, Shopping, YouTube",
        "Конкуренция в нише: клик у юриста или ремонтника дороже, чем у интернет-магазина, поэтому и стартовый бюджет разный",
        "Цель: звонки и WhatsApp, продажи через Google Shopping или охват на YouTube",
        "Фиксированное предложение в письменном виде после короткого разговора в WhatsApp, без мелкого шрифта",
      ],
      faqH: "Вопросы о рекламе в Google",
      faq: [
        {
          q: "Сколько стоит реклама в Google для малого бизнеса?",
          a: "Есть рекламный бюджет, который уходит в Google, и есть оплата ведения кампаний. Мы смотрим, сколько стоит клик в вашей нише и районе, советуем стартовый бюджет, на котором приходят заявки, а не только статистика, и присылаем расчёт.",
        },
        {
          q: "Зачем агентство, если можно запустить рекламу самому?",
          a: "Когда рекламу запускают самостоятельно, большая часть бюджета уходит на нецелевые запросы. Мы собираем минус-слова, делим кампании по намерению поиска, подключаем отслеживание заявок в GA4 и каждую неделю снижаем цену заявки.",
        },
        {
          q: "Как быстро придут заявки из Google?",
          a: "Поисковая кампания начинает получать обращения уже в первые дни после запуска. Первые недели также идут на обучение: чистим запросы, улучшаем объявления и снижаем цену заявки.",
        },
        {
          q: "Что такое Google Shopping и кому он нужен?",
          a: "Google Shopping показывает товар с фото и ценой прямо в выдаче. Он нужен интернет-магазинам: подключаем каталог к Merchant Center, запускаем кампанию и считаем продажи, а не только клики.",
        },
        {
          q: "Как понять, куда уходят деньги?",
          a: "Раз в месяц вы получаете понятный отчёт: цена клика, цена заявки, конверсия и запросы, которые принесли обращения. Рекламный аккаунт остаётся вашим, данные тоже.",
        },
        {
          q: "На каких языках вы запускаете рекламу в Google?",
          a: "На иврите, русском и английском, с отдельными объявлениями и посадочными страницами для каждого языка: каждая аудитория ищет своими словами.",
        },
      ],
    },
    en: {
      title: "Google Ads Agency in Israel: Search, Shopping, YouTube | DC Production",
      description:
        "Google Ads agency for businesses in Israel: Search, Google Shopping, YouTube and remarketing built for leads. Keyword and negative keyword research, conversion tracking and a clear monthly report. What the price depends on.",
      h1: "Google Ads agency that fills your pipeline",
      priceH: "How much Google Ads costs",
      priceIntro: "The price has two parts, and you always see each one separately:",
      price: [
        "Ad budget: the money paid to Google for clicks. You set it and can change it every month",
        "Campaign management: our fee for the work. It depends on the number of campaigns, languages and channels: Search, Shopping, YouTube",
        "Competition in your niche: a click for a lawyer or contractor costs more than one for an online store, so the starting budget differs",
        "The goal: calls and WhatsApp leads, Google Shopping sales or YouTube reach",
        "A fixed written quote after a short WhatsApp call, no small print",
      ],
      faqH: "Google Ads questions",
      faq: [
        {
          q: "How much do Google Ads cost for a small business?",
          a: "There is the ad budget that goes to Google and the fee for managing the campaigns. We check what a click costs in your niche and area, suggest a starting budget that brings leads rather than just data, and send a clear quote.",
        },
        {
          q: "Why hire an agency instead of running ads yourself?",
          a: "Self-run campaigns usually spend most of the budget on irrelevant searches. We build negative keyword lists, split campaigns by search intent, connect conversion tracking in GA4 and lower the cost per lead every week.",
        },
        {
          q: "How fast do leads come from Google?",
          a: "A Search campaign starts getting enquiries in the first days after launch. The first weeks are also for learning: cleaning search terms, improving ads and bringing the cost per lead down.",
        },
        {
          q: "What is Google Shopping and who is it for?",
          a: "Google Shopping shows your product with a photo and price right in the results. It is for online stores: we connect your catalogue to Merchant Center, launch the campaign and measure sales, not only clicks.",
        },
        {
          q: "How will I know where the money goes?",
          a: "Every month you get a plain report: cost per click, cost per lead, conversion rate and the searches that brought enquiries. The Google Ads account stays yours, and so does the data.",
        },
        {
          q: "Which languages do you advertise in?",
          a: "Hebrew, Russian and English, with separate ads and landing pages for each language, because every audience searches in its own words.",
        },
      ],
    },
  },

  /* ───────────────────────── SEO ───────────────────────── */
  seo: {
    he: {
      title: "קידום אתרים בגוגל: מחירים ו-SEO בעברית | DC Production",
      description:
        "קידום אתרים בגוגל לעסקים בישראל, בעברית, ברוסית ובאנגלית: בדיקה טכנית, מילות מפתח, תוכן וקישורים. מה משפיע על המחיר, תוך כמה זמן רואים תוצאות ופגישת ייעוץ ללא עלות.",
      h1: "קידום אתרים בגוגל שמביא לקוחות מהחיפוש",
      priceH: "כמה עולה קידום אתרים בגוגל",
      priceIntro: "המחיר של קידום אתרים נקבע לפי העבודה שהאתר שלכם באמת צריך:",
      price: [
        "גודל האתר: דף נחיתה אחד או עשרות עמודי שירות ומוצרים",
        "התחרות: כמה חזקים האתרים שכבר נמצאים בעמוד הראשון על המילים שלכם",
        "מספר השפות: קידום בעברית בלבד, או גם ברוסית ובאנגלית",
        "המצב הטכני: כמה תקלות צריך לתקן לפני שמתחילים לבנות תוכן וקישורים",
        "כמות התוכן והקישורים בכל חודש",
        "קידום בזול שמבטיח מקום ראשון תוך שבוע נשען בדרך כלל על קישורים מזיקים. אנחנו בונים תוכנית שמתאימה לתקציב, בלי שיטות שגוגל מעניש עליהן",
      ],
      faqH: "שאלות על קידום אתרים",
      faq: [
        {
          q: "כמה עולה קידום אתרים בגוגל?",
          a: "זה תלוי בגודל האתר, בתחרות ובמספר השפות. אחרי בדיקה ראשונית של האתר והמילים שלכם נשלח תוכנית עבודה חודשית עם מחיר קבוע, ונסביר מה בדיוק נעשה בכל חודש.",
        },
        {
          q: "תוך כמה זמן רואים תוצאות מקידום אורגני?",
          a: "השיפורים הטכניים מורגשים בשבועות הראשונים. עלייה יציבה במיקומים ובתנועה לוקחת בדרך כלל שלושה עד שישה חודשים, לפי התחרות בנישה. מי שמבטיח עמוד ראשון תוך שבוע, לא מספר את כל האמת.",
        },
        {
          q: "האם אפשר קידום אתרים בזול?",
          a: "אפשר להתחיל בתקציב קטן: מתקנים את הבעיות הטכניות ומתמקדים בכמה מילים שהכי קרובות לקנייה. מה שלא כדאי זה קידום זול שקונה קישורים מאתרי ספאם, כי עונש מגוגל עולה הרבה יותר.",
        },
        {
          q: "אתם מקדמים אתרים בעברית וגם ברוסית?",
          a: "כן. אנחנו מקדמים בעברית, ברוסית ובאנגלית, עם מחקר מילות מפתח נפרד לכל שפה, כי דוברי רוסית בישראל מחפשים בגוגל במילים אחרות לגמרי.",
        },
        {
          q: "מה ההבדל בין קידום אורגני לקידום ממומן בגוגל?",
          a: "בקידום ממומן משלמים על כל קליק והלידים מתחילים להגיע מהר. קידום אורגני בונה מיקומים שנשארים ומביאים פניות בלי לשלם על כל קליק. הרבה עסקים מתחילים עם ממומן ובונים SEO במקביל.",
        },
        {
          q: "מה אני מקבל כל חודש?",
          a: "דוח עם המיקומים, התנועה מגוגל והפניות שהגיעו, ותוכנית ל-30 הימים הבאים. אפשר להוסיף גם GEO, כדי שהעסק יופיע בתשובות של ChatGPT ושל ה-AI של גוגל.",
        },
      ],
    },
    ru: {
      title: "Создание и продвижение сайтов в Израиле, цены | DC Production",
      description:
        "Создание, продвижение и раскрутка сайтов в Израиле: SEO в Google на иврите, русском и английском. Аудит, семантика, контент и ссылки. Из чего складывается цена, когда ждать результат, бесплатная консультация.",
      h1: "Продвижение сайтов в Израиле, которое приводит клиентов",
      priceH: "Сколько стоит продвижение сайта в Google",
      priceIntro: "Цена SEO зависит от того, сколько работы реально нужно вашему сайту:",
      price: [
        "Размер сайта: одна посадочная страница или десятки страниц услуг и товаров",
        "Конкуренция: насколько сильные сайты уже стоят в топе по вашим запросам",
        "Количество языков: только иврит или ещё русский и английский",
        "Техническое состояние: сколько ошибок нужно исправить до работы с контентом и ссылками",
        "Объём контента и ссылок в месяц",
        "Дешёвая раскрутка с обещанием топа за неделю почти всегда держится на вредных ссылках. Мы собираем план под ваш бюджет, без методов, за которые Google наказывает",
      ],
      faqH: "Вопросы о продвижении сайта",
      faq: [
        {
          q: "Сколько стоит продвижение сайта в Израиле?",
          a: "Зависит от размера сайта, конкуренции и числа языков. После первичного разбора сайта и ваших запросов присылаем помесячный план с фиксированной ценой и объясняем, что именно делаем каждый месяц.",
        },
        {
          q: "Когда будет результат от SEO?",
          a: "Технические исправления видны в первые недели. Устойчивый рост позиций и трафика обычно занимает от трёх до шести месяцев, в зависимости от конкуренции. Тот, кто обещает топ за неделю, говорит не всю правду.",
        },
        {
          q: "Продвигаете сайты на русском языке в Израиле?",
          a: "Да. Мы продвигаем на иврите, русском и английском, с отдельной семантикой для каждого языка: русскоязычные израильтяне ищут в Google совсем другими словами.",
        },
        {
          q: "Можно ли продвинуть сайт недорого?",
          a: "Можно начать с небольшого бюджета: исправить технику и сосредоточиться на нескольких запросах, ближе всего к покупке. Не стоит брать дешёвую раскрутку на спамных ссылках: санкции Google обойдутся дороже.",
        },
        {
          q: "Чем SEO отличается от рекламы в Google?",
          a: "В рекламе вы платите за каждый клик, и заявки приходят быстро. SEO выстраивает позиции, которые остаются и приносят обращения без оплаты за клик. Многие начинают с рекламы и параллельно строят SEO.",
        },
        {
          q: "Вы делаете и создание сайта, и продвижение?",
          a: "Да. Можем сделать сайт с нуля сразу под продвижение: структура страниц под реальные запросы, быстрая загрузка, версии на иврите, русском и английском, разметка для Google. А можем взять в продвижение ваш готовый сайт.",
        },
        {
          q: "Что я получаю каждый месяц?",
          a: "Отчёт с позициями, трафиком из Google и заявками, плюс план на следующие 30 дней. По желанию добавляем GEO, чтобы бизнес появлялся в ответах ChatGPT и AI-ответах Google.",
        },
      ],
    },
    en: {
      title: "SEO Agency in Israel: Google SEO in Hebrew & English | DC Production",
      description:
        "SEO agency in Israel: technical audit, keyword research in Hebrew, Russian and English, content and link building. What SEO costs depends on, and when you can expect results.",
      h1: "SEO agency in Israel that brings customers from search",
      priceH: "How much SEO costs",
      priceIntro: "The price of SEO follows the work your site actually needs:",
      price: [
        "Site size: a single landing page or dozens of service and product pages",
        "Competition: how strong the sites already ranking for your keywords are",
        "Languages: Hebrew only, or Russian and English as well",
        "Technical state: how many issues need fixing before content and links",
        "The amount of content and links each month",
        "Cheap SEO that promises page one in a week usually relies on harmful links. We build a plan that fits your budget, with nothing Google penalises",
      ],
      faqH: "SEO questions",
      faq: [
        {
          q: "How much does SEO cost in Israel?",
          a: "It depends on site size, competition and the number of languages. After a first look at your site and keywords we send a monthly plan with a fixed price and explain exactly what gets done each month.",
        },
        {
          q: "How long does SEO take to work?",
          a: "Technical fixes show within the first weeks. Steady growth in rankings and traffic usually takes three to six months, depending on competition. Anyone promising page one in a week is not telling the whole story.",
        },
        {
          q: "Do you do SEO in Hebrew?",
          a: "Yes. We work in Hebrew, Russian and English, with separate keyword research for each language, because each audience searches Google in its own words.",
        },
        {
          q: "Can SEO be affordable?",
          a: "You can start small: fix the technical issues and focus on a few keywords closest to a purchase. What is not worth it is cheap SEO built on spam links: a Google penalty costs far more.",
        },
        {
          q: "What is the difference between SEO and Google Ads?",
          a: "With Google Ads you pay for each click and leads come fast. SEO builds rankings that stay and bring enquiries without paying per click. Many businesses start with ads and build SEO alongside.",
        },
        {
          q: "What do I get every month?",
          a: "A report with rankings, organic traffic and leads, plus a plan for the next 30 days. GEO can be added so your business appears in ChatGPT answers and Google's AI Overviews.",
        },
      ],
    },
  },

  /* ───────────────────────── GEO ───────────────────────── */
  "geo-ai-seo": {
    he: {
      title: "שירותי GEO: שהעסק יופיע בתשובות של ChatGPT ו-AI | DC Production",
      description:
        "חברת GEO בישראל: אופטימיזציה למנועים גנרטיביים, כדי שהעסק או הארגון יופיעו בתשובות של ChatGPT, Perplexity וסקירות ה-AI של גוגל. מה זה GEO, במה הוא שונה מ-SEO ומה משפיע על המחיר.",
      h1: "שירותי GEO: אופטימיזציה למנועים גנרטיביים",
      priceH: "כמה עולים שירותי GEO",
      priceIntro: "המחיר תלוי בנקודת ההתחלה ובהיקף:",
      price: [
        "המצב הנוכחי: האם ה-AI כבר מזכיר אתכם, ומה הוא אומר עליכם היום",
        "הבסיס ב-SEO: אתר עם בסיס אורגני חזק מתקדם מהר יותר",
        "מספר השירותים והשאלות שצריך לכסות בתוכן",
        "שפות: עברית, רוסית ואנגלית",
        "עסק קטן או ארגון עם כמה מותגים ותחומים",
      ],
      faqH: "שאלות על GEO",
      faq: [
        {
          q: "מה זה GEO?",
          a: "GEO, אופטימיזציה למנועים גנרטיביים, היא עבודה על האתר והנוכחות של העסק ברשת, כדי ש-ChatGPT, Perplexity וסקירות ה-AI של גוגל יזכירו ויצטטו אתכם כשהן עונות על שאלות בתחום שלכם.",
        },
        {
          q: "במה GEO שונה מ-SEO?",
          a: "SEO נלחם על מקום ברשימת התוצאות. GEO נלחם על מקום בתוך התשובה עצמה. העבודה משלימה: תוכן ברור שעונה על שאלות אמיתיות, סימני אמינות ומבנה טכני שמכונה יודעת לקרוא.",
        },
        {
          q: "האם GEO מתאים לארגונים ולחברות גדולות?",
          a: "כן, ואצל ארגונים זה חשוב במיוחד: כשמנהלים ולקוחות שואלים AI על ספקים בתחום, חשוב שהארגון יופיע עם מידע נכון ועדכני. אנחנו עובדים גם עם עסקים קטנים וגם עם ארגונים עם כמה תחומי פעילות.",
        },
        {
          q: "איך יודעים שזה עובד?",
          a: "בודקים באופן קבוע את השאלות של הלקוחות שלכם ב-ChatGPT, ב-Perplexity ובגוגל, ומתעדים מתי ואיך העסק מוזכר. תקבלו דוח עם השינויים.",
        },
        {
          q: "צריך קודם SEO כדי לעשות GEO?",
          a: "לא חייבים, אבל GEO עובד הכי טוב מעל בסיס SEO תקין. אם האתר צריך תיקונים טכניים, נתחיל מהם.",
        },
      ],
    },
    ru: {
      title: "GEO-продвижение: чтобы ChatGPT и AI рекомендовали вас | DC Production",
      description:
        "GEO-оптимизация в Израиле: делаем так, чтобы бизнес появлялся в ответах ChatGPT, Perplexity и AI-ответах Google. Что такое GEO, чем отличается от SEO и от чего зависит цена.",
      h1: "GEO-продвижение: ваш бизнес в ответах ChatGPT и AI",
      priceH: "Сколько стоит GEO-продвижение",
      priceIntro: "Цена зависит от стартовой точки и объёма работы:",
      price: [
        "Текущая картина: упоминает ли вас AI уже сейчас и что он о вас говорит",
        "База SEO: сайт с сильной органикой продвигается быстрее",
        "Сколько услуг и вопросов нужно закрыть контентом",
        "Языки: иврит, русский и английский",
        "Небольшой бизнес или компания с несколькими брендами и направлениями",
      ],
      faqH: "Вопросы о GEO",
      faq: [
        {
          q: "Что такое GEO?",
          a: "GEO, оптимизация под генеративные системы, это работа над сайтом и присутствием бизнеса в сети, чтобы ChatGPT, Perplexity и AI-ответы Google упоминали и цитировали вас, когда отвечают на вопросы о вашей сфере.",
        },
        {
          q: "Чем GEO отличается от SEO?",
          a: "SEO борется за место в списке результатов. GEO борется за место внутри самого ответа. Работа дополняет друг друга: понятный контент с ответами на реальные вопросы, сигналы доверия и техническая разметка, которую читают машины.",
        },
        {
          q: "Подходит ли GEO крупным компаниям?",
          a: "Да, им это особенно важно: когда руководители и клиенты спрашивают AI о поставщиках, компания должна появляться с верной и свежей информацией. Работаем и с небольшим бизнесом, и с компаниями с несколькими направлениями.",
        },
        {
          q: "Как понять, что GEO работает?",
          a: "Регулярно задаём вопросы ваших клиентов в ChatGPT, Perplexity и Google и фиксируем, когда и как упоминается ваш бизнес. Вы получаете отчёт с изменениями.",
        },
        {
          q: "Нужно ли сначала SEO?",
          a: "Не обязательно, но GEO лучше всего работает поверх исправного SEO. Если сайту нужны технические правки, начнём с них.",
        },
      ],
    },
    en: {
      title: "GEO Services: Get Recommended by ChatGPT & AI Search | DC Production",
      description:
        "GEO services in Israel: generative engine optimization so your business appears in ChatGPT, Perplexity and Google AI Overviews answers. What GEO is, how it differs from SEO and what the price depends on.",
      h1: "GEO services: generative engine optimization",
      priceH: "How much GEO services cost",
      priceIntro: "The price depends on where you start and the scope:",
      price: [
        "Where you are now: whether AI already mentions you and what it says",
        "Your SEO base: a site with strong organic foundations moves faster",
        "How many services and questions the content needs to cover",
        "Languages: Hebrew, Russian and English",
        "A small business or an organisation with several brands and lines",
      ],
      faqH: "GEO questions",
      faq: [
        {
          q: "What is GEO?",
          a: "GEO, generative engine optimization, is work on your site and online presence so that ChatGPT, Perplexity and Google AI Overviews mention and cite you when they answer questions in your field.",
        },
        {
          q: "How is GEO different from SEO?",
          a: "SEO competes for a place in the list of results. GEO competes for a place inside the answer itself. The two work together: clear content that answers real questions, trust signals and technical markup machines can read.",
        },
        {
          q: "Is GEO right for larger organisations?",
          a: "Yes, it matters even more there: when managers and customers ask AI about suppliers, your organisation should appear with accurate, current information. We work with small businesses and with organisations that run several lines.",
        },
        {
          q: "How do you measure GEO?",
          a: "We regularly ask your customers' questions in ChatGPT, Perplexity and Google and record when and how your business is mentioned. You get a report with the changes.",
        },
        {
          q: "Do I need SEO first?",
          a: "Not necessarily, but GEO works best on top of sound SEO. If the site needs technical fixes, we start there.",
        },
      ],
    },
  },

  /* ───────────────────────── Photo & video ───────────────────────── */
  "photo-video": {
    he: {
      title: "הפקת סרט מוצר, סרטי תדמית וצילום מוצרים מקצועי | DC Production",
      description:
        "מדיה סטודיו נייד שמגיע אליכם: הפקת סרטוני פרסום ותדמית, רילס, צילום מוצרים מקצועי, סרטון להשקת מוצר, תלת-ממד ו-VFX. תסריט, צילום, עריכה ותיקון צבע עד קובץ מוכן לפרסום.",
      h1: "סטודיו להפקת סרטים וצילום מוצרים שמגיע אליכם",
      priceH: "כמה עולה הפקת סרטון",
      priceIntro: "המחיר נבנה לפי ההפקה עצמה:",
      price: [
        "כמה סרטונים או תמונות צריך, ובאילו פורמטים: רילס, סטורי, יוטיוב, אתר",
        "מספר ימי הצילום והלוקיישנים",
        "תסריט: כתיבה מאפס או צילום לפי רעיון קיים",
        "תלת-ממד, VFX ואנימציה",
        "צילום מוצרים: מספר המוצרים והזוויות לכל מוצר",
      ],
      faqH: "שאלות על הפקת וידאו וצילום",
      faq: [
        {
          q: "צריך להגיע לסטודיו?",
          a: "לא. אנחנו מדיה סטודיו נייד: מגיעים למשרד, לחנות, למחסן או ללוקיישן עם מצלמות, תאורת קולנוע, מייצבים ורחפן.",
        },
        {
          q: "מה כולל צילום מוצרים מקצועי?",
          a: "צילום על רקע נקי לאתר ולמרקטפלייס, צילומי אווירה לרשתות, וסרטוני מוצר קצרים. כל תמונה עוברת עריכה ותיקון צבע.",
        },
        {
          q: "אתם מפיקים סרטון להשקת מוצר?",
          a: "כן. בונים את הסרטון סביב הרגע שבו המוצר עובד: תסריט, צילום, עריכה וגרסאות לכל פלטפורמה, ואם צריך, גם קמפיין ממומן שמביא את הסרטון לקהל הנכון.",
        },
        {
          q: "כמה זמן לוקחת הפקה?",
          a: "סרטון פרסום רגיל: תסריט, יום צילום ועריכה. לוח הזמנים המדויק תלוי בכמות הסרטונים ובתלת-ממד, ונקבע מראש לפני שמתחילים.",
        },
        {
          q: "הסרטונים מוכנים לפרסום?",
          a: "כן. מקבלים קבצים ערוכים עם כתוביות ובפורמט של כל פלטפורמה: רילס, סטורי, יוטיוב ואתר.",
        },
      ],
    },
    ru: {
      title: "Видеопродакшн в Израиле: имиджевый фильм, предметная съёмка | DC Production",
      description:
        "Мобильная видеостудия, которая приезжает к вам: рекламные и имиджевые ролики, Reels, предметная съёмка товаров, видео для запуска продукта, 3D и VFX. Сценарий, съёмка, монтаж и цветокоррекция под ключ.",
      h1: "Видеопродакшн и предметная съёмка, студия приезжает к вам",
      priceH: "Сколько стоит производство ролика",
      priceIntro: "Цена складывается из самого продакшна:",
      price: [
        "Сколько роликов или фото нужно и в каких форматах: Reels, сторис, YouTube, сайт",
        "Количество съёмочных дней и локаций",
        "Сценарий: пишем с нуля или снимаем по готовой идее",
        "3D, VFX и анимация",
        "Предметная съёмка: количество товаров и ракурсов",
      ],
      faqH: "Вопросы о видео и съёмке",
      faq: [
        {
          q: "Нужно ли приезжать в студию?",
          a: "Нет. Мы мобильная студия: приезжаем в офис, магазин, на склад или локацию с камерами, кино-светом, стабилизаторами и дроном.",
        },
        {
          q: "Что входит в предметную съёмку?",
          a: "Съёмка на чистом фоне для сайта и маркетплейсов, атмосферные кадры для соцсетей и короткие видео товара. Каждый кадр проходит обработку и цветокоррекцию.",
        },
        {
          q: "Снимаете видео для запуска продукта?",
          a: "Да. Строим ролик вокруг момента, где продукт работает: сценарий, съёмка, монтаж и версии под каждую площадку. Если нужно, запускаем рекламу, которая донесёт ролик до нужной аудитории.",
        },
        {
          q: "Снимаете имиджевый фильм о компании?",
          a: "Да. Имиджевый фильм рассказывает, кто вы, как работаете и почему вам можно доверять: команда, процесс, клиенты. Пишем сценарий, снимаем на месте и делаем версии для сайта, YouTube и соцсетей.",
        },
        {
          q: "Сколько времени занимает производство?",
          a: "Обычный рекламный ролик: сценарий, съёмочный день и монтаж. Точный график зависит от количества роликов и 3D и согласуется до старта.",
        },
        {
          q: "Ролики готовы к публикации?",
          a: "Да. Вы получаете смонтированные файлы с субтитрами в формате каждой площадки: Reels, сторис, YouTube и сайт.",
        },
      ],
    },
    en: {
      title: "Video Production Studio & Product Photography in Israel | DC Production",
      description:
        "A mobile media studio that comes to you: ad and brand videos, Reels, professional product photography, product launch videos, 3D and VFX. Script, shoot, edit and colour grade, ready to publish.",
      h1: "Video production studio and product photography that comes to you",
      priceH: "How much video production costs",
      priceIntro: "The price follows the production itself:",
      price: [
        "How many videos or photos you need, and in which formats: Reels, Stories, YouTube, website",
        "Number of shoot days and locations",
        "Script: written from scratch or shot from an existing idea",
        "3D, VFX and animation",
        "Product photography: number of products and angles",
      ],
      faqH: "Video and photo questions",
      faq: [
        {
          q: "Do we need to come to a studio?",
          a: "No. We are a mobile studio: we come to your office, shop, warehouse or location with cameras, cinema lighting, gimbals and a drone.",
        },
        {
          q: "What does product photography include?",
          a: "Clean-background shots for your site and marketplaces, lifestyle shots for social media and short product videos. Every image is retouched and colour graded.",
        },
        {
          q: "Do you make product launch videos?",
          a: "Yes. We build the video around the moment the product does its job: script, shoot, edit and versions for every platform, and if needed an ad campaign that brings it to the right audience.",
        },
        {
          q: "How long does a production take?",
          a: "A typical ad video: script, one shoot day and the edit. The exact timeline depends on the number of videos and any 3D, and is agreed before we start.",
        },
        {
          q: "Are the videos ready to publish?",
          a: "Yes. You get edited files with subtitles in each platform's format: Reels, Stories, YouTube and website.",
        },
      ],
    },
  },

  /* ───────────────────────── Facebook & Instagram ───────────────────────── */
  "targeted-advertising": {
    he: {
      title: "פרסום ממומן בפייסבוק ואינסטגרם: מחירים ולידים | DC Production",
      description:
        "ניהול פרסום ממומן בפייסבוק, באינסטגרם ובטיקטוק: קהלים, קריאייטיב, רימרקטינג ולידים לוואטסאפ. מחירים אמיתיים מהקמפיינים שלנו, מה משפיע על המחיר ופגישת ייעוץ ללא עלות.",
      h1: "פרסום ממומן בפייסבוק ואינסטגרם שמביא לקוחות",
      priceH: "כמה עולה פרסום ממומן בפייסבוק ואינסטגרם",
      priceIntro: "כמו בגוגל, יש תקציב פרסום ויש ניהול. מה שמשפיע על המחיר:",
      price: [
        "תקציב הפרסום: הולך למטא, ואתם קובעים אותו",
        "ניהול הקמפיינים: לפי מספר הקמפיינים, הקהלים והשפות",
        "קריאייטיב: אם צריך לצלם ולערוך סרטונים ובאנרים חדשים",
        "המטרה: שיחות בוואטסאפ, טפסי לידים, מכירות באתר או השקת מוצר",
        "הנישה: בכל תחום מחיר הליד שונה, ולכן בודקים אותו בשבועות הראשונים",
      ],
      faqH: "שאלות על פרסום בפייסבוק ואינסטגרם",
      faq: [
        {
          q: "כמה עולה ליד מפייסבוק ואינסטגרם?",
          a: "ב-20 קמפיינים שלנו שהביאו פניות בהודעות, מחיר לפנייה היה בין ₪3.38 ל-₪34.95, תלוי בנישה ובהצעה. את כל התוצאות אפשר לראות בתיק העבודות.",
        },
        {
          q: "מה עדיף, פייסבוק או גוגל?",
          a: "בגוגל פוגשים מי שכבר מחפש. בפייסבוק ובאינסטגרם יוצרים ביקוש ומגיעים למי שעוד לא חיפש. לעסקים רבים הכי משתלם לשלב: גוגל לביקוש חם, ומטא לקהל חדש ולרימרקטינג.",
        },
        {
          q: "אתם מכינים גם את הקריאייטיב?",
          a: "כן. כותבים טקסטים, מעצבים באנרים ומצלמים סרטונים, ובודקים כמה גרסאות כדי למצוא את מה שמביא לידים במחיר הכי טוב.",
        },
        {
          q: "אפשר לעשות קמפיין להשקת מוצר?",
          a: "כן. בונים קהל לפני ההשקה, מפיקים סרטון וקריאייטיב, ומריצים קמפיין מודעות ואחריו רימרקטינג למי שהתעניין.",
        },
        {
          q: "איך עוקבים אחרי התוצאות?",
          a: "מחברים פיקסל ומעקב המרות, ותקבלו דוח חודשי על מחיר לליד, החזר על ההשקעה והקהלים שעבדו הכי טוב.",
        },
      ],
    },
    ru: {
      title: "Таргетированная реклама в Facebook и Instagram в Израиле | DC Production",
      description:
        "Таргетированная реклама в Facebook, Instagram и TikTok: аудитории, креативы, ретаргетинг и заявки в WhatsApp. Реальные цены из наших кампаний и что влияет на стоимость.",
      h1: "Таргетированная реклама в Facebook и Instagram, которая приводит клиентов",
      priceH: "Сколько стоит таргетированная реклама",
      priceIntro: "Как и в Google, есть рекламный бюджет и есть ведение. На цену влияют:",
      price: [
        "Рекламный бюджет: уходит в Meta, сумму задаёте вы",
        "Ведение кампаний: зависит от количества кампаний, аудиторий и языков",
        "Креативы: нужно ли снимать и монтировать новые ролики и баннеры",
        "Цель: переписки в WhatsApp, лид-формы, продажи на сайте или запуск продукта",
        "Ниша: цена заявки в каждой сфере своя, поэтому её проверяем в первые недели",
      ],
      faqH: "Вопросы о таргетированной рекламе",
      faq: [
        {
          q: "Сколько стоит заявка из Facebook и Instagram?",
          a: "В 20 наших кампаниях на переписки цена одной начатой переписки была от ₪3.38 до ₪34.95, в зависимости от ниши и оффера. Все результаты есть в нашем портфолио.",
        },
        {
          q: "Что лучше: Facebook или Google?",
          a: "В Google вы встречаете тех, кто уже ищет. В Facebook и Instagram вы создаёте спрос и находите тех, кто ещё не искал. Чаще всего выгоднее совмещать: Google для горячего спроса, Meta для новой аудитории и ретаргетинга.",
        },
        {
          q: "Вы делаете креативы?",
          a: "Да. Пишем тексты, делаем баннеры, снимаем ролики и тестируем несколько вариантов, чтобы найти те, что дают заявки по лучшей цене.",
        },
        {
          q: "Можно запустить рекламу для запуска продукта?",
          a: "Да. Собираем аудиторию до старта, снимаем ролик и креативы, запускаем охватную кампанию, а затем ретаргетинг на тех, кто заинтересовался.",
        },
        {
          q: "Как отслеживаются результаты?",
          a: "Подключаем пиксель и отслеживание конверсий, и раз в месяц вы получаете отчёт: цена заявки, окупаемость и лучшие аудитории.",
        },
      ],
    },
    en: {
      title: "Facebook & Instagram Ads Agency in Israel | DC Production",
      description:
        "Facebook, Instagram and TikTok ads management: audiences, creative, remarketing and WhatsApp leads. Real prices from our own campaigns and what drives the cost.",
      h1: "Facebook and Instagram ads that bring customers",
      priceH: "How much Facebook and Instagram ads cost",
      priceIntro: "As with Google, there is the ad budget and the management. What drives the price:",
      price: [
        "Ad budget: goes to Meta, and you set it",
        "Campaign management: depends on the number of campaigns, audiences and languages",
        "Creative: whether new videos and banners need to be shot and edited",
        "The goal: WhatsApp conversations, lead forms, website sales or a product launch",
        "Your niche: every field has its own cost per lead, so we test it in the first weeks",
      ],
      faqH: "Facebook and Instagram ads questions",
      faq: [
        {
          q: "How much does a lead from Facebook and Instagram cost?",
          a: "Across 20 of our campaigns optimised for messaging conversations, the cost per conversation ranged from ₪3.38 to ₪34.95, depending on the niche and offer. All results are in our portfolio.",
        },
        {
          q: "Which is better, Facebook or Google?",
          a: "On Google you meet people already searching. On Facebook and Instagram you create demand and reach people who have not searched yet. For most businesses the best value is both: Google for hot demand, Meta for new audiences and remarketing.",
        },
        {
          q: "Do you make the creative?",
          a: "Yes. We write the copy, design banners, shoot videos and test several versions to find what brings leads at the best price.",
        },
        {
          q: "Can you run a product launch campaign?",
          a: "Yes. We build the audience before launch, produce the video and creative, run an awareness campaign and then remarketing to everyone who showed interest.",
        },
        {
          q: "How are results tracked?",
          a: "We connect the pixel and conversion tracking, and every month you get a report on cost per lead, return on ad spend and the best audiences.",
        },
      ],
    },
  },
};

export function serviceSeo(slug: string, locale: string): ServiceSeo | undefined {
  const bySlug = (SERVICE_SEO as Record<string, Record<string, ServiceSeo>>)[slug];
  return bySlug?.[locale];
}
