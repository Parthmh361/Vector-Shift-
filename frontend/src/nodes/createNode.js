import { useStore } from '../store';
import { BaseNode } from './baseNode';

export const createNode = (config) => {
  const NodeComponent = ({ id, data, selected }) => {
    const isCycleNode = useStore((state) => state.cycleNodeIds.includes(id));

    return (
      <BaseNode
        id={id}
        data={data}
        selected={selected}
        label={config.label}
        description={config.description}
        fields={config.fields}
        handles={config.handles}
        icon={config.icon}
        accent={config.accent}
        accentSoft={config.accentSoft}
        isCycleNode={isCycleNode}
      />
    );
  };
  NodeComponent.displayName = `${config.label.replace(/\s+/g, '')}Node`;

  return NodeComponent;
};
