/**
 * Workflow Context
 * Centralized state management for workflow data and operations
 */

import React, { createContext, useContext, useState, useCallback } from 'react';
import type { WorkflowNode, WorkflowEdge, NodeType, NodeData } from '@/types/workflow';
import { nanoid } from 'nanoid';

interface WorkflowContextType {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  selectedNodeId: string | null;
  
  // Node operations
  addNode: (type: NodeType, position: { x: number; y: number }) => void;
  updateNode: (id: string, data: Partial<NodeData>) => void;
  deleteNode: (id: string) => void;
  selectNode: (id: string | null) => void;
  
  // Edge operations
  addEdge: (source: string, target: string) => void;
  deleteEdge: (id: string) => void;
  
  // Workflow operations
  clearWorkflow: () => void;
  getSelectedNode: () => WorkflowNode | null;
}

const WorkflowContext = createContext<WorkflowContextType | undefined>(undefined);

export function WorkflowProvider({ children }: { children: React.ReactNode }) {
  const [nodes, setNodes] = useState<WorkflowNode[]>([]);
  const [edges, setEdges] = useState<WorkflowEdge[]>([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const getDefaultNodeData = (type: NodeType): NodeData => {
    switch (type) {
      case 'start':
        return { title: 'Start' };
      case 'task':
        return { title: 'New Task', description: '', assignee: '', dueDate: '' };
      case 'approval':
        return { title: 'Approval', approverRole: 'Manager', autoApproveThreshold: 0 };
      case 'automated':
        return { title: 'Automated Step', actionId: '', actionParams: {} };
      case 'end':
        return { title: 'End', endMessage: 'Workflow completed', summaryFlag: false };
      default:
        return { title: 'Node' };
    }
  };

  const addNode = useCallback((type: NodeType, position: { x: number; y: number }) => {
    const newNode: WorkflowNode = {
      id: nanoid(),
      type,
      data: getDefaultNodeData(type),
      position
    };
    setNodes(prev => [...prev, newNode]);
  }, []);

  const updateNode = useCallback((id: string, data: Partial<NodeData>) => {
    setNodes(prev =>
      prev.map(node =>
        node.id === id
          ? { ...node, data: { ...node.data, ...data } }
          : node
      )
    );
  }, []);

  const deleteNode = useCallback((id: string) => {
    setNodes(prev => prev.filter(node => node.id !== id));
    setEdges(prev => prev.filter(edge => edge.source !== id && edge.target !== id));
    if (selectedNodeId === id) {
      setSelectedNodeId(null);
    }
  }, [selectedNodeId]);

  const selectNode = useCallback((id: string | null) => {
    setSelectedNodeId(id);
  }, []);

  const addEdge = useCallback((source: string, target: string) => {
    // Prevent self-loops
    if (source === target) return;

    // Prevent duplicate edges
    if (edges.some(e => e.source === source && e.target === target)) return;

    const newEdge: WorkflowEdge = {
      id: `${source}-${target}`,
      source,
      target
    };
    setEdges(prev => [...prev, newEdge]);
  }, [edges]);

  const deleteEdge = useCallback((id: string) => {
    setEdges(prev => prev.filter(edge => edge.id !== id));
  }, []);

  const clearWorkflow = useCallback(() => {
    setNodes([]);
    setEdges([]);
    setSelectedNodeId(null);
  }, []);

  const getSelectedNode = useCallback(() => {
    return selectedNodeId ? nodes.find(n => n.id === selectedNodeId) || null : null;
  }, [nodes, selectedNodeId]);

  const value: WorkflowContextType = {
    nodes,
    edges,
    selectedNodeId,
    addNode,
    updateNode,
    deleteNode,
    selectNode,
    addEdge,
    deleteEdge,
    clearWorkflow,
    getSelectedNode
  };

  return (
    <WorkflowContext.Provider value={value}>
      {children}
    </WorkflowContext.Provider>
  );
}

export function useWorkflow() {
  const context = useContext(WorkflowContext);
  if (!context) {
    throw new Error('useWorkflow must be used within WorkflowProvider');
  }
  return context;
}
