import type { LegalDoc } from "../types";

/**
 * What a Premium subscription actually is — and, more to the point, what it is
 * not.
 *
 * This document exists because the platform sells a subscription while most of
 * the video it presents belongs to other people. That is a perfectly ordinary
 * arrangement, but it is one a subscriber can easily misread as "I paid, so
 * this documentary is mine", and one a rights holder can easily misread as
 * "they are selling my film". Both readings are wrong, and both are expensive
 * to correct after the fact. So the position is written down: the fee buys the
 * FaunaTV service, and nothing in it touches the ownership of any third-party
 * work.
 *
 * It is in the `agreement` group rather than `rights` on purpose. This is a
 * term of the deal — what the money is for — not a statement about copyright
 * machinery, which is what [[copyright]] and [[dmca]] are for.
 *
 * The acceptance callout in section 1 is not decorative. Both consent gates
 * (RegisterScreen and PremiumPlans) name this document by its own short title
 * and link to it, so the text a user agrees to and the text published here are
 * the same text. If this document's slug ever changes, those two components
 * break visibly rather than silently pointing at nothing — which is the
 * failure mode worth having.
 */
export const premiumScope: LegalDoc = {
  slug: "premium-subscription-scope",
  group: "agreement",
  // Bumped when the refund policy became a document of its own and this text
  // started linking it rather than naming it in flat prose.
  updated: "2026-08-11",
  related: ["terms", "refunds", "copyright", "dmca", "content-removal", "disclaimer"],
  content: {
    ar: {
      title: "نطاق اشتراك بريميوم",
      short: "نطاق اشتراك بريميوم",
      summary:
        "اشتراك بريميوم هو اشتراك في خدمة فاونا تيفي — تنظيم المكتبة وأدوات الاكتشاف والمواد التحريرية والخصائص. وهو ليس شراءً لأي مقطع فيديو أو فيلم وثائقي تابع لطرف ثالث، ولا ينقل أي ملكية أو حق نشر.",
      keywords: [
        "بريميوم فاونا تيفي",
        "الاشتراك الرقمي",
        "الأفلام الوثائقية",
        "الحياة البرية",
        "مكتبة المحتوى",
        "المحتوى التابع لأطراف ثالثة",
        "الوصول إلى المحتوى",
      ],
      sections: [
        // ---- 1 ----
        {
          id: "introduction",
          heading: "1. مقدمة ونطاق هذا المستند",
          blocks: [
            {
              kind: "p",
              text: "يوضّح هذا المستند ماهية اشتراك بريميوم لدى {{operator}}، وما الذي يدفع المشترك مقابله، وما الذي لا يحصل عليه، وعلاقة بريميوم بالمحتوى المرئي التابع لأطراف ثالثة. والغرض منه الدقة في الوصف: نفضّل أن نصرّح بحدود ما نقدّمه، بدل أن نترك المشترك أو صاحب الحق أو المنصّة الخارجية يستنتجها.",
            },
            {
              kind: "note",
              tone: "warning",
              title: "هذا المستند جزء من الاتفاقية التي توافق عليها",
              text: "يُشكّل هذا المستند جزءًا لا يتجزأ من [[terms|شروط الاستخدام]]، وتوافق عليه صراحةً في موضعين: **عند إنشاء الحساب**، و**قبل إتمام عملية الدفع**. وفي كلا الموضعين تُعرض عليك خانة موافقة تحمل اسم هذا المستند ورابطه، ولا يمكن إتمام أيٍّ من الإجراءين دون تحديدها.",
            },
            {
              kind: "p",
              text: "هذا مستند مستقل. وهو لا يحلّ محلّ [[terms|شروط الاستخدام]] أو [[privacy|سياسة الخصوصية]] أو [[refunds|سياسة الاسترداد والإلغاء]] أو [[copyright|سياسة حقوق النشر]] أو [[dmca|سياسة DMCA]] أو أي مستند قانوني آخر، ولا يعدّلها ولا يعيد صياغتها ولا يلغيها، وتظلّ جميعها سارية بكامل أحكامها. وحين يتناول هذا المستند ومستند آخر الموضوع نفسه، يُقرآن معًا؛ ولا يحكم هذا المستند إلا توصيف اشتراك بريميوم ونطاقه.",
            },
            {
              kind: "p",
              text: "ولا ينشئ هذا المستند أي حقوق أو تراخيص أو التزامات تتجاوز ما يصفه صراحةً.",
            },
            {
              kind: "definitions",
              items: [
                {
                  term: "«فاونا تيفي» أو «نحن»",
                  text: "{{operator}}.",
                },
                { term: "«بريميوم»", text: "فئة الاشتراك المدفوع في فاونا تيفي." },
                { term: "«المجاني»", text: "الفئة غير المدفوعة في فاونا تيفي." },
                {
                  term: "«المحتوى التابع لأطراف ثالثة»",
                  text: "مقاطع الفيديو أو الصوت أو الصور أو غيرها من الوسائط التي تصدر عن شخص أو كيان غير فاونا تيفي ويملكها أو يتحكم فيها.",
                },
                {
                  term: "«المنصّة الخارجية»",
                  text: "خدمة يشغّلها طرف ثالث ويُتاح من خلالها محتوى تابع لأطراف ثالثة، ومن ذلك يوتيوب وفيسبوك والخدمات المماثلة.",
                },
                {
                  term: "«مواد فاونا تيفي»",
                  text: "المواد التحريرية والوصفية والتنظيمية ومواد الواجهة الأصلية التي ننشئها نحن، على النحو المبيّن في البند 10.",
                },
              ],
            },
          ],
        },

        // ---- 2 ----
        {
          id: "nature",
          heading: "2. طبيعة اشتراك بريميوم",
          blocks: [
            {
              kind: "p",
              text: "بريميوم خدمة اشتراك رقمية. يحصل المشترك بموجبها على الوصول إلى تجربة بريميوم طوال مدة الاشتراك السارية. وليس بريميوم متجرًا، ولا بيعًا لمكتبة وسائط، ولا شراءً لعنوان بعينه، ولا استئجارًا، ولا نقلًا لأي نسخة من أي عمل.",
            },
          ],
          subsections: [
            {
              id: "two-tiers",
              heading: "2/1 فئتان لخدمة واحدة",
              blocks: [
                {
                  kind: "p",
                  text: "نقدّم تجربة مجانية وتجربة بريميوم، وكلتاهما تجربة للخدمة ذاتها. والفرق بينهما هو مدى ما يُتاح من خصائص فاونا تيفي وتنظيم المكتبة والمواد التحريرية والوظائف — لا فرق في ملكية أي وسائط أساسية.",
                },
              ],
            },
            {
              id: "term-and-transfer",
              heading: "2/2 المدة والصفة الشخصية",
              blocks: [
                {
                  kind: "p",
                  text: "لا يقوم الوصول إلى بريميوم إلا خلال مدة الاشتراك السارية بموجب الخطة المعمول بها، وينتهي بانتهاء الاشتراك أو انقضائه أو إنهائه وفقًا لـ[[terms|شروط الاستخدام]]. ولا يكون أي عنصر من عناصر بريميوم دائمًا، ولا يبقى بعد انقضاء مدة الاشتراك كاستحقاق محفوظ في أي مادة بعينها.",
                },
                {
                  kind: "p",
                  text: "والاشتراك شخصي للمشترك، وغير قابل للتحويل أو التنازل عنه أو الترخيص من الباطن، ما لم نُصرّح بخلاف ذلك كتابةً أو في وصف الخطة المعمول بها. ولا يمنح أي حق في إعادة بيع الوصول أو مشاركته أو تأجيره أو استغلاله تجاريًا.",
                },
              ],
            },
            {
              id: "variable-scope",
              heading: "2/3 نطاق متغيّر",
              blocks: [
                {
                  kind: "p",
                  text: "قد يتغيّر ما يُصنَّف ضمن بريميوم من محتوى ومجموعات وخصائص بمرور الوقت. ويجوز لنا توسيع المكتبتين المجانية والمدفوعة وخصائصهما أو تقليصهما أو استبدالهما أو إعادة تنظيمهما أو تعديلهما، وفقًا لـ[[terms|شروط الاستخدام]] والقانون الواجب التطبيق. ويحصل المشترك على ما هو متاح فعليًا من خصائص بريميوم ومحتواه بموجب الخطة السارية خلال مدة الاشتراك.",
                },
                {
                  kind: "p",
                  text: "ويخضع بريميوم من كل الوجوه لـ[[terms|شروط الاستخدام]]، بما فيها أحكام الفوترة والتجديد والإلغاء والاسترداد والاستخدام المقبول والتعليق والإنهاء. ولا يغيّر أي حكم هنا تلك الأحكام.",
                },
              ],
            },
          ],
        },

        // ---- 3 ----
        {
          id: "what-you-pay-for",
          heading: "3. ما الذي تدفع مقابله",
          blocks: [
            {
              kind: "p",
              text: "اشتراك بريميوم دفعٌ مقابل الوصول إلى خدمة بريميوم والتجربة الرقمية الموسّعة التي توفّرها. وبحسب عرض بريميوم الساري في حينه، قد تشمل تلك الخدمة:",
            },
            {
              kind: "list",
              items: [
                "مكتبة محتوى موسّعة، وتنظيمًا للمكتبة خاصًّا بمشتركي بريميوم؛",
                "أدوات اكتشاف المحتوى والبحث والفهرسة والتصنيف والتصفّح؛",
                "أوصافًا ومعلومات تحريرية نعدّها أو نجمعها؛",
                "خطوطًا زمنية وبِنى فصول وغيرها من وسائل التنقّل؛",
                "بيانات وصفية وتصنيفات للحياة البرية ومعلومات تصنيفية وبيئية ومعلومات عن الأفلام الوثائقية؛",
                "اكتشاف المحتوى ذي الصلة والمجموعات المنسّقة؛",
                "اكتشافًا مخصّصًا أو مقترحات مخصّصة؛",
                "صفحات محتوى أكثر تفصيلًا؛",
                "خصائص إضافية للمنصّة ووظائف للواجهة وتحسينات لتجربة المستخدم؛",
                "وغير ذلك مما نصنّفه ضمن بريميوم.",
              ],
            },
            {
              kind: "p",
              text: "**القيمة هي الخدمة.** ما يتلقّاه المشترك هو خدمة فاونا تيفي ذاتها. نحن نجمع المعلومات والوسائط المتعلقة بالحياة البرية والأفلام الوثائقية وننظّمها ونصفها ونصنّفها ونعرضها ضمن تجربة واحدة مركزية. ولولا خدمة كهذه، لاضطرّ المهتمّ إلى البحث بنفسه عبر مواقع ومنصّات ومكتبات متفرّقة كثيرة ليجد مادة مماثلة ويقيّمها وينظّمها. وهذا العمل — الاكتشاف والتنظيم والطبقة التحريرية ووظائف المنصّة المبنيّة حوله — هو ما يدفع الاشتراك مقابله.",
            },
            {
              kind: "p",
              text: "**ليس وكالةً في الشراء.** رسوم الاشتراك مقابل خدمتنا. وهي ليست، ولا يجوز فهمها على أنها، دفعًا نشتري به أو نرخّص أو نقتني أي مادة بعينها من المحتوى التابع لأطراف ثالثة نيابةً عن المشترك.",
            },
          ],
        },

        // ---- 4 ----
        {
          id: "not-purchased",
          heading: "4. ما الذي لا تشتريه",
          blocks: [
            {
              kind: "p",
              text: "لا ينقل اشتراك بريميوم إليك أي حقّ ملكية أو حقّ نشر أو أي حق آخر من حقوق الملكية الفكرية في أي محتوى، ولا سيّما في أي محتوى تابع لأطراف ثالثة.",
            },
          ],
          subsections: [
            {
              id: "premium-does-not-sell-the-video",
              heading: "4/1 بريميوم لا يبيع المقطع",
              blocks: [
                {
                  kind: "note",
                  tone: "warning",
                  title: "الموقف دون تحفّظ",
                  text: "**اشتراك بريميوم ليس شراءً لمقطع فيديو أو فيلم وثائقي أو فيلم أو مقطع على يوتيوب أو مقطع على فيسبوك أو أي مادة إعلامية أخرى تابعة لطرف ثالث.** أنت تدفع مقابل عضوية بريميوم والوصول إلى الخدمة.",
                },
                { kind: "p", text: "ولا تدفع مقابل ما يلي، ولا تحصل عليه:" },
                {
                  kind: "list",
                  items: [
                    "ملكية أي مقطع على يوتيوب؛",
                    "ملكية أي مقطع على فيسبوك؛",
                    "ملكية أي فيلم وثائقي أو فيلم، أو أي حقّ نشر فيه؛",
                    "نسخة من أي فيلم أو مقطع تابع لطرف ثالث؛",
                    "حقوق التوزيع في أي محتوى تابع لأطراف ثالثة؛",
                    "حقوق النسخ والاستنساخ فيه؛",
                    "حقوق إعادة التوزيع أو إعادة النشر فيه؛",
                    "حقوق الأداء العلني أو الإبلاغ العلني فيه؛",
                    "الحقوق التجارية أو حقوق تحقيق الدخل منه؛",
                    "حقوق الترخيص المستقل أو الترخيص من الباطن فيه؛",
                    "حقوق التنزيل أو الاحتفاظ بنسخة أو الاحتفاظ دون اتصال؛",
                    "أي حق في إزالته أو تعديله أو إعادة توظيفه.",
                  ],
                },
                {
                  kind: "p",
                  text: "والاستثناء الوحيد أن يُمنح ذلك الحق لك صراحةً وعلى وجه مستقل من صاحب الحق المعني، أو منّا حيث نملك فعليًا صلاحية منحه. وفي غياب هذا المنح الصريح، لا ينشأ أي حق من هذا القبيل.",
                },
              ],
            },
            {
              id: "no-implied-licence",
              heading: "4/2 لا ترخيص ضمني ولا حق تنزيل",
              blocks: [
                {
                  kind: "p",
                  text: "لا يجوز تفسير أي حكم في الاشتراك، ولا في عرض أي مادة داخل المنصّة، ولا في أي تصنيف ضمن بريميوم، ولا في أي مادة تحريرية لنا، على أنه ترخيص ضمني في أي محتوى تابع لأطراف ثالثة. فالوصول عبر فاونا تيفي وصولٌ إلى خدمة فاونا تيفي، وليس ترخيصًا في العمل الأصلي.",
                },
                {
                  kind: "p",
                  text: "ولا يمنح بريميوم أي حق في تنزيل المحتوى التابع لأطراف ثالثة أو التقاطه أو تسجيله أو استخراجه أو كشطه أو الاحتفاظ بنسخة منه، ما لم يكن التنزيل مأذونًا به صراحةً وعلى وجه مستقل لتلك المادة — سواء منّا فيما نملك الإذن به، أو من صاحب الحق المعني، أو من المنصّة الخارجية عبر وظيفة توفّرها هي بنفسها.",
                },
              ],
            },
          ],
        },

        // ---- 5 ----
        {
          id: "free-and-premium",
          heading: "5. الفصل بين المجاني وبريميوم",
          blocks: [
            {
              kind: "p",
              text: "نحدّد نحن ما يندرج من محتوى ومجموعات وخصائص ضمن التجربة المجانية وما يندرج ضمن تجربة بريميوم. وهذا التحديد **تصنيف داخل خدمة فاونا تيفي**، أي قرار تحريري ومتعلق بالمنتج بشأن مدى ما يُتاح من خدمتنا في كل فئة.",
            },
            {
              kind: "p",
              text: "قد تُعرض على المستخدم المجاني معلومات محدودة عن مادة مرتبطة ببريميوم — كالعنوان أو الصورة المصغّرة أو وصف مختصر أو التصنيف أو معلومات أساسية أو مؤشّر يدلّ على توافر مادة أوفى لمشتركي بريميوم — دون أن يحصل على تجربة بريميوم الكاملة المرتبطة بتلك المادة. وقد يحصل مشترك بريميوم على خصائص إضافية ومجموعات محتوى ومعلومات تحريرية وخطوط زمنية وبيانات وصفية وتصنيفات واكتشاف للمحتوى ذي الصلة وغير ذلك من وظائف بريميوم.",
            },
            {
              kind: "note",
              tone: "info",
              title: "التصنيف لا يغيّر الملكية",
              text: "تصنيف مادة بوصفها مجانية أو ضمن بريميوم لا يغيّر أي حق في أي محتوى تابع لأطراف ثالثة ولا ينشئه ولا يوسّعه ولا ينقله. وهو لا يجعلنا مالكين لذلك المحتوى، ولا يمنحنا أو يمنحك أي حق لا نملكه فعليًا. فالتصنيف يتعلّق بتجربة فاونا تيفي المحيطة بالمادة، لا بملكية المادة نفسها.",
            },
            {
              kind: "p",
              text: "ولا يمنح تصنيف بريميوم المشترك في أي حال حقوقًا تتجاوز ما هو متاح فعليًا لنا، ولا يمنحنا حقوقًا تتجاوز ما نملكه فعليًا.",
            },
          ],
        },

        // ---- 6 ----
        {
          id: "third-party-content",
          heading: "6. المحتوى التابع لأطراف ثالثة",
          blocks: [
            {
              kind: "p",
              text: "قد نشير إلى محتوى تابع لأطراف ثالثة أو نربط به أو نفهرسه أو نضمّنه أو نصفه أو نصنّفه أو نعرضه على نحو آخر.",
            },
            {
              kind: "p",
              text: "**لا ملكية بمجرّد العرض.** لا ندّعي ملكية أي محتوى تابع لأطراف ثالثة لمجرّد أنه مفهرَس أو مُشار إليه أو مضمَّن أو مرتبط أو مُدرَج في المكتبة أو موصوف أو مصنَّف أو مقترَح أو معروض عبر خدمتنا، ولا بسبب وروده ضمن مجموعة مجانية أو مجموعة بريميوم.",
            },
            {
              kind: "p",
              text: "يبقى المحتوى التابع لأطراف ثالثة ملكًا لصاحب الحق المعني أو منشئه أو مرخِّصه أو مزوّده، وجميع الحقوق فيه محفوظة لتلك الأطراف. ويظلّ خاضعًا لشروط المنصّة التي يُتاح من خلالها وسياساتها وضوابطها التقنية، ولشروط صاحب الحق فيه. ويظلّ استخدامك له عبر فاونا تيفي خاضعًا لتلك الشروط.",
            },
          ],
        },

        // ---- 7 ----
        {
          id: "platforms",
          heading: "7. يوتيوب وفيسبوك وغيرهما من المنصّات",
          blocks: [
            {
              kind: "p",
              text: "قد يصدر المحتوى التابع لأطراف ثالثة المعروض عبر فاونا تيفي عن منصّات خارجية، منها يوتيوب وفيسبوك ومنصّات الفيديو الكبرى الأخرى وخدمات المحتوى المرخّصة الأخرى.",
            },
            {
              kind: "p",
              text: "**لا ادّعاء لأي ارتباط.** الإشارة إلى أي منصّة خارجية هنا إشارة وصفية. وهي لا تفيد تأييدًا أو رعايةً أو شراكةً أو انتسابًا أو اعتمادًا أو موافقةً من تلك المنصّة، ولا تفيد أن أي منصّة قد راجعت فاونا تيفي. وأسماء المنصّات وصنّاع المحتوى وشعاراتهم وعلاماتهم ملكٌ لأصحابها، ولا تُستخدم — حيثما استُخدمت — إلا للتعريف بمصدر المحتوى.",
            },
            {
              kind: "p",
              text: "وحين يُقدَّم المحتوى عبر مشغّل المنصّة الخارجية أو خدمتها، فإن تفاعلك مع ذلك المشغّل هو أيضًا تفاعل مع تلك المنصّة، ويخضع لشروطها وممارساتها في الخصوصية وضوابطها التقنية، وهي أمور لا سيطرة لنا عليها.",
            },
          ],
        },

        // ---- 8 ----
        {
          id: "access-methods",
          heading: "8. وسائل الوصول الرسمية والمأذون بها",
          blocks: [
            {
              kind: "p",
              text: "حين نعرض محتوى تابعًا لأطراف ثالثة، قد نعتمد على الآليات التي توفّرها المنصّة المعنية أو تأذن بها، **حيثما تسمح بذلك المنصّة المعمول بها وشروطها**، ومن ذلك بحسب الاقتضاء:",
            },
            {
              kind: "list",
              items: [
                "الروابط والعناوين العامة الرسمية؛",
                "المشغّلات المضمَّنة الرسمية؛",
                "واجهات برمجة التطبيقات (APIs) الرسمية؛",
                "آليات التضمين المأذون بها؛",
                "غير ذلك من الآليات التي تتيحها المنصّة المعنية لهذا الغرض.",
              ],
            },
            {
              kind: "p",
              text: "**لا ادّعاء عام بالإذن.** لا نؤكّد أن كل وسيلة من الوسائل أعلاه مأذون بها من كل منصّة، أو مأذون بها لكل مادة. فمدى توافر أي آلية وجواز استخدامها تحدّده المنصّة المعنية وشروطها كما تكون من حين لآخر.",
            },
            {
              kind: "p",
              text: "وحيث تسمح شروط المنصّة بآلية ما، جاز لنا استخدامها. وحيث لا تسمح أو تُسحب الإذن، فلن نعتمد على تلك الآلية لمحتوى تلك المنصّة، وسنعدّل تعاملنا مع المادة المتأثّرة تبعًا لذلك.",
            },
          ],
        },

        // ---- 9 ----
        {
          id: "third-party-rights",
          heading: "9. لا ملكية ولا نقل لحقوق الأطراف الثالثة",
          blocks: [
            {
              kind: "p",
              text: "يظلّ المحتوى التابع لأطراف ثالثة خاضعًا في كل وقت لما يلي:",
            },
            {
              kind: "list",
              items: [
                "حقوق النشر والحقوق المجاورة؛",
                "العلامات التجارية وسائر حقوق الملكية الفكرية؛",
                "شروط المنصّة الخارجية المعنية وسياساتها؛",
                "قيود الترخيص التي يفرضها صاحب الحق؛",
                "القيود الجغرافية والإقليمية؛",
                "نوافذ الإتاحة وقيود الجدولة؛",
                "قرارات الإزالة أو السحب من المنشئ أو صاحب الحق أو المنصّة؛",
                "القيود التقنية وضوابط الوصول؛",
                "وأي متطلّب قانوني أو تعاقدي آخر واجب التطبيق.",
              ],
            },
            {
              kind: "p",
              text: "**بريميوم لا يعلو على ذلك.** لا يُبطل الاشتراك أيًّا مما سبق ولا يعلّقه ولا يتنازل عنه ولا ينتقص منه. وإذا سرى قيد على مادة، سرى على مشترك بريميوم كما يسري على المستخدم المجاني سواءً بسواء.",
            },
          ],
          subsections: [
            {
              id: "no-interference",
              heading: "9/1 عدم التدخّل في محتوى الأطراف الثالثة",
              blocks: [
                {
                  kind: "p",
                  text: "لا ندّعي أي حق في التلاعب بالمحتوى التابع لأطراف ثالثة ولا نؤكّده. ولا نتعمّد:",
                },
                {
                  kind: "list",
                  items: [
                    "إزالة العلامات المائية للأطراف الثالثة؛",
                    "إزالة هويتها البصرية أو نسبة العمل إليها؛",
                    "تعطيل إعلانات الأطراف الثالثة أو كتمها أو حجبها أو تخطّيها؛",
                    "الالتفاف على أنظمة الإعلان أو تحقيق الدخل؛",
                    "تعديل الفيديو الأصلي؛",
                    "تعديل الصوت؛",
                    "إزالة إشعارات حقوق النشر أو معلومات إدارة الحقوق؛",
                    "تجاوز تدابير الحماية التقنية؛",
                    "الالتفاف على قيود المنصّات أو ضوابط الوصول أو الضوابط الجغرافية؛",
                    "إعادة رفع المحتوى التابع لأطراف ثالثة أو نسخه أو استضافته دون إذن.",
                  ],
                },
                {
                  kind: "p",
                  text: "وتظلّ مشغّلات الأطراف الثالثة ومحتواها خاضعة لقواعد منصّاتها وضوابطها التقنية وأنظمة القياس والإعلان فيها، ولا نسعى إلى إزاحتها.",
                },
              ],
            },
          ],
        },

        // ---- 10 ----
        {
          id: "faunatv-materials",
          heading: "10. المواد الأصلية لفاونا تيفي",
          blocks: [
            {
              kind: "p",
              text: "بمعزل عن المحتوى التابع لأطراف ثالثة، قد ننشئ مواد أصلية بشكل مستقل، تشمل الأوصاف والنصوص التحريرية والخطوط الزمنية وبِنى الفصول والتصنيفات وأنساق البيانات الوصفية والفئات والمجموعات المنسّقة والتصنيفات العلمية وتصميم الواجهة والتصميم البصري والشيفرة والتنظيم التحريري للمكتبة.",
            },
            {
              kind: "p",
              text: "وقد تكون هذه المواد، وكذلك اختيار المكتبة وترتيبها وتنظيمها في مجملها، محميةً بحقوق النشر وحقوق قواعد البيانات وسائر حقوق الملكية الفكرية الواجبة التطبيق، ونحتفظ بها.",
            },
            {
              kind: "note",
              tone: "info",
              title: "الحدّ الفاصل",
              text: "إنشاء مواد فاونا تيفي عن مادة تابعة لطرف ثالث أو حولها لا يمنحنا أي حق فيها. فكتابة وصف لفيلم وثائقي لا تجعلنا مالكين للفيلم الوثائقي؛ وبناء خط زمني لفيلم لا يجعلنا مالكين للفيلم؛ وتصنيف مادة أو فهرستها أو تنسيقها لا يجعلنا مالكين لها. وتمتدّ حقوقنا إلى ما أنشأناه، ولا تتجاوزه.",
            },
            {
              kind: "p",
              text: "ويمنحك اشتراك بريميوم حقًّا شخصيًا محدودًا قابلًا للإلغاء وغير حصري وغير قابل للتحويل في الوصول إلى مواد فاونا تيفي واستخدامها لأغراض شخصية غير تجارية داخل الخدمة خلال مدة الاشتراك. ولا يمنح أي حق في نسخها أو نسخ المكتبة أو استخراجها أو كشطها أو إعادة توزيعها أو إعادة نشرها أو استغلالها تجاريًا.",
            },
          ],
        },

        // ---- 11 ----
        {
          id: "future-licensing",
          heading: "11. التراخيص وشراكات المحتوى المستقبلية",
          blocks: [
            {
              kind: "p",
              text: "قد نبرم مستقبلًا اتفاقيات مع منتجي الأفلام الوثائقية وشركات الإنتاج ومنظمات الحياة البرية والحفاظ عليها وموزّعي المحتوى ومنصّات البثّ وأصحاب الحقوق ومكتبات الأفلام الوثائقية والشركات الإعلامية وغيرهم من مزوّدي المحتوى المرخّصين. وقد تتناول هذه الاتفاقيات الترخيص أو حقوق التوزيع أو ترتيبات اقتسام العائدات أو البثّ المأذون به أو شراكات المحتوى أو الوصول إلى المكتبات.",
            },
            {
              kind: "p",
              text: "وإذا حصلنا على حقوق مباشرة أو ترخيص بشأن محتوى بعينه، جاز إتاحة ذلك المحتوى بموجب الترخيص أو الاتفاق المعمول به وفي حدوده حصرًا.",
            },
            {
              kind: "note",
              tone: "warning",
              title: "لا ادّعاء حالي",
              text: "لا يفيد أي حكم في هذا البند أننا نملك حاليًا أي ترخيص أو اتفاق أو شراكة أو حق مباشر بشأن أي محتوى بعينه. ولا يوجد أي ترتيب من هذا النوع إلا حيث أبرمناه فعلًا، ولا يجوز استنتاج وجوده من ورود مادة في مكتبتنا، ولا من تصنيفها ضمن بريميوم، ولا من أي حكم في هذا المستند.",
            },
            {
              kind: "p",
              text: "ووجود ترخيص مستقبلي بشأن مادة واحدة لا يمنح أي حق بشأن أي مادة أخرى، ولا يمنح المشترك أي حق يتجاوز ما يسمح به الترخيص ذاته لنا أن نقدّمه.",
            },
          ],
        },

        // ---- 12 ----
        {
          id: "availability",
          heading: "12. توافر المحتوى",
          blocks: [
            {
              kind: "p",
              text: "لا نستطيع أن نضمن — ولا نضمن — بقاء أي مادة بعينها من المحتوى التابع لأطراف ثالثة متاحةً عبر خدمتنا، أو متاحةً أصلًا، لأي مدة. وقد تصبح غير متاحة أو قد تتغيّر لأسباب منها:",
            },
            {
              kind: "list",
              items: [
                "إزالة المنشئ لها أو تقييدها أو إلغاء نشرها؛",
                "إزالة المنصّة لها أو تقييدها أو تقييدها بالعمر؛",
                "تغيير صاحب الحق لإتاحتها أو ترخيصها؛",
                "تقييدها جغرافيًا؛",
                "تغيّر عنوانها أو معرّفها؛",
                "تغيير المنصّة لواجهة برمجة التطبيقات لديها؛",
                "تغيير المنصّة لقواعد التضمين أو أذوناتها؛",
                "إنهاء الطرف الثالث للإتاحة أو تعليقها أو تعديلها؛",
                "نشوء قيد قانوني أو مطالبة أو أمر قضائي؛",
                "تنفيذ طلب إزالة أو حذف.",
              ],
            },
            {
              kind: "p",
              text: "وقد نستبدل مدخلات المكتبة المتأثّرة أو نزيلها أو نحدّثها أو نعيد توجيهها أو نعيد تنظيمها، وقد نعدّل تصنيفها بين المجاني وبريميوم. وسنتصرّف وفقًا للحقوق والقيود والمتطلبات القانونية الواجبة التطبيق.",
            },
            {
              kind: "note",
              tone: "info",
              title: "الأثر على اشتراكك",
              text: "لمّا كان الاشتراك وصولًا إلى خدمة فاونا تيفي لا شراءً لأي مادة بعينها، فإن عدم توافر مادة بعينها لا يشكّل بذاته إخلالًا بتقديم الخدمة المشترَك فيها. ويخضع أي استحقاق لاسترداد أو رصيد أو تعويض آخر حصرًا لـ[[terms|شروط الاستخدام]] و[[refunds|سياسة الاسترداد والإلغاء]] ولقوانين حماية المستهلك الواجبة التطبيق، ولا يستبعد هذا البند تلك الحماية ولا يحدّ منها.",
            },
          ],
        },

        // ---- 13 ----
        {
          id: "rights-holders",
          heading: "13. الشفافية تجاه أصحاب الحقوق والمنصّات",
          blocks: [
            { kind: "p", text: "هذا البند موجَّه إلى أصحاب الحقوق وإلى المنصّات الخارجية." },
            {
              kind: "list",
              items: [
                "**المحتوى التابع لأطراف ثالثة** مملوك لصاحب الحق المعني أو منشئه أو مرخِّصه أو مزوّده.",
                "**مواد فاونا تيفي** — النصوص التحريرية والأوصاف والخطوط الزمنية والتصنيفات وأنساق البيانات الوصفية والتنسيق والتنظيم والواجهة والتصميم المبيّنة في البند 10 — مملوكة لنا.",
                "**ولا ندّعي شيئًا** يتجاوز مواد فاونا تيفي وخدمتنا ذاتها.",
              ],
            },
            {
              kind: "p",
              text: "نشير إلى المحتوى التابع لأطراف ثالثة ونربط به ونفهرسه ونصفه ونصنّفه، ونضمّنه حيثما تسمح بذلك المنصّة المعمول بها وشروطها، مستخدمين الآليات المبيّنة في البند 8، ونبني طبقتنا التحريرية والتنظيمية حول تلك المادة. وورود مادة في مكتبتنا — بما في ذلك ضمن مجموعة بريميوم — ليس ادّعاءً بالملكية أو الترخيص أو التأييد أو الإذن بشأنها.",
            },
            {
              kind: "p",
              text: "ولأصحاب الحقوق والمنصّات التواصل معنا عبر قنواتنا القانونية القائمة. وتبقى [[copyright|سياسة حقوق النشر]] و[[dmca|سياسة DMCA]] سارية بالكامل، بما فيهما أحكام الإخطار والإزالة والإخطار المضاد والوكيل المعيَّن والمخالف المتكرّر، وهما المسار الحاكم لمطالبات التعدّي وطلبات الإزالة. ولا يعيد هذا المستند صياغة تلك الإجراءات ولا يحلّ محلّها ولا يضيّقها، ولا يضيف شرطًا مسبقًا لها. ولطلبات الإزالة العامة انظر [[content-removal]].",
            },
            {
              kind: "contact",
              email: "copyright",
              label: "مطالبات حقوق النشر وطلبات الإزالة",
              note: "نردّ {{legalTime}}.",
            },
            {
              kind: "p",
              text: "وحيث تؤثّر مطالبة صحيحة أو قيد أو متطلّب من منصّة على مادة ما، سنتعامل معها وفقًا للحقوق والقيود والمتطلبات القانونية الواجبة التطبيق.",
            },
          ],
        },

        // ---- 14 ----
        {
          id: "platform-compliance",
          heading: "14. الامتثال لشروط الأطراف الثالثة",
          blocks: [
            {
              kind: "note",
              tone: "warning",
              title: "ضمانة صريحة",
              text: "لا يُقصد بأي حكم في هذا المستند الالتفاف على شروط خدمة يوتيوب أو فيسبوك أو أي منصّة خارجية أخرى، أو على حقوق أي صاحب حق، ولا تجاوزها ولا تعديلها ولا إضعافها ولا تخطّيها. ولا يمنحنا أي حكم فيه أي حق لا نملكه فعليًا، ولا يجوز تفسير أي حكم على أنه تأكيد بأننا نملك حقًّا كهذا.",
            },
            {
              kind: "p",
              text: "وحين تفرض منصّة خارجية أو صاحب حق قيدًا على مادة بعينها، سنتعامل معها وفقًا للحقوق والقيود والمتطلبات القانونية الواجبة التطبيق، بما في ذلك الكفّ عن عرضها حيث يلزم ذلك. وفي حال تعارض هذا المستند مع شروط منصّة خارجية فيما يخصّ محتواها، يُقرأ على نحو يتفادى التعارض، ولا يمنح أي إذن بشأن ذلك المحتوى.",
            },
            {
              kind: "p",
              text: "**التزاماتك.** عليك الالتزام بشروط أي منصّة خارجية تصل إلى محتواها عبر فاونا تيفي، وبأحكام [[acceptable-use|الاستخدام المقبول]]. ولا تعفيك صفة بريميوم من تلك الالتزامات.",
            },
          ],
        },

        // ---- 15 ----
        {
          id: "final-clarification",
          heading: "15. توضيح قانوني ختامي",
          blocks: [
            {
              kind: "p",
              text: "اشتراك بريميوم اشتراك في خدمة فاونا تيفي. وهو ليس شراءً لأي مقطع فيديو أو فيلم وثائقي أو فيلم أو أي مادة إعلامية أخرى تابعة لطرف ثالث، ولا ترخيصًا فيها ولا نقلًا لملكيتها.",
            },
            {
              kind: "p",
              text: "وما تدفع مقابله هو خدمتنا: التجربة الموسّعة، وتنظيم المكتبة، وأدوات الاكتشاف، والمعلومات التحريرية، والخطوط الزمنية، والبيانات الوصفية، والتصنيفات، واكتشاف المحتوى ذي الصلة، وخصائص المنصّة، وغير ذلك من الوظائف المتاحة عبر بريميوم.",
            },
            {
              kind: "p",
              text: "ويبقى المحتوى التابع لأطراف ثالثة ملكًا لأصحاب الحقوق فيه، وخاضعًا لحقوقهم ولشروط المنصّات وضوابطها التقنية. ولا يعلو بريميوم على أيٍّ منها. ولا ندّعي ملكية شيء سوى مواد فاونا تيفي وخدمتنا، ولا ندّعي ملكية أي محتوى تابع لأطراف ثالثة بسبب فهرسته أو الإشارة إليه أو تضمينه أو الربط به أو وصفه أو تصنيفه أو عرضه.",
            },
            {
              kind: "p",
              text: "هذا المستند وصفٌ لما نقدّمه فعليًا. ولا يُقصد به توسيع حقوقنا، ولا الإيحاء بأذون غير قائمة، ولا توصيف نشاط مقيَّد على أنه نشاط مباح.",
            },
            {
              kind: "p",
              text: "ولا يحدّ هذا المستند ولا يستبعد أي حق يقرّره لك قانون آمر واجب التطبيق. ويخضع لـ[[terms|شروط الاستخدام]]، بما فيها أحكام القانون الواجب التطبيق في {{country}} والاختصاص القضائي لـ{{courts}} وأحكام التعديل والإخطار. وقد نحدّث هذا المستند؛ ويسجّل تاريخ آخر تحديث الظاهر أعلى الصفحة موعد آخر مراجعة له.",
            },
            {
              kind: "contact",
              email: "legal",
              label: "استفسارات حول نطاق الاشتراك",
              note: "للأسئلة المتعلقة بالفوترة راسل {{billing}}.",
            },
          ],
        },
      ],
    },

    en: {
      title: "Scope of the Premium Subscription",
      short: "Premium subscription scope",
      summary:
        "A Premium subscription buys access to the FaunaTV service — catalogue organisation, discovery tools, editorial material and features. It is not a purchase of any third-party video or documentary, and transfers no ownership or copyright.",
      keywords: [
        "FaunaTV Premium",
        "Premium subscription",
        "wildlife documentaries",
        "documentary library",
        "third-party content",
        "digital subscription",
        "content discovery",
      ],
      sections: [
        // ---- 1 ----
        {
          id: "introduction",
          heading: "1. Introduction and scope of this document",
          blocks: [
            {
              kind: "p",
              text: "This document explains what a Premium subscription with {{operator}} is, what a subscriber pays for, what a subscriber does not acquire, and how Premium relates to third-party video content. Its purpose is descriptive accuracy: we would rather state the limits of what we offer than leave a subscriber, a rights holder, or a third-party platform to infer them.",
            },
            {
              kind: "note",
              tone: "warning",
              title: "This document is part of the agreement you accept",
              text: "This document forms an integral part of the [[terms|Terms of Use]], and you accept it expressly at two points: **when you create an account**, and **before you complete payment**. At both points a consent checkbox naming and linking this document is presented, and neither step can be completed without ticking it.",
            },
            {
              kind: "p",
              text: "This is a standalone document. It does not replace, amend, restate, or supersede the [[terms|Terms of Use]], the [[privacy|Privacy Policy]], the [[refunds|Refund & Cancellation Policy]], the [[copyright|Copyright Policy]], the [[dmca|DMCA Policy]], or any other legal document, each of which continues to apply in full. Where this document and another address the same subject, they are read together; this document governs only the characterisation and scope of the Premium subscription.",
            },
            {
              kind: "p",
              text: "It creates no rights, licences, or obligations beyond those it expressly describes.",
            },
            {
              kind: "definitions",
              items: [
                { term: "\"FaunaTV\", \"we\", \"us\"", text: "{{operator}}." },
                { term: "\"Premium\"", text: "The paid FaunaTV subscription tier." },
                { term: "\"Free\"", text: "The unpaid FaunaTV tier." },
                {
                  term: "\"Third-Party Content\"",
                  text: "Video, audio, imagery, or other media originating from, and owned or controlled by, a person or entity other than FaunaTV.",
                },
                {
                  term: "\"Third-Party Platform\"",
                  text: "A service operated by a third party through which Third-Party Content is made available, including YouTube, Facebook, and comparable services.",
                },
                {
                  term: "\"FaunaTV Materials\"",
                  text: "The original editorial, descriptive, organisational and interface material we create, as described in section 10.",
                },
              ],
            },
          ],
        },

        // ---- 2 ----
        {
          id: "nature",
          heading: "2. The nature of a Premium subscription",
          blocks: [
            {
              kind: "p",
              text: "Premium is a digital subscription service. A subscriber obtains access to the Premium experience for the duration of the applicable subscription period. It is not a storefront, a media library sale, a per-title purchase, a rental, or a transfer of any copy of any work.",
            },
          ],
          subsections: [
            {
              id: "two-tiers",
              heading: "2.1 Two tiers of one service",
              blocks: [
                {
                  kind: "p",
                  text: "We offer a Free experience and a Premium experience. Both are experiences of the same service. The difference between them is the extent of the FaunaTV features, catalogue organisation, editorial material and functionality made available — not a difference in who owns any underlying media.",
                },
              ],
            },
            {
              id: "term-and-transfer",
              heading: "2.2 Term and personal character",
              blocks: [
                {
                  kind: "p",
                  text: "Premium access subsists only during the active subscription period under the applicable plan, and ends when the subscription ends, lapses, or is terminated in accordance with the [[terms|Terms of Use]]. No element of Premium is perpetual, and none survives the subscription period as a retained entitlement to any specific item.",
                },
                {
                  kind: "p",
                  text: "A subscription is personal to the subscriber and is non-transferable, non-assignable and non-sublicensable, unless we state otherwise in writing or in the applicable plan description. It confers no right to resell, share, rent, or commercially exploit access.",
                },
              ],
            },
            {
              id: "variable-scope",
              heading: "2.3 Variable scope",
              blocks: [
                {
                  kind: "p",
                  text: "The specific content, collections and features designated as Premium may change over time. We may expand, reduce, replace, reorganise or otherwise modify the Free and Premium catalogues and features, in accordance with the [[terms|Terms of Use]] and applicable law. A subscriber receives whatever Premium features and content are available under the applicable plan during the subscription period.",
                },
                {
                  kind: "p",
                  text: "Premium is subject in all respects to the [[terms|Terms of Use]], including provisions on billing, renewal, cancellation, refunds, acceptable use, suspension and termination. Nothing here varies those provisions.",
                },
              ],
            },
          ],
        },

        // ---- 3 ----
        {
          id: "what-you-pay-for",
          heading: "3. What you pay for",
          blocks: [
            {
              kind: "p",
              text: "A Premium subscription is payment for access to the Premium service and the expanded digital experience it provides. Depending on the Premium offering in effect at the relevant time, that service may include:",
            },
            {
              kind: "list",
              items: [
                "an expanded content catalogue, and Premium-only catalogue organisation;",
                "content discovery, search, indexing, categorisation and browsing tools;",
                "editorial descriptions and editorial information we prepare or assemble;",
                "timelines, chapter structures and other navigational aids;",
                "metadata, wildlife classifications, taxonomic and habitat information, and documentary information;",
                "related-content discovery and curated collections;",
                "personalised or recommended discovery;",
                "more detailed content pages;",
                "additional platform features, interface functionality and user-experience enhancements;",
                "and other features we designate as Premium.",
              ],
            },
            {
              kind: "p",
              text: "**The value is the service.** What a subscriber receives is the FaunaTV service itself. We assemble, organise, describe, classify and present wildlife and documentary-related information and media within a single, centralised experience. Without such a service, an interested reader would ordinarily have to search independently across many separate websites, platforms and catalogues to locate, evaluate and organise comparable material. That work — the discovery, the organisation, the editorial layer, and the platform functionality built around it — is what the subscription pays for.",
            },
            {
              kind: "p",
              text: "**Not a proxy for acquisition.** The subscription fee is consideration for our service. It is not, and must not be understood as, a payment by which we acquire, license or purchase any individual item of Third-Party Content on a subscriber's behalf.",
            },
          ],
        },

        // ---- 4 ----
        {
          id: "not-purchased",
          heading: "4. What you do not purchase",
          blocks: [
            {
              kind: "p",
              text: "A Premium subscription transfers to you no ownership interest, copyright, or other intellectual-property right in any content, and in particular in any Third-Party Content.",
            },
          ],
          subsections: [
            {
              id: "premium-does-not-sell-the-video",
              heading: "4.1 Premium does not sell the video",
              blocks: [
                {
                  kind: "note",
                  tone: "warning",
                  title: "The position, without qualification",
                  text: "**A Premium subscription is not a purchase of an individual video, documentary, film, YouTube video, Facebook video, or other item of third-party media.** You pay for Premium membership and service access.",
                },
                { kind: "p", text: "You do not pay for, and do not receive:" },
                {
                  kind: "list",
                  items: [
                    "ownership of any YouTube video;",
                    "ownership of any Facebook video;",
                    "ownership of, or any copyright interest in, any documentary or film;",
                    "a copy of any third-party film or video;",
                    "distribution rights in any Third-Party Content;",
                    "reproduction rights in it;",
                    "redistribution or re-publication rights in it;",
                    "public performance or public communication rights in it;",
                    "commercial or monetisation rights in it;",
                    "independent licensing or sub-licensing rights in it;",
                    "download, offline-retention or copy-retention rights;",
                    "any right to remove, alter or repurpose it.",
                  ],
                },
                {
                  kind: "p",
                  text: "The sole exception is where such a right is separately and expressly granted to you by the relevant rights holder, or by us where we genuinely hold the right to grant it. Absent such an express grant, no such right arises.",
                },
              ],
            },
            {
              id: "no-implied-licence",
              heading: "4.2 No implied licence, no download right",
              blocks: [
                {
                  kind: "p",
                  text: "Nothing in the subscription, in the presentation of any item within the platform, in any Premium designation, or in any editorial material of ours is to be construed as an implied licence in respect of any Third-Party Content. Access through FaunaTV is access to the FaunaTV service; it is not a licence to the underlying work.",
                },
                {
                  kind: "p",
                  text: "Premium grants no right to download, capture, record, rip, scrape or otherwise retain a copy of Third-Party Content, unless downloading is separately and expressly authorised for that item — whether by us in respect of material we are entitled to authorise, by the relevant rights holder, or by the Third-Party Platform through a function it itself provides.",
                },
              ],
            },
          ],
        },

        // ---- 5 ----
        {
          id: "free-and-premium",
          heading: "5. Free and Premium separation",
          blocks: [
            {
              kind: "p",
              text: "We determine which content, collections and features form part of the Free experience and which form part of the Premium experience. That determination is a **classification within the FaunaTV service**: an editorial and product decision about the extent of our own service made available at each tier.",
            },
            {
              kind: "p",
              text: "A Free user may be shown limited information about an item otherwise associated with Premium — a title, a thumbnail, a short description, a category, basic information, or an indicator that fuller material is available to Premium subscribers — without receiving the complete Premium experience associated with that item. A Premium subscriber may receive access to additional features, content collections, editorial information, timelines, metadata, classifications, related-content discovery and other Premium functionality.",
            },
            {
              kind: "note",
              tone: "info",
              title: "Classification does not alter ownership",
              text: "Designating an item as Free or Premium does not change, create, extend or transfer any right in any Third-Party Content. It does not make us the owner of that content, and it grants neither us nor you any right we do not actually hold. The designation attaches to the FaunaTV experience surrounding an item, not to the ownership of the item itself.",
            },
            {
              kind: "p",
              text: "Premium classification never grants a subscriber rights beyond those genuinely available to us, and never grants us rights beyond those we genuinely hold.",
            },
          ],
        },

        // ---- 6 ----
        {
          id: "third-party-content",
          heading: "6. Third-party content",
          blocks: [
            {
              kind: "p",
              text: "We may reference, link to, index, embed, describe, categorise or otherwise present Third-Party Content.",
            },
            {
              kind: "p",
              text: "**No ownership by presentation.** We do not claim ownership of any Third-Party Content merely because it is indexed, referenced, embedded, linked, catalogued, described, classified, recommended or otherwise presented through our service, nor by reason of its appearing within a Free or Premium collection.",
            },
            {
              kind: "p",
              text: "Third-Party Content remains the property of its respective rights holder, creator, licensor or provider, and all rights in it are reserved to those parties. It continues to be governed by the terms, policies and technical controls of the platform through which it is made available, and by the terms imposed by its rights holder. Your use of it through FaunaTV remains subject to those terms.",
            },
          ],
        },

        // ---- 7 ----
        {
          id: "platforms",
          heading: "7. YouTube, Facebook and other platforms",
          blocks: [
            {
              kind: "p",
              text: "Third-Party Content presented through FaunaTV may originate from Third-Party Platforms including YouTube, Facebook, other major video platforms, and other authorised third-party content services.",
            },
            {
              kind: "p",
              text: "**No affiliation claimed.** Reference to any Third-Party Platform here is descriptive. It asserts no endorsement, sponsorship, partnership, affiliation, certification or approval by that platform, and does not assert that any such platform has reviewed FaunaTV. The names, logos and marks of platforms and content creators belong to their respective owners and are used, where used at all, only to identify the source of content.",
            },
            {
              kind: "p",
              text: "Where content is delivered through a platform's own player or service, your interaction with that player is also an interaction with that platform, subject to its terms, privacy practices and technical controls, over which we have no control.",
            },
          ],
        },

        // ---- 8 ----
        {
          id: "access-methods",
          heading: "8. Official and authorised access methods",
          blocks: [
            {
              kind: "p",
              text: "Where we present Third-Party Content, we may rely on mechanisms provided or authorised by the relevant platform, **where permitted by the applicable platform and its terms**, including as applicable:",
            },
            {
              kind: "list",
              items: [
                "official public URLs and links;",
                "official embedded players;",
                "official application programming interfaces (APIs);",
                "authorised embed mechanisms;",
                "other mechanisms the relevant platform makes available for that purpose.",
              ],
            },
            {
              kind: "p",
              text: "**No general assertion of authorisation.** We do not assert that every method listed above is authorised by every platform, or authorised for every item of content. The availability and permissibility of any given mechanism is determined by the relevant platform and its terms, as they stand from time to time.",
            },
            {
              kind: "p",
              text: "Where a platform's terms permit a mechanism, we may use it. Where they do not, or permission is withdrawn, we will not rely on that mechanism for that platform's content and will adjust our handling of the affected material accordingly.",
            },
          ],
        },

        // ---- 9 ----
        {
          id: "third-party-rights",
          heading: "9. No ownership or transfer of third-party rights",
          blocks: [
            { kind: "p", text: "Third-Party Content remains subject at all times to:" },
            {
              kind: "list",
              items: [
                "copyright and neighbouring rights;",
                "trade marks and other intellectual-property rights;",
                "the terms and policies of the relevant Third-Party Platform;",
                "licensing restrictions imposed by the rights holder;",
                "geographic and territorial restrictions;",
                "availability windows and scheduling restrictions;",
                "removal or withdrawal decisions by the creator, rights holder or platform;",
                "technical restrictions and access controls;",
                "and any other applicable legal or contractual requirement.",
              ],
            },
            {
              kind: "p",
              text: "**Premium does not override any of these.** A subscription does not suspend, waive or lessen any of them. If a restriction applies to an item, it applies equally to a Premium subscriber and to a Free user.",
            },
          ],
          subsections: [
            {
              id: "no-interference",
              heading: "9.1 No interference with third-party content",
              blocks: [
                {
                  kind: "p",
                  text: "We claim no right to manipulate Third-Party Content, and assert none. We do not intentionally:",
                },
                {
                  kind: "list",
                  items: [
                    "remove third-party watermarks;",
                    "remove third-party branding or attribution;",
                    "disable, suppress, block or skip third-party advertising;",
                    "circumvent advertising or monetisation systems;",
                    "modify the underlying video;",
                    "modify the audio;",
                    "remove copyright notices or rights-management information;",
                    "bypass technical protection measures;",
                    "circumvent platform restrictions, access controls or geographic controls;",
                    "re-upload, mirror or re-host Third-Party Content without authorisation.",
                  ],
                },
                {
                  kind: "p",
                  text: "Third-party players and content remain subject to the rules, technical controls, and measurement and advertising systems of their respective platforms, and we do not seek to displace them.",
                },
              ],
            },
          ],
        },

        // ---- 10 ----
        {
          id: "faunatv-materials",
          heading: "10. FaunaTV original materials",
          blocks: [
            {
              kind: "p",
              text: "Separately from Third-Party Content, we may independently create original material, including descriptions, editorial text, timelines, chapter structures, classifications, metadata schemes, categories, curated collections, taxonomies, interface and visual design, code, and the editorial organisation of the catalogue.",
            },
            {
              kind: "p",
              text: "Those materials, and the selection, arrangement and organisation of the catalogue as a whole, may be protected by copyright, database rights and other applicable intellectual-property rights, which we reserve.",
            },
            {
              kind: "note",
              tone: "info",
              title: "The boundary",
              text: "Creating FaunaTV Materials about or around an item of Third-Party Content gives us no right in that content. Writing a description of a documentary does not make us an owner of the documentary. Building a timeline for a film does not make us an owner of the film. Classifying, indexing or curating an item does not make us an owner of the item. Our rights extend to what we made, and no further.",
            },
            {
              kind: "p",
              text: "A Premium subscription grants a personal, limited, revocable, non-exclusive, non-transferable right to access and use FaunaTV Materials for personal, non-commercial purposes within the service during the subscription period. It grants no right to copy, extract, scrape, redistribute, republish or commercially exploit those materials or the catalogue.",
            },
          ],
        },

        // ---- 11 ----
        {
          id: "future-licensing",
          heading: "11. Future licensing and content partnerships",
          blocks: [
            {
              kind: "p",
              text: "We may in the future enter into agreements with documentary producers, production companies, wildlife and conservation organisations, content distributors, streaming platforms, rights holders, documentary libraries, media companies and other authorised content providers. Such agreements may address licensing, distribution rights, revenue-sharing arrangements, authorised streaming, content partnerships or catalogue access.",
            },
            {
              kind: "p",
              text: "If we obtain direct rights or a licence in respect of specific content, that content may be made available under, and strictly within the limits of, the applicable licence or agreement.",
            },
            {
              kind: "note",
              tone: "warning",
              title: "No present claim",
              text: "Nothing in this section asserts that we currently hold any such licence, agreement, partnership or direct right in respect of any particular content. Any such arrangement exists only where we have actually concluded it, and its existence is not to be inferred from the presence of an item in our catalogue, from its designation as Premium, or from anything in this document.",
            },
            {
              kind: "p",
              text: "The existence of a future licence in respect of one item confers no right in respect of any other item, and confers no right on a subscriber beyond what the licence itself permits us to offer.",
            },
          ],
        },

        // ---- 12 ----
        {
          id: "availability",
          heading: "12. Content availability",
          blocks: [
            {
              kind: "p",
              text: "We cannot and do not guarantee that any specific item of Third-Party Content will remain available through our service, or available at all, for any period. It may become unavailable or change because, among other reasons:",
            },
            {
              kind: "list",
              items: [
                "the creator removes, restricts or unpublishes it;",
                "the platform removes, restricts or age-gates it;",
                "the rights holder changes its availability or licensing;",
                "it becomes geographically restricted;",
                "its URL or identifier changes;",
                "the platform changes its API;",
                "the platform changes its embedding rules or permissions;",
                "the third party terminates, suspends or modifies availability;",
                "a legal restriction, claim or order arises;",
                "a takedown or removal request is acted upon.",
              ],
            },
            {
              kind: "p",
              text: "We may replace, remove, update, re-point or reorganise affected catalogue entries, and may adjust the Free or Premium classification of affected material, acting in accordance with the applicable rights, restrictions and legal requirements.",
            },
            {
              kind: "note",
              tone: "info",
              title: "Effect on your subscription",
              text: "Because a subscription is access to the FaunaTV service rather than a purchase of any individual item, the unavailability of a particular item does not of itself constitute a failure to deliver the subscribed service. Any entitlement to a refund, credit or other remedy is governed exclusively by the [[terms|Terms of Use]], the [[refunds|Refund & Cancellation Policy]] and applicable consumer-protection law, whose protections this clause neither excludes nor limits.",
            },
          ],
        },

        // ---- 13 ----
        {
          id: "rights-holders",
          heading: "13. Transparency for rights holders and platforms",
          blocks: [
            { kind: "p", text: "This section is addressed to rights holders and to Third-Party Platforms." },
            {
              kind: "list",
              items: [
                "**Third-Party Content** is owned by its respective rights holder, creator, licensor or provider.",
                "**FaunaTV Materials** — the editorial text, descriptions, timelines, classifications, metadata schemes, curation, organisation, interface and design described in section 10 — are ours.",
                "**We claim nothing** beyond FaunaTV Materials and our own service.",
              ],
            },
            {
              kind: "p",
              text: "We reference, link to, index, describe and classify Third-Party Content, and embed it where permitted by the applicable platform and its terms, using the mechanisms described in section 8, and build our own editorial and organisational layer around it. The presence of an item in our catalogue — including in a Premium collection — is not an assertion of ownership, licence, endorsement or authorisation in respect of that item.",
            },
            {
              kind: "p",
              text: "Rights holders and platforms may contact us through our existing legal channels. The [[copyright|Copyright Policy]] and [[dmca|DMCA Policy]] remain fully applicable, including their notice-and-takedown, counter-notice, designated-agent and repeat-infringer provisions, and are the governing route for infringement claims and removal requests. This document does not restate, replace or narrow those procedures, and adds no precondition to them. For general removal requests see [[content-removal]].",
            },
            {
              kind: "contact",
              email: "copyright",
              label: "Copyright claims and removal requests",
              note: "We respond {{legalTime}}.",
            },
            {
              kind: "p",
              text: "Where a valid claim, restriction or platform requirement affects an item, we will handle it in accordance with the applicable rights, restrictions and legal requirements.",
            },
          ],
        },

        // ---- 14 ----
        {
          id: "platform-compliance",
          heading: "14. Compliance with third-party terms",
          blocks: [
            {
              kind: "note",
              tone: "warning",
              title: "An express safeguard",
              text: "Nothing in this document is intended to circumvent, override, modify, weaken or bypass the terms of service of YouTube, Facebook or any other Third-Party Platform, or the rights of any rights holder. Nothing in it grants us any right we do not actually possess, and nothing in it is to be construed as an assertion that we possess such a right.",
            },
            {
              kind: "p",
              text: "Where a platform or rights holder imposes a restriction on a particular item, we will handle that item in accordance with the applicable rights, restrictions and legal requirements, including by ceasing to present it where required. In the event of a conflict between this document and the terms of a platform as they apply to that platform's content, this document is to be read so as not to conflict, and confers no permission in respect of that content.",
            },
            {
              kind: "p",
              text: "**Your obligations.** You must comply with the terms of any Third-Party Platform whose content you access through FaunaTV, and with the [[acceptable-use|Acceptable Use]] provisions. Premium status does not relieve you of those obligations.",
            },
          ],
        },

        // ---- 15 ----
        {
          id: "final-clarification",
          heading: "15. Final legal clarification",
          blocks: [
            {
              kind: "p",
              text: "A Premium subscription is a subscription to the FaunaTV service. It is not a purchase of, licence to, or transfer of ownership in any individual video, documentary, film or other item of third-party media.",
            },
            {
              kind: "p",
              text: "What you pay for is our service: the expanded experience, catalogue organisation, discovery tools, editorial information, timelines, metadata, classifications, related-content discovery, platform features and other functionality made available through Premium.",
            },
            {
              kind: "p",
              text: "Third-Party Content remains the property of its rights holders and remains subject to their rights and to the terms and technical controls of the platforms through which it is made available. Premium overrides none of them. We claim ownership only of FaunaTV Materials and of our own service, and claim no ownership of Third-Party Content by reason of indexing, referencing, embedding, linking, describing, classifying or presenting it.",
            },
            {
              kind: "p",
              text: "This document is descriptive of what we actually offer. It is not intended to enlarge our rights, to imply authorisations that do not exist, or to characterise a restricted activity as a permitted one.",
            },
            {
              kind: "p",
              text: "It neither limits nor excludes any right you have under applicable mandatory law. It is subject to the [[terms|Terms of Use]], including their governing-law provisions for {{country}}, the jurisdiction of {{courts}}, and their amendment and notification provisions. We may update this document; the last-updated date shown at the top of the page records when it was last revised.",
            },
            {
              kind: "contact",
              email: "legal",
              label: "Questions about subscription scope",
              note: "For billing questions write to {{billing}}.",
            },
          ],
        },
      ],
    },
  },
};
