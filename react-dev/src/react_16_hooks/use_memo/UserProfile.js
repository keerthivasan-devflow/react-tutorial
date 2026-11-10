import { useMemo, useState } from "react";
import UserCard from "./UserCard";

const UserProfile = () => {
  const [count, setCount] = useState(0);

  const profile = useMemo(() => {
    return { name: "Carlsberg", location: "Philippines" };
  }, []);

  return (
    <>
      <p>Count = {count}</p>
      <button
        className="w-56 border border-gray-300 px-4 py-2 rounded hover:bg-gray-100"
        onClick={() => setCount(count + 1)}
      >
        Click
      </button>
      <UserCard user={profile} />
      {/* <UserCard user="lucy" /> */}
    </>
  );
};

export default UserProfile;
