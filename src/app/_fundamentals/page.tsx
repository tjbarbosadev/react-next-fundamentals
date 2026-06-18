import Content from "@/components/Content";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function Fundamentals() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header title="My App" subtitle="Learn React fundamentals" />
      <Content />
      <Footer />
    </div>
  );
}
