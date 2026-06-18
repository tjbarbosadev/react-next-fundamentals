import Logo from "./Logo";
import Menu from "./Menu";

export default function LateralArea() {
  return (
    <div className="flex w-52 flex-col border-r border-zinc-800">
      <Logo />
      <div className="flex-1 p-4">
        <Menu />
      </div>
    </div>
  );
}
