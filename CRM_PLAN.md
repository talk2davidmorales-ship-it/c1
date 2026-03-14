# Simple CRM for Small Business Owners — Feature & Build Plan

A no-nonsense CRM built for LA small business owners who want the power of Salesforce without the complexity (or the price tag).

---

## Core Features

### 1. Customer Management
- Add / edit / archive customers
- Fields: first name, last name, email(s), phone number(s), address, company name, tags (e.g. "VIP", "contractor", "lead")
- Notes field for free-form context
- Profile photo (optional, upload or Gravatar fallback)

### 2. Interaction Logging
Track every touchpoint, manually or automatically:

| Type | Details |
|---|---|
| Email (sent) | Subject, body, timestamp, attachments |
| Email (received) | Subject, body, timestamp |
| Phone call | Duration, direction (inbound/outbound), notes |
| In-person meeting | Location, notes, outcome |
| Text / DM | Platform, message summary |
| Other | Free-form type + notes |

- Each interaction is timestamped and tied to a customer
- Optional: mark interactions with an outcome (e.g. "Closed deal", "Follow up needed", "No response")

### 3. Customer Search
- Full-text search across: first name, last name, email, phone, company, tags, notes
- Interaction search: find customers by keywords in emails/meeting notes
- Filters: by tag, by last interaction date, by interaction type

### 4. Follow-up / Reminders
- Set a reminder on any customer or interaction ("Follow up in 3 days")
- Dashboard shows today's follow-ups
- Optional email/SMS notifications

### 5. Dashboard (Home Screen)
- Recent interactions
- Customers with no contact in X days ("Gone cold")
- Upcoming follow-ups
- Quick-add: new customer or log an interaction in 2 clicks

### 6. Import / Export
- CSV import to bulk-add customers (from Google Contacts, phone exports, etc.)
- CSV export of customers + interactions
- Optional: vCard / .vcf import

---

## Nice-to-Have (Phase 2)

- **Gmail / Outlook integration** — auto-log emails without manual entry
- **Mobile app** (or progressive web app) — log a call right after hanging up
- **Simple pipeline view** — drag-and-drop stages (Lead → Contacted → Closed)
- **Team access** — multiple users, shared customer records
- **Zapier / Make webhook** — connect to other tools (e.g. Stripe, Calendly)

---

## Build Options

### Option A — Fully Custom Web App (Recommended for full control)

**Stack:**
- **Frontend:** Next.js (React) + Tailwind CSS — fast to build, great UX
- **Backend:** Node.js API routes (within Next.js) or a separate Express/Fastify server
- **Database:** PostgreSQL (via Supabase or Railway) — relational, great for search
- **Search:** PostgreSQL full-text search (built-in, no extra cost) or Algolia for fancier results
- **Auth:** Supabase Auth or Clerk — email/password + Google OAuth
- **Hosting:** Vercel (frontend) + Supabase/Railway (DB) — free tiers available

**Pros:** Total control, can evolve exactly as needed, no vendor lock-in
**Cons:** Most upfront dev work (~2–4 weeks for MVP)

---

### Option B — Low-Code / No-Code Foundation

**Tools:**
- **Airtable** as the database (customers + interactions tables, linked records)
- **Softr** or **Glide** to build a clean UI on top
- **Make (Integromat)** for automation (email logging, reminders)

**Pros:** Can be live in days, no backend code needed
**Cons:** Monthly costs stack up, customization hits a ceiling fast, data export can be painful

---

### Option C — Open Source CRM (Self-Hosted)

Fork and customize an existing open source CRM:
- **Twenty CRM** (https://twenty.com) — modern, open source, very Notion-like
- **Monica CRM** (https://monicahq.com) — personal/small biz CRM, simple
- **EspoCRM** — more traditional but highly customizable

**Pros:** Skip the boring CRUD, focus on customization
**Cons:** Someone needs to understand the codebase; hosting complexity

---

### Option D — Claude API-Powered CRM

Use the Anthropic Claude API to add AI natively:
- **Smart interaction summarizer** — paste a long email thread, get a 2-line summary logged
- **Auto-tagging** — Claude reads a note and suggests tags
- **Draft follow-up emails** — one click to draft an email based on last interaction history
- **Search by meaning** — "find customers I talked to about catering in December" (semantic search)

Can be layered on top of Option A or Option B.

---

## Recommended MVP Path

1. **Week 1–2:** Build with Option A (Next.js + Supabase)
   - Customer CRUD with all contact fields
   - Interaction log (manual entry, all types)
   - Basic search

2. **Week 3:** Polish
   - Dashboard with follow-ups + cold contacts
   - CSV import/export
   - Mobile-responsive design

3. **Phase 2:** Add Claude API features for AI-assisted logging + email drafting

---

## Database Schema (simplified)

```
customers
  id, first_name, last_name, email, phone, company, address, tags[], notes, created_at

interactions
  id, customer_id, type (email|call|meeting|text|other), direction (inbound|outbound),
  subject, body, outcome, occurred_at, created_at

reminders
  id, customer_id, interaction_id (optional), due_at, note, completed

users
  id, email, name, role
```

---

## Estimated Costs (Option A, solo operator)

| Service | Free Tier | Paid |
|---|---|---|
| Vercel (hosting) | Free | $20/mo |
| Supabase (DB + Auth) | Free (500MB) | $25/mo |
| Domain | — | ~$12/yr |
| **Total MVP** | **$0** | **~$45/mo** |

---

*Built for LA small biz owners who just want to run their business — not manage software.*
