window.PORTFOLIO_DATA = {
  services: [
    {
      icon: 'bi bi-server',
      title: 'توسعه بک‌اند',
      text: 'طراحی و پیاده‌سازی منطق کسب‌وکار با PHP و Laravel؛ از معماری اپلیکیشن تا بهینه‌سازی کوئری‌ها.',
      tag: 'PHP · Laravel'
    },
    {
      icon: 'bi bi-window-stack',
      title: 'توسعه اپلیکیشن وب',
      text: 'ساخت اپلیکیشن‌های اختصاصی، پنل‌های مدیریتی و سیستم‌های مدیریت اطلاعات.',
      tag: 'Web App'
    },
    {
      icon: 'bi bi-diagram-3',
      title: 'توسعه API',
      text: 'طراحی و پیاده‌سازی REST API امن و مقیاس‌پذیر برای اتصال سرویس‌ها و اپلیکیشن‌ها.',
      tag: 'REST API'
    },
    {
      icon: 'bi bi-mortarboard',
      title: 'آموزش برنامه‌نویسی',
      text: 'آموزش PHP، Laravel و Livewire با رویکرد پروژه‌محور و کاربردی.',
      tag: 'Teaching'
    }
  ],

  skills: [
    {
      key: 'backend',
      title: 'بک‌اند',
      icon: 'bi bi-server',
      featured: true,
      note: 'تمرکز اصلی',
      items: ['PHP', 'Laravel', 'Livewire', 'REST API', 'OOP', 'Node.js']
    },
    {
      key: 'frontend',
      title: 'فرانت‌اند',
      icon: 'bi bi-window',
      note: 'رابط کاربری',
      items: ['JavaScript', 'React.js', 'Next.js', 'Bootstrap', 'Tailwind CSS', 'HTML5', 'CSS3', 'Alpine.js', 'jQuery']
    },
    {
      key: 'database',
      title: 'بانک اطلاعاتی',
      icon: 'bi bi-database',
      note: 'ذخیره‌سازی',
      items: ['MySQL']
    },
    {
      key: 'tools',
      title: 'ابزارها',
      icon: 'bi bi-tools',
      note: 'محیط توسعه',
      items: ['Git', 'Composer', 'VS Code', 'Linux']
    }
  ],

  experience: [
    {
      role: 'توسعه‌دهنده ارشد Laravel',
      roleEn: 'Senior Laravel Developer',
      org: 'تیم توسعه محصول',
      icon: 'bi bi-briefcase',
      points: [
        'طراحی و توسعه پنل مدیریتی',
        'توسعه داشبوردهای مدیریتی',
        'پیاده‌سازی REST API',
        'بهینه‌سازی Queryها',
        'طراحی ساختار بانک اطلاعاتی',
        'همکاری مستقیم با تیم محصول'
      ]
    },
    {
      role: 'مدرس Laravel',
      roleEn: 'Laravel Instructor',
      org: 'TopLearn',
      icon: 'bi bi-easel',
      points: [
        'تدریس Laravel',
        'تدریس Livewire',
        'تولید دوره‌های آموزشی'
      ]
    },
    {
      role: 'توسعه‌دهنده فول‌استک',
      roleEn: 'Full Stack Developer',
      org: 'Freelancer',
      icon: 'bi bi-code-slash',
      points: [
        'توسعه وب‌سایت‌های اختصاصی',
        'پیاده‌سازی فروشگاه اینترنتی',
        'طراحی پنل مدیریت',
        'مشاوره نرم‌افزار'
      ]
    }
  ],

  projects: [
    {
      title: 'دکتر نسیم احمدی',
      category: 'وب‌سایت تخصصی',
      desc: 'وب‌سایت اختصاصی با تمرکز بر معرفی خدمات و ارتباط با مراجعین.',
      tech: ['Laravel', 'PHP', 'MySQL'],
      url: 'https://drnassimahmadi.com/',
      image: 'assets/images/project-drnassim.webp',
      domain: 'drnassimahmadi.com',
      featured: true
    },
    {
      title: 'سامانه جامع تعمیرکاران',
      category: 'پلتفرم خدمات',
      desc: 'سامانه مدیریت درخواست‌ها و اتصال کاربران به تعمیرکاران.',
      tech: ['Laravel', 'REST API', 'MySQL'],
      url: 'https://11818.ir/',
      image: 'assets/images/project-11818.webp',
      domain: '11818.ir'
    },
    {
      title: 'بهروز ویلا',
      category: 'وب‌سایت شرکتی',
      desc: 'وب‌سایت معرفی و بازاریابی ویلا با تمرکز بر تجربه کاربری.',
      tech: ['Laravel', 'Bootstrap', 'MySQL'],
      url: 'https://beh-roozvila.com/',
      image: 'assets/images/project-behroozvila.webp',
      domain: 'beh-roozvila.com'
    },
    {
      title: 'آموزش موسیقی',
      category: 'وب‌سایت آموزشی',
      desc: 'وب‌سایت آموزشی برای معرفی دوره‌ها و مدیریت محتوا.',
      tech: ['Laravel', 'Livewire', 'MySQL'],
      url: 'https://amuzeshmusic.ir/',
      image: 'assets/images/project-music.svg',
      domain: 'amuzeshmusic.ir'
    },
    {
      title: 'وب الماس',
      category: 'پروژه وب اختصاصی',
      desc: 'پروژه وب اختصاصی با تمرکز بر رابط کاربری و پیاده‌سازی سمت سرور.',
      tech: ['Laravel', 'JavaScript', 'MySQL'],
      url: 'https://webalmas.ir/',
      image: 'assets/images/project-almas.svg',
      domain: 'webalmas.ir'
    }
  ],

  courses: [
    {
      title: 'آموزش جامع Laravel',
      desc: 'از مبانی فریم‌ورک تا ساخت یک اپلیکیشن واقعی و قابل ارائه.',
      icon: 'bi bi-layers',
      platform: 'TopLearn',
      url: 'https://toplearn.com/'
    },
    {
      title: 'آموزش Livewire',
      desc: 'ساخت رابط‌های تعاملی و پویا بدون پیچیدگی جاوااسکریپت.',
      icon: 'bi bi-lightning-charge',
      platform: 'TopLearn',
      url: 'https://toplearn.com/'
    },
    {
      title: 'آموزش PHP',
      desc: 'پایه‌های زبان PHP برای ورود مطمئن به دنیای توسعه وب.',
      icon: 'bi bi-filetype-php',
      platform: 'TopLearn',
      url: 'https://toplearn.com/'
    }
  ],

  contacts: [
    {
      label: 'ایمیل',
      value: 'montazer.ahmad63@gmail.com',
      href: 'mailto:montazer.ahmad63@gmail.com',
      icon: 'bi bi-envelope',
      copy: 'montazer.ahmad63@gmail.com'
    },
    {
      label: 'شماره تماس',
      value: '۰۹۱۹۸۳۵۱۷۷۵',
      href: 'tel:+989198351775',
      icon: 'bi bi-telephone',
      copy: '09198351775'
    },
    {
      label: 'موقعیت',
      value: 'تهران، ایران',
      icon: 'bi bi-geo-alt'
    }
  ]
};
