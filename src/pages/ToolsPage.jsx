import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Search,
  Map,
  Globe2,
  Satellite,
  Layers3,
  Compass,
  Database,
  MapPinned,
  ExternalLink,
  GraduationCap,
  Sparkles,
} from "lucide-react";

import "./ToolsPage.css";

const tools = [
  {
    title: "QGIS",
    description:
      "Raqamli xaritalar yaratish, geografik ma'lumotlarni tahlil qilish va fazoviy obyektlar bilan ishlash uchun professional GIS dasturi.",
    category: "GIS texnologiyalari",
    type: "Dastur",
    url: "https://qgis.org/",
    icon: Layers3,
    tag: "Bepul dastur",
  },
  {
    title: "Google Earth",
    description:
      "Yer yuzasini sun'iy yo'ldosh tasvirlari orqali o'rganish, hududlarni ko'rish va geografik obyektlarni tahlil qilish vositasi.",
    category: "Kartografiya",
    type: "Onlayn xarita",
    url: "https://earth.google.com/web/",
    icon: Globe2,
    tag: "3D xarita",
  },
  {
    title: "OpenStreetMap",
    description:
      "Dunyo bo'ylab yo'llar, binolar, aholi punktlari va boshqa geografik obyektlarni ko'rish hamda xarita ma'lumotlarini o'rganish platformasi.",
    category: "Kartografiya",
    type: "Onlayn xarita",
    url: "https://www.openstreetmap.org/",
    icon: Map,
    tag: "Ochiq xarita",
  },
  {
    title: "ArcGIS Online",
    description:
      "Interaktiv xaritalar yaratish, geografik qatlamlarni boshqarish va fazoviy ma'lumotlarni tahlil qilish platformasi.",
    category: "GIS texnologiyalari",
    type: "Onlayn platforma",
    url: "https://www.arcgis.com/",
    icon: Layers3,
    tag: "Interaktiv GIS",
  },
  {
    title: "GPS Visualizer",
    description:
      "GPS koordinatalari, yo'nalishlar va geografik nuqtalar asosida xaritalar hamda balandlik profillarini yaratish vositasi.",
    category: "Topografiya",
    type: "Onlayn vosita",
    url: "https://www.gpsvisualizer.com/",
    icon: Compass,
    tag: "GPS va koordinatalar",
  },
  {
    title: "USGS EarthExplorer",
    description:
      "Sun'iy yo'ldosh tasvirlari, aerofotosuratlar va raqamli balandlik ma'lumotlarini qidirish hamda yuklab olish platformasi.",
    category: "Geografik ma'lumotlar",
    type: "Ma'lumotlar bazasi",
    url: "https://earthexplorer.usgs.gov/",
    icon: Satellite,
    tag: "Sun'iy yo'ldosh",
  },
  {
    title: "USGS TopoView",
    description:
      "Tarixiy va zamonaviy topografik xaritalarni ko'rish, taqqoslash va yuklab olish imkonini beruvchi platforma.",
    category: "Topografiya",
    type: "Topografik xaritalar",
    url: "https://ngmdb.usgs.gov/topoview/",
    icon: MapPinned,
    tag: "Topografik xaritalar",
  },
  {
    title: "Natural Earth",
    description:
      "Dunyo mamlakatlari, chegaralar, daryolar, okeanlar va boshqa geografik obyektlar bo'yicha ochiq ma'lumotlar to'plami.",
    category: "Geografik ma'lumotlar",
    type: "Ma'lumotlar bazasi",
    url: "https://www.naturalearthdata.com/",
    icon: Database,
    tag: "Ochiq ma'lumotlar",
  },
];

const categories = [
  "Barchasi",
  "Topografiya",
  "Kartografiya",
  "GIS texnologiyalari",
  "Geografik ma'lumotlar",
];

const ToolsPage = () => {
  const navigate = useNavigate();

  const [activeCategory, setActiveCategory] = useState("Barchasi");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const matchesCategory =
        activeCategory === "Barchasi" ||
        tool.category === activeCategory;

      const query = searchQuery.toLowerCase();

      const matchesSearch =
        tool.title.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        tool.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className="tools-page">
      {/* HERO */}

      <section className="tools-hero">
        <div className="tools-hero-grid"></div>

        <div className="tools-hero-glow tools-glow-one"></div>
        <div className="tools-hero-glow tools-glow-two"></div>

        <div className="tools-hero-content">
          <button
            className="tools-back-button"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={17} />
            <span>Orqaga</span>
          </button>

          <div className="tools-eyebrow">
            <Sparkles size={15} />
            <span>FOYDALI RAQAMLI RESURSLAR</span>
          </div>

          <h1>
            Geografik <span>vositalar</span>
            <br />
            va foydali havolalar
          </h1>

          <p>
            Topografiya, kartografiya va geografik axborot
            tizimlarini o'rganish uchun zamonaviy raqamli
            vositalar va platformalar.
          </p>

          <div className="tools-hero-stats">
            <div>
              <strong>08</strong>
              <span>Foydali vositalar</span>
            </div>

            <div className="tools-stat-divider"></div>

            <div>
              <strong>04</strong>
              <span>Asosiy yo'nalishlar</span>
            </div>

            <div className="tools-stat-divider"></div>

            <div>
              <strong>100%</strong>
              <span>O'rganish uchun</span>
            </div>
          </div>
        </div>

        <div className="tools-hero-visual">
          <div className="tools-visual-orbit orbit-one"></div>
          <div className="tools-visual-orbit orbit-two"></div>

          <div className="tools-visual-card">
            <div className="tools-visual-icon">
              <Globe2 size={72} strokeWidth={1.1} />
            </div>

            <div className="tools-visual-caption">
              <span>GEOGRAPHIC INFORMATION SYSTEM</span>
              <strong>Explore the world</strong>
            </div>
          </div>

          <div className="tools-floating-icon floating-one">
            <Map size={23} />
          </div>

          <div className="tools-floating-icon floating-two">
            <Satellite size={23} />
          </div>

          <div className="tools-floating-icon floating-three">
            <Compass size={23} />
          </div>
        </div>
      </section>

      {/* LIBRARY */}

      <section className="tools-library">
        <div className="tools-section-heading">
          <div>
            <span className="tools-section-label">
              RAQAMLI IMKONIYATLAR
            </span>

            <h2>O'quv vositalari</h2>

            <p>
              O'qish va amaliy mashg'ulotlarda foydalanishingiz
              mumkin bo'lgan platformalar.
            </p>
          </div>

          <div className="tools-total">
            <span>{filteredTools.length}</span>
            <small>ta resurs</small>
          </div>
        </div>

        {/* SEARCH */}

        <div className="tools-controls">
          <div className="tools-search">
            <Search size={19} />

            <input
              type="text"
              placeholder="Vositalarni qidirish..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            {searchQuery && (
              <button onClick={() => setSearchQuery("")}>
                Tozalash
              </button>
            )}
          </div>

          <div className="tools-categories">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? "selected" : ""
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* CARDS */}

        {filteredTools.length > 0 ? (
          <div className="tools-grid">
            {filteredTools.map((tool, index) => {
              const Icon = tool.icon;

              return (
                <article
                  className="tool-card"
                  key={tool.title}
                  style={{ "--card-index": index }}
                >
                  <div className="tool-card-top">
                    <div className="tool-card-icon">
                      <Icon size={25} strokeWidth={1.8} />
                    </div>

                    <span className="tool-card-type">
                      {tool.type}
                    </span>
                  </div>

                  <div className="tool-card-content">
                    <span className="tool-card-category">
                      {tool.category}
                    </span>

                    <h3>{tool.title}</h3>

                    <p>{tool.description}</p>
                  </div>

                  <div className="tool-card-bottom">
                    <span className="tool-card-tag">
                      {tool.tag}
                    </span>

                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tool-open-button"
                      aria-label={`${tool.title} saytini ochish`}
                    >
                      <span>Saytga o'tish</span>
                      <ArrowUpRight size={18} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="tools-empty">
            <Search size={35} />
            <h3>Hech narsa topilmadi</h3>
            <p>Boshqa so'z bilan qidirib ko'ring.</p>

            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("Barchasi");
              }}
            >
              Filtrlarni tozalash
            </button>
          </div>
        )}
      </section>

      {/* BOTTOM BANNER */}

      <section className="tools-bottom-banner">
        <div className="tools-banner-icon">
          <GraduationCap size={34} />
        </div>

        <div>
          <span>O'RGANISHDA DAVOM ETING</span>
          <h2>Bilimni amaliyot bilan mustahkamlang</h2>
          <p>
            Zamonaviy geografik vositalar yordamida nazariy
            bilimlaringizni amaliy ko'nikmalarga aylantiring.
          </p>
        </div>

        <ArrowUpRight className="tools-banner-arrow" size={32} />
      </section>
    </main>
  );
};

export default ToolsPage;