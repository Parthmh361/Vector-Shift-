// store.js

import { create } from "zustand";
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    MarkerType,
  } from 'reactflow';

export const useStore = create((set, get) => ({
    cycleNodeIds: [],
    nodes: [],
    edges: [],
    getNodeID: (type) => {
        const newIDs = {...get().nodeIDs};
        if (newIDs[type] === undefined) {
            newIDs[type] = 0;
        }
        newIDs[type] += 1;
        set({nodeIDs: newIDs});
        return `${type}-${newIDs[type]}`;
    },
    addNode: (node) => {
        set({
            nodes: [...get().nodes, node]
        });
    },
    onNodesChange: (changes) => {
      set({
        nodes: applyNodeChanges(changes, get().nodes),
      });
    },
    onEdgesChange: (changes) => {
      set({
        edges: applyEdgeChanges(changes, get().edges),
      });
    },
    setCycleNodeIds: (ids) => set({ cycleNodeIds: ids }),
    deleteNode: (nodeId) => {
      set({
        nodes: get().nodes.filter((node) => node.id !== nodeId),
        edges: get().edges.filter(
          (edge) => edge.source !== nodeId && edge.target !== nodeId
        ),
        cycleNodeIds: get().cycleNodeIds.filter((id) => id !== nodeId),
      });
    },
    onConnect: (connection) => {
      set({
        edges: addEdge({
          ...connection,
          type: 'custom',
          animated: true,
          markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' },
        }, get().edges),
      });
    },
    syncNodeTargetHandles: (nodeId, validHandleIds) => {
      const validHandleSet = new Set(validHandleIds);

      set({
        edges: get().edges.filter((edge) => {
          if (edge.target !== nodeId) {
            return true;
          }

          if (!edge.targetHandle) {
            return true;
          }

          if (!edge.targetHandle.startsWith(`${nodeId}-`)) {
            return true;
          }

          return validHandleSet.has(edge.targetHandle);
        }),
      });
    },
    updateNodeField: (nodeId, fieldName, fieldValue) => {
      set({
        nodes: get().nodes.map((node) => {
          if (node.id !== nodeId) {
            return node;
          }

          return {
            ...node,
            data: { ...node.data, [fieldName]: fieldValue },
          };
        }),
      });
    },
  }));
