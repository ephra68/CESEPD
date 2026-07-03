#!/bin/bash

# CESEPD GitHub Repository Setup Script
# This script configures the local Git repository to push to GitHub

set -e

echo "🚀 CESEPD GitHub Repository Setup"
echo "==================================="
echo ""

# Check if already have a remote
if git remote get-url origin &> /dev/null; then
    echo "⚠️  Repository origin already exists:"
    git remote get-url origin
    echo ""
    read -p "Do you want to replace it? (y/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git remote remove origin
    else
        echo "❌ Aborted. Keep existing remote."
        exit 1
    fi
fi

# Prompt for GitHub URL
echo ""
echo "📝 Enter your GitHub repository URL"
echo "   Format: https://github.com/USERNAME/CESEPD.git"
echo "   Or:     git@github.com:USERNAME/CESEPD.git"
echo ""
read -p "GitHub Repository URL: " GITHUB_URL

if [ -z "$GITHUB_URL" ]; then
    echo "❌ Error: GitHub URL cannot be empty"
    exit 1
fi

# Add remote
echo ""
echo "🔗 Adding GitHub remote..."
git remote add origin "$GITHUB_URL"

# Check remote
echo "✅ Remote configured:"
git remote -v

# Rename master to main (optional)
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ "$CURRENT_BRANCH" = "master" ]; then
    echo ""
    read -p "Rename 'master' to 'main'? (y/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git branch -M master main
        echo "✅ Branch renamed: master → main"
    fi
fi

# Push code
echo ""
read -p "Push code to GitHub now? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
    echo "📤 Pushing to GitHub ($CURRENT_BRANCH)..."
    git push -u origin "$CURRENT_BRANCH"
    echo "✅ Code pushed successfully!"
else
    echo "ℹ️  To push later, run:"
    echo "   git push -u origin $(git rev-parse --abbrev-ref HEAD)"
fi

echo ""
echo "==================================="
echo "✅ GitHub Repository Setup Complete!"
echo ""
echo "📖 Next steps:"
echo "   1. Read GITHUB_SETUP.md for manual configuration"
echo "   2. Add team members to the repository"
echo "   3. Configure branch protections (Settings → Branches)"
echo "   4. Start Phase 1 development!"
echo ""
