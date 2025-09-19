import { 
  NavigationLink, 
  Service, 
  WhatWeDoService, 
  UpcomingProject, 
  TeamMember, 
  Partner, 
  FooterData, 
  SocialLink 
} from '@/types';

// Navigation Links
export const navigationLinks: NavigationLink[] = [
  { href: "#home", label: "Home" },
  { href: "#who-we-are", label: "Who we are" },
  { href: "#what-we-do", label: "What we do" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" }
];

// Services Data
export const services: Service[] = [
  {
    id: 1,
    title: "Tech-dev Managed Services",
    description: "Boost online sales with custom e-commerce platforms and marketing automation solutions that scale with your business."
  },
  {
    id: 2,
    title: "mobile development",
    description: "Native and cross-platform mobile applications that deliver exceptional user experiences across iOS and Android platforms."
  },
  {
    id: 3,
    title: "web development",
    description: "We create world-class web applications that are fast, secure, and scalable. Our team uses the latest technologies to build custom solutions."
  }
];

// What We Do Services
export const whatWeDoServices: WhatWeDoService[] = [
  {
    number: "01",
    title: "Web Development",
    description: "Creating responsive and dynamic websites that drive business growth and user engagement."
  },
  {
    number: "02", 
    title: "Mobile Apps",
    description: "Building native and cross-platform mobile applications for iOS and Android platforms."
  },
  {
    number: "03",
    title: "UI/UX Design", 
    description: "Designing intuitive user interfaces and experiences that delight users and achieve business goals."
  },
  {
    number: "04",
    title: "Digital Marketing",
    description: "Comprehensive digital marketing strategies to boost your online presence and reach target audiences."
  }
];

// Upcoming Projects
export const upcomingProjects: UpcomingProject[] = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "Modern online marketplace",
    status: "In Development",
    progress: 75
  },
  {
    id: 2,
    title: "Mobile Banking App",
    description: "Secure financial application",
    status: "Design Phase",
    progress: 45
  },
  {
    id: 3,
    title: "Healthcare Portal",
    description: "Patient management system",
    status: "Planning",
    progress: 20
  }
];

// Team Members
export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Lead Developer",
    image: "/team1.png",
    rating: 5,
    experience: "5+ years"
  },
  {
    id: 2,
    name: "Mike Chen",
    role: "UI/UX Designer",
    image: "/team2.png",
    rating: 5,
    experience: "4+ years"
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Project Manager",
    image: "/team3.png",
    rating: 4,
    experience: "6+ years"
  }
];

// Partners
export const partners: Partner[] = [
  { id: 1, name: "Microsoft", logo: "/microsoft.png" },
  { id: 2, name: "Google", logo: "/google.png" },
  { id: 3, name: "Amazon", logo: "/amazon.png" },
  { id: 4, name: "Apple", logo: "/apple.png" },
  { id: 5, name: "Meta", logo: "/meta.png" },
  { id: 6, name: "Netflix", logo: "/netflix.png" }
];

// Footer Data
export const footerData: FooterData = {
  product: [
    "Diam orci",
    "Mi feugiat", 
    "Netus fermentum",
    "Suspendisse viverra",
    "Id dolor",
    "Erat mattis"
  ],
  information: [
    "Nibh",
    "Egestas",
    "Dictum"
  ],
  termsPolicy: [
    "Id maecenas",
    "Id orci",
    "Magna ultricies",
    "Quis risus"
  ]
};

// Social Links
export const socialLinks: SocialLink[] = [
  {
    name: "LinkedIn",
    href: "#",
    icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
  },
  {
    name: "Facebook", 
    href: "#",
    icon: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
  },
  {
    name: "Twitter",
    href: "#", 
    icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
  }
];
