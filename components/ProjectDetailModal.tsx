"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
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

interface ProjectDetailModalProps {
  project: Project | null;
  language: Language;
  onClose: () => void;
}

export default function ProjectDetailModal({
  project,
  language,
  onClose,
}: ProjectDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  const copy = project ? getProjectCopy(project, language) : null;

  return (
    <dialog
      ref={dialogRef}
      className="project-detail-dialog"
      aria-labelledby="project-detail-title"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      {project && copy && (
        <div className="project-detail-body">
          <div className="project-detail-header">
            <div className="project-detail-heading">
              <div className="project-detail-badges">
                <span
                  className={`category-badge category-badge--${project.category}`}
                >
                  <Icon name={CATEGORY_ICONS[project.category]} />
                  {CATEGORY_LABELS[project.category][language]}
                </span>
                <span className="project-detail-context">
                  {copy.periodOrContext}
                </span>
              </div>
              <h2 id="project-detail-title">{project.title}</h2>
              <p className="project-detail-role">
                <span>{t(language, "Peran:", "Role:")}</span>{" "}
                <strong>{copy.roleLabel}</strong>
              </p>
            </div>
            <button
              type="button"
              className="committee-gallery-close"
              onClick={onClose}
              aria-label={t(
                language,
                "Tutup detail proyek",
                "Close project details",
              )}
            >
              <Icon name="close" />
            </button>
          </div>

          {project.videoGallery ? (
            <div className="project-detail-video-gallery">
              {project.videoGallery.map((video) => (
                <figure className="project-detail-video-item" key={video.src}>
                  <video
                    controls
                    preload="none"
                    poster={video.poster}
                    playsInline
                    aria-label={video.caption[language]}
                  >
                    <source src={video.src} type="video/mp4" />
                  </video>
                  <figcaption>{video.caption[language]}</figcaption>
                </figure>
              ))}
            </div>
          ) : project.gallery ? (
            <div className="project-detail-photo-gallery">
              <div className="photo-gallery-grid">
                {project.gallery.map((photo, index) => (
                  <a
                    href={photo.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={photo.src}
                    className="photo-gallery-item"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt[language]}
                      fill
                      sizes="(max-width: 700px) 45vw, 22vw"
                    />
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </a>
                ))}
              </div>
            </div>
          ) : project.thumbnail ? (
            <div
              className={`project-detail-media${
                project.previewVariant === "brand"
                  ? " project-preview--brand"
                  : ""
              }`}
            >
              <Image
                src={project.thumbnail}
                alt={project.thumbnailAlt?.[language] ?? project.title}
                fill
                sizes="(max-width: 700px) 92vw, 760px"
              />
            </div>
          ) : (
            <div className="project-detail-media project-detail-placeholder">
              <div className="project-art project-art--fallback" aria-hidden="true">
                <strong>{project.title}</strong>
                <small>
                  {t(
                    language,
                    "Pratinjau karya",
                    "Project preview",
                  )}
                </small>
              </div>
            </div>
          )}

          <div className="project-detail-section">
            <h3>{t(language, "Ringkasan", "Overview")}</h3>
            <p>{copy.summary}</p>
          </div>

          <div className="project-detail-section">
            <h3>{t(language, "Poin Eksekusi", "Execution Highlights")}</h3>
            <ul className="project-detail-highlights">
              {copy.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="project-detail-section">
            <h3>{t(language, "Perangkat", "Tools")}</h3>
            <ul className="project-tools project-tools--modal">
              {project.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>

          {project.placeholderNotice && !project.externalUrl && (
            <p className="project-detail-note">
              {project.placeholderNotice[language]}
            </p>
          )}

          {(project.externalUrl ||
            (project.extraLinks && project.extraLinks.length > 0)) && (
            <div className="project-detail-actions">
              {project.externalUrl && (
                <a
                  className="button button-primary"
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.externalLabel?.[language] ??
                    t(language, "Buka Bukti Karya", "Open Project Proof")}
                  <Icon name="external" />
                </a>
              )}
              {project.extraLinks?.map((item) => (
                <a
                  key={item.href}
                  className="button button-secondary"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.label[language]}
                  <Icon name="external" />
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
