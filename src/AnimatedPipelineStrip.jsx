import React from "react";
import "./AnimatedPipelineStrip.css";

export default function AnimatedPipelineStrip() {
	return (
		<div className="aps-container">
			<div className="aps-track">
				<Stage
					label="Received"
					subtitle="Waiting to be reviewed"
					variant="muted"
				/>
				<Connector />
				<Stage
					label="Classifying"
					subtitle="In progress"
					variant="primary"
					animatedDot
				/>
				<Connector />
				<Stage
					label="Classified"
					subtitle="HTS assigned"
					variant="success"
				/>
			</div>
		</div>
	);
}

function Stage({ label, subtitle, variant, animatedDot }) {
	return (
		<div className={`aps-stage aps-stage--${variant}`}>
			<div className="aps-stage-header">
				{animatedDot && <span className="aps-pulse-dot" />}
				<span className="aps-stage-label">{label}</span>
			</div>
			<span className="aps-stage-subtitle">{subtitle}</span>
		</div>
	);
}

function Connector() {
	return (
		<div className="aps-connector">
			<div className="aps-connector-line">
				<div className="aps-connector-glow" />
			</div>
		</div>
	);
}

