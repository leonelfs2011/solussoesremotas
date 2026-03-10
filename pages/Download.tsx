
import React from 'react';
import { Download as DownloadIcon, ChevronRight, CheckCircle, Info } from 'lucide-react';
import { INSTALL_STEPS } from '../constants';

const Download: React.FC = () => {
  return (
    <div className="pt-24 pb-20">
      <div className="bg-slate-50 py-16 border-b border-gray-200">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#002d72] mb-6">Download & Preparação</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Utilizamos o AnyDesk para garantir uma conexão segura, rápida e criptografada com seu dispositivo.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-16">
        <div className="max-w-5xl mx-auto">
          {/* Hero Download Card */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row mb-20 border border-gray-100">
            <div className="lg:w-1/2 p-12 bg-gradient-to-br from-[#002d72] to-[#0040a0] text-white flex flex-col justify-center">
              <img src="https://anydesk.com/static/img/anydesk-logo-white.svg" alt="AnyDesk Logo" className="w-32 mb-8 opacity-90" />
              <h2 className="text-3xl font-bold mb-4">AnyDesk Remote Desktop</h2>
              <p className="text-blue-100 mb-8 leading-relaxed">
                O software líder mundial para acesso remoto. Leve, seguro e não requer instalação avançada para uso pontual de suporte.
              </p>
              <div className="space-y-3 mb-10">
                <div className="flex items-center gap-3"><CheckCircle size={18} className="text-[#00a4ef]" /> <span>Criptografia de nível militar (TLS 1.2)</span></div>
                <div className="flex items-center gap-3"><CheckCircle size={18} className="text-[#00a4ef]" /> <span>Baixa latência garantida</span></div>
                <div className="flex items-center gap-3"><CheckCircle size={18} className="text-[#00a4ef]" /> <span>Multi-plataforma (Windows, Mac, Linux)</span></div>
              </div>
              <a 
                href="https://anydesk.com/pt/downloads" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-white text-[#002d72] font-black text-xl rounded-xl hover:bg-blue-50 transition-all shadow-lg active:scale-95"
              >
                <DownloadIcon />
                Baixar AnyDesk Grátis
              </a>
            </div>
            <div className="lg:w-1/2 bg-gray-100 flex items-center justify-center p-8">
              <div className="relative group">
                <img 
                  src="https://picsum.photos/id/160/600/400" 
                  alt="Interface AnyDesk" 
                  className="rounded-xl shadow-2xl transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-blue-500/10 rounded-xl"></div>
              </div>
            </div>
          </div>

          {/* Tutorial Section */}
          <div className="mb-20">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-[#002d72] mb-4">Passo a Passo da Instalação</h2>
              <p className="text-gray-600">Siga estas instruções simples para iniciarmos o seu suporte.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {INSTALL_STEPS.map((step, idx) => (
                <div key={idx} className="relative p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow group">
                  <div className="absolute -top-4 -left-4 w-10 h-10 bg-[#002d72] text-white rounded-full flex items-center justify-center font-bold shadow-lg">
                    {idx + 1}
                  </div>
                  <div className="text-[#00a4ef] mb-6 group-hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[#002d72] mb-3">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Warning/Security Section */}
          <div className="bg-amber-50 border-l-8 border-amber-400 p-8 rounded-r-2xl flex flex-col md:flex-row gap-6 items-start">
            <div className="bg-amber-400 p-3 rounded-full text-white shrink-0">
              <Info size={30} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">Aviso de Segurança Importante</h3>
              <p className="text-amber-800 leading-relaxed">
                Nunca compartilhe seu código de acesso AnyDesk com pessoas que você não conhece ou que entraram em contato de forma inesperada. 
                Nossa equipe <strong>apenas</strong> solicitará o acesso após o seu contato prévio via WhatsApp ou canais oficiais. 
                Você pode interromper a conexão a qualquer momento clicando em "Desconectar".
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Download;
