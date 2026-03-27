import type { RequestScenario } from "../types";

export const REQUEST_SCENARIOS: RequestScenario[] = [
  {
    id: "simple_qa",
    name: "Simple Question Answering",
    category: "Direct reasoning",
    difficulty: "simple",
    summary: "Routes a simple request through planning, reasoning, and response composition.",
    longDescription: "This is the simplest path through OpenClaw. A single user question enters the system, gets parsed, passes safety checks, and flows through the reasoning engine to produce a direct answer. No tools are needed — just pure reasoning from the model.",
    requestTemplate: "What is OpenClaw and what problem does it solve?",
    expectedOutput: "A clear, concise explanation of OpenClaw's purpose and the problems it solves in AI agent orchestration.",
    steps: [
      {
        id: "qa-1",
        title: "Ingress",
        explanation: "Request intake accepts the request and starts tracing.",
        activeModuleId: "request_intake",
        moduleUpdates: [
          { moduleId: "request_intake", status: "activated", note: "Envelope created." },
          { moduleId: "observability", status: "processing", note: "Root span opened." }
        ],
        flows: [
          { id: "qa-f1", type: "state", from: "request_intake", to: "observability", label: "request_received" }
        ],
        logs: ["INFO intake: request accepted", "TRACE: root span started"]
      },
      {
        id: "qa-2",
        title: "Parse intent",
        explanation: "Task parser extracts intent and complexity.",
        activeModuleId: "task_parser",
        moduleUpdates: [
          { moduleId: "request_intake", status: "success", note: "Sent to parser." },
          { moduleId: "task_parser", status: "processing", note: "Intent classified." }
        ],
        flows: [
          { id: "qa-f2", type: "data", from: "request_intake", to: "task_parser", label: "normalized_request" }
        ],
        logs: ["INFO parser: intent=explain", "DEBUG parser: complexity=low"]
      },
      {
        id: "qa-3",
        title: "Policy check",
        explanation: "Guardrails validate safety and policy constraints.",
        activeModuleId: "guardrails",
        moduleUpdates: [
          { moduleId: "task_parser", status: "success", note: "Intent package ready." },
          { moduleId: "guardrails", status: "processing", note: "Policy pipeline running." },
          { moduleId: "orchestrator", status: "waiting", note: "Waiting on policy result." }
        ],
        flows: [
          { id: "qa-f3", type: "data", from: "task_parser", to: "guardrails", label: "intent_package" }
        ],
        logs: ["INFO guardrails: allow"]
      },
      {
        id: "qa-4",
        title: "Plan + context",
        explanation: "Orchestrator starts planner and planner requests memory context.",
        activeModuleId: "planner",
        moduleUpdates: [
          { moduleId: "guardrails", status: "success", note: "Policy approved." },
          { moduleId: "orchestrator", status: "activated", note: "Workflow started." },
          { moduleId: "planner", status: "calling_dependency", note: "Requesting context." },
          { moduleId: "memory_manager", status: "processing", note: "Loading context." }
        ],
        flows: [
          { id: "qa-f4", type: "control", from: "guardrails", to: "orchestrator", label: "policy_allow" },
          { id: "qa-f5", type: "control", from: "orchestrator", to: "planner", label: "build_plan" },
          { id: "qa-f6", type: "data", from: "planner", to: "memory_manager", label: "context_query" }
        ],
        logs: ["INFO planner: direct path selected"]
      },
      {
        id: "qa-5",
        title: "Reason",
        explanation: "Planner dispatches model reasoning with retrieved context.",
        activeModuleId: "model_engine",
        moduleUpdates: [
          { moduleId: "memory_manager", status: "success", note: "Context returned." },
          { moduleId: "planner", status: "success", note: "Plan finalized." },
          { moduleId: "model_engine", status: "processing", note: "Generating answer." }
        ],
        flows: [
          { id: "qa-f7", type: "control", from: "planner", to: "model_engine", label: "execute_reasoning" }
        ],
        logs: ["INFO model: generation started"]
      },
      {
        id: "qa-6",
        title: "Compose + persist",
        explanation: "Composer assembles response and state manager persists checkpoint.",
        activeModuleId: "response_composer",
        moduleUpdates: [
          { moduleId: "model_engine", status: "success", note: "Answer draft ready." },
          { moduleId: "response_composer", status: "processing", note: "Formatting output." },
          { moduleId: "state_manager", status: "processing", note: "Persisting response state." }
        ],
        flows: [
          { id: "qa-f8", type: "data", from: "model_engine", to: "response_composer", label: "answer_draft" },
          { id: "qa-f9", type: "data", from: "response_composer", to: "state_manager", label: "response_artifact" }
        ],
        logs: ["INFO composer: rendering response"]
      },
      {
        id: "qa-7",
        title: "Commit state",
        explanation: "State manager commits and acknowledges composer.",
        activeModuleId: "state_manager",
        moduleUpdates: [
          { moduleId: "state_manager", status: "success", note: "Checkpoint committed." },
          { moduleId: "response_composer", status: "calling_dependency", note: "Waiting for ack." }
        ],
        flows: [
          { id: "qa-f10", type: "state", from: "state_manager", to: "response_composer", label: "checkpoint_ack" }
        ],
        logs: ["INFO state: commit success"]
      },
      {
        id: "qa-8",
        title: "Deliver",
        explanation: "Response is delivered and workflow trace is closed.",
        activeModuleId: "response_composer",
        moduleUpdates: [
          { moduleId: "response_composer", status: "success", note: "Response delivered." },
          { moduleId: "orchestrator", status: "success", note: "Workflow complete." },
          { moduleId: "observability", status: "success", note: "Trace finalized." }
        ],
        flows: [
          { id: "qa-f11", type: "state", from: "response_composer", to: "observability", label: "response_sent" }
        ],
        logs: ["INFO workflow: success"]
      }
    ]
  },
  {
    id: "tool_request",
    name: "Tool-Using Request",
    category: "Tool orchestration",
    difficulty: "intermediate",
    summary: "Runs a request that requires external tool execution before response generation.",
    longDescription: "When the AI needs real-time data, it can't just reason — it must call external tools. This scenario shows how OpenClaw's orchestrator coordinates tool invocation, waits for results, integrates them into the reasoning pipeline, and validates the output before delivering it.",
    requestTemplate: "Find the latest deployment status and summarize blockers.",
    expectedOutput: "A deployment status summary with identified blockers, sourced from live tool data.",
    steps: [
      {
        id: "tool-1",
        title: "Ingress",
        explanation: "Request intake receives task and starts trace.",
        activeModuleId: "request_intake",
        moduleUpdates: [
          { moduleId: "request_intake", status: "activated", note: "Request accepted." },
          { moduleId: "observability", status: "processing", note: "Trace opened." }
        ],
        flows: [
          { id: "tool-f1", type: "state", from: "request_intake", to: "observability", label: "trace_start" }
        ],
        logs: ["INFO intake: tool scenario start"]
      },
      {
        id: "tool-2",
        title: "Parse + guardrails",
        explanation: "Parser marks tool intent and guardrails authorize tool usage.",
        activeModuleId: "guardrails",
        moduleUpdates: [
          { moduleId: "request_intake", status: "success", note: "Sent to parser." },
          { moduleId: "task_parser", status: "success", note: "Tool intent extracted." },
          { moduleId: "guardrails", status: "processing", note: "Tool policy validation." },
          { moduleId: "orchestrator", status: "waiting", note: "Waiting for policy result." }
        ],
        flows: [
          { id: "tool-f2", type: "data", from: "request_intake", to: "task_parser", label: "request_payload" },
          { id: "tool-f3", type: "data", from: "task_parser", to: "guardrails", label: "tool_intent" },
          { id: "tool-f4", type: "control", from: "guardrails", to: "orchestrator", label: "policy_allow_tool" }
        ],
        logs: ["INFO guardrails: tool allowed"]
      },
      {
        id: "tool-3",
        title: "Plan and load context",
        explanation: "Orchestrator activates planner; planner requests context.",
        activeModuleId: "planner",
        moduleUpdates: [
          { moduleId: "guardrails", status: "success", note: "Policy approved." },
          { moduleId: "orchestrator", status: "activated", note: "Tool path orchestration started." },
          { moduleId: "planner", status: "processing", note: "Building tool plan." },
          { moduleId: "memory_manager", status: "processing", note: "Loading deployment context." }
        ],
        flows: [
          { id: "tool-f5", type: "control", from: "orchestrator", to: "planner", label: "compose_tool_plan" },
          { id: "tool-f6", type: "data", from: "planner", to: "memory_manager", label: "context_query" }
        ],
        logs: ["INFO planner: one tool call scheduled"]
      },
      {
        id: "tool-4",
        title: "Prepare tool call",
        explanation: "Model engine prepares invocation arguments based on plan and context.",
        activeModuleId: "model_engine",
        moduleUpdates: [
          { moduleId: "memory_manager", status: "success", note: "Context delivered." },
          { moduleId: "planner", status: "success", note: "Plan finalized." },
          { moduleId: "model_engine", status: "calling_dependency", note: "Issuing tool call." }
        ],
        flows: [
          { id: "tool-f7", type: "control", from: "planner", to: "model_engine", label: "execute_tool_plan" },
          { id: "tool-f8", type: "control", from: "model_engine", to: "tool_execution", label: "invoke_tool" }
        ],
        logs: ["INFO model: tool args generated"]
      },
      {
        id: "tool-5",
        title: "Execute tool",
        explanation: "Tool execution layer performs external call and returns result.",
        activeModuleId: "tool_execution",
        moduleUpdates: [
          { moduleId: "tool_execution", status: "processing", note: "Calling deployment API." },
          { moduleId: "model_engine", status: "waiting", note: "Waiting for tool result." },
          { moduleId: "orchestrator", status: "waiting", note: "Waiting for completion signal." }
        ],
        flows: [
          { id: "tool-f9", type: "state", from: "tool_execution", to: "observability", label: "tool_span_open" }
        ],
        logs: ["INFO tool: execution started"]
      },
      {
        id: "tool-6",
        title: "Integrate result",
        explanation: "Tool output is integrated by model engine and rechecked by guardrails.",
        activeModuleId: "model_engine",
        moduleUpdates: [
          { moduleId: "tool_execution", status: "success", note: "Tool response valid." },
          { moduleId: "model_engine", status: "processing", note: "Synthesizing answer with tool data." },
          { moduleId: "guardrails", status: "processing", note: "Validating tool-derived content." }
        ],
        flows: [
          { id: "tool-f10", type: "data", from: "tool_execution", to: "model_engine", label: "tool_result" },
          { id: "tool-f11", type: "data", from: "model_engine", to: "guardrails", label: "draft_for_scan" }
        ],
        logs: ["INFO model: synthesis with tool data complete"]
      },
      {
        id: "tool-7",
        title: "Compose + persist",
        explanation: "Composer generates final output while state manager persists artifacts.",
        activeModuleId: "response_composer",
        moduleUpdates: [
          { moduleId: "guardrails", status: "success", note: "Output approved." },
          { moduleId: "model_engine", status: "success", note: "Reasoning complete." },
          { moduleId: "response_composer", status: "processing", note: "Composing final response." },
          { moduleId: "state_manager", status: "processing", note: "Persisting artifacts." }
        ],
        flows: [
          { id: "tool-f12", type: "data", from: "model_engine", to: "response_composer", label: "validated_summary" },
          { id: "tool-f13", type: "data", from: "response_composer", to: "state_manager", label: "response_artifact" }
        ],
        logs: ["INFO composer: response assembled"]
      },
      {
        id: "tool-8",
        title: "Finalize",
        explanation: "State ack returns and response is delivered with completed trace.",
        activeModuleId: "response_composer",
        moduleUpdates: [
          { moduleId: "state_manager", status: "success", note: "State committed." },
          { moduleId: "response_composer", status: "success", note: "Response delivered." },
          { moduleId: "orchestrator", status: "success", note: "Workflow complete." },
          { moduleId: "observability", status: "success", note: "Trace closed." }
        ],
        flows: [
          { id: "tool-f14", type: "state", from: "state_manager", to: "response_composer", label: "checkpoint_ack" },
          { id: "tool-f15", type: "state", from: "response_composer", to: "observability", label: "response_sent" }
        ],
        logs: ["INFO workflow: tool path success"]
      }
    ]
  },
  {
    id: "multi_step",
    name: "Multi-Step Planning Request",
    category: "Complex orchestration",
    difficulty: "complex",
    summary: "Demonstrates iterative planning, context updates, and multi-pass reasoning.",
    longDescription: "Complex tasks require multiple reasoning passes. The planner builds a phased execution graph, the model reasons in stages, tools validate assumptions, and the system iterates until a robust plan emerges. This showcases OpenClaw's ability to handle dynamic, multi-agent collaboration.",
    requestTemplate: "Plan a phased migration and include risks, dependencies, and validation checkpoints.",
    expectedOutput: "A phased migration plan with risk assessments, dependency maps, rollback checkpoints, and validation criteria.",
    steps: [
      {
        id: "multi-1",
        title: "Ingress + parse",
        explanation: "Request enters system and parser extracts multi-objective requirements.",
        activeModuleId: "task_parser",
        moduleUpdates: [
          { moduleId: "request_intake", status: "activated", note: "Complex request accepted." },
          { moduleId: "task_parser", status: "processing", note: "Extracting objectives and constraints." },
          { moduleId: "observability", status: "processing", note: "Long-lived trace opened." }
        ],
        flows: [
          { id: "multi-f1", type: "data", from: "request_intake", to: "task_parser", label: "complex_request" }
        ],
        logs: ["INFO parser: complexity=high"]
      },
      {
        id: "multi-2",
        title: "Guardrails + orchestration",
        explanation: "Policy check passes; orchestrator starts multi-stage workflow.",
        activeModuleId: "orchestrator",
        moduleUpdates: [
          { moduleId: "task_parser", status: "success", note: "Intent package ready." },
          { moduleId: "guardrails", status: "success", note: "Policy allow." },
          { moduleId: "orchestrator", status: "activated", note: "Starting staged execution." }
        ],
        flows: [
          { id: "multi-f2", type: "data", from: "task_parser", to: "guardrails", label: "intent_package" },
          { id: "multi-f3", type: "control", from: "guardrails", to: "orchestrator", label: "policy_allow" }
        ],
        logs: ["INFO orchestrator: stage workflow initialized"]
      },
      {
        id: "multi-3",
        title: "Stage planning",
        explanation: "Planner creates phase graph and calls memory manager for prior artifacts.",
        activeModuleId: "planner",
        moduleUpdates: [
          { moduleId: "planner", status: "processing", note: "Building phased plan." },
          { moduleId: "memory_manager", status: "processing", note: "Loading prior migration context." }
        ],
        flows: [
          { id: "multi-f4", type: "control", from: "orchestrator", to: "planner", label: "build_phase_graph" },
          { id: "multi-f5", type: "data", from: "planner", to: "memory_manager", label: "history_query" }
        ],
        logs: ["INFO planner: phases=discover,prepare,cutover,validate"]
      },
      {
        id: "multi-4",
        title: "Reasoning pass 1",
        explanation: "Model engine generates first-pass strategy draft.",
        activeModuleId: "model_engine",
        moduleUpdates: [
          { moduleId: "memory_manager", status: "success", note: "Context loaded." },
          { moduleId: "planner", status: "calling_dependency", note: "Waiting on model output." },
          { moduleId: "model_engine", status: "processing", note: "Producing stage recommendations." }
        ],
        flows: [
          { id: "multi-f6", type: "control", from: "planner", to: "model_engine", label: "stage1_reasoning" }
        ],
        logs: ["INFO model: stage1 strategy generated"]
      },
      {
        id: "multi-5",
        title: "Tool-assisted validation",
        explanation: "Model calls tool execution to validate assumptions before finalizing the plan.",
        activeModuleId: "tool_execution",
        moduleUpdates: [
          { moduleId: "model_engine", status: "calling_dependency", note: "Running validation tool." },
          { moduleId: "tool_execution", status: "processing", note: "Checking dependency health." },
          { moduleId: "orchestrator", status: "waiting", note: "Waiting for validation output." }
        ],
        flows: [
          { id: "multi-f7", type: "control", from: "model_engine", to: "tool_execution", label: "validate_dependencies" },
          { id: "multi-f8", type: "state", from: "tool_execution", to: "observability", label: "validation_span" }
        ],
        logs: ["INFO tool: validation run complete"]
      },
      {
        id: "multi-6",
        title: "Reasoning pass 2",
        explanation: "Model integrates validation output; planner finalizes sequence and checkpoints state.",
        activeModuleId: "planner",
        moduleUpdates: [
          { moduleId: "tool_execution", status: "success", note: "Validation output returned." },
          { moduleId: "model_engine", status: "processing", note: "Integrating validation data." },
          { moduleId: "planner", status: "processing", note: "Finalizing staged sequence." },
          { moduleId: "state_manager", status: "processing", note: "Persisting iterative checkpoint." }
        ],
        flows: [
          { id: "multi-f9", type: "data", from: "tool_execution", to: "model_engine", label: "validation_result" },
          { id: "multi-f10", type: "data", from: "model_engine", to: "planner", label: "revised_plan_data" },
          { id: "multi-f11", type: "state", from: "orchestrator", to: "state_manager", label: "iteration_checkpoint" }
        ],
        logs: ["INFO planner: plan finalized with rollback checkpoints"]
      },
      {
        id: "multi-7",
        title: "Compose strategy",
        explanation: "Response composer builds final strategic response and persists final state.",
        activeModuleId: "response_composer",
        moduleUpdates: [
          { moduleId: "model_engine", status: "success", note: "Final strategy artifact ready." },
          { moduleId: "planner", status: "success", note: "Execution graph done." },
          { moduleId: "response_composer", status: "processing", note: "Formatting phased strategy output." },
          { moduleId: "state_manager", status: "processing", note: "Writing final state commit." }
        ],
        flows: [
          { id: "multi-f12", type: "data", from: "model_engine", to: "response_composer", label: "strategy_artifact" },
          { id: "multi-f13", type: "data", from: "response_composer", to: "state_manager", label: "final_artifacts" }
        ],
        logs: ["INFO composer: strategic response assembled"]
      },
      {
        id: "multi-8",
        title: "Close workflow",
        explanation: "State commits, response is delivered, and trace is finalized.",
        activeModuleId: "response_composer",
        moduleUpdates: [
          { moduleId: "state_manager", status: "success", note: "Final state committed." },
          { moduleId: "response_composer", status: "success", note: "Response delivered." },
          { moduleId: "orchestrator", status: "success", note: "Staged workflow closed." },
          { moduleId: "observability", status: "success", note: "Trace indexed." }
        ],
        flows: [
          { id: "multi-f14", type: "state", from: "state_manager", to: "response_composer", label: "checkpoint_ack" },
          { id: "multi-f15", type: "state", from: "response_composer", to: "observability", label: "delivery_complete" }
        ],
        logs: ["INFO workflow: multi-step success"]
      }
    ]
  },
  {
    id: "failure_retry",
    name: "Failure / Retry Scenario",
    category: "Resilience",
    difficulty: "intermediate",
    summary: "Shows transient tool failure, retry orchestration, recovery, and successful completion.",
    longDescription: "Real systems fail. This scenario demonstrates OpenClaw's resilience: when a tool call times out, the orchestrator evaluates retry budgets, generates fallback arguments, retries with backoff, and recovers transparently — all while maintaining state and telemetry.",
    requestTemplate: "Query incident diagnostics and summarize impact status.",
    expectedOutput: "An incident impact summary with transparent recovery notes indicating the retry that occurred.",
    steps: [
      {
        id: "fail-1",
        title: "Ingress and routing",
        explanation: "Request enters system and is routed to tool-capable path.",
        activeModuleId: "request_intake",
        moduleUpdates: [
          { moduleId: "request_intake", status: "activated", note: "Request accepted." },
          { moduleId: "task_parser", status: "processing", note: "Classifying request." },
          { moduleId: "observability", status: "processing", note: "Trace with retry counters opened." }
        ],
        flows: [
          { id: "fail-f1", type: "data", from: "request_intake", to: "task_parser", label: "incident_query" }
        ],
        logs: ["INFO intake: resilience scenario start"]
      },
      {
        id: "fail-2",
        title: "Authorize and dispatch",
        explanation: "Guardrails approve, orchestrator starts attempt #1.",
        activeModuleId: "orchestrator",
        moduleUpdates: [
          { moduleId: "task_parser", status: "success", note: "Tool intent extracted." },
          { moduleId: "guardrails", status: "success", note: "Policy allow." },
          { moduleId: "orchestrator", status: "activated", note: "Attempt #1 started." },
          { moduleId: "model_engine", status: "calling_dependency", note: "Preparing diagnostics tool call." }
        ],
        flows: [
          { id: "fail-f2", type: "data", from: "task_parser", to: "guardrails", label: "tool_intent" },
          { id: "fail-f3", type: "control", from: "guardrails", to: "orchestrator", label: "policy_allow" },
          { id: "fail-f4", type: "control", from: "model_engine", to: "tool_execution", label: "invoke_tool_attempt_1" }
        ],
        logs: ["INFO orchestrator: attempt=1"]
      },
      {
        id: "fail-3",
        title: "Tool failure",
        explanation: "Tool execution times out and marks a retriable error.",
        activeModuleId: "tool_execution",
        moduleUpdates: [
          { moduleId: "tool_execution", status: "failed", note: "Timeout contacting diagnostics API." },
          { moduleId: "model_engine", status: "waiting", note: "Waiting for retry decision." },
          { moduleId: "orchestrator", status: "processing", note: "Evaluating retry policy." },
          { moduleId: "state_manager", status: "processing", note: "Persisting failure checkpoint." }
        ],
        flows: [
          { id: "fail-f5", type: "state", from: "tool_execution", to: "observability", label: "tool_timeout_error" },
          { id: "fail-f6", type: "state", from: "orchestrator", to: "state_manager", label: "record_failure" }
        ],
        logs: ["ERROR tool: timeout", "WARN orchestrator: retryable=true"]
      },
      {
        id: "fail-4",
        title: "Retry attempt",
        explanation: "State confirms retry budget; orchestrator launches attempt #2 with fallback args.",
        activeModuleId: "orchestrator",
        moduleUpdates: [
          { moduleId: "state_manager", status: "success", note: "Retry budget available." },
          { moduleId: "orchestrator", status: "processing", note: "Attempt #2 with backoff." },
          { moduleId: "model_engine", status: "processing", note: "Generating fallback call args." },
          { moduleId: "tool_execution", status: "processing", note: "Executing retry call." }
        ],
        flows: [
          { id: "fail-f7", type: "state", from: "state_manager", to: "orchestrator", label: "retry_budget_remaining" },
          { id: "fail-f8", type: "control", from: "orchestrator", to: "model_engine", label: "retry_with_fallback" },
          { id: "fail-f9", type: "control", from: "model_engine", to: "tool_execution", label: "invoke_tool_attempt_2" }
        ],
        logs: ["WARN orchestrator: attempt=2", "INFO model: fallback arguments ready"]
      },
      {
        id: "fail-5",
        title: "Recovery",
        explanation: "Retry succeeds; model synthesizes final result from tool output.",
        activeModuleId: "model_engine",
        moduleUpdates: [
          { moduleId: "tool_execution", status: "success", note: "Retry call succeeded." },
          { moduleId: "model_engine", status: "processing", note: "Synthesizing incident summary." },
          { moduleId: "orchestrator", status: "activated", note: "Recovery path resumed." }
        ],
        flows: [
          { id: "fail-f10", type: "data", from: "tool_execution", to: "model_engine", label: "diagnostics_payload" },
          { id: "fail-f11", type: "state", from: "tool_execution", to: "observability", label: "retry_success_metric" }
        ],
        logs: ["INFO tool: retry success", "INFO orchestrator: recovered"]
      },
      {
        id: "fail-6",
        title: "Compose + commit",
        explanation: "Composer builds recovered response and state manager commits final session state.",
        activeModuleId: "response_composer",
        moduleUpdates: [
          { moduleId: "model_engine", status: "success", note: "Recovered summary ready." },
          { moduleId: "response_composer", status: "processing", note: "Composing transparent recovery response." },
          { moduleId: "state_manager", status: "processing", note: "Writing recovery checkpoint." }
        ],
        flows: [
          { id: "fail-f12", type: "data", from: "model_engine", to: "response_composer", label: "recovered_summary" },
          { id: "fail-f13", type: "data", from: "response_composer", to: "state_manager", label: "recovery_artifact" }
        ],
        logs: ["INFO composer: response includes retry note"]
      },
      {
        id: "fail-7",
        title: "Finalize delivery",
        explanation: "Final response is delivered; trace closes with retry telemetry.",
        activeModuleId: "response_composer",
        moduleUpdates: [
          { moduleId: "state_manager", status: "success", note: "Recovery state committed." },
          { moduleId: "response_composer", status: "success", note: "Response delivered." },
          { moduleId: "orchestrator", status: "success", note: "Workflow completed." },
          { moduleId: "observability", status: "success", note: "Trace closed with retry metrics." }
        ],
        flows: [
          { id: "fail-f14", type: "state", from: "state_manager", to: "response_composer", label: "checkpoint_ack" },
          { id: "fail-f15", type: "state", from: "response_composer", to: "observability", label: "delivery_complete" }
        ],
        logs: ["INFO workflow: success_with_retry"]
      }
    ]
  }
];
