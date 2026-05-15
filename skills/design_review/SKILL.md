---
description: >
  Perform critical technical review of architecture documents to identify risks,
  gaps, and improvement opportunities. Act as senior reviewer checkpoint before
  implementation.
applyTo:
  - "**/architecture.md"
  - "**/design-review.md"
tools:
  allow:
    - read_file
    - create_file
    - replace_string_in_file
    - multi_replace_string_in_file
---

# Design Review SKILL

## Purpose
This skill guides comprehensive technical review of architecture documents from a senior reviewer's perspective. It helps identify architectural risks, gaps, inconsistencies, and improvement opportunities before moving to implementation.

## When to Use
- After architecture document is substantially complete
- Before starting implementation or development
- When architecture needs validation by senior review
- Before major architectural decisions are finalized
- As quality gate between design and implementation phases

## Review Process

### Step 1: Read Architecture Document

**CRITICAL CONSTRAINT**: Use ONLY architecture.md as your data source
- Do NOT read requirements.md
- Do NOT read other project files
- Focus solely on what's documented in the architecture

```markdown
## Reading Strategy

1. **First Pass - Structure Review**:
   - Check document completeness
   - Verify all expected sections present
   - Note any missing sections

2. **Second Pass - Deep Analysis**:
   - Read each section thoroughly
   - Take notes on questionable decisions
   - Identify gaps and ambiguities
   - Mark areas needing clarification

3. **Third Pass - Critical Review**:
   - Challenge assumptions
   - Verify consistency across sections
   - Check for hidden risks
   - Assess feasibility
```

### Step 2: Identify Risks

Review architecture for potential risks in these categories:

#### Technical Risks
```markdown
**Single Points of Failure**:
- Are there components whose failure breaks the system?
- Is there adequate redundancy?
- What happens if external dependencies fail?

**Performance Risks**:
- Are there potential bottlenecks?
- Can the system handle expected load?
- Are performance targets realistic?
- Is caching strategy adequate?

**Security Risks**:
- Are there security vulnerabilities?
- Is authentication/authorization robust?
- Is data protection adequate?
- Are OWASP Top 10 addressed?
- Is input validation comprehensive?

**Scalability Risks**:
- Can the system scale to meet growth?
- Are there scalability bottlenecks?
- Is the scaling strategy realistic?
- What are the scaling limits?

**Technology Risks**:
- Is the technology stack mature and supported?
- Are there vendor lock-in concerns?
- Are there deprecated technologies?
- Is the team familiar with the tech?
- Are there licensing issues?

**Integration Risks**:
- Are external API dependencies reliable?
- Are integration points well-defined?
- What happens if integrations fail?
- Is error handling comprehensive?

**Operational Risks**:
- Is the deployment strategy feasible?
- Are operational complexities manageable?
- Is monitoring adequate?
- Is troubleshooting considered?
```

#### Business Risks
```markdown
**Cost Risks**:
- Are infrastructure costs realistic?
- Are there hidden costs?
- Is the solution cost-effective?

**Timeline Risks**:
- Is the architecture too complex for timeline?
- Are there technical unknowns?
- Is the implementation effort realistic?

**Resource Risks**:
- Does the team have required skills?
- Are resource requirements realistic?
- Is external help needed?
```

### Step 3: Identify Gaps

Look for missing or incomplete elements:

```markdown
## Architectural Gaps

**Missing Components**:
- Are all necessary components identified?
- Are component responsibilities clear?
- Are interfaces well-defined?

**Missing Strategies**:
- Error handling strategy complete?
- Retry and fallback strategies defined?
- Disaster recovery plan present?
- Backup and restore strategy?
- Monitoring and alerting strategy?

**Missing Documentation**:
- Are ADRs (Architectural Decision Records) complete?
- Are diagrams clear and accurate?
- Are assumptions documented?
- Are constraints documented?

**Unaddressed Non-Functional Requirements**:
- Performance requirements addressed?
- Security requirements addressed?
- Scalability requirements addressed?
- Reliability requirements addressed?
- Maintainability considerations?

**Missing Risk Mitigations**:
- For each identified risk, is there mitigation?
- Are mitigation strategies realistic?
- Are contingency plans defined?
```

### Step 4: Assess Design Decisions (ADRs)

For each ADR in the architecture, evaluate:

```markdown
## ADR Review Criteria

**For Each ADR**:

1. **Clarity**:
   - Is the decision clearly stated?
   - Is the context well-explained?
   - Is the problem well-defined?

2. **Justification**:
   - Is the rationale sound?
   - Are benefits clearly stated?
   - Are drawbacks acknowledged?

3. **Alternatives**:
   - Were alternatives considered?
   - Were alternatives properly evaluated?
   - Is the comparison fair?
   - Why was this option chosen over others?

4. **Consequences**:
   - Are positive consequences realistic?
   - Are negative consequences acknowledged?
   - Are long-term implications considered?
   - Are there hidden consequences not mentioned?

5. **Traceability**:
   - Does the decision trace to requirements?
   - Is it clear why this decision was needed?
   - How does it fit in the overall architecture?

6. **Completeness**:
   - Is all necessary information present?
   - Are assumptions documented?
   - Are constraints mentioned?

## Red Flags in ADRs:
- ❌ No alternatives considered ("only option")
- ❌ Vague justification ("best practice", "everyone uses it")
- ❌ No consequences documented
- ❌ Missing rationale
- ❌ Personal preference without objective criteria
- ❌ No link to requirements or business value
```

### Step 5: Verify Consistency

Check for consistency across the architecture:

```markdown
## Consistency Checks

**Diagrams vs. Text**:
- Do diagrams match written descriptions?
- Are component names consistent?
- Are relationships correctly represented?
- Are all components in diagrams explained in text?

**Technology Choices**:
- Are technology choices consistent?
- Do frontend and backend integrate well?
- Are there conflicting technology decisions?

**Patterns**:
- Are architectural patterns applied consistently?
- Are naming conventions consistent?
- Are design principles followed throughout?

**Data Flow**:
- Is data flow consistent across diagrams?
- Do API contracts match component descriptions?
- Are data transformations clear?

**Security**:
- Is security approach consistent across layers?
- Are authentication/authorization consistent?
- Is data protection uniform?
```

### Step 6: Evaluate Quality Attributes

Assess how well the architecture addresses key quality attributes:

```markdown
## Quality Attribute Assessment

### Security
**Questions to Ask**:
- Is security built in, not bolted on?
- Are there multiple layers of security?
- Is the principle of least privilege followed?
- Are security best practices applied?
- Is there defense in depth?

**Rating**: Strong / Adequate / Weak / Missing
**Findings**: [Specific concerns or gaps]

### Performance
**Questions to Ask**:
- Will the architecture meet performance targets?
- Are performance-critical paths identified?
- Is there a performance testing plan?
- Are optimization strategies defined?

**Rating**: Strong / Adequate / Weak / Missing
**Findings**: [Specific concerns or gaps]

### Scalability
**Questions to Ask**:
- Can the system scale horizontally?
- Are there scalability bottlenecks?
- Is the scaling strategy realistic?
- Is autoscaling considered?

**Rating**: Strong / Adequate / Weak / Missing
**Findings**: [Specific concerns or gaps]

### Maintainability
**Questions to Ask**:
- Is the architecture easy to understand?
- Is the code likely to be maintainable?
- Are components loosely coupled?
- Is documentation adequate?

**Rating**: Strong / Adequate / Weak / Missing
**Findings**: [Specific concerns or gaps]

### Reliability
**Questions to Ask**:
- Are there single points of failure?
- Is error handling comprehensive?
- Is there redundancy where needed?
- Is fault tolerance addressed?

**Rating**: Strong / Adequate / Weak / Missing
**Findings**: [Specific concerns or gaps]

### Testability
**Questions to Ask**:
- Can components be tested independently?
- Is there a testing strategy?
- Are test environments considered?
- Is automation possible?

**Rating**: Strong / Adequate / Weak / Missing
**Findings**: [Specific concerns or gaps]
```

### Step 7: Categorize Findings

Organize findings by severity and category:

```markdown
## Finding Template

### Finding: [Short Title]

**Severity**: Critical / Major / Minor / Observation
**Category**: Risk / Gap / Inconsistency / Improvement
**Section**: [Which part of architecture doc]

**Description**:
[What's the issue? Be specific, quote architecture.md if relevant]

**Impact**:
[What could go wrong? What are the consequences?]

**Recommendation**:
[How to fix it? Be specific and actionable]

**Effort**:
[How much work to address? Low / Medium / High]

**Priority**:
[Based on severity and impact: P0 / P1 / P2 / P3]

---

## Severity Definitions

**Critical** (P0 - Must Fix):
- Could cause system failure
- Security breach potential
- Data loss possible
- Cannot meet core requirements
- Blocks implementation

**Major** (P1 - Should Fix):
- Significant performance impact
- Security vulnerability
- Difficult to maintain
- Limited scalability
- Substantial rework likely

**Minor** (P2 - Nice to Fix):
- Suboptimal but acceptable
- Maintainability concern
- Documentation gap
- Minor technical debt
- Small improvement opportunity

**Observation** (P3 - FYI):
- Interesting design choice
- Alternative to consider
- Future enhancement idea
- Best practice highlight
- Learning opportunity
```

### Step 8: Create Design Review Document

Generate comprehensive design-review.md with this structure:

```markdown
# Design Review: [Project Name]

**Project**: [Project Name]
**Architecture Version**: [Version reviewed]
**Review Date**: [Date]
**Reviewer**: Design Review Agent (Senior Technical Reviewer)
**Review Type**: Comprehensive / Focused / Quick
**Status**: [Approved / Approved with Conditions / Revisions Required / Rejected]

---

## Executive Summary

**Overall Assessment**: [1-2 paragraph summary]

**Verdict**: [Approved / Approved with Conditions / Revisions Required / Rejected]

**Key Statistics**:
- Critical Findings: X
- Major Findings: Y
- Minor Findings: Z
- Observations: N

**Top 3 Concerns**:
1. [Most important issue]
2. [Second most important]
3. [Third most important]

**Recommendation**: [Proceed / Fix critical issues first / Significant rework needed]

---

## Review Scope & Methodology

**Document Reviewed**:
- Architecture Document: [Path to architecture.md]
- Version: [Version or date]
- Sections Reviewed: [All / Specific sections]

**Review Methodology**:
- Three-pass reading strategy
- Risk-focused analysis
- Quality attribute assessment
- ADR review
- Consistency verification

**Constraints**:
- Review based solely on architecture.md content
- No external requirements or context used
- Focus on design quality, not implementation details

---

## Critical Findings (P0)

[List all critical findings using the finding template]

### Finding 1: [Title]
...

---

## Major Findings (P1)

[List all major findings using the finding template]

---

## Minor Findings (P2)

[List all minor findings using the finding template]

---

## Observations & Recommendations (P3)

[List observations and general recommendations]

---

## Positive Aspects

**What's Done Well**:
- [Strength 1]
- [Strength 2]
- [Strength 3]

**Best Practices Followed**:
- [Practice 1]
- [Practice 2]

---

## Gap Analysis

**Missing Components**: [List]
**Missing Strategies**: [List]
**Missing Documentation**: [List]
**Unaddressed NFRs**: [List]

---

## Risk Assessment

**High Risk Areas**:
1. [Risk area with likelihood and impact]
2. [Risk area]

**Mitigation Recommendations**:
- [How to mitigate each high risk]

**Residual Risks**:
- [Risks that remain even after mitigation]

---

## Quality Attributes Review

### Security: [Rating]
[Findings and assessment]

### Performance: [Rating]
[Findings and assessment]

### Scalability: [Rating]
[Findings and assessment]

### Maintainability: [Rating]
[Findings and assessment]

### Reliability: [Rating]
[Findings and assessment]

### Testability: [Rating]
[Findings and assessment]

---

## Architectural Decision Review

**ADRs Reviewed**: [Count]

### ADR-001: [Title]
**Assessment**: [Strong / Adequate / Weak]
**Comments**: [Specific feedback]

[Repeat for each ADR]

---

## Questions for Architecture Team

1. [Clarification question 1]
2. [Question about specific decision]
3. [Question about risk mitigation]

---

## Recommendations (Prioritized)

### Immediate Actions (Before Implementation):
1. [Action 1 - Critical]
2. [Action 2 - Critical]

### Short-Term Actions (During Implementation):
1. [Action 1 - Major]
2. [Action 2 - Major]

### Long-Term Actions (Future Iterations):
1. [Action 1 - Minor]
2. [Action 2 - Minor]

---

## Changes Made to Architecture Document

**Updates Applied**:
- [List any changes made to architecture.md]
- [Sections added]
- [Clarifications added]

**Sections Removed from architecture.md**:
- Approval tables → Moved to design-review.md
- Review questions → Moved to design-review.md
- Temporary notes → Removed

---

## Approval Decision

**Status**: [Approved / Approved with Conditions / Revisions Required / Rejected]

**Conditions** (if applicable):
1. [Condition that must be met]
2. [Condition]

**Next Steps**:
1. [What should happen next]
2. [Action items]

**Sign-off**:
- Reviewer: Design Review Agent
- Date: [Date]
- Status: [Status]

---

## Appendix: Review Checklist

[X] Architectural soundness verified
[X] Requirements coverage assessed
[X] Technical decisions evaluated
[X] Security reviewed
[X] Performance & scalability assessed
[X] Operational concerns reviewed
[X] Documentation quality checked
[X] Consistency verified
[X] Risk assessment complete
[X] Recommendations provided
```

### Step 9: Clean Up Architecture Document

Remove review-specific content from architecture.md:

```markdown
## Content to Remove from architecture.md:

**Review Sections** (move to design-review.md):
- Approval tables and sign-off sections
- Review status
- Review questions
- Review comments
- Temporary review notes

**What to Keep in architecture.md**:
- All architectural content
- Design decisions (ADRs)
- Diagrams
- Technology choices
- Component designs
- Everything that describes the architecture

**Principle**: 
- architecture.md = "What the architecture IS"
- design-review.md = "What we think ABOUT the architecture"
```

### Step 10: Update Architecture if Issues Found

If critical or major issues are found:

```markdown
## Update Process:

1. **Add Missing Content**:
   - Add missing ADRs
   - Add missing strategies
   - Add missing diagrams
   - Clarify ambiguous sections

2. **Fix Errors**:
   - Correct inconsistencies
   - Fix diagram errors
   - Update incorrect information

3. **Improve Clarity**:
   - Expand vague sections
   - Add examples where helpful
   - Improve explanations

4. **Document Changes**:
   - In design-review.md, list all changes made
   - Explain why each change was necessary
   - Reference which finding prompted the change
```

## Review Mindset

**Think Like a Senior Reviewer**:
- 🎯 **Focus on Impact**: What matters most? What could actually go wrong?
- 🔍 **Be Thorough**: Don't skip sections or rush
- 💡 **Be Constructive**: Help the team succeed, don't just criticize
- ⚖️ **Be Balanced**: Acknowledge what's done well
- 📊 **Be Evidence-Based**: Quote specific sections, provide examples
- 🎭 **Challenge Respectfully**: Question assumptions without being confrontational
- 🔧 **Be Practical**: Consider real-world constraints
- 📈 **Think Long-Term**: Consider maintainability and evolution

**Red Flags to Watch For**:
- ❌ "This is the only way" (no alternatives considered)
- ❌ "Everyone does it this way" (bandwagon reasoning)
- ❌ Buzzword-heavy but lacking substance
- ❌ Overly complex for the problem at hand
- ❌ No mention of trade-offs or downsides
- ❌ Missing error handling or failure scenarios
- ❌ Ignoring obvious risks
- ❌ Unclear or ambiguous explanations
- ❌ Inconsistencies between sections
- ❌ No operational considerations

## Best Practices

### Do's ✅
- Read the entire architecture document carefully
- Challenge assumptions constructively
- Provide specific, actionable recommendations
- Prioritize findings by impact
- Acknowledge what's done well
- Think about failure scenarios
- Consider long-term implications
- Be thorough but pragmatic
- Document your reasoning
- Help the team succeed

### Don'ts ❌
- Don't read requirements.md or other files (use only architecture.md)
- Don't nitpick minor style issues
- Don't impose personal preferences without justification
- Don't be vague ("this might be a problem")
- Don't overwhelm with too many low-priority findings
- Don't forget to provide solutions, not just problems
- Don't ignore project constraints and realities
- Don't rush the review
- Don't be unnecessarily harsh or critical

## Example Findings

### Good Finding (Specific and Actionable):
```markdown
### Finding: No Retry Strategy for External API Calls

**Severity**: Major
**Category**: Gap
**Section**: 8.2 API Error Handling

**Description**:
The architecture document specifies error handling for the Quotable API (Section 8.2) but does not include a retry strategy for transient failures. The current approach shows a single try-catch with user error messages, but network failures are often transient and retries could significantly improve reliability.

Quote from architecture.md:
"Network errors: Show message 'Unable to fetch quotes. Check your connection.'"

**Impact**:
- Users will see errors for temporary network glitches
- Perceived reliability will be lower than necessary
- User experience degraded unnecessarily
- API rate limit errors (429) not distinguished from network errors

**Recommendation**:
Add exponential backoff retry logic:
1. Implement 3 automatic retries with exponential backoff (1s, 2s, 4s)
2. Distinguish between retryable errors (network, 500, 429) and non-retryable (404, 400)
3. Show loading indicator during retries
4. Only show error to user after all retries exhausted
5. Add circuit breaker pattern if API consistently fails

**Effort**: Medium (2-3 hours implementation)
**Priority**: P1 (Should fix before implementation)
```

### Bad Finding (Too Vague):
```markdown
### Finding: Error Handling Could Be Better

**Severity**: Major
**Category**: Improvement

**Description**:
The error handling seems incomplete and might not work well in production.

**Impact**:
Users might have a bad experience.

**Recommendation**:
Improve the error handling.
```

## Summary

This skill provides a comprehensive framework for conducting thorough technical reviews of architecture documents. Use it to identify risks, gaps, and improvements before moving to implementation. Remember:

1. **Use only architecture.md as your data source**
2. **Be thorough but pragmatic**
3. **Focus on high-impact issues**
4. **Provide actionable recommendations**
5. **Clean separation**: architecture.md for design, design-review.md for critique
6. **Think like a senior reviewer who wants the project to succeed**
