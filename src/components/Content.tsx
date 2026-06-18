interface ContentProps {
  children?: React.ReactNode;
}

export default function Content({ children }: ContentProps) {
  return <main className="flex flex-1 p-4">{children}</main>;
}
