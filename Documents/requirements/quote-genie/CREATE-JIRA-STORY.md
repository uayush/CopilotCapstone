# Create QuoteGenie JIRA Story

## 🎫 Manual Story Creation Instructions

Since JIRA MCP is not yet configured, create the story manually:

### 1. Go to JIRA
**URL**: https://uayush.atlassian.net/jira/software/projects/KAN/boards/1

### 2. Create New Story
Click **"Create"** button (or press `C` key)

### 3. Fill in Story Details

#### Basic Information
- **Project**: KAN (should be pre-selected)
- **Issue Type**: Story
- **Summary**: 
  ```
  QuoteGenie - Keyword-based Quote Search Application
  ```

#### Description
Copy and paste this:
```
Create a lightweight web application that allows users to search for inspirational quotes based on keywords.

## User Story
As a user seeking inspiration
I want to search for quotes by entering keywords
So that I can quickly find relevant inspirational content

## Key Features
- Keyword-based quote search
- Display up to 10 relevant quotes
- Copy quotes to clipboard
- Random quote feature
- Mobile-responsive design

## Technical Stack
- Frontend: HTML/CSS/JavaScript (vanilla)
- API: Quotable API (free, open-source)
- Deployment: localhost

## Requirements Document
See: Documents/requirements/quote-genie/requirements.md
Git Commit: 97b36b6b4512e2c1765aabe49654246e9f604787
```

#### Additional Fields

**Priority**: High

**Acceptance Criteria**: (Copy these one by one or as a list)
```
- User can search for quotes by keyword
- System displays up to 10 relevant quotes
- Each quote shows text and author name
- User can copy any quote to clipboard with one click
- User can get a random quote without searching
- Application is mobile-responsive
- Search completes within 1 second
- Friendly error messages for failures
```

**Story Points**: (Optional - estimate during planning)

**Labels**: Add these tags:
- `quote-search`
- `frontend`
- `api-integration`
- `lightweight`

**Components**: (If available in your project)
- Frontend
- API Integration

### 4. After Creation

Once you create the story, JIRA will assign it an ID like **KAN-1**, **KAN-2**, etc.

**Copy the story ID** and update:

1. **Requirements Document** - Update line 6:
   ```markdown
   **JIRA Story**: KAN-XX (your actual ID)
   ```

2. **Your JIRA Story URL will be**:
   ```
   https://uayush.atlassian.net/browse/KAN-XX
   ```

### 5. Link Documentation to JIRA

Add a comment to the JIRA story:
```
Requirements documented and committed to git.

📄 Requirements: Documents/requirements/quote-genie/requirements.md
📝 Git Commit: 97b36b6b4512e2c1765aabe49654246e9f604787
📊 Session Summary: Documents/requirements/quote-genie/session-summary.md

Status: Ready for Technical Design phase
```

---

## 🔄 Quick Create (Alternative)

If you want to create quickly, use these minimum fields:

**Summary**: `QuoteGenie - Keyword-based Quote Search Application`

**Description**: 
```
Create a lightweight quote search web app using Quotable API. 
See Documents/requirements/quote-genie/requirements.md for full details.
```

**Type**: Story  
**Project**: KAN  
**Priority**: High

Then add the rest later!

---

## 📋 After Story is Created

### Update Requirements Document
```bash
# Edit line 6 in requirements.md
# Change: JIRA Story: KAN-XX (Create at: ...)
# To: JIRA Story: KAN-XX
```

### Verify Story
Go to: https://uayush.atlassian.net/browse/KAN-XX (replace XX with your story number)

You should see:
- ✅ Story title
- ✅ Description with requirements
- ✅ Acceptance criteria
- ✅ Status: To Do (or similar)

---

## 🤖 Automatic Creation (Future)

Once JIRA MCP is configured in VS Code settings, the agent will automatically:
1. ✅ Create the story in KAN project
2. ✅ Add all details from requirements
3. ✅ Link to git commit
4. ✅ Return the story URL
5. ✅ Update requirements document

**To enable automatic creation**, add to `.vscode/settings.json`:
```json
{
  "github.copilot.chat.mcp.servers": {
    "jira": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-jira"],
      "env": {
        "JIRA_URL": "https://uayush.atlassian.net",
        "JIRA_EMAIL": "uayush@gmail.com",
        "JIRA_API_TOKEN": "YOUR_JIRA_API_TOKEN_HERE",
        "JIRA_PROJECT": "KAN"
      }
    }
  }
}
```

Then restart VS Code, and the agent will handle story creation automatically!

---

## 📱 Quick Links

- **KAN Board**: https://uayush.atlassian.net/jira/software/projects/KAN/boards/1
- **Create Issue**: https://uayush.atlassian.net/secure/CreateIssue.jspa?pid=10000&issuetype=10001
- **Your JIRA**: https://uayush.atlassian.net

---

After creating the story, come back and tell me the story ID (e.g., KAN-5) so I can update the requirements document!
