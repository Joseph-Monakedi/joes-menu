import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const [theme, setTheme] = useState("bumblebee");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "bumblebee" ? "luxury" : "bumblebee"));
  };

  return (
    <button onClick={toggleTheme} className="btn btn-sm btn-outline">
      {theme === "bumblebee" ? " Dark" : "Light"}
    </button>
  );
};

export default ThemeToggle;
