import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { dbConnect } from "@/lib/dbConnect";
import { ContentEntry } from "@/models/ContentEntry";
import { sendLeadNotification } from "@/lib/lead-email";

const submissionSchema = z.object({
  name: z.string().trim().min(2).max(120), email: z.string().trim().email().max(254),
  phone: z.string().trim().min(7).max(40), subject: z.string().trim().min(1).max(180),
  message: z.string().trim().min(20).max(3000), consent: z.literal(true), website: z.string().max(0).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const parsed = submissionSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid inquiry" }, { status: 400 });
    if (parsed.data.website) return NextResponse.json({ success: true });
    await dbConnect();
    await ContentEntry.create({ ...parsed.data, type: "contact", readStatus: "unread" });
    const { name, email, phone, subject, message } = parsed.data;
    try { await sendLeadNotification("New MRH contact inquiry", [["Name", name], ["Email", email], ["Phone", phone], ["Subject", subject], ["Message", message]]); }
    catch (emailError) { console.error("Contact notification email failed:", emailError); }
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Contact submission error:", error);
    return NextResponse.json({ error: "Could not send your inquiry right now" }, { status: 500 });
  }
}
