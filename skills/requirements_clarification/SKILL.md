---
description: >
  Clarify and refine requirements by asking targeted questions to users. 
  Analyze user stories from JIRA and identify gaps, ambiguities, or missing 
  details. Iteratively collect responses until requirements are complete and clear.
applyTo:
  - "**/requirements*.md"
  - "**/*story*.md"
  - "**/*specification*.md"
tools:
  allow:
    - read_file
    - create_file
    - replace_string_in_file
    - vscode_askQuestions
---

# Requirements Clarification SKILL

## Purpose
This skill analyzes user stories and requirements documents to identify gaps, ambiguities, and missing information. It guides the agent to ask clarifying questions and iteratively refine requirements until they are complete and unambiguous.

## When to Use
- After fetching a user story from JIRA
- When requirements documents are incomplete or vague
- When starting a new feature or project
- Before moving to design or implementation phases

## Process

### 1. Analyze the User Story
Parse the user story and check for:
- **Acceptance Criteria**: Are they clear, testable, and complete?
- **User Personas**: Is the target user identified?
- **Success Metrics**: How will success be measured?
- **Dependencies**: Are external systems or components mentioned?
- **Non-functional Requirements**: Performance, security, scalability needs?
- **Edge Cases**: What happens in exceptional scenarios?
- **Data Requirements**: What data is needed? What formats?
- **UI/UX Details**: Are there wireframes or design specs?

### 2. Identify Gaps
Create a list of missing or unclear information:
```
Missing Information:
- [ ] Authentication method not specified
- [ ] Error handling behavior unclear
- [ ] Performance requirements undefined
- [ ] Data validation rules missing
```

### 3. Formulate Clarifying Questions
Group questions by category:

**Functional Requirements**
- What should happen when [specific scenario]?
- How should the system handle [edge case]?
- What are the expected inputs and outputs?

**Non-Functional Requirements**
- What are the expected response times?
- How many concurrent users should be supported?
- What security requirements apply?

**Business Logic**
- What business rules govern [specific functionality]?
- Who has permission to perform [action]?
- What validations are required?

**Integration & Dependencies**
- Which external systems need to be integrated?
- What APIs or services will be consumed?
- What data needs to be shared?

### 4. Ask Questions Iteratively
Use a conversational approach:
1. Start with high-level questions
2. Drill down based on responses
3. Confirm understanding by summarizing
4. Ask follow-up questions as needed

### 5. Document Responses
Capture all clarifications in a structured format:
```markdown
## Question: [Original Question]
**Answer**: [User's response]
**Implications**: [What this means for implementation]
```

## Example Usage

```markdown
# Requirements Clarification Session

## User Story
AS A customer
I WANT TO reset my password
SO THAT I can regain access to my account

## Initial Analysis
- ✅ User persona identified
- ❌ Security requirements unclear
- ❌ Process flow not detailed
- ❌ Email template not specified

## Clarifying Questions

### Security & Authentication
Q1: What authentication factors are required for password reset?
A: Email-based verification link with 15-minute expiration

Q2: Should we implement rate limiting to prevent abuse?
A: Yes, max 3 attempts per hour per email address

### User Experience
Q3: What happens after clicking the reset link?
A: User is taken to a page to enter new password (must meet complexity requirements)

Q4: Should old password be invalidated immediately?
A: Yes, immediately upon successful reset

### Notifications
Q5: What email notifications are needed?
A: 
- Password reset request confirmation
- Successful password reset notification
- Failed attempt warning (after 3 failures)

## Refined Requirements
Based on clarifications, the requirements document should include:
- Multi-factor password reset flow
- Email verification with time-bound tokens
- Rate limiting configuration
- Email templates for all scenarios
- Password complexity rules
- Audit logging requirements
```

## Output Format

After clarification, create a summary:

```markdown
## Requirements Clarification Summary

**Status**: Complete / Needs More Info
**Date**: YYYY-MM-DD
**Participants**: [Names or roles]

### Key Clarifications
1. [Topic]: [Summary of what was clarified]
2. [Topic]: [Summary of what was clarified]

### Open Questions
- [Question that still needs answering]

### Next Steps
- Document finalized requirements in requirements.md
- Create technical design document
- Update JIRA story with refined acceptance criteria
```

## Best Practices

1. **Be Specific**: Ask precise questions, not open-ended ones
2. **Provide Context**: Reference the user story when asking
3. **Offer Examples**: Help users understand what you're asking
4. **Confirm Understanding**: Repeat back what you heard
5. **Prioritize**: Start with blockers and critical path items
6. **Document Everything**: Capture all discussions and decisions
7. **Keep It Iterative**: Don't overwhelm with too many questions at once

## Integration Points

- **Input**: JIRA user story (from JIRA MCP)
- **Output**: Clarified requirements (for document_requirements skill)
- **Triggers**: requirements_agent orchestration
- **Updates**: JIRA story with additional details

## Reusability

This skill is designed to be reusable across:
- Different types of user stories (features, bugs, enhancements)
- Various project phases (discovery, refinement, change requests)
- Multiple agents (requirements_agent, refinement_agent, qa_agent)
- Different domains (web, mobile, API, database)

## Quality Checklist

Before marking requirements as "clarified":
- [ ] All acceptance criteria are testable
- [ ] Success metrics are defined
- [ ] Error scenarios are documented
- [ ] Performance expectations are clear
- [ ] Security requirements are specified
- [ ] Integration points are identified
- [ ] Data models are understood
- [ ] UI/UX expectations are documented
