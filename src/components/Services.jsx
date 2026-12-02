import React from 'react';
import { Layout, Search, Megaphone, MousePointerClick, Smartphone, BarChart3 } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Layout,
      title: 'Web Design & Landing Pages',
      desc: 'Páginas desenhadas sob medida com design moderno, copywriting persuasivo e foco absoluto em transformar cliques em orçamentos.',
    },
    {
      icon: Search,
      title: 'SEO Local & Google Meu Negócio',
      desc: 'Otimizamos sua presença para que clientes da sua cidade encontrem sua empresa no topo das buscas orgânicas e no Google Maps.',
    },
    {
      icon: Megaphone,
      title: 'Gestão de Tráfego Pago',
      desc: 'Campanhas inteligentes no Google Ads e Meta Ads levando pessoas com alta intenção de compra direto para sua página.',
    },
    {
      icon: Smartphone,
      title: 'Mobile-First & Velocidade Extrema',
      desc: 'Mais de 85% dos acessos vêm do celular. Nossos sites carregam em menos de 1.5 segundo para você não perder nenhum lead.',
    },
    {
      icon: MousePointerClick,
      title: 'Integração com WhatsApp & CRM',
      desc: 'Botões estratégicos, formulários inteligentes e rastreamento de origem para você saber exatamente de onde veio cada venda.',
    },
    {
      icon: BarChart3,
      title: 'Analytics & Rastreamento (Pixel/GA4)',
      desc: 'Instalação completa do Google Analytics 4, Tag Manager e Pixel da Meta para decisões baseadas em dados reais.',
    },
  ];

  return (
    <section id="servicos" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Soluções Completas
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Tudo o que sua empresa precisa para vender na internet.
          </h2>
          <p className="mt-4 text-zinc-400 text-lg">
            Não entregamos apenas "um site bonito". Entregamos uma estrutura comercial pronta para
            gerar demanda qualificada desde a primeira semana.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group p-8 rounded-3xl bg-brand-card border border-zinc-800/90 hover:border-indigo-500/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{service.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
