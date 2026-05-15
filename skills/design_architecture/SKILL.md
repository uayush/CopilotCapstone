---
description: >
  Design comprehensive software architecture based on requirements documents.
  Analyze functional and non-functional requirements to create scalable,
  maintainable system designs with appropriate technology stacks and patterns.
applyTo:
  - "**/architecture.md"
  - "**/design/*.md"
  - "**/requirements/*.md"
tools:
  allow:
    - read_file
    - create_file
    - replace_string_in_file
    - multi_replace_string_in_file
---

# Design Architecture SKILL

## Purpose
Transform requirements documents into comprehensive, implementable software architectures. This skill guides the systematic design of system components, data flows, technology selections, and deployment strategies based on functional and non-functional requirements.

## When to Use
- After requirements documentation is complete and approved
- When starting a new project or major feature
- When refactoring or re-architecting existing systems
- Before implementation planning begins
- When evaluating architecture alternatives

## Architecture Design Process

### Step 1: Analyze Requirements
Read and extract key information from requirements.md:

**Functional Analysis**
```markdown
For each functional requirement (FR-*):
- What operations need to be performed?
- What data is being processed?
- What are the inputs and outputs?
- What business rules apply?
- What are the critical user interactions?
```

**Non-Functional Analysis**
```markdown
Performance Requirements:
- Response time targets
- Throughput expectations
- Concurrent user capacity
- Data volume projections

Security Requirements:
- Authentication needs
- Authorization model
- Data protection requirements
- Compliance requirements (GDPR, HIPAA, etc.)

Scalability Requirements:
- Expected growth trajectory
- Scaling strategy (horizontal/vertical)
- Geographic distribution needs

Reliability Requirements:
- Uptime targets
- Disaster recovery needs
- Backup and restore requirements

Usability Requirements:
- Accessibility standards
- Browser/device support
- Internationalization needs
```

**Technical Constraints**
- Technology preferences or mandates
- Budget limitations
- Team expertise
- Existing infrastructure
- Integration requirements
- Deployment constraints

### Step 2: Identify Architectural Drivers
Prioritize the factors that will most influence architecture:

```markdown
Critical Quality Attributes (Pick top 3-5):
- [ ] Performance (sub-second response times)
- [ ] Scalability (millions of users)
- [ ] Security (highly sensitive data)
- [ ] Availability (99.99% uptime)
- [ ] Maintainability (rapid feature development)
- [ ] Portability (multi-platform deployment)
- [ ] Reliability (zero data loss)
- [ ] Cost-effectiveness (minimal infrastructure)
- [ ] Simplicity (small team, limited resources)
```

### Step 3: Select Architectural Pattern
Choose the most appropriate pattern based on requirements:

**Common Patterns**

**1. Monolithic Architecture**
- **Use When**: 
  - Small to medium applications
  - Limited team size
  - Simple deployment needs
  - Tight integration between components
- **Benefits**: Simple deployment, easier debugging, lower operational overhead
- **Trade-offs**: Harder to scale independently, longer deployment cycles

**2. Layered (N-Tier) Architecture**
- **Use When**: 
  - Clear separation of concerns needed
  - Different teams working on different layers
  - Need to swap out technology layers
- **Layers**: Presentation → Business Logic → Data Access → Database
- **Benefits**: Separation of concerns, independent testing
- **Trade-offs**: Can add complexity, potential performance overhead

**3. Client-Server Architecture**
- **Use When**: 
  - Distinct frontend and backend
  - Multiple client types (web, mobile, desktop)
  - Centralized data management
- **Benefits**: Clear separation, technology flexibility
- **Trade-offs**: Network dependency, potential single point of failure

**4. Microservices Architecture**
- **Use When**: 
  - Large, complex systems
  - Multiple teams
  - Independent scaling requirements
  - Polyglot technology needs
- **Benefits**: Independent deployment, technology diversity, fault isolation
- **Trade-offs**: Operational complexity, distributed system challenges

**5. Event-Driven Architecture**
- **Use When**: 
  - Asynchronous processing needed
  - Loose coupling desired
  - Real-time data processing
  - High scalability requirements
- **Benefits**: Loose coupling, scalability, flexibility
- **Trade-offs**: Complexity, eventual consistency challenges

**6. Serverless Architecture**
- **Use When**: 
  - Variable or unpredictable load
  - Event-driven workloads
  - Minimal operational overhead desired
  - Cost optimization for sporadic usage
- **Benefits**: Auto-scaling, pay-per-use, no server management
- **Trade-offs**: Cold start latency, vendor lock-in, debugging challenges

**7. Single Page Application (SPA)**
- **Use When**: 
  - Rich, interactive user interface
  - Minimal backend requirements
  - Client-side rendering preferred
  - API-driven architecture
- **Benefits**: Fast, responsive UX, reduced server load
- **Trade-offs**: SEO challenges, initial load time, state management complexity

### Step 4: Design System Components
Break down the system into logical components:

**Frontend Components** (if applicable)
```markdown
UI Layer:
- Pages/Views: [List main screens]
- Components: [Reusable UI components]
- State Management: [How state is managed]
- Routing: [Navigation structure]

Presentation Logic:
- Input validation
- Data formatting
- Error handling
- User feedback

API Integration:
- HTTP client configuration
- API call handling
- Response processing
- Error recovery
```

**Backend Components** (if applicable)
```markdown
API Layer:
- Endpoints: [List REST/GraphQL endpoints]
- Request/Response models
- Authentication/Authorization
- Rate limiting

Business Logic Layer:
- Services: [Core business services]
- Use cases: [Application-specific operations]
- Business rules implementation
- Transaction management

Data Access Layer:
- Repositories/DAOs
- Query builders
- ORM configuration
- Connection pooling

External Integrations:
- Third-party API clients
- Message queue producers/consumers
- Event handlers
```

**Data Components**
```markdown
Data Storage:
- Primary database (type, schema)
- Cache layer (if needed)
- File storage (if needed)
- Search index (if needed)

Data Models:
- Entities and relationships
- Validation rules
- Data transformations
```

### Step 5: Define Component Responsibilities
For each major component, document:

```markdown
## Component: [Component Name]

**Purpose**: [One-sentence description]

**Responsibilities**:
- [Specific responsibility 1]
- [Specific responsibility 2]
- [Specific responsibility 3]

**Dependencies**:
- Depends on: [Other components this needs]
- Used by: [Components that use this]

**Technology**: [Specific tech choices]

**Key Interfaces**:
- [Public API/methods this exposes]

**Data**:
- Inputs: [What data it receives]
- Outputs: [What data it produces]
- Storage: [What data it persists]

**Error Handling**:
- [How errors are handled and propagated]

**Testing Strategy**:
- [How this component will be tested]
```

### Step 6: Design Data Architecture

**Database Design**
```markdown
## Database Schema

### Entity: [Entity Name]
**Table Name**: entity_name
**Purpose**: [What this entity represents]

**Columns**:
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID/INT | PRIMARY KEY | Unique identifier |
| field1 | VARCHAR(255) | NOT NULL | Description |
| created_at | TIMESTAMP | NOT NULL | Record creation time |

**Indexes**:
- PRIMARY: id
- INDEX: field1 (for frequent queries)

**Relationships**:
- Belongs to: [Parent entity]
- Has many: [Child entities]
```

**Data Flow**
```markdown
## Data Flow: [Flow Name]

1. User Action → Frontend Component
2. Frontend → API Request
3. API Layer → Business Logic
4. Business Logic → Data Access Layer
5. Data Access → Database
6. Database → Response back through layers
7. Frontend → Display to User

**Data Transformations**:
- [At each step, how is data transformed?]
```

### Step 7: Select Technology Stack
Choose specific technologies for each layer:

**Technology Selection Template**
```markdown
## Technology Stack

### Frontend
- **Framework**: [React/Vue/Angular/Vanilla JS]
  - **Rationale**: [Why this choice?]
  - **Version**: [Specific version]
- **State Management**: [Redux/Vuex/Context API]
- **UI Library**: [Material-UI/Bootstrap/Tailwind]
- **Build Tool**: [Vite/Webpack/Parcel]
- **Testing**: [Jest/Vitest/Testing Library]

### Backend (if applicable)
- **Language**: [Node.js/Python/Java/Go]
  - **Rationale**: [Why this choice?]
- **Framework**: [Express/FastAPI/Spring/Gin]
- **API Style**: [REST/GraphQL/gRPC]
- **Authentication**: [JWT/OAuth2/Session-based]

### Database
- **Primary DB**: [PostgreSQL/MySQL/MongoDB]
  - **Rationale**: [SQL vs NoSQL reasoning]
- **Cache**: [Redis/Memcached] (if needed)
- **Search**: [Elasticsearch] (if needed)

### Infrastructure
- **Hosting**: [AWS/Azure/GCP/Vercel/Netlify]
- **Container**: [Docker] (if applicable)
- **Orchestration**: [Kubernetes/Docker Compose] (if applicable)
- **CI/CD**: [GitHub Actions/Jenkins/GitLab CI]

### Monitoring & Operations
- **Logging**: [Winston/Log4j/Python logging]
- **Monitoring**: [Prometheus/Datadog/New Relic]
- **Error Tracking**: [Sentry/Rollbar]
```

### Step 8: Address Non-Functional Requirements

**Performance Architecture**
```markdown
## Performance Strategy

**Optimization Techniques**:
- Caching: [What to cache, where, for how long]
- Database: [Indexes, query optimization, connection pooling]
- CDN: [Static asset delivery]
- Lazy Loading: [Code splitting, image loading]
- Compression: [Gzip, Brotli]

**Performance Targets**:
- Page Load: < [X]ms
- API Response: < [Y]ms
- Database Query: < [Z]ms

**Monitoring**:
- Performance metrics to track
- Alerting thresholds
```

**Security Architecture**
```markdown
## Security Strategy

**Authentication**:
- Method: [JWT/OAuth2/SAML]
- Token storage: [Where and how]
- Session management: [Timeout, renewal]

**Authorization**:
- Model: [RBAC/ABAC]
- Permission structure
- Access control implementation

**Data Protection**:
- Encryption at rest: [Method]
- Encryption in transit: [TLS version]
- Sensitive data handling: [PII, passwords]

**Security Headers**:
- CSP (Content Security Policy)
- HTTPS enforcement
- CORS configuration

**Input Validation**:
- Client-side validation
- Server-side validation
- SQL injection prevention
- XSS prevention

**Audit & Compliance**:
- Audit logging
- Compliance requirements (GDPR, HIPAA, etc.)
```

**Scalability Architecture**
```markdown
## Scalability Strategy

**Horizontal Scaling**:
- Load balancing: [Strategy]
- Stateless design: [How achieved]
- Session management: [Distributed sessions]

**Vertical Scaling**:
- Resource allocation
- Performance tuning

**Database Scaling**:
- Read replicas: [If needed]
- Sharding: [Strategy if needed]
- Connection pooling: [Configuration]

**Caching Strategy**:
- Cache layers: [Browser, CDN, Application, Database]
- Cache invalidation: [Strategy]
- Cache warming: [If applicable]

**Bottleneck Identification**:
- Potential bottlenecks
- Mitigation strategies
```

### Step 9: Create Architecture Diagrams
Use Mermaid syntax for diagrams:

**System Context Diagram**
```mermaid
graph TB
    User[User] -->|Interacts| WebApp[Web Application]
    WebApp -->|API Calls| ExternalAPI[External API]
    WebApp -->|Stores| Browser[Browser Storage]
```

**Component Diagram**
```mermaid
graph TB
    subgraph Frontend
        UI[UI Components]
        State[State Management]
        API[API Client]
    end
    
    subgraph Backend
        APIGateway[API Gateway]
        Service[Business Logic]
        Data[Data Access]
    end
    
    subgraph Storage
        DB[(Database)]
        Cache[(Cache)]
    end
    
    UI --> State
    State --> API
    API --> APIGateway
    APIGateway --> Service
    Service --> Data
    Data --> DB
    Data --> Cache
```

**Data Flow Diagram**
```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API
    participant Database
    
    User->>Frontend: Enter search term
    Frontend->>Frontend: Validate input
    Frontend->>API: GET /search?q=term
    API->>Database: Query data
    Database-->>API: Return results
    API-->>Frontend: JSON response
    Frontend-->>User: Display results
```

**Deployment Diagram**
```mermaid
graph TB
    subgraph Cloud Provider
        LB[Load Balancer]
        subgraph Application Tier
            App1[App Server 1]
            App2[App Server 2]
        end
        subgraph Data Tier
            DB[(Primary DB)]
            DBReplica[(Read Replica)]
        end
        Cache[(Redis Cache)]
    end
    
    Internet -->|HTTPS| LB
    LB --> App1
    LB --> App2
    App1 --> Cache
    App2 --> Cache
    App1 --> DB
    App2 --> DB
    DB -.->|Replication| DBReplica
```

### Step 10: Document Architectural Decisions
Use ADR (Architectural Decision Record) format:

```markdown
## ADR-001: [Decision Title]

**Status**: Accepted | Proposed | Deprecated | Superseded

**Context**:
[What is the issue we're trying to solve? What factors influenced this decision?]

**Decision**:
[What is the change we're making?]

**Consequences**:
**Positive**:
- [Benefit 1]
- [Benefit 2]

**Negative**:
- [Trade-off 1]
- [Trade-off 2]

**Alternatives Considered**:
1. [Alternative 1]: [Why rejected]
2. [Alternative 2]: [Why rejected]
```

## Architecture Document Template

The complete architecture.md should follow this structure:

```markdown
# Architecture Document: [Project Name]

**Project**: [Project Name]
**Version**: [Version]
**Date**: [YYYY-MM-DD]
**Author**: Architecture Agent
**Status**: Draft | Review | Approved
**Related Documents**: 
- Requirements: [Link to requirements.md]

---

## 1. Executive Summary
[High-level overview of the architecture, key decisions, and rationale]

## 2. Architecture Overview
[Architectural pattern chosen and why]

## 3. System Context
[How the system fits in the broader ecosystem]
[Context diagram]

## 4. Quality Attributes
[Key quality attributes that drive the architecture]

## 5. Architectural Patterns & Principles
[Patterns used and guiding principles]

## 6. Component Design
[Detailed component breakdown]

### 6.1 Frontend Architecture
[Frontend components and structure]

### 6.2 Backend Architecture
[Backend services and structure]

### 6.3 Data Architecture
[Data storage and management]

## 7. Technology Stack
[Complete technology selections with rationale]

## 8. Data Architecture
[Database schema, data flow, data management]

## 9. API Design
[API endpoints, contracts, authentication]

## 10. Security Architecture
[Security measures, authentication, authorization]

## 11. Performance Architecture
[Performance optimization strategies]

## 12. Scalability Architecture
[Scaling strategies and capacity planning]

## 13. Deployment Architecture
[Deployment strategy, infrastructure, CI/CD]

## 14. Monitoring & Operations
[Logging, monitoring, alerting, maintenance]

## 15. Architectural Decisions (ADRs)
[Key architectural decisions with rationale]

## 16. Risks & Mitigation
[Potential risks and how they're addressed]

## 17. Future Considerations
[Potential future enhancements or changes]

## 18. Appendix
[Additional diagrams, references, glossary]
```

## Best Practices

### Do's
✓ Base every decision on requirements
✓ Document rationale for technology choices
✓ Consider both current needs and future growth
✓ Use appropriate diagrams to visualize architecture
✓ Identify and address potential risks
✓ Think about operational concerns (monitoring, debugging)
✓ Design for testability
✓ Consider the team's capabilities
✓ Keep it as simple as possible (KISS principle)
✓ Follow established patterns and conventions

### Don'ts
✗ Don't over-engineer for unlikely scenarios
✗ Don't choose technologies based on personal preference alone
✗ Don't ignore non-functional requirements
✗ Don't forget about error handling and edge cases
✗ Don't design without understanding the requirements
✗ Don't create overly complex architectures
✗ Don't skip documentation
✗ Don't ignore security considerations
✗ Don't forget about monitoring and operations
✗ Don't make assumptions without validation

## Common Architecture Patterns by Use Case

**Simple Web Application** (like QuoteGenie):
- Pattern: SPA with External API
- Frontend: Vanilla JS/React/Vue
- Backend: None or minimal
- Database: None (uses external API)
- Deployment: Static hosting (Netlify, Vercel, GitHub Pages)

**CRUD Application**:
- Pattern: Three-tier (Client-Server)
- Frontend: React/Vue/Angular
- Backend: REST API (Node.js/Python/Java)
- Database: PostgreSQL/MySQL
- Deployment: Cloud VM or PaaS

**Real-Time Application**:
- Pattern: Event-Driven
- Frontend: React/Vue with WebSocket client
- Backend: WebSocket server + REST API
- Message Broker: Redis/RabbitMQ
- Database: PostgreSQL + Redis cache
- Deployment: Container-based

**Content-Heavy Site**:
- Pattern: JAMstack
- Frontend: Static site generator (Next.js, Gatsby)
- Backend: Headless CMS + Serverless functions
- Database: Content API
- Deployment: CDN (Netlify, Vercel)

**Enterprise Application**:
- Pattern: Microservices
- Frontend: Micro-frontends
- Backend: Multiple services (polyglot)
- Database: Database per service
- Message Bus: Kafka/RabbitMQ
- Deployment: Kubernetes cluster

**Data Analytics Application**:
- Pattern: Data Pipeline
- Frontend: Dashboard (React/Vue)
- Backend: Data processing pipeline
- Database: Data warehouse (Snowflake/BigQuery)
- Processing: Apache Spark/Airflow
- Deployment: Cloud data platform

## Validation Checklist

Before finalizing architecture, verify:

- [ ] All functional requirements are addressed
- [ ] All non-functional requirements have solutions
- [ ] Technology choices are justified
- [ ] Components have clear responsibilities
- [ ] Data flow is well-defined
- [ ] Security is addressed at every layer
- [ ] Performance targets are achievable
- [ ] Scalability path is clear
- [ ] Deployment strategy is defined
- [ ] Monitoring and operations are planned
- [ ] Risks are identified and mitigated
- [ ] Documentation is complete and clear
- [ ] Diagrams accurately represent the system
- [ ] ADRs document key decisions
- [ ] Architecture aligns with project constraints

## Example: Simple Web App Architecture

For a lightweight quote search application (no backend required):

**Pattern**: Single Page Application (SPA)
**Rationale**: 
- No complex business logic
- No data persistence required
- External API provides all data
- Simple deployment requirements

**Components**:
1. **UI Layer** (HTML/CSS/JavaScript)
   - Search form
   - Results display
   - Copy functionality
   
2. **API Client** (Fetch API)
   - HTTP request handling
   - Response parsing
   - Error handling

3. **External Integration** (Quotable API)
   - Third-party API
   - No authentication required

**Technology Stack**:
- HTML5/CSS3
- Vanilla JavaScript (or React for component structure)
- Fetch API for HTTP requests
- Local Storage for preferences (optional)
- Static hosting (Netlify/Vercel/GitHub Pages)

**Data Flow**:
```
User Input → Validation → API Request → External API → 
JSON Response → Parse → Display → User
```

This architecture satisfies all requirements while maintaining simplicity and minimizing infrastructure needs.

---

## Summary

This skill provides a comprehensive, structured approach to designing software architectures based on requirements. It emphasizes requirements traceability, appropriate technology selection, clear documentation, and practical design decisions. Use this skill to create architectures that are:

- **Requirements-driven**: Every decision traces to a requirement
- **Appropriate**: Right-sized for the project's needs
- **Well-documented**: Clear, comprehensive documentation
- **Maintainable**: Easy to understand and evolve
- **Pragmatic**: Balances ideal design with practical constraints
