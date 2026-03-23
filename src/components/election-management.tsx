import { IconCalendar, IconClock12, IconClockCheck } from "@tabler/icons-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const data = {
  events: [
    {
      id: "1",
      title: "2026 Executives Election",
      club: "Computing and Commerce Association (CCA)",
      status: "Ongoing",
      startDate: "10 March 2026",
      endDate: "15 May 2026",
      votingEndsIn: "5 days",
      description:
        "University-wide election for student council representatives.",
    },
    {
      id: "2",
      title: "2026 Executives Election",
      club: "Monash Association of Coding (MAC)",
      status: "Ongoing",
      startDate: "10 Aug 2026",
      endDate: "15 Aug 2026",
      votingEndsIn: "5 days",
      description:
        "Faculty-specific election for student leader positions within the faculty.",
    },
    {
      id: "3",
      title: "2026 Executives Election",
      club: "WIRED",
      status: "Closed",
      startDate: "21 Sep 2025",
      endDate: "23 Sep 2025",
      votingEndsIn: "4 months",
      description:
        "Election for executive positions within the PPIA student organisation.",
    },
    {
      id: "4",
      title: "2026 Executives Election",
      club: "AIESEC",
      status: "Upcoming",
      startDate: "10 Nov 2025",
      endDate: "15 Nov 2025",
      votingEndsIn: "Closed",
      description:
        "Election for executive positions within the Monash Arts Club student organisation.",
    },
    {
      id: "5",
      title: "2026 Executives Election",
      club: "Monash Indonesian Club",
      status: "Upcoming",
      startDate: "1 Dec 2025",
      endDate: "30 Dec 2025",
      votingEndsIn: "1 month",
    },
  ],
};

const clubNameMap: Record<string, string> = {
  MIC: "Monash Indonesian Club",
  MAC: "Monash Association of Coding (MAC)",
  CCA: "Computing and Commerce Association (CCA)",
};

const eventTypeMap: Record<string, string> = {
  Closed: "Past Events",
  Ongoing: "Ongoing Events",
  Upcoming: "Upcoming Events",
};

export function ElectionsManagementSection({ clubName }: { clubName: string }) {
  const clubDisplayName = clubNameMap[clubName] ?? clubName;

  return (
    <div>
      <div>
        <ElectionsManagementCardList
          clubName={clubDisplayName}
          eventStatus="Ongoing"
        />
      </div>

      <div>
        <ElectionsManagementCardList
          clubName={clubDisplayName}
          eventStatus="Upcoming"
        />
      </div>

      <div>
        <ElectionsManagementCardList
          clubName={clubDisplayName}
          eventStatus="Closed"
        />
      </div>
    </div>
  );
}

export function ElectionsManagementCardList({
  clubName,
  eventStatus,
}: {
  clubName: string;
  eventStatus: string;
}) {
  const filteredEvents = data.events.filter(
    (e) => e.status === eventStatus && e.club === clubName,
  );

  const eventType = eventTypeMap[eventStatus] ?? "Events";

  return (
    <div className="my-6 py-6">
      <h2 className="text-3xl font-bold py-2">{eventType}</h2>
      <div className="grid gap-2 py-2">
        {filteredEvents.length === 0 ? (
          <p className="text-muted-foreground">
            No {eventType.toLowerCase()} available
          </p>
        ) : (
          filteredEvents.map((event) => (
            <Link key={event.id} href={`/elections/${event.id}`}>
              <Card className="@container/card">
                <CardHeader>
                  <CardDescription>{event.club}</CardDescription>
                  <CardAction>
                    <Badge variant="outline">
                      <IconClockCheck />
                      {event.status}
                    </Badge>
                  </CardAction>
                </CardHeader>
                <CardContent>
                  <CardTitle className="text-xl font-semibold tracking-tight">
                    {event.title}
                  </CardTitle>
                </CardContent>
                <CardFooter className="flex-col items-start gap-1.5 text-sm">
                  <div className="line-clamp-1 flex gap-2 font-medium">
                    <IconCalendar className="size-4" />
                    {event.startDate} - {event.endDate}
                  </div>
                  <div className="line-clamp-1 flex gap-2 font-medium">
                    <IconClock12 className="size-4" />
                    {event.votingEndsIn}
                  </div>
                </CardFooter>
              </Card>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
