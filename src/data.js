const BASE = import.meta.env.BASE_URL;

export const governorates = [
  {
    id: "alexandria",
    name: "الإسكندرية",
    theme: {
      primary: "#1d6fa5",
      dark: "#144e75",
      light: "#7fb8dd",
      soft: "#e3f0f8"
    },
    nameEn: "Alexandria",
    brief: "عروس البحر المتوسط، مدينة الإسكندر الأكبر والمكتبة العظيمة",
    briefEn: "Bride of the Mediterranean, city of Alexander the Great and the Great Library",
    description: "الإسكندرية عروس البحر المتوسط، مدينة الإسكندر الأكبر والمكتبة العظيمة ومنارة فاروس إحدى عجائب الدنيا السبع. تشتهر بسوق العطارين التاريخي وصناعاته من العطور والبخور والتحف النحاسية وقوارير العطر الزجاجية الملونة.",
    descriptionEn: "Alexandria is the Bride of the Mediterranean, city of Alexander the Great, the Great Library and the Pharos Lighthouse, one of the Seven Wonders of the World. It is famous for the historic Souk El Attarine and its perfumes, incense, brass antiques and colourful glass perfume bottles.",
    history: "أسس الإسكندر الأكبر الإسكندرية سنة 331 ق.م لتصبح عاصمة مصر ومركز العلم والثقافة في العالم القديم، احتضنت مكتبتها العظيمة ومنارة فاروس إحدى عجائب الدنيا السبع، وظلت عبر العصور ميناء مصر الأول على البحر المتوسط وملتقى حضاراته.",
    historyEn: "Alexander the Great founded Alexandria in 331 BC to become Egypt's capital and the ancient world's center of science and culture, home to its Great Library and the Pharos Lighthouse, one of the Seven Wonders of the World. Through the ages it remained Egypt's first Mediterranean port and a meeting point of its civilizations.",
    image: BASE + "assets/gov-alex.webp",
    landmarks: [
      {
        id: "qaitbay",
        name: "قلعة قايتباي",
        nameEn: "Qaitbay Citadel",
        image: BASE + "assets/landmarks/alex-qaitbay.jpg",
        desc: "قلعة مملوكية بُنيت على أنقاض منارة الإسكندرية القديمة على جزيرة فاروس.",
        descEn: "A Mamluk citadel built on the ruins of the ancient Lighthouse of Alexandria on Pharos Island."
      },
      {
        id: "bibliotheca",
        name: "مكتبة الإسكندرية",
        nameEn: "Bibliotheca Alexandrina",
        image: BASE + "assets/landmarks/alex-bibliotheca.jpg",
        desc: "إحياء حديث للمكتبة القديمة، صرح ثقافي وعلمي يطل على البحر المتوسط.",
        descEn: "A modern revival of the ancient library — a cultural and scientific landmark overlooking the Mediterranean."
      },
      {
        id: "pompey",
        name: "عمود السواري",
        nameEn: "Pompey's Pillar",
        image: BASE + "assets/landmarks/alex-pompey.jpg",
        desc: "عمود روماني ضخم من الجرانيت الوردي يبلغ ارتفاعه نحو 27 متراً.",
        descEn: "A massive Roman column of pink granite, about 27 meters tall."
      },
      {
        id: "montaza",
        name: "قصر المنتزه",
        nameEn: "Montaza Palace",
        image: BASE + "assets/landmarks/alex-montaza.jpg",
        desc: "قصر صيفي ملكي وسط حدائق واسعة وشواطئ على البحر المتوسط.",
        descEn: "A royal summer palace set among vast gardens and Mediterranean beaches."
      }
    ]
  },
  {
    id: "matrouh",
    name: "مطروح",
    theme: {
      primary: "#15919b",
      dark: "#0d6470",
      light: "#7fd1d9",
      soft: "#e0f4f6"
    },
    nameEn: "Matrouh",
    brief: "شواطئ فيروزية في عجيبة وحمام كليوباترا وواحة سيوة الأسطورية",
    briefEn: "Turquoise beaches at Ageeba and Cleopatra's Bath, and the legendary Siwa Oasis",
    description: "مطروح بشواطئها الفيروزية ورمالها البيضاء في عجيبة وحمام كليوباترا، وواحة سيوة الأسطورية في الصحراء الغربية. تشتهر بمنتجات سيوة من زيت الزيتون والتمر والملح الصخري، وبحرفها اليدوية من التطريز والحلي الفضية وسلال سعف النخيل.",
    descriptionEn: "Matrouh, with its turquoise beaches and white sands at Ageeba and Cleopatra's Bath, and the legendary Siwa Oasis in the Western Desert. It is famous for Siwa's olive oil, dates and rock salt, and for handmade crafts: embroidery, silver jewellery and palm-leaf baskets.",
    history: "قامت بارايتونيوم (مرسى مطروح) ميناءً يونانياً ورومانياً مهماً على الساحل، وفي واحة سيوة زار الإسكندر الأكبر معبد وحي آمون سنة 331 ق.م، وظلت الواحة حافظة لثقافتها الأمازيغية وقلعة شالي الطينية شاهدة على تاريخها العريق.",
    historyEn: "Paraetonium (Marsa Matrouh) stood as an important Greek and Roman port on the coast, and in Siwa Oasis Alexander the Great visited the Oracle of Amun temple in 331 BC; the oasis preserved its Amazigh culture, with the mud-brick Shali Fortress bearing witness to its long history.",
    image: BASE + "assets/gov-matrouh.webp",
    landmarks: [
      {
        id: "ageeba",
        name: "شاطئ عجيبة",
        nameEn: "Ageeba Beach",
        image: BASE + "assets/landmarks/matrouh-ageeba.jpg",
        desc: "خليج ساحر بمياه فيروزية وتكوينات صخرية نحتتها الأمواج، من أجمل شواطئ مصر.",
        descEn: "A magical cove with turquoise waters and wave-carved rock formations — one of Egypt's most beautiful beaches."
      },
      {
        id: "cleopatra",
        name: "حمام كليوباترا",
        nameEn: "Cleopatra's Bath",
        image: BASE + "assets/landmarks/matrouh-cleopatra.jpg",
        desc: "تكوين صخري طبيعي في البحر يقال إن الملكة كليوباترا كانت تستحم فيه.",
        descEn: "A natural rock formation in the sea where Queen Cleopatra is said to have bathed."
      },
      {
        id: "siwa",
        name: "واحة سيوة",
        nameEn: "Siwa Oasis",
        image: BASE + "assets/landmarks/matrouh-siwa.jpg",
        desc: "واحة أسطورية في الصحراء الغربية تضم معبد آمون وبحيرات مالحة وغابات نخيل التمر.",
        descEn: "A legendary oasis in the Western Desert with the Temple of Amun, salt lakes and date palm groves."
      },
      {
        id: "shali",
        name: "قلعة شالي",
        nameEn: "Shali Fortress",
        image: BASE + "assets/landmarks/matrouh-shali.jpg",
        desc: "قلعة قديمة مبنية بالطين والملح في قلب سيوة، تعود إلى القرن الثالث عشر الميلادي.",
        descEn: "An ancient fortress built of mud and salt in the heart of Siwa, dating back to the 13th century AD."
      }
    ]
  },
  {
    id: "cairo",
    name: "القاهرة",
    theme: {
      primary: "#c98a2d",
      dark: "#8f5f16",
      light: "#ecc27a",
      soft: "#faf0da"
    },
    nameEn: "Cairo",
    brief: "مدينة الألف مئذنة وعاصمة الحضارة الإسلامية",
    briefEn: "The City of a Thousand Minarets and capital of Islamic civilization",
    description: "القاهرة قلب مصر النابض، مدينة تجمع بين الآثار الفرعونية والإسلامية والقبطية في مكان واحد. تشتهر بخان الخليلي وصناعات النحاس والسجاد اليدوي والعطور الشرقية والمجوهرات.",
    descriptionEn: "Cairo is Egypt's beating heart, a city where Pharaonic, Islamic and Coptic monuments meet in one place. It is famous for Khan el-Khalili and its crafts: copperware, handwoven carpets, oriental perfumes and jewelry.",
    history: "أسسها جوهر الصقلي سنة 969م عاصمة للدولة الفاطمية، ثم أصبحت مركزاً للخلافة والثقافة الإسلامية في عهد الأيوبيين والمماليك. تضم آلاف الآثار الإسلامية من مساجد وقصور وأسوار، وتُلقب بمدينة الألف مئذنة.",
    historyEn: "Founded by Jawhar al-Siqilli in 969 AD as the capital of the Fatimid state, it later became a center of the caliphate and Islamic culture under the Ayyubids and Mamluks. It holds thousands of Islamic monuments — mosques, palaces and walls — and is nicknamed the City of a Thousand Minarets.",
    image: BASE + "assets/gov-cairo.webp",
    landmarks: [
      {
        id: "khan",
        name: "خان الخليلي",
        nameEn: "Khan el-Khalili",
        image: BASE + "assets/landmarks/cairo-khan.jpg",
        desc: "سوق تاريخي من العصر المملوكي يشتهر بالحرف اليدوية والذهب والتوابل.",
        descEn: "A historic Mamluk-era bazaar famous for handicrafts, gold and spices."
      },
      {
        id: "citadel",
        name: "قلعة صلاح الدين",
        nameEn: "Citadel of Saladin",
        image: BASE + "assets/landmarks/cairo-citadel.jpg",
        desc: "قلعة أيوبية تطل على القاهرة وتضم مسجد محمد علي الشهير.",
        descEn: "An Ayyubid citadel overlooking Cairo, home to the famous Mosque of Muhammad Ali."
      },
      {
        id: "muizz",
        name: "شارع المعز",
        nameEn: "Al-Muizz Street",
        image: BASE + "assets/landmarks/cairo-muizz.jpg",
        desc: "أكبر متحف مفتوح للعمارة الإسلامية في العالم، مليء بالآثار المملوكية.",
        descEn: "The world's largest open-air museum of Islamic architecture, filled with Mamluk monuments."
      },
      {
        id: "tower",
        name: "برج القاهرة",
        nameEn: "Cairo Tower",
        image: BASE + "assets/landmarks/cairo-tower.jpg",
        desc: "برج أيقوني بارتفاع 187 متراً على شكل زهرة اللوتس الفرعونية.",
        descEn: "An iconic 187-meter tower shaped like a Pharaonic lotus flower."
      }
    ]
  },
  {
    id: "giza",
    name: "الجيزة",
    theme: {
      primary: "#a3804d",
      dark: "#6f5527",
      light: "#cdb287",
      soft: "#f1e7d0"
    },
    nameEn: "Giza",
    brief: "أرض الأهرامات وأبو الهول، أقدم عجائب الدنيا الباقية",
    briefEn: "Land of the Pyramids and the Sphinx, the oldest surviving wonder of the world",
    description: "الجيزة بوابة الحضارة الفرعونية، تحتضن أهرامات خوفو وخفرع ومنقرع وأبو الهول. تشتهر بصناعة ورق البردي الأصلي الذي يُصنع يدوياً بالطريقة نفسها التي اتبعها المصريون القدماء.",
    descriptionEn: "Giza is the gateway to Pharaonic civilization, home to the pyramids of Khufu, Khafre and Menkaure and the Great Sphinx. It is famous for authentic papyrus paper made by hand in the same way as the ancient Egyptians.",
    history: "ازدهرت الجيزة منذ نحو 4500 سنة حين اختارها ملوك الأسرة الرابعة لبناء مقابرهم الملكية. ظلت أهراماتها شاهدة على عظمة الحضارة المصرية، ولا تزال الهرم الأكبر الوحيدة الباقية من عجائب الدنيا السبع القديمة.",
    historyEn: "Giza flourished some 4,500 years ago when the kings of the Fourth Dynasty chose it for their royal tombs. Its pyramids still bear witness to the greatness of Egyptian civilization, and the Great Pyramid remains the only surviving wonder of the ancient world.",
    image: BASE + "assets/gov-giza.jpg",
    landmarks: [
      {
        id: "pyramids",
        name: "أهرامات الجيزة",
        nameEn: "Pyramids of Giza",
        image: BASE + "assets/landmarks/giza-pyramids.jpg",
        desc: "أهرامات خوفو وخفرع ومنقرع، أعظم مقابر ملكية في التاريخ.",
        descEn: "The pyramids of Khufu, Khafre and Menkaure — the greatest royal tombs in history."
      },
      {
        id: "sphinx",
        name: "أبو الهول",
        nameEn: "The Great Sphinx",
        image: BASE + "assets/landmarks/giza-sphinx.jpg",
        desc: "تمثال أسطوري بجسد أسد ورأس إنسان يحرس هضبة الجيزة منذ آلاف السنين.",
        descEn: "A legendary statue with a lion's body and a human head, guarding the Giza plateau for thousands of years."
      },
      {
        id: "gem",
        name: "المتحف المصري الكبير",
        nameEn: "Grand Egyptian Museum",
        image: BASE + "assets/landmarks/giza-gem.jpg",
        desc: "أكبر متحف أثري في العالم مخصص لحضارة واحدة، يضم كنوز توت عنخ آمون.",
        descEn: "The world's largest archaeological museum dedicated to a single civilization, housing the treasures of Tutankhamun."
      },
      {
        id: "saqqara",
        name: "سقارة",
        nameEn: "Saqqara",
        image: BASE + "assets/landmarks/giza-saqqara.jpg",
        desc: "جبانة منف القديمة وتضم هرم زوسر المدرج، أقدم بناء حجري ضخم في التاريخ.",
        descEn: "The ancient necropolis of Memphis, home to Djoser's Step Pyramid, the oldest large stone building in history."
      }
    ]
  },
  {
    id: "luxor",
    name: "الأقصر",
    theme: {
      primary: "#c2542a",
      dark: "#8f3a1a",
      light: "#e89a72",
      soft: "#fae9df"
    },
    nameEn: "Luxor",
    brief: "أعظم متحف مفتوح في العالم على ضفاف النيل",
    briefEn: "The world's greatest open-air museum on the banks of the Nile",
    description: "الأقصر مدينة فرعونية على ضفاف النيل في صعيد مصر، تضم ثلث آثار العالم تقريباً من معابد الكرنك والأقصر إلى مقابر وادي الملوك. تشتهر بالألباستر المنحوت في القرنة والبردي المرسوم والنسيج اليدوي في البر الغربي.",
    descriptionEn: "Luxor is a Pharaonic city on the Nile in Upper Egypt, holding nearly a third of the world's monuments, from the Karnak and Luxor temples to the tombs of the Valley of the Kings. It is famous for alabaster carved in El Qurna, painted papyrus and hand weaving on the West Bank.",
    history: "كانت طيبة القديمة (الأقصر) عاصمة مصر في عصر الدولة الحديثة ومقر عبادة آمون رع، فبنى فيها الملوك معابد الكرنك والأقصر ومقابر وادي الملوك ومعبد الملكة حتشبسوت في البر الغربي.",
    historyEn: "Ancient Thebes (Luxor) was Egypt's capital during the New Kingdom and the seat of worship of Amun-Ra; its kings built the Karnak and Luxor temples, the tombs of the Valley of the Kings and Queen Hatshepsut's temple on the West Bank.",
    image: BASE + "assets/gov-luxor.webp",
    landmarks: [
      {
        id: "karnak",
        name: "معبد الكرنك",
        nameEn: "Karnak Temple",
        image: BASE + "assets/landmarks/luxor-karnak.jpg",
        desc: "أكبر دار عبادة بنيت في التاريخ، مجمع معابد ضخم لعبادة آمون رع.",
        descEn: "The largest house of worship ever built — a vast temple complex dedicated to Amun-Ra."
      },
      {
        id: "valley",
        name: "وادي الملوك",
        nameEn: "Valley of the Kings",
        image: BASE + "assets/landmarks/luxor-valley.jpg",
        desc: "مقبرة ملوك الدولة الحديثة وتضم مقبرة توت عنخ آمون الشهيرة.",
        descEn: "The burial place of New Kingdom pharaohs, including the famous tomb of Tutankhamun."
      },
      {
        id: "hatshepsut",
        name: "معبد حتشبسوت",
        nameEn: "Temple of Hatshepsut",
        image: BASE + "assets/landmarks/luxor-hatshepsut.jpg",
        desc: "معبد جنائزي فريد منحوت في جبل البر الغربي على مصاطب متدرجة.",
        descEn: "A unique mortuary temple carved into the West Bank cliffs in tiered terraces."
      },
      {
        id: "temple",
        name: "معبد الأقصر",
        nameEn: "Luxor Temple",
        image: BASE + "assets/landmarks/luxor-temple.jpg",
        desc: "معبد فرعوني في قلب المدينة يتصل بالكرنك بطريق الكباش.",
        descEn: "A Pharaonic temple in the heart of the city, connected to Karnak by the Avenue of Sphinxes."
      }
    ]
  },
  {
    id: "aswan",
    name: "أسوان",
    theme: {
      primary: "#6d4fa1",
      dark: "#4a3370",
      light: "#b79eda",
      soft: "#efe8f8"
    },
    nameEn: "Aswan",
    brief: "بوابة النوبة وجزره الخضراء وقراها الملونة",
    briefEn: "Gateway to Nubia, its green islands and colourful villages",
    description: "أسوان بوابة مصر إلى النوبة على ضفاف النيل، بجزره الخضراء وقراها النوبية الملونة ومعبد فيلة والسد العالي. تشتهر بحرفها النوبية من السلال المنسوجة والفخار المرسوم، وبكركديهها وبهارات سوقها الشهير.",
    descriptionEn: "Aswan is Egypt's gateway to Nubia on the Nile, with its green islands, colourful Nubian villages, Philae Temple and the High Dam. It is famous for Nubian crafts — woven baskets and painted pottery — and for its karkadeh and the spices of its famous souk.",
    history: "كانت أسوان بوابة مصر الجنوبية إلى النوبة ومحاجر الجرانيت الوردي التي نحتت منها المسالات، وبها معبد فيلة للإلهة إيزيس. وفي العصر الحديث بُني فيها السد العالي فنشأت بحيرة ناصر ونُقل معبد فيلة حجراً حجراً إلى جزيرة أجيليكا.",
    historyEn: "Aswan was Egypt's southern gateway to Nubia and the pink granite quarries from which obelisks were carved, home to the Philae Temple of Isis. In modern times the High Dam was built there, creating Lake Nasser, and Philae Temple was moved stone by stone to Agilkia Island.",
    image: BASE + "assets/landmarks/luxor-nubian-village.jpg",
    landmarks: [
      {
        id: "philae",
        name: "معبد فيلة",
        nameEn: "Philae Temple",
        image: BASE + "assets/landmarks/luxor-philae.jpg",
        desc: "معبد الإلهة إيزيس على جزيرة أجيليكا وسط النيل، نُقل حجراً حجراً لإنقاذه من الغرق بعد بناء السد العالي.",
        descEn: "Temple of the goddess Isis on Agilkia Island in the Nile, moved stone by stone to save it from flooding after the High Dam was built."
      },
      {
        id: "nubianvillage",
        name: "القرية النوبية",
        nameEn: "Nubian Village",
        image: BASE + "assets/landmarks/luxor-nubian-village.jpg",
        desc: "قرية ملونة على الضفة الغربية للنيل ببيوت مرسومة بألوان زاهية، تعكس تراث النوبة العريق وضيافتها الشهيرة.",
        descEn: "A colorful village on the Nile's west bank with brightly painted houses reflecting Nubia's ancient heritage and famous hospitality."
      },
      {
        id: "highdam",
        name: "السد العالي",
        nameEn: "Aswan High Dam",
        image: BASE + "assets/landmarks/luxor-high-dam.jpg",
        desc: "أعظم مشروع هندسي في مصر الحديثة، يحجز بحيرة ناصر أكبر بحيرة صناعية في العالم ويولد الكهرباء للبلاد.",
        descEn: "Modern Egypt's greatest engineering project, holding back Lake Nasser — the world's largest artificial lake — and generating power for the country."
      },
      {
        id: "elephantine",
        name: "جزيرة إلفنتين",
        nameEn: "Elephantine Island",
        image: BASE + "assets/landmarks/luxor-elephantine.jpg",
        desc: "جزيرة خضراء وسط النيل بأسوان تضم معابد قديمة ومقياس النيل وحدائق غناء وقرى نوبية هادئة.",
        descEn: "A green island in the Nile at Aswan with ancient temples, a Nilometer, lush gardens and quiet Nubian villages."
      }
    ]
  },
  {
    id: "sinai",
    name: "جنوب سيناء",
    theme: {
      primary: "#cc4f1e",
      dark: "#8f3310",
      light: "#f09a63",
      soft: "#fbe9dc"
    },
    nameEn: "South Sinai",
    brief: "أرض الجبال الحمراء والشواطئ الفيروزية، حيث يلتقي التاريخ المقدس بالبحر الأحمر",
    briefEn: "Land of red mountains and turquoise shores, where sacred history meets the Red Sea",
    description: "جنوب سيناء أرض الجبال الجرانيتية الحمراء وشواطئ البحر الأحمر الفيروزية، تجمع بين قدسية جبل موسى ودير سانت كاترين ومتعة الغوص في شرم الشيخ ودهب. تشتهر بحرف البدو اليدوية من التطريز الملون والجلد الطبيعي والأعشاب الجبلية.",
    descriptionEn: "South Sinai is a land of red granite mountains and turquoise Red Sea shores, combining the sanctity of Mount Sinai and Saint Catherine's Monastery with world-class diving in Sharm El Sheikh and Dahab. It is famous for Bedouin handicrafts: colorful embroidery, natural leather and mountain herbs.",
    history: "على جبل موسى تلقى النبي موسى الوصايا العشر، وبنى الإمبراطور جستنيان دير سانت كاترين في القرن السادس الميلادي ليصبح أقدم دير عامل في العالم وموقعاً للتراث العالمي. عرفت سيناء منذ الفراعنة بمناجم الفيروز والنحاس في سرابيط الخادم، واليوم هي بوابة مصر السياحية إلى البحر الأحمر.",
    historyEn: "On Mount Sinai, the Prophet Moses received the Ten Commandments, and Emperor Justinian built Saint Catherine's Monastery in the 6th century AD — today the world's oldest working monastery and a UNESCO World Heritage site. Since Pharaonic times Sinai was known for its turquoise and copper mines at Serabit el-Khadim, and today it is Egypt's tourism gateway to the Red Sea.",
    image: BASE + "assets/gov-sinai.webp",
    landmarks: [
      {
        id: "moses",
        name: "جبل موسى وسانت كاترين",
        nameEn: "Mount Sinai & Saint Catherine",
        image: BASE + "assets/landmarks/sinai-moses.jpg",
        desc: "الجبل المقدس الذي تلقى عليه النبي موسى الوصايا العشر، وعند سفحه دير سانت كاترين أقدم دير عامل في العالم.",
        descEn: "The sacred mountain where Moses received the Ten Commandments, with Saint Catherine's Monastery — the world's oldest working monastery — at its foot."
      },
      {
        id: "sharm",
        name: "شرم الشيخ",
        nameEn: "Sharm El Sheikh",
        image: BASE + "assets/landmarks/sinai-sharm.jpg",
        desc: "مدينة السلام على خليج العقبة، شواطئ رملية وشعاب مرجانية من أجمل شعاب العالم.",
        descEn: "The City of Peace on the Gulf of Aqaba, with sandy beaches and some of the world's most beautiful coral reefs."
      },
      {
        id: "dahab",
        name: "دهب",
        nameEn: "Dahab",
        image: BASE + "assets/landmarks/sinai-dahab.jpg",
        desc: "مدينة هادئة على خليج العقبة تشتهر بالغوص في البلو هول وأجوائها البدوية البسيطة.",
        descEn: "A laid-back town on the Gulf of Aqaba famous for diving at the Blue Hole and its simple Bedouin atmosphere."
      },
      {
        id: "rasmohammed",
        name: "محمية رأس محمد",
        nameEn: "Ras Mohammed Reserve",
        image: BASE + "assets/landmarks/sinai-rasmohammed.jpg",
        desc: "محمية طبيعية عند التقاء خليجي السويس والعقبة، تضم شعاباً مرجانية وسلاحف بحرية نادرة.",
        descEn: "A nature reserve where the Gulfs of Suez and Aqaba meet, home to coral reefs and rare sea turtles."
      }
    ]
  },
  {
    id: "fayoum",
    name: "الفيوم",
    theme: {
      primary: "#2e7d6b",
      dark: "#1d5447",
      light: "#8fd0bd",
      soft: "#e6f4ee"
    },
    nameEn: "Fayoum",
    brief: "أقدم واحة في مصر، أرض السواقي وبحيرة قارون وحفريات الحيتان",
    briefEn: "Egypt's oldest oasis, land of waterwheels, Lake Qarun and whale fossils",
    description: "الفيوم واحة خضراء عريقة جنوب غرب القاهرة، تتوسطها بحيرة قارون وتغذيها ترعة بحر يوسف، وتشتهر بسواقيها الخشبية الدوّارة التي صارت رمزها الأيقوني. تضم وادي الحيتان موقع التراث العالمي وشلالات وادي الريان النادرة، وقرية تونس عاصمة الفخار اليدوي في مصر على ضفاف البحيرة.",
    descriptionEn: "Fayoum is an ancient green oasis southwest of Cairo, centered on Lake Qarun and fed by the Bahr Yusuf canal, famous for its rotating wooden waterwheels that became its iconic symbol. It holds Wadi El Hitan, a UNESCO World Heritage site, the rare Wadi El Rayan waterfalls, and Tunis Village, Egypt's handmade pottery capital on the lake's shore.",
    history: "استوطن الإنسان الفيوم منذ أكثر من 8000 سنة، وكانت في العصر الفرعوني مركزاً لعبادة الإله التمساح سوبك فسميت «شيديت» مدينة التماسيح. وقبل نحو 40 مليون سنة كان مكانها بحراً تسبح فيه حيتان بدائية ذات أرجل، وبقيت حفرياتها في وادي الحيتان شاهدة على تطور الحيتان من البر إلى البحر. وفي العصر الحديث اشتهرت الفيوم بسواقيها الدوّارة وفخار قرية تونس اليدوي.",
    historyEn: "Humans settled Fayoum over 8,000 years ago; in Pharaonic times it was a center of worship of Sobek, the crocodile god, and was called Shedet, 'City of Crocodiles'. Some 40 million years ago it was a sea where primitive whales with legs swam, and their fossils in Wadi El Hitan remain as evidence of the evolution of whales from land to sea. In modern times Fayoum became famous for its rotating waterwheels and the handmade pottery of Tunis Village.",
    image: BASE + "assets/gov-fayoum.jpg",
    landmarks: [
      {
        id: "wadihitan",
        name: "وادي الحيتان",
        nameEn: "Wadi El Hitan (Valley of the Whales)",
        image: BASE + "assets/landmarks/fayoum-wadi-hitan.jpg",
        desc: "محمية طبيعية وموقع تراث عالمي يضم حفريات حيتان بدائية عمرها 40 مليون سنة تروي قصة تطور الحيتان.",
        descEn: "A nature reserve and UNESCO World Heritage site holding 40-million-year-old primitive whale fossils that tell the story of whale evolution."
      },
      {
        id: "qarun",
        name: "بحيرة قارون",
        nameEn: "Lake Qarun",
        image: BASE + "assets/landmarks/fayoum-lake-qarun.jpg",
        desc: "بحيرة طبيعية قديمة على حافة الواحة، كانت منذ الفراعنة مقصداً للصيد ومراقبة الطيور المهاجرة.",
        descEn: "An ancient natural lake at the oasis edge, a destination for fishing and migratory birdwatching since Pharaonic times."
      },
      {
        id: "rayan",
        name: "شلالات وادي الريان",
        nameEn: "Wadi El Rayan Waterfalls",
        image: BASE + "assets/landmarks/fayoum-wadi-rayan.jpg",
        desc: "شلالات مائية نادرة في قلب الصحراء تصل بين بحيرتين داخل محمية وادي الريان الطبيعية.",
        descEn: "Rare desert waterfalls linking two lakes inside the Wadi El Rayan nature reserve."
      },
      {
        id: "tunis",
        name: "قرية تونس",
        nameEn: "Tunis Village",
        image: BASE + "assets/landmarks/fayoum-tunis-village.jpg",
        desc: "قرية فنية على ضفاف بحيرة قارون تشتهر بورش الفخار اليدوي التي أسسها الخزافون منذ عقود.",
        descEn: "An artsy village on Lake Qarun's shore famous for the handmade pottery workshops founded by potters decades ago."
      }
    ]
  }
];

export const productTypes = [
  {
    name: "الكل",
    nameEn: "All"
  },
  {
    name: "حرف يدوية",
    nameEn: "Handicrafts"
  },
  {
    name: "فخار وخزف",
    nameEn: "Pottery & Ceramics"
  },
  {
    name: "ورق بردي",
    nameEn: "Papyrus Paper"
  },
  {
    name: "توابل وأعشاب",
    nameEn: "Spices & Herbs"
  },
  {
    name: "منتجات طبيعية",
    nameEn: "Natural Products"
  },
  {
    name: "مجوهرات",
    nameEn: "Jewelry"
  },
  {
    name: "عطور",
    nameEn: "Perfumes"
  },
  {
    name: "منسوجات وسجاد",
    nameEn: "Textiles & Carpets"
  }
];

export const products = [
  {
    id: 20,
    name: "تمر سيوة الفاخر",
    nameEn: "Premium Siwa Dates",
    governorateId: "matrouh",
    type: "منتجات طبيعية",
    price: 65,
    rating: 4.8,
    description: "تمر سيوي من نخيل واحة سيوة، من أشهر أصنافه السيوي والفريحي والعزاوي، يباع في أسواق الواحة ومرسى مطروح.",
    descriptionEn: "Siwan dates from the palm groves of Siwa Oasis — famous varieties include Siwi, Freihi and Azawi — sold in the oasis and Marsa Matrouh markets.",
    specs: [
      "الوزن: 1 كجم",
      "أصناف: سيوي وفريحي وعزاوي",
      "من نخيل واحة سيوة",
      "طبيعي بدون سكر مضاف"
    ],
    specsEn: [
      "Weight: 1 kg",
      "Varieties: Siwi, Freihi, Azawi",
      "From Siwa Oasis palms",
      "Natural, no added sugar"
    ],
    image: BASE + "assets/siwa-dates.webp"
  },
  {
    id: 18,
    name: "زيت زيتون سيوة البكر",
    nameEn: "Siwa Virgin Olive Oil",
    governorateId: "matrouh",
    type: "منتجات طبيعية",
    price: 380,
    rating: 4.9,
    description: "زيت زيتون من معاصر ومحلات صغيرة في واحة سيوة حول ميدان السوق، من زيتون الواحة الشهير.",
    descriptionEn: "Olive oil from presses and small shops in Siwa Oasis around El Souq Square, made from the oasis's famous olives.",
    specs: [
      "الحجم: 500 مل",
      "عصرة أولى على البارد",
      "زيتون واحة سيوة",
      "زجاجة زجاجية محكمة"
    ],
    specsEn: [
      "Volume: 500 ml",
      "First cold press",
      "Siwa Oasis olives",
      "Sealed glass bottle"
    ],
    image: BASE + "assets/siwa-virgin-olive-oil.webp"
  },
  {
    id: 19,
    name: "أباجورة ملح صخري سيوية",
    nameEn: "Siwan Rock-Salt Lamp",
    governorateId: "matrouh",
    type: "حرف يدوية",
    price: 350,
    rating: 4.6,
    description: "أباجورة منحوتة يدوياً من الملح الصخري المستخرج من بحيرات سيوة المالحة، تباع في بازارات سيوة ومرسى مطروح وتضيء بلون دافئ.",
    descriptionEn: "A lamp hand-carved from rock salt taken from Siwa's salt lakes, sold in Siwa and Marsa Matrouh bazaars, glowing with a warm light.",
    specs: [
      "المادة: ملح صخري من بحيرات سيوة",
      "نحت يدوي",
      "إضاءة دافئة",
      "كل قطعة فريدة الشكل"
    ],
    specsEn: [
      "Material: rock salt from Siwa's lakes",
      "Hand-carved",
      "Warm glow",
      "Each piece is one of a kind"
    ],
    image: BASE + "assets/siwan-rock-salt-lamp.webp"
  },
  {
    id: 27,
    name: "حقيبة تطريز سيوي يدوي",
    nameEn: "Hand-Embroidered Siwan Bag",
    governorateId: "matrouh",
    type: "منسوجات وسجاد",
    price: 450,
    rating: 4.8,
    description: "حقيبة مطرزة يدوياً على الطريقة السيوية بألوان الأخضر والأحمر والبرتقالي والأصفر والأسود — ألوان مراحل نضج التمر — من أعمال سيدات سيوة في مجمع الحرف البيئية ومبادرة Siwa Creations.",
    descriptionEn: "A bag hand-embroidered in the Siwan style in green, red, orange, yellow and black — the colours of ripening dates — made by Siwan women of the Siwa crafts complex and the Siwa Creations initiative.",
    specs: [
      "تطريز يدوي سيوي",
      "ألوان مراحل نضج التمر",
      "من أعمال سيدات سيوة",
      "كل قطعة فريدة"
    ],
    specsEn: [
      "Siwan hand embroidery",
      "Colours of ripening dates",
      "Made by Siwan women",
      "Each piece is unique"
    ],
    image: BASE + "assets/red-diamond-embroidered-clutch.webp"
  },
  {
    id: 3,
    name: "حلي فضة سيوية — طوق الأغراو",
    nameEn: "Siwan Silver Jewelry — Aghraw Collar",
    governorateId: "matrouh",
    type: "مجوهرات",
    price: 1250,
    rating: 4.9,
    description: "حلي فضية تقليدية من واحة سيوة منها طوق الأغراو الشهير، تصنع وتباع في محلات الحلي ومجمع الحرف البيئية بسيوة ومرسى مطروح.",
    descriptionEn: "Traditional silver jewellery from Siwa Oasis, including the famous Aghraw collar, made and sold in Siwa's jewellery shops and crafts complex and in Marsa Matrouh.",
    specs: [
      "المادة: فضة",
      "تصميم سيوي تقليدي",
      "صناعة يدوية",
      "من مجمع الحرف البيئية بسيوة"
    ],
    specsEn: [
      "Material: silver",
      "Traditional Siwan design",
      "Handmade",
      "From the Siwa crafts complex"
    ],
    image: BASE + "assets/siwan-silver-aghraw-collar.webp"
  },
  {
    id: 28,
    name: "زيوت عطرية من سوق العطارين",
    nameEn: "Perfume Oils from Souk El Attarine",
    governorateId: "alexandria",
    type: "عطور",
    price: 300,
    rating: 4.7,
    description: "زيوت عطرية مركزة من سوق العطارين بحي العطارين في الإسكندرية، السوق التاريخي الشهير بالعطور والبخور والتحف النحاسية.",
    descriptionEn: "Concentrated perfume oils from Souk El Attarine in Alexandria's Attarine district, the historic market famous for perfumes, incense and brass antiques.",
    specs: [
      "زيوت عطرية مركزة",
      "من سوق العطارين بالإسكندرية",
      "روائح شرقية متنوعة",
      "قارورة زجاجية"
    ],
    specsEn: [
      "Concentrated perfume oils",
      "From Souk El Attarine, Alexandria",
      "Varied oriental scents",
      "Glass bottle"
    ],
    image: BASE + "assets/musk-and-amber-perfume.webp"
  },
  {
    id: 49,
    name: "قارورة عطر زجاجية ملونة",
    nameEn: "Colourful Glass Perfume Bottle",
    governorateId: "alexandria",
    type: "حرف يدوية",
    price: 250,
    rating: 4.8,
    description: "قارورة عطر زجاجية ملونة مزخرفة يدوياً، من قوارير العطر الشهيرة التي تباع في سوق العطارين بالإسكندرية إلى جانب الزيوت العطرية والبخور.",
    descriptionEn: "A hand-decorated colourful glass perfume bottle, of the kind famously sold in Alexandria's Souk El Attarine alongside perfume oils and incense.",
    specs: [
      "زجاج ملون مزخرف يدوياً",
      "من سوق العطارين بالإسكندرية",
      "غطاء زجاجي مدبب",
      "قطعة زينة وعطر"
    ],
    specsEn: [
      "Hand-decorated coloured glass",
      "From Souk El Attarine, Alexandria",
      "Pointed glass stopper",
      "Decorative perfume piece"
    ],
    image: BASE + "assets/colourful-glass-perfume-bottle-clean.webp"
  },
  {
    id: 50,
    name: "فانوس نحاسي من تحف العطارين",
    nameEn: "Brass Lantern from Attarine Antiques",
    governorateId: "alexandria",
    type: "حرف يدوية",
    price: 650,
    rating: 4.7,
    description: "فانوس نحاسي منقوش من تحف ونحاسيات سوق العطارين بالإسكندرية، السوق التاريخي المشهور اليوم بالتحف والنحاس والأدوات البحرية القديمة إلى جانب العطور.",
    descriptionEn: "An engraved brass lantern from the antiques of Souk El Attarine in Alexandria, the historic market famous today for antiques, brass and old maritime objects alongside perfumes.",
    specs: [
      "نحاس منقوش يدوياً",
      "من سوق العطارين بالإسكندرية",
      "تصميم تراثي",
      "قطعة إضاءة وزينة"
    ],
    specsEn: [
      "Hand-engraved brass",
      "From Souk El Attarine, Alexandria",
      "Heritage design",
      "Lighting and decor piece"
    ],
    image: BASE + "assets/attarine-engraved-brass-lantern.webp"
  },
  {
    id: 29,
    name: "معلقة خيامية من شارع الخيامية",
    nameEn: "Khayamiya Hanging from the Street of the Tentmakers",
    governorateId: "cairo",
    type: "منسوجات وسجاد",
    price: 1000,
    rating: 4.9,
    description: "قطعة خيامية قطنية مخيطة يدوياً بتقنية الأبليك من شارع الخيامية جنوب باب زويلة، حيث يعمل حرفيون مثل هاني عبد القادر منذ أكثر من خمسين عاماً.",
    descriptionEn: "A hand-stitched cotton khayamiya appliqué from the Street of the Tentmakers south of Bab Zuweila, where artisans such as Hany Abd El-Kader have worked for over fifty years.",
    specs: [
      "المادة: قطن مخيط يدوياً (أبليك)",
      "من شارع الخيامية بالقاهرة",
      "زخارف إسلامية تقليدية",
      "كل قطعة فريدة"
    ],
    specsEn: [
      "Material: hand-stitched cotton appliqué",
      "From the Street of the Tentmakers, Cairo",
      "Traditional Islamic motifs",
      "Each piece is unique"
    ],
    image: BASE + "assets/khayamiya-style-applique-panel.webp"
  },
  {
    id: 4,
    name: "فانوس نحاس من خان الخليلي",
    nameEn: "Brass Lantern from Khan el-Khalili",
    governorateId: "cairo",
    type: "حرف يدوية",
    price: 650,
    rating: 4.9,
    description: "فانوس نحاسي تقليدي من ورش خان الخليلي وشارع المعز والغورية، منقوش يدوياً بزخارف مملوكية وزجاج ملون.",
    descriptionEn: "A traditional brass lantern from the workshops of Khan el-Khalili, al-Muizz Street and al-Ghouriya, hand-engraved with Mamluk motifs and coloured glass.",
    specs: [
      "المادة: نحاس",
      "الارتفاع: 35 سم",
      "زجاج ملون",
      "نقش يدوي"
    ],
    specsEn: [
      "Material: brass",
      "Height: 35 cm",
      "Coloured glass",
      "Hand-engraved"
    ],
    image: BASE + "assets/traditional-cairo-ramadan-lantern.webp"
  },
  {
    id: 30,
    name: "علبة مطعمة بالصدف",
    nameEn: "Mother-of-Pearl Inlay Box",
    governorateId: "cairo",
    type: "حرف يدوية",
    price: 850,
    rating: 4.8,
    description: "علبة خشبية مطعمة بالصدف يدوياً من حارات خان الخليلي، حرفة التطعيم الشهيرة التي تصنع أيضاً المرايا وطاولات الطاولة.",
    descriptionEn: "A wooden box hand-inlaid with mother-of-pearl from the lanes of Khan el-Khalili, the famous inlay craft that also makes mirrors and backgammon boards.",
    specs: [
      "المادة: خشب مطعم بالصدف",
      "تطعيم يدوي",
      "من خان الخليلي",
      "تصلح لحفظ المجوهرات"
    ],
    specsEn: [
      "Material: wood inlaid with mother-of-pearl",
      "Hand inlay",
      "From Khan el-Khalili",
      "For keeping jewellery"
    ],
    image: BASE + "assets/mother-of-pearl-inlay-box.webp"
  },
  {
    id: 31,
    name: "قارورة زجاج منفوخ يدوياً",
    nameEn: "Hand-Blown Glass Bottle",
    governorateId: "cairo",
    type: "حرف يدوية",
    price: 420,
    rating: 4.7,
    description: "قارورة زجاج منفوخ يدوياً من ورش مدينة الموتى بالقاهرة — مثل ورشة حسن هدهد — وتباع في خان الخليلي، بألوان زاهية وكل قطعة فريدة.",
    descriptionEn: "A hand-blown glass bottle from Cairo's City of the Dead workshops — such as Hassan Hodhod's — sold in Khan el-Khalili, in bright colours with each piece unique.",
    specs: [
      "المادة: زجاج منفوخ يدوياً",
      "من ورش مدينة الموتى بالقاهرة",
      "ألوان زاهية",
      "كل قطعة فريدة الشكل"
    ],
    specsEn: [
      "Material: hand-blown glass",
      "From City of the Dead workshops, Cairo",
      "Bright colours",
      "Each piece is one of a kind"
    ],
    image: BASE + "assets/mediterranean-blown-glass-bottle.webp"
  },
  {
    id: 6,
    name: "خرطوش فضة باسمك بالهيروغليفي",
    nameEn: "Silver Cartouche with Your Name in Hieroglyphs",
    governorateId: "cairo",
    type: "مجوهرات",
    price: 980,
    rating: 4.8,
    description: "دلاية خرطوش فضية محفور عليها الاسم بالرموز الهيروغليفية، من صاغة خان الخليلي — تأكد من ختم العيار عند الشراء.",
    descriptionEn: "A silver cartouche pendant engraved with your name in hieroglyphs, from the jewellers of Khan el-Khalili — check the hallmark when buying.",
    specs: [
      "المادة: فضة مختومة",
      "اسمك بالهيروغليفي",
      "من خان الخليلي",
      "صناعة يدوية"
    ],
    specsEn: [
      "Material: hallmarked silver",
      "Your name in hieroglyphs",
      "From Khan el-Khalili",
      "Handmade"
    ],
    image: BASE + "assets/silver-cartouche-necklace.webp"
  },
  {
    id: 32,
    name: "خزف من مركز الفسطاط للحرف",
    nameEn: "Ceramics from the Fustat Crafts Centre",
    governorateId: "cairo",
    type: "فخار وخزف",
    price: 550,
    rating: 4.7,
    description: "قطعة خزفية من مركز الفسطاط للحرف التقليدية بمصر القديمة، مركز تابع لوزارة الثقافة يحيي حرف الخزف والزجاج والتطعيم والخيامية قرب موقع ورشة الفنان سعيد الصدر.",
    descriptionEn: "A ceramic piece from the Fustat Traditional Crafts Centre in Old Cairo, a Ministry of Culture centre reviving ceramics, glass, inlay and khayamiya near the site of artist Saeed El-Sadr's workshop.",
    specs: [
      "المادة: خزف مزجج",
      "من مركز الفسطاط للحرف التقليدية",
      "رسم يدوي",
      "كل قطعة فريدة"
    ],
    specsEn: [
      "Material: glazed ceramic",
      "From the Fustat Traditional Crafts Centre",
      "Hand-painted",
      "Each piece is unique"
    ],
    image: BASE + "assets/painted-fish-ceramic-bowl.webp"
  },
  {
    id: 33,
    name: "معلقة نسيج من الحرانية",
    nameEn: "Harraniya Tapestry",
    governorateId: "giza",
    type: "منسوجات وسجاد",
    price: 15000,
    rating: 5,
    description: "معلقة نسيج صوفية من مركز رمسيس ويصا واصف بالحرانية على طريق سقارة، تُنسج بدون رسم أو قالب مسبق بأيدي نساجين مثل صباح رجب وتحية إبراهيم، وبأصباغ نباتية.",
    descriptionEn: "A wool picture-tapestry from the Ramses Wissa Wassef Art Centre in Harraniya on the Saqqara road, woven without any template by weavers such as Sabah Ragab and Taheya Ibrahim, with plant dyes.",
    specs: [
      "المادة: صوف مصبوغ نباتياً",
      "نسج بدون قالب مسبق",
      "من مركز رمسيس ويصا واصف بالحرانية",
      "قطعة فنية فريدة"
    ],
    specsEn: [
      "Material: plant-dyed wool",
      "Woven without a template",
      "From the Ramses Wissa Wassef Centre, Harraniya",
      "A unique work of art"
    ],
    image: BASE + "assets/harraniya-tapestry.webp"
  },
  {
    id: 34,
    name: "عباية كرداسة مطرزة يدوياً",
    nameEn: "Hand-Embroidered Kerdasa Abaya",
    governorateId: "giza",
    type: "منسوجات وسجاد",
    price: 2500,
    rating: 4.8,
    description: "عباية مطرزة يدوياً من الشارع السياحي بكرداسة، بلدة العبايات والجلاليب الشهيرة قرب الأهرامات، حيث يعمل حرفيون مثل مصطفى رضوان منذ عقود.",
    descriptionEn: "A hand-embroidered abaya from the tourist street of Kerdasa, the town famous for abayas and galabeyas near the Pyramids, where artisans such as Mustafa Radwan have worked for decades.",
    specs: [
      "تطريز يدوي",
      "من كرداسة بالجيزة",
      "قماش قطني مريح",
      "تصميم تقليدي"
    ],
    specsEn: [
      "Hand embroidery",
      "From Kerdasa, Giza",
      "Comfortable cotton fabric",
      "Traditional design"
    ],
    image: BASE + "assets/kerdasa-embroidered-abaya.webp"
  },
  {
    id: 35,
    name: "كليم كرداسة اليدوي",
    nameEn: "Kerdasa Handwoven Kilim",
    governorateId: "giza",
    type: "منسوجات وسجاد",
    price: 1600,
    rating: 4.7,
    description: "كليم منسوج يدوياً على الأنوال في ورش كرداسة، حرفة النول اليدوي التي أدخلها الحاج عبد الحميد عيسى إلى البلدة في الستينيات.",
    descriptionEn: "A kilim handwoven on looms in Kerdasa workshops — the hand-loom craft brought to the town by Haj Abdel Hamid Eissa in the 1960s.",
    specs: [
      "نسج يدوي على النول",
      "من ورش كرداسة",
      "زخارف ريفية ملونة",
      "صوف وقطن طبيعي"
    ],
    specsEn: [
      "Handwoven on a loom",
      "From Kerdasa workshops",
      "Colourful rural patterns",
      "Natural wool and cotton"
    ],
    image: BASE + "assets/kerdasa-kilim-rug.webp"
  },
  {
    id: 37,
    name: "قطعة باتيك من الحرانية",
    nameEn: "Harraniya Batik Piece",
    governorateId: "giza",
    type: "منسوجات وسجاد",
    price: 900,
    rating: 4.7,
    description: "قطعة قماش باتيك مصبوغة يدوياً من مركز رمسيس ويصا واصف بالحرانية، حرفة يمارسها المركز منذ عام 1965 إلى جانب النسيج والخزف.",
    descriptionEn: "A hand-dyed batik cloth from the Ramses Wissa Wassef Art Centre in Harraniya, a craft the centre has practised since 1965 alongside tapestry and ceramics.",
    specs: [
      "صباغة باتيك يدوية",
      "من مركز ويصا واصف بالحرانية",
      "ألوان نباتية",
      "كل قطعة فريدة"
    ],
    specsEn: [
      "Hand batik dyeing",
      "From the Wissa Wassef Centre, Harraniya",
      "Plant colours",
      "Each piece is unique"
    ],
    image: BASE + "assets/harraniya-batik-piece.webp"
  },
  {
    id: 38,
    name: "خزف من مركز ويصا واصف",
    nameEn: "Ceramics from the Wissa Wassef Centre",
    governorateId: "giza",
    type: "فخار وخزف",
    price: 700,
    rating: 4.7,
    description: "قطعة خزفية من ورش مركز رمسيس ويصا واصف بالحرانية، المركز الذي أسسه رمسيس ويصا واصف وصوفي حبيب جورجي عام 1951.",
    descriptionEn: "A ceramic piece from the workshops of the Ramses Wissa Wassef Art Centre in Harraniya, founded in 1951 by Ramses Wissa Wassef and Sophie Habib Gorgi.",
    specs: [
      "المادة: خزف مزجج",
      "من الحرانية بالجيزة",
      "صناعة يدوية",
      "كل قطعة فريدة"
    ],
    specsEn: [
      "Material: glazed ceramic",
      "From Harraniya, Giza",
      "Handmade",
      "Each piece is unique"
    ],
    image: BASE + "assets/sage-green-glazed-bowl.webp"
  },
  {
    id: "custom-hieroglyph-papyrus",
    name: "بردية باسمك بالهيروغليفي",
    nameEn: "Papyrus with Your Name in Hieroglyphs",
    governorateId: "giza",
    type: "ورق بردي",
    price: 250,
    rating: 5,
    description: "بردية أصلية تُرسم يدوياً بالاسم بالرموز الهيروغليفية داخل خرطوش ملكي، كما كانت تُكتب أسماء الفراعنة، وتباع في متاجر البردي بالجيزة. اكتب الاسم في صفحة «اسمك بالهيروغليفي» واطلبها من هناك ليصل إلينا الاسم المطلوب.",
    descriptionEn: "A genuine papyrus hand-painted with your name in hieroglyphic symbols inside a royal cartouche, just as pharaohs' names were written, sold in Giza's papyrus shops. Type your name on the 'Hieroglyph Name' page and order it from there so we receive the requested name.",
    specs: [
      "المادة: ورق بردي طبيعي 100%",
      "المقاس: 20×30 سم",
      "الاسم مرسوم يدوياً بالهيروغليفي",
      "داخل خرطوش ملكي",
      "رسم يدوي بألوان طبيعية"
    ],
    specsEn: [
      "Material: 100% natural papyrus",
      "Size: 20×30 cm",
      "Your name hand-painted in hieroglyphs",
      "Inside a royal cartouche",
      "Hand-painted with natural colors"
    ],
    image: BASE + "assets/custom-hieroglyph-papyrus.webp"
  },
  {
    id: 15,
    name: "مزهرية ألباستر من القرنة",
    nameEn: "Alabaster Vase from El Qurna",
    governorateId: "luxor",
    type: "حرف يدوية",
    price: 750,
    rating: 4.9,
    description: "مزهرية منحوتة يدوياً من الألباستر المصري (الكالسيت الشفاف) في ورش القرنة بالبر الغربي، مثل مصنع حابي للألباستر لعائلة الحفني، وتضيء عند وضع شمعة بداخلها.",
    descriptionEn: "A vase hand-carved from Egyptian alabaster (translucent calcite) in the El Qurna workshops of the West Bank, such as the Elhofni family's Hapi for Alabaster, glowing when a candle is placed inside.",
    specs: [
      "المادة: ألباستر مصري طبيعي",
      "نحت يدوي بالقرنة",
      "شفاف جزئياً للإضاءة",
      "كل قطعة فريدة"
    ],
    specsEn: [
      "Material: natural Egyptian alabaster",
      "Hand-carved in El Qurna",
      "Translucent for candlelight",
      "Each piece is unique"
    ],
    image: BASE + "assets/alabaster-vase-qurna.webp"
  },
  {
    id: 16,
    name: "لوحة بردي مرسومة — رحلة الشمس",
    nameEn: "Painted Papyrus — Journey of the Sun",
    governorateId: "luxor",
    type: "ورق بردي",
    price: 550,
    rating: 4.7,
    description: "لوحة مرسومة يدوياً على بردي أصلي تصور مركب الشمس الفرعونية، من متاجر البر الشرقي وسوق الأقصر وسوق أسوان.",
    descriptionEn: "A hand-painted artwork on genuine papyrus depicting the Pharaonic solar barque, from East Bank shops and the souks of Luxor and Aswan.",
    specs: [
      "المادة: ورق بردي طبيعي 100%",
      "المقاس: 30×50 سم",
      "رسم يدوي",
      "ألوان طبيعية ثابتة"
    ],
    specsEn: [
      "Material: 100% natural papyrus",
      "Size: 30×50 cm",
      "Hand-painted",
      "Colorfast natural colors"
    ],
    image: BASE + "assets/journey-of-the-sun-papyrus.webp"
  },
  {
    id: 22,
    name: "كركديه أسواني فاخر",
    nameEn: "Premium Aswan Karkadeh (Hibiscus)",
    governorateId: "aswan",
    type: "توابل وأعشاب",
    price: 140,
    rating: 4.9,
    description: "أزهار كركديه مجففة من سوق أسوان بشارع السوق وغرب سهيل، مشروب مصري أصيل يُشرب ساخناً أو بارداً.",
    descriptionEn: "Dried hibiscus flowers from Aswan Souk on Sharia el-Souk and Gharb Soheil — an authentic Egyptian drink served hot or cold.",
    specs: [
      "المادة: أزهار كركديه مجففة 100%",
      "الوزن: 250 جرام",
      "من سوق أسوان",
      "يُشرب ساخناً أو بارداً"
    ],
    specsEn: [
      "Material: 100% dried hibiscus flowers",
      "Weight: 250 grams",
      "From Aswan Souk",
      "Served hot or cold"
    ],
    image: BASE + "assets/aswan-hibiscus.webp"
  },
  {
    id: 39,
    name: "بهارات صعيدية من سوق أسوان",
    nameEn: "Upper Egyptian Spices from Aswan Souk",
    governorateId: "aswan",
    type: "توابل وأعشاب",
    price: 120,
    rating: 4.7,
    description: "خلطات بهارات صعيدية ملونة من سوق أسوان وسوق الأقصر، تباع بالوزن في أكوام زاهية كما في الأسواق التقليدية.",
    descriptionEn: "Colourful Upper Egyptian spice blends from Aswan Souk and Luxor Souk, sold by weight in bright heaps as in traditional markets.",
    specs: [
      "خلطات بهارات صعيدية",
      "الوزن: 250 جرام",
      "من سوق أسوان",
      "طحن طازج"
    ],
    specsEn: [
      "Upper Egyptian spice blends",
      "Weight: 250 grams",
      "From Aswan Souk",
      "Freshly ground"
    ],
    image: BASE + "assets/sesame-dukkah.webp"
  },
  {
    id: 21,
    name: "سلة نوبية منسوجة يدوياً",
    nameEn: "Handwoven Nubian Basket",
    governorateId: "aswan",
    type: "حرف يدوية",
    price: 200,
    rating: 4.8,
    description: "سلة منسوجة يدوياً من سعف النخيل الملون في غرب سهيل وقرى البر الغربي بأسوان، وتباع في سوق أسوان بزخارف هندسية زاهية.",
    descriptionEn: "A basket handwoven from coloured palm leaves in Gharb Soheil and West Bank villages of Aswan, sold in Aswan Souk with bright geometric patterns.",
    specs: [
      "المادة: سعف نخيل طبيعي",
      "نسج يدوي نوبي",
      "من غرب سهيل بأسوان",
      "ألوان طبيعية زاهية"
    ],
    specsEn: [
      "Material: natural palm leaves",
      "Nubian hand-weaving",
      "From Gharb Soheil, Aswan",
      "Bright natural colors"
    ],
    image: BASE + "assets/lidded-nubian-palm-basket.webp"
  },
  {
    id: 40,
    name: "شال قطني من نسيج حبيبة اليدوي",
    nameEn: "Cotton Scarf from Habiba Hand Weaving",
    governorateId: "luxor",
    type: "منسوجات وسجاد",
    price: 450,
    rating: 4.8,
    description: "شال قطني منسوج على النول اليدوي في ورشة حبيبة للنسيج اليدوي بشارع ممنون بالبر الغربي في الأقصر، حيث تنسج النساء الشيلان والجلاليب من القطن والكتان والصوف.",
    descriptionEn: "A cotton scarf woven on a hand loom at Habiba Hand Weaving on Memnon Street, Luxor West Bank, where women weave scarves and galabeyas from cotton, linen and wool.",
    specs: [
      "المادة: قطن منسوج يدوياً",
      "من ورشة حبيبة بالبر الغربي",
      "صناعة نسائية على النول",
      "ألوان متنوعة"
    ],
    specsEn: [
      "Material: handwoven cotton",
      "From Habiba workshop, West Bank",
      "Woven by women on looms",
      "Varied colours"
    ],
    image: BASE + "assets/rust-and-cream-woven-shawl.webp"
  },
  {
    id: 11,
    name: "وسادة تطريز بدوي من فن سيناء",
    nameEn: "Bedouin Embroidered Cushion from FanSina",
    governorateId: "sinai",
    type: "منسوجات وسجاد",
    price: 450,
    rating: 4.9,
    description: "وسادة مطرزة يدوياً بتطريز قبيلة الجبالية في سانت كاترين، زخارف نباتية وحيوانية غير هندسية تميز الجبالية، من أعمال نساء «فن سيناء» بقيادة سليمة جبلي.",
    descriptionEn: "A cushion hand-embroidered in the Jebeliya style of St Catherine — non-geometric plant and animal motifs unique to the Jebeliya — made by the women of FanSina led by Selema Gabaly.",
    specs: [
      "تطريز يدوي جبالي",
      "من فن سيناء بسانت كاترين",
      "زخارف نباتية وحيوانية",
      "كل قطعة فريدة"
    ],
    specsEn: [
      "Jebeliya hand embroidery",
      "From FanSina, St Catherine",
      "Plant and animal motifs",
      "Each piece is unique"
    ],
    image: BASE + "assets/sinai-bedouin-embroidered-cushion.webp"
  },
  {
    id: 41,
    name: "عقد خرز بدوي سيناوي",
    nameEn: "Sinai Bedouin Beadwork Necklace",
    governorateId: "sinai",
    type: "مجوهرات",
    price: 300,
    rating: 4.7,
    description: "عقد من الخرز الملون مصنوع يدوياً بأيدي نساء بدو جنوب سيناء في سانت كاترين والمجتمعات البدوية، من حرف الخرز التقليدية.",
    descriptionEn: "A colourful beadwork necklace handmade by Bedouin women of South Sinai in St Catherine and Bedouin communities, a traditional bead craft.",
    specs: [
      "خرز ملون مشغول يدوياً",
      "من نساء بدو جنوب سيناء",
      "تصميم تقليدي",
      "كل قطعة فريدة"
    ],
    specsEn: [
      "Hand-worked coloured beads",
      "By Bedouin women of South Sinai",
      "Traditional design",
      "Each piece is unique"
    ],
    image: BASE + "assets/sinai-beadwork-necklace.webp"
  },
  {
    id: 42,
    name: "سجادة بدوية من نسيج المزينة",
    nameEn: "Bedouin Rug from Muzayna Weaving",
    governorateId: "sinai",
    type: "منسوجات وسجاد",
    price: 1800,
    rating: 4.8,
    description: "سجادة منسوجة يدوياً من صوف وشعر الماعز بأيدي نساء قبيلة المزينة في جنوب سيناء، ضمن مشروع النسيج والحرف الذي يدعمه صندوق مكاد.",
    descriptionEn: "A rug handwoven from wool and goat hair by women of the Muzayna tribe in South Sinai, part of the weaving and handicrafts project supported by the Makhad Trust.",
    specs: [
      "المادة: صوف وشعر ماعز",
      "نسج يدوي بدوي",
      "من نساء المزينة بجنوب سيناء",
      "زخارف تقليدية"
    ],
    specsEn: [
      "Material: wool and goat hair",
      "Bedouin hand-weaving",
      "By Muzayna women, South Sinai",
      "Traditional patterns"
    ],
    image: BASE + "assets/bedouin-rug-muzayna.webp"
  },
  {
    id: 13,
    name: "أعشاب طبية من سانت كاترين",
    nameEn: "Medicinal Herbs from St Catherine",
    governorateId: "sinai",
    type: "توابل وأعشاب",
    price: 150,
    rating: 4.7,
    description: "أعشاب طبية من حدائق الجبالية حول سانت كاترين، منطقة تضم مئات الأنواع النباتية منها أكثر من مئة نوع طبي، يجمعها ويعدها عطارون محليون مثل د. أحمد صالح.",
    descriptionEn: "Medicinal herbs from Jebeliya gardens around St Catherine, an area with hundreds of plant species including over a hundred medicinal ones, gathered and prepared by local herbalists such as Dr Ahmed Saleh.",
    specs: [
      "الوزن: 100 جرام",
      "من حدائق سانت كاترين",
      "أعشاب جبلية طبيعية",
      "يحفظ في مكان جاف"
    ],
    specsEn: [
      "Weight: 100 grams",
      "From St Catherine gardens",
      "Natural mountain herbs",
      "Store in a dry place"
    ],
    image: BASE + "assets/sinai-mountain-thyme.webp"
  },
  {
    id: 43,
    name: "زيت زيتون دير سانت كاترين",
    nameEn: "St Catherine Monastery Olive Oil",
    governorateId: "sinai",
    type: "منتجات طبيعية",
    price: 400,
    rating: 4.9,
    description: "زيت زيتون معصور على البارد في دير سانت كاترين من زيتون حدائق الدير، يباع في الدير ومنتجات سيناوية المحلية.",
    descriptionEn: "Cold-pressed olive oil made at St Catherine's Monastery from its garden olives, sold at the monastery and by local Sinaweya products.",
    specs: [
      "عصرة باردة",
      "من دير سانت كاترين",
      "زيتون جبلي",
      "زجاجة زجاجية"
    ],
    specsEn: [
      "Cold-pressed",
      "From St Catherine's Monastery",
      "Mountain olives",
      "Glass bottle"
    ],
    image: BASE + "assets/cold-pressed-sesame-oil.webp"
  },
  {
    id: 44,
    name: "عسل جبلي خام من سانت كاترين",
    nameEn: "Raw Mountain Honey from St Catherine",
    governorateId: "sinai",
    type: "منتجات طبيعية",
    price: 500,
    rating: 4.8,
    description: "عسل جبلي خام من نحال محلي في سانت كاترين، من أزهار نباتات جبال جنوب سيناء البرية.",
    descriptionEn: "Raw mountain honey from a local beekeeper in St Catherine, from the wild flowers of South Sinai's mountains.",
    specs: [
      "عسل خام طبيعي",
      "من نحال محلي بسانت كاترين",
      "برطمان زجاجي",
      "بدون إضافات"
    ],
    specsEn: [
      "Natural raw honey",
      "From a local St Catherine beekeeper",
      "Glass jar",
      "No additives"
    ],
    image: BASE + "assets/mountain-honey.webp"
  },
  {
    id: 24,
    name: "مزهرية فخار من قرية تونس",
    nameEn: "Tunis Village Pottery Vase",
    governorateId: "fayoum",
    type: "فخار وخزف",
    price: 380,
    rating: 4.8,
    description: "مزهرية فخارية مزججة ومرسومة يدوياً من ورش قرية تونس على بحيرة قارون، القرية التي أحيت الخزافة السويسرية إيفلين بوريت حرفتها ومدرسة الفخار فيها في الثمانينيات، ومن تلاميذها محمود الشريف.",
    descriptionEn: "A glazed, hand-painted pottery vase from the workshops of Tunis Village on Lake Qarun, whose craft and pottery school were revived in the 1980s by Swiss potter Evelyne Porret; Mahmoud El-Sherif was among her first pupils.",
    specs: [
      "المادة: فخار مزجج",
      "الارتفاع: 28 سم",
      "من ورش قرية تونس بالفيوم",
      "كل قطعة فريدة الشكل"
    ],
    specsEn: [
      "Material: glazed pottery",
      "Height: 28 cm",
      "From Tunis Village workshops, Fayoum",
      "Each piece is one of a kind"
    ],
    image: BASE + "assets/tunis-village-turquoise-vase.webp"
  },
  {
    id: 45,
    name: "زير فخار تقليدي من النزلة",
    nameEn: "Nazla Traditional Pottery Water Jar",
    governorateId: "fayoum",
    type: "فخار وخزف",
    price: 250,
    rating: 4.6,
    description: "إناء فخاري تقليدي غير مزجج من قرية النزلة بمركز يوسف الصديق، يشكل على العجلة وبالمطرقة والسندان من طين محلي وقش ورماد، لأواني الماء والجبن والزبدة.",
    descriptionEn: "An unglazed traditional pottery vessel from Nazla village in Youssef El Seddik, shaped on the wheel with hammer and anvil from local clay, straw and ash, for water, cheese and butter.",
    specs: [
      "المادة: طين محلي غير مزجج",
      "من قرية النزلة بالفيوم",
      "تشكيل بالعجلة والمطرقة",
      "صناعة يدوية تقليدية"
    ],
    specsEn: [
      "Material: unglazed local clay",
      "From Nazla village, Fayoum",
      "Wheel, hammer and anvil shaped",
      "Traditional handmade"
    ],
    image: BASE + "assets/pharaonic-style-pottery-vase.webp"
  },
  {
    id: 26,
    name: "سلة خوص من قرية الأعلام",
    nameEn: "Palm Basket from El E'lam Village",
    governorateId: "fayoum",
    type: "حرف يدوية",
    price: 190,
    rating: 4.6,
    description: "سلة منسوجة يدوياً من سعف النخيل في قرية الأعلام بالفيوم، القرية الشهيرة بمنتجات الخوص والجريد التي تصدر إلى تونس وإيطاليا وبلجيكا وأمريكا.",
    descriptionEn: "A basket handwoven from palm leaves in El E'lam village, Fayoum, famous for palm-leaf products exported to Tunisia, Italy, Belgium and the USA.",
    specs: [
      "المادة: سعف نخيل طبيعي",
      "من قرية الأعلام بالفيوم",
      "نسج يدوي",
      "صديقة للبيئة"
    ],
    specsEn: [
      "Material: natural palm leaves",
      "From El E'lam village, Fayoum",
      "Handwoven",
      "Eco-friendly"
    ],
    image: BASE + "assets/lidded-palm-basket.webp"
  },
  {
    id: 46,
    name: "سجادة ديسيا اليدوية",
    nameEn: "Desya Handmade Carpet",
    governorateId: "fayoum",
    type: "منسوجات وسجاد",
    price: 3500,
    rating: 4.9,
    description: "سجادة يدوية من قرية ديسيا بالفيوم، من سجاد وكليم وجوبلان الحرير والصوف الشهير، وقد يستغرق متر واحد منها شخصين نحو ستين إلى سبعين يوماً.",
    descriptionEn: "A handmade carpet from Desya village, Fayoum, known for silk and wool carpets, kilim and gobelin — a single metre may take two people some sixty to seventy days.",
    specs: [
      "المادة: صوف وحرير",
      "من قرية ديسيا بالفيوم",
      "نسج يدوي دقيق",
      "قطعة فنية فريدة"
    ],
    specsEn: [
      "Material: wool and silk",
      "From Desya village, Fayoum",
      "Fine hand-weaving",
      "A unique work of art"
    ],
    image: BASE + "assets/desya-handmade-carpet.webp"
  },
  {
    id: 47,
    name: "تمر بيهمو وعسل التمر",
    nameEn: "Bihmu Dates & Date Honey",
    governorateId: "fayoum",
    type: "منتجات طبيعية",
    price: 180,
    rating: 4.7,
    description: "تمر من قرية بيهمو بمركز سنورس في الفيوم، تشتهر أيضاً بعسل التمر وقهوة نوى التمر.",
    descriptionEn: "Dates from Bihmu village in Sinnuris, Fayoum, also known for date honey and date-seed coffee.",
    specs: [
      "الوزن: 1 كجم",
      "من قرية بيهمو بالفيوم",
      "طبيعي بدون سكر مضاف",
      "عبوة محكمة الإغلاق"
    ],
    specsEn: [
      "Weight: 1 kg",
      "From Bihmu village, Fayoum",
      "Natural, no added sugar",
      "Sealed pack"
    ],
    image: BASE + "assets/date-molasses.webp"
  },
  {
    id: 48,
    name: "زيت زيتون الفيوم",
    nameEn: "Fayoum Olive Oil",
    governorateId: "fayoum",
    type: "منتجات طبيعية",
    price: 350,
    rating: 4.8,
    description: "زيت زيتون من بساتين طامية ويوسف الصديق بالفيوم، يعبأ في قرية فانوس بطامية.",
    descriptionEn: "Olive oil from the groves of Tamiya and Youssef El Seddik in Fayoum, packed in Fanous village, Tamiya.",
    specs: [
      "الحجم: 500 مل",
      "من بساتين الفيوم",
      "عصرة أولى",
      "زجاجة زجاجية"
    ],
    specsEn: [
      "Volume: 500 ml",
      "From Fayoum groves",
      "First press",
      "Glass bottle"
    ],
    image: BASE + "assets/fayoum-olive-oil.webp"
  },
  {
    id: 51,
    name: "مربى زيتون سيوة",
    nameEn: "Siwa Olive Jam",
    governorateId: "matrouh",
    type: "منتجات طبيعية",
    price: 150,
    rating: 4.7,
    description: "مربى زيتون حلوة من زيتون واحة سيوة، من منتجات الواحة المميزة التي تباع حول ميدان السوق إلى جانب التمر وزيت الزيتون ومعجون الزيتون.",
    descriptionEn: "Sweet olive jam made from Siwa Oasis olives, one of the oasis specialties sold around El Souq Square alongside dates, olive oil and olive paste.",
    specs: [
      "الوزن: 250 جرام",
      "من زيتون واحة سيوة",
      "برطمان زجاجي محكم",
      "منتج سيوي مميز"
    ],
    specsEn: [
      "Weight: 250 grams",
      "From Siwa Oasis olives",
      "Sealed glass jar",
      "A Siwan specialty"
    ],
    image: BASE + "assets/siwa-olive-jam.webp"
  },
  {
    id: 52,
    name: "بخور من سوق العطارين",
    nameEn: "Bakhoor Incense from Souk El Attarine",
    governorateId: "alexandria",
    type: "عطور",
    price: 180,
    rating: 4.7,
    description: "بخور عطري من سوق العطارين بالإسكندرية، السوق التاريخي الذي حمل اسمه من العطارين وتجار العطور والبخور والتوابل.",
    descriptionEn: "Fragrant bakhoor incense from Souk El Attarine in Alexandria, the historic market named for its perfumers and traders in perfume, incense and spices.",
    specs: [
      "الوزن: 100 جرام",
      "من سوق العطارين بالإسكندرية",
      "رائحة شرقية",
      "يستخدم على الفحم"
    ],
    specsEn: [
      "Weight: 100 grams",
      "From Souk El Attarine, Alexandria",
      "Oriental scent",
      "Used on charcoal"
    ],
    image: BASE + "assets/attarine-bakhoor-incense.webp"
  },
  {
    id: 53,
    name: "صينية نحاس مطروقة يدوياً",
    nameEn: "Hand-Hammered Copper Tray",
    governorateId: "alexandria",
    type: "حرف يدوية",
    price: 750,
    rating: 4.8,
    description: "صينية نحاسية مطروقة ومنقوشة يدوياً من نحاسيات سوق العطارين بالإسكندرية، حيث ما تزال ورش ترميم وتشكيل النحاس والتحف تعمل حتى اليوم.",
    descriptionEn: "A hand-hammered, engraved copper tray from the brassware of Souk El Attarine in Alexandria, where copper and antique restoration workshops still work today.",
    specs: [
      "المادة: نحاس مطروق يدوياً",
      "نقش يدوي",
      "من سوق العطارين بالإسكندرية",
      "تصلح للتقديم والزينة"
    ],
    specsEn: [
      "Material: hand-hammered copper",
      "Hand-engraved",
      "From Souk El Attarine, Alexandria",
      "For serving and decor"
    ],
    image: BASE + "assets/alexandria-hammered-copper-tray.webp"
  },
  {
    id: 54,
    name: "مجسم منارة الإسكندرية",
    nameEn: "Miniature Lighthouse of Alexandria",
    governorateId: "alexandria",
    type: "حرف يدوية",
    price: 350,
    rating: 4.8,
    description: "مجسم تذكاري لمنارة فاروس القديمة، إحدى عجائب الدنيا السبع، التي قامت على جزيرة فاروس بالإسكندرية وتقوم قلعة قايتباي اليوم على موقعها.",
    descriptionEn: "A souvenir model of the ancient Pharos Lighthouse, one of the Seven Wonders of the World, which stood on Pharos Island in Alexandria where Qaitbay Citadel stands today.",
    specs: [
      "مجسم تذكاري",
      "منارة فاروس — إحدى عجائب الدنيا السبع",
      "تشطيب بلون الحجر",
      "قطعة زينة وهدية"
    ],
    specsEn: [
      "Souvenir model",
      "Pharos Lighthouse — a Wonder of the World",
      "Stone-coloured finish",
      "Decor and gift piece"
    ],
    image: BASE + "assets/pharos-lighthouse-miniature.webp"
  },
  {
    id: 55,
    name: "جعران حجر منحوت",
    nameEn: "Carved Stone Scarab Amulet",
    governorateId: "luxor",
    type: "حرف يدوية",
    price: 300,
    rating: 4.7,
    description: "تميمة جعران منحوتة من الحجر من بازارات الأقصر، رمز البعث والحماية عند المصريين القدماء ومن أشهر التذكارات الصغيرة في سوق الأقصر.",
    descriptionEn: "A stone scarab amulet carved in Luxor's bazaars — the ancient Egyptian symbol of rebirth and protection, and one of the most popular small souvenirs in Luxor Souk.",
    specs: [
      "المادة: حجر منحوت",
      "رمز البعث والحماية",
      "من بازارات الأقصر",
      "قطعة مستنسخة حديثة"
    ],
    specsEn: [
      "Material: carved stone",
      "Symbol of rebirth and protection",
      "From Luxor bazaars",
      "Modern reproduction piece"
    ],
    image: BASE + "assets/luxor-stone-scarab-amulet.webp"
  },
  {
    id: 56,
    name: "جلابية قطنية من سوق الأقصر",
    nameEn: "Cotton Galabeya from Luxor Souk",
    governorateId: "luxor",
    type: "منسوجات وسجاد",
    price: 650,
    rating: 4.7,
    description: "جلابية قطنية خفيفة من سوق الأقصر السياحي خلف معبد الأقصر، من أشهر ما يشتريه الزوار إلى جانب الشيلان القطنية والمنسوجات اليدوية.",
    descriptionEn: "A light cotton galabeya from Luxor's tourist souk behind Luxor Temple, among the most popular visitor buys alongside cotton scarves and handwoven textiles.",
    specs: [
      "المادة: قطن خفيف",
      "من سوق الأقصر",
      "تطريز بسيط عند الرقبة",
      "مقاسات متنوعة"
    ],
    specsEn: [
      "Material: light cotton",
      "From Luxor Souk",
      "Simple neckline embroidery",
      "Varied sizes"
    ],
    image: BASE + "assets/luxor-cotton-galabeya.webp"
  },
  {
    id: 57,
    name: "عسل أسود من قصب صعيد مصر",
    nameEn: "Upper Egyptian Sugarcane Molasses",
    governorateId: "luxor",
    type: "منتجات طبيعية",
    price: 120,
    rating: 4.8,
    description: "دبس قصب السكر (العسل الأسود) من قصب صعيد مصر حول الأقصر، منتج صعيدي أصيل يؤكل مع الطحينة والخبز التقليدي.",
    descriptionEn: "Sugarcane molasses (black honey) from the sugarcane of Upper Egypt around Luxor, an authentic Upper Egyptian product eaten with tahini and baladi bread.",
    specs: [
      "الحجم: 500 مل",
      "من قصب صعيد مصر",
      "بدون سكر مضاف",
      "زجاجة زجاجية محكمة"
    ],
    specsEn: [
      "Volume: 500 ml",
      "From Upper Egyptian sugarcane",
      "No added sugar",
      "Sealed glass bottle"
    ],
    image: BASE + "assets/luxor-sugarcane-molasses.webp"
  },
  {
    id: 58,
    name: "حنة أسواني طبيعية",
    nameEn: "Natural Aswan Henna",
    governorateId: "aswan",
    type: "توابل وأعشاب",
    price: 90,
    rating: 4.7,
    description: "بودرة حنة طبيعية من سوق أسوان، المشهورة بجودتها وتستخدم للشعر ولنقوش الحنة النوبية قبل الأفراح.",
    descriptionEn: "Natural henna powder from Aswan Souk, renowned for its quality and used for hair and for Nubian henna patterns before weddings.",
    specs: [
      "الوزن: 250 جرام",
      "حنة طبيعية من سوق أسوان",
      "للشعر ونقوش الحنة",
      "يحفظ في مكان جاف"
    ],
    specsEn: [
      "Weight: 250 grams",
      "Natural henna from Aswan Souk",
      "For hair and henna patterns",
      "Store in a dry place"
    ],
    image: BASE + "assets/aswan-natural-henna.webp"
  },
  {
    id: 59,
    name: "فول سوداني أسواني محمص",
    nameEn: "Roasted Aswan Peanuts",
    governorateId: "aswan",
    type: "منتجات طبيعية",
    price: 110,
    rating: 4.8,
    description: "فول سوداني محمص بقشره من سوق أسوان، من أشهر منتجات أسوان التي تباع في كل محلات شارع السوق.",
    descriptionEn: "Roasted peanuts in their shells from Aswan Souk, one of Aswan's most famous products, sold in every shop on Market Street.",
    specs: [
      "الوزن: 500 جرام",
      "محمص بقشره",
      "من سوق أسوان",
      "عبوة ورقية"
    ],
    specsEn: [
      "Weight: 500 grams",
      "Roasted in the shell",
      "From Aswan Souk",
      "Paper bag pack"
    ],
    image: BASE + "assets/aswan-roasted-peanuts.webp"
  },
  {
    id: 60,
    name: "مزهرية فخار نوبي ملون",
    nameEn: "Painted Nubian Pottery Vase",
    governorateId: "aswan",
    type: "فخار وخزف",
    price: 420,
    rating: 4.8,
    description: "مزهرية فخارية مرسومة يدوياً بزخارف نوبية هندسية ملونة من غرب سهيل وقرى النوبة بأسوان، حيث يباع الفخار الملون من بيوت الحرفيين أنفسهم.",
    descriptionEn: "A pottery vase hand-painted with colourful Nubian geometric patterns from Gharb Soheil and the Nubian villages of Aswan, where painted pottery is sold from the artisans' own homes.",
    specs: [
      "المادة: فخار مرسوم يدوياً",
      "زخارف نوبية هندسية",
      "من غرب سهيل بأسوان",
      "كل قطعة فريدة"
    ],
    specsEn: [
      "Material: hand-painted pottery",
      "Nubian geometric patterns",
      "From Gharb Soheil, Aswan",
      "Each piece is unique"
    ],
    image: BASE + "assets/nubian-painted-pottery-vase.webp"
  }
];

export const experiences = [
  {
    id: "alex-walk",
    icon: "lighthouse",
    governorateId: "alexandria",
    name: "جولة ساحلية في الإسكندرية",
    nameEn: "Alexandria Coastal Walk",
    meta: "الكورنيش",
    metaEn: "The Corniche",
    rating: 4.6
  },
  {
    id: "alex-library",
    icon: "book",
    governorateId: "alexandria",
    name: "جولة مكتبة الإسكندرية ومتاحفها",
    nameEn: "Bibliotheca Alexandrina & Museums Tour",
    meta: "ساعتان",
    metaEn: "2 hours",
    rating: 4.7
  },
  {
    id: "alex-felucca",
    icon: "boat",
    governorateId: "alexandria",
    name: "مركب شراعي في الميناء الشرقي",
    nameEn: "Sailing Boat in the Eastern Harbor",
    meta: "عند الغروب",
    metaEn: "At sunset",
    rating: 4.8
  },
  {
    id: "cairo-khan",
    icon: "bazaar",
    governorateId: "cairo",
    name: "جولة خان الخليلي وشارع المعز",
    nameEn: "Khan el-Khalili & Al-Muizz Street Tour",
    meta: "نصف يوم",
    metaEn: "Half day",
    rating: 4.8
  },
  {
    id: "cairo-tower",
    icon: "tower",
    governorateId: "cairo",
    name: "إطلالة برج القاهرة عند الغروب",
    nameEn: "Cairo Tower View at Sunset",
    meta: "ساعة واحدة",
    metaEn: "1 hour",
    rating: 4.7
  },
  {
    id: "cairo-citadel",
    icon: "mosque",
    governorateId: "cairo",
    name: "جولة القلعة ومسجد محمد علي",
    nameEn: "Citadel & Muhammad Ali Mosque Tour",
    meta: "2-3 ساعات",
    metaEn: "2-3 hours",
    rating: 4.8
  },
  {
    id: "giza-tour",
    icon: "pyramid",
    governorateId: "giza",
    name: "جولة أهرامات الجيزة",
    nameEn: "Giza Pyramids Tour",
    meta: "2-3 ساعات",
    metaEn: "2-3 hours",
    rating: 4.8
  },
  {
    id: "giza-camel",
    icon: "desert",
    governorateId: "giza",
    name: "ركوب الجمل حول الأهرامات",
    nameEn: "Camel Ride Around the Pyramids",
    meta: "ساعة واحدة",
    metaEn: "1 hour",
    rating: 4.6
  },
  {
    id: "giza-gem",
    icon: "museum",
    governorateId: "giza",
    name: "زيارة المتحف المصري الكبير",
    nameEn: "Grand Egyptian Museum Visit",
    meta: "نصف يوم",
    metaEn: "Half day",
    rating: 4.9
  },
  {
    id: "luxor-balloon",
    icon: "balloon",
    governorateId: "luxor",
    name: "رحلة منطاد فوق البر الغربي",
    nameEn: "Hot-Air Balloon over the West Bank",
    meta: "عند الشروق",
    metaEn: "At sunrise",
    rating: 4.9
  },
  {
    id: "luxor-felucca",
    icon: "boat",
    governorateId: "luxor",
    name: "إبحار فلوكة في النيل",
    nameEn: "Felucca Sail on the Nile",
    meta: "ساعتان",
    metaEn: "2 hours",
    rating: 4.8
  },
  {
    id: "luxor-temples",
    icon: "temple",
    governorateId: "luxor",
    name: "جولة معابد الكرنك والأقصر",
    nameEn: "Karnak & Luxor Temples Tour",
    meta: "نصف يوم",
    metaEn: "Half day",
    rating: 4.9
  },
  {
    id: "aswan-felucca",
    icon: "boat",
    governorateId: "aswan",
    name: "رحلة فلوكة بين جزر أسوان",
    nameEn: "Felucca Ride among Aswan's Islands",
    meta: "عند الغروب",
    metaEn: "At sunset",
    rating: 4.9
  },
  {
    id: "aswan-nubian",
    icon: "bazaar",
    governorateId: "aswan",
    name: "زيارة القرية النوبية",
    nameEn: "Nubian Village Visit",
    meta: "نصف يوم",
    metaEn: "Half day",
    rating: 4.8
  },
  {
    id: "aswan-philae",
    icon: "temple",
    governorateId: "aswan",
    name: "عرض الصوت والضوء بمعبد فيلة",
    nameEn: "Philae Sound & Light Show",
    meta: "مساءً",
    metaEn: "Evening",
    rating: 4.8
  },
  {
    id: "sinai-sunrise",
    icon: "mountain",
    governorateId: "sinai",
    name: "شروق الشمس من قمة جبل موسى",
    nameEn: "Sunrise from Mount Sinai Summit",
    meta: "سانت كاترين",
    metaEn: "Saint Catherine",
    rating: 4.9
  },
  {
    id: "sinai-diving",
    icon: "diving",
    governorateId: "sinai",
    name: "الغوص في البلو هول بدهب",
    nameEn: "Diving at Dahab's Blue Hole",
    meta: "يوم كامل",
    metaEn: "Full day",
    rating: 4.9
  },
  {
    id: "sinai-safari",
    icon: "desert",
    governorateId: "sinai",
    name: "رحلة سفاري بدوية في الصحراء",
    nameEn: "Bedouin Desert Safari",
    meta: "نصف يوم",
    metaEn: "Half day",
    rating: 4.7
  },
  {
    id: "matrouh-ageeba",
    icon: "beach",
    governorateId: "matrouh",
    name: "يوم على شاطئ عجيبة",
    nameEn: "A Day at Ageeba Beach",
    meta: "يوم كامل",
    metaEn: "Full day",
    rating: 4.7
  },
  {
    id: "matrouh-siwa",
    icon: "oasis",
    governorateId: "matrouh",
    name: "جولة واحة سيوة وبحيرات الملح",
    nameEn: "Siwa Oasis & Salt Lakes Tour",
    meta: "يومان",
    metaEn: "2 days",
    rating: 4.9
  },
  {
    id: "matrouh-cleopatra",
    icon: "wave",
    governorateId: "matrouh",
    name: "حمام كليوباترا وغروب البحر",
    nameEn: "Cleopatra's Bath & Sea Sunset",
    meta: "ساعتان",
    metaEn: "2 hours",
    rating: 4.6
  },
  {
    id: "fayoum-hitan",
    icon: "desert",
    governorateId: "fayoum",
    name: "سفاري وادي الحيتان",
    nameEn: "Wadi El Hitan Safari",
    meta: "يوم كامل",
    metaEn: "Full day",
    rating: 4.9
  },
  {
    id: "fayoum-qarun",
    icon: "boat",
    governorateId: "fayoum",
    name: "رحلة قارب في بحيرة قارون",
    nameEn: "Lake Qarun Boat Trip",
    meta: "ساعتان",
    metaEn: "2 hours",
    rating: 4.7
  },
  {
    id: "fayoum-tunis",
    icon: "oasis",
    governorateId: "fayoum",
    name: "ورشة فخار في قرية تونس",
    nameEn: "Pottery Workshop in Tunis Village",
    meta: "نصف يوم",
    metaEn: "Half day",
    rating: 4.8
  }
];

export const govQuickInfo = [
  {
    governorateId: "alexandria",
    region: "الساحل الشمالي على البحر المتوسط",
    regionEn: "The northern Mediterranean coast",
    knownFor: "المكتبة والمنارة وقلعة قايتباي",
    knownForEn: "The Library, the Lighthouse & Qaitbay Citadel"
  },
  {
    governorateId: "matrouh",
    region: "الساحل الشمالي الغربي والصحراء الغربية",
    regionEn: "The northwest coast & the Western Desert",
    knownFor: "عجيبة وحمام كليوباترا وواحة سيوة",
    knownForEn: "Ageeba, Cleopatra's Bath & Siwa Oasis"
  },
  {
    governorateId: "cairo",
    region: "العاصمة على ضفاف النيل",
    regionEn: "The capital on the banks of the Nile",
    knownFor: "خان الخليلي والقلعة ومدينة الألف مئذنة",
    knownForEn: "Khan el-Khalili, the Citadel & the Thousand Minarets"
  },
  {
    governorateId: "giza",
    region: "الضفة الغربية للنيل",
    regionEn: "The west bank of the Nile",
    knownFor: "الأهرامات وأبو الهول والمتحف الكبير",
    knownForEn: "The Pyramids, the Sphinx & the Grand Museum"
  },
  {
    governorateId: "luxor",
    region: "صعيد مصر على ضفاف النيل",
    regionEn: "Upper Egypt on the banks of the Nile",
    knownFor: "الكرنك ووادي الملوك ومعبد حتشبسوت",
    knownForEn: "Karnak, the Valley of the Kings & Hatshepsut Temple"
  },
  {
    governorateId: "aswan",
    region: "جنوب مصر على ضفاف النيل، بوابة النوبة",
    regionEn: "Southern Egypt on the Nile, gateway to Nubia",
    knownFor: "معبد فيلة والقرية النوبية والسد العالي",
    knownForEn: "Philae Temple, the Nubian Village & the High Dam"
  },
  {
    governorateId: "sinai",
    region: "جنوب سيناء على البحر الأحمر",
    regionEn: "South Sinai on the Red Sea",
    knownFor: "جبل موسى والغوص والشعاب المرجانية",
    knownForEn: "Mount Sinai, diving & coral reefs"
  },
  {
    governorateId: "fayoum",
    region: "واحة جنوب غرب القاهرة",
    regionEn: "An oasis southwest of Cairo",
    knownFor: "وادي الحيتان وبحيرة قارون وفخار تونس",
    knownForEn: "Wadi El Hitan, Lake Qarun & Tunis pottery"
  }
];

export const crafts = [
  {
    governorateId: "alexandria",
    id: "alex-attarine",
    name: "عطور سوق العطارين",
    nameEn: "Souk El Attarine Perfumes",
    desc: "سوق العطارين بحي العطارين في الإسكندرية مشهور بالزيوت العطرية والبخور، واليوم أيضاً بالتحف والنحاسيات والأدوات البحرية القديمة.",
    descEn: "Souk El Attarine in Alexandria's Attarine district is famous for perfume oils and incense, and today also for antiques, brass and old maritime objects.",
    image: BASE + "assets/crafts/cairo-perfume.jpg"
  },
  {
    governorateId: "alexandria",
    id: "alexandria-glass",
    name: "قوارير العطر الزجاجية",
    nameEn: "Glass Perfume Bottles",
    desc: "قوارير عطر زجاجية ملونة مزخرفة يدوياً تباع في سوق العطارين بالإسكندرية، حيث تجاور الزيوت العطرية والبخور والتحف النحاسية والأدوات البحرية القديمة.",
    descEn: "Hand-decorated colourful glass perfume bottles sold in Alexandria's Souk El Attarine, alongside perfume oils, incense, brass antiques and old maritime objects.",
    image: BASE + "assets/crafts/alex-glass.jpg"
  },
  {
    governorateId: "matrouh",
    id: "matrouh-embroidery",
    name: "التطريز والزي السيوي",
    nameEn: "Siwan Embroidery & Dress",
    desc: "تطرز نساء سيوة الأزياء والحقائب يدوياً بألوان مراحل نضج التمر، في مجمع الحرف البيئية بسيوة (منذ 2006) ومبادرة Siwa Creations التي أسستها ليلى نعمة الله عام 2001.",
    descEn: "Siwan women hand-embroider dresses and bags in the colours of ripening dates, at the Siwa environmental crafts complex (since 2006) and the Siwa Creations initiative founded by Leila Neamatalla in 2001.",
    image: BASE + "assets/crafts/siwa-embroidery.jpg"
  },
  {
    governorateId: "matrouh",
    id: "matrouh-salt",
    name: "مشغولات الملح الصخري",
    nameEn: "Rock Salt Crafts",
    desc: "يُنحت ملح سيوة الصخري من بحيرات الواحة المالحة ويُشكّل أباجورات مضيئة وقطعاً زخرفية تباع في سيوة ومرسى مطروح.",
    descEn: "Siwa's rock salt from the oasis salt lakes is carved into glowing lamps and decorative pieces sold in Siwa and Marsa Matrouh.",
    image: BASE + "assets/p-matrouh-salt.jpg"
  },
  {
    governorateId: "matrouh",
    id: "alex-silver",
    name: "الحلي الفضية السيوية",
    nameEn: "Siwan Silver Jewelry",
    desc: "حلي فضية تقليدية منها طوق الأغراو، تصنع في وحدة الصناعات الحرفية بمجمع الحرف البيئية بسيوة التي تدرب النساء والفتيات على الفضة والنحاس والكليم والتطريز.",
    descEn: "Traditional silver jewellery including the Aghraw collar, made at the handicrafts unit of Siwa's environmental crafts complex, which trains women and girls in silver, copper, kilim and embroidery.",
    image: BASE + "assets/crafts/alex-silver.jpg"
  },
  {
    governorateId: "matrouh",
    id: "matrouh-palm",
    name: "سلال سعف النخيل السيوية",
    nameEn: "Siwan Palm Basketry",
    desc: "تُنسج سلال سعف النخيل في سيوة ومنها سلال «المعمورة» المخروطية لجهاز العروسة، مزينة بالجلد الأحمر والصدف.",
    descEn: "Palm-leaf baskets are woven in Siwa, including the conical Maamourah bride's-trousseau baskets decorated with red leather and mother-of-pearl.",
    image: BASE + "assets/crafts/matrouh-palm.jpg"
  },
  {
    governorateId: "cairo",
    id: "cairo-khayamiya",
    name: "الخيامية",
    nameEn: "Khayamiya Appliqué",
    desc: "في شارع الخيامية جنوب باب زويلة تُخاط قطع القطن الملونة يدوياً بتقنية الأبليك، وحرفيون مثل هاني عبد القادر يعملون بها منذ أكثر من خمسين عاماً ووصلت أعمالهم إلى متحف فيكتوريا وألبرت بلندن.",
    descEn: "In the Street of the Tentmakers south of Bab Zuweila, coloured cotton pieces are hand-stitched in appliqué; artisans such as Hany Abd El-Kader have practised it for over fifty years, with work reaching London's V&A Museum.",
    image: BASE + "assets/crafts/cairo-khayamiya.jpg"
  },
  {
    governorateId: "cairo",
    id: "cairo-lantern",
    name: "الفوانيس والصواني النحاسية",
    nameEn: "Brass & Copper Lanterns and Trays",
    desc: "تصنع ورش خان الخليلي وشارع المعز والغورية الفوانيس والصواني النحاسية المنقوشة يدوياً، في سوق بدأ في ثمانينيات القرن الرابع عشر.",
    descEn: "Workshops of Khan el-Khalili, al-Muizz Street and al-Ghouriya make hand-engraved brass and copper lanterns and trays, in a market founded in the 1380s.",
    image: BASE + "assets/crafts/alex-copper.jpg"
  },
  {
    governorateId: "cairo",
    id: "cairo-inlay",
    name: "التطعيم بالصدف",
    nameEn: "Mother-of-Pearl Inlay",
    desc: "في حارات خان الخليلي تُطعم العلب والمرايا وطاولات الطاولة الخشبية بالصدف يدوياً بزخارف هندسية دقيقة.",
    descEn: "In the lanes of Khan el-Khalili, wooden boxes, mirrors and backgammon boards are hand-inlaid with mother-of-pearl in fine geometric patterns.",
    image: BASE + "assets/crafts/cairo-inlay.jpg"
  },
  {
    governorateId: "cairo",
    id: "cairo-glass",
    name: "الزجاج المنفوخ",
    nameEn: "Hand-Blown Glass",
    desc: "يُنفخ الزجاج يدوياً في ورش مدينة الموتى بالقاهرة — مثل ورشة حسن هدهد المتوارثة — ليصنع قوارير عطر ومزهريات ومصابيح تباع في خان الخليلي.",
    descEn: "Glass is hand-blown in Cairo's City of the Dead workshops — such as Hassan Hodhod's inherited workshop — into perfume bottles, vases and lamps sold in Khan el-Khalili.",
    image: BASE + "assets/crafts/cairo-glassblowing.jpg"
  },
  {
    governorateId: "cairo",
    id: "cairo-fustat",
    name: "خزف وحرف مركز الفسطاط",
    nameEn: "Fustat Crafts Centre Pottery",
    desc: "مركز الفسطاط للحرف التقليدية بمصر القديمة، التابع لوزارة الثقافة، يحيي الخزف والزجاج والتطعيم المعدني والخشب والخيامية قرب موقع منزل وورشة الفنان سعيد الصدر.",
    descEn: "The Fustat Traditional Crafts Centre in Old Cairo, run by the Ministry of Culture, revives ceramics, glass, metal inlay, woodwork and khayamiya near the site of artist Saeed El-Sadr's home-workshop.",
    image: BASE + "assets/crafts/cairo-fustat.jpg"
  },
  {
    governorateId: "giza",
    id: "giza-tapestry",
    name: "نسيج الحرانية",
    nameEn: "Harraniya Tapestry",
    desc: "في مركز رمسيس ويصا واصف بالحرانية، المؤسس عام 1951، تُنسج المعلقات الصوفية على النول بدون رسم أو قالب مسبق وبأصباغ نباتية، بأيدي نساجين مثل صباح رجب وتحية إبراهيم.",
    descEn: "At the Ramses Wissa Wassef Art Centre in Harraniya, founded in 1951, wool tapestries are woven on the loom without drawings or templates, with plant dyes, by weavers such as Sabah Ragab and Taheya Ibrahim.",
    image: BASE + "assets/crafts/giza-tapestry.jpg"
  },
  {
    governorateId: "giza",
    id: "giza-kerdasa-abaya",
    name: "عبايات وجلاليب كرداسة",
    nameEn: "Kerdasa Abayas & Galabeyas",
    desc: "الشارع السياحي بكرداسة مشهور بالعبايات والجلاليب المطرزة، وحرفيون مثل مصطفى رضوان من أقدم صانعيها بخبرة عقود.",
    descEn: "Kerdasa's tourist street is famous for embroidered abayas and galabeyas; artisans such as Mustafa Radwan are among its oldest makers, with decades of experience.",
    image: BASE + "assets/crafts/sinai-silver.jpg"
  },
  {
    governorateId: "giza",
    id: "giza-kerdasa-kilim",
    name: "كليم وسجاد كرداسة",
    nameEn: "Kerdasa Kilim & Carpets",
    desc: "تُنسج الكليم والسجاد على الأنوال اليدوية في ورش كرداسة، حرفة أدخلها الحاج عبد الحميد عيسى إلى البلدة في الستينيات.",
    descEn: "Kilims and carpets are woven on hand looms in Kerdasa workshops, a craft brought to the town by Haj Abdel Hamid Eissa in the 1960s.",
    image: BASE + "assets/crafts/giza-kilim-loom.jpg"
  },
  {
    governorateId: "giza",
    id: "giza-batik-ceramics",
    name: "باتيك وخزف الحرانية",
    nameEn: "Harraniya Batik & Ceramics",
    desc: "إلى جانب النسيج، يمارس مركز ويصا واصف بالحرانية صباغة الباتيك منذ عام 1965 وصناعة الخزف في ورشه، ونال المركز جائزة الأغا خان للعمارة عام 1983.",
    descEn: "Alongside tapestry, the Wissa Wassef Centre in Harraniya has practised batik dyeing since 1965 and ceramics in its workshops; the centre won the Aga Khan Award for Architecture in 1983.",
    image: BASE + "assets/crafts/luxor-pottery.jpg"
  },
  {
    governorateId: "giza",
    id: "giza-papyrus-painting",
    name: "الرسم على البردي",
    nameEn: "Papyrus Painting",
    desc: "تباع لوحات البردي المرسومة يدوياً بمشاهد فرعونية في متاجر البردي بالجيزة قرب الأهرامات، على ورق بردي أصلي.",
    descEn: "Hand-painted papyrus artworks with Pharaonic scenes are sold in Giza's papyrus shops near the Pyramids, on genuine papyrus.",
    image: BASE + "assets/crafts/giza-papyrus-painting.jpg"
  },
  {
    governorateId: "luxor",
    id: "luxor-alabaster",
    name: "نحت الألباستر بالقرنة",
    nameEn: "El Qurna Alabaster Carving",
    desc: "في ورش القرنة بالبر الغربي يُنحت الألباستر المصري الشفاف يدوياً، ومنها مصنع حابي للألباستر لعائلة الحفني من الجيل الثامن، ومحلات إمحوتب للألباستر بالقرنة الجديدة.",
    descEn: "In El Qurna's West Bank workshops, translucent Egyptian alabaster is hand-carved — including the eighth-generation Elhofni family's Hapi for Alabaster and Imhotep Alabaster in New Qurna.",
    image: BASE + "assets/crafts/luxor-alabaster.jpg"
  },
  {
    governorateId: "luxor",
    id: "luxor-papyrus",
    name: "الرسم على البردي",
    nameEn: "Papyrus Painting",
    desc: "لوحات بردي أصلية مرسومة يدوياً تباع في البر الشرقي وسوق الأقصر وسوق أسوان بمشاهد فرعونية وألوان ثابتة.",
    descEn: "Genuine hand-painted papyrus artworks are sold on the East Bank and in the souks of Luxor and Aswan, with Pharaonic scenes in lasting colours.",
    image: BASE + "assets/crafts/luxor-papyrus.jpg"
  },
  {
    governorateId: "luxor",
    id: "luxor-habiba",
    name: "نسيج حبيبة اليدوي",
    nameEn: "Habiba Hand Weaving",
    desc: "في شارع ممنون بالبر الغربي في الأقصر تنسج النساء على الأنوال اليدوية شيلاناً وجلاليب من القطن والكتان والصوف في ورشة حبيبة للنسيج اليدوي.",
    descEn: "On Memnon Street in Luxor's West Bank, women weave scarves and galabeyas from cotton, linen and wool on hand looms at Habiba Hand Weaving.",
    image: BASE + "assets/crafts/luxor-habiba-weaving.jpg"
  },
  {
    governorateId: "aswan",
    id: "luxor-nubian-crafts",
    name: "الحرف اليدوية النوبية",
    nameEn: "Nubian Handicrafts",
    desc: "في غرب سهيل وقرى النوبة بأسوان — مدينة أسوان مدينة إبداعية للحرف والفنون الشعبية لدى اليونسكو منذ 2005 — تُصنع السلال والخرز والحناء والمشغولات الملونة.",
    descEn: "In Gharb Soheil and Aswan's Nubian villages — Aswan is a UNESCO Creative City of Crafts and Folk Art since 2005 — baskets, beadwork, henna and colourful crafts are made.",
    image: BASE + "assets/crafts/luxor-nubian-craft.jpg"
  },
  {
    governorateId: "aswan",
    id: "luxor-palm-weaving",
    name: "نسج سعف النخيل النوبي",
    nameEn: "Nubian Palm-Leaf Weaving",
    desc: "تُنسج السلال والأطباق من سعف النخيل الملون في غرب سهيل وقرى البر الغربي بأسوان وتباع في سوق أسوان.",
    descEn: "Baskets and plates are woven from coloured palm leaves in Gharb Soheil and Aswan's West Bank villages, sold in Aswan Souk.",
    image: BASE + "assets/crafts/luxor-palm-weaving.jpg"
  },
  {
    governorateId: "sinai",
    id: "sinai-embroidery",
    name: "التطريز البدوي — فن سيناء",
    nameEn: "Bedouin Embroidery — FanSina",
    desc: "تطرز نساء الجبالية في سانت كاترين بزخارف نباتية وحيوانية غير هندسية تميز قبيلتهن، وتنظم عملهن «فن سيناء» بقيادة سليمة جبلي التي جمعت مئات النساء في مجموعات.",
    descEn: "Jebeliya women of St Catherine embroider non-geometric plant and animal motifs unique to their tribe, organised by FanSina under Selema Gabaly, who brought together hundreds of women in groups.",
    image: BASE + "assets/crafts/sinai-embroidery-hands.jpg"
  },
  {
    governorateId: "sinai",
    id: "sinai-beadwork",
    name: "حلي الخرز البدوية",
    nameEn: "Bedouin Beadwork",
    desc: "تصنع نساء بدو جنوب سيناء حلي الخرز الملونة يدوياً في سانت كاترين والمجتمعات البدوية، وتباع ضمن منتجات «فن سيناء» ومشاريع دعم النساء.",
    descEn: "Bedouin women of South Sinai hand-make colourful beadwork jewellery in St Catherine and Bedouin communities, sold through FanSina and women's support projects.",
    image: BASE + "assets/crafts/sinai-beadwork.jpg"
  },
  {
    governorateId: "sinai",
    id: "sinai-rugs",
    name: "سجاد ونسيج المزينة",
    nameEn: "Muzayna Rugs & Weaving",
    desc: "تنسج نساء قبيلة المزينة السجاد والحقائب من الصوف وشعر الماعز ضمن مشروع النسيج والحرف الذي يدعمه صندوق مكاد، ويباع للزوار ومحلات شرم الشيخ.",
    descEn: "Women of the Muzayna tribe weave rugs and bags from wool and goat hair in the weaving and handicrafts project supported by the Makhad Trust, sold to visitors and Sharm el-Sheikh shops.",
    image: BASE + "assets/crafts/sinai-weaving.jpg"
  },
  {
    governorateId: "sinai",
    id: "sinai-herbs",
    name: "أعشاب سانت كاترين الطبية",
    nameEn: "St Catherine Medicinal Herbs",
    desc: "في حدائق الجبالية حول سانت كاترين تنمو مئات الأنواع النباتية منها أكثر من مئة نوع طبي، يجمعها ويعدها عطارون محليون مثل د. أحمد صالح قرب الدير.",
    descEn: "In Jebeliya gardens around St Catherine grow hundreds of plant species, over a hundred of them medicinal, gathered and prepared by local herbalists such as Dr Ahmed Saleh near the monastery.",
    image: BASE + "assets/crafts/sinai-herbs.jpg"
  },
  {
    governorateId: "fayoum",
    id: "fayoum-pottery",
    name: "فخار قرية تونس",
    nameEn: "Tunis Village Pottery",
    desc: "في قرية تونس على بحيرة قارون أحيت الخزافة السويسرية إيفلين بوريت حرفة الفخار ومدرسة الفخار في الثمانينيات، ومن تلاميذها الأوائل محمود الشريف صاحب ورشة ورئيس جمعية الخزافين، وتقام بالقرية مهرجانات فخار سنوية.",
    descEn: "In Tunis Village on Lake Qarun, Swiss potter Evelyne Porret revived the pottery craft and its pottery school in the 1980s; among her first pupils is Mahmoud El-Sherif, workshop owner and head of the potters' association, and the village holds annual pottery festivals.",
    image: BASE + "assets/crafts/fayoum-pottery.jpg"
  },
  {
    governorateId: "fayoum",
    id: "fayoum-nazla",
    name: "فخار النزلة البلدي",
    nameEn: "Nazla Traditional Pottery",
    desc: "في قرية النزلة بمركز يوسف الصديق تُشكل الأواني البلدية غير المزججة على العجلة وبالمطرقة والسندان من طين محلي وقش ورماد، لأواني الماء والجبن والزبدة.",
    descEn: "In Nazla village, Youssef El Seddik, unglazed traditional vessels are shaped on the wheel with hammer and anvil from local clay, straw and ash, for water, cheese and butter.",
    image: BASE + "assets/crafts/luxor-nubian-pottery.jpg"
  },
  {
    governorateId: "fayoum",
    id: "fayoum-palm",
    name: "خوص وجريد الأعلام",
    nameEn: "El E'lam Palm Basketry",
    desc: "قرية الأعلام والعجميين بالفيوم مشهورتان بمنتجات الخوص والجريد، وتصدر الأعلام منتجاتها إلى تونس وإيطاليا وبلجيكا وأمريكا.",
    descEn: "El E'lam and Agamiyin villages in Fayoum are famous for palm-leaf products, with El E'lam exporting to Tunisia, Italy, Belgium and the USA.",
    image: BASE + "assets/crafts/fayoum-palm.jpg"
  },
  {
    governorateId: "fayoum",
    id: "fayoum-desya",
    name: "سجاد ديسيا",
    nameEn: "Desya Carpets",
    desc: "قرية ديسيا بالفيوم مشهورة بسجاد وكليم وجوبلان الحرير والصوف اليدوي، وقد يستغرق متر واحد شخصين نحو ستين إلى سبعين يوماً.",
    descEn: "Desya village in Fayoum is famous for handmade silk and wool carpets, kilim and gobelin — a single metre may take two people some sixty to seventy days.",
    image: BASE + "assets/crafts/fayoum-carpet.jpg"
  },
  {
    governorateId: "fayoum",
    id: "fayoum-art",
    name: "مركز الفيوم للفنون",
    nameEn: "Fayoum Art Center",
    desc: "أسس الفنان محمد عبلة مركز الفيوم للفنون ومتحف الكاريكاتير في قرية تونس، ليصبحا ملتقى للفنانين إلى جانب ورش الفخار.",
    descEn: "Artist Mohamed Abla founded the Fayoum Art Center and Caricature Museum in Tunis Village, a meeting place for artists alongside the pottery workshops.",
    image: BASE + "assets/crafts/fayoum-art-center.jpg"
  }
];

export const featuredLandmarks = [
  {
    governorateId: "alexandria",
    landmarkIndex: 0
  },
  {
    governorateId: "matrouh",
    landmarkIndex: 0
  },
  {
    governorateId: "cairo",
    landmarkIndex: 3
  },
  {
    governorateId: "giza",
    landmarkIndex: 0
  },
  {
    governorateId: "luxor",
    landmarkIndex: 3
  },
  {
    governorateId: "aswan",
    landmarkIndex: 1
  },
  {
    governorateId: "sinai",
    landmarkIndex: 0
  },
  {
    governorateId: "fayoum",
    landmarkIndex: 0
  }
];

export const govAliases = [
  {
    alias: "alex",
    governorateId: "alexandria"
  }
];

export const landmarkDetails = [
  {
    id: "qaitbay",
    gallery: [
      BASE + "assets/landmarks/alex-qaitbay.jpg",
      BASE + "assets/landmarks/alex-qaitbay-2.jpg",
      BASE + "assets/landmarks/alex-qaitbay-3.jpg",
      BASE + "assets/landmarks/alex-qaitbay-4.jpg"
    ],
    longDesc: [
      "تقف قلعة قايتباي شامخة على طرف جزيرة فاروس في مدخل الميناء الشرقي للإسكندرية، في الموضع نفسه الذي قامت عليه منارة الإسكندرية القديمة إحدى عجائب الدنيا السبع. بناها السلطان المملوكي الأشرف قايتباي سنة 1477م لحماية المدينة من الهجمات البحرية، مستخدماً بعض أحجار المنارة المنهارة في أساساتها، فصارت القلعة شاهدة على عصور متعاقبة من تاريخ المدينة.",
      "تتكون القلعة من سور خارجي ضخم وبرج رئيسي من ثلاثة طوابق يضم قاعات ومسجداً صغيراً ومخازن للسلاح. تعرضت لأضرار كبيرة أثناء الاحتلال البريطاني سنة 1882 ثم رُممت أكثر من مرة، وتضم اليوم متحفاً بحرياً يعرض نماذج للسفن الحربية عبر العصور، وتطل أسوارها على منظر بديع للبحر المتوسط ومراكب الصيادين الملونة."
    ],
    longDescEn: [
      "Qaitbay Citadel stands proudly at the tip of Pharos Island at the entrance of Alexandria's Eastern Harbor, on the very site of the ancient Lighthouse of Alexandria, one of the Seven Wonders of the World. The Mamluk Sultan Al-Ashraf Qaitbay built it in 1477 AD to defend the city against naval attacks, reusing stones from the fallen lighthouse in its foundations, making the citadel a witness to successive eras of the city's history.",
      "The citadel consists of a massive outer wall and a main three-story tower containing halls, a small mosque, and weapons stores. It was heavily damaged during the British occupation in 1882 and restored several times since. Today it houses a maritime museum displaying models of warships through the ages, and its walls overlook a beautiful view of the Mediterranean and colorful fishing boats."
    ],
    facts: {
      location: "جزيرة فاروس، الميناء الشرقي، الإسكندرية",
      era: "العصر المملوكي (1477م)",
      type: "قلعة دفاعية ومتحف بحري"
    },
    factsEn: {
      location: "Pharos Island, Eastern Harbor, Alexandria",
      era: "Mamluk era (1477 AD)",
      type: "Defensive citadel & maritime museum"
    }
  },
  {
    id: "bibliotheca",
    gallery: [
      BASE + "assets/landmarks/alex-bibliotheca.jpg",
      BASE + "assets/landmarks/alex-bibliotheca-2.jpg",
      BASE + "assets/landmarks/alex-bibliotheca-3.jpg",
      BASE + "assets/landmarks/alex-bibliotheca-4.jpg"
    ],
    longDesc: [
      "مكتبة الإسكندرية الجديدة صرح ثقافي وعلمي افتُتح سنة 2002 لإحياء ذكرى مكتبة الإسكندرية القديمة التي كانت أعظم مكتبة في العالم القديم. صُمم المبنى على شكل قرص شمسي مائل يغوص في الأرض ويطل على البحر المتوسط، ويغطي جداره الخارجي 4000 لوحة من الجرانيت منقوش عليها حروف من أبجديات العالم كلها.",
      "تضم المكتبة قاعة قراءة رئيسية تتسع لآلاف القراء تحت سقف مائل ضخم، ومتاحف متخصصة منها متحف الآثار ومتحف المخطوطات ومتحف السادات، إضافة إلى قبة سماوية وقاعات مؤتمرات ومراكز بحثية. تستضيف المكتبة على مدار العام معارض وفعاليات ثقافية وعلمية تجعلها قلباً نابضاً للحياة الثقافية في مصر."
    ],
    longDescEn: [
      "The new Bibliotheca Alexandrina is a cultural and scientific landmark opened in 2002 to revive the memory of the ancient Library of Alexandria, the greatest library of the ancient world. The building is designed as a tilted solar disc sinking into the ground and overlooking the Mediterranean, its outer wall covered with 4,000 granite panels carved with letters from all the world's alphabets.",
      "The library houses a main reading hall seating thousands of readers beneath a vast sloping roof, plus specialized museums including the Antiquities Museum, the Manuscript Museum, and the Sadat Museum, in addition to a planetarium, conference halls, and research centers. Year-round exhibitions and cultural events make it a beating heart of cultural life in Egypt."
    ],
    facts: {
      location: "الشاطبي، كورنيش الإسكندرية",
      era: "افتُتحت سنة 2002",
      type: "مكتبة ومركز ثقافي وعلمي"
    },
    factsEn: {
      location: "El Shatby, Alexandria Corniche",
      era: "Opened in 2002",
      type: "Library & cultural/scientific center"
    }
  },
  {
    id: "pompey",
    gallery: [
      BASE + "assets/landmarks/alex-pompey.jpg",
      BASE + "assets/landmarks/alex-pompey-2.jpg",
      BASE + "assets/landmarks/alex-pompey-3.jpg",
      BASE + "assets/landmarks/alex-pompey-4.jpg"
    ],
    longDesc: [
      "عمود السواري من أشهر آثار الإسكندرية الرومانية، وهو عمود ضخم من الجرانيت الوردي يقف على تل باب سدرة في حي كرموز، ويبلغ ارتفاعه مع قاعدته وتاجه نحو 27 متراً، ما يجعله من أطول الأعمدة التذكارية الباقية في العالم القديم. أُقيم العمود سنة 297م تخليداً لانتصار الإمبراطور دقلديانوس، ولا علاقة له بالقائد الروماني بومبي رغم اسمه الشائع.",
      "يُعد العمود بقايا معبد السيرابيوم الشهير الذي كان من أعظم معابد الإسكندرية القديمة، ويحيط به تمثالان لأبو الهول من الجرانيت الوردي وبقايا أثرية أخرى. ومن فوق التل يطل الزائر على منظر بانورامي لمدينة الإسكندرية القديمة وأحيائها الشعبية."
    ],
    longDescEn: [
      "Pompey's Pillar is one of Alexandria's most famous Roman monuments — a massive pink granite column standing on Bab Sidra hill in the Karmouz district, rising about 27 meters with its base and capital, making it one of the tallest surviving triumphal columns of the ancient world. It was erected in 297 AD to commemorate Emperor Diocletian's victory, and despite its popular name, it has nothing to do with the Roman general Pompey.",
      "The column is a remnant of the famous Serapeum temple, once one of ancient Alexandria's greatest temples, surrounded by two pink granite sphinxes and other remains. From atop the hill, visitors enjoy a panoramic view over old Alexandria and its popular districts."
    ],
    facts: {
      location: "حي كرموز، الإسكندرية",
      era: "العصر الروماني (297م)",
      type: "عمود تذكاري أثري"
    },
    factsEn: {
      location: "Karmouz district, Alexandria",
      era: "Roman era (297 AD)",
      type: "Ancient triumphal column"
    }
  },
  {
    id: "montaza",
    gallery: [
      BASE + "assets/landmarks/alex-montaza.jpg",
      BASE + "assets/landmarks/alex-montaza-2.jpg",
      BASE + "assets/landmarks/alex-montaza-3.jpg",
      BASE + "assets/landmarks/alex-montaza-4.jpg"
    ],
    longDesc: [
      "قصر المنتزه قصر صيفي ملكي بناه الخديوي عباس حلمي الثاني سنة 1892 ليكون مقراً صيفياً للأسرة المالكة بعيداً عن حر القاهرة. يتميز القصر بطرازه المعماري الذي يمزج بين الطرازين العثماني والفلورنسي، ويتوسط حدائق واسعة تزيد مساحتها على 370 فداناً تضم نخيلاً وأشجاراً نادرة وشواطئ خاصة على البحر المتوسط.",
      "يضم مجمع المنتزه قصر الحرملك وقصر السلاملك ومنارة بحرية وجسراً شهيراً يربط الشاطئ بجزيرة صغيرة. بعد ثورة 1952 تحولت الحدائق إلى متنزه عام يقصده أهل الإسكندرية وزوارها للاستمتاع بالخضرة والبحر، وما زال القصر شاهداً على عصر الملكية في مصر الحديثة."
    ],
    longDescEn: [
      "Montaza Palace is a royal summer palace built by Khedive Abbas Helmy II in 1892 as a summer residence for the royal family away from Cairo's heat. Its architecture blends Ottoman and Florentine styles, set amid vast gardens of over 370 feddans with palm trees, rare trees, and private Mediterranean beaches.",
      "The Montaza complex includes the Haramlik and Salamlik palaces, a lighthouse, and a famous bridge linking the shore to a small island. After the 1952 revolution, the gardens became a public park enjoyed by Alexandrians and visitors alike, while the palace remains a witness to Egypt's monarchy era."
    ],
    facts: {
      location: "المنتزه، شرق الإسكندرية",
      era: "العصر الملكي (1892م)",
      type: "قصر ملكي وحدائق"
    },
    factsEn: {
      location: "Montaza, eastern Alexandria",
      era: "Monarchy era (1892 AD)",
      type: "Royal palace & gardens"
    }
  },
  {
    id: "khan",
    gallery: [
      BASE + "assets/landmarks/cairo-khan.jpg",
      BASE + "assets/landmarks/cairo-khan-2.jpg",
      BASE + "assets/landmarks/cairo-khan-3.jpg",
      BASE + "assets/landmarks/cairo-khan-4.jpg"
    ],
    longDesc: [
      "خان الخليلي سوق تاريخي يعود إلى سنة 1382م حين أسسه الأمير جهاركس الخليلي في قلب القاهرة الفاطمية، ليصبح مركزاً لتجارة الذهب والمجوهرات والحرف اليدوية. تنتشر في أزقته الضيقة المتعرجة مئات المحلات والورش التي تصنع النحاسيات والفضيات والزجاج الملون والسجاد والتوابل والعطور، في مشهد لا يتغير منذ قرون.",
      "يقع الخان بجوار مسجد الحسين والجامع الأزهر، ويقصده السياح والمصريون على حد سواء للتجول بين مقاهيه الشهيرة مثل مقهى الفيشاوي الذي يعود عمره لأكثر من قرنين. يُعد الخان اليوم قلب الحرف التراثية في مصر، حيث ما زالت الورش العائلية تصنع منتجاتها بالأدوات والأساليب نفسها المتوارثة منذ العصر المملوكي."
    ],
    longDescEn: [
      "Khan el-Khalili is a historic bazaar founded in 1382 AD by Prince Jaharks al-Khalili in the heart of Fatimid Cairo, becoming a center for gold, jewelry, and handicrafts trade. Its narrow winding alleys host hundreds of shops and workshops making copperware, silverware, colored glass, carpets, spices, and perfumes — a scene unchanged for centuries.",
      "The Khan sits beside Al-Hussein Mosque and Al-Azhar Mosque, drawing tourists and Egyptians alike to stroll among its famous cafés such as El Fishawy, over two centuries old. Today it remains the heart of Egypt's heritage crafts, where family workshops still produce their goods with the same tools and methods inherited since the Mamluk era."
    ],
    facts: {
      location: "القاهرة الفاطمية، بجوار الحسين والأزهر",
      era: "العصر المملوكي (1382م)",
      type: "سوق تاريخي للحرف اليدوية"
    },
    factsEn: {
      location: "Fatimid Cairo, beside Al-Hussein & Al-Azhar",
      era: "Mamluk era (1382 AD)",
      type: "Historic handicrafts bazaar"
    }
  },
  {
    id: "citadel",
    gallery: [
      BASE + "assets/landmarks/cairo-citadel.jpg",
      BASE + "assets/landmarks/cairo-citadel-2.jpg",
      BASE + "assets/landmarks/cairo-citadel-3.jpg",
      BASE + "assets/landmarks/cairo-citadel-4.jpg"
    ],
    longDesc: [
      "قلعة صلاح الدين الأيوبي حصن ضخم يطل على القاهرة من فوق جبل المقطم، بدأ بناؤه سنة 1176م ليكون مقراً للحكم ومركزاً للدفاع عن العاصمة. ظلت القلعة مقراً لحكام مصر نحو 700 عام، من الأيوبيين والمماليك حتى محمد علي باشا الذي بنى فيها جامعه الشهير بقبابه ومآذنه الرفيعة على الطراز العثماني.",
      "تضم القلعة متاحف وقصوراً ومساجد من عصور مختلفة، منها جامع الناصر محمد بن قلاوون وقصر الجوهرة والمتحف الحربي، وتوفر أسوارها إطلالة بانورامية رائعة على القاهرة التاريخية بمآذنها وأهرامات الجيزة في الأفق البعيد. وهي من أهم معالم القاهرة الإسلامية المسجلة في قائمة التراث العالمي."
    ],
    longDescEn: [
      "The Citadel of Saladin is a massive fortress overlooking Cairo from the Mokattam hills, begun in 1176 AD as a seat of government and center for defending the capital. It remained the seat of Egypt's rulers for some 700 years, from the Ayyubids and Mamluks to Muhammad Ali Pasha, who built his famous mosque there with its domes and slender Ottoman-style minarets.",
      "The citadel contains museums, palaces, and mosques from different eras, including the Mosque of Al-Nasir Muhammad ibn Qalawun, the Jewel Palace, and the Military Museum. Its walls offer a magnificent panoramic view over historic Cairo with its minarets and the Giza pyramids on the far horizon. It is among the most important monuments of Islamic Cairo, listed as a UNESCO World Heritage site."
    ],
    facts: {
      location: "جبل المقطم، القاهرة",
      era: "العصر الأيوبي (1176م)",
      type: "قلعة ومتاحف ومساجد تاريخية"
    },
    factsEn: {
      location: "Mokattam Hills, Cairo",
      era: "Ayyubid era (1176 AD)",
      type: "Citadel, museums & historic mosques"
    }
  },
  {
    id: "muizz",
    gallery: [
      BASE + "assets/landmarks/cairo-muizz.jpg",
      BASE + "assets/landmarks/cairo-muizz-2.jpg",
      BASE + "assets/landmarks/cairo-muizz-3.jpg",
      BASE + "assets/landmarks/cairo-muizz-4.jpg"
    ],
    longDesc: [
      "شارع المعز لدين الله الفاطمي هو الشارع الرئيسي للقاهرة الفاطمية التي أُسست سنة 969م، ويُعد أكبر متحف مفتوح للعمارة الإسلامية في العالم، إذ يضم على امتداد نحو كيلومتر واحد عشرات الآثار من العصور الفاطمية والأيوبية والمملوكية والعثمانية، من مساجد ومدارس وأضرحة وأسبلة وقصور.",
      "من أشهر معالم الشارع مجموعة السلطان قلاوون ومسجد الحاكم بأمر الله وبيت السحيمي وسبيل محمد علي. رُمم الشارع بالكامل في العقدين الأخيرين ليصبح منطقة للمشاة، حيث يتجول الزائر بين واجهات حجرية مزخرفة ومشربيات خشبية ومقاهٍ ومحلات حرفية، في رحلة عبر ألف عام من تاريخ القاهرة الإسلامية."
    ],
    longDescEn: [
      "Al-Muizz Street is the main street of Fatimid Cairo, founded in 969 AD, and is considered the world's largest open-air museum of Islamic architecture. Along roughly one kilometer, it holds dozens of monuments from the Fatimid, Ayyubid, Mamluk, and Ottoman eras — mosques, madrasas, mausoleums, sabils, and palaces.",
      "Among its most famous monuments are the Sultan Qalawun complex, Al-Hakim Mosque, Bayt Al-Suhaymi, and the Sabil of Muhammad Ali. The street was fully restored over the past two decades into a pedestrian zone where visitors stroll among carved stone facades, wooden mashrabiyas, cafés, and craft shops — a journey through a thousand years of Islamic Cairo's history."
    ],
    facts: {
      location: "القاهرة الفاطمية (بين باب الفتوح وباب زويلة)",
      era: "من العصر الفاطمي (969م)",
      type: "متحف مفتوح للعمارة الإسلامية"
    },
    factsEn: {
      location: "Fatimid Cairo (Bab al-Futuh to Bab Zuweila)",
      era: "From the Fatimid era (969 AD)",
      type: "Open-air museum of Islamic architecture"
    }
  },
  {
    id: "tower",
    gallery: [
      BASE + "assets/landmarks/cairo-tower.jpg",
      BASE + "assets/landmarks/cairo-tower-2.jpg",
      BASE + "assets/landmarks/cairo-tower-3.jpg",
      BASE + "assets/landmarks/cairo-tower-4.jpg"
    ],
    longDesc: [
      "برج القاهرة برج أيقوني يرتفع 187 متراً في جزيرة الزمالك بقلب النيل، وهو أعلى من الهرم الأكبر بنحو 43 متراً. صُمم على شكل زهرة لوتس فرعونية عملاقة، وبُني بين عامي 1956 و1961 من الخرسانة المسلحة، ليصبح رمزاً لمصر الحديثة بعد ثورة 1952.",
      "يضم البرج في قمته منصة مشاهدة دوّارة ومطعماً يطل على القاهرة بأكملها: النيل وجزره، والأهرامات في الأفق، وأحياء العاصمة القديمة والحديثة. ويُضاء البرج ليلاً بألوان متغيرة في المناسبات، ويقصده الزوار من كل مكان للاستمتاع بأجمل إطلالة بانورامية على المدينة التي لا تنام."
    ],
    longDescEn: [
      "Cairo Tower is an iconic 187-meter tower on Gezira Island in the heart of the Nile, some 43 meters taller than the Great Pyramid. Designed in the shape of a giant Pharaonic lotus flower, it was built between 1956 and 1961 from reinforced concrete, becoming a symbol of modern Egypt after the 1952 revolution.",
      "At its top, the tower has a rotating observation deck and a restaurant overlooking all of Cairo: the Nile and its islands, the pyramids on the horizon, and the capital's old and new districts. Lit in changing colors at night on special occasions, it draws visitors from everywhere for the finest panoramic view of the city that never sleeps."
    ],
    facts: {
      location: "جزيرة الزمالك، القاهرة",
      era: "افتُتح سنة 1961",
      type: "برج مشاهدة بانورامي"
    },
    factsEn: {
      location: "Gezira Island, Cairo",
      era: "Opened in 1961",
      type: "Panoramic observation tower"
    }
  },
  {
    id: "pyramids",
    gallery: [
      BASE + "assets/landmarks/giza-pyramids.jpg",
      BASE + "assets/landmarks/giza-pyramids-2.jpg",
      BASE + "assets/landmarks/giza-pyramids-3.jpg",
      BASE + "assets/landmarks/giza-pyramids-4.jpg"
    ],
    longDesc: [
      "أهرامات الجيزة الثلاثة — خوفو وخفرع ومنقرع — هي أعظم ما بناه الإنسان في العالم القديم، شُيدت قبل أكثر من 4500 عام في عصر الأسرة الرابعة لتكون مقابر ملكية. هرم خوفو الأكبر، بارتفاعه الأصلي نحو 147 متراً، هو الأثر الوحيد الباقي من عجائب الدنيا السبع، وظل أطول بناء شيّده الإنسان لأكثر من 3800 عام.",
      "بُنيت الأهرامات من ملايين الأحجار الجيرية والجرانيتية التي نُقلت وقُطعت بدقة مذهلة، وما زالت أسرار بنائها تثير فضول العلماء حتى اليوم. حول الأهرامات تنتشر مقابر النبلاء ومعابد الوادي ومراكب الشمس، وتُقام عروض الصوت والضوء ليلاً لتروي قصة الفراعنة، ويزورها ملايين السياح سنوياً من كل أنحاء العالم."
    ],
    longDescEn: [
      "The three Pyramids of Giza — Khufu, Khafre, and Menkaure — are the greatest structures built in the ancient world, erected over 4,500 years ago during the Fourth Dynasty as royal tombs. The Great Pyramid of Khufu, originally about 147 meters tall, is the only surviving wonder of the Seven Wonders of the Ancient World, and remained the tallest human-made structure for over 3,800 years.",
      "The pyramids were built from millions of limestone and granite blocks transported and cut with astonishing precision, and the secrets of their construction still intrigue scientists today. Around them lie nobles' tombs, valley temples, and solar boats, while nightly sound-and-light shows tell the story of the pharaohs to millions of visitors from around the world."
    ],
    facts: {
      location: "هضبة الجيزة",
      era: "الأسرة الرابعة (نحو 2560 ق.م)",
      type: "مقابر ملكية — عجيبة الدنيا الباقية"
    },
    factsEn: {
      location: "Giza Plateau",
      era: "Fourth Dynasty (c. 2560 BC)",
      type: "Royal tombs — surviving Wonder of the World"
    }
  },
  {
    id: "sphinx",
    gallery: [
      BASE + "assets/landmarks/giza-sphinx.jpg",
      BASE + "assets/landmarks/giza-sphinx-2.jpg",
      BASE + "assets/landmarks/giza-sphinx-3.jpg",
      BASE + "assets/landmarks/giza-sphinx-4.jpg"
    ],
    longDesc: [
      "أبو الهول تمثال ضخم منحوت من صخرة واحدة على هضبة الجيزة، بجسم أسد ورأس إنسان يرتدي غطاء الرأس الملكي (النمس)، ويبلغ طوله نحو 73 متراً وارتفاعه 20 متراً، وهو أقدم وأكبر تمثال منحوت معروف في العالم. يُرجح أنه يمثل الملك خفرع حارساً لمجموعته الهرمية، ويعود تاريخه إلى نحو 2500 قبل الميلاد.",
      "ظل أبو الهول مدفوناً في الرمال لقرون طويلة حتى أُزيحت عنه تماماً في القرن العشرين، وتعرضت ملامحه لعوامل التعرية ففقد أنفه، بينما ما زالت لحيته المستعارة محفوظة جزئياً في المتاحف. يقف التمثال شاهداً على عبقرية النحاتين المصريين القدماء، وتُقام حوله عروض الصوت والضوء التي تروي حكايته عبر العصور."
    ],
    longDescEn: [
      "The Great Sphinx is a colossal statue carved from a single rock on the Giza Plateau, with a lion's body and a human head wearing the royal nemes headdress. About 73 meters long and 20 meters high, it is the oldest and largest known carved statue in the world. It is believed to represent King Khafre guarding his pyramid complex, dating to around 2500 BC.",
      "The Sphinx remained buried in sand for long centuries until it was fully excavated in the twentieth century. Erosion cost it its nose, while parts of its ceremonial beard are preserved in museums. It stands as a testament to the genius of ancient Egyptian sculptors, with sound-and-light shows around it narrating its story through the ages."
    ],
    facts: {
      location: "هضبة الجيزة، أمام هرم خفرع",
      era: "الأسرة الرابعة (نحو 2500 ق.م)",
      type: "تمثال منحوت من صخرة واحدة"
    },
    factsEn: {
      location: "Giza Plateau, before Khafre's pyramid",
      era: "Fourth Dynasty (c. 2500 BC)",
      type: "Statue carved from a single rock"
    }
  },
  {
    id: "gem",
    gallery: [
      BASE + "assets/landmarks/giza-gem.jpg",
      BASE + "assets/landmarks/giza-gem-2.jpg",
      BASE + "assets/landmarks/giza-gem-3.jpg",
      BASE + "assets/landmarks/giza-gem-4.jpg"
    ],
    longDesc: [
      "المتحف المصري الكبير (GEM) هو أكبر متحف في العالم مخصص لحضارة واحدة، يقع على بعد خطوات من أهرامات الجيزة ويطل عليها مباشرة. يضم أكثر من 100 ألف قطعة أثرية، في مقدمتها المجموعة الكاملة لكنوز الملك توت عنخ آمون التي تُعرض معاً لأول مرة منذ اكتشاف مقبرته سنة 1922، وتمثال الملك رمسيس الثاني الضخم الذي يستقبل الزوار في البهو العظيم.",
      "صُمم المتحف بعمارة حديثة مهيبة تتداخل فيها الجدران الحجرية مع الزجاج، ويضم الدرج العظيم الذي تصطف على جانبيه تماثيل الملوك والآلهة، وقاعات عرض منظمة بحسب العصور، ومركزاً لترميم الآثار يُعد من الأكبر في العالم. افتُتح المتحف جزئياً على مراحل، ويُعد أيقونة مصر الثقافية الجديدة وبوابة رئيسية للسياحة العالمية."
    ],
    longDescEn: [
      "The Grand Egyptian Museum (GEM) is the world's largest museum dedicated to a single civilization, located steps from the Giza pyramids with a direct view of them. It houses over 100,000 artifacts, foremost among them the complete collection of King Tutankhamun's treasures displayed together for the first time since his tomb's discovery in 1922, and the colossal statue of Ramesses II greeting visitors in the Grand Hall.",
      "The museum features monumental modern architecture blending stone walls with glass, including the Grand Staircase lined with statues of kings and gods, galleries organized by era, and one of the world's largest conservation centers. Opened in phases, it stands as Egypt's new cultural icon and a major gateway for global tourism."
    ],
    facts: {
      location: "طريق القاهرة–الإسكندرية الصحراوي، بجوار الأهرامات",
      era: "افتُتح جزئياً 2023–2024",
      type: "أكبر متحف لحضارة واحدة في العالم"
    },
    factsEn: {
      location: "Cairo–Alexandria Desert Road, beside the pyramids",
      era: "Partially opened 2023–2024",
      type: "World's largest single-civilization museum"
    }
  },
  {
    id: "saqqara",
    gallery: [
      BASE + "assets/landmarks/giza-saqqara.jpg",
      BASE + "assets/landmarks/giza-saqqara-2.jpg",
      BASE + "assets/landmarks/giza-saqqara-3.jpg",
      BASE + "assets/landmarks/giza-saqqara-4.jpg"
    ],
    longDesc: [
      "هرم زوسر المدرج في سقارة هو أقدم بناء حجري ضخم في التاريخ، صممه المهندس العبقري إمحوتب للملك زوسر من الأسرة الثالثة نحو سنة 2650 قبل الميلاد. يتكون الهرم من ست مصاطب متراكبة بارتفاع نحو 60 متراً، وكان خطوة ثورية نقلت العمارة المصرية من الطوب اللبن إلى الحجر، ومهدت لعصر الأهرامات الكاملة في الجيزة.",
      "تُعد سقارة جبانة منف عاصمة مصر القديمة، وتضم مقابر ومعابد من كل العصور الفرعونية، منها السرابيوم الذي دُفنت فيه عجول أبيس المقدسة، ومقابر النبلاء المزينة بالنقوش الملونة التي تصور الحياة اليومية. وما زالت البعثات الأثرية تكتشف في سقارة كنوزاً جديدة حتى اليوم، منها مقابر وآبار دفن مملوءة بالتوابيت والتماثيل."
    ],
    longDescEn: [
      "The Step Pyramid of Djoser at Saqqara is the oldest monumental stone building in history, designed by the genius architect Imhotep for King Djoser of the Third Dynasty around 2650 BC. Built of six stacked mastabas rising about 60 meters, it was a revolutionary step that moved Egyptian architecture from mudbrick to stone and paved the way for the true pyramids of Giza.",
      "Saqqara is the necropolis of Memphis, ancient Egypt's capital, containing tombs and temples from every Pharaonic era, including the Serapeum where the sacred Apis bulls were buried and nobles' tombs decorated with colorful scenes of daily life. Archaeological missions still uncover new treasures there today, including tombs and burial shafts filled with coffins and statues."
    ],
    facts: {
      location: "سقارة، جنوب الجيزة",
      era: "الأسرة الثالثة (نحو 2650 ق.م)",
      type: "أقدم هرم حجري في التاريخ"
    },
    factsEn: {
      location: "Saqqara, south of Giza",
      era: "Third Dynasty (c. 2650 BC)",
      type: "Oldest stone pyramid in history"
    }
  },
  {
    id: "karnak",
    gallery: [
      BASE + "assets/landmarks/luxor-karnak.jpg",
      BASE + "assets/landmarks/luxor-karnak-2.jpg",
      BASE + "assets/landmarks/luxor-karnak-3.jpg",
      BASE + "assets/landmarks/luxor-karnak-4.jpg"
    ],
    longDesc: [
      "معابد الكرنك أكبر مجمع ديني في العالم القديم، بُني على مدار أكثر من 2000 عام على الضفة الشرقية للنيل في الأقصر (طيبة القديمة)، وكان المركز الديني الرئيسي لعبادة الإله آمون. أشهر أجزائه صالة الأعمدة الكبرى التي تضم 134 عموداً ضخماً على هيئة نباتات البردي واللوتس، بارتفاع يصل إلى 23 متراً، في مشهد يخطف الأنفاس.",
      "يضم المجمع معابد ومسلات وتماثيل ومقاصير بناها ملوك من عصور مختلفة، ويربطه بمعبد الأقصر طريق الكباش الشهير الذي أُعيد افتتاحه بعد ترميمه. تُقام في الكرنك عروض صوت وضوء ليلية تروي تاريخ طيبة، ويُعد المجمع جزءاً من موقع طيبة القديمة المسجل في قائمة التراث العالمي لليونسكو."
    ],
    longDescEn: [
      "The Karnak Temple Complex is the largest religious complex of the ancient world, built over more than 2,000 years on the east bank of the Nile in Luxor (ancient Thebes), serving as the main cult center of the god Amun. Its most famous part is the Great Hypostyle Hall with 134 massive columns shaped like papyrus and lotus plants, rising up to 23 meters in a breathtaking scene.",
      "The complex includes temples, obelisks, statues, and chapels built by kings of different eras, and is linked to Luxor Temple by the famous Avenue of Sphinxes, reopened after restoration. Nightly sound-and-light shows narrate Thebes' history, and the complex is part of the Ancient Thebes UNESCO World Heritage site."
    ],
    facts: {
      location: "الضفة الشرقية للنيل، الأقصر",
      era: "من الدولة الوسطى إلى العصر البطلمي",
      type: "أكبر مجمع معابد في العالم القديم"
    },
    factsEn: {
      location: "East bank of the Nile, Luxor",
      era: "Middle Kingdom to Ptolemaic era",
      type: "Largest temple complex of the ancient world"
    }
  },
  {
    id: "valley",
    gallery: [
      BASE + "assets/landmarks/luxor-valley.jpg",
      BASE + "assets/landmarks/luxor-valley-2.jpg",
      BASE + "assets/landmarks/luxor-valley-3.jpg",
      BASE + "assets/landmarks/luxor-valley-4.jpg"
    ],
    longDesc: [
      "وادي الملوك وادٍ صحراوي على الضفة الغربية للأقصر اختاره ملوك الدولة الحديثة ليكون مدفناً سرياً لهم بعيداً عن لصوص المقابر، حيث حُفرت أكثر من 60 مقبرة ملكية في قلب الجبل، مزينة بنقوش ونصوص دينية ملونة تصور رحلة الملك في العالم الآخر. دُفن هنا ملوك عظام مثل تحتمس الثالث ورمسيس الثاني وسيتي الأول.",
      "أشهر مقابر الوادي مقبرة الملك توت عنخ آمون التي اكتشفها هوارد كارتر سنة 1922 كاملة بكنوزها الذهبية، وهو الاكتشاف الأثري الأشهر في التاريخ الحديث. ما زال الوادي يخفي أسراراً، إذ تستمر البعثات في البحث عن مقابر مفقودة، ويُعد جزءاً من موقع طيبة القديمة المسجل تراثاً عالمياً."
    ],
    longDescEn: [
      "The Valley of the Kings is a desert valley on Luxor's west bank chosen by New Kingdom pharaohs as a secret burial place away from tomb robbers. Over 60 royal tombs were carved into the mountain, decorated with colorful religious texts and scenes depicting the king's journey in the afterlife. Great kings such as Thutmose III, Ramesses II, and Seti I were buried here.",
      "The valley's most famous tomb is that of Tutankhamun, discovered intact with its golden treasures by Howard Carter in 1922 — the most famous archaeological discovery in modern history. The valley still hides secrets as missions continue searching for lost tombs, and it forms part of the Ancient Thebes World Heritage site."
    ],
    facts: {
      location: "الضفة الغربية للنيل، الأقصر",
      era: "الدولة الحديثة (1550–1070 ق.م)",
      type: "مقابر ملكية منحوتة في الجبل"
    },
    factsEn: {
      location: "West bank of the Nile, Luxor",
      era: "New Kingdom (1550–1070 BC)",
      type: "Royal tombs carved into the mountain"
    }
  },
  {
    id: "hatshepsut",
    gallery: [
      BASE + "assets/landmarks/luxor-hatshepsut.jpg",
      BASE + "assets/landmarks/luxor-hatshepsut-2.jpg",
      BASE + "assets/landmarks/luxor-hatshepsut-3.jpg",
      BASE + "assets/landmarks/luxor-hatshepsut-4.jpg"
    ],
    longDesc: [
      "معبد حتشبسوت الجنائزي في الدير البحري تحفة معمارية فريدة منحوتة في حضن جبل القرنة بالضفة الغربية للأقصر، بنته الملكة حتشبسوت من الأسرة الثامنة عشرة نحو سنة 1470 قبل الميلاد. يتميز المعبد بثلاثة مستويات من الشرفات المتصلة بمنحدرات، وأعمدة رشيقة تنسجم مع خطوط الجبل في تصميم سبق عصره بآلاف السنين.",
      "تروي نقوش المعبد قصة رحلة الملكة الشهيرة إلى بلاد بونت لجلب البخور والأخشاب العطرية، وقصة ولادتها الإلهية التي بررت حكمها كملكة. حاول خلفاؤها محو ذكراها بتحطيم تماثيلها، لكن المعبد بقي شاهداً على واحدة من أقوى ملكات مصر القديمة وأكثرهن إنجازاً في البناء والتجارة."
    ],
    longDescEn: [
      "The Mortuary Temple of Hatshepsut at Deir el-Bahari is a unique architectural masterpiece carved into the cliffs of the Qurna mountain on Luxor's west bank, built by Queen Hatshepsut of the Eighteenth Dynasty around 1470 BC. The temple features three terraced levels connected by ramps, with elegant colonnades harmonizing with the mountain's lines in a design millennia ahead of its time.",
      "The temple's reliefs tell the story of the queen's famous expedition to the Land of Punt to bring incense and fragrant woods, and her divine birth justifying her rule as pharaoh. Her successors tried to erase her memory by smashing her statues, but the temple remains a witness to one of ancient Egypt's most powerful queens and her achievements in building and trade."
    ],
    facts: {
      location: "الدير البحري، الضفة الغربية، الأقصر",
      era: "الأسرة الثامنة عشرة (نحو 1470 ق.م)",
      type: "معبد جنائزي منحوت في الجبل"
    },
    factsEn: {
      location: "Deir el-Bahari, West Bank, Luxor",
      era: "Eighteenth Dynasty (c. 1470 BC)",
      type: "Mortuary temple carved into the cliff"
    }
  },
  {
    id: "temple",
    gallery: [
      BASE + "assets/landmarks/luxor-temple.jpg",
      BASE + "assets/landmarks/luxor-temple-2.jpg",
      BASE + "assets/landmarks/luxor-temple-3.jpg",
      BASE + "assets/landmarks/luxor-temple-4.jpg"
    ],
    longDesc: [
      "معبد الأقصر معبد مهيب على الضفة الشرقية للنيل بُني أساساً في عهد الملك أمنحتب الثالث من الأسرة الثامنة عشرة، ثم أضاف إليه رمسيس الثاني صرحاً وتماثيل ضخمة ومسلة ما زالت أختها قائمة في ميدان الكونكورد بباريس. كان المعبد مركزاً لاحتفال عيد الأوبت الذي ينتقل فيه تمثال آمون من الكرنك إلى الأقصر عبر طريق الكباش.",
      "يتميز المعبد بصف أعمدته المزدوج البديع ونقوشه التي تصور الاحتفالات الدينية، وتوجد بداخله كنيسة قبطية ومسجد أبو الحجاج الذي بُني فوق أطلاله، في مشهد نادر يجمع ثلاث ديانات في مكان واحد. تُضاء أعمدة المعبد ليلاً فتتحول إلى لوحة ذهبية ساحرة على ضفاف النيل."
    ],
    longDescEn: [
      "Luxor Temple is a majestic temple on the Nile's east bank built mainly under King Amenhotep III of the Eighteenth Dynasty, with Ramesses II adding a pylon, colossal statues, and an obelisk whose twin now stands in Paris's Place de la Concorde. The temple was the center of the Opet Festival, when Amun's statue traveled from Karnak to Luxor along the Avenue of Sphinxes.",
      "The temple is famed for its beautiful double colonnade and reliefs depicting religious festivals. Inside it stand a Coptic church and the Abu Haggag Mosque built atop its ruins — a rare scene uniting three faiths in one place. Lit at night, its columns turn into a magical golden tableau on the Nile's banks."
    ],
    facts: {
      location: "كورنيش النيل، الأقصر",
      era: "الأسرة الثامنة عشرة (نحو 1400 ق.م)",
      type: "معبد فرعوني على ضفاف النيل"
    },
    factsEn: {
      location: "Nile Corniche, Luxor",
      era: "Eighteenth Dynasty (c. 1400 BC)",
      type: "Pharaonic temple on the Nile banks"
    }
  },
  {
    id: "philae",
    gallery: [
      BASE + "assets/landmarks/luxor-philae.jpg",
      BASE + "assets/landmarks/luxor-philae-2.jpg",
      BASE + "assets/landmarks/luxor-philae-3.jpg",
      BASE + "assets/landmarks/luxor-philae-4.jpg"
    ],
    longDesc: [
      "معبد فيلة معبد مهيب للإلهة إيزيس كان قائماً على جزيرة فيلة في النيل بأسوان، بُني في العصر البطلمي واستمر بناؤه في العصر الروماني، وكان من آخر معاقل الديانة المصرية القديمة إذ ظلت عبادة إيزيس فيه حتى القرن السادس الميلادي. يتميز المعبد بصرحه الضخم وأعمدته المزخرفة بتيجان على شكل نباتات النيل ونقوشه التي تحكي أسطورة إيزيس وأوزيريس.",
      "عند بناء السد العالي كادت مياه بحيرة ناصر تغرق المعبد، فأطلقت اليونسكو حملة دولية لإنقاذه نُقل خلالها المعبد حجراً حجراً بين عامي 1972 و1980 إلى جزيرة أجيليكا القريبة بعد تسويتها لتشبه الجزيرة الأصلية. واليوم يصل الزوار إلى المعبد بالقوارب وسط النيل، ويُقام فيه مساءً عرض الصوت والضوء الذي يروي قصة إيزيس بلغات متعددة."
    ],
    longDescEn: [
      "Philae Temple is a majestic temple of the goddess Isis that stood on Philae Island in the Nile at Aswan. Built in the Ptolemaic era and continued under the Romans, it was one of the last strongholds of ancient Egyptian religion, with the worship of Isis continuing there until the sixth century AD. The temple is famed for its massive pylon, columns with capitals shaped like Nile plants, and reliefs telling the myth of Isis and Osiris.",
      "When the High Dam was built, the waters of Lake Nasser nearly drowned the temple, so UNESCO launched an international campaign to save it: between 1972 and 1980 the temple was moved stone by stone to nearby Agilkia Island, which was landscaped to resemble the original. Today visitors reach the temple by boat across the Nile, and in the evening a Sound & Light show tells the story of Isis in several languages."
    ],
    facts: {
      location: "جزيرة أجيليكا، أسوان",
      era: "العصر البطلمي (نحو 380 ق.م)",
      type: "معبد فرعوني على جزيرة"
    },
    factsEn: {
      location: "Agilkia Island, Aswan",
      era: "Ptolemaic era (c. 380 BC)",
      type: "Pharaonic island temple"
    }
  },
  {
    id: "nubianvillage",
    gallery: [
      BASE + "assets/landmarks/luxor-nubian-village.jpg",
      BASE + "assets/landmarks/luxor-nubian-village-2.jpg",
      BASE + "assets/landmarks/luxor-nubian-village-3.jpg",
      BASE + "assets/landmarks/luxor-nubian-village-4.jpg"
    ],
    longDesc: [
      "القرية النوبية في أسوان قرية نابضة بالألوان على الضفة الغربية للنيل، بيوتها مبنية من الطوب اللبن ومطلية بألوان زاهية من الأزرق والبرتقالي والوردي، ومزخرفة برسوم نوبية تقليدية. يعيش فيها أهل النوبة الذين هُجّروا من قراهم القديمة بعد بناء السد العالي، وحافظوا على لغتهم وعاداتهم وفنونهم رغم تغير المكان.",
      "يصل الزوار إلى القرية بالفلوكة عبر النيل، ويتجولون في أزقتها الرملية بين محلات الحرف اليدوية الملونة، ويتذوقون الشاي النوبي والقهوة الجبنة، ويزورون بيوتاً نوبية مفتوحة للضيوف تربي التماسيح الصغيرة كعادة قديمة. القرية تجربة حية للثقافة النوبية وضيافتها الشهيرة التي لا تُنسى."
    ],
    longDescEn: [
      "The Nubian Village in Aswan is a vibrant, colorful village on the Nile's west bank, its mud-brick houses painted in bright blues, oranges and pinks and decorated with traditional Nubian motifs. It is home to Nubians who were displaced from their old villages after the High Dam was built, and who have preserved their language, customs and arts despite the change of place.",
      "Visitors reach the village by felucca across the Nile, wandering its sandy lanes among colorful handicraft shops, tasting Nubian tea and jabana coffee, and visiting Nubian homes open to guests that keep small crocodiles, as in an old custom. The village is a living experience of Nubian culture and its famous, unforgettable hospitality."
    ],
    facts: {
      location: "الضفة الغربية للنيل، أسوان",
      era: "قرية نوبية تقليدية",
      type: "قرية تراثية ملونة"
    },
    factsEn: {
      location: "West bank of the Nile, Aswan",
      era: "Traditional Nubian village",
      type: "Colorful heritage village"
    }
  },
  {
    id: "highdam",
    gallery: [
      BASE + "assets/landmarks/luxor-high-dam.jpg",
      BASE + "assets/landmarks/luxor-high-dam-2.jpg",
      BASE + "assets/landmarks/luxor-high-dam-3.jpg",
      BASE + "assets/landmarks/luxor-high-dam-4.jpg"
    ],
    longDesc: [
      "السد العالي بأسوان أعظم مشروع هندسي في مصر الحديثة، بُني بين عامي 1960 و1970 لحجز مياه فيضان النيل وحماية البلاد من الجفاف والفيضانات وتوليد الكهرباء. يبلغ طول السد نحو 3830 متراً وارتفاعه 111 متراً، ويحجز خلفه بحيرة ناصر التي تمتد لمئات الكيلومترات وتُعد من أكبر البحيرات الصناعية في العالم.",
      "غيّر السد وجه الحياة في مصر: وفّر ريّاً دائماً للأراضي الزراعية وكهرباء للمدن والقرى، لكنه في المقابل غمر قرى النوبة القديمة وآثاراً فرعونية نُقل أهمها في حملة اليونسكو الشهيرة. يقف عند السد نصب تذكاري على شكل زهرة لوتس يخلد الصداقة المصرية الروسية، ويطل الزوار من فوقه على بحيرة ناصر الشاسعة وجزرها."
    ],
    longDescEn: [
      "The Aswan High Dam is modern Egypt's greatest engineering project, built between 1960 and 1970 to store the Nile floodwaters, protect the country from drought and floods, and generate electricity. The dam is about 3,830 meters long and 111 meters high, holding back Lake Nasser, which stretches for hundreds of kilometers and ranks among the world's largest artificial lakes.",
      "The dam changed life in Egypt: it provided year-round irrigation for farmland and electricity for cities and villages, but in return it submerged the old Nubian villages and Pharaonic monuments, the most important of which were moved in UNESCO's famous rescue campaign. A lotus-shaped memorial at the dam commemorates Egyptian-Russian friendship, and from its crest visitors overlook the vast Lake Nasser and its islands."
    ],
    facts: {
      location: "جنوب أسوان",
      era: "1960–1970",
      type: "سد هندسي وبحيرة ناصر"
    },
    factsEn: {
      location: "South of Aswan",
      era: "1960–1970",
      type: "Engineering dam & Lake Nasser"
    }
  },
  {
    id: "elephantine",
    gallery: [
      BASE + "assets/landmarks/luxor-elephantine.jpg",
      BASE + "assets/landmarks/luxor-elephantine-2.jpg",
      BASE + "assets/landmarks/luxor-elephantine-3.jpg",
      BASE + "assets/landmarks/luxor-elephantine-4.jpg"
    ],
    longDesc: [
      "جزيرة إلفنتين جزيرة خضراء في قلب النيل بأسوان، طولها نحو كيلومترين، وكانت منذ الأسرة الأولى مركزاً لعبادة الإله خنوم إله الخلق ومصدر المياه، وبوابة مصر الجنوبية للتجارة مع النوبة. اسمها مشتق من شكل صخورها الجرانيتية التي تشبه الأفيال، أو من تجارة العاج التي كانت تمر بها قديماً.",
      "تضم الجزيرة أطلال معابد خنوم وساتت ومتحف أسوان الذي يعرض آثار النوبة، ومقياس النيل القديم الذي كان يقيس منسوب الفيضان منذ آلاف السنين. تنتشر في الجزيرة حدائق غناء وقرى نوبية هادئة بلا سيارات، ويصل إليها الزوار بالعبّارات والقوارب الشراعية للاستمتاع بهدوئها وإطلالتها على الكثبان الرملية الذهبية في الضفة الغربية."
    ],
    longDescEn: [
      "Elephantine Island is a green island in the heart of the Nile at Aswan, about two kilometers long. Since the First Dynasty it was a center for the worship of Khnum, god of creation and source of the waters, and Egypt's southern gateway for trade with Nubia. Its name derives from its granite rocks shaped like elephants, or from the ivory trade that once passed through it.",
      "The island holds the ruins of the temples of Khnum and Satet, the Aswan Museum displaying Nubian antiquities, and the ancient Nilometer that measured the flood level for thousands of years. Lush gardens and quiet, car-free Nubian villages spread across the island, reached by ferries and feluccas to enjoy its calm and views of the golden sand dunes on the west bank."
    ],
    facts: {
      location: "وسط النيل، أسوان",
      era: "منذ الأسرة الأولى (نحو 3000 ق.م)",
      type: "جزيرة أثرية خضراء"
    },
    factsEn: {
      location: "In the Nile, Aswan",
      era: "Since the First Dynasty (c. 3000 BC)",
      type: "Green archaeological island"
    }
  },
  {
    id: "moses",
    gallery: [
      BASE + "assets/landmarks/sinai-moses.jpg",
      BASE + "assets/landmarks/sinai-moses-2.jpg",
      BASE + "assets/landmarks/sinai-moses-3.jpg",
      BASE + "assets/landmarks/sinai-moses-4.jpg"
    ],
    longDesc: [
      "جبل موسى في قلب جنوب سيناء جبل مقدس يبلغ ارتفاعه نحو 2285 متراً، يعتقد كثيرون أنه الجبل الذي تلقى عليه النبي موسى الوصايا العشر. يصعد الزوار الجبل ليلاً عبر درج حجري من نحو 3750 درجة أو طريق الجمال، ليصلوا القمة قبل الفجر ويشاهدوا شروق الشمس فوق قمم سيناء الوردية في مشهد لا يُنسى.",
      "عند سفح الجبل يقع دير سانت كاترين الذي بناه الإمبراطور البيزنطي جستنيان في القرن السادس الميلادي، وهو أقدم دير مسيحي ما زال يعمل في العالم، ويضم كنيسة قديمة ومكتبة مخطوطات نادرة وشجرة العليقة المشتعلة. المنطقة كلها مسجلة في قائمة التراث العالمي، ويحيط بها بدو قبيلة الجبالية الذين يحرسون الدير منذ قرون."
    ],
    longDescEn: [
      "Mount Moses in the heart of South Sinai is a sacred mountain rising about 2,285 meters, believed by many to be the mountain where Prophet Moses received the Ten Commandments. Visitors climb at night via a stone stairway of some 3,750 steps or the camel path, reaching the summit before dawn to watch the sunrise over Sinai's rose-colored peaks in an unforgettable scene.",
      "At the mountain's foot lies Saint Catherine's Monastery, built by the Byzantine Emperor Justinian in the sixth century AD — the oldest continuously functioning Christian monastery in the world, housing an ancient church, a rare manuscript library, and the Burning Bush. The whole area is a UNESCO World Heritage site, guarded for centuries by the Jabaliya Bedouin tribe."
    ],
    facts: {
      location: "سانت كاترين، جنوب سيناء",
      era: "الدير من القرن السادس الميلادي",
      type: "جبل مقدس ودير تاريخي"
    },
    factsEn: {
      location: "Saint Catherine, South Sinai",
      era: "Monastery from the 6th century AD",
      type: "Sacred mountain & historic monastery"
    }
  },
  {
    id: "sharm",
    gallery: [
      BASE + "assets/landmarks/sinai-sharm.jpg",
      BASE + "assets/landmarks/sinai-sharm-2.jpg",
      BASE + "assets/landmarks/sinai-sharm-3.jpg",
      BASE + "assets/landmarks/sinai-sharm-4.jpg"
    ],
    longDesc: [
      "شرم الشيخ مدينة سياحية عالمية على الطرف الجنوبي لشبه جزيرة سيناء عند ملتقى خليجي العقبة والسويس في البحر الأحمر. تشتهر بشواطئها الرملية ومياهها الصافية وشعابها المرجانية الغنية، ويُعد خليج نعمة قلبها النابض بالمقاهي والمطاعم والأسواق، بينما يقدم خليج القرش وشرم المية تجارب مختلفة بين الهدوء والحيوية.",
      "تُلقب المدينة بـ«مدينة السلام» لاستضافتها مؤتمرات سلام دولية كبرى، وتضم منتجعات عالمية ومراكز غوص تصنف بين الأفضل في العالم، حيث يمكن مشاهدة السلاحف وأسماك القرش الشعابية والحدائق المرجانية الملونة. كما تنطلق منها رحلات السفاري إلى الصحراء والجبال المحيطة لمشاهدة الغروب البدوي."
    ],
    longDescEn: [
      "Sharm El Sheikh is a world-class resort city at the southern tip of the Sinai Peninsula, where the Gulfs of Aqaba and Suez meet the Red Sea. It is famous for its sandy beaches, clear waters, and rich coral reefs. Naama Bay is its beating heart of cafés, restaurants, and markets, while Shark's Bay and Sharm El Maya offer different moods between calm and liveliness.",
      "Nicknamed the 'City of Peace' for hosting major international peace conferences, the city hosts global resorts and diving centers ranked among the world's best, where visitors can see turtles, reef sharks, and colorful coral gardens. Desert safaris also depart from here to the surrounding mountains for Bedouin sunsets."
    ],
    facts: {
      location: "الطرف الجنوبي لسيناء، البحر الأحمر",
      era: "مدينة سياحية حديثة",
      type: "منتجع شاطئي ومركز غوص عالمي"
    },
    factsEn: {
      location: "Southern tip of Sinai, Red Sea",
      era: "Modern resort city",
      type: "Beach resort & world diving center"
    }
  },
  {
    id: "dahab",
    gallery: [
      BASE + "assets/landmarks/sinai-dahab.jpg",
      BASE + "assets/landmarks/sinai-dahab-2.jpg",
      BASE + "assets/landmarks/sinai-dahab-3.jpg",
      BASE + "assets/landmarks/sinai-dahab-4.jpg"
    ],
    longDesc: [
      "دهب مدينة ساحلية هادئة على خليج العقبة، أخذت اسمها من لون رمالها الذهبية، وتشتهر بأجوائها البسيطة المريحة التي تجذب عشاق الطبيعة والرياضات البحرية من كل العالم. على ممشاها البحري تصطف المقاهي والمطاعم البدوية البسيطة، وتظل روح المدينة بدوية أصيلة رغم شهرتها العالمية.",
      "دهب جنة للغواصين وراكبي الأمواج الشراعية بفضل رياحها الثابتة وشعابها القريبة من الشاطئ، وفيها موقع «الثقب الأزرق» الشهير عالمياً بين الغواصين، ومحمية أبو جالوم بجمالها البري. ومنها تنطلق رحلات إلى وادي الوشواش الملون ومناطق التخييم تحت نجوم سيناء الصافية."
    ],
    longDescEn: [
      "Dahab is a laid-back coastal town on the Gulf of Aqaba, named after its golden sands, famous for its simple, relaxed vibe that attracts nature lovers and water-sports enthusiasts from around the world. Simple Bedouin cafés and restaurants line its seaside promenade, and the town keeps its authentic Bedouin spirit despite its global fame.",
      "Dahab is a paradise for divers and windsurfers thanks to its steady winds and reefs close to shore. It hosts the world-famous Blue Hole dive site and the wild beauty of Abu Galum reserve. Trips also depart from here to the colorful Wishwash Canyon and camping spots under Sinai's clear stars."
    ],
    facts: {
      location: "خليج العقبة، جنوب سيناء",
      era: "قرية بدوية أصبحت وجهة عالمية",
      type: "مدينة شاطئية ومركز غوص ورياح"
    },
    factsEn: {
      location: "Gulf of Aqaba, South Sinai",
      era: "Bedouin village turned global destination",
      type: "Beach town, diving & windsurfing hub"
    }
  },
  {
    id: "rasmohammed",
    gallery: [
      BASE + "assets/landmarks/sinai-rasmohammed.jpg",
      BASE + "assets/landmarks/sinai-rasmohammed-2.jpg",
      BASE + "assets/landmarks/sinai-rasmohammed-3.jpg",
      BASE + "assets/landmarks/sinai-rasmohammed-4.jpg"
    ],
    longDesc: [
      "محمية رأس محمد أقدم محمية طبيعية في مصر، أُعلنت سنة 1983 عند الطرف الجنوبي لسيناء حيث يلتقي خليجا السويس والعقبة. تضم المحمية شعاباً مرجانية من الأغنى في العالم، وبحيرات مالحة، وغابات مانجروف نادرة، وشقوقاً زلزالية، وتعد موطناً لمئات الأنواع من الأسماك والشعاب والطيور المهاجرة.",
      "يقصد الغواصون من كل العالم مواقعها الشهيرة مثل جدار القرش وحطام السفينة ثيسلجورم القريب منها، بينما يستمتع الزوار بالسباحة والغوص السطحي في مياهها الفيروزية ومشاهدة السلاحف البحرية. المحمية نموذج عالمي لحماية البيئة البحرية، وتلتزم فيها القوارب والزوار بقواعد صارمة للحفاظ على كنوزها الطبيعية."
    ],
    longDescEn: [
      "Ras Mohammed is Egypt's oldest nature reserve, declared in 1983 at Sinai's southern tip where the Gulfs of Suez and Aqaba meet. It holds some of the world's richest coral reefs, salt lakes, rare mangrove forests, and earthquake fissures, and is home to hundreds of species of fish, corals, and migratory birds.",
      "Divers from around the world flock to its famous sites such as Shark Reef and the nearby Thistlegorm wreck, while visitors enjoy swimming and snorkeling in its turquoise waters among sea turtles. The reserve is a global model for marine protection, with strict rules for boats and visitors to preserve its natural treasures."
    ],
    facts: {
      location: "الطرف الجنوبي لسيناء، جنوب شرم الشيخ",
      era: "أُعلنت محمية سنة 1983",
      type: "محمية بحرية وبرية"
    },
    factsEn: {
      location: "Southern tip of Sinai, south of Sharm El Sheikh",
      era: "Declared a reserve in 1983",
      type: "Marine & land nature reserve"
    }
  },
  {
    id: "ageeba",
    gallery: [
      BASE + "assets/landmarks/matrouh-ageeba.jpg",
      BASE + "assets/landmarks/matrouh-ageeba-2.jpg",
      BASE + "assets/landmarks/matrouh-ageeba-3.jpg"
    ],
    longDesc: [
      "شاطئ عجيبة من أجمل شواطئ مصر على البحر المتوسط، يقع غرب مدينة مرسى مطروح بنحو 24 كيلومتراً، وسُمي «عجيبة» لغرابة تكويناته الصخرية وكهوفه التي نحتتها الأمواج في الحجر الجيري عبر آلاف السنين. تحيط بالشاطئ منحدرات صخرية عالية على شكل هلال، ويُشاهد من فوقها منظر بانورامي يمزج بين درجات الأزرق والفيروزي.",
      "يتميز الشاطئ بمياهه الصافية ورماله البيضاء الناعمة، ويُعد مقصداً محبباً للسباحة والتصوير خاصة عند الغروب حين تتلون الصخور بألوان ذهبية. وبالقرب منه تقع كهوف عجيبة التي تدخلها الأمواج في مشهد طبيعي بديع، ويظل الشاطئ رمزاً لجمال ساحل مطروح البكر."
    ],
    longDescEn: [
      "Ageeba Beach is one of Egypt's most beautiful Mediterranean beaches, about 24 km west of Marsa Matrouh. It was named 'Ageeba' (The Wonder) for its strange rock formations and caves carved by waves into limestone over thousands of years. High crescent-shaped cliffs surround the beach, offering a panoramic view blending shades of blue and turquoise.",
      "The beach is known for its clear waters and soft white sands, a beloved spot for swimming and photography, especially at sunset when the rocks glow golden. Nearby lie the Ageeba caves where waves rush in a stunning natural scene, making the beach a symbol of Matrouh's pristine coast."
    ],
    facts: {
      location: "غرب مرسى مطروح بنحو 24 كم",
      era: "تكوينات طبيعية قديمة",
      type: "شاطئ وكهوف صخرية"
    },
    factsEn: {
      location: "About 24 km west of Marsa Matrouh",
      era: "Ancient natural formations",
      type: "Beach & rock caves"
    }
  },
  {
    id: "cleopatra",
    gallery: [
      BASE + "assets/landmarks/matrouh-cleopatra.jpg",
      BASE + "assets/landmarks/matrouh-cleopatra-2.jpg",
      BASE + "assets/landmarks/matrouh-cleopatra-3.jpg",
      BASE + "assets/landmarks/matrouh-cleopatra-4.jpg"
    ],
    longDesc: [
      "حمام كليوباترا صخرة ضخمة على شاطئ مرسى مطروح تشكلت طبيعياً على هيئة حمام سباحة صخري، تروي الأساطير أن الملكة كليوباترا كانت تستحم فيه أثناء إقامتها في المنطقة. تتجدد مياه الحمام باستمرار عبر فتحات في الصخور تدخل منها الأمواج، في مشهد فريد يجمع بين الأسطورة والطبيعة.",
      "يقع الحمام على بعد نحو 7 كيلومترات غرب المدينة، ويحيط به كورنيش وممشى سياحي ومطاعم، ويُعد من أشهر معالم مطروح التي يقصدها الزوار للسباحة والتصوير. أُقيم بالقرب منه تمثال للملكة كليوباترا، ويربطه كثيرون بزياراتها التاريخية للساحل الشمالي لمصر."
    ],
    longDescEn: [
      "Cleopatra's Bath is a huge rock on the Marsa Matrouh shore naturally shaped like a rock swimming pool, where legend says Queen Cleopatra used to bathe during her stays in the region. Its water is constantly renewed through openings in the rocks where waves flow in — a unique scene blending legend and nature.",
      "Located about 7 km west of the city, the bath is surrounded by a corniche, tourist promenade, and restaurants, and is among Matrouh's most famous landmarks for swimming and photography. A statue of Queen Cleopatra stands nearby, linking the site to her historic visits to Egypt's northern coast."
    ],
    facts: {
      location: "غرب مرسى مطروح بنحو 7 كم",
      era: "أسطورة من العصر البطلمي",
      type: "حمام صخري طبيعي على البحر"
    },
    factsEn: {
      location: "About 7 km west of Marsa Matrouh",
      era: "Legend from the Ptolemaic era",
      type: "Natural rock pool by the sea"
    }
  },
  {
    id: "siwa",
    gallery: [
      BASE + "assets/landmarks/matrouh-siwa.jpg",
      BASE + "assets/landmarks/matrouh-siwa-2.jpg",
      BASE + "assets/landmarks/matrouh-siwa-3.jpg",
      BASE + "assets/landmarks/matrouh-siwa-4.jpg"
    ],
    longDesc: [
      "واحة سيوة واحة أسطورية في قلب الصحراء الغربية قرب الحدود الليبية، عُرفت منذ القدم بواحة آمون التي زارها الإسكندر الأكبر سنة 331 قبل الميلاد ليستشير كهنة معبد الوحي. تحيط بها بحيرات مالحة زرقاء وبساتين نخيل وزيتون تنتج أجود التمور وزيت الزيتون، ويسكنها أهل سيوة الذين يتحدثون لغتهم الأمازيغية الخاصة ويحافظون على تراثهم الفريد.",
      "تضم الواحة عيوناً طبيعية شهيرة مثل عين كليوباترا التي تسبح فيها المياه العذبة منذ العصر الروماني، وجبل الموتى بمقابره الفرعونية الملونة، ومعبد آمون القديم. تشتهر سيوة أيضاً بملحها الوردي وحمامات الرمل العلاجية، وبأجوائها الهادئة التي تجعلها ملاذاً لعشاق الطبيعة والاسترخاء بعيداً عن صخب المدن."
    ],
    longDescEn: [
      "Siwa Oasis is a legendary oasis in the heart of the Western Desert near the Libyan border, known since antiquity as the Oasis of Amun, visited by Alexander the Great in 331 BC to consult the Oracle Temple's priests. Salt lakes, palm groves, and olive orchards producing the finest dates and olive oil surround it, inhabited by Siwans who speak their own Amazigh language and preserve their unique heritage.",
      "The oasis holds famous natural springs such as Cleopatra's Spring, flowing since Roman times, the Mountain of the Dead with its colorful Pharaonic tombs, and the ancient Temple of Amun. Siwa is also known for its pink salt, therapeutic sand baths, and tranquil atmosphere — a haven for nature lovers seeking calm far from city noise."
    ],
    facts: {
      location: "الصحراء الغربية، محافظة مطروح",
      era: "منذ العصر الفرعوني",
      type: "واحة طبيعية وتراث أمازيغي"
    },
    factsEn: {
      location: "Western Desert, Matrouh Governorate",
      era: "Since the Pharaonic era",
      type: "Natural oasis & Amazigh heritage"
    }
  },
  {
    id: "shali",
    gallery: [
      BASE + "assets/landmarks/matrouh-shali.jpg",
      BASE + "assets/landmarks/matrouh-shali-2.jpg",
      BASE + "assets/landmarks/matrouh-shali-3.jpg",
      BASE + "assets/landmarks/matrouh-shali-4.jpg"
    ],
    longDesc: [
      "قلعة شالي مدينة قديمة محصنة في قلب واحة سيوة، بُنيت في القرن الثالث عشر الميلادي من الطين والملح والطوب اللبن على تل صخري، لتكون حصناً يحمي أهل الواحة من الغزاة. كانت المدينة تضم بيوتاً من عدة طوابق ومسجداً قديماً بمئذنة فريدة على شكل مخروط، وسكنها أهل سيوة حتى أوائل القرن العشرين.",
      "تعرضت القلعة لأمطار غزيرة سنة 1926 أذابت أجزاء كبيرة منها فهجرها سكانها إلى المدينة الحديثة أسفل التل، وبقيت أطلالها شاهدة على عمارة الطين والملح العبقرية. تُعد شالي اليوم أبرز معالم سيوة، ويُشاهد من فوقها غروب ساحر فوق بساتين النخيل والبحيرات المالحة، وهي مسجلة ضمن التراث العالمي."
    ],
    longDescEn: [
      "Shali Fortress is an ancient fortified town in the heart of Siwa Oasis, built in the thirteenth century AD from mud, salt, and mudbrick atop a rocky hill to protect the oasis people from invaders. The town contained multi-story houses and an old mosque with a unique conical minaret, and was inhabited until the early twentieth century.",
      "Heavy rains in 1926 melted large parts of the fortress, prompting residents to move to the modern town below the hill. Its ruins remain a testament to ingenious mud-and-salt architecture. Today Shali is Siwa's most prominent landmark, offering magical sunsets over palm groves and salt lakes, and is listed as a World Heritage site."
    ],
    facts: {
      location: "قلب واحة سيوة، مطروح",
      era: "القرن الثالث عشر الميلادي",
      type: "مدينة محصنة من الطين والملح"
    },
    factsEn: {
      location: "Heart of Siwa Oasis, Matrouh",
      era: "13th century AD",
      type: "Fortified mud-and-salt town"
    }
  },
  {
    id: "wadihitan",
    gallery: [
      BASE + "assets/landmarks/fayoum-wadi-hitan.jpg",
      BASE + "assets/landmarks/fayoum-wadi-hitan-2.jpg",
      BASE + "assets/landmarks/fayoum-wadi-hitan-3.jpg",
      BASE + "assets/landmarks/fayoum-wadi-hitan-4.jpg"
    ],
    longDesc: [
      "وادي الحيتان وادٍ صحراوي في محمية وادي الريان بالفيوم كان قبل نحو 40 مليون سنة قاع بحر قديم، واليوم تنتشر على رماله الذهبية هياكل حفريات لحيتان بدائية مثل الباسيلوسورس والدورودون، وهي حيتان كانت لها أرجل خلفية صغيرة، ما يجعل الوادي أهم موقع في العالم يروي قصة انتقال الحيتان من الحياة على البر إلى الحياة في البحر. أُدرج الوادي في قائمة التراث العالمي لليونسكو سنة 2005.",
      "يسير الزوار في مسارات مجهزة بين الهياكل العظمية المحفوظة في أماكنها الطبيعية وبين تشكيلات صخرية نحتتها الرياح على هيئة قباب وأعمدة، ويضم الموقع متحفاً مفتوحاً يعرض هيكل حوت كاملاً وشرحاً لتاريخ المنطقة الجيولوجي. ويُعد الوادي أيضاً موطناً للثعالب الصحراوية والغزلان، ومقصداً مثالياً للتخييم ومراقبة النجوم في سماء صافية بعيداً عن أضواء المدن."
    ],
    longDescEn: [
      "Wadi El Hitan is a desert valley in Fayoum's Wadi El Rayan reserve that was the bed of an ancient sea some 40 million years ago. Today its golden sands hold fossil skeletons of primitive whales such as Basilosaurus and Dorudon — whales that still had small hind legs — making the valley the world's most important site telling the story of how whales moved from land to sea. It was inscribed as a UNESCO World Heritage site in 2005.",
      "Visitors walk prepared trails among skeletons preserved in their natural places and wind-carved rock formations shaped like domes and columns. The site includes an open-air museum displaying a complete whale skeleton and the area's geological history. The valley is also home to desert foxes and gazelles, and an ideal spot for camping and stargazing under clear skies far from city lights."
    ],
    facts: {
      location: "محمية وادي الريان، الفيوم",
      era: "حفريات عمرها 40 مليون سنة — تراث عالمي 2005",
      type: "محمية طبيعية وموقع حفريات"
    },
    factsEn: {
      location: "Wadi El Rayan Reserve, Fayoum",
      era: "40-million-year-old fossils — World Heritage 2005",
      type: "Nature reserve & fossil site"
    }
  },
  {
    id: "qarun",
    gallery: [
      BASE + "assets/landmarks/fayoum-lake-qarun.jpg",
      BASE + "assets/landmarks/fayoum-lake-qarun-2.jpg",
      BASE + "assets/landmarks/fayoum-lake-qarun-3.jpg",
      BASE + "assets/landmarks/fayoum-lake-qarun-4.jpg"
    ],
    longDesc: [
      "بحيرة قارون بحيرة طبيعية قديمة على الحافة الشمالية لواحة الفيوم، تُعد من أقدم البحيرات الطبيعية في العالم، وكانت في العصر الفرعوني مصدراً رئيسياً للأسماك ومقصداً لصيد الطيور، وما زالت حتى اليوم موطناً لأنواع كثيرة من الأسماك والطيور المهاجرة التي تأتيها شتاءً من أوروبا، مثل الفلامنجو والبجع والبط البري.",
      "على ضفاف البحيرة تنتشر قرى الصيادين وقواربهم الملونة، ويقصدها الزوار لرحلات القوارب عند الغروب وتذوق السمك الطازج في مطاعمها المطلة على الماء، ومراقبة الطيور بالمناظير. وتطل على البحيرة من ضفتها الجنوبية قرية تونس الفنية، فتجمع المنطقة بين متعة الطبيعة ومتعة الفن في مشهد واحد."
    ],
    longDescEn: [
      "Lake Qarun is an ancient natural lake on the northern edge of Fayoum Oasis, considered one of the oldest natural lakes in the world. In Pharaonic times it was a major source of fish and a destination for bird hunting, and it remains today a habitat for many fish species and migratory birds arriving in winter from Europe, such as flamingos, pelicans and wild ducks.",
      "Fishing villages and their colorful boats line the lake's shores. Visitors come for sunset boat trips, fresh fish in its waterfront restaurants, and birdwatching with binoculars. From its southern shore the artistic Tunis Village overlooks the lake, blending the pleasures of nature and art in a single scene."
    ],
    facts: {
      location: "شمال واحة الفيوم",
      era: "بحيرة طبيعية منذ آلاف السنين",
      type: "بحيرة طبيعية ومحمية طيور"
    },
    factsEn: {
      location: "North of Fayoum Oasis",
      era: "Natural lake for thousands of years",
      type: "Natural lake & bird reserve"
    }
  },
  {
    id: "rayan",
    gallery: [
      BASE + "assets/landmarks/fayoum-wadi-rayan.jpg",
      BASE + "assets/landmarks/fayoum-wadi-rayan-2.jpg",
      BASE + "assets/landmarks/fayoum-wadi-rayan-3.jpg",
      BASE + "assets/landmarks/fayoum-wadi-rayan-4.jpg"
    ],
    longDesc: [
      "شلالات وادي الريان ظاهرة نادرة في قلب الصحراء المصرية: مياه تنحدر على صخور رملية بين بحيرتين داخل محمية وادي الريان الطبيعية بالفيوم، مكوّنة شلالات صغيرة متدرجة تحيط بها نباتات برية وكثبان رملية ذهبية. نشأت البحيرتان من مياه الصرف الزراعي القادمة من الواحة، فتحولتا مع الشلالات إلى نظام بيئي فريد في الصحراء.",
      "تضم المحمية أيضاً جبل المدورة الذي يطل على البحيرة العليا بمنظر بانورامي ساحر، وبحيرة سحرية تتغير ألوانها مع ضوء الشمس، ومواقع أثرية وحفريات بحرية قديمة. يقصد الزوار المنطقة للتزحلق على الرمال والتخييم ومراقبة الغزلان والثعالب، والاستمتاع بصوت الماء الجاري في قلب الصحراء الصامتة."
    ],
    longDescEn: [
      "The Wadi El Rayan Waterfalls are a rare sight in the heart of the Egyptian desert: water cascading over sandstone rocks between two lakes inside Fayoum's Wadi El Rayan nature reserve, forming small stepped falls surrounded by wild plants and golden dunes. The two lakes formed from agricultural drainage water coming from the oasis, and together with the falls became a unique desert ecosystem.",
      "The reserve also holds the Mudawara mountain overlooking the upper lake with a magical panoramic view, a magic lake whose colors change with the sunlight, and archaeological sites with ancient marine fossils. Visitors come for sandboarding, camping, watching gazelles and foxes, and enjoying the sound of running water in the silent desert."
    ],
    facts: {
      location: "محمية وادي الريان، الفيوم",
      era: "محمية طبيعية منذ 1989",
      type: "شلالات وبحيرات صحراوية"
    },
    factsEn: {
      location: "Wadi El Rayan Reserve, Fayoum",
      era: "Nature reserve since 1989",
      type: "Desert waterfalls & lakes"
    }
  },
  {
    id: "tunis",
    gallery: [
      BASE + "assets/landmarks/fayoum-tunis-village.jpg",
      BASE + "assets/landmarks/fayoum-tunis-village-2.jpg",
      BASE + "assets/landmarks/fayoum-tunis-village-3.jpg",
      BASE + "assets/landmarks/fayoum-tunis-village-4.jpg"
    ],
    longDesc: [
      "قرية تونس قرية ريفية هادئة على الضفة الجنوبية لبحيرة قارون بالفيوم، تحولت منذ السبعينيات إلى عاصمة للفخار اليدوي في مصر حين أسس الخزاف السويسري إيفلين بوريه مدرسة للخزف علّمت أطفال القرية فن تشكيل الطين، فنشأ جيل كامل من الخزافين المهرة. تنتشر في أزقة القرية الترابية ورش ومعارض صغيرة تعرض أواني مزججة بألوان مستوحاة من البحيرة والواحة.",
      "يقصد الزوار القرية لتجربة تشكيل قطعة فخارية بأيديهم على عجلة الخزاف، والتجول بين بيوتها الطينية المزينة بالرسوم، والإقامة في بيوت ريفية بسيطة تطل على البحيرة. تستضيف القرية مهرجاناً سنوياً للخزف يجمع فناني مصر والعالم، وتُعد نموذجاً ملهماً لتنمية ريفية قائمة على الفن والحرفة."
    ],
    longDescEn: [
      "Tunis Village is a quiet rural village on the southern shore of Lake Qarun in Fayoum that became Egypt's handmade pottery capital in the 1970s, when Swiss potter Evelyne Porret founded a pottery school teaching the village children the art of clay, raising a whole generation of skilled potters. Small workshops and galleries line its earthy lanes, displaying glazed vessels in colors inspired by the lake and the oasis.",
      "Visitors come to try shaping a piece of pottery with their own hands on the potter's wheel, stroll among its painted mud-brick houses, and stay in simple rural homes overlooking the lake. The village hosts an annual pottery festival bringing together artists from Egypt and the world, and stands as an inspiring model of rural development built on art and craft."
    ],
    facts: {
      location: "الضفة الجنوبية لبحيرة قارون، الفيوم",
      era: "مدرسة الخزف منذ السبعينيات",
      type: "قرية فخار وفنون ريفية"
    },
    factsEn: {
      location: "Southern shore of Lake Qarun, Fayoum",
      era: "Pottery school since the 1970s",
      type: "Pottery & rural arts village"
    }
  }
];
