import { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  CircleHelp,
  ClipboardList,
  Clock3,
  GraduationCap,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  XCircle,
} from "lucide-react";
import "./TestPage.css";

// =====================================
// SHUFFLE ARRAY
// =====================================

const shuffleArray = (array) => {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
};

// =====================================
// PARSE TEST FILE
// =====================================

const parseTestFile = (text) => {
  const lines = text
    .replace(/^\uFEFF/, "")
    .replace(/\r/g, "")
    .split("\n");

  const questions = [];
  let currentQuestion = null;

  const saveQuestion = () => {
    if (currentQuestion && currentQuestion.options.length > 0) {
      questions.push({
        ...currentQuestion,
        options: shuffleArray(currentQuestion.options),
        selected: null,
      });
    }
  };

  lines.forEach((line) => {
    const trimmed = line.trim();

    if (!trimmed) return;

    // Начало вопроса
    if (trimmed.startsWith("?")) {
      saveQuestion();

      currentQuestion = {
        question: trimmed.replace(/^\?/, "").trim(),
        options: [],
      };

      return;
    }

    // Варианты ответов
    if (/^[+-]/.test(trimmed)) {
      if (currentQuestion) {
        currentQuestion.options.push({
          text: trimmed.replace(/^[+-]/, "").trim(),
          isCorrect: trimmed.startsWith("+"),
        });
      }
    }
  });

  saveQuestion();

  return shuffleArray(questions);
};

// =====================================
// MAIN COMPONENT
// =====================================

const TestsPage = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();

  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [finished, setFinished] = useState(false);

  const number = lessonId?.match(/\d+/)?.[0] || "";

  // =====================================
  // LOAD TESTS
  // =====================================

  useEffect(() => {
    let cancelled = false;

    const fetchTests = async () => {
      setLoading(true);
      setError(false);
      setFinished(false);
      setTests([]);

      try {
        const response = await fetch(`/tests/${lessonId}.txt`);

        if (!response.ok) {
          throw new Error("Test fayli topilmadi");
        }

        const text = await response.text();
        const parsedTests = parseTestFile(text);

        if (!parsedTests.length) {
          throw new Error("Test savollari topilmadi");
        }

        if (!cancelled) {
          setTests(parsedTests);
        }
      } catch (err) {
        console.error("Testlarni yuklashda xatolik:", err);

        if (!cancelled) {
          setError(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchTests();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    return () => {
      cancelled = true;
    };
  }, [lessonId]);

  // =====================================
  // PROGRESS
  // =====================================

  const answeredCount = useMemo(
    () => tests.filter((test) => test.selected !== null).length,
    [tests]
  );

  const progress = tests.length
    ? Math.round((answeredCount / tests.length) * 100)
    : 0;

  // =====================================
  // SELECT ANSWER
  // =====================================

  const handleAnswer = (questionIndex, selectedOption) => {
    if (finished) return;

    setTests((previousTests) =>
      previousTests.map((test, index) =>
        index === questionIndex
          ? { ...test, selected: selectedOption }
          : test
      )
    );
  };

  // =====================================
  // FINISH TEST
  // =====================================

  const finishTest = () => {
    if (answeredCount !== tests.length) {
      const unanswered = tests.length - answeredCount;

      const confirmed = window.confirm(
        `Siz ${unanswered} ta savolga javob bermadingiz. Testni yakunlaysizmi?`
      );

      if (!confirmed) return;
    }

    setFinished(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =====================================
  // RESULTS
  // =====================================

  const correctAnswers = tests.filter((test) => {
    const correctOption = test.options.find(
      (option) => option.isCorrect
    );

    return correctOption && correctOption.text === test.selected;
  }).length;

  const accuracy = tests.length
    ? Math.round((correctAnswers / tests.length) * 100)
    : 0;

  const getResultMessage = () => {
    if (accuracy >= 90) return "Ajoyib natija!";
    if (accuracy >= 70) return "Juda yaxshi!";
    if (accuracy >= 50) return "Yaxshi harakat!";
    return "Yana bir bor urinib ko'ring!";
  };

  const restartTest = () => {
    setTests((previousTests) =>
      shuffleArray(
        previousTests.map((test) => ({
          ...test,
          options: shuffleArray(test.options),
          selected: null,
        }))
      )
    );

    setFinished(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =====================================
  // LOADING
  // =====================================

  if (loading) {
    return (
      <main className="testspage-state">
        <div className="testspage-loader-icon">
          <RefreshCw size={35} />
        </div>

        <h2>Testlar yuklanmoqda...</h2>
        <p>Iltimos, biroz kuting.</p>
      </main>
    );
  }

  // =====================================
  // ERROR
  // =====================================

  if (error) {
    return (
      <main className="testspage-state">
        <div className="testspage-error-icon">
          <XCircle size={38} />
        </div>

        <h2>Testlarni yuklab bo'lmadi</h2>

        <p>
          Test fayli topilmadi yoki uning ichida savollar mavjud emas.
        </p>

        <button
          className="testspage-primary-button"
          onClick={() => navigate("/tests")}
        >
          <ArrowLeft size={18} />
          Testlarga qaytish
        </button>
      </main>
    );
  }

  // =====================================
  // RESULTS SCREEN
  // =====================================

  if (finished) {
    return (
      <main className="testspage-results-page">
        <div className="testspage-results-card">
          <div className="testspage-results-decoration">
            <div className="testspage-trophy">
              <Trophy size={48} />
            </div>
          </div>

          <span className="testspage-results-label">
            TEST YAKUNLANDI
          </span>

          <h1>{getResultMessage()}</h1>

          <p className="testspage-results-description">
            Siz {number}-ma'ruza testini yakunladingiz.
            Quyida natijalaringiz bilan tanishing.
          </p>

          <div className="testspage-score-circle">
            <div className="testspage-score-inner">
              <strong>{accuracy}%</strong>
              <span>NATIJA</span>
            </div>
          </div>

          <div className="testspage-result-stats">
            <div className="testspage-result-stat correct">
              <CheckCircle2 size={23} />
              <strong>{correctAnswers}</strong>
              <span>To'g'ri javob</span>
            </div>

            <div className="testspage-result-stat incorrect">
              <XCircle size={23} />
              <strong>{tests.length - correctAnswers}</strong>
              <span>Noto'g'ri javob</span>
            </div>

            <div className="testspage-result-stat total">
              <ClipboardList size={23} />
              <strong>{tests.length}</strong>
              <span>Jami savollar</span>
            </div>
          </div>

          <div className="testspage-result-message">
            <Sparkles size={18} />
            <span>
              Bilim olishda davom eting. Har bir urinish sizni
              maqsadingizga yaqinlashtiradi!
            </span>
          </div>

          <div className="testspage-result-actions">
            <button
              className="testspage-primary-button"
              onClick={restartTest}
            >
              <RotateCcw size={18} />
              Qayta ishlash
            </button>

            <button
              className="testspage-secondary-button"
              onClick={() => navigate("/tests")}
            >
              Testlarga qaytish
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </main>
    );
  }

  // =====================================
  // MAIN TEST PAGE
  // =====================================

  return (
    <main className="testspage">
      {/* HEADER */}

      <section className="testspage-header">
        <button
          className="testspage-back-link"
          onClick={() => navigate("/tests")}
        >
          <ArrowLeft size={17} />
          Barcha testlar
        </button>

        <div className="testspage-header-content">
          <div className="testspage-label">
            <GraduationCap size={16} />
            ELEKTRON O'QUV QO'LLANMA
          </div>

          <h1>{number}-ma'ruza testi</h1>

          <p>
            Savollarni diqqat bilan o'qing va to'g'ri javobni tanlang.
          </p>
        </div>

        <div className="testspage-header-icon">
          <Target size={65} />
        </div>
      </section>

      {/* PROGRESS */}

      <section className="testspage-progress-card">
        <div className="testspage-progress-info">
          <div>
            <span className="testspage-progress-title">
              Test jarayoni
            </span>

            <p>
              {answeredCount} / {tests.length} ta savolga javob berildi
            </p>
          </div>

          <strong>{progress}%</strong>
        </div>

        <div className="testspage-progress-track">
          <div
            className="testspage-progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div className="testspage-progress-footer">
          <span>
            <CheckCircle2 size={14} />
            Javob berilgan: {answeredCount}
          </span>

          <span>
            <CircleHelp size={14} />
            Qolgan: {tests.length - answeredCount}
          </span>
        </div>
      </section>

      {/* QUESTIONS */}

      <section className="testspage-questions">
        <div className="testspage-section-heading">
          <div>
            <span className="testspage-section-label">
              BILIMNI TEKSHIRISH
            </span>

            <h2>Test savollari</h2>
          </div>

          <div className="testspage-question-count">
            <ClipboardList size={17} />
            {tests.length} savol
          </div>
        </div>

        {tests.map((test, index) => (
          <article
            key={index}
            className={`testspage-question ${
              test.selected !== null ? "answered" : ""
            }`}
          >
            <div className="testspage-question-top">
              <span className="testspage-question-number">
                SAVOL {String(index + 1).padStart(2, "0")}
              </span>

              {test.selected !== null && (
                <span className="testspage-answered-badge">
                  <Check size={13} />
                  Javob tanlandi
                </span>
              )}
            </div>

            <h3>{test.question}</h3>

            <div className="testspage-options">
              {test.options.map((option, optionIndex) => {
                const selected = test.selected === option.text;

                return (
                  <label
                    key={optionIndex}
                    className={`testspage-option ${
                      selected ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={option.text}
                      checked={selected}
                      onChange={() =>
                        handleAnswer(index, option.text)
                      }
                    />

                    <span className="testspage-option-letter">
                      {String.fromCharCode(65 + optionIndex)}
                    </span>

                    <span className="testspage-option-text">
                      {option.text}
                    </span>

                    <span className="testspage-option-check">
                      <Check size={16} />
                    </span>
                  </label>
                );
              })}
            </div>
          </article>
        ))}
      </section>

      {/* FINISH */}

      <section className="testspage-finish-section">
        <div className="testspage-finish-info">
          <Clock3 size={20} />

          <div>
            <strong>Testni yakunlashga tayyormisiz?</strong>
            <p>
              Barcha javoblaringizni tekshirib, natijani ko'ring.
            </p>
          </div>
        </div>

        <button
          className="testspage-finish-button"
          onClick={finishTest}
        >
          Testni yakunlash
          <ArrowRight size={19} />
        </button>
      </section>

      <footer className="testspage-footer">
        <GraduationCap size={17} />
        Bilim — muvaffaqiyat kaliti!
      </footer>
    </main>
  );
};

export default TestsPage;