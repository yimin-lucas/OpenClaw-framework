import type { PageId } from "../types";

interface NavBarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "explorer", label: "Architecture" },
  { id: "scenarios", label: "Scenarios" },
  { id: "usecases", label: "Use Cases" },
  { id: "learn", label: "Learn" },
];

const NavBar = ({ currentPage, onNavigate }: NavBarProps) => {
  return (
    <nav className="navbar">
      <div className="navbar__brand" onClick={() => onNavigate("home")}>
        <span className="navbar__logo">&#9672;</span>
        <span className="navbar__title">OpenClaw</span>
      </div>
      <div className="navbar__links">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`navbar__link ${currentPage === item.id ? "navbar__link--active" : ""}`}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default NavBar;
