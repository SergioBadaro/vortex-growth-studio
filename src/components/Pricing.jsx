import React from 'react';
import { Check, Sparkles } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: 'Start Digital',
      subtitle: 'Ideal para quem só tem Instagram e precisa validar rápido.',
      price: 'R$ 1.490',
      period: 'pagamento único',
      popular: false,
      features: [
        'Landing Page de Alta Conversão (1 página estratégica)',
        'Copywriting persuasivo focado no seu público',
        'Design exclusivo 100% responsivo (Celular e PC)',
        'Integração direta com WhatsApp e Instagram',
        'Configuração de SEO Básico e Velocidade',
        'Entrega em até 5 dias úteis',
      ],
    },
    {
      name: 'Growth Authority',
      subtitle: 'O pacote mais escolhido por empresas em expansão.',
      price: 'R$ 2.890',
      period: 'pagamento único',
      popular: true,
      features: [
        'Site Institucional Completo (até 5 páginas)',
        'Configuração e otimização do Google Meu Negócio',
        'Instalação de Pixel Meta, Google Analytics 4 e GTM',
        'Blog ou Área de Cases para autoridade no Google',
        'Formulário inteligente com qualificação de leads',
        '30 dias de suporte prioritário pós-lançamento',
      ],
    },
    {
      name: 'Scale Machine',
      subtitle: 'Site + Gestão contínua de anúncios para vender todo dia.',
      price: 'R$ 1.990',
      period: '/mês + setup',
      popular: false,
      features: [
        'Tudo do plano Growth Authority incluso',
        'Gestão profissional de Google Ads & Meta Ads',
        'Otimização semanal de taxa de conversão (CRO)',
        'Relatório quinzenal de ROI e custo por lead',
        'Reunião mensal de estratégia comercial',
        'Acompanhamento dedicado via WhatsApp',
      ],
    },
  ];

  return (
    <section id="planos" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Investimento Transparente
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Pacotes desenhados para o momento da sua empresa.
          </h2>
          <p className="mt-4 text-zinc-400 text-lg">
            Sem letras miúdas. Você é 100% dono do código, do domínio e de toda a sua estrutura.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-3xl p-8 flex flex-col justify-between relative ${
                plan.popular
                  ? 'bg-gradient-to-b from-indigo-950/60 to-zinc-900 border-2 border-indigo-500 shadow-2xl shadow-indigo-500/10'
                  : 'bg-brand-card border border-zinc-800'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-indigo-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                  <Sparkles className="w-3.5 h-3.5" />
                  Mais Vendido
                </div>
              )}

              <div>
                <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                <p className="text-sm text-zinc-400 mt-2 min-h-[40px]">{plan.subtitle}</p>

                <div className="my-8 pb-8 border-b border-zinc-800">
                  <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                  <span className="text-sm text-zinc-400 ml-2">{plan.period}</span>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                      <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={`#diagnostico?plano=${encodeURIComponent(plan.name)}`}
                className={`block w-full text-center py-4 rounded-xl font-semibold text-sm transition-all ${
                  plan.popular
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/25'
                    : 'bg-zinc-800 hover:bg-zinc-700 text-white'
                }`}
              >
                Escolher {plan.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
