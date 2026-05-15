# Sample JIRA Story

## Story Details
**ID:** PROJ-123  
**Type:** Story  
**Status:** To Do  
**Priority:** High  
**Reporter:** Ayush Utreja  

## Title
Implement User Password Reset Functionality

## Description
As a registered user, I want to be able to reset my password if I forget it, so that I can regain access to my account without contacting support.

### Current Situation
Users who forget their passwords must contact customer support to have their passwords manually reset, creating delays and unnecessary support overhead.

### Desired Outcome
Users can independently reset their passwords through a secure, email-based verification process.

## Acceptance Criteria
1. User can request password reset from login page
2. System sends password reset email with time-limited link
3. User can set new password meeting complexity requirements
4. Old password is invalidated immediately
5. User receives confirmation email after successful reset
6. Failed attempts are logged for security monitoring

## Additional Context
- Must comply with security standards
- Should work on mobile and desktop
- Integration with existing email service
- Rate limiting to prevent abuse

## Labels
- security
- authentication
- user-management

## Components
- Frontend (Login Page)
- Backend API
- Email Service
- Database

## Story Points
(To be estimated during requirements phase)

## Sprint
(To be assigned during planning)

---

**Note:** This is a sample story for demonstration purposes. Use this as a template when creating actual stories in JIRA.
