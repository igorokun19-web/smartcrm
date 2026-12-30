import { useState } from "react";
import { useEffect } from "react";
import { BarChart3, CheckCircle2, LayoutDashboard, MessageCircle, MousePointerClick, ShieldCheck, Users } from "lucide-react";

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || "";
const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "");
const demoUrl = import.meta.env.VITE_BOOK_DEMO_URL || "/login";

const API_BASE = import.meta.env.VITE_API_URL || "https://smartcrm-3cle.onrender.com";

const STRINGS = {
  he: {
    dir: "rtl",
    tagline: "ניהול לידים חכם לעסקים קטנים",
    login: "כניסה למערכת",
    badge: "כרגע חינם לחלוטין, ללא כרטיס אשראי",
    joined: (n) => `${n} בעלי עסקים כבר נרשמו`,
    h1: "מפסיקים לאבד לידים בין וואטסאפ, אקסל והודעות.",
    sub: "MyServices CRM מרכזת לידים, לקוחות, הצעות מחיר ותזכורות במקום אחד. נבנתה במיוחד לחשמלאים, קבלנים, שיפוצניקים ונותני שירות שרוצים לחזור לכל לקוח בזמן, בלי פניות שנופלות בין הכיסאות.",
    startFree: "מתחילים חינם ←",
    demoWhatsapp: "הדגמה בוואטסאפ",
    whatsappText: "היי, ראיתי את MyServices CRM ואני רוצה לשמוע עוד",
    mini: [
      ["ניהול לידים", "כל הפניות במקום אחד"],
      ["מעקב סטטוסים", "יודעים בדיוק מי בטיפול"],
      ["תזכורות לצוות", "לא שוכחים לחזור ללקוח"],
    ],
    howKicker: "איך זה עובד",
    howTitle: "פחות כאב ראש, יותר שליטה",
    steps: [
      ["ליד חדש", "נכנס מהפייסבוק ומקבל סטטוס מיידי"],
      ["שיחת המשך", "תזכורת אוטומטית כדי שלא תפספסו"],
      ["הצעת מחיר", "רואים מי חם ומי צריך מעקב נוסף"],
      ["סגירת עסקה", "מעבירים את הלקוח לשלב הבא בצורה מסודרת"],
    ],
    whyKicker: "למה זה עובד",
    whyTitle: "בעלי עסקים לא צריכים עוד כלי. הם צריכים סדר בתהליך.",
    features: [
      ["ניהול לקוחות פשוט", "מקום אחד לכל ליד, לקוח, סטטוס והערת מעקב."],
      ["רואים מה קורה", "יודעים כמה פניות נכנסו, איפה הן נתקעות, ומה נסגר."],
      ["חוזרים בזמן", "תזכורות מסודרות כדי שלא תאבדו פנייה חמה."],
      ["מוכן לצמיחה", "מתאים לעסק קטן שרוצה להתארגן נכון מהיום הראשון, בלי מערכת כבדה ומסובכת."],
    ],
    audiences: [
      ["שיפוצניקים ובעלי מקצוע", "לעקוב אחרי פניות, הצעות מחיר ולקוחות שלא חזרו אליהם."],
      ["נותני שירות", "לרכז לידים, שירות ומשימות בלי להתפזר על פני כמה כלים."],
      ["סוכנויות ומשרדים קטנים", "לסדר תהליך מכירה בסיסי לפני שמאבדים פניות יקרות."],
    ],
    ctaKicker: "קריאה לפעולה",
    ctaTitle: "רוצים לראות אם זה מתאים לעסק שלכם?",
    ctaText: "בתקופת ההשקה המערכת חינם, בלי כרטיס אשראי ובלי התחייבות. אם בעתיד תהיה תוכנית בתשלום, נודיע מראש ולא יחויב דבר בלי אישורכם. רוצים לראות קודם איך זה עובד? דברו איתי בוואטסאפ ואראה לכם.",
    talkWhatsapp: "דברו איתי בוואטסאפ",
    sendEmail: "שליחת מייל",
    emailDone: "✅ תודה! נעדכן אתכם בחדשות על המערכת.",
    emailPlaceholder: "כתובת הדוא״ל שלכם",
    emailAria: "כתובת דוא״ל לעדכונים",
    emailButton: "קבלת עדכונים",
    emailNote: "רק עדכונים על המערכת, בלי ספאם. אפשר להסיר את עצמכם בכל עת.",
    privacy: "מדיניות פרטיות",
    emailError: "משהו השתבש בשליחה. נסו שוב, או דברו איתי בוואטסאפ.",
    footerTagline: "ניהול לידים ולקוחות לבעלי מקצוע ולעסקים קטנים.",
    whatsapp: "וואטסאפ",
    terms: "תנאי שימוש",
    rights: "כל הזכויות שמורות.",
  },
  en: {
    dir: "ltr",
    tagline: "Smart lead management for small businesses",
    login: "Log in",
    badge: "Currently completely free, no credit card required",
    joined: (n) => `${n} business owners have already signed up`,
    h1: "Stop losing leads between WhatsApp, Excel and messages.",
    sub: "MyServices CRM brings leads, customers, quotes and reminders together in one place. Built for electricians, contractors, renovators and service providers who want to follow up with every customer on time, with no inquiry falling through the cracks.",
    startFree: "Start free →",
    demoWhatsapp: "WhatsApp demo",
    whatsappText: "Hi, I saw MyServices CRM and I would like to learn more",
    mini: [
      ["Lead management", "Every inquiry in one place"],
      ["Status tracking", "Know exactly who is being handled"],
      ["Team reminders", "Never forget to follow up"],
    ],
    howKicker: "How it works",
    howTitle: "Less headache, more control",
    steps: [
      ["New lead", "Comes in from Facebook and gets an instant status"],
      ["Follow-up call", "Automatic reminder so nothing slips"],
      ["Price quote", "See who is hot and who needs another follow-up"],
      ["Deal closed", "Move the customer to the next stage, in order"],
    ],
    whyKicker: "Why it works",
    whyTitle: "Business owners do not need another tool. They need an orderly process.",
    features: [
      ["Simple customer management", "One place for every lead, customer, status and follow-up note."],
      ["See what is happening", "Know how many inquiries came in, where they get stuck, and what closed."],
      ["Follow up on time", "Orderly reminders so you never lose a hot inquiry."],
      ["Ready to grow", "Right for a small business that wants to get organized from day one, without a heavy, complicated system."],
    ],
    audiences: [
      ["Renovators and tradespeople", "Track inquiries, quotes and customers you have not called back yet."],
      ["Service providers", "Centralize leads, service and tasks instead of scattering across tools."],
      ["Small agencies and offices", "Organize a basic sales process before losing valuable inquiries."],
    ],
    ctaKicker: "Get started",
    ctaTitle: "Want to see if it fits your business?",
    ctaText: "During the launch period the system is free, with no credit card and no commitment. If a paid plan is introduced in the future, we will notify you in advance and nothing will be charged without your approval. Want to see how it works first? Message me on WhatsApp and I will show you.",
    talkWhatsapp: "Message me on WhatsApp",
    sendEmail: "Send email",
    emailDone: "✅ Thanks! We will keep you posted on system news.",
    emailPlaceholder: "Your email address",
    emailAria: "Email address for updates",
    emailButton: "Get updates",
    emailNote: "Only system updates, no spam. Unsubscribe at any time.",
    privacy: "Privacy policy",
    emailError: "Something went wrong. Try again, or message me on WhatsApp.",
    footerTagline: "Lead and customer management for tradespeople and small businesses.",
    whatsapp: "WhatsApp",
    terms: "Terms of use",
    rights: "All rights reserved.",
  },
  ru: {
    dir: "ltr",
    tagline: "Умное управление лидами для малого бизнеса",
    login: "Войти в систему",
    badge: "Сейчас полностью бесплатно, без банковской карты",
    joined: (n) => `${n} владельцев бизнеса уже зарегистрировались`,
    h1: "Перестаньте терять лиды между WhatsApp, Excel и сообщениями.",
    sub: "MyServices CRM собирает лиды, клиентов, сметы и напоминания в одном месте. Создана для электриков, подрядчиков, ремонтников и поставщиков услуг, которые хотят вовремя возвращаться к каждому клиенту и не терять ни одного обращения.",
    startFree: "Начать бесплатно →",
    demoWhatsapp: "Демо в WhatsApp",
    whatsappText: "Здравствуйте, я увидел MyServices CRM и хочу узнать подробнее",
    mini: [
      ["Управление лидами", "Все обращения в одном месте"],
      ["Отслеживание статусов", "Точно видно, кто в работе"],
      ["Напоминания команде", "Не забудете перезвонить клиенту"],
    ],
    howKicker: "Как это работает",
    howTitle: "Меньше головной боли, больше контроля",
    steps: [
      ["Новый лид", "Приходит из Facebook и сразу получает статус"],
      ["Повторный звонок", "Автоматическое напоминание, чтобы ничего не упустить"],
      ["Смета", "Видно, кто горячий, а кому нужен ещё один контакт"],
      ["Закрытие сделки", "Переводите клиента на следующий этап по порядку"],
    ],
    whyKicker: "Почему это работает",
    whyTitle: "Владельцам бизнеса не нужен ещё один инструмент. Им нужен порядок в процессе.",
    features: [
      ["Простое управление клиентами", "Одно место для каждого лида, клиента, статуса и заметки."],
      ["Видно, что происходит", "Сколько обращений пришло, где они застревают и что закрылось."],
      ["Возвращайтесь вовремя", "Аккуратные напоминания, чтобы не потерять горячее обращение."],
      ["Готово к росту", "Подходит малому бизнесу, который хочет порядок с первого дня, без тяжёлой и сложной системы."],
    ],
    audiences: [
      ["Ремонтники и мастера", "Отслеживайте обращения, сметы и клиентов, которым ещё не перезвонили."],
      ["Поставщики услуг", "Соберите лиды, услуги и задачи в одном месте вместо нескольких инструментов."],
      ["Малые агентства и офисы", "Наведите порядок в продажах, прежде чем терять ценные обращения."],
    ],
    ctaKicker: "Начать",
    ctaTitle: "Хотите проверить, подходит ли это вашему бизнесу?",
    ctaText: "В период запуска система бесплатна, без банковской карты и обязательств. Если в будущем появится платный тариф, мы предупредим заранее и ничего не спишется без вашего подтверждения. Хотите сначала посмотреть, как это работает? Напишите мне в WhatsApp, и я покажу.",
    talkWhatsapp: "Написать в WhatsApp",
    sendEmail: "Отправить email",
    emailDone: "✅ Спасибо! Будем присылать новости о системе.",
    emailPlaceholder: "Ваш адрес электронной почты",
    emailAria: "Электронная почта для обновлений",
    emailButton: "Получать обновления",
    emailNote: "Только новости о системе, без спама. Отписаться можно в любой момент.",
    privacy: "Политика конфиденциальности",
    emailError: "Что-то пошло не так. Попробуйте ещё раз или напишите в WhatsApp.",
    footerTagline: "Управление лидами и клиентами для мастеров и малого бизнеса.",
    whatsapp: "WhatsApp",
    terms: "Условия использования",
    rights: "Все права защищены.",
  },
};

function detectLanguage() {
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param && STRINGS[param]) return param;
  const saved = localStorage.getItem("language");
  if (saved && STRINGS[saved]) return saved;
  return "he";
}

function EmailCapture({ t }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | done | error

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    try {
      const res = await fetch(`${API_BASE}/api/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source: "crm_landing" }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") return <p className="mt-5 text-sm text-emerald-300 font-semibold">{t.emailDone}</p>;

  return (
    <form onSubmit={handleSubmit} className="mt-5 max-w-sm">
      <div className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder={t.emailPlaceholder}
          aria-label={t.emailAria}
          className="flex-1 rounded-lg px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 outline-none"
          disabled={status === "loading"}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-400 disabled:opacity-60 transition"
        >
          {status === "loading" ? "..." : t.emailButton}
        </button>
      </div>
      <p className="mt-2 text-xs text-slate-300">
        {t.emailNote}{" "}
        <a href="/privacy" className="underline underline-offset-2 hover:text-white">
          {t.privacy}
        </a>
      </p>
      {status === "error" && (
        <p className="mt-2 text-xs font-semibold text-red-300">{t.emailError}</p>
      )}
    </form>
  );
}

function CtaLink({ href, children, secondary = false }) {
  const baseClass = secondary
    ? "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
    : "bg-emerald-500 text-white hover:bg-emerald-600";

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${baseClass}`}
    >
      {children}
    </a>
  );
}

export default function Landing() {
  const [userCount, setUserCount] = useState(null);
  const [language] = useState(detectLanguage);
  const t = STRINGS[language];
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(t.whatsappText)}`
    : demoUrl;

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.lang = language;
    document.documentElement.dir = t.dir;
    fetch(`${API_BASE}/api/subscribe/stats`)
      .then(r => r.json())
      .then(d => { if (d.userCount > 0) setUserCount(d.userCount); })
      .catch(() => {});
  }, [language, t.dir]);

  const featureIcons = [
    <Users key="users" className="text-sky-700" size={24} />,
    <BarChart3 key="chart" className="text-sky-700" size={24} />,
    <MessageCircle key="msg" className="text-sky-700" size={24} />,
    <ShieldCheck key="shield" className="text-sky-700" size={24} />,
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#e0f2fe,transparent_35%),linear-gradient(180deg,#f8fafc_0%,#eef2ff_45%,#ffffff_100%)] text-slate-900" dir={t.dir}>
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-sky-700">MyServices CRM</p>
          <p className="mt-1 text-sm text-slate-600">{t.tagline}</p>
        </div>
        <div className="flex items-center gap-4">
          <nav className="flex items-center gap-2 text-sm font-semibold" aria-label="Language">
            {[["he", "עברית"], ["en", "English"], ["ru", "Русский"]].map(([code, label]) => (
              <a
                key={code}
                href={`/?lang=${code}`}
                className={code === language ? "rounded-full bg-sky-700 px-3 py-1 text-white" : "rounded-full px-3 py-1 text-slate-700 hover:bg-sky-50"}
              >
                {label}
              </a>
            ))}
          </nav>
          <a href="/login" className="text-sm font-semibold text-slate-700 underline-offset-4 hover:underline">
            {t.login}
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-20 pt-6">
        <section className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm text-sky-800 shadow-sm ring-1 ring-sky-100">
              <MousePointerClick size={16} />
              {t.badge}
            </div>
            {userCount !== null && (
              <div className="ms-2 mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm text-emerald-700 ring-1 ring-emerald-200">
                <CheckCircle2 size={15} />
                {t.joined(userCount)}
              </div>
            )}
            <h1 className="mt-6 max-w-3xl text-4xl font-black leading-tight text-slate-950 md:text-6xl">
              {t.h1}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">{t.sub}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink href="/register">{t.startFree}</CtaLink>
              <CtaLink href={whatsappHref} secondary>
                <MessageCircle size={18} />
                {t.demoWhatsapp}
              </CtaLink>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {t.mini.map(([title, desc]) => (
                <div key={title} className="rounded-2xl bg-white/85 p-4 shadow-sm ring-1 ring-slate-200">
                  <p className="font-bold text-slate-900">{title}</p>
                  <p className="mt-1 text-sm text-slate-600">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-sky-200 via-cyan-100 to-emerald-100 blur-3xl opacity-70" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-slate-950 p-6 text-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-bold tracking-wide text-emerald-300">{t.howKicker}</p>
                  <p className="mt-2 text-2xl font-bold">{t.howTitle}</p>
                </div>
                <LayoutDashboard className="text-emerald-300" size={28} />
              </div>

              <div className="mt-6 space-y-4">
                {t.steps.map(([title, desc]) => (
                  <div key={title} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-emerald-300" />
                      <p className="font-semibold">{title}</p>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mt-24">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-sky-700">{t.whyKicker}</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950 md:text-4xl">{t.whyTitle}</h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {t.features.map(([title, desc], i) => (
              <article key={title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-4 inline-flex rounded-2xl bg-sky-50 p-3">{featureIcons[i]}</div>
                <h3 className="text-xl font-bold text-slate-900">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-24 grid gap-6 lg:grid-cols-3">
          {t.audiences.map(([title, desc]) => (
            <div key={title} className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl">
              <p className="text-lg font-bold">{title}</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">{desc}</p>
            </div>
          ))}
        </section>

        <section className="mt-24 rounded-[2rem] bg-gradient-to-r from-sky-900 via-slate-900 to-emerald-900 px-6 py-10 text-white shadow-2xl md:px-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-300">{t.ctaKicker}</p>
              <h2 className="mt-3 text-3xl font-black md:text-4xl">{t.ctaTitle}</h2>
              <p className="mt-4 text-base leading-8 text-slate-200">{t.ctaText}</p>
              <EmailCapture t={t} />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <CtaLink href={whatsappHref}>
                <MessageCircle size={18} />
                {t.talkWhatsapp}
              </CtaLink>
              {contactEmail ? (
                <CtaLink href={`mailto:${contactEmail}`} secondary>
                  {t.sendEmail}
                </CtaLink>
              ) : (
                <CtaLink href={demoUrl} secondary>
                  {t.login}
                </CtaLink>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-bold text-slate-900">MyServices CRM</p>
            <p className="mt-1">{t.footerTagline}</p>
            {(contactEmail || whatsappNumber) && (
              <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                {contactEmail && (
                  <a href={`mailto:${contactEmail}`} className="font-semibold text-sky-700 hover:underline">
                    {contactEmail}
                  </a>
                )}
                {whatsappNumber && (
                  <a href={whatsappHref} className="font-semibold text-sky-700 hover:underline">
                    {t.whatsapp}
                  </a>
                )}
              </p>
            )}
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2 font-semibold">
            <a href="/register" className="hover:text-slate-900 hover:underline">{t.startFree.replace(/[←→]/g, "").trim()}</a>
            <a href="/login" className="hover:text-slate-900 hover:underline">{t.login}</a>
            <a href="/terms" className="hover:text-slate-900 hover:underline">{t.terms}</a>
            <a href="/privacy" className="hover:text-slate-900 hover:underline">{t.privacy}</a>
          </nav>
        </div>
        <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} MyServices CRM. {t.rights}
        </div>
      </footer>
    </div>
  );
}
