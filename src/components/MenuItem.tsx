import Link from "next/link";

interface MenuItemProps {
  label: string;
  link: string;
}

export default function MenuItem({ label, link }: MenuItemProps) {
  return (
    <Link href={link} className="hover:underline">
      {label}
    </Link>
  );
}
