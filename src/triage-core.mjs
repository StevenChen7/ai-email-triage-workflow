const CATEGORY_RULES = [
  ["Recruiting", /\b(interview|role|position|resume|recruiter|application|candidate|hiring)\b/i],
  ["Support", /\b(help|issue|problem|bug|error|not working|support|failed)\b/i],
  ["Billing", /\b(invoice|payment|refund|charge|billing|receipt)\b/i],
  ["Meeting", /\b(schedule|calendar|meeting|call|availability|zoom)\b/i],
  ["Sales", /\b(pricing|demo|proposal|contract|customer|lead)\b/i]
];

function textOf(email) {
  return `${email.sender || ""} ${email.subject || ""} ${email.body || ""}`;
}

export function classifyEmail(email) {
  const text = textOf(email);
  const match = CATEGORY_RULES.find(([, pattern]) => pattern.test(text));
  return match ? match[0] : "General";
}

export function estimateUrgency(email) {
  const text = textOf(email);
  if (/\b(urgent|asap|today|immediately|deadline|final notice|failed twice)\b/i.test(text)) {
    return { urgency: "High", deadline: "Today" };
  }
  if (/\b(tomorrow|this week|follow up|next step|interview)\b/i.test(text)) {
    return { urgency: "Medium", deadline: "2 business days" };
  }
  return { urgency: "Low", deadline: "This week" };
}

export function extractActions(email) {
  const actions = [];
  const text = textOf(email);
  if (/\b(interview|availability|schedule|meeting|call)\b/i.test(text)) actions.push("Share availability and confirm meeting details.");
  if (/\b(resume|portfolio|github|linkedin)\b/i.test(text)) actions.push("Attach or confirm relevant profile materials.");
  if (/\b(issue|bug|error|failed|not working)\b/i.test(text)) actions.push("Acknowledge issue and request/confirm diagnostic details.");
  if (/\b(invoice|payment|refund|charge)\b/i.test(text)) actions.push("Review billing context and avoid promising approval without verification.");
  if (/\b(follow up|next step|deadline)\b/i.test(text)) actions.push("Set a follow-up reminder.");
  return actions.length ? actions : ["Review email and decide whether a response is needed."];
}

export function draftReply(email, category, actions) {
  const greeting = "Hi,";
  if (category === "Recruiting") {
    return [
      greeting,
      "",
      "Thank you for reaching out. I appreciate the opportunity and would be happy to discuss the role further.",
      "",
      "I can share my availability and any additional materials needed, including my resume, LinkedIn, GitHub, or project portfolio.",
      "",
      "Best,",
      "Zhuo"
    ].join("\n");
  }
  if (category === "Support") {
    return [
      greeting,
      "",
      "Thanks for flagging this. I understand the issue and would like to help investigate it.",
      "",
      "Could you share any relevant details such as screenshots, error messages, account context, and the steps that led to the issue?",
      "",
      "Best,",
      "Zhuo"
    ].join("\n");
  }
  if (category === "Billing") {
    return [
      greeting,
      "",
      "Thanks for the note. I can help review the billing context, but I would avoid confirming any final outcome until the details are verified.",
      "",
      "Please share the invoice, transaction date, and account information needed for review.",
      "",
      "Best,",
      "Zhuo"
    ].join("\n");
  }
  return [
    greeting,
    "",
    "Thanks for reaching out. I reviewed your note and will follow up on the next steps.",
    "",
    `Action items identified: ${actions.join(" ")}`,
    "",
    "Best,",
    "Zhuo"
  ].join("\n");
}

export function triageEmail(email) {
  const category = classifyEmail(email);
  const { urgency, deadline } = estimateUrgency(email);
  const actions = extractActions(email);
  const reply = draftReply(email, category, actions);
  const trackerRow = [
    new Date().toISOString().slice(0, 10),
    email.sender || "",
    email.subject || "",
    category,
    urgency,
    deadline,
    actions.join(" | "),
    "Needs human review before sending"
  ].map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",");

  return { category, urgency, deadline, actions, reply, trackerRow };
}
