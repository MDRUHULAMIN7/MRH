import { notFound } from "next/navigation";
import ContentManager from "@/components/admin/content-manager";
import { contentTypes, type ContentType } from "@/models/ContentEntry";

export default async function ContentPage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  if (!contentTypes.includes(type as ContentType)) notFound();
  return <ContentManager type={type as ContentType} />;
}
