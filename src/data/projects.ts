export type ProjectStatus = "Published Demo" | "Live Website" | "In Development";

export type Project = {
  slug: string;
  name: string;
  category: string;
  role?: string;
  status: ProjectStatus;
  description: string;
  overview: string;
  technologies: string[];
  completed: string[];
  planned: string[];
  challenge: string;
  nextSteps: string;
  sourceLabel?: string;
  liveActionLabel?: string;
  previewImage?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  liveUrl: string | null;
  sourceUrl: string | null;
  visual: "cake" | "sun" | "techfair";
};

export const projects: Project[] = [
  {
    slug: "sun-electronics",
    name: "Sun Electronics",
    category: "Electronics business website",
    status: "Live Website",
    description:
      "A website for a local electronics shop, bringing product discovery, store information, and customer contact into one place.",
    overview:
      "Sun Electronics presents a local shop through a product-catalogue interface, practical store details, and direct enquiry options. Its product data is connected to Supabase.",
    technologies: ["Next.js", "React", "TypeScript", "Supabase"],
    completed: [
      "Product-catalogue interface with product search",
      "Store location, hours, and shop information",
      "Direct phone, email, and WhatsApp enquiry links",
    ],
    planned: [],
    challenge:
      "Making product discovery and shop enquiries straightforward while keeping essential local business information easy to find.",
    nextSteps:
      "The catalogue displays published product data when available; visitors can contact the shop to confirm current products and prices.",
    sourceLabel: "GitHub Source",
    previewImage: {
      src: "/projects/sun-electronics-preview.png",
      alt: "Sun Electronics homepage showing the electronics shop's product-focused design and contact options",
      width: 1917,
      height: 918,
    },
    liveUrl: "https://sun-electronics.vercel.app/",
    liveActionLabel: "Visit Website",
    sourceUrl: "https://github.com/yash160209/sun-electronics",
    visual: "sun",
  },
  {
    slug: "cakebloom",
    name: "CakeBloom",
    category: "Bakery storefront demo",
    status: "Published Demo",
    description:
      "A fictional bakery storefront with featured cakes, a photo gallery, and a custom-order form demo.",
    overview:
      "Built as a frontend demo for a fictional online cake business, CakeBloom brings its cake collection, gallery, and bakery information together in one storefront.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    completed: [
      "Featured cake collection and product categories",
      "Cake gallery and bakery story sections",
      "Custom-order form interface (demo only; submissions are not sent)",
    ],
    planned: [],
    challenge:
      "Creating a cohesive storefront that presents cake collections and bakery details clearly across screen sizes.",
    nextSteps:
      "Connect the demo form to a real order workflow if the project is extended.",
    liveUrl: "https://cakebloom-demo.vercel.app/",
    liveActionLabel: "Open Demo",
    sourceUrl: "https://github.com/yash160209/cakebloom-demo",
    visual: "cake",
  },
  {
    slug: "techfair-2027",
    name: "TechFair 2027",
    category: "Technical festival website",
    role: "Solo Developer",
    status: "In Development",
    description:
      "An independent technical-festival website in development, exploring electronics-themed interactive experiences.",
    overview:
      "TechFair 2027 is an independent technical-festival website project. It is still in development, and no public demo is available yet.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React Three Fiber",
      "Three.js",
    ],
    completed: [],
    planned: [],
    challenge:
      "Shaping a clear, approachable website concept for a technical festival while its interactive experiences are still being developed.",
    nextSteps:
      "Continue development and share a public demo when the project is ready to show.",
    liveUrl: null,
    sourceUrl: null,
    visual: "techfair",
  },
];

export const contact = {
  email: "yashmakwana.dev@gmail.com",
  githubUrl: "https://github.com/yash160209",
  instagramUrl: "https://instagram.com/the.unfiltered_yash",
};
