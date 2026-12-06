// Work samples shown when a service card is clicked.
//
// To add one: save the screenshot in /public/work (e.g. /public/work/acme-site.webp), then add an
// entry under the matching service below. Leave a service empty until there is real work to show.
//   { title: "Acme Heating", image: "/work/acme-site.webp", alt: "Acme Heating homepage", href: "https://..." }
// `href` is optional and adds a "View project" link.

export type WorkSample = { title: string; image: string; alt: string; href?: string };

export type ServiceKey = "web" | "app" | "automation" | "ai" | "cloud" | "security";

export const serviceWork: Record<ServiceKey, WorkSample[]> = {
  web: [],
  app: [],
  automation: [],
  ai: [],
  cloud: [],
  security: [],
};
