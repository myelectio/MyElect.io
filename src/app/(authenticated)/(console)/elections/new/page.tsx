"use client";

import { format } from "date-fns";
import { enAU } from "date-fns/locale";
import { ChevronDownIcon } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const items = [
  { label: "Plurality", value: "plurality" },
  { label: "Preferential", value: "preferential" },
];

export default function NewElectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const clubName = searchParams.get("club") ?? "";

  const [electionName, setElectionName] = React.useState("");
  const [club, setClub] = React.useState(clubName);
  const [method, setMethod] = React.useState("");
  const [startDateOpen, setStartDateOpen] = React.useState(false);
  const [startDate, setStartDate] = React.useState<Date | undefined>(undefined);
  const [startTime, setStartTime] = React.useState("00:00");
  const [endDateOpen, setEndDateOpen] = React.useState(false);
  const [endDate, setEndDate] = React.useState<Date | undefined>(undefined);
  const [endTime, setEndTime] = React.useState("00:00");

  // Load existing data if coming back from candidate page
  React.useEffect(() => {
    const saved = localStorage.getItem("newElectionForm");
    if (saved) {
      const parsed = JSON.parse(saved);
      setElectionName(parsed.electionName ?? "");
      setClub(parsed.club ?? clubName);
      setMethod(parsed.method ?? "");
      setStartTime(parsed.startTime ?? "00:00");
      setEndTime(parsed.endTime ?? "00:00");
      if (parsed.startDate) setStartDate(new Date(parsed.startDate));
      if (parsed.endDate) setEndDate(new Date(parsed.endDate));
    }
  }, [clubName]);

  const handleNext = () => {
    localStorage.setItem(
      "newElectionForm",
      JSON.stringify({
        electionName,
        club,
        method,
        startDate: startDate?.toISOString(),
        startTime,
        endDate: endDate?.toISOString(),
        endTime,
      }),
    );
    router.push("/elections/new/candidate");
  };

  return (
    <div className="flex flex-col gap-y-4">
      <div>
        <h2 className="text-3xl font-semibold tracking-tight mb-2">
          Create New Election
        </h2>
        <p className="text-sm text-muted-foreground">
          Use the form below to create a new voting event for your organisation.
        </p>
      </div>

      <div className="flex flex-col gap-y-4">
        <h4 className="text-xl font-semibold py-4">Election Details</h4>

        <Field className="py-2">
          <FieldLabel htmlFor="name">Election Name</FieldLabel>
          <Input
            id="name"
            name="name"
            placeholder="e.g. 2026 Executive Election"
            value={electionName}
            onChange={(e) => setElectionName(e.target.value)}
          />
        </Field>

        <Field className="py-2">
          <FieldLabel htmlFor="club">Club Name</FieldLabel>
          <Input
            id="club"
            name="club"
            value={club}
            onChange={(e) => setClub(e.target.value)}
            placeholder="e.g. Monash Computing Association"
          />
        </Field>

        <Field className="py-2">
          <FieldLabel htmlFor="method">Election Method</FieldLabel>
          <Select
            items={items}
            value={method}
            onValueChange={(value) => setMethod(value ?? "")}
          >
            {" "}
            <SelectTrigger>
              <SelectValue placeholder="Select the method for this election" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>

        <FieldGroup className="flex-row py-2">
          <Field>
            <FieldLabel htmlFor="start-date">
              Election Start Date and Time
            </FieldLabel>
            <Popover open={startDateOpen} onOpenChange={setStartDateOpen}>
              <PopoverTrigger
                render={
                  <Button
                    variant="outline"
                    id="start-date"
                    className="w-32 justify-between font-normal"
                  >
                    {startDate
                      ? format(startDate, "PPPP", { locale: enAU })
                      : "Select date"}
                    <ChevronDownIcon data-icon="inline-end" />
                  </Button>
                }
              />
              <PopoverContent
                className="w-auto overflow-hidden p-0"
                align="start"
              >
                <Calendar
                  mode="single"
                  selected={startDate}
                  captionLayout="dropdown"
                  defaultMonth={startDate ?? new Date()}
                  onSelect={(date) => {
                    setStartDate(date);
                    setStartDateOpen(false);
                  }}
                />
              </PopoverContent>
            </Popover>
          </Field>
          <Field className="w-32">
            <FieldLabel htmlFor="start-time">Time</FieldLabel>
            <Input
              type="time"
              id="start-time"
              step="1"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="appearance-none bg-background [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
            />
          </Field>
        </FieldGroup>

        <FieldGroup className="flex-row py-2">
          <Field>
            <FieldLabel htmlFor="end-date">
              Election End Date and Time
            </FieldLabel>
            <Popover open={endDateOpen} onOpenChange={setEndDateOpen}>
              <PopoverTrigger
                render={
                  <Button
                    variant="outline"
                    id="end-date"
                    className="w-32 justify-between font-normal"
                  >
                    {endDate
                      ? format(endDate, "PPPP", { locale: enAU })
                      : "Select date"}
                    <ChevronDownIcon data-icon="inline-end" />
                  </Button>
                }
              />
              <PopoverContent
                className="w-auto overflow-hidden p-0"
                align="start"
              >
                <Calendar
                  mode="single"
                  selected={endDate}
                  captionLayout="dropdown"
                  defaultMonth={endDate ?? new Date()}
                  onSelect={(date) => {
                    setEndDate(date);
                    setEndDateOpen(false);
                  }}
                />
              </PopoverContent>
            </Popover>
          </Field>
          <Field className="w-32">
            <FieldLabel htmlFor="end-time">Time</FieldLabel>
            <Input
              type="time"
              id="end-time"
              step="1"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="appearance-none bg-background [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
            />
          </Field>
        </FieldGroup>

        <div>
          <Button type="button" onClick={handleNext}>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
