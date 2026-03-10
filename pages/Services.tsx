
import React from 'react';
import { Monitor, Laptop, ShieldCheck, Zap, Server, Database, Globe, Lock, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  const allServices = [
    {
      icon: <Monitor className="w-12 h-12 text-[#00a4ef]" />,
      title: "Suporte de TI Remoto",
      description: "Resolução imediata de problemas de software, lentidão, erros de sistema e configuração de periféricos via AnyDesk ou TeamViewer.",
      features: ["Remoção de Vírus e Malware", "Otimização de Performance", "Configuração de E-mails", "Suporte a Office 365"]
    },
    {
      icon: <Laptop className="w-12 h-12 text-[#00a4ef]" />,
      title: "Instalação de Softwares",
      description: "Instalação e ativação de softwares profissionais, sistemas operacionais Windows/Linux e ferramentas de produtividade.",
      features: ["Pacote Adobe & AutoCAD", "Sistemas Operacionais", "Drivers de Hardware", "Softwares de Gestão"]
    },
    {
      icon: <ShieldCheck className="w-12 h-12 text-[#00a4ef]" />,
      title: "Segurança e Backup",
      description: "Proteção de dados críticos e implementação de rotinas de backup automatizadas para garantir a continuidade do seu negócio.",
      features: ["Antivírus Corporativo", "Backup em Nuvem", "Recuperação de Dados", "Firewall e VPN"]
    },
    {
      icon: <Zap className="w-12 h-12 text-[#00a4ef]" />,
      title: "Manutenção Preventiva",
      description: "Monitoramento proativo para identificar e resolver problemas antes que eles causem paradas na sua operação.",
      features: ["Atualizações de Segurança", "Limpeza de Arquivos Temporários", "Verificação de Integridade", "Relatórios de Saúde"]
    },
    {
      icon: <Server className="w-12 h-12 text-[#00a4ef]" />,
      title: "Consultoria em Infraestrutura",
      description: "Planejamento e implementação de redes, servidores e soluções escaláveis para empresas em crescimento.",
      features: ["Configuração de Roteadores", "Servidores Windows/Linux", "Redes Estruturadas", "Wi-Fi Corporativo"]
    },
    {
      icon: <Database className="w-12 h-12 text-[#00a4ef]" />,
      title: "Gestão de Banco de Dados",
      description: "Suporte especializado em instalação, configuração e manutenção de bancos de dados SQL e NoSQL.",
      features: ["SQL Server & MySQL", "Otimização de Queries", "Migração de Dados", "Backup de Bancos"]
    }
  ];

  return (
    <div className="pt-24 pb-20">
      {/* Header Section */}
      <section className="bg-[#002d72] py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Nossos Serviços</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Soluções completas de TI com foco em agilidade, segurança e resultados para você e sua empresa.
          </p>
        </div>
      </section>

      {/* Detailed Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {allServices.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300 group">
                <div className="mb-6 bg-white w-20 h-20 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-[#002d72] mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                      <CheckCircle2 className="text-[#00a4ef] w-5 h-5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialized Support Banner */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-[3rem] p-10 md:p-16 shadow-xl flex flex-col lg:flex-row items-center gap-12 border border-gray-100">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-[#002d72] mb-6">Suporte Personalizado para sua Necessidade</h2>
              <p className="text-gray-600 text-lg mb-8">
                Não encontrou o que procurava? Nossa equipe está preparada para lidar com desafios técnicos específicos e projetos customizados.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contato" className="px-8 py-4 bg-[#002d72] text-white font-bold rounded-xl hover:bg-[#001b44] transition-colors flex items-center gap-2">
                  Falar com Especialista
                  <ArrowRight size={20} />
                </Link>
                <a href="https://wa.me/5537991626970" className="px-8 py-4 border-2 border-[#25D366] text-[#25D366] font-bold rounded-xl hover:bg-[#25D366] hover:text-white transition-all">
                  WhatsApp Direto
                </a>
              </div>
            </div>
            <div className="lg:w-1/2">
              <img 
                src="https://picsum.photos/id/1/800/600" 
                alt="Custom Support" 
                className="rounded-2xl shadow-lg w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Mini Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-[#002d72] text-center mb-12">Dúvidas Frequentes</h2>
          <div className="space-y-6">
            {[
              { q: "Como funciona o suporte remoto?", a: "Utilizamos ferramentas seguras como AnyDesk. Você nos fornece seu ID, autoriza a conexão e nós resolvemos o problema enquanto você acompanha tudo na sua tela." },
              { q: "É seguro permitir acesso ao meu computador?", a: "Sim. Você tem controle total e pode encerrar a conexão a qualquer momento. Além disso, todas as nossas sessões são criptografadas e profissionais." },
              { q: "Quais as formas de pagamento?", a: "Aceitamos PIX, cartões de crédito e boleto bancário para empresas." }
            ].map((faq, i) => (
              <div key={i} className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <h4 className="text-lg font-bold text-[#002d72] mb-2">{faq.q}</h4>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
