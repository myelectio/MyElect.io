"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TextForm } from "@/components/text-form";
import { clubs } from "@/data/clubs";

export default function RequestAccessPage() {
  const [club, setClub] = useState("");
  const [role, setRole] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const roleItems = [
    { label: "Club Admin", value: "club-admin" },
    { label: "Viewer", value: "viewer" },
  ];

  const handleSubmit = () => {
    // TODO: send to backend
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="px-6 lg:px-8 py-6 space-y-4">
        <h1 className="text-3xl font-bold">Request Submitted</h1>
        <p className="text-muted-foreground">
          Your access request has been submitted. A super admin will review and
          approve your request shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="px-6 lg:px-8 py-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Request Access</h1>
        <p className="text-muted-foreground mt-1">
          Submit a request to gain access to manage a club's elections.
        </p>
      </div>

      <div className="flex flex-col gap-y-4 max-w-lg">
        <Field className="py-2">
          <FieldLabel htmlFor="full-name">Full Name</FieldLabel>
          <Input id="full-name" placeholder="e.g. John Doe" />
        </Field>

        <Field className="py-2">
          <FieldLabel htmlFor="email">University Email</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="e.g. john.doe@student.monash.edu"
          />
        </Field>

        <Field className="py-2">
          <FieldLabel htmlFor="student-id">Student ID</FieldLabel>
          <Input id="student-id" placeholder="e.g. S123456" />
        </Field>

        <Field className="py-2">
          <FieldLabel>Club</FieldLabel>
          <Select
            items={clubs.map((c) => ({ label: c.name, value: c.id }))}
            onValueChange={(v) => setClub(v ?? "")}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select a club" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {clubs.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>

        <Field className="py-2">
          <TextForm
            label="Reason for Access"
            placeholder="Briefly explain why you need access to manage this club's elections..."
          />
        </Field>

        <div className="pt-2">
          <Button type="button" onClick={handleSubmit}>
            Submit Request
          </Button>
        </div>
      </div>
    </div>
  );
}
