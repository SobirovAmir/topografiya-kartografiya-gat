import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUp,
  BookOpen,
  Search,
  X,
  BookMarked,
} from "lucide-react";
import "./Glossary.css";

const glossaryData = [
  {
    "term": "Topografiya",
    "definition": "Yer yuzasining muayyan qismlarini tabiiy va antropogen xususiyatlari, relyef shakllari hamda obyektlarning o‘zaro joylashuvini geodezik o‘lchashlar asosida o‘rganish, tasvirlash va topografik plan hamda kartalarini yaratish usullarini ishlab chiquvchi ilmiy-amaliy fan."
  },
  {
    "term": "Geodeziya",
    "definition": "Yerning geometrik shakli, o‘lchamlari, gravitatsion maydoni, Yer yuzasidagi nuqtalarning koordinatalari va balandliklarini aniqlash hamda geodezik o‘lchashlarni amalga oshirish usullarini o‘rganuvchi fan."
  },
  {
    "term": "Topografik karta",
    "definition": "Yer yuzasining muayyan qismini matematik qonuniyatlar, kartografik proyeksiya, masshtab va shartli belgilar asosida kichraytirib, relyef hamda tabiiy va antropogen obyektlarning fazoviy joylashuvini umumlashtirilgan holda aks ettiruvchi kartografik asar."
  },
  {
    "term": "Topografik plan",
    "definition": "Yer yuzasining nisbatan kichik hududini yirik masshtabda, joyning egriligini hisobga olmagan holda gorizontal tekislikda tasvirlovchi, undagi tabiiy va sun’iy obyektlar hamda relyef elementlarining joylashuvini ifodalovchi grafik hujjat."
  },
  {
    "term": "Masshtab",
    "definition": "Topografik karta yoki plandagi chiziq uzunligining joydagi shu chiziqqa mos keluvchi gorizontal proyeksiya uzunligiga nisbatini ifodalovchi matematik kattalik."
  },
  {
    "term": "Azimut",
    "definition": "Berilgan nuqtadan o‘tuvchi meridianning shimoliy yo‘nalishidan boshlab soat mili yo‘nalishida 0° dan 360° gacha o‘lchanadigan gorizontal burchak."
  },
  {
    "term": "Rumb",
    "definition": "Geodezik chiziq yo‘nalishi bilan eng yaqin shimoliy yoki janubiy meridian yo‘nalishi orasida hosil bo‘ladigan, qiymati 0° dan 90° gacha bo‘lgan o‘tkir gorizontal burchak."
  },
  {
    "term": "Geografik koordinatalar",
    "definition": "Yer yuzasidagi nuqtaning o‘rnini ekvator va bosh meridianga nisbatan geografik kenglik hamda geografik uzoqlik qiymatlari orqali aniqlovchi burchak koordinatalari tizimi."
  },
  {
    "term": "Geografik kenglik",
    "definition": "Yer yuzasidagi nuqtadan o‘tuvchi normal chiziq bilan ekvator tekisligi orasida hosil bo‘ladigan va ekvatordan shimolga yoki janubga qarab 0° dan 90° gacha o‘lchanadigan burchak kattaligi."
  },
  {
    "term": "Geografik uzoqlik",
    "definition": "Berilgan nuqtaning meridian tekisligi bilan bosh meridian tekisligi orasidagi burchak bo‘lib, bosh meridiandan sharqqa yoki g‘arbga qarab 0° dan 180° gacha o‘lchanadi."
  },
  {
    "term": "To‘g‘ri burchakli koordinatalar",
    "definition": "Tekislikdagi nuqtaning o‘rnini o‘zaro perpendikulyar koordinata o‘qlariga nisbatan aniqlovchi va son qiymatlari bilan ifodalanuvchi koordinatalar tizimi."
  },
  {
    "term": "Nivelirlash",
    "definition": "Yer yuzasidagi nuqtalarning balandliklarini yoki ular orasidagi balandlik farqlarini maxsus geodezik asboblar va o‘lchash usullari yordamida aniqlash jarayoni."
  },
  {
    "term": "Nisbiy balandlik",
    "definition": "Yer yuzasidagi ikki nuqtaning balandlik qiymatlari orasidagi algebraik farq bo‘lib, u bir nuqtaning ikkinchi nuqtaga nisbatan vertikal holatini ifodalaydi."
  },
  {
    "term": "Mutlaq balandlik",
    "definition": "Yer yuzasidagi muayyan nuqtaning qabul qilingan boshlang‘ich sathga, odatda dengiz sathining o‘rtacha darajasiga nisbatan aniqlangan vertikal masofasi."
  },
  {
    "term": "Gorizontallar (izogipslar)",
    "definition": "Topografik kartalarda mutlaq balandlik qiymatlari bir xil bo‘lgan nuqtalarni tutashtiruvchi va Yer yuzasi relyefining shakli hamda balandlik o‘zgarishini ifodalovchi egri chiziqlar."
  },
  {
    "term": "Relyef",
    "definition": "Yer yuzasida tabiiy geologik, geomorfologik va tashqi tabiiy jarayonlar ta’sirida shakllangan, kelib chiqishi, morfologik tuzilishi va o‘lchamlari bilan farqlanuvchi notekisliklar majmuasi."
  },
  {
    "term": "Teodolit",
    "definition": "Gorizontal va vertikal burchaklarni yuqori aniqlikda o‘lchash, geodezik tayanch tarmoqlarini barpo etish hamda topografik syomka ishlarini bajarishda qo‘llaniladigan geodezik optik-elektron asbob."
  },
  {
    "term": "Nivelir",
    "definition": "Gorizontal vizirlash nuri yordamida turli nuqtalarning balandlik farqlarini aniqlash va geodezik nivelirlash ishlarini bajarish uchun mo‘ljallangan geodezik o‘lchash asbobi."
  },
  {
    "term": "Nivelir reykasi",
    "definition": "Nivelirlash jarayonida nivelirning vizir o‘qi orqali sanoq olish va nuqtalar orasidagi balandlik farqini hisoblash uchun foydalaniladigan, shkalali o‘lchash moslamasi."
  },
  {
    "term": "Bussol",
    "definition": "Magnit strelkasi yordamida magnit meridiani yo‘nalishini aniqlash va joydagi chiziqlarning magnit azimutlarini o‘lchash uchun ishlatiladigan geodezik asbob."
  },
  {
    "term": "Kompas",
    "definition": "Yerning magnit maydoni ta’sirida magnit strelkasining yo‘nalishlanish xususiyatiga asoslanib, ufq tomonlarini va yo‘nalishlarni aniqlashga xizmat qiluvchi navigatsion asbob."
  },
  {
    "term": "Plan olish (syomka)",
    "definition": "Joydagi tabiiy va sun’iy obyektlarning koordinatalari, o‘zaro joylashuvi, geometrik o‘lchamlari hamda relyef xususiyatlarini geodezik o‘lchashlar orqali aniqlash va ular asosida topografik plan yaratish jarayoni."
  },
  {
    "term": "Taxeometriya",
    "definition": "Joydagi nuqtalarning planli va balandlik holatini gorizontal hamda vertikal burchaklar va masofalarni o‘lchash asosida aniqlashga mo‘ljallangan topografik syomka usuli."
  },
  {
    "term": "Poligonometriya",
    "definition": "Geodezik tayanch tarmoqlarini o‘zaro tutashgan chiziqlar tizimi shaklida barpo etish, ularning gorizontal burchaklari va tomon uzunliklarini o‘lchash orqali punktlar koordinatalarini aniqlash usuli."
  },
  {
    "term": "Orientirlash",
    "definition": "Geodezik chiziq, yo‘nalish yoki joylashuv obyektining holatini geografik, magnit yoki koordinata to‘ri meridianiga nisbatan aniqlash va belgilash jarayoni."
  },
  {
    "term": "Meridian",
    "definition": "Yer yuzasidagi muayyan nuqtadan o‘tuvchi va Yerning aylanish o‘qiga parallel yo‘nalishda joylashgan tekislikning Yer ellipsoidi bilan kesishishidan hosil bo‘ladigan chiziq."
  },
  {
    "term": "Parallel",
    "definition": "Yer ellipsoidini ekvator tekisligiga parallel tekisliklar bilan kesish natijasida hosil bo‘ladigan, barcha nuqtalari bir xil geografik kenglikka ega bo‘lgan aylana chiziq."
  },
  {
    "term": "Ekvator",
    "definition": "Yerning aylanish o‘qiga perpendikulyar bo‘lgan va Yer markazidan o‘tuvchi tekislikning Yer yuzasi bilan kesishishidan hosil bo‘ladigan, Yer sharini Shimoliy va Janubiy yarimsharlarga ajratuvchi eng katta aylana."
  },
  {
    "term": "Geodezik tarmoq",
    "definition": "Koordinatalari va balandliklari yagona geodezik koordinatalar tizimida aniqlangan, o‘zaro geodezik bog‘langan punktlar majmuasi bo‘lib, topografik-kartografik ishlarning geodezik asosini tashkil etadi."
  },
  {
    "term": "Geodezik punkt",
    "definition": "Yer yuzasida maxsus geodezik belgi bilan mustahkamlangan, koordinatalari va zarur hollarda balandlik qiymatlari yuqori aniqlikda aniqlangan tayanch nuqta."
  },
  {
    "term": "Reper",
    "definition": "Yer yuzasida yoki maxsus inshootlarda mustahkam o‘rnatilgan, balandlik qiymati davlat balandlik tizimiga bog‘langan va nivelirlash ishlarida tayanch sifatida foydalaniladigan geodezik belgi."
  },
  {
    "term": "Triangulyatsiya",
    "definition": "Geodezik tayanch tarmoqlarini uchburchaklar tizimi shaklida tashkil etish va ulardagi burchaklarni o‘lchash hamda kamida bir boshlang‘ich tomon uzunligidan foydalanish orqali geodezik punktlar koordinatalarini aniqlash usuli."
  },
  {
    "term": "Trilateratsiya",
    "definition": "Geodezik tarmoqdagi uchburchaklar tomonlarining uzunliklarini aniq o‘lchash va geometrik hisoblashlar asosida geodezik punktlarning o‘zaro joylashuvi hamda koordinatalarini aniqlash usuli."
  },
  {
    "term": "Topografik kartalar nomenklaturasi",
    "definition": "Topografik kartalarni varaqlarga ajratish, ularning geografik qamrovini belgilash va har bir varaqni maxsus harfli hamda raqamli indekslar orqali identifikatsiyalash tizimi."
  },
  {
    "term": "Shartli belgilar",
    "definition": "Topografik karta va planlarda tabiiy geografik obyektlar, relyef shakllari, gidrografik tarmoqlar, aholi punktlari, transport yo‘llari va boshqa tafsilotlarni grafik, rangli hamda harfli belgilar orqali ifodalash vositalari."
  },
  {
    "term": "Topografik profil",
    "definition": "Yer yuzasining ma’lum yo‘nalish bo‘yicha vertikal tekislik bilan kesishishidan hosil bo‘ladigan kesimning gorizontal va vertikal masshtablarda grafik tasviri bo‘lib, relyefning balandlik o‘zgarishlarini ifodalaydi."
  },
  {
    "term": "Yonbag‘ir ekspozitsiyasi",
    "definition": "Relyefning qiyalik yuzasi qaysi ufq tomoniga yo‘nalganligini ifodalovchi geografik ko‘rsatkich bo‘lib, hududning quyosh radiatsiyasi, namlik va mikroiqlim xususiyatlariga ta’sir ko‘rsatadi."
  },
  {
    "term": "Qiyalik burchagi",
    "definition": "Yer yuzasidagi yonbag‘ir tekisligi bilan gorizontal tekislik orasida hosil bo‘ladigan va relyefning tiklik darajasini ifodalovchi burchak kattaligi."
  },
  {
    "term": "Magnit og‘ish",
    "definition": "Muayyan nuqtada geografik meridian (haqiqiy shimol yo‘nalishi) bilan magnit meridian (magnit strelkasi ko‘rsatadigan shimol yo‘nalishi) orasidagi burchak."
  },
  {
    "term": "O‘lchash xatoligi",
    "definition": "Geodezik yoki topografik o‘lchash natijasida olingan qiymat bilan o‘lchanayotgan kattalikning haqiqiy yoki qabul qilingan eng ishonchli qiymati orasidagi farq bo‘lib, o‘lchash usuli, asbob aniqligi, tashqi muhit va kuzatuvchi faoliyatiga bog‘liq."
  },
  {
    "term": "Geodezik datum",
    "definition": "Yer yuzasidagi nuqtalarning geodezik koordinatalarini yagona matematik asosda aniqlash, hisoblash va o‘zaro muvofiqlashtirish uchun qabul qilingan boshlang‘ich parametrlar majmuasidir. Geodezik datum tarkibiga referens ellipsoidning parametrlari, uning Yerga nisbatan joylashuvi, koordinatalar tizimining boshlang‘ich nuqtasi va orientirlash parametrlari kiradi. Geodezik datum topografik kartalar yaratish, geodezik tarmoqlarni barpo etish, sun’iy yo‘ldosh o‘lchashlarini qayta ishlash hamda turli fazoviy ma’lumotlarni yagona koordinatalar tizimiga keltirishda muhim ahamiyatga ega."
  },
  {
    "term": "Referens ellipsoid",
    "definition": "Yerning murakkab geometrik shaklini matematik jihatdan soddalashtirib ifodalash maqsadida qabul qilinadigan, kichik o‘q atrofida aylanish natijasida hosil bo‘lgan geometrik sirtdir. Referens ellipsoid Yerning haqiqiy shakliga imkon qadar yaqinlashtirilgan bo‘lib, uning asosiy geometrik parametrlari katta yarim o‘q, kichik yarim o‘q va siqilish koeffitsiyentidan iborat. Geodezik koordinatalarni hisoblash, kartografik proyeksiyalarni qurish va Yer yuzasidagi nuqtalarning matematik o‘rnini aniqlashda referens ellipsoiddan foydalaniladi."
  },
  {
    "term": "Geoid",
    "definition": "Yerning gravitatsion maydonida potensial qiymati bir xil bo‘lgan ekvipotensial sirtlardan biri bo‘lib, shartli ravishda tinch holatdagi o‘rtacha dengiz sathining materiklar ostidan davom ettirilgan holatini ifodalaydi. Geoid Yerning notekis gravitatsion maydoni, ichki massalar taqsimoti va geofizik xususiyatlari ta’sirida murakkab shaklga ega. U mutlaq balandliklarni aniqlash, geodezik balandliklarni normal yoki ortometrik balandliklarga o‘tkazish hamda yuqori aniqlikdagi geodezik hisoblashlarda muhim nazariy asos hisoblanadi."
  },
  {
    "term": "Ortogonal proyeksiya",
    "definition": "Fazoda joylashgan nuqta, chiziq yoki geometrik shaklni muayyan tekislikka perpendikulyar yo‘nalishdagi proyeksiyalash orqali tasvirlash usulidir. Bunda proyeksiyalovchi chiziqlar tasvirlash tekisligiga 90° burchak ostida yo‘naladi. Ortogonal proyeksiyalash geodeziyada yer yuzasidagi obyektlarning gorizontal proyeksiyalarini aniqlash, muhandislik chizmalarini tuzish va topografik tasvirlash ishlarida keng qo‘llaniladi."
  },
  {
    "term": "Kartografik proyeksiya",
    "definition": "Yerning sferik yoki ellipsoidal yuzasidagi geografik obyektlar va koordinatalarni matematik qonuniyatlar asosida tekislikda tasvirlash usulidir. Yer yuzasini tekislikda mutlaqo buzilishsiz tasvirlash mumkin bo‘lmaganligi sababli kartografik proyeksiyalarda burchak, maydon, masofa yoki shakl buzilishlaridan biri yoki bir nechtasi yuzaga keladi. Proyeksiyalar teng burchakli, teng maydonli va ixtiyoriy proyeksiyalarga ajratiladi. Ularni tanlash kartaning maqsadi, hududning geografik joylashuvi va tasvirlanayotgan obyektlarning xususiyatlariga bog‘liq."
  },
  {
    "term": "Gauss–Krüger proyeksiyasi",
    "definition": "Yer ellipsoidini meridianlar bo‘yicha alohida zonalarga ajratib, har bir zonani ko‘ndalang silindrik konform proyeksiya yordamida tekislikda tasvirlash usulidir. Ushbu proyeksiyada burchaklar mahalliy darajada saqlanadi, biroq masofa va maydonlarda ma’lum miqdorda buzilishlar yuzaga keladi. Har bir zonaning markaziy meridiani asosiy yo‘nalish sifatida qabul qilinadi. Gauss–Krüger proyeksiyasi topografik kartalar tuzish, geodezik hisoblashlar va muhandislik-geodezik ishlarni bajarishda keng qo‘llaniladi."
  },
  {
    "term": "Koordinata to‘ri",
    "definition": "Topografik karta yoki planda geografik yoxud to‘g‘ri burchakli koordinatalar asosida o‘tkazilgan chiziqlar tizimi bo‘lib, hududdagi nuqtalarning aniq o‘rnini aniqlash imkonini beradi. Geografik koordinata to‘ri meridianlar va parallellardan, to‘g‘ri burchakli koordinata to‘ri esa o‘zaro perpendikulyar chiziqlardan tashkil topadi. Koordinata to‘ri masofalarni aniqlash, obyektlarni kartaga tushirish, yo‘nalishlarni belgilash va turli kartografik materiallarni o‘zaro bog‘lashda muhim vosita hisoblanadi."
  },
  {
    "term": "Kilometrli to‘r",
    "definition": "Topografik kartalarda to‘g‘ri burchakli koordinatalarni aniqlash va hududdagi obyektlarning joylashuvini belgilash uchun ma’lum masofalarda o‘tkaziladigan o‘zaro perpendikulyar chiziqlar tizimidir. Ushbu to‘r odatda koordinata o‘qlariga parallel ravishda joylashtirilib, uning chiziqlari orasidagi masofa karta masshtabiga muvofiq belgilanadi. Kilometrli to‘r yordamida geografik obyektlarning koordinatalari aniqlanadi, ular orasidagi masofalar hisoblanadi va topografik karta bo‘yicha mo‘ljallash ishlari bajariladi."
  },
  {
    "term": "Geodezik o‘lchash",
    "definition": "Yer yuzasidagi nuqtalar va obyektlarning o‘zaro joylashuvi, masofasi, gorizontal va vertikal burchaklari, balandliklari hamda boshqa geometrik parametrlarini maxsus geodezik asboblar yordamida aniqlash jarayonidir. Geodezik o‘lchashlar bevosita va bilvosita usullarda amalga oshiriladi. Bevosita o‘lchashda kattaliklar o‘lchov vositalari orqali to‘g‘ridan-to‘g‘ri aniqlansa, bilvosita o‘lchashda ular boshqa o‘lchangan kattaliklar asosida matematik hisoblashlar orqali topiladi. Olingan natijalar topografik plan va kartalarni yaratish, geodezik tarmoqlarni shakllantirish hamda qurilish-muhandislik ishlarida foydalaniladi."
  },
  {
    "term": "Chiziqli o‘lchash",
    "definition": "Yer yuzasidagi ikki yoki undan ortiq nuqta orasidagi masofani maxsus o‘lchash vositalari yordamida aniqlash jarayonidir. Chiziqli o‘lchashlar po‘lat lenta, ruletka, lazerli masofa o‘lchagich, elektron taxeometr va boshqa zamonaviy geodezik asboblar yordamida bajariladi. O‘lchash jarayonida joyning relyefi, chiziqning qiyaligi, harorat, asbobning texnik holati va o‘lchash usuliga bog‘liq xatoliklar hisobga olinadi. Chiziqli o‘lchashlar topografik syomka va geodezik tayanch tarmoqlarini yaratishning asosiy amaliy jarayonlaridan biridir."
  },
  {
    "term": "Gorizontal masofa",
    "definition": "Yer yuzasidagi ikki nuqta orasidagi chiziqning gorizontal tekislikka tushirilgan ortogonal proyeksiyasi uzunligidir. Gorizontal masofa qiya joylarda o‘lchangan chiziq uzunligidan farq qiladi, chunki bunda balandlik farqi hisobga olinmaydi. Ushbu kattalik topografik planlarni tuzish, yer maydonlarining o‘lchamlarini aniqlash, bino va inshootlarni loyihalash hamda geodezik hisoblashlarda asosiy parametr sifatida qo‘llaniladi."
  },
  {
    "term": "Qiya masofa",
    "definition": "Yer yuzasidagi ikki nuqta orasida qiya yo‘nalish bo‘yicha o‘lchangan haqiqiy fazoviy chiziq uzunligidir. Qiya masofa gorizontal masofa va nuqtalar orasidagi balandlik farqiga bog‘liq bo‘ladi. Geodezik o‘lchashlarda elektron taxeometr va boshqa masofa o‘lchash asboblari yordamida aniqlangan qiya masofa maxsus hisoblashlar orqali gorizontal masofaga keltiriladi. Bu jarayon topografik planlarda masofalarni to‘g‘ri aks ettirish uchun zarur."
  },
  {
    "term": "Vertikal burchak",
    "definition": "Geodezik o‘lchashlarda kuzatish yo‘nalishi bilan gorizontal tekislik orasida hosil bo‘ladigan burchakdir. Vertikal burchaklar gorizontal tekislikdan yuqoriga qarab musbat, pastga qarab esa manfiy qiymatlarda ifodalanishi mumkin. Ular nuqtalarning balandlik farqini aniqlash, qiya masofalarni gorizontal masofaga keltirish, relyefning qiyalik darajasini hisoblash va topografik syomka ishlarida keng qo‘llaniladi."
  },
  {
    "term": "Direksion burchak",
    "definition": "Tekislikdagi geodezik chiziq yo‘nalishini koordinata to‘rining shimoliy yo‘nalishiga nisbatan ifodalovchi gorizontal burchakdir. U koordinata to‘rining shimoliy yo‘nalishidan boshlab soat mili yo‘nalishida 0° dan 360° gacha o‘lchanadi. Direksion burchak geodezik chiziqlarning yo‘nalishini hisoblash, koordinatalarni aniqlash, poligonometriya ishlarini bajarish va topografik kartalar bo‘yicha orientirlashda muhim ahamiyatga ega."
  },
  {
    "term": "Meridian yaqinlashuvi",
    "definition": "Muayyan nuqtadan o‘tuvchi geografik meridian yo‘nalishi bilan shu nuqtadagi koordinata to‘rining vertikal chizig‘i, ya’ni koordinata shimoli orasidagi burchakdir. Ushbu kattalik kartografik proyeksiyaning xususiyatlari, nuqtaning geografik uzoqligi va markaziy meridianga nisbatan joylashuviga bog‘liq. Meridian yaqinlashuvi geografik azimut bilan direksion burchak o‘rtasidagi munosabatni aniqlashda va geodezik hisoblashlarda hisobga olinadi."
  },
  {
    "term": "Magnit azimut",
    "definition": "Kuzatuv nuqtasidan o‘tuvchi magnit meridianining shimoliy yo‘nalishidan boshlab soat mili yo‘nalishida berilgan chiziqqacha o‘lchanadigan gorizontal burchakdir. Magnit azimut kompas yoki bussol yordamida aniqlanadi. Uning qiymati geografik joylashuvga, Yer magnit maydonining xususiyatlariga va vaqt davomida yuz beradigan magnit o‘zgarishlariga bog‘liq. Magnit azimut dala sharoitida orientirlash, topografik kuzatishlar va yo‘nalishlarni belgilashda foydalaniladi."
  },
  {
    "term": "Geodezik syomka",
    "definition": "Muayyan hududdagi tabiiy va sun’iy obyektlarning planli hamda balandlik holatini aniqlash maqsadida amalga oshiriladigan geodezik o‘lchashlar, dala kuzatuvlari va kameral hisoblashlar majmuasidir. Geodezik syomka jarayonida bino va inshootlar, yo‘llar, gidrografik obyektlar, o‘simlik qoplami, relyef shakllari hamda boshqa tafsilotlarning koordinatalari aniqlanadi. Olingan ma’lumotlar asosida topografik planlar, raqamli kartalar va hududning uch o‘lchamli modellari yaratiladi."
  },
  {
    "term": "Men¬zula syomkasi",
    "definition": "Yer yuzasidagi obyektlarning o‘rnini bevosita dala sharoitida aniqlash va ularni grafik tarzda planga tushirishga asoslangan topografik syomka usulidir. Ushbu usulda menzula, kipregel, chizg‘ich va boshqa yordamchi vositalardan foydalaniladi. Kuzatuvchi joyda turib obyektlarning yo‘nalishi va masofasini aniqlaydi hamda ularni plan varag‘iga tushiradi. Menzula syomkasi tarixan topografik planlar yaratishda muhim o‘rin tutgan bo‘lib, hozirgi davrda asosan zamonaviy elektron geodezik texnologiyalar bilan almashtirilgan."
  },
  {
    "term": "Aerolazerli skanerlash (LiDAR)",
    "definition": "Lazer impulslarini obyektlar yuzasiga yo‘naltirish va qaytgan signallarning vaqt parametrlarini o‘lchash asosida Yer yuzasi hamda undagi obyektlarning uch o‘lchamli koordinatalarini aniqlash texnologiyasidir. LiDAR tizimlari samolyot, vertolyot, uchuvchisiz uchish apparatlari va yer usti platformalariga o‘rnatilishi mumkin. Ushbu texnologiya yordamida zich nuqtalar buluti hosil qilinadi va undan raqamli relyef modellari, o‘rmon qoplami xaritalari, gidrologik modellar hamda muhandislik loyihalari uchun zarur fazoviy ma’lumotlar olinadi."
  },
  {
    "term": "Fototopografiya",
    "definition": "Yer yuzasining tabiiy va sun’iy obyektlarini fotografik tasvirlar asosida o‘rganish, o‘lchash va topografik jihatdan tasvirlash usullarini birlashtiruvchi ilmiy-amaliy yo‘nalishdir. Fototopografiyada obyektlarning shakli, o‘lchamlari, joylashuvi va balandlik xususiyatlari fotografik tasvirlar orqali aniqlanadi. Ushbu yo‘nalish topografik kartalar va planlar yaratish, relyefni o‘rganish hamda hududlarning fazoviy holatini hujjatlashtirishda qo‘llaniladi."
  },
  {
    "term": "Aerofotosyomka",
    "definition": "Yer yuzasining muayyan hududlarini samolyot, vertolyot yoki uchuvchisiz uchish apparatlariga o‘rnatilgan maxsus fotoapparatlar yordamida havodan suratga olish jarayonidir. Aerofotosyomka belgilangan uchish balandligi, suratga olish yo‘nalishi, tasvirlar orasidagi bo‘ylama va ko‘ndalang qoplanish darajasi asosida tashkil etiladi. Olingan tasvirlar fotogrammetrik qayta ishlash orqali ortofotoplanlar, topografik kartalar, raqamli relyef modellari va uch o‘lchamli fazoviy modellar yaratishda foydalaniladi."
  },
  {
    "term": "Fotogrammetriya",
    "definition": "Fotografik va raqamli tasvirlardan foydalanib, obyektlarning geometrik shakli, o‘lchamlari, fazoviy joylashuvi va koordinatalarini aniqlash usullari hamda texnologiyalarini o‘rganuvchi ilmiy fan. Fotogrammetriyaning asosiy vazifasi tasvirlardagi geometrik bog‘lanishlarni matematik qayta ishlash orqali real obyektlarning fazoviy parametrlarini tiklashdan iborat. U topografik kartografiya, geodeziya, arxitektura, muhandislik, geomorfologiya va masofadan zondlash tadqiqotlarida keng qo‘llaniladi."
  },
  {
    "term": "Stereoskopik tasvirlash",
    "definition": "Bir-biriga nisbatan ma’lum masofada va turli nuqtalardan olingan, umumiy hududni qamrab oluvchi ikkita tasvirni maxsus optik yoki raqamli vositalar orqali birgalikda kuzatish usulidir. Bunda insonning ikki ko‘z bilan ko‘rish xususiyatiga asoslangan holda tasvirlarning fazoviy chuqurligi va hajmi idrok etiladi. Stereoskopik tasvirlash orqali relyefning baland-pastligi, yonbag‘irlarning shakli, vodiylar, jarliklar va boshqa geomorfologik obyektlar aniqlanadi."
  },
  {
    "term": "Raqamli relyef modeli (DEM)",
    "definition": "Yer yuzasining balandlik qiymatlarini fazoviy koordinatalar bilan bog‘langan raqamli ma’lumotlar shaklida ifodalovchi matematik modeldir. DEM odatda muntazam raster kataklar yoki tartibsiz nuqtalar majmuasi orqali shakllantiriladi. Ushbu model asosida hududning uch o‘lchamli tasviri yaratiladi, yonbag‘ir qiyaligi, ekspozitsiyasi, gorizontallar, suv yig‘ilish havzalari va relyefning boshqa morfometrik ko‘rsatkichlari hisoblanadi. DEM geografik axborot tizimlarida hududiy tahlil va tabiiy jarayonlarni modellashtirishning muhim ma’lumot manbai hisoblanadi."
  },
  {
    "term": "Raqamli balandlik modeli (DTM)",
    "definition": "Yer yuzasining tabiiy relyefini bino, daraxt, inshoot va boshqa yer usti obyektlarining balandligidan ajratilgan holda ifodalovchi raqamli fazoviy modeldir. DTM hududning tabiiy balandlik tuzilishini aniqlash, geomorfologik tahlil o‘tkazish, gidrologik jarayonlarni modellashtirish va yer yuzasining tabiiy shakllarini o‘rganishda qo‘llaniladi. DTM ma’lumotlari topografik syomka, lazerli skanerlash va fotogrammetrik ishlov berish natijasida shakllantirilishi mumkin."
  },
  {
    "term": "Raqamli sirt modeli (DSM)",
    "definition": "Yer yuzasining tabiiy relyefi bilan bir qatorda bino, daraxt, o‘simlik qoplami va boshqa yer usti obyektlarining balandliklarini ham aks ettiruvchi raqamli fazoviy modeldir. DSM hududning umumiy vertikal tuzilishini ifodalab, shaharsozlik, qurilish, o‘simlik qoplami balandligini aniqlash, ko‘rinish zonalarini hisoblash va ekologik tadqiqotlarda foydalaniladi. DTMdan farqli ravishda DSM faqat tabiiy yer sathini emas, balki uning ustida joylashgan obyektlarni ham qamrab oladi."
  },
  {
    "term": "Gorizontallar kesimi",
    "definition": "Topografik kartada yonma-yon joylashgan ikki asosiy gorizontal orasidagi vertikal balandlik farqini ifodalovchi miqdoriy ko‘rsatkichdir. Gorizontallar kesimi karta masshtabi, hudud relyefining murakkabligi va kartaning vazifasiga qarab belgilanadi. Kesim qiymati kichik bo‘lsa, relyefning mayda shakllarini batafsil tasvirlash imkoniyati ortadi. Gorizontallar kesimi relyefning balandlik tuzilishini o‘qish, yonbag‘ir qiyaligini aniqlash va topografik profil tuzishda muhim ahamiyatga ega."
  },
  {
    "term": "Bergshtrixlar",
    "definition": "Topografik kartalarda gorizontallarga perpendikulyar yoki ularga yaqin yo‘nalishda chiziladigan qisqa chiziqchalar bo‘lib, relyefning pasayish tomonini ko‘rsatish uchun xizmat qiladi. Ular odatda tepalik, chuqurlik, botiqlik va boshqa relyef shakllarini bir-biridan farqlashga yordam beradi. Bergshtrixlarning erkin uchlari relyefning pastlashish yo‘nalishini ko‘rsatadi. Ushbu belgilar topografik kartalarni o‘qish va relyef shakllarini to‘g‘ri talqin qilishda qo‘llaniladi."
  },
  {
    "term": "Relyefning morfometrik ko‘rsatkichlari",
    "definition": "Yer yuzasi shakllarining geometrik va miqdoriy xususiyatlarini ifodalovchi ko‘rsatkichlar majmuasidir. Ularga mutlaq va nisbiy balandlik, yonbag‘ir qiyaligi, ekspozitsiya, relyefning vertikal va gorizontal parchalanganligi, vodiy chuqurligi, yonbag‘ir uzunligi hamda boshqa parametrlar kiradi. Ushbu ko‘rsatkichlar raqamli relyef modellari asosida hisoblanib, geomorfologik tadqiqotlar, landshaft tahlili, eroziya jarayonlarini baholash va hududiy rejalashtirish ishlarida foydalaniladi."
  },
  {
    "term": "Gidrografik tarmoq",
    "definition": "Muayyan hududda joylashgan daryolar, soylar, jilg‘alar, kanallar, ko‘llar, suv omborlari va boshqa suv obyektlarining fazoviy joylashuvi hamda o‘zaro bog‘liqligini ifodalovchi tabiiy va sun’iy suv tizimidir. Gidrografik tarmoq hududning gidrologik sharoiti, suv resurslari taqsimoti, relyef xususiyatlari va tabiiy geografik rivojlanishini aks ettiradi. Topografik kartalarda gidrografik obyektlar maxsus shartli belgilar yordamida tasvirlanadi."
  },
  {
    "term": "Gidrografik syomka",
    "definition": "Daryo, ko‘l, suv ombori va boshqa suv obyektlarining qirg‘oq chiziqlari, chuqurligi, tub relyefi, kengligi va fazoviy joylashuvini aniqlashga qaratilgan maxsus o‘lchash ishlari majmuasidir. Gidrografik syomka jarayonida geodezik asboblar, GNSS qabul qilgichlari, exolotlar va boshqa o‘lchash vositalaridan foydalaniladi. Olingan ma’lumotlar suv havzalarining batimetrik kartalarini tuzish, suv resurslarini boshqarish va gidrotexnik inshootlarni loyihalashda muhim ahamiyat kasb etadi."
  },
  {
    "term": "Tafsilotlar konturi",
    "definition": "Topografik karta yoki planda muayyan tabiiy yoki sun’iy geografik obyektning chegarasi, shakli va fazoviy o‘rnini ifodalovchi chiziqli grafik elementdir. Konturlar yordamida yer uchastkalari, o‘rmonlar, suv havzalari, aholi punktlari, botqoqliklar va boshqa obyektlarning chegaralari tasvirlanadi. Ularning geometrik aniqligi topografik syomka masshtabi va o‘lchash usullariga bog‘liq bo‘ladi."
  },
  {
    "term": "Vaziyat (situatsiya)",
    "definition": "Topografik karta yoki planda Yer yuzasidagi tabiiy va antropogen obyektlarning o‘zaro joylashuvi, shakli, chegaralari va fazoviy munosabatlarini ifodalovchi kartografik mazmundir. Vaziyat tarkibiga aholi punktlari, bino va inshootlar, avtomobil va temiryo‘llar, gidrografik obyektlar, o‘simlik qoplami, yer foydalanish turlari va boshqa obyektlar kiradi. Vaziyat relyef tasviridan farqli ravishda hududning planli tuzilishini aks ettiradi."
  },
  {
    "term": "Topografik generalizatsiya",
    "definition": "Topografik karta mazmunini uning masshtabi, maqsadi, vazifasi va hudud xususiyatlariga moslashtirish maqsadida geografik obyektlarni tanlash, saralash, soddalashtirish va umumlashtirish jarayonidir. Masshtab kichraygan sari obyektlarning ayrim geometrik tafsilotlari qisqartiriladi yoki umumlashtiriladi, biroq ularning asosiy geografik xususiyatlari va o‘zaro fazoviy munosabatlari saqlanib qolinadi. Generalizatsiya kartaning o‘qilishi, axborot sig‘imi va mazmuniy yaxlitligini ta’minlaydi."
  },
  {
    "term": "Topografik xaritalash",
    "definition": "Hududning tabiiy geografik va antropogen xususiyatlari, relyef shakllari, gidrografik tarmog‘i hamda boshqa obyektlari to‘g‘risidagi geodezik, fotogrammetrik va masofadan zondlash ma’lumotlari asosida topografik kartalar yaratish jarayonidir. Ushbu jarayon dala o‘lchashlari, ma’lumotlarni qayta ishlash, matematik asosni tanlash, kartografik tasvirlash, generalizatsiya va yakuniy kartografik mahsulotni tayyorlash bosqichlarini qamrab oladi."
  },
  {
    "term": "Global navigatsion sun’iy yo‘ldosh tizimi (GNSS)",
    "definition": "Yer yuzasidagi nuqtalarning geografik yoki to‘g‘ri burchakli koordinatalarini, balandligini va aniq vaqt parametrlarini sun’iy yo‘ldoshlardan uzatiladigan radio signallar asosida aniqlashga xizmat qiluvchi global texnologik tizimlar majmuasidir. GNSS tarkibiga GPS (AQSH), GLONASS (Rossiya), Galileo (Yevropa Ittifoqi) va BeiDou (Xitoy) tizimlari kiradi. Ushbu texnologiya geodezik syomka, topografik xaritalash, navigatsiya, kadastr va muhandislik-geodezik ishlarida keng qo‘llaniladi."
  },
  {
    "term": "GPS (Global Positioning System)",
    "definition": "AQSH tomonidan ishlab chiqilgan va Yerning istalgan nuqtasida sun’iy yo‘ldosh signallari yordamida joylashuv koordinatalari, balandlik va vaqtni aniqlash imkonini beruvchi global navigatsion tizimdir. GPS ishlash prinsipi sun’iy yo‘ldoshlardan qabul qilinadigan signallarning kelish vaqtini o‘lchash va ular asosida qabul qilgichning fazoviy o‘rnini hisoblashga asoslangan. Topografiyada GPS qabul qilgichlari nuqtalar koordinatalarini aniqlash, dala o‘lchashlarini bajarish, geodezik tayanch punktlarini belgilash va kartografik ma’lumotlarni yig‘ishda foydalaniladi."
  },
  {
    "term": "Elektron taxeometr",
    "definition": "Gorizontal va vertikal burchaklar hamda masofalarni elektron-optik usulda o‘lchash, olingan natijalarni avtomatik qayta ishlash va nuqtalarning koordinatalari hamda balandliklarini hisoblash imkonini beruvchi zamonaviy geodezik asbobdir. Elektron taxeometr teodolit, elektron masofa o‘lchagich va hisoblash qurilmasining funksiyalarini birlashtiradi. U topografik syomka, qurilish maydonlarini geodezik ta’minlash, muhandislik inshootlarini nazorat qilish va yer uchastkalarini o‘lchashda keng qo‘llaniladi."
  },
  {
    "term": "Geoinformatsion tizim (GAT/GIS)",
    "definition": "Geografik koordinatalar bilan bog‘langan fazoviy ma’lumotlarni yig‘ish, saqlash, tizimlashtirish, qayta ishlash, tahlil qilish, modellashtirish va kartografik tasvirlash imkonini beruvchi apparat, dasturiy vositalar, ma’lumotlar bazasi va metodologiyalar majmuasidir. GAT yordamida relyef, gidrografik tarmoqlar, transport yo‘llari, aholi punktlari, tuproq, o‘simlik qoplami va boshqa geografik qatlamlar o‘zaro integratsiyalashadi. Ushbu tizim topografik kartalar yaratish, hududiy tahlil, tabiiy resurslarni boshqarish va geografik jarayonlarni modellashtirishda muhim vosita hisoblanadi."
  },
  {
    "term": "Topografik aniqlik",
    "definition": "Topografik karta yoki planda tasvirlangan geografik obyektlarning joylashuvi, geometrik shakli, o‘lchamlari va balandlik qiymatlarining joydagi haqiqiy yoki etalon qiymatlarga muvofiqlik darajasini ifodalovchi sifat ko‘rsatkichidir. Topografik aniqlik syomka masshtabi, geodezik asboblarning texnik imkoniyatlari, o‘lchash metodikasi, dala sharoiti va kartografik qayta ishlash jarayoniga bog‘liq. U plan va kartalarning ishonchliligi, amaliy foydalanish imkoniyati hamda ilmiy qiymatini belgilovchi asosiy mezonlardan biri hisoblanadi."
  }
];

const Glossary = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeLetter, setActiveLetter] = useState("Barchasi");
  const navigate = useNavigate();

  const letters = useMemo(() => {
    const uniqueLetters = [...new Set(
      glossaryData.map((item) => item.term.charAt(0).toLocaleUpperCase("uz"))
    )];
    return uniqueLetters.sort((a, b) => a.localeCompare(b, "uz"));
  }, []);

  const filteredGlossary = useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase("uz");

    return glossaryData.filter((item) => {
      const matchesSearch =
        !query ||
        item.term.toLocaleLowerCase("uz").includes(query) ||
        item.definition.toLocaleLowerCase("uz").includes(query);

      const matchesLetter =
        activeLetter === "Barchasi" ||
        item.term.charAt(0).toLocaleUpperCase("uz") === activeLetter;

      return matchesSearch && matchesLetter;
    });
  }, [searchTerm, activeLetter]);

  const clearSearch = () => {
    setSearchTerm("");
    setActiveLetter("Barchasi");
  };

  return (
    <main className="glossary-page">
      <div className="glossary-shell">
        <button className="glossary-back" onClick={() => navigate(-1)}>
          <ArrowLeft size={17} />
          <span>Orqaga</span>
        </button>

        <section className="glossary-hero">
          <div className="glossary-hero-content">
            <div className="glossary-eyebrow">
              <BookMarked size={15} />
              <span>TOPOGRAFIYA VA KARTOGRAFIYA</span>
            </div>

            <h1>
              Atamalar <span>glossariysi</span>
            </h1>

            <p>
              Topografiya, geodeziya, kartografiya va geografik axborot
              tizimlariga oid asosiy tushunchalar hamda ularning izohlari.
            </p>

            <div className="glossary-hero-count">
              <BookOpen size={18} />
              <strong>{glossaryData.length} ta atama</strong>
              <span>— bir joyda</span>
            </div>
          </div>

          <div className="glossary-hero-art" aria-hidden="true">
            <div className="glossary-art-ring ring-a"></div>
            <div className="glossary-art-ring ring-b"></div>
            <div className="glossary-art-icon">
              <BookOpen size={86} strokeWidth={1.1} />
            </div>
            <span className="glossary-art-dot dot-a"></span>
            <span className="glossary-art-dot dot-b"></span>
          </div>
        </section>

        <section className="glossary-content">
          <div className="glossary-heading-row">
            <div>
              <span className="glossary-section-kicker">BILIMLAR LUG'ATI</span>
              <h2>Asosiy atamalar</h2>
              <p>Kerakli atamani qidiruv yoki harf orqali toping.</p>
            </div>
            <div className="glossary-total">
              <span>{filteredGlossary.length.toString().padStart(2, "0")}</span>
              <small>/ {glossaryData.length}</small>
            </div>
          </div>

          <div className="glossary-search-wrap">
            <Search size={20} className="glossary-search-icon" />
            <input
              type="search"
              className="glossary-search"
              placeholder="Atama yoki uning izohini qidiring..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              aria-label="Glossariydan qidirish"
            />
            {searchTerm && (
              <button
                className="glossary-clear"
                onClick={() => setSearchTerm("")}
                aria-label="Qidiruvni tozalash"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <div className="glossary-filter-row">
            <div className="glossary-letter-filters">
              <button
                className={`glossary-letter-btn ${activeLetter === "Barchasi" ? "active" : ""}`}
                onClick={() => setActiveLetter("Barchasi")}
              >
                Barchasi
              </button>

              {letters.map((letter) => (
                <button
                  key={letter}
                  className={`glossary-letter-btn ${activeLetter === letter ? "active" : ""}`}
                  onClick={() => setActiveLetter(letter)}
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>

          <div className="glossary-results-caption">
            <span>
              {searchTerm || activeLetter !== "Barchasi"
                ? "Qidiruv natijalari"
                : "Barcha atamalar"}
            </span>
            <span>{filteredGlossary.length} ta natija</span>
          </div>

          {filteredGlossary.length > 0 ? (
            <div className="glossary-list">
              {filteredGlossary.map((item) => (
                <article className="glossary-item" key={item.term}>
                  <div className="glossary-item-number">
                    {String(glossaryData.indexOf(item) + 1).padStart(2, "0")}
                  </div>
                  <div className="glossary-item-body">
                    <h3>{item.term}</h3>
                    <p>{item.definition}</p>
                  </div>
                  <div className="glossary-item-mark">
                    <BookOpen size={18} />
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="glossary-empty">
              <div className="glossary-empty-icon">
                <Search size={30} />
              </div>
              <h3>Atama topilmadi</h3>
              <p>
                Boshqa kalit so'z bilan qidirib ko'ring yoki barcha atamalarni
                ko'rsatish uchun filtrlarni tozalang.
              </p>
              <button onClick={clearSearch}>Filtrlarni tozalash</button>
            </div>
          )}
        </section>

        <button
          className="glossary-top-button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Sahifa boshiga qaytish"
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </main>
  );
};

export default Glossary;
