# OpenClaw Interactive Architecture Visualizer

A highly interactive React + TypeScript simulator that helps users understand:

1. OpenClaw static architecture (modules and dependencies)
2. OpenClaw dynamic runtime behavior (step-by-step request execution)

This project is designed as an exploratory simulator, not a static diagram.

## Core Experience

- Choose or type a request
- Start simulation and watch the architecture react in sequence
- Inspect any module while runtime progresses
- Pause, continue, step forward/backward, replay, and reset
- Compare different request scenarios and execution paths

## Implemented Features

- Interactive architecture graph (node-edge visualization)
- Module inspector panel (right side)
- Timeline + execution logs panel (bottom)
- Playback controls:
  - start
  - play/pause
  - next/previous
  - replay
  - reset
  - speed control
- Runtime state legend:
  - idle
  - activated
  - processing
  - calling dependency
  - waiting
  - success
  - failed
- Data/control/state flow highlighting per step
- Request trace path visualization
- Scenario path comparison

## Included Scenarios

- Simple question answering request
- Tool-using request
- Multi-step planning request
- Failure and retry scenario

## Architecture Modules Modeled

- request intake
- task parser
- orchestrator
- planner
- memory/context manager
- model/reasoning engine
- tool execution layer
- guardrails/policy layer
- state/session manager
- response composer
- monitoring/logging/trace layer

Each module includes:
- module name
- purpose
- inputs
- outputs
- upstream/downstream dependencies
- runtime status
- failure points

## Tech Stack

- React 18
- TypeScript
- Vite
- React Flow

## Project Structure

- `src/data/modules.ts` - architecture metadata and edges
- `src/data/scenarios.ts` - scenario workflow steps and events
- `src/engine/simulator.ts` - simulation engine and timeline snapshot generation
- `src/components/*` - graph, inspector, controls, timeline, legend, comparison UI
- `src/App.tsx` - app state orchestration and layout composition

## Local Run

### Standard

```bash
npm install
npm run dev
npm run build
```

### This Environment (no system Node required)

```bash
.\npmw.cmd install
.\npmw.cmd run dev
.\npmw.cmd run build
```

## Production Build Output

Build artifacts are emitted to `dist/`.

## Next Integration Steps

- Connect scenario engine to real backend trace/events
- Stream runtime updates via WebSocket/SSE
- Persist and share simulation sessions
- Add scenario authoring UI
- Add API adapter for real OpenClaw services
