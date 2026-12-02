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

### 1. Contact channels — email only for now (Decided at kickoff)
- The site will show **email** (`islandalchemisthk@gmail.com`) as the only contact method, including tap-to-email buttons.
- **WhatsApp was considered and deliberately left out for now.** The user may add a WhatsApp button in the future, so we'll design so a WhatsApp button can be slotted in easily later (e.g., in the contact card, footer, and cart success message).

---

## Open Questions

- Which payment methods should the "How to Buy" and FAQ pages mention (e.g., bank transfer, PayMe, cash on delivery)?
- Are there social media pages (Instagram, Facebook) to link from the site?
- How will new items be added to the catalog over time, and who does it?
- Where will this site actually live — does it replace the current demo site on this project's hosting?
