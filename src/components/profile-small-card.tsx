import {
	IconCalendar,
	IconCircle,
	IconMail,
	IconPencil,
	IconPhone,
	IconSchool,
	IconUser,
} from "@tabler/icons-react";
import {
	Card,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

type DataItem = {
	label: string;
	value: string;
};

type DataCard = {
	items: DataItem[];
};

export function ProfileSmallCard({ data }: { data: DataCard[] }) {
	return (
		<div>
			<div className="grid grid-cols gap-4">
				{data.map((card, cardIndex) => (
					<Card key={cardIndex} className="@container/card">
						<CardHeader>
							{card.items.map((item, itemIndex) => {
								return (
									<CardDescription key={itemIndex}>
										<div className="flex gap-2">
											<strong>{item.label}:</strong> {item.value}
										</div>
									</CardDescription>
								);
							})}
						</CardHeader>
					</Card>
				))}
			</div>
		</div>
	);
}
