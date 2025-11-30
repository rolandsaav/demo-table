import AnimatedClassificationsTable from "./AnimatedClassificationTable.jsx";
import AnimatedPipelineStrip from "./AnimatedPipelineStrip.jsx";

export default function App() {
	return (
		<div style={{ padding: "2rem", backgroundColor: "#fff", minHeight: "100vh" }}>
			<AnimatedPipelineStrip />
			<div style={{ marginTop: "2rem" }}>
				<AnimatedClassificationsTable />
			</div>
		</div>
	);
}


