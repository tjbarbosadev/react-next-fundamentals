import { IconHome, IconMessages, IconUser } from "@tabler/icons-react";
import MenuItem from "./MenuItem";

export default function Menu() {
  return (
    <nav className="text-white">
      <div className="flex flex-col space-y-2">
        <MenuItem
          label="Home"
          link="/fundamentals"
          icon={<IconHome size={20} />}
        />
        <MenuItem label="About" link="/about" icon={<IconUser size={20} />} />
        <MenuItem
          label="Contact"
          link="/contact"
          icon={<IconMessages size={20} />}
        />
      </div>
    </nav>
  );
}
