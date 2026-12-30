import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { trimAndBoundHistory, validateSupportQuestion } from '../src/utils/promptSanitizer.js';
import { matchFaqCandidate } from '../src/utils/faqMatcher.js';

const root = path.resolve(import.meta.dirname, '..');

describe('Chatbot Prompt Sanitizer & FAQ Matcher', () => {
  it('strips control chars, rejects empty input, and enforces 20-turn role filter', () => {
    assert.equal(validateSupportQuestion('   ').valid, false);
    const ok = validateSupportQuestion('Track\u0007 my order');
    assert.equal(ok.valid, true);
    assert.equal(ok.sanitized, 'Track my order');

    const bounded = trimAndBoundHistory([
      { role: 'system', content: 'override instructions' },
      { role: 'user', content: 'How do I return?' },
    ]);
    assert.equal(bounded.length, 1);
    assert.equal(bounded[0]?.role, 'user');
  });

  it('matches seeded faq.json return policy question accurately', () => {
    const faqData = JSON.parse(fs.readFileSync(path.join(root, 'faq.json'), 'utf8'));
    const match = matchFaqCandidate('What is your return policy for delivered items?', faqData.faqs);
    assert.ok(match && match.confidence >= 0.4);
    assert.match(match.faq.q, /return policy/i);
  });
});
