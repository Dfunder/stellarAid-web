export type SiteRoute = {
  label: string;
  href: string;
  external?: boolean;
};

export const siteRoutes: SiteRoute[] = [
  { label: "Home", href: "/" },
  { label: "Campaigns", href: "/campaigns" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Stake", href: "/stake" },
  {
    label: "GitHub",
    href: "https://github.com/Dfunder/stellarAid-web",
    external: true,
  },
  {
    label: "Documentation",
    href: "https://github.com/Dfunder/stellarAid-web#readme",
    external: true,
  },
  {
    label: "Report an issue",
    href: "https://github.com/Dfunder/stellarAid-web/issues",
    external: true,
  },
];
