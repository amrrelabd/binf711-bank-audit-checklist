/* Area 2 - Data at rest, keys & certificates
   Reviewed and maintained by: mgawad2005
   Each item: id, dom (domain), risk (High/Medium/Low), urg (Immediate / 1–2 Weeks / 1–3 Months),
   refs (keys into the reference library in data.js), en and ar (tldr, q = audit question, act = action items,
   just = justification, owner = responsible stakeholder).
   Edit only the text inside the quote marks. If this file has an error, the site falls back to the original items. */
window.AUDIT_ITEMS = (window.AUDIT_ITEMS || []).concat([
 {
  "id": "DAT-01",
  "dom": "DAT",
  "risk": "High",
  "urg": "Immediate",
  "refs": [
   "PCI:3.5.1",
   "N53:sc-28",
   "N53:sc-28.1",
   "ISO:8.24",
   "CSF:PR.DS-01"
  ],
  "en": {
   "tldr": "Card numbers stored anywhere (databases, backups, logs, exports) are encrypted, tokenized, truncated or hashed with a key.",
   "q": "Is the full card number (PAN) rendered unreadable everywhere it is stored (card database, backups, data warehouse, application and debug logs, file exports, VM snapshots) using strong encryption with managed keys, tokenization, truncation, or keyed hashing?",
   "act": [
    "Review the card-data flow diagram and list every place PAN is stored.",
    "With the DBA, query a sample from each store and verify PAN appears only as ciphertext, a token or a truncated value.",
    "Search application and debug logs for full 16-digit card numbers.",
    "Confirm the encryption algorithm (e.g., AES-256) and that its keys are managed per DAT-04 and DAT-05.",
    "Enhancement: replace stored PANs with tokens in non-payment systems (CRM, loyalty, analytics) to shrink PCI scope."
   ],
   "just": "If a database, backup or snapshot is stolen, unreadable PAN means the attacker gets no usable card numbers. This is the central PCI DSS protection for stored card data; tokenization and AES are the course’s standard methods for protecting data at rest.",
   "owner": "Database Administration; Application Development; CISO"
  },
  "ar": {
   "tldr": "أرقام البطاقات المخزّنة في أي مكان (قواعد البيانات، النسخ الاحتياطية، السجلات، الملفات المصدّرة) مشفّرة أو مستبدلة برموز أو مقتطعة أو مجزّأة بمفتاح.",
   "q": "هل يُجعل رقم البطاقة الكامل (PAN) غير قابل للقراءة في كل مكان يُخزَّن فيه (قاعدة بيانات البطاقات، النسخ الاحتياطية، مستودع البيانات، سجلات التطبيقات وسجلات التصحيح، الملفات المصدّرة، لقطات الأجهزة الافتراضية) باستخدام تشفير قوي بمفاتيح مُدارة أو الترميز (Tokenization) أو الاقتطاع أو التجزئة بمفتاح؟",
   "act": [
    "مراجعة مخطط تدفق بيانات البطاقات وحصر كل مكان يُخزَّن فيه رقم البطاقة.",
    "الاستعلام مع مسؤول قاعدة البيانات عن عيّنة من كل مخزن والتحقق من ظهور رقم البطاقة كنص مشفّر أو رمز أو قيمة مقتطعة فقط.",
    "البحث في سجلات التطبيقات وسجلات التصحيح عن أرقام بطاقات كاملة من 16 رقمًا.",
    "التأكد من خوارزمية التشفير (مثل AES-256) وأن مفاتيحها تُدار وفق البندين DAT-04 وDAT-05.",
    "تحسين: استبدال أرقام البطاقات المخزّنة برموز في الأنظمة غير المختصة بالدفع (إدارة العملاء، الولاء، التحليلات) لتقليص نطاق PCI."
   ],
   "just": "إذا سُرقت قاعدة بيانات أو نسخة احتياطية أو لقطة، فإن جعل رقم البطاقة غير قابل للقراءة يعني ألّا يحصل المهاجم على أرقام صالحة. هذه هي الحماية المحورية في PCI DSS لبيانات البطاقات المخزّنة، والترميز وAES هما طريقتا المقرر المعتمدتان لحماية البيانات الساكنة.",
   "owner": "إدارة قواعد البيانات؛ تطوير التطبيقات؛ مدير أمن المعلومات"
  }
 },
 {
  "id": "DAT-02",
  "dom": "DAT",
  "risk": "High",
  "urg": "1–2 Weeks",
  "refs": [
   "PCI:3.5.1.1",
   "N53:sc-13",
   "ISO:8.24",
   "CSF:PR.DS-01"
  ],
  "en": {
   "tldr": "Hashed card numbers use a secret-keyed hash (e.g., HMAC-SHA-256), never plain SHA or MD5.",
   "q": "Where card numbers are hashed (for look-ups, fraud matching or de-duplication), are the hashes keyed cryptographic hashes of the entire PAN, e.g., HMAC-SHA-256 with a protected secret key, rather than unkeyed SHA-256, SHA-1 or MD5?",
   "act": [
    "Identify every system that stores PAN hashes and obtain the hashing method from code or configuration.",
    "Verify the hash is keyed (HMAC) over the full PAN and that the key is stored and rotated like other cryptographic keys.",
    "Verify MD5 and SHA-1 are not used for PAN protection or integrity checks anywhere.",
    "Confirm hashed and truncated versions of the same PAN cannot be correlated to rebuild the full number.",
    "Enhancement: re-hash legacy unkeyed values with HMAC in the next maintenance window."
   ],
   "just": "Card numbers have a small search space (known issuer prefix, check digit), so an unkeyed hash can be reversed by brute force. A MAC, h = H(k, M), cannot be computed without the secret key. MD5 is broken and SHA-1 has shown weaknesses. Keyed hashing has been mandatory for PAN under PCI DSS since 31 March 2025.",
   "owner": "Application Development; Cryptography / PKI team"
  },
  "ar": {
   "tldr": "أرقام البطاقات المجزّأة تستخدم دالة تجزئة بمفتاح سري (مثل HMAC-SHA-256)، وليس SHA أو MD5 العادية أبدًا.",
   "q": "حيثما تُجزَّأ أرقام البطاقات (للبحث أو مطابقة الاحتيال أو إزالة التكرار)، هل التجزئة دالة تجزئة تشفيرية بمفتاح على رقم البطاقة كاملًا، مثل HMAC-SHA-256 بمفتاح سري محمي، بدلًا من SHA-256 أو SHA-1 أو MD5 بدون مفتاح؟",
   "act": [
    "تحديد كل نظام يخزّن قيم تجزئة لأرقام البطاقات والحصول على طريقة التجزئة من الشيفرة أو الإعدادات.",
    "التحقق من أن التجزئة بمفتاح (HMAC) على رقم البطاقة كاملًا، وأن المفتاح يُخزَّن ويُدوَّر مثل باقي مفاتيح التشفير.",
    "التحقق من عدم استخدام MD5 أو SHA-1 لحماية أرقام البطاقات أو لفحص السلامة في أي مكان.",
    "التأكد من عدم إمكانية الربط بين النسخة المجزّأة والنسخة المقتطعة لنفس الرقم لإعادة بنائه.",
    "تحسين: إعادة تجزئة القيم القديمة غير المحمية بمفتاح باستخدام HMAC في نافذة الصيانة القادمة."
   ],
   "just": "أرقام البطاقات ذات مساحة بحث صغيرة (بادئة مُصدِر معروفة ورقم تحقق)، لذا يمكن عكس التجزئة بدون مفتاح بالقوة الغاشمة. أما رمز مصادقة الرسالة ⁦h = H(k, M)⁩ فلا يمكن حسابه دون المفتاح السري. MD5 مكسورة وSHA-1 أظهرت نقاط ضعف. التجزئة بمفتاح إلزامية لأرقام البطاقات في PCI DSS منذ 31 مارس 2025.",
   "owner": "تطوير التطبيقات؛ فريق التشفير والبنية التحتية للمفاتيح العامة (PKI)"
  }
 },
 {
  "id": "DAT-03",
  "dom": "DAT",
  "risk": "High",
  "urg": "1–2 Weeks",
  "refs": [
   "PCI:3.5.1.2",
   "N53:sc-28.1",
   "ISO:8.1",
   "ISO:8.24",
   "CSF:PR.DS-01"
  ],
  "en": {
   "tldr": "Laptops and removable media use full-disk encryption; card databases also need file-, column- or application-level encryption, because disk encryption alone is not enough there.",
   "q": "Are all bank laptops, branch PCs and removable media protected by full-disk encryption (e.g., BitLocker or self-encrypting drives with pre-boot authentication), and where disk-level encryption protects card data on servers, is it complemented by file-, column- or application-level encryption?",
   "act": [
    "Pull the endpoint-management report and verify 100% of laptops and desktops have disk encryption enabled with pre-boot authentication (TPM + PIN).",
    "Verify USB/removable media is blocked or forced to be encrypted.",
    "On card database servers, confirm PAN columns are encrypted at column or application level, not only by disk/volume encryption.",
    "Verify VM snapshots and backup sets are encrypted.",
    "Enhancement: move card-data encryption to the application level so that even a compromised database or DBA sees only ciphertext."
   ],
   "just": "Disk-level encryption protects a lost or stolen device (e.g., a laptop left in a taxi). Once the OS is running and the disk unlocked, anyone with system access reads the data transparently. That is why PCI DSS accepts disk-level encryption for non-removable media only together with another 3.5.1 mechanism.",
   "owner": "IT Operations (Endpoint); Database Administration"
  },
  "ar": {
   "tldr": "الحواسيب المحمولة والوسائط القابلة للإزالة تستخدم تشفير القرص الكامل؛ وقواعد بيانات البطاقات تحتاج أيضًا إلى تشفير على مستوى الملف أو العمود أو التطبيق لأن تشفير القرص وحده لا يكفي.",
   "q": "هل جميع الحواسيب المحمولة وأجهزة الفروع والوسائط القابلة للإزالة محمية بتشفير القرص الكامل (مثل BitLocker أو الأقراص ذاتية التشفير مع مصادقة قبل الإقلاع)؟ وحيثما يحمي تشفير القرص بيانات البطاقات على الخوادم، هل يُكمَّل بتشفير على مستوى الملف أو العمود أو التطبيق؟",
   "act": [
    "استخراج تقرير إدارة الأجهزة والتحقق من تفعيل تشفير القرص مع مصادقة قبل الإقلاع (TPM + PIN) على 100% من الحواسيب.",
    "التحقق من حظر وسائط USB والوسائط القابلة للإزالة أو فرض تشفيرها.",
    "على خوادم قواعد بيانات البطاقات، التأكد من تشفير أعمدة أرقام البطاقات على مستوى العمود أو التطبيق، وليس بتشفير القرص أو وحدة التخزين فقط.",
    "التحقق من تشفير لقطات الأجهزة الافتراضية ومجموعات النسخ الاحتياطي.",
    "تحسين: نقل تشفير بيانات البطاقات إلى مستوى التطبيق بحيث لا يرى إلا نصًا مشفرًا حتى مَن اخترق قاعدة البيانات أو مسؤولها."
   ],
   "just": "تشفير القرص يحمي الجهاز المفقود أو المسروق (مثل حاسوب نُسي في سيارة أجرة). أما بعد تشغيل النظام وفتح القرص، فيقرأ البيانات بشكل شفاف كل من يملك وصولًا إلى النظام. لهذا لا يقبل PCI DSS تشفير القرص للوسائط غير القابلة للإزالة إلا مع آلية أخرى تحقق البند 3.5.1.",
   "owner": "عمليات تقنية المعلومات (الأجهزة الطرفية)؛ إدارة قواعد البيانات"
  }
 },
 {
  "id": "DAT-04",
  "dom": "DAT",
  "risk": "High",
  "urg": "Immediate",
  "refs": [
   "PCI:3.6.1",
   "PCI:3.6.1.2",
   "PCI:3.7.1",
   "PCI:3.7.3",
   "N53:sc-12",
   "DOC:SP800-57",
   "ISO:8.24",
   "CSF:PR.DS-01"
  ],
  "en": {
   "tldr": "Encryption keys are generated in an HSM and never sit in plaintext in code, config files, or next to the data they protect.",
   "q": "Are keys that protect stored card data generated with strong randomness inside a hardware security module (HSM) or approved key-management system, and stored only encrypted under a separately stored key-encrypting key, inside an HSM, or as split key components, never in plaintext in source code, configuration files or alongside the data?",
   "act": [
    "Obtain the key inventory (data-encrypting keys, key-encrypting keys, HMAC keys, TLS private keys) with location and custodian for each.",
    "Verify keys are generated in an HSM (hardware RNG) or validated library, not hard-coded or derived from weak values.",
    "Scan source-code repositories and configuration files for embedded keys and secrets.",
    "Verify data-encrypting keys are wrapped by a key-encrypting key at least as strong and stored separately (key hierarchy).",
    "Enhancement: centralize keys in an HSM-backed key-management service with RBAC and MFA for key administrators."
   ],
   "just": "Encryption is only as strong as the protection of its keys. Kerckhoffs’ principle says security rests on the secrecy of the key alone. A key stored in a config file next to the encrypted database makes DAT-01 worthless.",
   "owner": "Cryptography / PKI team (key custodians); Application Development"
  },
  "ar": {
   "tldr": "تُولَّد مفاتيح التشفير داخل وحدة أمان مادية (HSM) ولا تُترك أبدًا كنص واضح في الشيفرة أو ملفات الإعداد أو بجوار البيانات التي تحميها.",
   "q": "هل المفاتيح التي تحمي بيانات البطاقات المخزّنة تُولَّد بعشوائية قوية داخل وحدة أمان مادية (HSM) أو نظام إدارة مفاتيح معتمد، ولا تُخزَّن إلا مشفّرة بمفتاح تشفير مفاتيح مخزّن بشكل منفصل، أو داخل HSM، أو كأجزاء مفاتيح منفصلة، وليس أبدًا كنص واضح في الشيفرة المصدرية أو ملفات الإعداد أو بجانب البيانات؟",
   "act": [
    "الحصول على سجل المفاتيح (مفاتيح تشفير البيانات، مفاتيح تشفير المفاتيح، مفاتيح HMAC، المفاتيح الخاصة لـTLS) مع موقع كل مفتاح وأمينه.",
    "التحقق من توليد المفاتيح داخل HSM (مولّد أرقام عشوائية مادي) أو مكتبة معتمدة، وعدم كتابتها مباشرة في الشيفرة أو اشتقاقها من قيم ضعيفة.",
    "فحص مستودعات الشيفرة المصدرية وملفات الإعداد بحثًا عن مفاتيح أو أسرار مضمّنة.",
    "التحقق من أن مفاتيح تشفير البيانات مغلّفة بمفتاح تشفير مفاتيح لا يقل قوة عنها ومخزّن بشكل منفصل (التسلسل الهرمي للمفاتيح).",
    "تحسين: مركزة المفاتيح في خدمة إدارة مفاتيح مدعومة بـHSM مع صلاحيات قائمة على الأدوار وMFA لمسؤولي المفاتيح."
   ],
   "just": "التشفير لا يكون أقوى من حماية مفاتيحه. ينص مبدأ كيركهوف على أن الأمان يعتمد على سرية المفتاح وحدها. المفتاح المخزّن في ملف إعداد بجوار قاعدة البيانات المشفرة يجعل البند DAT-01 بلا قيمة.",
   "owner": "فريق التشفير وPKI (أمناء المفاتيح)؛ تطوير التطبيقات"
  }
 },
 {
  "id": "DAT-05",
  "dom": "DAT",
  "risk": "Medium",
  "urg": "1–3 Months",
  "refs": [
   "PCI:3.7.4",
   "PCI:3.7.5",
   "PCI:3.7.6",
   "PCI:3.7.8",
   "N53:sc-12",
   "DOC:SP800-57",
   "ISO:8.24"
  ],
  "en": {
   "tldr": "Keys are rotated at the end of their cryptoperiod, killed immediately on compromise, and no single person ever handles a whole cleartext key.",
   "q": "Does the bank define a cryptoperiod for each key type and rotate keys when it ends; retire and replace keys immediately when compromise is suspected; enforce split knowledge and dual control for any manual cleartext key operations; and log every key-lifecycle event?",
   "act": [
    "Verify each key in the inventory has a defined cryptoperiod and a recorded last-rotation date, and that rotation is automated where possible.",
    "Verify key versioning: encrypted data records which key version was used, so older data can still be decrypted after rotation.",
    "Review the key-compromise procedure: who declares a compromise, how fast keys are revoked, and how data is re-encrypted.",
    "Confirm manual key ceremonies need two custodians each holding one component, and that custodians have formally acknowledged their responsibilities.",
    "Verify generation, rotation, revocation and access to keys are written to tamper-evident logs."
   ],
   "just": "The longer a key is used, the more data it exposes if it leaks, so rotation limits the damage. Dual control and split knowledge apply the separation-of-privilege principle: one compromised custodian cannot expose the key.",
   "owner": "Cryptography / PKI team; CISO"
  },
  "ar": {
   "tldr": "تُدوَّر المفاتيح عند انتهاء فترة صلاحيتها، وتُلغى فورًا عند الاشتباه في اختراقها، ولا يتعامل شخص واحد أبدًا مع مفتاح كامل بنص واضح.",
   "q": "هل يحدد البنك فترة صلاحية تشفيرية لكل نوع مفتاح ويدوّر المفاتيح عند انتهائها؟ وهل يسحب المفاتيح ويستبدلها فورًا عند الاشتباه في اختراقها؟ وهل يفرض تقسيم المعرفة والتحكم المزدوج على أي عمليات يدوية على مفاتيح بنص واضح؟ وهل يسجّل كل حدث في دورة حياة المفتاح؟",
   "act": [
    "التحقق من أن لكل مفتاح في السجل فترة صلاحية محددة وتاريخ آخر تدوير مسجّل، وأن التدوير مؤتمت حيثما أمكن.",
    "التحقق من ترقيم إصدارات المفاتيح: تسجّل البيانات المشفرة إصدار المفتاح المستخدم بحيث يمكن فك تشفير البيانات القديمة بعد التدوير.",
    "مراجعة إجراء اختراق المفاتيح: من يعلن الاختراق، وسرعة إلغاء المفاتيح، وكيفية إعادة تشفير البيانات.",
    "التأكد من أن مراسم المفاتيح اليدوية تتطلب أمينين يحمل كل منهما جزءًا واحدًا، وأن الأمناء أقرّوا رسميًا بمسؤولياتهم.",
    "التحقق من تسجيل عمليات توليد المفاتيح وتدويرها وإلغائها والوصول إليها في سجلات تكشف أي عبث."
   ],
   "just": "كلما طال استخدام المفتاح زادت البيانات المكشوفة إذا تسرّب، لذا يحدّ التدوير من الضرر. التحكم المزدوج وتقسيم المعرفة يطبّقان مبدأ فصل الامتياز: لا يستطيع أمين واحد مخترق كشف المفتاح.",
   "owner": "فريق التشفير وPKI؛ مدير أمن المعلومات"
  }
 },
 {
  "id": "DAT-06",
  "dom": "DAT",
  "risk": "Medium",
  "urg": "1–3 Months",
  "refs": [
   "PCI:3.4.1",
   "PCI:6.5.5",
   "PCI:6.5.6",
   "ISO:8.11",
   "ISO:8.31",
   "CSF:PR.DS-01"
  ],
  "en": {
   "tldr": "Staff see only masked card numbers, and developers test with fake data, never real customer cards.",
   "q": "Is the card number masked when displayed (at most the BIN and the last four digits) to all staff without a business need, and are test and development environments filled with masked or synthetic data instead of live customer card numbers?",
   "act": [
    "Log in as a call-center agent and as a teller and verify screens, reports and printouts show only the BIN and last four digits.",
    "Verify only specific roles (e.g., fraud investigators) can unmask a card number and that each unmasking is logged.",
    "Scan a sample of the test/UAT database for valid card numbers (Luhn check) and confirm none are live.",
    "Verify the masking technique used for test data (substitution, shuffling, nulling out, number variance) hides real values while keeping the data usable.",
    "Verify test accounts and test data are removed before a system goes live."
   ],
   "just": "Test environments are usually less protected than production, so real customer data there is a common breach source. Masking trades some data utility for confidentiality; the technique should match what testers actually need.",
   "owner": "Application Development; data owners"
  },
  "ar": {
   "tldr": "لا يرى الموظفون إلا أرقام بطاقات مقنّعة، ويختبر المطوّرون ببيانات وهمية، وليس ببطاقات عملاء حقيقية أبدًا.",
   "q": "هل يُقنَّع رقم البطاقة عند عرضه (بحد أقصى رقم تعريف المُصدِر BIN وآخر أربعة أرقام) لكل موظف ليست لديه حاجة عمل؟ وهل تُملأ بيئات الاختبار والتطوير ببيانات مقنّعة أو اصطناعية بدلًا من أرقام بطاقات عملاء حقيقية؟",
   "act": [
    "تسجيل الدخول كموظف مركز اتصال وكصرّاف والتحقق من أن الشاشات والتقارير والمطبوعات لا تُظهر إلا BIN وآخر أربعة أرقام.",
    "التحقق من أن أدوارًا محددة فقط (مثل محققي الاحتيال) تستطيع كشف الرقم الكامل، وأن كل عملية كشف تُسجَّل.",
    "فحص عيّنة من قاعدة بيانات الاختبار بحثًا عن أرقام بطاقات صالحة (فحص Luhn) والتأكد من عدم وجود أرقام حقيقية.",
    "التحقق من أن أسلوب التقنيع المستخدم لبيانات الاختبار (الاستبدال، الخلط، الإفراغ، تغيير الأرقام) يُخفي القيم الحقيقية مع إبقاء البيانات صالحة للاستخدام.",
    "التحقق من إزالة حسابات وبيانات الاختبار قبل تشغيل النظام في الإنتاج."
   ],
   "just": "بيئات الاختبار عادة أقل حماية من الإنتاج، لذا فالبيانات الحقيقية فيها مصدر شائع للتسرّب. التقنيع يقايض جزءًا من فائدة البيانات بالسرية، ويجب أن يناسب الأسلوب ما يحتاجه المختبرون فعلًا.",
   "owner": "تطوير التطبيقات؛ مالكو البيانات"
  }
 },
 {
  "id": "DAT-07",
  "dom": "DAT",
  "risk": "Medium",
  "urg": "1–3 Months",
  "refs": [
   "PCI:3.2.1",
   "PCI:9.4.6",
   "PCI:9.4.7",
   "N53:mp-6",
   "N53:si-12",
   "DOC:SP800-88r2",
   "ISO:8.10",
   "ISO:7.14",
   "CSF:ID.AM-08"
  ],
  "en": {
   "tldr": "Card and customer data is not kept longer than needed, and is destroyed so it cannot be recovered.",
   "q": "Does the bank have a retention schedule that limits how long card and customer data is kept (while meeting regulatory record-keeping), with a quarterly check for expired data; and are disks, tapes, paper and decommissioned devices sanitized by wiping, degaussing, cryptographic erase or physical destruction, with certificates of destruction?",
   "act": [
    "Review the retention policy and sample archives (old logs, closed-account data, email archives) for data kept past its retention period.",
    "Verify a process runs at least every three months to find and securely delete stored card data that has passed its retention period.",
    "Sample decommissioned laptops, disks and tapes and verify the sanitization method and certificate (Clear, Purge or Destroy per NIST SP 800-88).",
    "Confirm paper containing card data is cross-cut shredded, incinerated or pulped.",
    "Enhancement: use cryptographic erase (destroying the media encryption key) for self-encrypting drives and cloud storage."
   ],
   "just": "Simple deletion leaves data recoverable with forensic tools, and old disks thrown in the trash have exposed financial files. Keeping data longer than needed increases exposure and can itself breach regulations.",
   "owner": "Records Management; IT Operations"
  },
  "ar": {
   "tldr": "لا تُحفظ بيانات البطاقات والعملاء أطول من اللازم، وتُتلف بحيث لا يمكن استرجاعها.",
   "q": "هل لدى البنك جدول احتفاظ يحدّ من مدة حفظ بيانات البطاقات والعملاء (مع الوفاء بمتطلبات حفظ السجلات التنظيمية)، مع فحص ربع سنوي للبيانات منتهية المدة؟ وهل تُعقَّم الأقراص والأشرطة والأوراق والأجهزة المُستبعدة بالمسح أو إزالة المغناطيسية أو المحو التشفيري أو الإتلاف المادي، مع شهادات إتلاف؟",
   "act": [
    "مراجعة سياسة الاحتفاظ وأخذ عيّنات من الأرشيفات (السجلات القديمة، بيانات الحسابات المغلقة، أرشيف البريد) بحثًا عن بيانات تجاوزت مدة الاحتفاظ.",
    "التحقق من وجود عملية تُنفَّذ كل ثلاثة أشهر على الأقل لاكتشاف بيانات البطاقات التي تجاوزت مدة الاحتفاظ وحذفها بأمان.",
    "أخذ عيّنة من الحواسيب والأقراص والأشرطة المُستبعدة والتحقق من طريقة التعقيم وشهادتها (المسح أو التطهير أو الإتلاف وفق NIST SP 800-88).",
    "التأكد من تمزيق الأوراق التي تحتوي على بيانات البطاقات تمزيقًا متقاطعًا أو حرقها أو تحويلها إلى عجينة.",
    "تحسين: استخدام المحو التشفيري (إتلاف مفتاح تشفير الوسيط) للأقراص ذاتية التشفير والتخزين السحابي."
   ],
   "just": "الحذف البسيط يترك البيانات قابلة للاسترجاع بأدوات التحليل الجنائي، وقد كشفت أقراص قديمة أُلقيت في القمامة عن ملفات مالية. الاحتفاظ بالبيانات أطول من اللازم يزيد التعرّض للمخاطر وقد يخالف اللوائح في حد ذاته.",
   "owner": "إدارة السجلات؛ عمليات تقنية المعلومات"
  }
 },
 {
  "id": "NET-02",
  "dom": "NET",
  "risk": "Medium",
  "urg": "1–2 Weeks",
  "refs": [
   "PCI:4.2.1",
   "PCI:4.2.1.1",
   "N53:sc-17",
   "ISO:8.24",
   "CSF:PR.DS-02"
  ],
  "en": {
   "tldr": "Only trusted, valid, unexpired and unrevoked certificates are used, and every certificate is in an inventory.",
   "q": "Does the bank keep an inventory of all TLS, VPN and code-signing certificates and trusted keys; accept only certificates from approved certificate authorities (a public CA externally, the internal private CA internally); check revocation (OCSP/CRL); and renew certificates before they expire?",
   "act": [
    "Obtain the certificate inventory and compare it with a network scan to find unknown or self-signed certificates.",
    "Verify no certificate in use is expired and that alerts fire at least 30 days before expiry.",
    "Verify revocation checking is enabled (e.g., OCSP stapling on web servers, CRL checks on VPN gateways).",
    "Verify trust stores contain only approved root CAs, and that the internal CA has a documented registration (CSR approval) process.",
    "Verify the internal CA’s private signing key is protected in an HSM."
   ],
   "just": "Expired certificates cause outages (an availability failure). Untrusted or revoked certificates allow impersonation and man-in-the-middle attacks. The CA/RA/VA roles and CRL/OCSP checks exist to keep the binding between a public key and an identity trustworthy.",
   "owner": "Cryptography / PKI team; IT Infrastructure"
  },
  "ar": {
   "tldr": "لا تُستخدم إلا شهادات موثوقة وصالحة وغير منتهية وغير ملغاة، وكل شهادة مسجّلة في سجل حصر.",
   "q": "هل يحتفظ البنك بسجل لكل شهادات TLS وVPN وتوقيع الشيفرة والمفاتيح الموثوقة؟ وهل يقبل فقط الشهادات الصادرة من جهات إصدار معتمدة (جهة عامة خارجيًا، والجهة الخاصة الداخلية داخليًا)؟ وهل يتحقق من الإلغاء (OCSP/CRL)؟ وهل يجدد الشهادات قبل انتهائها؟",
   "act": [
    "الحصول على سجل الشهادات ومقارنته بفحص للشبكة لاكتشاف شهادات مجهولة أو موقّعة ذاتيًا.",
    "التحقق من عدم استخدام أي شهادة منتهية، ومن وجود تنبيهات قبل الانتهاء بـ30 يومًا على الأقل.",
    "التحقق من تفعيل فحص الإلغاء (مثل OCSP Stapling على خوادم الويب، وفحص CRL على بوابات VPN).",
    "التحقق من أن مخازن الثقة لا تحتوي إلا على جهات جذر معتمدة، وأن لجهة الإصدار الداخلية إجراء تسجيل موثّقًا (اعتماد طلبات التوقيع CSR).",
    "التحقق من حماية مفتاح التوقيع الخاص بجهة الإصدار الداخلية داخل HSM."
   ],
   "just": "الشهادات المنتهية تسبب انقطاع الخدمة (فشل في الإتاحة)، والشهادات غير الموثوقة أو الملغاة تتيح انتحال الهوية وهجمات الوسيط. أدوار جهات الإصدار والتسجيل والتحقق (CA/RA/VA) وفحوص CRL/OCSP موجودة لضمان الثقة في الربط بين المفتاح العام والهوية.",
   "owner": "فريق التشفير وPKI؛ البنية التحتية لتقنية المعلومات"
  }
 }
]);
