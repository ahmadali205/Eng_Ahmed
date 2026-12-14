// =============================================================
//  SITE CONTENT — edit this file to update the website.
//  Every text has an English (en) and Arabic (ar) version.
//  Source of truth: the latest CV (CV - Ahmed A Nahmani - 2027.pdf).
// =============================================================

// Contact details and files (same in both languages)
export const contact = {
  email: 'engahdnhmani@gmail.com',
  // WhatsApp number in international format, digits only for the link
  whatsappDisplay: '+966 53 290 4070',
  whatsappNumber: '966532904070',
  linkedin: 'https://www.linkedin.com/in/ahmad-ali-8b9111278',
};

// CV download (PDF exported from the latest Word CV)
export const cv = {
  file: 'cv/Ahmed-Ali-CV.pdf',
  available: true,
};

// Profile photo (hero) and work photo (About section), stored in public/images/.
export const photo = 'images/profile.jpg';
export const workPhoto = 'images/at-work.jpg';

export const yearsOfExperience = '9+';

// Published website address (encoded in the QR code). If it changes,
// regenerate the QR: python3 scripts/make_qr.py <new-url>
export const siteUrl = 'https://ahmadali205.github.io/Eng_Ahmed/';
export const qr = {
  png: 'qr/portfolio-qr.png',
  svg: 'qr/portfolio-qr.svg',
};

// Career bars on the timeline: [start, end] in years (month / 12).
// end: null means "present".
export const careerRanges = {
  current: [2024 + 11 / 12, null],
  cm: [2022 + 10 / 12, 2024 + 5 / 12],
  site: [2019 + 3 / 12, 2021 + 7 / 12],
  civil: [2016 + 1 / 12, 2019 + 1 / 12],
};

export const content = {
  en: {
    meta: {
      langLabel: 'العربية',
      langSwitchAria: 'Switch to Arabic',
    },
    nav: {
      about: 'About',
      experience: 'Experience',
      expertise: 'Expertise',
      skills: 'Skills',
      projects: 'Projects',
      controls: 'Project Controls',
      tool: 'Free Tool',
      contact: 'Contact',
      menu: 'Menu',
    },
    hero: {
      name: 'Ahmed Ali',
      nowLabel: 'Now',
      now: 'Technical Office Engineer · LEVELs Co., Jeddah',
      titles: ['Technical Office', 'Planning & Scheduling', 'Cost Control', 'Quantity Surveying', 'Claims & VOs'],
      statement: 'I turn drawings, quantities and schedules into decisions that keep construction projects on time, on budget and contractually protected.',
      intro:
        'Civil engineer with 9+ years on building and infrastructure projects in Saudi Arabia and Yemen, from site execution and construction management to the technical office of a residential towers developer in Jeddah.',
      downloadCv: 'Download CV',
      contactMe: 'Contact Me',
      photoPlaceholder: 'Profile photo',
      location: 'Jeddah, Saudi Arabia',
    },
    stats: [
      { value: '9+', label: 'Years in construction' },
      { value: '90+', label: 'Heavy equipment units managed at NEOM' },
      { value: '120', label: 'Staff coordinated on site' },
    ],
    about: {
      eyebrow: 'About Me',
      title: 'An engineer who has worked every side of a project',
      summary: [
        'I am a civil engineer with more than nine years on building and infrastructure projects in Saudi Arabia and Yemen. I started on site checking formwork, reinforcement and concrete pours, ran sites as a site manager, and managed earthworks for NEOM International Airport as a construction manager with more than 90 heavy equipment units and around 120 staff.',
        "Today I am a Technical Office Engineer at LEVELs Co. in Jeddah, working on Al-Lu'lu Towers in North Obhur and Al-Morjan Residential Compound and covering shop drawings, quantities, subcontractor invoices, claims and variation orders, Primavera P6 schedules, Power BI reports, cash flow and cost control.",
        'Because I have built what I now plan and price, my schedules are realistic, my quantities are checked against the drawings and the site, and my reports give management a clear answer, not just numbers.',
      ],
      yearsLabel: 'Years of experience',
      workPhotoAlt: 'Ahmed Ali in the technical office with a Primavera P6 schedule on screen',
      strengthsTitle: 'Core strengths',
      strengths: [
        'Planning & scheduling (Primavera P6)',
        'Cost control, cash flow & KPIs',
        'Shop drawings & document control',
        'Quantity surveying, BOQ & invoices',
        'Time & cost claims, variation orders',
        'Site execution & team leadership',
      ],
      credentials: [
        { icon: 'bi-mortarboard', label: 'Education', value: "B.Sc. Civil Engineering, Sana'a University (2010 – 2015)" },
        { icon: 'bi-award', label: 'Certification', value: 'PMP, in preparation' },
        { icon: 'bi-translate', label: 'Languages', value: 'Arabic (native), English' },
      ],
    },
    experience: {
      eyebrow: 'Professional Experience',
      title: 'Career timeline',
      hint: 'Select a role to see what I delivered.',
      present: 'Present',
      projectsLabel: 'Projects',
      items: [
        {
          id: 'current',
          role: 'Technical Office Engineer',
          company: 'LEVELs Co.',
          dates: 'Dec 2024 – Present',
          context: 'Residential towers & compounds, Jeddah',
          current: true,
          projects: [
            { name: "Al-Lu'lu Towers, North Obhur, Jeddah" },
            { name: 'Al-Morjan Residential Compound, Jeddah' },
          ],
          points: [
            'Prepared concrete-dimension and masonry shop drawings for the towers and contributed to the structural drawing set.',
            'Quantity take-off for contractual and executed architectural and structural works; prepared subcontractor progress invoices and contributed to the BOQ.',
            'Prepared time and cost claims and variation orders with delay analysis and full supporting documents.',
            'Built and updated Primavera P6 schedules tracked against the baseline; issued weekly and monthly reports and Power BI dashboards.',
            'Prepared the project cash flow, contributed to the procurement plan, and tracked cost control reports and KPIs.',
          ],
        },
        {
          id: 'cm',
          role: 'Construction Manager',
          company: 'Asaico Emtyas Contracting (subcontractor to SAJCO)',
          dates: 'Nov 2022 – May 2024',
          context: 'NEOM International Airport · Earthworks & infrastructure',
          points: [
            'Managed excavation, backfilling and levelling to the design elevations.',
            'Responsible for the productivity of more than 90 heavy equipment units and around 120 staff.',
            'Handled quantity surveying, cost control, scheduling and site organisation.',
          ],
        },
        {
          id: 'site',
          role: 'Site Manager',
          company: 'Yemeni Economic Corporation',
          dates: 'Apr 2019 – Jul 2021',
          context: 'Building construction, Yemen',
          points: [
            'Ran and monitored all site works, from rough and finishing works to MEP.',
            'Quantity surveying, procurement, cost control, scheduling and site organisation.',
            'Prepared shop drawings to keep execution aligned with the structural design.',
          ],
        },
        {
          id: 'civil',
          role: 'Civil Engineer',
          company: 'Yemeni Economic Corporation',
          dates: 'Feb 2016 – Jan 2019',
          context: 'Malls in Taiz and Amran · about USD 2M',
          points: [
            'Mixed-use malls with residential, commercial and social facilities, with a total cost of about USD 2 million.',
            'Checked formwork, reinforcement and concrete pours against the structural design.',
            'Prepared periodic reports on cost versus output per production unit, including the central concrete plant.',
          ],
        },
      ],
    },
    responsibilities: {
      eyebrow: 'What I Deliver',
      title: "The technical office work behind a project's numbers",
      groups: [
        {
          icon: 'bi-rulers',
          title: 'Shop drawings',
          items: [
            'Concrete-dimension and masonry shop drawings for the towers, plus input to the structural drawing set.',
          ],
        },
        {
          icon: 'bi-calculator',
          title: 'Quantities, BOQ & payments',
          items: [
            'Quantity take-off for contractual and executed architectural and structural works.',
            'Subcontractor progress invoices based on verified executed works and quantities.',
            'Preparing and reviewing the project Bill of Quantities.',
          ],
        },
        {
          icon: 'bi-file-earmark-text',
          title: 'Claims & variation orders',
          items: [
            "Time and cost claims and variation orders with delay analysis and full supporting documents, to protect the project's contractual rights.",
          ],
        },
        {
          icon: 'bi-calendar3-range',
          title: 'Planning, reporting & procurement',
          items: [
            'Primavera P6 schedules: linking activities and tracking progress against the baseline.',
            'Weekly and monthly reports and Power BI dashboards on progress and percent complete.',
            'Procurement plan that aligns material needs and delivery dates with the schedule.',
          ],
        },
        {
          icon: 'bi-cash-coin',
          title: 'Cash flow, cost control & KPIs',
          items: [
            'Project cash flow forecasting funding needs against execution phases and commitments, with site and procurement teams.',
            'Cost control reports and KPI tracking, analysing variances to strengthen financial control.',
          ],
        },
      ],
    },
    expertise: {
      eyebrow: 'Core Expertise',
      title: 'Six disciplines, one view of the project',
      items: [
        { icon: 'bi-diagram-3', title: 'Planning & Scheduling', text: 'Primavera P6 schedules with linked activities and progress tracked against targets.' },
        { icon: 'bi-graph-down-arrow', title: 'Cost Control', text: 'Cash flow, cost reports and KPIs that show variances early enough to act.' },
        { icon: 'bi-folder2-open', title: 'Technical Office', text: 'Shop drawings and document control that keep design, consultant and site aligned.' },
        { icon: 'bi-clipboard-data', title: 'Quantity Surveying', text: 'Take-offs, BOQ and subcontractor invoices built on verified quantities.' },
        { icon: 'bi-shield-check', title: 'Claims & Variations', text: 'Time and cost claims with delay analysis and the documents to support them.' },
        { icon: 'bi-cone-striped', title: 'Construction Management', text: 'Site execution, heavy equipment and large teams, from building works to airport earthworks.' },
      ],
    },
    skills: {
      eyebrow: 'Technical Skills',
      title: 'Software and engineering competencies',
      note: 'Dots show which work areas each skill supports.',
      areas: { plan: 'Planning', cost: 'Cost', design: 'Drawings', report: 'Reporting' },
      groups: [
        {
          title: 'Software',
          items: [
            { icon: 'bi-calendar-week', name: 'Primavera P6', desc: 'Project planning & scheduling', areas: ['plan', 'report'] },
            { icon: 'bi-file-earmark-spreadsheet', name: 'Microsoft Excel (advanced)', desc: 'Quantities, invoices, cash flow & cost reports', areas: ['cost', 'report', 'plan'] },
            { icon: 'bi-bar-chart-line', name: 'Power BI', desc: 'Data analysis & progress dashboards', areas: ['report', 'cost'] },
            { icon: 'bi-vector-pen', name: 'AutoCAD Architecture', desc: 'Architectural & masonry shop drawings', areas: ['design'] },
            { icon: 'bi-bricks', name: 'AutoCAD', desc: 'Concrete-dimension & structural details', areas: ['design'] },
          ],
        },
        {
          title: 'Engineering & controls',
          items: [
            { icon: 'bi-list-check', name: 'Quantity Surveying & BOQ', desc: 'Take-offs, BOQ and invoices', areas: ['cost'] },
            { icon: 'bi-speedometer2', name: 'Cost Control, Cash Flow & KPIs', desc: 'Budget vs actual, forecasts, variances', areas: ['cost', 'plan', 'report'] },
            { icon: 'bi-file-earmark-text', name: 'Claims & Variation Orders', desc: 'Delay analysis and documentation', areas: ['cost', 'plan', 'report'] },
            { icon: 'bi-folder-check', name: 'Shop Drawings & Document Control', desc: 'Submittals, approvals and logs', areas: ['design', 'report'] },
            { icon: 'bi-box-seam', name: 'Procurement Planning', desc: 'Material needs tied to the schedule', areas: ['plan'] },
            { icon: 'bi-award', name: 'PMP', desc: 'In preparation', areas: ['plan', 'cost', 'report'] },
          ],
        },
      ],
    },
    projects: {
      eyebrow: 'Featured Projects',
      title: 'Projects I have worked on',
      roleLabel: 'My role',
      gallery: 'View renders',
      close: 'Close',
      prev: 'Previous image',
      next: 'Next image',
      items: [
        {
          id: 'lulu',
          name: "Al-Lu'lu Towers",
          location: 'North Obhur, Jeddah',
          role: 'Technical office · planning & cost',
          text: 'Residential towers: shop drawings, quantities, subcontractor invoices, claims, the Primavera P6 baseline schedule (pages in the gallery), cash flow and cost control.',
          icon: 'bi-buildings',
          images: ['images/projects/towers-1.jpg', 'images/projects/towers-2.jpg', 'images/projects/towers-3.jpg', 'images/projects/towers-4.jpg', 'images/projects/towers-5.jpg', 'images/projects/lulu-structure-1.jpg', 'images/projects/lulu-structure-2.jpg', 'images/projects/lulu-structure-3.jpg', 'images/projects/lulu-schedule-1.jpg', 'images/projects/lulu-schedule-2.jpg', 'images/projects/lulu-schedule-3.jpg', 'images/projects/lulu-schedule-4.jpg'],
        },
        {
          id: 'morjan',
          name: 'Al-Morjan Residential Compound',
          location: 'Jeddah, Saudi Arabia',
          role: 'Technical office · planning & cost',
          text: 'Residential compound for LEVELs Co.: shop drawings (a typical floor block-work layout is in the gallery), schedules, quantities, invoices and cost reporting.',
          icon: 'bi-houses',
          images: ['images/projects/morjan-1.jpg', 'images/projects/morjan-night-pour-1.jpg', 'images/projects/morjan-night-pour-2.jpg', 'images/projects/morjan-structure.jpg', 'images/projects/morjan-site-rebar.jpg', 'images/projects/morjan-shopdrawing-1.jpg', 'images/projects/morjan-shopdrawing-2.jpg'],
        },
        {
          id: 'neom',
          name: 'NEOM International Airport',
          location: 'NEOM, Saudi Arabia',
          role: 'Construction Manager · earthworks',
          text: 'Excavation, backfilling and levelling to design elevations with more than 90 heavy equipment units and about 120 staff.',
          icon: 'bi-airplane',
          images: [],
        },
      ],
    },
    field: {
      eyebrow: 'On Site',
      title: 'Where the numbers come from',
      text: 'I check what I plan and price: reinforcement before casting, concrete tests, night pours and progress on the floors, then back to the office to report it.',
      items: [
        { img: 'site-night-raft', caption: 'Night shift on the raft reinforcement' },
        { img: 'site-rebar-check', caption: 'Checking reinforcement and dowels before casting' },
        { img: 'lulu-site-upper-floor', caption: "On the upper floors, Al-Lu'lu Towers" },
        { img: 'site-slump-test', caption: 'Concrete slump test and sampling' },
        { img: 'morjan-night-pour-1', caption: 'Night concrete pour, Al-Morjan' },
        { img: 'site-frame', caption: 'Structural frame in progress' },
        { img: 'site-night-works', caption: 'Raft works under lights' },
        { img: 'office-dashboards', caption: 'Technical office: progress dashboards' },
        { img: 'office-desk', caption: 'Technical office' },
        { img: 'team', caption: 'With the project team' },
      ],
    },
    controls: {
      eyebrow: 'Project Controls',
      title: 'How I keep a project measurable',
      text: 'Every report I prepare connects time, cost and procurement, so management sees one consistent picture of where the project stands.',
      chartCaption: 'Illustrative S-curve: planned vs actual progress. Not data from any project.',
      planned: 'Planned',
      actual: 'Actual',
      dataDate: 'Data date',
      toolTitle: 'Project Health Check',
      toolText: 'Enter five numbers from your latest report and see in seconds whether your project is late or over budget, when it will finish and what it will cost.',
      toolCta: 'Try the free tool',
      items: [
        { icon: 'bi-calendar-week', title: 'Primavera P6', text: 'Building and maintaining the project schedule.' },
        { icon: 'bi-layers', title: 'Baseline & updated schedules', text: 'Approved baselines, periodic updates and variance tracking.' },
        { icon: 'bi-speedometer2', title: 'EVM & performance monitoring', text: 'Earned value, SPI and CPI to measure progress honestly.' },
        { icon: 'bi-graph-up-arrow', title: 'Cost forecasting', text: 'Estimate at completion and cost trends.' },
        { icon: 'bi-box-seam', title: 'Procurement tracking', text: 'Long-lead items and deliveries tied to activities.' },
        { icon: 'bi-cash-stack', title: 'Cash flow', text: 'Planned vs actual cash in and out.' },
        { icon: 'bi-activity', title: 'S-curve reporting', text: 'Cumulative progress curves for weekly and monthly reports.' },
      ],
    },
    cv: {
      eyebrow: 'Curriculum Vitae',
      title: 'Download my full CV',
      text: 'A complete record of my roles, projects, education and training in PDF format.',
      button: 'Download CV (PDF)',
      missingTitle: 'CV file not uploaded yet',
      missingText: 'Add the PDF to public/cv/Ahmed-Ali-CV.pdf and set cv.available to true in src/content/profile.js.',
    },
    contact: {
      eyebrow: 'Contact',
      title: "Let's talk about your next project",
      text: 'Open to planning, cost control, technical office and project management opportunities in Saudi Arabia.',
      email: 'Email',
      whatsapp: 'WhatsApp',
      linkedin: 'LinkedIn',
      linkedinMissing: '[LinkedIn profile URL]',
      location: 'Location',
      locationValue: 'Saudi Arabia',
      copy: 'Copy',
      copied: 'Copied',
      form: {
        title: 'Send a message',
        name: 'Your name',
        email: 'Your email',
        company: 'Company (optional)',
        message: 'Message',
        submit: 'Open in email app',
        note: 'This site has no server. The button opens your own email app with the message filled in; nothing is sent until you press send there.',
        required: 'Please fill in your name, email and message.',
        opened: 'Your email app should open with the message ready to send.',
      },
    },
    qr: {
      eyebrow: 'Portfolio QR Code',
      title: 'Scan to open this site',
      alt: 'QR code that opens Ahmed Ali’s portfolio website',
      png: 'Download QR (PNG)',
      svg: 'Download SVG',
      share: 'Share',
      copy: 'Copy link',
      copied: 'Link copied',
      shareFallback: 'Sharing is not available here, so the link was copied instead.',
    },
    footer: {
      rights: 'All rights reserved.',
      top: 'Back to top',
      tagline: 'Civil Engineer · Technical Office · Planning & Cost',
    },
  },

  ar: {
    meta: {
      langLabel: 'English',
      langSwitchAria: 'التبديل إلى الإنجليزية',
    },
    nav: {
      about: 'نبذة',
      experience: 'الخبرات',
      expertise: 'التخصصات',
      skills: 'المهارات',
      projects: 'المشاريع',
      controls: 'ضبط المشاريع',
      tool: 'أداة مجانية',
      contact: 'تواصل',
      menu: 'القائمة',
    },
    hero: {
      name: 'أحمد علي',
      nowLabel: 'حاليًا',
      now: 'مهندس مكتب فني · شركة LEVELs، جدة',
      titles: ['المكتب الفني', 'التخطيط والجدولة', 'ضبط التكاليف', 'حصر الكميات', 'المطالبات وأوامر التغيير'],
      statement: 'أحوّل المخططات والكميات والجداول الزمنية إلى قرارات تُبقي المشروع ضمن الوقت والميزانية وتحفظ حقوقه التعاقدية.',
      intro:
        'مهندس مدني بخبرة تزيد على 9 سنوات في مشاريع المباني والبنية التحتية في السعودية واليمن، من التنفيذ في الموقع وإدارة الإنشاءات إلى المكتب الفني لدى مطوّر أبراج سكنية في جدة.',
      downloadCv: 'تحميل السيرة الذاتية',
      contactMe: 'تواصل معي',
      photoPlaceholder: 'الصورة الشخصية',
      location: 'جدة، المملكة العربية السعودية',
    },
    stats: [
      { value: '9+', label: 'سنوات في قطاع الإنشاءات' },
      { value: '90+', label: 'معدة ثقيلة أدرتها في نيوم' },
      { value: '120', label: 'موظفًا نسّقت عملهم في الموقع' },
    ],
    about: {
      eyebrow: 'نبذة عني',
      title: 'مهندس عمل على كل جوانب المشروع',
      summary: [
        'مهندس مدني بخبرة تزيد على تسع سنوات في مشاريع المباني والبنية التحتية في السعودية واليمن. بدأت في الموقع بمراجعة الشدات والتسليح وصب الخرسانة، ثم أدرت المواقع كمدير موقع، وأدرت أعمال الحفر والردم في مطار نيوم الدولي كمدير إنشاءات مسؤول عن أكثر من 90 معدة ثقيلة ونحو 120 موظفًا.',
        'أعمل اليوم مهندس مكتب فني في شركة LEVELs بجدة على مشروعي أبراج اللؤلؤ في أبحر الشمالية ومجمع المرجان السكني، وأتولى المخططات التنفيذية وحصر الكميات ومستخلصات مقاولي الباطن والمطالبات وأوامر التغيير وجداول Primavera P6 وتقارير Power BI والتدفق النقدي وضبط التكاليف.',
        'ولأنني نفّذت بيدي ما أخطط له وأسعّره اليوم، تأتي جداولي واقعية، وكمياتي مطابقة للمخططات والموقع، وتقاريري تعطي الإدارة إجابة واضحة لا مجرد أرقام.',
      ],
      yearsLabel: 'سنوات الخبرة',
      workPhotoAlt: 'أحمد علي في المكتب الفني وأمامه جدول زمني على Primavera P6',
      strengthsTitle: 'نقاط القوة الأساسية',
      strengths: [
        'التخطيط والجدولة (Primavera P6)',
        'ضبط التكاليف والتدفق النقدي ومؤشرات الأداء',
        'المخططات التنفيذية وإدارة الوثائق',
        'حصر الكميات وجداولها والمستخلصات',
        'مطالبات الوقت والتكلفة وأوامر التغيير',
        'التنفيذ في الموقع وقيادة الفرق',
      ],
      credentials: [
        { icon: 'bi-mortarboard', label: 'التعليم', value: 'بكالوريوس الهندسة المدنية، جامعة صنعاء (2010 – 2015)' },
        { icon: 'bi-award', label: 'الشهادات', value: 'PMP، قيد التحضير' },
        { icon: 'bi-translate', label: 'اللغات', value: 'العربية (اللغة الأم)، الإنجليزية' },
      ],
    },
    experience: {
      eyebrow: 'الخبرات المهنية',
      title: 'المسار المهني',
      hint: 'اختر وظيفة لعرض ما أنجزته فيها.',
      present: 'حتى الآن',
      projectsLabel: 'المشاريع',
      items: [
        {
          id: 'current',
          role: 'مهندس مكتب فني',
          company: 'شركة LEVELs',
          dates: 'ديسمبر 2024 – حتى الآن',
          context: 'أبراج ومجمعات سكنية، جدة',
          current: true,
          projects: [
            { name: 'أبراج اللؤلؤ، أبحر الشمالية، جدة' },
            { name: 'مجمع المرجان السكني، جدة' },
          ],
          points: [
            'إعداد مخططات أبعاد الخرسانة والبلوك التنفيذية للأبراج، والمساهمة في المخططات الإنشائية.',
            'حصر الكميات التعاقدية والمنفذة للأعمال المعمارية والإنشائية، وإعداد مستخلصات مقاولي الباطن، والمساهمة في جداول الكميات.',
            'إعداد مطالبات الوقت والتكلفة وأوامر التغيير مع تحليل التأخير والمستندات الداعمة كاملة.',
            'إعداد جداول Primavera P6 وتحديثها ومتابعتها مقابل الخطة الأساسية، وإصدار التقارير الأسبوعية والشهرية ولوحات Power BI.',
            'إعداد التدفق النقدي للمشروع، والمساهمة في خطة المشتريات، ومتابعة تقارير ضبط التكاليف ومؤشرات الأداء.',
          ],
        },
        {
          id: 'cm',
          role: 'مدير إنشاءات',
          company: 'أسايكو امتياز للمقاولات (مقاول باطن لدى ساجكو)',
          dates: 'نوفمبر 2022 – مايو 2024',
          context: 'مطار نيوم الدولي · أعمال الحفر والبنية التحتية',
          points: [
            'إدارة أعمال الحفر والردم والتسوية وفق مناسيب التصميم.',
            'المسؤولية عن إنتاجية أكثر من 90 معدة ثقيلة ونحو 120 موظفًا.',
            'حصر الكميات وضبط التكاليف والجدولة وتنظيم الموقع.',
          ],
        },
        {
          id: 'site',
          role: 'مدير موقع',
          company: 'المؤسسة الاقتصادية اليمنية',
          dates: 'أبريل 2019 – يوليو 2021',
          context: 'إنشاء المباني، اليمن',
          points: [
            'إدارة ومتابعة جميع أعمال الموقع من الأعمال الإنشائية والتشطيبات إلى الأعمال الكهروميكانيكية.',
            'حصر الكميات والمشتريات وضبط التكاليف والجدولة وتنظيم الموقع.',
            'إعداد المخططات التنفيذية لضمان مطابقة التنفيذ للتصميم الإنشائي.',
          ],
        },
        {
          id: 'civil',
          role: 'مهندس مدني',
          company: 'المؤسسة الاقتصادية اليمنية',
          dates: 'فبراير 2016 – يناير 2019',
          context: 'مولات في تعز وعمران · نحو 2 مليون دولار',
          points: [
            'مولات متعددة الاستخدام تضم مرافق سكنية وتجارية واجتماعية، بتكلفة إجمالية تقارب 2 مليون دولار.',
            'مراجعة الشدات وحديد التسليح وصب الخرسانة وفق التصميم الإنشائي.',
            'إعداد تقارير دورية عن التكلفة مقابل الإنتاج لكل وحدة إنتاجية، ومنها مصنع الخرسانة المركزي.',
          ],
        },
      ],
    },
    responsibilities: {
      eyebrow: 'ما أقدّمه',
      title: 'عمل المكتب الفني الذي تقوم عليه أرقام المشروع',
      groups: [
        {
          icon: 'bi-rulers',
          title: 'المخططات التنفيذية',
          items: [
            'مخططات أبعاد الخرسانة والبلوك التنفيذية للأبراج، والمساهمة في المخططات الإنشائية.',
          ],
        },
        {
          icon: 'bi-calculator',
          title: 'الكميات والمستخلصات',
          items: [
            'حصر الكميات التعاقدية والمنفذة للأعمال المعمارية والإنشائية.',
            'مستخلصات مقاولي الباطن بناءً على الأعمال والكميات المنفذة بعد التحقق منها.',
            'إعداد جداول كميات المشروع ومراجعتها.',
          ],
        },
        {
          icon: 'bi-file-earmark-text',
          title: 'المطالبات وأوامر التغيير',
          items: [
            'مطالبات الوقت والتكلفة وأوامر التغيير مع تحليل التأخير والمستندات الداعمة، لحماية الحقوق التعاقدية للمشروع.',
          ],
        },
        {
          icon: 'bi-calendar3-range',
          title: 'التخطيط والتقارير والمشتريات',
          items: [
            'جداول Primavera P6 بربط الأنشطة ومتابعة التقدم مقابل الخطة الأساسية.',
            'تقارير أسبوعية وشهرية ولوحات Power BI عن التقدم ونسب الإنجاز.',
            'خطة مشتريات تربط احتياجات المواد ومواعيد التوريد بالجدول الزمني.',
          ],
        },
        {
          icon: 'bi-cash-coin',
          title: 'التدفق النقدي وضبط التكاليف',
          items: [
            'تدفق نقدي يتوقع احتياجات التمويل مقابل مراحل التنفيذ والالتزامات، بالتنسيق مع فرق الموقع والمشتريات.',
            'تقارير ضبط التكاليف ومتابعة مؤشرات الأداء وتحليل الانحرافات لتعزيز الرقابة المالية.',
          ],
        },
      ],
    },
    expertise: {
      eyebrow: 'التخصصات الأساسية',
      title: 'ستة تخصصات في رؤية واحدة للمشروع',
      items: [
        { icon: 'bi-diagram-3', title: 'التخطيط والجدولة', text: 'جداول Primavera P6 بأنشطة مترابطة وتقدم يُقاس مقابل المستهدف.' },
        { icon: 'bi-graph-down-arrow', title: 'ضبط التكاليف', text: 'تدفق نقدي وتقارير تكاليف ومؤشرات أداء تكشف الانحراف مبكرًا.' },
        { icon: 'bi-folder2-open', title: 'المكتب الفني', text: 'مخططات تنفيذية وإدارة وثائق تُبقي التصميم والاستشاري والموقع على خط واحد.' },
        { icon: 'bi-clipboard-data', title: 'حصر الكميات', text: 'حصر وجداول كميات ومستخلصات مبنية على كميات متحقق منها.' },
        { icon: 'bi-shield-check', title: 'المطالبات والتغييرات', text: 'مطالبات وقت وتكلفة مع تحليل التأخير والمستندات التي تثبتها.' },
        { icon: 'bi-cone-striped', title: 'إدارة الإنشاءات', text: 'تنفيذ في الموقع ومعدات ثقيلة وفرق كبيرة، من المباني إلى أعمال حفر المطارات.' },
      ],
    },
    skills: {
      eyebrow: 'المهارات التقنية',
      title: 'البرامج والكفاءات الهندسية',
      note: 'النقاط توضح مجالات العمل التي تخدمها كل مهارة.',
      areas: { plan: 'التخطيط', cost: 'التكاليف', design: 'المخططات', report: 'التقارير' },
      groups: [
        {
          title: 'البرامج',
          items: [
            { icon: 'bi-calendar-week', name: 'Primavera P6', desc: 'تخطيط وجدولة المشاريع', areas: ['plan', 'report'] },
            { icon: 'bi-file-earmark-spreadsheet', name: 'Microsoft Excel (متقدم)', desc: 'الكميات والمستخلصات والتدفق النقدي وتقارير التكاليف', areas: ['cost', 'report', 'plan'] },
            { icon: 'bi-bar-chart-line', name: 'Power BI', desc: 'تحليل البيانات ولوحات متابعة التقدم', areas: ['report', 'cost'] },
            { icon: 'bi-vector-pen', name: 'AutoCAD Architecture', desc: 'المخططات التنفيذية المعمارية والبلوك', areas: ['design'] },
            { icon: 'bi-bricks', name: 'AutoCAD', desc: 'أبعاد الخرسانة والتفاصيل الإنشائية', areas: ['design'] },
          ],
        },
        {
          title: 'الهندسة وضبط المشاريع',
          items: [
            { icon: 'bi-list-check', name: 'حصر الكميات وجداولها', desc: 'الحصر وجداول الكميات والمستخلصات', areas: ['cost'] },
            { icon: 'bi-speedometer2', name: 'ضبط التكاليف والتدفق النقدي ومؤشرات الأداء', desc: 'الميزانية مقابل الفعلي والتوقعات والانحرافات', areas: ['cost', 'plan', 'report'] },
            { icon: 'bi-file-earmark-text', name: 'المطالبات وأوامر التغيير', desc: 'تحليل التأخير والتوثيق', areas: ['cost', 'plan', 'report'] },
            { icon: 'bi-folder-check', name: 'المخططات التنفيذية وإدارة الوثائق', desc: 'التقديمات والاعتمادات والسجلات', areas: ['design', 'report'] },
            { icon: 'bi-box-seam', name: 'تخطيط المشتريات', desc: 'احتياجات المواد مرتبطة بالجدول الزمني', areas: ['plan'] },
            { icon: 'bi-award', name: 'PMP', desc: 'قيد التحضير', areas: ['plan', 'cost', 'report'] },
          ],
        },
      ],
    },
    projects: {
      eyebrow: 'مشاريع مختارة',
      title: 'مشاريع عملت عليها',
      roleLabel: 'دوري',
      gallery: 'عرض الصور',
      close: 'إغلاق',
      prev: 'الصورة السابقة',
      next: 'الصورة التالية',
      items: [
        {
          id: 'lulu',
          name: 'أبراج اللؤلؤ',
          location: 'أبحر الشمالية، جدة',
          role: 'المكتب الفني · التخطيط والتكاليف',
          text: 'أبراج سكنية: مخططات تنفيذية، وحصر كميات، ومستخلصات مقاولي الباطن، ومطالبات، والجدول الزمني الأساسي على Primavera P6 (صفحات منه في المعرض)، وتدفق نقدي وضبط تكاليف.',
          icon: 'bi-buildings',
          images: ['images/projects/towers-1.jpg', 'images/projects/towers-2.jpg', 'images/projects/towers-3.jpg', 'images/projects/towers-4.jpg', 'images/projects/towers-5.jpg', 'images/projects/lulu-structure-1.jpg', 'images/projects/lulu-structure-2.jpg', 'images/projects/lulu-structure-3.jpg', 'images/projects/lulu-schedule-1.jpg', 'images/projects/lulu-schedule-2.jpg', 'images/projects/lulu-schedule-3.jpg', 'images/projects/lulu-schedule-4.jpg'],
        },
        {
          id: 'morjan',
          name: 'مجمع المرجان السكني',
          location: 'جدة، المملكة العربية السعودية',
          role: 'المكتب الفني · التخطيط والتكاليف',
          text: 'مجمع سكني لشركة LEVELs: مخططات تنفيذية (مخطط توزيع البلوك لدور متكرر في المعرض) وجداول زمنية وحصر كميات ومستخلصات وتقارير تكاليف.',
          icon: 'bi-houses',
          images: ['images/projects/morjan-1.jpg', 'images/projects/morjan-night-pour-1.jpg', 'images/projects/morjan-night-pour-2.jpg', 'images/projects/morjan-structure.jpg', 'images/projects/morjan-site-rebar.jpg', 'images/projects/morjan-shopdrawing-1.jpg', 'images/projects/morjan-shopdrawing-2.jpg'],
        },
        {
          id: 'neom',
          name: 'مطار نيوم الدولي',
          location: 'نيوم، المملكة العربية السعودية',
          role: 'مدير إنشاءات · أعمال الحفر',
          text: 'الحفر والردم والتسوية وفق مناسيب التصميم، بأكثر من 90 معدة ثقيلة ونحو 120 موظفًا.',
          icon: 'bi-airplane',
          images: [],
        },
      ],
    },
    field: {
      eyebrow: 'من الموقع',
      title: 'من هنا تأتي الأرقام',
      text: 'أتابع بنفسي ما أخطط له وأسعّره: التسليح قبل الصب، واختبارات الخرسانة، والصب الليلي، وتقدم الأدوار، ثم أعود إلى المكتب لأحوّل ذلك إلى تقارير.',
      items: [
        { img: 'site-night-raft', caption: 'وردية ليلية على تسليح اللبشة' },
        { img: 'site-rebar-check', caption: 'مراجعة التسليح والأشاير قبل الصب' },
        { img: 'lulu-site-upper-floor', caption: 'في الأدوار العليا، أبراج اللؤلؤ' },
        { img: 'site-slump-test', caption: 'اختبار هبوط الخرسانة وأخذ العينات' },
        { img: 'morjan-night-pour-1', caption: 'صب خرسانة ليلي، المرجان' },
        { img: 'site-frame', caption: 'الهيكل الإنشائي أثناء التنفيذ' },
        { img: 'site-night-works', caption: 'أعمال اللبشة تحت الإضاءة الليلية' },
        { img: 'office-dashboards', caption: 'المكتب الفني: لوحات متابعة التقدم' },
        { img: 'office-desk', caption: 'المكتب الفني' },
        { img: 'team', caption: 'مع فريق المشروع' },
      ],
    },
    controls: {
      eyebrow: 'ضبط المشاريع',
      title: 'كيف أجعل المشروع قابلًا للقياس',
      text: 'كل تقرير أعدّه يربط الوقت والتكلفة والمشتريات، لترى الإدارة صورة واحدة متسقة لموقف المشروع.',
      chartCaption: 'منحنى S توضيحي: التقدم المخطط مقابل الفعلي. ليس بيانات من أي مشروع.',
      planned: 'المخطط',
      actual: 'الفعلي',
      dataDate: 'تاريخ البيانات',
      toolTitle: 'فحص صحة المشروع',
      toolText: 'أدخل خمسة أرقام من آخر تقرير، واعرف في ثوانٍ هل مشروعك متأخر أو فوق الميزانية، ومتى سينتهي، وكم سيكلف.',
      toolCta: 'جرّب الأداة المجانية',
      items: [
        { icon: 'bi-calendar-week', title: 'Primavera P6', text: 'بناء الجدول الزمني للمشروع وتحديثه.' },
        { icon: 'bi-layers', title: 'الخطة الأساسية والجداول المحدّثة', text: 'اعتماد الخطط الأساسية والتحديثات الدورية ومتابعة الانحرافات.' },
        { icon: 'bi-speedometer2', title: 'القيمة المكتسبة ومتابعة الأداء', text: 'القيمة المكتسبة ومؤشرا SPI و CPI لقياس التقدم بدقة.' },
        { icon: 'bi-graph-up-arrow', title: 'توقع التكاليف', text: 'التكلفة المتوقعة عند الإنجاز واتجاهات التكلفة.' },
        { icon: 'bi-box-seam', title: 'متابعة المشتريات', text: 'المواد طويلة التوريد والتسليمات مرتبطة بالأنشطة.' },
        { icon: 'bi-cash-stack', title: 'التدفق النقدي', text: 'التدفقات النقدية الداخلة والخارجة المخططة مقابل الفعلية.' },
        { icon: 'bi-activity', title: 'تقارير منحنى S', text: 'منحنيات التقدم التراكمي للتقارير الأسبوعية والشهرية.' },
      ],
    },
    cv: {
      eyebrow: 'السيرة الذاتية',
      title: 'حمّل سيرتي الذاتية كاملة',
      text: 'سجل كامل بوظائفي ومشاريعي وتعليمي ودوراتي بصيغة PDF.',
      button: 'تحميل السيرة الذاتية (PDF)',
      missingTitle: 'لم يتم رفع ملف السيرة الذاتية بعد',
      missingText: 'أضف ملف PDF في المسار public/cv/Ahmed-Ali-CV.pdf ثم غيّر cv.available إلى true في الملف src/content/profile.js.',
    },
    contact: {
      eyebrow: 'تواصل',
      title: 'لنتحدث عن مشروعك القادم',
      text: 'متاح لفرص التخطيط وضبط التكاليف والمكتب الفني وإدارة المشاريع في المملكة العربية السعودية.',
      email: 'البريد الإلكتروني',
      whatsapp: 'واتساب',
      linkedin: 'لينكدإن',
      linkedinMissing: '[رابط حساب لينكدإن]',
      location: 'الموقع',
      locationValue: 'المملكة العربية السعودية',
      copy: 'نسخ',
      copied: 'تم النسخ',
      form: {
        title: 'أرسل رسالة',
        name: 'الاسم',
        email: 'بريدك الإلكتروني',
        company: 'الشركة (اختياري)',
        message: 'الرسالة',
        submit: 'فتح في تطبيق البريد',
        note: 'هذا الموقع لا يحتوي على خادم. الزر يفتح تطبيق البريد لديك والرسالة جاهزة، ولن تُرسل إلا عندما تضغط إرسال هناك.',
        required: 'يرجى كتابة الاسم والبريد الإلكتروني والرسالة.',
        opened: 'يُفترض أن يفتح تطبيق البريد لديك والرسالة جاهزة للإرسال.',
      },
    },
    qr: {
      eyebrow: 'رمز QR للموقع',
      title: 'امسح الرمز لفتح الموقع',
      alt: 'رمز QR يفتح الموقع الشخصي لأحمد علي',
      png: 'تحميل الرمز (PNG)',
      svg: 'تحميل SVG',
      share: 'مشاركة',
      copy: 'نسخ الرابط',
      copied: 'تم نسخ الرابط',
      shareFallback: 'المشاركة غير متاحة هنا، فتم نسخ الرابط بدلًا منها.',
    },
    footer: {
      rights: 'جميع الحقوق محفوظة.',
      top: 'العودة للأعلى',
      tagline: 'مهندس مدني · مكتب فني · تخطيط وتكاليف',
    },
  },
};
