import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Sparkles,
  Target,
} from "lucide-react";
import "./Tests.css";

const tests = [
  {
    id: "lesson1",
    number: "01",
    title: "1-ma'ruza testi",
    description: "Birinchi ma'ruza bo'yicha bilimlaringizni tekshiring.",
  },
  {
    id: "lesson2",
    number: "02",
    title: "2-ma'ruza testi",
    description: "Ikkinchi ma'ruza mavzularini mustahkamlang.",
  },
  {
    id: "lesson3",
    number: "03",
    title: "3-ma'ruza testi",
    description: "Uchinchi ma'ruza bo'yicha bilimlaringizni sinab ko'ring.",
  },
  {
    id: "lesson4",
    number: "04",
    title: "4-ma'ruza testi",
    description: "To'rtinchi ma'ruza materiallarini takrorlang.",
  },
  {
    id: "lesson5",
    number: "05",
    title: "5-ma'ruza testi",
    description: "Beshinchi ma'ruza bo'yicha bilimingizni baholang.",
  },
  {
    id: "lesson6",
    number: "06",
    title: "6-ma'ruza testi",
    description: "Oltinchi ma'ruza bo'yicha bilimlaringizni tekshiring.",
  },
  {
    id: "lesson7",
    number: "07",
    title: "7-ma'ruza testi",
    description: "Yakuniy ma'ruza bo'yicha o'z bilimingizni sinang.",
  },
];

const Tests = () => {
  return (
    <main className="tests-container">
      {/* HERO SECTION */}
      <section className="tests-hero">
        <div className="tests-hero-glow tests-glow-one"></div>
        <div className="tests-hero-glow tests-glow-two"></div>

        <div className="tests-hero-content">
          <div className="tests-label">
            <Sparkles size={15} />
            <span>BILIMINGIZNI SINAB KO'RING</span>
          </div>

          <h1 className="tests-title">
            Bilimingizni
            <span> sinovdan o'tkazing</span>
          </h1>

          <p className="tests-subtitle">
            Topografiya, kartografiya va geografik axborot tizimlari
            bo'yicha bilimlaringizni mustahkamlang va natijalaringizni
            yaxshilang.
          </p>

          <div className="tests-hero-info">
            <div className="tests-info-item">
              <ClipboardList size={19} />
              <span>7 ta test</span>
            </div>

            <div className="tests-info-divider"></div>

            <div className="tests-info-item">
              <BookOpen size={19} />
              <span>7 ta ma'ruza</span>
            </div>

            <div className="tests-info-divider"></div>

            <div className="tests-info-item">
              <Target size={19} />
              <span>Bilimni baholash</span>
            </div>
          </div>
        </div>

        <div className="tests-hero-decoration">
          <div className="tests-decoration-circle">
            <GraduationCap size={85} strokeWidth={1.2} />
            <div className="tests-decoration-orbit orbit-one"></div>
            <div className="tests-decoration-orbit orbit-two"></div>
          </div>
        </div>
      </section>

      {/* TESTS SECTION */}
      <section className="tests-content">
        <div className="tests-section-heading">
          <div>
            <span className="tests-section-label">O'QUV JARAYONI</span>
            <h2>Test topshiriqlari</h2>
            <p>Kerakli ma'ruzani tanlang va testni boshlang.</p>
          </div>

          <div className="tests-total">
            <span>07</span>
            <small>JAMI TEST</small>
          </div>
        </div>

        <div className="tests-grid">
          {tests.map((test, index) => (
            <Link
              to={`/tests/${test.id}`}
              className="test-card"
              key={test.id}
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="test-card-top">
                <div className="test-card-icon">
                  <ClipboardList size={23} />
                </div>

                <span className="test-card-number">{test.number}</span>
              </div>

              <div className="test-card-content">
                <h3>{test.title}</h3>
                <p>{test.description}</p>
              </div>

              <div className="test-card-bottom">
                <span>Testni boshlash</span>
                <div className="test-card-arrow">
                  <ArrowRight size={18} />
                </div>
              </div>

              <div className="test-card-shine"></div>
            </Link>
          ))}
        </div>
      </section>

      {/* BOTTOM BANNER */}
      <section className="tests-bottom-banner">
        <div className="tests-banner-icon">
          <CheckCircle2 size={30} />
        </div>

        <div className="tests-banner-text">
          <h3>Har bir test — yangi imkoniyat!</h3>
          <p>
            O'zingizni sinab ko'ring, xatolaringizdan o'rganing va
            bilimlaringizni yanada rivojlantiring.
          </p>
        </div>

        <div className="tests-banner-decoration">
          <GraduationCap size={75} />
        </div>
      </section>

      <footer className="tests-footer">
        <p>
          <Sparkles size={15} />
          Yaxshi omad va ilmiy sayohatingizda muvaffaqiyat!
        </p>
      </footer>
    </main>
  );
};

export default Tests;