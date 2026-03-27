import type { UseCase } from "../types";

export const USE_CASES: UseCase[] = [
  {
    id: "ecommerce",
    title: "E-Commerce Smart Assistant",
    industry: "E-Commerce",
    icon: "shopping-cart",
    summary:
      "An AI shopping assistant that handles product recommendations, order tracking, and returns — powered by OpenClaw's orchestration of tools, memory, and reasoning.",
    businessWorkflow: [
      "Customer asks about a product or order",
      "System identifies intent (browse, track, return)",
      "Relevant product/order data is fetched via tools",
      "AI reasons about the best recommendation or action",
      "Response is composed with product links or status updates",
    ],
    architectureMapping: [
      { step: "Customer message received", modules: ["request_intake"] },
      { step: "Intent classified (browse/track/return)", modules: ["task_parser", "guardrails"] },
      { step: "Product catalog or order API queried", modules: ["orchestrator", "planner", "tool_execution"] },
      { step: "AI generates recommendation", modules: ["model_engine", "memory_manager"] },
      { step: "Response delivered with product cards", modules: ["response_composer", "state_manager"] },
    ],
    sampleOutput:
      "Based on your browsing history and the blue running shoes you viewed yesterday, I recommend the Nike Air Zoom Pegasus 41 — currently 20% off. Would you like me to add it to your cart?",
  },
  {
    id: "streaming",
    title: "Streaming Platform Content Agent",
    industry: "Media & Streaming",
    icon: "play-circle",
    summary:
      "A content discovery agent for streaming platforms that provides personalized recommendations, explains content, and manages watchlists using OpenClaw's memory and reasoning pipeline.",
    businessWorkflow: [
      "User asks for movie/show recommendations",
      "System retrieves viewing history and preferences",
      "AI cross-references available catalog with taste profile",
      "Personalized recommendations are generated",
      "Watchlist is updated and response is delivered",
    ],
    architectureMapping: [
      { step: "User request enters system", modules: ["request_intake", "task_parser"] },
      { step: "Viewing history retrieved from memory", modules: ["memory_manager"] },
      { step: "Catalog API queried for matches", modules: ["planner", "tool_execution"] },
      { step: "AI generates personalized picks", modules: ["model_engine"] },
      { step: "Recommendations shown with trailers", modules: ["response_composer", "state_manager", "observability"] },
    ],
    sampleOutput:
      "Since you loved 'Inception' and 'Interstellar', you might enjoy 'Arrival' (2016) — a thought-provoking sci-fi film about language and time. It's available in 4K on your plan. Want me to add it to your watchlist?",
  },
  {
    id: "creative_tools",
    title: "Creative Studio (ImaStudio)",
    industry: "Creative Tools",
    icon: "palette",
    summary:
      "A creative AI assistant that helps artists generate, edit, and iterate on visual content — using OpenClaw to orchestrate multiple AI models, tools, and creative memory.",
    businessWorkflow: [
      "Artist describes a creative concept",
      "System breaks down the concept into generation steps",
      "Image generation tool is invoked with structured prompts",
      "AI iterates based on artist feedback",
      "Final artwork is composed with variations and metadata",
    ],
    architectureMapping: [
      { step: "Creative brief received", modules: ["request_intake", "task_parser"] },
      { step: "Safety check on content request", modules: ["guardrails"] },
      { step: "Multi-step generation plan created", modules: ["planner", "orchestrator"] },
      { step: "Image generation tools invoked", modules: ["tool_execution", "model_engine"] },
      { step: "Results assembled with variations", modules: ["response_composer", "memory_manager", "state_manager"] },
    ],
    sampleOutput:
      "I've generated 4 variations of your 'sunset over cyberpunk city' concept. Variation 2 best matches your warm color palette preference. Want me to refine it with more neon lighting, or try a different composition?",
  },
];
