export type NavigationItem = {
  href: string;
  label: string;
  download?: boolean;
};
export const navigation: readonly NavigationItem[] = [
  { href: "/#home", label: "Home" },
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#stack", label: "Stack" },
  { href: "/#contact", label: "Contact" },
];
