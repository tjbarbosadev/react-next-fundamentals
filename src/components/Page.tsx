import Content from "./Content";
import Footer from "./Footer";
import Header from "./Header";
import Menu from "./Menu";

interface PageProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export default function Page({ title, subtitle, children }: PageProps) {
  return (
    <div className="flex min-h-screen">
      <Menu />
      <div className="flex flex-1 flex-col">
        <Header
          title={title}
          subtitle={subtitle}
          className="h-20 bg-linear-to-r from-blue-800 to-zinc-800"
        />
        <Content>{children}</Content>
        <Footer />
      </div>
    </div>
  );
}
