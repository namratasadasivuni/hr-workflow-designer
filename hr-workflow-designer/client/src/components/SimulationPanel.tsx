/**
 * Workflow Simulation Panel
 * Displays workflow execution simulation results
 */

import React, { useState } from 'react';
import { useWorkflow } from '@/contexts/WorkflowContext';
import { simulateWorkflow, validateWorkflow } from '@/lib/mockApi';
import type { SimulationResult } from '@/types/workflow';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AlertCircle, CheckCircle, Clock, Play } from 'lucide-react';
import './simulation.css';

interface SimulationPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SimulationPanel({ open, onOpenChange }: SimulationPanelProps) {
  const { nodes, edges } = useWorkflow();
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  const handleSimulate = async () => {
    setLoading(true);
    setValidationErrors([]);
    setResult(null);

    try {
      // Validate workflow
      const validation = validateWorkflow(nodes, edges);
      if (!validation.valid) {
        setValidationErrors(validation.errors);
        setLoading(false);
        return;
      }

      // Run simulation
      const simulationResult = await simulateWorkflow(nodes, edges);
      setResult(simulationResult);
    } catch (error) {
      setValidationErrors([
        error instanceof Error ? error.message : 'An error occurred during simulation'
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setResult(null);
    setValidationErrors([]);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="simulation-dialog">
        <DialogHeader>
          <DialogTitle>Workflow Simulation</DialogTitle>
        </DialogHeader>

        <div className="simulation-content">
          {!result && validationErrors.length === 0 && (
            <div className="simulation-empty">
              <p>Test your workflow by running a simulation.</p>
              <p className="text-sm text-muted-foreground">
                The simulation will validate the workflow structure and execute it step by step.
              </p>
            </div>
          )}

          {/* Validation Errors */}
          {validationErrors.length > 0 && (
            <div className="validation-errors">
              <div className="error-header">
                <AlertCircle size={18} />
                <h4>Validation Errors</h4>
              </div>
              <ul className="error-list">
                {validationErrors.map((error, idx) => (
                  <li key={idx}>{error}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Simulation Results */}
          {result && (
            <div className="simulation-results">
              <div className={`result-header ${result.status}`}>
                {result.status === 'success' ? (
                  <>
                    <CheckCircle size={20} />
                    <span>Simulation Successful</span>
                  </>
                ) : (
                  <>
                    <AlertCircle size={20} />
                    <span>Simulation Failed</span>
                  </>
                )}
              </div>

              <div className="result-stats">
                <div className="stat">
                  <span className="stat-label">Steps Executed</span>
                  <span className="stat-value">{result.steps.length}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Execution Time</span>
                  <span className="stat-value">{result.executionTime.toFixed(0)}ms</span>
                </div>
              </div>

              {result.errors && result.errors.length > 0 && (
                <div className="result-errors">
                  <h5>Errors</h5>
                  <ul>
                    {result.errors.map((error, idx) => (
                      <li key={idx}>{error}</li>
                    ))}
                  </ul>
                </div>
              )}

              {result.steps.length > 0 && (
                <div className="execution-timeline">
                  <h5>Execution Timeline</h5>
                  <div className="timeline">
                    {result.steps.map((step, idx) => (
                      <div key={idx} className={`timeline-item ${step.status}`}>
                        <div className="timeline-marker">
                          {step.status === 'completed' ? (
                            <CheckCircle size={16} />
                          ) : (
                            <Clock size={16} />
                          )}
                        </div>
                        <div className="timeline-content">
                          <div className="timeline-title">
                            <span className="node-type">{step.nodeType}</span>
                            <span className="node-title">{step.nodeTitle}</span>
                          </div>
                          {step.message && (
                            <p className="timeline-message">{step.message}</p>
                          )}
                          <span className="timeline-time">
                            {new Date(step.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="simulation-actions">
            {result || validationErrors.length > 0 ? (
              <>
                <Button
                  variant="outline"
                  onClick={handleClear}
                  className="flex-1"
                >
                  Clear Results
                </Button>
                <Button
                  onClick={handleSimulate}
                  disabled={loading}
                  className="flex-1 gap-2"
                >
                  <Play size={16} />
                  {loading ? 'Simulating...' : 'Run Again'}
                </Button>
              </>
            ) : (
              <Button
                onClick={handleSimulate}
                disabled={loading || nodes.length === 0}
                className="w-full gap-2"
              >
                <Play size={16} />
                {loading ? 'Simulating...' : 'Run Simulation'}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
