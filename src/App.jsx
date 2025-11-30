import AnimatedClassificationsTable from "./AnimatedClassificationTable.jsx";
import AnimatedPipelineStrip from "./AnimatedPipelineStrip.jsx";
import WorkflowEditor from "./WorkflowEditor.jsx";

export default function App() {
	return (
		<div style={{ padding: "2rem", backgroundColor: "#fff", minHeight: "100vh" }}>
			<AnimatedPipelineStrip />
      <WorkflowEditor />
			<div style={{ marginTop: "2rem" }}>
				<AnimatedClassificationsTable />
			</div>
		</div>
	);
}


