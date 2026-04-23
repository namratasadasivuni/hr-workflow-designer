# GitHub Deployment Guide - HR Workflow Designer

This guide walks you through pushing your HR Workflow Designer project to GitHub and setting up version control.

## Prerequisites

Before you begin, ensure you have:

1. **Git installed** - https://git-scm.com/
2. **GitHub account** - https://github.com/signup
3. **VS Code or terminal access**
4. **SSH key or Personal Access Token** (for authentication)

## Part 1: GitHub Account Setup

### Step 1: Create GitHub Account

1. Go to https://github.com/signup
2. Enter your email address
3. Create a password
4. Choose a username (e.g., `your-username`)
5. Verify your email
6. Complete the setup wizard

### Step 2: Configure Git Locally

```bash
# Set your Git username (use your GitHub username)
git config --global user.name "Your Name"

# Set your Git email (use your GitHub email)
git config --global user.email "your-email@example.com"

# Verify configuration
git config --global --list
```

### Step 3: Generate SSH Key (Recommended for Security)

```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your-email@example.com"

# When prompted, press Enter to use default location
# Enter a passphrase (or press Enter for no passphrase)

# Verify key was created
ls ~/.ssh/id_ed25519.pub
```

### Step 4: Add SSH Key to GitHub

1. Copy your SSH public key:
```bash
# Copy SSH key to clipboard
# Windows (PowerShell)
Get-Content ~/.ssh/id_ed25519.pub | Set-Clipboard

# Mac
pbcopy < ~/.ssh/id_ed25519.pub

# Linux
cat ~/.ssh/id_ed25519.pub | xclip -selection clipboard
```

2. Add to GitHub:
   - Go to https://github.com/settings/keys
   - Click **New SSH key**
   - Give it a title (e.g., "My Laptop")
   - Paste the key
   - Click **Add SSH key**

3. Test connection:
```bash
ssh -T git@github.com
# Should output: Hi username! You've successfully authenticated...
```

## Part 2: Create GitHub Repository

### Step 1: Create New Repository on GitHub

1. Go to https://github.com/new
2. Enter repository name: `hr-workflow-designer`
3. Add description: "Visual workflow designer for HR processes"
4. Choose visibility:
   - **Public**: Anyone can see it
   - **Private**: Only you can see it
5. **Do NOT** initialize with README (we have one)
6. Click **Create repository**

### Step 2: Copy Repository URL

After creating the repository, you'll see:
```
git@github.com:YOUR_USERNAME/hr-workflow-designer.git
```

Copy this URL (you'll need it in the next step).

## Part 3: Initialize Git and Push to GitHub

### Option A: Push Existing Project (Recommended)

If you already have the project locally:

```bash
# Navigate to your project directory
cd /path/to/hr-workflow-designer

# Initialize Git repository (if not already done)
git init

# Add all files to staging
git add .

# Create initial commit
git commit -m "Initial commit: HR Workflow Designer prototype"

# Add remote repository
git remote add origin git@github.com:YOUR_USERNAME/hr-workflow-designer.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**Expected output:**
```
Enumerating objects: 150, done.
Counting objects: 100% (150/150), done.
Delta compression using up to 8 threads
Compressing objects: 100% (120/120), done.
Writing objects: 100% (150/150), 2.34 MiB, done.
Total 150 (delta 45), reused 0 (delta 0), received 0 (delta 0)
remote: Resolving deltas: 100% (45/45), done.
To github.com:YOUR_USERNAME/hr-workflow-designer.git
 * [new branch]      main -> main
Branch 'main' is set up to track remote branch 'main' from 'origin'.
```

### Option B: Clone and Modify (Alternative)

If you want to start fresh:

```bash
# Clone the repository
git clone git@github.com:YOUR_USERNAME/hr-workflow-designer.git

# Copy your project files into the cloned directory
# Then commit and push
```

## Part 4: Verify Push to GitHub

### Check Repository on GitHub

1. Go to https://github.com/YOUR_USERNAME/hr-workflow-designer
2. Verify files are visible
3. Check commit history
4. Confirm branch is `main`

### Verify from Terminal

```bash
# Check remote URL
git remote -v
# Should show:
# origin  git@github.com:YOUR_USERNAME/hr-workflow-designer.git (fetch)
# origin  git@github.com:YOUR_USERNAME/hr-workflow-designer.git (push)

# Check branch
git branch -a
# Should show:
# * main
#   remotes/origin/main

# Check commit history
git log --oneline
```

## Part 5: Daily Git Workflow

### Making Changes and Pushing

```bash
# 1. Make changes to your files in VS Code

# 2. Check what changed
git status

# 3. Stage changes
git add .
# Or stage specific files
git add client/src/components/MyComponent.tsx

# 4. Commit changes
git commit -m "Add new feature: workflow templates"

# 5. Push to GitHub
git push
```

### Commit Message Best Practices

Write clear, descriptive commit messages:

```bash
# Good commit messages
git commit -m "Add workflow simulation panel"
git commit -m "Fix node form validation"
git commit -m "Improve canvas performance with memoization"

# Avoid vague messages
# git commit -m "Fix bug"
# git commit -m "Update"
# git commit -m "Changes"
```

### Commit Message Format

```
<type>: <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style (formatting)
- `refactor`: Code refactoring
- `perf`: Performance improvement
- `test`: Tests
- `chore`: Build, dependencies

**Example:**
```bash
git commit -m "feat: add workflow export to JSON

- Implement exportWorkflow function
- Add export button to UI
- Update mock API with export endpoint

Closes #123"
```

## Part 6: Branching Strategy

### Create Feature Branch

```bash
# Create and switch to new branch
git checkout -b feature/add-undo-redo

# Make your changes
# ...

# Commit changes
git add .
git commit -m "feat: implement undo/redo functionality"

# Push branch to GitHub
git push -u origin feature/add-undo-redo
```

### Create Pull Request (PR)

1. Go to your repository on GitHub
2. Click **Compare & pull request**
3. Add title and description
4. Click **Create pull request**
5. Review changes
6. Click **Merge pull request**

### Merge Branch Locally

```bash
# Switch to main branch
git checkout main

# Pull latest changes
git pull origin main

# Merge feature branch
git merge feature/add-undo-redo

# Delete feature branch
git branch -d feature/add-undo-redo
git push origin --delete feature/add-undo-redo
```

## Part 7: Collaborative Workflow

### Clone Repository (For Team Members)

```bash
# Clone the repository
git clone git@github.com:YOUR_USERNAME/hr-workflow-designer.git

# Navigate to project
cd hr-workflow-designer

# Install dependencies
pnpm install

# Start development
pnpm dev
```

### Pull Latest Changes

```bash
# Fetch latest changes from GitHub
git fetch origin

# Pull and merge changes
git pull origin main

# Or rebase (cleaner history)
git pull --rebase origin main
```

### Resolve Merge Conflicts

```bash
# If there are conflicts after pulling
# 1. Open conflicted files in VS Code
# 2. Look for conflict markers:
#    <<<<<<< HEAD
#    your changes
#    =======
#    their changes
#    >>>>>>> branch-name

# 3. Edit to keep desired changes
# 4. Stage resolved files
git add .

# 5. Complete the merge
git commit -m "Resolve merge conflicts"
git push
```

## Part 8: GitHub Features

### Add README Badge

In your `README.md`:

```markdown
# HR Workflow Designer

[![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/YOUR_USERNAME/hr-workflow-designer)
[![License](https://img.shields.io/badge/License-MIT-green)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-v18+-green)](https://nodejs.org/)
```

### Add .gitignore

Create `.gitignore` file:

```
# Dependencies
node_modules/
pnpm-lock.yaml
package-lock.json
yarn.lock

# Build
dist/
build/

# Environment
.env
.env.local
.env.*.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*
```

### Add LICENSE

Create `LICENSE` file (MIT License):

```
MIT License

Copyright (c) 2026 YOUR_NAME

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

Then commit:
```bash
git add LICENSE .gitignore
git commit -m "docs: add license and gitignore"
git push
```

### Enable GitHub Pages (Optional)

To host documentation:

1. Go to repository settings
2. Scroll to **GitHub Pages**
3. Select branch: `main`
4. Select folder: `/ (root)` or `/docs`
5. Click **Save**

Your site will be available at: `https://YOUR_USERNAME.github.io/hr-workflow-designer/`

### Add GitHub Actions (CI/CD)

Create `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest

    strategy:
      matrix:
        node-version: [18.x, 20.x]

    steps:
    - uses: actions/checkout@v3
    
    - name: Use Node.js ${{ matrix.node-version }}
      uses: actions/setup-node@v3
      with:
        node-version: ${{ matrix.node-version }}
    
    - name: Install dependencies
      run: npm install
    
    - name: Build
      run: npm run build
    
    - name: Type check
      run: npm run check
```

Then commit:
```bash
git add .github/workflows/ci.yml
git commit -m "ci: add GitHub Actions workflow"
git push
```

## Part 9: Troubleshooting

### Problem: "Permission denied (publickey)"

**Solution:**
```bash
# Check SSH connection
ssh -T git@github.com

# If fails, re-add SSH key
# See "Generate SSH Key" section above

# Or use HTTPS instead
git remote set-url origin https://github.com/YOUR_USERNAME/hr-workflow-designer.git
```

### Problem: "fatal: not a git repository"

**Solution:**
```bash
# Initialize git
git init

# Add remote
git remote add origin git@github.com:YOUR_USERNAME/hr-workflow-designer.git

# Commit and push
git add .
git commit -m "Initial commit"
git push -u origin main
```

### Problem: "Updates were rejected because the tip of your current branch is behind"

**Solution:**
```bash
# Pull latest changes first
git pull origin main

# Then push
git push origin main

# Or force push (use with caution)
git push -f origin main
```

### Problem: "Merge conflict"

**Solution:**
```bash
# See "Resolve Merge Conflicts" section above
# Or abort merge
git merge --abort
```

### Problem: "Accidentally committed to wrong branch"

**Solution:**
```bash
# Create new branch from current commit
git branch feature/my-feature

# Reset current branch
git reset --hard HEAD~1

# Switch to new branch
git checkout feature/my-feature
```

## Part 10: Useful Git Commands

| Command | Description |
|---------|-------------|
| `git status` | Show working tree status |
| `git add .` | Stage all changes |
| `git commit -m "message"` | Commit changes |
| `git push` | Push to remote |
| `git pull` | Pull from remote |
| `git log` | Show commit history |
| `git diff` | Show changes |
| `git branch` | List branches |
| `git checkout -b branch` | Create new branch |
| `git merge branch` | Merge branch |
| `git reset --hard` | Discard all changes |
| `git stash` | Temporarily save changes |
| `git tag v1.0.0` | Create version tag |

## Part 11: GitHub Repository Settings

### Recommended Settings

1. **Branch Protection**
   - Go to Settings → Branches
   - Add rule for `main` branch
   - Require pull request reviews
   - Require status checks to pass

2. **Collaborators**
   - Go to Settings → Collaborators
   - Add team members
   - Set permissions (read, write, admin)

3. **Secrets**
   - Go to Settings → Secrets
   - Add environment variables for CI/CD
   - Example: `DEPLOY_KEY`, `API_TOKEN`

## Part 12: Deployment from GitHub

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts to connect GitHub account
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod

# Or connect GitHub for automatic deployments
# Go to https://app.netlify.com/
# Click "New site from Git"
# Select your repository
```

## Next Steps

1. **Set up CI/CD** - Add GitHub Actions for automated testing
2. **Enable branch protection** - Require reviews before merging
3. **Add collaborators** - Invite team members
4. **Deploy to production** - Use Vercel or Netlify
5. **Set up documentation** - Use GitHub Pages or Gitbook

## Quick Reference

### First Time Setup
```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
ssh-keygen -t ed25519 -C "your-email@example.com"
# Add SSH key to GitHub
```

### Create and Push Repository
```bash
cd /path/to/hr-workflow-designer
git init
git add .
git commit -m "Initial commit"
git remote add origin git@github.com:YOUR_USERNAME/hr-workflow-designer.git
git branch -M main
git push -u origin main
```

### Daily Workflow
```bash
git add .
git commit -m "Your message"
git push
```

### Create Feature Branch
```bash
git checkout -b feature/feature-name
# Make changes
git add .
git commit -m "feat: description"
git push -u origin feature/feature-name
# Create PR on GitHub
```

## Resources

- **Git Documentation**: https://git-scm.com/doc
- **GitHub Documentation**: https://docs.github.com/
- **GitHub Guides**: https://guides.github.com/
- **Git Cheat Sheet**: https://github.github.com/training-kit/downloads/github-git-cheat-sheet.pdf

## Support

If you encounter issues:

1. Check Git error messages carefully
2. Review GitHub documentation
3. Search GitHub issues for similar problems
4. Ask on Stack Overflow with `git` and `github` tags

---

**Last Updated**: April 2026
**Version**: 1.0.0
