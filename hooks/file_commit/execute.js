#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

/**
 * File Commit Hook
 * Automatically commits files to git repository
 */
class FileCommitHook {
  constructor(config) {
    this.config = config || this.loadConfig();
    this.credentials = this.loadCredentials();
    this.repoPath = process.env.GIT_REPO_PATH || process.cwd();
  }

  loadConfig() {
    const configPath = path.join(__dirname, 'config.json');
    if (fs.existsSync(configPath)) {
      return JSON.parse(fs.readFileSync(configPath, 'utf8'));
    }
    return {};
  }

  loadCredentials() {
    try {
      const credPath = path.join(__dirname, '../../MCP/.credentials.json');
      return JSON.parse(fs.readFileSync(credPath, 'utf8'));
    } catch (error) {
      console.warn('[file_commit] Warning: Could not load credentials');
      return {};
    }
  }

  /**
   * Execute the commit hook
   * @param {Object} options - { filePath, commitMessage, jiraStory, push }
   * @returns {Promise<Object>} - Result object
   */
  async execute(options) {
    const { filePath, commitMessage, jiraStory, push = true } = options;
    
    console.log(`\n[file_commit] Starting commit process for: ${filePath}`);
    
    // Pre-commit checks
    if (!this.preCommitChecks(filePath)) {
      return { success: false, error: 'Pre-commit checks failed' };
    }

    try {
      // Change to repo directory
      process.chdir(this.repoPath);

      // Stage file
      console.log('[file_commit] Staging file...');
      this.stageFile(filePath);
      
      // Generate commit message if not provided
      const message = commitMessage || this.generateCommitMessage(filePath, jiraStory);
      console.log(`[file_commit] Commit message: ${message}`);
      
      // Commit
      console.log('[file_commit] Committing changes...');
      this.commitFile(message);
      
      // Get commit hash
      const commitHash = this.getCommitHash();
      console.log(`[file_commit] Commit hash: ${commitHash}`);
      
      // Push if enabled
      if (push && this.config.auto_push) {
        console.log('[file_commit] Pushing to remote...');
        this.pushChanges();
      }
      
      // Post-commit actions
      await this.postCommitActions(filePath, jiraStory, commitHash);
      
      console.log(`[file_commit] ✅ Successfully committed: ${filePath}\n`);
      return { 
        success: true, 
        message: 'File committed successfully',
        commitHash,
        filePath
      };
      
    } catch (error) {
      console.error(`[file_commit] ❌ Error: ${error.message}\n`);
      return { success: false, error: error.message };
    }
  }

  preCommitChecks(filePath) {
    // Check if file exists
    const fullPath = path.isAbsolute(filePath) ? filePath : path.join(this.repoPath, filePath);
    if (!fs.existsSync(fullPath)) {
      console.error(`[file_commit] File not found: ${fullPath}`);
      return false;
    }
    
    // Check if git repo is initialized
    try {
      execSync('git rev-parse --git-dir', { stdio: 'ignore', cwd: this.repoPath });
    } catch (error) {
      console.error('[file_commit] Not a git repository');
      console.log('[file_commit] Initialize with: git init');
      return false;
    }
    
    return true;
  }

  stageFile(filePath) {
    const relativePath = path.relative(this.repoPath, filePath);
    try {
      execSync(`git add "${relativePath}"`, { 
        cwd: this.repoPath,
        stdio: 'inherit' 
      });
    } catch (error) {
      throw new Error(`Failed to stage file: ${error.message}`);
    }
  }

  generateCommitMessage(filePath, jiraStory) {
    const fileName = path.basename(filePath, path.extname(filePath));
    const fileType = this.detectFileType(filePath);
    const template = this.config.commit_message_template?.[fileType] || 'docs: Update {feature}';
    
    let message = template.replace('{feature}', fileName).replace('{bug_id}', fileName);
    
    if (jiraStory) {
      message += `\n\nJIRA: ${jiraStory}`;
    }
    
    return message;
  }

  detectFileType(filePath) {
    const normalized = filePath.toLowerCase().replace(/\\/g, '/');
    if (normalized.includes('requirements')) return 'requirements';
    if (normalized.includes('design')) return 'design';
    if (normalized.includes('test')) return 'test';
    if (normalized.includes('bug')) return 'bug';
    return 'default';
  }

  commitFile(message) {
    try {
      execSync(`git commit -m "${message}"`, { 
        cwd: this.repoPath,
        stdio: 'inherit' 
      });
    } catch (error) {
      // Check if it's a "nothing to commit" error
      if (error.message.includes('nothing to commit')) {
        throw new Error('No changes to commit');
      }
      throw new Error(`Failed to commit: ${error.message}`);
    }
  }

  getCommitHash() {
    try {
      return execSync('git rev-parse HEAD', { 
        cwd: this.repoPath 
      }).toString().trim();
    } catch (error) {
      return 'unknown';
    }
  }

  pushChanges() {
    const branch = this.config.branch_strategy || 'main';
    try {
      execSync(`git push origin ${branch}`, { 
        cwd: this.repoPath,
        stdio: 'inherit' 
      });
    } catch (error) {
      console.warn(`[file_commit] Warning: Failed to push: ${error.message}`);
      console.log('[file_commit] You may need to push manually');
    }
  }

  async postCommitActions(filePath, jiraStory, commitHash) {
    // Log to audit file
    if (this.config.audit_logging !== false) {
      this.logAudit(filePath, commitHash, jiraStory);
    }
    
    // Update JIRA (if configured and JIRA MCP is available)
    if (jiraStory && this.config.update_jira) {
      await this.updateJira(jiraStory, filePath, commitHash);
    }
  }

  logAudit(filePath, commitHash, jiraStory) {
    try {
      const auditLog = {
        timestamp: new Date().toISOString(),
        file: filePath,
        commit: commitHash,
        jira: jiraStory || 'N/A'
      };
      
      const auditPath = path.join(this.repoPath, 'reports', 'commit-audit.log');
      const auditDir = path.dirname(auditPath);
      
      // Create reports directory if it doesn't exist
      if (!fs.existsSync(auditDir)) {
        fs.mkdirSync(auditDir, { recursive: true });
      }
      
      fs.appendFileSync(auditPath, JSON.stringify(auditLog) + '\n');
      console.log('[file_commit] Audit log updated');
    } catch (error) {
      console.warn(`[file_commit] Warning: Could not write audit log: ${error.message}`);
    }
  }

  async updateJira(jiraStory, filePath, commitHash) {
    // Placeholder for JIRA MCP integration
    console.log(`[file_commit] Would update JIRA ${jiraStory} with commit ${commitHash.substring(0, 7)}`);
    // TODO: Implement actual JIRA MCP call when available
    // Example:
    // await jiraMcp.addComment(jiraStory, `Documentation committed: ${filePath} (${commitHash})`);
  }
}

// CLI execution
if (require.main === module) {
  const args = process.argv.slice(2);
  
  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    console.log(`
File Commit Hook - Automated Git Commits

Usage:
  node execute.js <file-path> [jira-story] [--no-push]

Arguments:
  file-path      Path to the file to commit (required)
  jira-story     JIRA story ID (optional)
  --no-push      Don't push to remote after commit

Examples:
  node execute.js "Documents/requirements/feature-x.md"
  node execute.js "Documents/requirements/feature-x.md" "PROJ-123"
  node execute.js "Documents/design/api-spec.md" "PROJ-456" --no-push
    `);
    process.exit(0);
  }
  
  const options = {
    filePath: args[0],
    jiraStory: args[1] && !args[1].startsWith('--') ? args[1] : null,
    push: !args.includes('--no-push')
  };
  
  const config = new FileCommitHook().config;
  const hook = new FileCommitHook(config);
  
  hook.execute(options)
    .then(result => {
      if (result.success) {
        console.log('✅ Success:', result.message);
        process.exit(0);
      } else {
        console.error('❌ Failed:', result.error);
        process.exit(1);
      }
    })
    .catch(error => {
      console.error('❌ Fatal error:', error);
      process.exit(1);
    });
}

module.exports = FileCommitHook;
