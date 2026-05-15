# File Commit Hook - Quick Reference

## Usage

### Command Line
```bash
# Basic usage
node hooks/file_commit/execute.js "Documents/requirements/feature.md"

# With JIRA story
node hooks/file_commit/execute.js "Documents/requirements/feature.md" "PROJ-123"

# Without pushing to remote
node hooks/file_commit/execute.js "Documents/requirements/feature.md" "PROJ-123" --no-push

# Get help
node hooks/file_commit/execute.js --help
```

### Programmatic Usage
```javascript
const FileCommitHook = require('./hooks/file_commit/execute');

const hook = new FileCommitHook();
const result = await hook.execute({
  filePath: 'Documents/requirements/user-auth.md',
  commitMessage: 'feat: Add user authentication requirements',
  jiraStory: 'PROJ-123',
  push: true
});

if (result.success) {
  console.log('Committed:', result.commitHash);
}
```

## Configuration

Edit `hooks/file_commit/config.json` to customize:
- Auto push behavior
- Commit message templates
- Branch strategy
- JIRA integration
- Audit logging

## Requirements

- Git installed and configured
- Git repository initialized
- Write permissions to repository

## Troubleshooting

**Not a git repository**
```bash
git init
git remote add origin <url>
```

**Nothing to commit**
- File hasn't changed
- File already committed

**Push failed**
- Check network connection
- Verify remote repository access
- Check branch name in config

## See Also

- Full documentation: `HOOK.md`
- Configuration: `config.json`
- Audit logs: `../../reports/commit-audit.log`
