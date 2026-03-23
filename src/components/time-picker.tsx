"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format, parse, isValid } from "date-fns";
import { ChevronDownIcon } from "lucide-react";

export function DatePickerTime({
  label,
  value,
  onChange,
}: {
  label?: string;
  value?: string;
  onChange?: (value: string) => void;
}) {
  const [open, setOpen] = React.useState(false);

  const datePart = value?.split(" ")[0] ?? "";
  const timePart = value?.split(" ")[1] ?? "10:30";

  const parsed = datePart
    ? parse(datePart, "yyyy-MM-dd", new Date())
    : undefined;
  const selectedDate = parsed && isValid(parsed) ? parsed : undefined;

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return;
    const formatted = format(date, "yyyy-MM-dd");
    onChange?.(`${formatted} ${timePart}`);
    setOpen(false);
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = e.target.value.slice(0, 5); // HH:MM
    onChange?.(`${datePart} ${time}`);
  };

  return (
    <FieldGroup className="max-w-xs">
      <div className="flex flex-row gap-2">
        <Field>
          <FieldLabel className="justify-between" htmlFor="date-picker">
            {label}
          </FieldLabel>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger>
              <Button
                variant="outline"
                id="date-picker"
                className="w-full justify-start font-normal"
              >
                {selectedDate ? format(selectedDate, "PPP") : "Select date"}
                <ChevronDownIcon />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="w-auto overflow-hidden p-0"
              align="start"
            >
              <Calendar
                mode="single"
                selected={selectedDate}
                captionLayout="dropdown"
                defaultMonth={selectedDate!}
                onSelect={handleDateSelect}
              />
            </PopoverContent>
          </Popover>
        </Field>
        <Field className="w-32">
          <FieldLabel htmlFor="time-picker">Time</FieldLabel>
          <Input
            type="time"
            id="time-picker"
            step="60"
            value={timePart}
            onChange={handleTimeChange}
            className="appearance-none bg-background [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
          />
        </Field>
      </div>
    </FieldGroup>
  );
}
