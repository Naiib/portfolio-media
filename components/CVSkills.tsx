import { SKILL_GROUPS } from "@/data/portfolio";
import { t, type Language } from "./Language";
import Icon from "./Icon";

export default function CVSkills({ language }: { language: Language }) {
  return (
    <section id="skills" className="section skills-section">
      <div className="page-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow eyebrow-with-icon">
              <Icon name="layers" />
              {t(language, "Keahlian", "Skills")}
            </p>
            <h2>
              {t(
                language,
                "Belajar sambil mendokumentasikan momen.",
                "Learning while documenting moments.",
              )}
            </h2>
          </div>
          <p>
            {t(
              language,
              "Fotografi dokumentasi dan video dasar. Live streaming serta editing video masih dalam tahap belajar.",
              "Event photography and basic video documentation. Live streaming and video editing are still areas of learning.",
            )}
          </p>
        </div>

        <div className="skill-groups">
          {SKILL_GROUPS.map((group) => (
            <article className="skill-card" key={group.id}>
              <h3>{group.title[language]}</h3>
              <ul>
                {group.items[language].map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
