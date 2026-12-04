import { useEffect, useState } from "react";
import { ThemeContext } from "./theme-context.js";

function getInitialIsDark() {
  try {
    return localStorage.getItem("theme") !== "light";
  } catch {
    return true;
  }
}

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(getInitialIsDark);

  useEffect(() => {
    document.documentElement.classList.toggle("light", !isDark);
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Storage can be unavailable (e.g. private mode); the theme still works for this visit.
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((current) => !current);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
