# Quick Start Guide - HR Workflow Designer

Get up and running with the HR Workflow Designer in minutes!

## 5-Minute Setup

### Step 1: Prerequisites (1 minute)

Ensure you have installed:
- **Node.js** v18+ - https://nodejs.org/
- **Git** - https://git-scm.com/
- **VS Code** - https://code.visualstudio.com/
- **pnpm** - `npm install -g pnpm`

Verify installations:
```bash
node --version    # Should show v18.0.0 or higher
pnpm --version    # Should show 8.0.0 or higher
git --version     # Should show 2.0.0 or higher
```

### Step 2: Clone Project (1 minute)

```bash
# Clone from GitHub (after you push it)
git clone git@github.com:YOUR_USERNAME/hr-workflow-designer.git
cd hr-workflow-designer

# Or if you have it locally
cd /path/to/hr-workflow-designer
```

### Step 3: Install Dependencies (2 minutes)

```bash
# Install all packages
pnpm install

# Wait for completion (usually takes 1-2 minutes)
```

### Step 4: Start Development Server (1 minute)

```bash
# Start the dev server
pnpm dev

# Open http://localhost:3000/ in your browser
```

**Done!** You should see the HR Workflow Designer interface.

---

## First-Time GitHub Setup

### Complete in 10 minutes:

```bash
# 1. Configure Git (do this once)
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"

# 2. Generate SSH key
ssh-keygen -t ed25519 -C "your-email@example.com"
# Press Enter for all prompts

# 3. Copy SSH key to GitHub
# Go to https://github.com/settings/keys
# Click "New SSH key"
# Paste your key from: cat ~/.ssh/id_ed25519.pub

# 4. Test connection
ssh -T git@github.com
# Should say: "Hi username! You've successfully authenticated..."

# 5. Create repository on GitHub
# Go to https://github.com/new
# Name: hr-workflow-designer
# Click "Create repository"

# 6. Push your project
cd /path/to/hr-workflow-designer
git init
git add .
git commit -m "Initial commit: HR Workflow Designer"
git remote add origin git@github.com:YOUR_USERNAME/hr-workflow-designer.git
git branch -M main
git push -u origin main
```

---

## Daily Development Workflow

### Making Changes

```bash
# 1. Make changes in VS Code
# (Files auto-save and auto-reload in browser)

# 2. When ready to save to GitHub
git add .
git commit -m "feat: describe your changes"
git push
```

### Creating Features

```bash
# 1. Create feature branch
git checkout -b feature/my-feature

# 2. Make changes
# (Edit files in VS Code)

# 3. Commit changes
git add .
git commit -m "feat: add my feature"

# 4. Push branch
git push -u origin feature/my-feature

# 5. Create Pull Request on GitHub
# Go to your repository
# Click "Compare & pull request"
# Click "Create pull request"
# Click "Merge pull request"

# 6. Delete branch
git branch -d feature/my-feature
git push origin --delete feature/my-feature
```

---

## Common Tasks

### Add a New Node Type

1. Define type in `client/src/types/workflow.ts`
2. Create component in `client/src/components/nodes/CustomNodes.tsx`
3. Create form in `client/src/components/forms/NodeForms.tsx`
4. Update selector in `NodeFormPanel`

### Test Your Changes

```bash
# 1. Open http://localhost:3000/
# 2. Try creating a workflow:
#    - Drag nodes from left sidebar
#    - Connect them together
#    - Click nodes to edit properties
#    - Click "Simulate" to test

# 3. Check browser console for errors (F12)
```

### Build for Production

```bash
# Create optimized build
pnpm build

# Preview production build
pnpm preview

# Open http://localhost:4173/
```

### Deploy to Production

```bash
# Option 1: Vercel (recommended)
npm i -g vercel
vercel

# Option 2: Netlify
npm i -g netlify-cli
netlify deploy --prod

# Option 3: GitHub Pages
# Requires additional setup (see GITHUB_DEPLOYMENT.md)
```

---

## Troubleshooting

### Port 3000 in use

```bash
# Kill process using port 3000
# Windows (PowerShell)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### Module not found

```bash
# Reinstall dependencies
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Git push fails

```bash
# Pull latest changes first
git pull origin main

# Then push
git push origin main
```

### TypeScript errors

```bash
# Restart TypeScript server in VS Code
# Ctrl+Shift+P → "TypeScript: Restart TS Server"
```

---

## Project Structure

```
hr-workflow-designer/
├── client/src/
│   ├── components/        # React components
│   ├── contexts/          # Global state (WorkflowContext)
│   ├── types/             # TypeScript types
│   ├── lib/               # Utilities (mockApi)
│   ├── pages/             # Page components
│   └── App.tsx            # Main app
├── package.json           # Dependencies
├── README.md              # Project overview
├── ARCHITECTURE.md        # System design
├── VSCODE_DEPLOYMENT.md   # VS Code guide
└── GITHUB_DEPLOYMENT.md   # GitHub guide
```

---

## Useful Commands

```bash
# Development
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm preview          # Preview production build

# Git
git status            # Check changes
git add .             # Stage changes
git commit -m "msg"   # Commit
git push              # Push to GitHub
git pull              # Pull from GitHub
git log --oneline     # View history

# Utilities
git clone <url>       # Clone repository
git checkout -b name  # Create branch
git merge branch      # Merge branch
```

---

## Next Steps

1. **Read Full Guides**
   - [VSCODE_DEPLOYMENT.md](./VSCODE_DEPLOYMENT.md) - Detailed VS Code setup
   - [GITHUB_DEPLOYMENT.md](./GITHUB_DEPLOYMENT.md) - Detailed GitHub setup

2. **Explore the Code**
   - Start with `client/src/App.tsx`
   - Review `contexts/WorkflowContext.tsx` for state management
   - Check `components/nodes/CustomNodes.tsx` for node implementations

3. **Add Features**
   - Implement undo/redo
   - Add workflow templates
   - Create new node types
   - See [ARCHITECTURE.md](./ARCHITECTURE.md) for extension points

4. **Deploy**
   - Set up CI/CD with GitHub Actions
   - Deploy to Vercel or Netlify
   - Configure custom domain

---

## Resources

- **Documentation**: [README.md](./README.md)
- **Architecture**: [ARCHITECTURE.md](./ARCHITECTURE.md)
- **Design Decisions**: [DESIGN_DECISIONS.md](./DESIGN_DECISIONS.md)
- **VS Code Setup**: [VSCODE_DEPLOYMENT.md](./VSCODE_DEPLOYMENT.md)
- **GitHub Guide**: [GITHUB_DEPLOYMENT.md](./GITHUB_DEPLOYMENT.md)

---

## Support

**Having issues?**

1. Check the relevant guide above
2. Review error messages in terminal or browser console
3. Search GitHub issues
4. Check documentation links in resources

**Need help?**

- VS Code issues → See [VSCODE_DEPLOYMENT.md](./VSCODE_DEPLOYMENT.md)
- GitHub issues → See [GITHUB_DEPLOYMENT.md](./GITHUB_DEPLOYMENT.md)
- Code issues → See [ARCHITECTURE.md](./ARCHITECTURE.md)

---

**Happy coding!** 🚀

For more details, see the full documentation files linked above.
