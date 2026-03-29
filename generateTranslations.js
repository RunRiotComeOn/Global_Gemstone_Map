const fs = require('fs');

const gemstonesFile = fs.readFileSync('./src/data/gemstones.ts', 'utf-8');

// We will use a simple regex to extract the data, or just evaluate it.
// Since it's TS, we can transpile it or just use regex.
// Actually, let's just write the translations manually in the script to generate the file.

const translations = `export const filterTranslations: Record<string, string> = {
  '红色': 'Red', '蓝色': 'Blue', '绿色': 'Green', '橙色': 'Orange', '无色/白色': 'Colorless/White', '黑色': 'Black', '黄色': 'Yellow', '紫色': 'Purple', '多色': 'Multicolor', '粉色': 'Pink',
  '常见': 'Common', '稀有': 'Rare', '极稀有': 'Very Rare', '传奇': 'Legendary',
  '氧化物 (刚玉)': 'Oxide (Corundum)', '硅酸盐 (绿柱石)': 'Silicate (Beryl)', '硅酸盐 (含铜碧玺)': 'Silicate (Cuprian Tourmaline)', '硅酸盐 (石榴石)': 'Silicate (Garnet)', '有机物 (碳酸钙)': 'Organic (Calcium Carbonate)', '硅酸盐 (辉石)': 'Silicate (Pyroxene)', '氧化物 (石英)': 'Oxide (Quartz)', '含水二氧化硅': 'Hydrated Silica', '碳元素': 'Carbon', '氧化物 (尖晶石)': 'Oxide (Spinel)', '硅酸盐 (钙铝榴石)': 'Silicate (Grossular)', '硅酸盐 (钙铁榴石)': 'Silicate (Andradite)', '硅酸盐 (黝帘石)': 'Silicate (Zoisite)', '氧化物 (金绿宝石)': 'Oxide (Chrysoberyl)', '硅酸盐 (碧玺)': 'Silicate (Tourmaline)', '硅酸盐 (辉石族)': 'Silicate (Pyroxene Group)', '硅酸盐': 'Silicate', '硅酸盐 (长石)': 'Silicate (Feldspar)',
  '爱情': 'Love', '权力': 'Power', '激情': 'Passion', '智慧': 'Wisdom', '忠诚': 'Loyalty', '高贵': 'Nobility', '希望': 'Hope', '重生': 'Rebirth', '财富': 'Wealth', '勇气': 'Courage', '平静': 'Calmness', '青春': 'Youth', '奇迹': 'Miracle', '独特': 'Uniqueness', '灵感': 'Inspiration', '活力': 'Vitality', '热情': 'Enthusiasm', '创造力': 'Creativity', '纯洁': 'Purity', '圆满': 'Perfection', '神秘': 'Mystery', '独立': 'Independence', '魅力': 'Charm', '优雅': 'Elegance', '温柔': 'Gentleness', '纯真': 'Innocence', '尊贵': 'Dignity', '辉煌': 'Glory', '好运': 'Good Luck', '健康': 'Health', '美德': 'Virtue', '清醒': 'Clarity', '宁静': 'Tranquility', '真相': 'Truth', '永恒': 'Eternity', '力量': 'Strength', '深邃': 'Profoundness', '专注': 'Focus', '生机': 'Vitality', '繁荣': 'Prosperity', '闪耀': 'Shine', '灵性': 'Spirituality', '转变': 'Transformation', '神圣的爱': 'Divine Love', '治愈': 'Healing', '平衡': 'Balance', '觉醒': 'Awakening', '神圣': 'Sacredness', '仁慈': 'Benevolence', '和平': 'Peace', '幸福': 'Happiness', '光明': 'Light', '直觉': 'Intuition', '女性能量': 'Feminine Energy', '新起点': 'New Beginnings'
};

export const gemstoneTranslations: Record<string, { basicInfoEn: string; nameOriginEn: string; storyEn: string; }> = {
  'ruby': {
    basicInfoEn: 'Ruby is a variety of corundum, primarily composed of aluminum oxide, colored red by trace amounts of chromium. It has a hardness of 9, second only to diamond.',
    nameOriginEn: 'The name Ruby comes from the Latin "ruber", meaning red.',
    storyEn: 'In ancient India, ruby was called the "King of Gemstones". People believed it contained an inextinguishable flame that protected the wearer and brought wealth and love. European royalty often set it in crowns to symbolize supreme power.'
  },
  'sapphire': {
    basicInfoEn: 'Sapphire is also a variety of corundum. Except for red corundum (ruby), all other colors are called sapphire. The classic blue is due to titanium and iron.',
    nameOriginEn: 'Derived from Latin "sapphirus" and Greek "sappheiros", meaning blue stone.',
    storyEn: 'In medieval Europe, sapphire was considered sacred, worn by clergy to symbolize heaven. It is also a popular engagement ring stone, symbolizing loyalty, like Princess Diana\\'s famous ring.'
  },
  'emerald': {
    basicInfoEn: 'Emerald is the most precious member of the beryl family, colored rich green by chromium or vanadium. Hardness 7.5-8, often containing natural inclusions called "jardin".',
    nameOriginEn: 'Derived from Old French "esmeraude" and Greek "smaragdos", meaning green stone.',
    storyEn: 'Cleopatra favored emeralds and even named mines after herself. Ancients believed it granted foresight, cured eye diseases, and relieved fatigue.'
  },
  'aquamarine': {
    basicInfoEn: 'Aquamarine belongs to the beryl family like emerald, colored clear light blue like seawater by trace amounts of ferrous iron.',
    nameOriginEn: 'Derived from Latin "aqua marina", meaning "seawater".',
    storyEn: 'Legend says aquamarine originated from the sea bottom. Ancient sailors wore it believing it calmed waves and ensured safe voyages, hence "Sailor\\'s Stone".'
  },
  'paraiba': {
    basicInfoEn: 'Paraiba is the most precious and rare tourmaline. Containing copper and manganese, it exhibits a stunning, seemingly self-luminous "neon blue" or "electric blue".',
    nameOriginEn: 'Named after its initial discovery site: Paraíba state, Brazil.',
    storyEn: 'Discovered in Brazil in 1989, its breathtaking neon color shocked the gem world. True Brazilian Paraiba is extremely rare and often more expensive than top diamonds.'
  },
  'fanta': {
    basicInfoEn: 'Fanta stone is spessartite garnet, named for its bright, pure orange color resembling Fanta soda, without brown tones.',
    nameOriginEn: 'Commercially named after the famous orange soda "Fanta" due to its similar color.',
    storyEn: 'Though spessartite was known, it only became highly sought-after in high jewelry after pure, bright "Fanta" grade rough was found in Namibia.'
  },
  'australian-white-pearl': {
    basicInfoEn: 'Produced by the silver-lipped oyster in NW Australia, it is one of the largest and most valuable pearls, known for its thick nacre and satiny silver-white luster.',
    nameOriginEn: 'Named for its primary origin in Australian waters and the South Sea silver-lipped oyster.',
    storyEn: 'Cultivating a high-quality Australian white pearl takes years, and the oysters demand pristine environments. They are hailed as the "King of Pearls".'
  },
  'tahitian-black-pearl': {
    basicInfoEn: 'Produced by the black-lipped oyster in French Polynesia. Its charm lies in the rich overtones of peacock green, aquamarine, and purplish-red on a black base.',
    nameOriginEn: 'Named after Tahiti, the main trading hub in French Polynesia.',
    storyEn: 'In Polynesian myth, the god of peace and harvest gifted black pearls to humans. Each pearl\\'s color is unique, like capturing the tropical night sky and auroras.'
  },
  'akoya-pearl': {
    basicInfoEn: 'Primarily produced by the Akoya oyster in Japanese waters. Though small (5-9mm), they are famous for their mirror-like luster ("little lightbulbs") and pink overtones.',
    nameOriginEn: '"Akoya" is the Japanese name for the oyster that produces these pearls.',
    storyEn: 'Akoya pearls are the origin of modern pearl culturing. Kokichi Mikimoto successfully cultured the first semi-spherical pearl in the late 19th century.'
  },
  'golden-pearl': {
    basicInfoEn: 'Produced by the gold-lipped oyster in Southeast Asia. Ranging from light champagne to deep pure gold, they are large, luxurious, and the most opulent pearls.',
    nameOriginEn: 'Named for their golden color and South Pacific origin.',
    storyEn: 'The gold-lipped oyster requires strict environmental conditions and a long growth cycle. A flawless deep golden pearl is extremely rare and favored by royalty.'
  },
  'jade': {
    basicInfoEn: 'Jadeite is a type of jade, primarily composed of the mineral jadeite. High-quality translucent emerald-green jadeite is called "Imperial Green".',
    nameOriginEn: 'The Chinese word "Feicui" originally referred to a brightly colored bird.',
    storyEn: 'In Chinese culture, jade holds supreme status, symbolizing a gentleman\\'s virtues. "Gold has a price, jade is priceless." It carries profound cultural meaning.'
  },
  'amethyst': {
    basicInfoEn: 'Amethyst is the most precious quartz, colored a captivating purple by trace iron elements.',
    nameOriginEn: 'Derived from Greek "amethystos", meaning "not intoxicated".',
    storyEn: 'Ancient Greeks believed wearing it or drinking from amethyst cups prevented drunkenness. It is the February birthstone, symbolizing honesty and inner peace.'
  },
  'opal': {
    basicInfoEn: 'Opal is amorphous hydrated silica, famous for its "play-of-color", showing rainbow-like hues on a single stone.',
    nameOriginEn: 'Derived from Sanskrit "upala", meaning precious stone.',
    storyEn: 'Ancient Romans saw it as a symbol of hope and purity. Arab legends said opals fell from the sky with lightning, giving them their flashing colors.'
  },
  'diamond': {
    basicInfoEn: 'Diamond is polished adamantine, formed from pure carbon under extreme heat and pressure deep in the Earth. It is the hardest known natural substance.',
    nameOriginEn: 'Derived from Ancient Greek "adamas", meaning invincible or untamable.',
    storyEn: 'Ancient Greeks thought diamonds were fallen star fragments or tears of gods. In the 15th century, Archduke Maximilian I gave a diamond ring for engagement, starting the tradition.'
  },
  'jedi-spinel': {
    basicInfoEn: 'A top variety of spinel with extremely strong red fluorescence, glowing like a light source even in the dark, jokingly called "Jedi" by gemologists.',
    nameOriginEn: 'Named by GIA gemologist Vincent Pardieu, inspired by the glowing red lightsabers of Jedi knights in Star Wars.',
    storyEn: 'Historically often mistaken for ruby. The famous "Black Prince\\'s Ruby" on the British crown is actually a red spinel. Jedi spinel brought spinel into its own spotlight.'
  },
  'cobalt-spinel': {
    basicInfoEn: 'Colored a unique rich blue by trace cobalt, it is one of the rarest and most expensive color varieties of spinel.',
    nameOriginEn: 'Named after its coloring element, Cobalt.',
    storyEn: 'High-quality cobalt spinel has extremely low yield. Its pure blue can rival top sapphires, frequently setting record prices at auctions.'
  },
  'tsavorite': {
    basicInfoEn: 'A green grossular garnet, colored vivid emerald-green by trace vanadium or chromium, with high refractive index and dispersion.',
    nameOriginEn: 'Named by Tiffany & Co. after its discovery site: Tsavo National Park in Kenya.',
    storyEn: 'Discovered in 1967 by Scottish geologist Campbell Bridges. Rivaling emerald in color but with higher clarity and fire, it quickly became a high jewelry favorite.'
  },
  'demantoid': {
    basicInfoEn: 'The most expensive garnet variety (andradite). Its dispersion is higher than diamond, giving it stunning rainbow fire.',
    nameOriginEn: 'Derived from Dutch "demant" (diamond), named for its diamond-like strong fire.',
    storyEn: 'Discovered in Russia\\'s Ural Mountains in the 19th century, it became a favorite of the Russian Tsar. Russian demantoids often contain unique "horsetail" inclusions.'
  },
  'tanzanite': {
    basicInfoEn: 'A blue variety of zoisite with strong pleochroism, showing blue, purplish-red, and yellow-green from different angles.',
    nameOriginEn: 'Named by Tiffany & Co. after its only source: Tanzania.',
    storyEn: 'Discovered in 1967 at the foothills of Mt. Kilimanjaro. Legend says a lightning-induced grass fire roasted brown stones into mesmerizing violet-blue, found by Maasai herders.'
  },
  'morganite': {
    basicInfoEn: 'The pink member of the beryl family, related to emerald and aquamarine. Colored soft pink to peach by manganese.',
    nameOriginEn: 'Named by Tiffany gemologist George Kunz after American financier and gem collector J.P. Morgan.',
    storyEn: 'Radiating a gentle pink glow, morganite is believed to awaken love and compassion, becoming a highly popular choice for engagement rings recently.'
  },
  'alexandrite': {
    basicInfoEn: 'A color-change variety of chrysoberyl, known as "emerald by day, ruby by night", showing completely different colors under different light sources.',
    nameOriginEn: 'Reportedly discovered on the coming-of-age day of Russian Tsar Alexander II, hence named after him.',
    storyEn: 'Its color change matched the Russian Imperial army colors (green and red), making it the national stone of Russia at the time. Today, high-quality alexandrite is extremely rare.'
  },
  'padparadscha': {
    basicInfoEn: 'A fancy sapphire possessing both pink and orange tones, usually in a 30%-70% ratio, hailed as the "one-in-five miracle".',
    nameOriginEn: 'Derived from Sanskrit/Sinhalese "Padma raga", meaning "color of the lotus flower".',
    storyEn: 'Originally found only in Sri Lanka, locals considered its color sacred. It is the most precious fancy sapphire and the center stone of Princess Eugenie\\'s engagement ring.'
  },
  'rubellite': {
    basicInfoEn: 'The most precious red tourmaline, ranging from purplish-red to deep red, maintaining its rich red tone without brown under different lights.',
    nameOriginEn: 'Derived from Latin "rubellus", meaning "reddish", hinting at its similarity to ruby.',
    storyEn: 'In ancient times, many stones thought to be rubies were actually rubellites. Russian Empress Catherine II loved this richly colored gem and collected huge rubellite carvings.'
  },
  'jadeite': {
    basicInfoEn: 'A type of jadeite jade, famous for its fine texture and rich colors (especially emerald green), holding extremely high status in Asian culture.',
    nameOriginEn: 'The Chinese word "Feicui" originally referred to a brightly colored bird, red for male and green for female.',
    storyEn: 'Introduced to China during the Qing Dynasty, it was fanatically pursued by royalty, especially Empress Dowager Cixi. Top-tier "Imperial Green" jadeite is priceless.'
  },
  'peridot': {
    basicInfoEn: 'An idiochromatic gem, ranging from yellow-green to deep green-yellow. Its color is determined by internal iron, one of the few gems existing in only one color.',
    nameOriginEn: 'Possibly from Arabic "faridat" (gem) or Old French "peritot".',
    storyEn: 'Ancient Egyptians called it the "Gem of the Sun", believing it dispelled night terrors. Native Hawaiians saw it as the tears of volcano goddess Pele. Also found in meteorites.'
  },
  'moonstone': {
    basicInfoEn: 'Formed by alternating layers of orthoclase and albite. Light scattering within creates a ghostly blue or white glow called "adularescence".',
    nameOriginEn: 'Named because its shimmering surface resembles hazy moonlight.',
    storyEn: 'Ancient Romans believed it was formed from solidified moonlight. In India, it is sacred and displayed only on yellow cloth. Widely used by René Lalique during Art Nouveau.'
  }
};

export const originTranslations: Record<string, { locationNameEn: string; descriptionEn: string; }> = {
  'ruby-1': { locationNameEn: 'Mogok, Myanmar', descriptionEn: 'The world\\'s most famous source of high-quality rubies, renowned for the "pigeon blood" red.' },
  'ruby-2': { locationNameEn: 'Montepuez, Mozambique', descriptionEn: 'An important ruby mining area discovered in recent years, with large output and excellent quality.' },
  'sapphire-1': { locationNameEn: 'Kashmir', descriptionEn: 'Legendary sapphire origin, known for its velvety "cornflower blue", now extremely rare.' },
  'sapphire-2': { locationNameEn: 'Ratnapura, Sri Lanka', descriptionEn: 'Known as the "City of Gems", producing high-quality sapphires, including the famous "Padparadscha".' },
  'emerald-1': { locationNameEn: 'Muzo, Colombia', descriptionEn: 'The world\\'s top emerald origin, producing intensely colored emeralds known as "Muzo Green".' },
  'emerald-2': { locationNameEn: 'Panjshir, Afghanistan', descriptionEn: 'Produces high-quality emeralds with excellent color and high clarity.' },
  'aquamarine-1': { locationNameEn: 'Santa Maria, Brazil', descriptionEn: 'Produces the deepest, highest-quality aquamarines, known as "Santa Maria color".' },
  'aquamarine-2': { locationNameEn: 'Skardu, Pakistan', descriptionEn: 'Produces aquamarines with huge crystals and extremely high clarity.' },
  'paraiba-1': { locationNameEn: 'Paraíba, Brazil', descriptionEn: 'The initial discovery site of Paraiba tourmaline, producing the purest neon blue, now nearly depleted.' },
  'paraiba-2': { locationNameEn: 'Nampula, Mozambique', descriptionEn: 'Currently the main global supplier of Paraiba tourmaline, beautiful colors but usually slightly lighter than Brazilian.' },
  'fanta-1': { locationNameEn: 'Kunene, Namibia', descriptionEn: 'Famous "Fanta stone" origin, producing pure, bright spessartite without brown tones.' },
  'fanta-2': { locationNameEn: 'Nigeria', descriptionEn: 'An important global source of spessartite garnet, with large output and rich colors.' },
  'pearl-white': { locationNameEn: 'Broome, Australia', descriptionEn: 'The most famous South Sea white pearl origin, pristine waters yielding large, highly lustrous pearls.' },
  'pearl-black': { locationNameEn: 'Tahiti, French Polynesia', descriptionEn: 'The absolute main producing area for black pearls, famous for unique overtones like peacock green.' },
  'pearl-akoya': { locationNameEn: 'Toba, Mie Prefecture, Japan', descriptionEn: 'The birthplace and core producing area of Akoya pearls, known for their strong "little lightbulb" luster.' },
  'pearl-golden': { locationNameEn: 'Palawan, Philippines', descriptionEn: 'The world\\'s top South Sea golden pearl origin, producing richly colored "deep gold" pearls.' },
  'jade-1': { locationNameEn: 'Hpakant, Myanmar', descriptionEn: 'Almost all of the world\\'s highest-quality jadeite comes from here, including top Imperial Green.' },
  'amethyst-1': { locationNameEn: 'Rio Grande do Sul, Brazil', descriptionEn: 'The world\\'s largest amethyst producing area, famous for huge amethyst geodes.' },
  'amethyst-2': { locationNameEn: 'Artigas, Uruguay', descriptionEn: 'Produces extremely deep-colored, high-quality amethysts, known as "Uruguay Purple".' },
  'opal-1': { locationNameEn: 'Coober Pedy, Australia', descriptionEn: 'Known as the "Opal Capital of the World", producing most of the global white and crystal opals.' },
  'opal-2': { locationNameEn: 'Welo, Ethiopia', descriptionEn: 'An important opal producing area discovered recently, known for its unique "hydrophane opal" and strong play-of-color.' },
  'diamond-1': { locationNameEn: 'Kimberley, South Africa', descriptionEn: 'A historically famous diamond origin where many world-class giant diamonds were found.' },
  'diamond-2': { locationNameEn: 'Mirny, Russia', descriptionEn: 'Possesses a huge open-pit diamond mine, an important global diamond producing area.' },
  'spinel-1': { locationNameEn: 'Man Sin, Myanmar', descriptionEn: 'The iconic origin of "Jedi" spinel, producing spinels with extremely strong neon pink fluorescence.' },
  'spinel-2': { locationNameEn: 'Luc Yen, Vietnam', descriptionEn: 'The world\\'s most famous origin for high-quality cobalt spinel, producing stunning pure blue spinels.' },
  'tsavorite-1': { locationNameEn: 'Tsavo National Park, Kenya', descriptionEn: 'The discovery and naming site of tsavorite, producing richly colored top-tier tsavorites.' },
  'demantoid-1': { locationNameEn: 'Ural Mountains, Russia', descriptionEn: 'The most legendary demantoid origin, where stones often feature the iconic "horsetail" inclusions.' },
  'demantoid-2': { locationNameEn: 'Erongo, Namibia', descriptionEn: 'An important modern demantoid producing area, yielding brightly colored stones with high clarity.' },
  'tanzanite-1': { locationNameEn: 'Merelani Hills, Tanzania', descriptionEn: 'The only known tanzanite origin in the world, located at the foothills of Mount Kilimanjaro.' },
  'morganite-1': { locationNameEn: 'Madagascar', descriptionEn: 'The first discovery site of morganite, still producing high-quality peach-colored morganites today.' },
  'morganite-2': { locationNameEn: 'Minas Gerais, Brazil', descriptionEn: 'The world\\'s largest morganite producing area, yielding large quantities of soft pink beryl.' },
  'alexandrite-1': { locationNameEn: 'Ural Mountains, Russia', descriptionEn: 'The initial discovery site of alexandrite. Though output is minimal, its color change is the industry benchmark.' },
  'alexandrite-2': { locationNameEn: 'Hematita, Brazil', descriptionEn: 'An important alexandrite mine discovered in 1987, producing many large, high-quality stones with obvious color change.' },
  'padparadscha-1': { locationNameEn: 'Sri Lanka', descriptionEn: 'The classic and most famous origin of padparadscha, producing soft, lotus-like beautiful gems.' },
  'padparadscha-2': { locationNameEn: 'Madagascar', descriptionEn: 'An important recent padparadscha origin, colors are usually slightly deeper than those from Sri Lanka.' },
  'rubellite-1': { locationNameEn: 'Minas Gerais, Brazil', descriptionEn: 'One of the most important rubellite producing areas globally, yielding richly colored purplish-red tourmalines.' },
  'rubellite-2': { locationNameEn: 'Nigeria', descriptionEn: 'An important African rubellite origin, famous for large, high-clarity red tourmalines.' },
  'jadeite-1': { locationNameEn: 'Hpakant, Myanmar', descriptionEn: 'The world\\'s highest quality and almost only commercial-grade jadeite origin, famous for Imperial Green.' },
  'peridot-1': { locationNameEn: 'Zabargad, Egypt', descriptionEn: 'The world\\'s oldest peridot mine, with a mining history dating back to ancient Egypt.' },
  'peridot-2': { locationNameEn: 'San Carlos, Arizona, USA', descriptionEn: 'Currently the largest commercial peridot producing area globally, mainly yielding small to medium stones.' },
  'peridot-3': { locationNameEn: 'Dunhua, China', descriptionEn: 'An important origin for high-quality peridot, with bright colors and high clarity.' },
  'moonstone-1': { locationNameEn: 'Sri Lanka', descriptionEn: 'The most famous origin for high-quality moonstone, known for transparent stones with captivating blue adularescence.' },
  'moonstone-2': { locationNameEn: 'India', descriptionEn: 'Produces moonstones in various colors, including special varieties with cat\\'s eye or star effects.' }
};
`;

fs.writeFileSync('./src/data/translations.ts', translations);
console.log('Translations generated.');
