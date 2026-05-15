# JIRA Story KAN-2: QuoteGenie - Keyword-based Quote Search Application

> **📋 Public Documentation of JIRA Story**  
> **JIRA Link**: [KAN-2](https://uayush.atlassian.net/browse/KAN-2) *(requires login)*  
> **Public URL**: https://github.com/uayush/CopilotCapstone/blob/main/docs/JIRA-KAN-2-PUBLIC.md  
> **Last Updated**: May 15, 2026

---

## 📌 Story Overview

**Story ID**: KAN-2  
**Story Type**: User Story  
**Priority**: High  
**Status**: Done  
**Project**: KAN (Kanban Board)  
**Reporter**: uayush@gmail.com  
**Created**: May 12, 2026  

---

## 📝 Story Description

### Title
**QuoteGenie - Keyword-based Quote Search Application**

### User Story
```
As a user seeking inspiration
I want to search for quotes by entering keywords
So that I can quickly find relevant inspirational content
```

### Business Value
Create a lightweight web application that allows users to:
- Search for inspirational quotes based on keywords
- Display relevant results from a free quote API
- Copy quotes to clipboard
- Access random quotes for daily inspiration
- Use across all devices (responsive design)

---

## 🎯 Acceptance Criteria

### ✅ Functional Requirements

#### FR-1: Keyword-Based Quote Search
- [ ] User can enter a keyword in a search input field
- [ ] System sends search query to Quotable API
- [ ] System displays relevant quotes matching the keyword
- [ ] Each quote shows: quote text, author name
- [ ] Search results appear within 1 second
- [ ] If no quotes found, display "No quotes found" message

#### FR-2: Quote Display
- [ ] Each quote is displayed in a visually appealing card
- [ ] Card contains: quote text (large, readable font), author name (smaller, italic)
- [ ] Multiple quotes displayed in a scrollable list
- [ ] Maximum 10 quotes displayed per search

#### FR-3: Copy to Clipboard
- [ ] Each quote card has a "Copy" button
- [ ] Clicking "Copy" copies the quote + author to clipboard
- [ ] User sees confirmation message "Quote copied!"
- [ ] Copied format: "Quote text" - Author Name

#### FR-4: Random Quote Feature
- [ ] "Random Quote" button on homepage
- [ ] Clicking button displays a random inspirational quote
- [ ] Random quote also has copy functionality
- [ ] Button works without requiring search input

#### FR-5: Input Validation
- [ ] Empty search triggers validation message
- [ ] Special characters are sanitized
- [ ] Maximum keyword length: 100 characters
- [ ] Minimum keyword length: 2 characters

#### FR-6: Responsive Design
- [ ] Application works on desktop (1920x1080 and above)
- [ ] Application works on tablet (768x1024)
- [ ] Application works on mobile (375x667)
- [ ] Touch-friendly buttons (minimum 44x44px)
- [ ] Text remains readable on all screen sizes

---

### ✅ Non-Functional Requirements

#### NFR-1: Performance
- [ ] Page load time < 2 seconds
- [ ] Search response time < 1 second
- [ ] No more than 3 API calls per search

#### NFR-2: Usability
- [ ] Clean, minimalist UI design
- [ ] Clear error messages for API failures
- [ ] Loading indicators during API calls
- [ ] Intuitive navigation (no learning curve)

#### NFR-3: Technical Constraints
- [ ] Use vanilla JavaScript (no frameworks)
- [ ] Use free, public API (Quotable API: https://api.quotable.io)
- [ ] HTML5 + CSS3 + JavaScript only
- [ ] No backend server required (client-side only)
- [ ] No user authentication required

#### NFR-4: Browser Compatibility
- [ ] Chrome (latest 2 versions)
- [ ] Firefox (latest 2 versions)
- [ ] Safari (latest 2 versions)
- [ ] Edge (latest 2 versions)

---

## 🏗️ Technical Implementation

### Architecture
- **Frontend**: Vanilla JavaScript SPA (Single Page Application)
- **API**: Quotable API (https://api.quotable.io)
- **Styling**: CSS3 with Flexbox/Grid
- **Hosting**: GitHub Pages or any static hosting

### API Endpoints Used
```
GET https://api.quotable.io/quotes?query={keyword}
GET https://api.quotable.io/random
```

### Tech Stack
- HTML5
- CSS3 (Flexbox, Grid, Media Queries)
- Vanilla JavaScript (ES6+)
- Fetch API for HTTP requests
- Clipboard API for copy functionality

---

## 📂 Deliverables

### Code Files
- ✅ `index.html` - Main application page
- ✅ `styles.css` - Styling and responsive design
- ✅ `script.js` - Application logic and API integration
- ✅ `api-service.js` - API service with fallback quotes

### Documentation
- ✅ `README.md` - Project overview and setup instructions
- ✅ `requirements.md` - Complete requirements specification
- ✅ `architecture.md` - Technical architecture document
- ✅ Test cases (52 Gherkin scenarios with priorities)
- ✅ Test traceability matrix
- ✅ Code review report

---

## 🧪 Testing

### Test Strategy
- **52 comprehensive test scenarios** created in Gherkin format
- **Priority-driven automation strategy**:
  - HIGH priority (25 tests) - Automated with Playwright
  - MEDIUM priority (19 tests) - Manual testing
  - LOW priority (8 tests) - Manual testing
- **100% requirements coverage** - All 6 functional requirements tested

### Test Results
- ✅ **Pass Rate**: 100% (7/7 automated tests)
- ✅ **Execution Time**: 45 seconds
- ✅ **Critical Failures**: 0

### Test Evidence
- Location: `Documents/test-cases/quote-genie/`
- Test Reports: `test-results/fallback-quotes-test-report.md`
- Traceability: `test-traceability-matrix.md`

---

## 📊 Project Status

### Current Phase: ✅ COMPLETED

**Completed Phases**:
1. ✅ **Requirements** - Comprehensive requirements documented
2. ✅ **Architecture** - System architecture designed
3. ✅ **Development** - Application fully implemented
4. ✅ **Testing** - 52 test cases created, 7 automated tests passing
5. ✅ **Code Review** - Approved for production
6. ✅ **Documentation** - Complete documentation created

### Repository
- **GitHub**: https://github.com/uayush/CopilotCapstone
- **Application**: file:///C:/Users/ayush_utreja/Documents/QuoteGenie/index.html

---

## 👥 Team & Roles

### Agentic SDLC Framework
This project was built using the **Agentic SDLC Framework** with 9 specialized AI agents:

1. **Requirements Agent** - Gathered and documented requirements
2. **Architecture Agent** - Designed system architecture
3. **Implementation Planning Agent** - Created implementation roadmap
4. **Development Agent** - Implemented the application
5. **Design Review Agent** - Reviewed architecture
6. **Code Review Agent** - Reviewed code quality
7. **Verification Agent** - Created test cases and executed tests
8. **PR Agent** - Created pull request documentation
9. **Orchestrator Agent** - Coordinated complete SDLC workflow

---

## 🔗 Related Links

### GitHub Repository
- **Main Repo**: https://github.com/uayush/CopilotCapstone
- **Pull Request**: https://github.com/uayush/CopilotCapstone/pull/1
- **Requirements**: [requirements.md](https://github.com/uayush/CopilotCapstone/blob/main/Documents/requirements/quote-genie/requirements.md)
- **Architecture**: [architecture.md](https://github.com/uayush/CopilotCapstone/blob/main/Documents/architecture/quote-genie/architecture.md)
- **Test Cases**: [test-cases/](https://github.com/uayush/CopilotCapstone/tree/main/Documents/test-cases/quote-genie)

### Documentation
- **Agent Documentation**: [AGENT-DOCUMENTATION-SUMMARY.md](https://github.com/uayush/CopilotCapstone/blob/main/AGENT-DOCUMENTATION-SUMMARY.md)
- **PR Description**: [PR_DESCRIPTION.md](https://github.com/uayush/CopilotCapstone/blob/main/PR_DESCRIPTION.md)
- **Changelog**: [CHANGELOG_ENTRY.md](https://github.com/uayush/CopilotCapstone/blob/main/CHANGELOG_ENTRY.md)

### JIRA (Login Required)
- **Story**: https://uayush.atlassian.net/browse/KAN-2
- **Project Board**: https://uayush.atlassian.net/jira/software/projects/KAN/boards/1

---

## 📸 Screenshots

### Application
![QuoteGenie Application](../../screenshots/03-quotegenie-app.png)

### Test Reports
- Test Suite Index: 52 scenarios documented
- Traceability Matrix: 100% requirements coverage
- Execution Report: 100% pass rate

---

## 📝 Notes

### Key Achievements
- ✅ Complete agentic SDLC framework demonstration
- ✅ 9 specialized AI agents working together
- ✅ 52 comprehensive test cases with priority-driven automation
- ✅ 100% requirements coverage
- ✅ Production-ready application with fallback quotes
- ✅ Complete documentation (12,362+ lines)

### Lessons Learned
1. Priority-driven test automation focuses effort on critical business functionality
2. Fallback quotes essential for offline/API failure scenarios
3. Human approval gates crucial for quality control in automated workflows
4. Comprehensive documentation accelerates onboarding and maintenance

---

## 📞 Contact

**Project Owner**: uayush@gmail.com  
**Repository**: https://github.com/uayush/CopilotCapstone  
**JIRA Project**: KAN (Kanban)  

---

## 📄 License

This is a demonstration project for the Agentic SDLC Framework.

---

**Last Updated**: May 15, 2026  
**Document Version**: 1.0  
**Status**: ✅ Complete

---

> 💡 **Tip**: This is a public version of JIRA story KAN-2. Anyone can view this page without logging in to JIRA. For the latest updates, check the GitHub repository or contact the project team.
