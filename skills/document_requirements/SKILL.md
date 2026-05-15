---
description: >
  Document finalized requirements in a structured, standardized format.
  Transform clarified user stories and Q&A sessions into comprehensive
  requirements documents following industry best practices.
applyTo:
  - "**/requirements.md"
  - "**/Documents/**"
tools:
  allow:
    - read_file
    - create_file
    - replace_string_in_file
    - multi_replace_string_in_file
---

# Document Requirements SKILL

## Purpose
Transform clarified requirements and user story information into comprehensive, structured requirements documents that serve as the single source of truth for development, testing, and documentation.

## When to Use
- After requirements clarification is complete
- When creating new feature specifications
- When updating existing requirements
- Before committing to the project repository

## Document Structure

### Standard Requirements Template

```markdown
# Requirements Document: [Feature Name]

**Project**: [Project Name]
**Version**: [Version Number]
**Date**: [YYYY-MM-DD]
**Author(s)**: [Names/Roles]
**Status**: [Draft | Review | Approved | Implemented]
**JIRA Story**: [JIRA-XXX]

---

## 1. Executive Summary

Brief overview of the feature/requirement (2-3 sentences).
- **Purpose**: Why this feature is needed
- **Impact**: Expected business/user impact
- **Priority**: High/Medium/Low

## 2. User Story

**As a** [user type]
**I want** [goal/desire]
**So that** [benefit/value]

### User Personas
- **Primary**: [Description of primary user]
- **Secondary**: [Description of secondary users]

## 3. Functional Requirements

### FR-1: [Requirement Title]
**Description**: [Detailed description]
**Priority**: Must Have | Should Have | Nice to Have
**Acceptance Criteria**:
- [ ] Given [context], When [action], Then [expected result]
- [ ] Given [context], When [action], Then [expected result]

**Dependencies**: [Related requirements or systems]
**Notes**: [Any additional context]

### FR-2: [Next Requirement]
[Repeat structure above]

## 4. Non-Functional Requirements

### Performance
- **Response Time**: [e.g., < 200ms for 95th percentile]
- **Throughput**: [e.g., 1000 requests/second]
- **Scalability**: [e.g., Support 10,000 concurrent users]

### Security
- **Authentication**: [Method and requirements]
- **Authorization**: [Role-based access control]
- **Data Protection**: [Encryption, PII handling]
- **Compliance**: [GDPR, HIPAA, etc.]

### Reliability
- **Availability**: [e.g., 99.9% uptime]
- **Error Handling**: [How errors are managed]
- **Data Integrity**: [Consistency requirements]

### Usability
- **Accessibility**: [WCAG 2.1 Level AA compliance]
- **Browser Support**: [List supported browsers]
- **Mobile Responsiveness**: [Requirements]

### Maintainability
- **Code Standards**: [Coding conventions]
- **Documentation**: [Required documentation]
- **Testing**: [Test coverage requirements]

## 5. Data Requirements

### Data Models
```
Entity: [Entity Name]
Attributes:
  - field_name: data_type (constraints)
  - field_name: data_type (constraints)
```

### Data Validation Rules
- **Field**: [Validation rule]
- **Field**: [Validation rule]

### Data Flow
```
[Source] → [Processing] → [Destination]
```

## 6. User Interface Requirements

### Screens/Pages
- **Screen Name**: [Description and purpose]
  - Layout: [Description]
  - Components: [List of UI elements]
  - Interactions: [User interactions]

### Wireframes
[Link to wireframes or embed images]

## 7. Integration Requirements

### External Systems
- **System Name**: [Purpose of integration]
  - API: [API endpoint/specification]
  - Authentication: [Method]
  - Data Exchange: [What data is exchanged]

### Internal Dependencies
- [List internal modules or components]

## 8. Business Rules

1. **Rule Name**: [Description of business rule]
   - Conditions: [When this applies]
   - Actions: [What happens]
   - Exceptions: [Any exceptions]

## 9. Error Scenarios & Edge Cases

### Error Scenario 1: [Name]
**Trigger**: [What causes this error]
**Expected Behavior**: [How system should respond]
**User Message**: [What user sees]
**Logging**: [What to log]

### Edge Case 1: [Name]
**Scenario**: [Description]
**Expected Behavior**: [How system should handle]

## 10. Assumptions & Constraints

### Assumptions
- [List assumptions made during requirements gathering]

### Constraints
- **Technical**: [Technology limitations]
- **Business**: [Budget, timeline, resources]
- **Regulatory**: [Compliance requirements]

## 11. Success Metrics

### Key Performance Indicators (KPIs)
- **Metric**: [How it will be measured]
- **Target**: [Success threshold]
- **Measurement Method**: [How to track]

### Acceptance Criteria Summary
- [ ] All functional requirements implemented
- [ ] All non-functional requirements met
- [ ] All test cases passing
- [ ] Documentation complete
- [ ] Code reviewed and approved

## 12. Out of Scope

List what is explicitly NOT included in this requirement:
- [Item 1]
- [Item 2]

## 13. Timeline & Milestones

| Milestone | Target Date | Status |
|-----------|-------------|--------|
| Requirements Approval | YYYY-MM-DD | |
| Design Complete | YYYY-MM-DD | |
| Development Complete | YYYY-MM-DD | |
| Testing Complete | YYYY-MM-DD | |
| Production Deploy | YYYY-MM-DD | |

## 14. Approval

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Product Owner | | | |
| Tech Lead | | | |
| QA Lead | | | |

## 15. Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | YYYY-MM-DD | [Name] | Initial draft |

```

## Usage Instructions

### Step 1: Gather Input
Collect information from:
- JIRA user story
- Requirements clarification session
- Stakeholder discussions
- Technical specifications

### Step 2: Create Document
Use the standard template above and fill in all sections:

```javascript
// Pseudo-code for document generation
const requirements = {
  jiraStory: fetchFromJira(storyId),
  clarifications: readClarificationSession(),
  stakeholderInput: gatherStakeholderFeedback()
};

const document = generateRequirementsDoc(requirements);
saveToFile('requirements.md', document);
```

### Step 3: Validate Completeness
Ensure all sections are filled:
- [ ] Executive summary written
- [ ] User story documented
- [ ] All functional requirements listed
- [ ] Non-functional requirements specified
- [ ] Data requirements defined
- [ ] UI requirements documented
- [ ] Integration points identified
- [ ] Business rules captured
- [ ] Error scenarios covered
- [ ] Success metrics defined

### Step 4: Review & Iterate
- Share with stakeholders
- Incorporate feedback
- Update version and change log
- Get approvals

### Step 5: Finalize
- Set status to "Approved"
- Commit to repository (triggers file_commit hook)
- Update JIRA story with reference to requirements doc
- Notify team

## Output Location

Save requirements documents to:
```
Documents/
  requirements/
    [feature-name]/
      requirements.md
      wireframes/
      api-specs/
```

## Best Practices

### 1. Be Specific and Measurable
❌ Bad: "System should be fast"
✅ Good: "API response time < 200ms for 95% of requests"

### 2. Use Clear Language
- Avoid jargon unless necessary
- Define technical terms
- Use consistent terminology

### 3. Make It Testable
Every requirement should have clear acceptance criteria that can be verified.

### 4. Include Visuals
- Diagrams for complex flows
- Wireframes for UI
- Data models for backend

### 5. Version Control
- Track all changes
- Maintain change log
- Use semantic versioning

### 6. Link Everything
- Link to JIRA stories
- Reference related documents
- Cross-reference requirements

## Integration with SDLC Flow

### Input Sources
1. **JIRA MCP**: Fetch original user story
2. **Clarification Skill**: Refined requirements from Q&A
3. **Stakeholders**: Direct input and feedback

### Output Destinations
1. **Documents Folder**: Final requirements.md
2. **JIRA**: Update story with requirements reference
3. **Git**: Commit via file_commit hook
4. **Confluence**: Optional export for broader visibility

### Triggers Next Steps
After documenting requirements:
1. Trigger design_agent (create technical design)
2. Trigger estimation_agent (provide estimates)
3. Trigger planning_agent (create sprint plan)

## Reusability

This skill can be invoked by:
- **requirements_agent**: Primary use case
- **refinement_agent**: Update existing requirements
- **change_request_agent**: Document requirement changes
- **feature_agent**: Document new features
- **bug_fix_agent**: Document bug requirements

## Quality Checklist

Before finalizing requirements document:
- [ ] All template sections completed
- [ ] JIRA story linked
- [ ] Acceptance criteria are testable
- [ ] Non-functional requirements specified
- [ ] Data requirements documented
- [ ] UI/UX requirements clear
- [ ] Integration points identified
- [ ] Error scenarios covered
- [ ] Success metrics defined
- [ ] Stakeholders identified
- [ ] Timeline defined
- [ ] Document reviewed
- [ ] Version number assigned
- [ ] Ready for approval

## Example Requirements Document

See `Documents/examples/sample-requirements.md` for a complete example.
