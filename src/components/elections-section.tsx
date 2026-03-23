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
import { Button } from "./ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";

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

export function ElectionsSection() {
  return (
    <>
      <div className="flex mb-4">
        <h3 className="flex-1 text-2xl font-semibold tracking-tight">
          Your Elections
        </h3>
        <Button variant="ghost">
          <Link href="/elections">See all elections</Link>
        </Button>
      </div>

      <ElectionsCardList />
    </>
  );
}

function ElectionsCardList() {
  return (
    <Carousel
      opts={{
        align: "start",
      }}
      className="w-full -m-1"
    >
      <CarouselContent className="-ml-1">
        {data.events.map((event) => {
          if (event.status === "Ongoing" || event.status === "Upcoming")
            return (
              <CarouselItem
                className="basis-2/5 pl-1 min-w-65 grid"
                key={event.id}
              >
                <Link href={`/elections/${event.id}`} className="grid">
                  <div className="p-1 grid">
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
                      <CardContent className="flex-1">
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
                  </div>
                </Link>
              </CarouselItem>
            );

          return null;
        })}
      </CarouselContent>
      <CarouselPrevious className="ms-9 disabled:opacity-0" />
      <CarouselNext className="me-9 disabled:opacity-0" />
    </Carousel>
  );
}
