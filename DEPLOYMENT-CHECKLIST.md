# SDLC Setup - Deployment Checklist

## ✅ What Has Been Created

### Folder Structure
```
✅ agents/              - Agent definitions
✅ skills/              - Reusable skills  
✅ hooks/               - Event-driven hooks
✅ MCP/                 - MCP configurations
✅ Documents/           - Documentation storage
✅ reports/             - Audit logs
```

### Core Components

#### Agents (1)
✅ **requirements_agent** - Complete requirements gathering orchestration
   - Location: `agents/requirements_agent/.agent.md`
   - Features: JIRA integration, Q&A flow, auto-documentation, git commits

#### Skills (2)
✅ **requirements_clarification** - Interactive requirements Q&A
   - Location: `skills/requirements_clarification/SKILL.md`
   - Reusable across agents

✅ **document_requirements** - Standardized documentation generation
   - Location: `skills/document_requirements/SKILL.md`
   - Multiple templates available

#### Hooks (1)
✅ **file_commit** - Automated git commits
   - Location: `hooks/file_commit/`
   - Files: HOOK.md, execute.js, config.json, README.md
   - Features: Auto-commit, audit logging, JIRA updates

#### MCP Configuration
✅ **Credentials storage** - `MCP/.credentials.json` (secure, git-ignored)
✅ **MCP setup guide** - `MCP/README.md`
✅ **VS Code settings** - `.vscode/mcp-settings.json`
✅ **Git ignore rules** - `MCP/.gitignore`

#### Documentation
✅ **Main README** - `README.md` (workspace root)
✅ **SDLC Overview** - `Documents/SDLC-Overview.md` (comprehensive guide)
✅ **Quick Start** - `Documents/QUICK-START.md` (5-minute setup)
✅ **Sample JIRA Story** - `Documents/examples/sample-jira-story.md`
✅ **Sample Q&A Session** - `Documents/examples/sample-clarification-session.md`
✅ **Git Ignore** - `.gitignore` (protect credentials)

---

## 🚀 Next Steps - Do These Now

### Step 1: Review Credentials (CRITICAL)
- [ ] Open `MCP/.credentials.json`
- [ ] Add your JIRA API token (get from https://id.atlassian.com/manage-profile/security/api-tokens)
- [ ] Add your GitHub Personal Access Token (get from https://github.com/settings/tokens)
- [ ] Update `git.repoOwner` with your GitHub username
- [ ] NEVER commit this file!

### Step 2: Configure VS Code MCP Servers
- [ ] Open VS Code settings: `Ctrl+Shift+P` → "Preferences: Open User Settings (JSON)"
- [ ] Add the MCP server configuration from `.vscode/mcp-settings.json` OR from `Documents/QUICK-START.md`
- [ ] Restart VS Code after adding configuration

### Step 3: Initialize Git Repository
```bash
cd "c:\Users\ayush_utreja\Documents\copilot Capstone"
git init
git add .
git commit -m "Initial SDLC setup with agents, skills, and hooks"

# Add your remote repository
git remote add origin https://github.com/YOUR_USERNAME/CopilotCapstone.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 4: Test JIRA Connection
```bash
# Test if JIRA token works
curl -u YOUR_EMAIL:YOUR_JIRA_API_TOKEN https://uayush.atlassian.net/rest/api/3/myself
```
Should return your JIRA user info.

### Step 5: Create Your First JIRA Story
- [ ] Go to https://uayush.atlassian.net
- [ ] Create a new story (or use existing one)
- [ ] Note the story ID (e.g., PROJ-123)

### Step 6: Test Requirements Agent
- [ ] Open VS Code Copilot Chat
- [ ] Type: `@requirements_agent Please help with JIRA story YOUR-STORY-ID`
- [ ] Follow the agent's prompts
- [ ] Answer clarifying questions
- [ ] Review generated requirements document
- [ ] Verify git commit was created

---

## 📋 Optional But Recommended

### Install Node.js (if not already installed)
The file_commit hook uses Node.js:
```bash
# Check if installed
node --version

# If not installed, download from: https://nodejs.org/
```

### Test File Commit Hook Manually
```bash
# Create a test file
echo "# Test Document" > Documents/test-requirements.md

# Run the hook
node hooks/file_commit/execute.js "Documents/test-requirements.md" "TEST-123"

# Check git log
git log -1
```

### Review Example Documents
- [ ] Read `Documents/examples/sample-jira-story.md` to understand story format
- [ ] Read `Documents/examples/sample-clarification-session.md` to see Q&A flow
- [ ] Use these as templates for your own stories

### Set Up VS Code Workspace Settings
Create `.vscode/settings.json` for workspace-specific settings:
```json
{
  "files.exclude": {
    "**/node_modules": true,
    "**/.git": true
  },
  "search.exclude": {
    "**/node_modules": true,
    "**/.vscode": true
  }
}
```

---

## 🔒 Security Checklist

- [ ] ✅ `.credentials.json` is in `.gitignore`
- [ ] ✅ MCP folder has its own `.gitignore`
- [ ] ❗ Never commit tokens to git
- [ ] ❗ Set calendar reminder to rotate tokens in 90 days
- [ ] ❗ Use minimum required token permissions only
- [ ] ❗ Don't share credentials in chat or screenshots

---

## 📚 Documentation to Read

**Must Read:**
1. [README.md](README.md) - Project overview
2. [QUICK-START.md](Documents/QUICK-START.md) - 5-minute setup

**Should Read:**
3. [SDLC-Overview.md](Documents/SDLC-Overview.md) - Complete system documentation
4. [MCP/README.md](MCP/README.md) - MCP server setup details

**Reference Material:**
5. [agents/requirements_agent/.agent.md](agents/requirements_agent/.agent.md)
6. [skills/requirements_clarification/SKILL.md](skills/requirements_clarification/SKILL.md)
7. [skills/document_requirements/SKILL.md](skills/document_requirements/SKILL.md)
8. [hooks/file_commit/HOOK.md](hooks/file_commit/HOOK.md)

---

## 🎯 Your First Use Case

### Scenario: Document Password Reset Feature

1. **Create JIRA Story** (or use existing)
   - Title: "Implement Password Reset Functionality"
   - Add basic description

2. **Invoke Requirements Agent**
   ```
   @requirements_agent Please help with story PROJ-123
   ```

3. **Answer Questions**
   - Agent will ask about security, UX, integrations, etc.
   - Take your time, be thorough

4. **Review Generated Document**
   - Check `Documents/requirements/[feature-name]/requirements.md`
   - Ensure all sections are complete
   - Verify acceptance criteria

5. **Verify Git Commit**
   ```bash
   git log -1
   # Should show commit for requirements document
   ```

6. **Check JIRA Update**
   - Go to your JIRA story
   - Look for comment with documentation link
   - Status may be updated

---

## 🐛 Troubleshooting

### "Agent not responding"
- Check file exists: `agents/requirements_agent/.agent.md`
- Restart VS Code
- Check YAML frontmatter syntax

### "JIRA MCP not working"
- Verify settings.json configuration
- Test JIRA token with curl command above
- Check JIRA_URL, JIRA_EMAIL, JIRA_API_TOKEN
- Restart VS Code after config changes

### "Git commits failing"
- Run: `git init` in workspace root
- Configure git: `git config user.name "Your Name"`
- Configure git: `git config user.email "your@email.com"`
- Add remote: `git remote add origin <url>`

### "Cannot find credentials"
- Verify `MCP/.credentials.json` exists
- Check JSON syntax is valid
- Ensure file permissions allow reading

---

## ✨ What's Next?

After requirements gathering works well:

### Phase 2: Design Agent (Future)
- Create `agents/design_agent/.agent.md`
- Add architecture skills
- Add diagram generation

### Phase 3: Development Agent (Future)
- Create `agents/dev_agent/.agent.md`
- Add code generation skills
- Add refactoring capabilities

### Phase 4: Testing Agent (Future)
- Create `agents/test_agent/.agent.md`
- Add test generation skills
- Add coverage analysis

---

## 💡 Tips for Success

1. **Start Small**: Test with one simple story first
2. **Be Thorough**: Better to over-document than under-document
3. **Review Before Commit**: Always check generated documents
4. **Iterate**: Refine skills and templates based on experience
5. **Document Learnings**: Update docs with your findings
6. **Share with Team**: Get feedback on requirements quality

---

## 📞 Need Help?

### Check Documentation First
- [SDLC-Overview.md](Documents/SDLC-Overview.md) - Comprehensive guide
- Each component has detailed documentation in its folder

### Common Issues
- Most issues are configuration-related
- Check credentials, MCP settings, git setup
- Review troubleshooting section in SDLC-Overview.md

### Enhancement Ideas
- Add new skills for your specific needs
- Customize templates to match your team's standards
- Create additional agents for other SDLC phases

---

## 🎉 You're All Set!

Your SDLC flow is ready to use. Start with the requirements agent and expand from there.

**First Command to Try:**
```
@requirements_agent Please help with JIRA story [YOUR-STORY-ID]
```

Good luck! 🚀

---

**Created:** May 12, 2026  
**Version:** 1.0.0  
**Status:** ✅ Complete and Ready
