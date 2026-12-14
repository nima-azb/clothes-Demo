import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JacketPreloader } from "@/components/layout/JacketPreloader";
import { FittingRoom } from "@/components/tryon/FittingRoom";

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <JacketPreloader />
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
      <FittingRoom />
    </div>
  );
}
