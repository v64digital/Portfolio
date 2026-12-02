

import chatbotIcon from "@/assets/chatbot.png";



const photo = "/v64-photo.png";

export interface ProjectAsset {
  src: string;
  alt: string;
  aspectRatio: string;
}

const cv = "/Mr-Damilare-Cv.pdf";

export const ASSETS = {
  chatbot: {
    icon: chatbotIcon,
    alt: "JARVIS — Mr Damilare's portfolio assistant",
  },
  profile: {
    photo,
    photoUrl: photo,
    alt: "V64 Digital — Mr Damilare, Senior Web Developer",
    signature: "/images/v64-signature.svg",
    signatureTransparent: "/images/v64-signature.svg",
  },
  schoolLogo: "/logos/osun-state-college-of-technology.jpg",
  v64Logo: "/images/v64-digital.png",
  projects: {
    tiling: { src: "/projects/tiling-1.jpg", alt: "Tiling service website", aspectRatio: "16/10" },
    roofing: { src: "/projects/roofing-1.jpg", alt: "Roofing service website", aspectRatio: "16/10" },
    electrical: {
      src: "/projects/electrical-1.jpg",
      alt: "Electrical service website",
      aspectRatio: "16/10",
    },
    plumbing: {
      src: "/projects/plumbing-1.jpg",
      alt: "Plumbing service website",
      aspectRatio: "16/10",
    },
    landscape: {
      src: "/projects/landscape-1.jpg",
      alt: "Landscape service website",
      aspectRatio: "16/10",
    },
    cleaning: {
      src: "/projects/cleaning-1.jpg",
      alt: "Cleaning service website",
      aspectRatio: "16/10",
    },
    catering: {
      src: "/projects/catering-1.jpg",
      alt: "Catering service website",
      aspectRatio: "16/10",
    },
    carpenters: {
      src: "/projects/carpenters-1.jpg",
      alt: "Carpenters service website",
      aspectRatio: "16/10",
    },
    builders: {
      src: "/projects/builders-1.jpg",
      alt: "Builders service website",
      aspectRatio: "16/10",
    },
  },
  documents: {
    cv,
  },
} as const;
