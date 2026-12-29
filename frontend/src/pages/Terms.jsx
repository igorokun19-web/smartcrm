import { Link } from "react-router-dom";

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || "";
const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "");

export default function Terms() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900" dir="rtl">
      <main className="mx-auto max-w-3xl px-6 py-12">
        <Link to="/" className="text-sm font-semibold text-sky-700 hover:underline">
          ← חזרה לעמוד הבית
        </Link>

        <h1 className="mt-6 text-3xl font-black">תנאי שימוש</h1>
        <p className="mt-2 text-sm text-slate-500">MyServices CRM · עודכן לאחרונה: דצמבר 2026</p>

        <div className="mt-8 space-y-6 leading-8 text-slate-700">
          <section>
            <h2 className="text-xl font-bold text-slate-900">מה השירות</h2>
            <p>
              MyServices CRM היא מערכת לניהול לידים, לקוחות, סטטוסים ותזכורות לעסקים קטנים
              ולבעלי מקצוע. השימוש במערכת כפוף לתנאים אלה.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">מחיר בתקופת ההשקה</h2>
            <p>
              בתקופת ההשקה השימוש במערכת חינם, ללא כרטיס אשראי. אם בעתיד תוצע תוכנית בתשלום,
              נודיע על כך מראש, המחיר והתנאים יוצגו לפני כל חיוב, ולא יבוצע שום חיוב בלי
              אישור מפורש של בעל החשבון.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">החשבון והנתונים שלכם</h2>
            <p>
              אתם אחראים לשמירה על פרטי ההתחברות שלכם ועל נכונות הנתונים שאתם מזינים למערכת,
              כולל נתוני הלקוחות שלכם. הנתונים שאתם מזינים נשארים שלכם. מומלץ לייצא או לגבות
              נתונים חשובים באופן שוטף.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">שימוש הוגן</h2>
            <p>
              אין להשתמש במערכת לפעילות לא חוקית, להטעיה, או לשליחת הודעות לא רצויות.
              אנו רשאים להגביל או לסגור חשבון שמפר תנאים אלה.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">זמינות ואחריות</h2>
            <p>
              אנו עושים מאמץ לשמור על המערכת זמינה ותקינה, אך איננו מתחייבים לזמינות רציפה
              ללא הפרעות. השירות ניתן כמות שהוא, והאחריות על החלטות עסקיות שמתקבלות על סמך
              הנתונים במערכת היא של בעל החשבון.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">ביטול וסיום</h2>
            <p>
              ניתן להפסיק את השימוש בכל עת. ביטול תוכנית בתשלום מתבצע דרך עמוד ההגדרות במערכת
              או בפנייה אלינו, וייכנס לתוקף לפי התנאים שיוצגו בעת הביטול.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">יצירת קשר</h2>
            <p>
              לשאלות על התנאים או על החשבון שלכם אפשר לפנות אלינו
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
          <Link to="/privacy" className="font-semibold text-sky-700 hover:underline">
            מדיניות הפרטיות
          </Link>
          .
        </p>
      </main>
    </div>
  );
}
