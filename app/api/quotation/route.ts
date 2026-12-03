import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { dbConnect } from "@/lib/dbConnect";
import { getCurrentUser } from "@/lib/auth";
import { QuotationRequest } from "@/models/QuotationRequest";
import { getPageParams, paginationResult, escapeSearchTerm } from "@/lib/admin-pagination";
import { sendLeadNotification } from "@/lib/lead-email";

const schema = z.object({ name: z.string().trim().min(2).max(120), organization: z.string().trim().max(120), email: z.email().max(254), phone: z.string().trim().min(7).max(24), service: z.string().trim().min(1).max(120), location: z.string().trim().min(2).max(180), requirements: z.string().trim().min(20).max(3000), budget: z.string().trim().max(80), timeline: z.string().trim().max(80), consent: z.literal(true), website: z.string().max(0) });

export async function POST(request: NextRequest) {
  try {
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid quotation request" }, { status: 400 });
    if (parsed.data.website) return NextResponse.json({ success: true }, { status: 201 });
    const { website, ...data } = parsed.data;
    void website;
    await dbConnect();
    const saved = await QuotationRequest.create(data);
    try { await sendLeadNotification("New MRH quotation request", Object.entries(data) as Array<[string, string]>); }
    catch (emailError) { console.error("Quotation notification email failed:", emailError); }
    return NextResponse.json({ success: true, id: saved._id.toString() }, { status: 201 });
  } catch (error) {
    console.error("Quotation submission error:", error);
    return NextResponse.json({ error: "Could not submit your quotation request right now" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  if (!await getCurrentUser()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    await dbConnect();
    const params = getPageParams(request.nextUrl.searchParams);
    const search = params.search ? new RegExp(escapeSearchTerm(params.search), "i") : null;
    const query = search ? { $or: [{ name: search }, { organization: search }, { email: search }, { phone: search }, { service: search }] } : {};
    const [total, entries] = await Promise.all([QuotationRequest.countDocuments(query), QuotationRequest.find(query).sort({ createdAt: -1 }).skip(params.skip).limit(params.pageSize).lean()]);
    return NextResponse.json({ entries, pagination: paginationResult(params.page, params.pageSize, total) });
  } catch (error) { console.error("Quotation list error:", error); return NextResponse.json({ error: "Could not load quotation requests" }, { status: 500 }); }
}
