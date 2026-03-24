import { IconEdit, IconTrash, IconUserPlus } from "@tabler/icons-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { clubs } from "@/data/clubs";
import { admins } from "@/data/admin";

export default async function SuperAdminClubPage({
  params,
}: PageProps<"/super-admin/clubs/[clubId]">) {
  const { clubId } = await params;
  const club = clubs.find((c) => c.id === clubId)!;
  const clubAdmins = admins.filter((a) => a.clubId === clubId);

  return (
    <div className="px-6 lg:px-8 py-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/super-admin/clubs"
            className="text-sm text-muted-foreground hover:underline"
          >
            ← Back to Clubs
          </Link>
          <h1 className="text-3xl font-bold mt-1 py-2">{club.shortName}</h1>
          <p className="text-muted-foreground">{club.name}</p>
        </div>
        <div className="flex gap-2">
          <Link href={`/super-admin/clubs/${clubId}/edit`}>
            <Button variant="outline">
              <IconEdit className="size-4 mr-1" /> Edit Club
            </Button>
          </Link>
          <Button variant="destructive">
            <IconTrash className="size-4 mr-1" />
            {club.active ? "Deactivate" : "Activate"}
          </Button>
        </div>
      </div>

      {/* Club Info */}
      <Card>
        <CardHeader>
          <CardTitle>Club Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex gap-2 py-2">
            <span className="font-medium w-32">Full Name</span>
            <span>{club.name}</span>
          </div>
          <div className="flex gap-2 py-2">
            <span className="font-medium w-32">Short Name</span>
            <span>{club.shortName}</span>
          </div>
          <div className="flex gap-2 py-2">
            <span className="font-medium w-32">Status</span>
            <Badge
              className={
                club.active
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }
            >
              {club.active ? "Active" : "Inactive"}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Admins */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Admins</h2>
          <Link href={`/super-admin/clubs/${clubId}/admins/new`}>
            <Button size="sm">
              <IconUserPlus className="size-4 mr-1" /> Add Admin
            </Button>
          </Link>
        </div>

        {clubAdmins.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No admins assigned to this club yet.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {clubAdmins.map((admin) => (
              <Card key={admin.id}>
                <CardHeader className="flex flex-row items-center justify-between py-3">
                  <div>
                    <CardTitle className="text-base">{admin.name}</CardTitle>
                    <CardDescription>{admin.email}</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{admin.role}</Badge>
                    <Button variant="destructive" size="sm">
                      <IconTrash className="size-4" />
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
