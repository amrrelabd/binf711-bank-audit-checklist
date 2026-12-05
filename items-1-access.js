/* Area 1 - Identity, access & third parties
   Reviewed and maintained by: amrrelabd
   Each item: id, dom (domain), risk (High/Medium/Low), urg (Immediate / 1–2 Weeks / 1–3 Months),
   refs (keys into the reference library in data.js), en and ar (tldr, q = audit question, act = action items,
   just = justification, owner = responsible stakeholder).
   Edit only the text inside the quote marks. If this file has an error, the site falls back to the original items. */
window.AUDIT_ITEMS = (window.AUDIT_ITEMS || []).concat([
 {
  "id": "ACC-01",
  "dom": "ACC",
  "risk": "High",
  "urg": "Immediate",
  "refs": [
   "PCI:8.4.1",
   "PCI:8.4.2",
   "PCI:8.4.3",
   "PCI:8.5.1",
   "N53:ia-2.1",
   "N53:ia-2.2",
   "ISO:8.5",
   "CSF:PR.AA-03"
  ],
  "en": {
   "tldr": "No one gets into card systems, or into the bank network remotely, with a password alone.",
   "q": "Is multi-factor authentication (MFA) enforced for every access into the cardholder data environment (CDE), for administrators and regular staff alike, and for all remote access from outside the bank’s network (staff working from home, vendors)?",
   "act": [
    "Verify that logging in to a CDE system (card management, core banking servers) with a password alone is refused, for both admin and non-admin accounts.",
    "Confirm that VPN and other remote access require MFA before any session is established, including vendor and work-from-home access.",
    "Verify MFA cannot be bypassed (no “trusted network” exemptions), uses two different factor types, and is not open to replay (e.g., one-time codes or push approval, not a static second password).",
    "Enhancement: issue phishing-resistant hardware security keys to administrators and key custodians.",
    "Enhancement: add risk-adaptive step-up MFA, e.g., require extra verification for logins from a new country or device."
   ],
   "just": "Stolen and phished passwords are the easiest way into a bank. MFA means a leaked password is not enough to reach systems that hold card data or to enter the network from outside. PCI DSS v4.0.1 requires MFA for all access into the CDE, not only for administrators.",
   "owner": "Identity & Access Management (IAM) team; CISO"
  },
  "ar": {
   "tldr": "لا يدخل أحد إلى أنظمة البطاقات، أو إلى شبكة البنك عن بُعد، بكلمة مرور وحدها.",
   "q": "هل يُفرض التحقق متعدد العوامل (MFA) على كل وصول إلى بيئة بيانات حاملي البطاقات (CDE)، للمسؤولين والموظفين العاديين على حد سواء، وعلى كل وصول عن بُعد من خارج شبكة البنك (العمل من المنزل والموردين)؟",
   "act": [
    "التحقق من رفض تسجيل الدخول إلى أي نظام في بيئة CDE (إدارة البطاقات، خوادم النظام المصرفي الأساسي) بكلمة مرور وحدها، لحسابات المسؤولين وغيرهم.",
    "التأكد من أن الـVPN وأي وصول عن بُعد يتطلبان MFA قبل إنشاء الجلسة، بما في ذلك وصول الموردين والعمل من المنزل.",
    "التحقق من عدم إمكانية تجاوز MFA (لا استثناء لـ«الشبكة الموثوقة»)، واستخدام نوعين مختلفين من العوامل، وعدم قابليته لهجمات إعادة الإرسال (رموز لمرة واحدة أو موافقة عبر إشعار، وليس كلمة مرور ثانية ثابتة).",
    "تحسين: توزيع مفاتيح أمان مادية مقاومة للتصيّد على المسؤولين وأمناء المفاتيح.",
    "تحسين: إضافة تحقق إضافي متكيّف مع المخاطر، مثل طلب تحقق أقوى عند تسجيل الدخول من دولة أو جهاز جديد."
   ],
   "just": "كلمات المرور المسروقة أو المُتصيَّدة هي أسهل طريق لاختراق البنك. مع MFA لا تكفي كلمة المرور المسرّبة للوصول إلى أنظمة بيانات البطاقات أو لدخول الشبكة من الخارج. يشترط PCI DSS v4.0.1 تطبيق MFA على كل وصول إلى بيئة CDE وليس على المسؤولين فقط.",
   "owner": "فريق إدارة الهوية والوصول (IAM)؛ مدير أمن المعلومات (CISO)"
  }
 },
 {
  "id": "ACC-02",
  "dom": "ACC",
  "risk": "High",
  "urg": "1–2 Weeks",
  "refs": [
   "PCI:8.2.1",
   "PCI:8.2.2",
   "PCI:8.2.5",
   "PCI:8.2.6",
   "PCI:2.2.2",
   "N53:ia-2",
   "N53:ac-2.3",
   "ISO:5.16",
   "ISO:5.18",
   "CSF:PR.AA-01"
  ],
  "en": {
   "tldr": "Every action traces back to one named person, and accounts of leavers and dormant users cannot be used.",
   "q": "Does every employee and administrator have a unique user ID; are shared, generic and vendor-default accounts removed or tightly controlled; are terminated employees’ accounts revoked immediately; and are accounts inactive for 90 days disabled?",
   "act": [
    "Export users from Active Directory, core banking and card systems; flag generic IDs (e.g., “teller1”, “admin”) and confirm each is an approved, time-limited exception with a named owner.",
    "Verify vendor default accounts on databases, network devices and ATMs are removed/disabled or have had their default passwords changed.",
    "Take a sample of 10 recent leavers from HR and confirm each account was disabled on the termination date.",
    "Run a dormant-account report and confirm accounts inactive for more than 90 days are disabled.",
    "Enhancement: connect the HR system to identity management so that leaving or changing jobs triggers revocation automatically."
   ],
   "just": "Shared IDs destroy accountability: logs cannot prove who did what, so there is no non-repudiation. Orphaned accounts of ex-employees and unchanged default passwords are well-known vulnerabilities that attackers and disgruntled insiders exploit.",
   "owner": "IAM team; Human Resources"
  },
  "ar": {
   "tldr": "كل إجراء يُنسب إلى شخص واحد معروف، ولا يمكن استخدام حسابات الموظفين المغادرين أو الحسابات الخاملة.",
   "q": "هل لكل موظف ومسؤول معرّف مستخدم فريد؟ وهل أُزيلت الحسابات المشتركة والعامة وحسابات المورّد الافتراضية أو تخضع لرقابة مشددة؟ وهل تُلغى حسابات الموظفين المنتهية خدمتهم فورًا، وتُعطَّل الحسابات الخاملة لمدة 90 يومًا؟",
   "act": [
    "استخراج قائمة المستخدمين من Active Directory والنظام المصرفي الأساسي وأنظمة البطاقات، وتحديد المعرّفات العامة (مثل «teller1» و«admin») والتأكد من أن كلًّا منها استثناء معتمد ومحدد المدة وله مالك معروف.",
    "التحقق من إزالة أو تعطيل حسابات المورّد الافتراضية على قواعد البيانات وأجهزة الشبكة وأجهزة الصراف الآلي، أو تغيير كلمات مرورها الافتراضية.",
    "أخذ عيّنة من 10 موظفين غادروا مؤخرًا من سجلات الموارد البشرية والتأكد من تعطيل حساباتهم في تاريخ انتهاء الخدمة.",
    "تشغيل تقرير الحسابات الخاملة والتأكد من تعطيل الحسابات غير المستخدمة لأكثر من 90 يومًا.",
    "تحسين: ربط نظام الموارد البشرية بنظام إدارة الهوية بحيث يؤدي ترك العمل أو تغيير الوظيفة إلى سحب الصلاحيات تلقائيًا."
   ],
   "just": "المعرّفات المشتركة تُلغي المساءلة: لا تستطيع السجلات إثبات من قام بماذا، فيضيع مبدأ عدم الإنكار. حسابات الموظفين السابقين وكلمات المرور الافتراضية غير المغيّرة ثغرات معروفة يستغلها المهاجمون والموظفون الساخطون.",
   "owner": "فريق IAM؛ الموارد البشرية"
  }
 },
 {
  "id": "ACC-03",
  "dom": "ACC",
  "risk": "High",
  "urg": "1–2 Weeks",
  "refs": [
   "PCI:7.2.1",
   "PCI:7.2.2",
   "PCI:7.2.4",
   "N53:ac-6",
   "N53:ac-6.7",
   "ISO:5.15",
   "ISO:5.18",
   "CSF:PR.AA-05"
  ],
  "en": {
   "tldr": "Staff get only the access their job needs (least privilege), and this is re-checked every six months.",
   "q": "Is access to banking systems granted through a documented role-based model (e.g., teller, loan officer, branch manager) that follows least privilege and denies by default, and are all user and vendor accounts and their privileges reviewed at least every six months with management sign-off?",
   "act": [
    "Obtain the role–permission matrix and verify each role matches its job function (e.g., a teller cannot approve loans or open HR records).",
    "Compare a sample of users’ actual entitlements with their role and flag privilege creep left over from job changes.",
    "Verify the last access review is less than six months old, that inappropriate access was removed, and that managers signed off.",
    "Confirm that new accounts receive no access until a role is assigned (fail-safe default).",
    "Enhancement: add attribute/policy-based conditions for sensitive functions, e.g., high-value transfers only from the bank network during business hours."
   ],
   "just": "Excess privileges multiply the damage from any compromised account or malicious insider. Least privilege and fail-safe defaults (base access on permission, not exclusion) are core protection-design principles from Saltzer & Schroeder.",
   "owner": "IAM team; business-unit managers"
  },
  "ar": {
   "tldr": "يحصل الموظفون فقط على الصلاحيات التي تتطلبها وظائفهم (أقل الصلاحيات)، ويُعاد التحقق من ذلك كل ستة أشهر.",
   "q": "هل يُمنح الوصول إلى الأنظمة المصرفية عبر نموذج موثّق قائم على الأدوار (مثل الصرّاف، موظف القروض، مدير الفرع) يتبع مبدأ أقل الصلاحيات ويرفض افتراضيًا؟ وهل تُراجع جميع حسابات المستخدمين والموردين وصلاحياتها كل ستة أشهر على الأقل مع اعتماد الإدارة؟",
   "act": [
    "الحصول على مصفوفة الأدوار والصلاحيات والتحقق من أن كل دور يطابق مهامه الوظيفية (مثلًا لا يستطيع الصرّاف اعتماد القروض أو فتح سجلات الموارد البشرية).",
    "مقارنة الصلاحيات الفعلية لعيّنة من المستخدمين بأدوارهم ورصد تراكم الصلاحيات المتبقية من تغيير الوظائف.",
    "التحقق من أن آخر مراجعة للصلاحيات تمت خلال أقل من ستة أشهر، وأن الوصول غير المناسب أُزيل، وأن المديرين اعتمدوا النتيجة.",
    "التأكد من أن الحسابات الجديدة لا تحصل على أي وصول حتى يُسنَد إليها دور (الرفض الافتراضي الآمن).",
    "تحسين: إضافة شروط قائمة على السمات أو السياسات للعمليات الحساسة، مثل السماح بالتحويلات الكبيرة فقط من شبكة البنك وخلال ساعات العمل."
   ],
   "just": "الصلاحيات الزائدة تضاعف الضرر الناتج عن أي حساب مخترق أو موظف سيئ النية. مبدأ أقل الصلاحيات والإعدادات الافتراضية الآمنة (بناء الوصول على الإذن لا على الاستثناء) من مبادئ تصميم الحماية الأساسية لدى Saltzer وSchroeder.",
   "owner": "فريق IAM؛ مديرو وحدات الأعمال"
  }
 },
 {
  "id": "ACC-04",
  "dom": "ACC",
  "risk": "High",
  "urg": "1–2 Weeks",
  "refs": [
   "PCI:7.2.6",
   "PCI:10.2.1.2",
   "N53:ac-5",
   "N53:ac-6.5",
   "N53:ac-6.9",
   "ISO:5.3",
   "ISO:8.2",
   "CSF:PR.AA-05"
  ],
  "en": {
   "tldr": "No single administrator can quietly copy card data or approve their own critical actions.",
   "q": "Are privileged accounts (domain admins, database administrators, core-banking admins) limited to named individuals, are critical duties separated between people, is direct querying of card-data databases restricted to responsible administrators, and is every privileged action logged and managed through a privileged access management (PAM) tool?",
   "act": [
    "List all privileged accounts and confirm each belongs to a named person with a documented business justification.",
    "Verify that regular users reach card data only through applications, and that direct SQL access is limited to designated DBAs.",
    "Confirm duties are split (e.g., the person who creates a payee cannot approve the payment; developers cannot deploy their own code to production).",
    "Verify PAM provides password vaulting, just-in-time elevation and session recording for admin sessions.",
    "Verify that all administrative actions are sent to the SIEM and reviewed."
   ],
   "just": "Insiders with standing, unmonitored privileges are the highest-impact insider risk, e.g., a disgruntled DBA copying customer data from an over-permissive database. Separation of duties applies the separation-of-privilege principle: no single accident or breach of trust is enough to compromise the data.",
   "owner": "CISO; Database Administration; IT Operations"
  },
  "ar": {
   "tldr": "لا يستطيع أي مسؤول بمفرده نسخ بيانات البطاقات خفية أو اعتماد إجراءاته الحرجة بنفسه.",
   "q": "هل الحسابات ذات الصلاحيات العالية (مسؤولو النطاق، مسؤولو قواعد البيانات، مسؤولو النظام المصرفي الأساسي) مقصورة على أشخاص معروفين بالاسم؟ وهل المهام الحرجة موزّعة بين أشخاص مختلفين؟ وهل الاستعلام المباشر عن قواعد بيانات البطاقات مقصور على المسؤولين المختصين؟ وهل يُسجَّل كل إجراء ذي صلاحية عالية ويُدار عبر أداة إدارة الوصول المميّز (PAM)؟",
   "act": [
    "حصر جميع الحسابات ذات الصلاحيات العالية والتأكد من أن كلًّا منها يخص شخصًا معروفًا بمبرر عمل موثّق.",
    "التحقق من أن المستخدمين العاديين يصلون إلى بيانات البطاقات عبر التطبيقات فقط، وأن الوصول المباشر بلغة SQL مقصور على مسؤولي قواعد البيانات المعيّنين.",
    "التأكد من فصل المهام (مثلًا من يُنشئ المستفيد لا يعتمد الدفعة؛ والمطوّرون لا ينشرون شيفرتهم على بيئة الإنتاج بأنفسهم).",
    "التحقق من أن أداة PAM توفّر خزنة كلمات المرور والرفع المؤقت للصلاحيات عند الحاجة وتسجيل جلسات المسؤولين.",
    "التحقق من إرسال جميع الإجراءات الإدارية إلى نظام SIEM ومراجعتها."
   ],
   "just": "المطلعون الذين يملكون صلاحيات دائمة دون رقابة هم أعلى مخاطر التهديد الداخلي، مثل مسؤول قاعدة بيانات ساخط ينسخ بيانات العملاء من قاعدة ذات صلاحيات مفرطة. فصل المهام تطبيق لمبدأ فصل الامتياز: لا يكفي خطأ واحد أو خيانة أمانة واحدة لاختراق البيانات.",
   "owner": "مدير أمن المعلومات؛ إدارة قواعد البيانات؛ عمليات تقنية المعلومات"
  }
 },
 {
  "id": "ACC-05",
  "dom": "ACC",
  "risk": "Medium",
  "urg": "1–3 Months",
  "refs": [
   "PCI:9.2.1",
   "PCI:9.2.1.1",
   "PCI:9.3.1",
   "N53:pe-3",
   "N53:pe-6",
   "ISO:7.2",
   "ISO:7.4",
   "CSF:PR.AA-06"
  ],
  "en": {
   "tldr": "Only authorized staff can physically reach servers holding card data, and every entry is recorded.",
   "q": "Are the data center and branch server rooms protected by badge or biometric entry; is every entry to sensitive areas monitored by tamper-protected cameras or access logs kept for at least three months; and are staff and visitor access authorized, escorted and reviewed?",
   "act": [
    "Walk the data center: verify locked, access-restricted server rooms (prevent), CCTV and badge logs (detect), and an alarm response procedure (respond).",
    "Verify camera and badge data is retained for at least three months, is reviewed, and cannot be switched off or altered easily.",
    "Compare the badge-holder list with HR records; confirm leavers’ badges are deactivated.",
    "Confirm visitors are logged, badged and escorted in sensitive areas.",
    "Enhancement: install a mantrap or turnstile at the data center entrance to prevent tailgating."
   ],
   "just": "Physical access defeats logical controls: an intruder can remove disks or plug in a device. Layered physical security (deter, prevent, detect, respond) closes this gap. A site with cameras but no locked server room and no response procedure is missing two of the four layers.",
   "owner": "Facilities / Physical Security; IT Infrastructure"
  },
  "ar": {
   "tldr": "لا يصل فعليًا إلى الخوادم التي تحمل بيانات البطاقات إلا الموظفون المصرّح لهم، وتُسجَّل كل عملية دخول.",
   "q": "هل مركز البيانات وغرف خوادم الفروع محمية ببطاقات الدخول أو القياسات الحيوية؟ وهل يُراقَب كل دخول إلى المناطق الحساسة بكاميرات أو سجلات وصول محمية من العبث وتُحفظ ثلاثة أشهر على الأقل؟ وهل وصول الموظفين والزوار مصرّح به ومرافَق ومراجَع؟",
   "act": [
    "جولة في مركز البيانات: التحقق من وجود غرف خوادم مغلقة ومقيّدة الوصول (المنع)، وكاميرات وسجلات بطاقات (الاكتشاف)، وإجراء للاستجابة للإنذارات (الاستجابة).",
    "التحقق من حفظ بيانات الكاميرات وسجلات البطاقات ثلاثة أشهر على الأقل ومراجعتها، وصعوبة إيقافها أو تعديلها.",
    "مقارنة قائمة حاملي البطاقات بسجلات الموارد البشرية والتأكد من إلغاء بطاقات المغادرين.",
    "التأكد من تسجيل الزوار ومنحهم شارات ومرافقتهم في المناطق الحساسة.",
    "تحسين: تركيب بوابة مزدوجة (mantrap) أو بوابة دوّارة عند مدخل مركز البيانات لمنع الدخول خلف شخص مصرّح له."
   ],
   "just": "الوصول المادي يُبطل الضوابط المنطقية: يستطيع الدخيل نزع الأقراص أو توصيل جهاز. الأمن المادي متعدد الطبقات (الردع، المنع، الاكتشاف، الاستجابة) يسدّ هذه الثغرة. الموقع الذي فيه كاميرات بلا غرفة خوادم مغلقة ولا إجراء استجابة يفتقد طبقتين من الأربع.",
   "owner": "الأمن المادي / إدارة المرافق؛ البنية التحتية لتقنية المعلومات"
  }
 },
 {
  "id": "VSC-01",
  "dom": "VSC",
  "risk": "Medium",
  "urg": "1–3 Months",
  "refs": [
   "PCI:12.8.1",
   "PCI:12.8.2",
   "PCI:12.8.3",
   "PCI:12.8.4",
   "PCI:12.8.5",
   "N53:sa-9",
   "N53:sr-6",
   "ISO:5.19",
   "ISO:5.20",
   "CSF:GV.SC-05",
   "CSF:GV.SC-06",
   "CSF:GV.SC-07"
  ],
  "en": {
   "tldr": "Every vendor that touches customer or card data is vetted before signing, contractually bound to security duties, and checked yearly.",
   "q": "Does the bank keep a list of all third-party service providers that receive or can affect account data (card processor, cloud provider, fintech partners, managed SOC); perform security due diligence before engagement; have written agreements in which providers accept responsibility for that data; keep a responsibility matrix; and verify each provider’s compliance at least every 12 months?",
   "act": [
    "Obtain the third-party provider list and verify each entry records the service, the data shared and its criticality.",
    "Sample three contracts and verify the security clauses: acknowledgment of responsibility, breach notification, right to audit, and data return/destruction.",
    "Verify pre-engagement due-diligence records (security questionnaire, review of the PCI DSS attestation or ISO certificate).",
    "Verify the yearly compliance review and a matrix showing which requirements each provider, the bank, or both are responsible for.",
    "Enhancement: tier vendors by criticality and add continuous monitoring for the most critical ones."
   ],
   "just": "Outsourcing transfers the work, not the accountability: a breach at the card processor is still the bank’s breach. Banks should reject partners that cannot meet their security standards, and due diligence is how they find out.",
   "owner": "Vendor Management / Procurement; CISO; Legal"
  },
  "ar": {
   "tldr": "كل مورّد يتعامل مع بيانات العملاء أو البطاقات يُفحص قبل التعاقد، ويُلزَم تعاقديًا بواجبات أمنية، ويُراجَع سنويًا.",
   "q": "هل يحتفظ البنك بقائمة بجميع مزوّدي الخدمات من الأطراف الثالثة الذين يتلقون بيانات الحسابات أو يمكنهم التأثير فيها (معالج البطاقات، مزوّد السحابة، شركاء التقنية المالية، مركز العمليات الأمنية المُدار)؟ وهل يُجري العناية الواجبة الأمنية قبل التعاقد؟ وهل توجد اتفاقيات مكتوبة يقرّ فيها المزوّدون بمسؤوليتهم عن هذه البيانات؟ وهل توجد مصفوفة مسؤوليات؟ وهل يُتحقق من امتثال كل مزوّد كل 12 شهرًا على الأقل؟",
   "act": [
    "الحصول على قائمة مزوّدي الأطراف الثالثة والتحقق من أن كل بند يسجّل الخدمة والبيانات المشتركة ومدى أهميتها.",
    "أخذ عيّنة من ثلاثة عقود والتحقق من البنود الأمنية: الإقرار بالمسؤولية، والإبلاغ عن الاختراق، وحق التدقيق، وإعادة البيانات أو إتلافها.",
    "التحقق من سجلات العناية الواجبة قبل التعاقد (استبيان أمني، مراجعة شهادة الامتثال لـPCI DSS أو شهادة ISO).",
    "التحقق من المراجعة السنوية للامتثال ومن وجود مصفوفة توضح المتطلبات التي يتحمل مسؤوليتها كل مزوّد أو البنك أو كلاهما.",
    "تحسين: تصنيف الموردين حسب الأهمية وإضافة مراقبة مستمرة للأكثر أهمية."
   ],
   "just": "الاستعانة بمصادر خارجية تنقل العمل لا المسؤولية: اختراق لدى معالج البطاقات هو اختراق للبنك. يجب أن يرفض البنك الشركاء الذين لا يستوفون معاييره الأمنية، والعناية الواجبة هي طريقة معرفة ذلك.",
   "owner": "إدارة الموردين / المشتريات؛ مدير أمن المعلومات؛ الشؤون القانونية"
  }
 },
 {
  "id": "VSC-02",
  "dom": "VSC",
  "risk": "High",
  "urg": "1–2 Weeks",
  "refs": [
   "PCI:8.2.7",
   "PCI:8.4.3",
   "N53:ma-4",
   "N53:ps-7",
   "ISO:5.19",
   "CSF:GV.SC-07"
  ],
  "en": {
   "tldr": "Vendors get remote access only when needed, with their own named MFA accounts, and every session is monitored.",
   "q": "Are vendor/support accounts used for remote maintenance (e.g., core-banking or ATM vendors) enabled only for the approved time window, assigned to named vendor staff with MFA, monitored or recorded while in use, and disabled immediately afterwards; and must vendors report when their staff with access leave?",
   "act": [
    "List all third-party remote-access accounts and tools (VPN, jump hosts, remote-support software).",
    "Verify these accounts are disabled by default and enabled per approved ticket for a defined window only.",
    "Verify vendor sessions pass through a PAM jump host with session recording and monitoring.",
    "Verify contracts require vendors to notify the bank promptly when staff with credentials leave or change roles."
   ],
   "just": "Third-party providers often have access to processing infrastructure. Always-on vendor accounts are a classic supply-chain breach path, because one compromised vendor laptop becomes a doorway into the bank.",
   "owner": "IAM team; Vendor Management"
  },
  "ar": {
   "tldr": "لا يحصل الموردون على وصول عن بُعد إلا عند الحاجة، بحسابات مسمّاة لهم مع MFA، وتُراقب كل جلسة.",
   "q": "هل حسابات الموردين/الدعم المستخدمة للصيانة عن بُعد (مثل مورّدي النظام المصرفي الأساسي أو أجهزة الصراف) لا تُفعَّل إلا خلال النافذة الزمنية المعتمدة، ومخصّصة لموظفين مسمّين لدى المورد مع MFA، ومراقبة أو مسجّلة أثناء الاستخدام، وتُعطَّل فور الانتهاء؟ وهل يُلزَم الموردون بالإبلاغ عند مغادرة موظفيهم الذين يملكون وصولًا؟",
   "act": [
    "حصر جميع حسابات وأدوات الوصول عن بُعد للأطراف الثالثة (VPN، خوادم القفز، برامج الدعم عن بُعد).",
    "التحقق من أن هذه الحسابات معطّلة افتراضيًا وتُفعَّل بطلب معتمد لنافذة زمنية محددة فقط.",
    "التحقق من مرور جلسات الموردين عبر خادم قفز تابع لأداة PAM مع تسجيل الجلسات ومراقبتها.",
    "التحقق من أن العقود تُلزم الموردين بإبلاغ البنك فورًا عند مغادرة موظفيهم الذين يملكون بيانات اعتماد أو تغيّر أدوارهم."
   ],
   "just": "غالبًا ما يملك مزوّدو الخدمات الخارجيون وصولًا إلى بنية المعالجة. حسابات الموردين المفعّلة دائمًا مسار كلاسيكي لاختراق سلسلة التوريد، لأن حاسوبًا واحدًا مخترقًا لدى المورد يصبح بابًا إلى البنك.",
   "owner": "فريق IAM؛ إدارة الموردين"
  }
 },
 {
  "id": "AVM-01",
  "dom": "AVM",
  "risk": "High",
  "urg": "1–2 Weeks",
  "refs": [
   "PCI:12.5.1",
   "PCI:12.5.2",
   "PCI:12.10.7",
   "N53:cm-8",
   "N53:cm-12",
   "ISO:5.9",
   "ISO:5.12",
   "CSF:ID.AM-01",
   "CSF:ID.AM-02",
   "CSF:ID.AM-07"
  ],
  "en": {
   "tldr": "The bank knows every device, system and place where card or customer data lives, including cloud buckets and VM snapshots.",
   "q": "Does the bank keep a complete, current inventory of hardware, software, cloud services and data stores (including laptops, removable media, archives, VM snapshots and cloud storage buckets) with owners and data classification; is PCI DSS scope confirmed at least every 12 months; and is there a procedure for when card data is found where it is not expected?",
   "act": [
    "Reconcile the asset inventory (CMDB) against network-discovery scans, EDR agents and cloud accounts to find unknown assets.",
    "Verify each asset has an owner and a data-classification label (e.g., Public / Internal / Confidential / Restricted).",
    "Run a data-discovery scan for card-number patterns across file shares, email archives and cloud storage, and confirm no storage bucket is publicly readable.",
    "Verify the PCI scope confirmation is dated within the last 12 months.",
    "Confirm an incident procedure is triggered when PAN is found anywhere unexpected."
   ],
   "just": "You cannot protect what you do not know exists. Unknown or forgotten data stores, such as a cloud bucket readable by anyone or an unencrypted VM snapshot, are common causes of data-at-rest breaches.",
   "owner": "IT Asset Management; data owners; CISO"
  },
  "ar": {
   "tldr": "يعرف البنك كل جهاز ونظام وكل مكان توجد فيه بيانات البطاقات أو العملاء، بما في ذلك حاويات التخزين السحابي ولقطات الأجهزة الافتراضية.",
   "q": "هل يحتفظ البنك بسجل كامل ومحدّث للعتاد والبرمجيات والخدمات السحابية ومخازن البيانات (بما فيها الحواسيب والوسائط القابلة للإزالة والأرشيفات ولقطات الأجهزة الافتراضية وحاويات التخزين السحابي) مع المالكين وتصنيف البيانات؟ وهل يُؤكَّد نطاق PCI DSS كل 12 شهرًا على الأقل؟ وهل يوجد إجراء عند العثور على بيانات بطاقات في مكان غير متوقع؟",
   "act": [
    "مطابقة سجل الأصول (CMDB) مع فحوص اكتشاف الشبكة ووكلاء EDR والحسابات السحابية لاكتشاف الأصول المجهولة.",
    "التحقق من أن لكل أصل مالكًا وتصنيفًا للبيانات (مثل: عام / داخلي / سري / مقيّد).",
    "تشغيل فحص لاكتشاف أنماط أرقام البطاقات في المجلدات المشتركة وأرشيف البريد والتخزين السحابي، والتأكد من عدم وجود حاوية تخزين قابلة للقراءة للعموم.",
    "التحقق من أن تأكيد نطاق PCI مؤرّخ خلال آخر 12 شهرًا.",
    "التأكد من تفعيل إجراء حادث عند العثور على أرقام بطاقات في أي مكان غير متوقع."
   ],
   "just": "لا يمكنك حماية ما لا تعرف بوجوده. مخازن البيانات المجهولة أو المنسية، مثل حاوية سحابية يقرؤها أي أحد أو لقطة جهاز افتراضي غير مشفّرة، أسباب شائعة لاختراق البيانات الساكنة.",
   "owner": "إدارة الأصول التقنية؛ مالكو البيانات؛ مدير أمن المعلومات"
  }
 }
]);
