import {
  Briefcase,
  FolderGit2,
  House,
  Mail,
  Newspaper,
  User,
  type LucideIcon,
} from "lucide-react";

/** Primary desktop header links. */
export const primaryNavItems = [
  { title: "Home", href: "/" },
  { title: "Projects", href: "/projects" },
  { title: "Experience", href: "/experience" },
];

/** Secondary desktop header links nested under the More menu. */
export const moreNavItems = [
  { title: "About", href: "/about" },
  { title: "Blog", href: "/blog" },
  { title: "Contact", href: "/contact" },
];

/**
 * Destinations for the mobile bottom dock. Home gets an explicit tab here —
 * the avatar that links home on desktop sits outside the thumb arc.
 */
export const dockItems: { title: string; href: string; icon: LucideIcon }[] = [
  { title: "Home", href: "/", icon: House },
  { title: "About", href: "/about", icon: User },
  { title: "Projects", href: "/projects", icon: FolderGit2 },
  { title: "Experience", href: "/experience", icon: Briefcase },
  { title: "Blog", href: "/blog", icon: Newspaper },
  { title: "Contact", href: "/contact", icon: Mail },
];
