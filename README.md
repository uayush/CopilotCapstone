# SDLC Flow with Copilot Agents

Complete Software Development Life Cycle (SDLC) implementation using GitHub Copilot agents, skills, and hooks integrated with JIRA and Git.

## Quick Start

### 1. Configure MCP Servers
Edit `.vscode/settings.json` (see [QUICK-START.md](Documents/QUICK-START.md))

### 2. Update Credentials
Edit `MCP/.credentials.json` with your tokens

### 3. Initialize Git
```bash
git init
git remote add origin https://github.com/YOUR_USERNAME/CopilotCapstone.git
```

### 4. Use Requirements Agent
```
@requirements_agent Please help with JIRA story PROJ-123
```

## Project Structure

```
copilot Capstone/
├── agents/              # Agent definitions (.agent.md files)
├── skills/              # Reusable skills (SKILL.md files)
├── hooks/               # Event-driven hooks
├── MCP/                 # MCP server configurations
├── Documents/           # Generated documentation
│   ├── requirements/    # Requirements documents
│   ├── architecture/    # Architecture designs
│   ├── design-review/   # Design review findings
│   ├── impl-plan/       # Implementation plans
│   └── examples/        # Sample files
└── reports/             # Audit logs and reports
```

## Features

✅ **Requirements Agent** - Automated requirements gathering from JIRA  
✅ **Architecture Agent** - Design system architecture from requirements  
✅ **Design Review Agent** - Senior technical review of architecture designs  
✅ **Implementation Planning Agent** - Break down architecture into actionable tasks  
✅ **Development Agent** - Implement application code from implementation plans  
✅ **Code Review Agent** - Structured peer review before PR creation  
✅ **Verification Agent** - Test case generation, Playwright automation, and test reporting  
✅ **Requirements Clarification Skill** - Interactive Q&A for complete requirements  
✅ **Document Requirements Skill** - Generate standardized documentation  
✅ **Design Architecture Skill** - Create comprehensive architecture designs  
✅ **Design Review Skill** - Critical analysis and risk identification  
✅ **Implementation Planning Skill** - Task breakdown and dependency management  
✅ **Code Implementation Skill** - Write production-ready code with testing  
✅ **Code Review Skill** - 7-dimension systematic code review methodology  
✅ **File Commit Hook** - Auto-commit documents to git  
✅ **JIRA Integration** - Fetch stories, update issues, create subtasks  
✅ **Git Integration** - Automated version control  

## Documentation

- **[SDLC Overview](Documents/SDLC-Overview.md)** - Complete system documentation
- **[Quick Start](Documents/QUICK-START.md)** - 5-minute setup guide
- **[MCP Setup](MCP/README.md)** - MCP server configuration
- **[Examples](Documents/examples/)** - Sample stories and sessions
## Current Phases: Requirements → Architecture → Design Review → Implementation Planning → Development → Code Review → Testing ✅

### Available Components
- `agents/requirements_agent/` - Requirements orchestration
- `agents/architecture_agent/` - Architecture design
- `agents/design_review_agent/` - Senior technical review
- `agents/implementation_planning_agent/` - Implementation planning
- `agents/development_agent/` - Code implementation
- `agents/code_review_agent/` - Structured code review
- `agents/verification_agent/` - Test case generation and automated testing
- `skills/requirements_clarification/` - Q&A skill
- `skills/document_requirements/` - Documentation skill
- `skills/design_architecture/` - Architecture design skill
- `skills/design_review/` - Critical review skill
- `skills/implementation_planning/` - Task breakdown skill
- `skills/code_implementation/` - Production code writing skill
- `skills/code_review/` - 7-dimension code review methodology
- `hooks/file_commit/` - Auto-commit hook

### Usage Examples

**Requirements Gathering:**
```
@requirements_agent Please gather requirements for JIRA story AUTH-456
```

The agent will:
1. Fetch story from JIRA
2. Ask clarifying questions
3. Generate requirements.md
4. Commit to git automatically
5. Update JIRA with documentation link

**Architecture Design:**
```
@architecture_agent Design the architecture for the QuoteGenie project
```

The agent will:
1. Read and analyze requirements.md
2. Design system architecture and components
3. Select appropriate technology stack
4. Generate comprehensive architecture.md
5. Create architecture diagrams
6. Commit to git automatically

**Design Review:**
```
@design_review_agent Review the QuoteGenie architecture
```

The agent will:
1. Read and critically analyze architecture.md
2. Identify risks, gaps, and inconsistencies
3. Evaluate architectural decisions (ADRs)
4. Generate comprehensive design-review.md
5. Update architecture.md if issues found
6. Provide approval status and recommendations
7. Commit to git automatically

**Implementation Planning:**
```
@implementation_planning_agent Create implementation plan for QuoteGenie
```

The agent will:
1. Read and analyze approved architecture.md
2. Break down into atomic, executable tasks (35+ tasks)
3. Map dependencies and identify blockers
4. Prioritize by dependency order (P0-P3)
5. Create JIRA subtasks under parent story
8. Commit to git automatically

**Development (Code Implementation):**
```
@development_agent Implement QuoteGenie application
```

The agent will:
1. Read implementation plan (impl-plan.md) and architecture
2. Setup development environment (Level 0 tasks)
3. Implement code iteratively by dependency level
4. Write production-ready code with proper error handling
5. Test each component after implementation
6. Update JIRA subtasks (move to In Progress → Done)
7. Commit code with descriptive messages
8. Handle future changes incrementally

**Code Review (Quality Assurance):**
```
@code_review_agent Review the QuoteGenie implementation
```

The agent will:
1. Review code against 7-point checklist:
   - ✅ Correctness (matches requirements)
   - 🔒 Security (no vulnerabilities, input validation)
   - ⚠️ Error Handling (graceful failures)
   - 🧪 Test Coverage (happy path + edge cases)
   - 📖 Code Clarity (readable, maintainable)
   - 🔄 DRY Principle (no duplication)
   - 📦 Dependency Safety (no vulnerabilities)
2. Generate comprehensive code-review-report.md
3. Provide severity-prioritized findings (Critical/High/Medium/Low)
4. Give approval status (APPROVED / CHANGES_REQUESTED / REJECTED)
5. Include actionable recommendations with code examples
6. Commit review report to git

**Verification (Testing):**
```
@verification_agent Execute complete verification cycle for QuoteGenie
```

The agent will:
1. Generate manual test cases in Gherkin format (BDD)
2. Write integration tests using Playwright patterns
3. Execute automated tests using Playwright MCP browser automation
4. Capture screenshots and diagnostics during test execution
5. Generate comprehensive test-execution-report.md
6. Provide requirements traceability matrix
7. Log defects with severity levels
8. Include pass/fail metrics and recommendations
9. Commit all test artifacts to git

**Individual Verification Tasks:**
```bash
# Generate test cases only
@verification_agent Generate manual test cases for QuoteGenie in Gherkin format

# Write integration tests only
@verification_agent Write Playwright integration tests for QuoteGenie

# Execute tests only
@verification_agent Run integration tests for QuoteGenie at file:///c:/Users/ayush_utreja/Documents/QuoteGenie/index.html

# Generate report only
@verification_agent Generate test execution report for the last test run
```

## Next Phases (Planned)

- **Phase 8:** Deploy Agent - Deployment automation
- **Phase 9:** Monitoring Agent - Production monitoring and alerting

## Requirements

- VS Code with GitHub Copilot
- Node.js
- Git
- JIRA account with API access
- GitHub account

## Security

⚠️ **Important:**
- Never commit `MCP/.credentials.json`
- Rotate tokens every 90 days
- Use minimum required permissions
- Review audit logs regularly

## Support

See [SDLC-Overview.md](Documents/SDLC-Overview.md) for:
- Detailed architecture
- Troubleshooting guide
- Best practices
- Extension guide

## License

Internal Use - May 2026

## Author

Ayush Utreja

---

**Version:** 1.1.0  
**Last Updated:** May 13, 2026
