"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { IconTrash, IconUserPlus } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function NewClubPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    shortName: "",
    description: "",
    contactEmail: "",
  });
  const [adminEmails, setAdminEmails] = useState<string[]>([""]);

  const handleChange =
    (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleAdminEmailChange = (email: string, value: string) => {
    setAdminEmails((prev) => prev.map((e) => (e === email ? value : e)));
  };

  const addAdminEmail = () => {
    setAdminEmails((prev) => [...prev, ""]);
  };

  const removeAdminEmail = (email: string) => {
    setAdminEmails((prev) => prev.filter((e) => e !== email));
  };

  const handleSubmit = () => {
    // TODO: save to backend
    console.log("New club:", { ...form, adminEmails });
    router.push("/super-admin/clubs");
  };

  return (
    <div className="px-6 lg:px-8 py-6 space-y-6">
      <div>
        <Link
          href="/super-admin/clubs"
          className="text-sm text-muted-foreground hover:underline"
        >
          ← Back to Clubs
        </Link>
        <h1 className="text-3xl font-bold mt-2">New Club</h1>
        <p className="text-muted-foreground mt-1">
          Add a new club to the platform.
        </p>
      </div>

      <div className="flex flex-col gap-y-2 max-w-lg">
        <Field className="py-2">
          <FieldLabel htmlFor="name">Full Club Name</FieldLabel>
          <Input
            id="name"
            placeholder="e.g. Computing and Commerce Association"
            value={form.name}
            onChange={handleChange("name")}
          />
        </Field>

        <Field className="py-2">
          <FieldLabel htmlFor="short-name">
            Short Name / Abbreviation
          </FieldLabel>
          <Input
            id="short-name"
            placeholder="e.g. CCA"
            value={form.shortName}
            onChange={handleChange("shortName")}
          />
        </Field>

        <Field className="py-2">
          <FieldLabel htmlFor="contact-email">Contact Email</FieldLabel>
          <Input
            id="contact-email"
            type="email"
            placeholder="e.g. cca@monash.edu"
            value={form.contactEmail}
            onChange={handleChange("contactEmail")}
          />
        </Field>

        <Field className="py-2">
          <FieldLabel>Description</FieldLabel>
          <Textarea
            placeholder="Brief description of the club..."
            value={form.description}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, description: e.target.value }))
            }
          />
        </Field>

        {/* Registered Admins */}
        <div className="py-2 space-y-3">
          <FieldLabel>Registered Admins</FieldLabel>
          {adminEmails.map((email) => (
            <div key={email} className="flex gap-2 items-center">
              <Input
                type="email"
                placeholder="e.g. admin@student.monash.edu"
                value={email}
                onChange={(e) => handleAdminEmailChange(email, e.target.value)}
              />
              {adminEmails.length > 1 && (
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => removeAdminEmail(email)}
                >
                  <IconTrash className="size-4" />
                </Button>
              )}
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addAdminEmail}
          >
            <IconUserPlus className="size-4 mr-1" />
            Add Admin Email
          </Button>
        </div>

        <div className="flex gap-2 pt-4">
          <Button type="button" onClick={handleSubmit}>
            Create Club
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/super-admin/clubs")}
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}
