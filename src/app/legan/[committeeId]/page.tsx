import { committees } from "@/lib/committees-data";
import CommitteeClient from "@/components/committee-client";
import "@/styles/style.css";

export default async function CommitteePage({
  params,
}: {
  params: Promise<{ committeeId: string }>;
}) {
  const { committeeId } = await params;

  const committee = committees.find((c) => c.id === committeeId);

  if (!committee) {
    return <div className="p-6">Committee not found.</div>;
  }

  return <CommitteeClient committee={committee} />;
}
