// Example 1: Getting the theme without styled components via withTheme higher-order component
export const withTheme = (Component) => {
  return (props) => {
    const theme = { background: "black", color: "white" };
    return <Component {...props} theme={theme} />;
  };
};

export const Button = ({ theme }) => (
  <button style={{ background: theme.background, color: theme.color }}>
    Click Me
  </button>
);

export const ThemedButton = withTheme(Button);
