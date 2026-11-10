import { memo } from "react";

const UserCard = memo(() => {
  console.log("component renders...");
  return (
    <div>
      <h1>User Card Component</h1>
    </div>
  );
});

export default UserCard;
