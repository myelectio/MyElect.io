"use client";

import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";

const data = [
	{ name: "IT", students: 120 },
	{ name: "Medicine", students: 98 },
	{ name: "Engineering", students: 86 },
	{ name: "Business", students: 99 },
];

export default function StudentVerticalBarChart() {
	return (
		<div>
			<BarChart width={400} height={300} data={data} layout="vertical">
				<CartesianGrid strokeDasharray="3 3" />
				<XAxis />
				<YAxis dataKey="name" />
				<Tooltip />
				<Bar dataKey="students" barSize={40} />
			</BarChart>
		</div>
	);
}
