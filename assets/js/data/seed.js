/* NAVA — seeded content.
   In production this data lives in MongoDB and is served by the Express API in /server.
   On the static demo the same records are seeded here and read through assets/js/api.js,
   which mirrors the REST shapes one-to-one. */
window.NAVA_SEED = {
  settings: {
    brand: 'NAVA',
    brandFa: 'نشر نوا',
    tagline: 'نشر شعر و ادب پارسی',
    since: '۱۳۵۸',
    hero: {
      titleTop: 'مرجع شعر، غزل و کتاب‌های',
      titleBottom: 'ادب پارسی',
      lead: 'از دیوان حافظ و گلستان سعدی تا مثنوی معنوی؛ گزیده‌ای از بهترین چاپ‌های انتقادی با کاغذ و صحافی درجه‌یک، مستقیم از نشر نوا به دست شما می‌رسد.'
    },
    sections: {
      poets: 'اشعار شاعران',
      books: 'جدیدترین کتاب‌ها',
      categories: 'دسته‌بندی اشعار',
      poems: 'جدیدترین اشعار'
    },
    nav: [
      { label: 'همه کتاب‌ها', href: 'index.html#books' },
      { label: 'شعر معاصر', href: 'index.html#poems' },
      { label: 'غزل', href: 'index.html#categories' },
      { label: 'مثنوی', href: 'index.html#categories' },
      { label: 'رباعی', href: 'index.html#categories' },
      { label: 'کلاسیک', href: 'index.html#books' },
      { label: 'داستان', href: 'index.html#books' },
      { label: 'سفرنامه', href: 'index.html#books' }
    ],
    socials: [
      { name: 'وب‌سایت', icon: 'globe', href: '#' },
      { name: 'بی‌هنس', icon: 'behance', href: '#' },
      { name: 'لینکدین', icon: 'linkedin', href: '#' },
      { name: 'تلگرام', icon: 'telegram', href: '#' },
      { name: 'اینستاگرام', icon: 'instagram', href: '#' }
    ],
    contact: {
      address: 'تهران، خیابان انقلاب، روبه‌روی دانشگاه تهران، پلاک ۱۲۰۴، طبقهٔ دوم',
      phone: '۰۲۱-۶۶۴۰۲۱۳۴',
      phoneHref: '+982166402134',
      email: 'info@nava-pub.ir',
      hours: 'شنبه تا چهارشنبه، ۹ تا ۱۸ — پنجشنبه ۹ تا ۱۳'
    },
    shipping: {
      freeOver: 700000,
      cost: 45000,
      note: 'ارسال رایگان برای خریدهای بالای ۷۰۰٬۰۰۰ تومان'
    },
    currency: 'تومان'
  },

  slides: [
    {
      id: 'slide-1',
      image: 'assets/img/hero-1.jpg',
      art: 'assets/img/cover-2.jpg',
      artTitle: 'گلستان سعدی',
      artHref: 'book.html?slug=golestan-saadi',
      cover: 'assets/img/cover-1.jpg',
      kicker: 'تازه‌های نشر نوا',
      title: 'دیوان حافظ',
      subtitle: 'چاپ انتقادی بر پایهٔ نسخهٔ خانلری، با تصحیح و توضیح غزلیات',
      price: 485000,
      href: 'book.html?slug=divan-hafez'
    },
    {
      id: 'slide-2',
      image: 'assets/img/hero-2.jpg',
      art: 'assets/img/cover-7.jpg',
      artTitle: 'بهارستان جامی',
      artHref: 'book.html?slug=baharestan-jami',
      cover: 'assets/img/cover-4.jpg',
      kicker: 'مجموعهٔ رباعیات',
      title: 'رباعیات خیام',
      subtitle: 'یکصد و ده رباعی با مقدمهٔ استادانه و حاشیه‌نویسی',
      price: 245000,
      href: 'book.html?slug=rubaiyat-khayyam'
    },
    {
      id: 'slide-3',
      image: 'assets/img/hero-3.jpg',
      art: 'assets/img/cover-6.jpg',
      artTitle: 'خمسهٔ نظامی',
      artHref: 'book.html?slug=khamsa-nezami',
      cover: 'assets/img/cover-3.jpg',
      kicker: 'میراث عرفان',
      title: 'مثنوی معنوی',
      subtitle: 'شش دفتر، تصحیح نیکلسون، دو رنگ با کاغذ تحریر',
      price: 690000,
      href: 'book.html?slug=masnavi-manavi'
    }
  ],

  poets: [
    { slug: 'hafez', name: 'حافظ', full: 'خواجه شمس‌الدین محمد حافظ', era: 'قرن هشتم', years: '۷۲۷ – ۷۹۲ ق', portrait: 'assets/img/poet-hafez.jpg', note: 'لسان‌الغیب' },
    { slug: 'saadi', name: 'سعدی', full: 'ابومحمد مشرف‌الدین سعدی', era: 'قرن هفتم', years: '۶۰۶ – ۶۹۰ ق', portrait: 'assets/img/poet-saadi.jpg', note: 'استاد سخن' },
    { slug: 'rumi', name: 'مولانا', full: 'جلال‌الدین محمد بلخی', era: 'قرن هفتم', years: '۶۰۴ – ۶۷۲ ق', portrait: 'assets/img/poet-rumi.jpg', note: 'مولوی' },
    { slug: 'khayyam', name: 'خیام', full: 'عمربن ابراهیم خیامی', era: 'قرن پنجم', years: '۴۳۹ – ۵۲۶ ق', portrait: 'assets/img/poet-khayyam.jpg', note: 'رباعی‌سرا' },
    { slug: 'attar', name: 'عطار', full: 'فریدالدین عطار نیشابوری', era: 'قرن ششم', years: '۵۴۰ – ۶۱۸ ق', portrait: 'assets/img/poet-attar.jpg', note: 'منطق‌الطیر' },
    { slug: 'nezami', name: 'نظامی', full: 'الیاس بن یوسف نظامی', era: 'قرن ششم', years: '۵۳۵ – ۶۰۷ ق', portrait: 'assets/img/poet-nezami.jpg', note: 'خمسه' },
    { slug: 'rudaki', name: 'رودکی', full: 'ابوعبدالله جعفر رودکی', era: 'قرن سوم', years: '۲۴۴ – ۳۲۹ ق', portrait: 'assets/img/poet-rudaki.jpg', note: 'پدر شعر فارسی' },
    { slug: 'jami', name: 'جامی', full: 'نورالدین عبدالرحمن جامی', era: 'قرن نهم', years: '۸۱۷ – ۸۹۸ ق', portrait: 'assets/img/poet-jami.jpg', note: 'خاتم‌الشعرا' },
    { slug: 'shams', name: 'شمس', full: 'شمس‌الدین محمد تبریزی', era: 'قرن هفتم', years: '۵۸۲ – ۶۴۵ ق', portrait: 'assets/img/poet-shams.jpg', note: 'مقالات' }
  ],

  books: [
    {
      slug: 'divan-hafez', order: 1, title: 'دیوان حافظ', poetSlug: 'hafez',
      price: 485000, oldPrice: 560000, rating: 4.9, reviews: 214, sold: 3120,
      pages: 664, year: 1402, binding: 'گالینگور', stock: 24, badge: 'پرفروش',
      image: 'assets/img/cover-1.jpg', accent: '#c9a227',
      blurb: 'چاپ انتقادی دیوان حافظ بر پایهٔ نسخهٔ خانلری با تصحیح کامل غزلیات، مقدمه‌ای در احوال شاعر و واژه‌نامهٔ اصطلاحات عرفانی. کاغذ تحریر ۷۰ گرمی و صحافی گالینگور با روکش سلفون مات.'
    },
    {
      slug: 'golestan-saadi', order: 2, title: 'گلستان سعدی', poetSlug: 'saadi',
      price: 320000, oldPrice: 0, rating: 4.8, reviews: 168, sold: 2410,
      pages: 328, year: 1403, binding: 'شمیز', stock: 40, badge: 'تازه',
      image: 'assets/img/cover-2.jpg', accent: '#8c6d2f',
      blurb: 'هشت باب گلستان با ضبط دقیق نسخهٔ فروغی، همراه با شرح لغات و تعبیرات دشوار در حاشیه. مناسب برای دانشجویان ادبیات و دوستداران نثر کلاسیک.'
    },
    {
      slug: 'masnavi-manavi', order: 3, title: 'مثنوی معنوی', poetSlug: 'rumi',
      price: 690000, oldPrice: 780000, rating: 4.9, reviews: 302, sold: 1980,
      pages: 1180, year: 1401, binding: 'گالینگور', stock: 12, badge: 'پرفروش',
      image: 'assets/img/cover-3.jpg', accent: '#1f7a6b',
      blurb: 'شش دفتر مثنوی به تصحیح نیکلسون، دو رنگ، با فهرست موضوعی و کشف‌الابیات. جلد سخت با قاب مقوایی و کاغذ بالک.'
    },
    {
      slug: 'rubaiyat-khayyam', order: 4, title: 'رباعیات خیام', poetSlug: 'khayyam',
      price: 245000, oldPrice: 0, rating: 4.7, reviews: 143, sold: 2650,
      pages: 216, year: 1403, binding: 'شمیز', stock: 55, badge: 'تازه',
      image: 'assets/img/cover-4.jpg', accent: '#b5562b',
      blurb: 'یکصد و ده رباعی منسوب به خیام با مقابلهٔ نسخه‌های کمبریج و بودلین، مقدمه‌ای دربارهٔ خیام و رباعی و حاشیه‌نویسی معاصر.'
    },
    {
      slug: 'mantiq-al-tayr', order: 5, title: 'منطق‌الطیر', poetSlug: 'attar',
      price: 560000, oldPrice: 0, rating: 4.8, reviews: 96, sold: 870,
      pages: 452, year: 1402, binding: 'گالینگور', stock: 18, badge: '',
      image: 'assets/img/cover-5.jpg', accent: '#2f5aa8',
      blurb: 'منطق‌الطیر عطار با تصحیح تازه و شرح رمزهای هفت وادی، همراه با نقاشی‌های مینیاتور رنگی در آغاز هر وادی.'
    },
    {
      slug: 'khamsa-nezami', order: 6, title: 'خمسهٔ نظامی', poetSlug: 'nezami',
      price: 780000, oldPrice: 890000, rating: 4.9, reviews: 121, sold: 640,
      pages: 1024, year: 1401, binding: 'گالینگور', stock: 9, badge: '',
      image: 'assets/img/cover-6.jpg', accent: '#7a2f6b',
      blurb: 'مخزن‌الاسرار، خسرو و شیرین، لیلی و مجنون، هفت‌پیکر و اسکندرنامه در یک مجلد با تصحیح وحید دستگردی و مقدمهٔ تحلیلی.'
    },
    {
      slug: 'baharestan-jami', order: 7, title: 'بهارستان جامی', poetSlug: 'jami',
      price: 410000, oldPrice: 0, rating: 4.6, reviews: 58, sold: 420,
      pages: 288, year: 1403, binding: 'شمیز', stock: 33, badge: 'تازه',
      image: 'assets/img/cover-7.jpg', accent: '#3d6b3a',
      blurb: 'بهارستان جامی به تقلید از گلستان سعدی، با روایات کوتاه و حکمت‌آمیز، شرح واژگان و مقدمه‌ای در سبک نثر تیموری.'
    },
    {
      slug: 'ghazaliyat-saadi', order: 8, title: 'غزلیات سعدی', poetSlug: 'saadi',
      price: 390000, oldPrice: 440000, rating: 4.8, reviews: 187, sold: 1780,
      pages: 512, year: 1402, binding: 'گالینگور', stock: 27, badge: '',
      image: 'assets/img/cover-8.jpg', accent: '#a8452b',
      blurb: 'غزلیات سعدی به ترتیب نسخهٔ فروغی، با اعراب‌گذاری کامل و توضیح تلمیحات قرآنی و حدیثی در پانویس.'
    },
    {
      slug: 'tadhkirat-al-awliya', order: 9, title: 'تذکرةالاولیا', poetSlug: 'attar',
      price: 520000, oldPrice: 0, rating: 4.7, reviews: 74, sold: 510,
      pages: 612, year: 1401, binding: 'گالینگور', stock: 15, badge: '',
      image: 'assets/img/cover-9.jpg', accent: '#8a4a1f',
      blurb: 'شرح احوال و کرامات نود و هفت تن از اولیا و مشایخ صوفیه، با تصحیح Nicholson و فهرست اعلام.'
    },
    {
      slug: 'divan-rudaki', order: 10, title: 'دیوان رودکی', poetSlug: 'rudaki',
      price: 285000, oldPrice: 0, rating: 4.6, reviews: 41, sold: 380,
      pages: 244, year: 1403, binding: 'شمیز', stock: 44, badge: 'تازه',
      image: 'assets/img/cover-10.jpg', accent: '#2b4b8f',
      blurb: 'مجموعهٔ اشعار بازماندهٔ رودکی سمرقندی با تصحیح سعید نفیسی، مقدمه‌ای در سبک خراسانی و شرح لغات فرارودی.'
    },
    {
      slug: 'layli-majnun', order: 11, title: 'لیلی و مجنون', poetSlug: 'nezami',
      price: 460000, oldPrice: 0, rating: 4.8, reviews: 88, sold: 720,
      pages: 396, year: 1402, binding: 'شمیز', stock: 21, badge: '',
      image: 'assets/img/cover-11.jpg', accent: '#b08927',
      blurb: 'منظومهٔ لیلی و مجنون نظامی گنجوی با تصحیح کامل، مقدمهٔ ادبی و پیوستی دربارهٔ روایت‌های عامیانهٔ این داستان.'
    },
    {
      slug: 'ghazal-moaser', order: 12, title: 'گزیدهٔ غزل معاصر', poetSlug: 'shams', price: 350000, oldPrice: 0, rating: 4.5, reviews: 63, sold: 540,
      pages: 264, year: 1403, binding: 'شمیز', stock: 38, badge: 'تازه',
      image: 'assets/img/cover-12.jpg', accent: '#6b2f7a',
      blurb: 'پنجاه غزل از ده شاعر معاصر ایران با مقدمه‌ای دربارهٔ تحول فرم غزل در سدهٔ اخیر و یادداشت کوتاهی برای هر شاعر.'
    }
  ],

  poemCategories: [
    { slug: 'ghazal', name: 'غزل', order: 1, desc: 'غزل، میراث اصلی شعر فارسی؛ از سعدی تا غزل امروز.' },
    { slug: 'robaei', name: 'رباعی', order: 2, desc: 'چهار مصراع، یک جهان معنا؛ رباعی از خیام تا عطار.' },
    { slug: 'masnavi', name: 'مثنوی', order: 3, desc: 'مثنوی، قالب روایت؛ از حدیقه تا مثنوی معنوی.' },
    { slug: 'dobeyti', name: 'دوبیتی', order: 4, desc: 'دوبیتی‌های کوتاه و صمیمی، نزدیک به زبان مردم.' },
    { slug: 'qaside', name: 'قصیده', order: 5, desc: 'قصیده، قالب فخیم مدح و وصف در شعر کلاسیک.' }
  ],

  poems: [
    { id: 'p01', cat: 'ghazal', poet: 'hafez', likes: 428, date: '1403-09-12', lines: ['الا یا ایها الساقی ادر کاساً و ناولها', 'که عشق آسان نمود اول ولی افتاد مشکل‌ها'] },
    { id: 'p02', cat: 'ghazal', poet: 'hafez', likes: 512, date: '1403-09-10', lines: ['یوسف گم‌گشته بازآید به کنعان غم مخور', 'کلبهٔ احزان شود روزی گلستان غم مخور'] },
    { id: 'p03', cat: 'ghazal', poet: 'hafez', likes: 386, date: '1403-09-08', lines: ['دوش دیدم که ملائک در میخانه زدند', 'گل آدم بسرشتند و به پیمانه زدند'] },
    { id: 'p04', cat: 'ghazal', poet: 'hafez', likes: 297, date: '1403-09-05', lines: ['رسید مژده که ایام غم نخواهد ماند', 'چنان نماند چنین نیز هم نخواهد ماند'] },
    { id: 'p05', cat: 'ghazal', poet: 'hafez', likes: 341, date: '1403-09-02', lines: ['مژده ای دل که مسیحا نفسی می‌آید', 'که ز انفاس خوشش بوی کسی می‌آید'] },
    { id: 'p06', cat: 'ghazal', poet: 'hafez', likes: 265, date: '1403-08-28', lines: ['صبا به لطف بگو آن غزال رعنا را', 'که سر به کوه و بیابان تو داده‌ای ما را'] },
    { id: 'p07', cat: 'ghazal', poet: 'saadi', likes: 233, date: '1403-08-26', lines: ['دوش می‌آمد و رخساره برافروخته بود', 'تا کجا باز دل غم‌زده‌ای سوخته بود'] },
    { id: 'p08', cat: 'ghazal', poet: 'saadi', likes: 318, date: '1403-08-24', lines: ['ای سرو بلند قامت دوست', 'وه وه که شمایلی چه خوب است'] },
    { id: 'p09', cat: 'ghazal', poet: 'saadi', likes: 452, date: '1403-08-20', lines: ['به جهان خرم از آنم که جهان خرم از اوست', 'عاشقم بر همه عالم که همه عالم از اوست'] },
    { id: 'p10', cat: 'ghazal', poet: 'saadi', likes: 198, date: '1403-08-18', lines: ['هر که را با خط سبزت سر سودا باشد', 'پای از این دایره بیرون ننهد تا باشد'] },
    { id: 'p11', cat: 'ghazal', poet: 'rumi', likes: 507, date: '1403-08-15', lines: ['ای عاشقان ای عاشقان من خاک را گوهر کنم', 'وی مطربان وی مطربان دف شما پرزر کنم'] },
    { id: 'p12', cat: 'ghazal', poet: 'rumi', likes: 289, date: '1403-08-12', lines: ['من از آن حسن رویت مست مستم', 'خود ندانم که در عالم چه هستم'] },
    { id: 'p13', cat: 'ghazal', poet: 'rumi', likes: 176, date: '1403-08-09', lines: ['دلبر من چون شکر است', 'جان من از غم پُر است'] },

    { id: 'p14', cat: 'robaei', poet: 'khayyam', likes: 611, date: '1403-09-14', lines: ['برخیز و مخور غم جهان گذران', 'بنشین و دمی به شادمانی گذران'] },
    { id: 'p15', cat: 'robaei', poet: 'khayyam', likes: 498, date: '1403-09-11', lines: ['این قافلهٔ عمر عجب می‌گذرد', 'دریاب دمی که با طرب می‌گذرد'] },
    { id: 'p16', cat: 'robaei', poet: 'khayyam', likes: 372, date: '1403-09-07', lines: ['چون عهده نمی‌شود کسی فردا را', 'حالی خوش کن تو این دل شیدا را'] },
    { id: 'p17', cat: 'robaei', poet: 'khayyam', likes: 421, date: '1403-09-03', lines: ['ای دوست بیا تا غم فردا نخوریم', 'وین یک‌دم عمر را غنیمت شمریم'] },
    { id: 'p18', cat: 'robaei', poet: 'khayyam', likes: 355, date: '1403-08-30', lines: ['اسرار ازل را نه تو دانی و نه من', 'وین حرف معما نه تو خوانی و نه من'] },
    { id: 'p19', cat: 'robaei', poet: 'khayyam', likes: 284, date: '1403-08-27', lines: ['هر ذره که در خاک زمینی بوده‌ست', 'پیش از من و تو تاج و نگینی بوده‌ست'] },
    { id: 'p20', cat: 'robaei', poet: 'attar', likes: 219, date: '1403-08-23', lines: ['ذره ذره کاندر این ارض و سماست', 'جنس خود را چون نیاید بر سماست'] },
    { id: 'p21', cat: 'robaei', poet: 'attar', likes: 147, date: '1403-08-19', lines: ['ای دل همه شب در این تپیدن باشی', 'وز عشق بتان روزی... '] },
    { id: 'p22', cat: 'robaei', poet: 'rumi', likes: 231, date: '1403-08-16', lines: ['آن را که غمت نمی‌کشد یار مباد', 'وان را که تو نیستی گرفتار مباد'] },

    { id: 'p23', cat: 'masnavi', poet: 'rumi', likes: 733, date: '1403-09-15', lines: ['بشنو این نی چون شکایت می‌کند', 'از جدایی‌ها حکایت می‌کند'] },
    { id: 'p24', cat: 'masnavi', poet: 'rumi', likes: 512, date: '1403-09-13', lines: ['هر کسی کو دور ماند از اصل خویش', 'باز جوید روزگار وصل خویش'] },
    { id: 'p25', cat: 'masnavi', poet: 'rumi', likes: 467, date: '1403-09-09', lines: ['از جمادی مردم و نامی شدم', 'وز نما مردم به حیوان سر زدم'] },
    { id: 'p26', cat: 'masnavi', poet: 'rumi', likes: 389, date: '1403-09-04', lines: ['ما ز بالاییم و بالا می‌رویم', 'ما ز دریاییم و دریا می‌رویم'] },
    { id: 'p27', cat: 'masnavi', poet: 'nezami', likes: 276, date: '1403-08-29', lines: ['به نام آنکه هستی نام ازو یافت', 'زمین و آسمان هستی ازو یافت'] },
    { id: 'p28', cat: 'masnavi', poet: 'nezami', likes: 188, date: '1403-08-25', lines: ['خداوندا در این دریا چه توفانی است', 'که کشتی‌ها همه سرگشتهٔ آنند'] },
    { id: 'p29', cat: 'masnavi', poet: 'saadi', likes: 623, date: '1403-08-21', lines: ['بنی‌آدم اعضای یک پیکرند', 'که در آفرینش ز یک گوهرند'] },
    { id: 'p30', cat: 'masnavi', poet: 'saadi', likes: 204, date: '1403-08-17', lines: ['دوست آن باشد که گیرد دست دوست', 'در پریشان‌حالی و درماندگی'] },
    { id: 'p31', cat: 'masnavi', poet: 'attar', likes: 167, date: '1403-08-13', lines: ['هفت وادی در ره عشق است و بس', 'کاین ره از آغاز و انجامش نه کس'] },
    { id: 'p32', cat: 'masnavi', poet: 'rudaki', likes: 132, date: '1403-08-10', lines: ['بوی جوی مولیان آید همی', 'یاد یار مهربان آید همی'] },

    { id: 'p33', cat: 'dobeyti', poet: 'saadi', likes: 143, date: '1403-09-06', lines: ['خوشا آنان که الله یارشان بی', 'بحمد و قل هو الله کارشان بی'] },
    { id: 'p34', cat: 'dobeyti', poet: 'saadi', likes: 121, date: '1403-08-31', lines: ['ز دست دیده و دل هر دو فریاد', 'که هر چه دیده بیند دل کند یاد'] },
    { id: 'p35', cat: 'dobeyti', poet: 'khayyam', likes: 98, date: '1403-08-22', lines: ['دل می‌رود و دیده بر او می‌بندد', 'این دیده چه دارد که بر او می‌خندد'] },
    { id: 'p36', cat: 'dobeyti', poet: 'jami', likes: 87, date: '1403-08-14', lines: ['ای دوست مرا به جان پناهی بگذار', 'در دیده به اشک هم نگاهی بگذار'] },

    { id: 'p37', cat: 'qaside', poet: 'rudaki', likes: 176, date: '1403-09-01', lines: ['بوی جوی مولیان آید همی', 'یاد یار مهربان آید همی', 'ریگ آموی و درشتی راه او', 'زیر پایم پرنیان آید همی'] },
    { id: 'p38', cat: 'qaside', poet: 'rumi', likes: 154, date: '1403-08-11', lines: ['ای دوست بیا تا نه به غم تنفسیم', 'در عشق همیشه در جهان بیکسیم'] }
  ],

  users: [
    { id: 'u-admin', name: 'مدیر نشر نوا', email: 'admin@nava-pub.ir', password: 'Nava@1403', role: 'admin' },
    { id: 'u-demo', name: 'سارا محمدی', email: 'demo@nava-pub.ir', password: 'Demo@1403', role: 'customer', phone: '۰۹۱۲۳۴۵۶۷۸۹' }
  ],

  demoOrders: [
    {
      code: 'NV-1403-1042', createdAt: '2026-12-16T10:24:00.000Z',
      customer: { name: 'مهدی کاظمی', phone: '۰۹۱۲۷۷۴۵۶۱۰', email: 'mehdi.kazemi@gmail.com', city: 'تهران', address: 'خیابان شریعتی، کوچهٔ مریم، پلاک ۱۸، واحد ۴', postal: '۱۹۴۴۵۶۷۸۹۰', note: 'لطفاً با پوشش مقوایی بفرستید.' },
      items: [ { slug: 'divan-hafez', title: 'دیوان حافظ', price: 485000, qty: 1 } ],
      shipping: 0, total: 485000, payment: 'پرداخت در محل', delivery: 'پیک تهران', status: 'shipped'
    },
    {
      code: 'NV-1403-1041', createdAt: '2026-12-15T18:05:00.000Z',
      customer: { name: 'نگار احمدی', phone: '۰۹۳۵۵۱۲۲۴۴۷', email: 'negar.ahmadi@yahoo.com', city: 'اصفهان', address: 'خیابان چهارباغ بالا، کوی بهار، پلاک ۹', postal: '۸۱۶۴۷۹۳۲۱۰', note: '' },
      items: [ { slug: 'masnavi-manavi', title: 'مثنوی معنوی', price: 690000, qty: 1 }, { slug: 'rubaiyat-khayyam', title: 'رباعیات خیام', price: 245000, qty: 2 } ],
      shipping: 0, total: 1180000, payment: 'کارت به کارت', delivery: 'پست پیشتاز', status: 'delivered'
    },
    {
      code: 'NV-1403-1040', createdAt: '2026-12-14T09:41:00.000Z',
      customer: { name: 'علی رستگار', phone: '۰۹۱۹۸۸۷۶۵۵۴', email: 'ali.rastegar@outlook.com', city: 'مشهد', address: 'بلوار وکیل‌آباد، نبش کوثر شمالی، پلاک ۲۲', postal: '۹۱۸۷۶۵۴۳۲۱', note: 'در ساعات اداری تماس بگیرید.' },
      items: [ { slug: 'golestan-saadi', title: 'گلستان سعدی', price: 320000, qty: 1 } ],
      shipping: 45000, total: 365000, payment: 'پرداخت در محل', delivery: 'پست پیشتاز', status: 'pending'
    }
  ],

  credits: [
    { title: 'تصاویر نسخه‌های خطی و مینیاتور', source: 'Wikimedia Commons (پژوهشگاه هنر والترز، موزهٔ متروپولیتن، کتابخانهٔ ولکام، مجموعهٔ آزاد)', href: 'https://commons.wikimedia.org/' },
    { title: 'پرترهٔ شاعران', source: 'مینیاتورهای حسین بهزاد و پرتره‌های تاریخی، مالکیت عمومی', href: 'https://commons.wikimedia.org/' },
    { title: 'عکاسی معماری', source: 'آرامگاه حافظ و آرامگاه خیام، عکاسان آزاد ویکی‌مدیا', href: 'https://commons.wikimedia.org/' }
  ]
};
