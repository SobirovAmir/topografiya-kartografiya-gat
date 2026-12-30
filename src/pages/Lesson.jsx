import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import mammoth from "mammoth";

import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  FileText,
  RefreshCw,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  CheckCircle2,
} from "lucide-react";

import "./Lesson.css";

const TOTAL_LESSONS = 17;

const LESSON_TITLES = {
  1: "Kirish. Fanning maqsad va vazifalari",
  2: "Topografik xaritalar",
  3: "Topografiyada qo‘llaniladigan koordinatalar sistemasi",
  4: "Topografik kartani varaqlarga bo‘linishi. Nomenklatura",
  5: "Topografik karta nomenklaturasini aniqlash",
  6: "Orientirlash va orientirlash burchaklari",
  7: "Topografik kartada to‘g‘ri burchakli koordinatalarni aniqlash",
  8: "Topografik kartada geografik koordinatalarni aniqlash",
  9: "Topografik kartada geografik obyektlarning tasvirlanishi",
  10: "Plan olish va uning turlari",
  11: "Nivelirlash va uning turlari",
  12: "Teodolit va u bilan ishlash",
  13: "Topografik kartada maydon va masofani o‘lchash",
  14: "O‘lchash xatoliklari va uning turlari",
  15: "Planlashtirish va karta tuzish",
  16: "Ko‘z bilan chamalab plan olish",
  17: "Kartografiya. Jamiyatda kartalarning ahamiyati",
};

const Lesson = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();

  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const lessonNumber = Number(lessonId?.replace("lesson", ""));

  const isValidLesson =
    Number.isInteger(lessonNumber) &&
    lessonNumber >= 1 &&
    lessonNumber <= TOTAL_LESSONS &&
    lessonId === `lesson${lessonNumber}`;

  const lessonTitle = LESSON_TITLES[lessonNumber] || "O‘quv materiali";

  // Sahifa o‘zgarganda yuqoriga qaytish
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [lessonId]);

  // DOCX faylini yuklash
  useEffect(() => {
    let cancelled = false;

    const loadLesson = async () => {
      setLoading(true);
      setError("");
      setContent("");

      if (!isValidLesson) {
        setError("Bunday ma'ruza mavjud emas.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`/materials/${lessonId}.docx`);

        if (!response.ok) {
          throw new Error("Ma'ruza fayli topilmadi.");
        }

        const arrayBuffer = await response.arrayBuffer();

        const result = await mammoth.convertToHtml({
          arrayBuffer,
        });

        if (cancelled) return;

        setContent(result.value);
        setLoading(false);
      } catch (err) {
        if (cancelled) return;

        console.error("Lesson loading error:", err);

        setError(
          "Ma'ruzani yuklashda xatolik yuz berdi. Fayl mavjudligini tekshiring."
        );

        setLoading(false);
      }
    };

    loadLesson();

    return () => {
      cancelled = true;
    };
  }, [lessonId, isValidLesson, reloadKey]);

  // Barcha ma'ruzalarga qaytish
  const goBack = () => {
    navigate("/materials");
  };

  // Qayta yuklash
  const retryLoading = () => {
    setReloadKey((prev) => prev + 1);
  };

  // Keyingi yoki oldingi ma'ruzaga o'tish
  const goToLesson = (number) => {
    if (number >= 1 && number <= TOTAL_LESSONS) {
      navigate(`/materials/lesson${number}`);
    }
  };

  // Sahifa boshiga qaytish
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <main className="lesson-page">

      {/* BACKGROUND */}
      <div className="lesson-background">
        <div className="lesson-bg-glow lesson-bg-glow-one"></div>
        <div className="lesson-bg-glow lesson-bg-glow-two"></div>
        <div className="lesson-bg-grid"></div>
      </div>

      <div className="lesson-container">

        {/* TOP NAVIGATION */}
        <div className="lesson-top-navigation">

          <button
            className="lesson-back-button"
            onClick={goBack}
          >
            <ArrowLeft size={17} />
            <span>Ma'ruzalarga qaytish</span>
          </button>

          <div className="lesson-breadcrumb">
            <span onClick={() => navigate("/")}>Bosh sahifa</span>
            <ChevronRight size={14} />
            <span onClick={goBack}>Ma'ruzalar</span>
            <ChevronRight size={14} />
            <strong>{String(lessonNumber).padStart(2, "0")}-Ma'ruza</strong>
          </div>

        </div>

        {/* LESSON HEADER */}
        <section className="lesson-header">

          <div className="lesson-header-content">

            <div className="lesson-label">
              <BookOpen size={15} />
              <span>ELEKTRON MA'RUZA</span>
            </div>

            <div className="lesson-number-label">
              MA'RUZA {String(lessonNumber).padStart(2, "0")} / {TOTAL_LESSONS}
            </div>

            <h1>{lessonTitle}</h1>

            <p>
              Topografiya, kartografiya va geografik axborot
              tizimlari bo‘yicha o‘quv materiali.
            </p>

            <div className="lesson-header-bottom">
              <div className="lesson-header-status">
                <CheckCircle2 size={16} />
                <span>Mustaqil ta'lim materiali</span>
              </div>

              <span className="lesson-header-index">
                {String(lessonNumber).padStart(2, "0")}
              </span>
            </div>

          </div>

          <div className="lesson-header-visual">
            <div className="lesson-visual-circle lesson-visual-circle-one"></div>
            <div className="lesson-visual-circle lesson-visual-circle-two"></div>

            <div className="lesson-header-icon">
              <GraduationCap size={65} strokeWidth={1.2} />
            </div>

            <div className="lesson-visual-caption">
              <span>KNOWLEDGE</span>
              <strong>LEARNING CENTER</strong>
            </div>
          </div>

        </section>

        {/* DOCUMENT INFORMATION */}
        <div className="lesson-document-info">

          <div className="lesson-document-type">

            <div className="lesson-document-icon">
              <FileText size={21} />
            </div>

            <div>
              <strong>O‘quv materiali</strong>
              <span>Microsoft Word hujjati</span>
            </div>

          </div>

          <div className="lesson-document-meta">
            <span>MA'RUZA</span>
            <strong>
              {String(lessonNumber).padStart(2, "0")} / {TOTAL_LESSONS}
            </strong>
          </div>

        </div>

        {/* DOCUMENT CONTENT */}
        <section className="lesson-document">

          {loading ? (

            <div className="lesson-loading">

              <div className="lesson-loading-icon">
                <BookOpen size={29} />
              </div>

              <div className="lesson-spinner"></div>

              <h3>Ma'ruza yuklanmoqda...</h3>

              <p>
                O‘quv materiali tayyorlanmoqda. Iltimos, kuting.
              </p>

              <div className="lesson-loading-progress">
                <span></span>
              </div>

            </div>

          ) : error ? (

            <div className="lesson-error">

              <div className="lesson-error-icon">
                <AlertCircle size={32} />
              </div>

              <span className="lesson-error-label">XATOLIK</span>

              <h3>Ma'ruzani ochib bo‘lmadi</h3>

              <p>{error}</p>

              <button
                className="lesson-retry-button"
                onClick={retryLoading}
              >
                <RefreshCw size={16} />
                Qayta urinish
              </button>

            </div>

          ) : (

            <article
              className="lesson-text-content"
              dangerouslySetInnerHTML={{ __html: content }}
            />

          )}

        </section>

        {/* BOTTOM NAVIGATION */}
        {!loading && !error && (

          <div className="lesson-bottom-navigation">

            <button
              className="lesson-navigation-button"
              disabled={lessonNumber <= 1}
              onClick={() => goToLesson(lessonNumber - 1)}
            >
              <ChevronLeft size={21} />

              <span>
                <small>OLDINGI MA'RUZA</small>
                <strong>Oldingi dars</strong>
              </span>
            </button>

            <button
              className="lesson-all-button"
              onClick={goBack}
            >
              <BookOpen size={17} />
              <span>Barcha ma'ruzalar</span>
            </button>

            <button
              className="lesson-navigation-button lesson-next-button"
              disabled={lessonNumber >= TOTAL_LESSONS}
              onClick={() => goToLesson(lessonNumber + 1)}
            >
              <span>
                <small>KEYINGI MA'RUZA</small>
                <strong>Keyingi dars</strong>
              </span>

              <ChevronRight size={21} />
            </button>

          </div>

        )}

        {/* FOOTER NOTE */}
        <div className="lesson-footer-note">
          <GraduationCap size={19} />
          <span>
            Bilim olish — muvaffaqiyat sari birinchi qadam.
          </span>
        </div>

      </div>

      {/* SCROLL TO TOP */}
      <button
        className="lesson-scroll-top"
        onClick={scrollToTop}
        aria-label="Yuqoriga qaytish"
      >
        <ArrowUp size={19} />
      </button>

    </main>
  );
};

export default Lesson;