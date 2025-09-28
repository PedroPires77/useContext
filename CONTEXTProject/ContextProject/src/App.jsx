import React, { createContext, useContext, useState } from "react";

// Criando um Contexto
const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState("light");

  return (
    // Fornecendo o contexto para os filhos
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Toolbar />
    </ThemeContext.Provider>
  );
}

function Toolbar() {
  return (
    <div>
      <ThemedButton />
    </div>
  );
}

function ThemedButton() {
  // Consumindo o contexto
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      style={{ background: theme === "light" ? "#eee" : "#333", color: theme === "light" ? "#000" : "#fff" }}
    >
      Tema atual: {theme}
    </button>
  );
}

export default App;

