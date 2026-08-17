import type { LegalDoc } from "../types";

/**
 * The Refund & Cancellation Policy.
 *
 * Split out of [[terms]] §5.1 rather than left inside it, for two reasons.
 * A reader chasing their money should not have to read a 6,000-word agreement
 * to find three paragraphs, and payment providers require this policy to be a
 * page of its own, linked from the footer of every page — which a subsection
 * anchor is not.
 *
 * It restates §5 rather than varying it. Section 5 of the Terms remains the
 * operative clause; if the two ever disagree, that is a bug in this file, not
 * a second set of terms. Anything changed here has to be changed there in the
 * same commit.
 *
 * The substance follows what the code does, and nothing more. activate_payment
 * adds a fixed period to `expires_at` and there is no stored card and no
 * recurring charge anywhere in the system — so this document can say plainly
 * that there is nothing to cancel, which is the honest description of a
 * one-off purchase and not a way of refusing cancellations.
 */
export const refunds: LegalDoc = {
  slug: "refunds",
  group: "agreement",
  updated: "2026-08-11",
  related: ["terms", "premium-subscription-scope", "terms-of-use", "privacy"],
  content: {
    ar: {
      title: "سياسة الاسترداد والإلغاء",
      short: "الاسترداد والإلغاء",
      summary:
        "متى يُتاح استرداد ما دفعته ومتى لا يُتاح، وكيف تطلبه وإلى أين، ولماذا لا يوجد اشتراك يُلغى أصلًا على فاونا تيفي — كل ذلك في صفحة واحدة.",
      keywords: [
        "سياسة الاسترداد",
        "الإلغاء",
        "استرداد الأموال",
        "إلغاء الاشتراك",
        "الدفع",
        "فاونا تيفي",
      ],
      sections: [
        {
          id: "scope",
          heading: "1. ما الذي تغطيه هذه السياسة",
          blocks: [
            {
              kind: "p",
              text: "تنطبق هذه السياسة على كل مبلغ يُدفع لـ{{operator}} عبر الموقع، وهو حصرًا اشتراك بريميوم أسبوعي أو شهري. وهي جزء من [[terms]] وتُقرأ معها؛ وعند أي تعارض ظاهري في شأن الدفع، تسود أحكام القسم 5 من الشروط.",
            },
            {
              kind: "note",
              tone: "info",
              title: "الخدمات المتاحة",
              text: "**الخدمات المتاحة هي اشتراكات زمنية محددة (أسبوعية وشهرية)، ولا يوجد خيار لشراء أسطورة أو محتوى فردي مستمر.** وإلى جانبهما تظل الخطة المجانية متاحة دائمًا دون أي بيانات دفع. وليست هناك خدمة ثالثة تُباع على هذا الموقع.",
            },
            {
              kind: "p",
              text: "تُعالَج كل المدفوعات عبر مزوّد الدفع Paymob. نحن لا نرى بيانات بطاقتك ولا نخزّنها في أي مرحلة، وما نحفظه هو سجل العملية فقط: المبلغ والعملة والحالة ومعرّفات العملية لدى المزوّد.",
            },
          ],
        },
        {
          id: "nature",
          heading: "2. طبيعة ما تشتريه",
          blocks: [
            {
              kind: "p",
              text: "هذه هي النقطة التي تفسّر بقية الوثيقة، ولذلك تسبقها:",
            },
            {
              kind: "list",
              items: [
                "**دفعة واحدة، لا اشتراك متكرر:** كل خطة عملية شراء منفردة تفتح المحتوى المميز لمدة محددة ثم تنتهي من تلقاء نفسها.",
                "**لا تجديد تلقائي:** لا يُخصم منك أي مبلغ بعد الدفعة الأولى. إذا أردت الاستمرار، تشتري مدة جديدة بنفسك.",
                "**لا حفظ لبيانات البطاقة:** لا نحتفظ برمز بطاقتك ولا نملك تقنيًا أي وسيلة لخصم مبلغ منك مرة أخرى.",
                "**تفعيل فوري:** يُفتح المحتوى المميز على حسابك بمجرد تأكيد الدفع، لا بعد مدة انتظار.",
              ],
            },
            {
              kind: "note",
              tone: "info",
              title: "ما الذي يعنيه ذلك عمليًا",
              text: "لأن الوصول يبدأ فور الدفع وينتهي وحده، فأنت لا تشترك في خدمة مستمرة وإنما تشتري مدة وصول محددة. وهذا ما يجعل «الإلغاء» في القسم التالي مسألة مختلفة عمّا اعتدته على المنصات ذات الفوترة المتكررة.",
            },
          ],
        },
        {
          id: "cancellation",
          heading: "3. الإلغاء",
          blocks: [
            {
              kind: "p",
              text: "لا يوجد اشتراك مستمر يُلغى، ولا خصم قادم يُوقَف. عند انتهاء المدة التي دفعت مقابلها يعود حسابك إلى الوضع المجاني تلقائيًا، ويبقى الأرشيف المجاني وحسابك وسجل قراءتك كما هي.",
            },
            {
              kind: "p",
              text: "إن أردت التوقف قبل انتهاء المدة، فببساطة لا تشترِ مدة جديدة. ولا يترتب على ذلك أي رسوم ولا يتطلب إخطارًا مسبقًا ولا مكالمة ولا نموذجًا.",
            },
            {
              kind: "p",
              text: "وإن أردت إنهاء علاقتك بالمنصة كليًا، يمكنك طلب حذف حسابك في أي وقت عبر {{privacy}} وفق ما هو موضّح في [[privacy]]. حذف الحساب لا يُنشئ في ذاته حقًا في استرداد ما دفعته عن مدة جارية.",
            },
          ],
        },
        {
          id: "eligible",
          heading: "4. متى يُتاح الاسترداد",
          blocks: [
            {
              kind: "p",
              text: "نردّ المبلغ في الحالات الآتية:",
            },
            {
              kind: "list",
              items: [
                "**خلل من جانبنا يمنع الوصول:** إذا دفعت ولم يُفعَّل وصولك، أو تعذّر الوصول إلى المحتوى المميز الذي دفعت مقابله بسبب عطل لدينا، ولم نتمكن من إصلاحه خلال مدة معقولة بعد إبلاغنا.",
                "**انقطاع متصل يتجاوز 72 ساعة:** إذا تعذّر الوصول إلى الخدمة لخلل من جانبنا مدةً متصلة تتجاوز 72 ساعة، يحق لك تعويض يتناسب مع المدة المتأثرة من وصولك، أو استرداد كامل إذا استغرق الانقطاع الجزء الأكبر من المدة المدفوعة.",
                "**خصم مكرر أو خاطئ:** إذا خُصم منك المبلغ نفسه أكثر من مرة عن العملية ذاتها، أو خُصم مبلغ يخالف السعر المعروض لك وقت الشراء، نردّ الفارق أو المبلغ المكرر بالكامل ودون أن تحتاج إلى تبرير.",
                "**عملية لم تأذن بها:** إذا تبيّن أن الدفع تم دون إذنك، نردّ المبلغ بالكامل بعد التحقق ونغلق الوصول الناتج عنه.",
              ],
            },
            {
              kind: "note",
              tone: "info",
              title: "قبل أن تطلب استردادًا لتعذّر الوصول",
              text: "أحيانًا يكتمل الدفع لدى المزوّد ولا يصل إشعاره إلينا فورًا. في هذه الحالة يظهر الوصول مغلقًا رغم الخصم، ويُصلَح ذلك من تلقاء نفسه خلال دقائق — وصفحتا الملف الشخصي وبريميوم تعيدان محاولة التسوية تلقائيًا عند فتحهما. لا تدفع مرة ثانية: راسلنا وسنسوّي العملية الأولى.",
            },
          ],
        },
        {
          id: "not-eligible",
          heading: "5. متى لا يُتاح الاسترداد",
          blocks: [
            {
              kind: "p",
              text: "فيما عدا الحالات المذكورة أعلاه، تكون المبالغ المدفوعة عن مدة جارية غير قابلة للاسترداد، وذلك لأن الوصول الرقمي الكامل يُسلَّم فور الدفع. وعلى وجه التحديد لا نردّ المبلغ في الحالات الآتية:",
            },
            {
              kind: "list",
              items: [
                "تغيّر رأيك بعد الشراء، أو لم تستخدم الوصول الذي اشتريته.",
                "اشتريت مدة أطول ثم رغبت في أقصر منها، أو اشتريت خطة ثم أردت أخرى.",
                "عدم توافر مادة بعينها كنت تتوقعها؛ فالاشتراك وصول إلى الخدمة لا شراء لمادة محددة، كما هو موضّح في [[premium-subscription-scope]].",
                "إزالة محتوى أو تعديله لأسباب تحريرية أو لانتهاء ترخيص أو استجابةً لطلب إزالة مشروع، ما دام باقي المحتوى المميز متاحًا.",
                "تعليق حسابك أو إنهاؤه بسبب مخالفة [[acceptable-use]] أو [[terms]].",
                "مشكلات في اتصالك بالإنترنت أو في جهازك أو متصفحك لا تعود إلى خلل لدينا.",
              ],
            },
            {
              kind: "note",
              tone: "warning",
              title: "حقوقك القانونية تبقى قائمة",
              text: "لا يُقصد بأي مما سبق استبعاد أو تقييد أي حق يمنحك إياه قانون حماية المستهلك المطبّق في بلدك. وحيث يمنحك القانون حقًا في الاسترداد أوسع مما ورد هنا، فالقانون هو ما يسري.",
            },
          ],
        },
        {
          id: "how-to-request",
          heading: "6. كيف تطلب الاسترداد",
          blocks: [
            {
              kind: "p",
              text: "أرسل طلبك إلى عنوان الفوترة أدناه خلال **14 يومًا** من تاريخ الخصم — أو من انتهاء الانقطاع في حالة العطل المتصل. الطلبات الواردة بعد هذه المدة نراجعها أيضًا، لكن دون التزام بالردّ عليها بالإيجاب.",
            },
            {
              kind: "list",
              ordered: true,
              items: [
                "البريد الإلكتروني المسجَّل في حسابك على فاونا تيفي.",
                "تاريخ العملية والمبلغ والعملة كما ظهرا لك.",
                "معرّف العملية إن توفّر لديك، وهو ظاهر في صفحة نتيجة الدفع وفي إشعار المزوّد.",
                "وصف موجز لما حدث: ما الذي حاولت الوصول إليه، وما الذي ظهر لك بدلًا منه.",
              ],
            },
            {
              kind: "contact",
              email: "billing",
              label: "طلبات الاسترداد والفوترة",
              note: "نؤكّد استلام طلبك خلال {{supportTime}}، ونبلّغك بالقرار مسبَّبًا خلال {{legalTime}} من اكتمال البيانات المطلوبة.",
            },
            {
              kind: "p",
              text: "إذا كانت مشكلتك تقنية لا مالية — كأن يكون الوصول لم يُفتح بعد دفعة ناجحة — فالأسرع أن تراسل {{support}}؛ فغالبًا ما تُحلّ هذه الحالات بتسوية العملية دون حاجة إلى استرداد أصلًا.",
            },
          ],
        },
        {
          id: "how-paid",
          heading: "7. كيف يُنفَّذ الاسترداد",
          blocks: [
            {
              kind: "list",
              items: [
                "**إلى وسيلة الدفع نفسها:** يُردّ المبلغ إلى البطاقة أو المحفظة التي تم الخصم منها. لا نستطيع الردّ إلى وسيلة أخرى ولا إلى حساب شخص آخر.",
                "**بالعملة نفسها:** يُردّ بعملة الخصم الأصلية وبالمبلغ المخصوم. وقد يختلف ما يصلك بالجنيه إن كان مصرفك قد طبّق سعر صرف مختلفًا وقت الخصم — وهذا فارق مصرفي خارج عن سيطرتنا.",
                "**المدة:** ننفّذ الاسترداد لدى المزوّد خلال يومي عمل من الموافقة عليه. ثم يتوقف ظهوره في كشف حسابك على مصرفك المُصدِر، وقد يستغرق حتى **14 يوم عمل**.",
                "**أثر الاسترداد على الوصول:** ينتهي الوصول المميز الذي دفعت مقابله فور تنفيذ الاسترداد، ويعود الحساب إلى الوضع المجاني.",
              ],
            },
            {
              kind: "p",
              text: "لا نتقاضى أي رسوم إدارية مقابل تنفيذ استرداد.",
            },
          ],
        },
        {
          id: "single-legend",
          heading: "8. لا يوجد شراء لمحتوى منفرد",
          blocks: [
            {
              kind: "p",
              text: "الخدمات المتاحة على فاونا تيفي هي اشتراكات زمنية محددة (أسبوعية وشهرية)، ولا يوجد خيار لشراء أسطورة أو محتوى فردي مستمر. وأي عرض من هذا النوع كان متاحًا في السابق فقد سُحب، ولم يعد من الممكن إنشاء عملية دفع مقابله.",
            },
            {
              kind: "p",
              text: "ولا يمسّ هذا السحب أحدًا اشترى قبل حدوثه: الوصول الذي اقتناه يظل قائمًا في حسابه بالشروط نفسها التي اشتُري بها، ويظل خاضعًا لهذه السياسة فيما يخص أي طلب استرداد يتعلق به.",
            },
            {
              kind: "note",
              tone: "info",
              title: "خياران لا ثالث لهما",
              text: "**الخطة المجانية** — تصفّح المكتبة الأساسية وأدوات الاكتشاف، دون تسجيل أي بيانات دفع ودون انتهاء. و**اشتراك بريميوم** — أسبوعي أو شهري، دفعة واحدة لمدة محددة تفتح المحتوى المميز بالكامل ثم تنتهي وحدها.",
            },
          ],
        },
        {
          id: "prices",
          heading: "9. تغيّر الأسعار",
          blocks: [
            {
              kind: "p",
              text: "قد نغيّر الأسعار مستقبلًا. لا يؤثر ذلك على مدة اشتريتها بالفعل ولا ينشئ حقًا في استرداد الفارق، ويسري السعر الجديد على عمليات الشراء اللاحقة وحدها. والسعر المعروض لك على صفحة الخطط قبل الدفع هو المبلغ الذي سيُخصم فعليًا وبالعملة نفسها.",
            },
          ],
        },
        {
          id: "disputes",
          heading: "10. الاعتراض والنزاعات",
          blocks: [
            {
              kind: "p",
              text: "إذا رُفض طلبك ورأيت أن الرفض غير صحيح، يمكنك الاعتراض بالردّ على الرسالة نفسها موضّحًا سبب اعتراضك، ويراجعه شخص لم يتخذ القرار الأول.",
            },
            {
              kind: "p",
              text: "نرجو أن تراسلنا قبل فتح نزاع لدى مصرفك. النزاع المصرفي يجمّد العملية لدى المزوّد ويطيل المدة على الطرفين، بينما يمكننا في الغالب تسوية الأمر مباشرةً وأسرع. ولا يمسّ ذلك حقك في اللجوء إلى مصرفك أو إلى الجهات المختصة متى شئت.",
            },
            {
              kind: "p",
              text: "تخضع هذه السياسة لقوانين {{country}}، ويكون الاختصاص لـ{{courts}}، دون إخلال بالحماية الآمرة المقرّرة لك في بلد إقامتك.",
            },
          ],
        },
      ],
    },
    en: {
      title: "Refund & Cancellation Policy",
      short: "Refunds & cancellation",
      summary:
        "When a payment is refundable and when it is not, how to request a refund and where to send it, and why there is no subscription to cancel on FaunaTV — all on one page.",
      keywords: [
        "refund policy",
        "cancellation policy",
        "refunds",
        "cancel subscription",
        "billing",
        "FaunaTV",
      ],
      sections: [
        {
          id: "scope",
          heading: "1. What this policy covers",
          blocks: [
            {
              kind: "p",
              text: "This policy applies to every amount paid to {{operator}} through the site, which is exclusively a weekly or monthly Premium subscription. It forms part of the [[terms]] and is read with them; where the two appear to conflict on a payment question, section 5 of the Terms prevails.",
            },
            {
              kind: "note",
              tone: "info",
              title: "What is offered",
              text: "**The services offered are fixed-period subscriptions (weekly and monthly). There is no option to purchase an individual legend, item or any other single piece of content.** Alongside them, the Free plan remains available at all times with no payment details. No third product is sold on this site.",
            },
            {
              kind: "p",
              text: "All payments are processed by Paymob. We never see or store your card details at any stage; what we keep is the record of the transaction — the amount, the currency, the status, and the provider's identifiers for it.",
            },
          ],
        },
        {
          id: "nature",
          heading: "2. What you are actually buying",
          blocks: [
            {
              kind: "p",
              text: "This is the point that explains the rest of the document, which is why it comes first:",
            },
            {
              kind: "list",
              items: [
                "**A single payment, not a recurring subscription:** each plan is a one-off purchase that unlocks the premium content for a fixed period and then ends by itself.",
                "**No automatic renewal:** nothing is charged after the first payment. If you want to continue, you buy a new period yourself.",
                "**No card details kept:** we hold no card token and have no technical means of charging you again.",
                "**Immediate activation:** premium content unlocks on your account as soon as the payment is confirmed, not after a waiting period.",
              ],
            },
            {
              kind: "note",
              tone: "info",
              title: "What that means in practice",
              text: "Because access begins the moment you pay and ends on its own, you are not subscribing to an ongoing service — you are buying a defined period of access. That is what makes \"cancellation\" in the next section a different matter from what you are used to on platforms with recurring billing.",
            },
          ],
        },
        {
          id: "cancellation",
          heading: "3. Cancellation",
          blocks: [
            {
              kind: "p",
              text: "There is no ongoing subscription to cancel and no future charge to stop. When the period you paid for ends, your account returns to the free tier automatically, and the free archive, your account and your reading history all remain as they were.",
            },
            {
              kind: "p",
              text: "If you want to stop before the period ends, simply do not buy another one. There is no fee for that, and it requires no notice, no phone call and no form.",
            },
            {
              kind: "p",
              text: "If you want to end your relationship with the platform entirely, you can request deletion of your account at any time via {{privacy}}, as set out in the [[privacy]]. Deleting your account does not by itself create a right to a refund of a period already under way.",
            },
          ],
        },
        {
          id: "eligible",
          heading: "4. When a refund is available",
          blocks: [
            {
              kind: "p",
              text: "We refund in the following circumstances:",
            },
            {
              kind: "list",
              items: [
                "**A fault on our side that prevents access:** you paid and access was never activated, or the premium Content you paid for could not be reached because of a fault of ours that we could not fix within a reasonable time of being told about it.",
                "**A continuous outage of more than 72 hours:** if a fault on our side makes the service unreachable for a continuous period exceeding 72 hours, you are entitled to compensation proportionate to the affected part of your access — or to a full refund where the outage consumed most of the period you paid for.",
                "**A duplicate or incorrect charge:** if the same amount was taken more than once for the same transaction, or an amount was taken that differs from the price shown to you at the time of purchase, we return the duplicate or the difference in full, and you do not need to justify the request.",
                "**A payment you did not authorise:** where a payment is shown not to have been authorised by you, we refund it in full after verification and close the access it produced.",
              ],
            },
            {
              kind: "note",
              tone: "info",
              title: "Before requesting a refund for access that did not open",
              text: "Sometimes a payment completes at the provider and the notification does not reach us straight away. Access then looks locked despite the charge, and it resolves itself within minutes — the profile and Premium pages both retry the reconciliation automatically when opened. Do not pay a second time: write to us and we will settle the first transaction.",
            },
          ],
        },
        {
          id: "not-eligible",
          heading: "5. When a refund is not available",
          blocks: [
            {
              kind: "p",
              text: "Other than in the cases above, amounts paid for a period already under way are non-refundable, because full digital access is delivered the moment payment is made. Specifically, we do not refund where:",
            },
            {
              kind: "list",
              items: [
                "You changed your mind after purchase, or did not use the access you bought.",
                "You bought a longer period and then wanted a shorter one, or bought one plan and then wanted another.",
                "A particular item you expected is not available; a subscription is access to the service rather than the purchase of any individual item, as set out in the [[premium-subscription-scope]].",
                "Content was removed or altered for editorial reasons, because a licence ended, or in response to a legitimate removal request, while the rest of the premium content remained available.",
                "Your account was suspended or terminated for a breach of the [[acceptable-use]] or the [[terms]].",
                "The problem lies with your internet connection, your device or your browser rather than with a fault of ours.",
              ],
            },
            {
              kind: "note",
              tone: "warning",
              title: "Your statutory rights are unaffected",
              text: "None of the above is intended to exclude or limit any right given to you by the consumer-protection law applicable where you live. Where the law gives you a broader right to a refund than this document does, the law is what applies.",
            },
          ],
        },
        {
          id: "how-to-request",
          heading: "6. How to request a refund",
          blocks: [
            {
              kind: "p",
              text: "Send your request to the billing address below within **14 days** of the charge — or of the end of the outage, in the case of a continuous fault. We still review requests made after that, but without any commitment to grant them.",
            },
            {
              kind: "list",
              ordered: true,
              items: [
                "The email address registered on your FaunaTV account.",
                "The date, amount and currency of the transaction as they appeared to you.",
                "The transaction reference if you have it — it is shown on the payment result page and in the provider's notification.",
                "A short description of what happened: what you tried to reach, and what appeared instead.",
              ],
            },
            {
              kind: "contact",
              email: "billing",
              label: "Refunds and billing",
              note: "We acknowledge your request within {{supportTime}} and give you a reasoned decision within {{legalTime}} of receiving the information above.",
            },
            {
              kind: "p",
              text: "If your problem is technical rather than financial — access that did not open after a successful payment — writing to {{support}} is faster; these cases are usually resolved by settling the transaction, with no refund needed at all.",
            },
          ],
        },
        {
          id: "how-paid",
          heading: "7. How a refund is paid",
          blocks: [
            {
              kind: "list",
              items: [
                "**To the original payment method:** the amount is returned to the card or wallet it was taken from. We cannot return it to a different method or to someone else's account.",
                "**In the same currency:** refunded in the currency of the original charge and for the amount charged. What reaches you in local terms may differ if your bank applied a different exchange rate at the time — a banking difference outside our control.",
                "**Timing:** we issue the refund with the provider within two business days of approving it. How quickly it then appears on your statement is a matter for your issuing bank, and can take up to **14 business days**.",
                "**Effect on access:** the premium access you paid for ends as soon as the refund is issued, and the account returns to the free tier.",
              ],
            },
            {
              kind: "p",
              text: "We charge no administrative fee for processing a refund.",
            },
          ],
        },
        {
          id: "single-legend",
          heading: "8. There is no purchase of individual content",
          blocks: [
            {
              kind: "p",
              text: "The services offered on FaunaTV are fixed-period subscriptions — weekly and monthly — and there is no option to buy a legend or any other individual item on an ongoing basis. Any such offer that existed previously has been withdrawn, and no payment can be created for one.",
            },
            {
              kind: "p",
              text: "The withdrawal takes nothing from anyone who bought before it: the access they acquired remains on their account on the terms it was bought under, and remains governed by this policy for any refund request relating to it.",
            },
            {
              kind: "note",
              tone: "info",
              title: "Two options, and no third",
              text: "**The Free plan** — browse the core library and the discovery tools, with no payment details recorded and no expiry. And **a Premium subscription** — weekly or monthly, a single payment for a fixed period that unlocks the whole premium archive and then ends by itself.",
            },
          ],
        },
        {
          id: "prices",
          heading: "9. Price changes",
          blocks: [
            {
              kind: "p",
              text: "We may change prices in future. That does not affect a period you have already bought and creates no right to a refund of the difference; a new price applies only to later purchases. The price shown to you on the plans page before payment is the amount that will actually be charged, in that same currency.",
            },
          ],
        },
        {
          id: "disputes",
          heading: "10. Appeals and disputes",
          blocks: [
            {
              kind: "p",
              text: "If your request is refused and you believe the refusal is wrong, you can appeal by replying to the same message explaining why, and it will be reviewed by someone who did not make the first decision.",
            },
            {
              kind: "p",
              text: "Please write to us before opening a dispute with your bank. A bank dispute freezes the transaction at the provider and lengthens the process for both sides, whereas we can usually settle the matter directly and faster. This does not affect your right to go to your bank or to the competent authorities whenever you choose.",
            },
            {
              kind: "p",
              text: "This policy is governed by the laws of {{country}}, with jurisdiction in {{courts}}, without prejudice to the mandatory protections available to you in your country of residence.",
            },
          ],
        },
      ],
    },
  },
};
