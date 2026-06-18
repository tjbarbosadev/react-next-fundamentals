import MenuItem from "./MenuItem";

export default function Menu() {
  return (
    <nav className="border-r border-gray-600 p-4 text-white">
      <div className="flex w-52 flex-col space-y-2">
        <MenuItem label="Home" link="/fundamentals" />
        <MenuItem label="About" link="/about" />
        <MenuItem label="Contact" link="/contact" />
      </div>
    </nav>
  );
}
