# SDLC Agents Overview

## Summary

This document describes the 9 specialized AI agents that together automate the complete Software Development Lifecycle (SDLC) — from requirements gathering through pull request creation. Each agent handles a distinct phase of the workflow and produces versioned, git-committed artifacts. The Orchestrator Agent coordinates all agents in sequence with human approval gates between phases.

---

## Changes Made

- `AGENTS-OVERVIEW.md` — This document (new): central reference for all 9 agents, their purpose, inputs/outputs, and links to sample output artifacts.

---

## Agents

---

### 1. Requirements Agent

**File**: `agents/requirements_agent/.agent.md`  
**Role**: Business Analyst / Requirements Engineer  
**Phase**: Phase 1 — Requirements Gathering

**Description**: Orchestrates the complete requirements gathering process from a JIRA story to a finalized, committed `requirements.md`. It fetches the JIRA story, runs interactive clarification sessions to identify gaps, documents all functional and non-functional requirements, commits the document to git, and updates the JIRA ticket.

**Inputs**:
- JIRA story ID (e.g., `KAN-2`)

**Outputs**:
- `Documents/requirements/[project]/requirements.md`
- `Documents/requirements/[project]/jira-story-info.json`
- Git commit + JIRA comment

**Invocation**:
```
@requirements_agent Please gather requirements for JIRA story KAN-2
```

**Sample Output**:
- [requirements.md](Documents/requirements/quote-genie/requirements.md)
- [session-summary.md](Documents/requirements/quote-genie/session-summary.md)
- [jira-story-info.json](Documents/requirements/quote-genie/jira-story-info.json)

---

### 2. Architecture Agent

**File**: `agents/architecture_agent/.agent.md`  
**Role**: Software Architect  
**Phase**: Phase 2 — Architecture Design

**Description**: Transforms finalized requirements into a comprehensive architectural design. Reads `requirements.md`, selects the appropriate architectural pattern, defines the technology stack, designs system components, creates Mermaid diagrams, and documents all Architectural Decision Records (ADRs). Commits `architecture.md` to git.

**Inputs**:
- `Documents/requirements/[project]/requirements.md`

**Outputs**:
- `Documents/architecture/[project]/architecture.md` (component design, data flow, API contracts, security architecture, deployment strategy)

**Invocation**:
```
@architecture_agent Design the architecture for the QuoteGenie project
```

**Sample Output**:
- [architecture.md](Documents/architecture/quote-genie/architecture.md)

---

### 3. Design Review Agent

**File**: `agents/design_review_agent/.agent.md`  
**Role**: Senior Technical Architect / Reviewer  
**Phase**: Phase 2b — Architecture Review

**Description**: Acts as a senior reviewer performing a critical technical review of `architecture.md`. Identifies architectural risks, gaps, and inconsistencies without reading any other files. Produces a structured `design-review.md` with findings categorized as Critical / Major / Minor and an approval status (APPROVED / APPROVED WITH CONDITIONS / REVISIONS REQUIRED / REJECTED). Updates `architecture.md` if critical issues are found.

**Inputs**:
- `Documents/architecture/[project]/architecture.md` (sole data source)

**Outputs**:
- `Documents/design-review/[project]/design-review.md`
- Updated `architecture.md` (if issues found)

**Invocation**:
```
@design_review_agent Review the architecture for QuoteGenie
```

**Sample Output**:
- [design-review.md](Documents/design-review/quote-genie/design-review.md)

---

### 4. Implementation Planning Agent

**File**: `agents/implementation_planning_agent/.agent.md`  
**Role**: Technical Project Manager / Implementation Planner  
**Phase**: Phase 2c — Implementation Planning

**Description**: Transforms an approved architecture document into a dependency-ordered, prioritized implementation plan. Breaks the architecture into atomic tasks (IMPL-001 … IMPL-N), maps dependencies (Level 0–3), identifies blockers, estimates effort, recommends sprint breakdowns, and creates JIRA subtasks for every implementation task.

**Inputs**:
- `Documents/architecture/[project]/architecture.md`

**Outputs**:
- `Documents/impl-plan/[project]/impl-plan.md` (35 tasks, dependency levels, critical path)
- JIRA subtasks linked to parent story

**Invocation**:
```
@implementation_planning_agent Create implementation plan for QuoteGenie
```

**Sample Output**:
- [impl-plan.md](Documents/impl-plan/quote-genie/impl-plan.md)
- [JIRA-UPDATE.md](Documents/impl-plan/quote-genie/JIRA-UPDATE.md)

---

### 5. Development Agent

**File**: `agents/development_agent/.agent.md`  
**Role**: Full-Stack Developer  
**Phase**: Phase 3 — Development

**Description**: Implements production-ready application code from an approved implementation plan. Reads `impl-plan.md` and `architecture.md`, then writes all source files in dependency order (Level 0 → 1 → 2 → 3). Each task is tested, committed to git with a conventional commit message, and the corresponding JIRA subtask is updated. Deploys to static hosting on completion.

**Inputs**:
- `Documents/impl-plan/[project]/impl-plan.md`
- `Documents/architecture/[project]/architecture.md`

**Outputs**:
- Application source files (`index.html`, `css/`, `js/`, `README.md`)
- 40+ git commits (one per task)
- Updated JIRA subtasks

**Invocation**:
```
@development_agent Implement the QuoteGenie application from impl-plan.md
```

**Sample Output**:
- [implementation-complete.md](Documents/impl-plan/quote-genie/implementation-complete.md)

---

### 6. Code Review Agent

**File**: `agents/code_review_agent/.agent.md`  
**Role**: Senior Code Reviewer / QA Specialist  
**Phase**: Phase 3b — Code Review

**Description**: Performs a structured peer code review against a 7-point checklist before PR creation: (1) Correctness, (2) Security, (3) Error Handling, (4) Test Coverage, (5) Code Clarity, (6) DRY Principle, (7) Dependency Safety. Produces a `code-review-report.md` with severity-graded findings and a final status: APPROVED / CHANGES_REQUESTED / REJECTED.

**Inputs**:
- Application source code
- `requirements.md`, `architecture.md`, `impl-plan.md`

**Outputs**:
- `Documents/code-review/[project]/code-review-report.md`
- Review status + actionable findings per severity (Critical / High / Medium / Low)

**Invocation**:
```
@code_review_agent Review the QuoteGenie implementation
```

**Sample Output**:
- [code-review-report.md](Documents/code-review/quote-genie/code-review-report.md)

---

### 7. Verification Agent

**File**: `agents/verification_agent/.agent.md`  
**Role**: Senior Test Engineer  
**Phase**: Phase 4 — Verification & Testing

**Description**: Implements a priority-driven testing strategy. Generates 52+ Gherkin test scenarios from `requirements.md`, assigns each a priority (HIGH / MEDIUM / LOW) and automation flag (YES / NO). **Only HIGH priority tests are automated** using Playwright MCP. Produces a test suite index, traceability matrix, integration test files, and a full test execution report with screenshots.

**Inputs**:
- `Documents/requirements/[project]/requirements.md`
- Application URL or local file path

**Outputs**:
- `Documents/test-cases/[project]/manual-tests/*.feature` (52 Gherkin scenarios)
- `Documents/test-cases/[project]/test-suite-index.md`
- `Documents/test-cases/[project]/test-traceability-matrix.md`
- `Documents/test-cases/[project]/integration-tests/` (Playwright tests, HIGH priority only)
- `Documents/test-cases/[project]/test-results/test-execution-report.md`

**Priority Distribution (QuoteGenie)**:
- HIGH: 25 scenarios → 100% automated
- MEDIUM: 19 scenarios → manual only
- LOW: 8 scenarios → manual only

**Invocation**:
```
@verification_agent Execute complete verification cycle for QuoteGenie
```

**Sample Output**:
- [test-execution-report.md](Documents/test-cases/quote-genie/test-results/test-execution-report.md)
- [test-suite-index.md](Documents/test-cases/quote-genie/test-suite-index.md)
- [test-traceability-matrix.md](Documents/test-cases/quote-genie/test-traceability-matrix.md)
- [fallback-quotes-test-report.md](Documents/test-cases/quote-genie/test-results/fallback-quotes-test-report.md)

---

### 8. PR Agent

**File**: `agents/pr_agent/.agent.md`  
**Role**: Senior DevOps Engineer / Release Manager  
**Phase**: Phase 5 — Pull Request

**Description**: Completes the SDLC cycle by preparing and submitting a production-ready pull request. Analyzes the git diff, gathers context from requirements/architecture/test reports, generates a comprehensive PR description, a Keep-a-Changelog entry, and an 85+ item review checklist. Creates a feature branch, commits all PR documentation, pushes to remote, and creates the PR via GitHub CLI or provides manual instructions.

**Inputs**:
- Git diff (all uncommitted/staged changes)
- `requirements.md`, `architecture.md`, test reports (for context)
- JIRA story ID

**Outputs**:
- `PR_DESCRIPTION.md` (purpose, summary, technical details, test results, breaking changes)
- `CHANGELOG_ENTRY.md` (Keep a Changelog format)
- `REVIEW_CHECKLIST.md` (85+ items across 12 categories)
- Feature branch + git push + PR URL

**Invocation**:
```
@pr_agent Create pull request for QuoteGenie (KAN-2) with full documentation
```

**Sample Output**:
- [PR_DESCRIPTION.md](PR_DESCRIPTION.md)
- [CHANGELOG_ENTRY.md](CHANGELOG_ENTRY.md)
- [REVIEW_CHECKLIST.md](REVIEW_CHECKLIST.md)

---

### 9. Orchestrator Agent

**File**: `agents/orchestrator_agent/.agent.md`  
**Role**: Senior Engineering Manager / SDLC Orchestrator  
**Phase**: All phases — Master Coordinator

**Description**: Coordinates all 8 specialist agents in the correct sequence with **human approval gates** between every phase. Maintains workflow state, verifies deliverables after each phase, generates phase completion reports, and handles errors with recovery options (RETRY / MODIFY / BACK / ABORT). Provides a single entry point to run the complete agentic SDLC from requirements to pull request.

**SDLC Workflow**:
```
Requirements → [GATE] → Architecture → [GATE] → Development
     → [GATE] → Verification → [GATE] → Pull Request → [GATE] → DONE
```

**Inputs**:
- Project name, JIRA story ID, brief description, working directory

**Outputs**:
- All phase deliverables (requirements.md, architecture.md, source code, test reports, PR docs)
- `Documents/sdlc-reports/` — one report per phase + final SDLC summary
- Complete git history across all phases

**Invocation**:
```
@orchestrator_agent Start complete SDLC workflow for QuoteGenie (KAN-2)
```

---

## Agent Dependency Map

```
User / JIRA Story
       ↓
 requirements_agent  →  requirements.md
       ↓
 architecture_agent  →  architecture.md
       ↓
 design_review_agent →  design-review.md
       ↓
 implementation_planning_agent  →  impl-plan.md
       ↓
 development_agent   →  source code
       ↓
 code_review_agent   →  code-review-report.md
       ↓
 verification_agent  →  test reports
       ↓
 pr_agent            →  PR_DESCRIPTION.md → Pull Request
       ↑
 orchestrator_agent  (coordinates all of the above)
```

---

## Test Evidence

### QuoteGenie — Test Execution Results (Verification Agent Output)

From [`test-execution-report.md`](Documents/test-cases/quote-genie/test-results/test-execution-report.md):

| Test ID | Scenario | Priority | Status | Duration |
|---------|----------|----------|--------|----------|
| TC-001 | Search with valid keyword | Critical | ✅ PASS | 7.2s |
| TC-002 | Empty search validation | Critical | ✅ PASS | 2.1s |
| TC-003 | Random quote feature | High | ✅ PASS | 5.8s |
| TC-004 | Copy quote to clipboard | High | ✅ PASS | 8.5s |
| TC-005 | Search performance (<3s SLA) | Medium | ✅ PASS | 6.3s |

**Pass Rate**: 100% (5/5) — **Status: ✅ APPROVED**

### Code Review Results (Code Review Agent Output)

From [`code-review-report.md`](Documents/code-review/quote-genie/code-review-report.md):
- Critical Issues: 0
- High Issues: 0
- **Status: ✅ APPROVED**

---

## Known Limitations

| Item | Status | Notes |
|------|--------|-------|
| Git remote not configured | Not configured | No remote URL set; push operations require manual `git remote add` |
| JIRA MCP integration | Optional | Falls back to PowerShell script (`scripts/create-jira-story.ps1`) if MCP not configured |
| Screenshots (PNG) | Not Found | No PNG screenshots captured in this session; test reports contain text-based evidence |
| Cross-browser test coverage | Partial | Automated tests run on Chromium only; Firefox/Safari are manual |
| `design_review_agent` constraint | By design | Only reads `architecture.md` — does not cross-reference `requirements.md` |
| E2E tests | Deferred | E2E tests noted as future enhancement in PR description |

---

## Reviewer Checklist

Before approving any agent-produced artifact, the reviewer must complete:

### Requirements (`requirements.md`)
- [ ] All functional requirements (FR-X) are present and testable
- [ ] Non-functional requirements include measurable targets
- [ ] Acceptance criteria defined per requirement
- [ ] JIRA story linked and traceable

### Architecture (`architecture.md`)
- [ ] Architectural pattern justified against requirements
- [ ] All FR-X requirements are addressed by at least one component
- [ ] ADRs present for all major technology choices
- [ ] Security architecture includes authentication, XSS/injection mitigations, CSP

### Design Review (`design-review.md`)
- [ ] Zero Critical findings, or all Critical findings resolved before proceeding
- [ ] Approval status is APPROVED or APPROVED WITH CONDITIONS

### Implementation Plan (`impl-plan.md`)
- [ ] All architecture components have corresponding IMPL-XXX tasks
- [ ] No circular dependencies in task graph
- [ ] Critical path identified and realistic
- [ ] JIRA subtasks created

### Code (`source files`)
- [ ] All IMPL-XXX tasks implemented and tested
- [ ] No hardcoded secrets or API keys
- [ ] XSS prevention in place (no unescaped `innerHTML`)
- [ ] Error handling covers network failures, API errors, and empty states

### Code Review (`code-review-report.md`)
- [ ] Status is APPROVED (zero Critical/High issues)
- [ ] All findings have actionable recommendations
- [ ] Security section passed

### Test Cases (`.feature` files + `test-suite-index.md`)
- [ ] 100% of requirements (FR-X) have at least one test scenario
- [ ] Every scenario has a Priority comment (HIGH / MEDIUM / LOW)
- [ ] Every scenario has an Automation flag (YES / NO)
- [ ] All HIGH priority tests are marked for automation

### Test Execution (`test-execution-report.md`)
- [ ] All automated (HIGH priority) tests pass
- [ ] Requirements traceability matrix is 100% covered
- [ ] Defects, if any, are logged with severity and reproduction steps

### Pull Request (`PR_DESCRIPTION.md`)
- [ ] PR title follows Conventional Commits format
- [ ] Summary, changes, and technical details sections populated
- [ ] Test results section reflects actual execution output
- [ ] No breaking changes without migration guide
- [ ] Reviewer checklist (`REVIEW_CHECKLIST.md`) attached
