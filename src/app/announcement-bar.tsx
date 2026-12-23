import { stegaClean } from "@sanity/client/stega";
import type { HomePageContent } from "@/sanity/types";

export function AnnouncementBar({ announcement }: {
  announcement?: HomePageContent["hero"]["announcement"];
}) {
  if (!announcement?.enabled || !announcement.message || !stegaClean(announcement.message).trim()) {
    return null;
  }

  return (
    <aside className="announcement-bar" aria-label="Ilmoitus">
      <p className="wrap">{announcement.message}</p>
    </aside>
  );
}
