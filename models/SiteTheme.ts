import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface ISiteTheme extends Document {
  key: string;
  darkStart: string;
  darkEnd: string;
  lightSurface: string;
  updatedAt: Date;
}

const SiteThemeSchema = new Schema<ISiteTheme>(
  {
    key: { type: String, required: true, unique: true, default: "global" },
    darkStart: { type: String, required: true, default: "#103A2A" },
    darkEnd: { type: String, required: true, default: "#08271D" },
    lightSurface: { type: String, required: true, default: "#F8F6EF" },
  },
  { timestamps: true },
);

export const SiteTheme: Model<ISiteTheme> =
  mongoose.models.SiteTheme || mongoose.model<ISiteTheme>("SiteTheme", SiteThemeSchema);

export default SiteTheme;
