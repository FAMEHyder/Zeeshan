import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "nephroscan-ai",
    title: "NephroScan AI — Deep Learning Framework",
    category: "Deep Learning & Healthcare AI",
    description:
      "A clinical-grade kidney stone detection and sizing framework developed at University of Baltistan with RHQ Hospital Skardu. Integrates MobileNetV3 gatekeeping, YOLOv11 localization, Meta SAM zero-shot segmentation, and sub-millimeter caliper measurement on CT scans.",
    url: "https://ksd-ten.vercel.app",
    image: "/images/projects/nephroscan.png",
    tags: ["YOLOv11", "Meta SAM", "Deep Learning", "Next.js", "Computer Vision", "Healthcare AI"],
    featured: true,
    status: "Live Web App",
    allowsIframe: true,
  },
  {
    id: "shiaquraninstitute",
    title: "Shia Quran Institute",
    category: "EdTech & E-Learning Platform",
    description:
      "A complete online Quran education institution providing 1-on-1 personalized lessons, qualified male and female tutors, structured Islamic courses, student enrollment management, and interactive virtual classrooms.",
    url: "https://shiaquranacedamy.vercel.app",
    image: "/images/projects/shiaquraninstitute.png",
    tags: ["React", "Next.js", "Node.js", "Tailwind CSS", "REST APIs", "Vercel"],
    featured: true,
    status: "Live Production",
    allowsIframe: false,
  },
  {
    id: "smindruk",
    title: "Smindruk — Social Media Management",
    category: "SaaS & Digital Marketing Suite",
    description:
      "Modern all-in-one social media publishing and management platform designed to schedule campaigns, manage multi-channel social presences, track audience growth, and simplify content workflows.",
    url: "https://smindruk.vercel.app",
    image: "/images/projects/smindruk.png",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Social Media APIs", "Framer Motion"],
    featured: true,
    status: "Live Web App",
    allowsIframe: true,
  },
  {
    id: "dashboard-smindruk",
    title: "Smindruk Admin & Analytics Dashboard",
    category: "Admin Backoffice & Analytics Portal",
    description:
      "Enterprise-grade administrative console with real-time analytics graphs, user permission controls, account monitoring, multi-tenant workspace oversight, and performance telemetry.",
    url: "https://dashboard-smindruk.vercel.app",
    image: "/images/projects/dashboard-smindruk.png",
    tags: ["Next.js", "React", "TypeScript", "Charts & Telemetry", "Data Analytics", "Tailwind CSS"],
    featured: true,
    status: "Live Dashboard",
    allowsIframe: true,
  },
  {
    id: "smindruk-shop",
    title: "ShopHub — Multi-Vendor Marketplace & POS",
    category: "Multi-Vendor E-Commerce & POS",
    description:
      "Amazon-style multi-vendor e-commerce marketplace where every registered store sells online and runs its own branded POS terminal. Includes product search, cart, wishlist, order tracking, shop onboarding, and a super admin panel.",
    url: "https://smindruk-shop.vercel.app",
    image: "/images/projects/smindruk-shop.png",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Multi-Vendor POS", "E-Commerce"],
    featured: true,
    status: "Live Web App",
    allowsIframe: true,
  },
  {
    id: "iyef-frontend",
    title: "IYEF — Iqra Youth Educational Foundation",
    category: "EdTech & Community Portal",
    description:
      "Official digital platform for Iqra Youth Educational Foundation in Roundu, Skardu, empowering students across Gilgit-Baltistan with online Pre-Board exam registration, fee receipt verification, digital marksheets, and notice boards.",
    url: "https://iyef-frontend.vercel.app",
    image: "/images/projects/iyef-frontend.png",
    tags: ["React", "Vite", "Material UI", "React Router", "Axios", "Vercel"],
    featured: true,
    status: "Live Production",
    allowsIframe: true,
  },
];
