import Box from "./components/Derived";
import Button from "./components/Button";
import ClassProps from "./components/ClassProps";
import College from "./components/College";
import Container from "./components/Container";
import Greet from "./components/Greet";
import Header from "./components/Header";
import Paint from "./components/Paint";
import Person from "./components/Person";
import Status from "./components/Status";
import CounterReducer from "./hooks/CounterReducer";
import SimpleState from "./hooks/SimpleState";
import TimerRef from "./hooks/TimerRef";

import { ClickHandler, colleges } from "./utils/constants";
import Base from "./components/Base";
import Derived from "./components/Derived";

const App = () => {
  return (
    <div>
      <Header>Typescript is strongly-typed programming language!</Header>

      <Base component={Derived} />
      <Greet name="Lakshashree" messageCount={10} isLoggedIn={true} />
      <Greet name="Parvesh" messageCount={15} isLoggedIn={false} />
      <Greet name="Karthick" messageCount={98} isLoggedIn={true} />
      <Greet messageCount={98} isLoggedIn={true} />

      <Person person={{ firstname: "Rick", lastname: "Stalker" }} />

      <College colleges={colleges} />
      <Status status="error" />
      <Status status="success" />
      <Status status="loading" />

      <Container>
        <Header>Typescript is strongly-typed programming language!</Header>
      </Container>

      <Button ClickHandler={ClickHandler} />

      <Paint
        styles={{
          backgroundColor: "#1cd025",
          fontSize: "32px",
          textAlign: "center",
        }}
      />

      <SimpleState />
      <CounterReducer />
      <TimerRef />
    </div>
  );
};

export default App;
