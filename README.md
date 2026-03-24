# Frontend Technical Assessment - Current Project Guide

## Overview

This repository contains a drag-and-drop pipeline builder frontend with a simple FastAPI backend.

Current status:
- Frontend supports draggable pipeline nodes using React Flow.
- Node architecture has been refactored into a reusable abstraction system.
- Five additional node types were added using the abstraction.
- Backend exposes basic health and parse endpoints.

## Repository Structure

- backend/
  - main.py
- frontend/
  - src/
    - draggableNode.js
    - toolbar.js
    - ui.js
    - store.js
    - nodes/
      - baseNode.js
      - createNode.js
      - nodeConfigs.js
      - index.js
      - inputNode.js
      - outputNode.js
      - llmNode.js
      - textNode.js
      - apiRequestNode.js
      - filterNode.js
      - mathNode.js
      - delayNode.js
      - mergeNode.js

## Setup and Run

### Frontend

1. Open terminal in frontend folder.
2. Install dependencies:
   npm install
3. Run development server:
   npm start
4. Open browser:
   http://localhost:3000

### Backend

1. Open terminal in backend folder.
2. Install dependencies (if not installed):
   pip install fastapi uvicorn
3. Run backend server:
   uvicorn main:app --reload
4. API default URL:
   http://127.0.0.1:8000

## Backend Endpoints

Defined in backend/main.py:
- GET /
  - Response: {"Ping": "Pong"}
- GET /pipelines/parse
  - Current placeholder response: {"status": "parsed"}

## Node Abstraction Refactor

A reusable abstraction was introduced so node creation is configuration-driven instead of manually duplicating JSX/state logic for every new node.

### New Core Abstraction Files

1. frontend/src/nodes/baseNode.js
- Generic node renderer.
- Draws handles from config.
- Renders optional description.
- Renders configurable form fields (text, number, select).
- Updates node data through store updateNodeField.

2. frontend/src/nodes/createNode.js
- Factory function that converts one node config into a React component.

3. frontend/src/nodes/nodeConfigs.js
- Single source of truth for each node type:
  - type
  - label
  - fields
  - handles
  - defaults

4. frontend/src/nodes/index.js
- Central registration point for:
  - React Flow nodeTypes mapping
  - toolbar node list
  - initial node data generation

## Existing Nodes Migrated to Abstraction

These now use createNode + nodeConfigs:
- Input (customInput)
- LLM (llm)
- Output (customOutput)
- Text (text)

## Five Additional Nodes Added

All added through the abstraction system:
1. API Request (apiRequest)
- Fields: URL, Method
- Handles: requestBody input, response output

2. Filter (filter)
- Field: condition
- Handles: input, pass output, fail output

3. Math (math)
- Field: operation (add, subtract, multiply, divide)
- Handles: a input, b input, result output

4. Delay (delay)
- Field: milliseconds
- Handles: input, output

5. Merge (merge)
- Description-only node
- Handles: first input, second input, output

## Wiring Changes Implemented

1. frontend/src/ui.js
- Replaced hardcoded node component imports with nodeTypes from nodes/index.js.
- Replaced inline initial data creation with getInitialNodeData from nodes/index.js.

2. frontend/src/toolbar.js
- Replaced hardcoded draggable buttons with mapped toolbarNodes from nodes/index.js.

## Data and Flow Lifecycle

1. User drags a node from toolbar.
2. draggableNode sets drag payload using event.dataTransfer.
3. ui onDrop reads payload and determines node type.
4. getNodeID creates unique id via Zustand store.
5. getInitialNodeData fills defaults from node config.
6. addNode inserts node into React Flow state.
7. Field edits call updateNodeField and persist in store nodes data.

## Current Benefits of This Refactor

- Faster node development with less boilerplate.
- One place to define node behavior and defaults.
- Consistent look and behavior across all nodes.
- Toolbar and canvas registration stay in sync automatically.
- Existing and new node types are easier to maintain.

## Known Notes

- The frontend previously showed command failures when npm was run from project root. Run npm commands from frontend folder.
- The backend uvicorn command must be:
  uvicorn main:app --reload
  and not:
  uvicorn main: app-reload

## Suggested Next Improvements

1. Add field validation in baseNode (required, min, max, pattern).
2. Add typed schemas for node configs to prevent config mistakes.
3. Add serialization and submit flow to send current graph to backend parse endpoint.
4. Add unit tests for getInitialNodeData and node config integrity.
5. Add custom styling theme for node categories (I/O, transform, control, model).
