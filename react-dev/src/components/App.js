import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import { Provider } from "react-redux";
import store from "../utils/store";

const App = () => {
  return (
    <Provider store={store}>
      <Header />
      <div className="min-h-screen">
        <Outlet />
      </div>
      <Footer />
    </Provider>
  );
};

export default App;
