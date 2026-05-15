# Screenshot Guide for Agent Documentation Summary

This document provides instructions for adding screenshots to the **AGENT-DOCUMENTATION-SUMMARY.docx** Word document.

## 📸 Screenshots Captured

### ✅ Automated Screenshots
These screenshots have been captured automatically and are ready to insert:

1. **QuoteGenie Application** (`screenshots/03-quotegenie-app.png`)
   - Shows the running QuoteGenie application
   - Displays fallback quotes feature with yellow notification banner
   - Quote card with copy button visible
   - **Location in Word**: Screenshots and Visual Evidence section

### ⏳ Manual Screenshots Required
These screenshots need to be captured manually:

1. **JIRA Story KAN-2** 
   - **URL**: https://uayush.atlassian.net/browse/KAN-2
   - **Instructions**: 
     - Login to JIRA
     - Navigate to KAN-2 story
     - Take full-page screenshot showing story details, requirements, acceptance criteria
   - **Save as**: `screenshots/01-jira-story-kan2.png`
   - **Location in Word**: Key Links section

2. **JIRA Project Board**
   - **URL**: https://uayush.atlassian.net/jira/software/projects/KAN/boards/1
   - **Instructions**:
     - Login to JIRA
     - Navigate to KAN project board
     - Show the kanban board with stories
   - **Save as**: `screenshots/02-jira-board.png`
   - **Location in Word**: Key Links section

3. **Test Report in VS Code**
   - **File**: `Documents\test-cases\quote-genie\test-results\fallback-quotes-test-report.md`
   - **Instructions**:
     - Open file in VS Code
     - Scroll to show test results section with PASS status
     - Screenshot the markdown preview or source view
   - **Save as**: `screenshots/04-test-report.png`
   - **Location in Word**: Test Evidence section

4. **Test Suite Index**
   - **File**: `Documents\test-cases\quote-genie\test-suite-index.md`
   - **Instructions**:
     - Open file in VS Code
     - Show the "Quick Statistics" section with test counts
     - Ensure priority distribution is visible (25 HIGH, 19 MEDIUM, 8 LOW)
   - **Save as**: `screenshots/05-test-suite-index.png`
   - **Location in Word**: Test Evidence section

5. **Gherkin Feature File with Priorities**
   - **File**: `Documents\test-cases\quote-genie\manual-tests\search.feature`
   - **Instructions**:
     - Open search.feature in VS Code
     - Show a scenario with priority comments (# Priority: HIGH)
     - Show automation flag (# Automation: YES)
     - Include the Given-When-Then steps
   - **Save as**: `screenshots/06-feature-file-with-priority.png`
   - **Location in Word**: Test Evidence section

6. **Orchestrator Agent Definition**
   - **File**: `agents\orchestrator_agent\.agent.md`
   - **Instructions**:
     - Open file in VS Code
     - Show YAML frontmatter with agentName, agents array
     - Or show the workflow sequence section
   - **Save as**: `screenshots/07-orchestrator-agent.png`
   - **Location in Word**: Agents Overview section

7. **Git Commit History**
   - **Terminal Command**: `git log --oneline --graph --all -10`
   - **Instructions**:
     - Open terminal in workspace
     - Run the git log command
     - Screenshot showing recent commits with conventional commit messages
   - **Save as**: `screenshots/08-git-log.png`
   - **Location in Word**: Changes Made section

8. **Project Structure in VS Code**
   - **Instructions**:
     - Open VS Code Explorer
     - Expand agents/, Documents/, scripts/ folders
     - Show the folder hierarchy
   - **Save as**: `screenshots/09-project-structure.png`
   - **Location in Word**: Summary section

9. **PR Documentation Files**
   - **Files**: PR_DESCRIPTION.md, CHANGELOG_ENTRY.md, REVIEW_CHECKLIST.md
   - **Instructions**:
     - Open VS Code Explorer
     - Show these three files in the file list
     - Or screenshot one of them open (PR_DESCRIPTION.md recommended)
   - **Save as**: `screenshots/10-pr-documentation.png`
   - **Location in Word**: Changes Made section

## 📝 How to Insert Screenshots into Word Document

### Option 1: Manual Insertion (Recommended)

1. **Open the Word document**:
   ```
   C:\Users\ayush_utreja\Documents\copilot Capstone\AGENT-DOCUMENTATION-SUMMARY.docx
   ```

2. **Navigate to "Screenshots and Visual Evidence" section** (near the end of document)

3. **For each screenshot**:
   - Place cursor where you want to insert the image
   - Click **Insert** > **Pictures** > **This Device**
   - Navigate to `C:\Users\ayush_utreja\Documents\copilot Capstone\screenshots\`
   - Select the screenshot file
   - Click **Insert**

4. **Resize and format**:
   - Right-click image > **Size and Position**
   - Set width to 6.5 inches (to fit page width)
   - Ensure "Lock aspect ratio" is checked
   - Set text wrapping to "In Line with Text"

5. **Add caption**:
   - Right-click image > **Insert Caption**
   - Format: "Figure X: [Description]"
   - Examples:
     - "Figure 1: JIRA Story KAN-2 - QuoteGenie Requirements"
     - "Figure 2: QuoteGenie Application with Fallback Quotes"
     - "Figure 3: Test Suite Index showing 52 test scenarios"

### Option 2: Automated Insertion (PowerShell)

Run the provided script to insert all screenshots automatically:

```powershell
.\scripts\insert-screenshots-to-word.ps1
```

This script will:
- Open the Word document
- Navigate to the Screenshots section
- Insert all screenshots from the screenshots/ folder
- Add captions automatically
- Save the document

## 🎯 Screenshot Checklist

Before finalizing the document, ensure all screenshots are present:

- [ ] JIRA Story KAN-2 (01-jira-story-kan2.png)
- [ ] JIRA Project Board (02-jira-board.png)
- [x] QuoteGenie Application (03-quotegenie-app.png) ✅ CAPTURED
- [ ] Test Report (04-test-report.png)
- [ ] Test Suite Index (05-test-suite-index.png)
- [ ] Gherkin Feature File (06-feature-file-with-priority.png)
- [ ] Orchestrator Agent (07-orchestrator-agent.png)
- [ ] Git Commit History (08-git-log.png)
- [ ] Project Structure (09-project-structure.png)
- [ ] PR Documentation (10-pr-documentation.png)

## 🔗 Additional Visual Evidence

Consider adding these additional screenshots for completeness:

1. **Test Traceability Matrix**
   - File: `Documents\test-cases\quote-genie\test-traceability-matrix.md`
   - Show requirements mapping table

2. **Agent Workflow Diagram**
   - Create a visual diagram showing the orchestration flow:
     ```
     Requirements Agent → Architecture Agent → Development Agent → 
     Verification Agent → PR Agent
     ```

3. **Priority Distribution Chart**
   - Screenshot showing: 48% HIGH, 37% MEDIUM, 15% LOW
   - Can be created in Excel or other visualization tool

## 📊 Screenshot Quality Guidelines

- **Resolution**: Minimum 1920x1080 (HD)
- **Format**: PNG (for clarity)
- **Zoom**: Ensure text is readable (use Ctrl+Plus to zoom in VS Code if needed)
- **Clean UI**: Close unnecessary windows/tabs before capturing
- **Full Context**: Include relevant UI elements (file explorer, status bar, etc.)
- **No Sensitive Data**: Ensure no sensitive information is visible

## 🚀 Quick Capture Commands

### Using Windows Snipping Tool:
```
Win + Shift + S   → Select area to capture
```

### Using PowerShell Screenshot Script:
```powershell
.\scripts\capture-screenshots.ps1
```

## 📞 Support

If you encounter issues:
1. Ensure all files exist at specified locations
2. Check file permissions for screenshots folder
3. Verify Word document is not open in another instance
4. Review error messages in PowerShell scripts

---

**Document Version**: 1.0  
**Last Updated**: May 15, 2026  
**Author**: Agentic SDLC Framework Team
