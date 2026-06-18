import { Icon123 } from "@tabler/icons-react";
import Link from "next/link";

interface MenuItemProps {
  label: string;
  link: string;
  icon: React.ReactNode;
}

export default function MenuItem({ label, link, icon }: MenuItemProps) {
  return (
    <Link
      href={link}
      className="flex items-center gap-2 space-x-2 rounded-md px-4 py-2 hover:bg-gray-600"
    >
      {icon}
      {label}
    </Link>
  );
}
