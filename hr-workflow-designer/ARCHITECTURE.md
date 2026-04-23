# HR Workflow Designer - Architecture Documentation

## System Overview

The HR Workflow Designer is a React-based visual workflow editor built with React Flow for designing and testing HR processes. The architecture emphasizes modularity, type safety, and scalability.

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     React Application                        │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              WorkflowProvider (Context)              │   │
│  │  - Global workflow state management                  │   │
│  │  - Node/Edge CRUD operations                         │   │
│  │  - Selection tracking                                │   │
│  └──────────────────────────────────────────────────────┘   │
│                            ▲                                  │
│                            │                                  │
│  ┌─────────────────────────┴──────────────────────────────┐  │
│  │                                                        │  │
│  │  ┌──────────────────┐  ┌──────────────────────────┐   │  │
│  │  │ WorkflowCanvas   │  │  NodeFormPanel           │   │  │
│  │  │ - React Flow     │  │  - Dynamic forms         │   │  │
│  │  │ - Node palette   │  │  - Node configuration    │   │  │
│  │  │ - Canvas actions │  │  - Field management      │   │  │
│  │  └──────────────────┘  └──────────────────────────┘   │  │
│  │                                                        │  │
│  │  ┌──────────────────────────────────────────────────┐ │  │
│  │  │  SimulationPanel                                 │ │  │
│  │  │  - Workflow validation                           │ │  │
│  │  │  - Step-by-step execution                        │ │  │
│  │  │  - Timeline visualization                        │ │  │
│  │  └──────────────────────────────────────────────────┘ │  │
│  │                                                        │  │
│  └────────────────────────────────────────────────────────┘  │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Mock API Layer                          │   │
│  │  - Workflow validation                               │   │
│  │  - Simulation engine                                 │   │
│  │  - Automation actions                                │   │
│  │  - Export/Import                                     │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## Core Components

### 1. WorkflowContext (`contexts/WorkflowContext.tsx`)

**Purpose**: Centralized state management for all workflow operations

**Key Responsibilities**:
- Maintain workflow state (nodes, edges, selection)
- Provide CRUD operations for nodes and edges
- Manage node selection for editing
- Coordinate between canvas and form components

**API**:
```typescript
interface WorkflowContextType {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  selectedNodeId: string | null;
  
  addNode(type: NodeType, position: { x: number; y: number }): void;
  updateNode(id: string, data: Partial<NodeData>): void;
  deleteNode(id: string): void;
  selectNode(id: string | null): void;
  addEdge(source: string, target: string): void;
  deleteEdge(id: string): void;
  clearWorkflow(): void;
  getSelectedNode(): WorkflowNode | null;
}
```

**Design Decisions**:
- Uses React Context API instead of Redux for simplicity
- Immutable state updates with spread operators
- Automatic edge cleanup when nodes are deleted
- Prevention of duplicate edges and self-loops

### 2. WorkflowCanvas (`components/WorkflowCanvas.tsx`)

**Purpose**: React Flow integration and canvas interactions

**Key Responsibilities**:
- Render React Flow canvas with custom nodes
- Handle drag-and-drop node creation
- Manage node/edge selection and deletion
- Synchronize React Flow state with WorkflowContext

**Key Features**:
- Node palette sidebar with all 5 node types
- Drag-and-drop to canvas
- Real-time synchronization with context
- Canvas controls (zoom, pan, minimap)
- Edge creation via connection handles

**Architecture Pattern**:
- Wraps React Flow with `ReactFlowProvider`
- Uses `useNodesState` and `useEdgesState` for React Flow state
- Syncs with WorkflowContext via useEffect
- Handles canvas events (drop, connect, click)

### 3. Custom Nodes (`components/nodes/CustomNodes.tsx`)

**Purpose**: Define visual representation of each node type

**Node Types**:

1. **StartNode**
   - Entry point for workflow
   - Green color scheme
   - Output handle only
   - Displays title

2. **TaskNode**
   - Human task assignment
   - Blue color scheme
   - Input and output handles
   - Shows title, description, assignee

3. **ApprovalNode**
   - Manager/HR approval step
   - Orange color scheme
   - Input and output handles
   - Shows title and approver role

4. **AutomatedStepNode**
   - System-triggered action
   - Purple color scheme
   - Input and output handles
   - Shows title and action ID

5. **EndNode**
   - Workflow completion
   - Red color scheme
   - Input handle only
   - Shows title and summary flag

**Design Pattern**:
- Each node component receives `NodeProps` from React Flow
- Calls `selectNode()` on click for editing
- Uses Lucide React icons for visual distinction
- Responsive styling with CSS

### 4. Node Forms (`components/forms/NodeForms.tsx`)

**Purpose**: Dynamic configuration forms for each node type

**Form Components**:

1. **StartNodeForm**
   - Title input
   - Dynamic metadata key-value pairs
   - Add/remove metadata functionality

2. **TaskNodeForm**
   - Title (required)
   - Description textarea
   - Assignee input
   - Due date picker
   - Dynamic custom fields

3. **ApprovalNodeForm**
   - Title input
   - Approver role selector (Manager, HRBP, Director, CFO, CEO)
   - Auto-approve threshold number input

4. **AutomatedStepNodeForm**
   - Title input
   - Action selector (fetches from mock API)
   - Dynamic parameter inputs based on selected action

5. **EndNodeForm**
   - Title input
   - End message textarea
   - Summary flag toggle

**Design Pattern**:
- Controlled components with `updateNode()` callback
- Immediate state updates on input change
- Dynamic field management with Add/Remove buttons
- Type-safe form handling

### 5. SimulationPanel (`components/SimulationPanel.tsx`)

**Purpose**: Workflow validation and execution simulation

**Key Features**:
- Pre-execution validation
- Step-by-step execution simulation
- Execution timeline visualization
- Error reporting

**Workflow**:
1. User clicks "Simulate"
2. Validates workflow structure
3. If valid, executes simulation
4. Displays results with timeline

**Validation Checks**:
- At least one Start node
- At most one Start node
- At least one End node
- No cycles in workflow
- All nodes connected to start node

### 6. Mock API (`lib/mockApi.ts`)

**Purpose**: Backend simulation for workflow operations

**Key Functions**:

1. **fetchAutomations()**
   - Returns available automation actions
   - Each action has ID, label, and required parameters

2. **validateWorkflow(nodes, edges)**
   - Checks workflow structure
   - Returns validation errors if any

3. **simulateWorkflow(nodes, edges)**
   - Executes workflow simulation
   - Returns execution timeline
   - Includes execution time and status

4. **Utility Functions**:
   - `hasCycle()`: Detects cycles using DFS
   - `getNodeExecutionMessage()`: Generates execution messages
   - `exportWorkflow()`: Serializes to JSON
   - `importWorkflow()`: Deserializes from JSON

## Data Flow

### Creating a Node

```
User drags node type from palette
    ↓
handleDragStart() sets draggedNodeType
    ↓
handleDrop() on canvas
    ↓
addNode() called with type and position
    ↓
WorkflowContext adds node to state
    ↓
useEffect syncs to React Flow nodes
    ↓
React Flow renders custom node component
```

### Editing a Node

```
User clicks node on canvas
    ↓
handleNodeClick() calls selectNode(nodeId)
    ↓
WorkflowContext updates selectedNodeId
    ↓
NodeFormPanel renders appropriate form
    ↓
User modifies form fields
    ↓
Form calls updateNode()
    ↓
WorkflowContext updates node data
    ↓
React Flow re-renders with new data
```

### Simulating Workflow

```
User clicks "Simulate"
    ↓
SimulationPanel opens
    ↓
User clicks "Run Simulation"
    ↓
validateWorkflow() checks structure
    ↓
If valid: simulateWorkflow() executes
    ↓
Returns execution timeline
    ↓
Display results with visualization
```

## Type System

### Core Types (`types/workflow.ts`)

```typescript
type NodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';

interface WorkflowNode {
  id: string;
  type: NodeType;
  data: NodeData;
  position: { x: number; y: number };
}

interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
}

interface Workflow {
  id: string;
  name: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  createdAt: string;
  updatedAt: string;
}
```

**Design Principles**:
- Discriminated unions for node data types
- Immutable data structures
- Type-safe node operations
- Extensible for new node types

## State Management Strategy

### Why Context API?

1. **Simplicity**: No additional dependencies
2. **Scope**: Workflow state is local to the application
3. **Performance**: Adequate for this application size
4. **Maintainability**: Easier to understand and modify

### State Structure

```typescript
{
  nodes: WorkflowNode[],
  edges: WorkflowEdge[],
  selectedNodeId: string | null
}
```

### Update Patterns

- **Immutable updates**: Always create new arrays/objects
- **Batch operations**: Related updates happen together
- **Side effects**: useEffect handles synchronization
- **Cleanup**: Automatic edge deletion when nodes are removed

## Styling Architecture

### CSS Organization

1. **Global Styles** (`index.css`)
   - Design tokens (colors, spacing, typography)
   - Base element styles
   - Responsive breakpoints

2. **Component Styles** (`.css` files per component)
   - Component-specific styling
   - Responsive adjustments
   - State-based styling (hover, selected, etc.)

3. **Design Tokens**
   - CSS variables for colors, spacing, radius
   - Dark/light theme support
   - Consistent design language

### Responsive Design

- Mobile-first approach
- Breakpoints: 640px, 768px, 1024px
- Flexible layouts with flexbox
- Adaptive sidebar/panel layout

## Performance Considerations

### Optimization Strategies

1. **Memoization**
   - useCallback for event handlers
   - useMemo for computed values
   - Prevents unnecessary re-renders

2. **Lazy Rendering**
   - Node forms only render when selected
   - Simulation results rendered on demand
   - Efficient React Flow rendering

3. **Event Delegation**
   - Canvas handles node clicks
   - Efficient edge management
   - Minimal DOM updates

### Scalability

- Current design supports workflows with 100+ nodes
- React Flow handles efficient rendering
- State updates are O(n) for node operations
- Validation is O(n + m) for n nodes and m edges

## Extension Points

### Adding New Node Types

1. Define type in `types/workflow.ts`
2. Create node component in `components/nodes/`
3. Add to `nodeTypes` map
4. Create form component in `components/forms/`
5. Update `NodeFormPanel` selector

### Adding New Features

1. **Undo/Redo**: Implement history stack in context
2. **Node Templates**: Add template library to mock API
3. **Conditional Logic**: Extend node types with conditions
4. **Persistence**: Add localStorage or backend API
5. **Collaboration**: Integrate WebSocket for real-time sync

## Testing Strategy

### Unit Testing (Future)
- Node component rendering
- Form validation
- Mock API functions
- Context operations

### Integration Testing (Future)
- Workflow creation end-to-end
- Node editing workflow
- Simulation execution
- Export/import functionality

### Manual Testing (Current)
- Create workflows with various node types
- Test node editing and deletion
- Run simulations with different scenarios
- Verify error handling

## Deployment Considerations

### Build Optimization
- Tree-shaking removes unused code
- CSS minification
- JavaScript bundling and minification
- Source maps for debugging

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES2020+ JavaScript support
- CSS Grid and Flexbox support

### Performance Targets
- Initial load: < 3 seconds
- Node creation: < 100ms
- Simulation: < 500ms
- Smooth 60fps interactions

## Future Enhancements

### Short Term
- Undo/Redo functionality
- Workflow templates
- Node search/filter
- Keyboard shortcuts

### Medium Term
- Backend persistence
- User authentication
- Workflow versioning
- Advanced validation rules

### Long Term
- Real-time collaboration
- Workflow marketplace
- Performance analytics
- Mobile app
- API for third-party integrations

## Conclusion

The HR Workflow Designer architecture prioritizes clarity, maintainability, and extensibility. The modular component structure, type-safe implementation, and clear separation of concerns enable easy feature additions and modifications. The use of established libraries (React, React Flow, shadcn/ui) ensures reliability and community support.
