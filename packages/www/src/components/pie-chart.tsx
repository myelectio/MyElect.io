"use client";

import { Pie, PieChart, Tooltip } from "recharts";

const data = [
	{ name: "Voted", value: 3200 },
	{ name: "Not Voted", value: 5400 },
];

export default function PieChartComponent() {
	return (
		<div>
			<PieChart width={400} height={300}>
				<Pie
					data={data}
					dataKey="value"
					innerRadius={60}
					outerRadius={100}
					label={({ name, percent }) =>
						`${name}: ${((percent ?? 0) * 100).toFixed(0)}%`
					}
				/>
				<Tooltip />
			</PieChart>
		</div>
	);
}
