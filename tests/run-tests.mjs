import { triageEmail } from "../src/triage-core.mjs";

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const recruiting = triageEmail({
  sender: "recruiter@example.com",
  subject: "Interview availability",
  body: "Can you send your availability and GitHub link for the next interview?"
});

assert(recruiting.category === "Recruiting", "Expected recruiting category");
assert(recruiting.actions.length >= 2, "Expected multiple action items");
assert(recruiting.reply.includes("opportunity"), "Expected recruiting reply");

const billing = triageEmail({
  sender: "customer@example.com",
  subject: "Urgent refund request",
  body: "I need a refund today because I was charged twice."
});

assert(billing.category === "Billing", "Expected billing category");
assert(billing.urgency === "High", "Expected high urgency");
assert(billing.trackerRow.includes("Billing"), "Expected tracker row category");

console.log("All tests passed.");
