export function validateSupportQuestion(rawText, maxChars = 1000) {
  const cleaned = String(rawText ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
  if (!cleaned) {
    return { valid: false, sanitized: '', reason: 'Question cannot be empty.' };
  }
  if (cleaned.length > maxChars) {
    return { valid: false, sanitized: cleaned.slice(0, maxChars), reason: `Question exceeds ${maxChars} characters.` };
  }
  return { valid: true, sanitized: cleaned, reason: 'ok' };
}

export function trimAndBoundHistory(messages, maxTurns = 20) {
  if (!Array.isArray(messages)) return [];
  return messages
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, 2000),
    }))
    .filter((m) => m.content.length > 0)
    .slice(-maxTurns);
}
