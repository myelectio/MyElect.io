"use client";

import { IconCalendar, IconClock12, IconClockCheck } from "@tabler/icons-react";
import { clubs } from "@/data/clubs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

type ElectionCardProps = {
  election: {
    id: string;
    title: string;
    clubId: string;
    status: string;
    startDate: string;
    endDate: string;
    votingEndsIn: string;
  };
};

export default function ElectionCard({ election }: ElectionCardProps) {
  const club = clubs.find((c) => c.id === election.clubId);
  return (
    <Card className="@container/card">
      <CardHeader>
        <div className="flex items-start gap-3">
          <Avatar
            size="lg"
            className="size-20 shrink-0 rounded-md after:rounded-md"
          >
            {club?.logoURL && (
              <AvatarImage
                src={club.logoURL}
                alt={`${club.name} logo`}
                className="rounded-md"
              />
            )}
            <AvatarFallback className="rounded-md text-base">
              {club?.shortName?.[0] ?? "?"}
            </AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-col gap-1">
            <CardDescription>{club?.name}</CardDescription>
            <CardTitle className="text-xl font-semibold tracking-tight">
              {election.title}
            </CardTitle>
          </div>
        </div>
        <CardAction>
          <Badge variant="outline">
            <IconClockCheck />
            {election.status}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter className="flex-col items-start gap-1.5 text-sm">
        <div className="line-clamp-1 flex gap-2 font-medium">
          <IconCalendar className="size-4" />
          {election.startDate}–{election.endDate}
        </div>
        <div className="line-clamp-1 flex gap-2 font-medium">
          <IconClock12 className="size-4" />
          {election.votingEndsIn}
        </div>
      </CardFooter>
    </Card>
  );
}
