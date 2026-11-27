"use client";

import { useMemo, useState } from "react";
import {
  PROJECTS,
  ROLE_FILTERS,
  type Project,
  type RoleFilterKey,
} from "@/data/portfolio";
import { t, type Language } from "./Language";
import Icon from "./Icon";
import ProjectCard from "./ProjectCard";
import ProjectDetailModal from "./ProjectDetailModal";

export default function PortfolioProjects({ language }: { language: Language }) {
  const [activeFilter, setActiveFilter] = useState<RoleFilterKey>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const counts = useMemo<Record<RoleFilterKey, number>>(() => {
    return {
      all: PROJECTS.length,
      video: PROJECTS.filter((p) => p.category === "video").length,
      graphic: PROJECTS.filter((p) => p.category === "graphic").length,
      photography: PROJECTS.filter((p) => p.category === "photography").length,
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const isSingleResult = filteredProjects.length === 1;
  const hasOddTrailing =
    filteredProjects.length > 1 && filteredProjects.length % 2 === 1;

  return (
    <section id="projects" className="section section-muted">
      <div className="page-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow eyebrow-with-icon">
              <Icon name="video" />
              {t(language, "Karya & Produksi", "Selected Work & Production")}
            </p>
            <h2>
              {t(
                language,
                "Video (tahap belajar), desain grafis & fotografi.",
                "Video (learning), graphic design & photography.",
              )}
            </h2>
          </div>
          <p>
            {t(
              language,
              "Kumpulan cuplikan video yang masih dalam proses belajar, bersama karya desain grafis dan dokumentasi fotografi.",
              "A collection of video practice clips alongside graphic design and event photography.",
            )}
          </p>
        </div>

        <div
          className="role-filter-bar"
          role="group"
          aria-label={t(
            language,
            "Filter karya berdasarkan kategori",
            "Filter projects by category",
          )}
        >
          {ROLE_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                className={`role-filter-btn${isActive ? " is-active" : ""}`}
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.key)}
              >
                <span>{filter.label[language]}</span>
                <span className="role-filter-count">{counts[filter.key]}</span>
              </button>
            );
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="project-empty-state" role="status">
            <p>
              {t(
                language,
                "Belum ada karya pada kategori ini.",
                "No projects are currently listed in this category.",
              )}
            </p>
            <button
              type="button"
              className="button button-secondary"
              onClick={() => setActiveFilter("all")}
            >
              {t(language, "Tampilkan semua karya", "Show all projects")}
            </button>
          </div>
        ) : (
          <div
            className={`project-grid${isSingleResult ? " project-grid--single" : ""}`}
          >
            {filteredProjects.map((project, index) => {
              const isWide =
                isSingleResult ||
                (hasOddTrailing && index === filteredProjects.length - 1);

              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  language={language}
                  wide={isWide}
                  onSelect={setSelectedProject}
                />
              );
            })}
          </div>
        )}
      </div>

      <ProjectDetailModal
        project={selectedProject}
        language={language}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
