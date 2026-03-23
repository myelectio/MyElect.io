import { IconChartBar } from "@tabler/icons-react";
import ElectionCard from "@/components/election-card";
import { ElectionInfoCard } from "@/components/election-information";
import { elections } from "@/data/elections";

export default async function ElectionResult({
  params,
}: PageProps<"/elections/[electionId]/statistics">) {
  const { electionId } = await params;
  const election = elections.find((e) => e.id === electionId)!;

  return (
    <div className="flex flex-col gap-y-4">
      <h2 className="text-3xl font-semibold tracking-tight">Election Result</h2>
      <ElectionCard election={election} />
      <ElectionInfoCard />
    </div>
  );
}
