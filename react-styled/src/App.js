import { useState } from "react";
import { ThemeProvider } from "styled-components";
import {
  BaseButton,
  PrimaryButton,
  SecondaryButton,
  Box,
  Thing,
} from "./styled-components/Components";

import { darktheme, GlobalStyle, lighttheme } from "./utils/theme";
import { Button } from "./css-essentials/Button";
import { Card } from "./css-essentials/Card";

const App = () => {
  let [isDark, setIsDark] = useState(false);
  return (
    <>
      <Button />
      <Card />
      {/* <div>
        <button type="button" onClick={() => setIsDark(!isDark)}>
          Turn on Dark Mode
        </button>
        <ThemeProvider theme={isDark ? darktheme : lighttheme}>
          <GlobalStyle />
          <Box $variant="outline">
            <BaseButton>Button</BaseButton>
            <PrimaryButton>Primary Button</PrimaryButton>
            <SecondaryButton>Secondary Button</SecondaryButton>
          </Box>
          <>
            <Thing>Default Thing Component</Thing>
            <Thing>Indicates immediate Thing Component(+)</Thing>
            <Thing className="something">The sun is shining...</Thing>
            <div>Pretty nice day today.</div>
            <Thing>Don't you think?</Thing>
            <div className="something-else">
              <Thing>Splendid.</Thing>
            </div>
          </>
        </ThemeProvider>
      </div> */}
    </>
  );
};

export default App;
