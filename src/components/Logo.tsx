import { IconBrandNextjs, IconBrandReact, IconPlus } from "@tabler/icons-react";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/fundamentals"
      className="flex items-center justify-center bg-linear-to-b from-zinc-600 to-zinc-950 py-6"
    >
      <IconBrandReact size={30} stroke={1} className="text-white" />
      <IconPlus size={20} stroke={4} className="mx-2 text-white" />
      <IconBrandNextjs size={30} stroke={1} className="text-white" />
    </Link>
  );
}
