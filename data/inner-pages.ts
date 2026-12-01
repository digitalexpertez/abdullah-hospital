import {
  Ambulance,
  Activity,
  Baby,
  BedDouble,
  Building2,
  Clock3,
  FlaskConical,
  HeartPulse,
  Microscope,
  Pill,
  ScanLine,
  Siren,
  ShieldPlus,
  Stethoscope,
  Syringe,
  type LucideIcon,
} from "lucide-react";

export type Department = {
  slug: string;
  name: string;
  category: string;
  description: string;
  image: string;
  icon: LucideIcon;
  introduction: string;
  services: string[];
  conditions: string[];
  facilities: string[];
};

const pendingDepartmentDetails =
  "Details to be confirmed by Abdullah Hospital.";

// Editable candidate categories only; confirm department names and offerings before launch.
export const departments: Department[] = [
  {
    slug: "general-medicine",
    name: "General Surgery",
    category: "Consultations",
    description: "General surgical consultations and hospital surgical care.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85",
    icon: Stethoscope,
    introduction: "Abdullah Hospital provides general surgical services as part of its 24×7 hospital care.",
    services: ["General surgical consultation", "Surgical admissions", "Post-operative care"],
    conditions: ["General surgical conditions"],
    facilities: ["Operation Theatre", "General Ward", "Private and deluxe rooms"],
  },
  {
    slug: "womens-health",
    name: "Obstetrics & Gynaecology",
    category: "Family health",
    description: "Women’s and maternity care, including labour-room support.",
    image:
      "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=900&q=85",
    icon: HeartPulse,
    introduction: "Maternity and women’s healthcare is available through the hospital’s obstetrics and gynaecology department.",
    services: ["Obstetric consultation", "Maternity care", "Labour-room support"],
    conditions: ["Women’s health", "Maternity care"],
    facilities: ["Labour Room", "24×7 nursing care", "Private rooms"],
  },
  {
    slug: "child-health",
    name: "Paediatrics",
    category: "Family health",
    description: "Paediatric and newborn support at Abdullah Hospital.",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=85",
    icon: Baby,
    introduction: "The paediatrics department supports children and newborns within the hospital’s 24×7 care setting.",
    services: ["Paediatric consultation", "Newborn support"],
    conditions: ["Child health"],
    facilities: ["NICU", "24×7 nursing care"],
  },
  {
    slug: "cardiology",
    name: "Emergency & Trauma",
    category: "Specialist care",
    description: "24×7 emergency and trauma care with ambulance support.",
    image:
      "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=85",
    icon: Activity,
    introduction: "Emergency and trauma support is available around the clock at Abdullah Hospital.",
    services: ["Emergency assessment", "Trauma support", "Ambulance coordination"],
    conditions: ["Medical emergencies", "Trauma"],
    facilities: ["24×7 emergency", "Ambulance service", "ICU", "Ventilator support"],
  },
  {
    slug: "diagnostics",
    name: "Diagnostics & Laboratory",
    category: "Diagnostics",
    description:
      "Approved department introduction and service details to be added.",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=85",
    icon: Microscope,
    introduction: pendingDepartmentDetails,
    services: [],
    conditions: [],
    facilities: [],
  },
  {
    slug: "surgical-services",
    name: "Surgical Services",
    category: "Specialist care",
    description:
      "Approved department introduction and service details to be added.",
    image:
      "https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=900&q=85",
    icon: Syringe,
    introduction: pendingDepartmentDetails,
    services: [],
    conditions: [],
    facilities: [],
  },
];

export type Doctor = {
  slug: string;
  name: string;
  qualifications: string;
  specialization: string;
  experience?: string;
  image?: string;
  photos?: string[];
  introduction?: string;
  expertise?: string[];
  availability?: string;
};

export const doctors: Doctor[] = [
  {
    slug: "dr-mohd-yunus",
    name: "Dr. Mohd. Yunus",
    qualifications: "Abdullah Hospital",
    specialization: "Hospital Medical Care",
    experience: "Member of the Abdullah Hospital care team",
    image: "/BOSS PHOTO - Dr Mohd Yunus.jpeg",
    photos: ["/BOSS PHOTO - Dr Mohd Yunus.jpeg"],
    introduction:
      "This doctor is part of the clinical team at Abdullah Hospital, providing patient-centred medical care.",
    expertise: [
      "General medical consultations",
      "Hospital patient care",
      "Emergency care support",
    ],
    availability: "24\u00d77 hospital care",
  },
  {
    slug: "dr-harendra",
    name: "Dr. Harendra",
    qualifications: "Abdullah Hospital",
    specialization: "Hospital Medical Care",
    experience: "Member of the Abdullah Hospital care team",
    image: "/Dr-Harendra.jpeg",
    photos: ["/Dr-Harendra.jpeg"],
    introduction:
      "This doctor is part of the clinical team at Abdullah Hospital, providing patient-centred medical care.",
    expertise: [
      "General medical consultations",
      "Hospital patient care",
    ],
    availability: "24×7 hospital care",
  },
  {
    slug: "reshma-parveen",
    name: "Reshma Parveen",
    qualifications: "Abdullah Hospital",
    specialization: "Hospital Medical Care",
    experience: "Member of the Abdullah Hospital care team",
    image: "/reshma-parveen.jpeg",
    photos: ["/reshma-parveen.jpeg"],
    introduction:
      "This team member is part of the clinical team at Abdullah Hospital, providing patient-centred medical care.",
    expertise: [
      "Patient care support",
      "Hospital care services",
    ],
    availability: "24\u00d77 hospital care",
  },
  {
    slug: "dr-sumbul-nida",
    name: "Dr. Sumbul Nida",
    qualifications: "Abdullah Hospital",
    specialization: "Dermatologist",
    experience: "Member of the Abdullah Hospital care team",
    image: "/dr-sumbul-nida.jpeg",
    photos: ["/dr-sumbul-nida.jpeg"],
    introduction:
      "Dr. Sumbul Nida is part of the clinical team at Abdullah Hospital, providing dermatology care to patients.",
    expertise: [
      "Skin and dermatology consultations",
      "Clinical dermatology care",
    ],
  },
];

export const facilityCategories = [
  { name: "Emergency & Trauma Care", icon: Siren, description: "24×7 emergency and trauma support." },
  { name: "ICU", icon: HeartPulse, description: "Intensive care unit with ventilator support." },
  { name: "NICU", icon: Baby, description: "Dedicated newborn intensive care facilities." },
  { name: "Operation Theatre", icon: ShieldPlus, description: "Hospital surgical operation theatre." },
  { name: "Laboratory", icon: FlaskConical, description: "Pathology laboratory and diagnostic services." },
  { name: "Radiology", icon: ScanLine, description: "X-ray and ultrasound facilities." },
  { name: "Pharmacy", icon: Pill, description: "Hospital pharmacy support." },
  { name: "Ambulance", icon: Ambulance, description: "24×7 ambulance service." },
  { name: "Inpatient Services", icon: BedDouble, description: "General ward, private rooms and deluxe rooms." },
  { name: "Outpatient Services", icon: Stethoscope, description: "General and specialist consultations." },
  { name: "Patient facilities", icon: Building2, description: "Labour room, parking and waiting area." },
  { name: "Hours & access", icon: Clock3, description: "Open 24×7, including emergency nursing care." },
].map(({ name, icon, description }) => ({
  name,
  description,
  icon,
  confirmed: true,
}));

export type GalleryImage = {
  src: string;
  alt: string;
  category: string;
  caption: string;
};

export const galleryImages: GalleryImage[] = [
  {
    src: "/exterior/abdullah-hospital-bhoor-bulandshahr-hospitals-3xswredwew.jpg",
    alt: "Abdullah Hospital illuminated exterior",
    category: "Exterior",
    caption: "Hospital exterior",
  },
  {
    src: "/exterior/abdullah-hospital-bhoor-bulandshahr-hospitals-fifvwkekln.jpg",
    alt: "Abdullah Hospital front elevation",
    category: "Exterior",
    caption: "Hospital front elevation",
  },
  {
    src: "/exterior/abdullah-hospital-bhoor-bulandshahr-hospitals-cs1n7w2tk6.jpg",
    alt: "Abdullah Hospital evening exterior",
    category: "Exterior",
    caption: "Hospital evening exterior",
  },
  {
    src: "/exterior/abdullah-hospital-bhoor-bulandshahr-hospitals-0iyy34e7i4.jpg",
    alt: "Abdullah Hospital entrance exterior",
    category: "Exterior",
    caption: "Hospital entrance",
  },
  {
    src: "/interior/abdullah-hospital-bhoor-bulandshahr-hospitals-a7abfgea7k.jpg",
    alt: "Abdullah Hospital reception and waiting area",
    category: "Interior",
    caption: "Reception and waiting area",
  },
  {
    src: "/interior/abdullah-hospital-bhoor-bulandshahr-hospitals-lu8uy3r07u.jpg",
    alt: "Abdullah Hospital OPD reception",
    category: "Interior",
    caption: "OPD reception",
  },
  {
    src: "/interior/abdullah-hospital-bhoor-bulandshahr-hospitals-ls8upjxwaa.jpg",
    alt: "Abdullah Hospital consultation room",
    category: "Interior",
    caption: "Consultation room",
  },
  {
    src: "/interior/abdullah-hospital-bhoor-bulandshahr-hospitals-z3zqjo41rs.jpg",
    alt: "Abdullah Hospital doctor consultation area",
    category: "Interior",
    caption: "Doctor consultation area",
  },
  {
    src: "/interior/abdullah-hospital-bhoor-bulandshahr-24-hours-dentists-ullyy6tkqw.jpg",
    alt: "NICU and dialysis unit entrance",
    category: "Interior",
    caption: "NICU and dialysis unit",
  },
  {
    src: "/interior/abdullah-hospital-bhoor-bulandshahr-24-hours-dentists-gjxukm9vyj.jpg",
    alt: "Abdullah Hospital operation theatre",
    category: "Interior",
    caption: "Operation Theatre",
  },
  {
    src: "/interior/abdullah-hospital-bhoor-bulandshahr-24-hours-dentists-1hnpvgit1n.jpg",
    alt: "Abdullah Hospital operation theatre entrance",
    category: "Interior",
    caption: "Operation theatre entrance",
  },
  {
    src: "/interior/abdullah-hospital-bhoor-bulandshahr-24-hours-dentists-1gfunf3ejz.jpg",
    alt: "Abdullah Hospital general ward",
    category: "Interior",
    caption: "General Ward",
  },
];
