HR Workflow Designer

HR Workflow Designer is a web-based application that enables HR teams to visually design, configure, validate, and simulate business workflows through an intuitive drag-and-drop interface. Built with React, React Flow, and TypeScript, the project demonstrates modern frontend development practices, scalable architecture, and interactive workflow management.

The application allows administrators to create HR processes such as employee onboarding, leave approval, document verification, and automated system actions without writing complex logic.

Features
Visual drag-and-drop workflow builder
Interactive workflow canvas with node connections
Start, Task, Approval, Automated Step, and End node types
Dynamic node configuration forms
Workflow validation before execution
Step-by-step workflow simulation
Export workflows as JSON
Import existing workflows from JSON
Modular and scalable architecture
Type-safe development using TypeScript
Mock API integration for workflow execution and validation
Technology Stack
React
TypeScript
React Flow
Vite
Tailwind CSS
shadcn/ui
Lucide React
Sonner
Project Structure
client/
│
├── src/
│   ├── components/
│   │   ├── nodes/
│   │   ├── forms/
│   │   ├── WorkflowCanvas.tsx
│   │   └── SimulationPanel.tsx
│   │
│   ├── contexts/
│   │   └── WorkflowContext.tsx
│   │
│   ├── lib/
│   │   └── mockApi.ts
│   │
│   ├── pages/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
│
├── public/
└── index.html
Installation

Clone the repository:

git clone https://github.com/your-username/hr-workflow-designer.git

Navigate to the project directory:

cd hr-workflow-designer

Install dependencies:

pnpm install

Start the development server:

pnpm dev

The application will run locally at:

http://localhost:3000
Building for Production

Create a production build:

pnpm build

Preview the production build:

pnpm preview
Usage
Drag workflow nodes from the sidebar onto the canvas.
Connect nodes to create a workflow sequence.
Configure each node using the settings panel.
Validate and simulate the workflow execution.
Export the completed workflow as JSON or import an existing workflow.
Node Types
Start Node
Defines the beginning of the workflow
Supports metadata configuration
Task Node
Task title and description
Assignee information
Due date
Custom fields
Approval Node
Approval title
Approver role selection
Auto-approval threshold
Automated Step Node
System-generated actions
Configurable parameters
Automation integration
End Node
Workflow completion
Summary generation
Completion message
Workflow Validation

The simulation engine validates workflows by checking:

Presence of Start node
Presence of End node
Invalid connections
Circular dependencies
Disconnected nodes
Workflow integrity
Export and Import

The application supports workflow portability through JSON.

Export complete workflows
Import saved workflows
Preserve node configuration and connections
Key Highlights
Interactive workflow visualization
Real-time workflow editing
Scalable component architecture
Centralized state management
Type-safe implementation
Mock backend integration
Workflow execution simulation
Easy extensibility for future enhancements
Future Enhancements
Undo and Redo support
Conditional branching
Parallel execution
Workflow scheduling
Workflow templates
Auto-layout algorithm
User authentication
Database persistence
Workflow versioning
Audit logs
Real-time collaboration
Analytics dashboard
License

This project is licensed under the MIT License.

Author

Developed as a modern React and TypeScript project demonstrating workflow automation, visual process design, and scalable frontend architecture suitable for enterprise HR management systems.
