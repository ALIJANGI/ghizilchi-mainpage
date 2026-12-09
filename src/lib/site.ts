export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://tabrizcea.ir").replace(
  /\/$/,
  "",
);

/** External association website linked from the registration call-to-action. */
export const registerUrl = "https://ceatabriz.ir";

export const social = {
  telegram: "https://t.me/CEA_TBZ",
  telegramHandle: "@CEA_TBZ",
  instagram: "https://instagram.com/cea_tbz",
  instagramHandle: "cea_tbz",
  website: "https://tabrizcea.ir",
  websiteHost: "tabrizcea.ir",
  registerHost: "ceatabriz.ir",
} as const;

/** Routes that get a sitemap entry in every locale. Add new pages here. */
export const routes = ["", "/events"] as const;
