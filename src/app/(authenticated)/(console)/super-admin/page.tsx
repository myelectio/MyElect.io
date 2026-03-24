import { redirect } from "next/navigation";
import { getServerAuth } from "@/lib/firebase/server-app";
import { getUserRoles, isSuperAdmin } from "@/lib/roles";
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

export default async function SuperAdminDashboardPage() {
  const { currentUser } = await getServerAuth();
  if (!currentUser) throw new Error();

  const roles = await getUserRoles(currentUser.uid);
  // if (!isSuperAdmin(roles)) redirect("/unauthorized");

  const stats = [
    {
      label: "Total Clubs",
      value: clubs.length,
      icon: IconBuildingCommunity,
      color: "text-blue-500",
    },
  ];

  return (
    <div className="px-6 lg:px-8 py-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Super Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Manage clubs, admins, and platform-wide settings.
          </p>
        </div>
      </div>

      {/* Stats */}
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

      {/* Quick Actions */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Quick Actions</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Club Management</CardTitle>
              <CardDescription>
                Add, edit, or deactivate clubs on the platform.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex gap-2">
              <Link href="/super-admin/clubs/new">
                <Button size="sm">+ New Club</Button>
              </Link>
              <Link href="/super-admin/clubs">
                <Button size="sm" variant="outline">
                  View All
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Admin Management</CardTitle>
              <CardDescription>
                Assign or revoke admin roles for club users.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex gap-2">
              <Link href="/super-admin/users/new">
                <Button size="sm">+ New Admin</Button>
              </Link>
              <Link href="/super-admin/users">
                <Button size="sm" variant="outline">
                  View All
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Access Requests</CardTitle>
              <CardDescription>
                Review and approve pending access requests.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex gap-2">
              <Link href="/super-admin/requests">
                <Button size="sm">View Requests</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Clubs Overview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Clubs Overview</h2>
          <Link href="/super-admin/clubs">
            <Button variant="outline" size="sm">
              View All
            </Button>
          </Link>
        </div>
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
              <Link key={club.id} href={`/super-admin/clubs/${club.id}`}>
                <Card className="hover:bg-muted/50 transition-colors">
                  <CardHeader>
                    <CardTitle className="text-lg">{club.shortName}</CardTitle>
                    <CardDescription>{club.name}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex gap-2 text-xs">
                    <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                      {/* adminCount */} admins
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full ${
                        club.active
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {club.active ? "Active" : "Inactive"}
                    </span>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
