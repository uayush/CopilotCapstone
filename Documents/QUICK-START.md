# Quick Start Guide

## Setup in 5 Minutes

### 1. Configure VS Code Settings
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
        "JIRA_API_TOKEN": "YOUR_TOKEN_FROM_.credentials.json"
      }
    },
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

### 2. Initialize Git
```bash
git init
git remote add origin https://github.com/YOUR_USERNAME/CopilotCapstone.git
```

### 3. Update Credentials
Edit `MCP/.credentials.json` with your actual tokens.

### 4. Use the Flow
In Copilot Chat:
```
@requirements_agent Please help with JIRA story PROJ-123
```

## That's It!
The agent will guide you through the entire process.

---

For detailed documentation, see [SDLC-Overview.md](SDLC-Overview.md)
