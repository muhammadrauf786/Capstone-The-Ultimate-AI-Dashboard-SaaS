# Product Requirements Document (PRD)

**Project Title:** Capstone: The Ultimate AI Dashboard SaaS
**Category:** React/Next.js - Web Applications
**Target Audience:** Enterprise Teams, SaaS Founders.

## 1. Executive Summary & Objective
The Month 8 Capstone! A culmination of React and Next.js skills. The "Ultimate AI Dashboard SaaS" is a monolithic application featuring Authentication, Stripe Billing, a Postgres database, and a drag-and-drop dashboard. The "AI" feature is an omnipresent command palette (`Cmd+K`). The user can type "Export last month's revenue to PDF," and the AI agent triggers the correct internal API routes, generates the PDF, and downloads it.

## 2. Core Features & Capabilities
- **Command Palette AI:** An integration of `cmdk` with Vercel AI SDK Function Calling, turning natural language into executable UI actions.
- **Drag & Drop Layouts:** Uses `dnd-kit` to allow users to customize their dashboard widgets (Revenue, Users, Server Uptime).
- **Full Stack Architecture:** Utilizes Next.js Server Components for secure data fetching and Client Components for interactivity.

## 3. Technical Specifications & Architecture
- **Language/Framework:** TypeScript, React, Next.js 14+ (App Router).
- **Database:** Vercel Postgres / Drizzle ORM.
- **Dependencies:** `cmdk`, `dnd-kit`, `ai`, `drizzle-orm`, `next-auth`.

### 3.1 Required Directory Structure
```text
Capstone_The_Ultimate_AI_Dashboard_SaaS/
├── Capstone_The_Ultimate_AI_Dashboard_SaaS_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── app/
│   ├── page.tsx
│   ├── dashboard/page.tsx
│   ├── api/chat/route.ts
├── components/
│   ├── CommandPalette.tsx
│   ├── WidgetGrid.tsx
│   └── Sidebar.tsx
├── db/
│   └── schema.ts
└── public/
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Capstone / Enterprise Architecture" style. Heavy emphasis on the Server Components vs Client Components architecture.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Init Month 8 Capstone: Next.js SaaS Dashboard`.
  - **Commit 2:** Message: `Configure Drizzle ORM, NextAuth, and Stripe billing structure`.
  - **Commit 3:** Message: `Build dnd-kit drag-and-drop widget grid`.
  - **Commit 4:** Message: `Integrate cmdk and Vercel AI SDK for natural language app control`.

## 5. Security & Edge Cases
- **Agentic Destructive Actions:** If the user types "Delete all my data" into the AI Command Palette, the LLM must NEVER execute destructive `DELETE` functions automatically. The tool-calling schema MUST require a physical, client-side confirmation modal before executing any state-mutating actions.
