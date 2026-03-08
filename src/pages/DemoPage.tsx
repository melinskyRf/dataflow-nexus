import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import DemoSection from "@/components/DemoSection";

const DemoPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-6 py-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar ao site
        </Link>
      </div>
      <DemoSection />
    </div>
  );
};

export default DemoPage;
