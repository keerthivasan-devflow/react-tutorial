import "./App.css";
import ComponentA from "./context/ComponentA";
import { ThemeContext, UserContext } from "./context/Context";

function App() {
  return (
    <>
      <h1>App Component</h1>

      <UserContext.Provider
        value={{ username: "keerthivasan1604", role: "admin" }}
      >
        <ThemeContext.Provider value={{ theme: "dark" }}>
          <ComponentA />
        </ThemeContext.Provider>
      </UserContext.Provider>
    </>
  );
}

export default App;
