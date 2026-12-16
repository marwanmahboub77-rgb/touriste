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
            ar: { name: 'طنجة', region: 'طنجة تطوان الحسيمة', atmosphere: 'جو بحري حيوي يلتقي فيه المتوسط بالأطلسي مع كورنيش نشط ومدينة عتيقة.', landmarks: ['كورنيش طنجة والواجهة البحرية', 'القصبة والمدينة العتيقة', 'منارة رأس سبارتل والمطلات البحرية'], tip: 'مناسبة للمشي البحري؛ يُستحسن أخذ سترة خفيفة مساءً.' },
            fr: { name: 'Tanger', region: 'Tanger-Tétouan-Al Hoceïma', atmosphere: 'Ambiance côtière animée entre Méditerranée et Atlantique.', landmarks: ['Corniche et front de mer', 'La Kasbah et la médina', 'Phare du Cap Spartel'], tip: 'Idéale pour les balades ; prévoyez une veste légère le soir.' },
            en: { name: 'Tangier', region: 'Tangier-Tetouan-Al Hoceima', atmosphere: 'Lively coastal setting where the Mediterranean meets the Atlantic.', landmarks: ['Tangier Corniche & Waterfront', 'The Kasbah & Old Medina', 'Cape Spartel Lighthouse'], tip: 'Great for coastal walks; bring a light layer for evenings.' }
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
            ar: { name: 'تطوان', region: 'طنجة تطوان الحسيمة', atmosphere: 'جو هادئ بين سفح جبل درسة والقرب من الساحل المتوسطي مع طابع معماري مميز.', landmarks: ['المدينة العتيقة بتطوان', 'ساحة الحسن الثاني والفضاءات المركزية', 'السواحل القريبة مثل مرتيل والمضيق'], tip: 'مناسبة للتجوال في المدينة العتيقة وقربها من الشواطئ الشمالية.' },
            fr: { name: 'Tétouan', region: 'Tanger-Tétouan-Al Hoceïma', atmosphere: 'Ambiance paisible au pied du Jbel Dersa et près de la Méditerranée.', landmarks: ['Médina de Tétouan', 'Place Hassan II', 'Littoral voisin (Martil, M’diq)'], tip: 'Agréable pour découvrir la médina et le littoral nord.' },
            en: { name: 'Tetouan', region: 'Tangier-Tetouan-Al Hoceima', atmosphere: 'Calm setting near the Rif foothills and Mediterranean coast.', landmarks: ['Old Medina of Tetouan', 'Hassan II Square', 'Nearby Northern Beaches'], tip: 'Pleasant for strolling the medina and visiting nearby coasts.' }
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
            ar: { name: 'شفشاون', region: 'طنجة تطوان الحسيمة', atmosphere: 'جو جبلي هادئ وسط جبال الريف تشتهر فيه الأزقة باللون الأزرق.', landmarks: ['أزقة المدينة الزرقاء', 'ساحة وطاء الحمام', 'المسالك الجبلية القريبة'], tip: 'اختر حذاءً مريحاً بسبب الأزقة المائلة والسلالم.' },
            fr: { name: 'Chefchaouen', region: 'Tanger-Tétouan-Al Hoceïma', atmosphere: 'Atmosphère montagnarde calme dans le Rif avec ses ruelles bleues.', landmarks: ['Ruelles bleues de la médina', 'Place Outa el Hammam', 'Sentiers naturels proches'], tip: 'Prévoyez de bonnes chaussures pour les ruelles en pente.' },
            en: { name: 'Chefchaouen', region: 'Tangier-Tetouan-Al Hoceïma', atmosphere: 'Calm mountain mood in the Rif range known for blue-washed lanes.', landmarks: ['Blue-washed Medina Alleys', 'Outa el Hammam Square', 'Nearby Mountain Trails'], tip: 'Wear comfortable walking shoes for sloped streets and steps.' }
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
            ar: { name: 'الرباط', region: 'الرباط سلا القنيطرة', atmosphere: 'جو منظم وهادئ يجمع بين النسيم الأطلسي ومصب أبي رقراق والمعالم التاريخية.', landmarks: ['قصبة الوداية', 'صومعة حسان وضريح محمد الخامس', 'كورنيش أبي رقراق'], tip: 'مناسبة جداً للمشي والزيارات الثقافية صباحاً.' },
            fr: { name: 'Rabat', region: 'Rabat-Salé-Kénitra', atmosphere: 'Cadre serein alliant brise atlantique, Bouregreg et monuments historiques.', landmarks: ['Kasbah des Oudayas', 'Tour Hassan et Mausolée', 'Corniche du Bouregreg'], tip: 'Idéale à pied ; privilégiez le matin pour la Kasbah.' },
            en: { name: 'Rabat', region: 'Rabat-Sale-Kenitra', atmosphere: 'Composed setting blending Atlantic breezes, the Bouregreg riverfront, and heritage sites.', landmarks: ['Kasbah of the Udayas', 'Hassan Tower & Mausoleum', 'Bouregreg Riverfront'], tip: 'Easy to explore on foot; mornings are calm around the kasbah.' }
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
            ar: { name: 'الدار البيضاء', region: 'الدار البيضاء سطات', atmosphere: 'حركية حضرية كبرى على الساحل الأطلسي تجمع بين الأحياء الحديثة والتراث المعماري.', landmarks: ['مسجد الحسن الثاني المطل على المحيط', 'الكورنيش والواجهة البحرية', 'الأحياء التاريخية والحديثة'], tip: 'مدينة واسعة؛ خطط لتنقلاتك مسبقاً حسب المسافات بين الأحياء.' },
            fr: { name: 'Casablanca', region: 'Casablanca-Settat', atmosphere: 'Grande métropole atlantique mêlant dynamisme urbain et patrimoine architectural.', landmarks: ['Mosquée Hassan II sur l’océan', 'Corniche et littoral', 'Quartiers historiques et modernes'], tip: 'Ville étendue ; anticipez vos trajets entre les quartiers.' },
            en: { name: 'Casablanca', region: 'Casablanca-Settat', atmosphere: 'Major Atlantic metropolis blending urban energy with architectural landmarks.', landmarks: ['Hassan II Mosque by the Ocean', 'Coastal Corniche', 'Historic & Modern Districts'], tip: 'Spread out across districts; plan transit times ahead.' }
        }
    },
    {
        id: 'fes',
        lat: 34.0181, lon: -5.0078,
        seasonalTemp: '17°C',
        seasonalDesc: { ar: 'جو قاري معتدل (تقدير موسمي)', fr: 'Climat continental doux (estimation saisonnière)', en: 'Mild inland climate (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Bab_Bou_Jeloud%2C_Fes.jpg/800px-Bab_Bou_Jeloud%2C_Fes.jpg', caption: 'باب بوجلود — فاس' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Chouara_Tannery_Fes.jpg/800px-Chouara_Tannery_Fes.jpg', caption: 'دباغة الجلود — فاس' }
        ],
        i18n: {
            ar: { name: 'فاس', region: 'فاس مكناس', atmosphere: 'أجواء تراثية عريقة داخل المدينة العتيقة مع حركية حرفية وصناعات تقليدية.', landmarks: ['فاس البالي وباب بوجلود', 'المدارس والأسواق الحرفية', 'دباغة الجلود التقليدية'], tip: 'المدينة العتيقة متشابكة؛ حدد نقاط التقاء واضحة أثناء التجوال.' },
            fr: { name: 'Fès', region: 'Fès-Meknès', atmosphere: 'Ambiance patrimoniale dans une médina historique riche en artisanat.', landmarks: ['Fès el-Bali et Bab Bou Jeloud', 'Médersas et souks artisanaux', 'Tanneries traditionnelles'], tip: 'La médina est dense ; repérez les entrées principales.' },
            en: { name: 'Fes', region: 'Fes-Meknes', atmosphere: 'Heritage atmosphere inside a historic medina known for traditional crafts.', landmarks: ['Fes el-Bali & Bab Bou Jeloud', 'Madrasas & Craft Souks', 'Traditional Leather Tanneries'], tip: 'The old medina has winding alleys; note main gates.' }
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
            ar: { name: 'مكناس', region: 'فاس مكناس', atmosphere: 'طابع تاريخي هادئ نسبياً مع أبواب أثرية وساحات واسعة وامتداد فلاحي محيط.', landmarks: ['باب المنصور وساحة الهديم', 'هري السواني والأسوار التاريخية', 'المدينة العتيقة بمكناس'], tip: 'مناسبة لرحلة يومية مريحة أو جولة تاريخية هادئة.' },
            fr: { name: 'Meknès', region: 'Fès-Meknès', atmosphere: 'Atmosphère historique apaisée avec monuments et grandes places.', landmarks: ['Bab Mansour et place El Hedim', 'Heri es-Souani et remparts', 'Médina de Meknès'], tip: 'Idéale pour une visite historique paisible.' },
            en: { name: 'Meknes', region: 'Fes-Meknes', atmosphere: 'Unrushed historic character with monumental gates and open squares.', landmarks: ['Bab Mansour & El Hedim Square', 'Heri es-Souani & City Walls', 'Meknes Old Medina'], tip: 'Great for a relaxed historical visit.' }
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
            ar: { name: 'مراكش', region: 'مراكش آسفي', atmosphere: 'جو مشمس حيوي يجمع بين الساحات المفتوحة، الأسواق النابضة، والحدائق.', landmarks: ['ساحة جامع الفنا والمدينة العتيقة', 'مسجد الكتبية', 'الحدائق والمعالم التاريخية'], tip: 'استفسر عن الأسعار مسبقاً واحرص على شرب الماء نهاراً.' },
            fr: { name: 'Marrakech', region: 'Marrakech-Safi', atmosphere: 'Ambiance ensoleillée et vivante entre places, souks et jardins.', landmarks: ['Place Jemaa el-Fna et médina', 'Mosquée de la Koutoubia', 'Jardins historiques'], tip: 'Vérifiez les tarifs à l’avance et hydratez-vous en journée.' },
            en: { name: 'Marrakech', region: 'Marrakech-Safi', atmosphere: 'Sunny, lively setting combining open squares, bustling souks, and gardens.', landmarks: ['Jemaa el-Fna Square & Medina', 'Koutoubia Mosque', 'Historic Gardens'], tip: 'Confirm prices upfront and drink water regularly.' }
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
            ar: { name: 'الصويرة', region: 'مراكش آسفي', atmosphere: 'جو ساحلي منعش على المحيط الأطلسي يتميز بالنسيم البحري والأسوار والميناء.', landmarks: ['ميناء الصويرة والأسوار البحرية', 'المدينة العتيقة والسقالة', 'الشاطئ والواجهة الأطلسية'], tip: 'احمل سترة واقية من الرياح لاحتمال نشاط الرياح الساحلية.' },
            fr: { name: 'Essaouira', region: 'Marrakech-Safi', atmosphere: 'Ambiance côtière fraîche avec remparts et port atlantique.', landmarks: ['Port et remparts d’Essaouira', 'Médina et Skala', 'Plage atlantique'], tip: 'Prévoyez un coupe-vent selon les conditions maritimes.' },
            en: { name: 'Essaouira', region: 'Marrakech-Safi', atmosphere: 'Refreshing Atlantic coastal mood with sea breezes, ramparts, and harbor.', landmarks: ['Essaouira Harbor & Ramparts', 'Old Medina & Skala', 'Atlantic Beachfront'], tip: 'Pack a windbreaker in case coastal winds pick up.' }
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
            ar: { name: 'أكادير', region: 'سوس ماسة', atmosphere: 'جو ساحلي لطيف مع شاطئ ممتد وممرات بحرية وإطلالات مرتفعة.', landmarks: ['شاطئ أكادير والكورنيش', 'مرتفع أكادير أوفلا', 'الأسواق المحلية والرحلات القريبة'], tip: 'مناسبة للراحة على الساحل مع واقي شمس نهاراً.' },
            fr: { name: 'Agadir', region: 'Souss-Massa', atmosphere: 'Climat côtier agréable avec longue plage et promenade maritime.', landmarks: ['Plage et corniche d’Agadir', 'Colline d’Agadir Oufella', 'Marchés locaux'], tip: 'Idéale pour la détente ; prévoyez une protection solaire.' },
            en: { name: 'Agadir', region: 'Souss-Massa', atmosphere: 'Pleasant coastal climate with a wide beach and seafront promenade.', landmarks: ['Agadir Beach & Promenade', 'Agadir Oufella Overlook', 'Local Markets'], tip: 'Great for relaxed coastal stays; bring sun protection.' }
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
            ar: { name: 'ورزازات', region: 'درعة تافيلالت', atmosphere: 'جو صحراوي شبه جاف بين جبال الأطلس والجنوب الشرقي مع سماء صافية.', landmarks: ['قصر آيت بن حدو التاريخي', 'قصبة تاوريرت', 'الواحات والمسارات المجاورة'], tip: 'تباين واضح بين النهار والليل؛ احمل واقي شمس وملابس مناسبة.' },
            fr: { name: 'Ouarzazate', region: 'Drâa-Tafilalet', atmosphere: 'Climat sec et lumineux aux portes du sud-est et de l’Atlas.', landmarks: ['Ksar d’Aït Benhaddou', 'Kasbah de Taourirt', 'Oasis environnantes'], tip: 'Écarts de température jour/nuit ; prévoyez protection solaire.' },
            en: { name: 'Ouarzazate', region: 'Draa-Tafilalet', atmosphere: 'Dry, bright setting between the Atlas mountains and the southeast.', landmarks: ['Ksar of Ait Benhaddou', 'Taourirt Kasbah', 'Surrounding Oases'], tip: 'Expect day-to-night temperature shifts; pack sun protection.' }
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
            ar: { name: 'مرزوكة والصحراء', region: 'درعة تافيلالت', atmosphere: 'أجواء صحراوية هادئة وسط الكثبان الرملية مع سماء ليلية صافية.', landmarks: ['كثبان عرق الشبي', 'مشاهدة الغروب وسماء الليل', 'الواحات والمسارات الصحراوية'], tip: 'احمل ماءً كافياً ونظارات شمسية وملابس دافئة لليل.' },
            fr: { name: 'Merzouga & Désert', region: 'Drâa-Tafilalet', atmosphere: 'Ambiance désertique calme parmi les dunes et ciel étoilé.', landmarks: ['Dunes de l’Erg Chebbi', 'Couchers de soleil et ciel nocturne', 'Oasis sahariennes'], tip: 'Emportez de l’eau, des lunettes et des vêtements chauds pour la nuit.' },
            en: { name: 'Merzouga & Desert', region: 'Draa-Tafilalet', atmosphere: 'Quiet desert setting among sand dunes with clear night skies.', landmarks: ['Erg Chebbi Dunes', 'Sunsets & Night Sky', 'Desert Oases'], tip: 'Carry plenty of water, sunglasses, and warm night layers.' }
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
            ar: { name: 'العيون', region: 'العيون الساقية الحمراء', atmosphere: 'أجواء صحراوية ساحلية مفتوحة تجمع بين الرحابة العمرانية والقرب من الساحل الأطلسي.', landmarks: ['ساحل فم الواد المجاور', 'الساحات والفضاءات الحضرية بالعيون', 'المسارات الصحراوية المحيطة'], tip: 'احمل واقي شمس وماءً كافياً عند التنقل بين المدينة والساحل.' },
            fr: { name: 'Laâyoune', region: 'Laâyoune-Sakia El Hamra', atmosphere: 'Atmosphère côtière saharienne ouverte entre larges avenues et littoral.', landmarks: ['Plage de Foum el Oued à proximité', 'Places et espaces urbains', 'Pistes sahariennes voisines'], tip: 'Prévoyez protection solaire et eau lors des déplacements.' },
            en: { name: 'Laayoune', region: 'Laayoune-Sakia El Hamra', atmosphere: 'Open coastal desert mood combining broad avenues with Atlantic proximity.', landmarks: ['Nearby Foum el Oued Coast', 'City Squares & Boulevards', 'Surrounding Desert Routes'], tip: 'Bring sun protection and water for trips toward the coast.' }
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
            ar: { name: 'الداخلة', region: 'الداخلة وادي الذهب', atmosphere: 'أجواء هادئة ومفتوحة على شبه جزيرة وخليج بحري مع نسيم أطلسي وأنشطة مائية.', landmarks: ['خليج الداخلة والواجهة البحرية', 'الكثبان القريبة من الساحل', 'مواقع الرياضات والأنشطة البحرية'], tip: 'مناسبة للهدوء والأنشطة البحرية؛ يُنصح بحماية البشرة من الشمس والرياح.' },
            fr: { name: 'Dakhla', region: 'Dakhla-Oued Ed-Dahab', atmosphere: 'Cadre paisible sur une péninsule et lagune avec brise océanique.', landmarks: ['Lagune et front de mer de Dakhla', 'Dunes près du littoral', 'Spots d’activités nautiques'], tip: 'Idéale pour le calme et les activités nautiques ; protégez-vous du soleil.' },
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

const STORAGE_SAVED = 'maroc_atlas_full_saved_v1';
const STORAGE_CHECK = 'maroc_atlas_full_check_v1';

let currentLang = 'ar';
let selectedCityId = 'rabat';
let isDarkTile = true;
let mapInstance = null;
let tileLayerObj = null;
const markersMap = {};
const weatherCache = {};

let savedIds = JSON.parse(localStorage.getItem(STORAGE_SAVED) || '["rabat","chefchaouen","marrakech"]');
let checkedIndices = JSON.parse(localStorage.getItem(STORAGE_CHECK) || '[]');

function saveState() {
    localStorage.setItem(STORAGE_SAVED, JSON.stringify(savedIds));
    localStorage.setItem(STORAGE_CHECK, JSON.stringify(checkedIndices));
    document.getElementById('savedBadge').textContent = savedIds.length;
    document.getElementById('savedCitiesCount').textContent = `${savedIds.length}`;
}

function applyStaticTexts() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    const t = {
        ar: {
            brandTitle: 'خريطة المغرب السياحية • MAROC ATLAS',
            brandSub: 'خريطة حقيقية • مدن المغرب • الطقس • مخطط الرحلة • 3 لغات',
            navMap: 'الخريطة والمدن',
            navPlan: 'مخطط الرحلة والميزانية',
            navGuide: 'الدليل والتجهيزات',
            mapHeading: 'خريطة المغرب الحقيقية',
            resetView: 'عرض المغرب',
            layerBtn: isDarkTile ? 'نمط الخريطة: داكن' : 'نمط الخريطة: نهاري',
            searchPlaceholder: 'ابحث عن مدينة أو جهة...',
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
            brandSub: 'Carte réelle • Villes du Maroc • Météo • Itinéraire • 3 langues',
            navMap: 'Carte & Villes',
            navPlan: 'Itinéraire & Budget',
            navGuide: 'Guide & Checklist',
            mapHeading: 'Carte réelle du Maroc',
            resetView: 'Vue Maroc',
            layerBtn: isDarkTile ? 'Carte : Sombre' : 'Carte : Clair',
            searchPlaceholder: 'Rechercher une ville ou région...',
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
            brandSub: 'Real Map • Moroccan Cities • Weather • Trip Planner • 3 Languages',
            navMap: 'Map & Cities',
            navPlan: 'Trip & Budget',
            navGuide: 'Guide & Checklist',
            mapHeading: 'Real Map of Morocco',
            resetView: 'Morocco View',
            layerBtn: isDarkTile ? 'Map Style: Dark' : 'Map Style: Light',
            searchPlaceholder: 'Search a city or region...',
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
        return `${ar.name} ${ar.region} ${fr.name} ${en.name}`.toLowerCase().includes(q);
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
        ar: { atm: 'جو المدينة', lm: 'أبرز المعالم', tip: 'نصيحة عملية', saveBtn: isSaved ? '✓ محفوظة في الرحلة' : '+ أضف لمخطط الرحلة', goPlan: 'الذهاب لمخطط الرحلة' },
        fr: { atm: 'Ambiance de la ville', lm: 'Sites et lieux clés', tip: 'Conseil pratique', saveBtn: isSaved ? '✓ Enregistrée' : '+ Ajouter à l’itinéraire', goPlan: 'Voir l’itinéraire' },
        en: { atm: 'City Atmosphere', lm: 'Key Landmarks', tip: 'Practical Tip', saveBtn: isSaved ? '✓ Saved in Trip' : '+ Add to Trip Plan', goPlan: 'Open Trip Plan' }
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
    const pool = savedIds.length ? CITIES.filter(c => savedIds.includes(c.id)) : CITIES.slice(0, 3);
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
