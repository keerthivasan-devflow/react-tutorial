import { createGlobalStyle } from "styled-components";

export const darktheme = {
  backgroundColor: "#121212",
  color: "#ffffff",
};

export const lighttheme = {
  backgroundColor: "#d3d3d3",
  color: "#000000",
};

export const GlobalStyle = createGlobalStyle`
  body {
    background-color: ${({ theme }) => theme.backgroundColor};
    color: ${({ theme }) => theme.color};
  }`;
