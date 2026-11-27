import { t, type Language } from "./Language";
import Icon from "./Icon";

export default function About({ language }: { language: Language }) {
  return (
    <section id="about" className="section">
      <div className="page-container about-layout">
        <div>
          <p className="eyebrow eyebrow-with-icon">
            <Icon name="user" />
            {t(language, "Tentang Saya", "About Me")}
          </p>
          <h2>
            {t(
              language,
              "Mendokumentasikan kegiatan lewat foto dan video.",
              "Documenting events through photography and video.",
            )}
          </h2>
        </div>
        <div className="about-copy">
          <p>
            {t(
              language,
              "Saya mahasiswa Teknik Informatika di UIN Syarif Hidayatullah Jakarta. Di sini saya membagikan foto dokumentasi kegiatan dan video latihan. Untuk Video Operation dan editing, saya masih belajar dasar-dasarnya dan terus mengembangkan kemampuan.",
              "I’m an Informatics Engineering student at UIN Syarif Hidayatullah Jakarta. This portfolio shares event photographs and video practice clips. I’m still learning the basics of video operation and editing and continuing to build my skills.",
            )}
          </p>
          <div className="profile-facts">
            <div>
              <span>
                <Icon name="camera" />
                {t(language, "Fokus Utama", "Core Focus")}
              </span>
              <strong>
                {t(
                  language,
                  "Fotografi · Video (tahap belajar)",
                  "Photography · Video (learning)",
                )}
              </strong>
            </div>
            <div>
              <span>
                <Icon name="graduation" />
                {t(language, "Pendidikan", "Education")}
              </span>
              <strong>
                {t(
                  language,
                  "Teknik Informatika · UIN Jakarta · 2024—sekarang",
                  "Informatics Engineering · UIN Jakarta · 2024—present",
                )}
              </strong>
            </div>
            <div>
              <span>
                <Icon name="pin" />
                {t(language, "Lokasi", "Location")}
              </span>
              <strong>Tangerang, Indonesia</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
