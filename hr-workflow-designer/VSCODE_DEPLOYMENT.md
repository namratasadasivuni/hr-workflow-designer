# VS Code Deployment Guide - HR Workflow Designer

This guide walks you through setting up the HR Workflow Designer project in VS Code and running it locally on your machine.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

### Required Software

1. **Node.js** (v18 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`
   - Should show v18.0.0 or higher

2. **pnpm** (Package Manager)
   - Install globally: `npm install -g pnpm`
   - Verify installation: `pnpm --version`
   - Should show version 8.0.0 or higher
   - Alternative: You can use `npm` or `yarn` if preferred

3. **Git** (for version control)
   - Download from: https://git-scm.com/
   - Verify installation: `git --version`

4. **VS Code** (Code Editor)
   - Download from: https://code.visualstudio.com/
   - Recommended extensions (see below)

### Recommended VS Code Extensions

Install these extensions for better development experience:

1. **ES7+ React/Redux/React-Native snippets**
   - ID: `dsznajder.es7-react-js-snippets`
   - Provides React code snippets

2. **Prettier - Code formatter**
   - ID: `esbenp.prettier-vscode`
   - Auto-formats code on save

3. **ESLint**
   - ID: `dbaeumer.vscode-eslint`
   - Lints JavaScript/TypeScript code

4. **TypeScript Vue Plugin (Volar)**
   - ID: `Vue.volar`
   - Better TypeScript support

5. **Thunder Client** or **REST Client**
   - For testing API endpoints

6. **Git Graph**
   - ID: `mhutchie.git-graph`
   - Visualize Git history

## Step 1: Clone or Extract the Project

### Option A: Clone from GitHub (After pushing to GitHub)

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/hr-workflow-designer.git

# Navigate to project directory
cd hr-workflow-designer
```

### Option B: Extract from ZIP (If you have a ZIP file)

```bash
# Extract the ZIP file
unzip hr-workflow-designer.zip

# Navigate to project directory
cd hr-workflow-designer
```

### Option C: Open Existing Project

If you already have the project locally:
```bash
# Navigate to your project directory
cd /path/to/hr-workflow-designer

# Open in VS Code
code .
```

## Step 2: Open Project in VS Code

### Method 1: Command Line
```bash
# From the project directory
code .
```

### Method 2: VS Code GUI
1. Open VS Code
2. Click **File** → **Open Folder**
3. Navigate to the project directory
4. Click **Select Folder**

### Method 3: Drag and Drop
1. Open VS Code
2. Drag the project folder into the VS Code window

## Step 3: Install Dependencies

### Using pnpm (Recommended)

```bash
# Navigate to project root (if not already there)
cd hr-workflow-designer

# Install all dependencies
pnpm install

# Wait for installation to complete (usually 2-5 minutes)
```

### Using npm (Alternative)

```bash
npm install
```

### Using yarn (Alternative)

```bash
yarn install
```

**What this does:**
- Downloads all required packages listed in `package.json`
- Creates a `node_modules` folder with all dependencies
- Generates a lock file (`pnpm-lock.yaml`, `package-lock.json`, or `yarn.lock`)

**Expected output:**
```
Progress: resolved 715, reused 620, downloaded 9, added 9, done
WARN  Issues with peer dependencies found
Done in 3.1s using pnpm v10.4.1
```

## Step 4: Start Development Server

### Start the Dev Server

```bash
# From the project root directory
pnpm dev
```

**Expected output:**
```
➜  Local:   http://localhost:3000/
➜  Network: http://169.254.0.21:3000/
```

### Access the Application

1. **Local Access**: Open your browser and go to `http://localhost:3000/`
2. **Network Access**: Use the Network URL to access from other devices on your network

### What Happens

- Vite dev server starts
- Hot Module Replacement (HMR) is enabled
- Any file changes will automatically refresh the browser
- TypeScript errors are shown in the terminal and browser console

## Step 5: Project Structure Overview

```
hr-workflow-designer/
├── client/                          # Frontend React application
│   ├── src/
│   │   ├── components/              # React components
│   │   │   ├── nodes/               # React Flow node components
│   │   │   ├── forms/               # Node configuration forms
│   │   │   ├── WorkflowCanvas.tsx   # Main canvas
│   │   │   └── SimulationPanel.tsx  # Simulation UI
│   │   ├── contexts/                # React contexts
│   │   │   └── WorkflowContext.tsx  # Global state management
│   │   ├── types/                   # TypeScript types
│   │   │   └── workflow.ts          # Workflow type definitions
│   │   ├── lib/                     # Utility functions
│   │   │   └── mockApi.ts           # Mock API layer
│   │   ├── pages/                   # Page components
│   │   │   ├── Home.tsx             # Main page
│   │   │   └── NotFound.tsx         # 404 page
│   │   ├── App.tsx                  # App root component
│   │   ├── main.tsx                 # Entry point
│   │   └── index.css                # Global styles
│   ├── public/                      # Static files
│   │   └── favicon.ico
│   └── index.html                   # HTML template
├── package.json                     # Project dependencies
├── tsconfig.json                    # TypeScript configuration
├── vite.config.ts                   # Vite configuration
├── README.md                        # Project overview
├── ARCHITECTURE.md                  # Architecture documentation
└── DESIGN_DECISIONS.md              # Design decisions
```

## Step 6: Development Workflow

### Common Development Tasks

#### 1. **Making Changes**

```bash
# Edit files in VS Code
# Changes are automatically detected and hot-reloaded
# Browser refreshes automatically
```

#### 2. **Creating New Components**

```bash
# Create a new component file
# Example: client/src/components/MyComponent.tsx

import React from 'react';

export function MyComponent() {
  return <div>My Component</div>;
}
```

#### 3. **Adding New Node Types**

Follow the pattern in `ARCHITECTURE.md`:
1. Define type in `types/workflow.ts`
2. Create component in `components/nodes/`
3. Create form in `components/forms/`
4. Update selectors

#### 4. **Testing Changes**

```bash
# Open browser to http://localhost:3000/
# Test your changes in real-time
# Check console for errors (F12 or Ctrl+Shift+I)
```

### Debugging in VS Code

#### 1. **Debug Console**

```bash
# Terminal in VS Code shows:
# - Server startup messages
# - TypeScript compilation errors
# - Console.log output from Node.js
```

#### 2. **Browser DevTools**

```bash
# Press F12 or Ctrl+Shift+I to open DevTools
# Console tab shows React errors and warnings
# Network tab shows API calls
# Elements tab shows DOM structure
```

#### 3. **VS Code Debugger**

Create `.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "chrome",
      "request": "launch",
      "name": "Launch Chrome",
      "url": "http://localhost:3000",
      "webRoot": "${workspaceFolder}/client/src"
    }
  ]
}
```

Then press F5 to start debugging.

## Step 7: Building for Production

### Create Production Build

```bash
# Build the project
pnpm build

# Output goes to dist/ folder
```

**Expected output:**
```
✓ 1234 modules transformed
dist/index.html                   12.34 kB
dist/assets/index-abc123.js      456.78 kB
dist/assets/index-def456.css      12.34 kB
```

### Preview Production Build

```bash
# Preview the production build locally
pnpm preview

# Open http://localhost:4173/
```

### What Gets Built

- Minified JavaScript
- Optimized CSS
- Bundled assets
- Static HTML files
- Ready for deployment

## Step 8: Useful VS Code Shortcuts

| Action | Shortcut |
|--------|----------|
| Open Command Palette | `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac) |
| Open Terminal | `Ctrl+` ` (backtick) |
| Format Document | `Shift+Alt+F` |
| Go to File | `Ctrl+P` |
| Find in Files | `Ctrl+Shift+F` |
| Replace in Files | `Ctrl+Shift+H` |
| Split Editor | `Ctrl+\` |
| Toggle Sidebar | `Ctrl+B` |
| Comment Line | `Ctrl+/` |
| Multi-cursor | `Ctrl+D` (select word) or `Ctrl+Alt+Down` |

## Step 9: Troubleshooting

### Problem: "pnpm: command not found"

**Solution:**
```bash
# Install pnpm globally
npm install -g pnpm

# Verify installation
pnpm --version
```

### Problem: Port 3000 already in use

**Solution 1: Kill the process**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

**Solution 2: Use different port**
```bash
# Edit vite.config.ts
# Change port in server config
```

### Problem: Module not found errors

**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Problem: TypeScript errors in VS Code

**Solution:**
```bash
# Restart TypeScript server
# Press Ctrl+Shift+P
# Type "TypeScript: Restart TS Server"
# Press Enter
```

### Problem: Hot reload not working

**Solution:**
```bash
# Restart dev server
# Press Ctrl+C in terminal
# Run pnpm dev again
```

### Problem: Git not found

**Solution:**
```bash
# Install Git from https://git-scm.com/
# Restart VS Code
# Verify: git --version
```

## Step 10: Environment Variables

### Create .env.local file

```bash
# Create file in project root
touch .env.local

# Add environment variables (if needed)
# VITE_API_URL=http://localhost:3000
# VITE_APP_NAME=HR Workflow Designer
```

### Access in Code

```typescript
// In your React components
const apiUrl = import.meta.env.VITE_API_URL;
```

## Step 11: Performance Tips

### Optimize Development Experience

1. **Disable Extensions Temporarily**
   - Extensions can slow down VS Code
   - Disable unused extensions in `.vscode/extensions.json`

2. **Increase Node Memory**
   ```bash
   # For large projects
   export NODE_OPTIONS=--max-old-space-size=4096
   pnpm dev
   ```

3. **Use SSD**
   - Project performance depends on disk speed
   - SSDs are significantly faster than HDDs

4. **Close Unused Tabs**
   - Fewer open files = faster IDE

5. **Use Workspace Settings**
   - Create `.vscode/settings.json` for project-specific settings

## Step 12: Version Control Integration

### Initialize Git (if not already done)

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: HR Workflow Designer"
```

### Check Git Status

```bash
# View changes
git status

# View diff
git diff

# View commit history
git log --oneline
```

## Next Steps

1. **Push to GitHub** - Follow the [GITHUB_DEPLOYMENT.md](./GITHUB_DEPLOYMENT.md) guide
2. **Set up CI/CD** - Automate testing and deployment
3. **Deploy to Production** - Use platforms like Vercel, Netlify, or Heroku
4. **Add Features** - Extend the application with new functionality

## Additional Resources

- **Vite Documentation**: https://vitejs.dev/
- **React Documentation**: https://react.dev/
- **React Flow Documentation**: https://reactflow.dev/
- **TypeScript Documentation**: https://www.typescriptlang.org/
- **Tailwind CSS Documentation**: https://tailwindcss.com/
- **VS Code Documentation**: https://code.visualstudio.com/docs/

## Support

If you encounter issues:

1. Check the **Troubleshooting** section above
2. Review error messages in the terminal
3. Check browser console (F12)
4. Search for similar issues on GitHub
5. Consult the documentation links above

---

**Last Updated**: April 2026
**Version**: 1.0.0
