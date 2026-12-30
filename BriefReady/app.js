const SAMPLES = {
  clean: "Build a responsive web dashboard for 500 internal operations managers. Export CSV reports. Launch by March 15, 2027. Budget is $4,000.",
  ambiguous: "Need a modern, fast, user-friendly app ASAP that feels seamless and scalable for our team.",
  incomplete: "Landing page for a coffee brand."
};

const inputEl = document.getElementById("briefInput");
const statusEl = document.getElementById("statusMsg");
const confirmedEl = document.getElementById("confirmedList");
const unclearEl = document.getElementById("unclearList");
const missingEl = document.getElementById("missingList");
const questionsEl = document.getElementById("questionsList");

function renderList(el, items, emptyText) {
  el.innerHTML = "";
  const list = items.length ? items : [emptyText];
  for (const item of list) {
    const li = document.createElement("li");
    li.textContent = item;
    el.appendChild(li);
  }
}

function runParse() {
  const result = parseBrief(inputEl.value);
  renderList(confirmedEl, result.confirmed, "None detected yet.");
  renderList(unclearEl, result.unclear, "No vague phrasing flagged.");
  renderList(missingEl, result.missing, "All core fields mentioned.");
  renderList(questionsEl, result.questions, "No follow-up questions.");
  statusEl.textContent = `Parsed: ${result.confirmed.length} confirmed, ${result.unclear.length} unclear, ${result.missing.length} missing.`;
}

document.getElementById("parseBtn").addEventListener("click", runParse);

document.getElementById("clearBtn").addEventListener("click", () => {
  inputEl.value = "";
  statusEl.textContent = "Cleared.";
  runParse();
});

document.getElementById("copyBtn").addEventListener("click", async () => {
  const items = Array.from(questionsEl.querySelectorAll("li")).map((li, i) => `${i + 1}. ${li.textContent}`);
  if (!items.length) return;
  try {
    await navigator.clipboard.writeText(items.join("\n"));
    statusEl.textContent = "Copied clarification questions to clipboard.";
  } catch {
    statusEl.textContent = "Clipboard blocked — copy manually from the list.";
  }
});

document.querySelectorAll("[data-sample]").forEach(btn => {
  btn.addEventListener("click", () => {
    inputEl.value = SAMPLES[btn.dataset.sample] || "";
    runParse();
  });
});

runParse();