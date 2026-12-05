/* Area 4 - Data in use & incident response
   Reviewed and maintained by: HOBAAAAA
   Each item: id, dom (domain), risk (High/Medium/Low), urg (Immediate / 1–2 Weeks / 1–3 Months),
   refs (keys into the reference library in data.js), en and ar (tldr, q = audit question, act = action items,
   just = justification, owner = responsible stakeholder).
   Edit only the text inside the quote marks. If this file has an error, the site falls back to the original items. */
window.AUDIT_ITEMS = (window.AUDIT_ITEMS || []).concat([
 {
  "id": "USE-01",
  "dom": "USE",
  "risk": "Medium",
  "urg": "1–3 Months",
  "refs": [
   "N53:si-7.9",
   "N53:si-7.10",
   "DOC:SP800-193",
   "CSF:DE.CM-09"
  ],
  "en": {
   "tldr": "Servers, laptops and ATMs boot only signed firmware and operating systems, and their boot measurements are checked.",
   "q": "Is UEFI Secure Boot enabled with an up-to-date revocation database (dbx) on servers, laptops and ATMs; are TPM 2.0 chips used to seal disk-encryption keys to measured-boot values (PCRs); and are boot measurements remotely attested before devices may join sensitive networks?",
   "act": [
    "Pull compliance reports for servers and endpoints: the percentage with Secure Boot enabled and TPM 2.0 present and active.",
    "Verify firmware (BIOS/UEFI) updates are signed and applied, and dbx revocation updates are deployed.",
    "Verify laptop disk-encryption keys are sealed to the TPM (TPM + PIN), so a modified bootloader or a moved disk will not unlock automatically.",
    "Verify ATMs and kiosks have firmware protection (Secure Boot, firmware admin password).",
    "Enhancement: require device-health attestation before granting network access (Zero Trust)."
   ],
   "just": "Bootkits and rootkits run below the operating system and can hide from endpoint security. Secure Boot stops unsigned code from starting. Measured Boot records everything that started in the TPM’s PCRs, creating a tamper-evident record that can be attested remotely.",
   "owner": "IT Operations (Server & Endpoint); ATM / Channel Operations"
  },
  "ar": {
   "tldr": "لا تُقلع الخوادم والحواسيب وأجهزة الصراف إلا ببرامج ثابتة وأنظمة تشغيل موقّعة، وتُفحص قياسات الإقلاع.",
   "q": "هل الإقلاع الآمن (UEFI Secure Boot) مفعّل مع قاعدة إلغاء محدّثة (dbx) على الخوادم والحواسيب وأجهزة الصراف الآلي؟ وهل تُستخدم شرائح TPM 2.0 لختم مفاتيح تشفير القرص بقيم الإقلاع المقيس (PCRs)؟ وهل تُوثَّق قياسات الإقلاع عن بُعد قبل السماح للأجهزة بالانضمام إلى الشبكات الحساسة؟",
   "act": [
    "استخراج تقارير الامتثال للخوادم والأجهزة الطرفية: نسبة الأجهزة التي فيها الإقلاع الآمن مفعّل وTPM 2.0 موجودة ونشطة.",
    "التحقق من أن تحديثات البرامج الثابتة (BIOS/UEFI) موقّعة ومطبّقة، وأن تحديثات قاعدة الإلغاء dbx منشورة.",
    "التحقق من ختم مفاتيح تشفير أقراص الحواسيب في TPM (TPM + PIN)، بحيث لا يُفتح القرص تلقائيًا إذا عُدّل محمّل الإقلاع أو نُقل القرص.",
    "التحقق من حماية البرامج الثابتة لأجهزة الصراف والأكشاك (الإقلاع الآمن وكلمة مرور لإدارة البرامج الثابتة).",
    "تحسين: اشتراط إثبات سلامة الجهاز قبل منح الوصول إلى الشبكة (انعدام الثقة)."
   ],
   "just": "برمجيات الإقلاع الخبيثة (bootkits/rootkits) تعمل تحت نظام التشغيل ويمكنها الاختباء من أدوات أمن الأجهزة. الإقلاع الآمن يمنع تشغيل الشيفرة غير الموقّعة، والإقلاع المقيس يسجّل كل ما تم تشغيله في سجلات PCR داخل TPM، فينشئ سجلًا يكشف العبث ويمكن إثباته عن بُعد.",
   "owner": "عمليات تقنية المعلومات (الخوادم والأجهزة الطرفية)؛ عمليات القنوات / الصراف الآلي"
  }
 },
 {
  "id": "USE-02",
  "dom": "USE",
  "risk": "High",
  "urg": "1–2 Weeks",
  "refs": [
   "N53:sc-4",
   "N53:ac-6.10",
   "N53:sc-28",
   "ISO:8.18",
   "CSF:PR.DS-10"
  ],
  "en": {
   "tldr": "Neither attackers nor over-privileged staff can dump server memory to steal keys, passwords or card data.",
   "q": "On payment and core-banking servers, are memory-dump and debugging capabilities restricted (debug privileges removed from standard admins; tools like ProcDump, WinDbg and gdb limited to authorized incident responders); are crash dumps and page/swap files encrypted or disabled; and do applications wipe secrets from memory after use?",
   "act": [
    "Verify the debug privilege is granted only to a named, approved group and that critical processes are isolated or protected.",
    "Verify debugging and dump tools are blocked on production servers by application control (see USE-03), except for approved incident-response accounts.",
    "Check crash-dump settings: disabled, or written only to encrypted volumes; page/swap files encrypted.",
    "Review a code sample to confirm passwords, keys and card-number buffers are overwritten with zeros (zeroized) after use and never written to logs.",
    "Verify EDR alerts on attempts to read or dump sensitive process memory."
   ],
   "just": "Data in use must be decrypted to be processed, so RAM holds passwords, keys, session tokens and card data. A memory dump captures all of it before it is wiped. Zeroization shrinks the exposure window from hours or days to milliseconds.",
   "owner": "IT Operations (Server); Application Development; SOC"
  },
  "ar": {
   "tldr": "لا يستطيع المهاجمون ولا الموظفون ذوو الصلاحيات الزائدة تفريغ ذاكرة الخوادم لسرقة المفاتيح أو كلمات المرور أو بيانات البطاقات.",
   "q": "على خوادم الدفع والنظام المصرفي الأساسي، هل قدرات تفريغ الذاكرة والتصحيح مقيّدة (سحب صلاحيات التصحيح من المسؤولين العاديين، وقصر أدوات مثل ProcDump وWinDbg وgdb على المستجيبين للحوادث المصرّح لهم)؟ وهل ملفات تفريغ الأعطال وملفات الصفحات/التبديل مشفّرة أو معطّلة؟ وهل تمحو التطبيقات الأسرار من الذاكرة بعد استخدامها؟",
   "act": [
    "التحقق من أن صلاحية التصحيح ممنوحة فقط لمجموعة محددة ومعتمدة، وأن العمليات الحرجة معزولة أو محمية.",
    "التحقق من حظر أدوات التصحيح والتفريغ على خوادم الإنتاج عبر التحكم في التطبيقات (انظر USE-03)، باستثناء حسابات الاستجابة للحوادث المعتمدة.",
    "فحص إعدادات تفريغ الأعطال: معطّلة أو تُكتب فقط إلى وحدات تخزين مشفّرة؛ وملفات الصفحات/التبديل مشفّرة.",
    "مراجعة عيّنة من الشيفرة للتأكد من الكتابة فوق مخازن كلمات المرور والمفاتيح وأرقام البطاقات بالأصفار (Zeroization) بعد الاستخدام وعدم كتابتها في السجلات.",
    "التحقق من أن أداة EDR تطلق تنبيهًا عند محاولة قراءة ذاكرة العمليات الحساسة أو تفريغها."
   ],
   "just": "البيانات قيد الاستخدام يجب فك تشفيرها لمعالجتها، لذا تحتوي الذاكرة على كلمات المرور والمفاتيح ورموز الجلسات وبيانات البطاقات، ويلتقطها تفريغ الذاكرة قبل أن تُمحى. المحو الفوري يقلّص نافذة التعرّض من ساعات أو أيام إلى أجزاء من الثانية.",
   "owner": "عمليات تقنية المعلومات (الخوادم)؛ تطوير التطبيقات؛ مركز العمليات الأمنية"
  }
 },
 {
  "id": "USE-03",
  "dom": "USE",
  "risk": "High",
  "urg": "1–2 Weeks",
  "refs": [
   "PCI:5.2.1",
   "PCI:5.3.1",
   "PCI:5.3.2",
   "N53:si-3",
   "N53:cm-7.5",
   "N53:si-7.15",
   "ISO:8.7",
   "ISO:8.19",
   "CSF:PR.PS-05"
  ],
  "en": {
   "tldr": "Only approved, digitally signed software can run on bank systems, and EDR watches everything else.",
   "q": "Is anti-malware/EDR with behavioral monitoring deployed and automatically updated on all servers and endpoints; and is application allowlisting enforced on critical systems (payment servers, teller PCs, ATMs) so that only authorized, code-signed software can execute?",
   "act": [
    "Compare the EDR console’s device count with the asset inventory (AVM-01) to find unprotected systems.",
    "Verify signatures and engines update automatically, real-time/behavioral scanning is on, and users cannot disable it.",
    "Verify allowlisting policies (e.g., AppLocker/WDAC) are in enforce mode on teller PCs, servers and ATMs.",
    "Verify software updates and drivers are checked against their code-signing certificates before installation.",
    "With authorization, try to run an unsigned test program on a teller PC and confirm it is blocked and alerted."
   ],
   "just": "Ransomware and memory-reading malware are top threats to a bank. A contractor’s infected USB drive can spread ransomware to the customer database. Allowlisting blocks unknown programs before they run, and code-signing certificates prove software is authentic and unmodified.",
   "owner": "IT Operations (Endpoint); SOC"
  },
  "ar": {
   "tldr": "لا يعمل على أنظمة البنك إلا البرامج المعتمدة والموقّعة رقميًا، وتراقب أداة EDR كل ما عدا ذلك.",
   "q": "هل أدوات مكافحة البرمجيات الخبيثة/EDR مع المراقبة السلوكية منشورة ومحدّثة تلقائيًا على جميع الخوادم والأجهزة الطرفية؟ وهل تُفرض قائمة التطبيقات المسموح بها على الأنظمة الحرجة (خوادم الدفع، أجهزة الصرّافين، أجهزة الصراف الآلي) بحيث لا يعمل إلا البرامج المصرّح بها والموقّعة؟",
   "act": [
    "مقارنة عدد الأجهزة في لوحة EDR بسجل الأصول (AVM-01) لاكتشاف الأنظمة غير المحمية.",
    "التحقق من التحديث التلقائي للتواقيع والمحرّكات، وتفعيل الفحص الفوري/السلوكي، وعدم قدرة المستخدمين على تعطيله.",
    "التحقق من أن سياسات قوائم السماح (مثل AppLocker/WDAC) في وضع الفرض على أجهزة الصرّافين والخوادم وأجهزة الصراف.",
    "التحقق من فحص تحديثات البرامج وبرامج التشغيل مقابل شهادات توقيع الشيفرة قبل التثبيت.",
    "بتصريح، محاولة تشغيل برنامج اختبار غير موقّع على جهاز صرّاف والتأكد من حظره وإطلاق تنبيه."
   ],
   "just": "برامج الفدية والبرمجيات الخبيثة التي تقرأ الذاكرة من أكبر التهديدات للبنوك، وقد تنشر ذاكرة USB مصابة لدى متعاقد برامج الفدية إلى قاعدة بيانات العملاء. قوائم السماح تمنع البرامج المجهولة قبل تشغيلها، وشهادات توقيع الشيفرة تثبت أن البرنامج أصلي ولم يُعدَّل.",
   "owner": "عمليات تقنية المعلومات (الأجهزة الطرفية)؛ مركز العمليات الأمنية"
  }
 },
 {
  "id": "USE-04",
  "dom": "USE",
  "risk": "Low",
  "urg": "1–3 Months",
  "refs": [
   "N53:sc-39",
   "DOC:IR8320",
   "ISO:5.23",
   "CSF:PR.DS-10"
  ],
  "en": {
   "tldr": "Sensitive analytics run in the cloud are protected while in use by hardware memory encryption and trusted execution environments.",
   "q": "Where the bank processes customer or card data on cloud or shared virtualized infrastructure (e.g., fraud-detection or credit-scoring analytics), is data in use protected by confidential-computing technology (per-VM memory encryption such as AMD SEV-SNP or Intel TDX, or secure enclaves) with remote attestation, and are keys kept in an HSM rather than in ordinary VM memory?",
   "act": [
    "Inventory cloud workloads that handle customer or card data and record whether they run on confidential-computing instance types.",
    "Verify attestation is checked before secrets (e.g., database keys) are released to a workload.",
    "Verify the cloud contract and shared-responsibility matrix address hypervisor and cloud-administrator access to memory.",
    "Enhancement: run fraud-model scoring inside a TEE so the cloud provider’s administrators cannot see raw customer data."
   ],
   "just": "On shared infrastructure, a compromised hypervisor, rogue cloud administrator or neighboring tenant could read a VM’s memory. Per-VM memory encryption and TEEs isolate data in use. Side channels remain a limitation, so constant-time code is still needed.",
   "owner": "Cloud Architecture team; CISO"
  },
  "ar": {
   "tldr": "التحليلات الحساسة التي تعمل في السحابة محمية أثناء الاستخدام بتشفير الذاكرة في العتاد وبيئات التنفيذ الموثوقة.",
   "q": "حيثما يعالج البنك بيانات العملاء أو البطاقات على بنية سحابية أو افتراضية مشتركة (مثل تحليلات كشف الاحتيال أو التصنيف الائتماني)، هل تُحمى البيانات قيد الاستخدام بتقنيات الحوسبة السرية (تشفير ذاكرة لكل جهاز افتراضي مثل AMD SEV-SNP أو Intel TDX، أو الجيوب الآمنة) مع الإثبات عن بُعد؟ وهل تُحفظ المفاتيح في HSM بدلًا من ذاكرة الجهاز الافتراضي العادية؟",
   "act": [
    "حصر أعباء العمل السحابية التي تعالج بيانات العملاء أو البطاقات وتسجيل ما إذا كانت تعمل على أنواع خوادم تدعم الحوسبة السرية.",
    "التحقق من فحص الإثبات (Attestation) قبل تسليم الأسرار (مثل مفاتيح قاعدة البيانات) إلى عبء العمل.",
    "التحقق من أن العقد السحابي ومصفوفة المسؤولية المشتركة يعالجان وصول المشرف الافتراضي (Hypervisor) ومسؤولي السحابة إلى الذاكرة.",
    "تحسين: تشغيل نموذج تقييم الاحتيال داخل بيئة تنفيذ موثوقة (TEE) بحيث لا يرى مسؤولو مزوّد السحابة بيانات العملاء الخام."
   ],
   "just": "على البنية المشتركة قد يقرأ مشرف افتراضي مخترق أو مسؤول سحابة سيئ النية أو مستأجر مجاور ذاكرة الجهاز الافتراضي. تشفير الذاكرة لكل جهاز افتراضي وبيئات TEE يعزلان البيانات قيد الاستخدام. تبقى هجمات القنوات الجانبية قيدًا، لذا تظل البرمجة ثابتة الزمن ضرورية.",
   "owner": "فريق البنية السحابية؛ مدير أمن المعلومات"
  }
 },
 {
  "id": "IRB-01",
  "dom": "IRB",
  "risk": "High",
  "urg": "1–2 Weeks",
  "refs": [
   "PCI:10.2.1",
   "PCI:10.2.1.1",
   "PCI:10.3.3",
   "PCI:10.3.4",
   "PCI:10.5.1",
   "PCI:10.6.1",
   "N53:au-2",
   "N53:au-9",
   "N53:au-11",
   "N53:au-8",
   "ISO:8.15",
   "ISO:8.17",
   "CSF:PR.PS-04"
  ],
  "en": {
   "tldr": "Every access to card data and every admin action is logged to a SIEM, protected from tampering, time-synchronized and kept for 12 months.",
   "q": "Are audit logs enabled on all CDE systems (capturing all user access to card data and all privileged actions), centralized in a SIEM, protected from modification with change-detection alerts, time-synchronized, and kept for at least 12 months with the latest three months immediately available?",
   "act": [
    "Sample five CDE systems and verify logging is enabled and forwarding to the SIEM without gaps.",
    "Verify log storage is append-only or immutable, that file-integrity monitoring alerts on log changes, and that administrators cannot delete logs.",
    "Verify all systems synchronize time from designated internal time servers.",
    "Verify retention settings: 12 months in total, 3 months online."
   ],
   "just": "Logs are the forensic trail for investigations and compliance. Tamper-resistant logs stop insiders from covering their tracks, and synchronized clocks are needed to correlate events across systems.",
   "owner": "SOC; IT Operations"
  },
  "ar": {
   "tldr": "كل وصول إلى بيانات البطاقات وكل إجراء إداري يُسجَّل في نظام SIEM، ومحمي من العبث، ومتزامن زمنيًا، ويُحفظ 12 شهرًا.",
   "q": "هل سجلات التدقيق مفعّلة على جميع أنظمة بيئة CDE (تسجّل كل وصول للمستخدمين إلى بيانات البطاقات وكل الإجراءات ذات الصلاحيات العالية)، ومركزية في نظام SIEM، ومحمية من التعديل مع تنبيهات عند التغيير، ومتزامنة زمنيًا، وتُحفظ 12 شهرًا على الأقل مع إتاحة آخر ثلاثة أشهر فورًا؟",
   "act": [
    "أخذ عيّنة من خمسة أنظمة في بيئة CDE والتحقق من تفعيل التسجيل وإرساله إلى SIEM دون انقطاع.",
    "التحقق من أن تخزين السجلات للإضافة فقط أو غير قابل للتعديل، وأن مراقبة سلامة الملفات تطلق تنبيهًا عند تغيير السجلات، وأن المسؤولين لا يستطيعون حذفها.",
    "التحقق من مزامنة الوقت على جميع الأنظمة من خوادم وقت داخلية محددة.",
    "التحقق من إعدادات الاحتفاظ: 12 شهرًا إجمالًا، و3 أشهر متاحة مباشرة."
   ],
   "just": "السجلات هي الأثر الجنائي للتحقيقات والامتثال. السجلات المقاومة للعبث تمنع المطلعين من إخفاء آثارهم، وتزامن الساعات ضروري لربط الأحداث عبر الأنظمة.",
   "owner": "مركز العمليات الأمنية؛ عمليات تقنية المعلومات"
  }
 },
 {
  "id": "IRB-02",
  "dom": "IRB",
  "risk": "High",
  "urg": "1–2 Weeks",
  "refs": [
   "PCI:10.4.1",
   "PCI:10.4.1.1",
   "PCI:11.5.1",
   "N53:si-4",
   "N53:au-6",
   "N53:ac-2.12",
   "ISO:8.16",
   "CSF:DE.CM-01",
   "CSF:DE.CM-03",
   "CSF:DE.AE-03"
  ],
  "en": {
   "tldr": "The SOC watches network traffic, endpoints and user behavior every day and can contain threats quickly.",
   "q": "Is traffic at the CDE perimeter and at critical internal points monitored by IDS/IPS or NDR; are security logs reviewed at least daily with automated tools (SIEM correlation, UEBA); and can the SOC contain threats quickly (isolate an endpoint, block an IP, disable an account) through EDR/XDR?",
   "act": [
    "Verify IDS/IPS or NDR sensors sit at the CDE perimeter and key internal chokepoints, with current signatures.",
    "Verify SIEM correlation rules exist for key scenarios: brute force, impossible travel, mass downloads, privileged-account misuse.",
    "Verify UEBA baselines exist for privileged and high-risk users (e.g., DBAs, tellers with unusual look-up volumes).",
    "Walk through three recent alerts end-to-end and measure time to triage and containment.",
    "Verify 24/7 monitoring coverage (in-house or managed SOC)."
   ],
   "just": "Prevention eventually fails, and detection and response limit the damage. Each tool covers a gap: EDR sees endpoints, NDR sees the network, UEBA spots abnormal behavior, and XDR/SIEM correlate alerts across sources.",
   "owner": "Security Operations Center (SOC)"
  },
  "ar": {
   "tldr": "يراقب مركز العمليات الأمنية حركة الشبكة والأجهزة وسلوك المستخدمين يوميًا ويستطيع احتواء التهديدات بسرعة.",
   "q": "هل تُراقَب الحركة عند حدود بيئة CDE وعند النقاط الداخلية الحرجة بأنظمة IDS/IPS أو NDR؟ وهل تُراجَع السجلات الأمنية يوميًا على الأقل بأدوات آلية (ربط الأحداث في SIEM وتحليل سلوك المستخدمين UEBA)؟ وهل يستطيع مركز العمليات الأمنية احتواء التهديدات بسرعة (عزل جهاز، حظر عنوان IP، تعطيل حساب) عبر EDR/XDR؟",
   "act": [
    "التحقق من وجود مستشعرات IDS/IPS أو NDR عند حدود بيئة CDE ونقاط الاختناق الداخلية الرئيسية مع تواقيع محدّثة.",
    "التحقق من وجود قواعد ربط في SIEM للسيناريوهات الأساسية: التخمين بالقوة الغاشمة، والسفر المستحيل، والتنزيل الجماعي، وإساءة استخدام الحسابات المميّزة.",
    "التحقق من وجود خطوط أساس UEBA للمستخدمين ذوي الصلاحيات والمخاطر العالية (مثل مسؤولي قواعد البيانات والصرّافين ذوي أحجام الاستعلام غير المعتادة).",
    "تتبّع ثلاثة تنبيهات حديثة من البداية للنهاية وقياس زمن الفرز والاحتواء.",
    "التحقق من تغطية المراقبة على مدار الساعة طوال الأسبوع (داخليًا أو عبر مركز مُدار)."
   ],
   "just": "الوقاية تفشل في النهاية، والاكتشاف والاستجابة يحدّان من الضرر. كل أداة تسدّ فجوة: EDR يرى الأجهزة، وNDR يرى الشبكة، وUEBA يرصد السلوك غير الطبيعي، وXDR/SIEM يربطان التنبيهات من مصادر متعددة.",
   "owner": "مركز العمليات الأمنية (SOC)"
  }
 },
 {
  "id": "IRB-03",
  "dom": "IRB",
  "risk": "High",
  "urg": "1–2 Weeks",
  "refs": [
   "PCI:12.10.1",
   "PCI:12.10.2",
   "PCI:12.10.4",
   "PCI:12.10.5",
   "PCI:12.10.6",
   "N53:ir-4",
   "N53:ir-8",
   "N53:ir-3",
   "DOC:SP800-61r3",
   "ISO:5.24",
   "ISO:5.26",
   "CSF:RS.MA-01",
   "CSF:RS.MI-01"
  ],
  "en": {
   "tldr": "There is a tested incident playbook: who does what, how to contain the incident, and who must be notified.",
   "q": "Does the bank have an approved incident response plan that defines roles, communication and notification (payment brands, acquirers, regulators), containment steps per incident type, and recovery; is it tested at least every 12 months and updated after each incident; and are responders trained?",
   "act": [
    "Review the plan for roles (incident lead, legal, communications), contact lists, escalation paths and brand/regulator notification.",
    "Verify playbooks exist for ransomware, card-data breach, DDoS and insider data theft, with containment and eradication steps.",
    "Obtain the latest tabletop or simulation exercise (less than 12 months old) and evidence the plan was updated with lessons learned.",
    "Verify responder training records and evidence-handling procedures.",
    "Verify alerts from IDS/IPS, file-integrity monitoring and rogue-wireless detection feed into the response process."
   ],
   "just": "Without a plan, response is slow and chaotic, which increases damage, downtime and regulatory penalties. Respond is the final layer of defense, after deter, prevent and detect.",
   "owner": "CISO; Incident Response team; Legal & Compliance"
  },
  "ar": {
   "tldr": "يوجد دليل مُختبَر للاستجابة للحوادث: من يفعل ماذا، وكيف يُحتوى الحادث، ومن يجب إبلاغه.",
   "q": "هل لدى البنك خطة معتمدة للاستجابة للحوادث تحدد الأدوار والتواصل والإبلاغ (العلامات التجارية للبطاقات، البنوك المحصّلة، الجهات الرقابية)، وخطوات الاحتواء لكل نوع حادث، والتعافي؟ وهل تُختبر كل 12 شهرًا على الأقل وتُحدَّث بعد كل حادث؟ وهل المستجيبون مدرّبون؟",
   "act": [
    "مراجعة الخطة من حيث الأدوار (قائد الحادث، الشؤون القانونية، الاتصال)، وقوائم جهات الاتصال، ومسارات التصعيد، وإبلاغ العلامات التجارية والجهات الرقابية.",
    "التحقق من وجود أدلة تشغيل لبرامج الفدية واختراق بيانات البطاقات وهجمات DDoS وسرقة البيانات من الداخل، مع خطوات الاحتواء والإزالة.",
    "الحصول على أحدث تمرين محاكاة أو تمرين مكتبي (أقل من 12 شهرًا) ودليل على تحديث الخطة بالدروس المستفادة.",
    "التحقق من سجلات تدريب المستجيبين وإجراءات التعامل مع الأدلة.",
    "التحقق من أن تنبيهات IDS/IPS ومراقبة سلامة الملفات واكتشاف الشبكات اللاسلكية الدخيلة تغذّي عملية الاستجابة."
   ],
   "just": "بدون خطة تكون الاستجابة بطيئة وفوضوية، مما يزيد الضرر وفترة التوقف والعقوبات التنظيمية. الاستجابة هي خط الدفاع الأخير بعد الردع والمنع والاكتشاف.",
   "owner": "مدير أمن المعلومات؛ فريق الاستجابة للحوادث؛ الشؤون القانونية والامتثال"
  }
 },
 {
  "id": "IRB-04",
  "dom": "IRB",
  "risk": "High",
  "urg": "1–2 Weeks",
  "refs": [
   "PCI:9.4.1.1",
   "PCI:12.10.1",
   "N53:cp-9",
   "N53:cp-4",
   "N53:cp-10",
   "ISO:8.13",
   "ISO:5.30",
   "CSF:PR.DS-11",
   "CSF:RC.RP-01"
  ],
  "en": {
   "tldr": "Critical data has encrypted, offline or immutable backups that are restore-tested, so ransomware cannot stop the bank.",
   "q": "Are core banking, card and customer data backed up regularly with at least one offline or immutable copy; are backups encrypted and physically secured; are restores tested against defined recovery time and recovery point objectives (RTO/RPO); and is the disaster-recovery site tested at least once a year?",
   "act": [
    "Review the backup design (e.g., 3 copies, 2 media types, 1 offsite/offline) and verify an immutable or air-gapped copy exists.",
    "Verify backups and VM snapshots are encrypted and offline media is stored in a secure, access-controlled location.",
    "Obtain the latest restore-test results and compare them with RTO/RPO targets.",
    "Obtain the latest disaster-recovery failover test report."
   ],
   "just": "Ransomware targets availability. A bank that cannot restore its data cannot serve customers. An unencrypted backup or VM snapshot leaks the full system state, including credentials.",
   "owner": "IT Operations (Backup); Business Continuity Manager"
  },
  "ar": {
   "tldr": "للبيانات الحرجة نسخ احتياطية مشفّرة وغير متصلة أو غير قابلة للتعديل ومُختبرة الاستعادة، فلا تستطيع برامج الفدية إيقاف البنك.",
   "q": "هل تُنسخ بيانات النظام المصرفي الأساسي والبطاقات والعملاء احتياطيًا بانتظام مع نسخة واحدة على الأقل غير متصلة أو غير قابلة للتعديل؟ وهل النسخ مشفّرة ومؤمّنة ماديًا؟ وهل تُختبر الاستعادة مقابل أهداف زمن الاستعادة ونقطة الاستعادة (RTO/RPO)؟ وهل يُختبر موقع التعافي من الكوارث مرة سنويًا على الأقل؟",
   "act": [
    "مراجعة تصميم النسخ الاحتياطي (مثل 3 نسخ، على نوعين من الوسائط، نسخة واحدة خارج الموقع/غير متصلة) والتحقق من وجود نسخة غير قابلة للتعديل أو معزولة.",
    "التحقق من تشفير النسخ الاحتياطية ولقطات الأجهزة الافتراضية، وتخزين الوسائط غير المتصلة في مكان آمن ومقيّد الوصول.",
    "الحصول على أحدث نتائج اختبار الاستعادة ومقارنتها بأهداف RTO/RPO.",
    "الحصول على أحدث تقرير لاختبار التحويل إلى موقع التعافي من الكوارث."
   ],
   "just": "برامج الفدية تستهدف الإتاحة، والبنك الذي لا يستطيع استعادة بياناته لا يستطيع خدمة عملائه. والنسخة الاحتياطية أو لقطة الجهاز الافتراضي غير المشفّرة تكشف حالة النظام كاملة بما فيها بيانات الاعتماد.",
   "owner": "عمليات تقنية المعلومات (النسخ الاحتياطي)؛ مدير استمرارية الأعمال"
  }
 }
]);
