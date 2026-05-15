# JIRA MCP Configuration Complete ✅

## What Was Configured

JIRA MCP server has been configured in VS Code to enable direct integration with your JIRA instance.

### Configuration Details

**File**: `.vscode/settings.json`

**MCP Server**: JIRA
- **Package**: `@modelcontextprotocol/server-jira`
- **Installation**: Automatic via `npx` (no manual installation needed)
- **JIRA URL**: https://uayush.atlassian.net
- **Email**: uayush@gmail.com
- **Project**: KAN
- **Board**: https://uayush.atlassian.net/jira/software/projects/KAN/boards/1

### What This Enables

Once VS Code restarts, you'll have access to JIRA MCP tools:
- ✅ **Fetch JIRA issues** - Read story details automatically
- ✅ **Create JIRA issues** - Create stories programmatically
- ✅ **Update JIRA issues** - Add comments, update status
- ✅ **Search JIRA** - Query issues
- ✅ **Add comments** - Automated documentation links

## How to Activate

### Step 1: Restart VS Code
**Important**: MCP servers only load when VS Code starts.

```bash
# Close VS Code completely
# Reopen VS Code
# Or use Command Palette: "Developer: Reload Window"
```

### Step 2: Verify Configuration
After restart, check if JIRA MCP is loaded:

1. Open VS Code Command Palette (`Ctrl+Shift+P`)
2. Search for "GitHub Copilot: Chat"
3. In Copilot Chat, type: `@workspace what MCP servers are available?`

You should see JIRA MCP listed.

### Step 3: Test JIRA Integration
Try fetching a story:

```
@requirements_agent Please fetch story KAN-2
```

Or in Copilot Chat:
```
Can you fetch JIRA story KAN-2?
```

## How It Works

### Behind the Scenes
When you invoke the requirements_agent or use JIRA-related commands:

1. VS Code spawns the JIRA MCP server: `npx -y @modelcontextprotocol/server-jira`
2. Server authenticates with your credentials
3. Server provides MCP tools to Copilot
4. Copilot can call JIRA API on your behalf
5. Results returned to you

### Authentication Flow
```
VS Code → JIRA MCP Server → JIRA REST API
         (uses your token)
```

Your API token is stored in:
- `.vscode/settings.json` (workspace-specific)
- `MCP/.credentials.json` (backup/reference)

Both files are git-ignored for security.

## Available MCP Tools

Once configured, these tools become available:

### Read Operations
- `jira_get_issue(issueKey)` - Get story details
- `jira_search_issues(jql)` - Search with JQL
- `jira_get_project(projectKey)` - Get project info

### Write Operations
- `jira_create_issue(...)` - Create new story
- `jira_update_issue(...)` - Update existing story
- `jira_add_comment(...)` - Add comment to story
- `jira_transition_issue(...)` - Change status (To Do → In Progress)

### Requirements Agent Integration
The agent will now automatically:
1. ✅ Fetch stories from JIRA when given story ID
2. ✅ Create stories if they don't exist
3. ✅ Update stories with documentation links
4. ✅ Add comments with commit references
5. ✅ Extract acceptance criteria from JIRA

## Troubleshooting

### Issue: MCP Server Not Found
**Symptoms**: 
```
Error: MCP server 'jira' not found
```

**Solutions**:
1. Restart VS Code completely
2. Check settings.json syntax is valid
3. Ensure npx is available: `npx --version`
4. Check VS Code output panel for errors

### Issue: Authentication Failed
**Symptoms**:
```
Error: 401 Unauthorized
Error: 403 Forbidden
```

**Solutions**:
1. Verify JIRA token is valid: Test with curl
   ```bash
   curl -u uayush@gmail.com:YOUR_TOKEN https://uayush.atlassian.net/rest/api/3/myself
   ```
2. Check token hasn't expired
3. Ensure email matches JIRA account
4. Verify URL is correct (https://uayush.atlassian.net)

### Issue: Rate Limiting
**Symptoms**:
```
Error: 429 Too Many Requests
```

**Solutions**:
1. Wait 1 minute and retry
2. JIRA has rate limits per API token
3. Reduce frequency of requests

### Issue: Project Not Found
**Symptoms**:
```
Error: Project 'KAN' does not exist
```

**Solutions**:
1. Verify project key: https://uayush.atlassian.net/jira/software/projects/KAN
2. Check you have access to KAN project
3. Ensure project key is uppercase: 'KAN' not 'kan'

## Testing JIRA MCP

### Test 1: Fetch Story KAN-2
```
@requirements_agent Please show me details of story KAN-2
```

**Expected Result**:
- Story title: "QuoteGenie - Keyword-based Quote Search Application"
- Description shown
- Status displayed

### Test 2: Create New Story (Optional)
```
@requirements_agent Create a new story for implementing user login feature
```

**Expected Result**:
- New story created in KAN project
- Story ID returned (e.g., KAN-3)
- Link to story provided

### Test 3: Search Stories
In Copilot Chat:
```
Search JIRA for stories with label "frontend" in KAN project
```

## Advantages Over PowerShell Script

### Before (PowerShell Script)
- ❌ Manual script execution
- ❌ Limited error handling
- ❌ Can't fetch existing stories
- ❌ Manual field mapping

### After (JIRA MCP)
- ✅ Automated by agent
- ✅ Rich error messages
- ✅ Full read/write operations
- ✅ Automatic field mapping
- ✅ Real-time story fetching
- ✅ Intelligent story parsing

## Fallback Options

If JIRA MCP doesn't work, you still have:

1. **PowerShell Script**: `scripts/create-jira-story.ps1`
   - Works independently
   - Direct REST API calls
   - Proven to work

2. **Manual Creation**: https://uayush.atlassian.net/jira/software/projects/KAN/boards/1
   - Always available
   - Full JIRA interface

3. **cURL Commands**: Direct API calls
   - See `MCP/README.md` for examples

## Next Steps

### 1. Restart VS Code
**Important**: Do this now to activate JIRA MCP

### 2. Test Integration
Try fetching story KAN-2:
```
@requirements_agent Show me story KAN-2
```

### 3. Create New Requirements
Next time you need requirements:
```
@requirements_agent I need requirements for a user authentication feature
```

The agent will:
- Create JIRA story automatically (using MCP)
- Gather requirements through Q&A
- Document everything
- Commit to git
- Update JIRA with links

### 4. Monitor MCP Logs
Check VS Code Output panel:
- View → Output
- Select "MCP Servers" from dropdown
- Watch for JIRA MCP connection messages

## Security Notes

### Credentials Storage
Your JIRA token is stored in:
- `.vscode/settings.json` (NOT committed to git)
- `MCP/.credentials.json` (NOT committed to git)

Both files are listed in `.gitignore`.

### Token Permissions
Your token has these permissions:
- Read issues
- Create issues
- Update issues
- Add comments

### Token Rotation
Rotate your JIRA token every 90 days:
1. Generate new token in JIRA
2. Update `.vscode/settings.json`
3. Update `MCP/.credentials.json`
4. Restart VS Code

## Documentation References

- **JIRA MCP Package**: https://github.com/modelcontextprotocol/servers/tree/main/src/jira
- **JIRA REST API**: https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro/
- **Your JIRA**: https://uayush.atlassian.net
- **Requirements Agent**: `agents/requirements_agent/.agent.md`

## Status

✅ **JIRA MCP Configured**  
📝 Configuration file: `.vscode/settings.json`  
🔑 Credentials: `MCP/.credentials.json`  
🎯 Project: KAN  
🌐 URL: https://uayush.atlassian.net  

**Ready to use after VS Code restart!** 🚀

---

**Created**: May 12, 2026  
**Status**: Active  
**Last Updated**: May 12, 2026
