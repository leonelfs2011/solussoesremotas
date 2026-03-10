
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-[#002d72] p-1.5 rounded-lg shadow-lg">
                <span className="text-white font-bold text-xl tracking-tight">SR</span>
            </div>
            <span className={`text-2xl font-extrabold tracking-tight ${scrolled ? 'text-[#002d72]' : 'text-white'}`}>
              Soluções Remotas
            </span>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`font-medium hover:text-[#00a4ef] transition-colors ${scrolled ? 'text-gray-700' : 'text-white'}`}>Home</Link>
            <Link to="/servicos" className={`font-medium hover:text-[#00a4ef] transition-colors ${scrolled ? 'text-gray-700' : 'text-white'}`}>Serviços</Link>
            <Link to="/download" className={`font-medium hover:text-[#00a4ef] transition-colors ${scrolled ? 'text-gray-700' : 'text-white'}`}>Download</Link>
            <Link to="/contato" className={`font-medium hover:text-[#00a4ef] transition-colors ${scrolled ? 'text-gray-700' : 'text-white'}`}>Fale Conosco</Link>
            <a href="https://wa.me/5537991626970" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-5 py-2 rounded-full font-bold shadow-lg hover:scale-105 transition-transform flex items-center gap-2">
              <Phone size={18} />
              WhatsApp
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button className="md:hidden text-[#002d72]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} className={scrolled ? 'text-[#002d72]' : 'text-white'} /> : <Menu size={28} className={scrolled ? 'text-[#002d72]' : 'text-white'} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl animate-fade-in-down">
            <nav className="flex flex-col p-6 space-y-4">
              <Link to="/" className="text-lg font-semibold text-gray-800 border-b pb-2">Home</Link>
              <Link to="/servicos" className="text-lg font-semibold text-gray-800 border-b pb-2">Serviços</Link>
              <Link to="/download" className="text-lg font-semibold text-gray-800 border-b pb-2">Download</Link>
              <Link to="/contato" className="text-lg font-semibold text-gray-800 border-b pb-2">Fale Conosco</Link>
              <a href="https://wa.me/5537991626970" className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-lg font-bold">
                <Phone size={20} />
                Chamar no WhatsApp
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-[#00a4ef]">Soluções Remotas</h3>
              <p className="text-slate-400 max-w-xs leading-relaxed">
                Especialistas em suporte técnico enterprise, trazendo a eficiência das grandes corporações para o seu negócio ou residência.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-lg font-semibold border-b border-slate-700 pb-2">Links Rápidos</h4>
              <ul className="space-y-2">
                <li><Link to="/" className="text-slate-400 hover:text-white transition-colors">Página Inicial</Link></li>
                <li><Link to="/servicos" className="text-slate-400 hover:text-white transition-colors">Nossos Serviços</Link></li>
                <li><Link to="/download" className="text-slate-400 hover:text-white transition-colors">AnyDesk & Tutorial</Link></li>
                <li><Link to="/contato" className="text-slate-400 hover:text-white transition-colors">Fórum da Comunidade</Link></li>
                <li><Link to="/contato" className="text-slate-400 hover:text-white transition-colors">Suporte Direto</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-lg font-semibold border-b border-slate-700 pb-2">Localização</h4>
              <div className="flex items-start gap-3 text-slate-400">
                <MapPin className="text-[#00a4ef] shrink-0" size={20} />
                <p>
                  Cidade Divinópolis - MG<br />
                  Rua Antônio Olímpio de Morais, 545<br />
                  Edifício Costa Rangel
                </p>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <Mail className="text-[#00a4ef]" size={20} />
                <p>leonelfs2009@hotmail.com</p>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <Phone className="text-[#00a4ef]" size={20} />
                <p>(37) 99162-6970</p>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
            <p>&copy; 2026 Soluções Remotas - Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp removed as per request */}
    </div>
  );
};

export default Layout;
