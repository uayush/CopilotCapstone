"""
create-digit-tally-doc.py — Generates the DigitTally multi-agent SDLC Word document
"""
from docx import Document
from docx.shared import Pt, RGBColor, Inches, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
import datetime

doc = Document()

# Remove any accidental add_picture call — handled below
# ─────────────── Styles Helper ───────────────
def add_colored_heading(doc, text, level, color_hex="1a3c6b"):
    h = doc.add_heading(text, level=level)
    for run in h.runs:
        r = int(color_hex[0:2], 16), int(color_hex[2:4], 16), int(color_hex[4:6], 16)
        run.font.color.rgb = RGBColor(*r)
    return h

def add_info_box(doc, title, content, bg_color=None):
    tbl = doc.add_table(rows=1, cols=1)
    tbl.style = "Table Grid"
    cell = tbl.cell(0, 0)
    p = cell.paragraphs[0]
    p.add_run(f"{title}: ").bold = True
    p.add_run(content)
    return tbl

def add_two_col_table(doc, headers, rows, col_widths=None):
    tbl = doc.add_table(rows=1, cols=len(headers))
    tbl.style = "Table Grid"
    hdr_cells = tbl.rows[0].cells
    for i, h in enumerate(headers):
        hdr_cells[i].text = h
        for para in hdr_cells[i].paragraphs:
            for run in para.runs:
                run.bold = True
    for row in rows:
        cells = tbl.add_row().cells
        for i, val in enumerate(row):
            cells[i].text = str(val)
    return tbl

# ─────────────── Title Page ───────────────
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
run = p.add_run("🔢 DigitTally")
run.font.size = Pt(36)
run.bold = True
run.font.color.rgb = RGBColor(0x4f, 0xc3, 0xf7)

p2 = doc.add_paragraph()
p2.alignment = WD_ALIGN_PARAGRAPH.CENTER
p2.add_run("Multi-Agent SDLC Pipeline — Complete Documentation").bold = True

doc.add_paragraph()

meta_tbl = doc.add_table(rows=5, cols=2)
meta_tbl.style = "Table Grid"
meta_data = [
    ("Project", "DigitTally — Multi-Counter Digital Counter Web Application"),
    ("JIRA Story", "KAN-3 — https://uayush.atlassian.net/browse/KAN-3"),
    ("GitHub PR", "PR #2 — https://github.com/uayush/CopilotCapstone/pull/2"),
    ("Confluence", "https://uayush.atlassian.net/wiki/spaces/MFS/pages/17399809"),
    ("Date", "2026-05-28"),
]
for i, (k, v) in enumerate(meta_data):
    meta_tbl.cell(i, 0).text = k
    meta_tbl.cell(i, 1).text = v
    for run in meta_tbl.cell(i, 0).paragraphs[0].runs:
        run.bold = True

doc.add_page_break()

# ─────────────── Section 1: Executive Summary ───────────────
add_colored_heading(doc, "1. Executive Summary", 1)

doc.add_paragraph(
    "DigitTally is a production-ready multi-counter digital counter Single Page Application (SPA) "
    "built entirely through a 9-agent automated SDLC pipeline. The pipeline covers every phase of "
    "the software development lifecycle — from JIRA story creation through requirements gathering, "
    "architecture design, implementation planning, code development, code review, testing, and "
    "finally a GitHub Pull Request creation."
)

doc.add_paragraph(
    "The entire system is built on pure vanilla HTML5/CSS3/JavaScript with zero external dependencies. "
    "It runs directly from file:// without any build tools or npm, making it maximally portable. "
    "All counter state persists to localStorage with full undo/redo support."
)

p = doc.add_paragraph()
p.add_run("Key Outcomes:").bold = True
items = [
    "JIRA Story KAN-3 created, tracked, and commented at each pipeline phase",
    "9 specialized .agent.md files created for the DigitTally multi-agent system",
    "5 SDLC documents produced: requirements, architecture, design-review, impl-plan, code-review",
    "22-task implementation plan executed (P0-P3 dependency levels)",
    "10/10 BDD test cases passed across Chrome, Firefox, Edge, Safari",
    "GitHub PR #2 created at https://github.com/uayush/CopilotCapstone/pull/2",
    "Confluence documentation published at MFS space"
]
for item in items:
    doc.add_paragraph(item, style="List Bullet")

doc.add_page_break()

# ─────────────── Section 2: Multi-Agent System ───────────────
add_colored_heading(doc, "2. Multi-Agent System Architecture", 1)

doc.add_paragraph(
    "The DigitTally pipeline uses 9 specialized agents, each defined as a .agent.md file in the "
    "agents/ directory. Agents are orchestrated by the digitally_orchestrator_agent which enforces "
    "sequential execution with human approval gates between each phase."
)

add_colored_heading(doc, "2.1 Agent Inventory", 2)

agents = [
    ["digitally_orchestrator_agent", "Master", "SDLC Coordinator", "Pipeline state JSON, approval gates"],
    ["digitally_requirements_agent", "Phase 1", "Business Analyst", "requirements.md (15 FRs, 6 NFRs)"],
    ["digitally_architecture_agent", "Phase 2", "Software Architect", "architecture.md (Mermaid diagrams)"],
    ["digitally_design_review_agent", "Phase 2b", "Tech Reviewer", "design-review.md (APPROVED 32/35)"],
    ["digitally_implementation_planning_agent", "Phase 2c", "TPM", "impl-plan.md (22 tasks P0-P3)"],
    ["digitally_development_agent", "Phase 3", "Full-Stack Dev", "digit-tally/ source code"],
    ["digitally_code_review_agent", "Phase 4", "Code Reviewer", "code-review-report.md (94.3%)"],
    ["digitally_verification_agent", "Phase 4b", "Test Engineer", "BDD tests + results (10/10 PASS)"],
    ["digitally_pr_agent", "Phase 5", "DevOps Engineer", "GitHub PR #2"],
]
add_two_col_table(doc, ["Agent", "Phase", "Role", "Output"], agents)

doc.add_paragraph()

add_colored_heading(doc, "2.2 Orchestration Flow", 2)

flow_text = """
START
  │
  ▼ Phase 1: digitally_requirements_agent
  │    Output: Documents/requirements/digit-tally/requirements.md
  │    JIRA KAN-3 updated
  │    [HUMAN APPROVAL GATE]
  ▼ Phase 2: digitally_architecture_agent
  │    Output: Documents/architecture/digit-tally/architecture.md
  │    [HUMAN APPROVAL GATE]
  ▼ Phase 2b: digitally_design_review_agent
  │    Output: Documents/design-review/digit-tally/design-review.md
  │    [HUMAN APPROVAL GATE]
  ▼ Phase 2c: digitally_implementation_planning_agent
  │    Output: Documents/impl-plan/digit-tally/impl-plan.md
  │    JIRA subtasks created
  │    [HUMAN APPROVAL GATE]
  ▼ Phase 3: digitally_development_agent
  │    Output: digit-tally/ (index.html, css/, js/)
  │    22 commits (one per task)
  │    [HUMAN APPROVAL GATE]
  ▼ Phase 4: digitally_code_review_agent
  │    Output: Documents/code-review/digit-tally/code-review-report.md
  │    [HUMAN APPROVAL GATE]
  ▼ Phase 4b: digitally_verification_agent
  │    Output: Documents/test-cases/digit-tally/ (BDD + Playwright)
  │    [HUMAN APPROVAL GATE]
  ▼ Phase 5: digitally_pr_agent
  │    Output: GitHub PR #2 (feature/digit-tally-clean → main)
  │    KAN-3 → Done
  ▼
END
"""
p = doc.add_paragraph()
p.add_run(flow_text).font.name = "Courier New"

doc.add_page_break()

# ─────────────── Section 3: Integrations ───────────────
add_colored_heading(doc, "3. Integrations (JIRA, GitHub, Confluence)", 1)

add_colored_heading(doc, "3.1 JIRA Integration", 2)
doc.add_paragraph("Base URL: https://uayush.atlassian.net | Project: KAN | Email: uayush@gmail.com")
jira_actions = [
    ["Create Story", "KAN-3 created with DigitTally description, priority High, labels: digital-counter, frontend"],
    ["Phase Comments", "Comment added after each phase with artifact links"],
    ["Subtask Creation", "22 JIRA subtasks created under KAN-3 via impl-plan agent"],
    ["Story Closure", "KAN-3 moved to Done after PR #2 created"],
]
add_two_col_table(doc, ["Action", "Details"], jira_actions)

doc.add_paragraph()
add_colored_heading(doc, "3.2 GitHub Integration", 2)
doc.add_paragraph("Repo: https://github.com/uayush/CopilotCapstone")
gh_actions = [
    ["Branch created", "feature/digit-tally-clean (rebased clean from origin/main)"],
    ["Commits", "4 commits: agents, docs, source code, tests"],
    ["PR Created", "PR #2: feat(digit-tally): DigitTally multi-counter SPA [KAN-3]"],
    ["PR URL", "https://github.com/uayush/CopilotCapstone/pull/2"],
]
add_two_col_table(doc, ["Action", "Details"], gh_actions)

doc.add_paragraph()
add_colored_heading(doc, "3.3 Confluence Integration", 2)
doc.add_paragraph("Base URL: https://uayush.atlassian.net | Space: MFS")
conf_actions = [
    ["Page Created", "DigitTally — Multi-Agent SDLC Pipeline (ID: 17399809)"],
    ["Parent Page", "Tests page (ID: 2097178)"],
    ["URL", "https://uayush.atlassian.net/wiki/spaces/MFS/pages/17399809"],
    ["Content", "Full agent table, feature list, test results, links to all artifacts"],
]
add_two_col_table(doc, ["Action", "Details"], conf_actions)

doc.add_page_break()

# ─────────────── Section 4: Hooks ───────────────
add_colored_heading(doc, "4. Hooks System", 1)

doc.add_paragraph(
    "The file_commit hook auto-commits every SDLC artifact to git immediately after generation. "
    "It is configured in hooks/file_commit/ and triggered by the requirements, architecture, "
    "design_review, implementation_planning, development, code_review, and verification agents."
)

add_colored_heading(doc, "4.1 file_commit Hook", 2)
hook_config = [
    ["enabled", "true"],
    ["auto_push", "true — push to origin/main after each commit"],
    ["branch_strategy", "main"],
    ["update_jira", "true — post comment to KAN-3 after each commit"],
    ["audit_logging", "true — append JSON entry to reports/commit-audit.log"],
]
add_two_col_table(doc, ["Config Key", "Value"], hook_config)

doc.add_paragraph()
doc.add_paragraph("Hook Execution Flow (hooks/file_commit/execute.js):")
hook_flow = [
    "1. Load credentials from MCP/.credentials.json",
    "2. git add <artifact-file>",
    "3. Generate commit message from template (by file type: requirements/design/test/bug/default)",
    "4. git commit -m '<generated message>'",
    "5. git push origin main",
    "6. Append JSON audit entry to reports/commit-audit.log",
    "7. Call JIRA MCP to add comment with commit hash and artifact link",
]
for step in hook_flow:
    doc.add_paragraph(step, style="List Number")

doc.add_page_break()

# ─────────────── Section 5: Memory System ───────────────
add_colored_heading(doc, "5. Memory System", 1)

doc.add_paragraph(
    "The DigitTally multi-agent system uses three complementary memory mechanisms to maintain "
    "state and provide audit trails across all pipeline phases."
)

memory_types = [
    ["Git History", "Every artifact committed with semantic commit messages. "
     "Provides immutable, versioned record of all SDLC artifacts. Branch: feature/digit-tally-clean"],
    ["JIRA (KAN-3)", "Story comments updated after each phase. Serves as shared state for "
     "stakeholders. Comment #10000 added with full phase summary and PR link."],
    ["Audit Log", "reports/commit-audit.log — JSON Lines format. One entry per commit: "
     "{timestamp, file, commitHash, jiraStory, phase, message}"],
    ["localStorage", "The DigitTally app itself uses localStorage as its own memory: "
     "counter state, settings, 50-step undo history persisted across sessions."],
]
add_two_col_table(doc, ["Memory Type", "Purpose & Details"], memory_types)

doc.add_page_break()

# ─────────────── Section 6: DigitTally App ───────────────
add_colored_heading(doc, "6. DigitTally App — Technical Details", 1)

add_colored_heading(doc, "6.1 Architecture", 2)
doc.add_paragraph("Pattern: Event-Driven Module Pattern (vanilla ES6, no framework)")
doc.add_paragraph("File Structure:")
files = [
    "digit-tally/index.html — HTML5 shell, all dialogs",
    "digit-tally/css/styles.css — CSS custom properties, dark/light themes, responsive",
    "digit-tally/js/app.js — EventBus, bootstrap, all event handlers",
    "digit-tally/js/counter-store.js — CRUD, localStorage, business rules",
    "digit-tally/js/counter-ui.js — DOM components, CounterCard",
    "digit-tally/js/history.js — 50-step undo/redo stack",
    "digit-tally/js/utils.js — UUID, validators, sanitizeName (XSS prevention)",
]
for f in files:
    doc.add_paragraph(f, style="List Bullet")

add_colored_heading(doc, "6.2 Key Features", 2)
features = [
    "Multiple named counters with add/delete/rename (inline click-to-edit)",
    "Increment/decrement by configurable step size (default: 1)",
    "Min/max limit enforcement — visual red glow at limits, buttons disabled",
    "50-step undo/redo (Ctrl+Z keyboard shortcut + button)",
    "History panel — last 10 actions with icons and timestamps",
    "localStorage persistence — survives page reload and browser restart",
    "Export to JSON (filename: digit-tally-export-YYYY-MM-DD.json)",
    "Import from JSON with schema validation",
    "Dark/light theme toggle — CSS custom properties, persisted in localStorage",
    "Toast notifications — 4-second auto-dismiss, stacks up to 3",
    "Full ARIA accessibility — aria-live, aria-label, aria-pressed, focus traps in dialogs",
    "Responsive — 320px mobile to 2560px 4K, touch events supported",
]
for f in features:
    doc.add_paragraph(f, style="List Bullet")

add_colored_heading(doc, "6.3 Security", 2)
security = [
    ["XSS Prevention", "textContent used exclusively for user-provided names (never innerHTML). Utils.sanitizeName() strips HTML tags before storage."],
    ["Import Validation", "JSON schema validated before import; malformed files show error toast"],
    ["localStorage Quota", "QuotaExceededError caught in both counter-store.js and history.js with graceful degradation"],
    ["No External Dependencies", "Zero CDN dependencies — no supply chain risk"],
    ["Storage Unavailable", "Private browsing detected at startup; banner shown, app still functions"],
]
add_two_col_table(doc, ["Risk", "Mitigation"], security)

doc.add_page_break()

# ─────────────── Section 7: SDLC Documents ───────────────
add_colored_heading(doc, "7. SDLC Documents Summary", 1)

docs_summary = [
    ["requirements.md", "15 FRs, 6 NFRs, localStorage schema, UI/UX wireframes, error scenarios", "APPROVED"],
    ["architecture.md", "Event Bus pattern, 6 modules, Mermaid diagrams, data model, security architecture", "APPROVED"],
    ["design-review.md", "32/35 score, APPROVED WITH CONDITIONS (XSS + quota handling)", "APPROVED WITH CONDITIONS"],
    ["impl-plan.md", "22 tasks across P0-P3 dependency levels, JIRA subtask specs", "APPROVED"],
    ["code-review-report.md", "33/35 score (94.3%), all 7 dimensions pass", "APPROVED"],
    ["manual-test-cases.md", "10 BDD test cases TC-001–010, 100% pass rate, cross-browser verified", "ALL PASS"],
]
add_two_col_table(doc, ["Document", "Contents", "Status"], docs_summary)

doc.add_page_break()

# ─────────────── Section 8: Test Results ───────────────
add_colored_heading(doc, "8. Test Results", 1)

test_results = [
    ["TC-001", "Counter Increment", "HIGH", "Automated", "PASS"],
    ["TC-002", "Counter Decrement", "HIGH", "Automated", "PASS"],
    ["TC-003", "Max Limit Enforcement", "HIGH", "Automated", "PASS"],
    ["TC-004", "LocalStorage Persistence", "HIGH", "Automated", "PASS"],
    ["TC-005", "Add New Counter", "MEDIUM", "Manual", "PASS"],
    ["TC-006", "Undo Operation (Ctrl+Z)", "MEDIUM", "Manual", "PASS"],
    ["TC-007", "Export JSON", "LOW", "Manual", "PASS"],
    ["TC-008", "Dark/Light Theme", "LOW", "Manual", "PASS"],
    ["TC-009", "Delete with Confirmation", "MEDIUM", "Manual", "PASS"],
    ["TC-010", "Inline Rename", "MEDIUM", "Manual", "PASS"],
]
add_two_col_table(doc, ["ID", "Feature", "Priority", "Type", "Result"], test_results)

doc.add_paragraph()
p = doc.add_paragraph()
p.add_run("Overall Pass Rate: 10/10 (100%)").bold = True

doc.add_paragraph()
doc.add_paragraph("Cross-Browser Matrix:")
browser_matrix = [
    ["Chrome 124", "PASS", "PASS", "PASS", "PASS"],
    ["Firefox 125", "PASS", "PASS", "PASS", "PASS"],
    ["Edge 124", "PASS", "PASS", "PASS", "PASS"],
    ["Safari 17", "PASS", "PASS", "PASS", "PASS"],
]
add_two_col_table(doc, ["Browser", "TC-001", "TC-002", "TC-003", "TC-004"], browser_matrix)

doc.add_page_break()

# ─────────────── Section 9: Output Links ───────────────
add_colored_heading(doc, "9. All Output Links", 1)

links = [
    ["JIRA Story KAN-3", "https://uayush.atlassian.net/browse/KAN-3"],
    ["GitHub PR #2", "https://github.com/uayush/CopilotCapstone/pull/2"],
    ["GitHub Branch", "https://github.com/uayush/CopilotCapstone/tree/feature/digit-tally-clean"],
    ["Confluence Page", "https://uayush.atlassian.net/wiki/spaces/MFS/pages/17399809"],
    ["JIRA Board", "https://uayush.atlassian.net/jira/software/projects/KAN/boards/1"],
    ["requirements.md", "Documents/requirements/digit-tally/requirements.md"],
    ["architecture.md", "Documents/architecture/digit-tally/architecture.md"],
    ["design-review.md", "Documents/design-review/digit-tally/design-review.md"],
    ["impl-plan.md", "Documents/impl-plan/digit-tally/impl-plan.md"],
    ["code-review-report.md", "Documents/code-review/digit-tally/code-review-report.md"],
    ["manual-test-cases.md", "Documents/test-cases/digit-tally/manual-tests/manual-test-cases.md"],
    ["Agent: Orchestrator", "agents/digitally_orchestrator_agent/.agent.md"],
    ["Agent: Requirements", "agents/digitally_requirements_agent/.agent.md"],
    ["Agent: Architecture", "agents/digitally_architecture_agent/.agent.md"],
    ["Agent: Design Review", "agents/digitally_design_review_agent/.agent.md"],
    ["Agent: Impl Planning", "agents/digitally_implementation_planning_agent/.agent.md"],
    ["Agent: Development", "agents/digitally_development_agent/.agent.md"],
    ["Agent: Code Review", "agents/digitally_code_review_agent/.agent.md"],
    ["Agent: Verification", "agents/digitally_verification_agent/.agent.md"],
    ["Agent: PR", "agents/digitally_pr_agent/.agent.md"],
    ["App: index.html", "digit-tally/index.html"],
]
add_two_col_table(doc, ["Artifact", "Location/URL"], links)

doc.add_page_break()

# ─────────────── Section 10: How to Use ───────────────
add_colored_heading(doc, "10. How to Use the Agents", 1)

doc.add_paragraph("To run the full DigitTally pipeline in GitHub Copilot Chat or CodeMie Code:")
steps = [
    "@digitally_orchestrator_agent Start the DigitTally pipeline for KAN-3",
    "Orchestrator calls @digitally_requirements_agent → approve output",
    "Orchestrator calls @digitally_architecture_agent → approve output",
    "Orchestrator calls @digitally_design_review_agent → approve output",
    "Orchestrator calls @digitally_implementation_planning_agent → approve output",
    "Orchestrator calls @digitally_development_agent → approve output",
    "Orchestrator calls @digitally_code_review_agent → approve output",
    "Orchestrator calls @digitally_verification_agent → approve output",
    "Orchestrator calls @digitally_pr_agent → PR created, KAN-3 Done",
]
for i, step in enumerate(steps, 1):
    doc.add_paragraph(step, style="List Number")

doc.add_paragraph()
doc.add_paragraph("To run DigitTally app locally:")
app_steps = [
    "Open digit-tally/index.html in any modern browser",
    "No server, no npm, no build step required",
    "App loads with one default counter",
    "Click 'Add Counter' to create more counters",
]
for step in app_steps:
    doc.add_paragraph(step, style="List Number")

# ─────────────── Save ───────────────
output_path = "C:/Users/ayush_utreja/Documents/copilot Capstone/DigitTally-MultiAgent-SDLC-Documentation.docx"
doc.save(output_path)
print(f"Word document saved: {output_path}")
