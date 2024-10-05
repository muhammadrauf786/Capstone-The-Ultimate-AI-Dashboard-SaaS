# Month 8 Capstone: The Ultimate AI Dashboard SaaS

The culmination of Next.js and React concepts. This project demonstrates a monolithic SaaS architecture utilizing Server Components for data fetching and Client Components for high-fidelity interactions.

## Architecture Highlights
- **Server Components:** Utilizes Drizzle ORM and Vercel Postgres for lightweight, secure data access directly from the server. (Mocked for this demo).
- **Authentication & Billing Structure:** Scaffolded structure for NextAuth and Stripe integrations.
- **Client Components:** Employs `dnd-kit` for complex drag-and-drop widget layouts.
- **AI Integration:** Features an omnipresent `Cmd+K` command palette powered by `cmdk` and Vercel AI SDK. Translates natural language into GUI actions.

## Features
- **Drag & Drop Dashboard:** Completely customizable widget grid.
- **AI Command Palette:** Press `Cmd+K` (or `Ctrl+K`) anywhere in the app to ask the AI to perform actions (e.g., "Toggle dark mode", "Export revenue report").
- **Safety First:** Agentic destructive actions require explicit client-side confirmation.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env.local`:
   ```
   OPENAI_API_KEY=your_openai_api_key
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

**Author:** Muhammad Rauf
