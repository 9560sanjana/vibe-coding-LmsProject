# Git Remote Setup Guide

## 📚 Quick Reference: Connecting to Remote Repository

### Step 1: Create Remote Repository
1. Go to GitHub/GitLab/Bitbucket
2. Create a new repository (e.g., "learning-management-system")
3. **DO NOT** initialize with README (we already have one)
4. Copy the repository URL

### Step 2: Add Remote to Local Repository
```bash
# Navigate to project directory
cd "c:\Vibe Coding\final-lms1"

# Add remote repository (replace with your URL)
git remote add origin https://github.com/yourusername/learning-management-system.git

# Verify remote was added
git remote -v
```

### Step 3: Push to Remote
```bash
# Push main branch to remote
git push -u origin master

# For subsequent pushes, you can just use:
git push
```

---

## 🔗 Common Remote Operations

### Check Current Remote
```bash
git remote -v
```

### Change Remote URL
```bash
git remote set-url origin https://github.com/yourusername/new-repo.git
```

### Remove Remote
```bash
git remote remove origin
```

### Push All Branches
```bash
git push --all origin
```

### Push with Tags
```bash
git push --tags origin
```

---

## 📊 Current Repository Status

### Commits History
```bash
# View commit log
git log --oneline

# View detailed log
git log --all --graph --decorate

# View files changed in last commit
git show --name-only
```

### Repository Statistics
```bash
# Count total commits
git rev-list --count HEAD

# See who contributed
git shortlog -sn

# File change statistics
git log --stat
```

---

## 🌿 Branching Strategy

### Create Development Branch
```bash
# Create and switch to develop branch
git checkout -b develop

# Push develop branch to remote
git push -u origin develop
```

### Feature Branch Workflow
```bash
# Create feature branch from develop
git checkout develop
git checkout -b feature/new-feature

# Work on feature...
git add .
git commit -m "Add: new feature description"

# Push feature branch
git push -u origin feature/new-feature

# After review, merge to develop
git checkout develop
git merge feature/new-feature
git push origin develop

# Delete feature branch
git branch -d feature/new-feature
git push origin --delete feature/new-feature
```

---

## 🔄 Syncing with Remote

### Pull Latest Changes
```bash
# Fetch and merge from remote
git pull origin master

# Or fetch first, then merge
git fetch origin
git merge origin/master
```

### Handle Merge Conflicts
```bash
# If conflicts occur during pull
# 1. Open conflicted files and resolve
# 2. Add resolved files
git add .

# 3. Commit the merge
git commit -m "Merge: resolve conflicts"

# 4. Push changes
git push
```

---

## 🏷️ Tagging Releases

### Create Version Tags
```bash
# Create annotated tag
git tag -a v1.0.0 -m "Version 1.0.0 - Initial Release"

# Push tags to remote
git push origin --tags

# List all tags
git tag -l
```

### Create Release Tag
```bash
# Tag current commit
git tag -a v1.1.0 -m "Version 1.1.0 - Added documentation"

# Tag specific commit
git tag -a v1.0.1 <commit-hash> -m "Hotfix v1.0.1"

# Push specific tag
git push origin v1.1.0
```

---

## 🛡️ Git Best Practices

### Commit Message Format
```
Type: Brief description (max 50 chars)

Detailed explanation if needed (max 72 chars per line)

Types:
- Add: New feature or file
- Fix: Bug fix
- Update: Modify existing feature
- Remove: Delete feature or file
- Docs: Documentation changes
- Style: Code formatting, no logic change
- Refactor: Code restructuring
- Test: Add or update tests
- Chore: Maintenance tasks
```

### Before Committing
```bash
# Check what's changed
git status

# Review changes
git diff

# Review staged changes
git diff --staged

# Add specific files only
git add path/to/file1 path/to/file2

# Commit with detailed message
git commit -m "Type: Brief description" -m "Detailed explanation"
```

### Undo Changes
```bash
# Unstage file (keep changes)
git restore --staged filename

# Discard changes in working directory
git restore filename

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1
```

---

## 🔐 SSH Setup (Recommended for GitHub)

### Generate SSH Key
```bash
# Generate new SSH key
ssh-keygen -t ed25519 -C "your_email@example.com"

# Start SSH agent
eval "$(ssh-agent -s)"

# Add SSH key to agent
ssh-add ~/.ssh/id_ed25519
```

### Add SSH Key to GitHub
```bash
# Copy SSH public key
cat ~/.ssh/id_ed25519.pub

# Go to GitHub Settings > SSH and GPG keys > New SSH key
# Paste the key and save
```

### Use SSH Remote URL
```bash
# Add SSH remote
git remote add origin git@github.com:yourusername/repo-name.git

# Or change existing remote to SSH
git remote set-url origin git@github.com:yourusername/repo-name.git
```

---

## 📋 Pre-Push Checklist

- [ ] All files committed
- [ ] .gitignore properly configured
- [ ] Sensitive data removed (.env files)
- [ ] Tests passing
- [ ] Code reviewed
- [ ] Documentation updated
- [ ] Commit messages are clear
- [ ] Remote repository created
- [ ] Remote URL added to local repo

---

## 🚀 Complete Setup Example

```bash
# 1. Navigate to project
cd "c:\Vibe Coding\final-lms1"

# 2. Verify git status
git status
git log --oneline

# 3. Create GitHub repository
# Go to github.com and create new repository

# 4. Add remote
git remote add origin https://github.com/yourusername/lms-fullstack.git

# 5. Push to remote
git push -u origin master

# 6. Verify push was successful
git remote -v
git branch -a

# 7. (Optional) Create and push develop branch
git checkout -b develop
git push -u origin develop
```

---

## 🔍 Troubleshooting

### Problem: "remote origin already exists"
```bash
# Solution: Remove and re-add
git remote remove origin
git remote add origin <new-url>
```

### Problem: "failed to push some refs"
```bash
# Solution: Pull first, then push
git pull origin master --allow-unrelated-histories
git push origin master
```

### Problem: "Authentication failed"
```bash
# Solution: Use personal access token instead of password
# Or set up SSH keys (recommended)
```

### Problem: Large files won't push
```bash
# Solution: Use Git LFS for large files
git lfs install
git lfs track "*.mp4"
git add .gitattributes
git commit -m "Add: Git LFS tracking"
git push
```

---

## 📚 Additional Resources

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [GitLab Documentation](https://docs.gitlab.com/)
- [Atlassian Git Tutorials](https://www.atlassian.com/git/tutorials)

---

**Current Project Status:**
- ✅ Git initialized
- ✅ Initial commit made
- ✅ Documentation added and committed
- ✅ .gitignore configured
- ⏳ Remote repository pending setup

**Next Step:** Create remote repository and push using commands above!
