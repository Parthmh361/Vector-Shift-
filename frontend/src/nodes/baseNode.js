import { useLayoutEffect, useRef } from 'react';
import { Handle } from 'reactflow';
import { useStore } from '../store';
import './baseNode.css';

const AutoResizeTextarea = ({ value, onChange, minRows = 2, placeholder }) => {
  const textareaRef = useRef(null);

  useLayoutEffect(() => {
    const textarea = textareaRef.current;

    if (!textarea) {
      return;
    }

    // Reset before measuring so height can shrink and grow with content.
    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [value]);

  return (
    <textarea
      ref={textareaRef}
      value={value}
      onChange={onChange}
      rows={minRows}
      placeholder={placeholder}
      className="vs-node-textarea"
    />
  );
};

const getDefaultValue = (field, id, data) => {
  if (typeof field.defaultValue === 'function') {
    return field.defaultValue({ id, data });
  }

  return field.defaultValue;
};

const renderField = (field, value, onChange) => {
  if (field.type === 'select') {
    return (
      <select value={value} onChange={onChange}>
        {(field.options || []).map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  }

  if (field.type === 'textarea') {
    return (
      <AutoResizeTextarea
        value={value}
        onChange={onChange}
        minRows={field.minRows || 2}
        placeholder={field.placeholder}
      />
    );
  }

  return <input type={field.type || 'text'} value={value} onChange={onChange} />;
};

export const BaseNode = ({
  id,
  data,
  selected,
  label,
  description,
  fields = [],
  handles = [],
  handleLabels = [],
  icon,
  accent,
  accentSoft,
  renderContent,
  isCycleNode = false,
}) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const onFieldChange = (field) => (event) => {
    updateNodeField(id, field.key, event.target.value);
  };

  return (
    <div
      className={[
        'vs-node',
        selected ? 'vs-node-selected' : '',
        isCycleNode ? 'vs-node-cycle' : '',
      ].filter(Boolean).join(' ')}
      style={{
        '--vs-accent': accent || '#6366f1',
        '--vs-accent-soft': accentSoft || '#eef2ff',
      }}
    >
      {handles.map((handle) => (
        <Handle
          key={`${id}-${handle.id}`}
          type={handle.type}
          position={handle.position}
          id={handle.useRawId ? handle.id : `${id}-${handle.id}`}
          className={`vs-node-handle ${handle.className || ''}`.trim()}
          style={handle.style}
        >
          {handle.content || null}
        </Handle>
      ))}

      {handleLabels.map((handleLabel) => (
        <span
          key={`${id}-label-${handleLabel.id}`}
          className="vs-node-handle-label"
          style={{ top: handleLabel.top }}
          title={handleLabel.text}
        >
          {handleLabel.text}
        </span>
      ))}

      <div className="vs-node-header">
        <div className="vs-node-title-wrap">
          <span className="vs-node-type-icon" aria-hidden="true">{icon || 'N'}</span>
          <span className="vs-node-title">{label}</span>
        </div>
        <button className="vs-node-settings" type="button" aria-label="Node settings" tabIndex={-1}>
          <span aria-hidden="true" className="vs-node-settings-dot">i</span>
        </button>
      </div>

      <div className="vs-node-body">
        {description ? <span className="vs-node-description">{description}</span> : null}

        {typeof renderContent === 'function'
          ? renderContent({ id, data, onFieldChange })
          : fields.map((field) => {
            const defaultValue = getDefaultValue(field, id, data);
            const value = data?.[field.key] ?? defaultValue ?? '';

            return (
              <label key={field.key} className="vs-node-label">
                <span className="vs-node-label-text">{field.label}</span>
                {renderField(field, value, onFieldChange(field))}
              </label>
            );
          })}
      </div>
    </div>
  );
};
