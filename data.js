window.PLATO_DATA = {
  meta: {
    title: "الموقع الرسمي لأسرة PLATO — أسرة قسم الفلسفة، كلية الآداب، جامعة الإسكندرية",
    organization: "أسرة PLATO",
    department: "قسم الفلسفة، كلية الآداب، جامعة الإسكندرية",
    foundedYear: 2015,
    cycle: "2026/2027",
    leadership: {
      coordinatorTitle: "مقرر الأسرة",
      coordinatorName: "شروق طارق",
      viceCoordinatorTitle: "نائب مقرر الأسرة",
      viceCoordinatorName: "معاذ أيمن"
    },
    assets: {
      logo: "assets/brand/logo.png",
      sculpture: "assets/brand/plato-sculpture.webp",
      preloaderDesktop: "assets/brand/preloader-bg-pc.webp",
      preloaderMobile: "assets/brand/preloader-bg-mobile.webp",
      coverPage: "assets/covers/cover-page.webp"
    }
  },

  about: {
    heading: "نبذة عن أسرة PLATO",
    summary:
      "إحنا مجموعة من طلاب قسم الفلسفة من جميع الفرق الدراسية، جمعنا النشاط الطلابي وحبنا إننا نعمل حاجة مختلفة ومميزة في الكلية والقسم؛ من تنظيم الفعاليات والندوات والورش، لحد تنسيق العملية التعليمية وإدارة المنصات الرسمية.",
    highlights: [
      "تأسيس الأسرة سنة 2015 داخل قسم الفلسفة بكلية الآداب، جامعة الإسكندرية.",
      "إشراف وتنسيق قيادي للدورة 2026/2027 بقيادة مقرر الأسرة شروق طارق ونائب مقرر الأسرة معاذ أيمن.",
      "توثيق مستمر للأنشطة الأكاديمية والتنظيمية والترفيهية والإفطارات الرمضانية."
    ]
  },

  levels: [
    {
      id: "level-1",
      name: "الفرقة الأولى",
      cover: "assets/covers/cover-level-1.webp",
      description: "بداية التعرف على مناهج الفلسفة وأساسيات التفكير النقدي والاندماج في القسم."
    },
    {
      id: "level-2",
      name: "الفرقة الثانية",
      cover: "assets/covers/cover-level-2.webp",
      description: "تعميق القراءة والمباحث الفلسفية والمشاركة في الورش والأنشطة الطلابية."
    },
    {
      id: "level-3",
      name: "الفرقة الثالثة",
      cover: "assets/covers/cover-level-3.webp",
      description: "توسيع دوائر البحث والنقاش وتولي أدوار تنظيمية وإعلامية داخل الأسرة."
    },
    {
      id: "level-4",
      name: "الفرقة الرابعة",
      cover: "assets/covers/cover-level-4.webp",
      description: "مرحلة النضج الأكاديمي ومشاريع التخرج ونقل الخبرة للفرق الأصغر."
    }
  ],

  ramadanIftar: {
    title: "إفطارات رمضان",
    editionsCount: 8,
    cover: "assets/ramadan-iftar/images/ramadan-iftar-image-1.webp",
    description:
      "نظّمنا 8 إفطارات رمضانية متتالية جمعت طلاب وخريجي وأساتذة قسم الفلسفة في أجواء ودية ثابتة.",
    images: [
      "assets/ramadan-iftar/images/ramadan-iftar-image-1.webp",
      "assets/ramadan-iftar/images/1.webp",
      "assets/ramadan-iftar/images/2.webp",
      "assets/ramadan-iftar/images/3.webp",
      "assets/ramadan-iftar/images/4.webp",
      "assets/ramadan-iftar/images/5.webp",
      "assets/ramadan-iftar/images/6.webp",
      "assets/ramadan-iftar/images/7.webp",
      "assets/ramadan-iftar/images/8.webp",
      "assets/ramadan-iftar/images/9.webp",
      "assets/ramadan-iftar/images/10.webp",
      "assets/ramadan-iftar/images/11.webp",
      "assets/ramadan-iftar/images/12.webp",
      "assets/ramadan-iftar/images/13.webp",
      "assets/ramadan-iftar/images/14.webp"
    ],
    videos: [
      { id: "iftar-4-1", title: "إفطار الفلاسفة الرابع - الجزء الأول", src: "assets/ramadan-iftar/videos/viftar-4-1.mp4" },
      { id: "iftar-4-2", title: "إفطار الفلاسفة الرابع - الجزء الثاني", src: "assets/ramadan-iftar/videos/viftar-4-2.mp4" },
      { id: "iftar-5", title: "إفطار الفلاسفة الخامس", src: "assets/ramadan-iftar/videos/viftar-5.mp4" },
      { id: "iftar-6", title: "إفطار الفلاسفة السادس", src: "assets/ramadan-iftar/videos/viftar-6.mp4" },
      { id: "iftar-7", title: "إفطار الفلاسفة السابع", src: "assets/ramadan-iftar/videos/viftar-7.mp4" }
    ]
  },

  albums: [
    {
      id: "exams-other",
      title: "الامتحانات والأنشطة المتنوعة",
      cover: "assets/albums/exams-other/exam-1.webp",
      count: 46,
      prefix: "assets/albums/exams-other/",
      items: Array.from({ length: 46 }, (_, i) => `assets/albums/exams-other/${i + 1}.webp`)
    },
    {
      id: "events",
      title: "الفعاليات والندوات",
      cover: "assets/albums/events/event-1.webp",
      count: 21,
      prefix: "assets/albums/events/",
      items: Array.from({ length: 21 }, (_, i) => `assets/albums/events/${i + 1}.webp`)
    },
    {
      id: "outings",
      title: "خروجات الأسرة",
      cover: "assets/albums/outings/outing-1.webp",
      count: 3,
      prefix: "assets/albums/outings/",
      items: Array.from({ length: 3 }, (_, i) => `assets/albums/outings/${i + 1}.webp`)
    },
    {
      id: "fayoum-trip",
      title: "رحلة الفيوم",
      cover: "assets/albums/fayoum-trip/fayoum-trip-1.webp",
      count: 2,
      prefix: "assets/albums/fayoum-trip/",
      items: Array.from({ length: 2 }, (_, i) => `assets/albums/fayoum-trip/${i + 1}.webp`)
    }
  ],

  videos: [
    {
      id: "laqatat-1",
      title: "لقطات من تجديد القسم",
      src: "assets/videos/laqatat/laqatat-1.mp4"
    }
  ],

  footer: {
    copyright: "جميع الحقوق محفوظة © أسرة PLATO"
  }
};