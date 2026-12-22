/* ==========================================================
   ABDELRAHMAN GAMAL — PORTFOLIO · "DIRECTOR'S CUT"
   Inspired by Ghaith Ramadan's Editorial Architecture
   Full-Quality Google Drive Playback + 8-Client Design Showcase
   ========================================================== */

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

/* ---------- Latest Works Stories (Kuwait & Saudi Arabia — Interactive Rotating Strip) ---------- */
const LATEST_STORIES = [
  {
    id: "1clWb2B9Ou6dZdnVoLkslgRWj6s2QenTG",
    customThumb: "althenayan-thumb.jpg",
    type: "video",
    spotlight: true,
    brandEn: "Althenayan Honey",
    brandAr: "مناحل الثنيان",
    subEn: "New Year Campaign Film",
    subAr: "فيلم حملة رأس السنة 2027",
    region: "KWT"
  },
  {
    id: "165bFdvnnxdXZFh3_ixz85rsvgqq-8vU-",
    type: "image",
    spotlight: true,
    brandEn: "Althenayan Honey — 01",
    brandAr: "مناحل الثنيان — 1",
    subEn: "Winter Warmth Honey Ad",
    subAr: "تصميم دفا الشتا 2027",
    region: "KWT"
  },
  {
    id: "1O71Pg3oO_lZXPfLndojMSXmYz6Mb2K3R",
    type: "image",
    spotlight: true,
    brandEn: "Althenayan Honey — 02",
    brandAr: "مناحل الثنيان — 2",
    subEn: "White Honey Gift Campaign",
    subAr: "تصميم هدية رأس السنة",
    region: "KWT"
  },
  {
    id: "1ravGRm5bVwa0hUH1sXbaLoMCnsHbvWw6",
    type: "image",
    spotlight: true,
    brandEn: "Althenayan Honey — 03",
    brandAr: "مناحل الثنيان — 3",
    subEn: "Manuka & Special Blends",
    subAr: "تصميم خلطات الثنيان الخاصة",
    region: "KWT"
  },
  {
    id: "1182UgS0QpNezoW8fQOrNVYpwaksrJ1FV",
    type: "video",
    brandTheme: "arkora",
    brandEn: "Arkora — Design & Build",
    brandAr: "أركورا — للتصميم والبناء",
    subEn: "Architectural Reel · Tight Cut",
    subAr: "ريلز التصميم المعماري — 01",
    region: "EGY · KSA"
  },
  {
    id: "1UGlRcDbQTvv8Bj_kev9bfRx4LTgS29rP",
    type: "video",
    brandTheme: "arkora",
    brandEn: "Arkora — Design & Build",
    brandAr: "أركورا — للتصميم والبناء",
    subEn: "Interior & Build Process",
    subAr: "كواليس التصميم والتنفيذ — 02",
    region: "EGY · KSA"
  },
  {
    id: "1LmijFqKaWd2bxw0-vcA9FwTclSygozJy",
    type: "video",
    brandTheme: "arkora",
    brandEn: "Arkora — Design & Build",
    brandAr: "أركورا — للتصميم والبناء",
    subEn: "Studio Concept & Execution",
    subAr: "إبداع الاستوديو والتنفيذ — 03",
    region: "EGY · KSA"
  },
  {
    id: "1w0e1klg1UqER1I8RR_MtRddz7Li8csGb",
    type: "video",
    brandTheme: "lourvin",
    brandEn: "LOURVIN Parfums",
    brandAr: "عطور لورفين",
    subEn: "The Essence Unveiled Reel",
    subAr: "ريلز الكشف عن العطر",
    region: "EGY · KSA"
  },
  {
    id: "1muvxClsajG2wVyvStjkj7dx6uy5hekMM",
    type: "video",
    brandEn: "Turbo Automotive",
    brandAr: "تربو للسيارات",
    subEn: "Automotive Showroom Reel",
    subAr: "ريلز معرض السيارات",
    region: "KSA · KWT"
  },
  {
    id: "1Hyo7KOCv7VhoQUdgmlhPmptrLoErDFLh",
    type: "video",
    brandEn: "ROVA Coffee",
    brandAr: "روفا كافيه",
    subEn: "Specialty Pour-Over Reel",
    subAr: "ريلز القهوة المختصة",
    region: "KWT · KSA"
  },
  {
    id: "1SIoE4RTQOPZ-NjoO-rWZW38SBeJ8Pvci",
    type: "image",
    brandEn: "Alraei Kuwait",
    brandAr: "الراعي — الكويت",
    subEn: "Kuwait Delivery Campaign",
    subAr: "حملة توصيل جميع مناطق الكويت",
    region: "KWT"
  },
  {
    id: "1QWfsoCTA4VMP8tighq7rmDv88jnAplkP",
    type: "video",
    brandEn: "Mazaq Al-Sukkariya",
    brandAr: "مذاق السكرية",
    subEn: "Brand Commercial Promo",
    subAr: "برومو العلامة التجارية",
    region: "KSA"
  },
  {
    id: "1PB1v8Fq62dkGXk46A1expnbpEUg7kR3m",
    type: "video",
    brandEn: "Hulail Contracting",
    brandAr: "هليل للمقاولات",
    subEn: "Architectural Construction Film",
    subAr: "فيلم مشاريع البناء والإنشاء",
    region: "KWT · KSA"
  },
  {
    id: "1GTU2Z3AttrVrghi-RUuh08jQVUWIWDmE",
    type: "video",
    brightBoost: true,
    brandEn: "Al-Saif Fresh",
    brandAr: "السيف",
    subEn: "Fresh Market Commercial",
    subAr: "إعلان المنتجات الطازجة",
    region: "KWT · KSA"
  },
  {
    id: "1CI_fDqHfxounOBHrSHdqbTfY5i9fudry",
    type: "video",
    brightBoost: true,
    brandEn: "Barq",
    brandAr: "برق",
    subEn: "Brand Story Reel",
    subAr: "ريلز الحملة الإعلانية",
    region: "KSA · KWT"
  },
  {
    id: "1t_5Hlfsou7kxjiUxEd2eOWoMnEKYQBzA",
    type: "video",
    brandEn: "Luxury Spa",
    brandAr: "سبا فاخر",
    subEn: "Split-Screen Wellness Reel",
    subAr: "ريلز العناية والاسترخاء",
    region: "KWT · KSA"
  }
];

/* ---------- Featured Editorial Showcase (Full Quality via Google Drive) ---------- */
const FEATURED_EDITORIAL = [
  {
    idx: "P—01",
    id: "1CB0rZjYRNlVtHZxsf3E3qGWRc8wISz4s",
    title: "Ajwad Real Estate — National Day Film",
    titleAr: "أجود للعقارات — فيلم اليوم الوطني السعودي",
    desc: "A high-impact AI real estate campaign engineered for Saudi National Day — all images and properties featured in this film are 100% real-world Ajwad projects on the ground (not fictional or imaginary concepts), brought to life with cinematic AI motion.",
    descAr: "حملة إعلانية سينمائية بالذكاء الاصطناعي لشركة أجود للعقارات بمناسبة اليوم الوطني السعودي — جميع الصور والمشاريع المعروضة في الفيديو هي مشاريع حقيقية تماماً على أرض الواقع وليست خيالية، تم تحريكها وإخراجها سينمائياً بالذكاء الاصطناعي.",
    direction: "Direction — real-world architectural projects in AI motion.",
    directionAr: "الإخراج — مشاريع عقارية حقيقية على أرض الواقع برؤية سينمائية.",
    tags: ["Real Estate", "Real Projects + AI Motion", "KSA"]
  },
  {
    idx: "P—02",
    id: "1kCFvNdgEC2WYJObdbv4EPuKlD9lx4wgP",
    title: "Safes Shop — 'The Tank' Commercial",
    titleAr: "Safes Shop لأنظمة الأمان — إعلان الدبابة",
    desc: "Cinematic product storytelling showcasing extreme durability and security through dramatic AI environments, sound design, and high-contrast visual grading.",
    descAr: "قصة إعلانية سينمائية تبرز القوة والأمان الفائق من خلال مشاهد بصرية درامية ومؤثرات صوتية احترافية.",
    direction: "Direction — dramatic scale that stops the scroll.",
    directionAr: "الإخراج — مشهد درامي يخطف الانتباه من اللحظة الأولى.",
    tags: ["Commercial Brand", "AI VFX + Edit", "EGY"]
  },
  {
    idx: "P—03",
    id: "1182UgS0QpNezoW8fQOrNVYpwaksrJ1FV",
    title: "Arkora — Design & Build Commercial",
    titleAr: "أركورا للتصميم والبناء — الريلز الإعلاني",
    desc: "Tight-paced architectural & interior design reel engineered for high retention — blending emerald studio grading, crisp typography, and dynamic editorial rhythm.",
    descAr: "ريلز إعلاني سريع الإيقاع لشركة أركورا للتصميم والبناء — يجمع بين التلوين الزمردي الفاخر، والإيقاع المونتاجي المشدود، وعرض الهوية المعمارية بأسلوب عصري.",
    direction: "Direction — tight pacing, emerald grade & architectural clarity.",
    directionAr: "الإخراج — إيقاع مشدود، تلوين زمردي فاخر وإبراز الهوية المعمارية.",
    tags: ["Architecture & Design", "Tight Reel Edit", "EGY · KSA"]
  },
  {
    idx: "P—04",
    id: "1U2Y2qQB2Ln7qKl28Y2gNNcvHu05_w5uY",
    title: "Tahakom Law Firm — Corporate AI Spot",
    titleAr: "تحاكم للمحاماة — إعلان رسمي بالذكاء الاصطناعي",
    desc: "Prestigious legal brand film crafted for the Saudi market, blending authoritative voiceover, photorealistic AI scenes, and refined corporate identity.",
    descAr: "فيلم إعلاني احترافي لشركة تحاكم للمحاماة في السوق السعودي يجمع بين الفخامة البصرية والرسالة القانونية المؤثرة بالذكاء الاصطناعي.",
    direction: "Direction — authority, trust, and cinematic polish.",
    directionAr: "الإخراج — هيبة العلامة التجارية وبصمة سينمائية فاخرة.",
    tags: ["Law & Corporate", "AI Brand Film", "KSA"]
  },
  {
    idx: "P—05",
    id: "1r4K9BH45_SmhOe7k0770JLml_O3Wk6LX",
    title: "Safes Shop — Security Spot",
    titleAr: "Safes Shop لأنظمة الأمان — إعلان الخزائن الذكية",
    desc: "High-converting commercial spot highlighting smart safe technology, biometric protection, and peace of mind with crisp product integration and dynamic pacing.",
    descAr: "إعلان تجاري يبرز تقنيات الخزائن الذكية والحماية الفائقة بأسلوب بصري مشوق يجمع بين دقة المنتج والإخراج السينمائي.",
    direction: "Direction — product precision and commercial impact.",
    directionAr: "الإخراج — إبراز تفاصيل المنتج بقوة إعلانية.",
    tags: ["Commercial Brand", "AI Product Film", "EGY"]
  }
];

/* ---------- LOURVIN Haute Parfumerie — Complete Brand Identity & AI Films ---------- */
const LOURVIN_FILMS = [
  {
    id: "1w0e1klg1UqER1I8RR_MtRddz7Li8csGb",
    tagEn: "AI Commercial Film · 01",
    tagAr: "فيلم إعلاني بالـ AI · 01",
    titleEn: "LOURVIN — The Essence Unveiled",
    titleAr: "لورفين — الكشف عن العطر",
    subEn: "Macro bottle direction, tactile wood & burgundy glass lighting.",
    subAr: "إخراج سينمائي لتفاصيل الزجاجة والغطاء الخشبي والإضاءة الفاخرة."
  },
  {
    id: "1UV6tCHtZyZAkzo45LTV8C0LLnYsB8byO",
    tagEn: "AI Commercial Film · 02",
    tagAr: "فيلم إعلاني بالـ AI · 02",
    titleEn: "LOURVIN Paris — Signature Edition",
    titleAr: "لورفين باريس — الإصدار الفاخر",
    subEn: "Atmospheric candlelight mood and luxury fragrance storytelling.",
    subAr: "أجواء شاعرية على ضوء الشموع تبرز فخامة الهوية العطرية."
  }
];

const LOURVIN_IDENTITY_ASSETS = [
  {
    id: "1PcC0szmqkBzCIgcRCF4EaW8CT3PTiXDN",
    span: "wide",
    catEn: "Packaging & Unboxing",
    catAr: "التغليف وتجربة الفتح",
    titleEn: "Complete Luxury Suite",
    titleAr: "طقم التغليف الفاخر المتكامل"
  },
  {
    id: "1RMZ2ZYZrtBNbw02kSHeSfZjXsW6fWvTV",
    span: "std",
    catEn: "3D Product Mockup",
    catAr: "موكاب الزجاجة والعلبة",
    titleEn: "Bottle & Rigid Box",
    titleAr: "الزجاجة والعلبة الملكية"
  },
  {
    id: "1XQYz8jM6jbVT0U30PXWWZHnBEH4-fZy_",
    span: "std",
    catEn: "Bottle Detail",
    catAr: "تفاصيل الزجاجة",
    titleEn: "Extrait 100ml Closeup",
    titleAr: "لقطة مقربة للعطر 100 مل"
  },
  {
    id: "1k1VFjod42bpY7T0eVTyKXvH_Rj1-f9Wn",
    span: "std",
    catEn: "Logo Architecture",
    catAr: "الشعار الرسمي",
    titleEn: "Primary Crest & Wordmark",
    titleAr: "الشعار الملكي والخط الرسمي"
  },
  {
    id: "17Oaqx2DcjflwAciFRVaKq30jI7QkYWsO",
    span: "std",
    catEn: "Monogram System",
    catAr: "المونوجرام",
    titleEn: "LV Royal Monogram",
    titleAr: "شعار LV الملكي المختصر"
  },
  {
    id: "11AzzQHjXYCQjk5w_KZKuap1F_q__HtwX",
    span: "std",
    catEn: "Stationery",
    catAr: "المطبوعات الورقية",
    titleEn: "Bilingual Thank You Card",
    titleAr: "كارت الشكر باللغتين"
  },
  {
    id: "1SjgcrTJBQalfwpfjbRYYW3jf2NNV58HK",
    span: "std",
    catEn: "Print Collateral",
    catAr: "كروت العمل",
    titleEn: "Business Card — Front",
    titleAr: "كارت العمل — الوجه الأمامي"
  },
  {
    id: "1JI7qAWrZ4O3aiKy-IY6qan461LMmhIRL",
    span: "std",
    catEn: "Print Collateral",
    catAr: "كروت العمل",
    titleEn: "Business Card — Back",
    titleAr: "كارت العمل — الوجه الخلفي"
  },
  {
    id: "1zkauQRX69aLuc7haMVvgMNol2uRDQHid",
    span: "std",
    catEn: "Packaging Print",
    catAr: "مغلف الشكر",
    titleEn: "C5 Burgundy Envelope",
    titleAr: "مغلف العطر الفاخر C5"
  },
  {
    id: "1-S8nUrer0D45FyOaAOKwPaPTYmfnZav-",
    span: "wide",
    catEn: "Social Media Kit",
    catAr: "هوية السوشيال ميديا",
    titleEn: "Official Brand Cover Banner",
    titleAr: "بنر الغلاف الرسمي للعلامة"
  }
];

/* ---------- Curated Graphic Designs (Medical Clients First + Suhail & Safes Shop) ---------- */
const DESIGN_CLIENTS = [
  {
    idx: "D—01",
    key: "dr_mohamed_hossam",
    clientEn: "Dr. Mohamed Hossam — Bariatric & Laparoscopic",
    clientAr: "د. محمد حسام — جراحات السمنة والمناظير",
    sectorEn: "Medical · Surgery",
    sectorAr: "جراحات السمنة والمناظير",
    region: "EGY",
    designs: [
      { id: "1JU6V2BwpYEdFu9jdxEWukGnNfz3W5omk", titleEn: "Endoscopic Thyroid Surgery", titleAr: "الدرقية بالمنظار بدون جرح" },
      { id: "1Ni4PydevEWX00zVTMb7Vm0myzhtOV_Is", titleEn: "Don't Miss Life's Best Moments", titleAr: "متخليش لحظة حلوة تفوتك" },
      { id: "1XKltFAtK8LlCCI8ODCwDh5nPWw3Pnsrj", titleEn: "Laparoscopic Hernia Repair", titleAr: "المنظار وعلاج الفتق" },
      { id: "1kGwBUGkXc6CfVfZ3CTHXl4quriTepNGR", titleEn: "Life After Gastric Sleeve", titleAr: "حياتك بعد التكميم" },
      { id: "1z7TfbB3YwI2S0lbg-xg2tqJl0cDcZcYF", titleEn: "Behind Every Successful Surgery", titleAr: "وراء كل جراحة ناجحة" }
    ]
  },
  {
    idx: "D—02",
    key: "dr_ahmed_zayan",
    clientEn: "Dr. Ahmed Zayan — Bariatric & General Surgery",
    clientAr: "د. أحمد زيان — استشاري جراحة السمنة والمناظير والجراحة العامة",
    sectorEn: "Medical · Bariatric & General",
    sectorAr: "جراحة السمنة والمناظير",
    region: "EGY · KSA",
    designs: [
      { id: "13KPaJAtvGmZlmpUO_LmuIU8euLTRuhoL", titleEn: "Sitting Pain & Surgical Relief — 01", titleAr: "القعدة بقت بتوجعك؟ — 1" },
      { id: "14Kkp7kdL5XboDQjjE8OE_YvQKb-wxBJw", titleEn: "Clinical Diagnosis & Care — 02", titleAr: "التشخيص والعلاج الجراحي — 2" },
      { id: "1IeNKPn9Lz4waWIeaDxcg5tkqVgh0OnI6", titleEn: "Minimally Invasive Treatment — 03", titleAr: "الحل الطبي السريع — 3" },
      { id: "1RCHHza_X3sOBVZgnyLbt1h02F9kLYNyi", titleEn: "Safe Recovery & Consultation — 04", titleAr: "التعافي الآمن والاستشارة — 4" }
    ]
  },
  {
    idx: "D—03",
    key: "dr_amr_abdelbary",
    clientEn: "Dr. Amr Abdelbary — Vascular Surgery",
    clientAr: "د. عمرو عبدالباري — جراحة الأوعية الدموية",
    sectorEn: "Medical · Vascular",
    sectorAr: "الأوعية الدموية والقسطرة",
    region: "EGY · UAE",
    designs: [
      { id: "19PsA1MvmMXxWtqw4z2QMMaqsaMpSwauG", titleEn: "Carotid Artery Care", titleAr: "علاج تصلب الشرايين" },
      { id: "1jpPyVCeQsE_IOn1l3WHVBJKl3MfTf0me", titleEn: "Minimally Invasive Recovery", titleAr: "الجرح الصغير والتعافي السريع" },
      { id: "1D81JQRYaPGmR6YfmwJwpu0YNJ4hw6Nkd", titleEn: "Interventional Catheterization", titleAr: "القسطرة العلاجية الدقيقة" },
      { id: "1Qg3_BxqRYL0PYUdTZxDFJj6r2tWpu13d", titleEn: "Walking Pain Diagnostics", titleAr: "آلام المشي والشرايين" },
      { id: "10AEHw2dje0QZ9e12JFxXJeJLzNXZnetg", titleEn: "Laser Varicose Vein Treatment", titleAr: "علاج الدوالي بالليزر" }
    ]
  },
  {
    idx: "D—04",
    key: "dr_ahmed_salah",
    clientEn: "Dr. Ahmed Salah — Dental & Implants Center",
    clientAr: "د. أحمد صلاح — زراعة وتجميل الأسنان",
    sectorEn: "Dental · Implants",
    sectorAr: "زراعة وتجميل الأسنان",
    region: "EGY · KSA",
    designs: [
      { id: "1SH4idzloblW6HuQUz-AouIf-AuP3JH_K", titleEn: "Precision Dental Implants", titleAr: "زراعة الأسنان الفورية" },
      { id: "14jYPL4-ZkiCCKJmoAs6O3hkS0xsgv1J0", titleEn: "Implants vs Fixed Bridges", titleAr: "زراعة ولا تركيبات؟" },
      { id: "1Q2quT88QannoMuYYdipFO_cY1s8P7oMU", titleEn: "Upper Jaw Rehabilitation", titleAr: "تأهيل الفك العلوي" },
      { id: "1ENABCdtFHGz8jpdWewgpBJMqdMSSB4Us", titleEn: "Why Prosthetics Fail", titleAr: "ليه التركيبة باظت؟" },
      { id: "14CAo4FtwhR0sCCW1mw7dRx9qgr5PgdTf", titleEn: "Gum Health & Periodontics", titleAr: "علاج نزيف اللثة" }
    ]
  },
  {
    idx: "D—05",
    key: "global_scan",
    clientEn: "Global Scan — Radiology & Diagnostics",
    clientAr: "مركز جلوبال سكان — للأشعة والتشخيص الطبي",
    sectorEn: "Healthcare · Radiology",
    sectorAr: "أشعة وتشخيص طبي",
    region: "EGY",
    designs: [
      { id: "1LfIMMqksWI5WPn2oQ702SJz_0R4307ea", titleEn: "The First Moment Ultrasound", titleAr: "أول لحظة تطمئنك" },
      { id: "14syrW68NmONO6Zr61DovN4XKJZTN8v-n", titleEn: "Pediatric Echocardiography", titleAr: "إيكو الأطفال بأعلى دقة" },
      { id: "1sG0ee1Ksv0MtD2pUDhU00lIwGZUyarhw", titleEn: "Interactive Diagnostic Awareness", titleAr: "توعية طبية تفاعلية" },
      { id: "1ktajL5J9ktn9E9V1s93coTj1VsmxAwry", titleEn: "Diagnostic Care Story", titleAr: "دقة التشخيص الطبي" },
      { id: "1d04hIrgTJV3yzRz8xv32zRZjA6H6VnVN", titleEn: "Medical Radiology Q&A", titleAr: "سؤال وجواب طبي" }
    ]
  },
  {
    idx: "D—06",
    key: "suhail_coffee",
    clientEn: "Suhail — Authentic Arabic Coffee",
    clientAr: "قهوة سُهيل — Suhail Arabic Coffee",
    sectorEn: "Commercial · Arabic Coffee Brand",
    sectorAr: "علامة قهوة عربية فاخرة",
    region: "EGY · KSA · UAE",
    designs: [
      { id: "1OvvwNfza-BwcPRvJG0vW1oKC0DSz3lNW", titleEn: "Authentic Arabic Coffee", titleAr: "أصالة القهوة العربي" },
      { id: "11eXJwDk13viPgk287aMQS7BqwDprAdIk", titleEn: "Suhail Signature Blend", titleAr: "مذاق قهوة سُهيل" },
      { id: "171uHjYranlykgy6ZLH4vY9S_hQoaLkwM", titleEn: "Quarter Cup — Arabic Hospitality", titleAr: "ربع الفنجان — قمة الكرم العربي" },
      { id: "1QDZ00MaFXxOOvi2xsxjWKjT1CEaefoX-", titleEn: "Suhail Story Carousel — 01", titleAr: "كاروسيل قهوة سُهيل — 1" },
      { id: "1fHlo4mcTBCLFnZ9rx--VIwL9cSzwDn7_", titleEn: "Suhail Story Carousel — 02", titleAr: "كاروسيل قهوة سُهيل — 2" },
      { id: "1hh2hzSzUkVD6PqJdLi0kplPxvG-YZnXI", titleEn: "Suhail Story Carousel — 03", titleAr: "كاروسيل قهوة سُهيل — 3" },
      { id: "1g7pyIfIt4FR773GYUHWW6uIQNWUlW55E", titleEn: "Suhail Story Carousel — 04", titleAr: "كاروسيل قهوة سُهيل — 4" }
    ]
  },
  {
    idx: "D—07",
    key: "safes_shop",
    clientEn: "Safes Shop — Security Systems",
    clientAr: "Safes Shop لأنظمة الأمان والخزائن",
    sectorEn: "Commercial · Security",
    sectorAr: "أنظمة أمان وخزائن",
    region: "EGY",
    designs: [
      { id: "1om5mSLhCUBSo6SKiAu8SPkCIhXMP_RXt", titleEn: "Smart Security Must Be Intelligent", titleAr: "الأمان لازم يكون ذكي" },
      { id: "1FJ_lTn9_j_h40V9a4uTwYq1llHXTOkyI", titleEn: "Extreme Impact Resistance", titleAr: "مقاومة فائقة للصدمات" },
      { id: "1tC2kNoCFBFIXHdj7PUv_cmh9GPJn0Ewu", titleEn: "Fireproof Safe Engineering", titleAr: "حماية قصوى ضد الحريق" },
      { id: "1u7FyNiZnBE5o5Z7jGP3Sdhvwe77QJDJM", titleEn: "Your Security Is Our Mission", titleAr: "أمانك مسؤوليتنا" },
      { id: "1FS_h9lmPXK_teMtuT1WU1PE1uXJtTlps", titleEn: "Corporate Security Setup", titleAr: "بنجهز شركتك بأعلى أمان" }
    ]
  }
];

let currentLang = "en";
let activeCategory = "all";
let activeDesignClient = "all";
let searchQuery = "";

function getDriveThumbnail(id, size = "w800") {
  return `https://drive.google.com/thumbnail?id=${id}&sz=${size}`;
}

/* ---------- Cinematic Loader ---------- */
const loader = document.getElementById('loader');
const pct = document.getElementById('loadPct');
if (!reduced && loader && pct) {
  document.body.style.overflow = 'hidden';
  let p = 0;
  const t = setInterval(() => {
    p = Math.min(p + Math.random() * 18 + 6, 100);
    pct.textContent = String(Math.floor(p)).padStart(2, '0') + '%';
    if (p >= 100) {
      clearInterval(t);
      setTimeout(() => {
        loader.classList.add('done');
        document.body.style.overflow = '';
      }, 200);
      setTimeout(() => loader.classList.add('gone'), 1400);
    }
  }, 75);
} else if (loader) {
  loader.classList.add('gone');
}

/* ---------- Scroll Scrubber ---------- */
const fill = document.getElementById('scrubFill');
addEventListener('scroll', () => {
  const h = document.documentElement;
  if (fill) {
    fill.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
  }
}, { passive: true });

/* ---------- Custom Cursor ---------- */
const cur = document.getElementById('cur');
const ring = document.getElementById('curRing');
function bindCursorTargets() {
  if (!fine || reduced || !ring) return;
  document.querySelectorAll('[data-cursor]').forEach(el => {
    if (el.dataset.cursorBound) return;
    el.dataset.cursorBound = "1";
    el.addEventListener('mouseenter', () => ring.classList.add(el.dataset.cursor));
    el.addEventListener('mouseleave', () => ring.classList.remove('play', 'link'));
  });
}

if (fine && !reduced && cur && ring) {
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cur.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
  });
  (function loop() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  })();
}

/* ---------- Magnetic Buttons ---------- */
function bindMagnetic() {
  if (!fine || reduced) return;
  document.querySelectorAll('.magnetic').forEach(el => {
    if (el.dataset.magBound) return;
    el.dataset.magBound = "1";
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / r.width;
      const y = (e.clientY - r.top - r.height / 2) / r.height;
      el.style.transform = `translate(${x * 10}px,${y * 10}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
      el.style.transition = 'transform .5s var(--ease-out)';
      setTimeout(() => el.style.transition = '', 500);
    });
  });
}

/* ---------- Hero Parallax ---------- */
const media = document.getElementById('heroMedia');
if (!reduced && media) {
  addEventListener('scroll', () => {
    const y = scrollY;
    if (y < innerHeight * 1.2) {
      media.style.transform = `translateY(${y * 0.18}px) scale(1.06)`;
    }
  }, { passive: true });
}

/* ---------- Reveal Observer ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    e.target.classList.add('in');
    io.unobserve(e.target);
  }
}), { threshold: 0.12 });

function observeReveals() {
  document.querySelectorAll('.rv, .line-rv, .mask-rv, h2.title, .lead, h1, .big').forEach(el => io.observe(el));
}

/* ---------- Render Latest Works Interactive Story Strip ---------- */
let storiesPaused = false;
let storiesAutoStarted = false;
let storiesDragMoved = false;

function renderLatestStories() {
  const track = document.getElementById('storiesTrack');
  if (!track) return;

  const isAr = currentLang === 'ar';
  const buildCard = (story, idx) => {
    const brand = isAr ? story.brandAr : story.brandEn;
    const sub = isAr ? story.subAr : story.subEn;
    const isImg = story.type === 'image';
    const isSpotlight = !!story.spotlight;
    const badgeLbl = isSpotlight
      ? (isImg ? (isAr ? '★ تصميم مميز' : '★ DESIGN') : (isAr ? '★ فيديو مميز' : '★ REEL'))
      : (isImg ? (isAr ? 'تصميم' : 'DESIGN') : (isAr ? 'جديد' : 'REEL'));
    const thumb = story.customThumb || getDriveThumbnail(story.id, "w800");
    const icon = isImg ? '⤢' : '▶';

    const imgClass = story.brightBoost ? ' class="bright-boost"' : '';
    const cardClass = [
      'story-card',
      isSpotlight ? 'spotlight' : '',
      story.brandTheme ? `${story.brandTheme}-theme` : ''
    ].filter(Boolean).join(' ');

    return `
      <div class="${cardClass}" data-cursor="${isImg ? 'link' : 'play'}" data-story-idx="${idx}" role="button" tabindex="0" aria-label="${brand}">
        <div class="story-inner">
          <img src="${thumb}" alt="${brand}"${imgClass} loading="lazy" referrerpolicy="no-referrer" draggable="false" />
          <div class="story-shade"></div>
          <div class="story-top">
            <span class="story-pill ${isImg ? 'design' : ''}">${badgeLbl}</span>
            <span class="story-reg">${story.region}</span>
          </div>
          <div class="story-play">${icon}</div>
          <div class="story-foot">
            <h3>${brand}</h3>
            <span>${sub}</span>
          </div>
        </div>
      </div>
    `;
  };

  // Render twice for seamless infinite rotating strip
  track.innerHTML =
    LATEST_STORIES.map((s, i) => buildCard(s, i)).join('') +
    LATEST_STORIES.map((s, i) => buildCard(s, i)).join('');

  track.querySelectorAll('.story-card').forEach(card => {
    card.addEventListener('click', () => {
      if (storiesDragMoved) return;
      const idx = parseInt(card.getAttribute('data-story-idx'), 10);
      if (!isNaN(idx)) openStoryModal(idx);
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const idx = parseInt(card.getAttribute('data-story-idx'), 10);
        if (!isNaN(idx)) openStoryModal(idx);
      }
    });
  });

  bindCursorTargets();
}

function initStoriesCarousel() {
  if (storiesAutoStarted) return;
  storiesAutoStarted = true;

  const rail = document.getElementById('storiesRail');
  const prevBtn = document.getElementById('storyPrevBtn');
  const nextBtn = document.getElementById('storyNextBtn');
  if (!rail) return;

  rail.addEventListener('mouseenter', () => { storiesPaused = true; });
  rail.addEventListener('mouseleave', () => { storiesPaused = false; });
  rail.addEventListener('touchstart', () => { storiesPaused = true; }, { passive: true });
  rail.addEventListener('touchend', () => { setTimeout(() => { storiesPaused = false; }, 1600); }, { passive: true });

  // Pointer drag support for desktop
  let isDown = false, startX = 0, startScroll = 0;
  rail.addEventListener('mousedown', e => {
    isDown = true;
    storiesDragMoved = false;
    storiesPaused = true;
    startX = e.pageX;
    startScroll = rail.scrollLeft;
  });
  addEventListener('mousemove', e => {
    if (!isDown) return;
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 6) storiesDragMoved = true;
    rail.scrollLeft = startScroll - dx;
  });
  addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false;
    setTimeout(() => { storiesDragMoved = false; }, 60);
    storiesPaused = false;
  });

  // Manual prev/next arrows
  const nudge = dir => {
    storiesPaused = true;
    const step = Math.min(rail.clientWidth * 0.65, 440);
    rail.scrollBy({ left: dir * step, behavior: 'smooth' });
    setTimeout(() => { storiesPaused = false; }, 1200);
  };
  if (prevBtn) prevBtn.addEventListener('click', () => nudge(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => nudge(1));

  // Continuous smooth auto-rotation with seamless infinite wrap
  if (!reduced) {
    let lastTs = 0;
    const speedPxPerSec = 42;
    function tickRail(ts) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;
      const half = rail.scrollWidth / 2;
      if (half > 0) {
        if (!storiesPaused && !(modal && modal.classList.contains('open'))) {
          rail.scrollLeft += speedPxPerSec * dt;
        }
        if (rail.scrollLeft >= half) {
          rail.scrollLeft -= half;
        } else if (rail.scrollLeft < 0) {
          rail.scrollLeft += half;
        }
      }
      requestAnimationFrame(tickRail);
    }
    requestAnimationFrame(tickRail);
  }
}

/* ---------- Render Featured Editorial Projects (Full Quality via Google Drive) ---------- */
function renderFeaturedEditorial() {
  const container = document.getElementById('featuredEditorialList');
  if (!container) return;

  container.innerHTML = FEATURED_EDITORIAL.map(p => {
    const title = currentLang === 'ar' ? p.titleAr : p.title;
    const desc = currentLang === 'ar' ? p.descAr : p.desc;
    const dir = currentLang === 'ar' ? p.directionAr : p.direction;
    const thumb = p.customThumb || getDriveThumbnail(p.id, "w1200");
    const watchLbl = currentLang === 'ar' ? 'تشغيل الفيديو بالجودة الكاملة ←' : 'Watch in full quality →';
    const wideAttr = p.isWide ? 'true' : 'false';
    const wideClass = p.isWide ? ' wide' : '';

    return `
      <article class="proj">
        <div class="thumb${wideClass} mask-rv" data-cursor="play" onclick="openModal('${p.id}', ${wideAttr})">
          <img src="${thumb}" alt="${title}" loading="lazy" referrerpolicy="no-referrer" />
          <span class="glow"></span>
          <span class="play-indicator">▶</span>
        </div>
        <div class="info rv">
          <span class="idx mono">${p.idx}</span>
          <h3>${title}</h3>
          <p>${desc}</p>
          <p class="mono" style="margin-top:14px;color:var(--blue)">${dir}</p>
          <div class="meta">
            ${p.tags.map(t => `<span>${t}</span>`).join('')}
          </div>
          <span class="open" onclick="openModal('${p.id}', ${wideAttr})" data-cursor="play" role="button" tabindex="0">${watchLbl}</span>
        </div>
      </article>
    `;
  }).join('');

  observeReveals();
  bindCursorTargets();
}

/* ---------- Render LOURVIN Haute Parfumerie Brand Identity & 2 AI Films ---------- */
function renderLourvinShowcase() {
  const container = document.getElementById('lourvinShowcase');
  if (!container) return;

  const isAr = currentLang === 'ar';
  const filmsHeading = isAr ? 'الأفلام الإعلانية بالذكاء الاصطناعي (2 فيديوهات)' : 'AI Commercial Films (02)';
  const identityHeading = isAr ? 'نظام الهوية البصرية والتغليف والمطبوعات الكامل' : 'Complete Visual Identity, Packaging & Print System';

  const filmsHtml = LOURVIN_FILMS.map(f => {
    const tag = isAr ? f.tagAr : f.tagEn;
    const title = isAr ? f.titleAr : f.titleEn;
    const sub = isAr ? f.subAr : f.subEn;
    const thumb = getDriveThumbnail(f.id, "w800");
    return `
      <div class="lourvin-film-card rv" data-cursor="play" onclick="openModal('${f.id}')">
        <div class="lourvin-film-thumb">
          <img src="${thumb}" alt="${title}" loading="lazy" referrerpolicy="no-referrer" />
          <div class="lourvin-film-shade"></div>
          <span class="lourvin-film-tag mono">${tag}</span>
          <div class="lourvin-film-play">▶</div>
        </div>
        <div class="lourvin-film-body">
          <h3>${title}</h3>
          <p>${sub}</p>
        </div>
      </div>
    `;
  }).join('');

  const assetsHtml = LOURVIN_IDENTITY_ASSETS.map(a => {
    const cat = isAr ? a.catAr : a.catEn;
    const title = isAr ? a.titleAr : a.titleEn;
    const thumb = getDriveThumbnail(a.id, "w1200");
    return `
      <div class="lourvin-asset-card ${a.span === 'wide' ? 'wide' : ''} rv" data-cursor="link" onclick="openImageModal('${a.id}', '${title.replace(/'/g, "\\'")}')">
        <img src="${thumb}" alt="${title}" loading="lazy" referrerpolicy="no-referrer" />
        <div class="lourvin-asset-overlay">
          <span class="lourvin-asset-cat mono">${cat}</span>
          <div class="lourvin-asset-foot">
            <h4>${title}</h4>
            <span class="lourvin-asset-zoom">⤢</span>
          </div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="lourvin-subblock">
      <div class="lourvin-subhead mono">${filmsHeading}</div>
      <div class="lourvin-films-grid">${filmsHtml}</div>
    </div>
    <div class="lourvin-subblock">
      <div class="lourvin-subhead mono">${identityHeading}</div>
      <div class="lourvin-identity-grid">${assetsHtml}</div>
    </div>
  `;

  observeReveals();
  bindCursorTargets();
}

/* ---------- Render Graphic Design Showcase (8 Clients × 5 Cohesive Designs) ---------- */
function renderDesignFilters() {
  const filterWrap = document.getElementById('designClientFilters');
  if (!filterWrap) return;

  const allLbl = currentLang === 'ar' ? 'كل العملاء' : 'All Clients';
  const buttonsHtml = [
    `<button class="filter-pill ${activeDesignClient === 'all' ? 'active' : ''}" data-client="all" data-cursor="link">${allLbl}</button>`,
    ...DESIGN_CLIENTS.map(c => {
      const name = currentLang === 'ar' ? c.clientAr.split('—')[0].trim() : c.clientEn.split('—')[0].trim();
      const isAct = activeDesignClient === c.key ? 'active' : '';
      return `<button class="filter-pill ${isAct}" data-client="${c.key}" data-cursor="link">${name}</button>`;
    })
  ].join('');

  filterWrap.innerHTML = buttonsHtml;

  filterWrap.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      activeDesignClient = btn.getAttribute('data-client') || 'all';
      renderDesignFilters();
      renderDesigns();
    });
  });

  bindCursorTargets();
}

function renderDesigns() {
  const container = document.getElementById('designClientsWrap');
  if (!container) return;

  const list = activeDesignClient === 'all'
    ? DESIGN_CLIENTS
    : DESIGN_CLIENTS.filter(c => c.key === activeDesignClient);

  container.innerHTML = list.map(client => {
    const clientTitle = currentLang === 'ar' ? client.clientAr : client.clientEn;
    const sector = currentLang === 'ar' ? client.sectorAr : client.sectorEn;

    const cardsHtml = client.designs.map(d => {
      const dTitle = currentLang === 'ar' ? d.titleAr : d.titleEn;
      const thumbUrl = getDriveThumbnail(d.id, "w800");
      return `
        <div class="d-card rv" data-cursor="link" onclick="openImageModal('${d.id}', '${dTitle.replace(/'/g, "\\'")}')">
          <img src="${thumbUrl}" alt="${dTitle}" loading="lazy" referrerpolicy="no-referrer" />
          <div class="d-overlay">
            <span class="d-zoom">⤢</span>
            <span class="d-caption">${dTitle}</span>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="design-client-block rv">
        <div class="dc-head">
          <div class="dc-title-group">
            <span class="dc-idx mono">${client.idx}</span>
            <h3>${clientTitle}</h3>
          </div>
          <div class="dc-meta">
            <span class="dc-pill">${sector}</span>
            <span class="dc-pill muted">${client.region}</span>
          </div>
        </div>
        <div class="design-strip cols-${client.designs.length}">
          ${cardsHtml}
        </div>
      </div>
    `;
  }).join('');

  observeReveals();
  bindCursorTargets();
}

/* ---------- Lightbox Modal (Plays Google Drive Video, Full-Res Design, or Interactive Story Mode) ---------- */
const modal = document.getElementById('videoModal');
const modalIframe = document.getElementById('modalIframe');
const modalImage = document.getElementById('modalImage');
const mClose = document.getElementById('modalClose');
const storyModalTop = document.getElementById('storyModalTop');
const storyProgressRow = document.getElementById('storyProgressRow');
const storyModalRegion = document.getElementById('storyModalRegion');
const storyModalTitle = document.getElementById('storyModalTitle');
const storyModalIdx = document.getElementById('storyModalIdx');
const storyModalPrev = document.getElementById('storyModalPrev');
const storyModalNext = document.getElementById('storyModalNext');

let activeStoryIndex = -1;

function resetStoryModalUI() {
  activeStoryIndex = -1;
  if (modal) modal.classList.remove('story-mode');
  if (storyModalTop) storyModalTop.style.display = 'none';
  if (storyModalPrev) storyModalPrev.style.display = 'none';
  if (storyModalNext) storyModalNext.style.display = 'none';
}

function openStoryModal(idx) {
  if (!modal || !LATEST_STORIES.length) return;
  const total = LATEST_STORIES.length;
  activeStoryIndex = ((idx % total) + total) % total;
  const story = LATEST_STORIES[activeStoryIndex];
  const isAr = currentLang === 'ar';
  const brand = isAr ? story.brandAr : story.brandEn;
  const sub = isAr ? story.subAr : story.subEn;

  modal.classList.remove('wide-mode');
  modal.classList.add('story-mode');

  if (storyModalTop) storyModalTop.style.display = 'block';
  if (storyModalPrev) storyModalPrev.style.display = 'grid';
  if (storyModalNext) storyModalNext.style.display = 'grid';
  if (storyModalRegion) storyModalRegion.textContent = story.region;
  if (storyModalTitle) storyModalTitle.textContent = `${brand} — ${sub}`;
  if (storyModalIdx) storyModalIdx.textContent = `${String(activeStoryIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  if (storyProgressRow) {
    storyProgressRow.innerHTML = LATEST_STORIES.map((_, i) => {
      const cls = i < activeStoryIndex ? 'done' : (i === activeStoryIndex ? 'active' : '');
      return `<span class="story-progress-seg ${cls}" onclick="openStoryModal(${i})"></span>`;
    }).join('');
  }

  if (story.type === 'image') {
    modal.classList.add('img-mode');
    if (modalIframe) {
      modalIframe.src = '';
      modalIframe.style.display = 'none';
    }
    if (modalImage) {
      modalImage.style.display = 'block';
      modalImage.alt = brand;
      modalImage.src = getDriveThumbnail(story.id, "w1600");
    }
  } else {
    modal.classList.remove('img-mode');
    if (modalImage) {
      modalImage.src = '';
      modalImage.style.display = 'none';
    }
    if (modalIframe) {
      modalIframe.style.display = 'block';
      modalIframe.src = `https://drive.google.com/file/d/${story.id}/preview`;
    }
  }

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function openModal(driveId, isWide = false) {
  if (!modal || !modalIframe) return;
  resetStoryModalUI();
  modal.classList.remove('img-mode');
  modal.classList.toggle('wide-mode', !!isWide);
  if (modalImage) {
    modalImage.src = '';
    modalImage.style.display = 'none';
  }
  modalIframe.style.display = 'block';
  modalIframe.src = `https://drive.google.com/file/d/${driveId}/preview`;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function openImageModal(driveId, altTitle = '') {
  if (!modal || !modalImage) return;
  resetStoryModalUI();
  modal.classList.remove('wide-mode');
  modal.classList.add('img-mode');
  if (modalIframe) {
    modalIframe.src = '';
    modalIframe.style.display = 'none';
  }
  modalImage.style.display = 'block';
  modalImage.alt = altTitle;
  modalImage.src = getDriveThumbnail(driveId, "w1600");
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (!modal) return;
  resetStoryModalUI();
  if (modalIframe) {
    modalIframe.src = '';
    modalIframe.style.display = 'none';
  }
  if (modalImage) {
    modalImage.src = '';
    modalImage.style.display = 'none';
  }
  modal.classList.remove('open', 'img-mode', 'wide-mode', 'story-mode');
  document.body.style.overflow = '';
}

if (mClose) mClose.addEventListener('click', closeModal);
if (storyModalPrev) storyModalPrev.addEventListener('click', () => { if (activeStoryIndex >= 0) openStoryModal(activeStoryIndex - 1); });
if (storyModalNext) storyModalNext.addEventListener('click', () => { if (activeStoryIndex >= 0) openStoryModal(activeStoryIndex + 1); });
if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
addEventListener('keydown', e => {
  if (!modal || !modal.classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
  if (activeStoryIndex >= 0 && e.key === 'ArrowRight') openStoryModal(activeStoryIndex + 1);
  if (activeStoryIndex >= 0 && e.key === 'ArrowLeft') openStoryModal(activeStoryIndex - 1);
});

const reelBtn = document.getElementById('reelBtn');
if (reelBtn) {
  reelBtn.addEventListener('click', () => openModal('1g7YyZlvHBz3i0ZnW30OwRSXSpUrae4Nk'));
}

/* ---------- Hero Background Video Autoplay Assurance ---------- */
const heroBgVideo = document.getElementById('heroBgVideo');
if (heroBgVideo) {
  heroBgVideo.muted = true;
  heroBgVideo.play().catch(() => {});
}

/* ---------- Count-Up Stats ---------- */
const sio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  sio.unobserve(e.target);
  const el = e.target, end = +el.dataset.count, t0 = performance.now(), dur = 1400;
  const step = now => {
    const k = Math.min((now - t0) / dur, 1), ease = 1 - Math.pow(1 - k, 3);
    el.textContent = Math.round(end * ease);
    if (k < 1) requestAnimationFrame(step);
  };
  reduced ? el.textContent = end : requestAnimationFrame(step);
}), { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => sio.observe(el));

/* ---------- Bilingual Support (EN / AR) ---------- */
const I18N = {
  en: {
    nav_latest: "Latest",
    nav_work: "Work",
    nav_lourvin: "Lourvin",
    nav_designs: "Designs",
    nav_about: "About",
    nav_expertise: "Expertise",
    nav_contact: "Contact",
    hero_kick: "EGY · KSA · UAE · AI Film & Design · 2026",
    hero_h1_line2: 'Visual stories in <span class="b">AI motion.</span>',
    hero_sub: "AI Video Maker (2+ Years) & Senior Graphic Designer (3+ Years) crafting high-converting AI commercials, medical explainers, real estate films, and brand identities across Egypt, Saudi Arabia, and the UAE.",
    btn_view_work: "View Selected Work",
    btn_msg_whatsapp: "Message on WhatsApp",
    partner_kicker: "Creative Partner · Script & Content",
    partner_name: 'Rana <span class="b">Nasser</span>',
    partner_role: "Content Creator & Scriptwriter",
    partner_desc: "All commercial scripts, campaign concepts, ad hooks, and content strategy featured across this portfolio are written by <strong>Rana Nasser</strong>.",
    partner_tag_1: "Scriptwriting",
    partner_tag_2: "Content Creation",
    partner_tag_3: "Ad Hooks",
    partner_wa: "WhatsApp",
    partner_gmail: "Gmail",
    partner_site: "Website",
    stories_badge: "Latest Works · Kuwait & Saudi Arabia",
    stories_title: 'Latest <span class="b">Stories</span>',
    stories_sub: "Tap any story to watch our newest productions from Kuwait and Saudi Arabia — hover to pause.",
    stories_count: "16 New Releases",
    sec_01_eye: "01 — Selected Work",
    sec_01_title: 'Featured <span class="b">projects</span>',
    sec_lourvin_eye: "02 — Complete Brand Identity Case Study",
    lourvin_kicker: "Haute Parfumerie · Full Visual Identity & AI Films",
    sec_lourvin_title: 'LOURVIN <span class="b">Identity</span>',
    lourvin_desc: "A complete luxury perfume brand system crafted from scratch — spanning crest & monogram design, deep burgundy & cream color architecture, 3D bottle & packaging mockups, print-ready stationery, social media kit, and two cinematic AI commercial films.",
    lourvin_btn_pdf: "View Brand Guidelines PDF",
    sec_designs_eye: "03 — Graphic Design & Visual Identity (Latest Works)",
    sec_designs_title: 'Latest Brand <span class="b">Campaigns</span>',
    sec_designs_note: "Featuring our latest visual identity and social media campaigns only — selected from 1000+ delivered brand projects.",
    sec_02_eye: "04 — About",
    about_lead_1: "I direct visual attention.",
    about_lead_2: "Every prompt, every frame, every",
    about_lead_3: 'design has a <span class="b">commercial purpose.</span>',
    about_more: "I'm Abdelrahman Gamal — an AI Video Maker (2+ years) and Senior Graphic Designer (3+ years) serving clients across Egypt, Saudi Arabia, and the UAE. With 1000+ projects delivered, I specialize in turning complex commercial concepts into cinematic AI-driven films, medical awareness campaigns, real estate promos, and cohesive visual identities that look unmistakably premium.",
    fact_proj_k: "Projects Delivered",
    sec_03_eye: "05 — Expertise & AI Tools",
    sec_03_title: 'What I <span class="b">deliver</span>',
    sec_04_eye: "06 — Track Record",
    stat_3_l: "Projects Delivered",
    sec_05_eye: "07 — Contact",
    contact_h_1: "Let's make it",
    contact_h_2: '<span class="b">unforgettable.</span>',
    contact_sub: "AI commercial film, medical campaign, or full visual system — reach out directly via WhatsApp or Email."
  },
  ar: {
    nav_latest: "أحدث الأعمال",
    nav_work: "أبرز الأعمال",
    nav_lourvin: "براند لورفين",
    nav_designs: "التصميمات",
    nav_about: "عني",
    nav_expertise: "الخبرات والأدوات",
    nav_contact: "تواصل",
    hero_kick: "مصر · السعودية · الإمارات · صناعة فيديو AI وتصميم · 2026",
    hero_h1_line2: 'قصص بصرية تنبض <span class="b">بالذكاء الاصطناعي.</span>',
    hero_sub: "صانع فيديوهات بالذكاء الاصطناعي (خبرة سنتين) ومصمم جرافيك أول (3+ سنوات) أقدم إعلانات سينمائية، وحملات طبية وعقارية وهويات بصرية في مصر والسعودية والإمارات.",
    btn_view_work: "استعراض الأعمال المختارة",
    btn_msg_whatsapp: "تواصل عبر واتساب",
    partner_kicker: "شريكة الإبداع · المحتوى والسكريبت",
    partner_name: 'رنا <span class="b">ناصر</span>',
    partner_role: "صانعة محتوى وكاتبة سكريبتات",
    partner_desc: "جميع أفكار المحتوى، والسكريبتات الإعلانية، والصياغة الإبداعية لكافة الأعمال والحملات في هذا المعرض مكتوبة بواسطة <strong>رنا ناصر</strong>.",
    partner_tag_1: "كتابة السكريبت",
    partner_tag_2: "صناعة المحتوى",
    partner_tag_3: "هوكس إعلانية",
    partner_wa: "واتساب",
    partner_gmail: "جيميل",
    partner_site: "الموقع",
    stories_badge: "أحدث الأعمال · الكويت والسعودية",
    stories_title: 'أحدث <span class="b">الأعمال</span>',
    stories_sub: "اضغط على أي ستوري لمشاهدة أحدث أعمالنا من الكويت والسعودية — توقف مؤقتاً عند الوقوف بالماوس.",
    stories_count: "16 عمل جديد",
    sec_01_eye: "01 — أعمال مختارة",
    sec_01_title: 'أبرز <span class="b">المشاريع</span>',
    sec_lourvin_eye: "02 — دراسة حالة هوية براند متكاملة",
    lourvin_kicker: "عطور فاخرة · هوية بصرية متكاملة وأفلام بالذكاء الاصطناعي",
    sec_lourvin_title: 'هوية <span class="b">لورفين LOURVIN</span>',
    lourvin_desc: "تصميم وبناء هوية بصرية متكاملة لعلامة عطور فاخرة من الصفر — تشمل الشعار الملكي والمونوجرام، نظام الألوان العنابي والكريمي، تصميم العبوات والزجاجة، المطبوعات الورقية، باقة السوشيال ميديا، بالإضافة إلى فيلمين إعلانيين بالذكاء الاصطناعي.",
    lourvin_btn_pdf: "عرض دليل الهوية الكامل PDF",
    sec_designs_eye: "03 — التصميم الجرافيكي والهوية البصرية (أحدث الأعمال)",
    sec_designs_title: 'أحدث حملات <span class="b">التصميمات</span>',
    sec_designs_note: "يعرض هذا القسم أحدث أعمال التصميمات والهويات البصرية فقط — مختارة من أصل أكثر من +1000 مشروع.",
    sec_02_eye: "04 — نبذة عني",
    about_lead_1: "أوجّه الانتباه البصري.",
    about_lead_2: "كل مشهد، وكل كادر، وكل",
    about_lead_3: 'تصميم يخدم <span class="b">هدفاً إعلانياً واضحاً.</span>',
    about_more: "أنا عبدالرحمن جمال — صانع فيديوهات بالذكاء الاصطناعي (خبرة سنتين) ومصمم جرافيك (خبرة 3+ سنوات) في مصر والسعودية والإمارات. مع أكثر من +1000 مشروع تم تنفيذه، أتخصص في تحويل الأفكار الإعلانية إلى أفلام سينمائية متكاملة بالـ AI، وحملات طبية وعقارية وهويات بصرية احترافية.",
    fact_proj_k: "عدد المشاريع",
    sec_03_eye: "05 — الخبرات ومنظومة أدوات الـ AI",
    sec_03_title: 'ماذا <span class="b">أقدم</span>',
    sec_04_eye: "06 — سجل الإنجازات",
    stat_3_l: "مشروع تم تنفيذه",
    sec_05_eye: "07 — تواصل معي",
    contact_h_1: "لنصنع عملاً",
    contact_h_2: '<span class="b">استثنائياً.</span>',
    contact_sub: "فيلم إعلاني بالـ AI، حملة طبية أو عقارية، أو هوية بصرية متكاملة — تواصل معي مباشرة عبر واتساب أو الإيميل."
  }
};

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'ar' : 'en';
  const htmlEl = document.documentElement;
  const langLabel = document.getElementById('langLabel');

  if (currentLang === 'ar') {
    htmlEl.setAttribute('dir', 'rtl');
    htmlEl.setAttribute('lang', 'ar');
    if (langLabel) langLabel.textContent = 'EN';
  } else {
    htmlEl.setAttribute('dir', 'ltr');
    htmlEl.setAttribute('lang', 'en');
    if (langLabel) langLabel.textContent = 'AR';
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (I18N[currentLang][key]) {
      el.innerHTML = I18N[currentLang][key];
    }
  });

  renderLatestStories();
  renderFeaturedEditorial();
  renderLourvinShowcase();
  renderDesignFilters();
  renderDesigns();
}

/* ---------- Initialize ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderLatestStories();
  initStoriesCarousel();
  renderFeaturedEditorial();
  renderLourvinShowcase();
  renderDesignFilters();
  renderDesigns();
  observeReveals();
  bindCursorTargets();
  bindMagnetic();

  // Language toggle
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', toggleLanguage);
  }

  // Footer local time + year
  function tick() {
    const lt = document.getElementById('localTime');
    if (lt) {
      lt.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Cairo' }).format(new Date()) + ' CAI';
    }
  }
  tick();
  setInterval(tick, 30000);
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
});
