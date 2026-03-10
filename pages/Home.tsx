
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
// Added Laptop and Phone to the imports
import { Monitor, ShieldCheck, Zap, DollarSign, ArrowRight, Star, Laptop, Phone } from 'lucide-react';
import { MOCK_TESTIMONIALS } from '../constants';

const Home: React.FC = () => {
  const [viewCount, setViewCount] = useState(12450);

  useEffect(() => {
    const interval = setInterval(() => {
      setViewCount(prev => prev + Math.floor(Math.random() * 5));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center text-white">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/id/180/1920/1080" 
            alt="Office Tech" 
            className="w-full h-full object-cover filter brightness-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#002d72]/80 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-1.5 bg-[#00a4ef] rounded-full text-xs font-bold uppercase tracking-wider mb-6 animate-fade-in">
              Enterprise Modern Support
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 animate-fade-up">
              Tecnologia que impulsiona sua produtividade.
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed max-w-2xl animate-fade-up delay-100">
              Suporte de TI profissional, remoto e ágil. Resolvemos seus problemas digitais para que você possa focar no que realmente importa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up delay-200">
              <a href="https://wa.me/5537991626970" className="px-8 py-4 bg-[#00a4ef] hover:bg-[#008ccb] text-white font-bold rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all hover:translate-x-1">
                Solicitar Suporte Agora
                <ArrowRight size={20} />
              </a>
              <Link to="/servicos" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold rounded-lg border border-white/30 transition-all flex items-center justify-center">
                Ver Serviços
              </Link>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce opacity-70">
          <span className="text-xs font-medium uppercase tracking-widest mb-2">Scroll</span>
          <div className="w-px h-12 bg-white/50"></div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-[#002d72] mb-4">Soluções Especializadas</h2>
            <div className="w-20 h-1 bg-[#00a4ef] mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">Oferecemos uma gama completa de serviços de TI para manter sua operação sempre online e segura.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                icon: <Monitor className="w-10 h-10 text-[#00a4ef]" />, 
                title: "Suporte de TI", 
                desc: "Resolução de erros de sistema, lentidão, remoção de vírus e malwares." 
              },
              { 
                icon: <Laptop className="w-10 h-10 text-[#00a4ef]" />, 
                title: "Instalação e Configuração", 
                desc: "Softwares profissionais, sistemas operacionais e periféricos como impressoras." 
              },
              { 
                icon: <ShieldCheck className="w-10 h-10 text-[#00a4ef]" />, 
                title: "Manutenção Preventiva", 
                desc: "Atualizações críticas e segurança proativa para evitar paradas inesperadas." 
              },
              { 
                icon: <Zap className="w-10 h-10 text-[#00a4ef]" />, 
                title: "Treinamento Técnico", 
                desc: "Orientação personalizada em tempo real para uso de ferramentas digitais." 
              }
            ].map((s, idx) => (
              <div key={idx} className="p-8 border border-gray-100 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <div className="mb-6">{s.icon}</div>
                <h3 className="text-xl font-bold text-[#002d72] mb-3">{s.title}</h3>
                <p className="text-gray-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-24 bg-[#002d72] text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Por que escolher a Soluções Remotas?</h2>
              <div className="space-y-8">
                {[
                  { icon: <Zap />, title: "Rapidez", desc: "Suporte imediato sem necessidade de deslocamento físico." },
                  { icon: <DollarSign />, title: "Custo-benefício", desc: "Preços competitivos com a qualidade de consultoria enterprise." },
                  { icon: <ShieldCheck />, title: "Eficiência", desc: "Equipe preparada para problemas simples e complexos." }
                ].map((adv, idx) => (
                  <div key={idx} className="flex gap-5">
                    <div className="bg-[#00a4ef] p-3 rounded-lg shrink-0 h-fit">
                      {adv.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-1">{adv.title}</h4>
                      <p className="text-blue-100/70">{adv.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-12 text-sm text-blue-200/50 italic border-l-2 border-[#00a4ef] pl-4">
                * Os custos podem variar dependendo da complexidade do problema.
              </p>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white/5">
                <img src="https://picsum.photos/id/0/800/600" alt="Support Tech" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#00a4ef] rounded-full z-0 blur-3xl opacity-30"></div>
              <div className="absolute -top-6 -left-6 w-48 h-48 bg-blue-400 rounded-full z-0 blur-3xl opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center mb-16">
            <div className="bg-white px-8 py-4 rounded-full shadow-lg border border-gray-100 flex items-center gap-4 mb-8">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-lg font-bold text-gray-800">
                {viewCount.toLocaleString()} visualizações este mês
              </span>
            </div>
            <h2 className="text-4xl font-bold text-[#002d72] text-center">O que nossos clientes dizem</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full">
                <div className="flex gap-1 text-yellow-400 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 italic mb-8 flex-grow leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4 border-t pt-6">
                  <img src={t.avatar} alt={t.author} className="w-12 h-12 rounded-full border-2 border-[#00a4ef]" />
                  <div>
                    <h5 className="font-bold text-[#002d72]">{t.author}</h5>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-gradient-to-br from-[#002d72] to-[#001b44] rounded-[3rem] p-12 md:p-20 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 100 L100 0 L100 100 Z" fill="currentColor" />
              </svg>
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Pronto para resolver seus problemas de TI?</h2>
              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">Não deixe que um erro técnico trave o seu crescimento. Chame a Soluções Remotas agora.</p>
              <a href="https://wa.me/5537991626970" className="inline-flex items-center gap-3 px-10 py-5 bg-[#25D366] hover:bg-[#1fb356] text-white font-black text-xl rounded-full shadow-xl transition-all hover:scale-105 active:scale-95">
                <Phone size={24} />
                Iniciar Atendimento no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
