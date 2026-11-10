import { ThemeContext, UserContext } from "./Context";

const ComponentC = () => {
  return (
    <div>
      <h1>Component C</h1>
      <UserContext.Consumer>
        {(user) => {
          return (
            <ThemeContext.Consumer>
              {(global) => {
                return (
                  <div>
                    <h3>{user.username}</h3>
                    <p>{global.theme}</p>
                  </div>
                );
              }}
            </ThemeContext.Consumer>
          );
        }}
      </UserContext.Consumer>
    </div>
  );
};

export default ComponentC;
