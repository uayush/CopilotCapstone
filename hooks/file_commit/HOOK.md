# File Commit Hook

## Purpose
Automatically commit files to the git repository when specific conditions are met. This hook is triggered after requirements documentation is finalized to ensure all work is version-controlled.

## Hook Configuration

### Trigger Events
- Requirements document created/updated
- Design document finalized
- Test cases completed
- Documentation updated

### Hook Metadata
```yaml
name: file_commit
type: post-action
trigger_on:
  - file_created
  - file_updated
applies_to:
  - "Documents/requirements/**/*.md"
  - "Documents/design/**/*.md"
  - "Documents/specifications/**/*.md"
  - "reports/**/*"
requires:
  - git_mcp
  - write_permission
```

## Workflow

### 1. Pre-Commit Checks
Before committing, verify:
- [ ] File exists and is valid
- [ ] File is in a committable location
- [ ] No merge conflicts exist
- [ ] Git repository is initialized
- [ ] User has write permissions

### 2. Commit Operations

#### Step 1: Stage the File
```bash
git add <file_path>
```

#### Step 2: Generate Commit Message
Create a descriptive commit message based on file type and changes:

**For Requirements Documents:**
```
feat: Add requirements for [Feature Name]

- Initial requirements document
- Includes functional and non-functional requirements
- Acceptance criteria defined
- JIRA: [JIRA-XXX]
```

**For Design Documents:**
```
docs: Add technical design for [Feature Name]

- Architecture diagrams
- Component specifications
- API contracts
- JIRA: [JIRA-XXX]
```

**For Test Documents:**
```
test: Add test cases for [Feature Name]

- Unit test specifications
- Integration test scenarios
- Test data requirements
- JIRA: [JIRA-XXX]
```

#### Step 3: Commit Changes
```bash
git commit -m "[Generated Commit Message]"
```

#### Step 4: Push to Remote (Optional)
```bash
git push origin [branch_name]
```

### 3. Post-Commit Actions
- [ ] Update JIRA story with commit reference
- [ ] Notify team via Slack/Email (optional)
- [ ] Trigger next workflow step
- [ ] Create audit log entry

## Usage

### Manual Trigger
```bash
# From workspace root
node hooks/file_commit/execute.js --file "Documents/requirements/feature-x/requirements.md"
```

### Programmatic Trigger
```javascript
const fileCommitHook = require('./hooks/file_commit');

await fileCommitHook.execute({
  filePath: 'Documents/requirements/user-auth/requirements.md',
  commitMessage: 'feat: Add user authentication requirements',
  jiraStory: 'PROJ-123',
  push: true
});
```

### Agent Trigger
The requirements_agent automatically triggers this hook after finalizing requirements:
```markdown
1. Document requirements → document_requirements skill
2. Save to Documents/ folder
3. ✅ Automatically trigger file_commit hook
4. Continue to next phase
```

## Configuration

### Environment Variables
```bash
GIT_REPO_PATH=c:\Users\ayush_utreja\Documents\copilot Capstone
GIT_TOKEN=[from .credentials.json]
GIT_BRANCH=main
GIT_REMOTE=origin
AUTO_PUSH=true
```

### Hook Settings (hooks/file_commit/config.json)
```json
{
  "enabled": true,
  "auto_push": true,
  "commit_message_template": {
    "requirements": "feat: Add requirements for {feature}",
    "design": "docs: Add design for {feature}",
    "test": "test: Add test cases for {feature}",
    "bug": "fix: Update documentation for {bug_id}"
  },
  "branch_strategy": "main",
  "create_branch": false,
  "branch_prefix": "docs/",
  "notification": {
    "enabled": false,
    "channels": ["slack", "email"]
  }
}
```

## Implementation

### Core Hook Script (execute.js)
```javascript
#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class FileCommitHook {
  constructor(config) {
    this.config = config;
    this.credentials = this.loadCredentials();
  }

  loadCredentials() {
    const credPath = path.join(__dirname, '../../MCP/.credentials.json');
    return JSON.parse(fs.readFileSync(credPath, 'utf8'));
  }

  async execute(options) {
    const { filePath, commitMessage, jiraStory, push } = options;
    
    console.log(`[file_commit] Starting commit process for: ${filePath}`);
    
    // Pre-commit checks
    if (!this.preCommitChecks(filePath)) {
      throw new Error('Pre-commit checks failed');
    }

    try {
      // Stage file
      this.stageFile(filePath);
      
      // Generate commit message if not provided
      const message = commitMessage || this.generateCommitMessage(filePath, jiraStory);
      
      // Commit
      this.commitFile(message);
      
      // Push if enabled
      if (push && this.config.auto_push) {
        this.pushChanges();
      }
      
      // Post-commit actions
      await this.postCommitActions(filePath, jiraStory);
      
      console.log(`[file_commit] Successfully committed: ${filePath}`);
      return { success: true, message: 'File committed successfully' };
      
    } catch (error) {
      console.error(`[file_commit] Error: ${error.message}`);
      return { success: false, error: error.message };
    }
  }

  preCommitChecks(filePath) {
    // Check if file exists
    if (!fs.existsSync(filePath)) {
      console.error(`File not found: ${filePath}`);
      return false;
    }
    
    // Check if git repo is initialized
    try {
      execSync('git rev-parse --git-dir', { stdio: 'ignore' });
    } catch (error) {
      console.error('Not a git repository');
      return false;
    }
    
    return true;
  }

  stageFile(filePath) {
    execSync(`git add "${filePath}"`, { stdio: 'inherit' });
  }

  generateCommitMessage(filePath, jiraStory) {
    const fileName = path.basename(filePath, '.md');
    const fileType = this.detectFileType(filePath);
    const template = this.config.commit_message_template[fileType] || 'docs: Update {feature}';
    
    let message = template.replace('{feature}', fileName);
    if (jiraStory) {
      message += `\n\nJIRA: ${jiraStory}`;
    }
    
    return message;
  }

  detectFileType(filePath) {
    if (filePath.includes('requirements')) return 'requirements';
    if (filePath.includes('design')) return 'design';
    if (filePath.includes('test')) return 'test';
    return 'default';
  }

  commitFile(message) {
    execSync(`git commit -m "${message}"`, { stdio: 'inherit' });
  }

  pushChanges() {
    const branch = this.config.branch_strategy;
    execSync(`git push origin ${branch}`, { stdio: 'inherit' });
  }

  async postCommitActions(filePath, jiraStory) {
    // Get commit hash
    const commitHash = execSync('git rev-parse HEAD').toString().trim();
    
    // Log to audit file
    this.logAudit(filePath, commitHash, jiraStory);
    
    // Update JIRA (if configured)
    if (jiraStory && this.config.update_jira) {
      await this.updateJira(jiraStory, filePath, commitHash);
    }
  }

  logAudit(filePath, commitHash, jiraStory) {
    const auditLog = {
      timestamp: new Date().toISOString(),
      file: filePath,
      commit: commitHash,
      jira: jiraStory
    };
    
    const auditPath = path.join(__dirname, '../../reports/audit.log');
    fs.appendFileSync(auditPath, JSON.stringify(auditLog) + '\n');
  }

  async updateJira(jiraStory, filePath, commitHash) {
    // Use JIRA MCP to update the story with commit reference
    console.log(`[file_commit] Would update JIRA ${jiraStory} with commit ${commitHash}`);
    // Actual JIRA MCP integration would go here
  }
}

// CLI execution
if (require.main === module) {
  const args = process.argv.slice(2);
  const options = {
    filePath: args[0],
    jiraStory: args[1],
    push: true
  };
  
  const config = require('./config.json');
  const hook = new FileCommitHook(config);
  
  hook.execute(options)
    .then(result => {
      console.log('Result:', result);
      process.exit(result.success ? 0 : 1);
    })
    .catch(error => {
      console.error('Fatal error:', error);
      process.exit(1);
    });
}

module.exports = FileCommitHook;
```

## Error Handling

### Common Errors

**Error: Not a git repository**
```
Solution: Initialize git repository
  git init
  git remote add origin <repository-url>
```

**Error: Authentication failed**
```
Solution: Check git credentials in .credentials.json
  Ensure GIT_TOKEN is valid and has write permissions
```

**Error: Nothing to commit**
```
Solution: File was not modified or already committed
  Check git status
```

**Error: Merge conflict**
```
Solution: Resolve conflicts before committing
  git pull
  Resolve conflicts
  Retry commit
```

## Testing

### Unit Tests
```bash
# Test pre-commit checks
npm test -- hooks/file_commit/tests/pre-commit.test.js

# Test commit message generation
npm test -- hooks/file_commit/tests/commit-message.test.js

# Test full workflow
npm test -- hooks/file_commit/tests/integration.test.js
```

### Manual Testing
```bash
# Create a test file
echo "# Test Document" > Documents/test-requirements.md

# Trigger hook
node hooks/file_commit/execute.js "Documents/test-requirements.md" "TEST-123"

# Verify commit
git log -1
```

## Integration with Other Components

### With Requirements Agent
```
requirements_agent
  ↓
document_requirements skill
  ↓
Save requirements.md
  ↓
✅ file_commit hook (automatic)
  ↓
Git commit + push
  ↓
Update JIRA
  ↓
Notify team
```

### With Git MCP
The hook uses Git MCP server for all git operations:
- Stage files
- Create commits
- Push changes
- Query repository status

### With JIRA MCP
After commit, update JIRA story:
- Add commit reference
- Update status (if configured)
- Add comment with documentation link

## Best Practices

1. **Always Review Before Committing**: Even with automation, review changes
2. **Use Conventional Commits**: Follow commit message conventions
3. **Keep Commits Atomic**: One logical change per commit
4. **Reference JIRA Stories**: Always link commits to stories
5. **Test Before Production**: Test hook in dev environment first
6. **Monitor Audit Logs**: Regularly review commit audit logs
7. **Handle Errors Gracefully**: Don't fail silently

## Security

- Never log sensitive credentials
- Use git token from secure storage
- Validate all file paths to prevent directory traversal
- Limit hook execution to authorized files only
- Audit all commits for compliance

## Maintenance

### Regular Tasks
- Review audit logs monthly
- Update git credentials before expiration
- Archive old logs
- Update hook configuration as needed

### Monitoring
- Track hook execution success rate
- Monitor commit frequency
- Alert on repeated failures
- Review committed file types

## Reusability

This hook can be reused for:
- All document types (requirements, design, test)
- Different file formats (.md, .pdf, .docx)
- Multiple repositories (configure per repo)
- Different teams (customize templates)
- Various SDLC phases
