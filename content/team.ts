// Company page people (plan 7.3-7.5). Bios and credentials are the plan's wording.
// LinkedIn URLs come from the old site (SaaviGenAI confirmed they are unchanged).
// Photos: public/images/team/*.webp, made by `npm run images` (scripts/optimize-images.mjs).

export type Person = {
  id: string; // also the #anchor on /company/, e.g. /company/#nanda-kumar
  name: string;
  role?: string;
  subtitle?: string;
  bio?: string;
  photo: string;
  linkedin: string;
};

export const founder: Person & { credentialsLine?: string } = {
  id: "nanda-kumar",
  name: "Nanda Kumar",
  role: "Founder & CEO",
  bio: "Nanda has 23 years of enterprise experience across Cisco, HPE and Aruba Networks, spanning engineering, security architecture, enterprise AI adoption and LLM security. He has designed and operated real systems at scale, and brings that experience to SaaviAIDR.",
  photo: "/images/team/nanda-kumar.webp",
  linkedin: "https://www.linkedin.com/in/nandakumar80/",
};

export const advisor: Person & { credentials: string[]; experience: string } = {
  id: "jamuna-swamy",
  name: "Jamuna Swamy",
  role: "Senior Advisor & Mentor",
  experience: "43+ years in governance, risk and compliance",
  credentials: ["CISA", "PMP", "ISO 27001 Lead Auditor", "ISACA"],
  bio: "Jamuna has more than 43 years of experience in governance, risk and compliance, information security and IT management. She served as Chief Information Security Officer at Hexaware Technologies and is an active contributor to the ISACA community. She guides SaaviGenAI's security and governance approach.",
  // [TO SUPPLY] the source photo is only 193x193px; replace with a larger headshot.
  photo: "/images/team/jamuna-swamy.webp",
  linkedin: "https://www.linkedin.com/in/jamuna-swamy-27a5a46/",
};

export const leadership: Person[] = [
  {
    id: "dr-chinmay-hegde",
    name: "Dr. Chinmay Hegde (H.C.)",
    role: "Senior Advisor & Mentor",
    subtitle: "Co-Founder, CEO & Managing Director, Astrikos AI",
    bio: "A seasoned technology leader and entrepreneur with 23+ years of experience across Artificial Intelligence, Cybersecurity, enterprise product development and business strategy. His professional journey includes developing products for global technology companies such as Apple, McAfee, Symantec and Cisco.\n\nHe leads Astrikos AI, a centralized intelligence platform that leverages IT and OT data convergence to transform smart cities, data centers and manufacturing facilities through AI-driven operational intelligence, efficiency and sustainability.\n\nAs a mentor at Atal Innovation Mission and SaaviGenAI, he brings extensive expertise in technology innovation, entrepreneurship, strategic business growth and scaling AI-powered enterprise solutions.",
    photo: "/images/team/dr-chinmay-hegde.webp",
    linkedin: "https://www.linkedin.com/in/chinmayth/",
  },
  {
    id: "leepsa-sahu",
    name: "Leepsa Sahu",
    role: "Director Business Development & Strategic Partnerships",
    bio: "Leepsa leads enterprise business development and strategic partnerships at SaaviGenAI. She works with customers and technology partners to help enterprises see how AI is used across their organisations, investigate risky activity and strengthen AI governance.\n\nShe brings 25+ years of experience in enterprise technology delivery, programme management and client engagement, including roles at Wipro and Infosys. Her work spans telecom, banking and financial services across India, Canada and UK.",
    photo: "/images/team/leepsa-sahu.webp",
    linkedin: "https://www.linkedin.com/in/leepsa-sahu-27472011a/",
  },
  {
    id: "deepak-chakravarthy",
    name: "Deepak Chakravarthy",
    role: "Creative Technology Strategist",
    bio: "Deepak Chakravarthy brings over 25+ years of experience in technology, spanning web development, software architecture, platform engineering and technology consulting. His expertise includes WordPress development, custom software solutions, complex system integrations, digital platform architecture and emerging AI technologies.",
    photo: "/images/team/deepak-chakravarthy.webp",
    linkedin: "https://www.linkedin.com/in/macrodreams/",
  },
];

export const foundingMembers: Person[] = [
  { id: "aamir-hamza", name: "Aamir Hamza", photo: "/images/team/aamir-hamza.webp", linkedin: "https://www.linkedin.com/in/aamir-hamza-tabani/" },
  { id: "atharv-chouhan", name: "Atharv Chouhan", photo: "/images/team/atharv-chouhan.webp", linkedin: "https://www.linkedin.com/in/atharv-chouhan-94a074384" },
  { id: "deeksha-n", name: "Deeksha N", photo: "/images/team/deeksha-n.webp", linkedin: "https://www.linkedin.com/in/deeksha-n-033500249/" },
  { id: "thejaswani", name: "Thejaswani", photo: "/images/team/thejaswani.webp", linkedin: "https://www.linkedin.com/in/thejaswani2607" },
  { id: "tulasi-patil", name: "Tulasi Patil", photo: "/images/team/tulasi-patil.webp", linkedin: "https://www.linkedin.com/in/tulasi-patil-728216441" },
  { id: "yasar-ameen", name: "Yasar Ameen H N", photo: "/images/team/yasar-ameen.webp", linkedin: "https://www.linkedin.com/in/yasar-ameen-965385201" },
];

// Article authors (plan 6 author box). Keys match `author:` in content/insights/*.md.
export const authors: Record<string, { name: string; role?: string; bio?: string; photo?: string; linkedin: string; companyAnchor?: string }> = {
  "nanda-kumar": {
    name: "Nanda Kumar",
    role: "Founder & CEO, SaaviGenAI",
    bio: "23 years of enterprise experience across Cisco, HPE and Aruba Networks, spanning security architecture, enterprise AI adoption and LLM security.",
    photo: founder.photo,
    linkedin: founder.linkedin,
    companyAnchor: "/company/#nanda-kumar",
  },
  saavigenai: {
    name: "SaaviGenAI",
    linkedin: "https://www.linkedin.com/company/saavigenai",
    companyAnchor: "/company/",
  },
};
