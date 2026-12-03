import { createContext, useContext, useEffect, useState } from "react";

const ThemeProvider = createContext(null);

function ThemeContext({ children }) {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light"
    );
  };

  return (
    <ThemeProvider.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeProvider.Provider>
  );
}

export default ThemeContext;

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  return useContext(ThemeProvider);
}


