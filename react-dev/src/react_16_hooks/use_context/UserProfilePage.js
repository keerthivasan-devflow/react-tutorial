import { createContext, useContext } from "react";

const UserProfileContext = createContext({
  displayName: "Guest",
  role: "visitor",
});

function UserProfileCard() {
  const profile = useContext(UserProfileContext);

  return (
    <div>
      <h1>React useContext()</h1>
      <p>Name: {profile.displayName}</p>
      <p>Role: {profile.role}</p>
    </div>
  );
}

function UserProfilePage() {
  return (
    <UserProfileContext.Provider
      value={{ displayName: "Priya Sharma", role: "admin" }}
    >
      <UserProfileCard />
    </UserProfileContext.Provider>
  );
}

export default UserProfilePage;
