// draggableNode.js
// Card design mirrors the node cards: white bg, rounded corners,
// subtle shadow, accent-colored icon, clean typography.

import { nodeIcons } from './nodes/nodeConfigs';
import './draggableNode.css';

export const DraggableNode = ({ type, label, accent, accentSoft }) => {
  const IconComponent = nodeIcons[type];

  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData(
      'application/reactflow',
      JSON.stringify({ nodeType })
    );
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="dn-card"
      style={{
        '--dn-accent': accent || '#6366f1',
        '--dn-accent-soft': accentSoft || '#eef2ff',
      }}
      draggable
      onDragStart={(e) => onDragStart(e, type)}
      onDragEnd={(e) => (e.currentTarget.style.opacity = '1')}
    >
      {/* Accent icon — same shape as node header icon */}
      <span className="dn-icon">
        {IconComponent
          ? <IconComponent size={15} />
          : <span style={{ fontSize: 12, fontWeight: 700 }}>{label[0]}</span>
        }
      </span>

      {/* Label only */}
      <div className="dn-text">
        <span className="dn-label">{label}</span>
      </div>

      {/* Subtle drag affordance */}
      <span className="dn-grip" aria-hidden>⠿</span>
    </div>
  );
};
