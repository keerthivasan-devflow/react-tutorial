type GreetProps = {
  name?: string;
  messageCount: number;
  isLoggedIn: boolean;
};

const Greet = ({ name, messageCount, isLoggedIn }: GreetProps) => {
  return (
    <div>
      <h1> Greet Component</h1>
      {isLoggedIn ? (
        <h3>
          Hey {name ?? "temp user"} you have {messageCount} unread messages!
        </h3>
      ) : (
        <h3>Welcome guest</h3>
      )}
    </div>
  );
};

export default Greet;
