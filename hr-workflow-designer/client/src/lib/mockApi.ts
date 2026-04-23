/**
 * Mock API Layer
 * Simulates backend API responses for workflow operations
 */

import type { 
  AutomationAction, 
  SimulationResult, 
  WorkflowNode, 
  WorkflowEdge,
  SimulationStep 
} from '@/types/workflow';

// Mock automation actions
const MOCK_AUTOMATIONS: AutomationAction[] = [
  {
    id: 'send_email',
    label: 'Send Email',
    params: ['to', 'subject', 'body']
  },
  {
    id: 'generate_doc',
    label: 'Generate Document',
    params: ['template', 'recipient', 'format']
  },
  {
    id: 'create_ticket',
    label: 'Create Support Ticket',
    params: ['title', 'description', 'priority']
  },
  {
    id: 'notify_slack',
    label: 'Send Slack Notification',
    params: ['channel', 'message']
  },
  {
    id: 'update_database',
    label: 'Update Database Record',
    params: ['table', 'recordId', 'fields']
  }
];

/**
 * Fetch available automation actions
 */
export async function fetchAutomations(): Promise<AutomationAction[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  return MOCK_AUTOMATIONS;
}

/**
 * Validate workflow structure
 */
export function validateWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[]
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Check for at least one start node
  const startNodes = nodes.filter(n => n.type === 'start');
  if (startNodes.length === 0) {
    errors.push('Workflow must have at least one Start node');
  }
  if (startNodes.length > 1) {
    errors.push('Workflow can have only one Start node');
  }

  // Check for at least one end node
  const endNodes = nodes.filter(n => n.type === 'end');
  if (endNodes.length === 0) {
    errors.push('Workflow must have at least one End node');
  }

  // Check for cycles using DFS
  if (hasCycle(nodes, edges)) {
    errors.push('Workflow contains a cycle');
  }

  // Check for disconnected nodes
  const connectedNodeIds = new Set<string>();
  const nodeIds = new Set(nodes.map(n => n.id));

  // Add start nodes as connected
  startNodes.forEach(n => connectedNodeIds.add(n.id));

  // BFS to find all connected nodes
  const queue = [...startNodes];
  while (queue.length > 0) {
    const current = queue.shift()!;
    const outgoing = edges.filter(e => e.source === current.id);
    
    outgoing.forEach(edge => {
      if (!connectedNodeIds.has(edge.target)) {
        connectedNodeIds.add(edge.target);
        const targetNode = nodes.find(n => n.id === edge.target);
        if (targetNode) queue.push(targetNode);
      }
    });
  }

  // Check if all nodes are connected
  nodeIds.forEach(id => {
    if (!connectedNodeIds.has(id)) {
      const node = nodes.find(n => n.id === id);
      errors.push(`Node "${node?.data.title || id}" is disconnected from the workflow`);
    }
  });

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Detect cycles in workflow graph
 */
function hasCycle(nodes: WorkflowNode[], edges: WorkflowEdge[]): boolean {
  const visited = new Set<string>();
  const recursionStack = new Set<string>();

  function dfs(nodeId: string): boolean {
    visited.add(nodeId);
    recursionStack.add(nodeId);

    const outgoing = edges.filter(e => e.source === nodeId);
    for (const edge of outgoing) {
      if (!visited.has(edge.target)) {
        if (dfs(edge.target)) return true;
      } else if (recursionStack.has(edge.target)) {
        return true;
      }
    }

    recursionStack.delete(nodeId);
    return false;
  }

  for (const node of nodes) {
    if (!visited.has(node.id)) {
      if (dfs(node.id)) return true;
    }
  }

  return false;
}

/**
 * Simulate workflow execution
 */
export async function simulateWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[]
): Promise<SimulationResult> {
  const startTime = performance.now();

  // Validate workflow first
  const validation = validateWorkflow(nodes, edges);
  if (!validation.valid) {
    return {
      workflowId: 'simulation-' + Date.now(),
      status: 'failed',
      steps: [],
      errors: validation.errors,
      executionTime: performance.now() - startTime
    };
  }

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const steps: SimulationStep[] = [];
  const nodeMap = new Map(nodes.map(n => [n.id, n]));
  const visited = new Set<string>();

  // Find start node
  const startNode = nodes.find(n => n.type === 'start');
  if (!startNode) {
    return {
      workflowId: 'simulation-' + Date.now(),
      status: 'failed',
      steps: [],
      errors: ['No start node found'],
      executionTime: performance.now() - startTime
    };
  }

  // BFS traversal to simulate execution
  const queue = [startNode.id];
  const processedNodes = new Set<string>();

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    if (processedNodes.has(currentId)) continue;

    const currentNode = nodeMap.get(currentId);
    if (!currentNode) continue;

    processedNodes.add(currentId);

    // Add step
    steps.push({
      nodeId: currentId,
      nodeTitle: currentNode.data.title,
      nodeType: currentNode.type,
      timestamp: new Date().toISOString(),
      status: 'completed',
      message: getNodeExecutionMessage(currentNode)
    });

    // Find next nodes
    const outgoing = edges.filter(e => e.source === currentId);
    for (const edge of outgoing) {
      if (!processedNodes.has(edge.target)) {
        queue.push(edge.target);
      }
    }
  }

  return {
    workflowId: 'simulation-' + Date.now(),
    status: 'success',
    steps,
    executionTime: performance.now() - startTime
  };
}

/**
 * Get execution message for a node
 */
function getNodeExecutionMessage(node: WorkflowNode): string {
  switch (node.type) {
    case 'start':
      return 'Workflow started';
    case 'task':
      return `Task assigned to ${node.data.assignee || 'unassigned'}`;
    case 'approval':
      return `Awaiting approval from ${node.data.approverRole || 'approver'}`;
    case 'automated':
      return `Executing automated action: ${node.data.actionId || 'unknown'}`;
    case 'end':
      return node.data.endMessage || 'Workflow completed';
    default:
      return 'Processing node';
  }
}

/**
 * Export workflow as JSON
 */
export function exportWorkflow(nodes: WorkflowNode[], edges: WorkflowEdge[]): string {
  return JSON.stringify({ nodes, edges }, null, 2);
}

/**
 * Import workflow from JSON
 */
export function importWorkflow(jsonString: string): { nodes: WorkflowNode[]; edges: WorkflowEdge[] } {
  return JSON.parse(jsonString);
}
