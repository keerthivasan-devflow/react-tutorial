import "./App.css";
import { Provider } from "react-redux";
import { store } from "./utils/store";
import CakeView from "./components/CakeView";
import UserView from "./components/UserView";
import ProductView from "./components/ProductView";
import BookView from "./components/BookView";

function App() {
  return (
    <>
      <Provider store={store}>
        <CakeView />
        <BookView />
        <ProductView />
        <UserView />
      </Provider>
    </>
  );
}

export default App;
