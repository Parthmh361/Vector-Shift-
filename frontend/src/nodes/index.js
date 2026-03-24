import { nodeConfigs } from './nodeConfigs';
import { InputNode } from './inputNode';
import { LLMNode } from './llmNode';
import { OutputNode } from './outputNode';
import { TextNode } from './textNode';
import { APIRequestNode } from './apiRequestNode';
import { FilterNode } from './filterNode';
import { MathNode } from './mathNode';
import { DelayNode } from './delayNode';
import { MergeNode } from './mergeNode';

export const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  apiRequest: APIRequestNode,
  filter: FilterNode,
  math: MathNode,
  delay: DelayNode,
  merge: MergeNode,
};

export const toolbarNodes = Object.values(nodeConfigs).map((config) => ({
  type: config.type,
  label: config.label,
}));

export const getInitialNodeData = (type, nodeID) => {
  const config = nodeConfigs[type];
  const initialData = {
    id: nodeID,
    nodeType: type,
  };

  if (!config?.fields) {
    return initialData;
  }

  config.fields.forEach((field) => {
    if (typeof field.defaultValue === 'function') {
      initialData[field.key] = field.defaultValue({ id: nodeID, data: initialData });
      return;
    }

    if (field.defaultValue !== undefined) {
      initialData[field.key] = field.defaultValue;
    }
  });

  return initialData;
};
