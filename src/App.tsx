/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Wind, 
  Brain, 
  ShieldCheck, 
  Activity, 
  Moon, 
  Utensils, 
  Quote, 
  ArrowLeft,
  Menu,
  X,
  Instagram,
  Facebook,
  Linkedin,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Youtube,
  BookOpen,
  PlayCircle
} from 'lucide-react';
import { useState } from 'react';

// --- Data ---

const ABOUT_TEXT = {
  title: 'קצת עלי',
  subtitle: 'אביחי אוסדון | מטפל CBT',
  bio: [
    'אני יליד 1983, מתגורר בקיבוץ שדה יואב.',
    'מטפל ומאמן מעל לעשור, ומזה כ-5 שנים פועל בתחום הכושר והתזונה.',
    'במסגרת הטיפול, אני מציע את גישת BMT – שילוב עוצמתי (ואופציונלי) בין טיפול CBT קלאסי לאימון גופני ואורח חיים אקטיבי.',
    'החיבור בין הגוף לנפש הוא כלי משלים המאפשר לייצר חוסן מנטלי ארוך טווח, עבור אלו הבוחרים לשלב עבודה פיזית כחלק מתהליך השינוי המנטלי.',
    'אני בעל תואר שני (MA) במדעי ההתנהגות, מטפל מוסמך ב-LI-CBT, בעל דרגת מאסטר ב-NLP ומנחה קבוצות מוסמך.'
  ]
};

const CATEGORIES = [
  {
    id: 1,
    title: 'טיפול CBT בחרדה ומתחים',
    description: 'כלים קוגניטיביים והתנהגותיים להפסקת הלופ המחשבתי והרגעת מערכת העצבים.',
    icon: Wind,
    extendedInfo: 'חרדה היא תגובה טבעית לאיום, אך כשהיא מופיעה בעוצמה גבוהה ללא סכנה ממשית, היא פוגעת משמעותית באיכות החיים. תסמינים נפוצים כוללים דפיקות לב מואצות, קוצר נשימה, מתח שרירים ומחשבות קטסטרופליות טורדניות. בגישת ה-CBT, אנו מזהים את דפוסי החשיבה (ה"לופ" השלילי) המעוררים את החרדה ומאתגרים אותם. במקביל, המטופל לומד טכניקות ממוקדות לוויסות המערכת העצבית (כמו הרפיות ונשימות) ונתמך בתרגולי חשיפה מבוקרים, שנועדו ללמד את המוח שהסכנה אינה אמיתית ולשבור את מעגל ההימנעות והפחד.',
  },
  {
    id: 2,
    title: 'טיפול CBT בפוביות',
    description: 'חשיפה הדרגתית מבוקרת וטכניקות יישומיות לשחרור מפחדים ספציפיים.',
    icon: ShieldCheck,
    extendedInfo: 'פוביה היא פחד קיצוני ובלתי רציונלי מאובייקט ספציפי (כמו מעליות, טיסות, בעלי חיים או דם) או ממצב מסוים. הפחד הזה מוביל לרוב להימנעות פוגענית המצמצמת את עולמו של המטופל. טיפול CBT נחשב ברחבי העולם לטיפול היעיל והמהיר ביותר לפוביות (Gold Standard). הטיפול מבוסס על פיתוח "סולם חשיפות" – תהליך תמך והדרגתי בו המטופל מתמודד באופן מבוקר צעד אחד צעד מול הגורם המאיים עד להיכחדות תגובת הפחד האוטומטית וחזרה לתפקוד חופשי מחרדה.',
  },
  {
    id: 3,
    title: 'טיפול CBT בדיכאון',
    description: 'החזרת החיוניות ושבירת המעגל המנמיך דרך אקטיבציה התנהגותית.',
    icon: Activity,
    extendedInfo: 'דיכאון אינו מתבטא רק בעצבות, אלא מלווה לרוב בריקנות, אובדן אנרגיה, חוסר עניין בפעילויות מהנות, ולעיתים אף בתחושות אשמה וחוסר אונים. בטיפול CBT (ולעיתים בשילוב גישת BMT) אנו מתמקדים בהפעלת מנגנון "אקטיבציה התנהגותית" – סיוע בארגון וחזרה הדרגתית לפעילויות יומיומיות היוצרות תחושות ההישג והנאה. במקביל, אנו עובדים על זיהוי ותיקון "עיוותי החשיבה" השליליים המתדלקים את הדיכאון (המחשבות הפסימיות על העצמי ועל העתיד), ומחליפים אותם בראייה מאוזנת ופרודוקטיבית.',
  },
  {
    id: 4,
    title: 'חיזוק הערך העצמי',
    description: 'בניית חוסן מנטלי ושיפור הדיבור הפנימי כבסיס לביטחון עצמי.',
    icon: Heart,
    extendedInfo: 'ערך עצמי נמוך מתאפיין בדיבור פנימי קשה וביקורתי, בתחושת חוסר מסוגלות, פחד מכישלון ובהשענות מוגזמת על אישורים מהסביבה. תבניות אלו נשענות לרוב על "אמונות ליבה" מכשילות (כגון "אני לא מספיק טוב/ה" או "אסור לי לטעות לעולם"). דרך הטיפול הקוגניטיבי-התנהגותי, המטופל לומד לזהות ברגע האמת את הקול הפנימי ההרסני ולהחליפו בהדרגה בדיבור שקול, רציונלי וחומל יותר. באמצעות התנסויות מעשיות (ניסויים התנהגותיים), המטופל אוסף הוכחות בשטח ליכולותיו, צובר ביטחון, ומשקם את הערכתו העצמית מהיסוד.',
  },
];

const HUB_TIPS = [
  {
    id: 'anxiety-hit',
    title: 'טכניקת 5-4-3-2-1 להרגעה מהירה',
    content: 'בזמן התקף חרדה או הצפה: זהו 5 דברים שאפשר לראות, 4 שאפשר לגעת בהם, 3 שאפשר לשמוע, 2 שאפשר להריח ו-1 שאפשר לטעום. זה מחזיר את המיקוד לכאן ועכשיו.',
    category: 'עזרה ראשונה',
  },
  {
    id: 'breathing',
    title: 'נשימת קופסה (Box Breathing)',
    content: 'שאפו אוויר במשך 4 שניות, החזיקו 4 שניות, נשפו 4 שניות, והמתינו ריקים 4 שניות. חזרו על הפעולה 4 פעמים להרגעה מיידית של מערכת העצבים.',
    category: 'תרגיל יומיומי',
  },
  {
    id: 'nlp-reframing',
    title: 'טכניקת המזעור (NLP)',
    content: 'נסו לדמיין את המחשבה המטרידה כתמונה. עכשיו, בדמיונכם, הפכו אותה לשחור-לבן, הקטינו אותה עד שהיא הופכת לנקודה קטנה, וצפו בה מתרחקת מכם.',
    category: 'עבודה על דפוסים',
  },
];

const MEDIA_CONTENT = [
  {
    id: 1,
    title: 'מדריך: התמודדות עם התקף חרדה בזמן אמת',
    type: 'video',
    category: 'חרדה',
    thumbnail: 'https://images.unsplash.com/photo-1510014022204-7ea4c369bb40?auto=format&fit=crop&q=80&w=400',
    url: 'https://www.youtube.com/results?search_query=%D7%94%D7%AA%D7%9E%D7%95%D7%93%D7%93%D7%95%D7%AA+%D7%A2%D7%9D+%D7%94%D7%AA%D7%A7%D7%A3+%D7%97%D7%A8%D7%93%D7%94+CBT',
  },
  {
    id: 2,
    title: 'איך CBT משנה את דפוסי החשיבה שלנו?',
    type: 'article',
    category: 'מאמר מקצועי',
    thumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=400',
    url: 'https://he.wikipedia.org/wiki/%D7%98%D7%99%D7%A4%D7%95%D7%9C_%D7%A7%D7%95%D7%92%D7%A0%D7%99%D7%98%D7%99%D7%91%D7%99-%D7%94%D7%AA%D7%A0%D7%94%D7%92%D7%95%D7%AA%D7%99',
  },
  {
    id: 3,
    title: 'הקשר בין תזונה, ספורט וחוסן מנטלי',
    type: 'video',
    category: 'BMT',
    thumbnail: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=400',
    url: 'https://www.youtube.com/results?search_query=%D7%94%D7%A7%D7%A9%D7%A8+%D7%91%D7%99%D7%9F+%D7%A1%D7%A4%D7%95%D7%A8%D7%98+%D7%9C%D7%97%D7%95%D7%A1%D7%9F+%D7%9E%D7%A0%D7%98%D7%9C%D7%99',
  },
];

// --- Components ---

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-brand-border h-[70px] flex items-center">
      <div className="max-w-7xl mx-auto px-10 w-full flex items-center justify-between">
        <div className="text-[22px] font-bold text-brand-primary tracking-tight">
          אביחי אוסדון <span className="font-light text-base hidden sm:inline opacity-60">| מטפל LI-CBT</span>
        </div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <a href="#hub" className="hover:text-brand-secondary transition-colors">מרכז ערך</a>
          <a href="#about" className="hover:text-brand-secondary transition-colors">אודות</a>
          <a href="#media" className="hover:text-brand-secondary transition-colors">מאמרים וסרטונים</a>
          <a href="#contact" className="hover:text-brand-secondary transition-colors">צור קשר</a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-[70px] left-0 right-0 bg-white border-b border-brand-border p-6 flex flex-col gap-4 text-center shadow-lg"
          >
            <a href="#hub" onClick={() => setIsOpen(false)} className="text-lg font-medium">מרכז ערך</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="text-lg font-medium">אודות</a>
            <a href="#media" onClick={() => setIsOpen(false)} className="text-lg font-medium">מאמרים וסרטונים</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="text-lg font-medium text-brand-primary font-bold tracking-tight">צור קשר (שיחת ייעוץ חינם)</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  return (
    <section className="pt-40 pb-20 px-6 relative overflow-hidden bg-linear-to-br from-white to-[#f0f4f8] border-b border-brand-border">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-right order-2 lg:order-1 lg:col-span-7"
        >
          <span className="inline-block px-4 py-1.5 bg-brand-mint text-brand-accent text-xs font-bold uppercase tracking-widest rounded-full mb-6">
            מומחה לטיפול CBT ושינוי הרגלים
          </span>
          <h1 className="text-5xl md:text-6xl text-brand-primary leading-[1.2] mb-8">
            מטפל LI-CBT ממוקד: הפתרון לחרדה ודיכאון
          </h1>
          <p className="text-xl md:text-2xl text-brand-muted font-light mb-12 leading-relaxed">
            ליווי מקצועי מבוסס פסיכולוגיה קוגניטיבית-התנהגותית לשיפור איכות החיים, עם אפשרות לשילוב אורח חיים אקטיבי לשימור התוצאות.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a href="#contact" className="w-full sm:w-auto px-8 py-4 bg-brand-primary text-white rounded-xl text-lg font-medium shadow-lg hover:bg-opacity-90 transition-all text-center">
              שיחת ייעוץ ראשונית (חינם)
            </a>
            <a href="#hub" className="w-full sm:w-auto px-8 py-4 bg-white text-brand-primary border border-brand-border rounded-xl text-lg font-medium hover:bg-gray-50 transition-all text-center">
              למרכז הערך והכלים
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative order-1 lg:order-2 lg:col-span-5 w-full max-w-md mx-auto"
        >
          <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative z-10 border border-brand-border">
            <img 
              src="https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?auto=format&fit=crop&q=80&w=800" 
              alt="רוגע ושקט - שמיים פתוחים" 
              className="w-full h-full object-cover contrast-[1.05] brightness-[1.02]"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="breathing-space bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 w-full max-w-md mx-auto"
          >
            <div className="relative group">
              <div className="aspect-square rounded-[2rem] overflow-hidden shadow-2xl border-8 border-brand-bg relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&q=80&w=800" 
                  alt="דיונות מדבר מרגיעות - סמל לשלווה ומרחב" 
                  className="w-full h-full object-cover object-center scale-110 group-hover:scale-100 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-mint rounded-full -z-10 blur-2xl opacity-50" />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-brand-secondary/30 rounded-full -z-10 blur-3xl opacity-50" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-right lg:col-span-7"
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-2 text-brand-primary">{ABOUT_TEXT.title}</h2>
            <div className="text-brand-secondary font-bold text-lg mb-8 tracking-wide">
              {ABOUT_TEXT.subtitle}
            </div>
            <div className="space-y-6 text-lg text-brand-muted font-light leading-relaxed">
              {ABOUT_TEXT.bio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 bg-brand-bg rounded-xl border border-brand-border">
                <div className="font-bold text-brand-primary">MA</div>
                <div className="text-xs opacity-70 uppercase tracking-widest">מדעי ההתנהגות</div>
              </div>
              <div className="p-4 bg-brand-bg rounded-xl border border-brand-border">
                <div className="font-bold text-brand-primary">LI-CBT</div>
                <div className="text-xs opacity-70 uppercase tracking-widest">מטפל מוסמך</div>
              </div>
              <div className="p-4 bg-brand-bg rounded-xl border border-brand-border">
                <div className="font-bold text-brand-primary">MASTER</div>
                <div className="text-xs opacity-70 uppercase tracking-widest">NLP Practitioner</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ValueHub() {
  const [activeModal, setActiveModal] = useState<typeof CATEGORIES[0] | null>(null);

  return (
    <section id="hub" className="breathing-space">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-8 grid md:grid-cols-2 gap-6">
          <div className="md:col-span-2 mb-4">
            <h2 className="text-3xl font-serif mb-2 text-brand-primary">מוקד הטיפול: CBT ושינוי הרגלים</h2>
            <div className="w-12 h-1 bg-brand-secondary rounded-full" />
          </div>
            {CATEGORIES.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <motion.div 
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-8 rounded-xl border border-brand-border hover:shadow-md transition-all duration-300 flex flex-col items-start"
                >
                  <h3 className="text-xl font-bold mb-3 text-brand-primary">{cat.title}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed mb-4 flex-grow">{cat.description}</p>
                  <button 
                    onClick={() => setActiveModal(cat)} 
                    className="mt-auto text-brand-secondary font-bold text-sm tracking-wide gap-1 hover:text-brand-primary transition-colors inline-block pb-1 border-b-2 border-brand-secondary/30 hover:border-brand-primary"
                  >
                    למידע נוסף על התופעה והטיפול
                  </button>
                </motion.div>
              );
            })}
            
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="md:col-span-2 mt-8 p-6 border-r-4 border-brand-secondary bg-white text-brand-text italic text-lg shadow-sm"
            >
              "הגעתי לאביחי כשהחרדה ניהלה אותי. היום אני מרגישה שיש לי ארגז כלים לכל סיטואציה. השינוי הוא אמיתי ומורגש בכל תחומי החיים." (ש. מטופלת)
            </motion.div>
          </div>

          <div className="lg:col-span-4 bg-brand-primary text-white rounded-2xl p-8 lg:sticky lg:top-32 shadow-xl">
            <h2 className="text-2xl font-bold mb-8">עזרה ראשונה להרגעה</h2>
            <div className="space-y-6">
              {HUB_TIPS.map((tip) => (
                <div key={tip.id} className="bg-white/10 rounded-lg p-5 border border-white/20">
                  <h4 className="text-sm font-bold text-brand-secondary uppercase tracking-wider mb-2">{tip.title}</h4>
                  <p className="text-sm opacity-90 leading-relaxed">{tip.content}</p>
                </div>
              ))}
            </div>
            <a href="#contact" className="block text-center w-full mt-10 py-4 bg-brand-secondary text-brand-primary rounded-lg font-bold hover:brightness-110 transition-all">
              קביעת פגישת היכרות
            </a>
          </div>
        </div>
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 lg:p-10" dir="rtl">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="absolute inset-0 bg-[#0f2a2a]/60 backdrop-blur-md"
              onClick={() => setActiveModal(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl p-8 md:p-12 shadow-2xl z-10 text-right max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setActiveModal(null)} 
                className="absolute top-6 left-6 w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full text-brand-muted hover:bg-gray-200 hover:text-brand-primary transition-colors"
                aria-label="סגור חלון"
              >
                <X size={20} />
              </button>
              
              <div className="mb-6 flex items-center gap-4">
                <div className="w-14 h-14 bg-brand-bg rounded-2xl flex items-center justify-center text-brand-secondary shrink-0">
                  <activeModal.icon size={28} />
                </div>
                <h3 className="text-2xl md:text-3xl font-serif text-brand-primary">{activeModal.title}</h3>
              </div>
              
              <p className="text-lg text-brand-muted leading-relaxed font-light mt-4">
                {activeModal.extendedInfo}
              </p>

              <div className="mt-10 border-t border-brand-border pt-6 flex justify-end">
                <a 
                  href="#contact" 
                  onClick={() => setActiveModal(null)}
                  className="px-6 py-3 bg-brand-primary text-white font-medium text-lg rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all w-full md:w-auto text-center"
                >
                  לייעוץ והתאמת טיפול
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Categories() {
  // We've integrated categories into the main grid in ValueHub above as per the design theme's layout.
  // We'll keep this but skip rendering for now to avoid duplication if we want to follow the theme strictly.
  return null;
}

function Wellness() {
  const points = [
    { title: 'תזונה תומכת נפש', icon: Utensils },
    { title: 'שילוב פעילות גופנית (אופציונלי)', icon: Activity },
    { title: 'ויסות עומס דיגיטלי', icon: ShieldCheck },
  ];

  return (
    <section id="philosophy" className="bg-white border-y border-brand-border py-6 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-center gap-12 text-sm text-brand-muted">
        <div className="font-bold text-brand-primary">כלים משלימים לבחירה:</div>
        {points.map((point, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <div className="w-2 h-2 bg-brand-secondary rounded-full" />
            <span>{point.title}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function MediaSection() {
  return (
    <section id="media" className="pb-24 bg-brand-bg/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif mb-4 text-brand-primary">מאמרים וסרטונים</h2>
          <p className="text-brand-muted text-lg max-w-2xl mx-auto">
            ידע הוא כוח. כאן תוכלו למצוא תכנים מקצועיים שיעזרו לכם להבין טוב יותר את המנגנונים המנטליים ולרכוש כלים לשינוי.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {MEDIA_CONTENT.map((item) => (
            <motion.a 
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="group block bg-white rounded-2xl overflow-hidden border border-brand-border hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src={item.thumbnail} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.type === 'video' ? (
                    <PlayCircle className="text-white w-12 h-12" />
                  ) : (
                    <BookOpen className="text-white w-12 h-12" />
                  )}
                </div>
                <div className="absolute top-4 right-4 bg-brand-primary/90 text-white text-[10px] px-2 py-1 rounded uppercase tracking-widest font-bold">
                  {item.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-brand-accent mb-2">
                  {item.type === 'video' ? <Youtube size={16} /> : <BookOpen size={16} />}
                  <span className="text-xs font-bold uppercase tracking-tight">{item.type === 'video' ? 'סרטון' : 'מאמר'}</span>
                </div>
                <h3 className="text-xl font-bold text-brand-primary group-hover:text-brand-secondary transition-colors">
                  {item.title}
                </h3>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="breathing-space bg-brand-secondary/30 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-primary/10 to-transparent" />
      
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-right">
            <h2 className="text-5xl font-serif mb-8 leading-tight">מוכנים לייצר חוסן אמיתי?</h2>
            <p className="text-xl text-brand-muted mb-8 font-light leading-relaxed">
              אני מזמין אתכם לשיחת ייעוץ ראשונית בחינם. נבין מה הקושי העיקרי שלכם ונבנה יחד את תוכנית הטיפול המתאימה לכם (CBT, NLP או שילוב BMT).
            </p>
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-brand-primary text-white text-lg font-bold rounded-xl mb-12 shadow-md">
              <Phone size={20} />
              שיחת ייעוץ ראשונית בחינם
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-brand-muted hover:text-brand-primary transition-colors">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                  <Phone size={20} />
                </div>
                <span className="text-lg">050-6669626</span>
              </div>
              <div className="flex items-center gap-4 text-brand-muted hover:text-brand-primary transition-colors">
                 <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                  <Mail size={20} />
                </div>
                <span className="text-lg">o.avihay@gmail.com</span>
              </div>
              <div className="flex items-center gap-4 text-brand-muted hover:text-brand-primary transition-colors">
                 <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                  <MapPin size={20} />
                </div>
                <span className="text-lg">שדה יואב / קליניקה אונליין</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-12 rounded-[40px] shadow-2xl border border-white">
            <form action="https://formsubmit.co/o.avihay@gmail.com" method="POST" className="space-y-6 text-right">
              {/* FormSubmit Configuration */}
              <input type="hidden" name="_subject" value="פנייה חדשה מהאתר ליעוץ CBT!" />
              <input type="hidden" name="_captcha" value="false" />
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-3 pr-2 opacity-70 tracking-wide">שם מלא</label>
                  <input type="text" name="name" required className="w-full px-6 py-4 bg-brand-bg rounded-2xl border border-gray-100 focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all" placeholder="ישראל ישראלי" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-3 pr-2 opacity-70 tracking-wide">טלפון</label>
                  <input type="tel" name="phone" required className="w-full px-6 py-4 bg-brand-bg rounded-2xl border border-gray-100 focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all" placeholder="050-0000000" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-3 pr-2 opacity-70 tracking-wide">נושא הפנייה</label>
                <select name="subject" className="w-full px-6 py-4 bg-brand-bg rounded-2xl border border-gray-100 focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all appearance-none cursor-pointer">
                  <option>חרדה ולחץ</option>
                  <option>פוביות</option>
                  <option>דיכאון</option>
                  <option>טיפול בילדים/נוער</option>
                  <option>אחר</option>
                </select>
              </div>
              <button type="submit" className="w-full py-5 bg-brand-primary text-white rounded-2xl font-bold text-lg hover:shadow-[0_20px_40px_rgba(59,77,97,0.3)] hover:-translate-y-1 transition-all duration-300">
                שליחת בקשה לשיחת ייעוץ
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-24 px-6 border-t border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-4 gap-16 mb-20 text-right">
        <div className="md:col-span-2">
          <h4 className="text-3xl font-serif font-bold text-brand-primary mb-8 tracking-tight">אביחי אוסדון</h4>
          <p className="text-brand-muted text-base leading-relaxed mb-8 max-w-md">
            מטפל LI-CBT ו-Master NLP המציע ליווי רגשי ממוקד, עם אפשרות לשילוב אקטיבי בגישת BMT לחוסן מנטלי ארוך טווח.
          </p>
          <div className="flex gap-4">
            <a href="https://wa.me/972506669626" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl border border-gray-100 flex items-center justify-center text-brand-muted hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all duration-300">
              <MessageCircle size={20} />
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl border border-gray-100 flex items-center justify-center text-brand-muted hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all duration-300">
              <Facebook size={20} />
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl border border-gray-100 flex items-center justify-center text-brand-muted hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all duration-300">
              <Instagram size={20} />
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold mb-8 text-brand-text tracking-widest uppercase text-xs">ניווט</h4>
          <ul className="space-y-4 text-sm text-brand-muted">
            <li><a href="#hub" className="hover:text-brand-primary transition-colors">מרכז ערך</a></li>
            <li><a href="#about" className="hover:text-brand-primary transition-colors">אודות</a></li>
            <li><a href="#media" className="hover:text-brand-primary transition-colors">מאמרים וסרטונים</a></li>
            <li><a href="#contact" className="hover:text-brand-primary transition-colors">צור קשר</a></li>
          </ul>
        </div>

        <div>
           <h4 className="font-bold mb-8 text-brand-text tracking-widest uppercase text-xs">קליניקה</h4>
           <ul className="space-y-4 text-sm text-brand-muted">
             <li>שדה יואב / קליניקה אונליין</li>
             <li>050-6669626</li>
             <li>o.avihay@gmail.com</li>
             <li>ימים א'-ה' (08:00 - 20:00)</li>
           </ul>
        </div>
      </div>
      
      <div className="pt-12 border-t border-gray-50 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-xs text-brand-muted/40 italic">
          עיצוב נקי בהשראת עקרונות CBT ו-NLP
        </div>
        <div className="text-xs text-brand-muted font-medium">
          © {new Date().getFullYear()} אביחי אוסדון. כל הזכויות שמורות.
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-primary/10 selection:text-brand-primary">
      <Navbar />
      <Hero />
      <ValueHub />
      <About />
      <MediaSection />
      <Wellness />
      <Contact />
      <Footer />
      
      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <a 
          href="https://www.instagram.com/" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="w-14 h-14 bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300"
          aria-label="Instagram"
        >
          <Instagram size={28} />
        </a>
        <a 
          href="https://wa.me/972506669626" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300"
          aria-label="WhatsApp"
        >
          <MessageCircle size={28} />
        </a>
      </div>
    </div>
  );
}
