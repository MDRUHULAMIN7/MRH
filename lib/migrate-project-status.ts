import { Project } from "@/models/Project";

let migration: Promise<unknown> | undefined;

/** Preserve existing draft/published values while introducing work status. */
export function migrateProjectStatusFields() {
  migration ??= Promise.all([
    Project.updateMany(
      { status: "draft" as "UPCOMING" },
      { $set: { publicationStatus: "draft", status: "UPCOMING" } },
    ),
    Project.updateMany(
      { status: "published" as "UPCOMING" },
      { $set: { publicationStatus: "published", status: "UPCOMING" } },
    ),
  ]);
  return migration;
}
