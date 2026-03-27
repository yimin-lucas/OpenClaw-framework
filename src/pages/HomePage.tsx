import type { PageId } from "../types";

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

const HomePage = ({ onNavigate }: HomePageProps) => {
  return (
    <div className="page page--home">
      <section className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">Open-Source AI Agent Framework</p>
          <h1 className="hero__title">
            Understand how <span className="hero__highlight">OpenClaw</span> works
          </h1>
          <p className="hero__subtitle">
            An interactive learning platform that lets you explore OpenClaw's modular
            architecture, run simulated scenarios, and see how real-world applications
            are built — no coding required.
          </p>
          <div className="hero__actions">
            <button className="btn btn--primary btn--lg" onClick={() => onNavigate("learn")}>
              Start Learning
            </button>
            <button className="btn btn--outline btn--lg" onClick={() => onNavigate("explorer")}>
              Explore Architecture
            </button>
          </div>
        </div>
      </section>

      <section className="features">
        <h2 className="section-title">What you can do here</h2>
        <div className="features__grid">
          <div className="feature-card" onClick={() => onNavigate("explorer")}>
            <div className="feature-card__icon">&#9881;</div>
            <h3>Architecture Explorer</h3>
            <p>
              Interactive diagram of all OpenClaw modules. Hover to preview, click
              to drill down, and switch between high-level and detailed views.
            </p>
          </div>
          <div className="feature-card" onClick={() => onNavigate("scenarios")}>
            <div className="feature-card__icon">&#9654;</div>
            <h3>Scenario Playground</h3>
            <p>
              Watch step-by-step how requests flow through the system — from
              simple Q&A to complex multi-agent workflows with retries.
            </p>
          </div>
          <div className="feature-card" onClick={() => onNavigate("usecases")}>
            <div className="feature-card__icon">&#128188;</div>
            <h3>Use Case Gallery</h3>
            <p>
              See real-world applications: e-commerce assistants, streaming
              recommendations, and creative tools — mapped to the architecture.
            </p>
          </div>
          <div className="feature-card" onClick={() => onNavigate("learn")}>
            <div className="feature-card__icon">&#128218;</div>
            <h3>Guided Learning</h3>
            <p>
              A beginner-friendly walkthrough that explains every module in
              plain language, one step at a time.
            </p>
          </div>
        </div>
      </section>

      <section className="overview-section">
        <h2 className="section-title">What is OpenClaw?</h2>
        <div className="overview-cards">
          <div className="overview-card">
            <h3>Modular Design</h3>
            <p>
              OpenClaw breaks AI agent execution into independent modules — each with a clear
              responsibility. Request parsing, safety checks, planning, reasoning, tool use,
              and response composition are all separate, testable components.
            </p>
          </div>
          <div className="overview-card">
            <h3>Orchestrated Execution</h3>
            <p>
              A central orchestrator coordinates the flow between modules, handling retries,
              fallbacks, and parallel execution. The system adapts its strategy based on
              request complexity.
            </p>
          </div>
          <div className="overview-card">
            <h3>Built for Production</h3>
            <p>
              With built-in state management, observability, and guardrails, OpenClaw
              is designed for reliable, safe AI agent deployments — not just prototypes.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
