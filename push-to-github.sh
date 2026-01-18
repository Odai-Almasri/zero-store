#!/bin/bash

# Script to push Zero Store to GitHub
# Run this script in your terminal: bash push-to-github.sh

cd "/Users/odaialmasri/zero store"

echo "⚠️  IMPORTANT: GitHub requires a Personal Access Token, not your password!"
echo ""
echo "To get a Personal Access Token:"
echo "1. Go to: https://github.com/settings/tokens"
echo "2. Click 'Generate new token' → 'Generate new token (classic)'"
echo "3. Name it: 'Zero Store Token'"
echo "4. Check 'repo' scope"
echo "5. Click 'Generate token'"
echo "6. Copy the token (starts with ghp_...)"
echo ""
echo "When pushing, use:"
echo "  Username: Odai-Almasri"
echo "  Password: [paste your token here]"
echo ""
read -p "Press Enter to continue with push (make sure you have your token ready)..."

git push -u origin master
