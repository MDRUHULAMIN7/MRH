import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import { getCurrentUser } from "@/lib/auth";
import { ContentEntry } from "@/models/ContentEntry";
import { User } from "@/models/User";

const trackedTypes = ["project", "gallery", "product", "certificate", "tender", "blog"] as const;
type TrackedType = (typeof trackedTypes)[number];

function monthKey(date: Date) {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}

export async function GET() {
  const currentUser = await getCurrentUser();
  if (!currentUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    await dbConnect();
    const now = new Date();
    const firstMonth = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 5, 1));
    const [typeGroups, projectStatusGroups, monthlyGroups, unreadMessages, adminsCount] = await Promise.all([
      ContentEntry.aggregate([
        { $match: { type: { $in: trackedTypes } } },
        { $group: { _id: { type: "$type", status: "$status" }, count: { $sum: 1 } } },
      ]),
      ContentEntry.aggregate([
        { $match: { type: "project" } },
        { $group: { _id: "$projectStatus", count: { $sum: 1 } } },
      ]),
      ContentEntry.aggregate([
        { $match: { type: { $in: trackedTypes }, status: "published" } },
        { $set: { analyticsDate: { $ifNull: ["$publishedAt", "$createdAt"] } } },
        { $match: { analyticsDate: { $gte: firstMonth } } },
        { $group: { _id: { $dateToString: { format: "%Y-%m", date: "$analyticsDate", timezone: "UTC" } }, count: { $sum: 1 } } },
      ]),
      ContentEntry.countDocuments({ type: "contact", readStatus: "unread" }),
      currentUser.role === "super_admin" ? User.countDocuments({ role: "admin" }) : Promise.resolve(null),
    ]);

    const byType = Object.fromEntries(trackedTypes.map((type) => [type, { total: 0, published: 0, draft: 0 }])) as Record<TrackedType, { total: number; published: number; draft: number }>;
    let publishedContent = 0;
    let draftContent = 0;
    for (const group of typeGroups as Array<{ _id: { type: TrackedType; status: "published" | "draft" }; count: number }>) {
      const target = byType[group._id.type];
      if (!target) continue;
      target.total += group.count;
      target[group._id.status] += group.count;
      if (group._id.status === "published") publishedContent += group.count;
      else draftContent += group.count;
    }

    const projectStatus = { ONGOING: 0, COMPLETED: 0, UPCOMING: 0 };
    for (const group of projectStatusGroups as Array<{ _id: keyof typeof projectStatus; count: number }>) {
      if (group._id in projectStatus) projectStatus[group._id] = group.count;
    }

    const activityByMonth = new Map((monthlyGroups as Array<{ _id: string; count: number }>).map((group) => [group._id, group.count]));
    const publishingActivity = Array.from({ length: 6 }, (_, index) => {
      const date = new Date(Date.UTC(firstMonth.getUTCFullYear(), firstMonth.getUTCMonth() + index, 1));
      return {
        key: monthKey(date),
        label: new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" }).format(date),
        count: activityByMonth.get(monthKey(date)) ?? 0,
      };
    });

    return NextResponse.json({
      userRole: currentUser.role,
      totals: {
        projects: byType.project,
        gallery: byType.gallery,
        products: byType.product,
        certificates: byType.certificate,
        notices: byType.tender,
        blog: byType.blog,
        publishedContent,
        draftContent,
        unreadMessages,
        adminsCount,
        projectStatus,
      },
      publishingActivity,
      contentMix: trackedTypes.map((type) => ({ type, count: byType[type].total })),
    });
  } catch (error) {
    console.error("Admin dashboard analytics error:", error);
    return NextResponse.json({ error: "Could not load dashboard analytics." }, { status: 500 });
  }
}
