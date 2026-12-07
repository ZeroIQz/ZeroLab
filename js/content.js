// Bilingual copy and structured data for ZeroLab
(function (app) {
  app.CONTENT = {
    en: {
      dir: 'ltr',
      langToggle: 'العربية',
      strings: {
        navServices: 'Services',
        navPreview: 'Before & After',
        navScope: 'Start Your Paper',
        navFaq: 'FAQ',
        navCta: 'Request Brief',
        heroSubtitle: 'Academic research, written and refined.',
        heroLead: 'ZeroLab writes original academic research, transforms stiff drafts into natural human prose, verifies every citation, and delivers publication-ready manuscripts.',
        heroCtaPrimary: 'Build a Research Brief',
        heroCtaSecondary: 'Explore Services',
        heroSpecs: 'ENGLISH · ARABIC · CONFIDENTIAL · PUBLICATION-READY',
        servicesKicker: 'Capabilities',
        servicesTitle: 'What ZeroLab delivers',
        servicesLead: 'High-precision academic services built for clarity, originality, and strict publication standards.',
        previewKicker: 'Live Examples',
        previewTitle: 'See the difference in quality',
        previewLead: 'Switch between a natural-rewriting transformation and an interactive annotated review sample.',
        tabHumanize: 'Before & After',
        tabReview: 'Review Sample',
        sheetMeta: 'Sample Excerpt — Manuscript_Draft.docx',
        scopeKicker: 'Research Brief Builder',
        scopeTitle: 'Select what your paper needs',
        scopeLead: 'Pick the services you need and copy a clean summary brief to send directly to ZeroLab.',
        summaryHeading: 'Selected Deliverables',
        copyBriefBtn: 'Copy Research Brief',
        emailBriefBtn: 'Send via Email',
        faqKicker: 'Questions',
        faqTitle: 'Common questions',
        faqLead: 'Direct answers on accepted file formats, confidentiality, turnaround, and revisions.',
        footerDesc: 'Academic research writing, natural human rewriting, and publication-ready review in English and Arabic.',
        footerNavTitle: 'Navigation',
        footerContactTitle: 'Contact',
        footerCopy: '© 2026 ZeroLab. All rights reserved.',
        footerMeta: 'English & Arabic · Confidential Handling'
      },
      metrics: [
        { value: '100%', label: 'Natural human academic voice' },
        { value: '1:1', label: 'Verified citations & references' },
        { value: 'EN / AR', label: 'Bilingual research deliverables' }
      ],
      humanizeSample: {
        beforeLabel: 'Original AI Draft',
        beforePill: 'Before',
        beforeText: 'In the rapidly evolving landscape of modern healthcare, it is important to note that machine learning algorithms play a pivotal role in transforming clinical outcomes. Not only do these models enhance diagnostic speed, but they also serve as a testament to technological innovation across hospitals.',
        beforeNote: 'Reads repetitive, padded with filler phrasing, and lacks concrete academic voice.',
        afterLabel: 'ZeroLab Natural Rewrite',
        afterPill: 'After',
        afterText: 'Machine learning models now support clinicians in earlier risk detection and faster triage across hospital wards. When trained on clean patient records, these systems reduce diagnostic delays while keeping final clinical decisions with the care team.',
        afterNote: 'Direct, natural, publication-ready academic prose with original meaning preserved.'
      },
      services: [
        {
          id: 'writing',
          num: '01',
          icon: 'pen',
          title: 'Academic Research Writing',
          desc: 'Complete, well-structured research papers and studies written from scratch across all disciplines with accurate sourcing.',
          deliverable: 'Outcome: Original, submission-ready paper'
        },
        {
          id: 'humanize',
          num: '02',
          icon: 'spark',
          title: 'Natural Human Rewriting & Polishing',
          desc: 'Transform stiff or AI drafts into clear, authentic academic writing that reads naturally without altering your meaning or data.',
          deliverable: 'Outcome: Natural, publication-ready prose'
        },
        {
          id: 'similarity',
          num: '03',
          icon: 'shield',
          title: 'Similarity Reduction & Anonymization',
          desc: 'Lower text overlap naturally while keeping scientific precision intact, and strip author traces for blind peer review.',
          deliverable: 'Outcome: Low-similarity, blind-ready file'
        },
        {
          id: 'audit',
          num: '04',
          icon: 'check',
          title: 'Pre-Submission Review & Reports',
          desc: 'Comprehensive manuscript review paired with an easy-to-follow Arabic or English visual report highlighting every improvement needed.',
          deliverable: 'Outcome: Clear review PDF & fixes'
        },
        {
          id: 'citations',
          num: '05',
          icon: 'book',
          title: 'Reference & Citation Verification',
          desc: 'Ensure every source in your manuscript is accurate, complete, and properly formatted to match your target journal style.',
          deliverable: 'Outcome: Clean, verified bibliography'
        },
        {
          id: 'simulation',
          num: '06',
          icon: 'chart',
          title: 'Data Analysis, Simulations & Figures',
          desc: 'Turn your research concepts and datasets into clear experiments, reliable results, and crisp publication-grade charts.',
          deliverable: 'Outcome: Results tables & high-res figures'
        }
      ],
      faqs: [
        {
          q: 'Will natural rewriting change my meaning, citations, or technical terms?',
          a: 'No. Every technical term, statistic, table value, and in-text citation stays intact. Only stiff or repetitive phrasing is reshaped so the manuscript reads naturally in a clear human academic voice.'
        },
        {
          q: 'Does natural human rewriting work for both English and Arabic drafts?',
          a: 'Yes. ZeroLab refines manuscripts in both English and Arabic, removing AI phrasing and filler while keeping formal academic tone.'
        },
        {
          q: 'What file formats can I send?',
          a: 'You can send Microsoft Word (.docx), PDF, or plain text drafts. Final deliverables are returned cleanly in .docx and print-ready PDF.'
        },
        {
          q: 'Is my manuscript kept private and untouched?',
          a: 'Yes. Every file is handled strictly confidentially, never shared or published, and your original file is preserved while all edits and reports are delivered as clean new copies.'
        },
        {
          q: 'Which disciplines do you cover?',
          a: 'ZeroLab works across medical, engineering, computer science, business, education, and humanities research.'
        },
        {
          q: 'How do I submit my paper?',
          a: 'Select the services you need in the Research Brief Builder above and click Copy Research Brief or Send via Email to contact@zerolab.agency, or reach us on Telegram (@zerolabx) and Instagram (@zerolabx).'
        }
      ],
      excerptParagraphs: [
        [
          { text: 'Table 2 summarizes the 15 included studies ahead of ' },
          { tag: 'C1', level: 'crit', text: 'Table 1 (method comparison), creating out-of-order numbering.' }
        ],
        [
          { text: 'Recent trials pooled by ' },
          { tag: 'C2', level: 'crit', text: 'Alvarez (2025)' },
          { text: ' reported an effect size of g = 0.64 (k = 28, p < .001), while ' },
          { tag: 'M1', level: 'maj', text: 'Chen & Patel (2024) lacked volume, page numbers, and DOI in the reference list.' }
        ],
        [
          { text: 'All 20 citations match the reference list with zero orphans, and ' },
          { tag: 'OK', level: 'ok', text: 'Appendix A reproduces every reported table value cleanly.' }
        ]
      ],
      findings: {
        C1: {
          level: 'crit',
          severity: 'CRITICAL',
          where: 'Table 1 & Table 2 Captions',
          why: 'Table 2 appears before Table 1 in the manuscript body, breaking sequential numbering expected by journal editors.',
          fix: 'Swap Table 1 and Table 2 numbers across captions and all in-text cross-references so tables run strictly sequentially.'
        },
        C2: {
          level: 'crit',
          severity: 'CRITICAL',
          where: 'In-Text Citation & Reference #18',
          why: 'Publisher records confirm the study exists, but Alvarez is the senior author — the first author is M. Haddad (6 authors total).',
          fix: 'Update in-text citations, tables, and figures to Haddad et al. (2025) and list all six authors with the verified DOI.'
        },
        M1: {
          level: 'maj',
          severity: 'MAJOR',
          where: 'Reference Entry #17',
          why: 'Publication metadata is incomplete (missing volume, issue, page range, and verified DOI link).',
          fix: 'Complete the entry with the verified journal volume, issue, page range, and active DOI URL.'
        },
        OK: {
          level: 'ok',
          severity: 'VERIFIED',
          where: 'References & Appendix A',
          why: '1:1 citation sync confirmed and all reported figures match the appendix tables.',
          fix: 'No change needed — ready for submission as written.'
        }
      },
      emptySelection: 'Select at least one service on the left to build your brief.',
      selectedCountLabel: (n) => `${n} service${n === 1 ? '' : 's'} selected`,
      copiedMsg: 'Research brief copied to clipboard.',
      copyFailedMsg: 'Clipboard unavailable in this browser context.'
    },
    ar: {
      dir: 'rtl',
      langToggle: 'English',
      strings: {
        navServices: 'الخدمات',
        navPreview: 'قبل وبعد',
        navScope: 'ابدأ بحثك',
        navFaq: 'الأسئلة',
        navCta: 'اطلب خدمة',
        heroSubtitle: 'بحوث علمية، مصاغة ومدققة بإتقان.',
        heroLead: 'يقدم ZeroLab إعداد وكتابة البحوث العلمية، وإعادة الصياغة بأسلوب بشري طبيعي، وتدقيق المراجع وتنسيق الملفات بأعلى معايير النشر.',
        heroCtaPrimary: 'جهّز طلب بحثك',
        heroCtaSecondary: 'استعرض الخدمات',
        heroSpecs: 'العربية والإنجليزية · سرية تامة · جاهزية للنشر',
        servicesKicker: 'القدرات',
        servicesTitle: 'ما الذي يقدمه ZeroLab',
        servicesLead: 'خدمات أكاديمية دقيقة مصممة للوضوح والأصالة والجاهزية الكاملة للنشر.',
        previewKicker: 'نماذج حية',
        previewTitle: 'شاهد الفرق في جودة الصياغة والتدقيق',
        previewLead: 'تنقل بين نموذج إعادة الصياغة الطبيعية ونموذج تقرير المراجعة التفاعلي.',
        tabHumanize: 'قبل وبعد',
        tabReview: 'نموذج التقرير',
        sheetMeta: 'مقتطف تجريبي — Manuscript_Draft.docx',
        scopeKicker: 'تجهيز طلب البحث',
        scopeTitle: 'اختر ما يحتاجه بحثك',
        scopeLead: 'حدد الخدمات المطلوبة وانسخ ملخصاً منظماً لمشاركته مباشرة مع ZeroLab.',
        summaryHeading: 'الخدمات المختارة',
        copyBriefBtn: 'نسخ طلب البحث',
        emailBriefBtn: 'إرسال عبر البريد الإلكتروني',
        faqKicker: 'الأسئلة الشائعة',
        faqTitle: 'إجابات سريعة قبل البدء',
        faqLead: 'تفاصيل واضحة حول صيغ الملفات والسرية والتخصصات وطريقة الطلب.',
        footerDesc: 'إعداد وكتابة البحوث العلمية، إعادة الصياغة بأسلوب بشري طبيعي، والمراجعة الأكاديمية باللغتين العربية والإنجليزية.',
        footerNavTitle: 'الأقسام',
        footerContactTitle: 'التواصل',
        footerCopy: '© 2026 ZeroLab. جميع الحقوق محفوظة.',
        footerMeta: 'العربية والإنجليزية · سرية تامة لجميع الملفات'
      },
      metrics: [
        { value: '100%', label: 'أسلوب أكاديمي بشري طبيعي' },
        { value: '1:1', label: 'تطابق وتوثيق كامل للمراجع' },
        { value: 'AR / EN', label: 'مخرجات بحثية بالعربية والإنجليزية' }
      ],
      humanizeSample: {
        beforeLabel: 'المسودة الأصلية (ذكاء اصطناعي)',
        beforePill: 'قبل',
        beforeText: 'في المشهد سريع التطور للرعاية الصحية الحديثة، من الجدير بالذكر أن خوارزميات تعلم الآلة تلعب دوراً محورياً في تحويل النتائج السريرية. فهي لا تعزز سرعة التشخيص فحسب، بل تشكل أيضاً شهادة حقيقية على الابتكار التكنولوجي داخل المستشفيات.',
        beforeNote: 'عبارات مكررة وحشو إنشائي يضعف الرصانة الأكاديمية ويظهر طابع الذكاء الاصطناعي.',
        afterLabel: 'صياغة ZeroLab الطبيعية',
        afterPill: 'بعد',
        afterText: 'تساعد نماذج تعلم الآلة الأطباء اليوم على رصد المخاطر مبكراً وتسريع فرز الحالات داخل أقسام المستشفى. وعند تدريبها على سجلات سريرية دقيقة، تسهم هذه الأنظمة في تقليل تأخر التشخيص مع بقاء القرار الطبي النهائي بيد الفريق المعالج.',
        afterNote: 'أسلوب أكاديمي طبيعي ومباشر وجاهز للنشر مع الحفاظ الكامل على المعنى العلمي.'
      },
      services: [
        {
          id: 'writing',
          num: '01',
          icon: 'pen',
          title: 'إعداد وكتابة البحوث العلمية',
          desc: 'كتابة بحوث ودراسات أكاديمية متكاملة ومنهجية من البداية في جميع التخصصات مع توثيق دقيق وصياغة رصينة.',
          deliverable: 'النتيجة: بحث علمي متكامل وجاهز للتسليم'
        },
        {
          id: 'humanize',
          num: '02',
          icon: 'spark',
          title: 'إعادة الصياغة بأسلوب بشري طبيعي',
          desc: 'تحويل المسودات المكتوبة بالذكاء الاصطناعي إلى نص أكاديمي طبيعي وسلس يعكس أسلوب الباحث دون المساس بالمعنى أو الدقة العلمية.',
          deliverable: 'النتيجة: نص طبيعي وسلس جاهز للنشر'
        },
        {
          id: 'similarity',
          num: '03',
          icon: 'shield',
          title: 'خفض نسبة الاستلال وإخفاء الهوية',
          desc: 'تقليل التشابه النصي بأسلوب طبيعي مع الحفاظ على المعنى العلمي، وتجهيز الملفات للتحكيم الأعمى بدون أي بيانات تعريفية.',
          deliverable: 'النتيجة: ملف منخفض الاستلال وجاهز للتحكيم'
        },
        {
          id: 'audit',
          num: '04',
          icon: 'check',
          title: 'مراجعة الأبحاث وتقارير التدقيق',
          desc: 'مراجعة شاملة قبل التسليم مع تقرير مرئي منظم باللغة العربية أو الإنجليزية يوضح مواضع التحسين بدقة.',
          deliverable: 'النتيجة: تقرير PDF واضح وملاحظات عملية'
        },
        {
          id: 'citations',
          num: '05',
          icon: 'book',
          title: 'توثيق وتدقيق المراجع',
          desc: 'ضمان دقة جميع المصادر واكتمال بياناتها وتنسيقها بشكل سليم يتوافق مع معايير المجلة أو الجامعة المستهدفة.',
          deliverable: 'النتيجة: قائمة مراجع نظيفة وموثقة'
        },
        {
          id: 'simulation',
          num: '06',
          icon: 'chart',
          title: 'تحليل البيانات والمحاكاة والرسوم',
          desc: 'تحويل الأفكار البحثية والبيانات إلى تجارب دقيقة ونتائج موثوقة ورسوم بيانية عالية الجودة للنشر.',
          deliverable: 'النتيجة: جداول نتائج ورسوم عالية الدقة'
        }
      ],
      faqs: [
        {
          q: 'هل تؤثر إعادة الصياغة الطبيعية على المعنى العلمي أو المصطلحات والمراجع؟',
          a: 'لا إطلاقاً. تبقى جميع المصطلحات التخصصية والأرقام والجداول والاستشهادات كما هي تماماً، ويقتصر التعديل على تحويل العبارات الجامدة أو المكررة إلى صياغة أكاديمية طبيعية وسلسة.'
        },
        {
          q: 'هل تتوفر إعادة الصياغة بأسلوب بشري للبحوث العربية والإنجليزية؟',
          a: 'نعم، نعيد صياغة المسودات باللغتين العربية والإنجليزية لإزالة طابع الذكاء الاصطناعي والحشو الإنشائي مع الحفاظ على الرصانة الأكاديمية.'
        },
        {
          q: 'ما صيغ الملفات التي يمكنني إرسالها؟',
          a: 'يمكنك إرسال ملفات Word (.docx) أو PDF أو مسودات نصية، ويتم تسليم العمل النهائي في ملفات Word وPDF جاهزة للتسليم.'
        },
        {
          q: 'هل تبقى ملفاتي وأبحاثي سرية تماماً؟',
          a: 'نعم، جميع الملفات تُعامل بسرية تامة ولا تُشارك أو تُنشر إطلاقاً، كما يبقى ملفك الأصلي محفوظاً وتُسلّم التعديلات والتقارير في نسخ جديدة نظيفة.'
        },
        {
          q: 'ما التخصصات التي تغطيها ZeroLab؟',
          a: 'نعمل في التخصصات الطبية والهندسية وعلوم الحاسوب والإدارة والتربية والعلوم الإنسانية.'
        },
        {
          q: 'كيف أبدأ طلبي مع ZeroLab؟',
          a: 'اختر الخدمات المطلوبة في قسم تجهيز طلب البحث أعلاه ثم اضغط على نسخ طلب البحث أو الإرسال عبر البريد إلى contact@zerolab.agency أو عبر تليغرام وإنستغرام @zerolabx.'
        }
      ],
      excerptParagraphs: [
        [
          { text: 'يلخص الجدول 2 الدراسات المشمولة قبل ' },
          { tag: 'C1', level: 'crit', text: 'الجدول 1 (مقارنة الطرق)، مما يسبب خللاً في تسلسل الترقيم.' }
        ],
        [
          { text: 'أشارت تحليلات ' },
          { tag: 'C2', level: 'crit', text: 'Alvarez (2025)' },
          { text: ' إلى حجم أثر قدره g = 0.64، بينما يفتقر ' },
          { tag: 'M1', level: 'maj', text: 'مرجع Chen & Patel (2024) إلى المجلد والصفحات ورقم DOI.' }
        ],
        [
          { text: 'تتطابق جميع المراجع العشرين دون أي مرجع يتيم، كما أن ' },
          { tag: 'OK', level: 'ok', text: 'الملحق A يعيد إنتاج جميع أرقام الجداول بدقة تامة.' }
        ]
      ],
      findings: {
        C1: {
          level: 'crit',
          severity: 'حرج',
          where: 'عناوين الجدول 1 والجدول 2',
          why: 'يظهر الجدول 2 قبل الجدول 1 في متن البحث، وهو خطأ تسلسلي يلاحظه المحكمون فوراً.',
          fix: 'عكس رقمي الجدولين في العناوين وجميع الإشارات داخل النص ليصبح الترقيم متسلسلاً.'
        },
        C2: {
          level: 'crit',
          severity: 'حرج',
          where: 'الاستشهاد داخل النص والمرجع #18',
          why: 'سجلات الناشر تؤكد وجود الدراسة، لكن Alvarez هو المؤلف الأخير والمؤلف الأول هو M. Haddad (6 مؤلفين).',
          fix: 'تعديل الاستشهاد في النص والجداول والرسوم إلى Haddad et al. (2025) وإدراج المؤلفين الستة ورقم الـ DOI.'
        },
        M1: {
          level: 'maj',
          severity: 'رئيسي',
          where: 'المرجع #17 في قائمة المراجع',
          why: 'بيانات النشر ناقصة (المجلد، العدد، الصفحات، ورابط DOI الموثق غير مذكورة).',
          fix: 'استكمال المرجع بالمجلد والعدد ونطاق الصفحات ورابط DOI الصحيح.'
        },
        OK: {
          level: 'ok',
          severity: 'سليم',
          where: 'المراجع والملحق A',
          why: 'تطابق 1:1 كامل وجميع الأرقام المذكورة تطابق جداول الملحق.',
          fix: 'لا يحتاج أي تعديل — جاهز للتسليم كما هو.'
        }
      },
      emptySelection: 'اختر خدمة واحدة على الأقل لتكوين طلب البحث.',
      selectedCountLabel: (n) => `تم اختيار ${n} خدمات`,
      copiedMsg: 'تم نسخ طلب البحث إلى الحافظة.',
      copyFailedMsg: 'تعذر الوصول إلى الحافظة في هذا المتصفح.'
    }
  };
})(window.ZeroLab = window.ZeroLab || {});
