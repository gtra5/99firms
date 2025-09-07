import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import Service from "./service";

export default function Component() {
  const [isDarkMode, setIsDarkMode] = useState(false);
 const [filter, setFilter] = useState('all');

  // Apply theme to document
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark-theme");
    } else {
      document.body.classList.remove("dark-theme");
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`app-container ${isDarkMode ? "dark-theme" : "light-theme"}`}>
      <header className="header">
        <div className="header-content">
          <div className="header-left">
            {/* Logo and Name */}
            <div className="logo-section">
              {/* The logo image source is the same for both light and dark mode */}
              <img src="../assets/images/logo.svg" alt="Logo" />
            </div>
          </div>

          {/* Theme Toggle Button */}
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            <Sun className={`icon sun-icon ${isDarkMode ? "hidden" : "visible"}`} size={20} />
            <Moon className={`icon moon-icon ${isDarkMode ? "visible" : "hidden"}`} size={20} />
          </button>
        </div>
      </header>
      {/* subheader  */}
      <div className="sub-header">
        <h1>Extension List</h1>
        <div className="buttons-triggers">
               <button
                 className={`all ${filter === 'all' ? 'active' : ''}`}
                 onClick={() => setFilter('all')}
               >
                 All
               </button>
               <button
                 className={`active ${filter === 'active' ? 'active' : ''}`}
                 onClick={() => setFilter('active')}
               >
                 Active
               </button>
               <button
                 className={`inactive ${filter === 'inactive' ? 'active' : ''}`}
                 onClick={() => setFilter('inactive')}
               >
                 Inactive
               </button>
             </div>
      </div>

      {/* Demo Content */}
      <main className="main-content">
        <Service filter={filter} />
      </main>
    </div>
  );
}