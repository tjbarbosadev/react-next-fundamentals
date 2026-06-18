interface HeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export default function Header({ title, subtitle, className }: HeaderProps) {
  return (
    <header
      className={`flex flex-col items-start justify-center border-b border-zinc-800 p-4 text-white ${className}`}
    >
      <h1 className="text-xl font-bold">{title}</h1>
      {subtitle && <p className="text-gray-300">{subtitle}</p>}
    </header>
  );
}
