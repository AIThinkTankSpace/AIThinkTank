import { currentStep } from "./small-steps";

export interface NavItem {
  label: string;
  href: string;
  // Paths where this item is shown as "you are here"
  match: string[];
}

export const mainNav: NavItem[] = [
  { label: "This week's step", href: `/small-steps/${currentStep.id}`, match: ["/small-steps"] },
  { label: "For you", href: "/for", match: ["/for"] },
  { label: "With your child", href: "/with-your-child", match: ["/with-your-child", "/ai-for-kids"] },
];

export const moreNav: NavItem[] = [
  { label: "All guides", href: "/guides", match: ["/guides"] },
  { label: "About", href: "/about", match: ["/about"] },
];

export function isCurrent(item: NavItem, pathname: string) {
  return item.match.some((m) => pathname === m || pathname.startsWith(`${m}/`));
}
