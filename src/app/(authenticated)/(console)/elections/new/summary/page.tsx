"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ProfileSmallCard } from "@/components/profile-small-card";
import { StandardButton } from "@/components/standard-button";
import { Button } from "@/components/ui/button";
import { clubs } from "@/data/clubs";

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
  const [electionForm, setElectionForm] = useState<ElectionForm | null>(null);
  const [positions, setPositions] = useState<Position[]>([]);

  useEffect(() => {
    const savedForm = localStorage.getItem("newElectionForm");
    const savedPositions = localStorage.getItem("newElectionPositions");
    if (savedForm) setElectionForm(JSON.parse(savedForm));
    if (savedPositions) setPositions(JSON.parse(savedPositions));
  }, []);

  if (!electionForm) return <p>Loading...</p>;

  const handleSave = () => {
    // TODO: save to backend
    console.log("Saving election:", { electionForm, positions });

    // Clear localStorage
    localStorage.removeItem("newElectionForm");
    localStorage.removeItem("newElectionPositions");

    // Redirect to club page
    const club = clubs.find(
      (c) => c.name === electionForm.club || c.shortName === electionForm.club,
    );
    router.push(club ? `/clubs/${club.id}` : "/dashboard");
  };

  const eventDetail = [
    {
      id: "event-detail",
      items: [
        { label: "Club Name", value: electionForm.club },
        { label: "Election Name", value: electionForm.electionName },
        { label: "Method", value: electionForm.method },
        { label: "Start Date", value: electionForm.startDate },
        { label: "Start Time", value: electionForm.startTime },
        { label: "End Date", value: electionForm.endDate },
        { label: "End Time", value: electionForm.endTime },
      ],
    },
  ];

  const candidateDetail = positions.map((position) => ({
    position: position.name || `Position ${position.id + 1}`,
    candidates: position.candidates.map((c) => ({
      items: [
        { label: "Name", value: c.name },
        { label: "Student ID", value: c.studentId },
        { label: "Faculty", value: c.faculty },
        { label: "Bio", value: c.bio },
      ],
    })),
  }));

  return (
    <div className="px-4 lg:px-6">
      <div className="relative py-2 mb-4">
        <div className="relative py-6 mb-4">
          <div className="absolute left-0">
            <StandardButton label="Back" link="/elections/new/candidate" />
          </div>
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-2">Voting Event Summary</h2>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-10 gap-4">
        <div className="col-span-4 space-y-4">
          <div className="flex flex-row justify-between">
            <h3 className="text-xl font-semibold px-2">Event Detail</h3>
            <StandardButton label="Edit Event Detail" link="/elections/new" />
          </div>
          <ProfileSmallCard data={eventDetail} />
        </div>

        <div className="col-span-6 space-y-4 mb-4">
          {candidateDetail.map((data) => (
            <div key={data.position}>
              <div className="flex flex-row justify-between">
                <h3 className="text-xl font-semibold px-2 mb-4">
                  {data.position}
                </h3>
                <StandardButton
                  label="Edit Candidate Detail"
                  link="/elections/new/candidate"
                />
              </div>
              <ProfileSmallCard data={data.candidates} />
            </div>
          ))}
        </div>
      </div>

      <Button type="button" onClick={handleSave}>
        Save
      </Button>
    </div>
  );
}
