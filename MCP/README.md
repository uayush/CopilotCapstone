# MCP Configuration

This folder contains configuration files for MCP (Model Context Protocol) servers used in the SDLC flow.

## Setup Instructions

### 1. JIRA MCP Server Setup

To enable JIRA integration, add the following to your VS Code settings (`.vscode/settings.json`):

```json
{
  "github.copilot.chat.mcp.servers": {
    "jira": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-jira"],
      "env": {
        "JIRA_URL": "https://uayush.atlassian.net",
        "JIRA_EMAIL": "uayush@gmail.com",
        "JIRA_API_TOKEN": "YOUR_JIRA_TOKEN"
      }
    }
  }
}
```

### 2. Git MCP Server Setup

Add this to your VS Code settings for Git operations:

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

### 3. Credentials Management

Credentials are stored in `.credentials.json` (git-ignored for security). Never commit this file to version control.

To use credentials in your code:
```javascript
const credentials = require('./MCP/.credentials.json');
const jiraToken = credentials.jira.token;
```

## Available MCP Servers

- **JIRA MCP**: Read/create/update JIRA issues and user stories
- **Git MCP**: Perform git operations (commit, push, branch management)
- **Confluence MCP**: Document management and reporting

## Security Notes

- All credential files are git-ignored
- Rotate tokens regularly
- Use environment variables in production
- Never hardcode credentials in code files
