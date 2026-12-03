import mongoose, { Document, Model, Schema } from "mongoose";

export interface IQuotationRequest extends Document {
  name: string; organization: string; email: string; phone: string; service: string;
  location: string; requirements: string; budget: string; timeline: string;
  consent: boolean; status: "new" | "reviewed"; createdAt: Date; updatedAt: Date;
}

const QuotationRequestSchema = new Schema<IQuotationRequest>({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  organization: { type: String, trim: true, maxlength: 120, default: "" },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  phone: { type: String, required: true, trim: true, maxlength: 40 },
  service: { type: String, required: true, trim: true, maxlength: 120 },
  location: { type: String, required: true, trim: true, maxlength: 180 },
  requirements: { type: String, required: true, trim: true, minlength: 20, maxlength: 3000 },
  budget: { type: String, trim: true, maxlength: 80, default: "" },
  timeline: { type: String, trim: true, maxlength: 80, default: "" },
  consent: { type: Boolean, required: true, default: false },
  status: { type: String, enum: ["new", "reviewed"], default: "new", index: true },
}, { timestamps: true });

export const QuotationRequest: Model<IQuotationRequest> = mongoose.models.QuotationRequest || mongoose.model<IQuotationRequest>("QuotationRequest", QuotationRequestSchema);
