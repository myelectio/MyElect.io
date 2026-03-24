import { redirect } from "next/navigation";
import { getServerAuth } from "@/lib/firebase/server-app";
import { getUserRoles } from "@/lib/roles";
import {
  IconBuildingCommunity,
  IconChartBar,
  IconClock,
  IconUsers,
} from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { clubs } from "@/data/clubs";
import { elections } from "@/data/elections";

export default async function AdminDashboardPage() {
  const { currentUser } = await getServerAuth();
  if (!currentUser) throw new Error();

  const roles = await getUserRoles(currentUser.uid);
  // if (!isAdmin(roles)) redirect("/unauthorized");

  const stats = [
    {
      label: "Managed Clubs",
      value: clubs.length,
      icon: IconBuildingCommunity,
      color: "text-blue-500",
    },
    {
      label: "Ongoing Elections",
      value: elections.filter((e) => e.status === "Ongoing").length,
      icon: IconChartBar,
      color: "text-green-500",
    },
    {
      label: "Upcoming Elections",
      value: elections.filter((e) => e.status === "Upcoming").length,
      icon: IconClock,
      color: "text-yellow-500",
    },
    {
      label: "Total Elections",
      value: elections.length,
      icon: IconUsers,
      color: "text-purple-500",
    },
  ];

  return (
    <div className="px-6 lg:px-8 py-6 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Overview of all clubs and elections you manage.
          </p>
        </div>
        <Link href="/elections/new">
          <Button>+ New Election</Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardDescription>{stat.label}</CardDescription>
              <stat.icon className={`size-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Managed Clubs</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {clubs.map((club) => {
            const clubElections = elections.filter((e) => e.clubId === club.id);
            const ongoing = clubElections.filter(
              (e) => e.status === "Ongoing",
            ).length;
            const upcoming = clubElections.filter(
              (e) => e.status === "Upcoming",
            ).length;
            const past = clubElections.filter(
              (e) => e.status === "Closed",
            ).length;

            return (
              <Link key={club.id} href={`/clubs/${club.id}`}>
                <Card className="hover:bg-muted/50 transition-colors">
                  <CardHeader>
                    <CardTitle className="text-lg">{club.shortName}</CardTitle>
                    <CardDescription>{club.name}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex gap-2 text-xs">
                    <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                      {ongoing} ongoing
                    </span>
                    <span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">
                      {upcoming} upcoming
                    </span>
                    <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                      {past} past
                    </span>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Recent Elections</h2>
        <div className="flex flex-col gap-2">
          {elections.slice(0, 5).map((election) => {
            const club = clubs.find((c) => c.id === election.clubId);
            return (
              <Link key={election.id} href={`/clubs/elections/${election.id}`}>
                <Card className="hover:bg-muted/50 transition-colors">
                  <CardHeader className="flex flex-row items-center justify-between py-3">
                    <div>
                      <CardTitle className="text-base">
                        {election.title}
                      </CardTitle>
                      <CardDescription>{club?.name}</CardDescription>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-medium ${
                        election.status === "Ongoing"
                          ? "bg-green-100 text-green-700"
                          : election.status === "Upcoming"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {election.status}
                    </span>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
