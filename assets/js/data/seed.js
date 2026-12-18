/* NAVA — seeded content.
   In production this data lives in MongoDB and is served by the Express API in /server.
   On the static demo the same records are seeded here and read through assets/js/api.js,
   which mirrors the REST shapes one-to-one.
   Every piece of site copy is Modern Standard Arabic. The books are Persian
   literature; the verse shown on the site is presented in Arabic translation. */
window.NAVA_SEED = {
  settings: {
    brand: 'NAVA',
    brandAr: 'دار نوا للنشر',
    tagline: 'شعر وأدب فارسي',
    since: '١٩٧٩',
    hero: {
      titleTop: 'مرجع الشعر والغزل وكتب',
      titleBottom: 'الأدب الفارسي القديم',
      lead: 'من ديوان حافظ وكلستان سعدي إلى المثنوي المعنوي؛ مختارات من أفضل الطبعات النقدية، على ورق وتجليد من الطراز الأول، تصلك مباشرة من دار نوا.'
    },
    sections: {
      poets: 'أشعار الشعراء',
      books: 'أحدث الكتب',
      categories: 'أقسام الشعر',
      poems: 'أحدث الأبيات'
    },
    nav: [
      { label: 'كل الكتب', href: 'index.html#books' },
      { label: 'الشعر المعاصر', href: 'index.html#poems' },
      { label: 'الغزل', href: 'index.html#categories' },
      { label: 'المثنوي', href: 'index.html#categories' },
      { label: 'الرباعي', href: 'index.html#categories' },
      { label: 'الكلاسيكي', href: 'index.html#books' },
      { label: 'الحكاية', href: 'index.html#books' },
      { label: 'الرحلات', href: 'index.html#books' }
    ],
    socials: [
      { name: 'الموقع', icon: 'globe', href: '#' },
      { name: 'بيهانس', icon: 'behance', href: '#' },
      { name: 'لينكدإن', icon: 'linkedin', href: '#' },
      { name: 'تلغرام', icon: 'telegram', href: '#' },
      { name: 'إنستغرام', icon: 'instagram', href: '#' }
    ],
    contact: {
      address: 'طهران، شارع انقلاب، مقابل جامعة طهران، رقم ١٢٠٤، الطابق الثاني',
      phone: '٠٢١-٦٦٤٠٢١٣٤',
      phoneHref: '+982166402134',
      email: 'info@nava-pub.ir',
      hours: 'السبت إلى الأربعاء، ٩ إلى ١٨ — الخميس ٩ إلى ١٣'
    },
    shipping: {
      freeOver: 700000,
      cost: 45000,
      note: 'توصيل مجاني للطلبات فوق ٧٠٠٬٠٠٠ تومان'
    },
    currency: 'تومان'
  },

  slides: [
    {
      id: 'slide-1',
      image: 'assets/img/hero-1.jpg',
      art: 'assets/img/cover-2.jpg',
      artTitle: 'كلستان سعدي',
      artHref: 'book.html?slug=golestan-saadi',
      cover: 'assets/img/cover-1.jpg',
      kicker: 'جديد دار نوا',
      title: 'ديوان حافظ',
      subtitle: 'طبعة نقدية على أساس نسخة خانلري، مع تصحيح الغزليات وشرحها',
      price: 485000,
      href: 'book.html?slug=divan-hafez'
    },
    {
      id: 'slide-2',
      image: 'assets/img/hero-2.jpg',
      art: 'assets/img/cover-7.jpg',
      artTitle: 'بهارستان الجامي',
      artHref: 'book.html?slug=baharestan-jami',
      cover: 'assets/img/cover-4.jpg',
      kicker: 'مجموعة الرباعيات',
      title: 'رباعيات الخيام',
      subtitle: 'مئة وعشر رباعيات مع مقدمة رصينة وحواشٍ شارحة',
      price: 245000,
      href: 'book.html?slug=rubaiyat-khayyam'
    },
    {
      id: 'slide-3',
      image: 'assets/img/hero-3.jpg',
      art: 'assets/img/cover-6.jpg',
      artTitle: 'خمسة نظامي',
      artHref: 'book.html?slug=khamsa-nezami',
      cover: 'assets/img/cover-3.jpg',
      kicker: 'تراث العرفان',
      title: 'المثنوي المعنوي',
      subtitle: 'ستة دفاتر بتصحيح نيكلسون، بطباعة بلونين وعلى ورق تحرير',
      price: 690000,
      href: 'book.html?slug=masnavi-manavi'
    }
  ],

  poets: [
    { slug: 'hafez', name: 'حافظ', full: 'شمس الدين محمد حافظ الشيرازي', era: 'القرن الثامن', years: '٧٢٧ – ٧٩٢ هـ', portrait: 'assets/img/poet-hafez.jpg', note: 'لسان الغيب' },
    { slug: 'saadi', name: 'سعدي', full: 'مشرف الدين بن مصلح الشيرازي', era: 'القرن السابع', years: '٦٠٦ – ٦٩٠ هـ', portrait: 'assets/img/poet-saadi.jpg', note: 'أستاذ الكلام' },
    { slug: 'rumi', name: 'الرومي', full: 'جلال الدين محمد البلخي', era: 'القرن السابع', years: '٦٠٤ – ٦٧٢ هـ', portrait: 'assets/img/poet-rumi.jpg', note: 'المولوي' },
    { slug: 'khayyam', name: 'الخيام', full: 'غياث الدين عمر الخيام', era: 'القرن الخامس', years: '٤٣٩ – ٥٢٦ هـ', portrait: 'assets/img/poet-khayyam.jpg', note: 'شاعر الرباعيات' },
    { slug: 'attar', name: 'العطار', full: 'فريد الدين عطار النيسابوري', era: 'القرن السادس', years: '٥٤٠ – ٦١٨ هـ', portrait: 'assets/img/poet-attar.jpg', note: 'منطق الطير' },
    { slug: 'nezami', name: 'نظامي', full: 'إلياس بن يوسف النظامي الكنجوي', era: 'القرن السادس', years: '٥٣٥ – ٦٠٧ هـ', portrait: 'assets/img/poet-nezami.jpg', note: 'الخمسة' },
    { slug: 'rudaki', name: 'رودكي', full: 'أبو عبد الله جعفر الرودكي', era: 'القرن الثالث', years: '٢٤٤ – ٣٢٩ هـ', portrait: 'assets/img/poet-rudaki.jpg', note: 'أبو الشعر الفارسي' },
    { slug: 'jami', name: 'الجامي', full: 'نور الدين عبد الرحمن الجامي', era: 'القرن التاسع', years: '٨١٧ – ٨٩٨ هـ', portrait: 'assets/img/poet-jami.jpg', note: 'خاتم الشعراء' },
    { slug: 'shams', name: 'شمس', full: 'شمس الدين محمد التبريزي', era: 'القرن السابع', years: '٥٨٢ – ٦٤٥ هـ', portrait: 'assets/img/poet-shams.jpg', note: 'المقالات' }
  ],

  books: [
    {
      slug: 'divan-hafez', order: 1, title: 'ديوان حافظ', poetSlug: 'hafez',
      price: 485000, oldPrice: 560000, rating: 4.9, reviews: 214, sold: 3120,
      pages: 664, year: 2023, binding: 'مقوى', stock: 24, badge: 'الأكثر مبيعاً',
      image: 'assets/img/cover-1.jpg', accent: '#c9a227',
      blurb: 'طبعة نقدية من ديوان حافظ على أساس نسخة خانلري، مع تصحيح كامل للغزليات، ومقدمة في سيرة الشاعر، ومعجم لمصطلحات العرفان. ورق تحرير ٧٠ غراماً وتجليد مقوى بغلاف مطفي.'
    },
    {
      slug: 'golestan-saadi', order: 2, title: 'كلستان سعدي', poetSlug: 'saadi',
      price: 320000, oldPrice: 0, rating: 4.8, reviews: 168, sold: 2410,
      pages: 328, year: 2024, binding: 'غلاف عادي', stock: 40, badge: 'جديد',
      image: 'assets/img/cover-2.jpg', accent: '#8c6d2f',
      blurb: 'أبواب كلستان الثمانية بضبط دقيق لنسخة فروغي، مع شرح الألفاظ والتعابير الصعبة في الهامش. مناسب لطلاب الأدب ومحبي النثر الكلاسيكي.'
    },
    {
      slug: 'masnavi-manavi', order: 3, title: 'المثنوي المعنوي', poetSlug: 'rumi',
      price: 690000, oldPrice: 780000, rating: 4.9, reviews: 302, sold: 1980,
      pages: 1180, year: 2022, binding: 'مقوى', stock: 12, badge: 'الأكثر مبيعاً',
      image: 'assets/img/cover-3.jpg', accent: '#1f7a6b',
      blurb: 'دفاتر المثنوي الستة بتصحيح نيكلسون، بطباعة بلونين، مع فهرس موضوعي وكشاف للأبيات. غلاف مقوى مع علبة كرتونية وورق بالك.'
    },
    {
      slug: 'rubaiyat-khayyam', order: 4, title: 'رباعيات الخيام', poetSlug: 'khayyam',
      price: 245000, oldPrice: 0, rating: 4.7, reviews: 143, sold: 2650,
      pages: 216, year: 2024, binding: 'غلاف عادي', stock: 55, badge: 'جديد',
      image: 'assets/img/cover-4.jpg', accent: '#b5562b',
      blurb: 'مئة وعشر رباعيات منسوبة إلى الخيام، مقابلة على نسختي كامبريدج وبودليان، مع مقدمة عن الخيام والرباعي وحواشٍ شارحة معاصرة.'
    },
    {
      slug: 'mantiq-al-tayr', order: 5, title: 'منطق الطير', poetSlug: 'attar',
      price: 560000, oldPrice: 0, rating: 4.8, reviews: 96, sold: 870,
      pages: 452, year: 2023, binding: 'مقوى', stock: 18, badge: '',
      image: 'assets/img/cover-5.jpg', accent: '#2f5aa8',
      blurb: 'منطق الطير للعطار بتصحيح جديد وشرح لرموز الأودية السبعة، مع لوحات منمنمة ملوّنة في مطلع كل واد.'
    },
    {
      slug: 'khamsa-nezami', order: 6, title: 'خمسة نظامي', poetSlug: 'nezami',
      price: 780000, oldPrice: 890000, rating: 4.9, reviews: 121, sold: 640,
      pages: 1024, year: 2022, binding: 'مقوى', stock: 9, badge: '',
      image: 'assets/img/cover-6.jpg', accent: '#7a2f6b',
      blurb: 'مخزن الأسرار، وخسرو وشيرين، وليلى والمجنون، والأشكال السبعة، وإسكندرنامه في مجلد واحد بتصحيح وحيد دستجردي ومقدمة تحليلية.'
    },
    {
      slug: 'baharestan-jami', order: 7, title: 'بهارستان الجامي', poetSlug: 'jami',
      price: 410000, oldPrice: 0, rating: 4.6, reviews: 58, sold: 420,
      pages: 288, year: 2024, binding: 'غلاف عادي', stock: 33, badge: 'جديد',
      image: 'assets/img/cover-7.jpg', accent: '#3d6b3a',
      blurb: 'بهارستان الجامي على غرار كلستان سعدي: حكايات قصيرة وحكم، مع شرح المفردات ومقدمة في أسلوب النثر التيموري.'
    },
    {
      slug: 'ghazaliyat-saadi', order: 8, title: 'غزليات سعدي', poetSlug: 'saadi',
      price: 390000, oldPrice: 440000, rating: 4.8, reviews: 187, sold: 1780,
      pages: 512, year: 2023, binding: 'مقوى', stock: 27, badge: '',
      image: 'assets/img/cover-8.jpg', accent: '#a8452b',
      blurb: 'غزليات سعدي بترتيب نسخة فروغي، مع ضبط كامل بالشكل وشرح التلميحات القرآنية والحديثية في الحاشية.'
    },
    {
      slug: 'tadhkirat-al-awliya', order: 9, title: 'تذكرة الأولياء', poetSlug: 'attar',
      price: 520000, oldPrice: 0, rating: 4.7, reviews: 74, sold: 510,
      pages: 612, year: 2022, binding: 'مقوى', stock: 15, badge: '',
      image: 'assets/img/cover-9.jpg', accent: '#8a4a1f',
      blurb: 'أحوال سبعة وتسعين من الأولياء ومشايخ الصوفية وكراماتهم، بتصحيح نيكلسون وفهرس للأعلام.'
    },
    {
      slug: 'divan-rudaki', order: 10, title: 'ديوان رودكي', poetSlug: 'rudaki',
      price: 285000, oldPrice: 0, rating: 4.6, reviews: 41, sold: 380,
      pages: 244, year: 2024, binding: 'غلاف عادي', stock: 44, badge: 'جديد',
      image: 'assets/img/cover-10.jpg', accent: '#2b4b8f',
      blurb: 'ما بقي من شعر رودكي السمرقندي بتصحيح سعيد نفيسي، مع مقدمة في الأسلوب الخراساني وشرح الألفاظ الفارودية.'
    },
    {
      slug: 'layli-majnun', order: 11, title: 'ليلى والمجنون', poetSlug: 'nezami',
      price: 460000, oldPrice: 0, rating: 4.8, reviews: 88, sold: 720,
      pages: 396, year: 2023, binding: 'غلاف عادي', stock: 21, badge: '',
      image: 'assets/img/cover-11.jpg', accent: '#b08927',
      blurb: 'منظومة ليلى والمجنون لنظامي الكنجوي بتصحيح كامل، ومقدمة أدبية، وملحق عن الروايات الشعبية لهذه الحكاية.'
    },
    {
      slug: 'ghazal-moaser', order: 12, title: 'مختارات من الغزل المعاصر', poetSlug: 'shams', price: 350000, oldPrice: 0, rating: 4.5, reviews: 63, sold: 540,
      pages: 264, year: 2024, binding: 'غلاف عادي', stock: 38, badge: 'جديد',
      image: 'assets/img/cover-12.jpg', accent: '#6b2f7a',
      blurb: 'خمسون غزلاً لعشرة شعراء إيرانيين معاصرين، مع مقدمة في تحوّل شكل الغزل خلال القرن الأخير ولمحة قصيرة عن كل شاعر.'
    }
  ],

  poemCategories: [
    { slug: 'ghazal', name: 'الغزل', order: 1, desc: 'الغزل، تراث الشعر الفارسي الأول؛ من سعدي إلى غزل اليوم.' },
    { slug: 'robaei', name: 'الرباعي', order: 2, desc: 'أربعة أشطر وعالم من المعنى؛ الرباعي من الخيام إلى العطار.' },
    { slug: 'masnavi', name: 'المثنوي', order: 3, desc: 'المثنوي، قالب الحكاية؛ من حديقة الحقيقة إلى المثنوي المعنوي.' },
    { slug: 'dobeyti', name: 'الدوبيت', order: 4, desc: 'دوبيتات قصيرة حميمة، قريبة من لسان الناس.' },
    { slug: 'qaside', name: 'القصيدة', order: 5, desc: 'القصيدة، قالب الفخامة في المدح والوصف في الشعر الكلاسيكي.' }
  ],

  /* The verse below is presented in Arabic translation from the Persian;
     the original belongs to the poets named on each card. */
  poems: [
    { id: 'p01', cat: 'ghazal', poet: 'hafez', likes: 428, date: '2024-12-12', lines: ['ألا يا أيها الساقي أدِر كأساً وناوِلها', 'فالعشق يبدو هيّناً أولاً ثم تعظُم مشكلاته'] },
    { id: 'p02', cat: 'ghazal', poet: 'hafez', likes: 512, date: '2024-12-10', lines: ['سيعود يوسف المفقود إلى كنعان فلا تحزن', 'وتصير كوخ الأحزان روضاً فلا تحزن'] },
    { id: 'p03', cat: 'ghazal', poet: 'hafez', likes: 386, date: '2024-12-08', lines: ['رأيت البارحة الملائكة تقرع باب الخمّارة', 'عجنوا طينة آدم وقاسوها بالكأس'] },
    { id: 'p04', cat: 'ghazal', poet: 'hafez', likes: 297, date: '2024-12-05', lines: ['جاء البشير بأن أيام الحزن لن تدوم', 'فكما لم يدُم ذاك، لن يدوم هذا'] },
    { id: 'p05', cat: 'ghazal', poet: 'hafez', likes: 341, date: '2024-12-02', lines: ['بشرى يا قلب، فمسيحٌ في النفَس آتٍ', 'من أنفاسه العطرة تصل رائحة الحبيب'] },
    { id: 'p06', cat: 'ghazal', poet: 'hafez', likes: 265, date: '2024-11-28', lines: ['يا نسيم الصبا، قل لتلك الغزالة الفاتنة', 'إنك ألقيتَ بنا في الجبال والصحاري'] },
    { id: 'p07', cat: 'ghazal', poet: 'saadi', likes: 233, date: '2024-11-26', lines: ['بالأمس أقبل ووجهه يتوهّج', 'وكم قلبٍ حزينٍ كان قد احترق'] },
    { id: 'p08', cat: 'ghazal', poet: 'saadi', likes: 318, date: '2024-11-24', lines: ['يا سروَ الحبيبِ المديدَ القامة', 'واهاً، ما أحسنَ هذه الشمائل'] },
    { id: 'p09', cat: 'ghazal', poet: 'saadi', likes: 452, date: '2024-11-20', lines: ['أفرح بالدنيا لأن الدنيا به فرِحة', 'أعشق العالم كله لأن العالم منه'] },
    { id: 'p10', cat: 'ghazal', poet: 'saadi', likes: 198, date: '2024-11-18', lines: ['من كان في خطّ عارضك الأخضر هواه', 'لا يرفع قدمه عن هذه الدائرة أبداً'] },
    { id: 'p11', cat: 'ghazal', poet: 'rumi', likes: 507, date: '2024-11-15', lines: ['يا عشّاق، يا عشّاق، أنا أُحوّل التراب جوهراً', 'ويا منشدين، يا منشدين، أملأُ دفوفكم ذهباً'] },
    { id: 'p12', cat: 'ghazal', poet: 'rumi', likes: 289, date: '2024-11-12', lines: ['أنا من حسن وجهك سكرانٌ سكران', 'لا أدري في هذا العالم ما أنا'] },
    { id: 'p13', cat: 'ghazal', poet: 'rumi', likes: 176, date: '2024-11-09', lines: ['حبيبي كالسكّر', 'وروحي من الحزن مملوءة'] },

    { id: 'p14', cat: 'robaei', poet: 'khayyam', likes: 611, date: '2024-12-14', lines: ['قم ولا تحمل همّ الدنيا الزائلة', 'واجلس، وعش لحظةً في الفرح'] },
    { id: 'p15', cat: 'robaei', poet: 'khayyam', likes: 498, date: '2024-12-11', lines: ['عجباً لقافلة العمر كيف تمضي', 'أدرِك لحظةً تمرّ في طرب'] },
    { id: 'p16', cat: 'robaei', poet: 'khayyam', likes: 372, date: '2024-12-07', lines: ['ما دام لا أحد يقبض على الغد', 'فأفرِح الآن هذا القلب المتَيّم'] },
    { id: 'p17', cat: 'robaei', poet: 'khayyam', likes: 421, date: '2024-12-03', lines: ['تعال يا صاحبي لا نحمل همّ الغد', 'ونغتنم هذه اللحظة من العمر'] },
    { id: 'p18', cat: 'robaei', poet: 'khayyam', likes: 355, date: '2024-11-30', lines: ['أسرار الأزل لا تعرفها أنت ولا أنا', 'وهذا الحرف المعمّى لا تقرأه أنت ولا أنا'] },
    { id: 'p19', cat: 'robaei', poet: 'khayyam', likes: 284, date: '2024-11-27', lines: ['كل ذرة في تراب الأرض', 'كانت قبلنا تاجاً وحجراً كريماً'] },
    { id: 'p20', cat: 'robaei', poet: 'attar', likes: 219, date: '2024-11-23', lines: ['كل ذرة في هذه الأرض والسماء', 'تطلب جنسها، فكيف ترتفع إلى السماء'] },
    { id: 'p21', cat: 'robaei', poet: 'attar', likes: 147, date: '2024-11-19', lines: ['يا قلب، كل الليل في هذا الخفقان', 'وفي عشق الحسان يوماً...'] },
    { id: 'p22', cat: 'robaei', poet: 'rumi', likes: 231, date: '2024-11-16', lines: ['من لا يقتله الشوق إليك فلا يارَ له', 'ومن لستَ له فلا يكون أسيراً'] },

    { id: 'p23', cat: 'masnavi', poet: 'rumi', likes: 733, date: '2024-12-15', lines: ['أنصت إلى هذا الناي كيف يشكو', 'يحكي حكايات الفراق'] },
    { id: 'p24', cat: 'masnavi', poet: 'rumi', likes: 512, date: '2024-12-13', lines: ['كل من بعُد عن أصله', 'يعود فيبحث عن زمان الوصل'] },
    { id: 'p25', cat: 'masnavi', poet: 'rumi', likes: 467, date: '2024-12-09', lines: ['مِتُّ عن الجماد فصرت نامياً', 'ثم مِتُّ عن النماء فدخلتُ عالم الحيوان'] },
    { id: 'p26', cat: 'masnavi', poet: 'rumi', likes: 389, date: '2024-12-04', lines: ['نحن من العُلا وإلى العُلا نمضي', 'نحن من البحر وإلى البحر نمضي'] },
    { id: 'p27', cat: 'masnavi', poet: 'nezami', likes: 276, date: '2024-11-29', lines: ['باسم من استمدّ الوجودُ اسمَه', 'والأرض والسماء استمدّتا وجودهما منه'] },
    { id: 'p28', cat: 'masnavi', poet: 'nezami', likes: 188, date: '2024-11-25', lines: ['إلهي، ما هذا الطوفان في هذا البحر', 'حتى السفن كلها حائرة فيه'] },
    { id: 'p29', cat: 'masnavi', poet: 'saadi', likes: 623, date: '2024-11-21', lines: ['بني آدم أعضاء جسمٍ واحد', 'فهم في الخلق من جوهرٍ واحد'] },
    { id: 'p30', cat: 'masnavi', poet: 'saadi', likes: 204, date: '2024-11-17', lines: ['الصديق من يأخذ بيد صديقه', 'في الشدة وفي الحاجة'] },
    { id: 'p31', cat: 'masnavi', poet: 'attar', likes: 167, date: '2024-11-13', lines: ['سبعة أودية في طريق العشق، لا أكثر', 'طريق لا يُعرف أوله من آخره'] },
    { id: 'p32', cat: 'masnavi', poet: 'rudaki', likes: 132, date: '2024-11-10', lines: ['تفوح ريح نهر مُوليان', 'ويأتي ذكرُ الحبيب الحنون'] },

    { id: 'p33', cat: 'dobeyti', poet: 'saadi', likes: 143, date: '2024-12-06', lines: ['طوبى لمن كان اللهُ عونَه', 'وبالحمد وقل هو الله شأنُهم'] },
    { id: 'p34', cat: 'dobeyti', poet: 'saadi', likes: 121, date: '2024-11-29', lines: ['من العين والقلب كلاهما صراخ', 'فما تراه العين يذكره القلب'] },
    { id: 'p35', cat: 'dobeyti', poet: 'khayyam', likes: 98, date: '2024-11-22', lines: ['يمضي القلب وتُطبِق العين عليه', 'وما لهذه العين تضحك منه'] },
    { id: 'p36', cat: 'dobeyti', poet: 'jami', likes: 87, date: '2024-11-14', lines: ['يا صاحبي، دع لي في الروح ملاذاً', 'ودع في العين نظرةً ودمعاً'] },

    { id: 'p37', cat: 'qaside', poet: 'rudaki', likes: 176, date: '2024-12-01', lines: ['تفوح ريح نهر مُوليان', 'ويأتي ذكرُ الحبيب الحنون', 'ورملُ آموي وخشونةُ طريقه', 'تصير تحت قدميّ حريراً'] },
    { id: 'p38', cat: 'qaside', poet: 'rumi', likes: 154, date: '2024-11-11', lines: ['تعال يا صاحبي كي لا نتنفّس الهمّ', 'فنحن في العشق أبداً بلا سندٍ في العالم'] }
  ],

  users: [
    { id: 'u-admin', name: 'مدير دار نوا', email: 'admin@nava-pub.ir', password: 'Nava@1403', role: 'admin' },
    { id: 'u-demo', name: 'سارة محمد', email: 'demo@nava-pub.ir', password: 'Demo@1403', role: 'customer', phone: '٠١٠١٢٣٤٥٦٧٨' }
  ],

  demoOrders: [
    {
      code: 'NV-2026-1042', createdAt: '2026-12-16T10:24:00.000Z',
      customer: { name: 'مهدي قاسم', phone: '٠١٠١٢٣٤٥٦٧٨', email: 'mehdi.qasem@gmail.com', city: 'طهران', address: 'شارع شريعتي، زقاق مريم، رقم ١٨، وحدة ٤', postal: '١٩٤٤٥٦٧٨٩٠', note: 'أرجو التغليف بغلاف كرتوني.' },
      items: [ { slug: 'divan-hafez', title: 'ديوان حافظ', price: 485000, qty: 1 } ],
      shipping: 0, total: 485000, payment: 'الدفع عند الاستلام', delivery: 'مندوب طهران', status: 'shipped'
    },
    {
      code: 'NV-2026-1041', createdAt: '2026-12-15T18:05:00.000Z',
      customer: { name: 'نيفين أحمد', phone: '٠١٠١٢٣٤٥٦٧٨', email: 'neveen.ahmad@yahoo.com', city: 'أصفهان', address: 'شارع جهارباغ العلوي، حي بهار، رقم ٩', postal: '٨١٦٤٧٩٣٢١٠', note: '' },
      items: [ { slug: 'masnavi-manavi', title: 'المثنوي المعنوي', price: 690000, qty: 1 }, { slug: 'rubaiyat-khayyam', title: 'رباعيات الخيام', price: 245000, qty: 2 } ],
      shipping: 0, total: 1180000, payment: 'حوالة على الحساب', delivery: 'بريد سريع', status: 'delivered'
    },
    {
      code: 'NV-2026-1040', createdAt: '2026-12-14T09:41:00.000Z',
      customer: { name: 'علي رستغار', phone: '٠١٠١٢٣٤٥٦٧٨', email: 'ali.rastegar@outlook.com', city: 'مشهد', address: 'جادة وكيل آباد، زاوية كوثر الشمالي، رقم ٢٢', postal: '٩١٨٧٦٥٤٣٢١', note: 'اتصلوا في ساعات العمل.' },
      items: [ { slug: 'golestan-saadi', title: 'كلستان سعدي', price: 320000, qty: 1 } ],
      shipping: 45000, total: 365000, payment: 'الدفع عند الاستلام', delivery: 'بريد سريع', status: 'pending'
    }
  ],

  credits: [
    { title: 'صور المخطوطات والمنمنمات', source: 'ويكيميديا كومنز (معهد والترز للفنون، متحف المتروبوليتان، مكتبة ويلكام، المجموعة الحرة)', href: 'https://commons.wikimedia.org/' },
    { title: 'صور الشعراء', source: 'منمنمات حسين بهزاد والصور التاريخية، ملكية عامة', href: 'https://commons.wikimedia.org/' },
    { title: 'تصوير العمارة', source: 'ضريح حافظ وضريح الخيام، مصورون متطوعون في ويكيميديا', href: 'https://commons.wikimedia.org/' }
  ]
};
