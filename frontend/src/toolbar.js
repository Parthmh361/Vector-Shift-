// toolbar.js

import { DraggableNode } from './draggableNode';
import { nodeConfigs } from './nodes/nodeConfigs';
import './toolbar.css';

export const PipelineToolbar = () => {
  return (
    <div className="toolbar">
      <div className="toolbar-inner">
        {Object.values(nodeConfigs).map((node) => (
          <DraggableNode
            key={node.type}
            type={node.type}
            label={node.label}
            accent={node.accent}
            accentSoft={node.accentSoft}
          />
        ))}
      </div>
    </div>
  );
};
