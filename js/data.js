/* Bilingual content. Keys are bound via [data-i18n] / [data-i18n-aria] in index.html */
window.PORTFOLIO_DATA = {
  defaultLang: 'tr',
  contact: {
    email: 'ismail.dndr42@gmail.com',
    phone: '+90 534 219 58 11',
    phoneHref: 'tel:+905342195811',
    formEndpoint: 'https://api.web3forms.com/submit', // empty = mailto fallback
    accessKey: '45baf5c5-384d-4fa5-8778-876dca209098', // Web3Forms public access key (recipient is bound to the key)
    github: 'https://github.com/ismaildundar42',
    linkedin: 'https://www.linkedin.com/in/ismail-d%C3%BCndar-1844b0250/'
  },
  ui: {
    tr: {
      meta: {
        title: 'İsmail Dündar — Bilgisayar Mühendisi & Full-Stack .NET Yazılım Geliştirici',
        description: 'Gazi Üniversitesi Bilgisayar Mühendisi İsmail Dündar. ASP.NET Core, C#, React, TypeScript, MSSQL ve RAG/AI mimarileriyle kurumsal yazılım geliştirme portfolyosu ve projeleri.'
      },
      nav: { about: 'Hakkımda', experience: 'Deneyim', education: 'Eğitim', projects: 'Projeler', stack: 'Teknolojiler', contact: 'İletişime Geç' },
      aria: { menu: 'Menüyü aç/kapat', theme: 'Temayı değiştir', lang: 'Dili değiştir', primaryNav: 'Ana gezinme', mobileNav: 'Mobil gezinme', skip: 'İçeriğe geç' },
      hero: {
        status: 'Bilgisayar Mühendisi • Yazılım geliştirme fırsatlarına açık',
        name: 'İsmail Dündar',
        role: 'Bilgisayar Mühendisi & Full-Stack .NET Yazılım Geliştirici',
        pitch: 'ASP.NET Core, React, TypeScript ve MSSQL ile kurumsal ölçekte uçtan uca web uygulamaları geliştiriyorum. RAG ve yapay zekâ destekli çözümleri ölçeklenebilir backend mimarilerine entegre ediyorum.',
        ctaProjects: 'Projeleri İncele',
        ctaCv: 'CV İndir (PDF)',
        github: 'GitHub profili',
        linkedin: 'LinkedIn profili',
        copyEmail: 'E-posta Gönder (ismldundardev@gmail.com)'
      },
      spec: {
        file: 'engineer.profile.json',
        role: 'Unvan', roleV: 'Full-Stack .NET Developer',
        stack: 'Ana Yığın', stackV: 'C# • ASP.NET Core • React • MSSQL',
        arch: 'Mimari', archV: 'Clean Arch, REST API, RAG & AI',
        current: 'Mevcut Pozisyon', currentV: 'Aday Mühendis @ Demir Export (Koç Topluluğu)',
        edu: 'Eğitim', eduV: 'Bilgisayar Müh. — Gazi Üniversitesi',
        loc: 'Lokasyon', locV: 'Konya / Ankara, Türkiye (Yerinde & Hibrit/Uzaktan)'
      },
      about: {
        index: '01 / HAKKIMDA',
        title: 'Mühendislik Yaklaşımım',
        p1: 'Gazi Üniversitesi Bilgisayar Mühendisliği mezunuyum. Kariyerim boyunca Koç Topluluğu bünyesindeki Demir Export A.Ş., QNB Türkiye, TÜBİTAK ve Atiker Yazılım gibi kurumsal ve Ar-Ge odaklı yapılarda aktif görev alarak kurumsal yazılım geliştirme kültürünü sahada edindim.',
        p2: 'C#, .NET / ASP.NET Core, RESTful Web API, Entity Framework Core, Identity / JWT / RBAC, React.js / TypeScript ve Microsoft SQL Server teknolojileriyle Clean Architecture prensiplerine uygun, uçtan uca ölçeklenebilir sistemler geliştiriyorum. Ayrıca Docker, Azure ve Git/GitHub altyapılarının yanı sıra RAG, Semantik Arama ve Prompt Engineering ile yapay zekâ destekli kurumsal çözümler üretiyorum.',
        c1t: 'Kurumsal Saha Deneyimi',
        c1d: 'Koç Holding (Demir Export), QNB Türkiye ve Atiker Yazılım bünyesinde kurumsal yazılım süreçleri.',
        c2t: 'TÜBİTAK 2247-C STAR',
        c2d: 'Derin öğrenme ve akustik veri analizi üzerine Ar-Ge lisans araştırma deneyimi.',
        c3t: 'Full-Stack .NET & AI Mimarisi',
        c3d: 'Clean Architecture, ASP.NET Core, React/TypeScript ve RAG/LLM tabanlı ölçeklenebilir sistemler.'
      },
      experience: { index: '02 / DENEYİM', title: 'Kurumsal Deneyim & Stajlar' },
      education: { index: '03 / EĞİTİM', title: 'Akademik Geçmiş' },
      projects: {
        index: '04 / PROJELER', title: 'Öne Çıkan Projeler & Mimariler', filters: 'Proje kategorileri',
        all: 'Tümü', ai: 'Enterprise & AI', net: '.NET & Architecture', web: 'Web & Mobile',
        internal: 'Kurumsal İç Proje', github: 'GitHub’da incele', site: 'Siteyi ziyaret et'
      },
      skills: { index: '05 / TEKNOLOJİLER', title: 'Teknik Yetkinlikler & Araçlar' },
      contact: {
        index: '06 / İLETİŞİM', title: 'İletişime Geçin',
        intro: 'Backend, Full-Stack .NET ve yapay zekâ entegrasyonu odaklı yazılım mühendisliği fırsatları ve teknik iş birlikleri için bana ulaşabilirsiniz. Mesajlarınıza kısa sürede dönüş yaparım.',
        emailLabel: 'E-posta', copy: 'Kopyala',
        phoneLabel: 'Telefon',
        locLabel: 'Lokasyon', loc: 'Konya / Ankara, Türkiye', locSub: 'Yerinde, Hibrit veya Uzaktan çalışmaya uygun',
        profiles: 'Profiller & CV', cv: 'CV İndir (PDF)',
        form: {
          title: 'Mesaj Gönder',
          name: 'Ad Soyad', namePh: 'Adınız ve soyadınız',
          email: 'E-posta', emailPh: 'ornek@alanadi.com',
          subject: 'Konu', subjectPh: 'Mesajınızın konusu',
          message: 'Mesaj', messagePh: 'Size nasıl yardımcı olabilirim?',
          submit: 'Mesajı Gönder', sending: 'Gönderiliyor...',
          errRequired: 'Bu alan zorunludur.', errEmail: 'Geçerli bir e-posta adresi girin.',
          okSent: 'Mesajınız iletildi. Teşekkürler, en kısa sürede dönüş yapacağım.',
          okMailto: 'E-posta uygulamanız açılıyor. Açılmazsa doğrudan ismail.dndr42@gmail.com adresine yazabilirsiniz.',
          errSend: 'Mesaj gönderilemedi. Lütfen e-posta ile ulaşın.'
        }
      },
      footer: { copy: '© 2026 İsmail Dündar', top: 'Yukarı çık' },
      toast: { copied: 'E-posta kopyalandı', failed: 'Kopyalanamadı' }
    },
    en: {
      meta: {
        title: 'İsmail Dündar — Computer Engineer & Full-Stack .NET Software Developer',
        description: 'Computer Engineer İsmail Dündar (Gazi University). Enterprise software engineering portfolio and projects built with ASP.NET Core, C#, React, TypeScript, MSSQL, and RAG/AI architectures.'
      },
      nav: { about: 'About', experience: 'Experience', education: 'Education', projects: 'Projects', stack: 'Stack', contact: 'Get in touch' },
      aria: { menu: 'Toggle menu', theme: 'Toggle theme', lang: 'Switch language', primaryNav: 'Primary', mobileNav: 'Mobile', skip: 'Skip to content' },
      hero: {
        status: 'Computer Engineer • Open to software engineering opportunities',
        name: 'İsmail Dündar',
        role: 'Computer Engineer & Full-Stack .NET Software Developer',
        pitch: 'I build end-to-end enterprise web applications with ASP.NET Core, React, TypeScript and MSSQL. I integrate RAG and AI-assisted solutions into scalable backend architectures.',
        ctaProjects: 'View Projects',
        ctaCv: 'Download CV (PDF)',
        github: 'GitHub profile',
        linkedin: 'LinkedIn profile',
        copyEmail: 'Send Email (ismldundardev@gmail.com)'
      },
      spec: {
        file: 'engineer.profile.json',
        role: 'Role', roleV: 'Full-Stack .NET Developer',
        stack: 'Core Stack', stackV: 'C# • ASP.NET Core • React • MSSQL',
        arch: 'Architecture', archV: 'Clean Arch, REST API, RAG & AI',
        current: 'Current', currentV: 'Candidate Engineer @ Demir Export (Koç Group)',
        edu: 'Education', eduV: 'Computer Eng. — Gazi University',
        loc: 'Location', locV: 'Konya / Ankara, Türkiye (On-site & Hybrid/Remote)'
      },
      about: {
        index: '01 / ABOUT',
        title: 'My Engineering Approach',
        p1: 'I am a Computer Engineering graduate from Gazi University. Throughout my career, I have gained hands-on enterprise software engineering experience within leading corporate and R&D organizations including Demir Export (Koç Holding), QNB Türkiye, TÜBİTAK, and Atiker Yazılım.',
        p2: 'I build scalable, end-to-end systems following Clean Architecture principles using C#, .NET / ASP.NET Core, RESTful Web API, Entity Framework Core, Identity / JWT / RBAC, React.js / TypeScript, and Microsoft SQL Server. Alongside Docker, Azure, and Git/GitHub workflows, I specialize in integrating RAG, Semantic Search, and Prompt Engineering into enterprise applications.',
        c1t: 'Enterprise Track Record',
        c1d: 'Hands-on corporate software development at Demir Export (Koç Holding), QNB Türkiye, and Atiker Yazılım.',
        c2t: 'TÜBİTAK 2247-C STAR',
        c2d: 'R&D undergraduate research experience on deep learning and acoustic data analysis.',
        c3t: 'Full-Stack .NET & AI Architecture',
        c3d: 'Scalable systems built with Clean Architecture, ASP.NET Core, React/TypeScript, and RAG/LLM pipelines.'
      },
      experience: { index: '02 / EXPERIENCE', title: 'Experience & Internships' },
      education: { index: '03 / EDUCATION', title: 'Education' },
      projects: {
        index: '04 / PROJECTS', title: 'Featured Projects & Architectures', filters: 'Project categories',
        all: 'All', ai: 'Enterprise & AI', net: '.NET & Architecture', web: 'Web & Mobile',
        internal: 'Internal Enterprise Project', github: 'View on GitHub', site: 'Visit site'
      },
      skills: { index: '05 / TECH STACK', title: 'Technical Stack & Tools' },
      contact: {
        index: '06 / CONTACT', title: 'Get in Touch',
        intro: 'Reach out for software engineering opportunities focused on Backend, Full-Stack .NET and AI integration, or for technical collaborations. I will get back to you shortly.',
        emailLabel: 'Email', copy: 'Copy',
        phoneLabel: 'Phone',
        locLabel: 'Location', loc: 'Konya / Ankara, Türkiye', locSub: 'Open to on-site, hybrid or remote work',
        profiles: 'Profiles & CV', cv: 'Download CV (PDF)',
        form: {
          title: 'Send a Message',
          name: 'Full Name', namePh: 'Your full name',
          email: 'Email', emailPh: 'name@example.com',
          subject: 'Subject', subjectPh: 'What is this about?',
          message: 'Message', messagePh: 'How can I help?',
          submit: 'Send Message', sending: 'Sending...',
          errRequired: 'This field is required.', errEmail: 'Enter a valid email address.',
          okSent: 'Your message has been sent. Thank you, I will reply soon.',
          okMailto: 'Opening your email app. If nothing happens, write directly to ismail.dndr42@gmail.com.',
          errSend: 'Message could not be sent. Please email me directly.'
        }
      },
      footer: { copy: '© 2026 İsmail Dündar', top: 'Back to top' },
      toast: { copied: 'Email copied', failed: 'Could not copy' }
    }
  },
  // logo: local file in assets/logos/ (see assets/logos/README.md). Missing file -> Lucide building-2 fallback badge.
  experience: [
    {
      "logo": "assets/logos/demirexport.png",
      "tr": {
        "role": "Aday Mühendis",
        "company": "Demir Export A.Ş. - Koç Holding",
        "date": "Eyl 2026 – Halen",
        "location": "Ankara",
        "type": "Tam Zamanlı",
        "bullets": [
          "ASP.NET Core, React, TypeScript ve MSSQL teknolojileriyle kurumsal ihtiyaçlara yönelik uçtan uca web uygulamaları geliştirme.",
          "Backend API mimarisi, veritabanı tasarımı ve yapay zekâ (RAG / semantik arama) destekli kurumsal çözümler (DexRadar & DEX AI Support) üzerinde aktif geliştirme."
        ],
        "tags": [
          "ASP.NET Core",
          "React",
          "TypeScript",
          "MSSQL",
          "RAG & AI",
          "Entra ID"
        ]
      },
      "en": {
        "role": "Candidate Engineer",
        "company": "Demir Export A.Ş. - Koç Holding",
        "date": "Sep 2026 – Present",
        "location": "Ankara",
        "type": "Full-time",
        "bullets": [
          "Building end-to-end web applications for enterprise needs with ASP.NET Core, React, TypeScript and MSSQL.",
          "Actively developing backend API architecture, database design and AI-powered (RAG / semantic search) enterprise solutions (DexRadar & DEX AI Support)."
        ],
        "tags": [
          "ASP.NET Core",
          "React",
          "TypeScript",
          "MSSQL",
          "RAG & AI",
          "Entra ID"
        ]
      }
    },
    {
      "logo": "assets/logos/demirexport.png",
      "tr": {
        "role": "Stajyer Full-Stack .NET Yazılım Geliştirici",
        "company": "Demir Export A.Ş. - Koç Holding",
        "date": "Ağu 2025 – Eyl 2025",
        "location": "Ankara",
        "type": "Staj",
        "bullets": [
          "20 iş günü süren zorunlu yaz stajında ASP.NET Core ve MSSQL kullanarak kurum ihtiyaçlarına yönelik yazılımların frontend ve backend mimarisini tasarlayıp kodlama."
        ],
        "tags": [
          "ASP.NET Core",
          "C#",
          "MSSQL",
          "Full-Stack"
        ]
      },
      "en": {
        "role": "Full-Stack .NET Developer Intern",
        "company": "Demir Export A.Ş. - Koç Holding",
        "date": "Aug 2025 – Sep 2025",
        "location": "Ankara",
        "type": "Internship",
        "bullets": [
          "Designed and coded the frontend and backend architecture of in-house software with ASP.NET Core and MSSQL during a mandatory 20-working-day summer internship."
        ],
        "tags": [
          "ASP.NET Core",
          "C#",
          "MSSQL",
          "Full-Stack"
        ]
      }
    },
    {
      "logo": "assets/logos/qnb.png",
      "tr": {
        "role": "Şube Bilgi İşlem & Teknoloji Stajyeri",
        "company": "QNB Türkiye",
        "date": "Tem 2025 – Ağu 2025",
        "location": "Konya",
        "type": "Staj",
        "bullets": [
          "Konya Büsan Şubesinde 20 iş günü süren staj kapsamında bilgi işlem süreçlerine teknik destek sağlanması.",
          "Bankacılık alanında yazılım geliştirme süreçleri, teknik altyapı ve dijital bankacılık çözümleri üzerine uygulamalı çalışmalar."
        ],
        "tags": [
          "Bankacılık Altyapısı",
          "Bilgi İşlem",
          "Kurumsal Süreçler"
        ]
      },
      "en": {
        "role": "Branch IT & Technology Intern",
        "company": "QNB Türkiye",
        "date": "Jul 2025 – Aug 2025",
        "location": "Konya",
        "type": "Internship",
        "bullets": [
          "Provided technical support for IT operations during a 20-working-day internship at the Konya Büsan Branch.",
          "Hands-on work on banking software development processes, technical infrastructure and digital banking solutions."
        ],
        "tags": [
          "Banking Infrastructure",
          "IT Operations",
          "Enterprise Processes"
        ]
      }
    },
    {
      "logo": "assets/logos/tubitak.png",
      "tr": {
        "role": "Araştırma Stajyeri (2247-C STAR Lisans Programı)",
        "company": "TÜBİTAK — VE Medya Yapım",
        "date": "Şub 2025 – Tem 2025",
        "location": "Türkiye",
        "type": "Ar-Ge",
        "bullets": [
          "\"Derin Öğrenme ile Akustik Arama Kurtarma\" başlıklı TÜBİTAK projesinde yapay zekâ ile akustik verilerin analiz edilerek enkaz altındaki kişilerin tespitine yönelik Ar-Ge çalışmaları."
        ],
        "tags": [
          "Deep Learning",
          "Akustik Veri Analizi",
          "Python / AI",
          "TÜBİTAK STAR"
        ]
      },
      "en": {
        "role": "Research Intern (2247-C STAR Undergraduate Program)",
        "company": "TÜBİTAK — VE Medya Yapım",
        "date": "Feb 2025 – Jul 2025",
        "location": "Türkiye",
        "type": "R&D",
        "bullets": [
          "R&D work in the TÜBİTAK project \"Acoustic Search and Rescue with Deep Learning\", using AI to analyze acoustic data and detect people trapped under rubble."
        ],
        "tags": [
          "Deep Learning",
          "Acoustic Data Analysis",
          "Python / AI",
          "TÜBİTAK STAR"
        ]
      }
    },
    {
      "logo": "assets/logos/atiker.png",
      "tr": {
        "role": "Stajyer ERP Yazılım Geliştirici",
        "company": "Atiker Yazılım Veri İşlem A.Ş.",
        "date": "Oca 2025 – Şub 2025",
        "location": "Konya",
        "type": "Staj",
        "bullets": [
          "ERP mimarisi ve kurumsal iş süreçlerinin dijitalleştirilmesi üzerine kapsamlı yazılım geliştirme çalışmaları.",
          "Clomosy platformu ve TRObject dili kullanılarak veritabanı entegrasyonuna sahip, stok ve sipariş süreçlerini uçtan uca yöneten mobil ERP uygulamasının geliştirilmesi."
        ],
        "tags": [
          "ERP Mimarisi",
          "Clomosy",
          "TRObject",
          "Veritabanı Entegrasyonu"
        ]
      },
      "en": {
        "role": "ERP Software Developer Intern",
        "company": "Atiker Yazılım Veri İşlem A.Ş.",
        "date": "Jan 2025 – Feb 2025",
        "location": "Konya",
        "type": "Internship",
        "bullets": [
          "Software development work on ERP architecture and the digitalization of enterprise business processes.",
          "Built a mobile ERP application with database integration on the Clomosy platform using the TRObject language, managing stock and order processes end to end."
        ],
        "tags": [
          "ERP Architecture",
          "Clomosy",
          "TRObject",
          "Database Integration"
        ]
      }
    }
  ],
  projects: [
    {
      "id": "dexradar",
      "category": "ai",
      "links": [
        {
          "type": "internal"
        }
      ],
      "tags": [
        "ASP.NET Core",
        "React.js",
        "TypeScript",
        "MSSQL",
        "Entra ID",
        "CVSS v3.1"
      ],
      "tr": {
        "title": "DexRadar — Kurumsal Yazılım Güvenliği & Zafiyet Yönetimi",
        "context": "Enterprise • Demir Export",
        "summary": "Çoklu GitHub organizasyon repolarını tarayan, SBOM envanteri çıkaran ve Google OSV API ile CVSS v3.1 risk skorlaması yapan kurumsal güvenlik platformu. Microsoft Entra ID kimlik doğrulama ve NuGet V3 lisans analizi entegre edildi."
      },
      "en": {
        "title": "DexRadar — Enterprise Software Security & Vulnerability Management",
        "context": "Enterprise • Demir Export",
        "summary": "An enterprise security platform that scans repositories across multiple GitHub organizations, builds SBOM inventories and scores risk with CVSS v3.1 through the Google OSV API. Microsoft Entra ID authentication and NuGet V3 license analysis are integrated."
      },
      "categoryLabel": "Enterprise & AI"
    },
    {
      "id": "dex-ai",
      "category": "ai",
      "links": [
        {
          "type": "internal"
        }
      ],
      "tags": [
        ".NET",
        "RAG Architecture",
        "Semantic Search",
        "Prompt Engineering",
        "LLM"
      ],
      "tr": {
        "title": "DEX AI Support — Kurumsal RAG & LLM Destek Asistanı",
        "context": "Enterprise • Demir Export",
        "summary": "Kurumsal dokümanlar ve teknik süreçler üzerinde semantik arama (Semantic Search) ve RAG (Retrieval-Augmented Generation) mimarisiyle çalışan akıllı destek sistemi. Halüsinasyon riskini azaltan kaynak doğrulamalı yanıt altyapısı kurgulandı."
      },
      "en": {
        "title": "DEX AI Support — Enterprise RAG & LLM Support Assistant",
        "context": "Enterprise • Demir Export",
        "summary": "An intelligent support system built on semantic search and a RAG (Retrieval-Augmented Generation) architecture over corporate documents and technical processes. A source-verified answer pipeline was designed to reduce hallucination risk."
      },
      "categoryLabel": "Enterprise & AI"
    },
    {
      "id": "multishop",
      "category": "net",
      "links": [
        {
          "type": "github",
          "url": "https://github.com/ismaildundar42"
        }
      ],
      "tags": [
        "ASP.NET Core",
        "Microservices",
        "Duende IdentityServer",
        "CQRS",
        "Dapper",
        "Redis",
        "RabbitMQ"
      ],
      "tr": {
        "title": "MultiShop — Mikroservis E-Ticaret Mimarisi",
        "context": "Architecture Study • GitHub",
        "summary": "Yüksek ölçeklenebilirlik hedeflenerek tasarlanmış mikroservis tabanlı e-ticaret altyapısı. Duende IdentityServer ile merkezi yetkilendirme, CQRS deseni, Dapper/EF Core hibrit veri erişimi ve Redis/RabbitMQ entegrasyonları uygulandı."
      },
      "en": {
        "title": "MultiShop — Microservice E-Commerce Architecture",
        "context": "Architecture Study • GitHub",
        "summary": "A microservice-based e-commerce backend designed for high scalability. It applies centralized authorization with Duende IdentityServer, the CQRS pattern, hybrid Dapper/EF Core data access and Redis/RabbitMQ integrations."
      },
      "categoryLabel": ".NET & Architecture"
    },
    {
      "id": "bedelli",
      "category": "web",
      "links": [
        {
          "type": "external",
          "url": "https://www.bedelliplatformu.com"
        }
      ],
      "tags": [
        "ASP.NET Core MVC",
        "SignalR",
        "MSSQL",
        "Linux Ubuntu VPS",
        "REST API"
      ],
      "tr": {
        "title": "Bedelli Platformu (bedelliplatformu.com)",
        "context": "Live Production",
        "summary": "Bedelli askerlik sürecindeki adaylar için rehberlik ve celp dönemi bazlı gerçek zamanlı sohbet sunan topluluk platformu. SignalR ile anlık mesajlaşma altyapısı kurularak Linux Ubuntu VPS üzerinde yayına alındı."
      },
      "en": {
        "title": "Bedelli Platformu (bedelliplatformu.com)",
        "context": "Live Production",
        "summary": "A community platform offering guidance and call-up-period-based real-time chat for candidates going through paid military service. Real-time messaging was built with SignalR and the app was deployed to a Linux Ubuntu VPS."
      },
      "categoryLabel": "Web & Mobile"
    }
  ],
  stack: [
    {
      "tr": {
        "title": "Backend & Mimari"
      },
      "en": {
        "title": "Backend & Architecture"
      },
      "items": [
        "C#",
        ".NET / ASP.NET Core",
        "ASP.NET Core MVC",
        "RESTful Web API",
        "Entity Framework Core",
        "LINQ",
        "Clean Architecture",
        "CQRS",
        "Identity / JWT / RBAC",
        "SignalR"
      ]
    },
    {
      "tr": {
        "title": "Veritabanı & Altyapı"
      },
      "en": {
        "title": "Database & Infrastructure"
      },
      "items": [
        "Microsoft SQL Server",
        "PostgreSQL",
        "Dapper",
        "Redis",
        "Docker",
        "Azure",
        "Linux (Ubuntu VPS)",
        "Git / GitHub"
      ]
    },
    {
      "tr": {
        "title": "Frontend & Mobil"
      },
      "en": {
        "title": "Frontend & Mobile"
      },
      "items": [
        "React.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "HTML5 / CSS3",
        "Flutter",
        "Clomosy / TRObject"
      ]
    },
    {
      "tr": {
        "title": "Yapay Zekâ & Ar-Ge"
      },
      "en": {
        "title": "AI & Engineering Practices"
      },
      "items": [
        "RAG & Semantic Search",
        "Prompt Engineering",
        "LLM Integration",
        "AI-Assisted Development",
        "Deep Learning Basics"
      ]
    }
  ],
  education: [
    {
      "logo": "assets/logos/gazi.png",
      "tr": {
        "institution": "Gazi Üniversitesi",
        "degree": "Bilgisayar Mühendisliği (Lisans)",
        "date": "2022 – 2026",
        "gpa": "GANO: 3.25",
        "note": "Lisans Eğitimi • Ankara"
      },
      "en": {
        "institution": "Gazi University",
        "degree": "B.Sc. in Computer Engineering",
        "date": "2022 – 2026",
        "gpa": "GPA: 3.25",
        "note": "Undergraduate Degree • Ankara"
      }
    }
  ]
};
