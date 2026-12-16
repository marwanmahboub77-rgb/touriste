const CITIES = [
    {
        id: 'tangier',
        x: 206, y: 55,
        lat: 35.7595, lon: -5.8340,
        seasonalTemp: '18°C',
        seasonalDesc: { ar: 'نسيم بحري معتدل (تقدير موسمي)', fr: 'Brise marine douce (estimation saisonnière)', en: 'Mild sea breeze (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Tangier_harbour_and_medina.jpg/800px-Tangier_harbour_and_medina.jpg', caption: 'طنجة — الواجهة البحرية' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Cape_Spartel_lighthouse_Morocco.jpg/800px-Cape_Spartel_lighthouse_Morocco.jpg', caption: 'رأس سبارتل — طنجة' }
        ],
        i18n: {
            ar: {
                name: 'طنجة',
                region: 'طنجة تطوان الحسيمة',
                atmosphere: 'جو بحري حيوي يجمع بين نسيم البحر الأبيض المتوسط والمحيط الأطلسي مع حركة نشطة على الكورنيش والمدينة العتيقة.',
                landmarks: ['كورنيش طنجة والواجهة البحرية', 'القصبة والمدينة العتيقة', 'منارة رأس سبارتل والمطلات البحرية'],
                tip: 'مناسبة للتمشي على الكورنيش والاطلاع على المعالم الساحلية؛ يُستحسن أخذ سترة خفيفة مساءً.'
            },
            fr: {
                name: 'Tanger',
                region: 'Tanger-Tétouan-Al Hoceïma',
                atmosphere: 'Ambiance maritime dynamique entre Méditerranée et Atlantique, avec une corniche animée et une médina chargée d’histoire.',
                landmarks: ['Corniche et front de mer de Tanger', 'La Kasbah et la vieille médina', 'Phare du Cap Spartel et points de vue'],
                tip: 'Idéale pour les balades côtières ; prévoyez une veste légère en fin de journée.'
            },
            en: {
                name: 'Tangier',
                region: 'Tangier-Tetouan-Al Hoceima',
                atmosphere: 'Lively coastal atmosphere where the Mediterranean meets the Atlantic, featuring a scenic promenade and historic medina.',
                landmarks: ['Tangier Corniche & Waterfront', 'The Kasbah & Old Medina', 'Cape Spartel Lighthouse & Overlooks'],
                tip: 'Great for coastal walks; bring a light layer for breezy evenings.'
            }
        }
    },
    {
        id: 'chefchaouen',
        x: 224, y: 74,
        lat: 35.1688, lon: -5.2636,
        seasonalTemp: '16°C',
        seasonalDesc: { ar: 'هواء جبلي نقي (تقدير موسمي)', fr: 'Air de montagne frais (estimation saisonnière)', en: 'Crisp mountain air (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Chefchaouen%2C_Morocco.jpg/800px-Chefchaouen%2C_Morocco.jpg', caption: 'شفشاون — الأزقة الزرقاء' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Outa_el_Hammam_square%2C_Chefchaouen.jpg/800px-Outa_el_Hammam_square%2C_Chefchaouen.jpg', caption: 'ساحة وطاء الحمام' }
        ],
        i18n: {
            ar: {
                name: 'شفشاون',
                region: 'طنجة تطوان الحسيمة',
                atmosphere: 'جو جبلي هادئ وسط جبال الريف تطبعه الألوان الزرقاء للأزقة والسكون النسبي مقارنة بالمدن الكبرى.',
                landmarks: ['أزقة المدينة الزرقاء', 'ساحة وطاء الحمام', 'المسالك الجبلية المحيطة'],
                tip: 'الأحذية المريحة ضرورية بسبب الأزقة المنحدرة والسلالم؛ الصباح الباكر يمنح هدوءاً أكبر.'
            },
            fr: {
                name: 'Chefchaouen',
                region: 'Tanger-Tétouan-Al Hoceïma',
                atmosphere: 'Atmosphère montagnarde paisible dans le Rif, marquée par les ruelles bleues et un rythme doux.',
                landmarks: ['Ruelles bleues de la médina', 'Place Outa el Hammam', 'Sentiers naturels à proximité'],
                tip: 'Prévoyez des chaussures confortables pour les pentes et escaliers ; le matin est particulièrement calme.'
            },
            en: {
                name: 'Chefchaouen',
                region: 'Tangier-Tetouan-Al Hoceima',
                atmosphere: 'Calm mountain mood nestled in the Rif range, known for blue-washed alleys and a relaxed pace.',
                landmarks: ['Blue-washed Medina Alleys', 'Outa el Hammam Square', 'Nearby Mountain Trails'],
                tip: 'Wear comfortable walking shoes for sloped streets and steps; early mornings are quiet.'
            }
        }
    },
    {
        id: 'rabat',
        x: 172, y: 122,
        lat: 34.0209, lon: -6.8416,
        seasonalTemp: '19°C',
        seasonalDesc: { ar: 'مناخ أطلسي معتدل (تقدير موسمي)', fr: 'Climat atlantique tempéré (estimation saisonnière)', en: 'Temperate Atlantic climate (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Kasbah_of_the_Udayas%2C_Rabat.jpg/800px-Kasbah_of_the_Udayas%2C_Rabat.jpg', caption: 'قصبة الوداية — الرباط' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Hassan_Tower_Rabat.jpg/800px-Hassan_Tower_Rabat.jpg', caption: 'صومعة حسان — الرباط' }
        ],
        i18n: {
            ar: {
                name: 'الرباط',
                region: 'الرباط سلا القنيطرة',
                atmosphere: 'جو منظم وهادئ يجمع بين النسيم الأطلسي ومصب وادي أبي رقراق والفضاءات التاريخية المفتوحة.',
                landmarks: ['قصبة الوداية', 'صومعة حسان وضريح محمد الخامس', 'كورنيش أبي رقراق والواجهة البحرية'],
                tip: 'مدينة مريحة للتنقل والمشي؛ يُنصح بزيارة القصبة صباحاً للاستمتاع بالإضاءة والهدوء.'
            },
            fr: {
                name: 'Rabat',
                region: 'Rabat-Salé-Kénitra',
                atmosphere: 'Cadre serein et structuré alliant brise atlantique, estuaire du Bouregreg et sites historiques.',
                landmarks: ['Kasbah des Oudayas', 'Tour Hassan et Mausolée Mohammed V', 'Corniche et rives du Bouregreg'],
                tip: 'Ville agréable à parcourir à pied ; privilégiez le matin pour visiter la Kasbah.'
            },
            en: {
                name: 'Rabat',
                region: 'Rabat-Sale-Kenitra',
                atmosphere: 'Composed, welcoming setting blending Atlantic breezes, the Bouregreg riverfront, and historic landmarks.',
                landmarks: ['Kasbah of the Udayas', 'Hassan Tower & Mausoleum', 'Bouregreg Riverfront & Coast'],
                tip: 'Easy to explore on foot; morning hours offer calm lighting around the kasbah.'
            }
        }
    },
    {
        id: 'fes',
        x: 234, y: 126,
        lat: 34.0181, lon: -5.0078,
        seasonalTemp: '17°C',
        seasonalDesc: { ar: 'جو قاري معتدل (تقدير موسمي)', fr: 'Climat continental doux (estimation saisonnière)', en: 'Mild inland climate (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Bab_Bou_Jeloud%2C_Fes.jpg/800px-Bab_Bou_Jeloud%2C_Fes.jpg', caption: 'باب بوجلود — فاس' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Chouara_Tannery_Fes.jpg/800px-Chouara_Tannery_Fes.jpg', caption: 'دار الدباغة التقليدية — فاس' }
        ],
        i18n: {
            ar: {
                name: 'فاس',
                region: 'فاس مكناس',
                atmosphere: 'أجواء تراثية عريقة داخل أزقة المدينة العتيقة مع حركية حرفية تقليدية وعمارة تاريخية.',
                landmarks: ['فاس البالي وباب بوجلود', 'المدارس التاريخية والأسواق الحرفية', 'دباغة الجلود التقليدية'],
                tip: 'الأزقة متشابكة؛ من الأفضل تحديد نقاط معروفة للتوجه أو الاستعانة بإرشاد محلي عند الحاجة.'
            },
            fr: {
                name: 'Fès',
                region: 'Fès-Meknès',
                atmosphere: 'Atmosphère patrimoniale marquée par une médina dense, l’artisanat traditionnel et l’architecture historique.',
                landmarks: ['Fès el-Bali et Bab Bou Jeloud', 'Médersas historiques et souks', 'Tanneries traditionnelles'],
                tip: 'La médina est dédaléenne ; repérez les portes principales et prévoyez un itinéraire clair.'
            },
            en: {
                name: 'Fes',
                region: 'Fes-Meknes',
                atmosphere: 'Rich heritage atmosphere with a dense historic medina, traditional crafts, and classic architecture.',
                landmarks: ['Fes el-Bali & Bab Bou Jeloud', 'Historic Madrasas & Craft Souks', 'Traditional Leather Tanneries'],
                tip: 'The old medina has winding alleys; note main gates and plan routes ahead.'
            }
        }
    },
    {
        id: 'marrakech',
        x: 162, y: 215,
        lat: 31.6295, lon: -7.9811,
        seasonalTemp: '22°C',
        seasonalDesc: { ar: 'شمس ودفء نهاراً (تقدير موسمي)', fr: 'Ensoleillé en journée (estimation saisonnière)', en: 'Sunny daytime weather (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Koutoubia_Mosque_Marrakech.jpg/800px-Koutoubia_Mosque_Marrakech.jpg', caption: 'مسجد الكتبية — مراكش' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Jemaa_el-Fnaa_Marrakech.jpg/800px-Jemaa_el-Fnaa_Marrakech.jpg', caption: 'ساحة جامع الفنا — مراكش' }
        ],
        i18n: {
            ar: {
                name: 'مراكش',
                region: 'مراكش آسفي',
                atmosphere: 'جو مشمس حيوي يجمع بين الساحات المفتوحة، الأسواق النابضة بالحركة، والحدائق الظليلة.',
                landmarks: ['ساحة جامع الفنا والمدينة العتيقة', 'صومعة ومسجد الكتبية', 'الحدائق والمعالم التاريخية'],
                tip: 'يُفضل الاستفسار عن الأسعار مسبقاً في الخدمات والأسواق، وشرب الماء بانتظام نهاراً.'
            },
            fr: {
                name: 'Marrakech',
                region: 'Marrakech-Safi',
                atmosphere: 'Ambiance ensoleillée et animée mêlant places ouvertes, souks vivants et jardins ombragés.',
                landmarks: ['Place Jemaa el-Fna et médina', 'Mosquée et minaret de la Koutoubia', 'Jardins et sites historiques'],
                tip: 'Renseignez-vous sur les tarifs avant tout achat ou prestation et hydratez-vous en journée.'
            },
            en: {
                name: 'Marrakech',
                region: 'Marrakech-Safi',
                atmosphere: 'Vibrant, sunny setting combining lively open squares, bustling souks, and shaded gardens.',
                landmarks: ['Jemaa el-Fna Square & Medina', 'Koutoubia Mosque', 'Historic Gardens & Landmarks'],
                tip: 'Confirm prices upfront before purchasing services or goods, and stay hydrated.'
            }
        }
    },
    {
        id: 'essaouira',
        x: 132, y: 212,
        lat: 31.5085, lon: -9.7595,
        seasonalTemp: '19°C',
        seasonalDesc: { ar: 'نسيم أطلسي منعش (تقدير موسمي)', fr: 'Brise atlantique fraîche (estimation saisonnière)', en: 'Fresh Atlantic breeze (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Essaouira_port%2C_Morocco.jpg/800px-Essaouira_port%2C_Morocco.jpg', caption: 'ميناء الصويرة' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Skala_de_la_Ville_Essaouira.jpg/800px-Skala_de_la_Ville_Essaouira.jpg', caption: 'أسوار الصقالة — الصويرة' }
        ],
        i18n: {
            ar: {
                name: 'الصويرة',
                region: 'مراكش آسفي',
                atmosphere: 'جو ساحلي منعش على المحيط الأطلسي يتميز بالنسيم البحري، الأسوار الحجرية، والميناء التقليدي.',
                landmarks: ['ميناء الصويرة والأسوار البحرية', 'المدينة العتيقة والسقالة', 'الشاطئ والواجهة الأطلسية'],
                tip: 'قد تكون الرياح نشطة في بعض الأيام؛ يُستحسن حمل سترة واقية من الرياح.'
            },
            fr: {
                name: 'Essaouira',
                region: 'Marrakech-Safi',
                atmosphere: 'Atmosphère côtière rafraîchie par l’Atlantique, marquée par les remparts et le port.',
                landmarks: ['Port d’Essaouira et remparts', 'Médina et Skala', 'Plage et front atlantique'],
                tip: 'Le vent peut être soutenu selon les jours ; emportez un coupe-vent.'
            },
            en: {
                name: 'Essaouira',
                region: 'Marrakech-Safi',
                atmosphere: 'Refreshing Atlantic coastal mood characterized by ocean breezes, stone ramparts, and the harbor.',
                landmarks: ['Essaouira Harbor & Ramparts', 'Old Medina & Skala', 'Atlantic Beachfront'],
                tip: 'Coastal winds can pick up on some days; pack a windproof jacket.'
            }
        }
    },
    {
        id: 'agadir',
        x: 126, y: 268,
        lat: 30.4278, lon: -9.5981,
        seasonalTemp: '21°C',
        seasonalDesc: { ar: 'مناخ ساحلي معتدل (تقدير موسمي)', fr: 'Climat côtier doux (estimation saisonnière)', en: 'Mild coastal weather (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Agadir_beach_promenade.jpg/800px-Agadir_beach_promenade.jpg', caption: 'كورنيش وشاطئ أكادير' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Agadir_Oufella_ruins.jpg/800px-Agadir_Oufella_ruins.jpg', caption: 'أكادير أوفلا' }
        ],
        i18n: {
            ar: {
                name: 'أكادير',
                region: 'سوس ماسة',
                atmosphere: 'جو ساحلي لطيف ومستقر نسبياً مع شاطئ ممتد وممرات بحرية وإطلالات مرتفعة على المدينة.',
                landmarks: ['شاطئ أكادير والكورنيش', 'مرتفع أكادير أوفلا', 'الأسواق المحلية والرحلات القريبة'],
                tip: 'مناسبة للاستجمام على الساحل والتنقل المريح؛ احرص على حماية البشرة من الشمس.'
            },
            fr: {
                name: 'Agadir',
                region: 'Souss-Massa',
                atmosphere: 'Climat côtier agréable avec une longue plage, une promenade maritime et des points de vue.',
                landmarks: ['Plage et corniche d’Agadir', 'Colline d’Agadir Oufella', 'Marchés locaux et excursions proches'],
                tip: 'Idéale pour la détente en bord de mer ; pensez à la protection solaire.'
            },
            en: {
                name: 'Agadir',
                region: 'Souss-Massa',
                atmosphere: 'Pleasant coastal climate with a wide beach, seafront promenade, and hilltop views.',
                landmarks: ['Agadir Beach & Promenade', 'Agadir Oufella Overlook', 'Local Markets & Day Trips'],
                tip: 'Great for relaxed coastal stays; bring sun protection.'
            }
        }
    },
    {
        id: 'merzouga',
        x: 242, y: 224,
        lat: 31.0994, lon: -4.0126,
        seasonalTemp: '24°C',
        seasonalDesc: { ar: 'صحراء جافة وسماء صافية (تقدير موسمي)', fr: 'Désert sec et ciel clair (estimation saisonnière)', en: 'Dry desert & clear skies (seasonal estimate)' },
        photos: [
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Erg_Chebbi_dunes%2C_Merzouga%2C_Morocco.jpg/800px-Erg_Chebbi_dunes%2C_Merzouga%2C_Morocco.jpg', caption: 'كثبان عرق الشبي — مرزوكة' },
            { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Merzouga_desert_sunset_Morocco.jpg/800px-Merzouga_desert_sunset_Morocco.jpg', caption: 'غروب الشمس في مرزوكة' }
        ],
        i18n: {
            ar: {
                name: 'مرزوكة والصحراء',
                region: 'درعة تافيلالت',
                atmosphere: 'أجواء صحراوية هادئة ومفتوحة وسط الكثبان الرملية، مع تباين ملحوظ بين حرارة النهار وبرودة الليل.',
                landmarks: ['كثبان عرق الشبي', 'إطلالات الغروب وسماء الليل', 'الواحات والمسارات الصحراوية'],
                tip: 'احمل ماءً كافياً ونظارات شمسية وملابس تناسب برودة الليل في الصحراء.'
            },
            fr: {
                name: 'Merzouga & Désert',
                region: 'Drâa-Tafilalet',
                atmosphere: 'Ambiance désertique calme au cœur des dunes, avec un contraste marqué entre le jour et la nuit.',
                landmarks: ['Dunes de l’Erg Chebbi', 'Couchers de soleil et ciel étoilé', 'Oasis et pistes sahariennes'],
                tip: 'Emportez suffisamment d’eau, des lunettes de soleil et des vêtements chauds pour la nuit.'
            },
            en: {
                name: 'Merzouga & Desert',
                region: 'Draa-Tafilalet',
                atmosphere: 'Quiet, expansive desert setting among sand dunes, with notable shifts between daytime and night temperatures.',
                landmarks: ['Erg Chebbi Dunes', 'Desert Sunsets & Night Skies', 'Oases & Desert Routes'],
                tip: 'Carry plenty of water, sunglasses, and warm layers for cooler desert nights.'
            }
        }
    }
];

let currentLang = 'ar';
let selectedCityId = 'rabat';
const weatherCache = {};

function setDocumentLang(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

function renderMapAndPills() {
    const pinsEl = document.getElementById('mapPins');
    const pillsEl = document.getElementById('cityPills');
    pinsEl.innerHTML = '';
    pillsEl.innerHTML = '';

    CITIES.forEach(city => {
        const label = city.i18n[currentLang].name;
        const isActive = city.id === selectedCityId;

        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'pin-group' + (isActive ? ' active' : ''));
        g.setAttribute('transform', `translate(${city.x}, ${city.y})`);
        g.addEventListener('click', () => selectCity(city.id));

        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('class', 'pin-dot');
        circle.setAttribute('r', isActive ? '8.5' : '6.5');

        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('class', 'pin-label');
        text.setAttribute('x', '10');
        text.setAttribute('y', '4');
        text.textContent = label;

        g.appendChild(circle);
        g.appendChild(text);
        pinsEl.appendChild(g);

        const btn = document.createElement('button');
        btn.className = 'city-pill' + (isActive ? ' active' : '');
        btn.textContent = label;
        btn.addEventListener('click', () => selectCity(city.id));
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
    if (map[code]) return map[code][lang];
    return { ar: 'طقس متقلب', fr: 'Temps variable', en: 'Variable weather' }[lang];
}

async function loadWeather(city) {
    if (weatherCache[city.id]) {
        paintWeather(city, weatherCache[city.id]);
        return;
    }

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,weather_code,wind_speed_10m`;
    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error('Network response not ok');
        const data = await res.json();
        const cur = data.current;
        const info = {
            live: true,
            temp: Math.round(cur.temperature_2m),
            wind: Math.round(cur.wind_speed_10m),
            code: cur.weather_code
        };
        weatherCache[city.id] = info;
        paintWeather(city, info);
    } catch (_) {
        const fallbackInfo = {
            live: false,
            temp: city.seasonalTemp,
            desc: city.seasonalDesc
        };
        paintWeather(city, fallbackInfo);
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

function renderCityDetails() {
    const city = CITIES.find(c => c.id === selectedCityId) || CITIES[0];
    const d = city.i18n[currentLang];
    const headings = {
        ar: { atmosphere: 'جو المدينة', landmarks: 'أبرز المعالم', tip: 'نصيحة عملية' },
        fr: { atmosphere: 'Ambiance de la ville', landmarks: 'Sites et lieux clés', tip: 'Conseil pratique' },
        en: { atmosphere: 'City Atmosphere', landmarks: 'Key Landmarks', tip: 'Practical Tip' }
    }[currentLang];

    const container = document.getElementById('cityDetails');
    container.innerHTML = `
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
                    <div class="photo-fallback">
                        <strong>${p.caption}</strong>
                        <span>${d.name}</span>
                    </div>
                </div>
            `).join('')}
        </div>

        <div class="weather-box" id="weatherBox">
            <span style="color:var(--muted); font-size:0.88rem;">...</span>
        </div>

        <div class="info-block">
            <h3>${headings.atmosphere}</h3>
            <p>${d.atmosphere}</p>
        </div>

        <div class="info-block">
            <h3>${headings.landmarks}</h3>
            <ul class="landmarks-list">
                ${d.landmarks.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>

        <div class="info-block">
            <h3>${headings.tip}</h3>
            <p>${d.tip}</p>
        </div>
    `;

    loadWeather(city);
}

function selectCity(id) {
    selectedCityId = id;
    renderMapAndPills();
    renderCityDetails();
}

document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        currentLang = btn.dataset.lang;
        document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b === btn));
        setDocumentLang(currentLang);
        renderMapAndPills();
        renderCityDetails();
    });
});

setDocumentLang(currentLang);
renderMapAndPills();
renderCityDetails();
