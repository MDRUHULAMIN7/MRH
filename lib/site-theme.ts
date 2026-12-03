import { dbConnect } from "@/lib/dbConnect";
import { SiteTheme } from "@/models/SiteTheme";

export const DEFAULT_SITE_THEME = {
  darkStart: "#103A2A",
  darkEnd: "#08271D",
  lightSurface: "#F8F6EF",
} as const;

export type SiteThemeValues = {
  darkStart: string;
  darkEnd: string;
  lightSurface: string;
};

export async function getSiteTheme(): Promise<SiteThemeValues> {
  try {
    await dbConnect();
    const theme = await SiteTheme.findOne({ key: "global" }).lean();
    if (!theme) return DEFAULT_SITE_THEME;
    return {
      darkStart: theme.darkStart,
      darkEnd: theme.darkEnd,
      lightSurface: theme.lightSurface,
    };
  } catch {
    return DEFAULT_SITE_THEME;
  }
}
