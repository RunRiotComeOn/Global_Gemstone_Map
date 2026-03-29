export interface GemstoneOrigin {
  id: string;
  gemstoneId: string;
  lat: number;
  lng: number;
  locationName: string;
  description: string;
}

export interface Gemstone {
  id: string;
  name: string;
  englishName: string;
  color: string;
  colorCategory: string;
  rarity: '常见' | '稀有' | '极稀有' | '传奇';
  composition: string;
  symbolism: string[];
  basicInfo: string;
  nameOrigin: string;
  story: string;
  imageUrl: string;
}

export const gemstones: Gemstone[] = [
  {
    id: 'ruby',
    name: '红宝石',
    englishName: 'Ruby',
    color: '#FF0033', // 纯正强烈的红色
    colorCategory: '红色',
    rarity: '传奇',
    composition: '氧化物 (刚玉)',
    symbolism: ['爱情', '权力', '激情'],
    basicInfo: '红宝石是刚玉的一种，主要成分是氧化铝，因含微量元素铬而呈红色。硬度为9，仅次于钻石。',
    nameOrigin: '英文名 Ruby 源自拉丁语 "ruber"，意为红色。',
    story: '在古印度，红宝石被称为“宝石之王”。人们相信它蕴含着不灭的火焰，能保佑佩戴者平安，并带来财富和爱情。中世纪的欧洲王室常将其镶嵌在王冠上以象征至高无上的权力。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20blood%20red%20ruby%20gemstone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'sapphire',
    name: '蓝宝石',
    englishName: 'Sapphire',
    color: '#0033FF', // 深邃的皇家蓝
    colorCategory: '蓝色',
    rarity: '传奇',
    composition: '氧化物 (刚玉)',
    symbolism: ['智慧', '忠诚', '高贵'],
    basicInfo: '蓝宝石同样是刚玉的一种，除了红色的刚玉被称为红宝石外，其他颜色的刚玉都统称为蓝宝石。最经典的是由于含钛和铁而呈现的蓝色。',
    nameOrigin: '源自拉丁语 "sapphirus" 和希腊语 "sappheiros"，意为蓝色的石头。',
    story: '中世纪的欧洲，蓝宝石被视为神圣的象征，神职人员佩戴它以象征天堂。它也常被用作订婚戒指，象征忠诚和坚贞，如著名的戴安娜王妃蓝宝石戒指。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20royal%20blue%20sapphire%20gemstone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'emerald',
    name: '祖母绿',
    englishName: 'Emerald',
    color: '#00A859', // 浓郁的翠绿色，区别于海蓝宝和翡翠
    colorCategory: '绿色',
    rarity: '传奇',
    composition: '硅酸盐 (绿柱石)',
    symbolism: ['希望', '重生', '财富'],
    basicInfo: '祖母绿是绿柱石家族中最珍贵的成员，因含铬或钒元素而呈现出浓郁的翠绿色。硬度为7.5-8，常含有天然的内含物，被称为“花园”。',
    nameOrigin: '源自古法语 "esmeraude" 和希腊语 "smaragdos"，意为绿色的石头。',
    story: '埃及艳后克娄巴特拉对祖母绿情有独钟，甚至以自己的名字命名了矿山。在古代，人们相信祖母绿能赋予人预见未来的能力，并能治疗眼疾和缓解疲劳。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20deep%20green%20emerald%20gemstone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'aquamarine',
    name: '海蓝宝石',
    englishName: 'Aquamarine',
    color: '#87CEEB', // 清澈的浅天蓝色，区别于祖母绿和帕拉伊巴
    colorCategory: '蓝色',
    rarity: '稀有',
    composition: '硅酸盐 (绿柱石)',
    symbolism: ['勇气', '平静', '青春'],
    basicInfo: '海蓝宝石与祖母绿同属绿柱石家族，因含微量的二价铁离子而呈现出如海水般清澈的浅蓝色。',
    nameOrigin: '源自拉丁语 "aqua marina"，意为“海水”。',
    story: '传说中，海蓝宝石产于海底，是海水的精华。古代水手们在航海时会佩戴海蓝宝石，相信它能平息海浪，保佑航海安全，因此它也被称为“水手之石”。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20pale%20clear%20blue%20aquamarine%20gemstone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'paraiba',
    name: '帕拉伊巴碧玺',
    englishName: 'Paraiba Tourmaline',
    color: '#00FFFF', // 极具辨识度的霓虹电光蓝/青色
    colorCategory: '蓝色',
    rarity: '极稀有',
    composition: '硅酸盐 (含铜碧玺)',
    symbolism: ['奇迹', '独特', '灵感'],
    basicInfo: '帕拉伊巴是碧玺中最珍贵、最稀有的品种。由于含有铜元素和锰元素，它呈现出一种令人惊叹的、仿佛自带光源的“霓虹蓝”或“电光蓝”。',
    nameOrigin: '得名于其最初的发现地——巴西的帕拉伊巴州 (Paraíba)。',
    story: '1989年才在巴西被首次发现，其令人窒息的霓虹色彩瞬间震惊了宝石界。由于矿脉极细且开采困难，真正的巴西帕拉伊巴产量极低，价格甚至远超顶级钻石。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20neon%20cyan%20blue%20paraiba%20tourmaline%20gemstone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'fanta',
    name: '芬达石 (锰铝榴石)',
    englishName: 'Spessartite Garnet (Fanta Stone)',
    color: '#FF8C00', // 鲜艳的亮橙色
    colorCategory: '橙色',
    rarity: '稀有',
    composition: '硅酸盐 (石榴石)',
    symbolism: ['活力', '热情', '创造力'],
    basicInfo: '芬达石是石榴石家族中的锰铝榴石，因其颜色酷似芬达汽水那般鲜艳明亮、不带褐色调的纯正橙色而得名。',
    nameOrigin: '因颜色极像著名的橙味汽水“芬达 (Fanta)”而在商业上得名。',
    story: '虽然锰铝榴石早就被发现，但直到在纳米比亚发现了纯净明亮、如同橙色阳光般的“芬达石”级别原石，它才真正在高级珠宝界声名鹊起，成为炙手可热的橙色宝石之王。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20vibrant%20orange%20spessartite%20garnet%20gemstone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'australian-white-pearl',
    name: '澳白珍珠',
    englishName: 'Australian White South Sea Pearl',
    color: '#FDFBF7', // 纯白偏银光
    colorCategory: '无色/白色',
    rarity: '极稀有',
    composition: '有机物 (碳酸钙)',
    symbolism: ['纯洁', '高贵', '圆满'],
    basicInfo: '产自澳大利亚西北部海域的白蝶贝，是珍珠中体积最大、价值最高的品种之一。以其硕大的体积、极厚的珠层和如绸缎般冷艳的银白色光泽著称。',
    nameOrigin: '因主要产自澳大利亚海域的南洋白蝶贝而得名。',
    story: '培育一颗高品质的澳白珍珠需要耗费数年时间，且白蝶贝对海洋环境要求极高。它们被誉为“珍珠之王”，是顶级珠宝品牌最钟爱的有机宝石。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20large%20round%20white%20south%20sea%20pearl,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'tahitian-black-pearl',
    name: '大溪地黑珍珠',
    englishName: 'Tahitian Black Pearl',
    color: '#2F4F4F', // 深灰带孔雀绿伴色
    colorCategory: '黑色',
    rarity: '极稀有',
    composition: '有机物 (碳酸钙)',
    symbolism: ['神秘', '独立', '魅力'],
    basicInfo: '产自法属波利尼西亚的黑蝶贝。虽然叫黑珍珠，但其最迷人之处在于黑色基调上伴有的孔雀绿、海蓝、紫红等丰富伴色，其中以“孔雀绿”最为珍贵。',
    nameOrigin: '因主要集散地在法属波利尼西亚的大溪地岛 (Tahiti) 而得名。',
    story: '在波利尼西亚神话中，和平与丰收之神将黑珍珠赐予人类。每一颗大溪地黑珍珠的颜色都是独一无二的，仿佛将深邃的热带夜空和绚丽的极光凝聚其中。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20round%20dark%20tahitian%20black%20pearl%20with%20peacock%20green%20overtone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'akoya-pearl',
    name: 'Akoya 珍珠',
    englishName: 'Akoya Pearl',
    color: '#FFF0F5', // 带有粉色晕彩的白色
    colorCategory: '无色/白色',
    rarity: '稀有',
    composition: '有机物 (碳酸钙)',
    symbolism: ['优雅', '温柔', '纯真'],
    basicInfo: '主要产自日本海域的马氏贝。虽然体积较小（通常在5-9mm），但以其极强的镜面光泽（被称为“小灯泡”）和迷人的粉色伴色而闻名于世。',
    nameOrigin: '"Akoya" 是日文“阿古屋”的音译，指孕育这种珍珠的马氏贝。',
    story: 'Akoya珍珠是现代珍珠养殖业的鼻祖。御木本幸吉先生在19世纪末成功培育出第一颗半圆珍珠，开启了Akoya珍珠风靡全球的优雅传奇。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20round%20white%20akoya%20pearl%20with%20pink%20overtone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'golden-pearl',
    name: '南洋金珠',
    englishName: 'Golden South Sea Pearl',
    color: '#DAA520', // 华丽的金色
    colorCategory: '黄色',
    rarity: '极稀有',
    composition: '有机物 (碳酸钙)',
    symbolism: ['财富', '尊贵', '辉煌'],
    basicInfo: '产自东南亚海域的金唇贝。其颜色从浅香槟色到浓郁的纯金色不等，体积庞大，光泽奢华，是珍珠中最显富贵的品种。',
    nameOrigin: '因产自南太平洋海域且呈现金色而得名。',
    story: '金唇贝对生长环境的温度和水质要求极为苛刻，且孕育周期长。一颗完美无瑕的浓金南洋珠极其难得，常被视为皇室和顶级富豪的收藏品。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20large%20round%20golden%20south%20sea%20pearl,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'jade',
    name: '翡翠',
    englishName: 'Jadeite',
    color: '#32CD32', // 鲜艳的翠绿色（偏黄绿，区别于祖母绿）
    colorCategory: '绿色',
    rarity: '极稀有',
    composition: '硅酸盐 (辉石)',
    symbolism: ['好运', '健康', '美德'],
    basicInfo: '翡翠是玉的一种，主要由硬玉矿物组成。高品质的翡翠呈现出半透明的翠绿色，被称为“帝王绿”。',
    nameOrigin: '“翡翠”一词原指一种羽毛颜色鲜艳的鸟。',
    story: '在中国文化中，玉石有着至高无上的地位，被视为君子美德的象征。“黄金有价玉无价”，翡翠不仅是华丽的饰品，更承载着辟邪挡灾、祈福安康的深厚文化底蕴。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20smooth%20cabochon%20imperial%20green%20jadeite%20jade,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'amethyst',
    name: '紫水晶',
    englishName: 'Amethyst',
    color: '#9966CC', // 优雅的紫色
    colorCategory: '紫色',
    rarity: '常见',
    composition: '氧化物 (石英)',
    symbolism: ['清醒', '智慧', '宁静'],
    basicInfo: '紫水晶是石英家族中最珍贵的成员，因含微量铁元素而呈现出迷人的紫色。',
    nameOrigin: '源自希腊语 "amethystos"，意为“不醉”。',
    story: '古希腊人相信佩戴紫水晶或用紫水晶酒杯饮酒可以防止醉酒，保持头脑清醒。它也是二月的生辰石，象征着诚实和内心的平静。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20deep%20purple%20amethyst%20gemstone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'opal',
    name: '欧泊',
    englishName: 'Opal',
    color: 'url(#rainbow-gradient)', // 幻彩色
    colorCategory: '多色',
    rarity: '稀有',
    composition: '含水二氧化硅',
    symbolism: ['希望', '纯洁', '真相'],
    basicInfo: '欧泊是一种非晶质的含水二氧化硅，以其独特的“变彩效应”闻名，能在同一块宝石上看到彩虹般的多种颜色。',
    nameOrigin: '源自梵语 "upala"，意为珍贵的石头。',
    story: '古罗马人将欧泊视为希望和纯洁的象征。阿拉伯传说中，欧泊是伴随着闪电从天而降的，因此才拥有了闪烁的色彩。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20iridescent%20opal%20gemstone%20with%20rainbow%20play%20of%20color,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'diamond',
    name: '钻石',
    englishName: 'Diamond',
    color: '#FFFFFF', // 纯白/透明
    colorCategory: '无色/白色',
    rarity: '传奇',
    composition: '碳元素',
    symbolism: ['永恒', '纯洁', '爱情'],
    basicInfo: '钻石是经过琢磨的金刚石，由单一碳元素在地球深部高压高温条件下形成，是自然界中已知最坚硬的物质。',
    nameOrigin: '源自古希腊语 "adamas"，意为不可征服、不可驯服。',
    story: '古希腊人相信钻石是陨落的星星碎片，或是神明流下的眼泪。直到15世纪，奥地利大公马克西米利安一世将钻石戒指作为订婚信物赠予勃艮第的玛丽，开启了钻石作为永恒爱情象征的传统。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20brilliant%20clear%20diamond%20gemstone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'jedi-spinel',
    name: '绝地武士尖晶石',
    englishName: 'Jedi Spinel',
    color: '#FF1493', // 极高荧光的霓虹粉红色
    colorCategory: '粉色',
    rarity: '极稀有',
    composition: '氧化物 (尖晶石)',
    symbolism: ['力量', '热情', '希望'],
    basicInfo: '尖晶石家族中的顶级品种，因具有极强的红色荧光，在暗处也仿佛自带光源，被宝石学家戏称为“绝地武士”。',
    nameOrigin: '由GIA宝石学家Vincent Pardieu命名，灵感来自《星球大战》中绝地武士发光的红色光剑。',
    story: '在历史上，尖晶石常被误认为是红宝石。英国王冠上著名的“黑王子红宝石”实际上就是一颗巨大的红色尖晶石。绝地武士尖晶石的发现让尖晶石真正迎来了属于自己的高光时刻。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20neon%20pink%20spinel%20gemstone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'cobalt-spinel',
    name: '钴尖晶石',
    englishName: 'Cobalt Spinel',
    color: '#0047AB', // 浓郁的钴蓝色
    colorCategory: '蓝色',
    rarity: '极稀有',
    composition: '氧化物 (尖晶石)',
    symbolism: ['神秘', '深邃', '专注'],
    basicInfo: '因含有微量钴元素而呈现出独特的浓郁蓝色，是尖晶石中最稀有、最昂贵的颜色品种之一。',
    nameOrigin: '因其致色元素为钴 (Cobalt) 而得名。',
    story: '优质的钴尖晶石产量极低，其纯正的蓝色甚至可以媲美顶级的蓝宝石，在拍卖会上屡创天价。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20vivid%20cobalt%20blue%20spinel%20gemstone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'tsavorite',
    name: '沙弗莱石',
    englishName: 'Tsavorite Garnet',
    color: '#009E60', // 鲜艳的翠绿色
    colorCategory: '绿色',
    rarity: '稀有',
    composition: '硅酸盐 (钙铝榴石)',
    symbolism: ['生机', '繁荣', '活力'],
    basicInfo: '石榴石家族中的绿色钙铝榴石，因含有微量的钒或铬元素而呈现出鲜艳的翠绿色，具有极高的折射率和色散。',
    nameOrigin: '由蒂芙尼公司 (Tiffany & Co.) 以其发现地肯尼亚的沙弗国家公园 (Tsavo National Park) 命名。',
    story: '1967年由苏格兰地质学家坎贝尔·布里奇斯发现。由于其颜色媲美祖母绿，且净度更高、火彩更强，迅速成为高级珠宝界的新宠。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20vivid%20green%20tsavorite%20garnet%20gemstone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'demantoid',
    name: '翠榴石',
    englishName: 'Demantoid Garnet',
    color: '#7CFC00', // 带有极强火彩的黄绿色
    colorCategory: '绿色',
    rarity: '极稀有',
    composition: '硅酸盐 (钙铁榴石)',
    symbolism: ['尊贵', '闪耀', '奇迹'],
    basicInfo: '石榴石家族中最昂贵的品种，属于钙铁榴石。其色散值甚至高于钻石，因此能散发出令人惊叹的七彩火彩。',
    nameOrigin: '源自荷兰语 "demant"，意为“钻石”，因其具有类似钻石的强烈火彩而得名。',
    story: '19世纪在俄罗斯乌拉尔山脉被发现后，迅速成为俄国沙皇和贵族的最爱。俄罗斯产的翠榴石内部常含有独特的“马尾丝”状包裹体，是其身份的象征。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20yellowish%20green%20demantoid%20garnet%20gemstone%20with%20fire,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'tanzanite',
    name: '坦桑石',
    englishName: 'Tanzanite',
    color: '#483D8B', // 迷人的紫蓝色
    colorCategory: '紫色',
    rarity: '稀有',
    composition: '硅酸盐 (黝帘石)',
    symbolism: ['灵性', '转变', '高贵'],
    basicInfo: '黝帘石的一种蓝色变种，具有强烈的多色性，从不同角度看会呈现出蓝色、紫红色和黄绿色。',
    nameOrigin: '由蒂芙尼公司以其唯一的产地——坦桑尼亚 (Tanzania) 命名。',
    story: '1967年在坦桑尼亚乞力马扎罗山脚下被发现。传说一场闪电引发的草原大火将原本褐色的石头烤成了迷人的紫蓝色，从而被马赛族牧民发现。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20violet%20blue%20tanzanite%20gemstone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'morganite',
    name: '摩根石',
    englishName: 'Morganite',
    color: '#FFB6C1', // 柔和的蜜桃粉色
    colorCategory: '粉色',
    rarity: '常见',
    composition: '硅酸盐 (绿柱石)',
    symbolism: ['神圣的爱', '温柔', '治愈'],
    basicInfo: '绿柱石家族的粉色成员，与祖母绿和海蓝宝石是亲戚。因含有锰元素而呈现出柔和的粉色到蜜桃色。',
    nameOrigin: '由蒂芙尼公司的宝石学家乔治·昆斯以美国著名金融家、宝石收藏家 J.P. 摩根 (J.P. Morgan) 的名字命名。',
    story: '摩根石散发着温和而吸引人的粉色光芒，被认为能够唤醒人们心中的爱与同情心，是近年来极受欢迎的订婚戒指主石选择。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20peach%20pink%20morganite%20gemstone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'alexandrite',
    name: '变石 (亚历山大石)',
    englishName: 'Alexandrite',
    color: '#556B2F', // 日光下呈绿色，白炽灯下呈红色 (这里用一个偏暗的橄榄绿代表)
    colorCategory: '多色',
    rarity: '传奇',
    composition: '氧化物 (金绿宝石)',
    symbolism: ['好运', '平衡', '神秘'],
    basicInfo: '金绿宝石的变色品种，具有“白昼里的祖母绿，黑夜里的红宝石”之称，能在不同光源下呈现出截然不同的颜色。',
    nameOrigin: '据说在俄罗斯沙皇亚历山大二世成年那天被发现，因此以他的名字命名。',
    story: '由于其变色效应恰好对应了俄罗斯帝国军队的颜色（绿色和红色），变石在当时的俄罗斯被视为国石。如今，优质的变石极其罕见，价值连城。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20color%20change%20alexandrite%20gemstone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'padparadscha',
    name: '帕帕拉恰蓝宝石',
    englishName: 'Padparadscha Sapphire',
    color: '#FFB6C1', // 莲花粉色
    colorCategory: '粉色',
    rarity: '极稀有',
    composition: '氧化物 (刚玉)',
    symbolism: ['纯洁', '觉醒', '神圣'],
    basicInfo: '一种同时拥有粉色和橙色色调的彩色蓝宝石，颜色比例通常在30%-70%之间，被誉为“五分之一的奇迹”。',
    nameOrigin: '源自梵语/僧伽罗语 "Padma raga"，意为“莲花的颜色”。',
    story: '帕帕拉恰最初仅产于斯里兰卡，被当地人视为神圣的色彩。它不仅是彩色蓝宝石中最珍贵的品种，也是英国尤金妮公主订婚戒指的主石。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20pinkish%20orange%20padparadscha%20sapphire%20gemstone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'rubellite',
    name: '卢比来碧玺',
    englishName: 'Rubellite Tourmaline',
    color: '#E0115F', // 浓郁的紫红色/红宝石色
    colorCategory: '红色',
    rarity: '稀有',
    composition: '硅酸盐 (碧玺)',
    symbolism: ['热情', '爱情', '活力'],
    basicInfo: '红碧玺中最珍贵的品种，颜色从紫红色到深红色，且在不同光源下都能保持浓郁的红色调，不带棕色。',
    nameOrigin: '源自拉丁语 "rubellus"，意为“微红的”，暗示其颜色与红宝石相似。',
    story: '在古代，许多被认为是红宝石的宝石实际上是卢比来。俄罗斯女皇叶卡捷琳娜二世非常喜爱这种颜色浓郁的宝石，曾收藏过巨大的卢比来雕件。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20vivid%20purplish%20red%20rubellite%20tourmaline%20gemstone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'jadeite',
    name: '翡翠',
    englishName: 'Jadeite',
    color: '#00A86B', // 帝王绿
    colorCategory: '绿色',
    rarity: '极稀有',
    composition: '硅酸盐 (辉石族)',
    symbolism: ['仁慈', '智慧', '财富'],
    basicInfo: '硬玉的一种，以其细腻的质地和丰富的颜色（尤其是翠绿色）而闻名，在亚洲文化中享有极高的地位。',
    nameOrigin: '“翡翠”一词原指一种羽毛颜色鲜艳的鸟，雄鸟为红色（翡），雌鸟为绿色（翠）。',
    story: '清朝时期，翡翠传入中国并迅速受到皇室的狂热追捧，尤其是慈禧太后对翡翠的喜爱，将其地位推向了顶峰。顶级的老坑玻璃种帝王绿翡翠价值不可估量。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20piece%20of%20imperial%20green%20jadeite%20cabochon,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'peridot',
    name: '橄榄石',
    englishName: 'Peridot',
    color: '#9ACD32', // 黄绿色
    colorCategory: '绿色',
    rarity: '常见',
    composition: '硅酸盐',
    symbolism: ['和平', '幸福', '光明'],
    basicInfo: '一种自色宝石，颜色从黄绿色到浓绿黄色不等，其颜色由内部的铁元素决定，是少数只存在一种颜色的宝石之一。',
    nameOrigin: '可能源自阿拉伯语 "faridat"，意为“宝石”，或古法语 "peritot"。',
    story: '古埃及人称其为“太阳的宝石”，相信它能驱散黑夜的恐惧。夏威夷原住民则认为橄榄石是火山女神佩莱的眼泪。它也是在陨石中发现的少数宝石之一。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20loose%20cut%20yellowish%20green%20peridot%20gemstone,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  },
  {
    id: 'moonstone',
    name: '月光石',
    englishName: 'Moonstone',
    color: '#F0F8FF', // 带有蓝色晕彩的乳白色
    colorCategory: '无色/白色',
    rarity: '常见',
    composition: '硅酸盐 (长石)',
    symbolism: ['直觉', '女性能量', '新起点'],
    basicInfo: '正长石和钠长石层状交替排列形成的宝石，光线进入宝石后发生散射，产生一种被称为“月光效应”的幽幽蓝光或白光。',
    nameOrigin: '因其表面闪烁的晕彩如同朦胧的月光而得名。',
    story: '在古罗马，人们相信月光石是由月光凝结而成的。在印度，它被视为神圣的石头，通常只在黄色的布料上展示。新艺术运动时期，著名珠宝设计师勒内·拉利克大量使用了月光石。',
    imageUrl: 'https://image.pollinations.ai/prompt/a%20single%20smooth%20cabochon%20moonstone%20with%20blue%20adularescence,%20macro%20photography,%20pure%20black%20background,%20studio%20lighting,%20high%20resolution?width=800&height=600&nologo=true',
  }
];

export const origins: GemstoneOrigin[] = [
  // Ruby
  { id: 'ruby-1', gemstoneId: 'ruby', lat: 22.92, lng: 96.50, locationName: '缅甸 抹谷 (Mogok)', description: '世界上最著名的优质红宝石产地，以“鸽血红”闻名于世。' },
  { id: 'ruby-2', gemstoneId: 'ruby', lat: -12.15, lng: 38.00, locationName: '莫桑比克 蒙特普埃兹 (Montepuez)', description: '近年来发现的重要红宝石矿区，产量大且品质优良。' },
  
  // Sapphire
  { id: 'sapphire-1', gemstoneId: 'sapphire', lat: 33.45, lng: 76.16, locationName: '克什米尔 (Kashmir)', description: '传奇的蓝宝石产地，以如天鹅绒般柔和的“矢车菊蓝”著称，现已极度稀有。' },
  { id: 'sapphire-2', gemstoneId: 'sapphire', lat: 6.68, lng: 80.40, locationName: '斯里兰卡 罗特纳普拉 (Ratnapura)', description: '被称为“宝石之城”，产出高品质的蓝宝石，包括著名的“帕帕拉恰”。' },

  // Emerald
  { id: 'emerald-1', gemstoneId: 'emerald', lat: 5.53, lng: -74.10, locationName: '哥伦比亚 木佐 (Muzo)', description: '全球最顶级的祖母绿产地，其产出的祖母绿颜色浓郁，被称为“木佐绿”。' },
  { id: 'emerald-2', gemstoneId: 'emerald', lat: 35.26, lng: 69.53, locationName: '阿富汗 潘杰希尔 (Panjshir)', description: '产出颜色极佳、净度很高的优质祖母绿。' },

  // Aquamarine
  { id: 'aquamarine-1', gemstoneId: 'aquamarine', lat: -19.39, lng: -43.09, locationName: '巴西 圣玛丽亚 (Santa Maria)', description: '产出颜色最深、最优质的海蓝宝石，被称为“圣玛丽亚色”。' },
  { id: 'aquamarine-2', gemstoneId: 'aquamarine', lat: 35.32, lng: 75.55, locationName: '巴基斯坦 斯卡杜 (Skardu)', description: '产出晶体巨大且净度极高的海蓝宝石。' },

  // Paraiba Tourmaline
  { id: 'paraiba-1', gemstoneId: 'paraiba', lat: -7.09, lng: -36.78, locationName: '巴西 帕拉伊巴州 (Paraíba)', description: '帕拉伊巴碧玺的最初发现地，产出最纯正、最昂贵的霓虹蓝碧玺，现已几近绝矿。' },
  { id: 'paraiba-2', gemstoneId: 'paraiba', lat: -15.19, lng: 39.26, locationName: '莫桑比克 楠普拉 (Nampula)', description: '目前全球帕拉伊巴碧玺的主要供应地，颜色同样美丽，但通常比巴西产的略浅。' },

  // Fanta Stone (Spessartite)
  { id: 'fanta-1', gemstoneId: 'fanta', lat: -18.00, lng: 13.00, locationName: '纳米比亚 库内内 (Kunene)', description: '著名的“芬达石”产地，这里产出的锰铝榴石颜色纯正鲜艳，不带褐色调。' },
  { id: 'fanta-2', gemstoneId: 'fanta', lat: 8.90, lng: 7.80, locationName: '尼日利亚 (Nigeria)', description: '全球重要的锰铝榴石产地，产量大，颜色丰富。' },

  // Pearls
  { id: 'pearl-white', gemstoneId: 'australian-white-pearl', lat: -17.96, lng: 122.23, locationName: '澳大利亚 布鲁姆 (Broome)', description: '全球最著名的南洋白珠产地，海水纯净，孕育出的白蝶贝珍珠硕大且光泽极佳。' },
  { id: 'pearl-black', gemstoneId: 'tahitian-black-pearl', lat: -17.65, lng: -149.42, locationName: '法属波利尼西亚 大溪地 (Tahiti)', description: '全球黑珍珠的绝对主产区，以其独特的孔雀绿等伴色闻名于世。' },
  { id: 'pearl-akoya', gemstoneId: 'akoya-pearl', lat: 34.48, lng: 136.84, locationName: '日本 三重县鸟羽市 (Toba)', description: 'Akoya珍珠的发源地和核心产区，以极强的“小灯泡”光泽著称。' },
  { id: 'pearl-golden', gemstoneId: 'golden-pearl', lat: 9.83, lng: 118.73, locationName: '菲律宾 巴拉望 (Palawan)', description: '全球最顶级的南洋金珠产地，产出的金珠颜色浓郁，被称为“浓金”。' },

  // Jade
  { id: 'jade-1', gemstoneId: 'jade', lat: 25.61, lng: 96.31, locationName: '缅甸 帕敢 (Hpakant)', description: '全球最优质的硬玉（翡翠）几乎全部产自这里，包括顶级的帝王绿翡翠。' },

  // Amethyst
  { id: 'amethyst-1', gemstoneId: 'amethyst', lat: -29.68, lng: -53.80, locationName: '巴西 南里奥格兰德 (Rio Grande do Sul)', description: '全球最大的紫水晶产区，以巨大的紫水晶晶洞闻名。' },
  { id: 'amethyst-2', gemstoneId: 'amethyst', lat: -34.33, lng: -56.71, locationName: '乌拉圭 阿蒂加斯 (Artigas)', description: '产出颜色极深、品质极高的紫水晶，被称为“乌拉圭紫”。' },

  // Opal
  { id: 'opal-1', gemstoneId: 'opal', lat: -29.01, lng: 134.75, locationName: '澳大利亚 库伯佩迪 (Coober Pedy)', description: '被称为“世界欧泊之都”，产出全球大部分的白欧泊和水晶欧泊。' },
  { id: 'opal-2', gemstoneId: 'opal', lat: 9.14, lng: 39.03, locationName: '埃塞俄比亚 沃洛 (Welo)', description: '近年来发现的重要欧泊产区，以其独特的“水欧泊”和强烈的变彩效应著称。' },

  // Diamond
  { id: 'diamond-1', gemstoneId: 'diamond', lat: -28.74, lng: 24.77, locationName: '南非 金伯利 (Kimberley)', description: '历史上著名的钻石产地，发现了许多世界级巨钻。' },
  { id: 'diamond-2', gemstoneId: 'diamond', lat: 62.53, lng: 113.99, locationName: '俄罗斯 米尔内 (Mirny)', description: '拥有巨大的露天钻石矿坑，是全球重要的钻石产区。' },

  // Spinel
  { id: 'spinel-1', gemstoneId: 'jedi-spinel', lat: 22.95, lng: 96.45, locationName: '缅甸 曼辛 (Man Sin)', description: '“绝地武士”尖晶石的标志性产地，产出的尖晶石具有极强的霓虹粉红色荧光。' },
  { id: 'spinel-2', gemstoneId: 'cobalt-spinel', lat: 22.08, lng: 104.80, locationName: '越南 陆安 (Luc Yen)', description: '全球最著名的优质钴尖晶石产地，产出令人惊叹的纯正蓝色尖晶石。' },

  // Garnet (Tsavorite & Demantoid)
  { id: 'tsavorite-1', gemstoneId: 'tsavorite', lat: -3.20, lng: 38.50, locationName: '肯尼亚 沙弗国家公园 (Tsavo)', description: '沙弗莱石的发现地和命名地，产出颜色浓郁的顶级沙弗莱石。' },
  { id: 'demantoid-1', gemstoneId: 'demantoid', lat: 57.80, lng: 60.00, locationName: '俄罗斯 乌拉尔山脉 (Ural Mountains)', description: '最传奇的翠榴石产地，这里的翠榴石常带有标志性的“马尾丝”包裹体。' },
  { id: 'demantoid-2', gemstoneId: 'demantoid', lat: -21.90, lng: 15.60, locationName: '纳米比亚 埃龙戈 (Erongo)', description: '现代重要的翠榴石产区，产出颜色鲜艳且净度较高的翠榴石。' },

  // Tanzanite
  { id: 'tanzanite-1', gemstoneId: 'tanzanite', lat: -3.58, lng: 36.98, locationName: '坦桑尼亚 梅勒拉尼丘陵 (Merelani Hills)', description: '全球唯一已知的坦桑石产地，位于乞力马扎罗山脚下。' },

  // Morganite
  { id: 'morganite-1', gemstoneId: 'morganite', lat: -20.00, lng: 47.00, locationName: '马达加斯加 (Madagascar)', description: '摩根石的首次发现地，至今仍产出高品质的蜜桃色摩根石。' },
  { id: 'morganite-2', gemstoneId: 'morganite', lat: -16.70, lng: -43.80, locationName: '巴西 米纳斯吉拉斯 (Minas Gerais)', description: '全球最大的摩根石产区，产出大量颜色柔和的粉色绿柱石。' },

  // Alexandrite
  { id: 'alexandrite-1', gemstoneId: 'alexandrite', lat: 57.10, lng: 60.50, locationName: '俄罗斯 乌拉尔山脉 (Ural Mountains)', description: '变石的最初发现地，虽然产量已极少，但其变色效应被认为是行业标杆。' },
  { id: 'alexandrite-2', gemstoneId: 'alexandrite', lat: -19.60, lng: -43.20, locationName: '巴西 赫马蒂塔 (Hematita)', description: '1987年发现的重要变石矿区，产出过许多大颗粒且变色效应明显的优质变石。' },

  // Padparadscha
  { id: 'padparadscha-1', gemstoneId: 'padparadscha', lat: 6.92, lng: 79.86, locationName: '斯里兰卡 (Sri Lanka)', description: '帕帕拉恰的经典和最著名的产地，产出颜色柔和、如莲花般美丽的宝石。' },
  { id: 'padparadscha-2', gemstoneId: 'padparadscha', lat: -18.87, lng: 47.50, locationName: '马达加斯加 (Madagascar)', description: '近年来重要的帕帕拉恰产地，颜色通常比斯里兰卡产的更深一些。' },

  // Rubellite
  { id: 'rubellite-1', gemstoneId: 'rubellite', lat: -16.70, lng: -43.80, locationName: '巴西 米纳斯吉拉斯 (Minas Gerais)', description: '全球最重要的卢比来产区之一，产出颜色浓郁的紫红色碧玺。' },
  { id: 'rubellite-2', gemstoneId: 'rubellite', lat: 9.08, lng: 8.67, locationName: '尼日利亚 (Nigeria)', description: '非洲重要的卢比来产地，以产出大颗粒、净度高的红碧玺而闻名。' },

  // Jadeite
  { id: 'jadeite-1', gemstoneId: 'jadeite', lat: 25.38, lng: 96.33, locationName: '缅甸 帕敢 (Hpakant)', description: '全球最优质、也是几乎唯一的商业级翡翠产地，以产出帝王绿翡翠闻名于世。' },

  // Peridot
  { id: 'peridot-1', gemstoneId: 'peridot', lat: 23.61, lng: 36.19, locationName: '埃及 扎巴贾德岛 (Zabargad)', description: '世界上最古老的橄榄石矿区，开采历史可追溯到古埃及时代。' },
  { id: 'peridot-2', gemstoneId: 'peridot', lat: 33.30, lng: -110.53, locationName: '美国 亚利桑那州圣卡洛斯 (San Carlos, Arizona)', description: '目前全球最大的橄榄石商业产区，主要产出中小颗粒的橄榄石。' },
  { id: 'peridot-3', gemstoneId: 'peridot', lat: 42.00, lng: 128.00, locationName: '中国 吉林敦化 (Dunhua, China)', description: '优质橄榄石的重要产地，颜色鲜艳，净度高。' },

  // Moonstone
  { id: 'moonstone-1', gemstoneId: 'moonstone', lat: 6.92, lng: 79.86, locationName: '斯里兰卡 (Sri Lanka)', description: '最著名的优质月光石产地，以产出带有迷人蓝色晕彩的透明月光石而闻名。' },
  { id: 'moonstone-2', gemstoneId: 'moonstone', lat: 11.12, lng: 78.65, locationName: '印度 (India)', description: '产出多种颜色的月光石，包括带有猫眼效应或星光效应的特殊品种。' }
];
