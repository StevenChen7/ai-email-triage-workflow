# AI Email Triage Workflow

A practical AI automation project for inbox triage. The app classifies an email, extracts action items, drafts a response, assigns urgency, and creates a follow-up tracker row.

This MVP runs in the browser and uses deterministic rules so it works without API keys. It is designed to demonstrate workflow automation thinking for AI Operations, AI Automation, and implementation roles.

## Demo

Open `index.html` in a browser.

## What It Does

- Classifies email type: sales, support, recruiting, billing, meeting, or general
- Assigns urgency and response deadline
- Extracts action items
- Drafts a suggested reply
- Creates a tracker row for follow-up

## Why This Project Matters

Email triage is a common business workflow where AI can reduce manual sorting and missed follow-ups. The important product idea is not full automation; it is AI-assisted drafting with human review before sending.

## Workflow

```text
Incoming Email
      |
      v
Intent Classification
      |
      v
Urgency + Action Extraction
      |
      v
Draft Reply
      |
      v
Follow-up Tracker
```

## Role Relevance

- AI Automation Specialist
- AI Operations Specialist
- AI Workflow Builder
- Implementation Specialist
- Customer Success AI Specialist
- Product Operations Analyst

## Future Improvements

- Connect Gmail API
- Save tasks to Notion or Google Sheets
- Add n8n/Zapier webhook automation
- Add LLM structured outputs
- Add approval workflow before sending replies
