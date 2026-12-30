export function matchFaqCandidate(question, faqs) {
  const tokens = new Set(
    String(question ?? '')
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 3),
  );
  if (tokens.size === 0 || !Array.isArray(faqs)) return null;

  let best = null;
  let bestScore = 0;

  for (const item of faqs) {
    const qTokens = new Set(
      `${item.q ?? ''} ${item.a ?? ''}`
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((w) => w.length >= 3),
    );
    let hits = 0;
    for (const t of tokens) {
      if (qTokens.has(t)) hits += 1;
    }
    const score = hits / Math.max(1, tokens.size);
    if (score > bestScore) {
      bestScore = score;
      best = { faq: item, confidence: Number(score.toFixed(2)) };
    }
  }

  return best && best.confidence >= 0.3 ? best : null;
}
