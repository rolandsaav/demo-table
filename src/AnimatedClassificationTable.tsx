import React, { useEffect, useState } from "react";
import rawData from "./classifications.json";
import "./AnimatedClassificationTable.css";

type Status = "Completed" | "Classifying" | "Checking";

type ClassificationFromJson = {
	description: string;
	hts_code: string;
	cross_rulings: unknown[];
	date: string | null;
	status: "Completed" | "Classifying" | "Pending" | "Checking"; // JSON can still have Pending
	documents: unknown[];
};

type Classification = {
	id: number;
	description: string;
	hts_code: string;
	status: Status;
	date: Date;
};

const initialData: Classification[] = (rawData as ClassificationFromJson[]).map(
	(item, index) => {
		// Normalize Pending → Classifying so we never show "Needs input"
		const normalizedStatus: Status =
			item.status === "Pending" ? "Classifying" : item.status;

		console.log(item.description)
		return {
			id: index + 1,
			description: item.description,
			hts_code: item.hts_code,
			status: normalizedStatus,
			date: item.date ? new Date(item.date) : new Date(),
		};

	}
);

function getNextStatus(current: Status): Status {
	if (current === "Completed") return current;
	if (current === "Checking") return "Classifying";
	return "Completed"; // Classifying → Completed
}

export default function AnimatedClassificationsTable() {
	const [data, setData] = useState<Classification[]>(initialData);

	// Status animation effect
	useEffect(() => {
		const interval = setInterval(() => {
			setData((prev) =>
				prev.map((item) => {
					// Randomly advance non-completed rows
					if (Math.random() < 0.2 && item.status !== "Completed") {
						const nextStatus = getNextStatus(item.status);
						return { ...item, status: nextStatus };
					}
					return item;
				})
			);
		}, 1000);

		return () => clearInterval(interval);
	}, []);

	const renderStatusTag = (status: Status) => {
		if (status === "Completed") {
			return <span className="tag tag--classified">Classified</span>;
		}

		// Both Classifying and Checking share the spinner look
		return (
			<span className="tag tag--classifying">
				<span className="spinner" /> Classifying…
			</span>
		);
	};

	return (
		<div className="classifications-container">
			<table className="classifications-table">
				<colgroup>
					<col className="col-description" />
					<col />
					<col />
					<col />
				</colgroup>
				<thead>
					<tr>
						<th>Description</th>
						<th>Status</th>
						<th>HTS Code</th>
						<th>Date</th>
					</tr>
				</thead>
				<tbody>
					{data.map((row) => (
						<tr key={row.id}>
							<td className="description-cell">{row.description}</td>
							<td>{renderStatusTag(row.status)}</td>
							<td className="hts-cell">
								{/* Information "actually shows up" once Completed */}
								{row.status === "Completed" ? row.hts_code : ""}
							</td>
							<td>{row.date.toLocaleDateString("en-US")}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

