import { Card, CardDescription, CardHeader } from "@/components/ui/card";

type DataItem = {
  label: string;
  value: string;
};

type DataCard = {
  id?: string;
  items: DataItem[];
};

export function ProfileSmallCard({ data }: { data: DataCard[] }) {
  return (
    <div>
      <div className="grid grid-cols gap-4">
        {data.map((card, index) => (
          <Card key={card.id ?? index} className="@container/card">
            <CardHeader>
              {card.items.map((item) => (
                <CardDescription key={item.label}>
                  <div className="flex gap-2">
                    <strong>{item.label}:</strong> {item.value}
                  </div>
                </CardDescription>
              ))}
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
