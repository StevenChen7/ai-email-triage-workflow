import { triageEmail } from "./triage-core.mjs";

const sample = {
  sender: "recruiter@example.com",
  subject: "Interview availability for AI Operations role",
  body: "Hi Zhuo, thanks for applying. We'd like to schedule a first interview this week. Could you send your availability and GitHub link?"
};

const fields = {
  sender: document.querySelector("#sender"),
  subject: document.querySelector("#subject"),
  body: document.querySelector("#body")
};

const outputs = {
  category: document.querySelector("#category"),
  urgency: document.querySelector("#urgency"),
  deadline: document.querySelector("#deadline"),
  actions: document.querySelector("#actionsOut"),
  reply: document.querySelector("#reply"),
  tracker: document.querySelector("#tracker")
};

function readInput() {
  return Object.fromEntries(Object.entries(fields).map(([key, field]) => [key, field.value]));
}

function writeInput(data) {
  Object.entries(fields).forEach(([key, field]) => {
    field.value = data[key] || "";
  });
}

function render() {
  const result = triageEmail(readInput());
  outputs.category.textContent = result.category;
  outputs.urgency.textContent = result.urgency;
  outputs.deadline.textContent = result.deadline;
  outputs.actions.textContent = result.actions.join("\n");
  outputs.reply.textContent = result.reply;
  outputs.tracker.textContent = result.trackerRow;
}

function clear() {
  writeInput({});
  outputs.category.textContent = "--";
  outputs.urgency.textContent = "--";
  outputs.deadline.textContent = "--";
  outputs.actions.textContent = "";
  outputs.reply.textContent = "";
  outputs.tracker.textContent = "";
}

document.querySelector("#sample").addEventListener("click", () => {
  writeInput(sample);
  render();
});
document.querySelector("#triage").addEventListener("click", render);
document.querySelector("#clear").addEventListener("click", clear);
