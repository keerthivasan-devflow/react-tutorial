type ButtonProps = {
  ClickHandler: (e: React.MouseEvent<HTMLButtonElement>, id: number) => void;
};

const Button = ({ ClickHandler }: ButtonProps) => {
  let InputHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e);
  };

  return (
    <div>
      <input type="text" value={""} onChange={InputHandler} />
      <button type="button" onClick={(e) => ClickHandler(e, 1)}>
        Button Click
      </button>
    </div>
  );
};

export default Button;
