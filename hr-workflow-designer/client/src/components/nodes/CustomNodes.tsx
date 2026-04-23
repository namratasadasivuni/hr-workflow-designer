/**
 * Custom React Flow Nodes
 * Node components for different workflow node types
 */

import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { useWorkflow } from '@/contexts/WorkflowContext';
import type { NodeData } from '@/types/workflow';
import { Play, CheckCircle, Zap, Flag, LogOut } from 'lucide-react';
import './nodes.css';

interface CustomNodeProps extends NodeProps {
  data: NodeData;
}

// Start Node
export function StartNode({ data, id, selected }: CustomNodeProps) {
  const { selectNode } = useWorkflow();

  return (
    <div
      className={`node start-node ${selected ? 'selected' : ''}`}
      onClick={() => selectNode(id)}
    >
      <div className="node-icon">
        <Play size={20} />
      </div>
      <div className="node-content">
        <div className="node-title">{data.title}</div>
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

// Task Node
export function TaskNode({ data, id, selected }: CustomNodeProps) {
  const { selectNode } = useWorkflow();

  return (
    <div
      className={`node task-node ${selected ? 'selected' : ''}`}
      onClick={() => selectNode(id)}
    >
      <Handle type="target" position={Position.Left} />
      <div className="node-content">
        <div className="node-title">{data.title}</div>
        {data.description && (
          <div className="node-description">{data.description}</div>
        )}
        {data.assignee && (
          <div className="node-meta">Assignee: {data.assignee}</div>
        )}
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

// Approval Node
export function ApprovalNode({ data, id, selected }: CustomNodeProps) {
  const { selectNode } = useWorkflow();

  return (
    <div
      className={`node approval-node ${selected ? 'selected' : ''}`}
      onClick={() => selectNode(id)}
    >
      <Handle type="target" position={Position.Left} />
      <div className="node-icon">
        <CheckCircle size={20} />
      </div>
      <div className="node-content">
        <div className="node-title">{data.title}</div>
        {data.approverRole && (
          <div className="node-meta">Role: {data.approverRole}</div>
        )}
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

// Automated Step Node
export function AutomatedStepNode({ data, id, selected }: CustomNodeProps) {
  const { selectNode } = useWorkflow();

  return (
    <div
      className={`node automated-node ${selected ? 'selected' : ''}`}
      onClick={() => selectNode(id)}
    >
      <Handle type="target" position={Position.Left} />
      <div className="node-icon">
        <Zap size={20} />
      </div>
      <div className="node-content">
        <div className="node-title">{data.title}</div>
        {data.actionId && (
          <div className="node-meta">Action: {data.actionId}</div>
        )}
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

// End Node
export function EndNode({ data, id, selected }: CustomNodeProps) {
  const { selectNode } = useWorkflow();

  return (
    <div
      className={`node end-node ${selected ? 'selected' : ''}`}
      onClick={() => selectNode(id)}
    >
      <Handle type="target" position={Position.Left} />
      <div className="node-icon">
        <LogOut size={20} />
      </div>
      <div className="node-content">
        <div className="node-title">{data.title}</div>
        {data.summaryFlag && (
          <div className="node-meta">Summary: Enabled</div>
        )}
      </div>
    </div>
  );
}

// Node type mapping
export const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedStepNode,
  end: EndNode
};
