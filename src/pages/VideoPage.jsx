import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Search,
  PlayCircle,
  Video,
  X,
  BookOpen,
} from "lucide-react";
import "./VideoPage.css";

const videoTopics = [
  {
    title: "Masshtabni hisoblash bo'yicha video darslar",
    description:
      "Masshtab tushunchasi, uning turlari va xarita masshtabini hisoblashni o'rganing.",
    videos: [
      {
        title: "Masshtabni hisoblash",
        type: "youtube",
        id: "6YKoOD2VIno",
      },
      {
        title: "Masshtab bo'yicha amaliy mashg'ulot",
        type: "youtube",
        id: "HwYTJag-CDQ",
      },
    ],
  },
  {
    title: "Topografik kartalar nomenklaturasi va varaqlarga bo'linishi",
    description:
      "Topografik kartalar nomenklaturasi va kartalarning varaqlarga bo'linish tartibi.",
    videos: [
      {
        title: "Topografik kartalar nomenklaturasi",
        type: "youtube",
        id: "XT_tw_SPOQw",
      },
      {
        title: "Topografik kartalar varaqlari",
        type: "youtube",
        id: "1IVp86rmrn4",
      },
    ],
  },
  {
    title: "Orientirlash va orientirlash burchaklari haqida tushuncha",
    description:
      "Joyda orientirlash, azimut va orientirlash burchaklari haqida videodarslar.",
    videos: [
      {
        title: "Orientirlash va orientirlash burchaklari",
        type: "youtube",
        id: "fU2cvDTzwKA",
      },
      {
        title: "Orientirlash bo'yicha videodars",
        type: "mover",
        url: "https://mover.uz/watch/UunwmIcm",
      },
      {
        title: "Orientirlashning amaliy asoslari",
        type: "mover",
        url: "https://mover.uz/watch/VkzhIZ5m",
      },
      {
        title: "Orientirlash mavzusi",
        type: "youtube",
        id: "StYbUSVzRio",
      },
    ],
  },
  {
    title:
      "Topografik kartalarda nuqtalarning geografik va to'g'ri burchakli koordinatalarini aniqlash",
    description:
      "Topografik xaritalarda nuqtalarning koordinatalarini aniqlash usullari.",
    videos: [
      {
        title: "Topografik kartalarda koordinatalarni aniqlash",
        type: "youtube",
        id: "EyNI55Xb_E8",
      },
    ],
  },
  {
    title: "Geografik koordinatalar va unga oid masalalarni o'rganish",
    description:
      "Geografik koordinatalar, ularning ahamiyati va amaliy masalalar.",
    videos: [
      {
        title: "Geografik koordinatalar va masalalar",
        type: "youtube",
        id: "a4PIy5qPxpk",
      },
      {
        title: "Nima uchun geografik koordinatalarni bilish kerak?",
        type: "youtube",
        id: "xPayA-FIK1s",
      },
    ],
  },
  {
    title: "Kartografik tasvirlash usullari",
    description:
      "Kartografik tasvirlash usullari, shartli belgilar va topografik xaritalar bilan ishlash.",
    videos: [
      {
        title: "Kartografik tasvirlash usullari",
        type: "mover",
        url: "https://mover.uz/watch/USHzy15m",
      },
      {
        title: "Topografik kartalarning shartli belgilari",
        type: "youtube",
        id: "x8jSrfDEP7M",
      },
      {
        title: "Topografik xaritalar bilan ishlash",
        type: "youtube",
        id: "hEqqAnhVzXI",
      },
    ],
  },
  {
    title: "Plan, karta va profil haqida ma'lumot",
    description:
      "Plan, geografik karta va profil tushunchalari hamda ularning farqlari.",
    videos: [
      {
        title: "Plan, karta va profil haqida ma'lumot",
        type: "youtube",
        id: "1ECznQ0zsGM",
      },
      {
        title: "Karta, plan va profil to'g'risida tushuncha",
        type: "mover",
        url: "https://mover.uz/watch/WEuXIZ5m",
      },
    ],
  },
  {
    title: "Nivelirlash",
    description:
      "Nivelirlash jarayoni, balandliklarni aniqlash va geodezik o'lchashlar.",
    videos: [
      {
        title: "Nivelirlash bo'yicha videodars",
        type: "youtube",
        id: "OySqduAsInQ",
      },
    ],
  },
  {
    title: "Teodolit asbobining tuzilishi va burchaklarni o'lchash",
    description:
      "Teodolit asbobining qismlari, undan foydalanish va burchaklarni o'lchash.",
    videos: [
      {
        title: "Teodolit asbobining tuzilishi va hisob olish",
        type: "youtube",
        id: "rNstJAAO5ZU",
      },
      {
        title: "Teodolitda gorizontal va vertikal burchaklarni o'lchash",
        type: "youtube",
        id: "oY6LklOZ-1g",
      },
    ],
  },
  {
    title: "O'lchash va o'lchash xatoliklari",
    description:
      "Geodezik o'lchashlar, o'lchash aniqligi va xatoliklar haqida.",
    videos: [
      {
        title: "O'lchash va o'lchash xatoliklari",
        type: "youtube",
        id: "ZirWYEGpdUY",
      },
    ],
  },
];

const VideoPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filteredTopics = useMemo(() => {
    const query = search.toLocaleLowerCase();

    return videoTopics
      .map((topic) => ({
        ...topic,
        videos: topic.videos.filter((video) =>
          video.title.toLocaleLowerCase().includes(query)
        ),
      }))
      .filter(
        (topic) =>
          topic.title.toLocaleLowerCase().includes(query) ||
          topic.description.toLocaleLowerCase().includes(query) ||
          topic.videos.length > 0
      );
  }, [search]);

  const totalVideos = videoTopics.reduce(
    (total, topic) => total + topic.videos.length,
    0
  );

  return (
    <main className="video-page">
      <section className="video-hero">
        <div className="video-hero-glow video-hero-glow-one" />
        <div className="video-hero-glow video-hero-glow-two" />

        <div className="video-hero-content">
          <button className="video-back-button" onClick={() => navigate(-1)}>
            <ArrowLeft size={18} />
            Orqaga
          </button>

          <div className="video-hero-label">
            <Video size={16} />
            ELEKTRON O'QUV QO'LLANMA
          </div>

          <h1>
            Video darslar
            <span> kutubxonasi</span>
          </h1>

          <p>
            Topografiya, kartografiya va geografik axborot tizimlari bo'yicha
            foydali videodarslarni tomosha qiling va bilimlaringizni
            mustahkamlang.
          </p>

          <div className="video-stats">
            <div className="video-stat">
              <BookOpen size={21} />
              <div>
                <strong>{videoTopics.length}</strong>
                <span>O'quv mavzulari</span>
              </div>
            </div>

            <div className="video-stat">
              <PlayCircle size={21} />
              <div>
                <strong>{totalVideos}</strong>
                <span>Video darslar</span>
              </div>
            </div>
          </div>
        </div>

        <div className="video-hero-decoration">
          <div className="video-decoration-circle">
            <PlayCircle size={76} strokeWidth={1} />
          </div>
        </div>
      </section>

      <section className="video-content">
        <div className="video-section-heading">
          <div>
            <span className="video-section-label">BILIM OLISH VAQTI</span>
            <h2>O'quv videomateriallari</h2>
            <p>Kerakli mavzuni tanlang va videodarslarni tomosha qiling.</p>
          </div>

          <div className="video-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Mavzu yoki video qidirish..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Qidiruvni tozalash"
              >
                <X size={17} />
              </button>
            )}
          </div>
        </div>

        <div className="video-topics">
          {filteredTopics.map((topic) => (
            <article className="video-topic" key={topic.title}>
              <div className="video-topic-header">
                <div className="video-topic-icon">
                  <PlayCircle size={25} />
                </div>

                <div className="video-topic-info">
                  <h3>{topic.title}</h3>
                  <p>{topic.description}</p>
                  <span className="video-count">
                    {topic.videos.length} ta video material
                  </span>
                </div>
              </div>

              <div className="video-grid">
                {topic.videos.map((video) => (
                  <div className="video-card" key={video.title}>
                    <div className="video-player">
                      {video.type === "youtube" ? (
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                          title={video.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          loading="lazy"
                        />
                      ) : (
                        <div className="mover-placeholder">
                          <PlayCircle size={54} strokeWidth={1.3} />
                          <span>Video Mover.uz platformasida</span>
                          <a
                            href={video.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Videoni tomosha qilish
                            <ArrowUpRight size={17} />
                          </a>
                        </div>
                      )}
                    </div>

                    <div className="video-card-info">
                      <div className="video-platform">
                        <span
                          className={
                            video.type === "youtube"
                              ? "platform-dot youtube-dot"
                              : "platform-dot mover-dot"
                          }
                        />
                        {video.type === "youtube" ? "YouTube" : "Mover.uz"}
                      </div>

                      <h4>{video.title}</h4>

                      {video.type === "youtube" && (
                        <a
                          href={`https://www.youtube.com/watch?v=${video.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="video-open-link"
                        >
                          YouTube'da ochish
                          <ArrowUpRight size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {filteredTopics.length === 0 && (
          <div className="video-empty">
            <Search size={42} />
            <h3>Hech narsa topilmadi</h3>
            <p>Boshqa kalit so'z bilan qidirib ko'ring.</p>
            <button onClick={() => setSearch("")}>Qidiruvni tozalash</button>
          </div>
        )}
      </section>
    </main>
  );
};

export default VideoPage;