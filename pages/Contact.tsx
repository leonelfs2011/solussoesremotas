
import React, { useState } from 'react';
import { MessageSquare, Phone, Send, Image as ImageIcon, CheckCircle, AlertCircle } from 'lucide-react';
import { INITIAL_COMMENTS } from '../constants';
import { Comment } from '../types';

const Contact: React.FC = () => {
  const [comments, setComments] = useState<Comment[]>(INITIAL_COMMENTS);
  const [newComment, setNewComment] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newTopic, setNewTopic] = useState<'bug' | 'install' | 'general'>('general');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment || !newAuthor) return;

    setIsSubmitting(true);

    // Simulate sending email to leonelfs2009@hotmail.com
    setTimeout(() => {
      const comment: Comment = {
        id: Date.now().toString(),
        author: newAuthor,
        avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
        date: new Date().toLocaleDateString('pt-BR'),
        text: newComment,
        topic: newTopic
      };

      setComments([comment, ...comments]);
      setNewComment('');
      setNewAuthor('');
      setIsSubmitting(false);
      setShowSuccess(true);
      
      setTimeout(() => setShowSuccess(false), 5000);
      
      console.log(`Email disparado para leonelfs2009@hotmail.com com o conteúdo de ${newAuthor}`);
    }, 1500);
  };

  return (
    <div className="pt-24 pb-20">
      <div className="bg-[#002d72] py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Fale Conosco</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Estamos prontos para ajudar. Escolha o canal de sua preferência e resolva seu problema técnico ainda hoje.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-12 relative z-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Methods */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
              <h3 className="text-xl font-bold text-[#002d72] mb-6 flex items-center gap-2">
                <Phone className="text-[#00a4ef]" />
                Atendimento Direto
              </h3>
              <p className="text-gray-600 mb-8">Fale com um técnico certificado agora mesmo através do nosso canal oficial no WhatsApp.</p>
              <a 
                href="https://wa.me/5537991626970" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] text-white font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all hover:scale-[1.02]"
              >
                <Phone size={24} />
                Chamar no WhatsApp
              </a>
              <div className="mt-8 pt-8 border-t border-gray-100 text-sm text-gray-500 space-y-2">
                <p><strong>Horário:</strong> Seg a Sex, 08h às 18h</p>
                <p><strong>Urgências:</strong> (37) 99162-6970</p>
              </div>
            </div>

            <div className="bg-[#00a4ef] p-8 rounded-2xl shadow-xl text-white">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <AlertCircle />
                Dica do Especialista
              </h3>
              <p className="text-blue-50 leading-relaxed italic">
                "Ao postar no fórum ou chamar no WhatsApp, tente ser o mais descritivo possível sobre o erro. Prints de tela ajudam muito na velocidade do diagnóstico!"
              </p>
            </div>
          </div>

          {/* Forum Section */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold text-[#002d72] mb-8 flex items-center gap-2">
                <MessageSquare className="text-[#00a4ef]" />
                Fórum de Comunidade
              </h3>

              {/* Comment Form */}
              <form onSubmit={handleSubmit} className="mb-12 bg-gray-50 p-6 rounded-xl border border-gray-200">
                <h4 className="font-bold text-gray-700 mb-4">Postar Nova Dúvida</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input 
                    type="text" 
                    placeholder="Seu Nome" 
                    required
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-[#00a4ef] outline-none"
                  />
                  <select 
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value as any)}
                    className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-[#00a4ef] outline-none bg-white"
                  >
                    <option value="general">Assunto Geral</option>
                    <option value="bug">Bugs de Sistema</option>
                    <option value="install">Dúvidas de Instalação</option>
                  </select>
                </div>
                <textarea 
                  placeholder="Descreva seu problema ou dúvida em detalhes..." 
                  required
                  rows={4}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-[#00a4ef] outline-none mb-4 resize-none"
                ></textarea>
                
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                  <label className="flex items-center gap-2 px-4 py-2 bg-white border rounded-lg cursor-pointer hover:bg-gray-100 transition-colors text-gray-600 text-sm">
                    <ImageIcon size={18} />
                    <span>Anexar Print (Opcional)</span>
                    <input type="file" className="hidden" accept="image/*" />
                  </label>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="flex items-center gap-2 px-8 py-2 bg-[#002d72] text-white font-bold rounded-lg hover:bg-blue-800 disabled:bg-gray-400 transition-all"
                  >
                    {isSubmitting ? 'Enviando...' : <><Send size={18} /> Publicar no Fórum</>}
                  </button>
                </div>

                {showSuccess && (
                  <div className="mt-4 p-3 bg-green-100 text-green-700 rounded-lg flex items-center gap-2 animate-bounce">
                    <CheckCircle size={18} />
                    Comentário enviado com sucesso e notificado para leonelfs2009@hotmail.com!
                  </div>
                )}
              </form>

              {/* Comment List */}
              <div className="space-y-6">
                {comments.map((c) => (
                  <div key={c.id} className="border-b border-gray-100 pb-6 last:border-0">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-3">
                        {c.avatar ? (
                          <img 
                            src={c.avatar} 
                            alt={c.author} 
                            className="w-10 h-10 rounded-full object-cover border border-gray-200"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="w-10 h-10 bg-blue-100 text-[#002d72] rounded-full flex items-center justify-center font-bold">
                            {c.author.charAt(0)}
                          </div>
                        )}
                        <div>
                          <span className="font-bold text-gray-800">{c.author}</span>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs text-gray-400">{c.date}</span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                              c.topic === 'bug' ? 'bg-red-100 text-red-600' : 
                              c.topic === 'install' ? 'bg-green-100 text-green-600' : 
                              'bg-gray-100 text-gray-600'
                            }`}>
                              {c.topic === 'bug' ? 'Bug' : c.topic === 'install' ? 'Instalação' : 'Geral'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed pl-13">
                      {c.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
