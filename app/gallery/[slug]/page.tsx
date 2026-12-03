import { redirect } from "next/navigation";

export default async function GalleryItemRedirect() {
  redirect("/gallery");
}
