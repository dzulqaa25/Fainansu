import type { SVGProps } from "react";

/**
 * Koleksi ikon & ilustrasi vektor minimalis bergaya Jepang (Wabi-Sabi / Kyoto Editorial).
 * Garis monoline halus (stroke 1.4) dengan aksen duotone tipis (13% opacity), bebas emoji.
 */
function Svg({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

type P = SVGProps<SVGSVGElement>;

// =====================================================================
// Navigasi & UI Utama (Nuansa Arsitektur Jepang)
// =====================================================================

/** Rumah tradisional Jepang (Machiya) dengan atap melengkung halus & tirai Noren */
export const IconHome = (p: P) => (
  <Svg {...p}>
    <path d="M3.5 11.5c3.2-1.5 6-3.8 8.5-6.5 2.5 2.7 5.3 5 8.5 6.5" />
    <path d="M6.5 10.5V19h11v-8.5" />
    <path d="M10 19v-5h4v5" fill="currentColor" fillOpacity={0.14} />
    <path d="M12 14v2.5" />
  </Svg>
);

/** Buku kas jahit tradisional Jepang (Chōbo / Watoji) */
export const IconList = (p: P) => (
  <Svg {...p}>
    <rect x="4.5" y="4" width="15" height="16" rx="2" fill="currentColor" fillOpacity={0.08} />
    <path d="M8 4v16M4.5 8H8M4.5 12H8M4.5 16H8" />
    <path d="M11 9h5.5M11 12.5h5.5M11 16h3.5" />
  </Svg>
);

/** Jendela bundar Zen (Marumado) terbagi proporsi anggaran */
export const IconChart = (p: P) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8" fill="currentColor" fillOpacity={0.08} />
    <path d="M12 4a8 8 0 0 1 8 8h-8V4Z" fill="currentColor" fillOpacity={0.2} />
    <circle cx="12" cy="12" r="8" />
  </Svg>
);

/** Gerbang Torii (鳥居) minimalis untuk simbol tujuan & simpanan */
export const IconArch = (p: P) => (
  <Svg {...p}>
    <path d="M3.5 6.2c5.5 1.1 11.5 1.1 17 0" />
    <path d="M5.5 10h13" />
    <path d="M8 6.8V20M16 6.8V20" />
    <rect x="8" y="6.8" width="8" height="3.2" fill="currentColor" fillOpacity={0.13} stroke="none" />
    <path d="M12 6.8V10" />
  </Svg>
);

export const IconPlus = (p: P) => (
  <Svg {...p}>
    <path d="M12 5.5v13M5.5 12h13" />
  </Svg>
);

export const IconX = (p: P) => (
  <Svg {...p}>
    <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
  </Svg>
);

export const IconTrash = (p: P) => (
  <Svg {...p}>
    <path d="M4.5 7h15M9.5 11v5.5M14.5 11v5.5M6.5 7l.8 12h9.4l.8-12M9.5 7V4.5h5V7" />
  </Svg>
);

export const IconChevron = (p: P) => (
  <Svg {...p}>
    <path d="m9.5 6.5 5.5 5.5-5.5 5.5" />
  </Svg>
);

export const IconChevronLeft = (p: P) => (
  <Svg {...p}>
    <path d="m14.5 6.5-5.5 5.5 5.5 5.5" />
  </Svg>
);

export const IconSparkle = (p: P) => (
  <Svg {...p}>
    <path
      d="M12 3.5c.55 3.9 2.6 5.95 6.5 6.5-3.9.55-5.95 2.6-6.5 6.5-.55-3.9-2.6-5.95-6.5-6.5 3.9-.55 5.95-2.6 6.5-6.5Z"
      fill="currentColor"
      fillOpacity={0.15}
    />
  </Svg>
);

export const IconSearch = (p: P) => (
  <Svg {...p}>
    <circle cx="11" cy="11" r="6" />
    <path d="m19.5 19.5-4-4" />
  </Svg>
);

export const IconShare = (p: P) => (
  <Svg {...p}>
    <path d="M12 3.5v11M8.5 7 12 3.5 15.5 7" />
    <path d="M6 11.5v8h12v-8" />
  </Svg>
);

export const IconShortcut = (p: P) => (
  <Svg {...p}>
    <path d="M13 3 5 13.5h6.2L10.5 21 19 10.5h-6.2L13 3Z" fill="currentColor" fillOpacity={0.14} />
  </Svg>
);

export const IconCheck = (p: P) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity={0.12} />
    <path d="m8.5 12.2 2.3 2.3 4.8-5" />
  </Svg>
);

export const IconTransfer = (p: P) => (
  <Svg {...p}>
    <path d="M5 9h13l-3-3M19 15H6l3 3" />
  </Svg>
);

// =====================================================================
// Ikon Dompet (Cash vs Digital)
// =====================================================================

/** Lembaran Yen / Uang Tunai minimalis */
export const IconCash = (p: P) => (
  <Svg {...p}>
    <rect x="3.5" y="6.5" width="17" height="11" rx="2" fill="currentColor" fillOpacity={0.12} />
    <circle cx="12" cy="12" r="2.3" />
    <path d="M6.5 9.5h.01M17.5 14.5h.01" />
  </Svg>
);

/** Kartu IC / Suica / Saldo Digital */
export const IconDigital = (p: P) => (
  <Svg {...p}>
    <rect x="3.5" y="6" width="17" height="12" rx="2.2" fill="currentColor" fillOpacity={0.12} />
    <path d="M3.5 10h17" />
    <rect x="6.5" y="13" width="3.5" height="2" rx="0.4" />
  </Svg>
);

// =====================================================================
// Ilustrasi Kategori Transaksi (Gaya Sketsa Minimalis Jepang)
// =====================================================================

/** Makan & Minum: Mangkuk Donburi / Ramen dengan sepasang sumpit (Hashi) */
const CatMakan = (p: P) => (
  <Svg {...p}>
    <path d="M4.5 11.5h15a7.5 7.5 0 0 1-15 0Z" fill="currentColor" fillOpacity={0.14} />
    <path d="M9 19h6" />
    <path d="M6 8.2 19 6.2M6 9.6h13" />
  </Svg>
);

/** Transportasi: Siluet moncong kereta cepat Shinkansen */
const CatTransport = (p: P) => (
  <Svg {...p}>
    <path
      d="M4 16h15.5c.6 0 1-.5.8-1.1-.9-2.8-4.2-5.4-8.8-5.4H4V16Z"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M11.5 12h4.2M4 13.5h4.5" />
    <path d="M3.5 18.5h17" />
  </Svg>
);

/** Belanja: Tas kain ikat tradisional Jepang (Furoshiki / Azuma Bukuro) */
const CatBelanja = (p: P) => (
  <Svg {...p}>
    <path
      d="M6.5 11c0-2 2-3.5 5.5-3.5S17.5 9 17.5 11l1 6.5a2 2 0 0 1-2 2.3h-9a2 2 0 0 1-2-2.3L6.5 11Z"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M9.5 7.5 12 5l2.5 2.5M9 5.2l3 2.3 3-2.3" />
  </Svg>
);

/** Tagihan & Utilitas: Lentera kertas Jepang (Chōchin) */
const CatTagihan = (p: P) => (
  <Svg {...p}>
    <ellipse cx="12" cy="12" rx="5.5" ry="6.2" fill="currentColor" fillOpacity={0.14} />
    <path d="M9.5 5.8h5M9.5 18.2h5M12 3.8v2M12 18.2v2.2" />
    <path d="M6.7 10.2h10.6M6.7 13.8h10.6" />
  </Svg>
);

/** Hiburan: Kipas lipat Jepang (Sensu) */
const CatHiburan = (p: P) => (
  <Svg {...p}>
    <path
      d="M12 18.5 4.2 10.8a11 11 0 0 1 15.6 0L12 18.5Z"
      fill="currentColor"
      fillOpacity={0.14}
    />
    <path d="M12 18.5V7.5M12 18.5 8 8.3M12 18.5l4-10.2" />
  </Svg>
);

/** Kesehatan: Cangkir teh herbal Yunomi & daun obat */
const CatKesehatan = (p: P) => (
  <Svg {...p}>
    <path d="M7 9.5h10l-.8 7.5a3.5 3.5 0 0 1-3.5 3h-1.4a3.5 3.5 0 0 1-3.5-3L7 9.5Z" fill="currentColor" fillOpacity={0.13} />
    <path d="M12 4.5c2.2 0 3.5 1.3 3.5 3.2-1.9 0-3.5-1.1-3.5-3.2Z" />
    <path d="M12 12.5v4M10 14.5h4" />
  </Svg>
);

/** Pendidikan: Gulungan & buku lipat Jepang (Orihon) */
const CatPendidikan = (p: P) => (
  <Svg {...p}>
    <path
      d="M12 6.8c-2.2-1.1-5-1.1-7.5-.4v11c2.5-.7 5.3-.7 7.5.4 2.2-1.1 5-1.1 7.5-.4v-11c-2.5-.7-5.3-.7-7.5.4Z"
      fill="currentColor"
      fillOpacity={0.13}
    />
    <path d="M12 6.8v11" />
  </Svg>
);

/** Uang Jajan / Pemasukan: Koin klasik Jepang berlubang persegi (Kan'ei Tsūhō) */
const CatUangJajan = (p: P) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="7.8" fill="currentColor" fillOpacity={0.13} />
    <rect x="9.6" y="9.6" width="4.8" height="4.8" rx="0.6" fill="var(--card)" />
  </Svg>
);

/** Lainnya: Lambang Kamon empat kelopak (Shippō) */
const CatLainnya = (p: P) => (
  <Svg {...p}>
    <path
      d="M12 4.5 13.8 10.2 19.5 12l-5.7 1.8L12 19.5l-1.8-5.7L4.5 12l5.7-1.8L12 4.5Z"
      fill="currentColor"
      fillOpacity={0.14}
    />
  </Svg>
);

export function CategoryIcon({ id, ...props }: P & { id: string }) {
  switch (id) {
    case "makan":
      return <CatMakan {...props} />;
    case "transportasi":
      return <CatTransport {...props} />;
    case "belanja":
      return <CatBelanja {...props} />;
    case "tagihan":
      return <CatTagihan {...props} />;
    case "hiburan":
      return <CatHiburan {...props} />;
    case "kesehatan":
      return <CatKesehatan {...props} />;
    case "pendidikan":
      return <CatPendidikan {...props} />;
    case "uang_jajan":
      return <CatUangJajan {...props} />;
    default:
      return <CatLainnya {...props} />;
  }
}

// =====================================================================
// Ilustrasi Target Tabungan (Savings Goals) — Nuansa Jepang, Bebas Emoji
// =====================================================================

export const GOAL_ICONS = [
  { id: "travel", label: "Perjalanan" },
  { id: "shield", label: "Darurat" },
  { id: "device", label: "Gadget" },
  { id: "study", label: "Kuliah" },
  { id: "vespa", label: "Kendaraan" },
  { id: "home", label: "Hunian" },
  { id: "music", label: "Hobi" },
  { id: "vault", label: "Simpanan" },
] as const;

export function GoalIcon({ name, ...props }: P & { name: string }) {
  switch (name) {
    /** Gunung Fuji (富士山) dengan puncak bersalju */
    case "travel":
    case "🏝️":
    case "✈️":
      return (
        <Svg {...props}>
          <path d="M3.5 18.5 9.8 7.5h4.4l6.3 11H3.5Z" fill="currentColor" fillOpacity={0.13} />
          <path d="m8.2 10.4 2.1 1.4 1.7-1.2 1.7 1.2 2.1-1.4" />
          <path d="M2.5 18.5h19" />
        </Svg>
      );
    /** Kantong jimat pelindung Jepang (Omamori) */
    case "shield":
    case "🛡️":
      return (
        <Svg {...props}>
          <path d="M9.2 5.5h5.6L17.5 9v10a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V9l2.7-3.5Z" fill="currentColor" fillOpacity={0.13} />
          <path d="M12 3.5v4.5M10 8h4" />
          <rect x="10.2" y="11.2" width="3.6" height="5.5" rx="0.5" />
        </Svg>
      );
    case "device":
    case "💻":
    case "📱":
      return (
        <Svg {...props}>
          <rect x="4.5" y="5.5" width="15" height="10.5" rx="1.8" fill="currentColor" fillOpacity={0.14} />
          <path d="M3 18.5h18" />
        </Svg>
      );
    case "study":
    case "🎓":
      return <CatPendidikan {...props} />;
    case "vespa":
    case "🛵":
      return <CatTransport {...props} />;
    case "home":
      return <IconHome {...props} />;
    case "music":
    case "🎸":
      return <CatHiburan {...props} />;
    default:
      return <IconArch {...props} />;
  }
}
