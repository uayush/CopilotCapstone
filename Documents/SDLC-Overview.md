# SDLC Flow with Copilot Agents

## Overview
This workspace implements a complete Software Development Life Cycle (SDLC) flow using GitHub Copilot agents, skills, and hooks integrated with JIRA and Git through MCP (Model Context Protocol).

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     SDLC Flow Overview                       │
└─────────────────────────────────────────────────────────────┘

User Story (JIRA)
      │
      ↓
┌─────────────────────┐
│  requirements_agent  │ ← Primary orchestrator
└─────────────────────┘
      │
      ├─→ requirements_clarification (skill)
      │      ↓
      │   Interactive Q&A with user
      │      ↓
      ├─→ document_requirements (skill)
      │      ↓
      │   Generate requirements.md
      │      ↓
      └─→ file_commit (hook)
             ↓
          Git commit & push
             ↓
          Update JIRA
             ↓
    Next Phase (design, dev, test)
```

## Folder Structure

```
copilot Capstone/
│
├── agents/                          # Agent definitions
│   └── requirements_agent/
│       └── .agent.md               # Requirements agent configuration
│
├── skills/                          # Reusable skills
│   ├── requirements_clarification/
│   │   └── SKILL.md               # Requirements clarification logic
│   └── document_requirements/
│       └── SKILL.md               # Requirements documentation logic
│
├── hooks/                           # Event-driven automation
│   └── file_commit/
│       ├── HOOK.md                # Hook documentation
│       ├── execute.js             # Hook implementation
│       ├── config.json            # Hook configuration
│       └── README.md              # Quick reference
│
├── MCP/                            # MCP server configurations
│   ├── .credentials.json          # Secure token storage (git-ignored)
│   ├── .gitignore                 # Protect credentials
│   └── README.md                  # MCP setup instructions
│
├── Documents/                      # Generated documentation
│   ├── requirements/              # Requirements documents
│   ├── design/                    # Design documents
│   └── specifications/            # Technical specifications
│
└── reports/                        # Audit logs and reports
    └── commit-audit.log           # Git commit audit trail
```

## Components

### 1. Agents
**Purpose:** Orchestrate complex workflows

- **requirements_agent**: Manages end-to-end requirements gathering
  - Fetches JIRA stories
  - Facilitates clarification sessions
  - Generates requirements documents
  - Commits to version control
  - Updates JIRA

**Future Agents:**
- design_agent: Technical design
- dev_agent: Code implementation
- test_agent: Test case creation
- review_agent: Code review
- deploy_agent: Deployment automation

### 2. Skills
**Purpose:** Reusable, specialized capabilities

- **requirements_clarification**: Analyze and clarify requirements through Q&A
- **document_requirements**: Generate standardized requirements documents

**Characteristics:**
- ✅ Reusable across multiple agents
- ✅ Focused on specific tasks
- ✅ Tool-restricted for safety
- ✅ File pattern-based activation

### 3. Hooks
**Purpose:** Event-driven automation

- **file_commit**: Auto-commit documents to git

**Characteristics:**
- ✅ Triggered by events (file save, completion, etc.)
- ✅ Automated workflows
- ✅ Integration with external systems
- ✅ Audit logging

### 4. MCP Integration
**Purpose:** Connect to external services

- **JIRA MCP**: Read/write JIRA issues
- **Git MCP**: Git operations
- **Future**: Confluence, Slack, etc.

## Getting Started

### Prerequisites
- Node.js installed
- Git configured
- VS Code with GitHub Copilot
- JIRA account with API access
- GitHub account with repository access

### Step 1: Configure MCP Servers

#### JIRA MCP Setup
Add to `.vscode/settings.json`:
```json
{
  "github.copilot.chat.mcp.servers": {
    "jira": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-jira"],
      "env": {
        "JIRA_URL": "https://uayush.atlassian.net",
        "JIRA_EMAIL": "uayush@gmail.com",
        "JIRA_API_TOKEN": "YOUR_JIRA_TOKEN_HERE"
      }
    }
  }
}
```

#### Git MCP Setup
Add to `.vscode/settings.json`:
```json
{
  "github.copilot.chat.mcp.servers": {
    "git": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-git"],
      "env": {
        "GIT_REPO_PATH": "c:\\Users\\ayush_utreja\\Documents\\copilot Capstone"
      }
    }
  }
}
```

### Step 2: Update Credentials
Edit `MCP/.credentials.json` with your actual tokens:
```json
{
  "jira": {
    "token": "YOUR_ACTUAL_JIRA_TOKEN",
    "baseUrl": "https://your-domain.atlassian.net",
    "email": "your-email@example.com"
  },
  "git": {
    "token": "YOUR_ACTUAL_GITHUB_TOKEN",
    "repoName": "YourRepoName",
    "repoOwner": "YourGitHubUsername"
  }
}
```

**⚠️ Security:** Never commit `.credentials.json` to version control!

### Step 3: Initialize Git Repository
```bash
cd "c:\Users\ayush_utreja\Documents\copilot Capstone"
git init
git remote add origin https://github.com/YOUR_USERNAME/CopilotCapstone.git
git add .
git commit -m "Initial SDLC setup"
git push -u origin main
```

### Step 4: Test the Flow

#### Option A: With Existing JIRA Story
In VS Code Copilot Chat:
```
@requirements_agent Please gather requirements for JIRA story PROJ-123
```

#### Option B: Create New Story
```
@requirements_agent I need to create requirements for a new password reset feature
```

The agent will:
1. Help create JIRA story (if needed)
2. Ask clarifying questions
3. Generate requirements document
4. Commit to git automatically
5. Update JIRA with documentation link

## Usage Examples

### Example 1: Full Requirements Flow
```
User: @requirements_agent Help me document requirements for story AUTH-456

Agent: Fetching JIRA story AUTH-456...

Found: "Implement two-factor authentication"

I've identified 8 areas needing clarification:

=== Authentication Methods ===
Q1: Which 2FA methods should be supported?
    - SMS/Text message
    - Authenticator app (TOTP)
    - Email verification
    - Hardware tokens
    - All of the above

User: SMS and authenticator app

Agent: Great! Q2: Should users be required to set up 2FA, or is it optional?

User: Optional initially, but required for admin users

[... continues Q&A ...]

Agent: Perfect! Generating comprehensive requirements document...

✅ Created: Documents/requirements/two-factor-auth/requirements.md
✅ Committed to git (commit: a1b2c3d)
✅ Updated JIRA story AUTH-456

Summary:
- 9 functional requirements
- 6 non-functional requirements
- 15 acceptance criteria
- 2 external integrations (SMS provider, TOTP library)

Next steps: Continue to technical design?
```

### Example 2: Quick Documentation (No Q&A)
```
@requirements_agent --quick AUTH-456
```
Skips interactive questions, documents based on story alone.

### Example 3: Manual Hook Execution
```powershell
# Commit a requirements document manually
node hooks/file_commit/execute.js "Documents/requirements/feature-x/requirements.md" "PROJ-789"
```

## Workflow Steps

### Phase 1: Requirements Gathering
**Agent:** requirements_agent
**Input:** JIRA story ID
**Output:** requirements.md (committed)
**Duration:** 15-30 minutes

### Phase 2: Technical Design (Future)
**Agent:** design_agent
**Input:** requirements.md
**Output:** design.md (committed)
**Duration:** 30-60 minutes

### Phase 3: Implementation (Future)
**Agent:** dev_agent
**Input:** design.md
**Output:** Code files
**Duration:** Varies

### Phase 4: Testing (Future)
**Agent:** test_agent
**Input:** requirements.md, code
**Output:** Test files
**Duration:** 30-45 minutes

### Phase 5: Review (Future)
**Agent:** review_agent
**Input:** Code + tests
**Output:** Review comments
**Duration:** 15-30 minutes

### Phase 6: Deployment (Future)
**Agent:** deploy_agent
**Input:** Approved code
**Output:** Deployed application
**Duration:** 10-20 minutes

## Benefits

### 1. Consistency
- ✅ Standardized requirements format
- ✅ Consistent commit messages
- ✅ Uniform documentation structure

### 2. Traceability
- ✅ JIRA ↔ Requirements ↔ Code ↔ Tests
- ✅ Complete audit trail
- ✅ Git history of all changes

### 3. Automation
- ✅ Auto-commit documentation
- ✅ Auto-update JIRA
- ✅ Auto-generate standard sections

### 4. Quality
- ✅ Comprehensive requirements through guided Q&A
- ✅ Quality gates prevent incomplete docs
- ✅ Built-in best practices

### 5. Efficiency
- ✅ Reduce manual documentation time
- ✅ Reusable skills across projects
- ✅ Consistent agent behaviors

## Configuration

### Agent Configuration
Edit `.agent.md` files to customize:
- Persona and behavior
- Skills to invoke
- Hooks to trigger
- Quality gates

### Skill Configuration  
Edit `SKILL.md` files to customize:
- Question templates
- Document templates
- Validation rules
- Output formats

### Hook Configuration
Edit `config.json` files to customize:
- Trigger conditions
- Commit message templates
- Branch strategies
- Notification settings

## Troubleshooting

### JIRA MCP Not Working
```
Error: JIRA MCP server not responding

Solutions:
1. Check settings.json configuration
2. Verify JIRA token in .credentials.json
3. Test token: curl -u email:token https://your-domain.atlassian.net/rest/api/3/myself
4. Restart VS Code
5. Check MCP server logs
```

### Git Commits Failing
```
Error: Not a git repository

Solutions:
1. Initialize repository: git init
2. Add remote: git remote add origin <url>
3. Configure user: git config user.name "Your Name"
4. Configure email: git config user.email "your@email.com"
```

### Agent Not Responding
```
Agent doesn't respond to @requirements_agent

Solutions:
1. Check file exists: agents/requirements_agent/.agent.md
2. Verify YAML frontmatter is valid
3. Restart VS Code
4. Try: @workspace /explain agents/requirements_agent
```

### Credentials Issues
```
Error: Cannot read credentials

Solutions:
1. Ensure MCP/.credentials.json exists
2. Verify JSON syntax is valid
3. Check file permissions
4. Confirm path is correct in code
```

## Best Practices

### 1. Version Control
- ✅ Always commit requirements before moving to design
- ✅ Use semantic commit messages
- ✅ Review changes before pushing
- ✅ Never commit credentials

### 2. JIRA Integration
- ✅ Always link requirements to JIRA stories
- ✅ Keep JIRA status updated
- ✅ Use consistent story formatting
- ✅ Add comments summarizing requirements

### 3. Documentation
- ✅ Be thorough in requirements clarification
- ✅ Use standard templates
- ✅ Include diagrams when helpful
- ✅ Cross-reference related documents

### 4. Security
- ✅ Rotate tokens regularly (every 90 days)
- ✅ Use git-ignored credentials file
- ✅ Never hardcode tokens in code
- ✅ Limit token permissions to minimum needed

### 5. Maintenance
- ✅ Review and update skills monthly
- ✅ Monitor audit logs weekly
- ✅ Update templates based on feedback
- ✅ Archive old requirements documents

## Extending the Flow

### Adding New Agents
1. Create `agents/[agent-name]/.agent.md`
2. Define YAML frontmatter with skills/hooks
3. Document workflow and usage
4. Test with sample data

### Adding New Skills
1. Create `skills/[skill-name]/SKILL.md`
2. Define YAML frontmatter with tools/patterns
3. Document process and examples
4. Make it reusable across agents

### Adding New Hooks
1. Create `hooks/[hook-name]/` folder
2. Add HOOK.md, execute.js, config.json
3. Implement event handling
4. Test trigger conditions

## Metrics & Monitoring

### Track Metrics
Location: `reports/metrics/`

- Requirements gathering time
- Questions asked per story
- Document completeness score
- Commit success rate
- JIRA update success rate

### View Audit Logs
```bash
# View commit audit log
cat reports/commit-audit.log

# View recent commits
git log --oneline -10

# Check hook executions
cat reports/hook-executions.log
```

### Generate Reports
```bash
# Coming soon: Automated reporting
node scripts/generate-report.js --type requirements --period month
```

## Support & Resources

### Documentation
- Main Overview: This file
- Agent Docs: `agents/[agent-name]/.agent.md`
- Skill Docs: `skills/[skill-name]/SKILL.md`
- Hook Docs: `hooks/[hook-name]/HOOK.md`
- MCP Setup: `MCP/README.md`

### Examples
- Sample Requirements: `Documents/examples/` (to be created)
- Sample JIRA Story: `Documents/examples/sample-story.json`
- Sample Clarification Session: `Documents/examples/sample-qa.md`

### Getting Help
1. Check documentation first
2. Review examples
3. Search error messages
4. Check troubleshooting section
5. Review audit logs

## Roadmap

### Phase 1: Requirements ✅ (Current)
- [x] Requirements agent
- [x] Clarification skill
- [x] Documentation skill
- [x] File commit hook
- [x] JIRA integration
- [x] Git integration

### Phase 2: Design (Next)
- [ ] Design agent
- [ ] Architecture skill
- [ ] API specification skill
- [ ] Diagram generation hook
- [ ] Design review workflow

### Phase 3: Development
- [ ] Dev agent
- [ ] Code generation skill
- [ ] Refactoring skill
- [ ] Code review hook
- [ ] CI/CD integration

### Phase 4: Testing
- [ ] Test agent
- [ ] Test case generation skill
- [ ] Test execution skill
- [ ] Coverage reporting hook
- [ ] Bug tracking integration

### Phase 5: Deployment
- [ ] Deploy agent
- [ ] Environment provisioning skill
- [ ] Deployment automation skill
- [ ] Monitoring setup hook
- [ ] Rollback capability

## License & Credits

**Project:** SDLC Flow with Copilot Agents
**Created:** May 2026
**Author:** Ayush Utreja
**License:** Internal Use

**Built with:**
- GitHub Copilot
- Model Context Protocol (MCP)
- JIRA API
- Git
- Node.js

---

**Last Updated:** May 12, 2026
**Version:** 1.0.0
