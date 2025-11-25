import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === null ? true : savedTheme === "dark";
  });


  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white min-h-screen transition-colors relative">
      <Navbar />
      {/* Añadido pt-20 para compensar el navbar fijo */}
      <main className="pt-40 px-6 pb-12 space-y-24 max-w-4xl mx-auto">
        <Home />
        <Projects />
        <About />
        <Contact />
      </main>
      <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
    </div>
  );
}

export default App;

