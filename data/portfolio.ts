import type { Language } from "@/components/Language";

export type ProjectCategory = "video" | "graphic" | "photography";
export type RoleFilterKey = "all" | ProjectCategory;

export type LocalizedString = Record<Language, string>;
export type LocalizedList = Record<Language, string[]>;

export interface ProjectGalleryItem {
  src: string;
  alt: LocalizedString;
}

export interface ProjectVideoItem {
  src: string;
  poster: string;
  caption: LocalizedString;
}

export interface ProjectLinkItem {
  href: string;
  label: LocalizedString;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  featured?: boolean;
  roleLabel: LocalizedString;
  periodOrContext: LocalizedString;
  summary: LocalizedString;
  tools: string[];
  highlights: LocalizedList;
  /**
   * Isi dengan link bukti eksternal aktual (mis. Google Drive, YouTube, atau file PDF di /public).
   * Biarkan undefined jika aset/tautan video belum siap dipublikasikan.
   */
  externalUrl?: string;
  externalLabel?: LocalizedString;
  extraLinks?: ProjectLinkItem[];
  /** Pesan placeholder aman ketika tautan video/Drive aktual belum ditambahkan */
  placeholderNotice?: LocalizedString;
  /** Path gambar di /public (opsional; jika kosong akan menampilkan visual preview bawaan) */
  thumbnail?: string;
  thumbnailAlt?: LocalizedString;
  previewVariant?: "brand" | "committee";
  gallery?: ProjectGalleryItem[];
  videoGallery?: ProjectVideoItem[];
}

export interface RoleFilterOption {
  key: RoleFilterKey;
  label: LocalizedString;
}

export interface SkillGroup {
  id: string;
  title: LocalizedString;
  items: LocalizedList;
}

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: LocalizedString;
  summary: LocalizedString;
  highlight: LocalizedString;
  type: LocalizedString;
}

export const ROLE_FILTERS: RoleFilterOption[] = [
  { key: "all", label: { id: "All", en: "All" } },
  { key: "video", label: { id: "Video (Pemula)", en: "Video (Beginner)" } },
  { key: "graphic", label: { id: "Desain Grafis", en: "Graphic Design" } },
  { key: "photography", label: { id: "Fotografi", en: "Photography" } },
];

export const CATEGORY_LABELS: Record<ProjectCategory, LocalizedString> = {
  video: { id: "Video (Pemula)", en: "Video (Beginner)" },
  graphic: { id: "Desain Grafis", en: "Graphic Design" },
  photography: { id: "Fotografi", en: "Photography" },
};

export const VIDEO_GALLERY: ProjectVideoItem[] = Array.from(
  { length: 6 },
  (_, index) => {
    const number = String(index + 1).padStart(2, "0");
    return {
      src: `/projects/event-video/clip-${number}.mp4`,
      poster: `/projects/event-video/poster-${number}.jpg`,
      caption: {
        id: `Klip video latihan ${number}`,
        en: `Video practice clip ${number}`,
      },
    };
  },
);

export const EVENT_PHOTO_GALLERY: ProjectGalleryItem[] = Array.from(
  { length: 6 },
  (_, index) => {
    const number = String(index + 1).padStart(2, "0");
    return {
      src: `/projects/event-photography/photo-${number}.jpg`,
      alt: {
        id: `Foto dokumentasi kegiatan ${number}`,
        en: `Event photography ${number}`,
      },
    };
  },
);

export const PROJECTS: Project[] = [
  {
    id: "short-form-video-practice",
    title: "Video Pendek (Latihan)",
    category: "video",
    featured: true,
    roleLabel: {
      id: "Video · tahap belajar",
      en: "Video · learning",
    },
    periodOrContext: {
      id: "Kumpulan video pendek · 2025",
      en: "Short-form video collection · 2025",
    },
    summary: {
      id: "Kumpulan video pendek yang saya bagikan sebagai latihan. Saya masih belajar proses perekaman dan pengeditan, jadi karya ini menunjukkan proses belajar, bukan pengalaman produksi profesional.",
      en: "A collection of short videos shared as practice. I’m still learning video recording and editing, so these clips reflect a learning process rather than professional production experience.",
    },
    tools: ["Short-form video", "Beginner practice"],
    highlights: {
      id: [
        "Berisi enam klip video pendek.",
        "Perekaman dan pengeditan video masih dalam tahap belajar.",
        "Setiap klip dapat diputar langsung dari detail proyek.",
      ],
      en: [
        "Includes six short-form video clips.",
        "Video recording and editing are still a work in progress.",
        "Play each clip directly from the project details.",
      ],
    },
    videoGallery: VIDEO_GALLERY,
  },
  {
    id: "event-photography",
    title: "Dokumentasi Fotografi Kegiatan",
    category: "photography",
    featured: true,
    roleLabel: {
      id: "Fotografi dokumentasi",
      en: "Event photography",
    },
    periodOrContext: {
      id: "Kumpulan foto kegiatan · 2025",
      en: "Event photo collection · 2025",
    },
    summary: {
      id: "Pilihan foto dokumentasi kegiatan, termasuk momen upacara dan penampilan. Galeri ini menampilkan hasil foto apa adanya sebagai bagian dari portofolio fotografi.",
      en: "A selection of event photographs, including ceremony and performance moments. This gallery presents the photos as part of my photography portfolio.",
    },
    tools: ["Photography", "Event documentation"],
    highlights: {
      id: [
        "Memuat enam foto dokumentasi kegiatan.",
        "Menampilkan momen upacara, baris-berbaris, dan penampilan.",
        "Klik foto untuk melihat ukuran penuh.",
      ],
      en: [
        "Includes six event documentation photographs.",
        "Features ceremony, marching, and performance moments.",
        "Select a photo to view it at full size.",
      ],
    },
    thumbnail: "/projects/event-photography/photo-01.jpg",
    thumbnailAlt: {
      id: "Foto kegiatan untuk pratinjau galeri",
      en: "Event photo gallery preview",
    },
    gallery: EVENT_PHOTO_GALLERY,
  },
  {
    id: "himti-brand-guidelines-graphic-design",
    title: "HIMTI Brand Guidelines & Graphic Design",
    category: "graphic",
    featured: true,
    roleLabel: {
      id: "Graphic Designer & Visual Identity",
      en: "Graphic Designer & Visual Identity",
    },
    periodOrContext: {
      id: "HIMTI UIN Jakarta & Growth Dev Internship · 2025 — 2026",
      en: "HIMTI UIN Jakarta & Growth Dev Internship · 2025 — 2026",
    },
    summary: {
      id: "Menyusun panduan identitas visual HIMTI (logo, palet warna, tipografi, grid layout) serta memproduksi 75+ aset publikasi organisasi dan 30+ materi promosi digital program magang.",
      en: "Authored HIMTI’s visual identity manual (logo rules, color palettes, typography, layout grids) and produced 75+ organizational publication assets plus 30+ internship promotional visuals.",
    },
    tools: ["Adobe Photoshop", "Canva", "Figma"],
    highlights: {
      id: [
        "Menetapkan aturan penggunaan logo, safe zone, palet warna, hierarki tipografi, dan grid layout di Brand Guidelines HIMTI.",
        "Membuat poster, banner acara, dan konten media sosial yang konsisten untuk seminar nasional dan kompetisi IT.",
        "Mengembangkan 30+ materi visual promosi digital dan presentasi selama Growth Development Internship Batch 6.",
      ],
      en: [
        "Defined logo rules, safe zones, color palettes, typography hierarchy, and layout grids in HIMTI’s Brand Guidelines.",
        "Designed consistent event posters, banners, and social content for national seminars and IT competitions.",
        "Created 30+ digital promotional visuals and decks during Growth Development Internship Batch 6.",
      ],
    },
    externalUrl: "/projects/himti-brand-guidelines.pdf",
    externalLabel: {
      id: "Buka Brand Guide (PDF)",
      en: "Open Brand Guide (PDF)",
    },
    thumbnail: "/projects/himti-brand-guidelines-cover.svg",
    thumbnailAlt: {
      id: "Sampul Brand Guideline Creative Media Department HIMTI",
      en: "HIMTI Creative Media Department Brand Guideline cover",
    },
    previewVariant: "brand",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "video-operation",
    title: {
      id: "Video (Tahap Belajar)",
      en: "Video (Learning)",
    },
    items: {
      id: [
        "Dokumentasi video dasar",
        "Belajar editing video",
        "Mengenal alur live streaming",
        "CapCut (sedang dipelajari)",
        "vMix (pemula)",
      ],
      en: [
        "Basic video documentation",
        "Learning video editing",
        "Getting familiar with live streaming",
        "CapCut (learning)",
        "vMix (beginner)",
      ],
    },
  },
  {
    id: "graphic-photography",
    title: {
      id: "Graphic Design & Photography",
      en: "Graphic Design & Photography",
    },
    items: {
      id: [
        "Identitas visual & brand guidelines",
        "Layout publikasi & poster",
        "Konten banner & media sosial",
        "Fotografi dokumentasi & potret",
        "Komposisi & pencahayaan dasar",
        "Photo editing & koreksi warna",
      ],
      en: [
        "Visual identity & brand guidelines",
        "Publication & poster layout",
        "Banners & social media graphics",
        "Event & portrait photography",
        "Composition & basic lighting",
        "Photo editing & color correction",
      ],
    },
  },
  {
    id: "tools",
    title: {
      id: "Perangkat & Level",
      en: "Tools & Proficiency",
    },
    items: {
      id: [
        "CapCut (sedang dipelajari)",
        "YouTube Live (dasar)",
        "vMix (Beginner)",
        "Adobe Photoshop",
        "Canva",
        "Figma (Layout & Aset)",
        "Microsoft Office",
      ],
      en: [
        "CapCut (learning)",
        "YouTube Live (basic)",
        "vMix (beginner)",
        "Adobe Photoshop",
        "Canva",
        "Figma (Layout & Assets)",
        "Microsoft Office",
      ],
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "hellocation-korea",
    period: "Sep 2025 — Jun 2026",
    company: "HelloCation Korea Batch 9 & 10",
    role: {
      id: "IT Support & Bantuan Live Stream",
      en: "IT Support & Live Stream Assistance",
    },
    summary: {
      id: "Membantu kebutuhan teknis dan persiapan file saat kegiatan live stream, serta mendapat pengalaman mengenal alur dasar produksi siaran. Peran ini menjadi kesempatan untuk terus belajar di bidang video operation.",
      en: "Assisted with technical needs and file preparation during live streams while gaining exposure to basic broadcast workflows. This role has been an opportunity to keep learning video operations.",
    },
    highlight: {
      id: "Dukungan live stream · tahap belajar",
      en: "Live stream support · learning",
    },
    type: { id: "Pengalaman Profesional", en: "Professional Experience" },
  },
  {
    id: "himti-uin-jakarta",
    period: "Jul 2025 — Jul 2026",
    company: "Himpunan Mahasiswa Teknik Informatika (HIMTI) UIN Jakarta",
    role: {
      id: "Graphic Designer & Visual Documentation",
      en: "Graphic Designer & Visual Documentation",
    },
    summary: {
      id: "Memproduksi 75+ aset desain grafis untuk poster, banner, dan publikasi digital, menyusun HIMTI Brand Guidelines, serta mengolah fotografi dan tata letak potret kepengurusan.",
      en: "Produced 75+ graphic design assets for posters, banners, and digital publications, authored HIMTI’s Brand Guidelines, and handled committee portrait photography and layouts.",
    },
    highlight: {
      id: "75+ aset desain & dokumentasi",
      en: "75+ design & photo assets",
    },
    type: { id: "Pengalaman Organisasi", en: "Organizational Experience" },
  },
  {
    id: "growth-dev-internship",
    period: "Feb 2025 — Mei 2025",
    company: "Growth Development Internship Program Batch 6",
    role: { id: "Graphic Designer", en: "Graphic Designer" },
    summary: {
      id: "Merancang 30+ materi desain grafis untuk promosi digital dan presentasi program dengan menjaga konsistensi identitas visual lintas divisi.",
      en: "Designed 30+ graphic materials for digital promotions and program presentations while maintaining visual identity consistency across divisions.",
    },
    highlight: { id: "30+ materi grafis", en: "30+ graphic materials" },
    type: { id: "Pengalaman Magang", en: "Internship" },
  },
];

export function getProjectCopy(project: Project, language: Language) {
  return {
    roleLabel: project.roleLabel[language],
    periodOrContext: project.periodOrContext[language],
    summary: project.summary[language],
    highlights: project.highlights[language],
  };
}
