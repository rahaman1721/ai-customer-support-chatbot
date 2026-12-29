import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();

describe('chatbot server & FAQ configuration', () => {
  it('validates faq.json structure and support metadata', () => {
    const faq = JSON.parse(fs.readFileSync(path.join(root, 'faq.json'), 'utf8'));
    assert.ok(typeof faq.company === 'string' && faq.company.length > 0);
    assert.ok(typeof faq.supportEmail === 'string' && faq.supportEmail.includes('@'));
    assert.ok(Array.isArray(faq.faqs) && faq.faqs.length > 0);
    for (const item of faq.faqs) {
      assert.ok(typeof item.q === 'string' && item.q.trim().length > 0);
      assert.ok(typeof item.a === 'string' && item.a.trim().length > 0);
    }
  });

  it('passes node syntax check and keeps GROQ_API_KEY out of client bundle source', () => {
    execFileSync(process.execPath, ['--check', path.join(root, 'server.js')]);
    const srcFiles = fs.readdirSync(path.join(root, 'src'), { recursive: true });
    for (const rel of srcFiles) {
      const full = path.join(root, 'src', String(rel));
      if (!fs.statSync(full).isFile()) continue;
      const body = fs.readFileSync(full, 'utf8');
      assert.equal(body.includes('GROQ_API_KEY'), false, `Client source must not reference GROQ_API_KEY: ${rel}`);
    }
  });

  it('enforces safe static path containment and malformed URI handling in server.js', () => {
    const serverSrc = fs.readFileSync(path.join(root, 'server.js'), 'utf8');
    assert.ok(serverSrc.includes('DIST + path.sep'));
    assert.ok(serverSrc.includes('X-Content-Type-Options'));
    assert.ok(serverSrc.includes('Malformed URL'));
  });
});
