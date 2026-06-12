# HR Workflow Designer

HR Workflow Designer is a modern web application that enables HR teams to visually design, configure, validate, and simulate business workflows using an intuitive drag-and-drop interface. Built with **React**, **React Flow**, and **TypeScript**, the project demonstrates scalable frontend architecture and interactive workflow management.

---

## Features

- Drag-and-drop workflow builder
- Interactive workflow canvas
- Start, Task, Approval, Automated Step, and End nodes
- Dynamic node configuration forms
- Workflow validation engine
- Step-by-step workflow simulation
- Export workflows as JSON
- Import workflows from JSON
- Mock API integration
- Modular and scalable architecture
- Type-safe development using TypeScript

---

## Tech Stack

- React
- TypeScript
- React Flow
- Vite
- Tailwind CSS
- shadcn/ui
- Lucide React
- Sonner

---

## Project Structure

```text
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
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/hr-workflow-designer.git
```

Move into the project directory:

```bash
cd hr-workflow-designer
```

Install dependencies:

```bash
pnpm install
```

Run the development server:

```bash
pnpm dev
```

Open your browser and visit:

```
http://localhost:3000
```

---

## Build for Production

```bash
pnpm build
```

Preview the production build:

```bash
pnpm preview
```

---

## Usage

1. Drag workflow nodes onto the canvas.
2. Connect nodes to create a workflow.
3. Configure node properties.
4. Validate and simulate the workflow.
5. Export or import workflows as JSON.

---

## Node Types

### Start Node
- Workflow entry point
- Metadata support

### Task Node
- Title
- Description
- Assignee
- Due date
- Custom fields

### Approval Node
- Approval role selection
- Auto-approval threshold

### Automated Step Node
- Automation action selection
- Dynamic parameters

### End Node
- Completion message
- Workflow summary option

---

## Workflow Validation

The application validates workflows by checking:

- Start node exists
- End node exists
- Invalid connections
- Circular dependencies
- Disconnected nodes
- Workflow integrity

---

## Export & Import

- Export workflow as JSON
- Import existing workflow JSON
- Preserve all node configurations and connections

---

## Key Highlights

- Visual workflow editor
- Real-time node editing
- Centralized state management
- Type-safe architecture
- Workflow simulation
- Extensible component design
- Mock backend integration

---

## Future Enhancements

- Undo/Redo support
- Conditional branching
- Parallel execution
- Workflow scheduling
- Authentication
- Database integration
- Workflow versioning
- Analytics dashboard
- Real-time collaboration

---

## License

This project is licensed under the MIT License.

---

## Author

Developed using React and TypeScript to demonstrate visual workflow automation, interactive process management, and scalable frontend architecture for enterprise HR systems.
