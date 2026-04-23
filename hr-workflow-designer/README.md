# HR Workflow Designer

A functional prototype for an HR Workflow Designer module built with React, React Flow, and TypeScript. This application allows HR administrators to visually design, configure, and test internal workflows such as onboarding, leave approval, and document verification.

## Overview

The HR Workflow Designer is a full-featured workflow visual editor that demonstrates:

- **Deep React knowledge**: Custom hooks, context API, component composition
- **React Flow mastery**: Custom nodes, edge management, canvas interactions
- **Scalable architecture**: Modular components, type-safe workflows, extensible forms
- **Mock API integration**: Simulated backend for workflow validation and execution
- **Comprehensive testing**: Built-in workflow simulation and validation engine

## Architecture

### Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── nodes/
│   │   │   ├── CustomNodes.tsx      # React Flow node components
│   │   │   └── nodes.css            # Node styling
│   │   ├── forms/
│   │   │   ├── NodeForms.tsx        # Node configuration forms
│   │   │   └── forms.css            # Form styling
│   │   ├── WorkflowCanvas.tsx       # Main React Flow canvas
│   │   ├── canvas.css               # Canvas styling
│   │   ├── SimulationPanel.tsx      # Workflow simulation UI
│   │   └── simulation.css           # Simulation styling
│   ├── contexts/
│   │   └── WorkflowContext.tsx      # Global workflow state management
│   ├── types/
│   │   └── workflow.ts              # TypeScript type definitions
│   ├── lib/
│   │   └── mockApi.ts               # Mock API layer
│   ├── pages/
│   │   ├── Home.tsx                 # Main page
│   │   └── home.css                 # Home page styling
│   ├── App.tsx                      # Application root
│   ├── main.tsx                     # Entry point
│   └── index.css                    # Global styles
├── public/
│   └── favicon.ico
└── index.html
```

### Key Components

#### 1. **WorkflowContext** (`contexts/WorkflowContext.tsx`)
Centralized state management for workflow operations:
- Node CRUD operations
- Edge management
- Node selection tracking
- Workflow-wide operations (clear, export, import)

#### 2. **Custom Nodes** (`components/nodes/CustomNodes.tsx`)
Five node types for different workflow steps:
- **Start Node**: Workflow entry point with optional metadata
- **Task Node**: Human task with assignee, due date, and custom fields
- **Approval Node**: Manager/HR approval step with auto-approve threshold
- **Automated Step Node**: System-triggered actions (email, document generation, etc.)
- **End Node**: Workflow completion with optional summary

#### 3. **Node Forms** (`components/forms/NodeForms.tsx`)
Dynamic configuration forms for each node type:
- Type-safe form handling with controlled components
- Dynamic field management (metadata, custom fields)
- Action parameter configuration for automated steps
- Validation and error handling

#### 4. **WorkflowCanvas** (`components/WorkflowCanvas.tsx`)
React Flow integration with:
- Drag-and-drop node palette
- Canvas interactions (pan, zoom, minimap)
- Real-time node/edge synchronization
- Custom node rendering

#### 5. **SimulationPanel** (`components/SimulationPanel.tsx`)
Workflow testing and validation:
- Workflow structure validation
- Step-by-step execution simulation
- Execution timeline visualization
- Error reporting

#### 6. **Mock API** (`lib/mockApi.ts`)
Backend simulation layer:
- Workflow validation (cycles, disconnected nodes, required nodes)
- Workflow execution simulation
- Available automation actions
- Export/import functionality

## Features Implemented

### Core Functionality

✅ **Workflow Canvas**
- Drag-and-drop node creation from sidebar palette
- Visual connection between nodes with edges
- Node selection and editing
- Node and edge deletion
- Auto-validation of basic constraints

✅ **Node Configuration Forms**
- Start Node: Title and metadata key-value pairs
- Task Node: Title, description, assignee, due date, custom fields
- Approval Node: Title, approver role (Manager, HRBP, Director, CFO, CEO), auto-approve threshold
- Automated Step Node: Title, action selection, dynamic parameters
- End Node: Title, end message, summary flag toggle

✅ **Mock API Integration**
- GET /automations: Returns available automation actions
- POST /simulate: Executes workflow simulation
- Workflow validation with detailed error messages
- Cycle detection and disconnected node detection

✅ **Workflow Simulation**
- Validates workflow structure before execution
- Simulates step-by-step workflow execution
- Displays execution timeline with timestamps
- Reports validation errors and execution issues

✅ **Export/Import**
- Export workflow as JSON
- Import workflow from JSON
- Preserves all node and edge data

### Design Decisions

#### State Management
**Decision**: Use React Context API instead of Redux/Zustand
**Rationale**: 
- Simpler for this scope without complex async operations
- Reduces bundle size and dependencies
- Easier to understand and maintain
- Sufficient for workflow state management

#### Type Safety
**Decision**: Comprehensive TypeScript types for all workflow entities
**Rationale**:
- Prevents runtime errors in form handling
- Enables IDE autocomplete and refactoring
- Documents expected data structures
- Scales well as new node types are added

#### Mock API
**Decision**: Synchronous mock API with simulated delays
**Rationale**:
- No backend dependency for prototype
- Demonstrates API integration patterns
- Easy to replace with real API later
- Includes realistic validation logic

#### Form Architecture
**Decision**: Separate form components per node type with dynamic fields
**Rationale**:
- Each node type has unique requirements
- Easy to extend with new node types
- Controlled components for React best practices
- Reusable field components (metadata, custom fields)

## How to Run

### Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open browser to http://localhost:3000
```

### Build for Production

```bash
# Build the application
pnpm build

# Preview production build
pnpm preview
```

## Usage Guide

### Creating a Workflow

1. **Add Nodes**: Drag node types from the left sidebar onto the canvas
2. **Connect Nodes**: Click and drag from one node's output handle to another node's input handle
3. **Configure Nodes**: Click a node to select it and edit its properties in the right panel
4. **Test Workflow**: Click "Simulate" to validate and execute the workflow

### Node Configuration

#### Start Node
- Set the workflow entry point title
- Add optional metadata key-value pairs for workflow context

#### Task Node
- Enter task title (required)
- Add description for task details
- Specify assignee (email or name)
- Set due date
- Add custom fields as needed

#### Approval Node
- Set approval step title
- Select approver role from predefined list
- Configure auto-approve threshold (if applicable)

#### Automated Step Node
- Set step title
- Select an automation action from available options
- Configure action-specific parameters

#### End Node
- Set completion message
- Toggle summary flag to include workflow summary in completion

### Workflow Simulation

1. Click the **Simulate** button in the header
2. The system validates the workflow:
   - Checks for required Start and End nodes
   - Detects cycles and disconnected nodes
   - Validates node connections
3. If valid, executes the workflow and displays:
   - Execution timeline with node execution order
   - Step status (completed, pending, failed)
   - Execution time
   - Any errors or warnings

### Export/Import

**Export**:
1. Click the menu (⋯) button
2. Select "Export Workflow"
3. Download the JSON file

**Import**:
1. Click the menu (⋯) button
2. Select "Import Workflow"
3. Paste JSON and click Import

## Extensibility

### Adding a New Node Type

1. **Define Type** in `types/workflow.ts`:
```typescript
export interface CustomNodeData extends BaseNodeData {
  title: string;
  customField: string;
}
```

2. **Create Node Component** in `components/nodes/CustomNodes.tsx`:
```typescript
export function CustomNode({ data, id, selected }: CustomNodeProps) {
  const { selectNode } = useWorkflow();
  return (
    <div className={`node custom-node ${selected ? 'selected' : ''}`}>
      {/* Node UI */}
    </div>
  );
}
```

3. **Add to Node Types Map**:
```typescript
export const nodeTypes = {
  // ... existing types
  custom: CustomNode
};
```

4. **Create Form Component** in `components/forms/NodeForms.tsx`:
```typescript
export function CustomNodeForm({ node }: NodeFormProps) {
  const { updateNode } = useWorkflow();
  return (
    <div className="node-form">
      {/* Form fields */}
    </div>
  );
}
```

5. **Update NodeFormPanel** selector to include the new form

### Adding New Automation Actions

Edit `mockApi.ts` and add to `MOCK_AUTOMATIONS`:
```typescript
{
  id: 'custom_action',
  label: 'Custom Action',
  params: ['param1', 'param2']
}
```

## Technologies Used

- **React 19**: Modern React with hooks and context
- **React Flow 11**: Visual workflow canvas
- **TypeScript**: Type-safe development
- **Tailwind CSS 4**: Utility-first styling
- **shadcn/ui**: Accessible UI components
- **Lucide React**: Icon library
- **Sonner**: Toast notifications
- **Vite**: Fast build tool and dev server

## Performance Considerations

- **Memoization**: Custom hooks use useCallback to prevent unnecessary re-renders
- **Lazy Loading**: Node forms only render when selected
- **Canvas Optimization**: React Flow handles efficient rendering of large workflows
- **Mock API**: Simulated delays demonstrate realistic async patterns

## What Would Be Added With More Time

1. **Undo/Redo**: Full workflow editing history with keyboard shortcuts
2. **Node Templates**: Predefined workflow templates for common HR processes
3. **Auto-Layout**: Automatic node positioning algorithm
4. **Workflow Validation**: Visual error indicators on nodes
5. **Node Version History**: Track changes to individual nodes
6. **Conditional Branching**: If/else logic for workflow paths
7. **Parallel Execution**: Support for parallel task execution
8. **Workflow Scheduling**: Schedule workflow execution at specific times
9. **Audit Trail**: Log all workflow changes and executions
10. **Collaboration**: Real-time multi-user editing with WebSockets
11. **Advanced Simulation**: Variable inputs for testing different scenarios
12. **Workflow Analytics**: Execution statistics and performance metrics

## Testing

The application includes built-in validation and simulation:

1. **Workflow Validation**: Checks for structural issues before execution
2. **Simulation**: Step-by-step execution preview
3. **Error Reporting**: Detailed error messages for debugging

To test:
1. Create a workflow with various node types
2. Click "Simulate" to validate and execute
3. Review the execution timeline and any errors

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Code Quality

- **TypeScript**: Full type safety across the application
- **Component Composition**: Reusable, modular components
- **Separation of Concerns**: Clear separation between UI, state, and logic
- **Accessibility**: Semantic HTML and ARIA labels where appropriate
- **Responsive Design**: Mobile-friendly interface

## Future Enhancements

- Backend API integration for persistence
- User authentication and authorization
- Workflow versioning and deployment
- Advanced workflow features (loops, conditions, variables)
- Performance monitoring and analytics
- Workflow marketplace for sharing templates
- Mobile app for workflow management

## License

MIT

## Support

For issues or questions, please refer to the project documentation or contact the development team.
