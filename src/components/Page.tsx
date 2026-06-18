import Content from "./Content";
import Footer from "./Footer";
import Header from "./Header";
import LateralArea from "./LateralArea";
import Menu from "./Menu";

interface PageProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export default function Page({ title, subtitle, children }: PageProps) {
  return (
    <div className="flex min-h-screen">
      <LateralArea />
      <div className="flex flex-1 flex-col">
        <Header title={title} subtitle={subtitle} />
        <Content>{children}</Content>
        <Footer />
      </div>
    </div>
  );
}
