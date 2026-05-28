import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const repoRoot = fileURLToPath(new URL('../../..', import.meta.url));
const tokenMapSkill = readFileSync(
  `${repoRoot}/plugins/_official/atoms/token-map/SKILL.md`,
  'utf8',
);

describe('official token-map prompt fragment', () => {
  it('requires semantic inference for anonymous Figma tokens', () => {
    expect(tokenMapSkill).toContain('## Semantic token inference');
    expect(tokenMapSkill).toContain('color-3');
    expect(tokenMapSkill).toContain('Node path, component name');
    expect(tokenMapSkill).toContain('focus-ring');
    expect(tokenMapSkill).toContain('ambiguous-semantic-role');
  });
});
