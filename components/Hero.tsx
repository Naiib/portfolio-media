import Image from "next/image";
import { t, type Language } from "./Language";
import Icon from "./Icon";

const profileImage = "/profile/naqib.jpg";

export default function Hero({ language }: { language: Language }) {
  const ticker = [
    t(language, "Fotografi Dokumentasi", "Event Photography"),
    t(language, "Kegiatan & Upacara", "Events & Ceremonies"),
    t(language, "Video Dokumentasi", "Video Documentation"),
    t(language, "Video Operation (Pemula)", "Video Operation (Beginner)"),
  ];

  const rolePillars = [
    t(language, "Fotografi Dokumentasi", "Event Photography"),
    t(language, "Video Dokumentasi (Pemula)", "Video Documentation (Beginner)"),
    t(language, "Teknik Informatika", "Informatics Engineering"),
  ];

  return (
    <section id="home" className="hero-section">
      <div className="hero-inner">
        <div className="page-container hero-content">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-with-icon">
              <Icon name="sparkle" />
              {t(
                language,
                "Teknik Informatika · Photography & Video",
                "Informatics Engineering · Photography & Video",
              )}
            </p>
            <h1>
              Photography
              <br />
              <span>&amp; Video</span>
            </h1>
            <p className="hero-description">
              {t(
                language,
                "Mahasiswa Teknik Informatika UIN Jakarta yang mengumpulkan foto dokumentasi kegiatan dan beberapa video latihan. Saya masih belajar dasar Video Operation dan editing, jadi video di sini adalah bagian dari proses belajar saya.",
                "Informatics Engineering student at UIN Jakarta sharing event photographs and a few video practice clips. I’m still learning the basics of video operation and editing, so the videos here are part of that learning process.",
              )}
            </p>
            <ul
              className="hero-role-pills"
              aria-label={t(
                language,
                "Fokus keahlian utama",
                "Core discipline focus",
              )}
            >
              {rolePillars.map((pillar) => (
                <li key={pillar}>{pillar}</li>
              ))}
            </ul>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                {t(language, "Lihat Karya", "View Work")}
                <Icon name="arrow" />
              </a>
              <a
                className="button button-secondary"
                href="/resume.pdf"
                download="Muhammad-Naqib-Muhtadi-CV.pdf"
              >
                {t(language, "Unduh CV", "Download CV")}
                <Icon name="document" />
              </a>
              <a className="button button-secondary" href="#contact">
                {t(language, "Kontak", "Contact")}
              </a>
            </div>
            <p className="hero-location">
              <Icon name="pin" className="hero-location-icon" />
              {t(
                language,
                "Tangerang, Indonesia · Fotografi & dokumentasi kegiatan",
                "Tangerang, Indonesia · Photography & event documentation",
              )}
            </p>
          </div>

          <div className="profile-visual">
            <span className="profile-index" aria-hidden="true">
              01 / VISUAL DOCUMENTATION
            </span>
            <div className="profile-portrait">
              {profileImage ? (
                <Image
                  src={profileImage}
                  alt={t(
                    language,
                    "Foto profil Muhammad Naqib Muhtadi",
                    "Muhammad Naqib Muhtadi’s profile photo",
                  )}
                  fill
                  priority
                  sizes="(max-width: 700px) 72vw, 360px"
                />
              ) : (
                <div className="profile-placeholder">
                  <span aria-hidden="true">NM</span>
                  <small>
                    {t(
                      language,
                      "Foto profil menyusul",
                      "Profile photo coming soon",
                    )}
                  </small>
                </div>
              )}
            </div>
            <div className="profile-caption">
              <span className="profile-status" aria-hidden="true" />
              <span>Photography · Video (Beginner)</span>
              <span className="profile-caption-location">Tangerang, ID</span>
            </div>
          </div>
        </div>
        <div className="hero-marquee" aria-hidden="true">
          <div className="hero-marquee-track">
            {[...ticker, ...ticker].map((item, index) => (
              <span key={`${item}-${index}`}>
                {item}
                <i />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
