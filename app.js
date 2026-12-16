
const CITIES = [
    {
        id: 'tangier',
        lat: 35.7595, lon: -5.8340,
        seasonalTemp: '18°C',
        seasonalDesc: { ar: 'نسيم بحري معتدل (تقدير موسمي)', fr: 'Brise marine douce (estimation saisonnière)', en: 'Mild sea breeze (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Tangier_harbour_and_medina.jpg/800px-Tangier_harbour_and_medina.jpg', caption: 'طنجة — الواجهة البحرية' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Cape_Spartel_lighthouse_Morocco.jpg/800px-Cape_Spartel_lighthouse_Morocco.jpg', caption: 'رأس سبارتل — طنجة' }
        ],
        i18n: {
            ar: { name: 'طنجة', region: 'طنجة تطوان الحسيمة', atmosphere: 'جو بحري مفعم بالحياة عند التقاء البحر الأبيض المتوسط بالمحيط الأطلسي، مع إطلالات مفتوحة وكورنيش حيوي وأزقة تاريخية.', landmarks: ['كورنيش طنجة والواجهة البحرية', 'القصبة والمدينة العتيقة', 'رأس سبارتل والمغارات الساحلية'], tip: 'مناسبة للتمشي البحري والغروب؛ يُستحسن أخذ سترة خفيفة مساءً.' },
            fr: { name: 'Tanger', region: 'Tanger-Tétouan-Al Hoceïma', atmosphere: 'Ambiance maritime vivante où se rencontrent Méditerranée et Atlantique, entre corniche animée et ruelles historiques.', landmarks: ['Corniche et front de mer', 'La Kasbah et la médina', 'Cap Spartel et grottes côtières'], tip: 'Idéale pour les balades en bord de mer ; prévoyez une veste légère le soir.' },
            en: { name: 'Tangier', region: 'Tangier-Tetouan-Al Hoceima', atmosphere: 'Vibrant coastal mood where the Mediterranean meets the Atlantic, pairing lively waterfronts with historic quarters.', landmarks: ['Tangier Corniche & Waterfront', 'The Kasbah & Old Medina', 'Cape Spartel & Coastal Caves'], tip: 'Great for seaside walks and sunsets; bring a light layer for breezy evenings.' }
        }
    },
    {
        id: 'tetouan',
        lat: 35.5889, lon: -5.3626,
        seasonalTemp: '18°C',
        seasonalDesc: { ar: 'أجواء متوسطية معتدلة (تقدير موسمي)', fr: 'Climat méditerranéen doux (estimation saisonnière)', en: 'Mild Mediterranean weather (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Medina_of_Tetouan.jpg/800px-Medina_of_Tetouan.jpg', caption: 'تطوان — المدينة العتيقة' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Place_Hassan_II_Tetouan.jpg/800px-Place_Hassan_II_Tetouan.jpg', caption: 'ساحة الحسن الثاني — تطوان' }
        ],
        i18n: {
            ar: { name: 'تطوان', region: 'طنجة تطوان الحسيمة', atmosphere: 'أجواء هادئة ومميزة تحت سفح جبل درسة وبالقرب من الساحل المتوسطي، مع عمارة بيضاء وساحات واسعة.', landmarks: ['المدينة العتيقة بتطوان', 'ساحة الحسن الثاني والفضاءات المركزية', 'السواحل المجاورة (مرتيل والمضيق)'], tip: 'مناسبة لاكتشاف التراث المعماري والجمع بين المدينة والسواحل الشمالية.' },
            fr: { name: 'Tétouan', region: 'Tanger-Tétouan-Al Hoceïma', atmosphere: 'Atmosphère paisible au pied du Jbel Dersa et près de la Méditerranée, aux façades claires.', landmarks: ['Médina de Tétouan', 'Place Hassan II', 'Littoral voisin (Martil, M’diq)'], tip: 'Parfaite pour flâner dans la médina et rejoindre les plages du nord.' },
            en: { name: 'Tetouan', region: 'Tangier-Tetouan-Al Hoceima', atmosphere: 'Calm, distinctive setting below Jbel Dersa near the Mediterranean with bright architecture.', landmarks: ['Old Medina of Tetouan', 'Hassan II Square', 'Nearby Northern Beaches (Martil, M’diq)'], tip: 'Ideal for exploring historic alleys and pairing city walks with northern beaches.' }
        }
    },
    {
        id: 'chefchaouen',
        lat: 35.1688, lon: -5.2636,
        seasonalTemp: '16°C',
        seasonalDesc: { ar: 'هواء جبلي نقي (تقدير موسمي)', fr: 'Air de montagne frais (estimation saisonnière)', en: 'Crisp mountain air (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Chefchaouen%2C_Morocco.jpg/800px-Chefchaouen%2C_Morocco.jpg', caption: 'شفشاون — الأزقة الزرقاء' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Outa_el_Hammam_square%2C_Chefchaouen.jpg/800px-Outa_el_Hammam_square%2C_Chefchaouen.jpg', caption: 'ساحة وطاء الحمام' }
        ],
        i18n: {
            ar: { name: 'شفشاون', region: 'طنجة تطوان الحسيمة', atmosphere: 'جو جبلي هادئ وسط جبال الريف تكتسي فيه الأزقة والدرجات درجات الأزرق مع هواء منعش.', landmarks: ['أزقة المدينة الزرقاء', 'ساحة وطاء الحمام والقصبة', 'المسالك والينابيع الجبلية القريبة'], tip: 'الأحذية المريحة أساسية بسبب المنحدرات والسلالم؛ الصباح الباكر هادئ جداً.' },
            fr: { name: 'Chefchaouen', region: 'Tanger-Tétouan-Al Hoceïma', atmosphere: 'Ambiance montagnarde apaisée dans le Rif, célèbre pour ses ruelles bleues et son air pur.', landmarks: ['Ruelles bleues de la médina', 'Place Outa el Hammam et Kasbah', 'Sentiers et sources de montagne'], tip: 'Prévoyez des chaussures confortables pour les pentes ; le matin est très paisible.' },
            en: { name: 'Chefchaouen', region: 'Tangier-Tetouan-Al Hoceima', atmosphere: 'Tranquil Rif mountain setting famed for blue-washed lanes and fresh highland air.', landmarks: ['Blue-washed Medina Alleys', 'Outa el Hammam Square & Kasbah', 'Nearby Mountain Trails & Springs'], tip: 'Comfortable walking shoes are essential for steps and slopes; mornings are serene.' }
        }
    },
    {
        id: 'alhoceima',
        lat: 35.2517, lon: -3.9372,
        seasonalTemp: '19°C',
        seasonalDesc: { ar: 'ساحل متوسطي مشرق (تقدير موسمي)', fr: 'Littoral méditerranéen lumineux (estimation saisonnière)', en: 'Bright Mediterranean coast (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Al_Hoceima_bay.jpg/800px-Al_Hoceima_bay.jpg', caption: 'خليج الحسيمة' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Quemado_beach_Al_Hoceima.jpg/800px-Quemado_beach_Al_Hoceima.jpg', caption: 'شاطئ كيمادو — الحسيمة' }
        ],
        i18n: {
            ar: { name: 'الحسيمة', region: 'طنجة تطوان الحسيمة', atmosphere: 'جو بحري متوسطي خلاب يجمع بين الخلجان الصخرية والرمال والمرتفعات المطلة على البحر.', landmarks: ['خليج الحسيمة وشاطئ كيمادو', 'المطلات الساحلية والمرسى', 'المتنزهات والخلجان القريبة'], tip: 'مناسبة لمحبي الطبيعة الساحلية والهدوء؛ احرص على حماية نفسك من الشمس.' },
            fr: { name: 'Al Hoceïma', region: 'Tanger-Tétouan-Al Hoceïma', atmosphere: 'Cadre méditerranéen remarquable mêlant criques, plages et belvédères sur la mer.', landmarks: ['Baie d’Al Hoceïma et plage Quemado', 'Belvédères côtiers et port', 'Criques et espaces naturels'], tip: 'Idéale pour les paysages côtiers et le calme ; prévoyez une protection solaire.' },
            en: { name: 'Al Hoceima', region: 'Tangier-Tetouan-Al Hoceima', atmosphere: 'Scenic Mediterranean bay combining coves, beaches, and coastal viewpoints.', landmarks: ['Al Hoceima Bay & Quemado Beach', 'Coastal Overlooks & Marina', 'Nearby Coves & Natural Spots'], tip: 'Great for coastal scenery and relaxed stays; bring sun protection.' }
        }
    },
    {
        id: 'rabat',
        lat: 34.0209, lon: -6.8416,
        seasonalTemp: '19°C',
        seasonalDesc: { ar: 'مناخ أطلسي معتدل (تقدير موسمي)', fr: 'Climat atlantique tempéré (estimation saisonnière)', en: 'Temperate Atlantic climate (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Kasbah_of_the_Udayas%2C_Rabat.jpg/800px-Kasbah_of_the_Udayas%2C_Rabat.jpg', caption: 'قصبة الوداية — الرباط' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Hassan_Tower_Rabat.jpg/800px-Hassan_Tower_Rabat.jpg', caption: 'صومعة حسان — الرباط' }
        ],
        i18n: {
            ar: { name: 'الرباط', region: 'الرباط سلا القنيطرة', atmosphere: 'جو متوازن وهادئ يجمع بين النسيم الأطلسي، مصب أبي رقراق، والفضاءات التاريخية والحدائق.', landmarks: ['قصبة الوداية والحدائق الأندلسية', 'صومعة حسان وضريح محمد الخامس', 'كورنيش أبي رقراق والواجهة البحرية'], tip: 'مدينة مريحة للمشي والتنقل؛ الصباح مناسب جداً للقصبة والمآثر.' },
            fr: { name: 'Rabat', region: 'Rabat-Salé-Kénitra', atmosphere: 'Cadre apaisé mêlant brise atlantique, estuaire du Bouregreg et sites historiques.', landmarks: ['Kasbah des Oudayas et jardins', 'Tour Hassan et Mausolée', 'Corniche et rives du Bouregreg'], tip: 'Agréable à pied ; privilégiez le matin pour la Kasbah et les monuments.' },
            en: { name: 'Rabat', region: 'Rabat-Sale-Kenitra', atmosphere: 'Balanced, calm setting blending Atlantic breezes, the Bouregreg estuary, and historic sites.', landmarks: ['Kasbah of the Udayas & Gardens', 'Hassan Tower & Mausoleum', 'Bouregreg Riverfront & Coast'], tip: 'Walkable and relaxed; morning hours are ideal for the kasbah and monuments.' }
        }
    },
    {
        id: 'casablanca',
        lat: 33.5731, lon: -7.5898,
        seasonalTemp: '19°C',
        seasonalDesc: { ar: 'نسيم ساحلي معتدل (تقدير موسمي)', fr: 'Brise côtière douce (estimation saisonnière)', en: 'Mild coastal breeze (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Hassan_II_Mosque_Casablanca.jpg/800px-Hassan_II_Mosque_Casablanca.jpg', caption: 'مسجد الحسن الثاني — الدار البيضاء' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Casablanca_Corniche.jpg/800px-Casablanca_Corniche.jpg', caption: 'كورنيش الدار البيضاء' }
        ],
        i18n: {
            ar: { name: 'الدار البيضاء', region: 'الدار البيضاء سطات', atmosphere: 'حركية حضرية كبرى على المحيط الأطلسي تجمع بين الأحياء الحديثة، الواجهة البحرية، والتراث المعماري.', landmarks: ['مسجد الحسن الثاني المطل على الأطلسي', 'الكورنيش والواجهة البحرية', 'الأحياء التاريخية والحديثة'], tip: 'مدينة واسعة؛ نظم تنقلاتك مسبقاً حسب المسافات وأوقات الذروة.' },
            fr: { name: 'Casablanca', region: 'Casablanca-Settat', atmosphere: 'Grande ville atlantique alliant dynamisme urbain, front de mer et patrimoine.', landmarks: ['Mosquée Hassan II face à l’océan', 'Corniche et littoral', 'Quartiers historiques et modernes'], tip: 'Ville étendue ; planifiez vos déplacements selon les distances et heures de pointe.' },
            en: { name: 'Casablanca', region: 'Casablanca-Settat', atmosphere: 'Bustling Atlantic city combining modern districts, oceanfront promenades, and heritage.', landmarks: ['Hassan II Mosque by the Ocean', 'Coastal Corniche', 'Historic & Modern Districts'], tip: 'Spread out across districts; plan transit times around distances and peak hours.' }
        }
    },
    {
        id: 'eljadida',
        lat: 33.2316, lon: -8.5007,
        seasonalTemp: '19°C',
        seasonalDesc: { ar: 'نسيم أطلسي لطيف (تقدير موسمي)', fr: 'Brise atlantique douce (estimation saisonnière)', en: 'Gentle Atlantic breeze (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Portuguese_Cistern_El_Jadida.jpg/800px-Portuguese_Cistern_El_Jadida.jpg', caption: 'الصهريج البرتغالي — الجديدة' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Mazagan_ramparts_El_Jadida.jpg/800px-Mazagan_ramparts_El_Jadida.jpg', caption: 'أسوار الجديدة الساحلية' }
        ],
        i18n: {
            ar: { name: 'الجديدة وأزمور', region: 'الدار البيضاء سطات', atmosphere: 'جو ساحلي هادئ يجمع بين الأسوار البحرية والذاكرة التاريخية على الساحل الأطلسي.', landmarks: ['الحي التاريخي والأسوار الساحلية بالجديدة', 'الصهريج التاريخي', 'مدينة أزمور المجاورة على نهر أم الربيع'], tip: 'مناسبة لرحلة يومية هادئة تجمع بين التاريخ والنسيم البحري.' },
            fr: { name: 'El Jadida & Azemmour', region: 'Casablanca-Settat', atmosphere: 'Ambiance côtière paisible mêlant remparts maritimes et histoire atlantique.', landmarks: ['Quartier historique et remparts d’El Jadida', 'Citerne historique', 'Azemmour près de l’Oum Er-Rbia'], tip: 'Idéale pour une escapade mêlant patrimoine et brise océanique.' },
            en: { name: 'El Jadida & Azemmour', region: 'Casablanca-Settat', atmosphere: 'Relaxed coastal mood blending sea ramparts and Atlantic heritage.', landmarks: ['Historic Quarter & Sea Ramparts', 'Historic Cistern', 'Nearby Azemmour by Oum Er-Rbia'], tip: 'Great for a calm day trip pairing coastal air with historic sites.' }
        }
    },
    {
        id: 'fes',
        lat: 34.0181, lon: -5.0078,
        seasonalTemp: '17°C',
        seasonalDesc: { ar: 'جو قاري معتدل (تقدير موسمي)', fr: 'Climat continental doux (estimation saisonnière)', en: 'Mild inland climate (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Bab_Bou_Jeloud%2C_Fes.jpg/800px-Bab_Bou_Jeloud%2C_Fes.jpg', caption: 'باب بوجلود — فاس' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Chouara_Tannery_Fes.jpg/800px-Chouara_Tannery_Fes.jpg', caption: 'دباغة الجلود التقليدية — فاس' }
        ],
        i18n: {
            ar: { name: 'فاس', region: 'فاس مكناس', atmosphere: 'أجواء تراثية عريقة داخل المدينة العتيقة مع أزقة ضيقة وحرف يدوية تقليدية وعمارة تاريخية.', landmarks: ['فاس البالي وباب بوجلود', 'المدارس والأسواق الحرفية', 'دباغة الجلود التقليدية'], tip: 'المدينة العتيقة متشابكة؛ حدد نقاط التقاء واضحة قبل الدخول في الأزقة.' },
            fr: { name: 'Fès', region: 'Fès-Meknès', atmosphere: 'Atmosphère patrimoniale profonde dans une médina historique riche en métiers d’art.', landmarks: ['Fès el-Bali et Bab Bou Jeloud', 'Médersas et souks artisanaux', 'Tanneries traditionnelles'], tip: 'La médina est dense ; repérez les portes principales avant d’explorer.' },
            en: { name: 'Fes', region: 'Fes-Meknes', atmosphere: 'Deep heritage atmosphere inside a historic medina renowned for traditional crafts.', landmarks: ['Fes el-Bali & Bab Bou Jeloud', 'Madrasas & Craft Souks', 'Traditional Leather Tanneries'], tip: 'The old medina has winding lanes; note key gates before heading in.' }
        }
    },
    {
        id: 'meknes',
        lat: 33.8935, lon: -5.5473,
        seasonalTemp: '18°C',
        seasonalDesc: { ar: 'مناخ معتدل (تقدير موسمي)', fr: 'Climat tempéré (estimation saisonnière)', en: 'Temperate climate (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Bab_Mansour_Meknes.jpg/800px-Bab_Mansour_Meknes.jpg', caption: 'باب المنصور — مكناس' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Heri_es-Souani_Meknes.jpg/800px-Heri_es-Souani_Meknes.jpg', caption: 'هري السواني — مكناس' }
        ],
        i18n: {
            ar: { name: 'مكناس', region: 'فاس مكناس', atmosphere: 'طابع تاريخي هادئ نسبياً يبرز في أبوابه الضخمة وساحاته المفتوحة وامتداده الفلاحي.', landmarks: ['باب المنصور وساحة الهديم', 'هري السواني والأسوار التاريخية', 'المدينة العتيقة بمكناس'], tip: 'مناسبة لجولة تاريخية هادئة؛ يسهل ربطها بزيارة فاس أو المواقع المجاورة.' },
            fr: { name: 'Meknès', region: 'Fès-Meknès', atmosphere: 'Atmosphère historique apaisée marquée par des portes monumentales et grandes places.', landmarks: ['Bab Mansour et place El Hedim', 'Heri es-Souani et remparts', 'Médina de Meknès'], tip: 'Idéale pour une visite historique tranquille à proximité de Fès.' },
            en: { name: 'Meknes', region: 'Fes-Meknes', atmosphere: 'Unrushed historic mood highlighted by grand gates, open squares, and surrounding plains.', landmarks: ['Bab Mansour & El Hedim Square', 'Heri es-Souani & Historic Walls', 'Meknes Old Medina'], tip: 'Great for a calm heritage visit near Fes.' }
        }
    },
    {
        id: 'ifrane',
        lat: 33.5228, lon: -5.1106,
        seasonalTemp: '13°C',
        seasonalDesc: { ar: 'مناخ جبلي بارد نسبياً (تقدير موسمي)', fr: 'Climat montagnard frais (estimation saisonnière)', en: 'Cool mountain climate (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Ifrane_lion_stone.jpg/800px-Ifrane_lion_stone.jpg', caption: 'إفران — وسط المدينة' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Cedar_forest_Ifrane_Morocco.jpg/800px-Cedar_forest_Ifrane_Morocco.jpg', caption: 'غابات الأرز قرب إفران' }
        ],
        i18n: {
            ar: { name: 'إفران', region: 'فاس مكناس', atmosphere: 'جو جبلي نقي ومنعش وسط الأطلس المتوسط مع شوارع منظمة وغابات أرز قريبة.', landmarks: ['وسط مدينة إفران والحدائق', 'غابات الأرز في الأطلس المتوسط', 'البحيرات والمنتزهات الطبيعية القريبة'], tip: 'الطقس أبرد من السواحل؛ خذ ملابس دافئة حتى في الفصول المعتدلة.' },
            fr: { name: 'Ifrane', region: 'Fès-Meknès', atmosphere: 'Air de montagne pur dans le Moyen Atlas, avec avenues soignées et forêts de cèdres.', landmarks: ['Centre d’Ifrane et parcs', 'Forêts de cèdres du Moyen Atlas', 'Lacs et sites naturels proches'], tip: 'Plus frais que sur la côte ; prévoyez des vêtements chauds.' },
            en: { name: 'Ifrane', region: 'Fes-Meknes', atmosphere: 'Crisp Middle Atlas highland air with tidy avenues and nearby cedar forests.', landmarks: ['Ifrane Town Center & Parks', 'Middle Atlas Cedar Forests', 'Nearby Lakes & Nature Spots'], tip: 'Cooler than coastal cities; bring warm layers even in mild seasons.' }
        }
    },
    {
        id: 'benimellal',
        lat: 32.3373, lon: -6.3498,
        seasonalTemp: '20°C',
        seasonalDesc: { ar: 'نسيم جبلي وسهلي (تقدير موسمي)', fr: 'Brise de piémont douce (estimation saisonnière)', en: 'Mild foothill breeze (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Ain_Asserdoun_Beni_Mellal.jpg/800px-Ain_Asserdoun_Beni_Mellal.jpg', caption: 'عين أسردون — بني ملال' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Beni_Mellal_Atlas_view.jpg/800px-Beni_Mellal_Atlas_view.jpg', caption: 'إطلالة الأطلس — بني ملال' }
        ],
        i18n: {
            ar: { name: 'بني ملال وعين أسردون', region: 'بني ملال خنيفرة', atmosphere: 'جو منعش عند سفح الأطلس المتوسط يجمع بين الخضرة والعيون المائية والامتداد السهلي.', landmarks: ['عين أسردون والقصبة المطلة', 'الحدائق والفضاءات الخضراء', 'المرتفعات والينابيع المجاورة'], tip: 'مناسبة للراحة وسط الطبيعة والهواء المنعش؛ احمل حذاءً مريحاً للمشي.' },
            fr: { name: 'Béni Mellal & Aïn Asserdoun', region: 'Béni Mellal-Khénifra', atmosphere: 'Cadre frais au pied du Moyen Atlas entre sources, jardins et plaines.', landmarks: ['Aïn Asserdoun et kasbah panoramique', 'Jardins et espaces verts', 'Sources et reliefs voisins'], tip: 'Agréable pour la nature et la fraîcheur ; prévoyez de bonnes chaussures.' },
            en: { name: 'Beni Mellal & Ain Asserdoun', region: 'Beni Mellal-Khenifra', atmosphere: 'Refreshing foothill setting below the Middle Atlas with springs, gardens, and plains.', landmarks: ['Ain Asserdoun & Overlooking Kasbah', 'Parks & Green Spaces', 'Nearby Springs & Hills'], tip: 'Great for nature and fresh air; wear comfortable walking shoes.' }
        }
    },
    {
        id: 'marrakech',
        lat: 31.6295, lon: -7.9811,
        seasonalTemp: '22°C',
        seasonalDesc: { ar: 'شمس ودفء نهاراً (تقدير موسمي)', fr: 'Ensoleillé en journée (estimation saisonnière)', en: 'Sunny daytime weather (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Koutoubia_Mosque_Marrakech.jpg/800px-Koutoubia_Mosque_Marrakech.jpg', caption: 'مسجد الكتبية — مراكش' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Jemaa_el-Fnaa_Marrakech.jpg/800px-Jemaa_el-Fnaa_Marrakech.jpg', caption: 'ساحة جامع الفنا — مراكش' }
        ],
        i18n: {
            ar: { name: 'مراكش', region: 'مراكش آسفي', atmosphere: 'جو مشمس وحيوي يجمع بين الساحات المفتوحة، الأسواق النابضة بالحياة، والحدائق والقصور.', landmarks: ['ساحة جامع الفنا والمدينة العتيقة', 'صومعة ومسجد الكتبية', 'الحدائق والمعالم التاريخية'], tip: 'اتفق على الأسعار مسبقاً في الأسواق والخدمات، واشرب الماء بانتظام نهاراً.' },
            fr: { name: 'Marrakech', region: 'Marrakech-Safi', atmosphere: 'Ambiance ensoleillée et animée entre places, souks vivants et jardins.', landmarks: ['Place Jemaa el-Fna et médina', 'Mosquée de la Koutoubia', 'Jardins historiques'], tip: 'Confirmez les tarifs à l’avance et hydratez-vous régulièrement en journée.' },
            en: { name: 'Marrakech', region: 'Marrakech-Safi', atmosphere: 'Sunny, lively setting blending open squares, active souks, and gardens.', landmarks: ['Jemaa el-Fna Square & Medina', 'Koutoubia Mosque', 'Historic Gardens'], tip: 'Confirm prices upfront and stay hydrated during sunny hours.' }
        }
    },
    {
        id: 'essaouira',
        lat: 31.5085, lon: -9.7595,
        seasonalTemp: '19°C',
        seasonalDesc: { ar: 'نسيم أطلسي منعش (تقدير موسمي)', fr: 'Brise atlantique fraîche (estimation saisonnière)', en: 'Fresh Atlantic breeze (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Essaouira_port%2C_Morocco.jpg/800px-Essaouira_port%2C_Morocco.jpg', caption: 'ميناء الصويرة' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Skala_de_la_Ville_Essaouira.jpg/800px-Skala_de_la_Ville_Essaouira.jpg', caption: 'أسوار الصقالة — الصويرة' }
        ],
        i18n: {
            ar: { name: 'الصويرة', region: 'مراكش آسفي', atmosphere: 'جو ساحلي منعش على المحيط الأطلسي يتميز بالنسيم البحري والأسوار والميناء والمدينة العتيقة.', landmarks: ['ميناء الصويرة والأسوار البحرية', 'المدينة العتيقة والسقالة', 'الشاطئ والواجهة الأطلسية'], tip: 'قد تكون الرياح قوية في بعض الأيام؛ يُستحسن حمل سترة واقية من الرياح.' },
            fr: { name: 'Essaouira', region: 'Marrakech-Safi', atmosphere: 'Ambiance côtière fraîche avec remparts, port et médina face à l’Atlantique.', landmarks: ['Port et remparts d’Essaouira', 'Médina et Skala', 'Plage atlantique'], tip: 'Le vent peut être fort selon les jours ; emportez un coupe-vent.' },
            en: { name: 'Essaouira', region: 'Marrakech-Safi', atmosphere: 'Refreshing Atlantic coastal mood with sea breezes, ramparts, and harbor.', landmarks: ['Essaouira Harbor & Ramparts', 'Old Medina & Skala', 'Atlantic Beachfront'], tip: 'Winds can pick up on certain days; pack a windbreaker.' }
        }
    },
    {
        id: 'agadir',
        lat: 30.4278, lon: -9.5981,
        seasonalTemp: '21°C',
        seasonalDesc: { ar: 'مناخ ساحلي معتدل (تقدير موسمي)', fr: 'Climat côtier doux (estimation saisonnière)', en: 'Mild coastal weather (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Agadir_beach_promenade.jpg/800px-Agadir_beach_promenade.jpg', caption: 'كورنيش وشاطئ أكادير' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Agadir_Oufella_ruins.jpg/800px-Agadir_Oufella_ruins.jpg', caption: 'أكادير أوفلا' }
        ],
        i18n: {
            ar: { name: 'أكادير', region: 'سوس ماسة', atmosphere: 'جو ساحلي لطيف ومعتدل مع شاطئ ممتد وكورنيش بحري وإطلالة مرتفعة على الخليج.', landmarks: ['شاطئ أكادير والكورنيش', 'مرتفع أكادير أوفلا', 'الأسواق المحلية والرحلات القريبة'], tip: 'مناسبة للاستجمام والأنشطة الساحلية؛ احرص على حماية البشرة من الشمس.' },
            fr: { name: 'Agadir', region: 'Souss-Massa', atmosphere: 'Climat côtier agréable avec longue plage, promenade et vue sur la baie.', landmarks: ['Plage et corniche d’Agadir', 'Colline d’Agadir Oufella', 'Marchés locaux'], tip: 'Idéale pour la détente en bord de mer ; pensez à la protection solaire.' },
            en: { name: 'Agadir', region: 'Souss-Massa', atmosphere: 'Pleasant coastal climate with a wide beach, seafront walk, and bay views.', landmarks: ['Agadir Beach & Promenade', 'Agadir Oufella Overlook', 'Local Markets'], tip: 'Great for relaxed coastal stays; bring sun protection.' }
        }
    },
    {
        id: 'taroudant',
        lat: 30.4706, lon: -8.8770,
        seasonalTemp: '22°C',
        seasonalDesc: { ar: 'دفء سهل سوس (تقدير موسمي)', fr: 'Douceur du Souss (estimation saisonnière)', en: 'Warm Souss valley air (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Taroudant_ramparts_Morocco.jpg/800px-Taroudant_ramparts_Morocco.jpg', caption: 'أسوار تارودانت التاريخية' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Taroudant_medina_gate.jpg/800px-Taroudant_medina_gate.jpg', caption: 'أبواب المدينة — تارودانت' }
        ],
        i18n: {
            ar: { name: 'تارودانت', region: 'سوس ماسة', atmosphere: 'جو هادئ وتقليدي وسط سهل سوس تحيط به الأسوار الترابية وتظهر في الأفق جبال الأطلس.', landmarks: ['الأسوار التاريخية وأبواب تارودانت', 'الساحات والأسواق التقليدية', 'واحات وسهول سوس المحيطة'], tip: 'مناسبة لمحبي الطابع التقليدي والهدوء؛ يُفضل التجوال صباحاً أو قبيل الغروب.' },
            fr: { name: 'Taroudant', region: 'Souss-Massa', atmosphere: 'Atmosphère traditionnelle et calme dans la plaine du Souss entourée de remparts.', landmarks: ['Remparts historiques et portes', 'Places et souks traditionnels', 'Plaine et oasis du Souss'], tip: 'Idéale pour le calme et le patrimoine ; privilégiez le matin ou la fin d’après-midi.' },
            en: { name: 'Taroudant', region: 'Souss-Massa', atmosphere: 'Traditional, calm setting in the Souss valley ringed by historic walls.', landmarks: ['Historic Ramparts & Gates', 'Traditional Squares & Souks', 'Surrounding Souss Plains'], tip: 'Great for traditional character and quiet walks; visit in morning or late afternoon.' }
        }
    },
    {
        id: 'tiznit',
        lat: 29.6974, lon: -9.7316,
        seasonalTemp: '21°C',
        seasonalDesc: { ar: 'مناخ جنوبي معتدل (تقدير موسمي)', fr: 'Climat sudiste doux (estimation saisonnière)', en: 'Mild southern climate (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Tiznit_ramparts_Morocco.jpg/800px-Tiznit_ramparts_Morocco.jpg', caption: 'أسوار تيزنيت' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Legzira_arch_Morocco.jpg/800px-Legzira_arch_Morocco.jpg', caption: 'الساحل الأطلسي قرب تيزنيت وسيدي إفني' }
        ],
        i18n: {
            ar: { name: 'تيزنيت وسيدي إفني', region: 'كلميم واد نون / سوس ماسة', atmosphere: 'مزيج بين الطابع الحرفي والأسوار في تيزنيت والنسيم الأطلسي والمنحدرات البحرية قرب سيدي إفني.', landmarks: ['الأسوار والفضاءات التقليدية بتيزنيت', 'الساحل والمنحدرات الأطلسية قرب سيدي إفني', 'المسارات الساحلية الجنوبية'], tip: 'احمل ملابس تناسب النسيم البحري وواقي الشمس عند زيارة السواحل.' },
            fr: { name: 'Tiznit & Sidi Ifni', region: 'Guelmim-Oued Noun / Souss-Massa', atmosphere: 'Alliance de remparts et d’artisanat à Tiznit et de falaises atlantiques près de Sidi Ifni.', landmarks: ['Remparts et centres traditionnels de Tiznit', 'Littoral et falaises près de Sidi Ifni', 'Routes côtières du sud'], tip: 'Prévoyez protection solaire et coupe-vent sur le littoral.' },
            en: { name: 'Tiznit & Sidi Ifni', region: 'Guelmim-Oued Noun / Souss-Massa', atmosphere: 'Blend of walled town character in Tiznit and Atlantic bluffs near Sidi Ifni.', landmarks: ['Tiznit Ramparts & Old Quarter', 'Atlantic Coast & Bluffs near Sidi Ifni', 'Southern Coastal Drives'], tip: 'Pack sun protection and a light layer for coastal breezes.' }
        }
    },
    {
        id: 'ouarzazate',
        lat: 30.9335, lon: -6.9063,
        seasonalTemp: '21°C',
        seasonalDesc: { ar: 'هواء جاف وشمس مشرقة (تقدير موسمي)', fr: 'Air sec et ensoleillé (estimation saisonnière)', en: 'Dry air & bright sun (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Ait_Benhaddou_Morocco.jpg/800px-Ait_Benhaddou_Morocco.jpg', caption: 'قصر آيت بن حدو قرب ورزازات' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Taourirt_Kasbah_Ouarzazate.jpg/800px-Taourirt_Kasbah_Ouarzazate.jpg', caption: 'قصبة تاوريرت — ورزازات' }
        ],
        i18n: {
            ar: { name: 'ورزازات وآيت بن حدو', region: 'درعة تافيلالت', atmosphere: 'جو صحراوي شبه جاف وسماء صافية بين الأطلس والجنوب الشرقي مع قصبات طينية وواحات.', landmarks: ['قصر آيت بن حدو التاريخي', 'قصبة تاوريرت', 'الواحات والمسارات المحيطة'], tip: 'الفرق واضح بين حرارة النهار وبرودة الليل؛ احمل واقي شمس وماءً كافياً.' },
            fr: { name: 'Ouarzazate & Aït Benhaddou', region: 'Drâa-Tafilalet', atmosphere: 'Climat sec et ciel clair entre l’Atlas et le sud-est, marqué par les kasbahs et oasis.', landmarks: ['Ksar d’Aït Benhaddou', 'Kasbah de Taourirt', 'Oasis et pistes voisines'], tip: 'Écarts jour/nuit marqués ; prévoyez eau et protection solaire.' },
            en: { name: 'Ouarzazate & Ait Benhaddou', region: 'Draa-Tafilalet', atmosphere: 'Dry, clear-sky setting between the Atlas and southeast with earthen kasbahs and oases.', landmarks: ['Ksar of Ait Benhaddou', 'Taourirt Kasbah', 'Surrounding Oases & Routes'], tip: 'Noticeable day-to-night temperature shifts; carry water and sun protection.' }
        }
    },
    {
        id: 'tinghir',
        lat: 31.5147, lon: -5.5328,
        seasonalTemp: '19°C',
        seasonalDesc: { ar: 'واحات ومضائق جبلية (تقدير موسمي)', fr: 'Oasis et gorges d’altitude (estimation saisonnière)', en: 'Oases & mountain gorges (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Todra_Gorge_Tinghir_Morocco.jpg/800px-Todra_Gorge_Tinghir_Morocco.jpg', caption: 'مضائق تودغى — تنغير' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Tinghir_oasis_palm_grove.jpg/800px-Tinghir_oasis_palm_grove.jpg', caption: 'واحة النخيل — تنغير' }
        ],
        i18n: {
            ar: { name: 'تنغير ومضائق تودغى', region: 'درعة تافيلالت', atmosphere: 'تباين طبيعي لافت بين واحات النخيل الخضراء والمضائق الصخرية العالية في الأطلس الصغير/الكبير.', landmarks: ['مضائق تودغى', 'واحة تنغير ومسارات المشي', 'القرى والقصبات المجاورة'], tip: 'احمل حذاءً مناسباً للمشي قرب المضائق وواقي شمس أثناء النهار.' },
            fr: { name: 'Tinghir & Gorges du Todra', region: 'Drâa-Tafilalet', atmosphere: 'Contraste saisissant entre palmeraie verdoyante et hautes parois rocheuses.', landmarks: ['Gorges du Todra', 'Palmeraire de Tinghir et sentiers', 'Villages et kasbahs voisins'], tip: 'Prévoyez de bonnes chaussures pour les gorges et une protection solaire.' },
            en: { name: 'Tinghir & Todra Gorges', region: 'Draa-Tafilalet', atmosphere: 'Striking contrast between lush palm groves and towering canyon walls.', landmarks: ['Todra Gorges', 'Tinghir Palm Oasis & Trails', 'Nearby Villages & Kasbahs'], tip: 'Wear sturdy shoes near the gorges and pack sun protection.' }
        }
    },
    {
        id: 'errachidia',
        lat: 31.9314, lon: -4.4244,
        seasonalTemp: '21°C',
        seasonalDesc: { ar: 'مناخ واحي جاف (تقدير موسمي)', fr: 'Climat oasien sec (estimation saisonnière)', en: 'Dry oasis climate (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Ziz_Valley_Errachidia_Morocco.jpg/800px-Ziz_Valley_Errachidia_Morocco.jpg', caption: 'وادي زيز — الرشيدية' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Errachidia_oasis_Morocco.jpg/800px-Errachidia_oasis_Morocco.jpg', caption: 'واحات الجنوب الشرقي — الرشيدية' }
        ],
        i18n: {
            ar: { name: 'الرشيدية ووادي زيز', region: 'درعة تافيلالت', atmosphere: 'أجواء صحراوية واحية تبرز فيها بساتين النخيل على ضفاف وادي زيز وسط محيط صخري ورملي.', landmarks: ['وادي زيز والمطلات المطلة على الواحة', 'الواحات والقصور الصحراوية القريبة', 'الطرق المؤدية لتافيلالت ومرزوكة'], tip: 'احمل ماءً إضافياً ونظارات شمسية، وراقب تغير الحرارة بين النهار والليل.' },
            fr: { name: 'Errachidia & Vallée du Ziz', region: 'Drâa-Tafilalet', atmosphere: 'Ambiance oasienne saharienne marquée par la vallée du Ziz et ses palmeraies.', landmarks: ['Vallée du Ziz et points de vue', 'Oasis et ksours voisins', 'Axes vers le Tafilalet et Merzouga'], tip: 'Emportez de l’eau et des lunettes ; attention aux variations thermiques.' },
            en: { name: 'Errachidia & Ziz Valley', region: 'Draa-Tafilalet', atmosphere: 'Desert oasis mood defined by Ziz Valley palm groves set against arid terrain.', landmarks: ['Ziz Valley & Oasis Overlooks', 'Nearby Oases & Ksours', 'Routes Toward Tafilalet & Merzouga'], tip: 'Carry extra water and sunglasses; watch day-to-night temperature shifts.' }
        }
    },
    {
        id: 'merzouga',
        lat: 31.0994, lon: -4.0126,
        seasonalTemp: '24°C',
        seasonalDesc: { ar: 'صحراء جافة وسماء صافية (تقدير موسمي)', fr: 'Désert sec et ciel clair (estimation saisonnière)', en: 'Dry desert & clear skies (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Erg_Chebbi_dunes%2C_Merzouga%2C_Morocco.jpg/800px-Erg_Chebbi_dunes%2C_Merzouga%2C_Morocco.jpg', caption: 'كثبان عرق الشبي — مرزوكة' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Merzouga_desert_sunset_Morocco.jpg/800px-Merzouga_desert_sunset_Morocco.jpg', caption: 'غروب الشمس في مرزوكة' }
        ],
        i18n: {
            ar: { name: 'مرزوكة وعرق الشبي', region: 'درعة تافيلالت', atmosphere: 'أجواء صحراوية واسعة وهادئة وسط كثبان الرمال الذهبية وسماء ليلية صافية.', landmarks: ['كثبان عرق الشبي', 'مشاهدة الغروب وسماء الليل', 'الواحات والمسارات الصحراوية'], tip: 'احمل ماءً كافياً ونظارات شمسية وملابس دافئة لبرودة الليل في الصحراء.' },
            fr: { name: 'Merzouga & Erg Chebbi', region: 'Drâa-Tafilalet', atmosphere: 'Ambiance désertique vaste et calme au milieu des dunes et d’un ciel étoilé.', landmarks: ['Dunes de l’Erg Chebbi', 'Couchers de soleil et ciel nocturne', 'Oasis sahariennes'], tip: 'Emportez de l’eau, des lunettes et des vêtements chauds pour la nuit.' },
            en: { name: 'Merzouga & Erg Chebbi', region: 'Draa-Tafilalet', atmosphere: 'Expansive, calm desert setting amid sand dunes and clear night skies.', landmarks: ['Erg Chebbi Dunes', 'Desert Sunsets & Night Sky', 'Desert Oases'], tip: 'Carry plenty of water, sunglasses, and warm layers for desert nights.' }
        }
    },
    {
        id: 'zagora',
        lat: 30.3306, lon: -5.8384,
        seasonalTemp: '23°C',
        seasonalDesc: { ar: 'واحة درعة والجنوب الشرقي (تقدير موسمي)', fr: 'Vallée du Drâa ensoleillée (estimation saisonnière)', en: 'Sunny Draa Valley air (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Draa_Valley_Zagora_Morocco.jpg/800px-Draa_Valley_Zagora_Morocco.jpg', caption: 'وادي درعة — زاكورة' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Zagora_palm_grove_Morocco.jpg/800px-Zagora_palm_grove_Morocco.jpg', caption: 'واحة النخيل — زاكورة' }
        ],
        i18n: {
            ar: { name: 'زاكورة ووادي درعة', region: 'درعة تافيلالت', atmosphere: 'جو صحراوي يمتد على طول وادي درعة وواحاته مع مسارات ومساحات مفتوحة نحو الجنوب.', landmarks: ['وادي درعة وواحات النخيل', 'القصور والقرى الترابية القريبة', 'المطلات والمسارات الصحراوية'], tip: 'احرص على شرب الماء وحماية نفسك من الشمس، خاصة في الفترات المشمسة.' },
            fr: { name: 'Zagora & Vallée du Drâa', region: 'Drâa-Tafilalet', atmosphere: 'Ambiance saharienne le long de la vallée du Drâa et de ses palmeraies.', landmarks: ['Vallée du Drâa et palmeraies', 'Ksours et villages voisins', 'Belvédères et pistes'], tip: 'Hydratez-vous et protégez-vous du soleil pendant les heures chaudes.' },
            en: { name: 'Zagora & Draa Valley', region: 'Draa-Tafilalet', atmosphere: 'Southern desert setting stretching along the Draa Valley palm groves and open routes.', landmarks: ['Draa Valley & Palm Groves', 'Nearby Ksours & Villages', 'Overlooks & Desert Tracks'], tip: 'Stay hydrated and wear sun protection during bright midday hours.' }
        }
    },
    {
        id: 'guelmim',
        lat: 28.9870, lon: -10.0574,
        seasonalTemp: '22°C',
        seasonalDesc: { ar: 'مناخ جنوبي جاف ومعتدل (تقدير موسمي)', fr: 'Climat du sud doux et sec (estimation saisonnière)', en: 'Mild dry southern climate (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Guelmim_Morocco_view.jpg/800px-Guelmim_Morocco_view.jpg', caption: 'كلميم — الجنوب المغربي' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Southern_Morocco_oasis_road.jpg/800px-Southern_Morocco_oasis_road.jpg', caption: 'طرق الواحات والجنوب — كلميم' }
        ],
        i18n: {
            ar: { name: 'كلميم وباب الصحراء', region: 'كلميم واد نون', atmosphere: 'أجواء جنوبية تربط بين السهول شبه الصحراوية والواحات والقرب من الساحل الأطلسي.', landmarks: ['الفضاءات والساحات الحضرية بكلميم', 'الواحات والمسارات القريبة', 'المحاور الرابطة بالساحل والجنوب'], tip: 'مناسبة كمحطة عبور أو استكشاف للجنوب؛ احمل ماءً وواقي شمس.' },
            fr: { name: 'Guelmim & Porte du Sahara', region: 'Guelmim-Oued Noun', atmosphere: 'Ambiance du sud reliant plaines semi-arides, oasis et proximité atlantique.', landmarks: ['Places et espaces urbains de Guelmim', 'Oasis et pistes voisines', 'Axes vers la côte et le sud'], tip: 'Pratique comme étape vers le sud ; prévoyez eau et protection solaire.' },
            en: { name: 'Guelmim & Gateway to the South', region: 'Guelmim-Oued Noun', atmosphere: 'Southern setting linking semi-arid plains, oases, and Atlantic proximity.', landmarks: ['Guelmim Town Squares & Streets', 'Nearby Oases & Routes', 'Links Toward Coast & South'], tip: 'Useful southern stopover; carry water and sun protection.' }
        }
    },
    {
        id: 'laayoune',
        lat: 27.1536, lon: -13.2033,
        seasonalTemp: '22°C',
        seasonalDesc: { ar: 'مناخ صحراوي ساحلي معتدل (تقدير موسمي)', fr: 'Climat côtier désertique doux (estimation saisonnière)', en: 'Mild coastal desert climate (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Laayoune_cathedral_Morocco.jpg/800px-Laayoune_cathedral_Morocco.jpg', caption: 'العيون — وسط المدينة' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Foum_el_Oued_beach_Laayoune.jpg/800px-Foum_el_Oued_beach_Laayoune.jpg', caption: 'ساحل فم الواد قرب العيون' }
        ],
        i18n: {
            ar: { name: 'العيون', region: 'العيون الساقية الحمراء', atmosphere: 'أجواء صحراوية ساحلية مفتوحة تجمع بين الرحابة العمرانية والقرب من المحيط الأطلسي.', landmarks: ['ساحل فم الواد المجاور', 'الساحات والفضاءات الحضرية بالعيون', 'المسارات الصحراوية والساحلية القريبة'], tip: 'احمل واقي شمس وماءً كافياً عند التنقل بين المدينة والساحل.' },
            fr: { name: 'Laâyoune', region: 'Laâyoune-Sakia El Hamra', atmosphere: 'Atmosphère côtière saharienne ouverte entre larges avenues et littoral atlantique.', landmarks: ['Plage de Foum el Oued à proximité', 'Places et espaces urbains', 'Pistes côtières et sahariennes'], tip: 'Prévoyez protection solaire et eau lors des déplacements.' },
            en: { name: 'Laayoune', region: 'Laayoune-Sakia El Hamra', atmosphere: 'Open coastal desert setting combining broad avenues with Atlantic proximity.', landmarks: ['Nearby Foum el Oued Coast', 'Town Squares & Boulevards', 'Coastal & Desert Routes'], tip: 'Bring sun protection and water for trips toward the coast.' }
        }
    },
    {
        id: 'dakhla',
        lat: 23.6848, lon: -15.9570,
        seasonalTemp: '22°C',
        seasonalDesc: { ar: 'نسيم أطلسي وشمس معتدلة (تقدير موسمي)', fr: 'Brise océanique et soleil doux (estimation saisonnière)', en: 'Ocean breeze & mild sun (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Dakhla_lagoon_Morocco.jpg/800px-Dakhla_lagoon_Morocco.jpg', caption: 'خليج الداخلة' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Dakhla_coast_Morocco.jpg/800px-Dakhla_coast_Morocco.jpg', caption: 'الساحل — الداخلة' }
        ],
        i18n: {
            ar: { name: 'الداخلة', region: 'الداخلة وادي الذهب', atmosphere: 'أجواء هادئة ومفتوحة على شبه جزيرة وخليج بحري مع نسيم أطلسي وأنشطة مائية وهدوء طبيعي.', landmarks: ['خليج الداخلة والواجهة البحرية', 'الكثبان القريبة من الساحل', 'مواقع الأنشطة والرياضات البحرية'], tip: 'مناسبة للهدوء والأنشطة البحرية؛ يُنصح بحماية البشرة من الشمس والنسيم البحري.' },
            fr: { name: 'Dakhla', region: 'Dakhla-Oued Ed-Dahab', atmosphere: 'Cadre paisible sur une péninsule et lagune avec brise océanique et activités nautiques.', landmarks: ['Lagune et front de mer de Dakhla', 'Dunes près du littoral', 'Spots d’activités nautiques'], tip: 'Idéale pour le calme et les sports nautiques ; protégez-vous du soleil.' },
            en: { name: 'Dakhla', region: 'Dakhla-Oued Ed-Dahab', atmosphere: 'Calm, open peninsula and lagoon setting with ocean breezes and water activities.', landmarks: ['Dakhla Lagoon & Waterfront', 'Coastal Dunes Nearby', 'Water Activity Spots'], tip: 'Great for calm stays and water sports; pack sun protection.' }
        }
    }
];

const GUIDE_TIPS = {
    ar: [
        'التنقل بين المدن: تتوفر قطارات تربط بين مدن رئيسية كالرباط والدار البيضاء وفاس ومراكش وطنجة، إضافة للحافلات وسيارات الأجرة الكبرى. يُنصح بمراجعة المواعيد الرسمية مسبقاً.',
        'العملة والدفع: العملة الرسمية هي الدرهم المغربي (MAD). يُستحسن حمل سيولة نقدية للمصاريف اليومية الصغيرة والأسواق إلى جانب البطائق البنكية.',
        'الطقس والملابس: الفروقات الحرارية واضحة بين السواحل والجبال والصحراء؛ اختر ملابس ملائمة للنهار والليل.'
    ],
    fr: [
        'Transports interurbains : des liaisons ferroviaires relient les grands axes (Rabat, Casablanca, Fès, Marrakech, Tanger), complétées par cars et grands taxis. Vérifiez les horaires officiels.',
        'Monnaie et paiement : la monnaie est le dirham marocain (MAD). Gardez un peu d’espèces pour les petits achats et souks en plus de votre carte.',
        'Météo et tenues : les écarts varient entre côte, montagne et désert ; adaptez vos vêtements au jour et à la soirée.'
    ],
    en: [
        'Intercity travel: rail connections link major hubs such as Rabat, Casablanca, Fes, Marrakech, and Tangier, alongside buses and grand taxis. Confirm official schedules.',
        'Currency & payments: the local currency is the Moroccan dirham (MAD). Carry some cash for small daily expenses and souks alongside bank cards.',
        'Weather & clothing: temperatures vary between coast, mountains, and desert; pack layers for both day and evening.'
    ]
};

const CHECKLIST_ITEMS = {
    ar: [
        'وثائق الهوية أو جواز السفر ونسخة احتياطية',
        'بطاقة بنكية وسيولة نقدية بالدرهم المغربي',
        'أحذية مريحة للمشي الطويل',
        'واقي شمس، قبعة، ونظارات شمسية',
        'شاحن هاتف وبنك طاقة (Power Bank)',
        'حقيبة يومية خفيفة للتجوال'
    ],
    fr: [
        'Pièce d’identité ou passeport et copie de secours',
        'Carte bancaire et espèces en dirhams (MAD)',
        'Chaussures confortables pour la marche',
        'Crème solaire, casquette et lunettes de soleil',
        'Chargeur téléphone et batterie externe',
        'Petit sac léger pour la journée'
    ],
    en: [
        'ID or passport and a backup copy',
        'Bank card and cash in Moroccan dirhams (MAD)',
        'Comfortable walking shoes',
        'Sunscreen, cap, and sunglasses',
        'Phone charger and power bank',
        'Light daypack for outings'
    ]
};

const STORAGE_SAVED = 'maroc_atlas_24_saved_v1';
const STORAGE_CHECK = 'maroc_atlas_24_check_v1';

let currentLang = 'ar';
let selectedCityId = 'rabat';
let isDarkTile = true;
let mapInstance = null;
let tileLayerObj = null;
const markersMap = {};
const weatherCache = {};

let savedIds = JSON.parse(localStorage.getItem(STORAGE_SAVED) || '["rabat","chefchaouen","marrakech","merzouga"]');
let checkedIndices = JSON.parse(localStorage.getItem(STORAGE_CHECK) || '[]');

function saveState() {
    localStorage.setItem(STORAGE_SAVED, JSON.stringify(savedIds));
    localStorage.setItem(STORAGE_CHECK, JSON.stringify(checkedIndices));
    const b1 = document.getElementById('savedBadge');
    const b2 = document.getElementById('savedCitiesCount');
    if (b1) b1.textContent = savedIds.length;
    if (b2) b2.textContent = `${savedIds.length}`;
}

function applyStaticTexts() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    const t = {
        ar: {
            brandTitle: 'خريطة المغرب السياحية • MAROC ATLAS',
            brandSub: '24 مدينة ووجهة • خريطة حقيقية • الطقس • مخطط الرحلة • 3 لغات',
            navMap: 'الخريطة والمدن',
            navPlan: 'مخطط الرحلة والميزانية',
            navGuide: 'الدليل والتجهيزات',
            mapHeading: 'خريطة المغرب الحقيقية (24 وجهة)',
            resetView: 'عرض المغرب',
            layerBtn: isDarkTile ? 'نمط الخريطة: داكن' : 'نمط الخريطة: نهاري',
            searchPlaceholder: 'ابحث عن مدينة أو واحة أو جهة...',
            plannerTitle: '🗓️ مخطط الرحلة اليومي',
            plannerDesc: 'أضف المدن من تبويب الخريطة والمدن، ثم حدد عدد الأيام لتوليد برنامج مقترح.',
            daysLabel: 'عدد الأيام',
            regenPlan: 'تحديث الجدول',
            clearSaved: 'مسح المحفوظات',
            budgetTitle: '💰 حاسبة ميزانية تقديرية (MAD)',
            travelersLabel: 'عدد المسافرين',
            tierLabel: 'مستوى الإقامة والخدمات',
            tierEcon: 'اقتصادي',
            tierStd: 'متوسط',
            tierComf: 'مرتفع',
            extraLabel: 'مصاريف إضافية (MAD)',
            guideTitle: '🧭 دليل المسافر في المغرب',
            checklistTitle: '🎒 قائمة تجهيزات السفر',
            notice: 'ملاحظة: حالة الطقس الحية تعتمد على خدمة Open-Meteo عند توفر الإنترنت، والميزانية ومواعيد السفر إرشادية وتُراجع رسمياً قبل الانطلاق.'
        },
        fr: {
            brandTitle: 'Carte Touristique du Maroc • MAROC ATLAS',
            brandSub: '24 villes & lieux • Carte réelle • Météo • Itinéraire • 3 langues',
            navMap: 'Carte & Villes',
            navPlan: 'Itinéraire & Budget',
            navGuide: 'Guide & Checklist',
            mapHeading: 'Carte réelle du Maroc (24 lieux)',
            resetView: 'Vue Maroc',
            layerBtn: isDarkTile ? 'Carte : Sombre' : 'Carte : Clair',
            searchPlaceholder: 'Rechercher une ville, oasis ou région...',
            plannerTitle: '🗓️ Planificateur d’itinéraire',
            plannerDesc: 'Ajoutez des villes depuis la carte puis choisissez la durée pour générer un programme.',
            daysLabel: 'Nombre de jours',
            regenPlan: 'Actualiser',
            clearSaved: 'Effacer',
            budgetTitle: '💰 Calculateur de budget estimatif (MAD)',
            travelersLabel: 'Voyageurs',
            tierLabel: 'Niveau d’hébergement',
            tierEcon: 'Économique',
            tierStd: 'Standard',
            tierComf: 'Confort',
            extraLabel: 'Frais supplémentaires (MAD)',
            guideTitle: '🧭 Guide pratique au Maroc',
            checklistTitle: '🎒 Liste de préparation',
            notice: 'Note : la météo en direct utilise Open-Meteo avec connexion internet ; les estimations de budget et horaires sont indicatives.'
        },
        en: {
            brandTitle: 'Morocco Travel Map • MAROC ATLAS',
            brandSub: '24 Cities & Places • Real Map • Weather • Trip Planner • 3 Languages',
            navMap: 'Map & Cities',
            navPlan: 'Trip & Budget',
            navGuide: 'Guide & Checklist',
            mapHeading: 'Real Map of Morocco (24 Places)',
            resetView: 'Morocco View',
            layerBtn: isDarkTile ? 'Map Style: Dark' : 'Map Style: Light',
            searchPlaceholder: 'Search a city, oasis, or region...',
            plannerTitle: '🗓️ Daily Trip Planner',
            plannerDesc: 'Save cities from the Map & Cities tab, then choose trip days for a suggested schedule.',
            daysLabel: 'Trip days',
            regenPlan: 'Update Plan',
            clearSaved: 'Clear Saved',
            budgetTitle: '💰 Estimated Budget Calculator (MAD)',
            travelersLabel: 'Travelers',
            tierLabel: 'Stay & service tier',
            tierEcon: 'Budget',
            tierStd: 'Standard',
            tierComf: 'Comfort',
            extraLabel: 'Extra budget (MAD)',
            guideTitle: '🧭 Practical Morocco Guide',
            checklistTitle: '🎒 Packing Checklist',
            notice: 'Note: live weather uses Open-Meteo when online; budget estimates and travel schedules are indicative and should be verified officially.'
        }
    }[currentLang];

    document.getElementById('brandTitle').textContent = t.brandTitle;
    document.getElementById('brandSub').textContent = t.brandSub;
    document.getElementById('navMapBtn').textContent = t.navMap;
    document.getElementById('navPlanBtn').innerHTML = `${t.navPlan} (<span id="savedBadge">${savedIds.length}</span>)`;
    document.getElementById('navGuideBtn').textContent = t.navGuide;
    document.getElementById('mapHeading').textContent = t.mapHeading;
    document.getElementById('resetViewBtn').textContent = t.resetView;
    document.getElementById('layerToggleBtn').textContent = t.layerBtn;
    document.getElementById('citySearch').placeholder = t.searchPlaceholder;
    document.getElementById('plannerTitle').textContent = t.plannerTitle;
    document.getElementById('plannerDesc').textContent = t.plannerDesc;
    document.getElementById('daysLabel').textContent = t.daysLabel;
    document.getElementById('regenPlanBtn').textContent = t.regenPlan;
    document.getElementById('clearSavedBtn').textContent = t.clearSaved;
    document.getElementById('budgetTitle').textContent = t.budgetTitle;
    document.getElementById('travelersLabel').textContent = t.travelersLabel;
    document.getElementById('tierLabel').textContent = t.tierLabel;
    document.getElementById('tierEcon').textContent = t.tierEcon;
    document.getElementById('tierStd').textContent = t.tierStd;
    document.getElementById('tierComf').textContent = t.tierComf;
    document.getElementById('extraLabel').textContent = t.extraLabel;
    document.getElementById('guideTitle').textContent = t.guideTitle;
    document.getElementById('checklistTitle').textContent = t.checklistTitle;
    document.getElementById('globalNotice').textContent = t.notice;
}

function setTileLayer() {
    if (!mapInstance) return;
    if (tileLayerObj) mapInstance.removeLayer(tileLayerObj);
    const url = isDarkTile
        ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
        : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
    tileLayerObj = L.tileLayer(url, { attribution: '&copy; OpenStreetMap', maxZoom: 19 }).addTo(mapInstance);
}

function initMap() {
    mapInstance = L.map('moroccoMap', { center: [31.5, -7.5], zoom: 5, minZoom: 4, maxZoom: 14 });
    setTileLayer();

    CITIES.forEach(city => {
        const marker = L.circleMarker([city.lat, city.lon], {
            radius: city.id === selectedCityId ? 9.5 : 7,
            fillColor: city.id === selectedCityId ? '#f59e0b' : '#38bdf8',
            color: '#070d17',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.95
        }).addTo(mapInstance);

        marker.bindTooltip(city.i18n[currentLang].name, { direction: 'top' });
        marker.on('click', () => selectCity(city.id, false));
        markersMap[city.id] = marker;
    });
}

function syncMarkersStyle() {
    CITIES.forEach(city => {
        const m = markersMap[city.id];
        if (!m) return;
        const active = city.id === selectedCityId;
        m.setStyle({ radius: active ? 9.5 : 7, fillColor: active ? '#f59e0b' : '#38bdf8' });
        m.setTooltipContent(city.i18n[currentLang].name);
    });
}

function renderPills() {
    const q = (document.getElementById('citySearch')?.value || '').trim().toLowerCase();
    const pillsEl = document.getElementById('cityPills');
    pillsEl.innerHTML = '';

    CITIES.filter(c => {
        if (!q) return true;
        const { ar, fr, en } = c.i18n;
        return `${ar.name} ${ar.region} ${ar.landmarks.join(' ')} ${fr.name} ${en.name}`.toLowerCase().includes(q);
    }).forEach(city => {
        const btn = document.createElement('button');
        btn.className = 'city-pill' + (city.id === selectedCityId ? ' active' : '');
        btn.textContent = city.i18n[currentLang].name;
        btn.addEventListener('click', () => selectCity(city.id, true));
        pillsEl.appendChild(btn);
    });
}

function weatherCodeLabel(code, lang) {
    const map = {
        0: { ar: 'سماء صافية', fr: 'Ciel dégagé', en: 'Clear sky' },
        1: { ar: 'غالباً صافٍ', fr: 'Plutôt dégagé', en: 'Mainly clear' },
        2: { ar: 'غائم جزئياً', fr: 'Partiellement nuageux', en: 'Partly cloudy' },
        3: { ar: 'غائم', fr: 'Couvert', en: 'Overcast' },
        45: { ar: 'ضباب', fr: 'Brouillard', en: 'Fog' },
        61: { ar: 'أمطار خفيفة', fr: 'Pluie faible', en: 'Light rain' },
        80: { ar: 'زخات مطرية', fr: 'Averses', en: 'Rain showers' }
    };
    return map[code] ? map[code][lang] : { ar: 'طقس متقلب', fr: 'Temps variable', en: 'Variable weather' }[lang];
}

async function loadWeather(city) {
    if (weatherCache[city.id]) {
        paintWeather(city, weatherCache[city.id]);
        return;
    }
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,weather_code,wind_speed_10m`;
    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error('Weather error');
        const data = await res.json();
        const info = {
            live: true,
            temp: Math.round(data.current.temperature_2m),
            wind: Math.round(data.current.wind_speed_10m),
            code: data.current.weather_code
        };
        weatherCache[city.id] = info;
        paintWeather(city, info);
    } catch (_) {
        paintWeather(city, { live: false, temp: city.seasonalTemp, desc: city.seasonalDesc });
    }
}

function paintWeather(city, info) {
    const box = document.getElementById('weatherBox');
    if (!box) return;
    if (info.live) {
        const condition = weatherCodeLabel(info.code, currentLang);
        const windLbl = { ar: 'الرياح', fr: 'Vent', en: 'Wind' }[currentLang];
        const liveLbl = { ar: 'طقس مباشر', fr: 'Météo en direct', en: 'Live weather' }[currentLang];
        box.innerHTML = `
            <div>
                <div style="font-size:0.78rem; color:var(--muted);">${liveLbl} • ${city.i18n[currentLang].name}</div>
                <div style="font-weight:800; font-size:0.98rem;">${condition} • ${windLbl}: ${info.wind} km/h</div>
            </div>
            <div class="weather-temp">${info.temp}°C</div>
        `;
    } else {
        box.innerHTML = `
            <div>
                <div style="font-size:0.78rem; color:var(--muted);">${city.i18n[currentLang].name}</div>
                <div style="font-weight:800; font-size:0.95rem;">${info.desc[currentLang]}</div>
            </div>
            <div class="weather-temp">${info.temp}</div>
        `;
    }
}

function toggleSavedCity(id) {
    if (savedIds.includes(id)) savedIds = savedIds.filter(x => x !== id);
    else savedIds.push(id);
    saveState();
    renderCityDetails();
    renderItinerary();
}

function renderCityDetails() {
    const city = CITIES.find(c => c.id === selectedCityId) || CITIES[0];
    const d = city.i18n[currentLang];
    const isSaved = savedIds.includes(city.id);

    const labels = {
        ar: { atm: 'جو المدينة والمكان', lm: 'أبرز المعالم والأماكن', tip: 'نصيحة عملية', saveBtn: isSaved ? '✓ محفوظة في الرحلة' : '+ أضف لمخطط الرحلة', goPlan: 'الذهاب لمخطط الرحلة' },
        fr: { atm: 'Ambiance du lieu', lm: 'Sites et lieux clés', tip: 'Conseil pratique', saveBtn: isSaved ? '✓ Enregistrée' : '+ Ajouter à l’itinéraire', goPlan: 'Voir l’itinéraire' },
        en: { atm: 'Place Atmosphere', lm: 'Key Landmarks & Spots', tip: 'Practical Tip', saveBtn: isSaved ? '✓ Saved in Trip' : '+ Add to Trip Plan', goPlan: 'Open Trip Plan' }
    }[currentLang];

    document.getElementById('cityDetails').innerHTML = `
        <div class="panel-head">
            <div>
                <h2>${d.name}</h2>
                <div style="font-size:0.84rem; color:var(--muted);">${d.region}</div>
            </div>
            <span class="badge">${currentLang.toUpperCase()}</span>
        </div>

        <div class="gallery-grid">
            ${city.photos.map(p => `
                <div class="photo-box">
                    <img src="${p.src}" alt="${p.caption}" loading="lazy"
                         onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="photo-fallback"><strong>${p.caption}</strong><span>${d.name}</span></div>
                </div>
            `).join('')}
        </div>

        <div class="weather-box" id="weatherBox"><span class="muted-text">...</span></div>

        <div class="info-block"><h3>${labels.atm}</h3><p>${d.atmosphere}</p></div>
        <div class="info-block"><h3>${labels.lm}</h3><ul class="landmarks-list">${d.landmarks.map(x => `<li>${x}</li>`).join('')}</ul></div>
        <div class="info-block"><h3>${labels.tip}</h3><p>${d.tip}</p></div>

        <div class="action-row">
            <button class="btn-accent ${isSaved ? 'saved' : ''}" type="button" onclick="toggleSavedCity('${city.id}')">${labels.saveBtn}</button>
            <button class="btn-ghost" type="button" onclick="switchSection('planSection')">${labels.goPlan}</button>
        </div>
    `;

    loadWeather(city);
}

function renderItinerary() {
    const days = parseInt(document.getElementById('daysSelect').value, 10) || 5;
    const pool = savedIds.length ? CITIES.filter(c => savedIds.includes(c.id)) : CITIES.slice(0, 4);
    const listEl = document.getElementById('itineraryList');
    const dayWord = { ar: 'اليوم', fr: 'Jour', en: 'Day' }[currentLang];

    let html = '';
    for (let i = 1; i <= days; i++) {
        const city = pool[(i - 1) % pool.length];
        const info = city.i18n[currentLang];
        html += `
            <div class="day-card">
                <div style="font-weight:900; color:var(--accent);">${dayWord} ${i}: ${info.name}</div>
                <div class="muted-text" style="margin-top:4px;">${info.landmarks.join(' • ')}</div>
            </div>
        `;
    }
    listEl.innerHTML = html;
}

function calculateBudget() {
    const days = Math.max(1, parseInt(document.getElementById('daysSelect').value, 10) || 1);
    const travelers = Math.max(1, parseInt(document.getElementById('travelersInput').value, 10) || 1);
    const extra = Math.max(0, parseFloat(document.getElementById('extraInput').value) || 0);
    const tier = document.getElementById('tierSelect').value;

    const rate = { economy: 280, standard: 550, comfort: 1100 }[tier] || 550;
    const total = days * travelers * rate + extra;

    const title = { ar: 'التقدير الإجمالي التقريبي', fr: 'Estimation totale indicative', en: 'Indicative Total Estimate' }[currentLang];
    const sub = {
        ar: `${days} أيام × ${travelers} مسافر + إضافات (تقدير استرشادي)`,
        fr: `${days} j × ${travelers} pers. + extras (estimation indicative)`,
        en: `${days} days × ${travelers} travelers + extras (indicative estimate)`
    }[currentLang];

    document.getElementById('budgetBox').innerHTML = `
        <div class="muted-text">${title}</div>
        <div style="font-size:1.6rem; font-weight:900; color:var(--accent); margin:4px 0;">${total.toLocaleString('en-US')} MAD</div>
        <div class="muted-text" style="font-size:0.8rem;">${sub}</div>
    `;
}

function renderGuideAndChecklist() {
    const tips = GUIDE_TIPS[currentLang];
    document.getElementById('guideTipsList').innerHTML = tips.map(txt => `
        <div class="info-block"><p>${txt}</p></div>
    `).join('');

    const items = CHECKLIST_ITEMS[currentLang];
    document.getElementById('checklistBox').innerHTML = items.map((txt, idx) => {
        const checked = checkedIndices.includes(idx);
        return `
            <label class="check-row">
                <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleCheck(${idx})">
                <span class="${checked ? 'checked-txt' : ''}">${txt}</span>
            </label>
        `;
    }).join('');
}

function toggleCheck(idx) {
    if (checkedIndices.includes(idx)) checkedIndices = checkedIndices.filter(i => i !== idx);
    else checkedIndices.push(idx);
    saveState();
    renderGuideAndChecklist();
}

function selectCity(id, panMap) {
    selectedCityId = id;
    syncMarkersStyle();
    renderPills();
    renderCityDetails();
    const city = CITIES.find(c => c.id === id);
    if (panMap && mapInstance && city) {
        mapInstance.setView([city.lat, city.lon], Math.max(mapInstance.getZoom(), 7), { animate: true });
    }
}

function switchSection(sectionId) {
    document.querySelectorAll('.page-section').forEach(sec => sec.classList.toggle('active', sec.id === sectionId));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.section === sectionId));
    if (sectionId === 'mapSection' && mapInstance) {
        setTimeout(() => mapInstance.invalidateSize(), 60);
    }
}

document.querySelectorAll('.nav-btn').forEach(btn => btn.addEventListener('click', () => switchSection(btn.dataset.section)));

document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        currentLang = btn.dataset.lang;
        document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b === btn));
        applyStaticTexts();
        syncMarkersStyle();
        renderPills();
        renderCityDetails();
        renderItinerary();
        calculateBudget();
        renderGuideAndChecklist();
    });
});

document.getElementById('layerToggleBtn').addEventListener('click', () => {
    isDarkTile = !isDarkTile;
    setTileLayer();
    applyStaticTexts();
});

document.getElementById('resetViewBtn').addEventListener('click', () => {
    if (mapInstance) mapInstance.setView([31.5, -7.5], 5, { animate: true });
});

document.getElementById('citySearch').addEventListener('input', renderPills);
document.getElementById('daysSelect').addEventListener('change', () => { renderItinerary(); calculateBudget(); });
document.getElementById('regenPlanBtn').addEventListener('click', renderItinerary);
document.getElementById('clearSavedBtn').addEventListener('click', () => {
    savedIds = [];
    saveState();
    renderCityDetails();
    renderItinerary();
});
document.getElementById('travelersInput').addEventListener('input', calculateBudget);
document.getElementById('tierSelect').addEventListener('change', calculateBudget);
document.getElementById('extraInput').addEventListener('input', calculateBudget);

saveState();
applyStaticTexts();
initMap();
renderPills();
renderCityDetails();
renderItinerary();
calculateBudget();
renderGuideAndChecklist();
