import mongoose, { Document, Model, Schema } from "mongoose";

export const contentTypes = [
  "certificate", "project", "product", "gallery", "client", "tender", "blog", "contact",
] as const;
export type ContentType = (typeof contentTypes)[number];

export interface IContentEntry extends Document {
  type: ContentType;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  images: string[];
  mediaUrl: string;
  productType: string;
  category: string;
  subcategory: string;
  companyName: string;
  author: string;
  projectStatus: "ONGOING" | "COMPLETED" | "UPCOMING";
  status: string;
  publishedAt?: Date;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  readStatus: string;
  consent?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ContentEntrySchema = new Schema<IContentEntry>(
  {
    type: { type: String, enum: contentTypes, required: true, index: true },
    slug: { type: String, trim: true, lowercase: true, default: "", maxlength: 180 },
    title: { type: String, trim: true, default: "" },
    subtitle: { type: String, trim: true, default: "" },
    description: { type: String, default: "" },
    features: { type: [String], default: [] },
    images: { type: [String], default: [] },
    mediaUrl: { type: String, default: "" },
    productType: { type: String, enum: ["equipment", "materials", "safety", "electrical", "other"], default: "other" },
    category: { type: String, default: "" },
    subcategory: { type: String, default: "" },
    companyName: { type: String, default: "" },
    author: { type: String, default: "" },
    projectStatus: { type: String, enum: ["ONGOING", "COMPLETED", "UPCOMING"], default: "UPCOMING" },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    publishedAt: { type: Date },
    name: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    subject: { type: String, default: "" },
    message: { type: String, maxlength: 3000, default: "" },
    consent: { type: Boolean, default: false },
    readStatus: { type: String, enum: ["unread", "read"], default: "unread" },
  },
  { timestamps: true },
);

export const ContentEntry: Model<IContentEntry> =
  mongoose.models.ContentEntry || mongoose.model<IContentEntry>("ContentEntry", ContentEntrySchema);
