import { Link } from "react-router-dom";
import {
  BookOpen,
  ArrowUpRight,
  GraduationCap,
  Layers3,
  Sparkles,
  Clock3,
  Map,
  Compass,
  Globe2,
} from "lucide-react";

import "./Materials.css";

const lessons = [
  {
    id: "lesson1",
    number: "01",
    title: "Kirish. Fanning maqsad va vazifalari",
    description: "Fanning rivojlanish tarixi va masshtab haqida umumiy tushuncha.",
    icon: BookOpen,
  },
  {
    id: "lesson2",
    number: "02",
    title: "Topografik xaritalar",
    description: "Topografik xaritalar, ularning asosiy xususiyatlari va vazifalari.",
    icon: Map,
  },
  {
    id: "lesson3",
    number: "03",
    title: "Topografiyada qo‘llaniladigan koordinatalar sistemasi",
    description: "Geografik koordinatalar tizimi va koordinatalarni aniqlash.",
    icon: Globe2,
  },
  {
    id: "lesson4",
    number: "04",
    title: "Topografik kartani varaqlarga bo‘linishi. Nomenklatura",
    description: "Topografik kartalarni varaqlarga ajratish va nomenklatura tizimi.",
    icon: Layers3,
  },
  {
    id: "lesson5",
    number: "05",
    title: "Topografik karta nomenklaturasini aniqlash",
    description: "Karta nomenklaturasini aniqlash usullari va amaliy misollar.",
    icon: Map,
  },
  {
    id: "lesson6",
    number: "06",
    title: "Orientirlash va orientirlash burchaklari",
    description: "Joyda orientirlash, azimut va yo‘nalish burchaklari.",
    icon: Compass,
  },
  {
    id: "lesson7",
    number: "07",
    title: "Topografik kartada to‘g‘ri burchakli koordinatalarni aniqlash",
    description: "Topografik kartada to‘g‘ri burchakli koordinatalar bilan ishlash.",
    icon: Globe2,
  },
  {
    id: "lesson8",
    number: "08",
    title: "Topografik kartada geografik koordinatalarni aniqlash",
    description: "Geografik koordinatalar va ularni xarita yordamida aniqlash.",
    icon: Compass,
  },
  {
    id: "lesson9",
    number: "09",
    title: "Topografik kartada geografik obyektlarning tasvirlanishi",
    description: "Geografik obyektlarni xaritalarda tasvirlash usullari.",
    icon: Map,
  },
  {
    id: "lesson10",
    number: "10",
    title: "Plan olish va uning turlari",
    description: "Plan olish usullari, turlari va ularning qo‘llanilishi.",
    icon: Layers3,
  },
  {
    id: "lesson11",
    number: "11",
    title: "Nivelirlash va uning turlari",
    description: "Nivelirlash jarayoni, asboblari va asosiy usullari.",
    icon: Compass,
  },
  {
    id: "lesson12",
    number: "12",
    title: "Teodolit va u bilan ishlash",
    description: "Teodolitning tuzilishi va undan foydalanish tartibi.",
    icon: Map,
  },
  {
    id: "lesson13",
    number: "13",
    title: "Topografik kartada maydon va masofani o‘lchash",
    description: "Xaritalarda masofa va maydonlarni hisoblash usullari.",
    icon: Layers3,
  },
  {
    id: "lesson14",
    number: "14",
    title: "O‘lchash xatoliklari va uning turlari",
    description: "O‘lchash jarayonidagi xatoliklar va ularning tasnifi.",
    icon: Compass,
  },
  {
    id: "lesson15",
    number: "15",
    title: "Planlashtirish va karta tuzish",
    description: "Plan va kartalarni yaratishning asosiy bosqichlari.",
    icon: Map,
  },
  {
    id: "lesson16",
    number: "16",
    title: "Ko‘z bilan chamalab plan olish",
    description: "Joyni ko‘z bilan chamalash orqali plan olish usullari.",
    icon: Globe2,
  },
  {
    id: "lesson17",
    number: "17",
    title: "Kartografiya. Jamiyatda kartalarning ahamiyati",
    description: "Kartografiyaning rivojlanishi va kartalarning jamiyatdagi o‘rni.",
    icon: BookOpen,
  },
];

const Materials = () => {
  return (
    <main className="materials-page">

      <div className="materials-background">
        <div className="materials-glow materials-glow-one"></div>
        <div className="materials-glow materials-glow-two"></div>
        <div className="materials-grid-pattern"></div>
      </div>

      <section className="materials-container">

        {/* INTRO */}

        <div className="materials-intro">

          <div className="materials-label">
            <Sparkles size={15} />
            <span>ELEKTRON O‘QUV QO‘LLANMA</span>
          </div>

          <h1 className="materials-title">
            O‘quv <span>materiallari</span>
          </h1>

          <p className="materials-subtitle">
            Topografiya, kartografiya va geografik axborot tizimlari
            bo‘yicha ma’ruzalar bilan tanishing. Nazariy bilimlaringizni
            rivojlantiring va yangi ko‘nikmalarni egallang.
          </p>

          <div className="materials-stats">

            <div className="materials-stat">
              <div className="materials-stat-icon">
                <BookOpen size={20} />
              </div>

              <div>
                <strong>{lessons.length}</strong>
                <span>Ma’ruzalar</span>
              </div>
            </div>

            <div className="materials-stat">
              <div className="materials-stat-icon">
                <Layers3 size={20} />
              </div>

              <div>
                <strong>03</strong>
                <span>Asosiy yo‘nalish</span>
              </div>
            </div>

            <div className="materials-stat">
              <div className="materials-stat-icon">
                <GraduationCap size={21} />
              </div>

              <div>
                <strong>100%</strong>
                <span>Mustaqil ta’lim</span>
              </div>
            </div>

          </div>
        </div>

        {/* SECTION HEADER */}

        <div className="materials-section-heading">

          <div>
            <span className="materials-section-overline">
              BILIM OLISHNI BOSHLANG
            </span>

            <h2>Barcha ma’ruzalar</h2>

            <p className="materials-section-description">
              O‘zingizga kerakli mavzuni tanlang va o‘rganishni boshlang.
            </p>
          </div>

          <div className="materials-count">
            <BookOpen size={17} />
            <span>{lessons.length} ta ma’ruza</span>
          </div>

        </div>

        {/* LESSONS */}

        <div className="lessons-grid">

          {lessons.map((lesson, index) => {
            const Icon = lesson.icon;

            return (
              <Link
                to={`/materials/${lesson.id}`}
                key={lesson.id}
                className="lesson-card"
                style={{ "--card-index": index }}
              >

                <div className="lesson-card-top">

                  <span className="lesson-number">
                    {lesson.number}
                  </span>

                  <div className="lesson-card-icon">
                    <Icon size={22} />
                  </div>

                </div>

                <div className="lesson-card-content">

                  <span className="lesson-category">
                    MA’RUZA {lesson.number}
                  </span>

                  <h3>{lesson.title}</h3>

                  <p>{lesson.description}</p>

                </div>

                <div className="lesson-card-bottom">

                  <div className="lesson-duration">
                    <Clock3 size={14} />
                    <span>O‘quv materiali</span>
                  </div>

                  <div className="lesson-open">
                    <span>O‘rganish</span>
                    <ArrowUpRight size={18} />
                  </div>

                </div>

                <div className="lesson-card-shine"></div>

              </Link>
            );
          })}

        </div>

        {/* BOTTOM BANNER */}

        <div className="materials-banner">

          <div className="materials-banner-icon">
            <GraduationCap size={32} />
          </div>

          <div className="materials-banner-text">
            <h3>Bilim — kelajak poydevori</h3>

            <p>
              Har bir ma’ruza yangi bilim va imkoniyatlar sari qadamdir.
            </p>
          </div>

          <div className="materials-banner-decoration">
            <Sparkles size={55} />
          </div>

        </div>

      </section>
    </main>
  );
};

export default Materials;