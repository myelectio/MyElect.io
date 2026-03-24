import { IconCalendar, IconClockOff } from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { clubs } from "@/data/clubs";
import { elections } from "@/data/elections";
import { getServerAuth } from "@/lib/firebase/server-app";
import { getUserRoles, isClubAdmin } from "@/lib/roles";

export default async function ElectionClosedPage({
  params,
}: PageProps<"/elections/[electionId]/result">) {
  const { electionId } = await params;
  const election = elections.find((e) => e.id === electionId)!;
  const club = clubs.find((c) => c.id === election.clubId)!;

  const { currentUser } = await getServerAuth();
  if (!currentUser) throw new Error();
  const roles = await getUserRoles(currentUser.uid);
  //   const admin = isClubAdmin(roles);
  const admin = true;

  return (
    <div className="px-6 lg:px-8 py-6 space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2 py-6">
        <div className="flex justify-center">
          <div className="bg-muted text-muted-foreground rounded-full p-4">
            <IconClockOff className="size-10" />
          </div>
        </div>
        <h1 className="text-3xl font-bold py-4">Voting Has Ended</h1>
        <p className="text-muted-foreground">
          This election is now closed. Thank you to everyone who participated.
        </p>
      </div>

      {/* Election Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Election Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="flex justify-between border-b pb-2">
            <span className="text-muted-foreground">Election</span>
            <span className="font-medium">{election.title}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="text-muted-foreground">Club</span>
            <span className="font-medium">{club.name}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="text-muted-foreground flex items-center gap-1">
              <IconCalendar className="size-4" /> Start Date
            </span>
            <span className="font-medium">{election.startDate}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground flex items-center gap-1">
              <IconCalendar className="size-4" /> End Date
            </span>
            <span className="font-medium">{election.endDate}</span>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex gap-3 justify-center py-4">
        <Link href={`/clubs/${election.clubId}`}>
          <Button variant="outline">Back to Club</Button>
        </Link>
        {admin && (
          <Link href={`/elections/${electionId}/statistics`}>
            <Button>View Statistics</Button>
          </Link>
        )}
        <Link href="/admin">
          <Button>Go to Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}
