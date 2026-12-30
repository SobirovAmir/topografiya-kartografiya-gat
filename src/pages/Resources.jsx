import { Link } from "react-router-dom";
import {
  BookOpen,
  PlayCircle,
  Wrench,
  ArrowUpRight,
  Sparkles,
  GraduationCap,
  Compass,
  Globe2,
} from "lucide-react";

import "./Resources.css";

const resources = [
  {
    id: 1,
    title: "Glossariy",
    description:
      "Topografiya, kartografiya va geografik axborot tizimlariga oid muhim atamalar va ularning izohlari.",
    icon: BookOpen,
    link: "/resources/glossary",
    number: "01",
    label: "ATAMALAR VA TUSHUNCHALAR",
  },
  {
    id: 2,
    title: "Video materiallar",
    description:
      "Mavzularni yaxshiroq tushunish va amaliy bilimlarni mustahkamlash uchun foydali videodarslar.",
    icon: PlayCircle,
    link: "/resources/videos",
    number: "02",
    label: "VIDEO DARSLAR",
  },
  {
    id: 3,
    title: "Vositalar va havolalar",
    description:
      "Geografik ma'lumotlar bilan ishlash, xaritalarni o'rganish va bilimlarni rivojlantirish uchun foydali vositalar.",
    icon: Wrench,
    link: "/resources/tools",
    number: "03",
    label: "FOYDALI RESURSLAR",
  },
];

const Resources = () => {
  return (
    <main className="resources-container">

      {/* HERO */}
      <section className="resources-hero">

        <div className="resources-hero-content">

          <div className="resources-eyebrow">
            <Sparkles size={15} />
            <span>QO'SHIMCHA O'QUV RESURSLARI</span>
          </div>

          <h1 className="resources-title">
            Bilimlar olamiga
            <span> yo'l oching</span>
          </h1>

          <p className="resources-intro">
            Topografiya, kartografiya va geografik axborot tizimlarini
            chuqurroq o'rganish uchun barcha foydali manbalar bir joyda.
          </p>

          <div className="resources-hero-stats">
            <div className="resources-stat">
              <GraduationCap size={20} />
              <span>Mustaqil ta'lim</span>
            </div>

            <div className="resources-stat">
              <Compass size={20} />
              <span>Amaliy bilimlar</span>
            </div>

            <div className="resources-stat">
              <Globe2 size={20} />
              <span>Geografik resurslar</span>
            </div>
          </div>

        </div>

        <div className="resources-hero-decoration">
          <div className="resources-orbit orbit-one"></div>
          <div className="resources-orbit orbit-two"></div>

          <div className="resources-globe">
            <Globe2 size={110} strokeWidth={0.8} />
          </div>

          <div className="resources-floating-icon floating-book">
            <BookOpen size={25} />
          </div>

          <div className="resources-floating-icon floating-play">
            <PlayCircle size={25} />
          </div>

          <div className="resources-floating-icon floating-tool">
            <Wrench size={24} />
          </div>
        </div>

      </section>

      {/* RESOURCES */}
      <section className="resources-main">

        <div className="resources-section-heading">
          <div>
            <span className="resources-section-label">
              BILIMINGIZNI KENGAYTIRING
            </span>

            <h2>Foydali manbalar</h2>

            <p>
              O'zingizga kerakli bo'limni tanlang va o'rganishni boshlang.
            </p>
          </div>

          <span className="resources-count">03 BO'LIM</span>
        </div>

        <div className="resources-grid">

          {resources.map((resource) => {
            const Icon = resource.icon;

            return (
              <Link
                to={resource.link}
                className="resource-card"
                key={resource.id}
              >
                <div className="resource-card-top">
                  <span className="resource-number">
                    {resource.number}
                  </span>

                  <span className="resource-arrow">
                    <ArrowUpRight size={21} />
                  </span>
                </div>

                <div className="resource-icon">
                  <Icon size={31} strokeWidth={1.7} />
                </div>

                <span className="resource-card-label">
                  {resource.label}
                </span>

                <h3>{resource.title}</h3>

                <p>{resource.description}</p>

                <div className="resource-card-bottom">
                  <span>Ko'rib chiqish</span>
                  <ArrowUpRight size={18} />
                </div>

              </Link>
            );
          })}

        </div>

      </section>

      {/* BOTTOM BANNER */}
      <section className="resources-bottom-banner">

        <div className="resources-banner-icon">
          <GraduationCap size={35} />
        </div>

        <div className="resources-banner-content">
          <span>O'RGANISHDA DAVOM ETING</span>

          <h2>Bilim — cheksiz imkoniyatlar kaliti</h2>

          <p>
            Har bir yangi manba sizni yangi bilim va kashfiyotlarga
            yaqinlashtiradi.
          </p>
        </div>

        <div className="resources-banner-decoration">
          <Globe2 size={100} />
        </div>

      </section>

    </main>
  );
};

export default Resources;