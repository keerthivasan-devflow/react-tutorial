type ChildrenProps = {
  children: string;
};

const Header = ({ children }: ChildrenProps) => {
  return (
    <div>
      <h1>{children}</h1>
    </div>
  );
};

export default Header;
