import { redirect } from "next/navigation";
import { projectSlugs } from "@/data/profile";

/** `/work` has no index of its own — open the first case study. */
export default function WorkIndex() {
  redirect(`/work/${projectSlugs[0]}`);
}
