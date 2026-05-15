---
name: implementation_planning
description: |
  Comprehensive methodology for breaking down approved architecture documents into 
  actionable, dependency-ordered implementation tasks. Provides systematic approach 
  to task decomposition, dependency mapping, effort estimation, and sprint planning.
version: 1.0.0
author: SDLC Automation Team
created: 2026-05-13
type: skill
category: planning
inputs:
  - architecture.md (approved architecture document)
outputs:
  - impl-plan.md (implementation task plan)
  - Task breakdown with dependencies
  - Sprint recommendations
related_skills:
  - document_requirements (for documentation formatting)
tags:
  - implementation
  - planning
  - task-breakdown
  - dependencies
  - agile
  - sprint-planning
---

# Implementation Planning Skill

**Purpose**: Transform approved architecture designs into executable, dependency-ordered implementation plans that development teams can immediately act upon.

**When to Use**: After architecture has been approved by design review, before development begins.

**Outcome**: Comprehensive implementation plan with prioritized tasks, clear dependencies, effort estimates, and sprint recommendations.

---

## Methodology: 10-Step Implementation Planning Process

### Step 1: Read & Understand Architecture 📖

**Objective**: Fully comprehend the architecture scope, components, and constraints.

**Actions**:
1. Read the complete architecture.md document
2. Extract critical information:
   - **Section 5 - Component Architecture**: All components and their responsibilities
   - **Section 7 - Technology Stack**: Technologies, frameworks, tools
   - **Section 8 - Data Architecture**: Data structures, APIs, integrations
   - **Section 9 - Security Architecture**: Security requirements and implementations
   - **Section 10 - Performance Requirements**: Performance targets and optimizations
   - **Section 11 - Deployment Architecture**: Hosting, CI/CD, environments
   - **Section 12 - Reliability Architecture**: Error handling, monitoring, backup
   - **Section 16 - Testing Strategy**: Test types, coverage requirements
   - **Section 18 - Implementation Roadmap**: Phased approach (if present)
3. Identify phases:
   - Phase 1: MVP/Core features
   - Phase 2: Enhancements
   - Phase 3: Future considerations
4. Note constraints:
   - Technology limitations
   - Performance budgets
   - Security requirements
   - Timeline constraints

**Output**:
- Architecture summary document (internal, for planning)
- List of all components to implement
- List of all integrations required
- List of all quality attributes to achieve

**Validation**:
- ✅ All architecture sections reviewed
- ✅ Component list is complete
- ✅ Technology stack understood
- ✅ Constraints documented

---

### Step 2: Identify Components & Features 🧩

**Objective**: Create exhaustive list of all deliverables from the architecture.

**Actions**:
1. List all **components** from Section 5:
   - Frontend components (UI layer, controllers, services)
   - Backend components (if applicable)
   - Utility components (helpers, validators, formatters)
   - Infrastructure components (config, build, deployment)
2. List all **features** from requirements mapping:
   - User-facing features (search, display, copy, etc.)
   - System features (error handling, caching, logging)
   - Non-functional features (performance, security, accessibility)
3. List all **integrations**:
   - External APIs
   - Third-party services
   - Cloud platforms
4. List all **deliverables**:
   - Code artifacts (HTML, CSS, JS files)
   - Configuration files (package.json, configs)
   - Documentation (README, API docs)
   - Deployment artifacts (build scripts, CI/CD configs)

**Output**:
- Component inventory (5-15 items typically)
- Feature inventory (10-30 items typically)
- Integration inventory (1-10 items typically)
- Deliverable checklist

**Validation**:
- ✅ All architecture components listed
- ✅ No implicit features missed
- ✅ Infrastructure components included
- ✅ Documentation deliverables listed

---

### Step 3: Break Down into Atomic Tasks 🔨

**Objective**: Decompose each component and feature into small, actionable tasks.

**Actions**:
1. For **each component**, create tasks:
   - **Structure task**: Create file structure, boilerplate
   - **Core logic task**: Implement primary responsibility
   - **Integration task**: Connect to other components
   - **Test task**: Write and run tests
   - **Documentation task**: Document API/usage
2. For **each feature**, create tasks:
   - **UI task**: Build user interface
   - **Logic task**: Implement business logic
   - **Validation task**: Add input validation
   - **Error handling task**: Handle edge cases
   - **Test task**: Test feature end-to-end
3. For **setup/infrastructure**, create tasks:
   - Repository setup
   - Development environment configuration
   - Build process setup (if applicable)
   - CI/CD pipeline setup
   - Deployment configuration
4. For **quality attributes**, create tasks:
   - Security implementation tasks
   - Performance optimization tasks
   - Accessibility tasks
   - Error monitoring tasks

**Task Template**:
```markdown
### IMPL-XXX: [Action-oriented Title]

**Description**: 
[What needs to be done and why]

**Acceptance Criteria**:
- [ ] Criterion 1 (specific, measurable)
- [ ] Criterion 2
- [ ] Criterion 3

**Priority**: P0/P1/P2/P3
**Effort**: X hours/days
**Component**: [Component Name from Architecture]
**Dependencies**: IMPL-YYY, IMPL-ZZZ
**Skills Required**: [Frontend/Backend/DevOps/Testing]
**Validation**: [How to verify completion]
```

**Task Sizing Guidelines**:
- **Small (2-4 hours)**: Single component, single responsibility
- **Medium (4-8 hours)**: Component with 2-3 methods, simple integration
- **Large (1-2 days)**: Complex component, multiple integrations
- **Split if larger**: Break into subtasks if > 2 days

**Output**:
- 20-60 atomic tasks (for typical small-medium project)
- Each task has clear title, description, acceptance criteria
- Each task is estimable and testable

**Validation**:
- ✅ Each task is atomic (single responsibility)
- ✅ All tasks have acceptance criteria
- ✅ No tasks are vague or ambiguous
- ✅ Tasks cover all architecture components

---

### Step 4: Map Dependencies 🗺️

**Objective**: Identify which tasks must complete before others can start.

**Actions**:
1. For each task, ask:
   - **What must exist before I can start this?**
     - File structures, configurations, other components
   - **What will be blocked if I don't complete this?**
     - Downstream tasks that need this output
   - **Can this run in parallel with other tasks?**
     - Independent tasks with no shared dependencies
2. Create dependency graph:
   ```
   IMPL-001: Setup Repository
     ↓
   IMPL-002: Create File Structure
     ↓
   IMPL-003: Setup Development Environment
     ↓ ↓ ↓
   IMPL-004: Implement Component A  |  IMPL-005: Implement Component B  |  IMPL-006: Implement Component C
     ↓                                ↓                                      ↓
   IMPL-007: Integrate A+B      ←←←←←
     ↓
   IMPL-008: End-to-End Testing
   ```
3. Identify dependency types:
   - **Hard dependencies**: Cannot start without predecessor
   - **Soft dependencies**: Could start, but better to wait
   - **Resource dependencies**: Same person/team conflict
   - **External dependencies**: Third-party, approvals, etc.
4. Document for each task:
   - **Depends On**: List of task IDs that must complete first
   - **Blocks**: List of task IDs that cannot start until this completes
   - **Can Parallelize With**: Tasks that can run concurrently

**Output**:
- Dependency matrix (Task × Task)
- Dependency graph (visual representation)
- For each task: list of dependencies and dependents

**Validation**:
- ✅ No circular dependencies (A depends on B, B depends on A)
- ✅ All dependencies are necessary (not over-specified)
- ✅ External dependencies flagged
- ✅ Critical path identifiable

---

### Step 5: Calculate Dependency Order (Topological Sort) 📊

**Objective**: Determine the correct execution order respecting all dependencies.

**Actions**:
1. **Level 0** (Foundation): Tasks with no dependencies
   - Can start immediately on Day 1
   - Typically: setup, configuration, infrastructure
   - Example: Repository setup, file structure, dev environment
2. **Level 1** (Core): Tasks depending only on Level 0
   - Can start once Level 0 completes
   - Typically: core components, utilities
   - Example: API service, utility functions, base UI
3. **Level 2** (Integration): Tasks depending on Level 0 and/or Level 1
   - Can start once dependencies complete
   - Typically: feature integration, component composition
   - Example: Search feature, display logic, error handling
4. **Level 3+** (Finalization): Tasks depending on earlier levels
   - Later stages of implementation
   - Typically: end-to-end tests, optimization, deployment
   - Example: Performance tuning, final testing, documentation
5. Calculate metrics:
   - **Critical Path**: Longest dependency chain
   - **Parallelism Factor**: Avg tasks per level / total tasks
   - **Estimated Timeline**: Critical path effort + buffer

**Algorithm** (simplified topological sort):
```
1. Find all tasks with no dependencies → Level 0
2. Remove Level 0 tasks from consideration
3. Find all remaining tasks whose dependencies are satisfied → Level 1
4. Repeat until all tasks assigned to a level
5. If tasks remain but no level can be assigned → circular dependency error
```

**Output**:
- Tasks grouped by dependency level (0, 1, 2, 3...)
- Critical path identified (longest chain)
- Parallelism opportunities highlighted
- Timeline estimate based on levels

**Validation**:
- ✅ All tasks assigned to exactly one level
- ✅ No task depends on a task in the same or later level
- ✅ Level 0 has at least one task
- ✅ Critical path makes logical sense

---

### Step 6: Assign Priorities 🎯

**Objective**: Prioritize tasks based on business value, risk, and dependencies.

**Actions**:
1. **P0 (Critical Path)**: Tasks on the critical path
   - Must complete for project to finish
   - Delays here delay entire project
   - Typically: 15-25% of tasks
   - Example: Core API service, main UI component
2. **P1 (Must-Have)**: Essential for MVP, not on critical path
   - Required for minimum viable product
   - Can run in parallel with P0 tasks
   - Typically: 30-40% of tasks
   - Example: Error handling, input validation, basic tests
3. **P2 (Should-Have)**: Important but not MVP-blocking
   - Enhances quality or user experience
   - Can be deferred if timeline tight
   - Typically: 20-30% of tasks
   - Example: Performance optimization, detailed logging, accessibility enhancements
4. **P3 (Nice-to-Have)**: Low priority, future enhancements
   - Phase 2 features
   - Technical debt items
   - Typically: 10-20% of tasks
   - Example: Advanced features, additional tests, documentation polish

**Priority Decision Matrix**:
| Criteria | P0 | P1 | P2 | P3 |
|----------|----|----|----|----|
| Blocks other tasks? | Yes | Some | No | No |
| On critical path? | Yes | Maybe | No | No |
| MVP required? | Yes | Yes | No | No |
| Business value | Critical | High | Medium | Low |
| Risk if skipped | Project fails | MVP incomplete | Degraded quality | Minor impact |

**Output**:
- Each task has priority assigned (P0/P1/P2/P3)
- Priority distribution documented
- Justification for P0 and P1 priorities

**Validation**:
- ✅ All critical path tasks are P0
- ✅ P0 + P1 tasks form a complete MVP
- ✅ P2 tasks are genuinely deferrable
- ✅ Priority distribution is balanced (not all P0)

---

### Step 7: Estimate Effort ⏱️

**Objective**: Provide realistic effort estimates for each task.

**Actions**:
1. Estimate each task in **hours or days**:
   - **Small (2-4 hours)**: Simple component, single file, clear requirements
   - **Medium (4-8 hours)**: Multiple methods, some complexity, testing needed
   - **Large (1-2 days)**: Complex logic, multiple files, integration needed
   - **Extra Large (2-5 days)**: Major component, extensive testing, documentation
2. Consider factors:
   - **Complexity**: How difficult is the logic?
   - **Unknowns**: How much learning/research required?
   - **Testing**: How much test code is needed?
   - **Integration**: How many touchpoints with other components?
   - **Documentation**: How much documentation required?
3. Add buffers:
   - **Known technology**: 1.2x multiplier (20% buffer)
   - **Some unknowns**: 1.5x multiplier (50% buffer)
   - **High uncertainty**: 2x multiplier (100% buffer)
4. Aggregate estimates:
   - **Total effort**: Sum of all task estimates
   - **Critical path effort**: Sum along critical path
   - **Timeline estimate**: Critical path ÷ team size + buffer
   - **Confidence interval**: Best case / likely / worst case

**Estimation Guidelines**:
```
Frontend Component: 4-8 hours
Backend API Endpoint: 4-8 hours
Database Schema: 2-4 hours
Integration Layer: 6-12 hours
Unit Tests: 2-4 hours
Integration Tests: 4-8 hours
Documentation: 1-2 hours per component
Deployment Setup: 4-8 hours
```

**Output**:
- Each task has effort estimate (hours or days)
- Total project effort calculated
- Critical path timeline identified
- Confidence intervals provided

**Validation**:
- ✅ All estimates are realistic (not optimistic)
- ✅ Testing time included
- ✅ Integration time included
- ✅ Total effort matches architecture roadmap (if provided)

---

### Step 8: Identify Blockers 🚧

**Objective**: Flag tasks that are blocked or have unresolved dependencies.

**Actions**:
1. Scan for **external dependencies**:
   - Third-party API access (keys, credentials)
   - External service availability
   - Resource access (servers, databases)
   - Approvals (security, legal, budget)
   - Team member availability
2. Scan for **unresolved decisions**:
   - Technology choices not finalized
   - Architecture questions unanswered
   - Design details missing
   - Requirements ambiguity
3. Scan for **circular dependencies**:
   - Task A depends on Task B, Task B depends on Task A
   - Must be resolved before planning is complete
4. Document each blocker:
   - **Blocked Task**: Which task cannot proceed
   - **Blocker Type**: External dependency, decision needed, etc.
   - **Blocker Description**: What's blocking
   - **Owner**: Who can unblock
   - **Estimated Resolution**: When blocker might be resolved
   - **Workaround**: Alternative approach (if any)

**Blocker Template**:
```markdown
### BLOCKER: [Task ID] - [Blocker Type]

**Blocked Task**: IMPL-XXX: [Task Title]
**Blocker Type**: External Dependency / Decision Needed / Access Required
**Description**: [What is blocking progress]
**Owner**: [Person/team who can unblock]
**Resolution ETA**: [Date or "Unknown"]
**Impact**: [How this affects timeline]
**Workaround**: [Alternative approach or "None"]
**Action**: [What needs to happen to unblock]
```

**Output**:
- List of all blocked tasks
- Blocker details for each
- Mitigation strategies
- Timeline impact assessment

**Validation**:
- ✅ All external dependencies identified
- ✅ Each blocker has an owner
- ✅ Impact on timeline calculated
- ✅ Workarounds documented where possible

---

### Step 9: Create Sprint Recommendations 🏃

**Objective**: Group tasks into sprints for agile development.

**Actions**:
1. Define sprint parameters:
   - **Sprint length**: Typically 1-2 weeks
   - **Team capacity**: Developer-days per sprint
   - **Team size**: Number of developers
   - **Velocity**: Story points or hours per sprint
2. Allocate tasks to sprints:
   - **Sprint 1**: Level 0 tasks (foundation)
   - **Sprint 2**: Level 1 tasks (core development)
   - **Sprint 3**: Level 2 tasks (integration)
   - **Sprint 4+**: Level 3+ tasks (finalization)
3. Balance sprints:
   - Each sprint should be ~80% of capacity (leave buffer)
   - Mix of different task types (avoid all hard tasks in one sprint)
   - Consider team skills (frontend, backend, devops)
   - Ensure dependencies respected (can't do Sprint 3 before Sprint 2)
4. Define sprint goals:
   - **Sprint 1 Goal**: "Development environment ready, repository setup complete"
   - **Sprint 2 Goal**: "Core components implemented and tested"
   - **Sprint 3 Goal**: "Features integrated, end-to-end tests passing"
   - **Sprint 4 Goal**: "Production-ready, deployed to staging"
5. Identify milestones:
   - **Milestone 1**: Foundation complete (after Sprint 1)
   - **Milestone 2**: MVP complete (after Sprint N)
   - **Milestone 3**: Production release (after final sprint)

**Sprint Template**:
```markdown
### Sprint X: [Sprint Goal]

**Duration**: [Start Date] - [End Date] ([X] days)
**Team Capacity**: [Y] developer-days
**Allocated Effort**: [Z] days ([N]% of capacity)

**Tasks**:
- [ ] IMPL-001: Task title (P0, 4h, @frontend-dev)
- [ ] IMPL-002: Task title (P1, 8h, @backend-dev)
- [ ] IMPL-003: Task title (P1, 6h, @frontend-dev)

**Dependencies**: Sprint X-1 must complete first
**Deliverables**: [What will be done at end of sprint]
**Success Criteria**: [How we know sprint succeeded]
```

**Output**:
- Sprint breakdown (typically 2-8 sprints)
- Each sprint has goal, tasks, capacity
- Milestones identified
- Release timeline

**Validation**:
- ✅ Sprints respect dependencies
- ✅ Capacity not over-allocated
- ✅ Each sprint has clear goal
- ✅ Timeline is realistic

---

### Step 10: Document Implementation Plan 📝

**Objective**: Create comprehensive impl-plan.md document.

**Actions**:
1. Create file: `Documents/impl-plan/[project-name]/impl-plan.md`
2. Use template structure (see Template section below)
3. Include all sections:
   - Executive summary
   - Task list (dependency-ordered)
   - Blocked tasks
   - Sprint recommendations
   - Risk & dependencies
   - Success metrics
4. Format consistently:
   - Use markdown tables for task lists
   - Use checkboxes for acceptance criteria
   - Use code blocks for technical details
   - Use links for cross-references
5. Add diagrams:
   - Dependency graph (Mermaid)
   - Timeline/Gantt chart (optional)
   - Component build order
6. Review for completeness:
   - All architecture components covered?
   - All dependencies documented?
   - All blockers identified?
   - Sprint breakdown makes sense?

**Output**:
- `impl-plan.md` in correct folder
- Complete, actionable implementation plan
- Ready for team review and execution

**Validation**:
- ✅ All sections present and complete
- ✅ Tasks are ordered by dependency
- ✅ Cross-references work correctly
- ✅ Document is readable and clear

---

## Implementation Plan Template

```markdown
# Implementation Plan: [Project Name]

**Project**: [Project Name]  
**Architecture Version**: [Version from architecture.md]  
**Plan Date**: [YYYY-MM-DD]  
**Planner**: Implementation Planning Agent  
**Status**: Ready for Development

---

## Executive Summary

**Project Overview**:
[Brief description from architecture]

**Scope**:
- Total Tasks: [X]
- Estimated Effort: [Y] days
- Estimated Timeline: [Z] weeks
- Team Size: [N] developers
- Sprints: [M] sprints

**Task Distribution**:
- P0 (Critical): [A] tasks ([B]% of effort)
- P1 (High): [C] tasks ([D]% of effort)
- P2 (Medium): [E] tasks ([F]% of effort)
- P3 (Low): [G] tasks ([H]% of effort)

**Critical Path**:
[Longest dependency chain, e.g., IMPL-001 → IMPL-005 → IMPL-012 → IMPL-020]

**Blockers**: [N] tasks blocked (see Blocked Tasks section)

**Confidence**: [High/Medium/Low]

**Next Steps**:
1. Review and approve implementation plan
2. Assign tasks to team members
3. Begin Sprint 1: Foundation tasks

---

## Task List (Dependency Order)

### Level 0: Foundation (No Dependencies)

Tasks that can start immediately on Day 1.

| Task ID | Title | Priority | Effort | Owner | Status |
|---------|-------|----------|--------|-------|--------|
| IMPL-001 | [Task title] | P0 | 4h | [Role] | Not Started |
| IMPL-002 | [Task title] | P1 | 8h | [Role] | Not Started |

#### IMPL-001: [Task Title]

**Description**:
[What needs to be done and why]

**Acceptance Criteria**:
- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

**Priority**: P0  
**Effort**: 4 hours  
**Component**: [Component Name]  
**Dependencies**: None  
**Skills Required**: [Frontend/Backend/DevOps]  
**Validation**: [How to verify completion]

---

### Level 1: Core Development (Depends on Level 0)

Tasks that can start once Level 0 completes.

| Task ID | Title | Priority | Effort | Dependencies | Owner | Status |
|---------|-------|----------|--------|--------------|-------|--------|
| IMPL-003 | [Task title] | P0 | 1d | IMPL-001 | [Role] | Not Started |
| IMPL-004 | [Task title] | P1 | 8h | IMPL-001 | [Role] | Not Started |

[Detailed task descriptions...]

---

### Level 2: Integration (Depends on Level 0-1)

[Similar structure...]

---

### Level 3: Finalization (Depends on Level 0-2)

[Similar structure...]

---

## Blocked Tasks

Tasks that cannot proceed due to unresolved dependencies or blockers.

### BLOCKER-1: API Access Required

**Blocked Task**: IMPL-015: Integrate with Quotable API  
**Blocker Type**: External Dependency  
**Description**: Need API key or access credentials for Quotable API  
**Owner**: DevOps Team  
**Resolution ETA**: [Date]  
**Impact**: Blocks all API-dependent tasks  
**Workaround**: Use mock API for development  
**Action**: Request API access from provider

---

## Sprint Recommendations

### Sprint 1: Foundation (Week 1)

**Goal**: Development environment ready, project structure complete

**Duration**: [Start] - [End] (5 days)  
**Team Capacity**: 10 developer-days  
**Allocated Effort**: 8 days (80% capacity)

**Tasks**:
- [ ] IMPL-001: Setup repository (P0, 2h)
- [ ] IMPL-002: Create file structure (P0, 4h)
- [ ] IMPL-003: Setup dev environment (P0, 4h)
- [ ] IMPL-004: Configure tooling (P1, 4h)

**Dependencies**: None  
**Deliverables**: Repository with structure, dev environment working  
**Success Criteria**: Team can clone and run project locally

---

### Sprint 2: Core Components (Week 2-3)

[Similar structure...]

---

## Dependency Graph

```mermaid
graph TD
    A[IMPL-001: Setup] --> B[IMPL-002: Structure]
    B --> C[IMPL-003: API Service]
    B --> D[IMPL-004: UI Components]
    C --> E[IMPL-005: Search Feature]
    D --> E
    E --> F[IMPL-006: Integration Tests]
    F --> G[IMPL-007: Deployment]
```

---

## Risk & Dependencies

### External Dependencies
1. **Quotable API**: Required for core functionality
   - Risk: API downtime or rate limiting
   - Mitigation: Implement retry logic and error handling
2. **GitHub Pages**: Required for hosting
   - Risk: Service outage
   - Mitigation: Alternative hosting documented (Netlify)

### Technical Risks
1. **Browser Compatibility**: Must support Chrome, Firefox, Safari, Edge
   - Mitigation: Test on all browsers, use polyfills if needed
2. **Performance**: Must meet < 1s search, < 2s page load
   - Mitigation: Performance monitoring, optimization tasks in plan

---

## Success Metrics

**Plan Quality**:
- [X] All architecture components have tasks
- [X] Dependencies form a DAG (no cycles)
- [X] Critical path identified
- [X] Realistic effort estimates

**Completion Criteria**:
- [ ] All P0 tasks complete
- [ ] All P1 tasks complete
- [ ] All tests passing
- [ ] Deployed to production
- [ ] Documentation complete

**Timeline**:
- **Optimistic**: [X] weeks
- **Likely**: [Y] weeks
- **Pessimistic**: [Z] weeks

---

## Related Documents

- Architecture: [../../architecture/[project]/architecture.md](../../architecture/[project]/architecture.md)
- Design Review: [../../design-review/[project]/design-review.md](../../design-review/[project]/design-review.md)
- Requirements: [../../requirements/[project]/requirements.md](../../requirements/[project]/requirements.md)

---

## Document Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [Date] | Implementation Planning Agent | Initial implementation plan |

---

*This implementation plan was generated by analyzing the approved architecture document. All tasks are actionable, dependency-ordered, and ready for team execution.*
```

---

## Best Practices

### Task Decomposition
1. **One responsibility per task**: Don't mix frontend and backend in one task
2. **Clear boundaries**: Each task should have clear input and output
3. **Testable outcomes**: "Done when X is working and tested"
4. **Avoid "miscellaneous" tasks**: Be specific

### Dependency Management
1. **Minimize critical path**: Reduce longest dependency chain
2. **Maximize parallelism**: Identify work that can happen simultaneously
3. **Flag external dependencies early**: Don't let them surprise you
4. **Document assumptions**: "Assumes API keys are available"

### Estimation
1. **Include testing time**: Often 30-50% of implementation time
2. **Include integration time**: Don't just estimate isolated development
3. **Add buffers**: Always add 20-50% buffer for unknowns
4. **Track actuals**: Compare estimates to actuals for future learning

### Communication
1. **Use action-oriented titles**: "Implement X" not "X implementation"
2. **Provide context**: Explain why, not just what
3. **Link to architecture**: Reference specific sections
4. **Make it scannable**: Use tables, lists, checkboxes

---

## Anti-Patterns to Avoid

❌ **Vague Tasks**: "Work on frontend" → ✅ "Implement search input component"  
❌ **Too Large**: "Build entire API" → ✅ "Implement search endpoint"  
❌ **Missing Dependencies**: Forgetting that B needs A → ✅ Always map dependencies  
❌ **Underestimating**: "Should take 2 hours" → ✅ Add buffer for unknowns  
❌ **Ignoring Blockers**: Assuming access is available → ✅ Document all external dependencies  
❌ **No Acceptance Criteria**: "Task is done" → ✅ "Done when tests pass and code reviewed"  
❌ **All P0**: Everything is critical → ✅ Realistic prioritization  
❌ **No Testing Tasks**: Only implementation tasks → ✅ Include test tasks for everything  

---

## Validation Checklist

Before finalizing the implementation plan, verify:

### Completeness
- [ ] All architecture components have corresponding tasks
- [ ] All features from requirements are covered
- [ ] All quality attributes have implementation tasks
- [ ] All integrations are planned
- [ ] Setup and infrastructure tasks included
- [ ] Testing tasks for all components
- [ ] Documentation tasks included
- [ ] Deployment tasks included

### Task Quality
- [ ] Each task has clear, action-oriented title
- [ ] Each task has specific description
- [ ] Each task has measurable acceptance criteria
- [ ] Each task has realistic effort estimate
- [ ] Each task has appropriate priority
- [ ] Each task maps to architecture component

### Dependencies
- [ ] All dependencies documented
- [ ] No circular dependencies
- [ ] External dependencies flagged
- [ ] Blockers identified and documented
- [ ] Critical path identified
- [ ] Dependency graph is a DAG

### Prioritization
- [ ] P0 tasks are truly critical
- [ ] P1 tasks form complete MVP
- [ ] P2 tasks are deferrable
- [ ] Priority distribution is balanced
- [ ] Critical path contains P0 tasks

### Timeline
- [ ] Sprint breakdown is realistic
- [ ] Capacity not over-allocated
- [ ] Dependencies respected in sprint order
- [ ] Milestones clearly defined
- [ ] Buffer included for unknowns

---

## Tools & Techniques

### Dependency Visualization
- **Mermaid diagrams**: For dependency graphs
- **Gantt charts**: For timeline visualization
- **Kanban boards**: For task tracking

### Estimation Techniques
- **Planning poker**: Team-based estimation
- **T-shirt sizing**: Relative sizing (S, M, L, XL)
- **Historical data**: Use past project data
- **Three-point estimation**: Best/likely/worst case

### Prioritization Frameworks
- **MoSCoW**: Must/Should/Could/Won't
- **RICE**: Reach, Impact, Confidence, Effort
- **Value vs Effort**: 2×2 matrix

---

## Success Criteria

**This skill is successful when**:
- ✅ Development team can start work immediately
- ✅ No ambiguity about what to build
- ✅ Dependencies are clear and manageable
- ✅ Timeline estimate is realistic
- ✅ Blockers are identified before they cause delays
- ✅ Plan survives contact with reality (< 20% variance)

---

*Use this skill to transform approved architectures into actionable work. Good implementation planning is the bridge between design and delivery.*
