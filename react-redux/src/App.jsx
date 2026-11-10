import { Provider } from "react-redux";
import { store } from "./redux/stores/store.js";
import CakeView from "./redux/containers/CakeView.jsx";
import BookView from "./redux/containers/BookView.jsx";
import FakeUserData from "./redux/containers/FakeUserData.jsx";
import MobileView from "./redux/containers/MobileView.jsx";

function App() {
  return (
    <>
      <div className="flex gap-4 m-4">
        <Provider store={store}>
          <CakeView name="owner of the cake shop is Keerthivasan" />
          <BookView />
          <FakeUserData />
          <MobileView brand="vivo" model="vivo X-series" />
        </Provider>
      </div>
    </>
  );
}

export default App;
