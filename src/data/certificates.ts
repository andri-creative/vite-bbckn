export interface Certificate {
  id: string;
  title: string;
  description: string;
  image: string;
  issuer: string;
  issueDate: string;
  label: string;
  tags: string[];
  status: boolean;
  pinned: boolean;
  category: "Certificate" | "Award" | "Other";
  level: "National" | "International" | "Regional";
}

export const CERTIFICATES: Certificate[] = [
  {
    id: "cert-1",
    title: "AWS Certified Solutions Architect",
    description:
      "Demonstrated advanced expertise in designing distributed systems on the Amazon Web Services (AWS) platform.",
    image:
      "https://images.unsplash.com/photo-1523289217630-0dd16184af8e?auto=format&fit=crop&q=80&w=1000",
    issuer: "Amazon Web Services",
    issueDate: "October 2023",
    label: "Cloud Architecture",
    tags: ["AWS", "Cloud", "Architecture"],
    status: true,
    pinned: true,
    category: "Certificate",
    level: "International",
  },
  {
    id: "cert-2",
    title: "1st Place Winner National Web Design Competition",
    description:
      "Award for the most innovative and accessible web design in the annual competition organized by the Ministry of Communication and Informatics.",
    image:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=1000",
    issuer: "Ministry of Communication & Informatics",
    issueDate: "August 2023",
    label: "Web Design",
    tags: ["UI/UX", "Figma", "Frontend"],
    status: true,
    pinned: true,
    category: "Award",
    level: "National",
  },
  {
    id: "cert-3",
    title: "Google Professional Cloud Developer",
    description:
      "Professional certification for developing and deploying highly scalable applications on Google Cloud Platform.",
    image:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=1000",
    issuer: "Google",
    issueDate: "March 2024",
    label: "GCP Cloud",
    tags: ["GCP", "DevOps", "Kubernetes"],
    status: true,
    pinned: false,
    category: "Certificate",
    level: "International",
  },
  {
    id: "cert-4",
    title: "Meta Front-End Developer Professional",
    description:
      "Intensive certification program covering React.js, advanced UI/UX, and mobile web application development.",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1000",
    issuer: "Meta / Coursera",
    issueDate: "January 2024",
    label: "Frontend",
    tags: ["React", "JavaScript", "Web"],
    status: true,
    pinned: false,
    category: "Certificate",
    level: "International",
  },
  {
    id: "cert-5",
    title: "Best Team Participant Regional Hackathon",
    description:
      "Achieved the title of the team with the most impactful software solution at the regional level.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1000",
    issuer: "Regional Provincial Government",
    issueDate: "November 2023",
    label: "Hackathon",
    tags: ["Hackathon", "Problem Solving", "Teamwork"],
    status: true,
    pinned: false,
    category: "Award",
    level: "Regional",
  },
  {
    id: "cert-6",
    title: "Fullstack Developer Bootcamp Graduate",
    description:
      "Top graduate of an intensive 6-month bootcamp program covering the MERN stack in depth.",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1000",
    issuer: "Tech Academy",
    issueDate: "December 2022",
    label: "Bootcamp",
    tags: ["MERN", "Node.js", "MongoDB"],
    status: true,
    pinned: false,
    category: "Other",
    level: "National",
  },
];

export interface PdfItem {
  id: number;
  slug: string;
  certificateTitle: string;
  issuer: string;
  issueDate: string;
  category: string;
  level: string;
  credentialLabel: string;
  certificateImage: string;
  tagsAndSkills: string[];
  credentialDescription: string;
}

export const pdfItems: PdfItem[] = [
  {
    id: 1,
    slug: "certified-full-stack-web-developer",
    certificateTitle: "Certified Full Stack Web Developer",
    issuer: "StadiTek Academy",
    issueDate: "November 10, 2025",
    category: "Web Development",
    level: "Advanced",
    credentialLabel: "CRED-ST-2025-001",
    certificateImage: "/assets/pdf/pdf-1.pdf",
    tagsAndSkills: ["React", "TypeScript", "Node.js", "REST API", "CSS3"],
    credentialDescription: `
      <p>Official advanced certification for building modern <strong>Full Stack web applications</strong> using React and TypeScript.</p>
      <ul>
        <li>Mastered frontend architecture construction with <strong>React 19 & TypeScript</strong>.</li>
        <li>Optimal RESTful API integration & state management.</li>
      </ul>
    `,
  },
  {
    id: 2,
    slug: "ui-ux-design-professional-specialist",
    certificateTitle: "UI/UX Design Professional Specialist",
    issuer: "Google Career Certificates",
    issueDate: "January 15, 2026",
    category: "Design & UX",
    level: "Professional",
    credentialLabel: "GGL-UX-89234-ID",
    certificateImage: "/assets/pdf/img-3.png",
    tagsAndSkills: [
      "Figma",
      "User Research",
      "Wireframing",
      "Prototyping",
      "Design System",
    ],
    credentialDescription: `
      <p>Professional certification in designing user interfaces based on <em>modern design principles</em> and user needs research.</p>
      <p>Includes building a <strong>Design System</strong>, wireframing, and user experience (UX) research.</p>
    `,
  },
  {
    id: 3,
    slug: "cloud-solutions-architect-associate",
    certificateTitle: "Cloud Solutions Architect Associate",
    issuer: "Amazon Web Services (AWS)",
    issueDate: "February 01, 2026",
    category: "Cloud Infrastructure",
    level: "Intermediate",
    credentialLabel: "AWS-CSA-2026-9901",
    certificateImage: "/assets/pdf/pdf-1.pdf",
    tagsAndSkills: ["AWS S3", "EC2", "Docker", "Kubernetes", "DevOps"],
    credentialDescription: `
      <p>Comprehensive certification for designing secure, distributed, and high-performance <strong>cloud-based application architectures</strong>.</p>
    `,
  },
  {
    id: 4,
    slug: "senior-frontend-engineering-specification",
    certificateTitle: "Senior Frontend Engineering Specification",
    issuer: "Meta Frontend Specialist",
    issueDate: "February 12, 2026",
    category: "Software Engineering",
    level: "Expert",
    credentialLabel: "META-FE-2026-4402",
    certificateImage: "/assets/pdf/pdf-2.pdf",
    tagsAndSkills: [
      "React 19",
      "Next.js",
      "State Management",
      "Performance Optimization",
    ],
    credentialDescription: `
      <p>Advanced certification and specification document in <strong>performance optimization</strong> and large-scale architecture for multi-page web applications.</p>
    `,
  },
];
