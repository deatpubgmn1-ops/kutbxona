import { Book, BookExcerpt, ReadingPage } from '../types/book';
import { CATEGORY_MAP } from './categories';

const SPECIFIC_PUBLIC_DOMAIN_EXCERPTS: Record<string, ReadingPage[]> = {
  'lit-1': [
    {
      chapterTitle: "Birinchi bob · So'zning qudrati va hikmati",
      paragraphs: [
        "So'z guhari erur bu olamning eng aziz xazinasi. Inson qalbidagi nozik tuyg'ular, ezgu niyatlar va asrlar davomida to'plangan donishmandlik aynan so'z orqali avloddan avlodga o'tadi.",
        "Har kimki ma'no dengiziga sho'ng'ishni istasa, avvalo sukut va tafakkur qirg'og'ida sabr bilan turishi lozim. Chinakam adabiyot o'quvchini shunchaki ermak qilmaydi, balki uning ichki olamini poklaydi va kengaytiradi.",
        "Navoiy bobomiz ta'kidlaganidek, komil insonning belgisi faqat bilishda emas, balki bilganiga amal qilishda, har bir kalimani mas'uliyat bilan aytishdadir.",
      ],
    },
    {
      chapterTitle: 'Ikkinchi bob · Adolat va muruvvat haqida',
      paragraphs: [
        "El-yurt obodligi va ko'ngillar xotirjamligi adolat tarozisining to'g'ri tortilishiga bog'liqdir. Adolat qayerda qaror topsa, o'sha maskanda ilm gullaydi, hunar rivoj topadi.",
        "Muruvvat esa kuchli kishining zaifga ko'rsatgan marhamatigina emas, balki insonning o'z nafsini tiya bilishi va o'zgalar dardiga hamdard bo'la olish fazilatidir.",
      ],
    },
    {
      chapterTitle: "Uchinchi bob · Vaqt qadri va ilm izlash",
      paragraphs: [
        "O'tgan kun — qo'ldan ketgan qush misoli, kelajak esa hali ko'rinmagan ufqdir. Inson ixtiyoridagi haqiqiy boylik faqat ayni dam, ya'ni hozirgi fursatdir.",
        "Ilm o'rganishda yoshlikning shijoati va keksalikning vazminligi birlashsa, har qanday mushkul masala oydinlashadi. Kitob bilan do'st tutingan kishi hech qachon yolg'iz qolmaydi.",
      ],
    },
  ],
  'lit-2': [
    {
      chapterTitle: 'Otabekning Toshkent safaridan lavha',
      paragraphs: [
        "1264-inchi hijriy, dalv oyining o'n yettinchisi, qishki kunlarning biri, quyosh botqan, tevarakdan shom azoni eshitiladir...",
        "Marg'ilonning ko'chalari kechki sukunat og'ushiga cho'mgan, karvonsaroy hovlisida esa uzoq yo'ldan kelgan savdogarlarning chiroqlari miltillar edi. Otabek deraza yonida o'tirib, o'tgan kunlarning yorqin xotiralarini xayolida jonlantirdi.",
        "Zamona o'zgarishlari, yurtdagi adolatsizliklar va pok muhabbat sinovlari yosh yigitning qalbida chuqur iz qoldirgan, ammo u o'z vijdoniga sodiq qolishni hamma narsadan ustun qo'yar edi.",
      ],
    },
    {
      chapterTitle: 'Kumushbibi va sadoqat ahdi',
      paragraphs: [
        "Bog' ichidagi ariq bo'yida majnuntollarning shoxlari suvga egilib turar, tonggi shabada gullarning hidini atrofga taratar edi.",
        "Haqiqiy muhabbat vaqt va masofa sinovidan qo'rqmaydi. U ikki qalb o'rtasidagi ko'rinmas, ammo temirdan ham mustahkam rishtadir.",
      ],
    },
    {
      chapterTitle: 'Tarixiy xotira saboqlari',
      paragraphs: [
        "Moziyga qaytib ish ko'rish xayrlidir, deydilar. O'tmishning achchiq xatolarini anglamasdan turib, kelajak binosini mustahkam poydevor ustiga qurib bo'lmaydi.",
      ],
    },
  ],
  'phi-1': [
    {
      chapterTitle: 'Birinchi kitob · Tonggi mulohazalar',
      paragraphs: [
        "Har tong uyg'onganingizda o'zingizga ayting: bugun men beparvo, noshukur, mag'rur yoki xudbin insonlarga duch kelishim mumkin. Ammo ularning bu xatti-harakatlari yaxshilik va yomonlik haqidagi bilimsizlikdan kelib chiqadi.",
        "Men esa ezgulikning asl mohiyatini anglaganman: u go'zallik bilan, yomonlik esa xunuklik bilan bog'liqdir. Biz bir umumiy aql va insoniyat oilasining a'zolarimiz.",
      ],
    },
    {
      chapterTitle: 'Ichki qal’a va xotirjamlik',
      paragraphs: [
        "Insonlar o'zlari uchun qishloqlarda, dengiz bo'ylarida yoki tog'larda xilvat maskan izlaydilar. Holbuki, sen istagan paytingda o'z ichki olamingga — qalbing qal'asiga chekinishing mumkin.",
        "Tashqi hodisalar sening ruhingga tegolmaydi; seni bezovta qiladigan narsa hodisaning o'zi emas, balki unga bergan bahoyingdir. Bahoni o'zgartirsang, ko'ngling tinchlanadi.",
      ],
    },
    {
      chapterTitle: 'Burch va tabiiy tartib',
      paragraphs: [
        "Vaqt daryo kabi oqib o'tadi. Har bir daqiqani hayotingning so'nggi va eng muhim daqiqasidek qadrla: shoshma-shosharliksiz, ammo qat'iyat bilan o'z burchingni ado et.",
      ],
    },
  ],
};

export function getBookExcerpt(book: Book): BookExcerpt {
  const category = CATEGORY_MAP[book.category];

  if (SPECIFIC_PUBLIC_DOMAIN_EXCERPTS[book.id]) {
    return {
      noticeType: 'public-domain',
      noticeText:
        "Ochiq meros (Public Domain): Ushbu mumtoz asar matni mualliflik huquqi muddati tugagan ochiq madaniy meros sifatida taqdim etilmoqda.",
      pages: SPECIFIC_PUBLIC_DOMAIN_EXCERPTS[book.id],
    };
  }

  if (book.isPublicDomain) {
    return {
      noticeType: 'public-domain',
      noticeText:
        "Ochiq meros (Public Domain): Klassik asarning o'quvchi uchun ochiq taqdim etilgan adabiy parchasi.",
      pages: [
        {
          chapterTitle: `Kirish qismi · ${book.title}`,
          paragraphs: [
            `${book.author}ning "${book.title}" asari (${book.year}) ${category.name.toLowerCase()} yo'nalishidagi eng salmoqli yodgorliklardan biri sanaladi. Asarning ilk sahifalaridanoq muallif inson tafakkuri, davr ruhi va axloqiy mas'uliyat o'rtasidagi nozik bog'liqlikni teran badiiy mahorat bilan ochib beradi.`,
            `Kitobning ushbu bo'limida qahramonlar va asosiy g'oya keng kitobxonlar ommasiga tushunarli, shu bilan birga chuqur falsafiy ohangda tanishtiriladi. Har bir jumla o'z davrining tarixiy manzarasini jonlantiradi.`,
            `O'quvchi sahifalarni varaqlagan sari, asardagi voqealar nafaqat o'tmish haqida, balki bugungi kun insonining ichki kechinmalari haqida ham so'zlayotganini his etadi.`,
          ],
        },
        {
          chapterTitle: 'Asosiy bob · Fikr va harakat uyg‘unligi',
          paragraphs: [
            `Asarning markaziy qismida ${book.author} murakkab vaziyatlarda inson tanlovi va vijdon ovozini tahlil qiladi. Yillar o'tsa-da, ushbu sahifalardagi hayotiy haqiqatlar o'z dolzarbligini yo'qotmagan.`,
            `"${book.description}" — asarning mazkur g'oyasi aynan shu bobdagi badiiy lavhalar va dialoglar orqali yanada yorqinroq namoyon bo'ladi.`,
            `Tajribali tarjimon va muharrirlar tomonidan tayyorlangan ushbu matn mutolaa jarayonida yengil o'qiladi va chuqur mulohazaga chorlaydi.`,
          ],
        },
        {
          chapterTitle: 'Xotima o‘rnida · Merosning ahamiyati',
          paragraphs: [
            `Ushbu nashr ${book.pages} sahifadan iborat bo'lib, to'liq elektron yoki bosma nusxada asarning barcha boblari, izohlar va tarixiy sharhlar bilan tanishishingiz mumkin.`,
            `Raqamli kutubxonangizga qo'shish orqali mutolaani istagan vaqtingizda davom ettirishingiz va sevimli sahifalaringizga xatcho'p qo'yishingiz mumkin.`,
          ],
        },
      ],
    };
  }

  return {
    noticeType: 'authorized-preview',
    noticeText:
      "Mualliflik huquqi himoyalangan: Ushbu parcha nashriyot ruxsati bilan taqdim etilgan rasmiy tanishuv namunasidir (Authorized Preview).",
    pages: [
      {
        chapterTitle: `Nashriyot tanishuv parchasi · ${book.title}`,
        paragraphs: [
          `Ushbu bo'limda siz ${book.author} qalamiga mansub "${book.title}" (${book.year}) asarining nashriyot tomonidan taqdim etilgan kirish mundarijasi va asosiy konseptual g'oyalari bilan tanishasiz.`,
          `${book.description}`,
          `Kitob ${book.pages} sahifadan iborat bo'lib, nazariy qarashlar aniq amaliy misollar, hayotiy keys-stadilar va tizimli xulosalar bilan boyitilgan.`,
        ],
      },
      {
        chapterTitle: '1-qism · Asosiy g‘oya va muammo qo‘yilishi',
        paragraphs: [
          `Muallif birinchi bo'limdayoq "${category.name}" sohasida ko'pchilik e'tibordan chetda qoldiradigan muhim tamoyilni o'rtaga tashlaydi: barqaror natija tasodifiy urinishlardan emas, balki tizimli yondashuv va izchil tahlildan tug'iladi.`,
          `Kitobxon o'z kundalik faoliyatida uchraydigan murakkab vaziyatlarni yangicha nigoh bilan ko'ra boshlaydi. Har bir bob oxirida keltirilgan mulohaza savollari o'qilgan bilimlarni amalda mustahkamlashga xizmat qiladi.`,
        ],
      },
      {
        chapterTitle: 'To‘liq nashr haqida ma’lumot',
        paragraphs: [
          `Tanishuv namunasi shu yerda yakunlanadi. Mualliflik huquqini hurmat qilgan holda asarning to'liq matni faqat rasmiy bosma yoki elektron nashrni xarid qilganingizdan so'ng Raqamli kutubxonangizda ochiladi.`,
          `ISBN: ${book.isbn} · Hajmi: ${book.pages} sahifa · Til: ${book.language}. Savatga qo'shish orqali hoziroq buyurtma berishingiz mumkin.`,
        ],
      },
    ],
  };
}
