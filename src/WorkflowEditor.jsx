import React from "react";
import ApsEdge from "./ApsEdge";
import {
  ReactFlow,
  Background,
  Controls,
  Handle,
  Position,
  useNodesState,
  useEdgesState,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";
import "./WorkflowEditor.css";

const edgeTypes = {
  aps: ApsEdge,
};

function PipelineNode({ data }) {
  const classes = ["aps-node"];
  if (data.variant) classes.push(`aps-node--${data.variant}`);

  return (
    <div className={classes.join(" ")}>

      {/* XYFlow REQUIRED: explicit IDs fix missing-handle error */}
      <Handle id="left" type="target" position={Position.Left} className="xflow-handle" />
      <Handle id="right" type="source" position={Position.Right} className="xflow-handle" />

      <div className="aps-node-header">
        <span className="aps-node-label">{data.label}</span>
      </div>

      {data.subtitle && (
        <div className="aps-node-subtitle">{data.subtitle}</div>
      )}
    </div>
  );
}

const nodeTypes = { pipelineNode: PipelineNode };

export default function WorkflowEditor() {
  const initialNodes = [
    {
      id: "ocr1",
      type: "pipelineNode",
      position: { x: 0, y: 0 },
      data: { label: "OCR", subtitle: "BOM.pdf", variant: "muted" },
    },
    {
      id: "ocr2",
      type: "pipelineNode",
      position: { x: 0, y: 150 },
      data: { label: "OCR", subtitle: "Invoice.pdf", variant: "muted" },
    },
    {
      id: "classify",
      type: "pipelineNode",
      position: { x: 280, y: 75 },
      data: { label: "Classifying", subtitle: "In progress", variant: "success" },
    },
    {
      id: "generate-report",
      type: "pipelineNode",
      position: { x: 540, y: 75 },
      data: { label: "Generate Report", subtitle: "Generating", variant: "primary" },
    },
    {
      id: "export",
      type: "pipelineNode",
      position: { x: 820, y: 75 },
      data: { label: "Export", subtitle: "Waiting for input", variant: "muted" },
    },
  ];

  const initialEdges = [
    { id: "e1", source: "ocr1", target: "classify", sourceHandle: "right", targetHandle: "left" },
    { id: "e2", source: "ocr2", target: "classify", sourceHandle: "right", targetHandle: "left" },
    { id: "e3", type: "aps", source: "classify", target: "generate-report", sourceHandle: "right", targetHandle: "left" },
    { id: "e4", source: "generate-report", target: "export", sourceHandle: "right", targetHandle: "left" },
  ];

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div style={{ width: "100%", height: "600px" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
