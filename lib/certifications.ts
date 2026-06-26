export type Certification = {
  name: string;
  issuer: string;
  date: string;
  grade?: string;
  image: string;
  verifyUrl?: string;
};

export const certifications: Certification[] = [
  {
    name: "Geo-data Sharing & Cyber Security",
    issuer: "IIRS/ISRO, Govt. of India",
    date: "Dec 2024",
    grade: "Grade A+",
    image: "/certificates/cert-1.png",
    verifyUrl: "https://certificate.iirs.gov.in",
  },
  {
    name: "Method of Space Science Research",
    issuer: "IIRS/ISRO, Govt. of India",
    date: "May 2025",
    grade: "Grade A+ · 100% attendance",
    image: "/certificates/cert-2.png",
    verifyUrl: "https://certificate.iirs.gov.in",
  },
  {
    name: "Python for Data Science, AI & Development",
    issuer: "IBM · Coursera",
    date: "May 2025",
    image: "/certificates/cert-3.png",
    verifyUrl: "https://coursera.org/verify/AB5IWIXYJC07",
  },
  {
    name: "Back-End Apps with Node.js and Express",
    issuer: "IBM · Coursera",
    date: "Dec 2024",
    image: "/certificates/cert-4.png",
    verifyUrl: "https://coursera.org/verify/4BEX9VPRKEV6",
  },
  {
    name: "Graphic Design",
    issuer: "Adobe · Coursera",
    date: "Dec 2025",
    image: "/certificates/cert-5.png",
    verifyUrl: "https://coursera.org/verify/1A3KBIR48V7J",
  },
  {
    name: "AI & Machine Learning Industrial Training",
    issuer: "CTTC Bhubaneswar",
    date: "Jun 2025",
    image: "/certificates/cert-6.png",
  },
];
