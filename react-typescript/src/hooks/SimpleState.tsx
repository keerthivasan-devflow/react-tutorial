import { useState } from "react";

type AuthUser = {
  username: string;
  email: string;
};

const SimpleState = () => {
  let [isLogin, setIsLogin] = useState<boolean | number>(false);
  // let [user, setUser] = useState<AuthUser | null>(null);

  // <AuthUser>({} as AuthUser):  This means user object or its
  // properties won't be null at all, you can even access the object properties without
  // optional chaining like "user.name" - Type Assertions
  let [user, setUser] = useState<AuthUser>({} as AuthUser);

  let HandleLoginFeature = () => {
    setIsLogin(true);

    setUser({
      username: "keerthivasan",
      email: "keerthi@gmail.com",
    });
  };

  let handleLogoutFeature = () => {
    setIsLogin(0);
    // setUser(null) // Commented out due to type assertions
  };

  return (
    <div>
      <h3>useState() Hook Component</h3>

      <button onClick={HandleLoginFeature}>Login</button>
      <button onClick={handleLogoutFeature}>Logout</button>
      <br />
      {isLogin ? user?.username + " " + user?.email : <p>user logged-out</p>}
    </div>
  );
};

export default SimpleState;
