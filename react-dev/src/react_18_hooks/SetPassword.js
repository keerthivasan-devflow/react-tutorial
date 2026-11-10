import { useId, useState } from "react";

function SetPassword() {
  let [password, setPassword] = useState("");
  let [confirmPassword, setConfirmPassword] = useState("");
  let passwordID = useId();

  console.log("Password ID - ", passwordID);
  console.log("Confirm Password ID - ", passwordID);
  return (
    <>
      <div>
        <h1>ID Attribute : {passwordID}</h1>
        <label htmlFor={passwordID}>Password</label>
        <input
          type="password"
          className="border border-gray-500 px-3"
          placeholder="Enter password"
          name="password"
          value={password}
          id={passwordID}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label htmlFor={passwordID}>Confirm Password</label>
        <input
          type="password"
          className="border border-gray-500 px-3"
          placeholder="Enter confirm password"
          name="confirm-password"
          value={confirmPassword}
          id={passwordID}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
      </div>
    </>
  );
}

export default SetPassword;
