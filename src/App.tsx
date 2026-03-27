import { useState } from "react";
import NavBar from "./components/NavBar";
import ExplorerPage from "./pages/ExplorerPage";
import HomePage from "./pages/HomePage";
import LearnPage from "./pages/LearnPage";
import ScenariosPage from "./pages/ScenariosPage";
import UseCasesPage from "./pages/UseCasesPage";
import type { PageId } from "./types";

const App = () => {
  const [currentPage, setCurrentPage] = useState<PageId>("home");

  const navigate = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={navigate} />;
      case "explorer":
        return <ExplorerPage />;
      case "scenarios":
        return <ScenariosPage />;
      case "usecases":
        return <UseCasesPage />;
      case "learn":
        return <LearnPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="app-shell">
      <NavBar currentPage={currentPage} onNavigate={navigate} />
      <main className="app-main">
        {renderPage()}
      </main>
      <footer className="app-footer">
        <p>OpenClaw Interactive Architecture Explorer &middot; Built with React + TypeScript + Vite</p>
      </footer>
    </div>
  );
};

export default App;
