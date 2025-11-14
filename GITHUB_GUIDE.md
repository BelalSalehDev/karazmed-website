# 🚀 GitHub Pages Deployment Guide for KarazMed

This guide will help you deploy the KarazMed website to GitHub Pages and learn GitHub workflows.

## 📋 Prerequisites

- GitHub account (already configured)
- Git installed on your machine
- Node.js and npm installed

---

## Step 1: Install gh-pages Package

```bash
npm install --save-dev gh-pages
```

---

## Step 2: Initialize Git Repository

```bash
# Navigate to project directory
cd /Users/belalsaleh/Desktop/myProjects/_GenAI/1_ErsteProjekte/KarazMedVibedOut

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "feat: initial commit - KarazMed website"
```

---

## Step 3: Create GitHub Repository

### Option A: Using GitHub CLI (Recommended)
```bash
# Install GitHub CLI if not installed (macOS)
brew install gh

# Login to GitHub
gh auth login

# Create repository
gh repo create karazmed-website --public --source=. --remote=origin --push

# This will:
# - Create a new public repository named 'karazmed-website'
# - Add it as the remote origin
# - Push your code to GitHub
```

### Option B: Using GitHub Web Interface
1. Go to https://github.com/new
2. Repository name: `karazmed-website`
3. Description: `KarazMed - Medical Devices & Healthcare Products Website`
4. Choose: **Public** (for GitHub Pages free tier)
5. **DO NOT** initialize with README, .gitignore, or license
6. Click "Create repository"

Then connect your local repo:
```bash
git remote add origin https://github.com/belalsaleh/karazmed-website.git
git branch -M main
git push -u origin main
```

---

## Step 4: Configure GitHub Pages

### Using GitHub Web Interface:
1. Go to your repository on GitHub
2. Click **Settings** tab
3. Click **Pages** in the left sidebar
4. Under "Build and deployment":
   - **Source**: Select "GitHub Actions"
5. That's it! The workflow will handle the rest

### Repository Settings to Configure:
- **General → Features**: Enable Issues (for learning)
- **Branches → Branch protection**: Optionally add rules for `main`

---

## Step 5: Trigger First Deployment

The deployment will automatically trigger when you push to `main`:

```bash
# Make sure all changes are committed
git add .
git commit -m "feat: configure GitHub Pages deployment"
git push origin main
```

---

## 🎯 What You've Set Up

### 1. **GitHub Actions Workflows** (`.github/workflows/`)

#### `deploy.yml` - Production Deployment
- Triggers on push to `main` branch
- Builds the project
- Deploys to GitHub Pages
- **Learn**: CI/CD, automated deployments

#### `ci.yml` - Continuous Integration
- Triggers on pull requests and push to `develop`
- Tests builds on multiple Node versions
- Validates code before merging
- **Learn**: Testing, multi-version compatibility

#### `release.yml` - Version Releases
- Triggers when you create a version tag (e.g., `v1.0.0`)
- Creates GitHub releases automatically
- **Learn**: Semantic versioning, release management

### 2. **Issue Templates** (`.github/ISSUE_TEMPLATE/`)
- Bug report template
- Feature request template
- **Learn**: Issue tracking, project management

### 3. **Pull Request Template**
- Standardized PR descriptions
- **Learn**: Code review process, collaboration

### 4. **Contributing Guidelines** (`CONTRIBUTING.md`)
- How others can contribute
- **Learn**: Open source best practices

---

## 🔄 Common Git & GitHub Workflows

### Creating a Feature Branch
```bash
# Create and switch to new branch
git checkout -b feature/contact-form-validation

# Make your changes...
# Then commit
git add .
git commit -m "feat: add contact form validation"

# Push to GitHub
git push origin feature/contact-form-validation

# Create Pull Request on GitHub
gh pr create --title "Add contact form validation" --body "Implements form validation for contact page"
```

### Creating an Issue
```bash
# Using GitHub CLI
gh issue create --title "Bug: Navigation not working on mobile" --body "Description of the bug"

# Or use the web interface with templates
```

### Creating a Release
```bash
# Tag your current commit
git tag -a v1.0.0 -m "Release version 1.0.0"

# Push the tag
git push origin v1.0.0

# This triggers the release workflow automatically!
```

### Viewing Workflow Status
```bash
# List recent workflow runs
gh run list

# View details of a specific run
gh run view

# Watch a workflow in real-time
gh run watch
```

---

## 🌐 Your Website URLs

After deployment completes:

- **Production Site**: `https://belalsaleh.github.io/karazmed-website/`
- **Repository**: `https://github.com/belalsaleh/karazmed-website`
- **Actions**: `https://github.com/belalsaleh/karazmed-website/actions`
- **Issues**: `https://github.com/belalsaleh/karazmed-website/issues`

---

## 🧪 Testing Workflows Locally

### Test Build Locally
```bash
npm run build
npm run preview
```

### Act - Run GitHub Actions Locally
```bash
# Install act (macOS)
brew install act

# Run deploy workflow locally
act -W .github/workflows/deploy.yml
```

---

## 📚 Learning Path

### Week 1: Git Basics
- [ ] Create branches
- [ ] Make commits
- [ ] Push/pull changes
- [ ] Merge branches

### Week 2: GitHub Issues
- [ ] Create 3 sample issues using templates
- [ ] Assign labels
- [ ] Link issues to PRs
- [ ] Close issues with commits

### Week 3: Pull Requests
- [ ] Create a feature branch
- [ ] Make changes
- [ ] Create PR
- [ ] Review and merge

### Week 4: GitHub Actions
- [ ] Watch workflows run
- [ ] Understand the deploy.yml
- [ ] Modify CI workflow
- [ ] Create custom workflow

### Week 5: Releases & Tags
- [ ] Create a release
- [ ] Use semantic versioning
- [ ] Write release notes
- [ ] Automate with tags

---

## 🐛 Troubleshooting

### Build Fails
```bash
# Check local build first
npm run build

# View logs
gh run view --log
```

### Pages Not Updating
1. Check Actions tab for failed workflows
2. Verify GitHub Pages is enabled in Settings
3. Wait 2-3 minutes after deployment
4. Hard refresh browser (Cmd+Shift+R)

### Permission Errors
- Ensure "Read and write permissions" in Settings → Actions → General → Workflow permissions

---

## 🎓 Resources to Learn More

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Git Branching Strategy](https://git-scm.com/book/en/v2/Git-Branching-Branching-Workflows)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)

---

## 🎯 Next Steps

1. Install gh-pages: `npm install`
2. Initialize Git: `git init`
3. Create GitHub repo: `gh repo create karazmed-website --public --source=. --push`
4. Wait for deployment (check Actions tab)
5. Visit your site!
6. Start learning with issues and PRs

---

## 💡 Pro Tips

- Use `git status` frequently to check what's changed
- Write clear commit messages following conventional commits
- Create a `develop` branch for testing before pushing to `main`
- Use GitHub Projects for advanced task management
- Enable branch protection rules once comfortable with Git
- Star your own repository to keep track of it!

Happy learning! 🚀
