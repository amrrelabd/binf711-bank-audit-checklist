/* Area 3 - Network & data in transit
   Reviewed and maintained by: 99Mohamed
   Each item: id, dom (domain), risk (High/Medium/Low), urg (Immediate / 1–2 Weeks / 1–3 Months),
   refs (keys into the reference library in data.js), en and ar (tldr, q = audit question, act = action items,
   just = justification, owner = responsible stakeholder).
   Edit only the text inside the quote marks. If this file has an error, the site falls back to the original items. */
window.AUDIT_ITEMS = (window.AUDIT_ITEMS || []).concat([
 {
  "id": "NET-01",
  "dom": "NET",
  "risk": "High",
  "urg": "Immediate",
  "refs": [
   "PCI:4.2.1",
   "PCI:12.3.3",
   "N53:sc-8",
   "N53:sc-8.1",
   "DOC:SP800-52r2",
   "ISO:8.24",
   "CSF:PR.DS-02"
  ],
  "en": {
   "tldr": "All customer and card data on the network travels over TLS 1.2 or higher with strong ciphers; SSL and TLS 1.0/1.1 are switched off.",
   "q": "Do online and mobile banking, APIs, card-network links and internal services carrying card or customer data use only secure TLS versions (1.2 or 1.3) with strong cipher suites and no fallback to SSL or TLS 1.0/1.1; and is the list of protocols and cipher suites documented and reviewed at least every 12 months?",
   "act": [
    "Scan all public endpoints with a TLS scanner and confirm no SSLv3/TLS 1.0/1.1, no weak ciphers (RC4, DES/3DES, export suites), and forward-secret (ephemeral Diffie-Hellman) key exchange.",
    "Verify internal links carrying PAN (e.g., to the payment switch) are encrypted as well.",
    "Verify the cipher-suite and protocol inventory exists and was reviewed within the last 12 months.",
    "Confirm HTTP redirects to HTTPS and HSTS is enabled on online-banking sites.",
    "Enhancement: enable TLS 1.3 wherever supported."
   ],
   "just": "Unencrypted or weakly encrypted traffic lets an on-path (man-in-the-middle) attacker read or alter transactions. Legacy ciphers such as RC4 and DES no longer provide adequate security. PCI DSS forbids fallback to insecure protocol versions.",
   "owner": "IT Infrastructure; Application Development"
  },
  "ar": {
   "tldr": "كل بيانات العملاء والبطاقات على الشبكة تنتقل عبر TLS 1.2 أو أحدث بتشفير قوي؛ وSSL وTLS 1.0/1.1 معطّلة.",
   "q": "هل تستخدم الخدمات المصرفية عبر الإنترنت والهاتف وواجهات البرمجة وروابط شبكات البطاقات والخدمات الداخلية التي تنقل بيانات البطاقات أو العملاء إصدارات TLS الآمنة فقط (1.2 أو 1.3) بمجموعات تشفير قوية ودون الرجوع إلى SSL أو TLS 1.0/1.1؟ وهل قائمة البروتوكولات ومجموعات التشفير موثّقة وتُراجع كل 12 شهرًا على الأقل؟",
   "act": [
    "فحص جميع النقاط العامة بأداة فحص TLS والتأكد من عدم دعم SSLv3/TLS 1.0/1.1، وعدم وجود تشفير ضعيف (RC4 وDES/3DES ومجموعات التصدير)، واستخدام تبادل مفاتيح بسرية أمامية (Diffie-Hellman المؤقت).",
    "التحقق من تشفير الروابط الداخلية التي تنقل أرقام البطاقات أيضًا (مثل الربط مع محوّل المدفوعات).",
    "التحقق من وجود سجل لمجموعات التشفير والبروتوكولات وأنه رُوجع خلال آخر 12 شهرًا.",
    "التأكد من تحويل HTTP إلى HTTPS وتفعيل HSTS على مواقع الخدمات المصرفية الإلكترونية.",
    "تحسين: تفعيل TLS 1.3 حيثما كان مدعومًا."
   ],
   "just": "الاتصالات غير المشفرة أو ضعيفة التشفير تمكّن المهاجم الوسيط من قراءة المعاملات أو تعديلها. الخوارزميات القديمة مثل RC4 وDES لم تعد توفر أمانًا كافيًا، ويمنع PCI DSS الرجوع إلى إصدارات البروتوكول غير الآمنة.",
   "owner": "البنية التحتية لتقنية المعلومات؛ تطوير التطبيقات"
  }
 },
 {
  "id": "NET-03",
  "dom": "NET",
  "risk": "Medium",
  "urg": "1–3 Months",
  "refs": [
   "PCI:4.2.1",
   "N53:ac-17",
   "N53:ac-17.2",
   "DOC:SP800-77r1",
   "ISO:6.7",
   "CSF:PR.DS-02"
  ],
  "en": {
   "tldr": "Branch-to-headquarters links and remote-staff connections run through authenticated, encrypted VPN tunnels.",
   "q": "Are branch-to-headquarters links and remote-staff connections protected by VPNs that use IPsec ESP (confidentiality and integrity) or a TLS VPN, with certificate-based IKE authentication and strong algorithms; and are only documented, authorized types of remote access allowed?",
   "act": [
    "Review site-to-site VPN configurations: verify ESP with strong encryption and integrity (e.g., AES-GCM), IKEv2, and certificate authentication instead of shared pre-shared keys.",
    "Verify no tunnel carrying sensitive traffic uses AH only or null encryption (AH provides integrity but no confidentiality).",
    "Verify remote-access VPN enforces MFA (see ACC-01) and a device-health check before connecting.",
    "Confirm there is a documented list of allowed remote-access types and their approvals.",
    "Enhancement: replace remaining pre-shared keys with certificates issued by the internal CA, with automated renewal."
   ],
   "just": "Branch traffic over ISP or public links is exposed to eavesdropping, replay and spoofing without IPsec. ESP provides confidentiality plus integrity and anti-replay; AH alone protects integrity and authentication only.",
   "owner": "IT Infrastructure (Network)"
  },
  "ar": {
   "tldr": "روابط الفروع بالمقر الرئيسي واتصالات الموظفين عن بُعد تمر عبر أنفاق VPN موثّقة ومشفّرة.",
   "q": "هل روابط الفروع بالمقر الرئيسي واتصالات الموظفين عن بُعد محمية بشبكات VPN تستخدم IPsec ESP (السرية والسلامة) أو VPN عبر TLS، مع مصادقة IKE قائمة على الشهادات وخوارزميات قوية؟ وهل يُسمح فقط بأنواع وصول عن بُعد موثّقة ومصرّح بها؟",
   "act": [
    "مراجعة إعدادات VPN بين المواقع: التحقق من استخدام ESP بتشفير وسلامة قويين (مثل AES-GCM) وIKEv2 والمصادقة بالشهادات بدلًا من المفاتيح المشتركة مسبقًا.",
    "التحقق من عدم استخدام AH وحده أو تشفير فارغ في أي نفق ينقل بيانات حساسة (AH يوفر السلامة دون السرية).",
    "التحقق من أن VPN الوصول عن بُعد يفرض MFA (انظر ACC-01) وفحص سلامة الجهاز قبل الاتصال.",
    "التأكد من وجود قائمة موثّقة بأنواع الوصول عن بُعد المسموح بها واعتماداتها.",
    "تحسين: استبدال المفاتيح المشتركة المتبقية بشهادات من جهة الإصدار الداخلية مع تجديد آلي."
   ],
   "just": "بدون IPsec تتعرض حركة الفروع عبر روابط مزوّد الخدمة أو الشبكات العامة للتنصت وإعادة الإرسال والانتحال. يوفر ESP السرية مع السلامة ومنع إعادة الإرسال، بينما يحمي AH وحده السلامة والمصادقة فقط.",
   "owner": "البنية التحتية لتقنية المعلومات (الشبكات)"
  }
 },
 {
  "id": "NET-04",
  "dom": "NET",
  "risk": "High",
  "urg": "1–2 Weeks",
  "refs": [
   "PCI:1.3.1",
   "PCI:1.3.2",
   "PCI:1.4.1",
   "PCI:11.4.5",
   "N53:sc-7",
   "N53:sc-7.5",
   "ISO:8.22",
   "CSF:PR.IR-01"
  ],
  "en": {
   "tldr": "The card environment sits in its own network segment; firewalls allow only needed traffic, and the segmentation is penetration-tested every year.",
   "q": "Is the cardholder data environment separated from the corporate network, branches and the internet by firewalls/network security controls that deny by default and allow only necessary inbound and outbound traffic; and is this segmentation penetration-tested at least every 12 months?",
   "act": [
    "Review the network diagram and confirm the CDE, the DMZ (internet-facing online banking), the corporate LAN and guest networks are separate zones.",
    "Review firewall rule sets: verify a default-deny rule, no “any-any” rules, and a business justification and owner for every rule.",
    "Verify outbound traffic from the CDE is restricted, to block data exfiltration.",
    "Obtain the latest segmentation penetration test (less than 12 months old) and verify its findings were closed.",
    "Enhancement: add internal VLAN segmentation between branch user, ATM and management networks."
   ],
   "just": "On a flat network one infected workstation can reach card systems (lateral movement). Segmentation contains attacks and reduces PCI scope. “Deny by default” applies the fail-safe defaults principle to the network.",
   "owner": "IT Infrastructure (Network); CISO"
  },
  "ar": {
   "tldr": "بيئة البطاقات في قطاع شبكي مستقل؛ والجدران النارية لا تسمح إلا بالحركة اللازمة، ويُختبر هذا الفصل باختبار اختراق سنويًا.",
   "q": "هل بيئة بيانات حاملي البطاقات مفصولة عن شبكة الشركة والفروع والإنترنت بجدران نارية أو ضوابط أمن شبكي ترفض افتراضيًا ولا تسمح إلا بالحركة الواردة والصادرة الضرورية؟ وهل يُختبر هذا التقسيم باختبار اختراق كل 12 شهرًا على الأقل؟",
   "act": [
    "مراجعة مخطط الشبكة والتأكد من أن بيئة CDE والمنطقة منزوعة السلاح DMZ (الخدمات المصرفية عبر الإنترنت) والشبكة الداخلية وشبكات الضيوف مناطق منفصلة.",
    "مراجعة قواعد الجدار الناري: التحقق من وجود قاعدة رفض افتراضي، وعدم وجود قواعد «any-any»، ووجود مبرر عمل ومالك لكل قاعدة.",
    "التحقق من تقييد الحركة الصادرة من بيئة CDE لمنع تسريب البيانات.",
    "الحصول على آخر اختبار اختراق للتقسيم (أقل من 12 شهرًا) والتحقق من إغلاق نتائجه.",
    "تحسين: إضافة تقسيم داخلي بالشبكات المحلية الافتراضية (VLAN) بين شبكات مستخدمي الفروع وأجهزة الصراف والإدارة."
   ],
   "just": "في الشبكة المسطحة يستطيع جهاز مصاب واحد الوصول إلى أنظمة البطاقات (الحركة الجانبية). التقسيم يحتوي الهجمات ويقلص نطاق PCI. «الرفض افتراضيًا» تطبيق لمبدأ الإعدادات الافتراضية الآمنة على الشبكة.",
   "owner": "البنية التحتية لتقنية المعلومات (الشبكات)؛ مدير أمن المعلومات"
  }
 },
 {
  "id": "NET-05",
  "dom": "NET",
  "risk": "Medium",
  "urg": "1–3 Months",
  "refs": [
   "PCI:2.2.1",
   "N53:cm-6",
   "ISO:8.20",
   "CSF:PR.PS-01"
  ],
  "en": {
   "tldr": "Switches block ARP spoofing, so a rogue device on the LAN cannot become a man-in-the-middle.",
   "q": "Are branch and data-center switches hardened to a documented configuration standard (Dynamic ARP Inspection with DHCP snooping, port security, VLAN separation, and static ARP entries for critical gateways) so that a rogue device cannot poison ARP caches to intercept traffic?",
   "act": [
    "Review the switch configuration standard and sample configurations; verify DHCP snooping and Dynamic ARP Inspection are enabled on user VLANs.",
    "Verify port security limits MAC addresses per port and that unused ports are disabled.",
    "Verify static ARP entries are set for core gateways and critical servers where practical.",
    "With written authorization, attempt ARP spoofing from an audit laptop on a branch VLAN and confirm it is blocked or alerted.",
    "Enhancement: send ARP-spoofing detection alerts to the SIEM/NDR."
   ],
   "just": "ARP is stateless: hosts accept unsolicited replies, so any device on the LAN can redirect gateway traffic to itself. That enables eavesdropping, man-in-the-middle attacks, session hijacking and denial of service. Standards require such defenses through hardened configuration baselines.",
   "owner": "IT Infrastructure (Network)"
  },
  "ar": {
   "tldr": "المحوّلات تمنع انتحال ARP، فلا يستطيع جهاز دخيل على الشبكة المحلية أن يصبح وسيطًا في الاتصال.",
   "q": "هل محوّلات الفروع ومركز البيانات مُحصّنة وفق معيار إعدادات موثّق (فحص ARP الديناميكي مع تتبّع DHCP، وأمن المنافذ، والفصل بالشبكات الافتراضية VLAN، وإدخالات ARP ثابتة للبوابات الحرجة) بحيث لا يستطيع جهاز دخيل تسميم ذاكرة ARP لاعتراض الحركة؟",
   "act": [
    "مراجعة معيار إعدادات المحوّلات وعيّنة من الإعدادات؛ والتحقق من تفعيل DHCP Snooping وDynamic ARP Inspection على شبكات المستخدمين.",
    "التحقق من أن أمن المنافذ يحدّ عدد عناوين MAC لكل منفذ وأن المنافذ غير المستخدمة معطّلة.",
    "التحقق من ضبط إدخالات ARP ثابتة للبوابات الرئيسية والخوادم الحرجة حيثما أمكن.",
    "بتصريح مكتوب، محاولة انتحال ARP من حاسوب التدقيق على شبكة فرع والتأكد من منعها أو إطلاق تنبيه.",
    "تحسين: إرسال تنبيهات اكتشاف انتحال ARP إلى نظام SIEM/NDR."
   ],
   "just": "بروتوكول ARP عديم الحالة: تقبل الأجهزة الردود غير المطلوبة، فيستطيع أي جهاز على الشبكة المحلية توجيه حركة البوابة إلى نفسه. هذا يتيح التنصت وهجمات الوسيط واختطاف الجلسات وحجب الخدمة. تفرض المعايير هذه الدفاعات عبر خطوط أساس إعدادات مُحصّنة.",
   "owner": "البنية التحتية لتقنية المعلومات (الشبكات)"
  }
 },
 {
  "id": "NET-06",
  "dom": "NET",
  "risk": "Medium",
  "urg": "1–3 Months",
  "refs": [
   "PCI:1.3.3",
   "PCI:2.3.1",
   "PCI:4.2.1.2",
   "PCI:11.2.1",
   "N53:ac-18",
   "N53:ac-18.1",
   "ISO:8.20",
   "CSF:PR.IR-01"
  ],
  "en": {
   "tldr": "Branch Wi-Fi uses WPA2/WPA3-Enterprise, guest Wi-Fi is cut off from the card network, and rogue access points are searched for every quarter.",
   "q": "Do corporate wireless networks use WPA2/WPA3-Enterprise with vendor defaults changed; are guest and corporate Wi-Fi separated from the CDE by firewalls; and does the bank scan for unauthorized (rogue) access points at least every three months?",
   "act": [
    "Verify the wireless controller uses WPA3/WPA2-Enterprise (no WEP, WPA-TKIP or open corporate SSIDs) and that default admin passwords and SNMP strings were changed.",
    "Verify branch guest Wi-Fi sits on a separate VLAN behind a firewall, with no route to the CDE or corporate LAN.",
    "Obtain the last quarterly wireless scan and verify any rogue access points found were investigated and removed.",
    "Enhancement: deploy a wireless intrusion-prevention system (WIPS) for continuous rogue-AP detection."
   ],
   "just": "Open or weak Wi-Fi exposes traffic to nearby attackers, while WPA2/WPA3 derive per-client session keys. A rogue access point plugged into a branch network bypasses the perimeter firewall entirely.",
   "owner": "IT Infrastructure (Network)"
  },
  "ar": {
   "tldr": "شبكات Wi-Fi في الفروع تستخدم WPA2/WPA3-Enterprise، وشبكة الضيوف معزولة عن شبكة البطاقات، ويُبحث عن نقاط الوصول الدخيلة كل ربع سنة.",
   "q": "هل تستخدم الشبكات اللاسلكية للشركة WPA2/WPA3-Enterprise مع تغيير الإعدادات الافتراضية للمورّد؟ وهل شبكات الضيوف والشركة اللاسلكية مفصولة عن بيئة CDE بجدران نارية؟ وهل يفحص البنك وجود نقاط وصول غير مصرّح بها كل ثلاثة أشهر على الأقل؟",
   "act": [
    "التحقق من أن وحدة التحكم اللاسلكية تستخدم WPA3/WPA2-Enterprise (لا WEP ولا WPA-TKIP ولا شبكات مفتوحة للشركة) وأن كلمات مرور الإدارة الافتراضية ونصوص SNMP قد غُيّرت.",
    "التحقق من أن شبكة الضيوف في الفروع على شبكة VLAN منفصلة خلف جدار ناري دون أي مسار إلى بيئة CDE أو شبكة الشركة.",
    "الحصول على آخر فحص لاسلكي ربع سنوي والتحقق من التحقيق في أي نقاط وصول دخيلة وإزالتها.",
    "تحسين: نشر نظام لمنع التسلل اللاسلكي (WIPS) لاكتشاف نقاط الوصول الدخيلة باستمرار."
   ],
   "just": "شبكات Wi-Fi المفتوحة أو الضعيفة تكشف الحركة للمهاجمين القريبين، بينما يشتق WPA2/WPA3 مفاتيح جلسة لكل مستخدم. ونقطة الوصول الدخيلة الموصولة بشبكة فرع تتجاوز الجدار الناري الخارجي بالكامل.",
   "owner": "البنية التحتية لتقنية المعلومات (الشبكات)"
  }
 },
 {
  "id": "NET-07",
  "dom": "NET",
  "risk": "High",
  "urg": "1–2 Weeks",
  "refs": [
   "N53:sc-5",
   "ISO:8.6",
   "ISO:8.14",
   "CSF:PR.IR-03",
   "CSF:PR.IR-04"
  ],
  "en": {
   "tldr": "Online banking keeps running during floods (SYN, UDP, ICMP or HTTP floods) instead of going down.",
   "q": "Are internet-facing banking services (online/mobile banking, payment APIs) protected against volumetric, protocol (e.g., SYN flood) and application-layer (e.g., HTTP flood, Slowloris) denial-of-service attacks through upstream DDoS scrubbing, SYN cookies, rate limiting, redundancy and capacity headroom, with a tested DDoS runbook?",
   "act": [
    "Verify a DDoS-mitigation (ISP or cloud scrubbing) service covers online-banking addresses, with a defined activation time.",
    "Verify SYN cookies and short half-open connection timeouts on edge servers and load balancers, and that responses to broadcast pings are disabled (Smurf defense).",
    "Verify rate limiting and bot protection on login and API endpoints.",
    "Review capacity monitoring and the result of the last DDoS simulation or runbook exercise."
   ],
   "just": "Availability is one of the three CIA goals, and an outage means customers cannot make payments. Banks are frequent DDoS targets. SYN cookies let a server keep answering connection requests without storing state for each half-open connection.",
   "owner": "IT Infrastructure; Security Operations Center (SOC)"
  },
  "ar": {
   "tldr": "تبقى الخدمات المصرفية عبر الإنترنت تعمل أثناء هجمات الإغراق (SYN أو UDP أو ICMP أو HTTP) بدلًا من أن تتوقف.",
   "q": "هل الخدمات المصرفية المتاحة على الإنترنت (المصرفية عبر الإنترنت والهاتف، وواجهات الدفع) محمية من هجمات حجب الخدمة الحجمية والبروتوكولية (مثل إغراق SYN) وهجمات طبقة التطبيق (مثل إغراق HTTP وSlowloris) عبر خدمة تنقية DDoS لدى المزوّد، وتقنية SYN cookies، وتحديد معدل الطلبات، والتكرار، وفائض السعة، مع دليل تشغيل مُختبَر لهجمات DDoS؟",
   "act": [
    "التحقق من أن خدمة التخفيف من DDoS (لدى مزوّد الإنترنت أو السحابة) تغطي عناوين الخدمات المصرفية الإلكترونية مع زمن تفعيل محدد.",
    "التحقق من تفعيل SYN cookies وتقصير مهلة الاتصالات نصف المفتوحة على الخوادم وموازنات الحمل الطرفية، وتعطيل الرد على ping البث (دفاع ضد Smurf).",
    "التحقق من تحديد معدل الطلبات والحماية من الروبوتات على صفحات الدخول وواجهات البرمجة.",
    "مراجعة مراقبة السعة ونتيجة آخر محاكاة لهجوم DDoS أو تمرين على دليل التشغيل."
   ],
   "just": "الإتاحة أحد أهداف الثالوث CIA، وانقطاع الخدمة يعني أن العملاء لا يستطيعون الدفع. البنوك هدف متكرر لهجمات DDoS. تسمح SYN cookies للخادم بالاستمرار في الرد على طلبات الاتصال دون تخزين حالة لكل اتصال نصف مفتوح.",
   "owner": "البنية التحتية لتقنية المعلومات؛ مركز العمليات الأمنية (SOC)"
  }
 },
 {
  "id": "AVM-02",
  "dom": "AVM",
  "risk": "High",
  "urg": "1–2 Weeks",
  "refs": [
   "PCI:11.3.1",
   "PCI:11.3.2",
   "PCI:11.4.2",
   "PCI:11.4.3",
   "N53:ra-5",
   "N53:ca-8",
   "ISO:8.8",
   "CSF:ID.RA-01"
  ],
  "en": {
   "tldr": "Systems are scanned every quarter (internal and external) and penetration-tested every year.",
   "q": "Are internal vulnerability scans and external scans by an Approved Scanning Vendor (ASV) run at least every three months, with rescans proving high and critical findings are fixed; and are internal and external penetration tests done at least every 12 months and after significant changes by qualified, independent testers?",
   "act": [
    "Obtain the last four quarters of internal and ASV scan reports and verify passing results or rescans.",
    "Verify scan coverage includes all assets in the inventory (servers, network devices, web applications).",
    "Obtain the latest internal and external penetration-test reports (less than 12 months old) and the remediation tracker.",
    "Verify the testers are organizationally independent of the teams that run the systems."
   ],
   "just": "Vulnerabilities are very hard to find, even after extensive testing. Regular scanning and independent penetration testing find them before attackers do, and give evidence to regulators and the board.",
   "owner": "Vulnerability Management team; CISO"
  },
  "ar": {
   "tldr": "تُفحص الأنظمة كل ربع سنة (داخليًا وخارجيًا) وتُجرى لها اختبارات اختراق كل عام.",
   "q": "هل تُجرى فحوص الثغرات الداخلية والفحوص الخارجية بواسطة جهة فحص معتمدة (ASV) كل ثلاثة أشهر على الأقل، مع إعادة فحص تُثبت إصلاح الثغرات العالية والحرجة؟ وهل تُجرى اختبارات اختراق داخلية وخارجية كل 12 شهرًا على الأقل وبعد التغييرات الجوهرية بواسطة مختبرين مؤهلين ومستقلين؟",
   "act": [
    "الحصول على تقارير الفحص الداخلي وفحص ASV لآخر أربعة أرباع والتحقق من النتائج الناجحة أو إعادة الفحص.",
    "التحقق من أن الفحص يغطي جميع الأصول في السجل (الخوادم، أجهزة الشبكة، تطبيقات الويب).",
    "الحصول على أحدث تقارير اختبار الاختراق الداخلي والخارجي (أقل من 12 شهرًا) ومتتبع المعالجة.",
    "التحقق من استقلالية المختبرين تنظيميًا عن الفرق التي تشغّل الأنظمة."
   ],
   "just": "الثغرات صعبة الاكتشاف جدًا حتى بعد اختبار مكثف. الفحص المنتظم واختبار الاختراق المستقل يكشفانها قبل المهاجمين، ويقدّمان دليلًا للجهات الرقابية ومجلس الإدارة.",
   "owner": "فريق إدارة الثغرات؛ مدير أمن المعلومات"
  }
 },
 {
  "id": "AVM-03",
  "dom": "AVM",
  "risk": "High",
  "urg": "Immediate",
  "refs": [
   "PCI:6.3.1",
   "PCI:6.3.3",
   "N53:si-2",
   "ISO:8.8",
   "CSF:PR.PS-02"
  ],
  "en": {
   "tldr": "Critical security patches are installed within one month; everything else follows a risk ranking.",
   "q": "Are newly published vulnerabilities risk-ranked (critical, high, medium, low); are critical security patches installed on all system components within one month of release; and are other patches applied within risk-based timeframes after testing?",
   "act": [
    "Pull the patch-compliance report for servers, endpoints, network devices and ATMs and check the age of missing critical patches.",
    "Verify a vulnerability intake process (vendor advisories, CVE feeds) that assigns a risk ranking.",
    "Verify patches are tested before production deployment under change management.",
    "Identify end-of-life systems that no longer receive patches and verify compensating controls and an upgrade plan."
   ],
   "just": "Attackers routinely exploit known vulnerabilities for which patches already exist, so every day a critical patch is missing is an open door. PCI DSS sets a one-month deadline for critical patches.",
   "owner": "IT Operations; Vulnerability Management team"
  },
  "ar": {
   "tldr": "تُثبَّت التحديثات الأمنية الحرجة خلال شهر واحد؛ وكل ما عداها وفق تصنيف المخاطر.",
   "q": "هل تُصنَّف الثغرات المنشورة حديثًا حسب المخاطر (حرجة، عالية، متوسطة، منخفضة)؟ وهل تُثبَّت التحديثات الأمنية الحرجة على جميع مكوّنات النظام خلال شهر من صدورها؟ وهل تُطبَّق التحديثات الأخرى خلال مُدد قائمة على المخاطر بعد اختبارها؟",
   "act": [
    "استخراج تقرير الالتزام بالتحديثات للخوادم والأجهزة الطرفية وأجهزة الشبكة وأجهزة الصراف، وفحص عمر التحديثات الحرجة المفقودة.",
    "التحقق من وجود عملية لاستقبال الثغرات (نشرات المورّدين، تغذيات CVE) وتصنيف مخاطرها.",
    "التحقق من اختبار التحديثات قبل نشرها في الإنتاج ضمن إدارة التغيير.",
    "تحديد الأنظمة المنتهية الدعم التي لم تعد تتلقى تحديثات، والتحقق من وجود ضوابط تعويضية وخطة ترقية."
   ],
   "just": "يستغل المهاجمون بانتظام ثغرات معروفة صدرت لها تحديثات بالفعل، فكل يوم يغيب فيه تحديث حرج هو باب مفتوح. يحدد PCI DSS مهلة شهر واحد للتحديثات الحرجة.",
   "owner": "عمليات تقنية المعلومات؛ فريق إدارة الثغرات"
  }
 }
]);
