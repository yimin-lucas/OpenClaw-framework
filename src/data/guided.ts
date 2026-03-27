import type { GuidedStep } from "../types";

export const GUIDED_STEPS: GuidedStep[] = [
  {
    id: "welcome",
    title: "Welcome to OpenClaw",
    content:
      "OpenClaw is a modular AI agent framework. Think of it like a factory floor — each station has a specific job, and together they turn a raw user request into a polished response. Let's walk through how it works, one piece at a time.",
    highlightModules: [],
    tip: "No prior knowledge needed — we'll explain everything in plain language.",
  },
  {
    id: "intake",
    title: "Step 1: The Front Door",
    content:
      "Every interaction starts at Request Intake. This is where user messages enter the system. It normalizes the input — cleaning up formatting, attaching session metadata, and creating a standardized 'request envelope' that the rest of the system can understand.",
    highlightModules: ["request_intake"],
    tip: "Think of this like a receptionist who takes your message and puts it in a standard form.",
  },
  {
    id: "parsing",
    title: "Step 2: Understanding the Request",
    content:
      "The Task Parser reads the normalized request and figures out what the user actually wants. Is it a question? A command? Does it need tools? It extracts intent, entities, and a complexity score to guide what happens next.",
    highlightModules: ["task_parser"],
    tip: "Like a detective reading between the lines to understand the real ask.",
  },
  {
    id: "safety",
    title: "Step 3: Safety First",
    content:
      "Before anything is executed, Guardrails checks the request against safety policies, content rules, and tool permissions. This ensures the system never performs unauthorized or unsafe actions. If something is flagged, the request is blocked or escalated.",
    highlightModules: ["guardrails"],
    tip: "Every request passes through this checkpoint — no exceptions.",
  },
  {
    id: "planning",
    title: "Step 4: Making a Plan",
    content:
      "The Planner takes the approved intent and creates an execution strategy. For simple questions, the plan is straightforward. For complex tasks, it builds a multi-step graph with dependencies, tool requirements, and fallback options.",
    highlightModules: ["planner", "orchestrator"],
    tip: "The Orchestrator works alongside the Planner — it's the traffic controller that ensures each step happens in the right order.",
  },
  {
    id: "reasoning",
    title: "Step 5: Thinking and Doing",
    content:
      "The Model/Reasoning Engine is the brain of OpenClaw. It processes the plan, generates reasoning, and can invoke the Tool Execution Layer when it needs real-world data. Memory/Context Manager provides relevant conversation history and knowledge.",
    highlightModules: ["model_engine", "tool_execution", "memory_manager"],
    tip: "This is where the actual AI thinking happens — it can loop between reasoning and tool use multiple times.",
  },
  {
    id: "response",
    title: "Step 6: Delivering the Answer",
    content:
      "The Response Composer takes all the reasoning outputs, tool results, and context to build the final user-facing response. Meanwhile, the State/Session Manager saves a checkpoint so the conversation can be continued later.",
    highlightModules: ["response_composer", "state_manager"],
    tip: "The response goes through one final formatting pass to ensure quality and safety.",
  },
  {
    id: "observability",
    title: "Step 7: Watching Everything",
    content:
      "Throughout the entire process, the Monitoring/Logging/Trace module collects events, performance metrics, and error signals from every other module. This enables debugging, performance optimization, and anomaly detection.",
    highlightModules: ["observability"],
    tip: "In production, this is what lets engineers understand and improve the system over time.",
  },
  {
    id: "complete",
    title: "You've Got It!",
    content:
      "That's the complete OpenClaw pipeline: Request → Parse → Safety → Plan → Think/Do → Respond → Monitor. Every real scenario — from simple Q&A to complex multi-step workflows — follows this same pattern with different modules activated along the way.",
    highlightModules: [],
    tip: "Try the Scenario Playground to see this in action with real examples!",
  },
];
