const contact = '<a dir="ltr" href="mailto:Alotaibi.saad158@gmail.com">Alotaibi.saad158@gmail.com</a>'
const license = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'
const telemetry = 'https://telemetrydeck.com/privacy/'
const purchases = 'https://www.revenuecat.com/docs/platform-resources/apple-platform-resources/apple-app-privacy'
const ai = 'https://developers.openai.com/api/docs/guides/your-data'

export const legal = {
  privacy: {
    en: {
      title: 'Privacy Policy',
      description: 'How Atheer Podcasts handles your library, iCloud sync, audio, AI transcripts, purchases and analytics, and the choices available to you.',
      intro: 'Effective January 1, 2025 · Updated December 19, 2026',
      sections: [
        ['Listening without an account', `<p>You can listen to podcasts on iPhone and iPad without creating an Atheer account or giving us your name or email address. This policy explains what stays on your device and what the app and this website send to service providers.</p>`],
        ['Your library and iCloud', `<p>Atheer stores your podcast subscriptions, playback progress, listening history, queue, preferences, downloads and cached artwork on your device. If iCloud is available and enabled, library items such as followed shows, favorites, playlists, bookmarks, highlights and notes can sync through your private iCloud account.</p>
          <p>You can manage downloads in Atheer and control iCloud access in your device settings. Searching transcripts stored on your device happens locally.</p>`],
        ['Finding and playing podcasts', `<p>Atheer contacts Apple and Podcast Index for podcast search and discovery. These requests can include search terms, language and region. The app fetches feeds, artwork, audio and available transcripts from publishers and their hosting services. As with other online requests, these services can receive your IP address and the address of the requested resource.</p>`],
        ['Transcripts and audio', `<p>Atheer can display transcripts supplied by publishers. For AI transcription, including a free preview or automatic transcription when enabled, Atheer sends episode details such as the title, feed and audio links, and episode identifier to our service hosted on Railway. The service can retrieve the audio or receive episode audio from the app. It can also process short audio samples and audio fingerprints to match the words to the version you hear.</p>
          <p>We use Whisper on Runpod to transcribe audio. OpenAI may process some or all of the audio if the primary service cannot complete a request. Transcript requests do not include your personal notes or listening history.</p>`],
        ['Other AI features', `<p>For summaries, chapters and ad detection, our service may send episode transcript text to OpenAI. When you use Ask Atheer, the app selects relevant passages from the open episode. Our service sends those passages, your question and relevant recent exchanges to OpenAI to generate an answer. Avoid including sensitive information in your questions.</p>
          <p>Ask Atheer uses a random installation identifier and a subscription identifier to check access. Conversations are temporary unless you save an answer on your device. You can delete saved answers under Ask Atheer &amp; Privacy. See <a href="${ai}">OpenAI’s API data controls</a> for information about its processing.</p>`],
        ['How long processing data stays on our service', `<ul>
            <li>We normally remove temporary audio after processing. Inactive uploads are eligible for cleanup after 24 hours.</li>
            <li>We cache transcripts, audio fingerprints, summaries, chapters and ad markers by episode so they can be reused. They are eligible for cleanup after 60 days without use.</li>
            <li>We keep the free preview text and hashed versions of the episode and RevenueCat user identifiers separately so you can reopen the same preview and we can enforce the limit. This record has no scheduled expiry.</li>
            <li>Our service temporarily caches Ask Atheer answers in memory.</li>
          </ul><p>These periods describe Atheer’s own processing service. Clearing a local download or cache does not remove server records.</p>`],
        ['Website and sharing links', `<p>Netlify hosts this website and handles requests for pages and sharing links. When you open a podcast or episode, the app may prepare a short link before you tap Share. Netlify and Upstash process and store link details such as titles, feed, audio and artwork addresses, and a playback time if supplied. A playlist link can include the playlist name and details of up to five episodes.</p>
          <p>Anyone with the link can access the information it contains. Short links have no scheduled expiry. Avoid sharing links to private feeds or other content you want to keep private.</p>`],
        ['Apple purchases and Atheer Pro', `<p>Apple handles payments. Atheer does not receive your card details. We use <a href="${purchases}">RevenueCat</a> to manage subscriptions and restore purchases. RevenueCat processes an app user identifier and purchase history and may infer your country from your IP address. Our service uses the identifier to verify Pro access and manage your free preview.</p>`],
        ['Analytics and your choices', `<p>We use <a href="${telemetry}">TelemetryDeck</a> to understand how people use the app and where features fail. Events can include app sessions, playback, the podcast title, transcript requests and whether a preview succeeded. Atheer does not send your transcript search terms or Ask Atheer question text to TelemetryDeck.</p>
          <p>Analytics is on by default. To turn it off, open Settings in Atheer and disable <strong>Share Anonymous Analytics</strong>. Atheer does not use advertising SDKs or track you across other companies’ apps and websites. Publishers may include ads in their episodes.</p>`],
        ['Children’s privacy', '<p>Atheer is not directed at children under 13. We do not knowingly collect information from children.</p>'],
        ['Changes to this policy', '<p>We may update this policy from time to time. Changes will be posted on this page with an updated date. Continued use of the app after changes constitutes acceptance.</p>'],
        ['Contact', `<p>For questions about your information or a request to delete data, email ${contact}. If you write to us, we receive your email address and the information you choose to include.</p>`],
      ],
    },
    ar: {
      title: 'سياسة الخصوصية',
      description: 'تعرّف على كيفية تعامل أثير مع مكتبتك، ومزامنة iCloud، والصوت، ونصوص الحلقات، والمشتريات، وإحصاءات الاستخدام، والخيارات المتاحة لك.',
      intro: 'سارية منذ ١ يناير ٢٠٢٥ · آخر تحديث في ١٩ ديسمبر ٢٠٢٦',
      sections: [
        ['الاستماع من دون حساب', `<p>يمكنك الاستماع إلى البودكاست على الآيفون والآيباد من دون إنشاء حساب في أثير أو تزويدنا باسمك أو بريدك الإلكتروني. توضح هذه السياسة ما يبقى على جهازك وما يرسله التطبيق وهذا الموقع إلى مقدّمي الخدمات.</p>`],
        ['مكتبتك ومزامنة iCloud', `<p>يحفظ أثير على جهازك البرامج التي تتابعها، وموضع التشغيل، وسجل الاستماع، وقائمة الانتظار، والتفضيلات، والتنزيلات، وصور الأغلفة المخزّنة مؤقتًا. إذا كانت خدمة iCloud متاحة ومفعّلة، يمكن مزامنة عناصر مكتبتك عبر حسابك الخاص، ومنها البرامج التي تتابعها والمفضلة وقوائم التشغيل والإشارات المرجعية والمقاطع المميّزة والملاحظات.</p>
          <p>يمكنك إدارة التنزيلات من أثير والتحكم في وصوله إلى iCloud من إعدادات جهازك. وعند البحث في نصوص الحلقات المحفوظة على جهازك، يجري البحث على الجهاز نفسه.</p>`],
        ['البحث عن البودكاست وتشغيله', `<p>يتصل أثير بخدمتي Apple وPodcast Index للبحث عن البرامج واكتشافها. قد تتضمن الطلبات عبارات البحث واللغة والمنطقة. ويجلب التطبيق خلاصات البرامج وصور الأغلفة والصوت ونصوص الحلقات المتاحة من الناشرين وخدمات الاستضافة التي يستخدمونها. وكما يحدث عند تصفّح الإنترنت، قد تتلقى هذه الخدمات عنوان IP الخاص بك ورابط المحتوى المطلوب.</p>`],
        ['نصوص الحلقات والصوت', `<p>يستطيع أثير عرض النص الذي يوفّره ناشر الحلقة. وعند إنشاء نص بالذكاء الاصطناعي، بما في ذلك المعاينة المجانية والتفريغ التلقائي عند تفعيله، يرسل أثير إلى خدمتنا المستضافة على Railway تفاصيل مثل عنوان الحلقة ومعرّفها ورابطَي الخلاصة والصوت. ويمكن للخدمة جلب الصوت أو تلقّيه من التطبيق، كما يمكنها معالجة عيّنات صوتية قصيرة وبصمات صوتية للحلقة لمزامنة النص مع النسخة التي تسمعها.</p>
          <p>نستخدم نموذج Whisper على Runpod لتحويل الصوت إلى نص. وقد تعالج OpenAI جزءًا من الصوت أو الصوت كاملًا إذا تعذّر على الخدمة الأساسية إكمال الطلب. لا تتضمن طلبات التفريغ ملاحظاتك الشخصية أو سجل استماعك.</p>`],
        ['ميزات الذكاء الاصطناعي الأخرى', `<p>قد ترسل خدمتنا نص الحلقة إلى OpenAI لإنشاء الملخصات والفصول ورصد الإعلانات. وعند استخدام «اسأل أثير»، يختار التطبيق مقاطع ذات صلة من الحلقة المفتوحة. وترسل خدمتنا إلى OpenAI تلك المقاطع وسؤالك وما يتصل به من المحادثة الأخيرة لإنشاء الإجابة. تجنّب تضمين معلومات حساسة في أسئلتك.</p>
          <p>تستخدم ميزة «اسأل أثير» معرّفًا عشوائيًا لنسخة التطبيق المثبّتة ومعرّفًا للاشتراك للتحقق من صلاحية الوصول. المحادثات مؤقتة، ويمكنك اختيار حفظ إجابة على جهازك. يمكنك حذف الإجابات المحفوظة من قسم «اسأل أثير والخصوصية». للمزيد، راجع <a href="${ai}">ضوابط معالجة البيانات لدى OpenAI</a>.</p>`],
        ['مدة الاحتفاظ بالبيانات في خدمتنا', `<ul>
            <li>نحذف عادةً ملفات الصوت المؤقتة بعد المعالجة. وتصبح الملفات المرفوعة غير المستخدمة مؤهلة للحذف بعد ٢٤ ساعة.</li>
            <li>نخزّن مؤقتًا نصوص الحلقات وبصماتها الصوتية وملخصاتها وفصولها ومواضع الإعلانات لإعادة استخدامها. وتصبح هذه البيانات مؤهلة للحذف بعد مرور ٦٠ يومًا من دون استخدام.</li>
            <li>نحتفظ في سجل منفصل بنص المعاينة المجانية وبقيم تجزئة لمعرّف الحلقة ومعرّف المستخدم لدى RevenueCat، حتى تتمكّن من فتح المعاينة نفسها مجددًا ونتمكّن من تطبيق حدّ المعاينة. لا يوجد موعد محدّد لانتهاء صلاحية هذا السجل.</li>
            <li>تحتفظ خدمتنا مؤقتًا بإجابات «اسأل أثير» في الذاكرة.</li>
          </ul><p>تخصّ هذه المدد خدمة المعالجة التابعة لأثير. حذف التنزيلات أو الملفات المؤقتة من جهازك لا يزيل السجلات المحفوظة على الخادم.</p>`],
        ['الموقع وروابط المشاركة', `<p>تستضيف Netlify هذا الموقع وتعالج طلبات عرض الصفحات وروابط المشاركة. عند فتح برنامج أو حلقة، قد يجهّز التطبيق رابطًا مختصرًا قبل الضغط على زر المشاركة. تعالج Netlify وUpstash تفاصيل الرابط وتخزّنانها، ومنها العناوين وروابط الخلاصة والصوت وصور الأغلفة وموضع التشغيل إن وُجد. وقد يتضمن رابط قائمة التشغيل اسمها وتفاصيل ما يصل إلى خمس حلقات.</p>
          <p>يمكن لأي شخص لديه الرابط الاطّلاع على المعلومات التي يتضمنها. لا يوجد موعد محدّد لانتهاء صلاحية الروابط المختصرة. تجنّب مشاركة روابط الخلاصات الخاصة أو أي محتوى ترغب في الحفاظ على خصوصيته.</p>`],
        ['المشتريات عبر Apple واشتراك أثير برو', `<p>تتولّى Apple معالجة المدفوعات، ولا يتلقى أثير بيانات بطاقتك. نستخدم <a href="${purchases}">RevenueCat</a> لإدارة الاشتراكات واستعادة المشتريات. تعالج هذه الخدمة معرّف مستخدم التطبيق وسجل المشتريات، وقد تستنتج بلدك من عنوان IP الخاص بك. تستخدم خدمتنا المعرّف للتحقق من اشتراك أثير برو وإدارة المعاينة المجانية.</p>`],
        ['إحصاءات الاستخدام وخياراتك', `<p>نستخدم <a href="${telemetry}">TelemetryDeck</a> لفهم كيفية استخدام التطبيق ومعرفة مواضع تعثّر الميزات. قد تشمل الإحصاءات جلسات الاستخدام والتشغيل واسم البرنامج وطلبات تفريغ الحلقات وما إذا نجحت المعاينة. لا يرسل أثير إلى TelemetryDeck عبارات بحثك في نصوص الحلقات أو نص أسئلتك في «اسأل أثير».</p>
          <p>مشاركة الإحصاءات مفعّلة افتراضيًا. لإيقافها، افتح إعدادات أثير وعطّل خيار <strong>«مشاركة إحصاءات استخدام مجهولة»</strong>. لا يستخدم أثير أدوات برمجية للإعلانات ولا يتتبّعك عبر تطبيقات الشركات الأخرى ومواقعها. قد يضمّن الناشرون إعلانات في حلقاتهم.</p>`],
        ['خصوصية الأطفال', '<p>أثير غير موجّه للأطفال دون سن ١٣ عامًا. ولا نجمع عن علم معلومات من الأطفال.</p>'],
        ['تغييرات هذه السياسة', '<p>قد نحدّث هذه السياسة من حين لآخر. سننشر التغييرات على هذه الصفحة مع تحديث التاريخ. ويعني استمرارك في استخدام التطبيق بعد نشر التغييرات قبولك لها.</p>'],
        ['التواصل معنا', `<p>إذا كان لديك سؤال عن معلوماتك أو رغبت في طلب حذف بيانات، راسلنا على ${contact}. عندما تراسلنا نتلقى عنوان بريدك الإلكتروني والمعلومات التي تختار مشاركتها.</p>`],
      ],
    },
  },
  terms: {
    en: {
      title: 'Terms of Use',
      description: 'Terms for using Atheer Podcasts, including personal use, ownership of podcast content and the Apple App Store license.',
      intro: 'Effective January 1, 2025 · Last updated March 2025',
      sections: [
        ['Acceptance of terms', '<p>By downloading or using Atheer ("the app"), you agree to be bound by these Terms of Use. If you do not agree, do not use the app.</p>'],
        ['Use of the app', `<p>Atheer is a personal podcast player. You may use it to subscribe to, stream, and manage podcasts for personal, non-commercial purposes. You agree to refrain from the following activities.</p>
          <ul>
            <li>Using the app for any unlawful purpose</li>
            <li>Attempting to reverse-engineer, decompile, or tamper with the app</li>
            <li>Using the app to infringe on any third party's intellectual property rights</li>
          </ul>`],
        ['Third-party content', '<p>Atheer surfaces podcast content from third-party publishers via RSS feeds and the Podcast Index API. We do not own, endorse, or control that content. Podcast audio, artwork, and descriptions are the property of their respective creators.</p>'],
        ['Intellectual property', '<p>The Atheer app, name, and all original design elements are owned by the developer. You may not reproduce, distribute, or create derivative works from them without explicit written permission.</p>'],
        ['Disclaimer of warranties', '<p>Atheer is provided "as is" and "as available" without warranties of any kind, express or implied. We do not guarantee uninterrupted access or that the app will be free of errors.</p>'],
        ['Limitation of liability', '<p>To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the app.</p>'],
        ['App Store terms', `<p>Atheer is distributed via the Apple App Store. Your use is also subject to Apple's <a href="${license}">Standard End User License Agreement</a>.</p>`],
        ['Changes to these terms', '<p>We may update these terms from time to time. Continued use of the app after changes are posted constitutes acceptance of the revised terms.</p>'],
        ['Governing law', "<p>These terms are governed by the laws of the developer's jurisdiction, without regard to conflict of law principles.</p>"],
        ['Contact', `<p>Questions about these terms? Reach us at ${contact}.</p>`],
      ],
    },
    ar: {
      title: 'شروط الاستخدام',
      description: 'شروط استخدام تطبيق أثير للبودكاست، بما فيها الاستخدام الشخصي وملكية محتوى البودكاست وترخيص متجر التطبيقات من Apple.',
      intro: 'سارية منذ ١ يناير ٢٠٢٥ · آخر تحديث في مارس ٢٠٢٥',
      sections: [
        ['قبول الشروط', '<p>بتنزيل أثير («التطبيق») أو استخدامه، فإنك توافق على الالتزام بشروط الاستخدام هذه. إذا لم توافق عليها، فلا تستخدم التطبيق.</p>'],
        ['استخدام التطبيق', `<p>أثير مشغّل بودكاست للاستخدام الشخصي. يمكنك استخدامه لمتابعة البرامج والاستماع إليها عبر الإنترنت وإدارتها لأغراض شخصية غير تجارية. وتوافق على الامتناع عن الأفعال التالية.</p>
          <ul>
            <li>استخدام التطبيق لأي غرض غير قانوني</li>
            <li>محاولة إجراء هندسة عكسية للتطبيق أو فكّ شفرته البرمجية أو العبث به</li>
            <li>استخدام التطبيق لانتهاك حقوق الملكية الفكرية لأي طرف آخر</li>
          </ul>`],
        ['محتوى الجهات الأخرى', '<p>يعرض أثير محتوى بودكاست من ناشرين آخرين عبر خلاصات RSS وواجهة برمجة تطبيقات Podcast Index. لا نملك ذلك المحتوى ولا نؤيّده ولا نتحكم فيه. وتعود ملكية التسجيلات الصوتية وصور الأغلفة والأوصاف إلى منشئيها.</p>'],
        ['الملكية الفكرية', '<p>يمتلك المطوّر تطبيق أثير واسمه وجميع عناصر تصميمه الأصلية. لا يجوز لك نسخها أو توزيعها أو إنشاء أعمال مشتقة منها من دون إذن كتابي صريح.</p>'],
        ['إخلاء المسؤولية عن الضمانات', '<p>نقدّم أثير «كما هو» و«حسب توفّره» من دون أي ضمانات صريحة أو ضمنية. لا نضمن استمرار إتاحة التطبيق من دون انقطاع أو خلوّه من الأخطاء.</p>'],
        ['حدود المسؤولية', '<p>إلى أقصى حد يسمح به القانون، لا نتحمل المسؤولية عن أي أضرار غير مباشرة أو عرضية أو خاصة أو تبعية أو عقابية تنشأ عن استخدامك للتطبيق.</p>'],
        ['شروط متجر التطبيقات', `<p>يُوزَّع أثير عبر متجر تطبيقات Apple. ويخضع استخدامك له أيضًا <a href="${license}">لاتفاقية ترخيص المستخدم النهائي القياسية من Apple</a>.</p>`],
        ['تغييرات الشروط', '<p>قد نحدّث هذه الشروط من حين لآخر. ويعني استمرارك في استخدام التطبيق بعد نشر التغييرات قبولك للشروط المعدّلة.</p>'],
        ['القانون الواجب التطبيق', '<p>تخضع هذه الشروط للقوانين السارية في الولاية القضائية للمطوّر، من دون اعتبار لمبادئ تنازع القوانين.</p>'],
        ['التواصل معنا', `<p>إذا كانت لديك أسئلة عن هذه الشروط، راسلنا على ${contact}.</p>`],
      ],
    },
  },
}
