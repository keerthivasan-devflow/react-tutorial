type StatusProps = {
  status: "loading" | "success" | "error";
};

const Status = ({ status }: StatusProps) => {
  return (
    <div>
      {status === "success" ? (
        <h1>HTTP Request handled successfuly</h1>
      ) : status === "error" ? (
        <h1>HTTP Request cancelled due to technical glitches</h1>
      ) : (
        <h1>HTTP Request is loading...</h1>
      )}
    </div>
  );
};

export default Status;
