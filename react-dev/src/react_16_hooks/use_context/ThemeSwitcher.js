import { createContext, useContext, useState } from "react";

let ThemeContext = createContext({ backgroundColor: "black", color: "white" });

const ThemeSwitcher = () => {
  let [theme, setTheme] = useState({ backgroundColor: "yellow", color: "red" });

  let ToggleHandler = () => {
    setTheme((prev) => ({
      ...prev,
      backgroundColor: prev.backgroundColor === "yellow" ? "red" : "yellow",
      color: prev.color === "red" ? "white" : "red",
    }));
  };

  return (
    <>
      <div className="border border-gray-500 w-125 mx-auto p-4 flex flex-col items-center gap-4">
        <ThemeContext.Provider value={theme}>
          <ThemeComponent />
        </ThemeContext.Provider>

        <ThemeComponent />
        <button
          type="button"
          className="border px-4 py-2 cursor-pointer"
          onClick={ToggleHandler}
        >
          Toggle
        </button>
      </div>
    </>
  );
};

const ThemeComponent = () => {
  let theme = useContext(ThemeContext);
  return (
    <div
      className="w-64 h-32 flex justify-center items-center"
      style={{ backgroundColor: theme.backgroundColor, color: theme.color }}
    >
      <p>I am looking awesome today!</p>
    </div>
  );
};

export default ThemeSwitcher;
