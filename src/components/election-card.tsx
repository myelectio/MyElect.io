"use client";

import { IconCalendar, IconClock12, IconClockCheck } from "@tabler/icons-react";
import { clubs } from "@/data/clubs";
import { Badge } from "./ui/badge";
import {
  Card,
  CardAction,
  CardContent,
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
    <div className="py-2">
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>{club?.name}</CardDescription>
          <CardAction>
            <Badge variant="outline">
              <IconClockCheck />
              {election.status}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="flex-1">
          <CardTitle className="text-xl font-semibold tracking-tight">
            {election.title}
          </CardTitle>
        </CardContent>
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
    </div>
  );
}
