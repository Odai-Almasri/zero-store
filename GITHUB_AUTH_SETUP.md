# GitHub Authentication Setup

GitHub no longer accepts passwords for Git operations. You need to use one of these methods:

## Option 1: Personal Access Token (Easiest)

### Step 1: Generate a Personal Access Token

1. Go to: https://github.com/settings/tokens
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. **Note:** Give it a name like "Zero Store Token" or "Zero Store Push"
4. **Select expiration:** Choose how long you want it to last (90 days, 1 year, or no expiration)
5. **Select scopes:** Check the `repo` checkbox (this gives full control of private repositories)
   - This includes: repo:status, repo_deployment, public_repo, repo:invite, security_events
6. Scroll down and click **"Generate token"**
7. **⚠️ IMPORTANT:** Copy the token immediately! It looks like: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`
   - You won't be able to see it again!

### Step 2: Use the Token When Pushing

When you run `git push`, it will ask for:
- **Username:** `Odai-Almasri`
- **Password:** **Paste your token here** (not your GitHub password!)

### Step 3: Cache Your Credentials (Optional but Recommended)

After the first successful push, you can cache your credentials so you don't have to enter it every time:

```bash
# Cache credentials for 1 hour
git config --global credential.helper 'cache --timeout=3600'

# OR cache permanently (stored in keychain on Mac)
git config --global credential.helper osxkeychain
```

## Option 2: Use SSH (More Secure, No Password Needed)

### Step 1: Generate SSH Key

```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

Press Enter to accept default file location, then enter a passphrase (or leave empty).

### Step 2: Add SSH Key to GitHub

1. Copy your public key:
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```
2. Go to: https://github.com/settings/keys
3. Click **"New SSH key"**
4. Title: "Zero Store Mac"
5. Paste your public key in the "Key" field
6. Click **"Add SSH key"**

### Step 3: Change Remote URL to SSH

```bash
cd "/Users/odaialmasri/zero store"
git remote set-url origin git@github.com:Odai-Almasri/zero-store.git
git push -u origin master
```

## Option 3: Use GitHub CLI (gh)

```bash
# Install GitHub CLI if not installed
brew install gh

# Authenticate
gh auth login

# Then push
git push -u origin master
```

---

## Quick Fix: Try with Token Now

1. Generate token at: https://github.com/settings/tokens
2. Then run:
   ```bash
   cd "/Users/odaialmasri/zero store"
   git push -u origin master
   ```
3. When prompted:
   - Username: `Odai-Almasri`
   - Password: `[paste your token here]`
