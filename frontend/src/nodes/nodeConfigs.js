import { Position } from 'reactflow';
import {
  RiDownloadLine,
  RiUploadLine,
  RiRobot2Line,
  RiFileTextLine,
  RiExchangeLine,
  RiFilterLine,
  RiCalculatorLine,
  RiTimeLine,
  RiMergeCellsHorizontal,
} from 'react-icons/ri';

// Map type → icon component (used in toolbar cards AND node headers)
export const nodeIcons = {
  customInput:  RiDownloadLine,
  customOutput: RiUploadLine,
  llm:          RiRobot2Line,
  text:         RiFileTextLine,
  apiRequest:   RiExchangeLine,
  filter:       RiFilterLine,
  math:         RiCalculatorLine,
  delay:        RiTimeLine,
  merge:        RiMergeCellsHorizontal,
};

export const nodeConfigs = {
  customInput: {
    type: 'customInput',
    label: 'Input',
    icon: 'I',
    accent: '#2563eb',
    accentSoft: '#dbeafe',
    description: 'Pipeline entry point',
    fields: [
      {
        key: 'inputName',
        label: 'Name',
        type: 'text',
        defaultValue: ({ id }) => id.replace('customInput-', 'input_'),
      },
      {
        key: 'inputType',
        label: 'Type',
        type: 'select',
        defaultValue: 'Text',
        options: [
          { label: 'Text', value: 'Text' },
          { label: 'File', value: 'File' },
        ],
      },
    ],
    handles: [
      { type: 'source', position: Position.Right, id: 'value' },
    ],
  },
  llm: {
    type: 'llm',
    label: 'LLM',
    icon: 'L',
    accent: '#7c3aed',
    accentSoft: '#ede9fe',
    description: 'Language model inference',
    handles: [
      { type: 'target', position: Position.Left, id: 'system', style: { top: '33%' } },
      { type: 'target', position: Position.Left, id: 'prompt', style: { top: '66%' } },
      { type: 'source', position: Position.Right, id: 'response' },
    ],
  },
  customOutput: {
    type: 'customOutput',
    label: 'Output',
    icon: 'O',
    accent: '#059669',
    accentSoft: '#d1fae5',
    description: 'Pipeline result / sink',
    fields: [
      {
        key: 'outputName',
        label: 'Name',
        type: 'text',
        defaultValue: ({ id }) => id.replace('customOutput-', 'output_'),
      },
      {
        key: 'outputType',
        label: 'Type',
        type: 'select',
        defaultValue: 'Text',
        options: [
          { label: 'Text', value: 'Text' },
          { label: 'Image', value: 'Image' },
        ],
      },
    ],
    handles: [
      { type: 'target', position: Position.Left, id: 'value' },
    ],
  },
  text: {
    type: 'text',
    label: 'Text',
    icon: 'T',
    accent: '#ea580c',
    accentSoft: '#ffedd5',
    description: 'Static / templated text',
    fields: [
      {
        key: 'text',
        label: 'Text',
        type: 'textarea',
        minRows: 2,
        placeholder: 'Type text with variables like {{name}}',
        defaultValue: '{{input}}',
      },
    ],
    handles: [
      { type: 'source', position: Position.Right, id: 'output' },
    ],
  },
  apiRequest: {
    type: 'apiRequest',
    label: 'API Request',
    icon: 'A',
    accent: '#0d9488',
    accentSoft: '#ccfbf1',
    description: 'HTTP GET / POST / PUT / DELETE',
    fields: [
      {
        key: 'url',
        label: 'URL',
        type: 'text',
        defaultValue: 'https://api.example.com/data',
      },
      {
        key: 'method',
        label: 'Method',
        type: 'select',
        defaultValue: 'GET',
        options: [
          { label: 'GET', value: 'GET' },
          { label: 'POST', value: 'POST' },
          { label: 'PUT', value: 'PUT' },
          { label: 'DELETE', value: 'DELETE' },
        ],
      },
    ],
    handles: [
      { type: 'target', position: Position.Left, id: 'requestBody' },
      { type: 'source', position: Position.Right, id: 'response' },
    ],
  },
  filter: {
    type: 'filter',
    label: 'Filter',
    icon: 'F',
    accent: '#7c2d12',
    accentSoft: '#ffedd5',
    description: 'Pass / fail on a condition',
    fields: [
      {
        key: 'condition',
        label: 'Condition',
        type: 'text',
        defaultValue: 'value > 0',
      },
    ],
    handles: [
      { type: 'target', position: Position.Left, id: 'input' },
      { type: 'source', position: Position.Right, id: 'pass', style: { top: '35%' } },
      { type: 'source', position: Position.Right, id: 'fail', style: { top: '70%' } },
    ],
  },
  math: {
    type: 'math',
    label: 'Math',
    icon: 'M',
    accent: '#4338ca',
    accentSoft: '#e0e7ff',
    description: 'Numeric operations',
    fields: [
      {
        key: 'operation',
        label: 'Operation',
        type: 'select',
        defaultValue: 'add',
        options: [
          { label: 'Add', value: 'add' },
          { label: 'Subtract', value: 'subtract' },
          { label: 'Multiply', value: 'multiply' },
          { label: 'Divide', value: 'divide' },
        ],
      },
    ],
    handles: [
      { type: 'target', position: Position.Left, id: 'a', style: { top: '35%' } },
      { type: 'target', position: Position.Left, id: 'b', style: { top: '70%' } },
      { type: 'source', position: Position.Right, id: 'result' },
    ],
  },
  delay: {
    type: 'delay',
    label: 'Delay',
    icon: 'D',
    accent: '#6d28d9',
    accentSoft: '#ede9fe',
    description: 'Pause execution by N ms',
    fields: [
      {
        key: 'milliseconds',
        label: 'Milliseconds',
        type: 'number',
        defaultValue: 500,
      },
    ],
    handles: [
      { type: 'target', position: Position.Left, id: 'input' },
      { type: 'source', position: Position.Right, id: 'output' },
    ],
  },
  merge: {
    type: 'merge',
    label: 'Merge',
    icon: 'G',
    accent: '#be123c',
    accentSoft: '#ffe4e6',
    description: 'Combine two inputs into one stream.',
    handles: [
      { type: 'target', position: Position.Left, id: 'first', style: { top: '35%' } },
      { type: 'target', position: Position.Left, id: 'second', style: { top: '70%' } },
      { type: 'source', position: Position.Right, id: 'output' },
    ],
  },
};
