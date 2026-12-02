# Island Alchemist — Project Context (Plain-English Notes)

*What this website is, who it's for, and all the decisions we've made — kept in everyday language. Technical terms are shown in brackets when useful.*

---

## The Business

- **Name:** Island Alchemist
- **Website address (domain):** `islandalchemisthk.com`
- **What it sells:** Second-hand (pre-loved) children's clothing and items, based in Hong Kong
- **Who it's for:** Parents and caregivers in Hong Kong who want good-quality kids' things at affordable prices, in a sustainable way
- **Email:** `islandalchemisthk@gmail.com`
- **Tagline:** *"Little things to make a Change"*
- **Big selling point:** **Free shipping for orders over HK$200**

## The Full Specification

The detailed website specification lives at
`.pi-web/uploads/island_alchemist_website_specification.md`.
Everything in this file either summarises it or records new decisions made during our discussions.

## Key Ideas (Translated from Plain English)

| What we say | What it means for building the site |
|---|---|
| "Inquiry cart" | A wish-list parents fill while browsing (like a basket, but instead of paying online, they send you a request) |
| "Send the inquiry" | A form in the cart that emails you the list of items they want |
| "Free shipping progress bar" | A little meter that shows how much more they need to spend to hit HK$200 |
| "Condition grade" | Labels like *Like New*, *Gently Used*, *Play Condition* so parents know what to expect |
| "Bilingual toggle" | A switch that turns the whole site between English and Traditional Chinese (繁中) |
| "Static site" | A website with no logins or databases — simple, fast, cheap to run |

## Decisions We've Made

### 1. Payment methods (Decided at kickoff)
- After a parent sends their inquiry list, they can pay by:
  - **Bank transfer**
  - **PayMe**
  - **FPS** (Faster Payment System)
- This must be written on the **How to Buy** page (Step 4: Confirm & Receive) and the **Shipping & FAQ** section, so parents know payment happens *after* the inquiry — no online payment on the site itself.

### 5. Order submission — email for now (Decided)
- The inquiry cart's order form **opens the parent's email app** with the full itemized list pre-written, addressed to islandalchemisthk@gmail.com. No form service account needed.
- Future upgrade (optional): connect a free service like **Formspree** so orders arrive as emails even without the parent opening their mail app, and to avoid long emails being truncated in some mail apps.

### 4. Domain name (Decided)
- The user **already owns `islandalchemisthk.com`** and wants it connected to the site.
- Goal: visitors typing the domain see the live site instead of the temporary `dim-siu-2.vercel.app` address.
- Action: connect the domain through Vercel and point the domain's DNS settings at Vercel (needs one step in the place where the domain was bought).

### 3. No social media links (Decided)
- The site will **not** link to Instagram/Facebook — none exist for now. Social links can be added later without redesigning anything.

### 2. Contact channels — email only for now (Decided at kickoff)
- The site will show **email** (`islandalchemisthk@gmail.com`) as the only contact method, including tap-to-email buttons.
- **WhatsApp was considered and deliberately left out for now.** The user may add a WhatsApp button in the future, so we'll design so a WhatsApp button can be slotted in easily later (e.g., in the contact card, footer, and cart success message).

---

## Build Status

- **First full build of the Island Alchemist site completed:** all six pages (Home, Catalog, About, How to Buy, Shipping & FAQ, Contact), bilingual EN/繁中 toggle, inquiry cart with free-shipping progress bar and HK$ order form, catalog filtering, pastel design per specification, sample placeholder items.
- Item catalog data lives in `js/items.js` — new items get added here over time.
- Real product photos to replace the pastel illustrated placeholders once photography is ready.

---

## Open Questions

- How will new items be added to the catalog over time, and who does it?
- Where will this site actually live — does it replace the current demo site on this project's hosting?
