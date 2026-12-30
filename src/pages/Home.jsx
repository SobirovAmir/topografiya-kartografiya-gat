import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Globe3D from '../components/Globe3D';

import {
  MapPinned,
  Compass,
  Layers3,
  ArrowUpRight,
  BookOpen,
  Sparkles,
} from 'lucide-react';

import './Home.css';

const subjects = [
  {
    number: '01',
    title: 'Topografiya',
    description:
      'Yer yuzasining tabiiy va sun’iy obyektlarini o‘rganish, o‘lchash va tasvirlash.',
    icon: Compass,
    tag: 'YER YUZASINI O‘RGANISH',
  },
  {
    number: '02',
    title: 'Kartografiya',
    description:
      'Geografik xaritalarni yaratish, o‘qish va ulardan foydalanish asoslari.',
    icon: MapPinned,
    tag: 'XARITALAR OLAMI',
  },
  {
    number: '03',
    title: 'Geografik axborot tizimlari',
    description:
      'Geografik ma’lumotlarni yig‘ish, saqlash, tahlil qilish va vizuallashtirish.',
    icon: Layers3,
    tag: 'RAQAMLI TEXNOLOGIYALAR',
  },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

const Home = () => {
  return (
    <main className="home-container">

      {/* HERO SECTION */}

      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-glow" />

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <div className="hero-label">
            <Sparkles size={15} />
            ELEKTRON O‘QUV QO‘LLANMA
          </div>

          <h1>
            TOPOGRAFIYA,
            <br />
            KARTOGRAFIYA
            <br />
            <span>VA GAT</span>
          </h1>

          <div className="hero-line" />

          <p className="hero-subtitle">1-QISM</p>

          <p className="hero-description">
            Geografik bilimlar, zamonaviy xaritalash
            texnologiyalari va fazoviy ma’lumotlar olamiga
            sayohat.
          </p>

          <div className="hero-actions">
            <Link to="/materials" className="hero-button">
              O‘QISHNI BOSHLASH
              <ArrowUpRight size={19} />
            </Link>

            <Link to="/tests" className="hero-text-link">
              Bilimingizni sinang
              <span>→</span>
            </Link>
          </div>
        </motion.div>

        {/* REAL 3D GLOBE */}

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1.2,
            delay: 0.3,
            ease: 'easeOut',
          }}
        >
          <Globe3D />
        </motion.div>

        <div className="hero-bottom">
          <span>ILM • TEXNOLOGIYA • TADQIQOT</span>
          <span>01 / 03</span>
        </div>
      </section>

      {/* INTRO SECTION */}

      <motion.section
        className="intro-section"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <span className="section-label">FAN HAQIDA</span>

        <h2>
          Geofazoviy bilimlar
          <br />
          <span>zamonaviy dunyo nigohida</span>
        </h2>

        <p>
          Ushbu elektron o‘quv qo‘llanma topografiya,
          kartografiya va geografik axborot tizimlari
          bo‘yicha nazariy hamda amaliy bilimlarni
          egallashga yordam beradi.
        </p>
      </motion.section>

      {/* SUBJECTS SECTION */}

      <section className="subjects-section">
        <motion.div
          className="subjects-header"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div>
            <span className="section-label">
              ASOSIY YO‘NALISHLAR
            </span>

            <h2>O‘quv bo‘limlari</h2>
          </div>

          <Link to="/materials" className="all-link">
            Barcha darslar
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>

        <div className="subjects-grid">
          {subjects.map((subject, index) => {
            const Icon = subject.icon;

            return (
              <motion.div
                key={subject.number}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
              >
                <Link to="/materials" className="subject-card">
                  <div className="subject-top">
                    <span className="subject-number">
                      {subject.number}
                    </span>

                    <div className="subject-icon">
                      <Icon size={28} strokeWidth={1.6} />
                    </div>
                  </div>

                  <span className="subject-tag">
                    {subject.tag}
                  </span>

                  <h3>{subject.title}</h3>

                  <p>{subject.description}</p>

                  <div className="subject-footer">
                    <span>Batafsil ma’lumot</span>
                    <ArrowUpRight size={19} />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* STUDY SECTION */}

      <motion.section
        className="study-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="study-content">
          <span className="section-label">
            BILIMINGIZNI SINAB KO‘RING
          </span>

          <h2>
            Nazariy bilimlarni
            <br />
            amaliyotda mustahkamlang.
          </h2>

          <p>
            O‘quv materiallarini o‘rganing, testlarni bajaring
            va o‘z bilim darajangizni baholang.
          </p>

          <div className="study-buttons">
            <Link to="/materials" className="study-primary">
              <BookOpen size={18} />
              Darslarni ko‘rish
            </Link>

            <Link to="/tests" className="study-secondary">
              Testlarni boshlash →
            </Link>
          </div>
        </div>

        <div className="study-decoration">
          <div className="study-ring ring-one" />
          <div className="study-ring ring-two" />
          <div className="study-ring ring-three" />
          <span>GAT</span>
        </div>
      </motion.section>

    </main>
  );
};

export default Home;