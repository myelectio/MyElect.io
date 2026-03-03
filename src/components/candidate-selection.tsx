import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";

const items = [
	{
		value: "plans",
		trigger: "What subscription plans do you offer?",
		content:
			"We offer three subscription tiers: Starter ($9/month), Professional ($29/month), and Enterprise ($99/month). Each plan includes increasing storage limits, API access, priority support, and team collaboration features.",
	},
	{
		value: "billing",
		trigger: "How does billing work?",
		content:
			"Billing occurs automatically at the start of each billing cycle. We accept all major credit cards, PayPal, and ACH transfers for enterprise customers. You'll receive an invoice via email after each payment.",
	},
	{
		value: "cancel",
		trigger: "How do I cancel my subscription?",
		content:
			"You can cancel your subscription anytime from your account settings. There are no cancellation fees or penalties. Your access will continue until the end of your current billing period.",
	},
];

export function CandidateSelection() {
	return (
		<RadioGroup defaultValue="comfortable" className="w-full px-10">
			<Accordion type="single" collapsible className="w-full">
				{items.map((item) => (
					<div
						key={item.value}
						className="px-4 mb-4 last:mb-0 rounded-lg border bg-white flex"
					>
						<RadioGroupItem
							value={item.value}
							id={item.value}
							className="mt-4 me-4"
						/>
						<AccordionItem value={item.value} className="w-full">
							<div className="flex">
								<Label htmlFor={item.value} className="w-full">
									{item.trigger}
								</Label>
								<AccordionTrigger></AccordionTrigger>
							</div>
							<AccordionContent>{item.content}</AccordionContent>
						</AccordionItem>
					</div>
				))}
			</Accordion>
		</RadioGroup>
	);
}
