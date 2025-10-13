import { useTheme } from "../useTheme";
import './Header.css';

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <h2>My App — Actual Theme: {theme === "light" ? "Day" : "Night"}</h2>
      <div>
        <button onClick={toggleTheme} className="theme-toggle-btn"> Change Theme </button>
      </div>
    </header>
  );
};

export default Header;