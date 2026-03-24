import { useMemo } from 'react';

// Matches {{anything}} — we then validate the inner token ourselves.
const VARIABLE_PATTERN = /\{\{([^{}]+)\}\}/g;

// Valid JS identifiers: start with letter/_/$, then alphanumeric/_/$
const VALID_JS_IDENTIFIER = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

/**
 * Parses {{variable}} tokens from `text`.
 *
 * Returns a stable object:
 *   { variables: string[], entries: { variableName: string, top: string }[] }
 *
 * Edge-case guarantees:
 *   - {{ spaced }}   → trimmed, valid  → "spaced"
 *   - {{123abc}}     → invalid start   → ignored
 *   - {{}}           → empty after trim → ignored
 *   - {{incomplete   → no closing }}   → ignored
 *   - Duplicates     → deduplicated
 */
export const useVariableParser = (text) => {
  return useMemo(() => {
    const variables = [];

    if (text) {
      const seen = new Set();

      for (const match of text.matchAll(VARIABLE_PATTERN)) {
        const variableName = (match[1] ?? '').trim();

        if (!variableName || !VALID_JS_IDENTIFIER.test(variableName)) {
          continue;
        }

        if (!seen.has(variableName)) {
          seen.add(variableName);
          variables.push(variableName);
        }
      }
    }

    // Evenly space handles vertically within the node height.
    const count = variables.length;
    const entries = variables.map((variableName, index) => ({
      variableName,
      top: `${((index + 1) / (count + 1)) * 100}%`,
    }));

    return { variables, entries };
  }, [text]);
};
