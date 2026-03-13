"use client";

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";

const candidates = [
	{
		code: "1",
		name: "Sarah Chen",
		bio: "Hey my name is Sarah and I'm a third-year Law & Commerce student passionate about student welfare and academic reform. As a President I will extend library hours to 24/7 during exam periods, introduce a student mental health emergency fund, and negotiate better public transport discounts for students.",
	},
	{
		code: "2",
		name: "James Okafor",
		bio: "Second-year Engineering student and current Faculty Representative focused on campus infrastructure. I will expand on-campus bike storage and cycling paths, increase accessibility across all campus buildings, and create more quiet study spaces in high-traffic areas.",
	},
	{
		code: "3",
		name: "Priya Nair",
		bio: "I'm a fourth-year Education student with strong ties to the international student community. I would like to establish a dedicated international student support office, improve orientation programs for first-year students, and launch peer mentoring across all faculties.",
	},
	{
		code: "4",
		name: "Liam Nguyen",
		bio: "Third-year IT student and hackathon organiser advocating for better digital infrastructure. I want to upgrade campus Wi-Fi to handle peak loads, create a student tech lending library, and build a centralised student portal for all services.",
	},
	{
		code: "5",
		name: "Amara Diallo",
		bio: "Second-year Arts student and activist focused on sustainability and student voice. I would like to make all campus events carbon-neutral by 2026, introduce a student referendum system for key decisions, and partner with local businesses for student discounts.",
	},
	{
		code: "6",
		name: "Tom Whitfield",
		bio: "Third-year Business student and entrepreneur focused on employability and career outcomes. I want to expand the careers fair to include more local SMEs, create paid internship pathways within the university, and launch a student startup incubator on campus.",
	},
	{
		code: "7",
		name: "Maya Patel",
		bio: "Fourth-year Psychology student and mental health advocate. I want to double the number of on-campus counsellors, introduce mandatory mental health days, and create peer support networks in every faculty.",
	},
	{
		code: "8",
		name: "Ethan Park",
		bio: "Third-year Media & Communications student and student newspaper editor. I will push for greater transparency in university spending, establish a student ombudsman office, and improve communication between the administration and students.",
	},
	{
		code: "9",
		name: "Fatima Al-Hassan",
		bio: "Second-year Global Studies student passionate about inclusion and diversity. I will launch a cultural exchange program, create safe spaces for minority student groups, and introduce unconscious bias training for all faculty staff.",
	},
	{
		code: "10",
		name: "Daniel Russo",
		bio: "Third-year Economics student focused on student financial wellbeing. I will advocate for an emergency student hardship fund, push for a textbook subsidy scheme, and negotiate reduced fees for postgraduate students.",
	},
	{
		code: "11",
		name: "Chloe Tanaka",
		bio: "Fourth-year Science student and sustainability officer. I will transition all campus cafeterias to zero-waste operations, install more EV charging stations on campus, and push for a student-led sustainability committee with real budget authority.",
	},
	{
		code: "12",
		name: "Marcus Webb",
		bio: "Second-year Sports Science student and varsity athletics captain. I will lobby for extended sports facility hours, introduce free fitness classes for all students, and create an intramural sports league across all campuses.",
	},
];

interface CandidateSelectionProps {
	selected: string | null;
	onSelect: (code: string) => void;
}

export function CandidateSelection({
	selected,
	onSelect,
}: CandidateSelectionProps) {
	return (
		<div className="w-full px-10">
			<RadioGroup
				value={selected ?? ""}
				onValueChange={onSelect}
				className="w-full"
			>
				<Accordion className="w-full">
					{candidates.map((candidate) => (
						<div
							key={candidate.code}
							className="px-4 mb-4 last:mb-0 rounded-lg border bg-white flex"
						>
							<RadioGroupItem
								value={candidate.code}
								id={candidate.code}
								className="mt-4 me-4"
							/>
							<AccordionItem value={candidate.code} className="w-full my-1">
								<div className="flex">
									<Label htmlFor={candidate.code} className="w-full">
										{candidate.name}
									</Label>
									<AccordionTrigger></AccordionTrigger>
								</div>
								<AccordionContent>{candidate.bio}</AccordionContent>
							</AccordionItem>
						</div>
					))}
				</Accordion>
			</RadioGroup>
		</div>
	);
}

export { candidates };
