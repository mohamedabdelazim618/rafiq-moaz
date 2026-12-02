// ===== الإصدار 4: شرح أوسع + مادة التقنية كاملة + 3 ألعاب مبتكرة =====
LES.tech=[
["مكونات الحاسوب","المعالج والذاكرة والتخزين وأجهزة الإدخال والإخراج تعمل معًا في دورة واحدة.",[["CPU","وحدة المعالجة المركزية، عقل الحاسوب"],["RAM","ذاكرة مؤقتة تحمل البرامج العاملة"],["SSD","قرص تخزين إلكتروني سريع"]],`# دورة عمل الحاسوب
* {إدخال} ⟵ {معالجة} ⟵ {تخزين} ⟵ {إخراج}.
# الإدخال والإخراج
* الإدخال: لوحة المفاتيح، الفأرة، الماسح الضوئي، الميكروفون، الكاميرا.
* الإخراج: الشاشة، الطابعة، السماعات.
# المعالج CPU
* هو {عقل الحاسوب} ينفذ التعليمات ويجري العمليات الحسابية والمنطقية.
* تقاس سرعته بـ {GHz}، وكلما زاد عدد الأنوية (Cores) زادت قدرته على تنفيذ مهام معًا.
# الذاكرة والتخزين
* {RAM}: ذاكرة {مؤقتة} تُفقد بياناتها عند إطفاء الجهاز، وتحمل البرامج التي تعمل الآن.
* {ROM}: ذاكرة {دائمة} للقراءة فقط فيها تعليمات بدء التشغيل.
* {HDD}: قرص ميكانيكي أرخص وأبطأ. {SSD}: قرص إلكتروني أسرع وأكثر مقاومة للصدمات.
# أجزاء أخرى
* {اللوحة الأم} تربط المكونات، و{GPU} يعالج الصور والألعاب، ومزود الطاقة يغذي الجهاز.
# تذكّر
* RAM للعمل الآن (مؤقتة)، والقرص للحفظ (دائم).`],
["البرمجيات ونظام التشغيل","برمجيات النظام تدير الجهاز، وبرمجيات التطبيقات تؤدي مهام المستخدم.",[["نظام التشغيل","برنامج يدير الجهاز ويربط المستخدم بالعتاد"],["Driver","برنامج يعرّف النظام بجهاز ملحق"]],`# أنواع البرمجيات
* {برمجيات النظام}: نظام التشغيل وبرامج التشغيل (Drivers) وأدوات الصيانة.
* {برمجيات التطبيقات}: معالج النصوص والمتصفح والألعاب.
# وظائف نظام التشغيل
* إدارة {الذاكرة} والمعالج، وإدارة {الملفات والمجلدات}، وإدارة {الأجهزة} الملحقة، وتوفير {واجهة المستخدم}.
* أمثلة: Windows وmacOS وLinux وAndroid وiOS.
# التراخيص
* {مفتوح المصدر}: شفرته متاحة للتعديل مثل Linux. {تجاري}: يُباع بترخيص. {مجاني}: يُستخدم دون مقابل.
# مثال
* عند تشغيل لعبة: يحجز النظام لها مساحة في RAM ويمنحها وقتًا من المعالج.
# تذكّر
* التطبيق لا يعمل بدون نظام تشغيل.`],
["النظام الثنائي ووحدات التخزين","يعتمد الحاسوب على 0 و1، وتُقاس البيانات بالبايت ومضاعفاته.",[["البت","أصغر وحدة بيانات: 0 أو 1"],["البايت","8 بت"],["ASCII","جدول يعطي كل حرف رقمًا"]],`# النظام الثنائي
* يستخدم رقمين فقط: {0} و{1}، لأن الدوائر الإلكترونية لها حالتان: تمرير التيار أو عدمه.
* قيمة كل خانة تتضاعف من اليمين: 1 ، 2 ، 4 ، 8 ، 16 ...
# من ثنائي إلى عشري
* 1101 = 8 + 4 + 0 + 1 = {13}.
# من عشري إلى ثنائي
* نقسم على 2 ونسجل الباقي: 10 ÷ 2 = 5 باقي 0، ثم 5 ÷ 2 = 2 باقي 1، ثم 2 ÷ 2 = 1 باقي 0، ثم 1 ÷ 2 = 0 باقي 1.
* نقرأ البواقي من الأسفل للأعلى: 10 = {1010}.
# وحدات التخزين
* 8 بت = {1 بايت} ⟵ KB ⟵ MB ⟵ GB ⟵ TB، وكل وحدة تساوي نحو 1024 من السابقة.
# ترميز الحروف
* لكل حرف رقم في جدول {ASCII}، مثل الحرف A = 65.
# تذكّر
* الملف 2 MB يساوي نحو 2048 KB.`],
["الشبكات والإنترنت","الشبكة أجهزة متصلة لتبادل البيانات، والإنترنت أكبر شبكة في العالم.",[["IP","عنوان يعرّف الجهاز على الشبكة"],["DNS","يحوّل اسم الموقع إلى عنوان IP"],["الموجّه","جهاز يوجّه البيانات بين الشبكات"]],`# الشبكة
* مجموعة أجهزة متصلة لتبادل البيانات والموارد.
* {LAN} شبكة محلية (مدرسة أو منزل)، و{WAN} شبكة واسعة بين مدن ودول، والإنترنت أكبر شبكة WAN.
# أجهزة الشبكة
* {الموجّه Router} يوجّه البيانات بين الشبكات، و{المحوّل Switch} يربط أجهزة الشبكة الواحدة، و{المودم} يربطك بمزود الإنترنت.
# العناوين والأسماء
* {عنوان IP} رقم يعرّف الجهاز مثل 192.168.1.5.
* {DNS} يحوّل اسم الموقع (مثل example.com) إلى عنوان IP.
# البروتوكولات
* {HTTP/HTTPS} لصفحات الويب، و{SMTP} لإرسال البريد، و{TCP/IP} لنقل البيانات.
# الحوسبة السحابية
* تخزين البيانات وتشغيل البرامج على خوادم عبر الإنترنت مثل Google Drive.
# تذكّر
* النطاق الترددي (Bandwidth) هو كمية البيانات التي تمر في الثانية.`],
["أمن المعلومات","حماية البيانات تعتمد على السرية والسلامة والتوافر وعلى سلوكك الواعي.",[["التصيد","رسائل مزيفة لسرقة بياناتك"],["التشفير","تحويل البيانات إلى رموز لا تُقرأ إلا بمفتاح"]],`# عناصر أمن المعلومات
* {السرية}: لا يطلع على البيانات إلا المصرّح لهم.
* {السلامة}: تبقى البيانات دقيقة دون تغيير غير مصرح به.
* {التوافر}: تكون البيانات متاحة عند الحاجة.
# أخطار شائعة
* {الفيروس} يلتصق بالملفات وينتشر، و{الدودة} تنتشر بنفسها عبر الشبكة، و{حصان طروادة} يتخفى كبرنامج مفيد.
* {التصيد} رسائل مزيفة لسرقة بياناتك، و{برمجيات الفدية} تشفّر ملفاتك وتطلب مالًا.
# وسائل الحماية
* كلمات مرور قوية، و{التحقق بخطوتين}، وتحديث البرامج، ومضاد الفيروسات، والجدار الناري.
* {التشفير} يحمي البيانات، و{النسخ الاحتياطي} يحميك من فقدان الملفات.
# تذكّر
* لا تضغط على رابط من مصدر مجهول حتى لو بدا رسميًا.`],
["الخوارزميات والمخططات الانسيابية","الخوارزمية خطوات مرتبة لحل مشكلة، ويمثلها المخطط الانسيابي برموز معروفة.",[["الخوارزمية","خطوات منطقية مرتبة لحل مشكلة"],["المخطط الانسيابي","رسم يمثل خطوات الحل برموز"]],`# الخوارزمية
* {خطوات منطقية مرتبة} لحل مشكلة، وصفاتها: {واضحة} و{منتهية} و{مرتبة}.
# رموز المخطط الانسيابي
* {البيضاوي}: بداية أو نهاية. {المستطيل}: عملية. {متوازي الأضلاع}: إدخال أو إخراج. {المعيّن}: قرار (نعم / لا).
# مثال: العدد الأكبر
* ابدأ ⟵ اقرأ A و B ⟵ هل A أكبر من B؟ ⟵ إذا نعم اطبع A، وإذا لا اطبع B ⟵ انتهِ.
# أنواع التحكم
* {التسلسل}: خطوة بعد خطوة. {الاختيار}: if. {التكرار}: حلقة.
# تذكّر
* جرّب الخوارزمية بأمثلة قبل البرمجة للتأكد من صحتها.`],
["أساسيات البرمجة (Python)","المتغيرات والشروط والتكرار هي لبنات أي برنامج.",[["المتغير","مكان في الذاكرة له اسم يخزن قيمة"],["الحلقة","تكرار تنفيذ أوامر عدة مرات"]],`# المتغيرات
* {المتغير} مكان في الذاكرة له اسم يخزن قيمة: age = 16.
* أنواع البيانات: {int} صحيح، {float} عشري، {str} نص، {bool} صح أو خطأ.
# المشغّلات
* حسابية: + ، − ، * ، / . مقارنة: == ، != ، > ، < . منطقية: and ، or ، not.
# الشرط
* if score >= 50: print("نجحت") وإلا else: print("حاول مرة أخرى").
# التكرار
* for i in range(1, 6): print(i)  تطبع الأعداد من 1 إلى {5}.
* while x < 10: x = x + 1  تتكرر ما دام الشرط {صحيحًا}.
# تذكّر
* علامة = للإسناد، و == للمقارنة. وفي بايثون المسافة البادئة جزء من الكود.`],
["قواعد البيانات","قاعدة البيانات تنظم المعلومات في جداول يسهل البحث فيها وتحديثها.",[["الحقل","عمود في الجدول"],["السجل","صف كامل لعنصر واحد"],["المفتاح الأساسي","حقل قيمته فريدة لا تتكرر"]],`# المفاهيم
* {قاعدة البيانات} مجموعة بيانات منظمة، و{الجدول} صفوف وأعمدة.
* {الحقل} عمود (مثل الاسم)، و{السجل} صف كامل لعنصر واحد (طالب واحد).
* {المفتاح الأساسي} حقل قيمته فريدة لا تتكرر مثل رقم الطالب.
# نظام إدارة قواعد البيانات
* برنامج ينشئ القواعد ويحدّثها ويستعلم عنها مثل Access وMySQL.
# لغة SQL
* SELECT name FROM students WHERE grade > 90  تعرض أسماء الطلاب الذين درجتهم فوق 90.
# المزايا
* تقلل التكرار وتسهّل البحث والتحديث وتحمي البيانات.
# تذكّر
* لكل جدول مفتاح أساسي واحد على الأقل.`],
["الذكاء الاصطناعي والتقنيات الحديثة","الأنظمة الذكية تتعلم من البيانات وتغيّر الطب والتعليم والمرور.",[["تعلم الآلة","تعلم الأنظمة من البيانات"],["إنترنت الأشياء","أجهزة يومية متصلة بالإنترنت"]],`# ما الذكاء الاصطناعي؟
* قدرة الأنظمة على أداء مهام تتطلب ذكاءً بشريًا كالفهم والتعلم واتخاذ القرار.
# مفاهيم
* {تعلم الآلة}: تتعلم الأنظمة من البيانات بدل برمجة كل قاعدة.
* {التعلم العميق}: شبكات عصبية كبيرة تتعلم أنماطًا معقدة كالصور والكلام.
* {إنترنت الأشياء IoT}: أجهزة يومية متصلة بالإنترنت كالساعات والمنازل الذكية.
* {البيانات الضخمة}: كميات هائلة من البيانات تحتاج أدوات خاصة لتحليلها.
# تطبيقات
* المساعدات الصوتية، والترجمة، والتعرف على الوجوه، والطب، وتنظيم المرور.
# أخلاقيات
* خصوصية البيانات، والتحيز في النتائج، والمسؤولية عن القرارات.
# تذكّر
* راجع معلومات الذكاء الاصطناعي ولا تعتمد عليها وحدها.`]];
SUBJ[8][2].push(["الشكل الذي يمثل القرار في المخطط الانسيابي","المعيّن","المستطيل","متوازي الأضلاع","البيضاوي",2],["الرقم 1101 في النظام الثنائي يساوي عشريًا","13","11","15","9",3],["يتكون البايت الواحد من","8 بت","4 بت","16 بت","10 بت",1],["رسالة مزيفة تخدع المستخدم لسرقة بياناته تسمى","التصيد","الفدية","الدودة","الحجب",2]);
const EX={
math:[`# مثال محلول\n* اكتب 1 < x ≤ 4 بصيغة فترة: (1, 4].\n# خطأ شائع\n* نسيان أن القوس الدائري لا يشمل العدد والمربع يشمله.`,
`# مثال محلول\n* |2x + 1| = 7 ⟵ 2x + 1 = 7 فيكون x = {3}، أو 2x + 1 = −7 فيكون x = {−4}.\n# تذكّر\n* اعزل القيمة المطلقة أولًا قبل فتحها.`,
`# مثال محلول\n* 5 − 2x ≥ 1 ⟵ −2x ≥ −4 ⟵ x ≤ {2} (انعكس الاتجاه).\n# خطأ شائع\n* نسيان قلب الإشارة عند القسمة على عدد سالب.`,
`# مثال محلول\n* المستقيم y = −3x + 5: الميل {−3} والمقطع الصادي {5}.\n# تذكّر\n* لرسم المستقيم: ابدأ من (0, b) ثم تحرك حسب الميل.`,
`# مثال محلول\n* (1 + 2i) − (4 − i) = {−3 + 3i}. وكذلك i⁷ = i⁴ × i³ = {−i}.\n# خطأ شائع\n* نسيان أن i² = −1 عند الضرب.`],
chem:[`# تدرّب\n* تحول الماء إلى بخار: تغير {فيزيائي}. احتراق الورق: تغير {كيميائي}.\n# تذكّر\n* إذا نتجت مادة جديدة فالتغير كيميائي.`,
`# مثال\n* ذرة الصوديوم Na: 11 بروتونًا و11 إلكترونًا وفي نواتها 12 نيوترونًا.\n# خطأ شائع\n* الظن أن الإلكترونات داخل النواة؛ هي تدور حولها.`,
`# مثال محلول\n* الكلور-35: العدد الذري 17 ⟵ النيوترونات = 35 − 17 = {18}.\n# تذكّر\n* العدد الذري لا يتغير في النظائر.`,
`# مثال محلول\n* كم جسيمًا في 0.5 مول؟ 0.5 × 6.02 × 10²³ = {3.01 × 10²³}.\n# خطأ شائع\n* نسيان استخدام الكتلة المولية (مجموع الكتل الذرية).`,
`# مثال\n* CO₂: ذرة كربون و{ذرتا} أكسجين. Na₂O: ذرتا صوديوم وذرة أكسجين.\n# تذكّر\n* الرقم السفلي يخص الرمز الذي قبله.`,
`# مثال محلول\n* وزن: Mg + O₂ ⟵ MgO. نضع 2 أمام Mg وأمام MgO فتصبح: 2Mg + O₂ ⟵ {2MgO}.\n# خطأ شائع\n* تغيير الأرقام السفلية بدل المعاملات.`],
arab:[`# إعراب مثال\n* العلمُ نورٌ: العلمُ مبتدأ مرفوع، ونورٌ خبر مرفوع.\n# تذكّر\n* الجملة الاسمية تبدأ باسم.`,
`# تدرّب\n* «سافرَ أحمدُ ثم عادَ» جملة {مركبة} لأن فيها إسنادين.\n# خطأ شائع\n* عدّ الجملة مركبة لمجرد طولها.`,
`# خطأ شائع\n* بعض الأفعال تتعدى بحرف جر مثل «ذهبَ إلى» فتُعد لازمة.\n# تذكّر\n* اسأل: من؟ أو ماذا؟ بعد الفعل.`,
`# تدرّب\n* حوّل «يقرأُ الطالبُ الكتابَ» إلى {يُقرأُ} الكتابُ.\n# خطأ شائع\n* نسيان رفع نائب الفاعل.`,
`# إعراب مثال\n* في الدارِ رجلٌ: «في الدار» خبر مقدم (شبه جملة)، و«رجلٌ» مبتدأ مؤخر.\n# تذكّر\n* تقديم الخبر واجب هنا لأن المبتدأ نكرة.`,null,null,null,
`# تدرّب\n* استخرج الرابط من «اجتهد لكي ينجح» ⟵ {لكي}.\n# تذكّر\n* الرابط المعنوي نفهمه بلا أداة.`,
`# تدرّب\n* النواة: «يلعبُ الأطفالُ»، والتوسعة: «يلعبُ الأطفالُ في الحديقةِ بفرحٍ».\n# خطأ شائع\n* حذف ركن أساسي عند استخراج النواة.`],
deen:[`# تذكّر\n* ترتيب الأركان: الله، الملائكة، الكتب، الرسل، اليوم الآخر، القدر.\n# سؤال للتفكر\n* كيف يؤثر الإيمان بالله في سلوكك؟`,
`# مثال\n* الدعاء لله وحده من توحيد {الألوهية}، والإيمان بأنه الرازق من توحيد {الربوبية}.\n# خطأ شائع\n* الخلط بين الربوبية (فعل الله) والألوهية (فعل العبد).`,
`# تأمل\n* اسم «الخالق» و«الرزاق» يدعوك للثقة بالله وشكره.\n# تذكّر\n* احفظ الآيات 18–24 مع فهم معاني الأسماء.`,
`# تذكّر\n* الإيمان بالرسل يعني تصديقهم جميعًا دون تفريق بينهم.\n# مثال\n* القرآن آخر الكتب وهو محفوظ.`,
`# مثال\n* طالب يذاكر ويتوكل على الله: أخذ بالأسباب وآمن بالقدر.\n# خطأ شائع\n* ترك العمل بحجة القدر.`,
`# تذكّر\n* النفاق يظهر بمخالفة ما في القلب لما على اللسان.\n# تطبيق\n* ميّز بين الإلحاد (إنكار الخالق) والنفاق (إخفاء الكفر).`],
wtn:[`# تطبيق\n* اذكر موقفًا تظهر فيه الوحدة الوطنية في مدرستك.\n# تذكّر\n* الاختلاف مصدر قوة عند الاحترام المتبادل.`,
`# تطبيق\n* الحق: التعليم، والواجب المقابل: الاجتهاد والمحافظة على المدرسة.\n# تذكّر\n* الحقوق والواجبات متلازمة.`,
`# تصنيف\n* الجيش: وظيفة {أساسية}. المستشفى: وظيفة {خدمية}.\n# تذكّر\n* الدولة تموّل وظائفها من مواردها.`,
`# تذكّر\n* الفصل بين السلطات يمنع تركز القوة ويحمي الحقوق.\n# سؤال\n* ما الجهة التي تضع القوانين؟ السلطة {التشريعية}.`,
`# مثال\n* نشر الدولة ميزانيتها للعامة تطبيق للشفافية.\n# تذكّر\n* لا مساءلة بدون معلومات واضحة.`],
geo:[`# تصنيف\n* صيد الأسماك: أولي. مصنع الألمنيوم: ثانوي. المصرف: خدمي.\n# تذكّر\n* القطاع يتحدد بنوع النشاط.`,
`# مثال\n* زراعة الأرز تحتاج مياهًا وفيرة، والنخيل يلائم المناخ الحار الجاف.\n# تذكّر\n* لا زراعة ناجحة دون مياه.`,
`# مثال\n* مصنع قرب الميناء يوفر نقلًا سهلًا ويخفض التكلفة.\n# تذكّر\n* من أهداف التوطين: توفير الوظائف وتنويع الاقتصاد.`,
`# مثال\n* ارتفاع الصادرات على الواردات يحسن ميزان المدفوعات.\n# تذكّر\n* التجارة الخارجية = صادرات + واردات.`,
`# تذكّر\n* ليس كل أعضاء الاتحاد الأوروبي يستخدمون اليورو.\n# سؤال\n* ما فائدة العملة الموحدة؟ تسهيل التجارة وتقليل تكلفة التحويل.`,
`# تذكّر\n* من أسباب نجاحها: مواردها الكبيرة وسوقها الواسع.\n# مقارنة\n* ابحث كيف تختلف عن دولة نفطية في اعتمادها على التصنيع.`],
eng:[`# Practice\n* She (go / goes) to school ⟵ {goes}. They (play / plays) ⟵ {play}.\n* Right now he (reads / is reading) ⟵ {is reading}.\n# Common mistake\n* Adding s to the verb with I / you / we / they.`,
`# Practice\n* Yesterday I (see) a film ⟵ {saw}. While she was cooking, the phone {rang}.\n# Common mistake\n* did not went ✗ ⟵ did not {go} ✓.`,
`# Practice\n* I have known him {for} ten years. She has lived here {since} 2019.\n# Common mistake\n* Using present perfect with yesterday ✗ (use past simple).`,
`# Practice\n* If you study, you {will pass}. If I were rich, I {would travel}.\n# Common mistake\n* Using will after if in the first conditional ✗.`,
`# Practice\n* Active: The teacher wrote the test ⟵ Passive: The test {was written} by the teacher.\n# Common mistake\n* Forgetting the past participle: was write ✗.`,
`# Practice\n* You {must} stop at a red light. You {should} drink more water.\n# Common mistake\n* can to go ✗ ⟵ can {go} ✓.`,
`# Practice\n* This book is {more interesting than} that one. She is {the best} student.\n# Common mistake\n* more taller ✗ ⟵ {taller} ✓.`,
`# Practice\n* Skim first for the main idea, then scan for a date or number.\n# Tip\n* Answer in your own words and use the text as evidence.`,
`# Model topic sentence\n* Reading every day improves your vocabulary.\n# Checklist\n* Capital letters, punctuation, linking words, and one idea per paragraph.`,
`# Practice\n* happy ⟵ {unhappy}; teach ⟵ {teacher}; care ⟵ {careless}.\n# Tip\n* Keep a notebook of new words with example sentences.`]};
const PX=`# أفكار للتحليل\n* ما الحالة النفسية للشاعر؟ وما الألفاظ الدالة عليها؟\n* ما الصور الشعرية التي استخدمها؟ وما أثرها؟\n* كيف ظهرت علاقة الذات بالمكان؟`;
EX.arab[5]=EX.arab[6]=EX.arab[7]=PX;
Object.keys(EX).forEach(k=>EX[k].forEach((x,i)=>{if(x&&LES[k][i])LES[k][i][3]=(LES[k][i][3]||"")+"\n"+x}));
home();

// ===== لعبة 1: غوّاص الإجابات (Canvas) =====
function startDive(){
  clearInterval(tfIv);show("g2");const box=$("g2c"),R=n=>Math.floor(Math.random()*n);
  const pool=[];SUBJ.forEach(s=>s[2].forEach(d=>{if([d[1],d[2],d[3],d[4]].every(x=>x.length<=14))pool.push(d)}));
  box.innerHTML=`<h2>🤿 غوّاص الإجابات</h2><div class="top"><span id="dh"></span><span id="ds"></span></div><canvas id="dc" style="width:100%;border-radius:18px;touch-action:none;display:block"></canvas><p class="note">حرّك الغوّاص بإصبعك واصطدم بفقاعة الإجابة الصحيحة. الخاطئة تُنقص قلبًا!</p>`;
  const cv=$("dc"),cx=cv.getContext("2d"),dpr=Math.min(2,devicePixelRatio||1),W=360,H=520;
  cv.width=W*dpr;cv.height=H*dpr;cv.style.aspectRatio=W+"/"+H;cx.scale(dpr,dpr);
  const F=sz=>`700 ${sz}px "IBM Plex Sans Arabic",Tahoma,sans-serif`;
  let x=W/2,tx=x,hp=3,sc=0,spd=70,q,bs,over=false,shown=false,fl=0,flc="",last=performance.now();
  const dots=Array.from({length:22},()=>({x:R(W),y:R(H),r:1+R(3),v:15+R(30)}));
  const hud=()=>{$("dh").textContent="♥".repeat(Math.max(0,hp));$("ds").textContent=sc+" نقطة"};
  const nq=()=>{const d=pool[R(pool.length)],o=shuffle([d[1],d[2],d[3]]);q=d[0];bs=o.map((t,i)=>({t,x:W*(2*i+1)/6,y:-50,ok:t===d[1]}))};
  const wrap=(t,m)=>{const L=[];let c="";t.split(" ").forEach(a=>{const n=c?c+" "+a:a;if(cx.measureText(n).width>m&&c){L.push(c);c=a}else c=n});L.push(c);return L};
  const res=ok=>{fl=.25;if(ok){sc+=10;spd=Math.min(170,spd+5);flc="rgba(31,138,91,.35)"}else{hp--;flc="rgba(200,64,79,.4)";if(hp<=0)over=true}nq();hud()};
  cv.onpointermove=cv.onpointerdown=e=>{const r=cv.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*W};
  function frame(now){
    if(!document.body.contains(cv))return;
    const dt=Math.min(.05,(now-last)/1000);last=now;x+=(tx-x)*Math.min(1,dt*10);
    dots.forEach(d=>{d.y-=d.v*dt;if(d.y<-5){d.y=H+5;d.x=R(W)}});
    if(!over){bs.forEach(b=>b.y+=spd*dt);const hit=bs.find(b=>Math.hypot(b.x-x,b.y-(H-70))<62);if(hit)res(hit.ok);else if(bs[0].y>H+60)res(false)}
    const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,"#14607a");g.addColorStop(1,"#0a2f4a");cx.fillStyle=g;cx.fillRect(0,0,W,H);
    cx.fillStyle="rgba(255,255,255,.25)";dots.forEach(d=>{cx.beginPath();cx.arc(d.x,d.y,d.r,0,6.3);cx.fill()});
    cx.direction="rtl";cx.textAlign="center";cx.textBaseline="middle";
    bs.forEach(b=>{const gr=cx.createRadialGradient(b.x-14,b.y-14,4,b.x,b.y,48);gr.addColorStop(0,"rgba(255,255,255,.6)");gr.addColorStop(1,"rgba(160,225,240,.18)");
      cx.fillStyle=gr;cx.beginPath();cx.arc(b.x,b.y,48,0,6.3);cx.fill();cx.strokeStyle="rgba(255,255,255,.75)";cx.lineWidth=2;cx.stroke();
      cx.fillStyle="#fff";cx.font=F(14);const ls=wrap(b.t,84);ls.forEach((l,i)=>cx.fillText(l,b.x,b.y+(i-(ls.length-1)/2)*17))});
    cx.font="36px serif";cx.fillText("🤿",x,H-70);
    cx.fillStyle="rgba(0,0,0,.5)";cx.fillRect(0,0,W,86);cx.fillStyle="#fff";cx.font=F(15);const ql=wrap(q,W-24).slice(0,3);ql.forEach((l,i)=>cx.fillText(l,W/2,43+(i-(ql.length-1)/2)*20));
    if(fl>0){cx.fillStyle=flc;cx.fillRect(0,0,W,H);fl-=dt}
    if(over){cx.fillStyle="rgba(0,0,0,.6)";cx.fillRect(0,0,W,H);cx.fillStyle="#fff";cx.font=F(26);cx.fillText("انتهت الغطسة",W/2,H/2-20);cx.font=F(20);cx.fillText(sc+" نقطة",W/2,H/2+18);
      if(!shown){shown=true;const b=+store("rl_dive")||0;if(sc>b)store("rl_dive",sc);box.insertAdjacentHTML("beforeend",`<button class="btn" onclick="startDive()">العب تاني (أفضل نتيجة ${Math.max(b,sc)})</button>`)}}
    requestAnimationFrame(frame)}
  nq();hud();requestAnimationFrame(frame)}

// ===== لعبة 2: ثعبان المصطلحات =====
function startSnake(){
  clearInterval(tfIv);show("g2");const box=$("g2c"),R=n=>Math.floor(Math.random()*n);
  const words=[];SUBJ.forEach(s=>LES[s[0]].forEach(l=>l[2].forEach(t=>{if(/^[\u0621-\u064A]{3,7}$/.test(t[0]))words.push(t)})));
  box.innerHTML=`<h2>🐍 ثعبان المصطلحات</h2><div class="top"><span id="sh2"></span><span id="ss"></span></div><p class="note" id="sm" style="text-align:start;margin:0 0 4px"></p><div class="big" id="sw" style="font-size:1.8rem;letter-spacing:3px"></div><canvas id="sn" style="width:100%;border-radius:14px;touch-action:none;display:block"></canvas><div class="grid" style="grid-template-columns:repeat(3,1fr);max-width:240px;margin:10px auto 0"><span></span><button class="sc" data-d="u">▲</button><span></span><button class="sc" data-d="l">◀</button><button class="sc" data-d="d">▼</button><button class="sc" data-d="r">▶</button></div><p class="note">اسحب على الشاشة أو استخدم الأسهم، وكُل حروف المصطلح بالترتيب. الحرف الخطأ يُنقص قلبًا.</p>`;
  const C=12,RW=14,S=30,cv=$("sn"),cx=cv.getContext("2d"),dpr=Math.min(2,devicePixelRatio||1);
  cv.width=C*S*dpr;cv.height=RW*S*dpr;cv.style.aspectRatio=C+"/"+RW;cx.scale(dpr,dpr);
  const V={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]},OP={u:"d",d:"u",l:"r",r:"l"};
  let sn,dir,nd,hp=3,sc=0,w,hint,p,ls=[],over=false,shown=false;
  const hud=()=>{$("sh2").textContent="♥".repeat(Math.max(0,hp));$("ss").textContent=sc+" نقطة";$("sm").textContent="المعنى: "+hint;$("sw").textContent=w.slice(0,p)+" "+"_".repeat(w.length-p)};
  const reset=()=>{sn=[{x:6,y:11},{x:6,y:12},{x:6,y:13}];dir=nd="u"};
  const free=()=>{let c;do c={x:R(C),y:R(RW)};while(sn.some(s=>s.x===c.x&&s.y===c.y)||ls.some(l=>l.x===c.x&&l.y===c.y)||(c.x>=5&&c.x<=7&&c.y>=9));return c};
  const newWord=()=>{reset();const t=words[R(words.length)];w=t[0];hint=t[1];p=0;ls=[];[...w].forEach(ch=>{ls.push({...free(),ch})})};
  const hurt=()=>{hp--;if(hp<=0)over=true;else reset();hud()};
  const step=()=>{if(over)return;if(nd!==OP[dir])dir=nd;const h={x:sn[0].x+V[dir][0],y:sn[0].y+V[dir][1]};
    if(h.x<0||h.y<0||h.x>=C||h.y>=RW||sn.some(s=>s.x===h.x&&s.y===h.y)){hurt();return}
    sn.unshift(h);const i=ls.findIndex(l=>l.x===h.x&&l.y===h.y);if(i<0){sn.pop();return}
    const l=ls[i];ls.splice(i,1);
    if(l.ch===w[p]){p++;sc+=5;if(p>=w.length){sc+=20;newWord()}}
    else{ls.push({...free(),ch:l.ch});sn.pop();hurt()}
    hud()};
  const draw=()=>{cx.fillStyle="#0b3550";cx.fillRect(0,0,C*S,RW*S);cx.fillStyle="rgba(255,255,255,.05)";
    for(let i=0;i<C;i++)for(let j=0;j<RW;j++)if((i+j)%2)cx.fillRect(i*S,j*S,S,S);
    cx.textAlign="center";cx.textBaseline="middle";cx.font='700 18px "IBM Plex Sans Arabic",Tahoma,sans-serif';
    ls.forEach(l=>{cx.fillStyle="#d9a441";cx.beginPath();cx.arc(l.x*S+S/2,l.y*S+S/2,S/2-2,0,6.3);cx.fill();cx.fillStyle="#2a1d00";cx.fillText(l.ch,l.x*S+S/2,l.y*S+S/2+1)});
    sn.forEach((s,i)=>{cx.fillStyle=i?"#2fb39a":"#7fe3d0";cx.fillRect(s.x*S+2,s.y*S+2,S-4,S-4)});
    if(over){cx.fillStyle="rgba(0,0,0,.65)";cx.fillRect(0,0,C*S,RW*S);cx.fillStyle="#fff";cx.font='700 26px "IBM Plex Sans Arabic",Tahoma,sans-serif';cx.fillText("انتهت اللعبة: "+sc,C*S/2,RW*S/2);
      if(!shown){shown=true;const b=+store("rl_snake")||0;if(sc>b)store("rl_snake",sc);box.insertAdjacentHTML("beforeend",`<button class="btn" onclick="startSnake()">العب تاني (أفضل نتيجة ${Math.max(b,sc)})</button>`)}}};
  box.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{nd=b.dataset.d});
  let sx,sy;cv.onpointerdown=e=>{sx=e.clientX;sy=e.clientY};
  cv.onpointerup=e=>{const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))>18)nd=Math.abs(dx)>Math.abs(dy)?(dx>0?"r":"l"):(dy>0?"d":"u")};
  window.onkeydown=e=>{if(!document.body.contains(cv))return;const m={ArrowUp:"u",ArrowDown:"d",ArrowLeft:"l",ArrowRight:"r"}[e.key];if(m){nd=m;e.preventDefault()}};
  newWord();hud();draw();
  tfIv=setInterval(()=>{if(!document.body.contains(cv)){clearInterval(tfIv);return}step();draw()},180)}

// ===== لعبة 3: مختبر الذرات (محاكاة تفاعلية) =====
const ELS=[["هيدروجين","H",1,1],["هيليوم","He",2,4],["ليثيوم","Li",3,7],["بيريليوم","Be",4,9],["بورون","B",5,11],["كربون","C",6,12],["نيتروجين","N",7,14],["أكسجين","O",8,16],["فلور","F",9,19],["نيون","Ne",10,20],["صوديوم","Na",11,23],["مغنيسيوم","Mg",12,24],["ألومنيوم","Al",13,27],["سيليكون","Si",14,28],["فوسفور","P",15,31],["كبريت","S",16,32],["كلور","Cl",17,35],["أرجون","Ar",18,40],["بوتاسيوم","K",19,39],["كالسيوم","Ca",20,40]];
function startAtom(){
  clearInterval(tfIv);show("g2");const box=$("g2c");
  const ISO=[["كربون-14","C",6,14],["هيدروجين-2","H",1,2],["أكسجين-18","O",8,18],["كلور-37","Cl",17,37],["ليثيوم-6","Li",3,6]];
  const ION=[["Na","⁺",11,23,10],["Cl","⁻",17,35,18],["Mg","²⁺",12,24,10],["O","²⁻",8,16,10],["F","⁻",9,19,10],["Ca","²⁺",20,40,18],["Li","⁺",3,7,2],["Al","³⁺",13,27,10]];
  const T=shuffle([...ELS.map(e=>({k:0,e})),...ISO.map(e=>({k:1,e})),...ION.map(e=>({k:2,e}))]).slice(0,6).map(({k,e})=>{
    if(k===2){const [sy,ch,Z,A,E]=e;return{t:`ابنِ أيون ${sy}${ch} (العدد الذري ${Z}، عدد الكتلة ${A}).`,P:Z,N:A-Z,E,why:`البروتونات = ${Z}، والنيوترونات = ${A} − ${Z} = ${A-Z}. الشحنة ${ch} تعني أن الإلكترونات = ${E}.`}}
    const [nm,sy,Z,A]=e;return{t:k?`ابنِ نظير ${nm} المتعادل (العدد الذري ${Z}).`:`ابنِ ذرة ${nm} (${sy}) المتعادلة: العدد الذري ${Z} وعدد الكتلة ${A}.`,P:Z,N:A-Z,E:Z,why:`البروتونات = العدد الذري = ${Z}، والنيوترونات = ${A} − ${Z} = ${A-Z}، وفي الذرة المتعادلة الإلكترونات = البروتونات.`}});
  let n=0,sc=0,v,checked=false;
  const CAP=[2,8,8,8],RAD=[46,76,104,130];
  const row=(k,lb)=>`<div style="display:flex;align-items:center;gap:8px;margin:8px 0"><span style="flex:1">${lb}</span><button class="a" style="margin:0" data-k="${k}" data-s="-1">−</button><b id="v${k}" style="min-width:28px;text-align:center">0</b><button class="a p" style="margin:0" data-k="${k}" data-s="1">+</button></div>`;
  const round=()=>{v={p:0,n:0,e:0};checked=false;
    box.innerHTML=`<h2>⚛️ مختبر الذرات</h2><div class="top"><span>جولة ${n+1} من ${T.length}</span><span>${sc} نقطة</span></div><div class="card"><p id="at" style="margin:0 0 8px;font-weight:700"></p><canvas id="ac" style="width:100%;max-width:300px;display:block;margin:0 auto"></canvas>${row("p","🔴 بروتونات")}${row("n","⚪ نيوترونات")}${row("e","🔵 إلكترونات")}<div class="fb" id="af"></div><button class="btn" id="ab">تحقق</button></div>`;
    $("at").textContent=T[n].t;
    const cv=$("ac"),cx=cv.getContext("2d"),dpr=Math.min(2,devicePixelRatio||1);cv.width=300*dpr;cv.height=300*dpr;cv.style.aspectRatio="1";cx.scale(dpr,dpr);
    box.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{if(checked)return;const k=b.dataset.k,m=k==="n"?25:20;v[k]=Math.max(0,Math.min(m,v[k]+ +b.dataset.s));$("v"+k).textContent=v[k]});
    $("ab").onclick=()=>{if(checked){n++;n>=T.length?end():round();return}
      checked=true;const t=T[n],ok=v.p===t.P&&v.n===t.N&&v.e===t.E;if(ok)sc+=10;
      $("af").innerHTML=(ok?"<b class='c2'>صح! 👏</b> ":`<b class='c0'>الصحيح: ${t.P} بروتونات، ${t.N} نيوترونات، ${t.E} إلكترونات.</b> `)+t.why;
      $("ab").textContent=n+1>=T.length?"النتيجة":"التالي"};
    let a=0;const draw=()=>{if(!document.body.contains(cv))return;a+=.012;cx.clearRect(0,0,300,300);cx.save();cx.translate(150,150);
      cx.strokeStyle="rgba(127,140,150,.4)";cx.lineWidth=1;RAD.forEach(r=>{cx.beginPath();cx.arc(0,0,r,0,6.3);cx.stroke()});
      const tot=v.p+v.n;for(let i=0;i<tot;i++){const r=3.4*Math.sqrt(i+.5),th=i*2.4;cx.fillStyle=i<v.p?"#c8404f":"#8a99a6";cx.beginPath();cx.arc(r*Math.cos(th),r*Math.sin(th),4.6,0,6.3);cx.fill()}
      let left=v.e;for(let s=0;s<4&&left>0;s++){const c=Math.min(CAP[s],left);left-=c;for(let j=0;j<c;j++){const th=a*(s%2?-1:1)*(1-s*.15)+j*6.283/c;cx.fillStyle="#3fb0be";cx.beginPath();cx.arc(RAD[s]*Math.cos(th),RAD[s]*Math.sin(th),5,0,6.3);cx.fill()}}
      cx.restore();requestAnimationFrame(draw)};draw()};
  const end=()=>{const b=+store("rl_atom")||0;if(sc>b)store("rl_atom",sc);box.innerHTML=`<h2>⚛️ انتهت التجارب</h2><div class="big">${sc} / ${T.length*10}</div><p style="text-align:center">أفضل نتيجة: ${Math.max(b,sc)}</p><button class="btn" onclick="startAtom()">العب تاني</button>`};
  round()}
