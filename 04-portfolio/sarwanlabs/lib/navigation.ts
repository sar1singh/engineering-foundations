export const primaryNavigation = [
  { href: "/", label: "Home" },
  { href: "/systems-lab", label: "Systems Lab" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const utilityNavigation = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/architecture", label: "Architecture" },
  { href: "/writing", label: "Writing" },
  { href: "/resume", label: "Resume" },
] as const;

export const primaryCta = { href: "/contact", label: "Start a Conversation" } as const;

export const navigation = primaryNavigation;