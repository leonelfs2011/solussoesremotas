
import React from 'react';
import { Monitor, ShieldCheck, Zap, DollarSign, Laptop, Settings, HelpCircle, MessageSquare } from 'lucide-react';
import { Testimonial, Comment } from './types';

export const THEME_COLORS = {
  primary: '#002d72', // Dell/Microsoft Blue
  secondary: '#6c757d',
  accent: '#00a4ef',
  background: '#f8f9fa',
  text: '#333333',
};

export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    author: "Ricardo Oliveira",
    role: "Gestor de TI",
    text: "O suporte da Soluções Remotas é impecável. Tivemos um problema crítico com nosso servidor de arquivos em plena segunda-feira e a equipe resolveu tudo via AnyDesk em menos de 30 minutos. O atendimento é ágil, técnico e extremamente profissional. Recomendo fortemente para qualquer empresa que não pode parar por problemas técnicos.",
    avatar: "https://i.pravatar.cc/150?u=ricardo"
  },
  {
    id: 2,
    author: "Mariana Costa",
    role: "Freelancer Design",
    text: "Precisei configurar minha impressora plotter e o driver estava dando conflito com o Windows 11. O técnico da Soluções Remotas entrou na minha máquina, limpou os registros antigos e deixou tudo funcionando perfeitamente. O custo-benefício é excelente, valeu cada centavo pela paz de espírito que tive.",
    avatar: "https://i.pravatar.cc/150?u=mariana"
  },
  {
    id: 3,
    author: "João Pedro Silva",
    role: "Arquiteto",
    text: "Excelente treinamento de software em tempo real. Estava com dificuldades em configurar as licenças do AutoCAD e o técnico me explicou passo a passo enquanto fazia a instalação. O diferencial é a paciência e a clareza na explicação. É muito melhor que levar o computador em uma assistência física e ficar dias esperando.",
    avatar: "https://i.pravatar.cc/150?u=joao"
  },
  {
    id: 4,
    author: "Ana Beatriz",
    role: "Diretora Administrativa",
    text: "Contratamos a manutenção preventiva para as 15 máquinas do nosso escritório. A equipe agendou horários que não atrapalharam nosso fluxo de trabalho e otimizaram todos os sistemas. Notamos uma melhora significativa na velocidade dos computadores e na segurança dos dados. Trabalho de primeira classe.",
    avatar: "https://i.pravatar.cc/150?u=ana"
  },
  {
    id: 5,
    author: "Carlos Eduardo",
    role: "Usuário Home Office",
    text: "Meu notebook estava infectado com vírus e extremamente lento. Eu já estava pensando em comprar outro, mas a Soluções Remotas fez uma limpeza profunda e otimização do SO. O computador parece novo! O atendimento pelo WhatsApp é muito rápido e o técnico foi muito educado. Nota 10.",
    avatar: "https://i.pravatar.cc/150?u=carlos"
  }
];

export const INITIAL_COMMENTS: Comment[] = [
  { id: '1', author: 'Lucas M.', avatar: 'https://i.pravatar.cc/150?u=1', date: '12/05/2026', topic: 'bug', text: 'Meu Windows está dando tela azul ao abrir o Excel. Alguém já passou por isso?' },
  { id: '2', author: 'Fernanda G.', avatar: 'https://i.pravatar.cc/150?u=2', date: '13/05/2026', topic: 'install', text: 'Não consigo instalar os drivers da HP LaserJet M1132 no Mac M2. Podem ajudar?' },
  { id: '3', author: 'Marcos R.', avatar: 'https://i.pravatar.cc/150?u=3', date: '14/05/2026', topic: 'bug', text: 'O sistema de rede parou de reconhecer o servidor após a última atualização do Windows.' },
  { id: '4', author: 'Julia S.', avatar: 'https://i.pravatar.cc/150?u=4', date: '15/05/2026', topic: 'general', text: 'Qual a melhor configuração de DNS para melhorar a latência em Divinópolis?' },
  { id: '5', author: 'Roberto P.', avatar: 'https://i.pravatar.cc/150?u=5', date: '15/05/2026', topic: 'install', text: 'Dificuldade em ativar o BitLocker em uma partição secundária.' },
  { id: '6', author: 'Clara T.', avatar: 'https://i.pravatar.cc/150?u=6', date: '16/05/2026', topic: 'bug', text: 'Erro de certificado SSL no navegador Chrome mesmo após limpar cache.' },
  { id: '7', author: 'Andre L.', avatar: 'https://i.pravatar.cc/150?u=7', date: '17/05/2026', topic: 'install', text: 'Como configurar o AnyDesk para acesso não supervisionado com segurança?' },
  { id: '8', author: 'Sonia M.', avatar: 'https://i.pravatar.cc/150?u=8', date: '18/05/2026', topic: 'general', text: 'Recomendação de antivírus corporativo com bom custo-benefício.' },
  { id: '9', author: 'Henrique F.', avatar: 'https://i.pravatar.cc/150?u=9', date: '19/05/2026', topic: 'bug', text: 'O teclado parou de funcionar em algumas teclas específicas após atualização de BIOS.' },
  { id: '10', author: 'Patrícia K.', avatar: 'https://i.pravatar.cc/150?u=10', date: '20/05/2026', topic: 'install', text: 'Erro de redundância cíclica ao tentar copiar arquivos grandes para o HD externo.' }
];

export const INSTALL_STEPS = [
  { icon: <Monitor className="w-8 h-8" />, title: "1. Baixe o Instalador", desc: "Clique no botão de download para obter o executável oficial do AnyDesk." },
  { icon: <ShieldCheck className="w-8 h-8" />, title: "2. Execute o Arquivo", desc: "Abra o arquivo baixado. Não é necessário instalação completa para uso rápido." },
  { icon: <Zap className="w-8 h-8" />, title: "3. Informe seu ID", desc: "Forneça o código de 9 dígitos que aparecerá na tela para o nosso técnico." },
  { icon: <Settings className="w-8 h-8" />, title: "4. Autorize a Conexão", desc: "Clique em 'Aceitar' quando o convite de conexão aparecer na sua tela." }
];
