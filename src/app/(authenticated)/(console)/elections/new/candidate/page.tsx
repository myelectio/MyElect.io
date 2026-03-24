"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ConfirmationButton } from "@/components/confirmation-button";
import { StandardButton } from "@/components/standard-button";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Candidate = {
  id: number;
  name: string;
  studentId: string;
  faculty: string;
  bio: string;
};

type Position = {
  id: number;
  name: string;
  candidates: Candidate[];
};

type ElectionForm = {
  electionName: string;
  club: string;
  method: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
};

export default function Page() {
  const router = useRouter();
  const [positions, setPositions] = useState<Position[]>([
    {
      id: 0,
      name: "",
      candidates: [{ id: 0, name: "", studentId: "", faculty: "", bio: "" }],
    },
  ]);

  const [electionForm, setElectionForm] = useState<ElectionForm | null>(null);

  useEffect(() => {
    const savedForm = localStorage.getItem("newElectionForm");
    const savedPositions = localStorage.getItem("newElectionPositions");
    if (savedForm) setElectionForm(JSON.parse(savedForm));
    if (savedPositions) setPositions(JSON.parse(savedPositions));
  }, []);

  const handleNext = () => {
    localStorage.setItem("newElectionPositions", JSON.stringify(positions));
    localStorage.setItem("newElectionForm", JSON.stringify(electionForm));
    router.push("/elections/new/summary");
  };

  function updatePositionName(positionId: number, name: string) {
    setPositions((prev) =>
      prev.map((p) => (p.id !== positionId ? p : { ...p, name })),
    );
  }

  function updateCandidate(
    positionId: number,
    candidateId: number,
    field: keyof Omit<Candidate, "id">,
    value: string,
  ) {
    setPositions((prev) =>
      prev.map((p) => {
        if (p.id !== positionId) return p;
        return {
          ...p,
          candidates: p.candidates.map((c) =>
            c.id !== candidateId ? c : { ...c, [field]: value },
          ),
        };
      }),
    );
  }

  function addPosition() {
    setPositions((prev) => {
      const id = (prev.at(-1)?.id ?? -1) + 1;
      return [
        ...prev,
        {
          id,
          name: "",
          candidates: [
            { id: 0, name: "", studentId: "", faculty: "", bio: "" },
          ],
        },
      ];
    });
  }

  function addCandidate(positionId: number) {
    setPositions((prev) =>
      prev.map((p) => {
        if (p.id !== positionId) return p;
        const id = (p.candidates.at(-1)?.id ?? -1) + 1;
        return {
          ...p,
          candidates: [
            ...p.candidates,
            { id, name: "", studentId: "", faculty: "", bio: "" },
          ],
        };
      }),
    );
  }

  function removeCandidate(positionId: number, candidateId: number) {
    setPositions((prev) =>
      prev.map((p) => {
        if (p.id !== positionId) return p;
        return {
          ...p,
          candidates: p.candidates.filter((c) => c.id !== candidateId),
        };
      }),
    );
  }

  function removePosition(positionId: number) {
    setPositions((prev) => prev.filter((p) => p.id !== positionId));
  }

  return (
    <div>
      <div className="px-4 lg:px-6">
        <div className="relative py-2 mb-4">
          <div className="absolute left-0">
            <StandardButton label="Back" link="/elections/new" />
          </div>
          <div className="text-center mb-4">
            <h2 className="text-3xl font-bold">Candidate Information</h2>
            <p className="text-muted-foreground mb-4">
              Declare positions and their candidates for this election.
            </p>
          </div>
        </div>

        {positions.map((position, positionIndex) => (
          <div
            key={position.id}
            className="border rounded-lg p-6 my-6 space-y-4"
          >
            <div className="flex flex-row items-center justify-between">
              <h2 className="font-semibold">Position {positionIndex + 1}</h2>
              <ConfirmationButton
                label="position"
                clickFunction={() => removePosition(position.id)}
              />
            </div>

            <Field className="max-w-xs">
              <FieldLabel>Position Name</FieldLabel>
              <Input
                type="text"
                placeholder="e.g. President"
                value={position.name}
                onChange={(e) =>
                  updatePositionName(position.id, e.target.value)
                }
              />
            </Field>

            {position.candidates.map((candidate) => (
              <div
                key={`${position.id}-${candidate.id}`}
                className="border rounded-md p-4 space-y-4"
              >
                <div className="flex flex-row items-center justify-between">
                  <h3 className="font-medium">Candidate {candidate.id + 1}</h3>
                  <ConfirmationButton
                    label="Candidate"
                    clickFunction={() =>
                      removeCandidate(position.id, candidate.id)
                    }
                  />
                </div>

                <div className="flex flex-row gap-4">
                  <Field>
                    <FieldLabel>Name</FieldLabel>
                    <Input
                      type="text"
                      placeholder="e.g. John Doe"
                      value={candidate.name}
                      onChange={(e) =>
                        updateCandidate(
                          position.id,
                          candidate.id,
                          "name",
                          e.target.value,
                        )
                      }
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Student ID</FieldLabel>
                    <Input
                      type="text"
                      placeholder="e.g. S123456"
                      value={candidate.studentId}
                      onChange={(e) =>
                        updateCandidate(
                          position.id,
                          candidate.id,
                          "studentId",
                          e.target.value,
                        )
                      }
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Faculty</FieldLabel>
                    <Input
                      type="text"
                      placeholder="e.g. FIT"
                      value={candidate.faculty}
                      onChange={(e) =>
                        updateCandidate(
                          position.id,
                          candidate.id,
                          "faculty",
                          e.target.value,
                        )
                      }
                    />
                  </Field>
                </div>

                <Field>
                  <FieldLabel>Candidate Short Bio</FieldLabel>
                  <Textarea
                    placeholder="Write details about this candidate..."
                    value={candidate.bio}
                    onChange={(e) =>
                      updateCandidate(
                        position.id,
                        candidate.id,
                        "bio",
                        e.target.value,
                      )
                    }
                  />
                </Field>
              </div>
            ))}

            <div className="flex flex-row items-center justify-between p-2">
              <Button type="button" onClick={() => addCandidate(position.id)}>
                + Add Candidate
              </Button>
            </div>
          </div>
        ))}

        <div className="flex flex-row items-center justify-between py-4">
          <Button type="button" onClick={addPosition}>
            + Add Position
          </Button>
          <Button type="button" onClick={handleNext}>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
