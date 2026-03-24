import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { Position, useUpdateNodeInternals } from 'reactflow';
import { BaseNode } from './baseNode';
import { nodeConfigs } from './nodeConfigs';
import { useStore } from '../store';
import { useVariableParser } from './hooks/useVariableParser';

// ---------------------------------------------------------------------------
// Auto-resize helpers
// ---------------------------------------------------------------------------

/**
 * Syncs the textarea height to its content (no scrollbar, no flickering).
 * Resets to "auto" first so the height can shrink when text is deleted.
 */
const syncHeight = (textarea) => {
  if (!textarea) return;
  textarea.style.height = 'auto';
  textarea.style.height = `${Math.max(80, textarea.scrollHeight)}px`;
};

// ---------------------------------------------------------------------------
// TextNode
// ---------------------------------------------------------------------------

export const TextNode = ({ id, data, selected }) => {
  const config = nodeConfigs.text;
  const updateNodeField   = useStore((s) => s.updateNodeField);
  const syncNodeTargetHandles = useStore((s) => s.syncNodeTargetHandles);
  const isCycleNode       = useStore((s) => s.cycleNodeIds.includes(id));
  const updateNodeInternals = useUpdateNodeInternals();

  const textareaRef = useRef(null);
  const text = data?.text ?? config.fields?.[0]?.defaultValue ?? '{{input}}';

  // ── Variable parsing ──────────────────────────────────────────────────────
  // useVariableParser handles ALL edge cases (spaces, invalid names, dupes).
  const { entries } = useVariableParser(text);

  // ── Handle descriptors for BaseNode ──────────────────────────────────────
  const variableHandles = useMemo(
    () =>
      entries.map(({ variableName, top }) => ({
        id: `${id}-${variableName}`,  // unique per node+variable
        type: 'target',
        position: Position.Left,
        useRawId: true,
        className: 'vs-variable-handle',
        style: { top },
      })),
    [id, entries]
  );

  const variableHandleLabels = useMemo(
    () =>
      entries.map(({ variableName, top }) => ({
        id: `${id}-${variableName}`,
        text: variableName,
        top,
      })),
    [id, entries]
  );

  const handles = useMemo(
    () => [
      ...variableHandles,
      { id: 'output', type: 'source', position: Position.Right },
    ],
    [variableHandles]
  );

  // ── Keep React Flow internals in sync whenever handles change ─────────────
  useEffect(() => {
    updateNodeInternals(id);
  }, [id, updateNodeInternals, variableHandles]);

  // ── Prune edges whose target handle no longer exists ─────────────────────
  useEffect(() => {
    syncNodeTargetHandles(
      id,
      variableHandles.map((h) => h.id)
    );
  }, [id, syncNodeTargetHandles, variableHandles]);

  // ── Textarea height: sync on every text change + on first mount ───────────
  useLayoutEffect(() => {
    syncHeight(textareaRef.current);
  }, [text]);

  // ── Event handlers ────────────────────────────────────────────────────────
  const onTextChange = (e) => {
    updateNodeField(id, 'text', e.target.value);
    // Height is handled by the useLayoutEffect above (runs after state update).
    // We still call syncHeight here for instant visual feedback while typing.
    syncHeight(e.target);
  };

  // ── Render ────────────────────────────────────────────────────────────────
  const renderTextContent = () => (
    <div className="vs-text-content">
      {/*
        Mirror <pre> drives the node width.
        It renders the same text (plus a non-breaking space so an empty/
        last-line doesn't collapse to zero) and is invisible but takes up
        layout space. The textarea overlays it, filling 100% of the width.
        This is identical to the technique used by Notion and CodeMirror.
      */}
      <pre className="vs-text-mirror" aria-hidden="true">
        {text + '\u00A0'}
      </pre>

      <label className="vs-node-label">
        <span className="vs-node-label-text">Text</span>
        <textarea
          ref={textareaRef}
          className="vs-node-textarea vs-text-textarea"
          value={text}
          onChange={onTextChange}
          placeholder="Type text… use {{variable}} for dynamic inputs"
          spellCheck={false}
        />
      </label>
    </div>
  );

  return (
    <BaseNode
      id={id}
      data={data}
      selected={selected}
      label={config.label}
      description={config.description}
      fields={[]}
      handles={handles}
      handleLabels={variableHandleLabels}
      icon={config.icon}
      accent={config.accent}
      accentSoft={config.accentSoft}
      isCycleNode={isCycleNode}
      renderContent={renderTextContent}
    />
  );
};
