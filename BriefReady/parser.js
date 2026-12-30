const VAGUE_TERMS = [
  "asap", "modern", "clean", "fast", "scalable", "user-friendly",
  "nice", "good", "flexible", "seamless", "intuitive", "robust"
];

const NOISE_ONLY = /^(hi|hello|hey|yo|sup|thanks|thank you|ok|okay|k|test|ping)[!. ]*$/i;

function parseBrief(rawText) {
  const text = (rawText || "").trim();
  if (!text) {
    return {
      confirmed: [],
      unclear: ["No brief text provided."],
      missing: [
        "Deliverables / Scope",
        "Timeline / Deadline",
        "Budget / Pricing",
        "Target Users / Roles",
        "Platform / Format"
      ],
      questions: [
        "What exact deliverables are expected, and by what deadline?",
        "Who are the target users and what platforms must be supported?"
      ]
    };
  }

  const sentences = text
    .split(/[\n.!?]+/)
    .map(s => s.trim())
    .filter(Boolean);

  const confirmed = [];
  const unclear = [];
  const foundVague = new Set();
  let scopeSignals = 0;

  for (const s of sentences) {
    if (NOISE_ONLY.test(s)) {
      unclear.push(`${s}  [non-scope / greeting]`);
      continue;
    }

    const lower = s.toLowerCase();
    const hits = VAGUE_TERMS.filter(term =>
      new RegExp(`\\b${term.replace("-", "\\-")}\\b`, "i").test(lower)
    );

    if (hits.length > 0) {
      hits.forEach(h => foundVague.add(h));
      unclear.push(`${s}  [vague: ${hits.join(", ")}]`);
    } else {
      confirmed.push(s);
      scopeSignals++;
    }
  }

  const missing = [];
  if (scopeSignals === 0) missing.push("Deliverables / Scope");
  if (!/\b(budget|inr|usd|\$|€|₹|cost|price)\b/i.test(text)) missing.push("Budget / Pricing");
  if (!/\b(deadline|due|by|week|weeks|month|months|days|q[1-4]|202\d)\b/i.test(text)) missing.push("Timeline / Deadline");
  if (!/\b(user|users|client|admin|customer|audience|persona)\b/i.test(text)) missing.push("Target Users / Roles");
  if (!/\b(web|ios|android|mobile|desktop|api|dashboard|app)\b/i.test(text)) missing.push("Platform / Format");

  const questions = [];
  if (missing.includes("Deliverables / Scope")) {
    questions.push("What exact deliverables or features are expected in v1?");
  }
  if (missing.includes("Timeline / Deadline")) {
    questions.push("What is the hard launch date and are there intermediate milestones?");
  }
  if (missing.includes("Budget / Pricing")) {
    questions.push("What is the budget range or fixed-price cap for v1?");
  }
  if (missing.includes("Target Users / Roles")) {
    questions.push("Which user roles exist (e.g., guest, user, admin) and what are their core actions?");
  }
  if (foundVague.size > 0) {
    questions.push(`How do you measurably define: ${Array.from(foundVague).join(", ")}?`);
  }
  if (questions.length === 0) {
    questions.push("Are there any non-functional requirements (auth, compliance, uptime) not listed above?");
  }

  return { confirmed, unclear, missing, questions };
}