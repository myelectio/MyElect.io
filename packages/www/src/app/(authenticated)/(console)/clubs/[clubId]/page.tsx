import {
  IconArrowBigDownLines,
  IconEdit,
  IconPlus,
  IconTrash,
  IconUser,
  IconUserOff,
  IconUserPlus,
} from "@tabler/icons-react";
import { refresh } from "next/cache";
import Link from "next/link";
import { ConfirmationDialog } from "@/components/confirmation-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  deleteClubMembership,
  demoteClubAdmin,
  getClub,
  getClubAdmins,
  getClubElections,
  getClubMembers,
  getProfile,
} from "@/lib/api/endpoints";
import getServerApi from "@/lib/api/server";
import { ClubElectionsList } from "./_components/club-elections-list";

const toggleClubStatus = async (
  clubId: number,
  status: "ACTIVE" | "INACTIVE",
) => {
  "use server";

  const api = await getServerApi();
  await api.clubs[":clubId"].$patch({
    param: {
      clubId: `${clubId}`,
    },
    json: {
      status,
    },
  });

  refresh();
};

const toggleClubAdminRole = async (clubId: string, userId: number) => {
  "use server";

  const api = await getServerApi();
  await demoteClubAdmin(api, `${clubId}`, `${userId}`);

  refresh();
};

const removeClubMembership = async (clubId: string, userId: number) => {
  "use server";

  const api = await getServerApi();
  await deleteClubMembership(api, `${clubId}`, `${userId}`);

  refresh();
};

export default async function ClubDetailPage({
  params,
}: PageProps<"/clubs/[clubId]">) {
  const { clubId } = await params;
  const api = await getServerApi();
  const club = await getClub(api, clubId);
  const clubAdmins = await getClubAdmins(api, clubId);
  const clubMembers = await getClubMembers(api, clubId);
  const clubElections = await getClubElections(api, clubId);
  const profile = await getProfile(api);

  const handleActivate = toggleClubStatus.bind(
    undefined,
    parseInt(clubId, 10),
    "ACTIVE",
  );
  const handleDeactivate = toggleClubStatus.bind(
    undefined,
    parseInt(clubId, 10),
    "INACTIVE",
  );

  return (
    <div className="flex flex-col gap-y-8">
      {/* Heading */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight mb-2">
            {club.shortName}
          </h1>
          <p className="text-sm text-muted-foreground">{club.name}</p>
        </div>
        {profile.isSuperAdmin && (
          <div className="flex gap-2">
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href={`/clubs/${clubId}/edit`} />}
            >
              <IconEdit className="size-4 mr-1" /> Edit club
            </Button>
            {club.status === "ACTIVE" ? (
              <form action={handleDeactivate}>
                <Button type="submit" variant="destructive">
                  <IconUserOff className="size-4 mr-1" />
                  Deactivate
                </Button>
              </form>
            ) : (
              <form action={handleActivate}>
                <Button type="submit">
                  <IconUser className="size-4 mr-1" />
                  Activate
                </Button>
              </form>
            )}
          </div>
        )}
      </div>

      {/* Club Info */}
      <div className="flex flex-col gap-y-4">
        <h3 className="text-xl font-semibold tracking-tight">Club Details</h3>
        <Card>
          <CardContent className="space-y-2">
            <div className="flex gap-2">
              <span className="font-medium w-32">Full Name</span>
              <span>{club.name}</span>
            </div>
            <div className="flex gap-2">
              <span className="font-medium w-32">Short Name</span>
              <span>{club.shortName}</span>
            </div>
            <div className="flex gap-2">
              <span className="font-medium w-32">Status</span>
              <Badge
                className={
                  club.status === "ACTIVE"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }
              >
                {club.status === "ACTIVE" ? "Active" : "Inactive"}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Elections */}
      <div className="flex flex-col gap-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold tracking-tight">
            Club Elections
          </h3>
          <Button nativeButton={false} render={<Link href="/elections/new" />}>
            <IconPlus className="size-4 mr-1" /> Create new election
          </Button>
        </div>
        <ClubElectionsList elections={clubElections} />
      </div>

      {/* Admins */}
      <div className="flex flex-col gap-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold tracking-tight">Club Admins</h3>
          {profile.isSuperAdmin && (
            <Button
              nativeButton={false}
              render={<Link href={`/clubs/${clubId}/admins/new`} />}
            >
              <IconUserPlus className="size-4 mr-1" /> Add admin
            </Button>
          )}
        </div>

        {!clubAdmins.length ? (
          <p className="text-sm text-muted-foreground">
            No admins assigned to this club yet.
          </p>
        ) : (
          <div className="flex flex-col gap-y-2">
            {clubAdmins.map((admin) => (
              <Card key={admin.user.email}>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-base">
                      {admin.user.firstName} {admin.user.lastName}
                    </CardTitle>
                    <CardDescription>{admin.user.email}</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <form>
                      <ConfirmationDialog
                        title={`Demote ${admin.user.firstName} ${admin.user.lastName} as admin of ${club.name}?`}
                        onConfirm={toggleClubAdminRole.bind(
                          undefined,
                          clubId,
                          admin.user.id,
                        )}
                      >
                        <Button size="sm" variant="destructive">
                          <IconArrowBigDownLines className="size-4" /> Demote as
                          admin
                        </Button>
                      </ConfirmationDialog>
                    </form>
                    <form>
                      <ConfirmationDialog
                        title={`Remove ${admin.user.firstName} ${admin.user.lastName} from ${club.name}?`}
                        onConfirm={removeClubMembership.bind(
                          undefined,
                          clubId,
                          admin.user.id,
                        )}
                      >
                        <Button size="sm" variant="destructive">
                          <IconTrash className="size-4" /> Remove
                        </Button>
                      </ConfirmationDialog>
                    </form>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Members */}
      <div className="flex flex-col gap-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold tracking-tight">Club Members</h3>
          <Button
            nativeButton={false}
            render={<Link href={`/clubs/${clubId}/members/new`} />}
          >
            <IconUserPlus className="size-4 mr-1" /> Add member
          </Button>
        </div>
        {clubMembers.length === 0 ? (
          <p className="text-sm text-muted-foreground">No members available.</p>
        ) : (
          <div className="overflow-hidden rounded-lg border">
            <Table>
              <TableHeader className="sticky top-0 z-10 bg-muted">
                <TableRow>
                  <TableHead>No</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email Address</TableHead>
                  <TableHead className="w-px whitespace-nowrap">
                    Action
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="**:data-[slot=table-cell]:first:w-8">
                {clubMembers.map((clubMember, index) => {
                  return (
                    <TableRow key={clubMember.user.email}>
                      <TableCell className="font-medium">{index + 1}</TableCell>
                      <TableCell className="font-medium">
                        {clubMember.user.firstName} {clubMember.user.lastName}
                      </TableCell>
                      <TableCell>{clubMember.user.email}</TableCell>
                      <TableCell className="w-px whitespace-nowrap">
                        <div className="flex gap-x-2">
                          <form>
                            <ConfirmationDialog
                              title={`Remove ${clubMember.user.firstName} ${clubMember.user.lastName} from ${club.name}?`}
                              onConfirm={removeClubMembership.bind(
                                undefined,
                                clubId,
                                clubMember.user.id,
                              )}
                            >
                              <Button variant="destructive" size="sm">
                                Delete
                                <IconTrash />
                              </Button>
                            </ConfirmationDialog>
                          </form>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
}
