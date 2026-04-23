/**
 * Node Configuration Forms
 * Forms for editing different node types
 */

import React, { useState } from 'react';
import { useWorkflow } from '@/contexts/WorkflowContext';
import type { WorkflowNode, NodeData } from '@/types/workflow';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Trash2 } from 'lucide-react';
import './forms.css';

interface NodeFormProps {
  node: WorkflowNode;
}

// Start Node Form
export function StartNodeForm({ node }: NodeFormProps) {
  const { updateNode } = useWorkflow();
  const [metadata, setMetadata] = useState<Record<string, string>>(
    node.data.metadata || {}
  );

  const handleAddMetadata = () => {
    setMetadata(prev => ({ ...prev, [`key_${Date.now()}`]: '' }));
  };

  const handleMetadataChange = (key: string, value: string) => {
    setMetadata(prev => ({ ...prev, [key]: value }));
    updateNode(node.id, { metadata });
  };

  const handleRemoveMetadata = (key: string) => {
    setMetadata(prev => {
      const newMetadata = { ...prev };
      delete newMetadata[key];
      return newMetadata;
    });
  };

  return (
    <div className="node-form">
      <div className="form-group">
        <Label htmlFor="title">Start Title</Label>
        <Input
          id="title"
          value={node.data.title}
          onChange={e => updateNode(node.id, { title: e.target.value })}
          placeholder="Enter start node title"
        />
      </div>

      <div className="form-section">
        <div className="form-section-header">
          <h4>Metadata</h4>
          <Button
            size="sm"
            variant="outline"
            onClick={handleAddMetadata}
            className="gap-1"
          >
            <Plus size={14} /> Add
          </Button>
        </div>

        {Object.entries(metadata).map(([key, value]) => (
          <div key={key} className="metadata-pair">
            <Input
              placeholder="Key"
              value={key}
              disabled
              className="metadata-key"
            />
            <Input
              placeholder="Value"
              value={value}
              onChange={e => handleMetadataChange(key, e.target.value)}
              className="metadata-value"
            />
            <Button
              size="sm"
              variant="ghost"
              onClick={() => handleRemoveMetadata(key)}
            >
              <Trash2 size={14} />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Task Node Form
export function TaskNodeForm({ node }: NodeFormProps) {
  const { updateNode } = useWorkflow();
  const [customFields, setCustomFields] = useState<Record<string, string>>(
    node.data.customFields || {}
  );

  const handleAddCustomField = () => {
    setCustomFields(prev => ({ ...prev, [`field_${Date.now()}`]: '' }));
  };

  const handleCustomFieldChange = (key: string, value: string) => {
    setCustomFields(prev => ({ ...prev, [key]: value }));
    updateNode(node.id, { customFields });
  };

  const handleRemoveCustomField = (key: string) => {
    setCustomFields(prev => {
      const newFields = { ...prev };
      delete newFields[key];
      return newFields;
    });
  };

  return (
    <div className="node-form">
      <div className="form-group">
        <Label htmlFor="title">Task Title *</Label>
        <Input
          id="title"
          value={node.data.title}
          onChange={e => updateNode(node.id, { title: e.target.value })}
          placeholder="Enter task title"
          required
        />
      </div>

      <div className="form-group">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={node.data.description || ''}
          onChange={e => updateNode(node.id, { description: e.target.value })}
          placeholder="Enter task description"
          rows={3}
        />
      </div>

      <div className="form-group">
        <Label htmlFor="assignee">Assignee</Label>
        <Input
          id="assignee"
          value={node.data.assignee || ''}
          onChange={e => updateNode(node.id, { assignee: e.target.value })}
          placeholder="e.g., john@company.com"
        />
      </div>

      <div className="form-group">
        <Label htmlFor="dueDate">Due Date</Label>
        <Input
          id="dueDate"
          type="date"
          value={node.data.dueDate || ''}
          onChange={e => updateNode(node.id, { dueDate: e.target.value })}
        />
      </div>

      <div className="form-section">
        <div className="form-section-header">
          <h4>Custom Fields</h4>
          <Button
            size="sm"
            variant="outline"
            onClick={handleAddCustomField}
            className="gap-1"
          >
            <Plus size={14} /> Add
          </Button>
        </div>

        {Object.entries(customFields).map(([key, value]) => (
          <div key={key} className="metadata-pair">
            <Input
              placeholder="Field name"
              value={key}
              disabled
              className="metadata-key"
            />
            <Input
              placeholder="Field value"
              value={value}
              onChange={e => handleCustomFieldChange(key, e.target.value)}
              className="metadata-value"
            />
            <Button
              size="sm"
              variant="ghost"
              onClick={() => handleRemoveCustomField(key)}
            >
              <Trash2 size={14} />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Approval Node Form
export function ApprovalNodeForm({ node }: NodeFormProps) {
  const { updateNode } = useWorkflow();

  return (
    <div className="node-form">
      <div className="form-group">
        <Label htmlFor="title">Approval Title</Label>
        <Input
          id="title"
          value={node.data.title}
          onChange={e => updateNode(node.id, { title: e.target.value })}
          placeholder="Enter approval step title"
        />
      </div>

      <div className="form-group">
        <Label htmlFor="approverRole">Approver Role</Label>
        <Select
          value={node.data.approverRole || 'Manager'}
          onValueChange={value => updateNode(node.id, { approverRole: value })}
        >
          <SelectTrigger id="approverRole">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Manager">Manager</SelectItem>
            <SelectItem value="HRBP">HRBP</SelectItem>
            <SelectItem value="Director">Director</SelectItem>
            <SelectItem value="CFO">CFO</SelectItem>
            <SelectItem value="CEO">CEO</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="form-group">
        <Label htmlFor="threshold">Auto-Approve Threshold</Label>
        <Input
          id="threshold"
          type="number"
          value={node.data.autoApproveThreshold || 0}
          onChange={e =>
            updateNode(node.id, { autoApproveThreshold: parseInt(e.target.value) })
          }
          placeholder="0"
          min="0"
        />
      </div>
    </div>
  );
}

// Automated Step Node Form
export function AutomatedStepNodeForm({ node }: NodeFormProps) {
  const { updateNode } = useWorkflow();
  const [actions, setActions] = React.useState<any[]>([]);
  const [actionParams, setActionParams] = React.useState<Record<string, string>>(
    node.data.actionParams || {}
  );

  React.useEffect(() => {
    // Load available actions
    import('@/lib/mockApi').then(({ fetchAutomations }) => {
      fetchAutomations().then(setActions);
    });
  }, []);

  const selectedAction = actions.find(a => a.id === node.data.actionId);

  const handleParamChange = (paramName: string, value: string) => {
    setActionParams(prev => ({ ...prev, [paramName]: value }));
    updateNode(node.id, { actionParams: { ...actionParams, [paramName]: value } });
  };

  return (
    <div className="node-form">
      <div className="form-group">
        <Label htmlFor="title">Step Title</Label>
        <Input
          id="title"
          value={node.data.title}
          onChange={e => updateNode(node.id, { title: e.target.value })}
          placeholder="Enter automated step title"
        />
      </div>

      <div className="form-group">
        <Label htmlFor="action">Action</Label>
        <Select
          value={node.data.actionId || ''}
          onValueChange={value => updateNode(node.id, { actionId: value, actionParams: {} })}
        >
          <SelectTrigger id="action">
            <SelectValue placeholder="Select an action" />
          </SelectTrigger>
          <SelectContent>
            {actions.map(action => (
              <SelectItem key={action.id} value={action.id}>
                {action.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedAction && selectedAction.params.length > 0 && (
        <div className="form-section">
          <h4>Action Parameters</h4>
          {selectedAction.params.map((param: string) => (
            <div key={param} className="form-group">
              <Label htmlFor={param}>{param}</Label>
              <Input
                id={param}
                value={actionParams[param] || ''}
                onChange={e => handleParamChange(param, e.target.value)}
                placeholder={`Enter ${param}`}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// End Node Form
export function EndNodeForm({ node }: NodeFormProps) {
  const { updateNode } = useWorkflow();

  return (
    <div className="node-form">
      <div className="form-group">
        <Label htmlFor="title">End Title</Label>
        <Input
          id="title"
          value={node.data.title}
          onChange={e => updateNode(node.id, { title: e.target.value })}
          placeholder="Enter end node title"
        />
      </div>

      <div className="form-group">
        <Label htmlFor="message">End Message</Label>
        <Textarea
          id="message"
          value={node.data.endMessage || ''}
          onChange={e => updateNode(node.id, { endMessage: e.target.value })}
          placeholder="Enter completion message"
          rows={3}
        />
      </div>

      <div className="form-group flex items-center justify-between">
        <Label htmlFor="summary">Enable Summary</Label>
        <Switch
          id="summary"
          checked={node.data.summaryFlag || false}
          onCheckedChange={checked => updateNode(node.id, { summaryFlag: checked })}
        />
      </div>
    </div>
  );
}

// Form selector
export function NodeFormPanel() {
  const { getSelectedNode } = useWorkflow();
  const node = getSelectedNode();

  if (!node) {
    return (
      <div className="node-form-empty">
        <p>Select a node to edit its properties</p>
      </div>
    );
  }

  return (
    <div className="node-form-panel">
      <h3 className="form-title">{node.type.charAt(0).toUpperCase() + node.type.slice(1)} Node</h3>
      
      {node.type === 'start' && <StartNodeForm node={node} />}
      {node.type === 'task' && <TaskNodeForm node={node} />}
      {node.type === 'approval' && <ApprovalNodeForm node={node} />}
      {node.type === 'automated' && <AutomatedStepNodeForm node={node} />}
      {node.type === 'end' && <EndNodeForm node={node} />}
    </div>
  );
}
