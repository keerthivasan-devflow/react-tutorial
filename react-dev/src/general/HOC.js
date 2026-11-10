import { useEffect, useState } from "react";

export const withUsers = (WrapperComponent, url) => {
  return function () {
    const [users, setUsers] = useState([]);

    const fetchUsers = async () => {
      const response = await fetch(url);
      const result = await response.json();
      setUsers(result);
    };

    useEffect(() => {
      fetchUsers();
    }, []);

    return <WrapperComponent users={users} />;
  };
};

const Users = ({ users }) => {
  return (
    <div>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.email}</li>
        ))}
      </ul>
    </div>
  );
};

export const EnhancedUsers = withUsers(
  Users,
  "https://jsonplaceholder.org/users",
);
export const EnhancedUsers2 = withUsers(
  Users,
  "https://jsonplaceholder.typicode.com/users",
);
