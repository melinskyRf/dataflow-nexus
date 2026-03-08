import { Database } from "lucide-react";

const footerLinks = {
  Produto: ["Funcionalidades", "Preços", "Changelog", "Roadmap"],
  Recursos: ["Documentação", "API", "Guias", "Blog"],
  Empresa: ["Sobre", "Carreiras", "Contato", "Imprensa"],
  Legal: ["Privacidade", "Termos", "Segurança"],
};

const Footer = () => (
  <footer className="border-t border-border py-12 bg-card">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
        <div className="col-span-2 md:col-span-1">
          <a href="/" className="flex items-center gap-2 mb-3">
            <Database className="w-4 h-4 text-primary" />
            <span className="font-semibold text-sm text-foreground">DataFlow</span>
          </a>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Gestão moderna de bancos de dados para equipes modernas.
          </p>
        </div>
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h4 className="text-xs font-semibold text-foreground mb-3">{title}</h4>
            <ul className="space-y-1.5">
              {links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
        <p className="text-xs text-muted-foreground">© 2026 DataFlow, Inc.</p>
        <div className="flex gap-4">
          {["GitHub", "Twitter", "LinkedIn"].map((s) => (
            <a key={s} href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">{s}</a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
