"use client";

import Image from "next/image";
import {
  CATEGORY_LABELS,
  getProjectCopy,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import { t, type Language } from "./Language";
import Icon, { type IconName } from "./Icon";

const CATEGORY_ICONS: Record<ProjectCategory, IconName> = {
  video: "video",
  graphic: "palette",
  photography: "camera",
};

interface ProjectCardProps {
  project: Project;
  language: Language;
  wide?: boolean;
  onSelect: (project: Project) => void;
}

export default function ProjectCard({
  project,
  language,
  wide = false,
  onSelect,
}: ProjectCardProps) {
  const { roleLabel, periodOrContext, summary } = getProjectCopy(
    project,
    language,
  );
  const categoryLabel = CATEGORY_LABELS[project.category][language];
  const categoryIcon = CATEGORY_ICONS[project.category];
  const displayedTools = project.tools.slice(0, 4);

  return (
    <article
      className={`portfolio-card${project.featured ? " portfolio-card--featured" : ""}${
        wide ? " portfolio-card--wide" : ""
      }`}
      data-category={project.category}
    >
      <button
        type="button"
        className={`project-preview project-preview-button ${
          project.previewVariant
            ? `project-preview--${project.previewVariant}`
            : ""
        }`}
        onClick={() => onSelect(project)}
        aria-label={t(
          language,
          `Lihat rincian proyek ${project.title}`,
          `View details for ${project.title}`,
        )}
      >
        {project.videoGallery ? (
          <div className="video-card-cover" aria-hidden="true">
            {project.videoGallery.slice(0, 3).map((video, videoIdx) => (
              <div
                className={`video-card-poster video-card-poster-${videoIdx + 1}`}
                key={video.src}
              >
                <Image
                  src={video.poster}
                  alt=""
                  fill
                  sizes="(max-width: 700px) 25vw, 15vw"
                />
              </div>
            ))}
            <span className="video-card-play">
              <Icon name="video" />
            </span>
            <span className="video-card-count">
              {String(project.videoGallery.length).padStart(2, "0")}{" "}
              {t(language, "KLIP", "CLIPS")}
            </span>
          </div>
        ) : project.gallery ? (
          <div className="photo-gallery-preview" aria-hidden="true">
            {project.gallery.slice(0, 2).map((photo, photoIdx) => (
              <div
                className={`photo-gallery-poster photo-gallery-poster-${photoIdx + 1}`}
                key={photo.src}
              >
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  sizes="(max-width: 700px) 48vw, 22vw"
                />
              </div>
            ))}
            <span className="photo-gallery-count">
              {String(project.gallery.length).padStart(2, "0")}
              <br />
              {project.category === "photography"
                ? t(language, "FOTO", "PHOTOS")
                : t(language, "KARYA", "WORKS")}
            </span>
          </div>
        ) : project.thumbnail ? (
          <Image
            src={project.thumbnail}
            alt={project.thumbnailAlt?.[language] ?? project.title}
            fill
            sizes={
              wide
                ? "(max-width: 700px) 100vw, 55vw"
                : "(max-width: 700px) 100vw, 50vw"
            }
          />
        ) : (
          <div className="project-art project-art--video" aria-hidden="true">
            <div className="video-stage-header">
              <span className="video-live-pill">
                <i />
                LIVE OPS · AV ROUTING
              </span>
              <span className="video-stage-code">VMIX &amp; OBS (BASIC)</span>
            </div>
            <strong>Live Stream &amp; AV Setup</strong>
            <small>
              {t(
                language,
                "Audio-Visual Routing · Manajemen File · Troubleshooting",
                "Audio-Visual Routing · File Management · Troubleshooting",
              )}
            </small>
            <div className="video-timeline" aria-hidden="true">
              <span className="video-track video-track-a" />
              <span className="video-track video-track-b" />
              <span className="video-track video-track-c" />
            </div>
          </div>
        )}
      </button>

      <div className="project-info">
        <div className="project-meta">
          <span className={`category-badge category-badge--${project.category}`}>
            <Icon name={categoryIcon} />
            {categoryLabel}
          </span>
          <span className="project-role-pill">{roleLabel}</span>
        </div>

        <div className="project-title-block">
          <h3>
            <button
              type="button"
              className="project-title-trigger"
              onClick={() => onSelect(project)}
            >
              {project.title}
            </button>
          </h3>
          <p className="project-context-line">{periodOrContext}</p>
        </div>

        <p className="project-summary">{summary}</p>

        <div className="project-card-bottom">
          <ul
            className="project-tools"
            aria-label={t(language, "Perangkat utama", "Key tools")}
          >
            {displayedTools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>

          <div className="project-links">
            <button
              type="button"
              className="text-link project-gallery-trigger"
              onClick={() => onSelect(project)}
            >
              {project.videoGallery
                ? t(
                    language,
                    `Tonton ${project.videoGallery.length} klip`,
                    `Watch ${project.videoGallery.length} clips`,
                  )
                : project.gallery
                  ? t(
                      language,
                      `Lihat galeri (${project.gallery.length})`,
                      `View gallery (${project.gallery.length})`,
                    )
                  : t(language, "Lihat detail", "View details")}
              <Icon name="arrow" />
            </button>

            {project.externalUrl && (
              <a
                className="text-link text-link--external"
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.externalLabel?.[language] ??
                  t(language, "Buka bukti", "Open proof")}
                <Icon name="external" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
