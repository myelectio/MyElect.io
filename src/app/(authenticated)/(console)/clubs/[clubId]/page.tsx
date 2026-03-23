import Link from "next/link";
import ElectionCard from "@/components/election-card";
import { Button } from "@/components/ui/button";
import { clubs } from "@/data/clubs";
import { elections } from "@/data/elections";

const statusOrder = ["Ongoing", "Upcoming", "Closed"] as const;

const sectionTitleMap: Record<string, string> = {
  Ongoing: "Ongoing Elections",
  Upcoming: "Upcoming Elections",
  Closed: "Past Elections",
};

export default async function ClubPage({
  params,
}: PageProps<"/clubs/[clubId]">) {
  const { clubId } = await params;
  const club = clubs.find((e) => e.id === clubId)!;
  const clubElections = elections.filter((e) => e.clubId === clubId);

  const sections = statusOrder.map((status) => ({
    title: sectionTitleMap[status],
    elections: clubElections.filter((e) => e.status === status),
  }));

  return (
    <div className="flex flex-col gap-y-4">
      <div className="flex mb-4">
        <div className="flex-1">
          <h2 className="text-3xl font-semibold tracking-tight mb-2">
            {club.name}'s Elections
          </h2>
          <p className="text-sm text-muted-foreground">
            See all elections that is managed by this club.
          </p>
        </div>
        <Link href={`/elections/new?club=${club.name}`}>
          <Button>Add new election</Button>
        </Link>
      </div>

      {sections.map((section) => (
        <div key={section.title} className="flex flex-col gap-y-4">
          <h4 className="text-2xl font-semibold tracking-tight py-4">
            {section.title}
          </h4>
          {section.elections.length === 0 ? (
            <p className="text-sm text-muted-foreground">No elections found.</p>
          ) : (
            section.elections.map((election) =>
              election.status === "Closed" ? (
                <Link
                  key={election.id}
                  href={`/elections/${election.id}/statistics`}
                >
                  <ElectionCard election={election} />
                </Link>
              ) : (
                <Link key={election.id} href={`/elections/${election.id}`}>
                  <ElectionCard election={election} />
                </Link>
              ),
            )
          )}
        </div>
      ))}
    </div>
  );
}
