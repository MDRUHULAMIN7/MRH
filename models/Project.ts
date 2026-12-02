import mongoose, { Schema, Document, Model } from "mongoose";

export type ProjectStatus = "ONGOING" | "COMPLETED" | "UPCOMING";
export type ProjectPublicationStatus = "draft" | "published";

export interface IProject extends Document {
  title: string;
  slug: string;
  description?: string;
  coverImage?: string;
  images: string[];
  status: ProjectStatus;
  publicationStatus: ProjectPublicationStatus;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, "Slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    coverImage: {
      type: String,
      default: "",
    },
    images: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ["ONGOING", "COMPLETED", "UPCOMING"],
      default: "UPCOMING",
    },
    publicationStatus: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

export const Project: Model<IProject> =
  mongoose.models.Project || mongoose.model<IProject>("Project", ProjectSchema);

export default Project;
