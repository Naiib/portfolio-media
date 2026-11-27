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
  previewVariant?: "brand" | "committee" | "video-live";
  gallery?: ProjectGalleryItem[];
  galleryAspect?: "portrait" | "landscape";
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
  { key: "video", label: { id: "Video & Live", en: "Video & Live" } },
  { key: "graphic", label: { id: "Desain Grafis", en: "Graphic Design" } },
  { key: "photography", label: { id: "Fotografi", en: "Photography" } },
];

export const CATEGORY_LABELS: Record<ProjectCategory, LocalizedString> = {
  video: { id: "Video & Live", en: "Video & Live" },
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

export const EVENT_PHOTO_GALLERY: ProjectGalleryItem[] = [
  ...Array.from({ length: 6 }, (_, index) => {
    const number = String(index + 1).padStart(2, "0");
    return {
      src: `/projects/event-photography/photo-${number}.jpg`,
      alt: {
        id: `Foto dokumentasi kegiatan ${number}`,
        en: `Event photography ${number}`,
      },
    };
  }),
  {
    src: "/projects/photography/event-01-tari-saman.jpg",
    alt: {
      id: "Dokumentasi fotografi penampilan Tari Saman pada acara sekolah",
      en: "Event photography of traditional Tari Saman dance performance",
    },
  },
  {
    src: "/projects/photography/event-02-pramuka-semaphore.jpg",
    alt: {
      id: "Dokumentasi fotografi atraksi semaphore Pramuka",
      en: "Event photography of Scout semaphore formation",
    },
  },
  {
    src: "/projects/photography/event-03-tim-futsal.jpg",
    alt: {
      id: "Foto potret tim futsal beserta piala kejuaraan",
      en: "Group portrait of youth futsal team with championship trophy",
    },
  },
  {
    src: "/projects/photography/event-04-speaker-01.jpg",
    alt: {
      id: "Potret dokumentasi penceramah pada acara keagamaan",
      en: "Portrait documentation of guest speaker during religious event",
    },
  },
  {
    src: "/projects/photography/event-05-speaker-02.jpg",
    alt: {
      id: "Potret dokumentasi pembicara dengan mikrofon di panggung",
      en: "Portrait documentation of speaker on stage with microphone",
    },
  },
  {
    src: "/projects/photography/event-06-dialog-tokoh.jpg",
    alt: {
      id: "Dokumentasi fotografi candid perbincangan dua tokoh",
      en: "Candid portrait photography of two speakers in conversation",
    },
  },
  {
    src: "/projects/photography/event-07-speaker-03.jpg",
    alt: {
      id: "Potret dokumentasi pembicara di podium acara",
      en: "Portrait documentation of speaker at event podium",
    },
  },
];

export const GRAPHIC_DESIGN_GALLERY: ProjectGalleryItem[] = [
  {
    src: "/projects/graphic-design/himped-open-donation.jpg",
    alt: {
      id: "Poster Open Donation HIMPED x MELATI 2026 HIMTI UIN Jakarta",
      en: "HIMPED x MELATI 2026 Open Donation poster for HIMTI UIN Jakarta",
    },
  },
  {
    src: "/projects/graphic-design/himped-info.jpg",
    alt: {
      id: "Desain feed informasi HIMPED x MELATI HIMTI UIN Jakarta",
      en: "HIMPED x MELATI information feed design for HIMTI UIN Jakarta",
    },
  },
  {
    src: "/projects/graphic-design/himti-info-beasiswa.jpg",
    alt: {
      id: "Poster Info Beasiswa Department of Student Resource Development HIMTI",
      en: "Scholarship Info poster for HIMTI Student Resource Development",
    },
  },
  {
    src: "/projects/graphic-design/himti-opensource-04.jpg",
    alt: {
      id: "Slide carousel 1 HIMTI Creative Media: Siap Dongkrak Nilai CV Kalian",
      en: "HIMTI Creative Media carousel slide 1: Boost Your CV Value",
    },
  },
  {
    src: "/projects/graphic-design/himti-opensource-01.jpg",
    alt: {
      id: "Slide carousel 2 HIMTI Creative Media: CV Masih Kosong Coba Open Source",
      en: "HIMTI Creative Media carousel slide 2: Try Open Source Projects",
    },
  },
  {
    src: "/projects/graphic-design/himti-opensource-02.jpg",
    alt: {
      id: "Slide carousel 3 HIMTI Creative Media: Bukan Kerja Formal Tapi Real Impact",
      en: "HIMTI Creative Media carousel slide 3: Real Impact via GitHub",
    },
  },
  {
    src: "/projects/graphic-design/himti-opensource-03.jpg",
    alt: {
      id: "Slide carousel 4 HIMTI Creative Media: Apa yang Dinilai Rekruter",
      en: "HIMTI Creative Media carousel slide 4: What Recruiters Value",
    },
  },
  {
    src: "/projects/graphic-design/himti-opensource-05.jpg",
    alt: {
      id: "Slide carousel HIMTI Creative Media: Bosan Dengan Proyek To-Do List",
      en: "HIMTI Creative Media carousel: Beyond To-Do List Projects",
    },
  },
  {
    src: "/projects/graphic-design/himti-opensource-06.jpg",
    alt: {
      id: "Slide carousel HIMTI Creative Media: Langkah Awal Memulai Open Source",
      en: "HIMTI Creative Media carousel: First Steps in Open Source",
    },
  },
  {
    src: "/projects/graphic-design/himti-kampus-poll.jpg",
    alt: {
      id: "Desain konten interaktif HIMTI: Preferensi transportasi ke kampus",
      en: "HIMTI interactive feed design: Campus commute poll",
    },
  },
  {
    src: "/projects/graphic-design/himti-web-01-intro.jpg",
    alt: {
      id: "Carousel edukasi HIMTI SRD: Pengantar Jenis-Jenis Website",
      en: "HIMTI SRD educational carousel: Introduction to Website Types",
    },
  },
  {
    src: "/projects/graphic-design/himti-web-02-analogi.jpg",
    alt: {
      id: "Carousel edukasi HIMTI SRD: Analogi tujuan website",
      en: "HIMTI SRD educational carousel: Website purpose analogy",
    },
  },
  {
    src: "/projects/graphic-design/himti-web-03-tujuan.jpg",
    alt: {
      id: "Carousel edukasi HIMTI SRD: Website Berdasarkan Tujuan Pengguna",
      en: "HIMTI SRD educational carousel: Websites by User Purpose",
    },
  },
  {
    src: "/projects/graphic-design/himti-web-04-kategori.jpg",
    alt: {
      id: "Carousel edukasi HIMTI SRD: Website Pribadi, Organisasi, dan Bisnis",
      en: "HIMTI SRD educational carousel: Personal, Organization & Business Websites",
    },
  },
  {
    src: "/projects/graphic-design/himti-web-05-cara-kerja.jpg",
    alt: {
      id: "Carousel edukasi HIMTI SRD: Website Berdasarkan Cara Kerjanya",
      en: "HIMTI SRD educational carousel: Websites by How They Work",
    },
  },
  {
    src: "/projects/graphic-design/himti-web-06-dinamis-statis.jpg",
    alt: {
      id: "Carousel edukasi HIMTI SRD: Website Dinamis dan Statis",
      en: "HIMTI SRD educational carousel: Dynamic vs Static Websites",
    },
  },
  {
    src: "/projects/graphic-design/himti-web-07-isi-konten.jpg",
    alt: {
      id: "Carousel edukasi HIMTI SRD: Website Berdasarkan Isi Kontennya",
      en: "HIMTI SRD educational carousel: Websites by Content Type",
    },
  },
  {
    src: "/projects/graphic-design/himti-web-08-akses.jpg",
    alt: {
      id: "Carousel edukasi HIMTI SRD: Website Berdasarkan Aksesnya",
      en: "HIMTI SRD educational carousel: Websites by Access Level",
    },
  },
  {
    src: "/projects/graphic-design/himti-web-09-publik-privat.jpg",
    alt: {
      id: "Carousel edukasi HIMTI SRD: Website Publik dan Privat",
      en: "HIMTI SRD educational carousel: Public vs Private Websites",
    },
  },
  {
    src: "/projects/graphic-design/himti-web-10-closing.jpg",
    alt: {
      id: "Carousel edukasi HIMTI SRD: Penutup diskusi jenis website",
      en: "HIMTI SRD educational carousel: Closing discussion prompt",
    },
  },
];

export const PROJECTS: Project[] = [
  {
    id: "short-form-video-practice",
    title: "Video Pendek (Latihan) & Video Editing",
    category: "video",
    featured: true,
    roleLabel: {
      id: "Video · tahap belajar",
      en: "Video · learning",
    },
    periodOrContext: {
      id: "Kumpulan video pendek & editing · 2025 — 2026",
      en: "Short-form video & editing collection · 2025 — 2026",
    },
    summary: {
      id: "Kumpulan video pendek yang saya bagikan sebagai latihan perekaman dan penyuntingan (CapCut, audio sync, pacing), beserta tautan folder Google Drive untuk portofolio video editing.",
      en: "A collection of short videos shared as recording and editing practice (CapCut, audio sync, pacing), paired with a Google Drive folder link for video editing works.",
    },
    tools: ["CapCut", "Short-form video", "Audio Sync", "Beginner practice"],
    highlights: {
      id: [
        "Berisi enam klip video pendek yang dapat diputar langsung dari detail proyek.",
        "Tersedia folder Google Drive berisi kumpulan karya video editing tambahan.",
        "Perekaman dan pengeditan video terus dikembangkan melalui latihan pacing, transisi, dan format vertikal.",
      ],
      en: [
        "Includes six short-form video clips playable directly inside the project details.",
        "Includes a Google Drive folder link with additional video editing works.",
        "Continuously developing recording and editing skills across pacing, transitions, and vertical formats.",
      ],
    },
    externalUrl:
      "https://drive.google.com/drive/folders/1KcjA06NiO7CVP-d0vPAboG3JH6wLsvTB?usp=drive_link",
    externalLabel: {
      id: "Buka Portofolio Video (Drive)",
      en: "Open Video Portfolio (Drive)",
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
      id: "Kumpulan foto kegiatan & potret · 2025 — 2026",
      en: "Event & portrait photo collection · 2025 — 2026",
    },
    summary: {
      id: "Pilihan foto dokumentasi kegiatan—termasuk momen upacara, baris-berbaris, pertunjukan Tari Saman, tim olahraga, dan potret pembicara acara. Galeri ini menampilkan 13 foto sebagai portofolio fotografi.",
      en: "A selection of event photographs—including ceremony, marching, Tari Saman performance, sports team, and speaker portrait moments. This gallery presents 13 photos as part of my photography portfolio.",
    },
    tools: ["Photography", "Event documentation", "Portrait framing"],
    highlights: {
      id: [
        "Memuat 13 foto dokumentasi kegiatan dan potret acara.",
        "Menampilkan momen upacara, baris-berbaris, Tari Saman, atraksi Pramuka, hingga potret pembicara.",
        "Klik foto untuk melihat ukuran penuh.",
      ],
      en: [
        "Includes 13 event documentation and portrait photographs.",
        "Features ceremony, marching, Tari Saman, Scout semaphore, and guest speaker portraits.",
        "Select a photo to view it at full size.",
      ],
    },
    thumbnail: "/projects/event-photography/photo-01.jpg",
    thumbnailAlt: {
      id: "Foto kegiatan untuk pratinjau galeri",
      en: "Event photo gallery preview",
    },
    gallery: EVENT_PHOTO_GALLERY,
    galleryAspect: "landscape",
  },
  {
    id: "live-streaming-av-operations",
    title: "Live Streaming & Audio-Visual Operations",
    category: "video",
    featured: true,
    roleLabel: {
      id: "Live Stream & AV Ops · vMix & OBS (Basic)",
      en: "Live Stream & AV Ops · vMix & OBS (Basic)",
    },
    periodOrContext: {
      id: "HelloCation Korea Batch 9 & 10 · Sep 2025 — Jun 2026",
      en: "HelloCation Korea Batch 9 & 10 · Sep 2025 — Jun 2026",
    },
    summary: {
      id: "Mengelola alur teknis siaran YouTube Live, routing audio-visual, manajemen file rekaman, serta troubleshooting real-time saat acara berlangsung, didukung penguasaan dasar vMix & OBS (Basic).",
      en: "Directed technical YouTube Live workflows, audio-visual routing, recording file management, and real-time troubleshooting during virtual events, supported by foundational vMix & OBS (Basic) operation.",
    },
    tools: [
      "YouTube Live",
      "vMix (Basic)",
      "OBS (Basic)",
      "Audio-Visual Routing",
    ],
    highlights: {
      id: [
        "Menangani operasional teknis YouTube Live end-to-end agar sesi virtual berjalan stabil.",
        "Mengatur routing input audio-visual, perpindahan scene, manajemen file materi, dan arsip rekaman acara.",
        "Melakukan troubleshooting real-time saat siaran berlangsung dengan penguasaan dasar vMix (Basic) dan OBS (Basic).",
      ],
      en: [
        "Handled end-to-end YouTube Live technical operations for stable virtual event broadcasts.",
        "Managed audio-visual input routing, scene transitions, presentation media files, and session recordings.",
        "Executed real-time live troubleshooting with foundational vMix (Basic) and OBS (Basic) operation.",
      ],
    },
    placeholderNotice: {
      id: "Dokumentasi rundown atau sampel rekaman sesi live tersedia atas permintaan saat wawancara.",
      en: "Session rundown notes or broadcast recording samples are available upon request during interviews.",
    },
    previewVariant: "video-live",
  },
  {
    id: "himti-social-campaign-design",
    title: "HIMTI Social Media, Poster & Carousel Design",
    category: "graphic",
    featured: true,
    roleLabel: {
      id: "Graphic Designer",
      en: "Graphic Designer",
    },
    periodOrContext: {
      id: "HIMTI UIN Jakarta · Jul 2025 — Jul 2026",
      en: "HIMTI UIN Jakarta · Jul 2025 — Jul 2026",
    },
    summary: {
      id: "Merancang poster acara, infografis, dan carousel edukasi media sosial HIMTI UIN Jakarta—termasuk kampanye HIMPED x MELATI 2026, Info Beasiswa, seri Open Source, dan edukasi Jenis Website.",
      en: "Designed event posters, infographics, and social media educational carousels for HIMTI UIN Jakarta—including HIMPED x MELATI 2026, Scholarship Info, Open Source, and Website Types series.",
    },
    tools: ["Adobe Photoshop", "Canva", "Figma"],
    highlights: {
      id: [
        "Merancang poster Open Donation & konten informasi HIMPED x MELATI 2026 (Department of External).",
        "Menyusun carousel edukasi Creative Media (seri Open Source) dan SRD (seri Jenis-Jenis Website 10 slide) serta poster Info Beasiswa.",
        "Bagian dari 75+ aset desain grafis HIMTI UIN Jakarta dengan tata letak dan hierarki informasi yang konsisten.",
      ],
      en: [
        "Designed Open Donation poster & campaign info visuals for HIMPED x MELATI 2026 (Department of External).",
        "Created Creative Media (Open Source series) and SRD (10-slide Website Types series) educational carousels plus Scholarship Info poster.",
        "Part of 75+ graphic design assets for HIMTI UIN Jakarta with consistent visual hierarchy.",
      ],
    },
    thumbnail: "/projects/graphic-design/himped-open-donation.jpg",
    thumbnailAlt: {
      id: "Poster Open Donation HIMPED x MELATI 2026 HIMTI UIN Jakarta",
      en: "HIMPED x MELATI 2026 Open Donation poster for HIMTI UIN Jakarta",
    },
    previewVariant: "committee",
    gallery: GRAPHIC_DESIGN_GALLERY,
    galleryAspect: "portrait",
  },
  {
    id: "himti-brand-guidelines-graphic-design",
    title: "HIMTI Brand Guidelines & Visual System",
    category: "graphic",
    featured: false,
    roleLabel: {
      id: "Visual Identity & Graphic Designer",
      en: "Visual Identity & Graphic Designer",
    },
    periodOrContext: {
      id: "HIMTI UIN Jakarta & Growth Dev Internship · 2025 — 2026",
      en: "HIMTI UIN Jakarta & Growth Dev Internship · 2025 — 2026",
    },
    summary: {
      id: "Menyusun panduan identitas visual resmi HIMTI (aturan logo, palet warna, tipografi, grid layout) serta template desain ulang-pakai untuk menjaga konsistensi publikasi lintas divisi.",
      en: "Authored HIMTI’s official visual identity manual (logo rules, color palettes, typography, layout grids) and reusable templates to maintain publication consistency across divisions.",
    },
    tools: ["Figma", "Adobe Photoshop", "Canva"],
    highlights: {
      id: [
        "Menetapkan aturan penggunaan logo, safe zone, palet warna, hierarki tipografi, dan grid layout di Brand Guidelines HIMTI.",
        "Menyediakan template dan elemen grafis siap pakai untuk mempercepat produksi aset lintas departemen.",
        "Mendukung 30+ materi promosi digital dan presentasi selama Growth Development Internship Batch 6.",
      ],
      en: [
        "Defined logo rules, safe zones, color palettes, typography hierarchy, and layout grids in HIMTI’s Brand Guidelines.",
        "Built reusable templates and graphic elements to streamline cross-departmental asset production.",
        "Supported 30+ digital promotional visuals and decks during Growth Development Internship Batch 6.",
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
      id: "Video & Live Operation",
      en: "Video & Live Operation",
    },
    items: {
      id: [
        "Produksi live streaming (YouTube Live)",
        "Setup & routing audio-visual",
        "vMix (Basic) & OBS (Basic)",
        "Video editing & pacing",
        "Audio sync & koreksi warna dasar",
        "Format video multi-platform",
        "Troubleshooting real-time",
      ],
      en: [
        "Live stream production (YouTube Live)",
        "Audio-visual setup & routing",
        "vMix (Basic) & OBS (Basic)",
        "Video editing & pacing",
        "Audio sync & basic color",
        "Multi-platform video formatting",
        "Real-time troubleshooting",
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
        "Poster, banner & carousel media sosial",
        "Layout publikasi & cetak",
        "Fotografi dokumentasi acara",
        "Fotografi potret & framing",
        "Photo retouching & koreksi warna",
      ],
      en: [
        "Visual identity & brand guidelines",
        "Posters, banners & social carousels",
        "Digital & print publication layout",
        "Event documentation photography",
        "Portrait photography & framing",
        "Photo retouching & color correction",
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
        "CapCut",
        "YouTube Live",
        "vMix (Basic)",
        "OBS (Basic)",
        "Adobe Photoshop",
        "Canva",
        "Figma",
        "Microsoft Office",
      ],
      en: [
        "CapCut",
        "YouTube Live",
        "vMix (Basic)",
        "OBS (Basic)",
        "Adobe Photoshop",
        "Canva",
        "Figma",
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
      id: "IT Support & Live Stream Operations",
      en: "IT Support & Live Stream Operations",
    },
    summary: {
      id: "Mengelola produksi teknis YouTube live stream secara end-to-end—termasuk routing audio-visual, transisi scene, dan troubleshooting real-time—serta menyunting klip video promosi dan menjaga publikasi konten digital.",
      en: "Directed end-to-end YouTube live stream technical production—including audio-visual routing, scene transitions, and real-time troubleshooting—alongside editing promotional video clips and maintaining digital content publishing.",
    },
    highlight: {
      id: "Live Stream & Video Editing",
      en: "Live Stream & Video Editing",
    },
    type: { id: "Pengalaman Profesional", en: "Professional Experience" },
  },
  {
    id: "himti-uin-jakarta",
    period: "Jul 2025 — Jul 2026",
    company: "Himpunan Mahasiswa Teknik Informatika (HIMTI) UIN Jakarta",
    role: {
      id: "Graphic Designer & Event Photographer",
      en: "Graphic Designer & Event Photographer",
    },
    summary: {
      id: "Memproduksi 75+ aset desain grafis untuk seminar nasional, kompetisi IT, poster, dan carousel media sosial, menyusun HIMTI Brand Guidelines, serta mengambil dan menyunting foto dokumentasi acara.",
      en: "Produced 75+ graphic design assets for national seminars, IT competitions, posters, and social media carousels, authored HIMTI’s Brand Guidelines, and captured/edited event documentation photography.",
    },
    highlight: { id: "75+ aset desain & fotografi", en: "75+ design & photo assets" },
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
