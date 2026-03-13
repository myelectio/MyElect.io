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
		code: "amara-diallo",
		name: "Amara Diallo",
		bio: "Second-year Arts student and activist focused on sustainability and student voice. I would like to make all campus events carbon-neutral by 2026, introduce a student referendum system for key decisions, and partner with local businesses for student discounts",
	},
	{
		code: "tom-whitfield",
		name: "Tom Whitfield",
		bio: "Third-year Business student and entrepreneur focused on employability and career outcomes. I want to expand the careers fair to include more local SMEs, create paid internship pathways within the university, and launch a student startup incubator on campus",
	},
];

export function CandidateSelection() {
	return (
		<RadioGroup defaultValue="comfortable" className="w-full px-10">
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
	);
}
