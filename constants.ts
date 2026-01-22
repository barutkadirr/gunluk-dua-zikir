
import { Dua } from './types';

export const TURKISH_CITIES = [
  "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Amasya", "Ankara", "Antalya", "Artvin", "Aydın", "Balıkesir", "Bilecik", "Bingöl", "Bitlis", "Bolu", "Burdur", "Bursa", "Çanakkale", "Çankırı", "Çorum", "Denizli", "Diyarbakır", "Edirne", "Elazığ", "Erzincan", "Erzurum", "Eskişehir", "Gaziantep", "Giresun", "Gümüşhane", "Hakkari", "Hatay", "Isparta", "Mersin", "İstanbul", "İzmir", "Kars", "Kastamonu", "Kayseri", "Kırklareli", "Kırşehir", "Kocaeli", "Konya", "Kütahya", "Malatya", "Manisa", "Kahramanmaraş", "Mardin", "Muğla", "Muş", "Nevşehir", "Niğde", "Ordu", "Rize", "Sakarya", "Samsun", "Siirt", "Sinop", "Sivas", "Tekirdağ", "Tokat", "Trabzon", "Tunceli", "Şanlıurfa", "Uşak", "Van", "Yozgat", "Zonguldak", "Aksaray", "Bayburt", "Karaman", "Kırıkkale", "Batman", "Şırnak", "Bartın", "Ardahan", "Iğdır", "Yalova", "Karabük", "Kilis", "Osmaniye", "Düzce"
].sort();

export const PRAYER_NAMES: Record<string, string> = {
  Fajr: 'İmsak',
  Sunrise: 'Güneş',
  Dhuhr: 'Öğle',
  Asr: 'İkindi',
  Maghrib: 'Akşam',
  Isha: 'Yatsı'
};

export const ESMAUL_HUSNA = [
  { name: "Allah (C.C.)", meaning: "Eşi benzeri olmayan, tek ilah.", benefit: "Her gün 1000 defa okuyan marifetullaha erer." },
  { name: "er-Rahmân", meaning: "Dünyada her kula merhamet eden.", benefit: "Kalp katılığı ve gafleti giderir." },
  { name: "er-Rahîm", meaning: "Ahirette müminlere merhamet eden.", benefit: "Rızık bereketine vesile olur." },
  { name: "el-Melik", meaning: "Görünen ve görünmeyen alemin sahibi.", benefit: "Dünya ve ahirette aziz olur." },
  { name: "el-Kuddûs", meaning: "Her türlü eksiklikten münezzeh.", benefit: "Gönül safiyeti sağlar." },
  { name: "es-Selâm", meaning: "Selamet veren, esenlik sahibi.", benefit: "Korkulardan emin kılar." },
  { name: "el-Mü'min", meaning: "Gönüllerde iman ışığı uyandıran.", benefit: "Kötü ahlaktan korur." },
  { name: "el-Müheymin", meaning: "Her şeyi gözetip koruyan.", benefit: "İnsanların sevgisini kazandırır." },
  { name: "el-Azîz", meaning: "İzzet sahibi, mağlup edilemeyen.", benefit: "Kimseye muhtaç etmez." },
  { name: "el-Cebbâr", meaning: "Dilediğini zorla yaptıran, onaran.", benefit: "Zalimlerin şerrinden korur." },
  { name: "el-Mütekebbir", meaning: "Büyüklükte eşi benzeri olmayan.", benefit: "İzzet ve şeref kazanmak için okunur." },
  { name: "el-Hâlık", meaning: "Yoktan var eden, yaratan.", benefit: "Sıkıntılardan kurtuluşa vesile olur." },
  { name: "el-Bâri", meaning: "Kusursuz ve uyumlu yaratan.", benefit: "İşlerinde başarı elde etmek için okunur." },
  { name: "el-Musavvir", meaning: "Her şeye şekil veren.", benefit: "Zor işlerin kolaylaşması için okunur." },
  { name: "el-Gaffâr", meaning: "Günahları çokça bağışlayan.", benefit: "Bağışlanma ve tövbe için okunur." },
  { name: "el-Kahhâr", meaning: "Her şeye galip gelen.", benefit: "Nefis terbiyesi ve düşman şerri için okunur." },
  { name: "el-Vehhâb", meaning: "Karşılıksız veren, ihsanı bol.", benefit: "Rızık genişliği ve zenginlik için okunur." },
  { name: "er-Rezzâk", meaning: "Rızık veren, ihtiyacı karşılayan.", benefit: "Maddi ve manevi rızık kapıları açılır." },
  { name: "el-Fettâh", meaning: "Kapıları açan, hüküm veren.", benefit: "Zorlukların aşılmasına vesile olur." },
  { name: "el-Alîm", meaning: "Her şeyi en ince ayrıntısıyla bilen.", benefit: "İlim ve hikmet kapıları açılır." },
  { name: "el-Kâbıd", meaning: "Dilediğine rızkı daraltan.", benefit: "Zulümden korunmak için okunur." },
  { name: "el-Bâsıt", meaning: "Dilediğine rızkı genişleten.", benefit: "Korkuların gitmesi ve rızık genişliği için." },
  { name: "el-Hâfıd", meaning: "Kafirleri ve zalimleri alçaltan.", benefit: "Kötü insanların şerrinden korunmak için." },
  { name: "er-Râfi", meaning: "Dilediğini yükselten.", benefit: "İnsanlar arasında itibar görmek için." },
  { name: "el-Muiz", meaning: "İzzet veren, aziz kılan.", benefit: "Hürmet ve saygı görmek için." },
  { name: "el-Müzil", meaning: "Zillete düşüren, zelil kılan.", benefit: "Zalimlerin şerrinden emin olmak için." },
  { name: "es-Semi", meaning: "Her şeyi hakkıyla işiten.", benefit: "Duaların kabulüne vesile olur." },
  { name: "el-Basîr", meaning: "Her şeyi hakkıyla gören.", benefit: "Göz ve kalp aydınlığı için." },
  { name: "el-Hakem", meaning: "Mutlak hakim, hakkı batıldan ayıran.", benefit: "Haklı davalarda galip gelmek için." },
  { name: "el-Adl", meaning: "Sonsuz adalet sahibi.", benefit: "Adaletli olmak ve hakka ermek için." },
  { name: "el-Latîf", meaning: "İhsanı bol, en ince işleri bilen.", benefit: "Dileklerin olması ve sıkıntıların gitmesi için." },
  { name: "el-Habîr", meaning: "Her şeyden haberdar olan.", benefit: "Eşyanın sırrına vakıf olmak için." },
  { name: "el-Halîm", meaning: "Yumuşak davranan, cezalandırmada acele etmeyen.", benefit: "Güzel ahlak ve öfke kontrolü için." },
  { name: "el-Azîm", meaning: "Pek yüce, azametli olan.", benefit: "Hürmet görmek ve korkulardan emin olmak için." },
  { name: "el-Gafûr", meaning: "Mağfireti çok olan, bağışlayan.", benefit: "Günahların affı ve iç huzur için." },
  { name: "Eş-Şekûr", meaning: "Az amele çok sevap veren.", benefit: "Nimetlerin artması ve şükür ehli olmak için." },
  { name: "el-Aliyy", meaning: "Çok yüce, her şeyin üstünde olan.", benefit: "Yükselmek ve itibar kazanmak için." },
  { name: "el-Kebîr", meaning: "Varlığının kemaline hudut yoktur.", benefit: "İnsanlar arasında sözü geçerli olmak için." },
  { name: "el-Hafîz", meaning: "Koruyup gözeten, muhafaza eden.", benefit: "Kaza ve belalardan korunmak için." },
  { name: "el-Mukît", meaning: "Her şeye gücü yeten, rızık veren.", benefit: "Muhtaç olmamak ve rızık için." },
  { name: "el-Hasîb", meaning: "Herkesin hesabını gören.", benefit: "Korkulardan emin olmak için." },
  { name: "el-Celîl", meaning: "Celalet ve azamet sahibi.", benefit: "Zalimlerin karşısında heybetli olmak için." },
  { name: "el-Kerîm", meaning: "Çok cömert, kerem sahibi.", benefit: "Dünya ve ahirette rızık bolluğu için." },
  { name: "er-Rakîb", meaning: "Her an gözeten, kontrol eden.", benefit: "Hayırlı işlerin devamı için." },
  { name: "el-Mucîb", meaning: "Duaları kabul eden.", benefit: "Hacetlerin gerçekleşmesi için." },
  { name: "el-Vâsi", meaning: "Rahmeti ve ilmi her şeyi kuşatan.", benefit: "Ömür ve rızık genişliği için." },
  { name: "el-Hakîm", meaning: "Her işi hikmetli olan.", benefit: "Hikmetli konuşmak ve ilim için." },
  { name: "el-Vedûd", meaning: "Seven ve sevilmeye layık olan.", benefit: "İnsanlar arasında sevgi kazanmak için." },
  { name: "el-Mecîd", meaning: "Şerefi çok yüce olan.", benefit: "İzzet ve şeref kazanmak için." },
  { name: "el-Bâis", meaning: "Ölüleri dirilten, peygamber gönderen.", benefit: "İbadet şevki ve hidayet için." },
  { name: "Eş-Şehîd", meaning: "Her şeye şahit olan.", benefit: "Güzel ahlak ve çocukların ıslahı için." },
  { name: "el-Hakk", meaning: "Varlığı hiç değişmeyen, hak olan.", benefit: "İşlerin sağlam olması ve batıldan korunmak için." },
  { name: "el-Vekîl", meaning: "Kendine güvenenlerin işini bitiren.", benefit: "Allah'ın yardımına mazhar olmak için." },
  { name: "el-Kaviyy", meaning: "Çok kuvvetli olan.", benefit: "Bedeni ve ruhi güç kazanmak için." },
  { name: "el-Metîn", meaning: "Çok sağlam, kudretli olan.", benefit: "Zayıflıktan kurtulmak ve sabır için." },
  { name: "el-Veliyy", meaning: "Müminlerin dostu ve yardımcısı.", benefit: "Allah'a yakınlık ve dostluk için." },
  { name: "el-Hamîd", meaning: "Ancak kendine hamd edilen.", benefit: "Güzel ahlak ve övgüye layık olmak için." },
  { name: "el-Muhsî", meaning: "Her şeyın sayısını bilen.", benefit: "Zihin açıklığı ve unutkanlık için." },
  { name: "el-Mübdi", meaning: "Varlıkları örneksiz yaratan.", benefit: "İşlerde başarı ve teşebbüs gücü için." },
  { name: "el-Muîd", meaning: "Öldürüp tekrar diriltecek olan.", benefit: "Elden gidenin geri gelmesi için." },
  { name: "el-Muhyî", meaning: "Can veren, dirilten.", benefit: "Şifa ve hayırlı bir ömür için." },
  { name: "el-Mümît", meaning: "Can alan, öldüren.", benefit: "Nefis terbiyesi ve düşmana galip gelmek için." },
  { name: "el-Hayy", meaning: "Ebedi hayatla diri olan.", benefit: "Sağlıklı ve uzun bir ömür için." },
  { name: "el-Kayyûm", meaning: "Her şeyi ayakta tutan.", benefit: "Uykusuzluk ve yorgunluktan kurtulmak için." },
  { name: "el-Vâcid", meaning: "Dilediğini dilediği an bulan.", benefit: "Kaybolanı bulmak ve kalp zenginliği için." },
  { name: "el-Mâcîd", meaning: "Kadr-ü şanı büyük, keremi bol.", benefit: "Kalbin nurlanması için." },
  { name: "el-Vâhid", meaning: "Zatında, sıfatlarında tek olan.", benefit: "Kalbin huzura ermesi için." },
  { name: "Es-Samed", meaning: "Her şey O'na muhtaç, O kimseye değil.", benefit: "Kimseye muhtaç olmamak için." },
  { name: "el-Kâdir", meaning: "Dilediğini yapmaya gücü yeten.", benefit: "Arzuların gerçekleşmesi için." },
  { name: "el-Muktedir", meaning: "Kudret sahipleri üzerinde güç sahibi.", benefit: "İşlerde kolaylık ve başarı için." },
  { name: "el-Mukaddim", meaning: "Dilediğini öne geçiren.", benefit: "Sınavlarda ve hayırlı işlerde öne geçmek için." },
  { name: "el-Muahhir", meaning: "Dilediğini geriye bırakan.", benefit: "Kötülüklerden uzaklaşmak için." },
  { name: "el-Evvel", meaning: "Başlangıcı olmayan.", benefit: "Hayır işlerinde öncü olmak için." },
  { name: "el-Âhir", meaning: "Sonu olmayan.", benefit: "Hayırlı bir son (hüsn-ü hatime) için." },
  { name: "Ez-Zâhir", meaning: "Varlığı açık olan.", benefit: "Gizli sırların açılması ve başarı için." },
  { name: "el-Bâtın", meaning: "Zatının hakikati gizli olan.", benefit: "Kalp huzuru ve marifet için." },
  { name: "el-Vâlî", meaning: "Kainatı idare eden.", benefit: "Sözünün dinlenmesi ve itibar için." },
  // Fixed duplicate 'name' property and removed unnecessary 'length' property
  { name: "el-Müteâlî", meaning: "Noksanlıklardan yüce olan.", benefit: "Mevki ve makamda yükselmek için." },
  { name: "el-Berr", meaning: "İyiliği ve ihsanı bol olan.", benefit: "Her türlü hayra ulaşmak için." },
  { name: "Et-Tevvâb", meaning: "Tövbeleri kabul eden.", benefit: "Tövbelerin kabulü ve günah affı için." },
  { name: "el-Müntakim", meaning: "Suçluları cezalandıran.", benefit: "Zulümden korunmak ve adalet için." },
  { name: "el-Afüvv", meaning: "Affı çok olan.", benefit: "Kalp huzuru ve bağışlanmak için." },
  { name: "er-Raûf", meaning: "Çok merhametli olan.", benefit: "İnsanlar arasında şefkat görmek için." },
  { name: "Mâlik-ül Mülk", meaning: "Mülkün ebedi sahibi.", benefit: "Mal ve mülkün bereketlenmesi için." },
  { name: "Zül-Celâli vel İkrâm", meaning: "Celal ve kerem sahibi.", benefit: "Duaların kabulü ve itibar için." },
  { name: "el-Muksit", meaning: "Adaletle hükmeden.", benefit: "Anlaşmazlıkların hallolması için." },
  { name: "el-Câmi", meaning: "Dilediğini bir araya toplayan.", benefit: "Küslerin barışması ve kayıpların bulunması için." },
  { name: "el-Ganiyy", meaning: "Çok zengin, kimseye muhtaç olmayan.", benefit: "Maddi ve manevi zenginlik için." },
  { name: "el-Mugnî", meaning: "Dilediğini zengin kılan.", benefit: "Geçim darlığından kurtulmak için." },
  { name: "el-Mâni", meaning: "Dilediği şeye engel olan.", benefit: "Kaza ve belalardan korunmak için." },
  { name: "Ed-Dârr", meaning: "Elem ve zarar verenleri yaratan.", benefit: "Zararlı şeylerden emin olmak için." },
  { name: "En-Nâfi", meaning: "Fayda veren şeyleri yaratan.", benefit: "Hayırlı kazanç ve sağlık için." },
  { name: "En-Nûr", meaning: "Alemleri nurlandıran.", benefit: "Doğru yolu bulmak ve nuranilik için." },
  { name: "el-Hâdî", meaning: "Hidayet veren.", benefit: "Doğru yoldan ayrılmamak için." },
  { name: "el-Bedî", meaning: "Örneksiz, eşsiz yaratan.", benefit: "Sanat ve ilimde ilerlemek için." },
  { name: "el-Bâkî", meaning: "Varlığının sonu olmayan.", benefit: "Ömrün bereketli olması için." },
  { name: "el-Vâris", meaning: "Mülkün gerçek sahibi.", benefit: "Uzun ömür ve mülk sahibi olmak için." },
  { name: "er-Reşîd", meaning: "Doğru yolu gösteren.", benefit: "Hayırlı kararlar vermek için." },
  { name: "Es-Sabûr", meaning: "Çok sabırlı olan.", benefit: "Sabır ve dayanıklılık için." }
];

export const PRAYERS: Dua[] = [
  {
    id: '1',
    title: 'Fâtiha Sûresi',
    arabic: 'بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ. اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ. اَلرَّحْمٰنِ الرَّحِيمِ. مَالِكِ يَوْمِ الدِّinِ. اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِينُ. اِهْدِنَا الصِّرَاطَ الْمُسＴَقِيمَ. صِرَاطَ الَّذِينَ اَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ.',
    translation: 'Rahmân ve Rahîm olan Allah\'ın adıyla. Hamd, âlemlerin Rabbi, Rahmân, Rahîm, hesap ve ceza gününün (ahiret gününün) maliki olan Allah\'a mahsustur. (Allahım!) Yalnız sana ibadet ederiz ve yalnız senden yardım dileriz. Bizi doğru yola, kendilerine nimet verdiklerinin yoluna ilet; gazaba uğrayanlarınkine ve sapkınlarınkine değil.',
    description: 'Kur\'an-ı Kerim\'in başlangıç suresidir, her namazda okunur.',
    targetCount: 7
  },
  {
    id: '2',
    title: 'Âyetel Kürsî',
    arabic: 'اَللّٰهُ لَآ اِلٰهَ اِلَّا هُوَۚ اَلْحَيُّ الْقَيُّومُۚ Lَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌۜ لَهُ مَا فِي السَّمٰوَاتِ وَمَا فِي الْاَرْضِۜ مَنْ ذَا الَّذ۪ي يَشْفَعُ عِنْدَهُٓ اِلَّا بِاذْنِه۪ۜ يَعْلَمُ مَا بَيْنَ اَيْد۪يهِمْ وَمَا خَلْفَهُمْۚ وَلَا يُح۪يطُونَ بِشَيْءٍ مِنْ عilmِه۪ٓ اِلَّا بِمَا شَآءَۚ وَسِعَ كُرْسِيُّهُ السَّمٰوَاتِ وَالْاَرْضَۚ وَلَا يَؤُ۫دُهُ حِفْظُهُمَاۚ وَهُوَ الْعَلِيُّ الْعَظ۪يمُ',
    translation: 'Allah, O\'ndan başka ilah yoktur; diridir, her şeyin varlığı O\'na bağlıdır ve O\'nunla kaimdir. O\'nu ne bir uyuklama ne de bir uyku tutar. Göklerde ve yerde ne varsa hepsi O\'nundur. İzni olmadan katında şefaat edebilecek olan kimdir? O, kullarının yaptıklarını ve yapacaklarını bilir. Onlar ise O\'nun dilediği kadarından başka ilminden hiçbir şey kavrayamazlar. O\'nun kürsüsü gökleri ve yeri kuşatmıştır. Onları koruyup gözetmek O\'na güç gelmez. O yücedir, büyüktür.',
    description: 'Koruyucu ve en faziletli ayetlerden biridir.',
    targetCount: 7
  },
  {
    id: '3',
    title: 'İhlâs Sûresi',
    arabic: 'بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ. قُلْ هُوَ اللّٰهُ اَحَدٌ. اَللّٰهُ الصَّمَدُ. لَم| يَلِدْ وَلَمْ يُولَدْ. وَلَمْ يَكُن| لَهُ كُفُوًا اَحَدٌ.',
    translation: 'Rahmân ve Rahîm olan Allah\'ın adıyla. De ki: "O, Allah\'tır, tektir. Allah sameddir (her şey O\'na muhtaçtır, O hiçbir şeye muhtaç değildir). O\'ndan çocuk olmamıştır (Kimsenin babası değildir). Kendisi de doğmamıştır (Kimsenin çocuğu değildir). Hiçbir şey O\'na denk ve benzer değildir."',
    description: 'Tevhid inancını en kısa ve öz şekilde anlatan suredir.',
    targetCount: 33
  },
  {
    id: '4',
    title: 'Sabah Duası',
    arabic: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ',
    translation: 'Allah’ım! Senin yardımınla sabaha girdik, Senin yardımınla akşama kavuştuk, Senin yardımınla yaşıyor ve Senin yardımınla ölüyoruz. Dönüşümüz de ancak Sanadır.',
    description: 'Güne huzurla başlamak için okunan kısa bir dua.',
    targetCount: 1
  },
  {
    id: '5',
    title: 'Subhanallahi ve Bihamdihi',
    arabic: 'سُبْحَانَ اللهِ وَبِحَمْدِهِ',
    translation: 'Allah\'ı, O\'na hamd ederek tüm noksanlıklardan tenzih ederim.',
    description: 'Peygamber Efendimiz (sav) tarafından tavsiye edilen, sevabı çok ağır bir zikirdir.',
    targetCount: 100
  },
  {
    id: '16',
    title: 'Nazar Duası (Kalem 51-52)',
    arabic: 'وَإِنْ يَكَادُ الَّذِينَ كَفَرُوا لَيُزْلِقُونَكَ بِأَبْصَارِهِمْ لَمَّا سَمِعُوا الذِّكْرَ وَيَقُولُونَ إِنَّهُ لَمَجْنُونٌ وَمَا هُوَ إِلَّا ذِكْرٌ لِلْعَالَمِينَ',
    translation: 'Şüphesiz inkâr edenler, Kur\'an-ı Kerim\'i duydukları zaman neredeyse seni gözleriyle devireceklerdi. "O mutlaka bir delidir" diyorlardı. Hâlbuki o (Kur\'an), bütün âlemler için bir öğütten başka bir şey değildir.',
    description: 'Göz değmesine ve hasede karşı korunmak için okunan ayetlerdir.',
    targetCount: 7
  },
  {
    id: '17',
    title: 'Uyku Öncesi Duası',
    arabic: 'بِاسْمِكَ رَبِّى وَضَعْتُ جَنْبِى وَبِكَ اَرْفَعُهُ اِنْ اَمْسَكْتَ نَفْسِى فَارْحَمْهَا وَاِن| اَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّALِِحِينَ',
    translation: 'Rabbim! Senin isminle yan tarafıma uzandım ve yine seninle kalkarım. Eğer ruhumu alırsan ona merhamet et; eğer geri gönderirsen, salih kullarını koruduğun şeyle onu da koru.',
    description: 'Huzurlu bir uyku ve manevi koruma için uyumadan önce okunur.',
    targetCount: 1
  },
  {
    id: '18',
    title: 'Zihin Açıklığı Duası',
    arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي',
    translation: 'Rabbim! Gönlüme ferahlık ver. İşimi bana kolaylaştır. Dilimdeki tutukluğu çöz ki sözümü anlasınlar.',
    description: 'Hz. Musa\'nın (as) duasıdır. Sınavlar, konuşmalar ve önemli işler öncesi okunur.',
    targetCount: 3
  },
  {
    id: '19',
    title: 'Bereket ve Rızık Duası',
    arabic: 'اللَّهُمَّ يَا رَبَّ جِبْرِيلَ وَمِيكَائِيلَ وَإِسْرَافِيلَ وَعِزْرَائِيلَ وَإِبْرَاهِيمَ وَإِسْمَاعِيلَ وَإِسْحَاقَ وَيَعْقُوبَ وَمُنْزِلَ الْبَرَكَاتِ وَمُنْزِلَ التَّوْرَاةِ وَالْإِنْجِيلِ وَالزَّبُورِ وَالْفُرْقَانِ الْعَظِيمِ',
    translation: 'Ey Cebrail, Mikail, İsrafil ve Azrail’in Rabbi! Ey İbrahim, İsmail, İshak ve Yakub’un Rabbi! Ey bereketleri indiren, Tevrat, İncil, Zebur ve yüce Furkan’ı (Kur’an) indiren Allah’ım! Bize bereket ve helal rızık ihsan eyle.',
    description: 'Haneye ve işe bereket gelmesi niyetiyle okunan bir rızık duasıdır.',
    targetCount: 1
  },
  {
    id: '20',
    title: 'Huzur ve Sekine Duası',
    arabic: 'هُوَ الَّذِي أَنْزَلَ السَّكِينَةَ فِي قُلُوبِ الْمُؤْمِنِينَ لِيَذْدَادُوا إِيمَانًا مَعَ إِيمَانِهِمْ',
    translation: 'Müminlerin imanlarını kat kat artırmaları için kalplerine huzur (sekine) indiren O\'dur.',
    description: 'Kalpteki korku, endişe ve huzursuzluğun gitmesi için okunur.',
    targetCount: 19
  },
  {
    id: '6',
    title: 'Felak Sûresi',
    arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ . مِن شَرِّ مَا خَلَقَ . وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ . وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ . وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ',
    translation: 'De ki: "Yarattığı şeylerin kötülüğünden, karanlığı çöktüğü zaman gecenin kötülüğünden, düğümlere üfleyenlerin kötülüğünden, haset ettiği zaman hasetçinin kötülüğünden, sabah aydınlığının Rabbine sığınırım."',
    description: 'Kötülüklerden korunmak için okunan muavvizeteyn surelerinden biridir.',
    targetCount: 3
  },
  {
    id: '7',
    title: 'Nâs Sûresi',
    arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ . مَلِكِ النَّاسِ . إِلَهِ النَّاسِ . مِن شَرِّ الْوَSوَاSِ الْخَنَّاسِ . الَّذِي يُوَSوِسُ فِي صُدُورِ النَّاسِ . مِنَ الْجِنَّةِ وَ النَّاسِ',
    translation: 'De ki: "İnsanların Rabbine, insanların melikine, insanların ilahına; sinsi vesvesecinin kötülüğünden, ki o insanların göğüslerine vesvese verir, gerek cinlerden gerekse insanlardan olanların kötülüğünden (Allah’a) sığınırım."',
    description: 'İnsan ve cin vesveselerine karşı sığınılacak son suredir.',
    targetCount: 3
  },
  {
    id: '8',
    title: 'Yemek Duası',
    arabic: 'اَلْحَمْدُ لِلّٰهِ الَّذ۪ي اَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مِنَ الْمُسْلِم۪ينَ',
    translation: 'Bizi yediren, bizi içiren ve bizi Müslüman kılan Allah’a hamdolsun.',
    description: 'Yemekten sonra şükür maksadıyla okunur.',
    targetCount: 1
  },
  {
    id: '9',
    title: 'Hasbiyallâhu',
    arabic: 'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهو رَبُّ الْعَرْشِ الْعَظِيمِ',
    translation: 'Allah bana yeter. O\'ndan başka ilah yoktur. Ben sadece O\'na güvenip dayandım. O, yüce Arş\'ın sahibidir.',
    description: 'Dünya ve ahiret sıkıntılarına karşı kafi geleceği rivayet edilen bir duadır.',
    targetCount: 7
  },
  {
    id: '10',
    title: 'Salavat-ı Şerife',
    arabic: 'اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا مُحَمَّدٍ وَعلٰى اٰلِ سَيِّدِنَا مُحَمَّدٍ',
    translation: 'Allah’ım! Efendimiz Muhammed’e ve O’nun ailesine salat ve selam eyle.',
    description: 'Peygamber Efendimiz’e (sav) hürmet ve sevgi ifadesidir.',
    targetCount: 100
  },
  {
    id: '11',
    title: 'Seyyidül İstiğfar',
    arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ أَبُوءُ لَكَ بِنِعْمETِكَ عَلَيَّ وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    translation: 'Allahım! Sen benim Rabbimsin, Senden başka ilâh yoktur. Beni Sen yarattın, ben Senin kulunum. Gücüm yettiğince Sana verdiğim söz üzerindeyim. Yaptıklarımın şerrinden Sana sığınırım. Bana olan nimetlerini itiraf ederim, günahlarımı da itiraf ederim. Beni bağışla, çünkü Senden başka günahları bağışlayacak kimse yoktur.',
    description: 'Tövbe ve istiğfarların efendisi olarak bilinir.',
    targetCount: 1
  },
  {
    id: '12',
    title: 'Yunus A.S. Duası',
    arabic: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّALِِمِينَ',
    translation: 'Senden başka hiçbir ilah yoktur. Seni eksikliklerden tenzih ederim. Ben gerçekten (nefsine) zulmedenlerden oldum.',
    description: 'Hz. Yunus’un (as) balığın karnındayken okuduğu, her türlü sıkıntıdan kurtuluş duasıdır.',
    targetCount: 33
  },
  {
    id: '13',
    title: 'Şifa Duası',
    arabic: 'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ اشْفِ أَنْتَ Şافِي لَا شِفَاءَ إِلَّا شِfaؤُكَ شِفَاءً لَا يُغَادِرُ سَقَمًا',
    translation: 'Ey insanların Rabbi olan Allahım! Hastalığı gider, şifa ver. Şifa veren ancak Sensin. Senin şifandan başka şifa yoktur. Öyle bir şifa ver ki hiçbir hastalık bırakmasın.',
    description: 'Hastalık anında şifa niyetiyle okunan Peygamber duasıdır.',
    targetCount: 1
  },
  {
    id: '14',
    title: 'Anne-Baba İçin Dua',
    arabic: 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي رَبَّنَا وَتَقَبَّل| دُعَاءِ رَبَّنَا اغْفِرْ لِي وَلِوَALِِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
    translation: 'Rabbim! Beni ve neslimi namazı devamlı kılanlardan eyle. Rabbimiz! Duamı kabul et. Rabbimiz! Hesabın görüleceği gün beni, anamı, babamı ve bütün müminleri bağışla.',
    description: 'Ebeveynlere ve gelecek nesillere hayır duası etmek için okunur.',
    targetCount: 1
  },
  {
    id: '15',
    title: 'Rabbena Duaları',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    translation: 'Rabbimiz! Bize dünyada iyilik ver, ahirette de iyilik ver. Bizi ateş azabından koru.',
    description: 'Dünya ve ahiret saadeti için okunan en kapsamlı dualardan biridir.',
    targetCount: 3
  }
];

export const RAMADAN_PRAYERS: Dua[] = [
  {
    id: 'r1',
    title: 'İftar Duası',
    arabic: 'اللَّهُمَّ لَكَ صُمْتُ وَبِكَ آمَنْتُ وَعَلَيْكَ تَوَكَّلْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ',
    translation: 'Allah’ım! Senin rızân için oruç tuttum, Sana inandım, Sana güvendim. Senin verdiğin rızıkla iftarımı açtım.',
    description: 'İftar anında okunan şükür duası.',
    targetCount: 1
  },
  {
    id: 'r2',
    title: 'Sahur Duası',
    arabic: 'نَوَيْتُ اَنْ اَصُومَ غَدًا مِنْ شَهْرِ رَمَضَانَ',
    translation: 'Niyet ettim yarınki Ramazan orucunu tutmaya.',
    description: 'Oruca niyet ederken söylenir.',
    targetCount: 1
  },
  {
    id: 'r3',
    title: 'Teravih Ara Zikri',
    arabic: 'سُبْحَانَ ذِي الْمُلْكِ وَالْمَلَكُوتِ سُبْحَانَ ذِي الْعِزَّةِ وَالْعَظَمَةِ وَالْهَيْبَةِ وَالْقُدْرَةِ وَالْكِبْرِيَاءِ وَالْجَبَرُوتِ',
    translation: 'Görünen ve görünmeyen alemlerin sahibini tesbih ederim. İzzet, azamet, heybet, kudret, büyüklük ve ceberut sahibini tesbih ederim.',
    description: 'Teravih namazı aralarında okunan tesbihat.',
    targetCount: 33
  }
];

export const RAMADAN_QUOTES = [
  { title: "Günün Ayeti", text: "Ey iman edenler! Allah’a karşı gelmekten sakınmanız için oruç, sizden öncekilere farz kılındığı gibi size de farz kılındı. (Bakara 183)" },
  { title: "Günün Hadisi", text: "Kim inanarak ve sevabını Allah’tan umarak Ramazan orucunu tutarsa, geçmiş günahları bağışlanır. (Buhari)" },
  { title: "Günün Hikmeti", text: "Ramazan ayı, Kur'an ayıdır. Bu ayı Kur'an ile hemhal olarak geçirelim." },
  { title: "Günün Hadisi", text: "Oruç bir kalkandır. Sizden biriniz oruçlu olduğu günde kötü söz söylemesin ve kavga etmesin. (Müslim)" },
  { title: "Günün Ayeti", text: "Oruçlu olduğunuz gecelerde kadınlarınıza yaklaşmak size helâl kılındı. (Bakara 187)" },
  { title: "Günün Hadisi", text: "Sahur yapınız, çünkü sahurda bolluk ve bereket vardır. (Buhari)" },
  { title: "Günün Hikmeti", text: "Oruç, sadece mideye değil, dile, göze ve kalbe de tutturulmalıdır." },
  { title: "Günün Ayeti", text: "(O sayılı günler), insanlar için bir hidayet rehberi olan Kur’an’ın indirildiği Ramazan ayıdır. (Bakara 185)" },
  { title: "Günün Hadisi", text: "Oruçlunun uykusu ibadet, susması tesbihtir. Ameli kat kat kabul edilir. (Beyhaki)" },
  { title: "Günün Hikmeti", text: "Ramazan, biriktirmek değil, paylaşmak ve arınmak ayıdır." }
];
