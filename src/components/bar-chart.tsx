"use client";

import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";

const data = [
	{ name: "1st Year", students: 120 },
	{ name: "2nd Year", students: 98 },
	{ name: "3rd Year", students: 86 },
	{ name: "4th Year", students: 99 },
];

export default function StudentBarChart() {
	return (
		<div>
			<BarChart width={400} height={300} data={data}>
				<CartesianGrid strokeDasharray="3 3" />
				<XAxis dataKey="name" />
				<YAxis />
				<Tooltip />
				<Bar dataKey="students" barSize={40} />
			</BarChart>
		</div>
	);
}
