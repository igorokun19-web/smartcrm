import { Link } from "react-router-dom";

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || "";
const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "");

export default function Privacy() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900" dir="rtl">
      <main className="mx-auto max-w-3xl px-6 py-12">
        <Link to="/" className="text-sm font-semibold text-sky-700 hover:underline">
          ← חזרה לעמוד הבית
        </Link>

        <h1 className="mt-6 text-3xl font-black">מדיניות פרטיות</h1>
        <p className="mt-2 text-sm text-slate-500">MyServices CRM · עודכן לאחרונה: דצמבר 2026</p>

        <div className="mt-8 space-y-6 leading-8 text-slate-700">
          <section>
            <h2 className="text-xl font-bold text-slate-900">איזה מידע נאסף</h2>
            <p>
              בעת הרשמה אנו שומרים את השם, כתובת הדוא״ל ופרטי ההתחברות של בעל החשבון.
              בנוסף נשמרים הנתונים שבעל החשבון מזין למערכת, כמו לידים, לקוחות, סטטוסים,
              תזכורות והערות מעקב. אם נרשמתם לעדכונים בדוא״ל, נשמרת כתובת הדוא״ל שמסרתם
              למטרה זו.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">למה המידע משמש</h2>
            <p>
              המידע משמש להפעלת החשבון והמערכת, לשמירת הנתונים שלכם, למתן תמיכה, ולשליחת
              עדכונים שביקשתם לקבל. איננו מוכרים מידע אישי לצדדים שלישיים.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">נתוני הלקוחות שלכם</h2>
            <p>
              נתוני הלקוחות והלידים שאתם מזינים נשארים שלכם ומשמשים רק כדי להפעיל עבורכם
              את המערכת. האחריות לקבלת הסכמה כדין מהלקוחות שלכם, ככל שהיא נדרשת, היא של
              בעל החשבון.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">ספקי שירות</h2>
            <p>
              להפעלת המערכת אנו נעזרים בספקי תשתית ואחסון מקובלים. מידע עובר אליהם רק במידה
              הנדרשת להפעלת השירות, ובכפוף להתחייבויות הפרטיות שלהם.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">הזכויות שלכם</h2>
            <p>
              אפשר לפנות אלינו כדי לעיין במידע האישי שלכם, לתקן אותו, לבקש את מחיקתו, או
              להפסיק קבלת עדכונים בדוא״ל. נטפל בפנייה בתוך זמן סביר ובהתאם לדין.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">אבטחה</h2>
            <p>
              אנו נוקטים אמצעים מקובלים להגנה על המידע, כולל חיבור מאובטח והגבלת גישה.
              עם זאת, אין מערכת חסינה לחלוטין, ולכן מומלץ להשתמש בסיסמה חזקה וייחודית
              ולגבות נתונים חשובים.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">יצירת קשר</h2>
            <p>
              לשאלות פרטיות אפשר לפנות אלינו
              {contactEmail ? (
                <>
                  {" "}בדוא״ל{" "}
                  <a href={`mailto:${contactEmail}`} className="font-semibold text-sky-700 hover:underline">
                    {contactEmail}
                  </a>
                </>
              ) : null}
              {whatsappNumber ? (
                <>
                  {" "}או{" "}
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    className="font-semibold text-sky-700 hover:underline"
                  >
                    בוואטסאפ
                  </a>
                </>
              ) : null}
              .
            </p>
          </section>
        </div>

        <p className="mt-10 text-sm text-slate-500">
          ראו גם את{" "}
          <Link to="/terms" className="font-semibold text-sky-700 hover:underline">
            תנאי השימוש
          </Link>
          .
        </p>
      </main>
    </div>
  );
}
