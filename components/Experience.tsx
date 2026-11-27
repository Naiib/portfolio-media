import { EXPERIENCES } from "@/data/portfolio";
import { t, type Language } from "./Language";
import Icon from "./Icon";

export default function Experience({ language }: { language: Language }) {
  return (
    <section id="experience" className="section section-muted">
      <div className="page-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow eyebrow-with-icon">
              <Icon name="briefcase" />
              {t(language, "Pengalaman", "Experience")}
            </p>
            <h2>
              {t(
                language,
                "Pengalaman organisasi dan dukungan teknis.",
                "Organizational experience and technical support.",
              )}
            </h2>
          </div>
          <p>
            {t(
              language,
              "Mencakup dukungan teknis kegiatan, desain, dan dokumentasi visual.",
              "Including event technical support, design, and visual documentation.",
            )}
          </p>
        </div>

        <div className="experience-roadmap">
          {EXPERIENCES.map((experience, index) => (
            <article className="experience-item" key={experience.id}>
              <div className="experience-marker" aria-hidden="true" />
              <div className="experience-date">
                <span className="experience-index">0{index + 1}</span>
                <p className="experience-period">{experience.period}</p>
              </div>
              <div className="experience-main">
                <div className="experience-heading">
                  <div>
                    <h3>{experience.role[language]}</h3>
                    <p className="experience-company">{experience.company}</p>
                  </div>
                  <span className="experience-type">
                    {experience.type[language]}
                  </span>
                </div>
                <p>{experience.summary[language]}</p>
                <span className="experience-highlight">
                  {experience.highlight[language]}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
