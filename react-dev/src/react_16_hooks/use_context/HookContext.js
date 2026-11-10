import Parent from "./Parent";
import ParentContext from "./ParentContext";
import ThemeSwitcher from "./ThemeSwitcher";

const HookContext = () => {
  return (
    <div>
      <Parent />
      <ParentContext />
      <ThemeSwitcher />
    </div>
  );
};

export default HookContext;
