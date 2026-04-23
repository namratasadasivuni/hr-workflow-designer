/**
 * Workflow Canvas Component
 * Main React Flow canvas for designing workflows
 */

import React, { useCallback, useState } from 'react';
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Background,
  Controls,
  MiniMap,
  NodeTypes,
  useReactFlow,
  ReactFlowProvider
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useWorkflow } from '@/contexts/WorkflowContext';
import { nodeTypes } from '@/components/nodes/CustomNodes';
import type { NodeType } from '@/types/workflow';
import { Trash2, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import './canvas.css';

type CanvasNode = Node & { data: any };
type CanvasEdge = Edge;

function WorkflowCanvasContent() {
  const {
    nodes: workflowNodes,
    edges: workflowEdges,
    addNode,
    addEdge: addWorkflowEdge,
    deleteNode,
    deleteEdge,
    selectNode
  } = useWorkflow();

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [draggedNodeType, setDraggedNodeType] = useState<NodeType | null>(null);
  const { project } = useReactFlow();

  // Sync workflow context to React Flow
  React.useEffect(() => {
    const rfNodes: CanvasNode[] = workflowNodes.map(node => ({
      id: node.id,
      data: { ...node.data },
      position: node.position,
      type: node.type,
      selected: false
    }));
    setNodes(rfNodes);
  }, [workflowNodes, setNodes]);

  React.useEffect(() => {
    const rfEdges = workflowEdges.map(edge => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      animated: true
    }));
    setEdges(rfEdges);
  }, [workflowEdges, setEdges]);

  const handleConnect = useCallback((connection: Connection) => {
    if (connection.source && connection.target) {
      addWorkflowEdge(connection.source, connection.target);
    }
  }, [addWorkflowEdge]);

  const handleNodeClick = useCallback((event: React.MouseEvent, node: any) => {
    selectNode(node.id);
  }, [selectNode]);

  const handleNodeDelete = useCallback((nodeId: string) => {
    deleteNode(nodeId);
  }, [deleteNode]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleEdgeDelete = useCallback((edgeId: string) => {
    deleteEdge(edgeId);
  }, [deleteEdge]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleDragStart = (e: React.DragEvent, nodeType: NodeType) => {
    setDraggedNodeType(nodeType);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();

    if (!draggedNodeType) return;

    const canvasElement = document.querySelector('.react-flow__pane');
    if (!canvasElement) return;

    const rect = canvasElement.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const position = project({ x, y });
    addNode(draggedNodeType, position);
    setDraggedNodeType(null);
  };

  return (
    <div className="workflow-canvas-container">
      <div className="canvas-sidebar">
        <h3>Node Types</h3>
        <div className="node-palette">
          {(['start', 'task', 'approval', 'automated', 'end'] as NodeType[]).map(type => (
            <div
              key={type}
              draggable
              onDragStart={e => handleDragStart(e, type)}
              className={`palette-item palette-${type}`}
            >
              <Plus size={14} />
              <span>{type.charAt(0).toUpperCase() + type.slice(1)}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        className="canvas-main"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={handleConnect}
          onNodeClick={handleNodeClick}
          nodeTypes={nodeTypes as NodeTypes}
          fitView
        >
          <Background />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>
    </div>
  );
}

export function WorkflowCanvas() {
  return (
    <ReactFlowProvider>
      <WorkflowCanvasContent />
    </ReactFlowProvider>
  );
}
