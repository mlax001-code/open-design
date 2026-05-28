import { DEFAULT_MODEL_OPTION } from './shared.js';
import type { RuntimeAgentDef } from '../types.js';

export const antigravityAgentDef = {
  id: 'antigravity',
  name: 'Antigravity',
  bin: 'agy',
  versionArgs: ['--version'],
  fallbackModels: [DEFAULT_MODEL_OPTION],
  buildArgs: (_prompt, _imagePaths, _extra = [], _options = {}) => {
    return ['chat', '-'];
  },
  promptViaStdin: true,
  streamFormat: 'plain',
  // agy 1.107.0: `agy chat -` reads the prompt from stdin but only emits a
  // stdin-file notice on stdout — the actual model answer never reaches OD.
  // Upstream issues #76 (non-TTY mode) and #119 (--output-format stream-json)
  // track the headless stdout contract. Until one lands, mark disabled so the
  // adapter cannot produce a spurious-success run showing the notice as the answer.
  disabled: true,
  installUrl: 'https://antigravity.google/cli',
  docsUrl: 'https://antigravity.google/docs/cli-overview',
} satisfies RuntimeAgentDef;
