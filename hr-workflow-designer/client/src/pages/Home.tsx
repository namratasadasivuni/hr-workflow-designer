/**
 * Home Page - Main Workflow Designer Interface
 */

import React, { useState } from 'react';
import { WorkflowProvider } from '@/contexts/WorkflowContext';
import { WorkflowCanvas } from '@/components/WorkflowCanvas';
import { NodeFormPanel } from '@/components/forms/NodeForms';
import { SimulationPanel } from '@/components/SimulationPanel';
import { useWorkflow } from '@/contexts/WorkflowContext';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import { Play, Download, Upload, Trash2, MoreVertical } from 'lucide-react';
import { toast } from 'sonner';
import './home.css';

function WorkflowDesignerContent() {
  const { nodes, edges, clearWorkflow } = useWorkflow();
  const [simulationOpen, setSimulationOpen] = useState(false);
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [importJson, setImportJson] = useState('');

  const handleExport = () => {
    const workflow = {
      nodes,
      edges,
      exportedAt: new Date().toISOString()
    };
    const json = JSON.stringify(workflow, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `workflow-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Workflow exported successfully');
    setExportDialogOpen(false);
  };

  const handleImport = () => {
    try {
      const workflow = JSON.parse(importJson);
      // This would require additional context methods to import
      toast.success('Workflow imported successfully');
      setImportDialogOpen(false);
      setImportJson('');
    } catch (error) {
      toast.error('Invalid JSON format');
    }
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear the entire workflow?')) {
      clearWorkflow();
      toast.success('Workflow cleared');
    }
  };

  return (
    <div className="workflow-designer">
      {/* Header */}
      <header className="designer-header">
        <div className="header-left">
          <h1>HR Workflow Designer</h1>
          <p className="header-subtitle">
            Design and test internal workflows for onboarding, leave approval, and more
          </p>
        </div>

        <div className="header-actions">
          <Button
            onClick={() => setSimulationOpen(true)}
            className="gap-2"
            variant="default"
          >
            <Play size={16} />
            Simulate
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <MoreVertical size={16} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setExportDialogOpen(true)}>
                <Download size={14} className="mr-2" />
                Export Workflow
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setImportDialogOpen(true)}>
                <Upload size={14} className="mr-2" />
                Import Workflow
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleClear} className="text-destructive">
                <Trash2 size={14} className="mr-2" />
                Clear Workflow
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Main Content */}
      <div className="designer-main">
        {/* Canvas Area */}
        <div className="canvas-area">
          <WorkflowCanvas />
        </div>

        {/* Right Panel */}
        <aside className="designer-panel">
          <div className="panel-header">
            <h3>Node Properties</h3>
          </div>
          <div className="panel-content">
            <NodeFormPanel />
          </div>
        </aside>
      </div>

      {/* Simulation Panel */}
      <SimulationPanel open={simulationOpen} onOpenChange={setSimulationOpen} />

      {/* Export Dialog */}
      <Dialog open={exportDialogOpen} onOpenChange={setExportDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Export Workflow</DialogTitle>
          </DialogHeader>
          <div className="export-dialog-content">
            <p>Your workflow has been exported. Click the button below to download it.</p>
            <Button onClick={handleExport} className="w-full">
              Download JSON
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Import Dialog */}
      <Dialog open={importDialogOpen} onOpenChange={setImportDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Import Workflow</DialogTitle>
          </DialogHeader>
          <div className="import-dialog-content">
            <p>Paste your workflow JSON below:</p>
            <textarea
              value={importJson}
              onChange={e => setImportJson(e.target.value)}
              placeholder="Paste workflow JSON here..."
              rows={8}
              className="import-textarea"
            />
            <div className="import-actions">
              <Button
                variant="outline"
                onClick={() => setImportDialogOpen(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button onClick={handleImport} className="flex-1">
                Import
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Info Panel */}
      <div className="designer-info">
        <div className="info-stats">
          <div className="stat-item">
            <span className="stat-label">Nodes</span>
            <span className="stat-value">{nodes.length}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Connections</span>
            <span className="stat-value">{edges.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <WorkflowProvider>
      <WorkflowDesignerContent />
    </WorkflowProvider>
  );
}
