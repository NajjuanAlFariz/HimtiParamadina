export interface NavItem {
  label: string;
  href: string;
  key: "home" | "about" | "events" | "articles" | "programs" | "faqs" | "himtipedia";
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", key: "home" },
  { label: "About Us", href: "/#about", key: "about" },
  { label: "Events", href: "/#events", key: "events" },
  { label: "Articles", href: "/#articles", key: "articles" },
  { label: "Programs", href: "/#programs", key: "programs" },
  { label: "FAQs", href: "/#faqs", key: "faqs" },
  { label: "Himtipedia", href: "/himtipedia", key: "himtipedia" },
];

export const UPCOMING_EVENTS = [
  {
    id: "it-fest-4",
    title: "HIMTI IT Fest Competition 4.0",
    image: "/assets/event-itfest.jpg",
    href: "#programs",
  },
  {
    id: "himti-go",
    title: "HIMTI GO!",
    image: "/assets/event-himtigo.jpg",
    href: "#programs",
  },
];

export const ARTICLES = [
  {
    id: "article-1",
    title: "Title Placeholder",
    meta: "Author Placeholder | Month XX, 20XX",
    href: "#articles",
  },
  {
    id: "article-2",
    title: "Title Placeholder",
    meta: "Author Placeholder | Month XX, 20XX",
    href: "#articles",
  },
  {
    id: "article-3",
    title: "Title Placeholder",
    meta: "Author Placeholder | Month XX, 20XX",
    href: "#articles",
  },
  {
    id: "article-4",
    title: "Title Placeholder",
    meta: "Author Placeholder | Month XX, 20XX",
    href: "#articles",
  },
  {
    id: "article-5",
    title: "Title Placeholder",
    meta: "Author Placeholder | Month XX, 20XX",
    href: "#articles",
  },
];

export const FEATURED_PROGRAMS = [
  {
    id: "prog-itfest",
    title: "HIMTI IT FEST COMPETITION 4.0",
    href: "/himtipedia/profil-organisasi",
  },
  {
    id: "prog-internship",
    title: "HIMTI INTERNSHIP 1.0",
    href: "/himtipedia/profil-organisasi",
  },
  {
    id: "prog-go",
    title: "HIMTI GO 1.0",
    href: "/himtipedia/profil-organisasi",
  },
];

export const PARTNERS = [
  { id: "partner-1", name: "Partner 1", src: "/assets/partner-1.svg", width: 178, height: 92 },
  { id: "partner-2", name: "Partner 2", src: "/assets/partner-2.svg", width: 130, height: 100 },
  { id: "partner-3", name: "Teknik Informatika", src: "/assets/partner-3.svg", width: 240, height: 95 },
  { id: "partner-4", name: "MU", src: "/assets/partner-4.svg", width: 160, height: 160 },
];

export const FAQS = [
  {
    question: "Apa kepanjangan dari HIMTI Paramadina?",
    answer:
      "HIMTI Paramadina merupakan akronim atau kependekan dari Himpunan Mahasiswa Teknik Informatika Universitas Paramadina.",
  },
  {
    question: "Apa nama kabinet HIMTI Paramadina?",
    answer:
      "Setiap kepengurusan memiliki nama kabinet yang berbeda-beda. HIMTI Paramadina Kepengurusan 24/25 memiliki nama kabinet ‘Neocosmic’. Neocosmic memiliki arti alam yang baru, dengan filosofi menciptakan dimensi baru, dengan arah gerak baru, yang berfokus pada riset dan pengembangan.",
  },
  {
    question: "Apakah HIMTI Neocosmic memiliki slogan/tagline?",
    answer:
      "HIMTI Neocosmic memiliki slogan “A Team Like No Other”. Slogan ini memiliki arti bahwa HIMTI Neocosmic akan menjadi tim baru yang berbeda, baik itu dengan HIMTI yang sebelumnya maupun dengan tim/organisasi yang lain.",
  },
  {
    question: "Bagaimana struktur organisasi HIMTI Neocosmic?",
    answer:
      "Susunan struktur organisasi HIMTI Neocosmic terdiri dari seorang Ketua Umum, seorang Wakil Ketua, dan 6 Departemen. Departemen tersebut diantaranya Dept. Administrasi dan Keuangan, Dept. Riset dan Teknologi, Dept. Pendidikan dan Pelatihan, Dept. Kreatif dan Desain, Dept. Media dan Publikasi, Dept. Humas dan Diplomasi.",
  },
  {
    question: "Siapa saja yang boleh menjadi pengurus HIMTI Neocosmic?",
    answer:
      "Siapa saja boleh untuk mendaftarkan dirinya menjadi pengurus HIMTI selama ia adalah mahasiswa Program Studi Teknik Informatika Universitas Paramadina.",
  },
  {
    question: "Apakah bisa menjalin kerja sama dengan HIMTI? Bagaimana Caranya?",
    answer:
      "HIMTI Neocosmic sangat terbuka untuk berbagai bentuk kerja sama. JIka ada ide untuk menjalin kerja sama, kamu dapat menghubungi HIMTI melalui media sosial HIMTI di instagram @himtiparamadina dan tim media akan merespon atau bisa juga melalui email HIMTI di himti@paramadina.ac.id",
  },
  {
    question: "Jika ada pertanyaan terkait HIMTI, bagaimana caranya untuk dapat bertanya?",
    answer:
      "Sama seperti ajakan kerja sama atau yang lainnya, apapaun itu baik bentuknya pertanyaan, ajakan, tawaran, dll. dapat langsung menghubungi HIMTI via media sosial HIMTI di instagram @himtiparamadina atau email di himti@paramadina.ac.id",
  },
];

export const HIMTIPEDIA_CATEGORIES = [
  {
    id: "profil-organisasi",
    title: "Profil Organisasi",
    description:
      "lorem ipsum dolor sit amet lorem ipsum dolor sit amet  lorem ipsum dolor sit amet",
    href: "/himtipedia/profil-organisasi",
  },
  {
    id: "kepengurusan",
    title: "Kepengurusan",
    description:
      "lorem ipsum dolor sit amet lorem ipsum dolor sit amet  lorem ipsum dolor sit amet",
    href: "/himtipedia/kepengurusan",
  },
  {
    id: "program-kerja",
    title: "Program Kerja",
    description:
      "lorem ipsum dolor sit amet lorem ipsum dolor sit amet  lorem ipsum dolor sit amet",
    href: "/#programs",
  },
  {
    id: "kegiatan-acara",
    title: "Kegiatan dan Acara",
    description:
      "lorem ipsum dolor sit amet lorem ipsum dolor sit amet  lorem ipsum dolor sit amet",
    href: "/#events",
  },
  {
    id: "artikel-berita",
    title: "Artikel dan Berita",
    description:
      "lorem ipsum dolor sit amet lorem ipsum dolor sit amet  lorem ipsum dolor sit amet",
    href: "/#articles",
  },
  {
    id: "dokumen-berkas",
    title: "Dokumen dan Berkas",
    description:
      "lorem ipsum dolor sit amet lorem ipsum dolor sit amet  lorem ipsum dolor sit amet",
    href: "/himtipedia/profil-organisasi",
  },
];

export const MANAGEMENT_YEARS = [
  "2024/2025",
  "2023/2024",
  "2022/2023",
  "2021/2022",
  "2020/2021",
  "2019/2020",
  "2018/2019",
  "2017/2018",
  "2016/2017",
  "2015/2016",
];

export const ORG_PROFILE = {
  nama: "Himpunan Mahasiswa Teknik Informatika Universitas Paramadina (HIMTI Paramadina).",
  deskripsi: [
    "HIMTI Paramadina merupakan organisasi kemahasiswaan tingkat jurusan atau program studi, yaitu program studi Teknik Informatika. HIMTI Paramadina dapat dikategorikan sebagai kegiatan ekstrakurikuler mahasiswa jurusan di tingkat perguruan tinggi.",
    "Kegiatan yang dilakukan Himpunan Mahasiswa –khususnya HIMTI– selalu berkaitan dengan konteks keilmuan, penalaran, pengembangan bakat, dan profesionalisme mahasiswa sebelum terjun ke masyarakat.",
  ],
  kabinet:
    "HIMTI Neocosmic - Nama kabinet untuk HIMTI periode 2024/2025 yang terdiri dari dua kata, yaitu ‘Neo’ yang berarti baru dan ‘Cosmic’ merujuk pada kosmos atau alam semesta. Secara terminologi, Neocosmic berarti alam yang baru. Filosofi kami adalah mengukir jejak di lanskap inovasi, menciptakan dimensi baru, dengan arah gerak baru, yang berfokus pada riset dan pengembangan.",
  visi: "Membawa HIMTI Paramadina mencapai banyak prestasi dengan menjadikan himpunan sebagai mikro-kosmik riset dan pengembangan terutama bidang teknologi dan menjadikan himpunan sebagai rumah self improvement untuk upskilling, reskilling, dan newskilling bagi seluruh mahasiswa Teknik Informatika Universitas Paramadina.",
  misi: [
    {
      title: "Peningkatan Fokus Riset dan Pengembangan",
      description:
        "Menggalang semangat anggota HIMTI untuk aktif berkontribusi dalam riset dan pengembangan teknologi informatika melalui proyek-proyek inovatif yang menjadi terobosan minimal di tingkat universitas.",
    },
    {
      title: "Fokus pada Self Improvement",
      description:
        "Menyediakan program-program yang mendukung pengembangan pribadi mahasiswa Teknik Informatika melalui pelatihan, workshop, dan mentoring untuk meningkatkan keterampilan interpersonal, kepemimpinan, dan kreativitas.",
    },
    {
      title: "Pusat Upskilling, Reskilling, dan Newskilling",
      description:
        "Menjadi tempat utama bagi mahasiswa untuk meningkatkan keterampilan teknis dalam bidang teknologi informatika melalui kursus, seminar, dan pelatihan yang relevan dengan kebutuhan industri saat ini.",
    },
    {
      title: "Mendorong Pencapaian Prestasi",
      description:
        "Memberikan dukungan dan fasilitasi yang diperlukan bagi anggota untuk meraih prestasi baik di tingkat lokal maupun nasional dalam berbagai kompetisi dan proyek yang relevan.",
    },
  ],
  tujuanStrategis: [
    "Peningkatan Citra Baik HIMTI Paramadina.",
    "Peningkatan Eksplorasi Riset Berorientasi Produk.",
    "Peningkatan Partisipasi Anggota dalam Kompetisi.",
    "Perbanyak Jumlah Kerjasama dengan Internal maupun Eksternal Kampus.",
    "Peningkatan Keterlibatan Alumni.",
  ],
  struktur: [
    {
      title: "Eksekutif Organisasi",
      description:
        "Sebagai pilar utama kepemimpinan HIMTI, Eksekutif Organisasi, terdiri dari Ketua dan Wakil Ketua, memimpin dan membimbing organisasi menuju pencapaian visi dan misi yang diusung. Mereka berfungsi sebagai representasi HIMTI di berbagai forum dan memastikan koordinasi efektif.",
      fungsi: [
        "Mengarahkan dan mengkoordinasi seluruh kegiatan HIMTI.",
        "Menyelaraskan visi dan misi dengan seluruh anggota dan departemen.",
      ],
      wewenang: [
        "Mengambil keputusan strategis untuk kemajuan HIMTI.",
        "Menetapkan arah dan prioritas organisasi.",
      ],
    },
    {
      title: "Departemen Administrasi dan Keuangan",
      description:
        "Bertanggung jawab atas administrasi harian, rapat, dan keuangan organisasi, memastikan kelancaran operasional dan transparansi keuangan.",
      fungsi: [
        "Mengelola dokumen dan catatan organisasi.",
        "Menyelenggarakan rapat dan mendokumentasikan hasilnya.",
        "Mengelola keuangan dan pembayaran organisasi.",
        "Menyusun dan memelihara arsip organisasi.",
      ],
      wewenang: [
        "Menentukan kebijakan terkait administrasi dan keuangan.",
        "Menentukan alokasi anggaran untuk kegiatan organisasi.",
        "Menetapkan prosedur untuk pengelolaan dokumen dan catatan.",
      ],
    },
    {
      title: "Departemen Riset dan Teknologi",
      description:
        "Menjadi pusat inovasi dan riset, mengelola proyek riset, serta mendorong partisipasi anggota dalam pengembangan teknologi.",
      fungsi: [
        "Mengidentifikasi peluang riset dan proyek teknologi.",
        "Mengelola dan mengkoordinasi proyek riset yang melibatkan anggota HIMTI.",
        "Mengorganisir seminar, konferensi, dan lokakarya riset.",
        "Membangun jaringan kerjasama dengan entitas riset eksternal.",
        "Mendorong dan mendukung partisipasi anggota dalam kompetisi riset dan teknologi.",
      ],
      wewenang: [
        "Menyusun agenda dan arah riset HIMTI.",
        "Menentukan kebijakan terkait proyek riset dan pengembangan teknologi.",
        "Menentukan alokasi anggaran untuk proyek-proyek riset dan teknologi.",
        "Menyusun dan menyampaikan laporan riset ke pihak terkait.",
        "Menentukan strategi untuk memanfaatkan hasil riset secara optimal.",
      ],
    },
    {
      title: "Departemen Pendidikan dan Pelatihan",
      description:
        "Berkomitmen untuk meningkatkan kualitas pendidikan dan pelatihan mahasiswa Teknik Informatika, memastikan pengembangan akademis dan profesional yang optimal.",
      fungsi: [
        "Mengembangkan program pendidikan dan kurikulum HIMTI.",
        "Menyusun dan melaksanakan kursus, seminar, workshop, dan pengabdian kepada masyarakat.",
        "Mendorong kolaborasi dengan lembaga pendidikan dan industri.",
        "Memantau perkembangan akademis anggota HIMTI.",
        "Memberikan dukungan dalam persiapan anggota untuk menghadapi tantangan akademis dan profesional.",
      ],
      wewenang: [
        "Menentukan struktur kurikulum dan materi pendidikan HIMTI.",
        "Mengalokasikan sumber daya untuk kegiatan pendidikan dan pelatihan.",
        "Menyusun kebijakan terkait evaluasi kinerja akademis anggota.",
        "Mengembangkan program mentoring dan bimbingan akademis.",
        "Menentukan strategi untuk memperkuat kerjasama dengan institusi pendidikan dan mitra industri.",
      ],
    },
    {
      title: "Departemen Kreatif dan Desain",
      description:
        "Bertugas merancang identitas visual HIMTI, menciptakan desain grafis kreatif, dan meningkatkan daya tarik acara dan program.",
      fungsi: [
        "Menghasilkan desain visual untuk materi promosi dan dokumentasi acara.",
        "Memberikan inovasi kreatif dalam penyelenggaraan acara dan kegiatan HIMTI.",
        "Membangun identitas visual yang kuat dan konsisten.",
      ],
      wewenang: [
        "Menentukan konsep visual untuk setiap acara HIMTI.",
        "Mengelola dan memutuskan penggunaan aspek kreatif dalam kegiatan organisasi.",
      ],
    },
    {
      title: "Departemen Media dan Publikasi",
      description:
        "Mengelola media sosial, konten situs web, dan publikasi untuk menyampaikan informasi HIMTI secara efektif dan membangun kehadiran digital.",
      fungsi: [
        "Menangani branding, promosi, dan dokumentasi kegiatan HIMTI melalui media sosial, situs web, dan media publikasi lainnya.",
        "Mengelola konten dan jadwal publikasi.",
        "Memastikan kualitas dan konsistensi materi publikasi.",
      ],
      wewenang: [
        "Menetapkan pedoman dan strategi branding HIMTI.",
        "Menentukan konten dan jadwal posting untuk media sosial.",
      ],
    },
    {
      title: "Departemen Humas dan Diplomasi",
      description:
        "Membangun hubungan positif dengan pihak eksternal, menjaga citra organisasi, dan menjalin kerjasama dengan alumni dan mitra industri.",
      fungsi: [
        "Membangun dan menjaga hubungan dengan alumni dan pihak eksternal.",
        "Menangani publikasi positif dan citra HIMTI.",
        "Menjalin kerjasama dengan organisasi dan perusahaan eksternal.",
      ],
      wewenang: [
        "Menetapkan strategi hubungan masyarakat dan diplomasi.",
        "Menentukan kebijakan terkait kerjasama eksternal dan publikasi positif.",
        "Menentukan protokol untuk kunjungan dan pertemuan dengan pihak eksternal.",
      ],
    },
  ],
};

export interface MemberItem {
  role?: string;
  name: string;
  cohort: string;
  email: string;
  phone: string;
}

export interface ManagementDivision {
  id: string;
  title: string;
  defaultOpen?: boolean;
  groups: {
    heading: string;
    members: MemberItem[];
  }[];
}

export const MANAGEMENT_DIVISIONS: ManagementDivision[] = [
  {
    id: "eksekutif",
    title: "Eksekutif",
    defaultOpen: true,
    groups: [
      {
        heading: "Ketua Umum",
        members: [
          {
            name: "Muhamad Adillah Fatih",
            cohort: "Teknik Informatika 2021",
            email: "muhamad.fatih@students.paramadina.ac.id",
            phone: "+62 821 2248 4581",
          },
        ],
      },
      {
        heading: "Wakil Ketua",
        members: [
          {
            name: "Viyrza Azhar Sulthonul Hakim",
            cohort: "Teknik Informatika 2022",
            email: "viyrza.sulthonul@students.paramadina.ac.id",
            phone: "+62 858 8324 5565",
          },
        ],
      },
    ],
  },
  {
    id: "administrasi-keuangan",
    title: "Departemen Administrasi dan Keuangan",
    defaultOpen: true,
    groups: [
      {
        heading: "Bendahara Utama",
        members: [
          {
            name: "Syahla Nadya Putri Syabrina",
            cohort: "Teknik Informatika 2022",
            email: "syahla.putri@students.paramadina.ac.id",
            phone: "+62 812 2849 8548",
          },
        ],
      },
      {
        heading: "Sekretaris Utama",
        members: [
          {
            name: "Firdayanti",
            cohort: "Teknik Informatika 2022",
            email: "firdayanti@students.paramadina.ac.id",
            phone: "+62 882 9207 8042",
          },
        ],
      },
      {
        heading: "Bendahara Anggota",
        members: [
          {
            name: "Pindy Putri Zalsabila",
            cohort: "Teknik Informatika 2022",
            email: "pindy.zalsabila@students.paramadina.ac.id",
            phone: "+62 878 8777 7603",
          },
        ],
      },
      {
        heading: "Sekretaris Anggota",
        members: [
          {
            name: "Syaqilla Maulidia",
            cohort: "Teknik Informatika 2022",
            email: "syaqilla.maulidia@students.paramadina.ac.id",
            phone: "+62 858 9439 5070",
          },
        ],
      },
    ],
  },
  {
    id: "riset-teknologi",
    title: "Departemen Riset dan Teknologi",
    defaultOpen: true,
    groups: [
      {
        heading: "Kepala Departemen",
        members: [
          {
            name: "Nama Lengkap",
            cohort: "Teknik Informatika [Angkatan]",
            email: "email.anggota@students.paramadina.ac.id",
            phone: "+62 8XX XXXX XXXX",
          },
        ],
      },
      {
        heading: "Anggota Departemen",
        members: [
          {
            name: "Nama Lengkap",
            cohort: "Teknik Informatika [Angkatan]",
            email: "email.anggota@students.paramadina.ac.id",
            phone: "+62 8XX XXXX XXXX",
          },
          {
            name: "Nama Lengkap",
            cohort: "Teknik Informatika [Angkatan]",
            email: "email.anggota@students.paramadina.ac.id",
            phone: "+62 8XX XXXX XXXX",
          },
          {
            name: "Nama Lengkap",
            cohort: "Teknik Informatika [Angkatan]",
            email: "email.anggota@students.paramadina.ac.id",
            phone: "+62 8XX XXXX XXXX",
          },
        ],
      },
    ],
  },
  {
    id: "pendidikan-pelatihan",
    title: "Departemen Pendidikan dan Pelatihan",
    defaultOpen: false,
    groups: [
      {
        heading: "Kepala Departemen",
        members: [
          {
            name: "Nama Lengkap",
            cohort: "Teknik Informatika [Angkatan]",
            email: "email.anggota@students.paramadina.ac.id",
            phone: "+62 8XX XXXX XXXX",
          },
        ],
      },
    ],
  },
  {
    id: "kreatif-desain",
    title: "Departemen Kreatif dan Desain",
    defaultOpen: false,
    groups: [
      {
        heading: "Kepala Departemen",
        members: [
          {
            name: "Nama Lengkap",
            cohort: "Teknik Informatika [Angkatan]",
            email: "email.anggota@students.paramadina.ac.id",
            phone: "+62 8XX XXXX XXXX",
          },
        ],
      },
    ],
  },
  {
    id: "media-publikasi",
    title: "Departemen Media dan Publikasi",
    defaultOpen: false,
    groups: [
      {
        heading: "Kepala Departemen",
        members: [
          {
            name: "Nama Lengkap",
            cohort: "Teknik Informatika [Angkatan]",
            email: "email.anggota@students.paramadina.ac.id",
            phone: "+62 8XX XXXX XXXX",
          },
        ],
      },
    ],
  },
  {
    id: "humas-diplomasi",
    title: "Departemen Humas dan Diplomasi",
    defaultOpen: false,
    groups: [
      {
        heading: "Kepala Departemen",
        members: [
          {
            name: "Nama Lengkap",
            cohort: "Teknik Informatika [Angkatan]",
            email: "email.anggota@students.paramadina.ac.id",
            phone: "+62 8XX XXXX XXXX",
          },
        ],
      },
    ],
  },
];
